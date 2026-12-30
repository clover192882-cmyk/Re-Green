(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const s of i)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function t(i){const s={};return i.integrity&&(s.integrity=i.integrity),i.referrerPolicy&&(s.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?s.credentials="include":i.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(i){if(i.ep)return;i.ep=!0;const s=t(i);fetch(i.href,s)}})();const Gr={speed:3.6,sprintMultiplier:1.65,jumpSpeed:6,gravity:18,maxStep:.35,sensitivity:.003,minPitch:-.13,maxPitch:1.35,cameraHeight:2.6,cameraDistance:5.3},Mn={hotbar:5,rows:10,columns:10,coins:20,stack:6,recycleReward:1,starter:["basic","daisy","bucket","loam","sunflower","compost","poppy","bottle"]},pa={pickup:1.65,shop:2.85,npcRadius:.48,plotSize:1.2},na={phases:4,perTask:5},pp=3e3,{phases:ia,perTask:Zi}=na;function mp(r,e){const t=[...r.values()].filter(o=>o.seed).length,n=e.filter(o=>!o).length,i=Math.min(ia,Math.floor(Math.min(t,n)/Zi)),s=o=>i===ia?Zi:Math.min(Zi,o-i*Zi);return{completed:i,planted:s(t),collected:s(n)}}function gp(r,e,t){let n,i,s=!1;const o=()=>i.completed===ia;function a(){e.update(i.completed/ia,Array.from(n.values(),h=>h.base.position))}function c(){o()?t.clearRemaining():t.ensureAvailable(Zi-i.collected),a()}function f(h){i[h]>=Zi||(i[h]++,i.planted===Zi&&i.collected===Zi&&(i.completed++,o()||(i.planted=i.collected=0),c()),r.update(i))}return{restore(h,d){n=h,i=d?{...d}:mp(n,t.snapshot()),s=!1,c(),r.update(i)},snapshot:()=>({...i}),updateClutter:a,plant:()=>f("planted"),collect:()=>f("collected"),get pending(){return o()&&!s},get lookingAround(){return s},lookAround(){s=o()}}}/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const zl="180",vp=0,Gu=1,_p=2,gh=1,vh=2,Ai=3,Li=0,Pn=1,On=2,Qi=0,qr=1,Wu=2,Xu=3,Ku=4,yp=5,vr=100,xp=101,Mp=102,bp=103,Sp=104,Ep=200,Tp=201,wp=202,Ap=203,kc=204,zc=205,Rp=206,Cp=207,Pp=208,Ip=209,Dp=210,Lp=211,Up=212,Np=213,Fp=214,Vc=0,ra=1,Hc=2,Zr=3,Gc=4,Wc=5,Xc=6,Kc=7,Vl=0,Op=1,Bp=2,er=0,kp=1,zp=2,Vp=3,_h=4,Hp=5,Gp=6,Wp=7,ju="attached",Xp="detached",yh=300,Jr=301,Qr=302,jc=303,qc=304,ma=306,Ui=1e3,Ji=1001,sa=1002,An=1003,xh=1004,Ds=1005,cn=1006,Ko=1007,Kn=1008,li=1009,Mh=1010,bh=1011,ks=1012,Hl=1013,yr=1014,ii=1015,Mr=1016,Gl=1017,Wl=1018,zs=1020,Sh=35902,Eh=35899,Th=1021,wh=1022,kn=1023,Vs=1026,Hs=1027,ga=1028,Xl=1029,Ah=1030,Kl=1031,jl=1033,jo=33776,qo=33777,Yo=33778,$o=33779,Yc=35840,$c=35841,Zc=35842,Jc=35843,Qc=36196,el=37492,tl=37496,nl=37808,il=37809,rl=37810,sl=37811,ol=37812,al=37813,cl=37814,ll=37815,ul=37816,fl=37817,hl=37818,dl=37819,pl=37820,ml=37821,gl=36492,vl=36494,_l=36495,yl=36283,xl=36284,Ml=36285,bl=36286,Kp=2200,jp=2201,qp=2202,Gs=2300,Ws=2301,Qa=2302,Wr=2400,Xr=2401,oa=2402,ql=2500,Yp=2501,$p=0,Rh=1,Sl=2,Zp=3200,Jp=3201,Yl=0,Qp=1,$i="",hn="srgb",Rn="srgb-linear",aa="linear",Ot="srgb",Ar=7680,qu=519,em=512,tm=513,nm=514,Ch=515,im=516,rm=517,sm=518,om=519,El=35044,am=35048,Yu="300 es",gi=2e3,ca=2001;class br{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const i=n[e];if(i!==void 0){const s=i.indexOf(t);s!==-1&&i.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const i=n.slice(0);for(let s=0,o=i.length;s<o;s++)i[s].call(this,e);e.target=null}}}const yn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let $u=1234567;const Ns=Math.PI/180,es=180/Math.PI;function si(){const r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(yn[r&255]+yn[r>>8&255]+yn[r>>16&255]+yn[r>>24&255]+"-"+yn[e&255]+yn[e>>8&255]+"-"+yn[e>>16&15|64]+yn[e>>24&255]+"-"+yn[t&63|128]+yn[t>>8&255]+"-"+yn[t>>16&255]+yn[t>>24&255]+yn[n&255]+yn[n>>8&255]+yn[n>>16&255]+yn[n>>24&255]).toLowerCase()}function St(r,e,t){return Math.max(e,Math.min(t,r))}function $l(r,e){return(r%e+e)%e}function cm(r,e,t,n,i){return n+(r-e)*(i-n)/(t-e)}function lm(r,e,t){return r!==e?(t-r)/(e-r):0}function Fs(r,e,t){return(1-t)*r+t*e}function um(r,e,t,n){return Fs(r,e,1-Math.exp(-t*n))}function fm(r,e=1){return e-Math.abs($l(r,e*2)-e)}function hm(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*(3-2*r))}function dm(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*r*(r*(r*6-15)+10))}function pm(r,e){return r+Math.floor(Math.random()*(e-r+1))}function mm(r,e){return r+Math.random()*(e-r)}function gm(r){return r*(.5-Math.random())}function vm(r){r!==void 0&&($u=r);let e=$u+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function _m(r){return r*Ns}function ym(r){return r*es}function xm(r){return(r&r-1)===0&&r!==0}function Mm(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function bm(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function Sm(r,e,t,n,i){const s=Math.cos,o=Math.sin,a=s(t/2),c=o(t/2),f=s((e+n)/2),h=o((e+n)/2),d=s((e-n)/2),p=o((e-n)/2),g=s((n-e)/2),y=o((n-e)/2);switch(i){case"XYX":r.set(a*h,c*d,c*p,a*f);break;case"YZY":r.set(c*p,a*h,c*d,a*f);break;case"ZXZ":r.set(c*d,c*p,a*h,a*f);break;case"XZX":r.set(a*h,c*y,c*g,a*f);break;case"YXY":r.set(c*g,a*h,c*y,a*f);break;case"ZYZ":r.set(c*y,c*g,a*h,a*f);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function ti(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function Ft(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}const Bn={DEG2RAD:Ns,RAD2DEG:es,generateUUID:si,clamp:St,euclideanModulo:$l,mapLinear:cm,inverseLerp:lm,lerp:Fs,damp:um,pingpong:fm,smoothstep:hm,smootherstep:dm,randInt:pm,randFloat:mm,randFloatSpread:gm,seededRandom:vm,degToRad:_m,radToDeg:ym,isPowerOfTwo:xm,ceilPowerOfTwo:Mm,floorPowerOfTwo:bm,setQuaternionFromProperEuler:Sm,normalize:Ft,denormalize:ti};class ht{constructor(e=0,t=0){ht.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=St(this.x,e.x,t.x),this.y=St(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=St(this.x,e,t),this.y=St(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(St(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(St(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*i+e.x,this.y=s*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class oi{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,o,a){let c=n[i+0],f=n[i+1],h=n[i+2],d=n[i+3];const p=s[o+0],g=s[o+1],y=s[o+2],M=s[o+3];if(a===0){e[t+0]=c,e[t+1]=f,e[t+2]=h,e[t+3]=d;return}if(a===1){e[t+0]=p,e[t+1]=g,e[t+2]=y,e[t+3]=M;return}if(d!==M||c!==p||f!==g||h!==y){let _=1-a;const v=c*p+f*g+h*y+d*M,S=v>=0?1:-1,w=1-v*v;if(w>Number.EPSILON){const D=Math.sqrt(w),L=Math.atan2(D,v*S);_=Math.sin(_*L)/D,a=Math.sin(a*L)/D}const E=a*S;if(c=c*_+p*E,f=f*_+g*E,h=h*_+y*E,d=d*_+M*E,_===1-a){const D=1/Math.sqrt(c*c+f*f+h*h+d*d);c*=D,f*=D,h*=D,d*=D}}e[t]=c,e[t+1]=f,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,i,s,o){const a=n[i],c=n[i+1],f=n[i+2],h=n[i+3],d=s[o],p=s[o+1],g=s[o+2],y=s[o+3];return e[t]=a*y+h*d+c*g-f*p,e[t+1]=c*y+h*p+f*d-a*g,e[t+2]=f*y+h*g+a*p-c*d,e[t+3]=h*y-a*d-c*p-f*g,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,i=e._y,s=e._z,o=e._order,a=Math.cos,c=Math.sin,f=a(n/2),h=a(i/2),d=a(s/2),p=c(n/2),g=c(i/2),y=c(s/2);switch(o){case"XYZ":this._x=p*h*d+f*g*y,this._y=f*g*d-p*h*y,this._z=f*h*y+p*g*d,this._w=f*h*d-p*g*y;break;case"YXZ":this._x=p*h*d+f*g*y,this._y=f*g*d-p*h*y,this._z=f*h*y-p*g*d,this._w=f*h*d+p*g*y;break;case"ZXY":this._x=p*h*d-f*g*y,this._y=f*g*d+p*h*y,this._z=f*h*y+p*g*d,this._w=f*h*d-p*g*y;break;case"ZYX":this._x=p*h*d-f*g*y,this._y=f*g*d+p*h*y,this._z=f*h*y-p*g*d,this._w=f*h*d+p*g*y;break;case"YZX":this._x=p*h*d+f*g*y,this._y=f*g*d+p*h*y,this._z=f*h*y-p*g*d,this._w=f*h*d-p*g*y;break;case"XZY":this._x=p*h*d-f*g*y,this._y=f*g*d-p*h*y,this._z=f*h*y+p*g*d,this._w=f*h*d+p*g*y;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],i=t[4],s=t[8],o=t[1],a=t[5],c=t[9],f=t[2],h=t[6],d=t[10],p=n+a+d;if(p>0){const g=.5/Math.sqrt(p+1);this._w=.25/g,this._x=(h-c)*g,this._y=(s-f)*g,this._z=(o-i)*g}else if(n>a&&n>d){const g=2*Math.sqrt(1+n-a-d);this._w=(h-c)/g,this._x=.25*g,this._y=(i+o)/g,this._z=(s+f)/g}else if(a>d){const g=2*Math.sqrt(1+a-n-d);this._w=(s-f)/g,this._x=(i+o)/g,this._y=.25*g,this._z=(c+h)/g}else{const g=2*Math.sqrt(1+d-n-a);this._w=(o-i)/g,this._x=(s+f)/g,this._y=(c+h)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(St(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,i=e._y,s=e._z,o=e._w,a=t._x,c=t._y,f=t._z,h=t._w;return this._x=n*h+o*a+i*f-s*c,this._y=i*h+o*c+s*a-n*f,this._z=s*h+o*f+n*c-i*a,this._w=o*h-n*a-i*c-s*f,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,i=this._y,s=this._z,o=this._w;let a=o*e._w+n*e._x+i*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=s,this;const c=1-a*a;if(c<=Number.EPSILON){const g=1-t;return this._w=g*o+t*this._w,this._x=g*n+t*this._x,this._y=g*i+t*this._y,this._z=g*s+t*this._z,this.normalize(),this}const f=Math.sqrt(c),h=Math.atan2(f,a),d=Math.sin((1-t)*h)/f,p=Math.sin(t*h)/f;return this._w=o*d+this._w*p,this._x=n*d+this._x*p,this._y=i*d+this._y*p,this._z=s*d+this._z*p,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class H{constructor(e=0,t=0,n=0){H.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Zu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Zu.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,i=this.z,s=e.x,o=e.y,a=e.z,c=e.w,f=2*(o*i-a*n),h=2*(a*t-s*i),d=2*(s*n-o*t);return this.x=t+c*f+o*d-a*h,this.y=n+c*h+a*f-s*d,this.z=i+c*d+s*h-o*f,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=St(this.x,e.x,t.x),this.y=St(this.y,e.y,t.y),this.z=St(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=St(this.x,e,t),this.y=St(this.y,e,t),this.z=St(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(St(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,i=e.y,s=e.z,o=t.x,a=t.y,c=t.z;return this.x=i*c-s*a,this.y=s*o-n*c,this.z=n*a-i*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ec.copy(this).projectOnVector(e),this.sub(ec)}reflect(e){return this.sub(ec.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(St(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ec=new H,Zu=new oi;class vt{constructor(e,t,n,i,s,o,a,c,f){vt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,o,a,c,f)}set(e,t,n,i,s,o,a,c,f){const h=this.elements;return h[0]=e,h[1]=i,h[2]=a,h[3]=t,h[4]=s,h[5]=c,h[6]=n,h[7]=o,h[8]=f,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,s=this.elements,o=n[0],a=n[3],c=n[6],f=n[1],h=n[4],d=n[7],p=n[2],g=n[5],y=n[8],M=i[0],_=i[3],v=i[6],S=i[1],w=i[4],E=i[7],D=i[2],L=i[5],B=i[8];return s[0]=o*M+a*S+c*D,s[3]=o*_+a*w+c*L,s[6]=o*v+a*E+c*B,s[1]=f*M+h*S+d*D,s[4]=f*_+h*w+d*L,s[7]=f*v+h*E+d*B,s[2]=p*M+g*S+y*D,s[5]=p*_+g*w+y*L,s[8]=p*v+g*E+y*B,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],c=e[6],f=e[7],h=e[8];return t*o*h-t*a*f-n*s*h+n*a*c+i*s*f-i*o*c}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],c=e[6],f=e[7],h=e[8],d=h*o-a*f,p=a*c-h*s,g=f*s-o*c,y=t*d+n*p+i*g;if(y===0)return this.set(0,0,0,0,0,0,0,0,0);const M=1/y;return e[0]=d*M,e[1]=(i*f-h*n)*M,e[2]=(a*n-i*o)*M,e[3]=p*M,e[4]=(h*t-i*c)*M,e[5]=(i*s-a*t)*M,e[6]=g*M,e[7]=(n*c-f*t)*M,e[8]=(o*t-n*s)*M,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,o,a){const c=Math.cos(s),f=Math.sin(s);return this.set(n*c,n*f,-n*(c*o+f*a)+o+e,-i*f,i*c,-i*(-f*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(tc.makeScale(e,t)),this}rotate(e){return this.premultiply(tc.makeRotation(-e)),this}translate(e,t){return this.premultiply(tc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const tc=new vt;function Ph(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function Xs(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function Em(){const r=Xs("canvas");return r.style.display="block",r}const Ju={};function Ks(r){r in Ju||(Ju[r]=!0,console.warn(r))}function Tm(r,e,t){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(e,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}const Qu=new vt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ef=new vt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function wm(){const r={enabled:!0,workingColorSpace:Rn,spaces:{},convert:function(i,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===Ot&&(i.r=Di(i.r),i.g=Di(i.g),i.b=Di(i.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ot&&(i.r=Yr(i.r),i.g=Yr(i.g),i.b=Yr(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===$i?aa:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,o){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,s){return Ks("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),r.workingToColorSpace(i,s)},toWorkingColorSpace:function(i,s){return Ks("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),r.colorSpaceToWorking(i,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[Rn]:{primaries:e,whitePoint:n,transfer:aa,toXYZ:Qu,fromXYZ:ef,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:hn},outputColorSpaceConfig:{drawingBufferColorSpace:hn}},[hn]:{primaries:e,whitePoint:n,transfer:Ot,toXYZ:Qu,fromXYZ:ef,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:hn}}}),r}const It=wm();function Di(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function Yr(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}let Rr;class Am{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Rr===void 0&&(Rr=Xs("canvas")),Rr.width=e.width,Rr.height=e.height;const i=Rr.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=Rr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Xs("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let o=0;o<s.length;o++)s[o]=Di(s[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Di(t[n]/255)*255):t[n]=Di(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Rm=0;class Zl{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Rm++}),this.uuid=si(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?s.push(nc(i[o].image)):s.push(nc(i[o]))}else s=nc(i);n.url=s}return t||(e.images[this.uuid]=n),n}}function nc(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Am.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Cm=0;const ic=new H;class ln extends br{constructor(e=ln.DEFAULT_IMAGE,t=ln.DEFAULT_MAPPING,n=Ji,i=Ji,s=cn,o=Kn,a=kn,c=li,f=ln.DEFAULT_ANISOTROPY,h=$i){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Cm++}),this.uuid=si(),this.name="",this.source=new Zl(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=o,this.anisotropy=f,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ht(0,0),this.repeat=new ht(1,1),this.center=new ht(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new vt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(ic).x}get height(){return this.source.getSize(ic).y}get depth(){return this.source.getSize(ic).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==yh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ui:e.x=e.x-Math.floor(e.x);break;case Ji:e.x=e.x<0?0:1;break;case sa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ui:e.y=e.y-Math.floor(e.y);break;case Ji:e.y=e.y<0?0:1;break;case sa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}ln.DEFAULT_IMAGE=null;ln.DEFAULT_MAPPING=yh;ln.DEFAULT_ANISOTROPY=1;class Dt{constructor(e=0,t=0,n=0,i=1){Dt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,s;const c=e.elements,f=c[0],h=c[4],d=c[8],p=c[1],g=c[5],y=c[9],M=c[2],_=c[6],v=c[10];if(Math.abs(h-p)<.01&&Math.abs(d-M)<.01&&Math.abs(y-_)<.01){if(Math.abs(h+p)<.1&&Math.abs(d+M)<.1&&Math.abs(y+_)<.1&&Math.abs(f+g+v-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const w=(f+1)/2,E=(g+1)/2,D=(v+1)/2,L=(h+p)/4,B=(d+M)/4,k=(y+_)/4;return w>E&&w>D?w<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(w),i=L/n,s=B/n):E>D?E<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(E),n=L/i,s=k/i):D<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(D),n=B/s,i=k/s),this.set(n,i,s,t),this}let S=Math.sqrt((_-y)*(_-y)+(d-M)*(d-M)+(p-h)*(p-h));return Math.abs(S)<.001&&(S=1),this.x=(_-y)/S,this.y=(d-M)/S,this.z=(p-h)/S,this.w=Math.acos((f+g+v-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=St(this.x,e.x,t.x),this.y=St(this.y,e.y,t.y),this.z=St(this.z,e.z,t.z),this.w=St(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=St(this.x,e,t),this.y=St(this.y,e,t),this.z=St(this.z,e,t),this.w=St(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(St(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Pm extends br{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:cn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Dt(0,0,e,t),this.scissorTest=!1,this.viewport=new Dt(0,0,e,t);const i={width:e,height:t,depth:n.depth},s=new ln(i);this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){const t={minFilter:cn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const i=Object.assign({},e.textures[t].image);this.textures[t].source=new Zl(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ui extends Pm{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Ih extends ln{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=An,this.minFilter=An,this.wrapR=Ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Jl extends ln{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=An,this.minFilter=An,this.wrapR=Ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class In{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Jn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Jn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Jn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Jn):Jn.fromBufferAttribute(s,o),Jn.applyMatrix4(e.matrixWorld),this.expandByPoint(Jn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),yo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),yo.copy(n.boundingBox)),yo.applyMatrix4(e.matrixWorld),this.union(yo)}const i=e.children;for(let s=0,o=i.length;s<o;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Jn),Jn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ss),xo.subVectors(this.max,Ss),Cr.subVectors(e.a,Ss),Pr.subVectors(e.b,Ss),Ir.subVectors(e.c,Ss),Hi.subVectors(Pr,Cr),Gi.subVectors(Ir,Pr),lr.subVectors(Cr,Ir);let t=[0,-Hi.z,Hi.y,0,-Gi.z,Gi.y,0,-lr.z,lr.y,Hi.z,0,-Hi.x,Gi.z,0,-Gi.x,lr.z,0,-lr.x,-Hi.y,Hi.x,0,-Gi.y,Gi.x,0,-lr.y,lr.x,0];return!rc(t,Cr,Pr,Ir,xo)||(t=[1,0,0,0,1,0,0,0,1],!rc(t,Cr,Pr,Ir,xo))?!1:(Mo.crossVectors(Hi,Gi),t=[Mo.x,Mo.y,Mo.z],rc(t,Cr,Pr,Ir,xo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Jn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Jn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Mi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Mi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Mi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Mi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Mi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Mi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Mi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Mi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Mi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Mi=[new H,new H,new H,new H,new H,new H,new H,new H],Jn=new H,yo=new In,Cr=new H,Pr=new H,Ir=new H,Hi=new H,Gi=new H,lr=new H,Ss=new H,xo=new H,Mo=new H,ur=new H;function rc(r,e,t,n,i){for(let s=0,o=r.length-3;s<=o;s+=3){ur.fromArray(r,s);const a=i.x*Math.abs(ur.x)+i.y*Math.abs(ur.y)+i.z*Math.abs(ur.z),c=e.dot(ur),f=t.dot(ur),h=n.dot(ur);if(Math.max(-Math.max(c,f,h),Math.min(c,f,h))>a)return!1}return!0}const Im=new In,Es=new H,sc=new H;class fi{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Im.setFromPoints(e).getCenter(n);let i=0;for(let s=0,o=e.length;s<o;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Es.subVectors(e,this.center);const t=Es.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Es,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(sc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Es.copy(e.center).add(sc)),this.expandByPoint(Es.copy(e.center).sub(sc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const bi=new H,oc=new H,bo=new H,Wi=new H,ac=new H,So=new H,cc=new H;class qs{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,bi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=bi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(bi.copy(this.origin).addScaledVector(this.direction,t),bi.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){oc.copy(e).add(t).multiplyScalar(.5),bo.copy(t).sub(e).normalize(),Wi.copy(this.origin).sub(oc);const s=e.distanceTo(t)*.5,o=-this.direction.dot(bo),a=Wi.dot(this.direction),c=-Wi.dot(bo),f=Wi.lengthSq(),h=Math.abs(1-o*o);let d,p,g,y;if(h>0)if(d=o*c-a,p=o*a-c,y=s*h,d>=0)if(p>=-y)if(p<=y){const M=1/h;d*=M,p*=M,g=d*(d+o*p+2*a)+p*(o*d+p+2*c)+f}else p=s,d=Math.max(0,-(o*p+a)),g=-d*d+p*(p+2*c)+f;else p=-s,d=Math.max(0,-(o*p+a)),g=-d*d+p*(p+2*c)+f;else p<=-y?(d=Math.max(0,-(-o*s+a)),p=d>0?-s:Math.min(Math.max(-s,-c),s),g=-d*d+p*(p+2*c)+f):p<=y?(d=0,p=Math.min(Math.max(-s,-c),s),g=p*(p+2*c)+f):(d=Math.max(0,-(o*s+a)),p=d>0?s:Math.min(Math.max(-s,-c),s),g=-d*d+p*(p+2*c)+f);else p=o>0?-s:s,d=Math.max(0,-(o*p+a)),g=-d*d+p*(p+2*c)+f;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(oc).addScaledVector(bo,p),g}intersectSphere(e,t){bi.subVectors(e.center,this.origin);const n=bi.dot(this.direction),i=bi.dot(bi)-n*n,s=e.radius*e.radius;if(i>s)return null;const o=Math.sqrt(s-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,s,o,a,c;const f=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,p=this.origin;return f>=0?(n=(e.min.x-p.x)*f,i=(e.max.x-p.x)*f):(n=(e.max.x-p.x)*f,i=(e.min.x-p.x)*f),h>=0?(s=(e.min.y-p.y)*h,o=(e.max.y-p.y)*h):(s=(e.max.y-p.y)*h,o=(e.min.y-p.y)*h),n>o||s>i||((s>n||isNaN(n))&&(n=s),(o<i||isNaN(i))&&(i=o),d>=0?(a=(e.min.z-p.z)*d,c=(e.max.z-p.z)*d):(a=(e.max.z-p.z)*d,c=(e.min.z-p.z)*d),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,bi)!==null}intersectTriangle(e,t,n,i,s){ac.subVectors(t,e),So.subVectors(n,e),cc.crossVectors(ac,So);let o=this.direction.dot(cc),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Wi.subVectors(this.origin,e);const c=a*this.direction.dot(So.crossVectors(Wi,So));if(c<0)return null;const f=a*this.direction.dot(ac.cross(Wi));if(f<0||c+f>o)return null;const h=-a*Wi.dot(cc);return h<0?null:this.at(h/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class dt{constructor(e,t,n,i,s,o,a,c,f,h,d,p,g,y,M,_){dt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,o,a,c,f,h,d,p,g,y,M,_)}set(e,t,n,i,s,o,a,c,f,h,d,p,g,y,M,_){const v=this.elements;return v[0]=e,v[4]=t,v[8]=n,v[12]=i,v[1]=s,v[5]=o,v[9]=a,v[13]=c,v[2]=f,v[6]=h,v[10]=d,v[14]=p,v[3]=g,v[7]=y,v[11]=M,v[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new dt().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,i=1/Dr.setFromMatrixColumn(e,0).length(),s=1/Dr.setFromMatrixColumn(e,1).length(),o=1/Dr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,i=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),f=Math.sin(i),h=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){const p=o*h,g=o*d,y=a*h,M=a*d;t[0]=c*h,t[4]=-c*d,t[8]=f,t[1]=g+y*f,t[5]=p-M*f,t[9]=-a*c,t[2]=M-p*f,t[6]=y+g*f,t[10]=o*c}else if(e.order==="YXZ"){const p=c*h,g=c*d,y=f*h,M=f*d;t[0]=p+M*a,t[4]=y*a-g,t[8]=o*f,t[1]=o*d,t[5]=o*h,t[9]=-a,t[2]=g*a-y,t[6]=M+p*a,t[10]=o*c}else if(e.order==="ZXY"){const p=c*h,g=c*d,y=f*h,M=f*d;t[0]=p-M*a,t[4]=-o*d,t[8]=y+g*a,t[1]=g+y*a,t[5]=o*h,t[9]=M-p*a,t[2]=-o*f,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){const p=o*h,g=o*d,y=a*h,M=a*d;t[0]=c*h,t[4]=y*f-g,t[8]=p*f+M,t[1]=c*d,t[5]=M*f+p,t[9]=g*f-y,t[2]=-f,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){const p=o*c,g=o*f,y=a*c,M=a*f;t[0]=c*h,t[4]=M-p*d,t[8]=y*d+g,t[1]=d,t[5]=o*h,t[9]=-a*h,t[2]=-f*h,t[6]=g*d+y,t[10]=p-M*d}else if(e.order==="XZY"){const p=o*c,g=o*f,y=a*c,M=a*f;t[0]=c*h,t[4]=-d,t[8]=f*h,t[1]=p*d+M,t[5]=o*h,t[9]=g*d-y,t[2]=y*d-g,t[6]=a*h,t[10]=M*d+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Dm,e,Lm)}lookAt(e,t,n){const i=this.elements;return Nn.subVectors(e,t),Nn.lengthSq()===0&&(Nn.z=1),Nn.normalize(),Xi.crossVectors(n,Nn),Xi.lengthSq()===0&&(Math.abs(n.z)===1?Nn.x+=1e-4:Nn.z+=1e-4,Nn.normalize(),Xi.crossVectors(n,Nn)),Xi.normalize(),Eo.crossVectors(Nn,Xi),i[0]=Xi.x,i[4]=Eo.x,i[8]=Nn.x,i[1]=Xi.y,i[5]=Eo.y,i[9]=Nn.y,i[2]=Xi.z,i[6]=Eo.z,i[10]=Nn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,s=this.elements,o=n[0],a=n[4],c=n[8],f=n[12],h=n[1],d=n[5],p=n[9],g=n[13],y=n[2],M=n[6],_=n[10],v=n[14],S=n[3],w=n[7],E=n[11],D=n[15],L=i[0],B=i[4],k=i[8],P=i[12],A=i[1],O=i[5],X=i[9],Y=i[13],ee=i[2],ae=i[6],se=i[10],Me=i[14],ie=i[3],we=i[7],Ne=i[11],Qe=i[15];return s[0]=o*L+a*A+c*ee+f*ie,s[4]=o*B+a*O+c*ae+f*we,s[8]=o*k+a*X+c*se+f*Ne,s[12]=o*P+a*Y+c*Me+f*Qe,s[1]=h*L+d*A+p*ee+g*ie,s[5]=h*B+d*O+p*ae+g*we,s[9]=h*k+d*X+p*se+g*Ne,s[13]=h*P+d*Y+p*Me+g*Qe,s[2]=y*L+M*A+_*ee+v*ie,s[6]=y*B+M*O+_*ae+v*we,s[10]=y*k+M*X+_*se+v*Ne,s[14]=y*P+M*Y+_*Me+v*Qe,s[3]=S*L+w*A+E*ee+D*ie,s[7]=S*B+w*O+E*ae+D*we,s[11]=S*k+w*X+E*se+D*Ne,s[15]=S*P+w*Y+E*Me+D*Qe,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],o=e[1],a=e[5],c=e[9],f=e[13],h=e[2],d=e[6],p=e[10],g=e[14],y=e[3],M=e[7],_=e[11],v=e[15];return y*(+s*c*d-i*f*d-s*a*p+n*f*p+i*a*g-n*c*g)+M*(+t*c*g-t*f*p+s*o*p-i*o*g+i*f*h-s*c*h)+_*(+t*f*d-t*a*g-s*o*d+n*o*g+s*a*h-n*f*h)+v*(-i*a*h-t*c*d+t*a*p+i*o*d-n*o*p+n*c*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],c=e[6],f=e[7],h=e[8],d=e[9],p=e[10],g=e[11],y=e[12],M=e[13],_=e[14],v=e[15],S=d*_*f-M*p*f+M*c*g-a*_*g-d*c*v+a*p*v,w=y*p*f-h*_*f-y*c*g+o*_*g+h*c*v-o*p*v,E=h*M*f-y*d*f+y*a*g-o*M*g-h*a*v+o*d*v,D=y*d*c-h*M*c-y*a*p+o*M*p+h*a*_-o*d*_,L=t*S+n*w+i*E+s*D;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const B=1/L;return e[0]=S*B,e[1]=(M*p*s-d*_*s-M*i*g+n*_*g+d*i*v-n*p*v)*B,e[2]=(a*_*s-M*c*s+M*i*f-n*_*f-a*i*v+n*c*v)*B,e[3]=(d*c*s-a*p*s-d*i*f+n*p*f+a*i*g-n*c*g)*B,e[4]=w*B,e[5]=(h*_*s-y*p*s+y*i*g-t*_*g-h*i*v+t*p*v)*B,e[6]=(y*c*s-o*_*s-y*i*f+t*_*f+o*i*v-t*c*v)*B,e[7]=(o*p*s-h*c*s+h*i*f-t*p*f-o*i*g+t*c*g)*B,e[8]=E*B,e[9]=(y*d*s-h*M*s-y*n*g+t*M*g+h*n*v-t*d*v)*B,e[10]=(o*M*s-y*a*s+y*n*f-t*M*f-o*n*v+t*a*v)*B,e[11]=(h*a*s-o*d*s-h*n*f+t*d*f+o*n*g-t*a*g)*B,e[12]=D*B,e[13]=(h*M*i-y*d*i+y*n*p-t*M*p-h*n*_+t*d*_)*B,e[14]=(y*a*i-o*M*i-y*n*c+t*M*c+o*n*_-t*a*_)*B,e[15]=(o*d*i-h*a*i+h*n*c-t*d*c-o*n*p+t*a*p)*B,this}scale(e){const t=this.elements,n=e.x,i=e.y,s=e.z;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),i=Math.sin(t),s=1-n,o=e.x,a=e.y,c=e.z,f=s*o,h=s*a;return this.set(f*o+n,f*a-i*c,f*c+i*a,0,f*a+i*c,h*a+n,h*c-i*o,0,f*c-i*a,h*c+i*o,s*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,o){return this.set(1,n,s,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){const i=this.elements,s=t._x,o=t._y,a=t._z,c=t._w,f=s+s,h=o+o,d=a+a,p=s*f,g=s*h,y=s*d,M=o*h,_=o*d,v=a*d,S=c*f,w=c*h,E=c*d,D=n.x,L=n.y,B=n.z;return i[0]=(1-(M+v))*D,i[1]=(g+E)*D,i[2]=(y-w)*D,i[3]=0,i[4]=(g-E)*L,i[5]=(1-(p+v))*L,i[6]=(_+S)*L,i[7]=0,i[8]=(y+w)*B,i[9]=(_-S)*B,i[10]=(1-(p+M))*B,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){const i=this.elements;let s=Dr.set(i[0],i[1],i[2]).length();const o=Dr.set(i[4],i[5],i[6]).length(),a=Dr.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),e.x=i[12],e.y=i[13],e.z=i[14],Qn.copy(this);const f=1/s,h=1/o,d=1/a;return Qn.elements[0]*=f,Qn.elements[1]*=f,Qn.elements[2]*=f,Qn.elements[4]*=h,Qn.elements[5]*=h,Qn.elements[6]*=h,Qn.elements[8]*=d,Qn.elements[9]*=d,Qn.elements[10]*=d,t.setFromRotationMatrix(Qn),n.x=s,n.y=o,n.z=a,this}makePerspective(e,t,n,i,s,o,a=gi,c=!1){const f=this.elements,h=2*s/(t-e),d=2*s/(n-i),p=(t+e)/(t-e),g=(n+i)/(n-i);let y,M;if(c)y=s/(o-s),M=o*s/(o-s);else if(a===gi)y=-(o+s)/(o-s),M=-2*o*s/(o-s);else if(a===ca)y=-o/(o-s),M=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return f[0]=h,f[4]=0,f[8]=p,f[12]=0,f[1]=0,f[5]=d,f[9]=g,f[13]=0,f[2]=0,f[6]=0,f[10]=y,f[14]=M,f[3]=0,f[7]=0,f[11]=-1,f[15]=0,this}makeOrthographic(e,t,n,i,s,o,a=gi,c=!1){const f=this.elements,h=2/(t-e),d=2/(n-i),p=-(t+e)/(t-e),g=-(n+i)/(n-i);let y,M;if(c)y=1/(o-s),M=o/(o-s);else if(a===gi)y=-2/(o-s),M=-(o+s)/(o-s);else if(a===ca)y=-1/(o-s),M=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return f[0]=h,f[4]=0,f[8]=0,f[12]=p,f[1]=0,f[5]=d,f[9]=0,f[13]=g,f[2]=0,f[6]=0,f[10]=y,f[14]=M,f[3]=0,f[7]=0,f[11]=0,f[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Dr=new H,Qn=new dt,Dm=new H(0,0,0),Lm=new H(1,1,1),Xi=new H,Eo=new H,Nn=new H,tf=new dt,nf=new oi;class jn{constructor(e=0,t=0,n=0,i=jn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const i=e.elements,s=i[0],o=i[4],a=i[8],c=i[1],f=i[5],h=i[9],d=i[2],p=i[6],g=i[10];switch(t){case"XYZ":this._y=Math.asin(St(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,g),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(p,f),this._z=0);break;case"YXZ":this._x=Math.asin(-St(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,g),this._z=Math.atan2(c,f)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(St(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-d,g),this._z=Math.atan2(-o,f)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-St(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(p,g),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,f));break;case"YZX":this._z=Math.asin(St(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,f),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(a,g));break;case"XZY":this._z=Math.asin(-St(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,f),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,g),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return tf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(tf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return nf.setFromEuler(this),this.setFromQuaternion(nf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}jn.DEFAULT_ORDER="XYZ";class Ql{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Um=0;const rf=new H,Lr=new oi,Si=new dt,To=new H,Ts=new H,Nm=new H,Fm=new oi,sf=new H(1,0,0),of=new H(0,1,0),af=new H(0,0,1),cf={type:"added"},Om={type:"removed"},Ur={type:"childadded",child:null},lc={type:"childremoved",child:null};class $t extends br{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Um++}),this.uuid=si(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=$t.DEFAULT_UP.clone();const e=new H,t=new jn,n=new oi,i=new H(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new dt},normalMatrix:{value:new vt}}),this.matrix=new dt,this.matrixWorld=new dt,this.matrixAutoUpdate=$t.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=$t.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ql,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Lr.setFromAxisAngle(e,t),this.quaternion.multiply(Lr),this}rotateOnWorldAxis(e,t){return Lr.setFromAxisAngle(e,t),this.quaternion.premultiply(Lr),this}rotateX(e){return this.rotateOnAxis(sf,e)}rotateY(e){return this.rotateOnAxis(of,e)}rotateZ(e){return this.rotateOnAxis(af,e)}translateOnAxis(e,t){return rf.copy(e).applyQuaternion(this.quaternion),this.position.add(rf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(sf,e)}translateY(e){return this.translateOnAxis(of,e)}translateZ(e){return this.translateOnAxis(af,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Si.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?To.copy(e):To.set(e,t,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Ts.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Si.lookAt(Ts,To,this.up):Si.lookAt(To,Ts,this.up),this.quaternion.setFromRotationMatrix(Si),i&&(Si.extractRotation(i.matrixWorld),Lr.setFromRotationMatrix(Si),this.quaternion.premultiply(Lr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(cf),Ur.child=e,this.dispatchEvent(Ur),Ur.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Om),lc.child=e,this.dispatchEvent(lc),lc.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Si.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Si.multiply(e.parent.matrixWorld)),e.applyMatrix4(Si),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(cf),Ur.child=e,this.dispatchEvent(Ur),Ur.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ts,e,Nm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ts,Fm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let f=0,h=c.length;f<h;f++){const d=c[f];s(e.shapes,d)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,f=this.material.length;c<f;c++)a.push(s(e.materials,this.material[c]));i.material=a}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];i.animations.push(s(e.animations,c))}}if(t){const a=o(e.geometries),c=o(e.materials),f=o(e.textures),h=o(e.images),d=o(e.shapes),p=o(e.skeletons),g=o(e.animations),y=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),f.length>0&&(n.textures=f),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),p.length>0&&(n.skeletons=p),g.length>0&&(n.animations=g),y.length>0&&(n.nodes=y)}return n.object=i,n;function o(a){const c=[];for(const f in a){const h=a[f];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const i=e.children[n];this.add(i.clone())}return this}}$t.DEFAULT_UP=new H(0,1,0);$t.DEFAULT_MATRIX_AUTO_UPDATE=!0;$t.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const ei=new H,Ei=new H,uc=new H,Ti=new H,Nr=new H,Fr=new H,lf=new H,fc=new H,hc=new H,dc=new H,pc=new Dt,mc=new Dt,gc=new Dt;class ni{constructor(e=new H,t=new H,n=new H){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),ei.subVectors(e,t),i.cross(ei);const s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,t,n,i,s){ei.subVectors(i,t),Ei.subVectors(n,t),uc.subVectors(e,t);const o=ei.dot(ei),a=ei.dot(Ei),c=ei.dot(uc),f=Ei.dot(Ei),h=Ei.dot(uc),d=o*f-a*a;if(d===0)return s.set(0,0,0),null;const p=1/d,g=(f*c-a*h)*p,y=(o*h-a*c)*p;return s.set(1-g-y,y,g)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Ti)===null?!1:Ti.x>=0&&Ti.y>=0&&Ti.x+Ti.y<=1}static getInterpolation(e,t,n,i,s,o,a,c){return this.getBarycoord(e,t,n,i,Ti)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Ti.x),c.addScaledVector(o,Ti.y),c.addScaledVector(a,Ti.z),c)}static getInterpolatedAttribute(e,t,n,i,s,o){return pc.setScalar(0),mc.setScalar(0),gc.setScalar(0),pc.fromBufferAttribute(e,t),mc.fromBufferAttribute(e,n),gc.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(pc,s.x),o.addScaledVector(mc,s.y),o.addScaledVector(gc,s.z),o}static isFrontFacing(e,t,n,i){return ei.subVectors(n,t),Ei.subVectors(e,t),ei.cross(Ei).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ei.subVectors(this.c,this.b),Ei.subVectors(this.a,this.b),ei.cross(Ei).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return ni.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return ni.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return ni.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return ni.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return ni.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,i=this.b,s=this.c;let o,a;Nr.subVectors(i,n),Fr.subVectors(s,n),fc.subVectors(e,n);const c=Nr.dot(fc),f=Fr.dot(fc);if(c<=0&&f<=0)return t.copy(n);hc.subVectors(e,i);const h=Nr.dot(hc),d=Fr.dot(hc);if(h>=0&&d<=h)return t.copy(i);const p=c*d-h*f;if(p<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(n).addScaledVector(Nr,o);dc.subVectors(e,s);const g=Nr.dot(dc),y=Fr.dot(dc);if(y>=0&&g<=y)return t.copy(s);const M=g*f-c*y;if(M<=0&&f>=0&&y<=0)return a=f/(f-y),t.copy(n).addScaledVector(Fr,a);const _=h*y-g*d;if(_<=0&&d-h>=0&&g-y>=0)return lf.subVectors(s,i),a=(d-h)/(d-h+(g-y)),t.copy(i).addScaledVector(lf,a);const v=1/(_+M+p);return o=M*v,a=p*v,t.copy(n).addScaledVector(Nr,o).addScaledVector(Fr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Dh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ki={h:0,s:0,l:0},wo={h:0,s:0,l:0};function vc(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+(e-r)*6*t:t<1/2?e:t<2/3?r+(e-r)*6*(2/3-t):r}class ot{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=hn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,It.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=It.workingColorSpace){return this.r=e,this.g=t,this.b=n,It.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=It.workingColorSpace){if(e=$l(e,1),t=St(t,0,1),n=St(n,0,1),t===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=vc(o,s,e+1/3),this.g=vc(o,s,e),this.b=vc(o,s,e-1/3)}return It.colorSpaceToWorking(this,i),this}setStyle(e,t=hn){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=i[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=hn){const n=Dh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Di(e.r),this.g=Di(e.g),this.b=Di(e.b),this}copyLinearToSRGB(e){return this.r=Yr(e.r),this.g=Yr(e.g),this.b=Yr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=hn){return It.workingToColorSpace(xn.copy(this),e),Math.round(St(xn.r*255,0,255))*65536+Math.round(St(xn.g*255,0,255))*256+Math.round(St(xn.b*255,0,255))}getHexString(e=hn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=It.workingColorSpace){It.workingToColorSpace(xn.copy(this),t);const n=xn.r,i=xn.g,s=xn.b,o=Math.max(n,i,s),a=Math.min(n,i,s);let c,f;const h=(a+o)/2;if(a===o)c=0,f=0;else{const d=o-a;switch(f=h<=.5?d/(o+a):d/(2-o-a),o){case n:c=(i-s)/d+(i<s?6:0);break;case i:c=(s-n)/d+2;break;case s:c=(n-i)/d+4;break}c/=6}return e.h=c,e.s=f,e.l=h,e}getRGB(e,t=It.workingColorSpace){return It.workingToColorSpace(xn.copy(this),t),e.r=xn.r,e.g=xn.g,e.b=xn.b,e}getStyle(e=hn){It.workingToColorSpace(xn.copy(this),e);const t=xn.r,n=xn.g,i=xn.b;return e!==hn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Ki),this.setHSL(Ki.h+e,Ki.s+t,Ki.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ki),e.getHSL(wo);const n=Fs(Ki.h,wo.h,t),i=Fs(Ki.s,wo.s,t),s=Fs(Ki.l,wo.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const xn=new ot;ot.NAMES=Dh;let Bm=0;class ai extends br{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Bm++}),this.uuid=si(),this.name="",this.type="Material",this.blending=qr,this.side=Li,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=kc,this.blendDst=zc,this.blendEquation=vr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ot(0,0,0),this.blendAlpha=0,this.depthFunc=Zr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=qu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ar,this.stencilZFail=Ar,this.stencilZPass=Ar,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==qr&&(n.blending=this.blending),this.side!==Li&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==kc&&(n.blendSrc=this.blendSrc),this.blendDst!==zc&&(n.blendDst=this.blendDst),this.blendEquation!==vr&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Zr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==qu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ar&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ar&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ar&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){const o=[];for(const a in s){const c=s[a];delete c.metadata,o.push(c)}return o}if(t){const s=i(e.textures),o=i(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const i=t.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Ci extends ai{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jn,this.combine=Vl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Ri=km();function km(){const r=new ArrayBuffer(4),e=new Float32Array(r),t=new Uint32Array(r),n=new Uint32Array(512),i=new Uint32Array(512);for(let c=0;c<256;++c){const f=c-127;f<-27?(n[c]=0,n[c|256]=32768,i[c]=24,i[c|256]=24):f<-14?(n[c]=1024>>-f-14,n[c|256]=1024>>-f-14|32768,i[c]=-f-1,i[c|256]=-f-1):f<=15?(n[c]=f+15<<10,n[c|256]=f+15<<10|32768,i[c]=13,i[c|256]=13):f<128?(n[c]=31744,n[c|256]=64512,i[c]=24,i[c|256]=24):(n[c]=31744,n[c|256]=64512,i[c]=13,i[c|256]=13)}const s=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let c=1;c<1024;++c){let f=c<<13,h=0;for(;(f&8388608)===0;)f<<=1,h-=8388608;f&=-8388609,h+=947912704,s[c]=f|h}for(let c=1024;c<2048;++c)s[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)o[c]=c<<23;o[31]=1199570944,o[32]=2147483648;for(let c=33;c<63;++c)o[c]=2147483648+(c-32<<23);o[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(a[c]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:i,mantissaTable:s,exponentTable:o,offsetTable:a}}function zm(r){Math.abs(r)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),r=St(r,-65504,65504),Ri.floatView[0]=r;const e=Ri.uint32View[0],t=e>>23&511;return Ri.baseTable[t]+((e&8388607)>>Ri.shiftTable[t])}function Vm(r){const e=r>>10;return Ri.uint32View[0]=Ri.mantissaTable[Ri.offsetTable[e]+(r&1023)]+Ri.exponentTable[e],Ri.floatView[0]}class Hm{static toHalfFloat(e){return zm(e)}static fromHalfFloat(e){return Vm(e)}}const tn=new H,Ao=new ht;let Gm=0;class dn{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Gm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=El,this.updateRanges=[],this.gpuType=ii,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ao.fromBufferAttribute(this,t),Ao.applyMatrix3(e),this.setXY(t,Ao.x,Ao.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)tn.fromBufferAttribute(this,t),tn.applyMatrix3(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)tn.fromBufferAttribute(this,t),tn.applyMatrix4(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)tn.fromBufferAttribute(this,t),tn.applyNormalMatrix(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)tn.fromBufferAttribute(this,t),tn.transformDirection(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ti(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Ft(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ti(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ft(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ti(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ft(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ti(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ft(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ti(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ft(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Ft(t,this.array),n=Ft(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=Ft(t,this.array),n=Ft(n,this.array),i=Ft(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e*=this.itemSize,this.normalized&&(t=Ft(t,this.array),n=Ft(n,this.array),i=Ft(i,this.array),s=Ft(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==El&&(e.usage=this.usage),e}}class Lh extends dn{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Uh extends dn{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class qt extends dn{constructor(e,t,n){super(new Float32Array(e),t,n)}}let Wm=0;const Wn=new dt,_c=new $t,Or=new H,Fn=new In,ws=new In,an=new H;class pn extends br{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Wm++}),this.uuid=si(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ph(e)?Uh:Lh)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new vt().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Wn.makeRotationFromQuaternion(e),this.applyMatrix4(Wn),this}rotateX(e){return Wn.makeRotationX(e),this.applyMatrix4(Wn),this}rotateY(e){return Wn.makeRotationY(e),this.applyMatrix4(Wn),this}rotateZ(e){return Wn.makeRotationZ(e),this.applyMatrix4(Wn),this}translate(e,t,n){return Wn.makeTranslation(e,t,n),this.applyMatrix4(Wn),this}scale(e,t,n){return Wn.makeScale(e,t,n),this.applyMatrix4(Wn),this}lookAt(e){return _c.lookAt(e),_c.updateMatrix(),this.applyMatrix4(_c.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Or).negate(),this.translate(Or.x,Or.y,Or.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let i=0,s=e.length;i<s;i++){const o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new qt(n,3))}else{const n=Math.min(e.length,t.count);for(let i=0;i<n;i++){const s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new In);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){const s=t[n];Fn.setFromBufferAttribute(s),this.morphTargetsRelative?(an.addVectors(this.boundingBox.min,Fn.min),this.boundingBox.expandByPoint(an),an.addVectors(this.boundingBox.max,Fn.max),this.boundingBox.expandByPoint(an)):(this.boundingBox.expandByPoint(Fn.min),this.boundingBox.expandByPoint(Fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new fi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(e){const n=this.boundingSphere.center;if(Fn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){const a=t[s];ws.setFromBufferAttribute(a),this.morphTargetsRelative?(an.addVectors(Fn.min,ws.min),Fn.expandByPoint(an),an.addVectors(Fn.max,ws.max),Fn.expandByPoint(an)):(Fn.expandByPoint(ws.min),Fn.expandByPoint(ws.max))}Fn.getCenter(n);let i=0;for(let s=0,o=e.count;s<o;s++)an.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(an));if(t)for(let s=0,o=t.length;s<o;s++){const a=t[s],c=this.morphTargetsRelative;for(let f=0,h=a.count;f<h;f++)an.fromBufferAttribute(a,f),c&&(Or.fromBufferAttribute(e,f),an.add(Or)),i=Math.max(i,n.distanceToSquared(an))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,i=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new dn(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let k=0;k<n.count;k++)a[k]=new H,c[k]=new H;const f=new H,h=new H,d=new H,p=new ht,g=new ht,y=new ht,M=new H,_=new H;function v(k,P,A){f.fromBufferAttribute(n,k),h.fromBufferAttribute(n,P),d.fromBufferAttribute(n,A),p.fromBufferAttribute(s,k),g.fromBufferAttribute(s,P),y.fromBufferAttribute(s,A),h.sub(f),d.sub(f),g.sub(p),y.sub(p);const O=1/(g.x*y.y-y.x*g.y);isFinite(O)&&(M.copy(h).multiplyScalar(y.y).addScaledVector(d,-g.y).multiplyScalar(O),_.copy(d).multiplyScalar(g.x).addScaledVector(h,-y.x).multiplyScalar(O),a[k].add(M),a[P].add(M),a[A].add(M),c[k].add(_),c[P].add(_),c[A].add(_))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let k=0,P=S.length;k<P;++k){const A=S[k],O=A.start,X=A.count;for(let Y=O,ee=O+X;Y<ee;Y+=3)v(e.getX(Y+0),e.getX(Y+1),e.getX(Y+2))}const w=new H,E=new H,D=new H,L=new H;function B(k){D.fromBufferAttribute(i,k),L.copy(D);const P=a[k];w.copy(P),w.sub(D.multiplyScalar(D.dot(P))).normalize(),E.crossVectors(L,P);const O=E.dot(c[k])<0?-1:1;o.setXYZW(k,w.x,w.y,w.z,O)}for(let k=0,P=S.length;k<P;++k){const A=S[k],O=A.start,X=A.count;for(let Y=O,ee=O+X;Y<ee;Y+=3)B(e.getX(Y+0)),B(e.getX(Y+1)),B(e.getX(Y+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new dn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let p=0,g=n.count;p<g;p++)n.setXYZ(p,0,0,0);const i=new H,s=new H,o=new H,a=new H,c=new H,f=new H,h=new H,d=new H;if(e)for(let p=0,g=e.count;p<g;p+=3){const y=e.getX(p+0),M=e.getX(p+1),_=e.getX(p+2);i.fromBufferAttribute(t,y),s.fromBufferAttribute(t,M),o.fromBufferAttribute(t,_),h.subVectors(o,s),d.subVectors(i,s),h.cross(d),a.fromBufferAttribute(n,y),c.fromBufferAttribute(n,M),f.fromBufferAttribute(n,_),a.add(h),c.add(h),f.add(h),n.setXYZ(y,a.x,a.y,a.z),n.setXYZ(M,c.x,c.y,c.z),n.setXYZ(_,f.x,f.y,f.z)}else for(let p=0,g=t.count;p<g;p+=3)i.fromBufferAttribute(t,p+0),s.fromBufferAttribute(t,p+1),o.fromBufferAttribute(t,p+2),h.subVectors(o,s),d.subVectors(i,s),h.cross(d),n.setXYZ(p+0,h.x,h.y,h.z),n.setXYZ(p+1,h.x,h.y,h.z),n.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)an.fromBufferAttribute(e,t),an.normalize(),e.setXYZ(t,an.x,an.y,an.z)}toNonIndexed(){function e(a,c){const f=a.array,h=a.itemSize,d=a.normalized,p=new f.constructor(c.length*h);let g=0,y=0;for(let M=0,_=c.length;M<_;M++){a.isInterleavedBufferAttribute?g=c[M]*a.data.stride+a.offset:g=c[M]*h;for(let v=0;v<h;v++)p[y++]=f[g++]}return new dn(p,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new pn,n=this.index.array,i=this.attributes;for(const a in i){const c=i[a],f=e(c,n);t.setAttribute(a,f)}const s=this.morphAttributes;for(const a in s){const c=[],f=s[a];for(let h=0,d=f.length;h<d;h++){const p=f[h],g=e(p,n);c.push(g)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const f=o[a];t.addGroup(f.start,f.count,f.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const f in c)c[f]!==void 0&&(e[f]=c[f]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const c in n){const f=n[c];e.data.attributes[c]=f.toJSON(e.data)}const i={};let s=!1;for(const c in this.morphAttributes){const f=this.morphAttributes[c],h=[];for(let d=0,p=f.length;d<p;d++){const g=f[d];h.push(g.toJSON(e.data))}h.length>0&&(i[c]=h,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const i=e.attributes;for(const f in i){const h=i[f];this.setAttribute(f,h.clone(t))}const s=e.morphAttributes;for(const f in s){const h=[],d=s[f];for(let p=0,g=d.length;p<g;p++)h.push(d[p].clone(t));this.morphAttributes[f]=h}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let f=0,h=o.length;f<h;f++){const d=o[f];this.addGroup(d.start,d.count,d.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const uf=new dt,fr=new qs,Ro=new fi,ff=new H,Co=new H,Po=new H,Io=new H,yc=new H,Do=new H,hf=new H,Lo=new H;class Sn extends $t{constructor(e=new pn,t=new Ci){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){const a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){const n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);const a=this.morphTargetInfluences;if(s&&a){Do.set(0,0,0);for(let c=0,f=s.length;c<f;c++){const h=a[c],d=s[c];h!==0&&(yc.fromBufferAttribute(d,e),o?Do.addScaledVector(yc,h):Do.addScaledVector(yc.sub(t),h))}t.add(Do)}return t}raycast(e,t){const n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ro.copy(n.boundingSphere),Ro.applyMatrix4(s),fr.copy(e.ray).recast(e.near),!(Ro.containsPoint(fr.origin)===!1&&(fr.intersectSphere(Ro,ff)===null||fr.origin.distanceToSquared(ff)>(e.far-e.near)**2))&&(uf.copy(s).invert(),fr.copy(e.ray).applyMatrix4(uf),!(n.boundingBox!==null&&fr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,fr)))}_computeIntersections(e,t,n){let i;const s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,f=s.attributes.uv,h=s.attributes.uv1,d=s.attributes.normal,p=s.groups,g=s.drawRange;if(a!==null)if(Array.isArray(o))for(let y=0,M=p.length;y<M;y++){const _=p[y],v=o[_.materialIndex],S=Math.max(_.start,g.start),w=Math.min(a.count,Math.min(_.start+_.count,g.start+g.count));for(let E=S,D=w;E<D;E+=3){const L=a.getX(E),B=a.getX(E+1),k=a.getX(E+2);i=Uo(this,v,e,n,f,h,d,L,B,k),i&&(i.faceIndex=Math.floor(E/3),i.face.materialIndex=_.materialIndex,t.push(i))}}else{const y=Math.max(0,g.start),M=Math.min(a.count,g.start+g.count);for(let _=y,v=M;_<v;_+=3){const S=a.getX(_),w=a.getX(_+1),E=a.getX(_+2);i=Uo(this,o,e,n,f,h,d,S,w,E),i&&(i.faceIndex=Math.floor(_/3),t.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let y=0,M=p.length;y<M;y++){const _=p[y],v=o[_.materialIndex],S=Math.max(_.start,g.start),w=Math.min(c.count,Math.min(_.start+_.count,g.start+g.count));for(let E=S,D=w;E<D;E+=3){const L=E,B=E+1,k=E+2;i=Uo(this,v,e,n,f,h,d,L,B,k),i&&(i.faceIndex=Math.floor(E/3),i.face.materialIndex=_.materialIndex,t.push(i))}}else{const y=Math.max(0,g.start),M=Math.min(c.count,g.start+g.count);for(let _=y,v=M;_<v;_+=3){const S=_,w=_+1,E=_+2;i=Uo(this,o,e,n,f,h,d,S,w,E),i&&(i.faceIndex=Math.floor(_/3),t.push(i))}}}}function Xm(r,e,t,n,i,s,o,a){let c;if(e.side===Pn?c=n.intersectTriangle(o,s,i,!0,a):c=n.intersectTriangle(i,s,o,e.side===Li,a),c===null)return null;Lo.copy(a),Lo.applyMatrix4(r.matrixWorld);const f=t.ray.origin.distanceTo(Lo);return f<t.near||f>t.far?null:{distance:f,point:Lo.clone(),object:r}}function Uo(r,e,t,n,i,s,o,a,c,f){r.getVertexPosition(a,Co),r.getVertexPosition(c,Po),r.getVertexPosition(f,Io);const h=Xm(r,e,t,n,Co,Po,Io,hf);if(h){const d=new H;ni.getBarycoord(hf,Co,Po,Io,d),i&&(h.uv=ni.getInterpolatedAttribute(i,a,c,f,d,new ht)),s&&(h.uv1=ni.getInterpolatedAttribute(s,a,c,f,d,new ht)),o&&(h.normal=ni.getInterpolatedAttribute(o,a,c,f,d,new H),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const p={a,b:c,c:f,normal:new H,materialIndex:0};ni.getNormal(Co,Po,Io,p.normal),h.face=p,h.barycoord=d}return h}class tr extends pn{constructor(e=1,t=1,n=1,i=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:o};const a=this;i=Math.floor(i),s=Math.floor(s),o=Math.floor(o);const c=[],f=[],h=[],d=[];let p=0,g=0;y("z","y","x",-1,-1,n,t,e,o,s,0),y("z","y","x",1,-1,n,t,-e,o,s,1),y("x","z","y",1,1,e,n,t,i,o,2),y("x","z","y",1,-1,e,n,-t,i,o,3),y("x","y","z",1,-1,e,t,n,i,s,4),y("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(c),this.setAttribute("position",new qt(f,3)),this.setAttribute("normal",new qt(h,3)),this.setAttribute("uv",new qt(d,2));function y(M,_,v,S,w,E,D,L,B,k,P){const A=E/B,O=D/k,X=E/2,Y=D/2,ee=L/2,ae=B+1,se=k+1;let Me=0,ie=0;const we=new H;for(let Ne=0;Ne<se;Ne++){const Qe=Ne*O-Y;for(let _t=0;_t<ae;_t++){const Lt=_t*A-X;we[M]=Lt*S,we[_]=Qe*w,we[v]=ee,f.push(we.x,we.y,we.z),we[M]=0,we[_]=0,we[v]=L>0?1:-1,h.push(we.x,we.y,we.z),d.push(_t/B),d.push(1-Ne/k),Me+=1}}for(let Ne=0;Ne<k;Ne++)for(let Qe=0;Qe<B;Qe++){const _t=p+Qe+ae*Ne,Lt=p+Qe+ae*(Ne+1),Ht=p+(Qe+1)+ae*(Ne+1),Mt=p+(Qe+1)+ae*Ne;c.push(_t,Lt,Mt),c.push(Lt,Ht,Mt),ie+=6}a.addGroup(g,ie,P),g+=ie,p+=Me}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new tr(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function ts(r){const e={};for(const t in r){e[t]={};for(const n in r[t]){const i=r[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function wn(r){const e={};for(let t=0;t<r.length;t++){const n=ts(r[t]);for(const i in n)e[i]=n[i]}return e}function Km(r){const e=[];for(let t=0;t<r.length;t++)e.push(r[t].clone());return e}function Nh(r){const e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:It.workingColorSpace}const jm={clone:ts,merge:wn};var qm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ym=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class qn extends ai{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=qm,this.fragmentShader=Ym,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ts(e.uniforms),this.uniformsGroups=Km(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class Fh extends $t{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new dt,this.projectionMatrix=new dt,this.projectionMatrixInverse=new dt,this.coordinateSystem=gi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ji=new H,df=new ht,pf=new ht;class bn extends Fh{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=es*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Ns*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return es*2*Math.atan(Math.tan(Ns*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ji.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ji.x,ji.y).multiplyScalar(-e/ji.z),ji.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ji.x,ji.y).multiplyScalar(-e/ji.z)}getViewSize(e,t){return this.getViewBounds(e,df,pf),t.subVectors(pf,df)}setViewOffset(e,t,n,i,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Ns*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,f=o.fullHeight;s+=o.offsetX*i/c,t-=o.offsetY*n/f,i*=o.width/c,n*=o.height/f}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Br=-90,kr=1;class $m extends $t{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new bn(Br,kr,e,t);i.layers=this.layers,this.add(i);const s=new bn(Br,kr,e,t);s.layers=this.layers,this.add(s);const o=new bn(Br,kr,e,t);o.layers=this.layers,this.add(o);const a=new bn(Br,kr,e,t);a.layers=this.layers,this.add(a);const c=new bn(Br,kr,e,t);c.layers=this.layers,this.add(c);const f=new bn(Br,kr,e,t);f.layers=this.layers,this.add(f)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,i,s,o,a,c]=t;for(const f of t)this.remove(f);if(e===gi)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===ca)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const f of t)this.add(f),f.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,c,f,h]=this.children,d=e.getRenderTarget(),p=e.getActiveCubeFace(),g=e.getActiveMipmapLevel(),y=e.xr.enabled;e.xr.enabled=!1;const M=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,s),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,c),e.setRenderTarget(n,4,i),e.render(t,f),n.texture.generateMipmaps=M,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(d,p,g),e.xr.enabled=y,n.texture.needsPMREMUpdate=!0}}class Oh extends ln{constructor(e=[],t=Jr,n,i,s,o,a,c,f,h){super(e,t,n,i,s,o,a,c,f,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Zm extends ui{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Oh(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new tr(5,5,5),s=new qn({name:"CubemapFromEquirect",uniforms:ts(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Pn,blending:Qi});s.uniforms.tEquirect.value=t;const o=new Sn(i,s),a=t.minFilter;return t.minFilter===Kn&&(t.minFilter=cn),new $m(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(s)}}class Pi extends $t{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Jm={type:"move"};class xc{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Pi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Pi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Pi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,s=null,o=null;const a=this._targetRay,c=this._grip,f=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(f&&e.hand){o=!0;for(const M of e.hand.values()){const _=t.getJointPose(M,n),v=this._getHandJoint(f,M);_!==null&&(v.matrix.fromArray(_.transform.matrix),v.matrix.decompose(v.position,v.rotation,v.scale),v.matrixWorldNeedsUpdate=!0,v.jointRadius=_.radius),v.visible=_!==null}const h=f.joints["index-finger-tip"],d=f.joints["thumb-tip"],p=h.position.distanceTo(d.position),g=.02,y=.005;f.inputState.pinching&&p>g+y?(f.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!f.inputState.pinching&&p<=g-y&&(f.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Jm)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=s!==null),f!==null&&(f.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Pi;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class Qm extends $t{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new jn,this.environmentIntensity=1,this.environmentRotation=new jn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class eg{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=El,this.updateRanges=[],this.version=0,this.uuid=si()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,s=this.stride;i<s;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=si()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=si()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Tn=new H;class eu{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Tn.fromBufferAttribute(this,t),Tn.applyMatrix4(e),this.setXYZ(t,Tn.x,Tn.y,Tn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Tn.fromBufferAttribute(this,t),Tn.applyNormalMatrix(e),this.setXYZ(t,Tn.x,Tn.y,Tn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Tn.fromBufferAttribute(this,t),Tn.transformDirection(e),this.setXYZ(t,Tn.x,Tn.y,Tn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=ti(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Ft(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Ft(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Ft(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Ft(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Ft(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=ti(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=ti(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=ti(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=ti(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ft(t,this.array),n=Ft(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ft(t,this.array),n=Ft(n,this.array),i=Ft(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ft(t,this.array),n=Ft(n,this.array),i=Ft(i,this.array),s=Ft(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return new dn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new eu(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}const mf=new H,gf=new Dt,vf=new Dt,tg=new H,_f=new dt,No=new H,Mc=new fi,yf=new dt,bc=new qs;class ng extends Sn{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=ju,this.bindMatrix=new dt,this.bindMatrixInverse=new dt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new In),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,No),this.boundingBox.expandByPoint(No)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new fi),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,No),this.boundingSphere.expandByPoint(No)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Mc.copy(this.boundingSphere),Mc.applyMatrix4(i),e.ray.intersectsSphere(Mc)!==!1&&(yf.copy(i).invert(),bc.copy(e.ray).applyMatrix4(yf),!(this.boundingBox!==null&&bc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,bc)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new Dt,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);const s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===ju?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Xp?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,i=this.geometry;gf.fromBufferAttribute(i.attributes.skinIndex,e),vf.fromBufferAttribute(i.attributes.skinWeight,e),mf.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){const o=vf.getComponent(s);if(o!==0){const a=gf.getComponent(s);_f.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(tg.copy(mf).applyMatrix4(_f),o)}}return t.applyMatrix4(this.bindMatrixInverse)}}class Bh extends $t{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Ys extends ln{constructor(e=null,t=1,n=1,i,s,o,a,c,f=An,h=An,d,p){super(null,o,a,c,f,h,i,s,d,p),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const xf=new dt,ig=new dt;class tu{constructor(e=[],t=[]){this.uuid=si(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new dt)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new dt;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let s=0,o=e.length;s<o;s++){const a=e[s]?e[s].matrixWorld:ig;xf.multiplyMatrices(a,t[s]),xf.toArray(n,s*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new tu(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new Ys(t,e,e,kn,ii);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){const s=e.bones[n];let o=t[s];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),o=new Bh),this.bones.push(o),this.boneInverses.push(new dt().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let i=0,s=t.length;i<s;i++){const o=t[i];e.bones.push(o.uuid);const a=n[i];e.boneInverses.push(a.toArray())}return e}}class Tl extends dn{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const zr=new dt,Mf=new dt,Fo=[],bf=new In,rg=new dt,As=new Sn,Rs=new fi;class nu extends Sn{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Tl(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,rg)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new In),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,zr),bf.copy(e.boundingBox).applyMatrix4(zr),this.boundingBox.union(bf)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new fi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,zr),Rs.copy(e.boundingSphere).applyMatrix4(zr),this.boundingSphere.union(Rs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,o=e*s+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){const n=this.matrixWorld,i=this.count;if(As.geometry=this.geometry,As.material=this.material,As.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Rs.copy(this.boundingSphere),Rs.applyMatrix4(n),e.ray.intersectsSphere(Rs)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,zr),Mf.multiplyMatrices(n,zr),As.matrixWorld=Mf,As.raycast(e,Fo);for(let o=0,a=Fo.length;o<a;o++){const c=Fo[o];c.instanceId=s,c.object=this,t.push(c)}Fo.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Tl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ys(new Float32Array(i*this.count),i,this.count,ga,ii));const s=this.morphTexture.source.data.data;let o=0;for(let f=0;f<n.length;f++)o+=n[f];const a=this.geometry.morphTargetsRelative?1:1-o,c=i*e;s[c]=a,s.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Sc=new H,sg=new H,og=new vt;class Yi{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const i=Sc.subVectors(n,t).cross(sg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(Sc),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||og.getNormalMatrix(e),i=this.coplanarPoint(Sc).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const hr=new fi,ag=new ht(.5,.5),Oo=new H;class ns{constructor(e=new Yi,t=new Yi,n=new Yi,i=new Yi,s=new Yi,o=new Yi){this.planes=[e,t,n,i,s,o]}set(e,t,n,i,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=gi,n=!1){const i=this.planes,s=e.elements,o=s[0],a=s[1],c=s[2],f=s[3],h=s[4],d=s[5],p=s[6],g=s[7],y=s[8],M=s[9],_=s[10],v=s[11],S=s[12],w=s[13],E=s[14],D=s[15];if(i[0].setComponents(f-o,g-h,v-y,D-S).normalize(),i[1].setComponents(f+o,g+h,v+y,D+S).normalize(),i[2].setComponents(f+a,g+d,v+M,D+w).normalize(),i[3].setComponents(f-a,g-d,v-M,D-w).normalize(),n)i[4].setComponents(c,p,_,E).normalize(),i[5].setComponents(f-c,g-p,v-_,D-E).normalize();else if(i[4].setComponents(f-c,g-p,v-_,D-E).normalize(),t===gi)i[5].setComponents(f+c,g+p,v+_,D+E).normalize();else if(t===ca)i[5].setComponents(c,p,_,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),hr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),hr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(hr)}intersectsSprite(e){hr.center.set(0,0,0);const t=ag.distanceTo(e.center);return hr.radius=.7071067811865476+t,hr.applyMatrix4(e.matrixWorld),this.intersectsSphere(hr)}intersectsSphere(e){const t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const i=t[n];if(Oo.x=i.normal.x>0?e.max.x:e.min.x,Oo.y=i.normal.y>0?e.max.y:e.min.y,Oo.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Oo)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class kh extends ai{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ot(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const la=new H,ua=new H,Sf=new dt,Cs=new qs,Bo=new fi,Ec=new H,Ef=new H;class iu extends $t{constructor(e=new pn,t=new kh){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let i=1,s=t.count;i<s;i++)la.fromBufferAttribute(t,i-1),ua.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=la.distanceTo(ua);e.setAttribute("lineDistance",new qt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,s=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Bo.copy(n.boundingSphere),Bo.applyMatrix4(i),Bo.radius+=s,e.ray.intersectsSphere(Bo)===!1)return;Sf.copy(i).invert(),Cs.copy(e.ray).applyMatrix4(Sf);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,f=this.isLineSegments?2:1,h=n.index,p=n.attributes.position;if(h!==null){const g=Math.max(0,o.start),y=Math.min(h.count,o.start+o.count);for(let M=g,_=y-1;M<_;M+=f){const v=h.getX(M),S=h.getX(M+1),w=ko(this,e,Cs,c,v,S,M);w&&t.push(w)}if(this.isLineLoop){const M=h.getX(y-1),_=h.getX(g),v=ko(this,e,Cs,c,M,_,y-1);v&&t.push(v)}}else{const g=Math.max(0,o.start),y=Math.min(p.count,o.start+o.count);for(let M=g,_=y-1;M<_;M+=f){const v=ko(this,e,Cs,c,M,M+1,M);v&&t.push(v)}if(this.isLineLoop){const M=ko(this,e,Cs,c,y-1,g,y-1);M&&t.push(M)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){const a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function ko(r,e,t,n,i,s,o){const a=r.geometry.attributes.position;if(la.fromBufferAttribute(a,i),ua.fromBufferAttribute(a,s),t.distanceSqToSegment(la,ua,Ec,Ef)>n)return;Ec.applyMatrix4(r.matrixWorld);const f=e.ray.origin.distanceTo(Ec);if(!(f<e.near||f>e.far))return{distance:f,point:Ef.clone().applyMatrix4(r.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:r}}const Tf=new H,wf=new H;class cg extends iu{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let i=0,s=t.count;i<s;i+=2)Tf.fromBufferAttribute(t,i),wf.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Tf.distanceTo(wf);e.setAttribute("lineDistance",new qt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class lg extends iu{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class zh extends ai{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ot(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Af=new dt,wl=new qs,zo=new fi,Vo=new H;class ug extends $t{constructor(e=new pn,t=new zh){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,s=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),zo.copy(n.boundingSphere),zo.applyMatrix4(i),zo.radius+=s,e.ray.intersectsSphere(zo)===!1)return;Af.copy(i).invert(),wl.copy(e.ray).applyMatrix4(Af);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,f=n.index,d=n.attributes.position;if(f!==null){const p=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let y=p,M=g;y<M;y++){const _=f.getX(y);Vo.fromBufferAttribute(d,_),Rf(Vo,_,c,i,e,t,this)}}else{const p=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let y=p,M=g;y<M;y++)Vo.fromBufferAttribute(d,y),Rf(Vo,y,c,i,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){const a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function Rf(r,e,t,n,i,s,o){const a=wl.distanceSqToPoint(r);if(a<t){const c=new H;wl.closestPointToPoint(r,c),c.applyMatrix4(n);const f=i.ray.origin.distanceTo(c);if(f<i.near||f>i.far)return;s.push({distance:f,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class ru extends ln{constructor(e,t,n=yr,i,s,o,a=An,c=An,f,h=Vs,d=1){if(h!==Vs&&h!==Hs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const p={width:e,height:t,depth:d};super(p,i,s,o,a,c,h,n,f),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Zl(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Vh extends ln{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class xr extends pn{constructor(e=1,t=1,n=1,i=32,s=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:c};const f=this;i=Math.floor(i),s=Math.floor(s);const h=[],d=[],p=[],g=[];let y=0;const M=[],_=n/2;let v=0;S(),o===!1&&(e>0&&w(!0),t>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new qt(d,3)),this.setAttribute("normal",new qt(p,3)),this.setAttribute("uv",new qt(g,2));function S(){const E=new H,D=new H;let L=0;const B=(t-e)/n;for(let k=0;k<=s;k++){const P=[],A=k/s,O=A*(t-e)+e;for(let X=0;X<=i;X++){const Y=X/i,ee=Y*c+a,ae=Math.sin(ee),se=Math.cos(ee);D.x=O*ae,D.y=-A*n+_,D.z=O*se,d.push(D.x,D.y,D.z),E.set(ae,B,se).normalize(),p.push(E.x,E.y,E.z),g.push(Y,1-A),P.push(y++)}M.push(P)}for(let k=0;k<i;k++)for(let P=0;P<s;P++){const A=M[P][k],O=M[P+1][k],X=M[P+1][k+1],Y=M[P][k+1];(e>0||P!==0)&&(h.push(A,O,Y),L+=3),(t>0||P!==s-1)&&(h.push(O,X,Y),L+=3)}f.addGroup(v,L,0),v+=L}function w(E){const D=y,L=new ht,B=new H;let k=0;const P=E===!0?e:t,A=E===!0?1:-1;for(let X=1;X<=i;X++)d.push(0,_*A,0),p.push(0,A,0),g.push(.5,.5),y++;const O=y;for(let X=0;X<=i;X++){const ee=X/i*c+a,ae=Math.cos(ee),se=Math.sin(ee);B.x=P*se,B.y=_*A,B.z=P*ae,d.push(B.x,B.y,B.z),p.push(0,A,0),L.x=ae*.5+.5,L.y=se*.5*A+.5,g.push(L.x,L.y),y++}for(let X=0;X<i;X++){const Y=D+X,ee=O+X;E===!0?h.push(ee,ee+1,Y):h.push(ee+1,ee,Y),k+=3}f.addGroup(v,k,E===!0?1:2),v+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new xr(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class su extends xr{constructor(e=1,t=1,n=32,i=1,s=!1,o=0,a=Math.PI*2){super(0,e,t,n,i,s,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(e){return new su(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class $s extends pn{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};const s=[],o=[];a(i),f(n),h(),this.setAttribute("position",new qt(s,3)),this.setAttribute("normal",new qt(s.slice(),3)),this.setAttribute("uv",new qt(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(S){const w=new H,E=new H,D=new H;for(let L=0;L<t.length;L+=3)g(t[L+0],w),g(t[L+1],E),g(t[L+2],D),c(w,E,D,S)}function c(S,w,E,D){const L=D+1,B=[];for(let k=0;k<=L;k++){B[k]=[];const P=S.clone().lerp(E,k/L),A=w.clone().lerp(E,k/L),O=L-k;for(let X=0;X<=O;X++)X===0&&k===L?B[k][X]=P:B[k][X]=P.clone().lerp(A,X/O)}for(let k=0;k<L;k++)for(let P=0;P<2*(L-k)-1;P++){const A=Math.floor(P/2);P%2===0?(p(B[k][A+1]),p(B[k+1][A]),p(B[k][A])):(p(B[k][A+1]),p(B[k+1][A+1]),p(B[k+1][A]))}}function f(S){const w=new H;for(let E=0;E<s.length;E+=3)w.x=s[E+0],w.y=s[E+1],w.z=s[E+2],w.normalize().multiplyScalar(S),s[E+0]=w.x,s[E+1]=w.y,s[E+2]=w.z}function h(){const S=new H;for(let w=0;w<s.length;w+=3){S.x=s[w+0],S.y=s[w+1],S.z=s[w+2];const E=_(S)/2/Math.PI+.5,D=v(S)/Math.PI+.5;o.push(E,1-D)}y(),d()}function d(){for(let S=0;S<o.length;S+=6){const w=o[S+0],E=o[S+2],D=o[S+4],L=Math.max(w,E,D),B=Math.min(w,E,D);L>.9&&B<.1&&(w<.2&&(o[S+0]+=1),E<.2&&(o[S+2]+=1),D<.2&&(o[S+4]+=1))}}function p(S){s.push(S.x,S.y,S.z)}function g(S,w){const E=S*3;w.x=e[E+0],w.y=e[E+1],w.z=e[E+2]}function y(){const S=new H,w=new H,E=new H,D=new H,L=new ht,B=new ht,k=new ht;for(let P=0,A=0;P<s.length;P+=9,A+=6){S.set(s[P+0],s[P+1],s[P+2]),w.set(s[P+3],s[P+4],s[P+5]),E.set(s[P+6],s[P+7],s[P+8]),L.set(o[A+0],o[A+1]),B.set(o[A+2],o[A+3]),k.set(o[A+4],o[A+5]),D.copy(S).add(w).add(E).divideScalar(3);const O=_(D);M(L,A+0,S,O),M(B,A+2,w,O),M(k,A+4,E,O)}}function M(S,w,E,D){D<0&&S.x===1&&(o[w]=S.x-1),E.x===0&&E.z===0&&(o[w]=D/2/Math.PI+.5)}function _(S){return Math.atan2(S.z,-S.x)}function v(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new $s(e.vertices,e.indices,e.radius,e.details)}}class Zs extends $s{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,i=1/n,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Zs(e.radius,e.detail)}}class ou extends $s{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new ou(e.radius,e.detail)}}class au extends $s{constructor(e=1,t=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new au(e.radius,e.detail)}}class va extends pn{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};const s=e/2,o=t/2,a=Math.floor(n),c=Math.floor(i),f=a+1,h=c+1,d=e/a,p=t/c,g=[],y=[],M=[],_=[];for(let v=0;v<h;v++){const S=v*p-o;for(let w=0;w<f;w++){const E=w*d-s;y.push(E,-S,0),M.push(0,0,1),_.push(w/a),_.push(1-v/c)}}for(let v=0;v<c;v++)for(let S=0;S<a;S++){const w=S+f*v,E=S+f*(v+1),D=S+1+f*(v+1),L=S+1+f*v;g.push(w,E,L),g.push(E,D,L)}this.setIndex(g),this.setAttribute("position",new qt(y,3)),this.setAttribute("normal",new qt(M,3)),this.setAttribute("uv",new qt(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new va(e.width,e.height,e.widthSegments,e.heightSegments)}}class _a extends pn{constructor(e=.5,t=1,n=32,i=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);const a=[],c=[],f=[],h=[];let d=e;const p=(t-e)/i,g=new H,y=new ht;for(let M=0;M<=i;M++){for(let _=0;_<=n;_++){const v=s+_/n*o;g.x=d*Math.cos(v),g.y=d*Math.sin(v),c.push(g.x,g.y,g.z),f.push(0,0,1),y.x=(g.x/t+1)/2,y.y=(g.y/t+1)/2,h.push(y.x,y.y)}d+=p}for(let M=0;M<i;M++){const _=M*(n+1);for(let v=0;v<n;v++){const S=v+_,w=S,E=S+n+1,D=S+n+2,L=S+1;a.push(w,E,L),a.push(E,D,L)}}this.setIndex(a),this.setAttribute("position",new qt(c,3)),this.setAttribute("normal",new qt(f,3)),this.setAttribute("uv",new qt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new _a(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class cu extends pn{constructor(e=1,t=.4,n=12,i=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:s},n=Math.floor(n),i=Math.floor(i);const o=[],a=[],c=[],f=[],h=new H,d=new H,p=new H;for(let g=0;g<=n;g++)for(let y=0;y<=i;y++){const M=y/i*s,_=g/n*Math.PI*2;d.x=(e+t*Math.cos(_))*Math.cos(M),d.y=(e+t*Math.cos(_))*Math.sin(M),d.z=t*Math.sin(_),a.push(d.x,d.y,d.z),h.x=e*Math.cos(M),h.y=e*Math.sin(M),p.subVectors(d,h).normalize(),c.push(p.x,p.y,p.z),f.push(y/i),f.push(g/n)}for(let g=1;g<=n;g++)for(let y=1;y<=i;y++){const M=(i+1)*g+y-1,_=(i+1)*(g-1)+y-1,v=(i+1)*(g-1)+y,S=(i+1)*g+y;o.push(M,_,S),o.push(_,v,S)}this.setIndex(o),this.setAttribute("position",new qt(a,3)),this.setAttribute("normal",new qt(c,3)),this.setAttribute("uv",new qt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new cu(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class lu extends ai{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ot(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ot(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Yl,this.normalScale=new ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class _i extends lu{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ht(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return St(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ot(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ot(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ot(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class Js extends ai{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ot(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Yl,this.normalScale=new ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jn,this.combine=Vl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class fg extends ai{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Zp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class hg extends ai{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function Ho(r,e){return!r||r.constructor===e?r:typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r)}function dg(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function pg(r){function e(i,s){return r[i]-r[s]}const t=r.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function Cf(r,e,t){const n=r.length,i=new r.constructor(n);for(let s=0,o=0;o!==n;++s){const a=t[s]*e;for(let c=0;c!==e;++c)i[o++]=r[a+c]}return i}function Hh(r,e,t,n){let i=1,s=r[0];for(;s!==void 0&&s[n]===void 0;)s=r[i++];if(s===void 0)return;let o=s[n];if(o!==void 0)if(Array.isArray(o))do o=s[n],o!==void 0&&(e.push(s.time),t.push(...o)),s=r[i++];while(s!==void 0);else if(o.toArray!==void 0)do o=s[n],o!==void 0&&(e.push(s.time),o.toArray(t,t.length)),s=r[i++];while(s!==void 0);else do o=s[n],o!==void 0&&(e.push(s.time),t.push(o)),s=r[i++];while(s!==void 0)}class Qs{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,i=t[n],s=t[n-1];e:{t:{let o;n:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=t[++n],e<i)break t}o=t.length;break n}if(!(e>=s)){const a=t[1];e<a&&(n=2,s=a);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=s,s=t[--n-1],e>=s)break t}o=n,n=0;break n}break e}for(;n<o;){const a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let o=0;o!==i;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class mg extends Qs{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Wr,endingEnd:Wr}}intervalChanged_(e,t,n){const i=this.parameterPositions;let s=e-2,o=e+1,a=i[s],c=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Xr:s=e,a=2*t-n;break;case oa:s=i.length-2,a=t+i[s]-i[s+1];break;default:s=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Xr:o=e,c=2*n-t;break;case oa:o=1,c=n+i[1]-i[0];break;default:o=e-1,c=t}const f=(n-t)*.5,h=this.valueSize;this._weightPrev=f/(t-a),this._weightNext=f/(c-n),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(e,t,n,i){const s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,f=c-a,h=this._offsetPrev,d=this._offsetNext,p=this._weightPrev,g=this._weightNext,y=(n-t)/(i-t),M=y*y,_=M*y,v=-p*_+2*p*M-p*y,S=(1+p)*_+(-1.5-2*p)*M+(-.5+p)*y+1,w=(-1-g)*_+(1.5+g)*M+.5*y,E=g*_-g*M;for(let D=0;D!==a;++D)s[D]=v*o[h+D]+S*o[f+D]+w*o[c+D]+E*o[d+D];return s}}class Gh extends Qs{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,f=c-a,h=(n-t)/(i-t),d=1-h;for(let p=0;p!==a;++p)s[p]=o[f+p]*d+o[c+p]*h;return s}}class gg extends Qs{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class hi{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ho(t,this.TimeBufferType),this.values=Ho(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ho(e.times,Array),values:Ho(e.values,Array)};const i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new gg(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Gh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new mg(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Gs:t=this.InterpolantFactoryMethodDiscrete;break;case Ws:t=this.InterpolantFactoryMethodLinear;break;case Qa:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Gs;case this.InterpolantFactoryMethodLinear:return Ws;case this.InterpolantFactoryMethodSmooth:return Qa}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){const n=this.times,i=n.length;let s=0,o=i-1;for(;s!==i&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==i){s>=o&&(o=Math.max(o,1),s=o-1);const a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){const c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(i!==void 0&&dg(i))for(let a=0,c=i.length;a!==c;++a){const f=i[a];if(isNaN(f)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,f),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Qa,s=e.length-1;let o=1;for(let a=1;a<s;++a){let c=!1;const f=e[a],h=e[a+1];if(f!==h&&(a!==1||f!==e[0]))if(i)c=!0;else{const d=a*n,p=d-n,g=d+n;for(let y=0;y!==n;++y){const M=t[d+y];if(M!==t[p+y]||M!==t[g+y]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];const d=a*n,p=o*n;for(let g=0;g!==n;++g)t[p+g]=t[d+g]}++o}}if(s>0){e[o]=e[s];for(let a=s*n,c=o*n,f=0;f!==n;++f)t[c+f]=t[a+f];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}}hi.prototype.ValueTypeName="";hi.prototype.TimeBufferType=Float32Array;hi.prototype.ValueBufferType=Float32Array;hi.prototype.DefaultInterpolation=Ws;class os extends hi{constructor(e,t,n){super(e,t,n)}}os.prototype.ValueTypeName="bool";os.prototype.ValueBufferType=Array;os.prototype.DefaultInterpolation=Gs;os.prototype.InterpolantFactoryMethodLinear=void 0;os.prototype.InterpolantFactoryMethodSmooth=void 0;class Wh extends hi{constructor(e,t,n,i){super(e,t,n,i)}}Wh.prototype.ValueTypeName="color";class is extends hi{constructor(e,t,n,i){super(e,t,n,i)}}is.prototype.ValueTypeName="number";class vg extends Qs{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(i-t);let f=e*a;for(let h=f+a;f!==h;f+=4)oi.slerpFlat(s,0,o,f-a,o,f,c);return s}}class rs extends hi{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new vg(this.times,this.values,this.getValueSize(),e)}}rs.prototype.ValueTypeName="quaternion";rs.prototype.InterpolantFactoryMethodSmooth=void 0;class as extends hi{constructor(e,t,n){super(e,t,n)}}as.prototype.ValueTypeName="string";as.prototype.ValueBufferType=Array;as.prototype.DefaultInterpolation=Gs;as.prototype.InterpolantFactoryMethodLinear=void 0;as.prototype.InterpolantFactoryMethodSmooth=void 0;class ss extends hi{constructor(e,t,n,i){super(e,t,n,i)}}ss.prototype.ValueTypeName="vector";class Al{constructor(e="",t=-1,n=[],i=ql){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=si(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(yg(n[o]).scale(i));const s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s.userData=JSON.parse(e.userData||"{}"),s}static toJSON(e){const t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let s=0,o=n.length;s!==o;++s)t.push(hi.toJSON(n[s]));return i}static CreateFromMorphTargetSequence(e,t,n,i){const s=t.length,o=[];for(let a=0;a<s;a++){let c=[],f=[];c.push((a+s-1)%s,a,(a+1)%s),f.push(0,1,0);const h=pg(c);c=Cf(c,1,h),f=Cf(f,1,h),!i&&c[0]===0&&(c.push(s),f.push(f[0])),o.push(new is(".morphTargetInfluences["+t[a].name+"]",c,f).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const i={},s=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){const f=e[a],h=f.name.match(s);if(h&&h.length>1){const d=h[1];let p=i[d];p||(i[d]=p=[]),p.push(f)}}const o=[];for(const a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(d,p,g,y,M){if(g.length!==0){const _=[],v=[];Hh(g,_,v,y),_.length!==0&&M.push(new d(p,_,v))}},i=[],s=e.name||"default",o=e.fps||30,a=e.blendMode;let c=e.length||-1;const f=e.hierarchy||[];for(let d=0;d<f.length;d++){const p=f[d].keys;if(!(!p||p.length===0))if(p[0].morphTargets){const g={};let y;for(y=0;y<p.length;y++)if(p[y].morphTargets)for(let M=0;M<p[y].morphTargets.length;M++)g[p[y].morphTargets[M]]=-1;for(const M in g){const _=[],v=[];for(let S=0;S!==p[y].morphTargets.length;++S){const w=p[y];_.push(w.time),v.push(w.morphTarget===M?1:0)}i.push(new is(".morphTargetInfluence["+M+"]",_,v))}c=g.length*o}else{const g=".bones["+t[d].name+"]";n(ss,g+".position",p,"pos",i),n(rs,g+".quaternion",p,"rot",i),n(ss,g+".scale",p,"scl",i)}}return i.length===0?null:new this(s,c,i,a)}resetDuration(){const e=this.tracks;let t=0;for(let n=0,i=e.length;n!==i;++n){const s=this.tracks[n];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());const t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}}function _g(r){switch(r.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return is;case"vector":case"vector2":case"vector3":case"vector4":return ss;case"color":return Wh;case"quaternion":return rs;case"bool":case"boolean":return os;case"string":return as}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+r)}function yg(r){if(r.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=_g(r.type);if(r.times===void 0){const t=[],n=[];Hh(r.keys,t,n,"value"),r.times=t,r.values=n}return e.parse!==void 0?e.parse(r):new e(r.name,r.times,r.values,r.interpolation)}const Ii={enabled:!1,files:{},add:function(r,e){this.enabled!==!1&&(this.files[r]=e)},get:function(r){if(this.enabled!==!1)return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}};class xg{constructor(e,t,n){const i=this;let s=!1,o=0,a=0,c;const f=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,s===!1&&i.onStart!==void 0&&i.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,d){return f.push(h,d),this},this.removeHandler=function(h){const d=f.indexOf(h);return d!==-1&&f.splice(d,2),this},this.getHandler=function(h){for(let d=0,p=f.length;d<p;d+=2){const g=f[d],y=f[d+1];if(g.global&&(g.lastIndex=0),g.test(h))return y}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const Mg=new xg;class cs{constructor(e){this.manager=e!==void 0?e:Mg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}cs.DEFAULT_MATERIAL_NAME="__DEFAULT";const wi={};class bg extends Error{constructor(e,t){super(e),this.response=t}}class Xh extends cs{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=Ii.get(`file:${e}`);if(s!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0),s;if(wi[e]!==void 0){wi[e].push({onLoad:t,onProgress:n,onError:i});return}wi[e]=[],wi[e].push({onLoad:t,onProgress:n,onError:i});const o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,c=this.responseType;fetch(o).then(f=>{if(f.status===200||f.status===0){if(f.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||f.body===void 0||f.body.getReader===void 0)return f;const h=wi[e],d=f.body.getReader(),p=f.headers.get("X-File-Size")||f.headers.get("Content-Length"),g=p?parseInt(p):0,y=g!==0;let M=0;const _=new ReadableStream({start(v){S();function S(){d.read().then(({done:w,value:E})=>{if(w)v.close();else{M+=E.byteLength;const D=new ProgressEvent("progress",{lengthComputable:y,loaded:M,total:g});for(let L=0,B=h.length;L<B;L++){const k=h[L];k.onProgress&&k.onProgress(D)}v.enqueue(E),S()}},w=>{v.error(w)})}}});return new Response(_)}else throw new bg(`fetch for "${f.url}" responded with ${f.status}: ${f.statusText}`,f)}).then(f=>{switch(c){case"arraybuffer":return f.arrayBuffer();case"blob":return f.blob();case"document":return f.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return f.json();default:if(a==="")return f.text();{const d=/charset="?([^;"\s]*)"?/i.exec(a),p=d&&d[1]?d[1].toLowerCase():void 0,g=new TextDecoder(p);return f.arrayBuffer().then(y=>g.decode(y))}}}).then(f=>{Ii.add(`file:${e}`,f);const h=wi[e];delete wi[e];for(let d=0,p=h.length;d<p;d++){const g=h[d];g.onLoad&&g.onLoad(f)}}).catch(f=>{const h=wi[e];if(h===void 0)throw this.manager.itemError(e),f;delete wi[e];for(let d=0,p=h.length;d<p;d++){const g=h[d];g.onError&&g.onError(f)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const Vr=new WeakMap;class Sg extends cs{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,o=Ii.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0);else{let d=Vr.get(o);d===void 0&&(d=[],Vr.set(o,d)),d.push({onLoad:t,onError:i})}return o}const a=Xs("img");function c(){h(),t&&t(this);const d=Vr.get(this)||[];for(let p=0;p<d.length;p++){const g=d[p];g.onLoad&&g.onLoad(this)}Vr.delete(this),s.manager.itemEnd(e)}function f(d){h(),i&&i(d),Ii.remove(`image:${e}`);const p=Vr.get(this)||[];for(let g=0;g<p.length;g++){const y=p[g];y.onError&&y.onError(d)}Vr.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",f,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",f,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Ii.add(`image:${e}`,a),s.manager.itemStart(e),a.src=e,a}}class Eg extends cs{constructor(e){super(e)}load(e,t,n,i){const s=new ln,o=new Sg(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){s.image=a,s.needsUpdate=!0,t!==void 0&&t(s)},n,i),s}}class ya extends $t{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ot(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class Tg extends ya{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy($t.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ot(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Tc=new dt,Pf=new H,If=new H;class uu{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ht(512,512),this.mapType=li,this.map=null,this.mapPass=null,this.matrix=new dt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ns,this._frameExtents=new ht(1,1),this._viewportCount=1,this._viewports=[new Dt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;Pf.setFromMatrixPosition(e.matrixWorld),t.position.copy(Pf),If.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(If),t.updateMatrixWorld(),Tc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Tc,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Tc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class wg extends uu{constructor(){super(new bn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,n=es*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,s=e.distance||t.far;(n!==t.fov||i!==t.aspect||s!==t.far)&&(t.fov=n,t.aspect=i,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class Ag extends ya{constructor(e,t,n=0,i=Math.PI/3,s=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy($t.DEFAULT_UP),this.updateMatrix(),this.target=new $t,this.distance=n,this.angle=i,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new wg}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const Df=new dt,Ps=new H,wc=new H;class Rg extends uu{constructor(){super(new bn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ht(4,2),this._viewportCount=6,this._viewports=[new Dt(2,1,1,1),new Dt(0,1,1,1),new Dt(3,1,1,1),new Dt(1,1,1,1),new Dt(3,0,1,1),new Dt(1,0,1,1)],this._cubeDirections=[new H(1,0,0),new H(-1,0,0),new H(0,0,1),new H(0,0,-1),new H(0,1,0),new H(0,-1,0)],this._cubeUps=[new H(0,1,0),new H(0,1,0),new H(0,1,0),new H(0,1,0),new H(0,0,1),new H(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,i=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),Ps.setFromMatrixPosition(e.matrixWorld),n.position.copy(Ps),wc.copy(n.position),wc.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(wc),n.updateMatrixWorld(),i.makeTranslation(-Ps.x,-Ps.y,-Ps.z),Df.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Df,n.coordinateSystem,n.reversedDepth)}}class Cg extends ya{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Rg}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class xa extends Fh{constructor(e=-1,t=1,n=1,i=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let s=n-e,o=n+e,a=i+t,c=i-t;if(this.view!==null&&this.view.enabled){const f=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=f*this.view.offsetX,o=s+f*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Pg extends uu{constructor(){super(new xa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Rl extends ya{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy($t.DEFAULT_UP),this.updateMatrix(),this.target=new $t,this.shadow=new Pg}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Os{static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}const Ac=new WeakMap;class Ig extends cs{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,o=Ii.get(`image-bitmap:${e}`);if(o!==void 0){if(s.manager.itemStart(e),o.then){o.then(f=>{if(Ac.has(o)===!0)i&&i(Ac.get(o)),s.manager.itemError(e),s.manager.itemEnd(e);else return t&&t(f),s.manager.itemEnd(e),f});return}return setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0),o}const a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;const c=fetch(e,a).then(function(f){return f.blob()}).then(function(f){return createImageBitmap(f,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(f){return Ii.add(`image-bitmap:${e}`,f),t&&t(f),s.manager.itemEnd(e),f}).catch(function(f){i&&i(f),Ac.set(c,f),Ii.remove(`image-bitmap:${e}`),s.manager.itemError(e),s.manager.itemEnd(e)});Ii.add(`image-bitmap:${e}`,c),s.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}class Dg extends bn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class Lg{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}class Ug{constructor(e,t,n){this.binding=e,this.valueSize=n;let i,s,o;switch(t){case"quaternion":i=this._slerp,s=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,s=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,s=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=s,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){const n=this.buffer,i=this.valueSize,s=e*i+i;let o=this.cumulativeWeight;if(o===0){for(let a=0;a!==i;++a)n[s+a]=n[a];o=t}else{o+=t;const a=t/o;this._mixBufferRegion(n,s,0,a,i)}this.cumulativeWeight=o}accumulateAdditive(e){const t=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,i,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){const t=this.valueSize,n=this.buffer,i=e*t+t,s=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,s<1){const c=t*this._origIndex;this._mixBufferRegion(n,i,c,1-s,t)}o>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*t,1,t);for(let c=t,f=t+t;c!==f;++c)if(n[c]!==n[c+t]){a.setValue(n,i);break}}saveOriginalState(){const e=this.binding,t=this.buffer,n=this.valueSize,i=n*this._origIndex;e.getValue(t,i);for(let s=n,o=i;s!==o;++s)t[s]=t[i+s%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){const e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){const e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){const e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,i,s){if(i>=.5)for(let o=0;o!==s;++o)e[t+o]=e[n+o]}_slerp(e,t,n,i){oi.slerpFlat(e,t,e,t,e,n,i)}_slerpAdditive(e,t,n,i,s){const o=this._workIndex*s;oi.multiplyQuaternionsFlat(e,o,e,t,e,n),oi.slerpFlat(e,t,e,t,e,o,i)}_lerp(e,t,n,i,s){const o=1-i;for(let a=0;a!==s;++a){const c=t+a;e[c]=e[c]*o+e[n+a]*i}}_lerpAdditive(e,t,n,i,s){for(let o=0;o!==s;++o){const a=t+o;e[a]=e[a]+e[n+o]*i}}}const fu="\\[\\]\\.:\\/",Ng=new RegExp("["+fu+"]","g"),hu="[^"+fu+"]",Fg="[^"+fu.replace("\\.","")+"]",Og=/((?:WC+[\/:])*)/.source.replace("WC",hu),Bg=/(WCOD+)?/.source.replace("WCOD",Fg),kg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",hu),zg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",hu),Vg=new RegExp("^"+Og+Bg+kg+zg+"$"),Hg=["material","materials","bones","map"];class Gg{constructor(e,t,n){const i=n||Ut.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class Ut{constructor(e,t,n){this.path=t,this.parsedPath=n||Ut.parseTrackName(t),this.node=Ut.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new Ut.Composite(e,t,n):new Ut(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Ng,"")}static parseTrackName(e){const t=Vg.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){const s=n.nodeName.substring(i+1);Hg.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(s){for(let o=0;o<s.length;o++){const a=s[o];if(a.name===t||a.uuid===t)return a;const c=n(a.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,i=t.propertyName;let s=t.propertyIndex;if(e||(e=Ut.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let f=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===f){f=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(f!==void 0){if(e[f]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[f]}}const o=e[i];if(o===void 0){const f=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+f+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}Ut.Composite=Gg;Ut.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ut.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ut.prototype.GetterByBindingType=[Ut.prototype._getValue_direct,Ut.prototype._getValue_array,Ut.prototype._getValue_arrayElement,Ut.prototype._getValue_toArray];Ut.prototype.SetterByBindingTypeAndVersioning=[[Ut.prototype._setValue_direct,Ut.prototype._setValue_direct_setNeedsUpdate,Ut.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ut.prototype._setValue_array,Ut.prototype._setValue_array_setNeedsUpdate,Ut.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ut.prototype._setValue_arrayElement,Ut.prototype._setValue_arrayElement_setNeedsUpdate,Ut.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ut.prototype._setValue_fromArray,Ut.prototype._setValue_fromArray_setNeedsUpdate,Ut.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class Wg{constructor(e,t,n=null,i=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=i;const s=t.tracks,o=s.length,a=new Array(o),c={endingStart:Wr,endingEnd:Wr};for(let f=0;f!==o;++f){const h=s[f].createInterpolant(null);a[f]=h,h.settings=c}this._interpolantSettings=c,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=jp,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){const i=this._clip.duration,s=e._clip.duration,o=s/i,a=i/s;e.warp(1,o,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){const e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){const i=this._mixer,s=i.time,o=this.timeScale;let a=this._timeScaleInterpolant;a===null&&(a=i._lendControlInterpolant(),this._timeScaleInterpolant=a);const c=a.parameterPositions,f=a.sampleValues;return c[0]=s,c[1]=s+n,f[0]=e/o,f[1]=t/o,this}stopWarping(){const e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,i){if(!this.enabled){this._updateWeight(e);return}const s=this._startTime;if(s!==null){const c=(e-s)*n;c<0||n===0?t=0:(this._startTime=null,t=n*c)}t*=this._updateTimeScale(e);const o=this._updateTime(t),a=this._updateWeight(e);if(a>0){const c=this._interpolants,f=this._propertyBindings;switch(this.blendMode){case Yp:for(let h=0,d=c.length;h!==d;++h)c[h].evaluate(o),f[h].accumulateAdditive(a);break;case ql:default:for(let h=0,d=c.length;h!==d;++h)c[h].evaluate(o),f[h].accumulate(i,a)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;const n=this._weightInterpolant;if(n!==null){const i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;const n=this._timeScaleInterpolant;if(n!==null){const i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){const t=this._clip.duration,n=this.loop;let i=this.time+e,s=this._loopCount;const o=n===qp;if(e===0)return s===-1?i:o&&(s&1)===1?t-i:i;if(n===Kp){s===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(i>=t)i=t;else if(i<0)i=0;else{this.time=i;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(s===-1&&(e>=0?(s=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),i>=t||i<0){const a=Math.floor(i/t);i-=t*a,s+=Math.abs(a);const c=this.repetitions-s;if(c<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=e>0?t:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(c===1){const f=e<0;this._setEndings(f,!f,o)}else this._setEndings(!1,!1,o);this._loopCount=s,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this.time=i;if(o&&(s&1)===1)return t-i}return i}_setEndings(e,t,n){const i=this._interpolantSettings;n?(i.endingStart=Xr,i.endingEnd=Xr):(e?i.endingStart=this.zeroSlopeAtStart?Xr:Wr:i.endingStart=oa,t?i.endingEnd=this.zeroSlopeAtEnd?Xr:Wr:i.endingEnd=oa)}_scheduleFading(e,t,n){const i=this._mixer,s=i.time;let o=this._weightInterpolant;o===null&&(o=i._lendControlInterpolant(),this._weightInterpolant=o);const a=o.parameterPositions,c=o.sampleValues;return a[0]=s,c[0]=t,a[1]=s+e,c[1]=n,this}}const Xg=new Float32Array(1);class Kh extends br{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){const n=e._localRoot||this._root,i=e._clip.tracks,s=i.length,o=e._propertyBindings,a=e._interpolants,c=n.uuid,f=this._bindingsByRootAndName;let h=f[c];h===void 0&&(h={},f[c]=h);for(let d=0;d!==s;++d){const p=i[d],g=p.name;let y=h[g];if(y!==void 0)++y.referenceCount,o[d]=y;else{if(y=o[d],y!==void 0){y._cacheIndex===null&&(++y.referenceCount,this._addInactiveBinding(y,c,g));continue}const M=t&&t._propertyBindings[d].binding.parsedPath;y=new Ug(Ut.create(n,g,M),p.ValueTypeName,p.getValueSize()),++y.referenceCount,this._addInactiveBinding(y,c,g),o[d]=y}a[d].resultBuffer=y.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){const n=(e._localRoot||this._root).uuid,i=e._clip.uuid,s=this._actionsByClip[i];this._bindAction(e,s&&s.knownActions[0]),this._addInactiveAction(e,i,n)}const t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){const s=t[n];s.useCount++===0&&(this._lendBinding(s),s.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){const t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){const s=t[n];--s.useCount===0&&(s.restoreOriginalState(),this._takeBackBinding(s))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;const e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){const t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){const i=this._actions,s=this._actionsByClip;let o=s[t];if(o===void 0)o={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,s[t]=o;else{const a=o.knownActions;e._byClipCacheIndex=a.length,a.push(e)}e._cacheIndex=i.length,i.push(e),o.actionByRoot[n]=e}_removeInactiveAction(e){const t=this._actions,n=t[t.length-1],i=e._cacheIndex;n._cacheIndex=i,t[i]=n,t.pop(),e._cacheIndex=null;const s=e._clip.uuid,o=this._actionsByClip,a=o[s],c=a.knownActions,f=c[c.length-1],h=e._byClipCacheIndex;f._byClipCacheIndex=h,c[h]=f,c.pop(),e._byClipCacheIndex=null;const d=a.actionByRoot,p=(e._localRoot||this._root).uuid;delete d[p],c.length===0&&delete o[s],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){const t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){const s=t[n];--s.referenceCount===0&&this._removeInactiveBinding(s)}}_lendAction(e){const t=this._actions,n=e._cacheIndex,i=this._nActiveActions++,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_takeBackAction(e){const t=this._actions,n=e._cacheIndex,i=--this._nActiveActions,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_addInactiveBinding(e,t,n){const i=this._bindingsByRootAndName,s=this._bindings;let o=i[t];o===void 0&&(o={},i[t]=o),o[n]=e,e._cacheIndex=s.length,s.push(e)}_removeInactiveBinding(e){const t=this._bindings,n=e.binding,i=n.rootNode.uuid,s=n.path,o=this._bindingsByRootAndName,a=o[i],c=t[t.length-1],f=e._cacheIndex;c._cacheIndex=f,t[f]=c,t.pop(),delete a[s],Object.keys(a).length===0&&delete o[i]}_lendBinding(e){const t=this._bindings,n=e._cacheIndex,i=this._nActiveBindings++,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_takeBackBinding(e){const t=this._bindings,n=e._cacheIndex,i=--this._nActiveBindings,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_lendControlInterpolant(){const e=this._controlInterpolants,t=this._nActiveControlInterpolants++;let n=e[t];return n===void 0&&(n=new Gh(new Float32Array(2),new Float32Array(2),1,Xg),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){const t=this._controlInterpolants,n=e.__cacheIndex,i=--this._nActiveControlInterpolants,s=t[i];e.__cacheIndex=i,t[i]=e,s.__cacheIndex=n,t[n]=s}clipAction(e,t,n){const i=t||this._root,s=i.uuid;let o=typeof e=="string"?Al.findByName(i,e):e;const a=o!==null?o.uuid:e,c=this._actionsByClip[a];let f=null;if(n===void 0&&(o!==null?n=o.blendMode:n=ql),c!==void 0){const d=c.actionByRoot[s];if(d!==void 0&&d.blendMode===n)return d;f=c.knownActions[0],o===null&&(o=f._clip)}if(o===null)return null;const h=new Wg(this,o,t,n);return this._bindAction(h,f),this._addInactiveAction(h,a,s),h}existingAction(e,t){const n=t||this._root,i=n.uuid,s=typeof e=="string"?Al.findByName(n,e):e,o=s?s.uuid:e,a=this._actionsByClip[o];return a!==void 0&&a.actionByRoot[i]||null}stopAllAction(){const e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;const t=this._actions,n=this._nActiveActions,i=this.time+=e,s=Math.sign(e),o=this._accuIndex^=1;for(let f=0;f!==n;++f)t[f]._update(i,e,s,o);const a=this._bindings,c=this._nActiveBindings;for(let f=0;f!==c;++f)a[f].apply(o);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){const t=this._actions,n=e.uuid,i=this._actionsByClip,s=i[n];if(s!==void 0){const o=s.knownActions;for(let a=0,c=o.length;a!==c;++a){const f=o[a];this._deactivateAction(f);const h=f._cacheIndex,d=t[t.length-1];f._cacheIndex=null,f._byClipCacheIndex=null,d._cacheIndex=h,t[h]=d,t.pop(),this._removeInactiveBindingsForAction(f)}delete i[n]}}uncacheRoot(e){const t=e.uuid,n=this._actionsByClip;for(const o in n){const a=n[o].actionByRoot,c=a[t];c!==void 0&&(this._deactivateAction(c),this._removeInactiveAction(c))}const i=this._bindingsByRootAndName,s=i[t];if(s!==void 0)for(const o in s){const a=s[o];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(e,t){const n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}}const Lf=new dt;class Cl{constructor(e,t,n=0,i=1/0){this.ray=new qs(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new Ql,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Lf.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Lf),this}intersectObject(e,t=!0,n=[]){return Pl(e,this,n,t),n.sort(Uf),n}intersectObjects(e,t=!0,n=[]){for(let i=0,s=e.length;i<s;i++)Pl(e[i],this,n,t);return n.sort(Uf),n}}function Uf(r,e){return r.distance-e.distance}function Pl(r,e,t,n){let i=!0;if(r.layers.test(e.layers)&&r.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){const s=r.children;for(let o=0,a=s.length;o<a;o++)Pl(s[o],e,t,!0)}}function Nf(r,e,t,n){const i=Kg(n);switch(t){case Th:return r*e;case ga:return r*e/i.components*i.byteLength;case Xl:return r*e/i.components*i.byteLength;case Ah:return r*e*2/i.components*i.byteLength;case Kl:return r*e*2/i.components*i.byteLength;case wh:return r*e*3/i.components*i.byteLength;case kn:return r*e*4/i.components*i.byteLength;case jl:return r*e*4/i.components*i.byteLength;case jo:case qo:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case Yo:case $o:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case $c:case Jc:return Math.max(r,16)*Math.max(e,8)/4;case Yc:case Zc:return Math.max(r,8)*Math.max(e,8)/2;case Qc:case el:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case tl:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case nl:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case il:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case rl:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case sl:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case ol:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case al:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case cl:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case ll:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case ul:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case fl:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case hl:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case dl:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case pl:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case ml:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case gl:case vl:case _l:return Math.ceil(r/4)*Math.ceil(e/4)*16;case yl:case xl:return Math.ceil(r/4)*Math.ceil(e/4)*8;case Ml:case bl:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Kg(r){switch(r){case li:case Mh:return{byteLength:1,components:1};case ks:case bh:case Mr:return{byteLength:2,components:1};case Gl:case Wl:return{byteLength:2,components:4};case yr:case Hl:case ii:return{byteLength:4,components:1};case Sh:case Eh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:zl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=zl);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function jh(){let r=null,e=!1,t=null,n=null;function i(s,o){t(s,o),n=r.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=r.requestAnimationFrame(i),e=!0)},stop:function(){r.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){r=s}}}function jg(r){const e=new WeakMap;function t(a,c){const f=a.array,h=a.usage,d=f.byteLength,p=r.createBuffer();r.bindBuffer(c,p),r.bufferData(c,f,h),a.onUploadCallback();let g;if(f instanceof Float32Array)g=r.FLOAT;else if(typeof Float16Array<"u"&&f instanceof Float16Array)g=r.HALF_FLOAT;else if(f instanceof Uint16Array)a.isFloat16BufferAttribute?g=r.HALF_FLOAT:g=r.UNSIGNED_SHORT;else if(f instanceof Int16Array)g=r.SHORT;else if(f instanceof Uint32Array)g=r.UNSIGNED_INT;else if(f instanceof Int32Array)g=r.INT;else if(f instanceof Int8Array)g=r.BYTE;else if(f instanceof Uint8Array)g=r.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)g=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:p,type:g,bytesPerElement:f.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,c,f){const h=c.array,d=c.updateRanges;if(r.bindBuffer(f,a),d.length===0)r.bufferSubData(f,0,h);else{d.sort((g,y)=>g.start-y.start);let p=0;for(let g=1;g<d.length;g++){const y=d[p],M=d[g];M.start<=y.start+y.count+1?y.count=Math.max(y.count,M.start+M.count-y.start):(++p,d[p]=M)}d.length=p+1;for(let g=0,y=d.length;g<y;g++){const M=d[g];r.bufferSubData(f,M.start*h.BYTES_PER_ELEMENT,h,M.start,M.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=e.get(a);c&&(r.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const f=e.get(a);if(f===void 0)e.set(a,t(a,c));else if(f.version<a.version){if(f.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(f.buffer,a,c),f.version=a.version}}return{get:i,remove:s,update:o}}var qg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Yg=`#ifdef USE_ALPHAHASH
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
#endif`,$g=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Zg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Jg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Qg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ev=`#ifdef USE_AOMAP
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
#endif`,tv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,nv=`#ifdef USE_BATCHING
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
#endif`,iv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,rv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,sv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ov=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,av=`#ifdef USE_IRIDESCENCE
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
#endif`,cv=`#ifdef USE_BUMPMAP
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
#endif`,lv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,uv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,fv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,hv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,dv=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,pv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,mv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,gv=`#if defined( USE_COLOR_ALPHA )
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
#endif`,vv=`#define PI 3.141592653589793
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
} // validated`,_v=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,yv=`vec3 transformedNormal = objectNormal;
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
#endif`,xv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Mv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,bv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Sv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ev="gl_FragColor = linearToOutputTexel( gl_FragColor );",Tv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,wv=`#ifdef USE_ENVMAP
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
#endif`,Av=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Rv=`#ifdef USE_ENVMAP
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
#endif`,Cv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Pv=`#ifdef USE_ENVMAP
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
#endif`,Iv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Dv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Lv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Uv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Nv=`#ifdef USE_GRADIENTMAP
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
}`,Fv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ov=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Bv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,kv=`uniform bool receiveShadow;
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
#endif`,zv=`#ifdef USE_ENVMAP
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
#endif`,Vv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Hv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Gv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Wv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Xv=`PhysicalMaterial material;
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
#endif`,Kv=`struct PhysicalMaterial {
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
}`,jv=`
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
#endif`,qv=`#if defined( RE_IndirectDiffuse )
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
#endif`,Yv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,$v=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Zv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Qv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,e_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,t_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,n_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,i_=`#if defined( USE_POINTS_UV )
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
#endif`,r_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,s_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,o_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,a_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,c_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,l_=`#ifdef USE_MORPHTARGETS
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
#endif`,u_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,f_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,h_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,d_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,p_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,m_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,g_=`#ifdef USE_NORMALMAP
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
#endif`,v_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,__=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,y_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,x_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,M_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,b_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,S_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,E_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,T_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,w_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,A_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,R_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,C_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,P_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,I_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,D_=`float getShadowMask() {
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
}`,L_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,U_=`#ifdef USE_SKINNING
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
#endif`,N_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,F_=`#ifdef USE_SKINNING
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
#endif`,O_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,B_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,k_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,z_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,V_=`#ifdef USE_TRANSMISSION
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
#endif`,H_=`#ifdef USE_TRANSMISSION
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
#endif`,G_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,W_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,X_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,K_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const j_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,q_=`uniform sampler2D t2D;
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
}`,Y_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Z_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,J_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Q_=`#include <common>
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
}`,e0=`#if DEPTH_PACKING == 3200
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
}`,t0=`#define DISTANCE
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
}`,n0=`#define DISTANCE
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
}`,i0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,r0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,s0=`uniform float scale;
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
}`,o0=`uniform vec3 diffuse;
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
}`,a0=`#include <common>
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
}`,c0=`uniform vec3 diffuse;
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
}`,l0=`#define LAMBERT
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
}`,u0=`#define LAMBERT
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
}`,f0=`#define MATCAP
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
}`,h0=`#define MATCAP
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
}`,d0=`#define NORMAL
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
}`,p0=`#define NORMAL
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
}`,m0=`#define PHONG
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
}`,g0=`#define PHONG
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
}`,v0=`#define STANDARD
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
}`,_0=`#define STANDARD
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
}`,y0=`#define TOON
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
}`,x0=`#define TOON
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
}`,M0=`uniform float size;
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
}`,b0=`uniform vec3 diffuse;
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
}`,S0=`#include <common>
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
}`,E0=`uniform vec3 color;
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
}`,T0=`uniform float rotation;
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
}`,w0=`uniform vec3 diffuse;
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
}`,xt={alphahash_fragment:qg,alphahash_pars_fragment:Yg,alphamap_fragment:$g,alphamap_pars_fragment:Zg,alphatest_fragment:Jg,alphatest_pars_fragment:Qg,aomap_fragment:ev,aomap_pars_fragment:tv,batching_pars_vertex:nv,batching_vertex:iv,begin_vertex:rv,beginnormal_vertex:sv,bsdfs:ov,iridescence_fragment:av,bumpmap_pars_fragment:cv,clipping_planes_fragment:lv,clipping_planes_pars_fragment:uv,clipping_planes_pars_vertex:fv,clipping_planes_vertex:hv,color_fragment:dv,color_pars_fragment:pv,color_pars_vertex:mv,color_vertex:gv,common:vv,cube_uv_reflection_fragment:_v,defaultnormal_vertex:yv,displacementmap_pars_vertex:xv,displacementmap_vertex:Mv,emissivemap_fragment:bv,emissivemap_pars_fragment:Sv,colorspace_fragment:Ev,colorspace_pars_fragment:Tv,envmap_fragment:wv,envmap_common_pars_fragment:Av,envmap_pars_fragment:Rv,envmap_pars_vertex:Cv,envmap_physical_pars_fragment:zv,envmap_vertex:Pv,fog_vertex:Iv,fog_pars_vertex:Dv,fog_fragment:Lv,fog_pars_fragment:Uv,gradientmap_pars_fragment:Nv,lightmap_pars_fragment:Fv,lights_lambert_fragment:Ov,lights_lambert_pars_fragment:Bv,lights_pars_begin:kv,lights_toon_fragment:Vv,lights_toon_pars_fragment:Hv,lights_phong_fragment:Gv,lights_phong_pars_fragment:Wv,lights_physical_fragment:Xv,lights_physical_pars_fragment:Kv,lights_fragment_begin:jv,lights_fragment_maps:qv,lights_fragment_end:Yv,logdepthbuf_fragment:$v,logdepthbuf_pars_fragment:Zv,logdepthbuf_pars_vertex:Jv,logdepthbuf_vertex:Qv,map_fragment:e_,map_pars_fragment:t_,map_particle_fragment:n_,map_particle_pars_fragment:i_,metalnessmap_fragment:r_,metalnessmap_pars_fragment:s_,morphinstance_vertex:o_,morphcolor_vertex:a_,morphnormal_vertex:c_,morphtarget_pars_vertex:l_,morphtarget_vertex:u_,normal_fragment_begin:f_,normal_fragment_maps:h_,normal_pars_fragment:d_,normal_pars_vertex:p_,normal_vertex:m_,normalmap_pars_fragment:g_,clearcoat_normal_fragment_begin:v_,clearcoat_normal_fragment_maps:__,clearcoat_pars_fragment:y_,iridescence_pars_fragment:x_,opaque_fragment:M_,packing:b_,premultiplied_alpha_fragment:S_,project_vertex:E_,dithering_fragment:T_,dithering_pars_fragment:w_,roughnessmap_fragment:A_,roughnessmap_pars_fragment:R_,shadowmap_pars_fragment:C_,shadowmap_pars_vertex:P_,shadowmap_vertex:I_,shadowmask_pars_fragment:D_,skinbase_vertex:L_,skinning_pars_vertex:U_,skinning_vertex:N_,skinnormal_vertex:F_,specularmap_fragment:O_,specularmap_pars_fragment:B_,tonemapping_fragment:k_,tonemapping_pars_fragment:z_,transmission_fragment:V_,transmission_pars_fragment:H_,uv_pars_fragment:G_,uv_pars_vertex:W_,uv_vertex:X_,worldpos_vertex:K_,background_vert:j_,background_frag:q_,backgroundCube_vert:Y_,backgroundCube_frag:$_,cube_vert:Z_,cube_frag:J_,depth_vert:Q_,depth_frag:e0,distanceRGBA_vert:t0,distanceRGBA_frag:n0,equirect_vert:i0,equirect_frag:r0,linedashed_vert:s0,linedashed_frag:o0,meshbasic_vert:a0,meshbasic_frag:c0,meshlambert_vert:l0,meshlambert_frag:u0,meshmatcap_vert:f0,meshmatcap_frag:h0,meshnormal_vert:d0,meshnormal_frag:p0,meshphong_vert:m0,meshphong_frag:g0,meshphysical_vert:v0,meshphysical_frag:_0,meshtoon_vert:y0,meshtoon_frag:x0,points_vert:M0,points_frag:b0,shadow_vert:S0,shadow_frag:E0,sprite_vert:T0,sprite_frag:w0},Ue={common:{diffuse:{value:new ot(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new vt},alphaMap:{value:null},alphaMapTransform:{value:new vt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new vt}},envmap:{envMap:{value:null},envMapRotation:{value:new vt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new vt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new vt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new vt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new vt},normalScale:{value:new ht(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new vt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new vt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new vt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new vt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ot(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ot(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new vt},alphaTest:{value:0},uvTransform:{value:new vt}},sprite:{diffuse:{value:new ot(16777215)},opacity:{value:1},center:{value:new ht(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new vt},alphaMap:{value:null},alphaMapTransform:{value:new vt},alphaTest:{value:0}}},mi={basic:{uniforms:wn([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.fog]),vertexShader:xt.meshbasic_vert,fragmentShader:xt.meshbasic_frag},lambert:{uniforms:wn([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,Ue.lights,{emissive:{value:new ot(0)}}]),vertexShader:xt.meshlambert_vert,fragmentShader:xt.meshlambert_frag},phong:{uniforms:wn([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,Ue.lights,{emissive:{value:new ot(0)},specular:{value:new ot(1118481)},shininess:{value:30}}]),vertexShader:xt.meshphong_vert,fragmentShader:xt.meshphong_frag},standard:{uniforms:wn([Ue.common,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.roughnessmap,Ue.metalnessmap,Ue.fog,Ue.lights,{emissive:{value:new ot(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:xt.meshphysical_vert,fragmentShader:xt.meshphysical_frag},toon:{uniforms:wn([Ue.common,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.gradientmap,Ue.fog,Ue.lights,{emissive:{value:new ot(0)}}]),vertexShader:xt.meshtoon_vert,fragmentShader:xt.meshtoon_frag},matcap:{uniforms:wn([Ue.common,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,{matcap:{value:null}}]),vertexShader:xt.meshmatcap_vert,fragmentShader:xt.meshmatcap_frag},points:{uniforms:wn([Ue.points,Ue.fog]),vertexShader:xt.points_vert,fragmentShader:xt.points_frag},dashed:{uniforms:wn([Ue.common,Ue.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:xt.linedashed_vert,fragmentShader:xt.linedashed_frag},depth:{uniforms:wn([Ue.common,Ue.displacementmap]),vertexShader:xt.depth_vert,fragmentShader:xt.depth_frag},normal:{uniforms:wn([Ue.common,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,{opacity:{value:1}}]),vertexShader:xt.meshnormal_vert,fragmentShader:xt.meshnormal_frag},sprite:{uniforms:wn([Ue.sprite,Ue.fog]),vertexShader:xt.sprite_vert,fragmentShader:xt.sprite_frag},background:{uniforms:{uvTransform:{value:new vt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:xt.background_vert,fragmentShader:xt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new vt}},vertexShader:xt.backgroundCube_vert,fragmentShader:xt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:xt.cube_vert,fragmentShader:xt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:xt.equirect_vert,fragmentShader:xt.equirect_frag},distanceRGBA:{uniforms:wn([Ue.common,Ue.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:xt.distanceRGBA_vert,fragmentShader:xt.distanceRGBA_frag},shadow:{uniforms:wn([Ue.lights,Ue.fog,{color:{value:new ot(0)},opacity:{value:1}}]),vertexShader:xt.shadow_vert,fragmentShader:xt.shadow_frag}};mi.physical={uniforms:wn([mi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new vt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new vt},clearcoatNormalScale:{value:new ht(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new vt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new vt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new vt},sheen:{value:0},sheenColor:{value:new ot(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new vt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new vt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new vt},transmissionSamplerSize:{value:new ht},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new vt},attenuationDistance:{value:0},attenuationColor:{value:new ot(0)},specularColor:{value:new ot(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new vt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new vt},anisotropyVector:{value:new ht},anisotropyMap:{value:null},anisotropyMapTransform:{value:new vt}}]),vertexShader:xt.meshphysical_vert,fragmentShader:xt.meshphysical_frag};const Go={r:0,b:0,g:0},dr=new jn,A0=new dt;function R0(r,e,t,n,i,s,o){const a=new ot(0);let c=s===!0?0:1,f,h,d=null,p=0,g=null;function y(w){let E=w.isScene===!0?w.background:null;return E&&E.isTexture&&(E=(w.backgroundBlurriness>0?t:e).get(E)),E}function M(w){let E=!1;const D=y(w);D===null?v(a,c):D&&D.isColor&&(v(D,1),E=!0);const L=r.xr.getEnvironmentBlendMode();L==="additive"?n.buffers.color.setClear(0,0,0,1,o):L==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(r.autoClear||E)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function _(w,E){const D=y(E);D&&(D.isCubeTexture||D.mapping===ma)?(h===void 0&&(h=new Sn(new tr(1,1,1),new qn({name:"BackgroundCubeMaterial",uniforms:ts(mi.backgroundCube.uniforms),vertexShader:mi.backgroundCube.vertexShader,fragmentShader:mi.backgroundCube.fragmentShader,side:Pn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(L,B,k){this.matrixWorld.copyPosition(k.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),dr.copy(E.backgroundRotation),dr.x*=-1,dr.y*=-1,dr.z*=-1,D.isCubeTexture&&D.isRenderTargetTexture===!1&&(dr.y*=-1,dr.z*=-1),h.material.uniforms.envMap.value=D,h.material.uniforms.flipEnvMap.value=D.isCubeTexture&&D.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(A0.makeRotationFromEuler(dr)),h.material.toneMapped=It.getTransfer(D.colorSpace)!==Ot,(d!==D||p!==D.version||g!==r.toneMapping)&&(h.material.needsUpdate=!0,d=D,p=D.version,g=r.toneMapping),h.layers.enableAll(),w.unshift(h,h.geometry,h.material,0,0,null)):D&&D.isTexture&&(f===void 0&&(f=new Sn(new va(2,2),new qn({name:"BackgroundMaterial",uniforms:ts(mi.background.uniforms),vertexShader:mi.background.vertexShader,fragmentShader:mi.background.fragmentShader,side:Li,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),Object.defineProperty(f.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(f)),f.material.uniforms.t2D.value=D,f.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,f.material.toneMapped=It.getTransfer(D.colorSpace)!==Ot,D.matrixAutoUpdate===!0&&D.updateMatrix(),f.material.uniforms.uvTransform.value.copy(D.matrix),(d!==D||p!==D.version||g!==r.toneMapping)&&(f.material.needsUpdate=!0,d=D,p=D.version,g=r.toneMapping),f.layers.enableAll(),w.unshift(f,f.geometry,f.material,0,0,null))}function v(w,E){w.getRGB(Go,Nh(r)),n.buffers.color.setClear(Go.r,Go.g,Go.b,E,o)}function S(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0)}return{getClearColor:function(){return a},setClearColor:function(w,E=1){a.set(w),c=E,v(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(w){c=w,v(a,c)},render:M,addToRenderList:_,dispose:S}}function C0(r,e){const t=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=p(null);let s=i,o=!1;function a(A,O,X,Y,ee){let ae=!1;const se=d(Y,X,O);s!==se&&(s=se,f(s.object)),ae=g(A,Y,X,ee),ae&&y(A,Y,X,ee),ee!==null&&e.update(ee,r.ELEMENT_ARRAY_BUFFER),(ae||o)&&(o=!1,E(A,O,X,Y),ee!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(ee).buffer))}function c(){return r.createVertexArray()}function f(A){return r.bindVertexArray(A)}function h(A){return r.deleteVertexArray(A)}function d(A,O,X){const Y=X.wireframe===!0;let ee=n[A.id];ee===void 0&&(ee={},n[A.id]=ee);let ae=ee[O.id];ae===void 0&&(ae={},ee[O.id]=ae);let se=ae[Y];return se===void 0&&(se=p(c()),ae[Y]=se),se}function p(A){const O=[],X=[],Y=[];for(let ee=0;ee<t;ee++)O[ee]=0,X[ee]=0,Y[ee]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:X,attributeDivisors:Y,object:A,attributes:{},index:null}}function g(A,O,X,Y){const ee=s.attributes,ae=O.attributes;let se=0;const Me=X.getAttributes();for(const ie in Me)if(Me[ie].location>=0){const Ne=ee[ie];let Qe=ae[ie];if(Qe===void 0&&(ie==="instanceMatrix"&&A.instanceMatrix&&(Qe=A.instanceMatrix),ie==="instanceColor"&&A.instanceColor&&(Qe=A.instanceColor)),Ne===void 0||Ne.attribute!==Qe||Qe&&Ne.data!==Qe.data)return!0;se++}return s.attributesNum!==se||s.index!==Y}function y(A,O,X,Y){const ee={},ae=O.attributes;let se=0;const Me=X.getAttributes();for(const ie in Me)if(Me[ie].location>=0){let Ne=ae[ie];Ne===void 0&&(ie==="instanceMatrix"&&A.instanceMatrix&&(Ne=A.instanceMatrix),ie==="instanceColor"&&A.instanceColor&&(Ne=A.instanceColor));const Qe={};Qe.attribute=Ne,Ne&&Ne.data&&(Qe.data=Ne.data),ee[ie]=Qe,se++}s.attributes=ee,s.attributesNum=se,s.index=Y}function M(){const A=s.newAttributes;for(let O=0,X=A.length;O<X;O++)A[O]=0}function _(A){v(A,0)}function v(A,O){const X=s.newAttributes,Y=s.enabledAttributes,ee=s.attributeDivisors;X[A]=1,Y[A]===0&&(r.enableVertexAttribArray(A),Y[A]=1),ee[A]!==O&&(r.vertexAttribDivisor(A,O),ee[A]=O)}function S(){const A=s.newAttributes,O=s.enabledAttributes;for(let X=0,Y=O.length;X<Y;X++)O[X]!==A[X]&&(r.disableVertexAttribArray(X),O[X]=0)}function w(A,O,X,Y,ee,ae,se){se===!0?r.vertexAttribIPointer(A,O,X,ee,ae):r.vertexAttribPointer(A,O,X,Y,ee,ae)}function E(A,O,X,Y){M();const ee=Y.attributes,ae=X.getAttributes(),se=O.defaultAttributeValues;for(const Me in ae){const ie=ae[Me];if(ie.location>=0){let we=ee[Me];if(we===void 0&&(Me==="instanceMatrix"&&A.instanceMatrix&&(we=A.instanceMatrix),Me==="instanceColor"&&A.instanceColor&&(we=A.instanceColor)),we!==void 0){const Ne=we.normalized,Qe=we.itemSize,_t=e.get(we);if(_t===void 0)continue;const Lt=_t.buffer,Ht=_t.type,Mt=_t.bytesPerElement,fe=Ht===r.INT||Ht===r.UNSIGNED_INT||we.gpuType===Hl;if(we.isInterleavedBufferAttribute){const ye=we.data,Ve=ye.stride,lt=we.offset;if(ye.isInstancedInterleavedBuffer){for(let Ze=0;Ze<ie.locationSize;Ze++)v(ie.location+Ze,ye.meshPerAttribute);A.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=ye.meshPerAttribute*ye.count)}else for(let Ze=0;Ze<ie.locationSize;Ze++)_(ie.location+Ze);r.bindBuffer(r.ARRAY_BUFFER,Lt);for(let Ze=0;Ze<ie.locationSize;Ze++)w(ie.location+Ze,Qe/ie.locationSize,Ht,Ne,Ve*Mt,(lt+Qe/ie.locationSize*Ze)*Mt,fe)}else{if(we.isInstancedBufferAttribute){for(let ye=0;ye<ie.locationSize;ye++)v(ie.location+ye,we.meshPerAttribute);A.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=we.meshPerAttribute*we.count)}else for(let ye=0;ye<ie.locationSize;ye++)_(ie.location+ye);r.bindBuffer(r.ARRAY_BUFFER,Lt);for(let ye=0;ye<ie.locationSize;ye++)w(ie.location+ye,Qe/ie.locationSize,Ht,Ne,Qe*Mt,Qe/ie.locationSize*ye*Mt,fe)}}else if(se!==void 0){const Ne=se[Me];if(Ne!==void 0)switch(Ne.length){case 2:r.vertexAttrib2fv(ie.location,Ne);break;case 3:r.vertexAttrib3fv(ie.location,Ne);break;case 4:r.vertexAttrib4fv(ie.location,Ne);break;default:r.vertexAttrib1fv(ie.location,Ne)}}}}S()}function D(){k();for(const A in n){const O=n[A];for(const X in O){const Y=O[X];for(const ee in Y)h(Y[ee].object),delete Y[ee];delete O[X]}delete n[A]}}function L(A){if(n[A.id]===void 0)return;const O=n[A.id];for(const X in O){const Y=O[X];for(const ee in Y)h(Y[ee].object),delete Y[ee];delete O[X]}delete n[A.id]}function B(A){for(const O in n){const X=n[O];if(X[A.id]===void 0)continue;const Y=X[A.id];for(const ee in Y)h(Y[ee].object),delete Y[ee];delete X[A.id]}}function k(){P(),o=!0,s!==i&&(s=i,f(s.object))}function P(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:k,resetDefaultState:P,dispose:D,releaseStatesOfGeometry:L,releaseStatesOfProgram:B,initAttributes:M,enableAttribute:_,disableUnusedAttributes:S}}function P0(r,e,t){let n;function i(f){n=f}function s(f,h){r.drawArrays(n,f,h),t.update(h,n,1)}function o(f,h,d){d!==0&&(r.drawArraysInstanced(n,f,h,d),t.update(h,n,d))}function a(f,h,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,f,0,h,0,d);let g=0;for(let y=0;y<d;y++)g+=h[y];t.update(g,n,1)}function c(f,h,d,p){if(d===0)return;const g=e.get("WEBGL_multi_draw");if(g===null)for(let y=0;y<f.length;y++)o(f[y],h[y],p[y]);else{g.multiDrawArraysInstancedWEBGL(n,f,0,h,0,p,0,d);let y=0;for(let M=0;M<d;M++)y+=h[M]*p[M];t.update(y,n,1)}}this.setMode=i,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function I0(r,e,t,n){let i;function s(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){const B=e.get("EXT_texture_filter_anisotropic");i=r.getParameter(B.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(B){return!(B!==kn&&n.convert(B)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(B){const k=B===Mr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(B!==li&&n.convert(B)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&B!==ii&&!k)}function c(B){if(B==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";B="mediump"}return B==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let f=t.precision!==void 0?t.precision:"highp";const h=c(f);h!==f&&(console.warn("THREE.WebGLRenderer:",f,"not supported, using",h,"instead."),f=h);const d=t.logarithmicDepthBuffer===!0,p=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),g=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),y=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=r.getParameter(r.MAX_TEXTURE_SIZE),_=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),v=r.getParameter(r.MAX_VERTEX_ATTRIBS),S=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),w=r.getParameter(r.MAX_VARYING_VECTORS),E=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),D=y>0,L=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:f,logarithmicDepthBuffer:d,reversedDepthBuffer:p,maxTextures:g,maxVertexTextures:y,maxTextureSize:M,maxCubemapSize:_,maxAttributes:v,maxVertexUniforms:S,maxVaryings:w,maxFragmentUniforms:E,vertexTextures:D,maxSamples:L}}function D0(r){const e=this;let t=null,n=0,i=!1,s=!1;const o=new Yi,a=new vt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,p){const g=d.length!==0||p||n!==0||i;return i=p,n=d.length,g},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,p){t=h(d,p,0)},this.setState=function(d,p,g){const y=d.clippingPlanes,M=d.clipIntersection,_=d.clipShadows,v=r.get(d);if(!i||y===null||y.length===0||s&&!_)s?h(null):f();else{const S=s?0:n,w=S*4;let E=v.clippingState||null;c.value=E,E=h(y,p,w,g);for(let D=0;D!==w;++D)E[D]=t[D];v.clippingState=E,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=S}};function f(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,p,g,y){const M=d!==null?d.length:0;let _=null;if(M!==0){if(_=c.value,y!==!0||_===null){const v=g+M*4,S=p.matrixWorldInverse;a.getNormalMatrix(S),(_===null||_.length<v)&&(_=new Float32Array(v));for(let w=0,E=g;w!==M;++w,E+=4)o.copy(d[w]).applyMatrix4(S,a),o.normal.toArray(_,E),_[E+3]=o.constant}c.value=_,c.needsUpdate=!0}return e.numPlanes=M,e.numIntersection=0,_}}function L0(r){let e=new WeakMap;function t(o,a){return a===jc?o.mapping=Jr:a===qc&&(o.mapping=Qr),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===jc||a===qc)if(e.has(o)){const c=e.get(o).texture;return t(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const f=new Zm(c.height);return f.fromEquirectangularTexture(r,o),e.set(o,f),o.addEventListener("dispose",i),t(f.texture,o.mapping)}else return null}}return o}function i(o){const a=o.target;a.removeEventListener("dispose",i);const c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}const Kr=4,Ff=[.125,.215,.35,.446,.526,.582],_r=20,Rc=new xa,Of=new ot;let Cc=null,Pc=0,Ic=0,Dc=!1;const gr=(1+Math.sqrt(5))/2,Hr=1/gr,Bf=[new H(-gr,Hr,0),new H(gr,Hr,0),new H(-Hr,0,gr),new H(Hr,0,gr),new H(0,gr,-Hr),new H(0,gr,Hr),new H(-1,1,-1),new H(1,1,-1),new H(-1,1,1),new H(1,1,1)],U0=new H;class kf{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100,s={}){const{size:o=256,position:a=U0}=s;Cc=this._renderer.getRenderTarget(),Pc=this._renderer.getActiveCubeFace(),Ic=this._renderer.getActiveMipmapLevel(),Dc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,i,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Hf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Vf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Cc,Pc,Ic),this._renderer.xr.enabled=Dc,e.scissorTest=!1,Wo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Jr||e.mapping===Qr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Cc=this._renderer.getRenderTarget(),Pc=this._renderer.getActiveCubeFace(),Ic=this._renderer.getActiveMipmapLevel(),Dc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:cn,minFilter:cn,generateMipmaps:!1,type:Mr,format:kn,colorSpace:Rn,depthBuffer:!1},i=zf(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=zf(e,t,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=N0(s)),this._blurMaterial=F0(s,e,t)}return i}_compileMaterial(e){const t=new Sn(this._lodPlanes[0],e);this._renderer.compile(t,Rc)}_sceneToCubeUV(e,t,n,i,s){const c=new bn(90,1,t,n),f=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,p=d.autoClear,g=d.toneMapping;d.getClearColor(Of),d.toneMapping=er,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(i),d.clearDepth(),d.setRenderTarget(null));const M=new Ci({name:"PMREM.Background",side:Pn,depthWrite:!1,depthTest:!1}),_=new Sn(new tr,M);let v=!1;const S=e.background;S?S.isColor&&(M.color.copy(S),e.background=null,v=!0):(M.color.copy(Of),v=!0);for(let w=0;w<6;w++){const E=w%3;E===0?(c.up.set(0,f[w],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+h[w],s.y,s.z)):E===1?(c.up.set(0,0,f[w]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+h[w],s.z)):(c.up.set(0,f[w],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+h[w]));const D=this._cubeSize;Wo(i,E*D,w>2?D:0,D,D),d.setRenderTarget(i),v&&d.render(_,c),d.render(e,c)}_.geometry.dispose(),_.material.dispose(),d.toneMapping=g,d.autoClear=p,e.background=S}_textureToCubeUV(e,t){const n=this._renderer,i=e.mapping===Jr||e.mapping===Qr;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Hf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Vf());const s=i?this._cubemapMaterial:this._equirectMaterial,o=new Sn(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;const c=this._cubeSize;Wo(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,Rc)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const i=this._lodPlanes.length;for(let s=1;s<i;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Bf[(i-s-1)%Bf.length];this._blur(e,s-1,s,o,a)}t.autoClear=n}_blur(e,t,n,i,s){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",s),this._halfBlur(o,e,n,n,i,"longitudinal",s)}_halfBlur(e,t,n,i,s,o,a){const c=this._renderer,f=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,d=new Sn(this._lodPlanes[i],f),p=f.uniforms,g=this._sizeLods[n]-1,y=isFinite(s)?Math.PI/(2*g):2*Math.PI/(2*_r-1),M=s/y,_=isFinite(s)?1+Math.floor(h*M):_r;_>_r&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${_} samples when the maximum is set to ${_r}`);const v=[];let S=0;for(let B=0;B<_r;++B){const k=B/M,P=Math.exp(-k*k/2);v.push(P),B===0?S+=P:B<_&&(S+=2*P)}for(let B=0;B<v.length;B++)v[B]=v[B]/S;p.envMap.value=e.texture,p.samples.value=_,p.weights.value=v,p.latitudinal.value=o==="latitudinal",a&&(p.poleAxis.value=a);const{_lodMax:w}=this;p.dTheta.value=y,p.mipInt.value=w-n;const E=this._sizeLods[i],D=3*E*(i>w-Kr?i-w+Kr:0),L=4*(this._cubeSize-E);Wo(t,D,L,3*E,2*E),c.setRenderTarget(t),c.render(d,Rc)}}function N0(r){const e=[],t=[],n=[];let i=r;const s=r-Kr+1+Ff.length;for(let o=0;o<s;o++){const a=Math.pow(2,i);t.push(a);let c=1/a;o>r-Kr?c=Ff[o-r+Kr-1]:o===0&&(c=0),n.push(c);const f=1/(a-2),h=-f,d=1+f,p=[h,h,d,h,d,d,h,h,d,d,h,d],g=6,y=6,M=3,_=2,v=1,S=new Float32Array(M*y*g),w=new Float32Array(_*y*g),E=new Float32Array(v*y*g);for(let L=0;L<g;L++){const B=L%3*2/3-1,k=L>2?0:-1,P=[B,k,0,B+2/3,k,0,B+2/3,k+1,0,B,k,0,B+2/3,k+1,0,B,k+1,0];S.set(P,M*y*L),w.set(p,_*y*L);const A=[L,L,L,L,L,L];E.set(A,v*y*L)}const D=new pn;D.setAttribute("position",new dn(S,M)),D.setAttribute("uv",new dn(w,_)),D.setAttribute("faceIndex",new dn(E,v)),e.push(D),i>Kr&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function zf(r,e,t){const n=new ui(r,e,t);return n.texture.mapping=ma,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Wo(r,e,t,n,i){r.viewport.set(e,t,n,i),r.scissor.set(e,t,n,i)}function F0(r,e,t){const n=new Float32Array(_r),i=new H(0,1,0);return new qn({name:"SphericalGaussianBlur",defines:{n:_r,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:du(),fragmentShader:`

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
		`,blending:Qi,depthTest:!1,depthWrite:!1})}function Vf(){return new qn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:du(),fragmentShader:`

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
		`,blending:Qi,depthTest:!1,depthWrite:!1})}function Hf(){return new qn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:du(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Qi,depthTest:!1,depthWrite:!1})}function du(){return`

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
	`}function O0(r){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){const c=a.mapping,f=c===jc||c===qc,h=c===Jr||c===Qr;if(f||h){let d=e.get(a);const p=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==p)return t===null&&(t=new kf(r)),d=f?t.fromEquirectangular(a,d):t.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),d.texture;if(d!==void 0)return d.texture;{const g=a.image;return f&&g&&g.height>0||h&&g&&i(g)?(t===null&&(t=new kf(r)),d=f?t.fromEquirectangular(a):t.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),a.addEventListener("dispose",s),d.texture):null}}}return a}function i(a){let c=0;const f=6;for(let h=0;h<f;h++)a[h]!==void 0&&c++;return c===f}function s(a){const c=a.target;c.removeEventListener("dispose",s);const f=e.get(c);f!==void 0&&(e.delete(c),f.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function B0(r){const e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const i=t(n);return i===null&&Ks("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function k0(r,e,t,n){const i={},s=new WeakMap;function o(d){const p=d.target;p.index!==null&&e.remove(p.index);for(const y in p.attributes)e.remove(p.attributes[y]);p.removeEventListener("dispose",o),delete i[p.id];const g=s.get(p);g&&(e.remove(g),s.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function a(d,p){return i[p.id]===!0||(p.addEventListener("dispose",o),i[p.id]=!0,t.memory.geometries++),p}function c(d){const p=d.attributes;for(const g in p)e.update(p[g],r.ARRAY_BUFFER)}function f(d){const p=[],g=d.index,y=d.attributes.position;let M=0;if(g!==null){const S=g.array;M=g.version;for(let w=0,E=S.length;w<E;w+=3){const D=S[w+0],L=S[w+1],B=S[w+2];p.push(D,L,L,B,B,D)}}else if(y!==void 0){const S=y.array;M=y.version;for(let w=0,E=S.length/3-1;w<E;w+=3){const D=w+0,L=w+1,B=w+2;p.push(D,L,L,B,B,D)}}else return;const _=new(Ph(p)?Uh:Lh)(p,1);_.version=M;const v=s.get(d);v&&e.remove(v),s.set(d,_)}function h(d){const p=s.get(d);if(p){const g=d.index;g!==null&&p.version<g.version&&f(d)}else f(d);return s.get(d)}return{get:a,update:c,getWireframeAttribute:h}}function z0(r,e,t){let n;function i(p){n=p}let s,o;function a(p){s=p.type,o=p.bytesPerElement}function c(p,g){r.drawElements(n,g,s,p*o),t.update(g,n,1)}function f(p,g,y){y!==0&&(r.drawElementsInstanced(n,g,s,p*o,y),t.update(g,n,y))}function h(p,g,y){if(y===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,g,0,s,p,0,y);let _=0;for(let v=0;v<y;v++)_+=g[v];t.update(_,n,1)}function d(p,g,y,M){if(y===0)return;const _=e.get("WEBGL_multi_draw");if(_===null)for(let v=0;v<p.length;v++)f(p[v]/o,g[v],M[v]);else{_.multiDrawElementsInstancedWEBGL(n,g,0,s,p,0,M,0,y);let v=0;for(let S=0;S<y;S++)v+=g[S]*M[S];t.update(v,n,1)}}this.setMode=i,this.setIndex=a,this.render=c,this.renderInstances=f,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function V0(r){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case r.TRIANGLES:t.triangles+=a*(s/3);break;case r.LINES:t.lines+=a*(s/2);break;case r.LINE_STRIP:t.lines+=a*(s-1);break;case r.LINE_LOOP:t.lines+=a*s;break;case r.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function H0(r,e,t){const n=new WeakMap,i=new Dt;function s(o,a,c){const f=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0;let p=n.get(a);if(p===void 0||p.count!==d){let P=function(){B.dispose(),n.delete(a),a.removeEventListener("dispose",P)};p!==void 0&&p.texture.dispose();const g=a.morphAttributes.position!==void 0,y=a.morphAttributes.normal!==void 0,M=a.morphAttributes.color!==void 0,_=a.morphAttributes.position||[],v=a.morphAttributes.normal||[],S=a.morphAttributes.color||[];let w=0;g===!0&&(w=1),y===!0&&(w=2),M===!0&&(w=3);let E=a.attributes.position.count*w,D=1;E>e.maxTextureSize&&(D=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);const L=new Float32Array(E*D*4*d),B=new Ih(L,E,D,d);B.type=ii,B.needsUpdate=!0;const k=w*4;for(let A=0;A<d;A++){const O=_[A],X=v[A],Y=S[A],ee=E*D*4*A;for(let ae=0;ae<O.count;ae++){const se=ae*k;g===!0&&(i.fromBufferAttribute(O,ae),L[ee+se+0]=i.x,L[ee+se+1]=i.y,L[ee+se+2]=i.z,L[ee+se+3]=0),y===!0&&(i.fromBufferAttribute(X,ae),L[ee+se+4]=i.x,L[ee+se+5]=i.y,L[ee+se+6]=i.z,L[ee+se+7]=0),M===!0&&(i.fromBufferAttribute(Y,ae),L[ee+se+8]=i.x,L[ee+se+9]=i.y,L[ee+se+10]=i.z,L[ee+se+11]=Y.itemSize===4?i.w:1)}}p={count:d,texture:B,size:new ht(E,D)},n.set(a,p),a.addEventListener("dispose",P)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(r,"morphTexture",o.morphTexture,t);else{let g=0;for(let M=0;M<f.length;M++)g+=f[M];const y=a.morphTargetsRelative?1:1-g;c.getUniforms().setValue(r,"morphTargetBaseInfluence",y),c.getUniforms().setValue(r,"morphTargetInfluences",f)}c.getUniforms().setValue(r,"morphTargetsTexture",p.texture,t),c.getUniforms().setValue(r,"morphTargetsTextureSize",p.size)}return{update:s}}function G0(r,e,t,n){let i=new WeakMap;function s(c){const f=n.render.frame,h=c.geometry,d=e.get(c,h);if(i.get(d)!==f&&(e.update(d),i.set(d,f)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),i.get(c)!==f&&(t.update(c.instanceMatrix,r.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,r.ARRAY_BUFFER),i.set(c,f))),c.isSkinnedMesh){const p=c.skeleton;i.get(p)!==f&&(p.update(),i.set(p,f))}return d}function o(){i=new WeakMap}function a(c){const f=c.target;f.removeEventListener("dispose",a),t.remove(f.instanceMatrix),f.instanceColor!==null&&t.remove(f.instanceColor)}return{update:s,dispose:o}}const qh=new ln,Gf=new ru(1,1),Yh=new Ih,$h=new Jl,Zh=new Oh,Wf=[],Xf=[],Kf=new Float32Array(16),jf=new Float32Array(9),qf=new Float32Array(4);function ls(r,e,t){const n=r[0];if(n<=0||n>0)return r;const i=e*t;let s=Wf[i];if(s===void 0&&(s=new Float32Array(i),Wf[i]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,r[o].toArray(s,a)}return s}function rn(r,e){if(r.length!==e.length)return!1;for(let t=0,n=r.length;t<n;t++)if(r[t]!==e[t])return!1;return!0}function sn(r,e){for(let t=0,n=e.length;t<n;t++)r[t]=e[t]}function Ma(r,e){let t=Xf[e];t===void 0&&(t=new Int32Array(e),Xf[e]=t);for(let n=0;n!==e;++n)t[n]=r.allocateTextureUnit();return t}function W0(r,e){const t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function X0(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(rn(t,e))return;r.uniform2fv(this.addr,e),sn(t,e)}}function K0(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(rn(t,e))return;r.uniform3fv(this.addr,e),sn(t,e)}}function j0(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(rn(t,e))return;r.uniform4fv(this.addr,e),sn(t,e)}}function q0(r,e){const t=this.cache,n=e.elements;if(n===void 0){if(rn(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),sn(t,e)}else{if(rn(t,n))return;qf.set(n),r.uniformMatrix2fv(this.addr,!1,qf),sn(t,n)}}function Y0(r,e){const t=this.cache,n=e.elements;if(n===void 0){if(rn(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),sn(t,e)}else{if(rn(t,n))return;jf.set(n),r.uniformMatrix3fv(this.addr,!1,jf),sn(t,n)}}function $0(r,e){const t=this.cache,n=e.elements;if(n===void 0){if(rn(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),sn(t,e)}else{if(rn(t,n))return;Kf.set(n),r.uniformMatrix4fv(this.addr,!1,Kf),sn(t,n)}}function Z0(r,e){const t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function J0(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(rn(t,e))return;r.uniform2iv(this.addr,e),sn(t,e)}}function Q0(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(rn(t,e))return;r.uniform3iv(this.addr,e),sn(t,e)}}function ey(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(rn(t,e))return;r.uniform4iv(this.addr,e),sn(t,e)}}function ty(r,e){const t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function ny(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(rn(t,e))return;r.uniform2uiv(this.addr,e),sn(t,e)}}function iy(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(rn(t,e))return;r.uniform3uiv(this.addr,e),sn(t,e)}}function ry(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(rn(t,e))return;r.uniform4uiv(this.addr,e),sn(t,e)}}function sy(r,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?(Gf.compareFunction=Ch,s=Gf):s=qh,t.setTexture2D(e||s,i)}function oy(r,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||$h,i)}function ay(r,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||Zh,i)}function cy(r,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Yh,i)}function ly(r){switch(r){case 5126:return W0;case 35664:return X0;case 35665:return K0;case 35666:return j0;case 35674:return q0;case 35675:return Y0;case 35676:return $0;case 5124:case 35670:return Z0;case 35667:case 35671:return J0;case 35668:case 35672:return Q0;case 35669:case 35673:return ey;case 5125:return ty;case 36294:return ny;case 36295:return iy;case 36296:return ry;case 35678:case 36198:case 36298:case 36306:case 35682:return sy;case 35679:case 36299:case 36307:return oy;case 35680:case 36300:case 36308:case 36293:return ay;case 36289:case 36303:case 36311:case 36292:return cy}}function uy(r,e){r.uniform1fv(this.addr,e)}function fy(r,e){const t=ls(e,this.size,2);r.uniform2fv(this.addr,t)}function hy(r,e){const t=ls(e,this.size,3);r.uniform3fv(this.addr,t)}function dy(r,e){const t=ls(e,this.size,4);r.uniform4fv(this.addr,t)}function py(r,e){const t=ls(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function my(r,e){const t=ls(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function gy(r,e){const t=ls(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function vy(r,e){r.uniform1iv(this.addr,e)}function _y(r,e){r.uniform2iv(this.addr,e)}function yy(r,e){r.uniform3iv(this.addr,e)}function xy(r,e){r.uniform4iv(this.addr,e)}function My(r,e){r.uniform1uiv(this.addr,e)}function by(r,e){r.uniform2uiv(this.addr,e)}function Sy(r,e){r.uniform3uiv(this.addr,e)}function Ey(r,e){r.uniform4uiv(this.addr,e)}function Ty(r,e,t){const n=this.cache,i=e.length,s=Ma(t,i);rn(n,s)||(r.uniform1iv(this.addr,s),sn(n,s));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||qh,s[o])}function wy(r,e,t){const n=this.cache,i=e.length,s=Ma(t,i);rn(n,s)||(r.uniform1iv(this.addr,s),sn(n,s));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||$h,s[o])}function Ay(r,e,t){const n=this.cache,i=e.length,s=Ma(t,i);rn(n,s)||(r.uniform1iv(this.addr,s),sn(n,s));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||Zh,s[o])}function Ry(r,e,t){const n=this.cache,i=e.length,s=Ma(t,i);rn(n,s)||(r.uniform1iv(this.addr,s),sn(n,s));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||Yh,s[o])}function Cy(r){switch(r){case 5126:return uy;case 35664:return fy;case 35665:return hy;case 35666:return dy;case 35674:return py;case 35675:return my;case 35676:return gy;case 5124:case 35670:return vy;case 35667:case 35671:return _y;case 35668:case 35672:return yy;case 35669:case 35673:return xy;case 5125:return My;case 36294:return by;case 36295:return Sy;case 36296:return Ey;case 35678:case 36198:case 36298:case 36306:case 35682:return Ty;case 35679:case 36299:case 36307:return wy;case 35680:case 36300:case 36308:case 36293:return Ay;case 36289:case 36303:case 36311:case 36292:return Ry}}class Py{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=ly(t.type)}}class Iy{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Cy(t.type)}}class Dy{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const i=this.seq;for(let s=0,o=i.length;s!==o;++s){const a=i[s];a.setValue(e,t[a.id],n)}}}const Lc=/(\w+)(\])?(\[|\.)?/g;function Yf(r,e){r.seq.push(e),r.map[e.id]=e}function Ly(r,e,t){const n=r.name,i=n.length;for(Lc.lastIndex=0;;){const s=Lc.exec(n),o=Lc.lastIndex;let a=s[1];const c=s[2]==="]",f=s[3];if(c&&(a=a|0),f===void 0||f==="["&&o+2===i){Yf(t,f===void 0?new Py(a,r,e):new Iy(a,r,e));break}else{let d=t.map[a];d===void 0&&(d=new Dy(a),Yf(t,d)),t=d}}}class Zo{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const s=e.getActiveUniform(t,i),o=e.getUniformLocation(t,s.name);Ly(s,o,this)}}setValue(e,t,n,i){const s=this.map[t];s!==void 0&&s.setValue(e,n,i)}setOptional(e,t,n){const i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,o=t.length;s!==o;++s){const a=t[s],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,i)}}static seqWithValue(e,t){const n=[];for(let i=0,s=e.length;i!==s;++i){const o=e[i];o.id in t&&n.push(o)}return n}}function $f(r,e,t){const n=r.createShader(e);return r.shaderSource(n,t),r.compileShader(n),n}const Uy=37297;let Ny=0;function Fy(r,e){const t=r.split(`
`),n=[],i=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=i;o<s;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}const Zf=new vt;function Oy(r){It._getMatrix(Zf,It.workingColorSpace,r);const e=`mat3( ${Zf.elements.map(t=>t.toFixed(4))} )`;switch(It.getTransfer(r)){case aa:return[e,"LinearTransferOETF"];case Ot:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[e,"LinearTransferOETF"]}}function Jf(r,e,t){const n=r.getShaderParameter(e,r.COMPILE_STATUS),s=(r.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+Fy(r.getShaderSource(e),a)}else return s}function By(r,e){const t=Oy(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function ky(r,e){let t;switch(e){case kp:t="Linear";break;case zp:t="Reinhard";break;case Vp:t="Cineon";break;case _h:t="ACESFilmic";break;case Gp:t="AgX";break;case Wp:t="Neutral";break;case Hp:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Xo=new H;function zy(){It.getLuminanceCoefficients(Xo);const r=Xo.x.toFixed(4),e=Xo.y.toFixed(4),t=Xo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Vy(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ls).join(`
`)}function Hy(r){const e=[];for(const t in r){const n=r[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Gy(r,e){const t={},n=r.getProgramParameter(e,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const s=r.getActiveAttrib(e,i),o=s.name;let a=1;s.type===r.FLOAT_MAT2&&(a=2),s.type===r.FLOAT_MAT3&&(a=3),s.type===r.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:r.getAttribLocation(e,o),locationSize:a}}return t}function Ls(r){return r!==""}function Qf(r,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function eh(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Wy=/^[ \t]*#include +<([\w\d./]+)>/gm;function Il(r){return r.replace(Wy,Ky)}const Xy=new Map;function Ky(r,e){let t=xt[e];if(t===void 0){const n=Xy.get(e);if(n!==void 0)t=xt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Il(t)}const jy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function th(r){return r.replace(jy,qy)}function qy(r,e,t,n){let i="";for(let s=parseInt(e);s<parseInt(t);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function nh(r){let e=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?e+=`
#define HIGH_PRECISION`:r.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Yy(r){let e="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===gh?e="SHADOWMAP_TYPE_PCF":r.shadowMapType===vh?e="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===Ai&&(e="SHADOWMAP_TYPE_VSM"),e}function $y(r){let e="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case Jr:case Qr:e="ENVMAP_TYPE_CUBE";break;case ma:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Zy(r){let e="ENVMAP_MODE_REFLECTION";if(r.envMap)switch(r.envMapMode){case Qr:e="ENVMAP_MODE_REFRACTION";break}return e}function Jy(r){let e="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case Vl:e="ENVMAP_BLENDING_MULTIPLY";break;case Op:e="ENVMAP_BLENDING_MIX";break;case Bp:e="ENVMAP_BLENDING_ADD";break}return e}function Qy(r){const e=r.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function ex(r,e,t,n){const i=r.getContext(),s=t.defines;let o=t.vertexShader,a=t.fragmentShader;const c=Yy(t),f=$y(t),h=Zy(t),d=Jy(t),p=Qy(t),g=Vy(t),y=Hy(s),M=i.createProgram();let _,v,S=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y].filter(Ls).join(`
`),_.length>0&&(_+=`
`),v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y].filter(Ls).join(`
`),v.length>0&&(v+=`
`)):(_=[nh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ls).join(`
`),v=[nh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==er?"#define TONE_MAPPING":"",t.toneMapping!==er?xt.tonemapping_pars_fragment:"",t.toneMapping!==er?ky("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",xt.colorspace_pars_fragment,By("linearToOutputTexel",t.outputColorSpace),zy(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ls).join(`
`)),o=Il(o),o=Qf(o,t),o=eh(o,t),a=Il(a),a=Qf(a,t),a=eh(a,t),o=th(o),a=th(a),t.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,_=[g,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,v=["#define varying in",t.glslVersion===Yu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Yu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);const w=S+_+o,E=S+v+a,D=$f(i,i.VERTEX_SHADER,w),L=$f(i,i.FRAGMENT_SHADER,E);i.attachShader(M,D),i.attachShader(M,L),t.index0AttributeName!==void 0?i.bindAttribLocation(M,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(M,0,"position"),i.linkProgram(M);function B(O){if(r.debug.checkShaderErrors){const X=i.getProgramInfoLog(M)||"",Y=i.getShaderInfoLog(D)||"",ee=i.getShaderInfoLog(L)||"",ae=X.trim(),se=Y.trim(),Me=ee.trim();let ie=!0,we=!0;if(i.getProgramParameter(M,i.LINK_STATUS)===!1)if(ie=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,M,D,L);else{const Ne=Jf(i,D,"vertex"),Qe=Jf(i,L,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(M,i.VALIDATE_STATUS)+`

Material Name: `+O.name+`
Material Type: `+O.type+`

Program Info Log: `+ae+`
`+Ne+`
`+Qe)}else ae!==""?console.warn("THREE.WebGLProgram: Program Info Log:",ae):(se===""||Me==="")&&(we=!1);we&&(O.diagnostics={runnable:ie,programLog:ae,vertexShader:{log:se,prefix:_},fragmentShader:{log:Me,prefix:v}})}i.deleteShader(D),i.deleteShader(L),k=new Zo(i,M),P=Gy(i,M)}let k;this.getUniforms=function(){return k===void 0&&B(this),k};let P;this.getAttributes=function(){return P===void 0&&B(this),P};let A=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=i.getProgramParameter(M,Uy)),A},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(M),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Ny++,this.cacheKey=e,this.usedTimes=1,this.program=M,this.vertexShader=D,this.fragmentShader=L,this}let tx=0;class nx{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new ix(e),t.set(e,n)),n}}class ix{constructor(e){this.id=tx++,this.code=e,this.usedTimes=0}}function rx(r,e,t,n,i,s,o){const a=new Ql,c=new nx,f=new Set,h=[],d=i.logarithmicDepthBuffer,p=i.vertexTextures;let g=i.precision;const y={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function M(P){return f.add(P),P===0?"uv":`uv${P}`}function _(P,A,O,X,Y){const ee=X.fog,ae=Y.geometry,se=P.isMeshStandardMaterial?X.environment:null,Me=(P.isMeshStandardMaterial?t:e).get(P.envMap||se),ie=Me&&Me.mapping===ma?Me.image.height:null,we=y[P.type];P.precision!==null&&(g=i.getMaxPrecision(P.precision),g!==P.precision&&console.warn("THREE.WebGLProgram.getParameters:",P.precision,"not supported, using",g,"instead."));const Ne=ae.morphAttributes.position||ae.morphAttributes.normal||ae.morphAttributes.color,Qe=Ne!==void 0?Ne.length:0;let _t=0;ae.morphAttributes.position!==void 0&&(_t=1),ae.morphAttributes.normal!==void 0&&(_t=2),ae.morphAttributes.color!==void 0&&(_t=3);let Lt,Ht,Mt,fe;if(we){const At=mi[we];Lt=At.vertexShader,Ht=At.fragmentShader}else Lt=P.vertexShader,Ht=P.fragmentShader,c.update(P),Mt=c.getVertexShaderID(P),fe=c.getFragmentShaderID(P);const ye=r.getRenderTarget(),Ve=r.state.buffers.depth.getReversed(),lt=Y.isInstancedMesh===!0,Ze=Y.isBatchedMesh===!0,bt=!!P.map,on=!!P.matcap,V=!!Me,Bt=!!P.aoMap,ut=!!P.lightMap,nt=!!P.bumpMap,Ge=!!P.normalMap,Gt=!!P.displacementMap,pe=!!P.emissiveMap,mt=!!P.metalnessMap,Jt=!!P.roughnessMap,Wt=P.anisotropy>0,F=P.clearcoat>0,R=P.dispersion>0,$=P.iridescence>0,le=P.sheen>0,xe=P.transmission>0,ue=Wt&&!!P.anisotropyMap,Je=F&&!!P.clearcoatMap,Ae=F&&!!P.clearcoatNormalMap,We=F&&!!P.clearcoatRoughnessMap,Be=$&&!!P.iridescenceMap,Se=$&&!!P.iridescenceThicknessMap,Ce=le&&!!P.sheenColorMap,rt=le&&!!P.sheenRoughnessMap,Ke=!!P.specularMap,De=!!P.specularColorMap,pt=!!P.specularIntensityMap,W=xe&&!!P.transmissionMap,Ee=xe&&!!P.thicknessMap,Te=!!P.gradientMap,ke=!!P.alphaMap,be=P.alphaTest>0,me=!!P.alphaHash,He=!!P.extensions;let at=er;P.toneMapped&&(ye===null||ye.isXRRenderTarget===!0)&&(at=r.toneMapping);const Pt={shaderID:we,shaderType:P.type,shaderName:P.name,vertexShader:Lt,fragmentShader:Ht,defines:P.defines,customVertexShaderID:Mt,customFragmentShaderID:fe,isRawShaderMaterial:P.isRawShaderMaterial===!0,glslVersion:P.glslVersion,precision:g,batching:Ze,batchingColor:Ze&&Y._colorsTexture!==null,instancing:lt,instancingColor:lt&&Y.instanceColor!==null,instancingMorph:lt&&Y.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:ye===null?r.outputColorSpace:ye.isXRRenderTarget===!0?ye.texture.colorSpace:Rn,alphaToCoverage:!!P.alphaToCoverage,map:bt,matcap:on,envMap:V,envMapMode:V&&Me.mapping,envMapCubeUVHeight:ie,aoMap:Bt,lightMap:ut,bumpMap:nt,normalMap:Ge,displacementMap:p&&Gt,emissiveMap:pe,normalMapObjectSpace:Ge&&P.normalMapType===Qp,normalMapTangentSpace:Ge&&P.normalMapType===Yl,metalnessMap:mt,roughnessMap:Jt,anisotropy:Wt,anisotropyMap:ue,clearcoat:F,clearcoatMap:Je,clearcoatNormalMap:Ae,clearcoatRoughnessMap:We,dispersion:R,iridescence:$,iridescenceMap:Be,iridescenceThicknessMap:Se,sheen:le,sheenColorMap:Ce,sheenRoughnessMap:rt,specularMap:Ke,specularColorMap:De,specularIntensityMap:pt,transmission:xe,transmissionMap:W,thicknessMap:Ee,gradientMap:Te,opaque:P.transparent===!1&&P.blending===qr&&P.alphaToCoverage===!1,alphaMap:ke,alphaTest:be,alphaHash:me,combine:P.combine,mapUv:bt&&M(P.map.channel),aoMapUv:Bt&&M(P.aoMap.channel),lightMapUv:ut&&M(P.lightMap.channel),bumpMapUv:nt&&M(P.bumpMap.channel),normalMapUv:Ge&&M(P.normalMap.channel),displacementMapUv:Gt&&M(P.displacementMap.channel),emissiveMapUv:pe&&M(P.emissiveMap.channel),metalnessMapUv:mt&&M(P.metalnessMap.channel),roughnessMapUv:Jt&&M(P.roughnessMap.channel),anisotropyMapUv:ue&&M(P.anisotropyMap.channel),clearcoatMapUv:Je&&M(P.clearcoatMap.channel),clearcoatNormalMapUv:Ae&&M(P.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:We&&M(P.clearcoatRoughnessMap.channel),iridescenceMapUv:Be&&M(P.iridescenceMap.channel),iridescenceThicknessMapUv:Se&&M(P.iridescenceThicknessMap.channel),sheenColorMapUv:Ce&&M(P.sheenColorMap.channel),sheenRoughnessMapUv:rt&&M(P.sheenRoughnessMap.channel),specularMapUv:Ke&&M(P.specularMap.channel),specularColorMapUv:De&&M(P.specularColorMap.channel),specularIntensityMapUv:pt&&M(P.specularIntensityMap.channel),transmissionMapUv:W&&M(P.transmissionMap.channel),thicknessMapUv:Ee&&M(P.thicknessMap.channel),alphaMapUv:ke&&M(P.alphaMap.channel),vertexTangents:!!ae.attributes.tangent&&(Ge||Wt),vertexColors:P.vertexColors,vertexAlphas:P.vertexColors===!0&&!!ae.attributes.color&&ae.attributes.color.itemSize===4,pointsUvs:Y.isPoints===!0&&!!ae.attributes.uv&&(bt||ke),fog:!!ee,useFog:P.fog===!0,fogExp2:!!ee&&ee.isFogExp2,flatShading:P.flatShading===!0&&P.wireframe===!1,sizeAttenuation:P.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Ve,skinning:Y.isSkinnedMesh===!0,morphTargets:ae.morphAttributes.position!==void 0,morphNormals:ae.morphAttributes.normal!==void 0,morphColors:ae.morphAttributes.color!==void 0,morphTargetsCount:Qe,morphTextureStride:_t,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:P.dithering,shadowMapEnabled:r.shadowMap.enabled&&O.length>0,shadowMapType:r.shadowMap.type,toneMapping:at,decodeVideoTexture:bt&&P.map.isVideoTexture===!0&&It.getTransfer(P.map.colorSpace)===Ot,decodeVideoTextureEmissive:pe&&P.emissiveMap.isVideoTexture===!0&&It.getTransfer(P.emissiveMap.colorSpace)===Ot,premultipliedAlpha:P.premultipliedAlpha,doubleSided:P.side===On,flipSided:P.side===Pn,useDepthPacking:P.depthPacking>=0,depthPacking:P.depthPacking||0,index0AttributeName:P.index0AttributeName,extensionClipCullDistance:He&&P.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(He&&P.extensions.multiDraw===!0||Ze)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:P.customProgramCacheKey()};return Pt.vertexUv1s=f.has(1),Pt.vertexUv2s=f.has(2),Pt.vertexUv3s=f.has(3),f.clear(),Pt}function v(P){const A=[];if(P.shaderID?A.push(P.shaderID):(A.push(P.customVertexShaderID),A.push(P.customFragmentShaderID)),P.defines!==void 0)for(const O in P.defines)A.push(O),A.push(P.defines[O]);return P.isRawShaderMaterial===!1&&(S(A,P),w(A,P),A.push(r.outputColorSpace)),A.push(P.customProgramCacheKey),A.join()}function S(P,A){P.push(A.precision),P.push(A.outputColorSpace),P.push(A.envMapMode),P.push(A.envMapCubeUVHeight),P.push(A.mapUv),P.push(A.alphaMapUv),P.push(A.lightMapUv),P.push(A.aoMapUv),P.push(A.bumpMapUv),P.push(A.normalMapUv),P.push(A.displacementMapUv),P.push(A.emissiveMapUv),P.push(A.metalnessMapUv),P.push(A.roughnessMapUv),P.push(A.anisotropyMapUv),P.push(A.clearcoatMapUv),P.push(A.clearcoatNormalMapUv),P.push(A.clearcoatRoughnessMapUv),P.push(A.iridescenceMapUv),P.push(A.iridescenceThicknessMapUv),P.push(A.sheenColorMapUv),P.push(A.sheenRoughnessMapUv),P.push(A.specularMapUv),P.push(A.specularColorMapUv),P.push(A.specularIntensityMapUv),P.push(A.transmissionMapUv),P.push(A.thicknessMapUv),P.push(A.combine),P.push(A.fogExp2),P.push(A.sizeAttenuation),P.push(A.morphTargetsCount),P.push(A.morphAttributeCount),P.push(A.numDirLights),P.push(A.numPointLights),P.push(A.numSpotLights),P.push(A.numSpotLightMaps),P.push(A.numHemiLights),P.push(A.numRectAreaLights),P.push(A.numDirLightShadows),P.push(A.numPointLightShadows),P.push(A.numSpotLightShadows),P.push(A.numSpotLightShadowsWithMaps),P.push(A.numLightProbes),P.push(A.shadowMapType),P.push(A.toneMapping),P.push(A.numClippingPlanes),P.push(A.numClipIntersection),P.push(A.depthPacking)}function w(P,A){a.disableAll(),A.supportsVertexTextures&&a.enable(0),A.instancing&&a.enable(1),A.instancingColor&&a.enable(2),A.instancingMorph&&a.enable(3),A.matcap&&a.enable(4),A.envMap&&a.enable(5),A.normalMapObjectSpace&&a.enable(6),A.normalMapTangentSpace&&a.enable(7),A.clearcoat&&a.enable(8),A.iridescence&&a.enable(9),A.alphaTest&&a.enable(10),A.vertexColors&&a.enable(11),A.vertexAlphas&&a.enable(12),A.vertexUv1s&&a.enable(13),A.vertexUv2s&&a.enable(14),A.vertexUv3s&&a.enable(15),A.vertexTangents&&a.enable(16),A.anisotropy&&a.enable(17),A.alphaHash&&a.enable(18),A.batching&&a.enable(19),A.dispersion&&a.enable(20),A.batchingColor&&a.enable(21),A.gradientMap&&a.enable(22),P.push(a.mask),a.disableAll(),A.fog&&a.enable(0),A.useFog&&a.enable(1),A.flatShading&&a.enable(2),A.logarithmicDepthBuffer&&a.enable(3),A.reversedDepthBuffer&&a.enable(4),A.skinning&&a.enable(5),A.morphTargets&&a.enable(6),A.morphNormals&&a.enable(7),A.morphColors&&a.enable(8),A.premultipliedAlpha&&a.enable(9),A.shadowMapEnabled&&a.enable(10),A.doubleSided&&a.enable(11),A.flipSided&&a.enable(12),A.useDepthPacking&&a.enable(13),A.dithering&&a.enable(14),A.transmission&&a.enable(15),A.sheen&&a.enable(16),A.opaque&&a.enable(17),A.pointsUvs&&a.enable(18),A.decodeVideoTexture&&a.enable(19),A.decodeVideoTextureEmissive&&a.enable(20),A.alphaToCoverage&&a.enable(21),P.push(a.mask)}function E(P){const A=y[P.type];let O;if(A){const X=mi[A];O=jm.clone(X.uniforms)}else O=P.uniforms;return O}function D(P,A){let O;for(let X=0,Y=h.length;X<Y;X++){const ee=h[X];if(ee.cacheKey===A){O=ee,++O.usedTimes;break}}return O===void 0&&(O=new ex(r,A,P,s),h.push(O)),O}function L(P){if(--P.usedTimes===0){const A=h.indexOf(P);h[A]=h[h.length-1],h.pop(),P.destroy()}}function B(P){c.remove(P)}function k(){c.dispose()}return{getParameters:_,getProgramCacheKey:v,getUniforms:E,acquireProgram:D,releaseProgram:L,releaseShaderCache:B,programs:h,dispose:k}}function sx(){let r=new WeakMap;function e(o){return r.has(o)}function t(o){let a=r.get(o);return a===void 0&&(a={},r.set(o,a)),a}function n(o){r.delete(o)}function i(o,a,c){r.get(o)[a]=c}function s(){r=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:s}}function ox(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.z!==e.z?r.z-e.z:r.id-e.id}function ih(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function rh(){const r=[];let e=0;const t=[],n=[],i=[];function s(){e=0,t.length=0,n.length=0,i.length=0}function o(d,p,g,y,M,_){let v=r[e];return v===void 0?(v={id:d.id,object:d,geometry:p,material:g,groupOrder:y,renderOrder:d.renderOrder,z:M,group:_},r[e]=v):(v.id=d.id,v.object=d,v.geometry=p,v.material=g,v.groupOrder=y,v.renderOrder=d.renderOrder,v.z=M,v.group=_),e++,v}function a(d,p,g,y,M,_){const v=o(d,p,g,y,M,_);g.transmission>0?n.push(v):g.transparent===!0?i.push(v):t.push(v)}function c(d,p,g,y,M,_){const v=o(d,p,g,y,M,_);g.transmission>0?n.unshift(v):g.transparent===!0?i.unshift(v):t.unshift(v)}function f(d,p){t.length>1&&t.sort(d||ox),n.length>1&&n.sort(p||ih),i.length>1&&i.sort(p||ih)}function h(){for(let d=e,p=r.length;d<p;d++){const g=r[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:i,init:s,push:a,unshift:c,finish:h,sort:f}}function ax(){let r=new WeakMap;function e(n,i){const s=r.get(n);let o;return s===void 0?(o=new rh,r.set(n,[o])):i>=s.length?(o=new rh,s.push(o)):o=s[i],o}function t(){r=new WeakMap}return{get:e,dispose:t}}function cx(){const r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new H,color:new ot};break;case"SpotLight":t={position:new H,direction:new H,color:new ot,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new H,color:new ot,distance:0,decay:0};break;case"HemisphereLight":t={direction:new H,skyColor:new ot,groundColor:new ot};break;case"RectAreaLight":t={color:new ot,position:new H,halfWidth:new H,halfHeight:new H};break}return r[e.id]=t,t}}}function lx(){const r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[e.id]=t,t}}}let ux=0;function fx(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function hx(r){const e=new cx,t=lx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let f=0;f<9;f++)n.probe.push(new H);const i=new H,s=new dt,o=new dt;function a(f){let h=0,d=0,p=0;for(let P=0;P<9;P++)n.probe[P].set(0,0,0);let g=0,y=0,M=0,_=0,v=0,S=0,w=0,E=0,D=0,L=0,B=0;f.sort(fx);for(let P=0,A=f.length;P<A;P++){const O=f[P],X=O.color,Y=O.intensity,ee=O.distance,ae=O.shadow&&O.shadow.map?O.shadow.map.texture:null;if(O.isAmbientLight)h+=X.r*Y,d+=X.g*Y,p+=X.b*Y;else if(O.isLightProbe){for(let se=0;se<9;se++)n.probe[se].addScaledVector(O.sh.coefficients[se],Y);B++}else if(O.isDirectionalLight){const se=e.get(O);if(se.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){const Me=O.shadow,ie=t.get(O);ie.shadowIntensity=Me.intensity,ie.shadowBias=Me.bias,ie.shadowNormalBias=Me.normalBias,ie.shadowRadius=Me.radius,ie.shadowMapSize=Me.mapSize,n.directionalShadow[g]=ie,n.directionalShadowMap[g]=ae,n.directionalShadowMatrix[g]=O.shadow.matrix,S++}n.directional[g]=se,g++}else if(O.isSpotLight){const se=e.get(O);se.position.setFromMatrixPosition(O.matrixWorld),se.color.copy(X).multiplyScalar(Y),se.distance=ee,se.coneCos=Math.cos(O.angle),se.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),se.decay=O.decay,n.spot[M]=se;const Me=O.shadow;if(O.map&&(n.spotLightMap[D]=O.map,D++,Me.updateMatrices(O),O.castShadow&&L++),n.spotLightMatrix[M]=Me.matrix,O.castShadow){const ie=t.get(O);ie.shadowIntensity=Me.intensity,ie.shadowBias=Me.bias,ie.shadowNormalBias=Me.normalBias,ie.shadowRadius=Me.radius,ie.shadowMapSize=Me.mapSize,n.spotShadow[M]=ie,n.spotShadowMap[M]=ae,E++}M++}else if(O.isRectAreaLight){const se=e.get(O);se.color.copy(X).multiplyScalar(Y),se.halfWidth.set(O.width*.5,0,0),se.halfHeight.set(0,O.height*.5,0),n.rectArea[_]=se,_++}else if(O.isPointLight){const se=e.get(O);if(se.color.copy(O.color).multiplyScalar(O.intensity),se.distance=O.distance,se.decay=O.decay,O.castShadow){const Me=O.shadow,ie=t.get(O);ie.shadowIntensity=Me.intensity,ie.shadowBias=Me.bias,ie.shadowNormalBias=Me.normalBias,ie.shadowRadius=Me.radius,ie.shadowMapSize=Me.mapSize,ie.shadowCameraNear=Me.camera.near,ie.shadowCameraFar=Me.camera.far,n.pointShadow[y]=ie,n.pointShadowMap[y]=ae,n.pointShadowMatrix[y]=O.shadow.matrix,w++}n.point[y]=se,y++}else if(O.isHemisphereLight){const se=e.get(O);se.skyColor.copy(O.color).multiplyScalar(Y),se.groundColor.copy(O.groundColor).multiplyScalar(Y),n.hemi[v]=se,v++}}_>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ue.LTC_FLOAT_1,n.rectAreaLTC2=Ue.LTC_FLOAT_2):(n.rectAreaLTC1=Ue.LTC_HALF_1,n.rectAreaLTC2=Ue.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=p;const k=n.hash;(k.directionalLength!==g||k.pointLength!==y||k.spotLength!==M||k.rectAreaLength!==_||k.hemiLength!==v||k.numDirectionalShadows!==S||k.numPointShadows!==w||k.numSpotShadows!==E||k.numSpotMaps!==D||k.numLightProbes!==B)&&(n.directional.length=g,n.spot.length=M,n.rectArea.length=_,n.point.length=y,n.hemi.length=v,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=w,n.pointShadowMap.length=w,n.spotShadow.length=E,n.spotShadowMap.length=E,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=w,n.spotLightMatrix.length=E+D-L,n.spotLightMap.length=D,n.numSpotLightShadowsWithMaps=L,n.numLightProbes=B,k.directionalLength=g,k.pointLength=y,k.spotLength=M,k.rectAreaLength=_,k.hemiLength=v,k.numDirectionalShadows=S,k.numPointShadows=w,k.numSpotShadows=E,k.numSpotMaps=D,k.numLightProbes=B,n.version=ux++)}function c(f,h){let d=0,p=0,g=0,y=0,M=0;const _=h.matrixWorldInverse;for(let v=0,S=f.length;v<S;v++){const w=f[v];if(w.isDirectionalLight){const E=n.directional[d];E.direction.setFromMatrixPosition(w.matrixWorld),i.setFromMatrixPosition(w.target.matrixWorld),E.direction.sub(i),E.direction.transformDirection(_),d++}else if(w.isSpotLight){const E=n.spot[g];E.position.setFromMatrixPosition(w.matrixWorld),E.position.applyMatrix4(_),E.direction.setFromMatrixPosition(w.matrixWorld),i.setFromMatrixPosition(w.target.matrixWorld),E.direction.sub(i),E.direction.transformDirection(_),g++}else if(w.isRectAreaLight){const E=n.rectArea[y];E.position.setFromMatrixPosition(w.matrixWorld),E.position.applyMatrix4(_),o.identity(),s.copy(w.matrixWorld),s.premultiply(_),o.extractRotation(s),E.halfWidth.set(w.width*.5,0,0),E.halfHeight.set(0,w.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),y++}else if(w.isPointLight){const E=n.point[p];E.position.setFromMatrixPosition(w.matrixWorld),E.position.applyMatrix4(_),p++}else if(w.isHemisphereLight){const E=n.hemi[M];E.direction.setFromMatrixPosition(w.matrixWorld),E.direction.transformDirection(_),M++}}}return{setup:a,setupView:c,state:n}}function sh(r){const e=new hx(r),t=[],n=[];function i(h){f.camera=h,t.length=0,n.length=0}function s(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}const f={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:f,setupLights:a,setupLightsView:c,pushLight:s,pushShadow:o}}function dx(r){let e=new WeakMap;function t(i,s=0){const o=e.get(i);let a;return o===void 0?(a=new sh(r),e.set(i,[a])):s>=o.length?(a=new sh(r),o.push(a)):a=o[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}const px=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,mx=`uniform sampler2D shadow_pass;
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
}`;function gx(r,e,t){let n=new ns;const i=new ht,s=new ht,o=new Dt,a=new fg({depthPacking:Jp}),c=new hg,f={},h=t.maxTextureSize,d={[Li]:Pn,[Pn]:Li,[On]:On},p=new qn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ht},radius:{value:4}},vertexShader:px,fragmentShader:mx}),g=p.clone();g.defines.HORIZONTAL_PASS=1;const y=new pn;y.setAttribute("position",new dn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const M=new Sn(y,p),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=gh;let v=this.type;this.render=function(L,B,k){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||L.length===0)return;const P=r.getRenderTarget(),A=r.getActiveCubeFace(),O=r.getActiveMipmapLevel(),X=r.state;X.setBlending(Qi),X.buffers.depth.getReversed()===!0?X.buffers.color.setClear(0,0,0,0):X.buffers.color.setClear(1,1,1,1),X.buffers.depth.setTest(!0),X.setScissorTest(!1);const Y=v!==Ai&&this.type===Ai,ee=v===Ai&&this.type!==Ai;for(let ae=0,se=L.length;ae<se;ae++){const Me=L[ae],ie=Me.shadow;if(ie===void 0){console.warn("THREE.WebGLShadowMap:",Me,"has no shadow.");continue}if(ie.autoUpdate===!1&&ie.needsUpdate===!1)continue;i.copy(ie.mapSize);const we=ie.getFrameExtents();if(i.multiply(we),s.copy(ie.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/we.x),i.x=s.x*we.x,ie.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/we.y),i.y=s.y*we.y,ie.mapSize.y=s.y)),ie.map===null||Y===!0||ee===!0){const Qe=this.type!==Ai?{minFilter:An,magFilter:An}:{};ie.map!==null&&ie.map.dispose(),ie.map=new ui(i.x,i.y,Qe),ie.map.texture.name=Me.name+".shadowMap",ie.camera.updateProjectionMatrix()}r.setRenderTarget(ie.map),r.clear();const Ne=ie.getViewportCount();for(let Qe=0;Qe<Ne;Qe++){const _t=ie.getViewport(Qe);o.set(s.x*_t.x,s.y*_t.y,s.x*_t.z,s.y*_t.w),X.viewport(o),ie.updateMatrices(Me,Qe),n=ie.getFrustum(),E(B,k,ie.camera,Me,this.type)}ie.isPointLightShadow!==!0&&this.type===Ai&&S(ie,k),ie.needsUpdate=!1}v=this.type,_.needsUpdate=!1,r.setRenderTarget(P,A,O)};function S(L,B){const k=e.update(M);p.defines.VSM_SAMPLES!==L.blurSamples&&(p.defines.VSM_SAMPLES=L.blurSamples,g.defines.VSM_SAMPLES=L.blurSamples,p.needsUpdate=!0,g.needsUpdate=!0),L.mapPass===null&&(L.mapPass=new ui(i.x,i.y)),p.uniforms.shadow_pass.value=L.map.texture,p.uniforms.resolution.value=L.mapSize,p.uniforms.radius.value=L.radius,r.setRenderTarget(L.mapPass),r.clear(),r.renderBufferDirect(B,null,k,p,M,null),g.uniforms.shadow_pass.value=L.mapPass.texture,g.uniforms.resolution.value=L.mapSize,g.uniforms.radius.value=L.radius,r.setRenderTarget(L.map),r.clear(),r.renderBufferDirect(B,null,k,g,M,null)}function w(L,B,k,P){let A=null;const O=k.isPointLight===!0?L.customDistanceMaterial:L.customDepthMaterial;if(O!==void 0)A=O;else if(A=k.isPointLight===!0?c:a,r.localClippingEnabled&&B.clipShadows===!0&&Array.isArray(B.clippingPlanes)&&B.clippingPlanes.length!==0||B.displacementMap&&B.displacementScale!==0||B.alphaMap&&B.alphaTest>0||B.map&&B.alphaTest>0||B.alphaToCoverage===!0){const X=A.uuid,Y=B.uuid;let ee=f[X];ee===void 0&&(ee={},f[X]=ee);let ae=ee[Y];ae===void 0&&(ae=A.clone(),ee[Y]=ae,B.addEventListener("dispose",D)),A=ae}if(A.visible=B.visible,A.wireframe=B.wireframe,P===Ai?A.side=B.shadowSide!==null?B.shadowSide:B.side:A.side=B.shadowSide!==null?B.shadowSide:d[B.side],A.alphaMap=B.alphaMap,A.alphaTest=B.alphaToCoverage===!0?.5:B.alphaTest,A.map=B.map,A.clipShadows=B.clipShadows,A.clippingPlanes=B.clippingPlanes,A.clipIntersection=B.clipIntersection,A.displacementMap=B.displacementMap,A.displacementScale=B.displacementScale,A.displacementBias=B.displacementBias,A.wireframeLinewidth=B.wireframeLinewidth,A.linewidth=B.linewidth,k.isPointLight===!0&&A.isMeshDistanceMaterial===!0){const X=r.properties.get(A);X.light=k}return A}function E(L,B,k,P,A){if(L.visible===!1)return;if(L.layers.test(B.layers)&&(L.isMesh||L.isLine||L.isPoints)&&(L.castShadow||L.receiveShadow&&A===Ai)&&(!L.frustumCulled||n.intersectsObject(L))){L.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,L.matrixWorld);const Y=e.update(L),ee=L.material;if(Array.isArray(ee)){const ae=Y.groups;for(let se=0,Me=ae.length;se<Me;se++){const ie=ae[se],we=ee[ie.materialIndex];if(we&&we.visible){const Ne=w(L,we,P,A);L.onBeforeShadow(r,L,B,k,Y,Ne,ie),r.renderBufferDirect(k,null,Y,Ne,L,ie),L.onAfterShadow(r,L,B,k,Y,Ne,ie)}}}else if(ee.visible){const ae=w(L,ee,P,A);L.onBeforeShadow(r,L,B,k,Y,ae,null),r.renderBufferDirect(k,null,Y,ae,L,null),L.onAfterShadow(r,L,B,k,Y,ae,null)}}const X=L.children;for(let Y=0,ee=X.length;Y<ee;Y++)E(X[Y],B,k,P,A)}function D(L){L.target.removeEventListener("dispose",D);for(const k in f){const P=f[k],A=L.target.uuid;A in P&&(P[A].dispose(),delete P[A])}}}const vx={[Vc]:ra,[Hc]:Xc,[Gc]:Kc,[Zr]:Wc,[ra]:Vc,[Xc]:Hc,[Kc]:Gc,[Wc]:Zr};function _x(r,e){function t(){let W=!1;const Ee=new Dt;let Te=null;const ke=new Dt(0,0,0,0);return{setMask:function(be){Te!==be&&!W&&(r.colorMask(be,be,be,be),Te=be)},setLocked:function(be){W=be},setClear:function(be,me,He,at,Pt){Pt===!0&&(be*=at,me*=at,He*=at),Ee.set(be,me,He,at),ke.equals(Ee)===!1&&(r.clearColor(be,me,He,at),ke.copy(Ee))},reset:function(){W=!1,Te=null,ke.set(-1,0,0,0)}}}function n(){let W=!1,Ee=!1,Te=null,ke=null,be=null;return{setReversed:function(me){if(Ee!==me){const He=e.get("EXT_clip_control");me?He.clipControlEXT(He.LOWER_LEFT_EXT,He.ZERO_TO_ONE_EXT):He.clipControlEXT(He.LOWER_LEFT_EXT,He.NEGATIVE_ONE_TO_ONE_EXT),Ee=me;const at=be;be=null,this.setClear(at)}},getReversed:function(){return Ee},setTest:function(me){me?ye(r.DEPTH_TEST):Ve(r.DEPTH_TEST)},setMask:function(me){Te!==me&&!W&&(r.depthMask(me),Te=me)},setFunc:function(me){if(Ee&&(me=vx[me]),ke!==me){switch(me){case Vc:r.depthFunc(r.NEVER);break;case ra:r.depthFunc(r.ALWAYS);break;case Hc:r.depthFunc(r.LESS);break;case Zr:r.depthFunc(r.LEQUAL);break;case Gc:r.depthFunc(r.EQUAL);break;case Wc:r.depthFunc(r.GEQUAL);break;case Xc:r.depthFunc(r.GREATER);break;case Kc:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}ke=me}},setLocked:function(me){W=me},setClear:function(me){be!==me&&(Ee&&(me=1-me),r.clearDepth(me),be=me)},reset:function(){W=!1,Te=null,ke=null,be=null,Ee=!1}}}function i(){let W=!1,Ee=null,Te=null,ke=null,be=null,me=null,He=null,at=null,Pt=null;return{setTest:function(At){W||(At?ye(r.STENCIL_TEST):Ve(r.STENCIL_TEST))},setMask:function(At){Ee!==At&&!W&&(r.stencilMask(At),Ee=At)},setFunc:function(At,Dn,Qt){(Te!==At||ke!==Dn||be!==Qt)&&(r.stencilFunc(At,Dn,Qt),Te=At,ke=Dn,be=Qt)},setOp:function(At,Dn,Qt){(me!==At||He!==Dn||at!==Qt)&&(r.stencilOp(At,Dn,Qt),me=At,He=Dn,at=Qt)},setLocked:function(At){W=At},setClear:function(At){Pt!==At&&(r.clearStencil(At),Pt=At)},reset:function(){W=!1,Ee=null,Te=null,ke=null,be=null,me=null,He=null,at=null,Pt=null}}}const s=new t,o=new n,a=new i,c=new WeakMap,f=new WeakMap;let h={},d={},p=new WeakMap,g=[],y=null,M=!1,_=null,v=null,S=null,w=null,E=null,D=null,L=null,B=new ot(0,0,0),k=0,P=!1,A=null,O=null,X=null,Y=null,ee=null;const ae=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let se=!1,Me=0;const ie=r.getParameter(r.VERSION);ie.indexOf("WebGL")!==-1?(Me=parseFloat(/^WebGL (\d)/.exec(ie)[1]),se=Me>=1):ie.indexOf("OpenGL ES")!==-1&&(Me=parseFloat(/^OpenGL ES (\d)/.exec(ie)[1]),se=Me>=2);let we=null,Ne={};const Qe=r.getParameter(r.SCISSOR_BOX),_t=r.getParameter(r.VIEWPORT),Lt=new Dt().fromArray(Qe),Ht=new Dt().fromArray(_t);function Mt(W,Ee,Te,ke){const be=new Uint8Array(4),me=r.createTexture();r.bindTexture(W,me),r.texParameteri(W,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(W,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let He=0;He<Te;He++)W===r.TEXTURE_3D||W===r.TEXTURE_2D_ARRAY?r.texImage3D(Ee,0,r.RGBA,1,1,ke,0,r.RGBA,r.UNSIGNED_BYTE,be):r.texImage2D(Ee+He,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,be);return me}const fe={};fe[r.TEXTURE_2D]=Mt(r.TEXTURE_2D,r.TEXTURE_2D,1),fe[r.TEXTURE_CUBE_MAP]=Mt(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),fe[r.TEXTURE_2D_ARRAY]=Mt(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),fe[r.TEXTURE_3D]=Mt(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ye(r.DEPTH_TEST),o.setFunc(Zr),nt(!1),Ge(Gu),ye(r.CULL_FACE),Bt(Qi);function ye(W){h[W]!==!0&&(r.enable(W),h[W]=!0)}function Ve(W){h[W]!==!1&&(r.disable(W),h[W]=!1)}function lt(W,Ee){return d[W]!==Ee?(r.bindFramebuffer(W,Ee),d[W]=Ee,W===r.DRAW_FRAMEBUFFER&&(d[r.FRAMEBUFFER]=Ee),W===r.FRAMEBUFFER&&(d[r.DRAW_FRAMEBUFFER]=Ee),!0):!1}function Ze(W,Ee){let Te=g,ke=!1;if(W){Te=p.get(Ee),Te===void 0&&(Te=[],p.set(Ee,Te));const be=W.textures;if(Te.length!==be.length||Te[0]!==r.COLOR_ATTACHMENT0){for(let me=0,He=be.length;me<He;me++)Te[me]=r.COLOR_ATTACHMENT0+me;Te.length=be.length,ke=!0}}else Te[0]!==r.BACK&&(Te[0]=r.BACK,ke=!0);ke&&r.drawBuffers(Te)}function bt(W){return y!==W?(r.useProgram(W),y=W,!0):!1}const on={[vr]:r.FUNC_ADD,[xp]:r.FUNC_SUBTRACT,[Mp]:r.FUNC_REVERSE_SUBTRACT};on[bp]=r.MIN,on[Sp]=r.MAX;const V={[Ep]:r.ZERO,[Tp]:r.ONE,[wp]:r.SRC_COLOR,[kc]:r.SRC_ALPHA,[Dp]:r.SRC_ALPHA_SATURATE,[Pp]:r.DST_COLOR,[Rp]:r.DST_ALPHA,[Ap]:r.ONE_MINUS_SRC_COLOR,[zc]:r.ONE_MINUS_SRC_ALPHA,[Ip]:r.ONE_MINUS_DST_COLOR,[Cp]:r.ONE_MINUS_DST_ALPHA,[Lp]:r.CONSTANT_COLOR,[Up]:r.ONE_MINUS_CONSTANT_COLOR,[Np]:r.CONSTANT_ALPHA,[Fp]:r.ONE_MINUS_CONSTANT_ALPHA};function Bt(W,Ee,Te,ke,be,me,He,at,Pt,At){if(W===Qi){M===!0&&(Ve(r.BLEND),M=!1);return}if(M===!1&&(ye(r.BLEND),M=!0),W!==yp){if(W!==_||At!==P){if((v!==vr||E!==vr)&&(r.blendEquation(r.FUNC_ADD),v=vr,E=vr),At)switch(W){case qr:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Wu:r.blendFunc(r.ONE,r.ONE);break;case Xu:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Ku:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}else switch(W){case qr:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Wu:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case Xu:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ku:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}S=null,w=null,D=null,L=null,B.set(0,0,0),k=0,_=W,P=At}return}be=be||Ee,me=me||Te,He=He||ke,(Ee!==v||be!==E)&&(r.blendEquationSeparate(on[Ee],on[be]),v=Ee,E=be),(Te!==S||ke!==w||me!==D||He!==L)&&(r.blendFuncSeparate(V[Te],V[ke],V[me],V[He]),S=Te,w=ke,D=me,L=He),(at.equals(B)===!1||Pt!==k)&&(r.blendColor(at.r,at.g,at.b,Pt),B.copy(at),k=Pt),_=W,P=!1}function ut(W,Ee){W.side===On?Ve(r.CULL_FACE):ye(r.CULL_FACE);let Te=W.side===Pn;Ee&&(Te=!Te),nt(Te),W.blending===qr&&W.transparent===!1?Bt(Qi):Bt(W.blending,W.blendEquation,W.blendSrc,W.blendDst,W.blendEquationAlpha,W.blendSrcAlpha,W.blendDstAlpha,W.blendColor,W.blendAlpha,W.premultipliedAlpha),o.setFunc(W.depthFunc),o.setTest(W.depthTest),o.setMask(W.depthWrite),s.setMask(W.colorWrite);const ke=W.stencilWrite;a.setTest(ke),ke&&(a.setMask(W.stencilWriteMask),a.setFunc(W.stencilFunc,W.stencilRef,W.stencilFuncMask),a.setOp(W.stencilFail,W.stencilZFail,W.stencilZPass)),pe(W.polygonOffset,W.polygonOffsetFactor,W.polygonOffsetUnits),W.alphaToCoverage===!0?ye(r.SAMPLE_ALPHA_TO_COVERAGE):Ve(r.SAMPLE_ALPHA_TO_COVERAGE)}function nt(W){A!==W&&(W?r.frontFace(r.CW):r.frontFace(r.CCW),A=W)}function Ge(W){W!==vp?(ye(r.CULL_FACE),W!==O&&(W===Gu?r.cullFace(r.BACK):W===_p?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):Ve(r.CULL_FACE),O=W}function Gt(W){W!==X&&(se&&r.lineWidth(W),X=W)}function pe(W,Ee,Te){W?(ye(r.POLYGON_OFFSET_FILL),(Y!==Ee||ee!==Te)&&(r.polygonOffset(Ee,Te),Y=Ee,ee=Te)):Ve(r.POLYGON_OFFSET_FILL)}function mt(W){W?ye(r.SCISSOR_TEST):Ve(r.SCISSOR_TEST)}function Jt(W){W===void 0&&(W=r.TEXTURE0+ae-1),we!==W&&(r.activeTexture(W),we=W)}function Wt(W,Ee,Te){Te===void 0&&(we===null?Te=r.TEXTURE0+ae-1:Te=we);let ke=Ne[Te];ke===void 0&&(ke={type:void 0,texture:void 0},Ne[Te]=ke),(ke.type!==W||ke.texture!==Ee)&&(we!==Te&&(r.activeTexture(Te),we=Te),r.bindTexture(W,Ee||fe[W]),ke.type=W,ke.texture=Ee)}function F(){const W=Ne[we];W!==void 0&&W.type!==void 0&&(r.bindTexture(W.type,null),W.type=void 0,W.texture=void 0)}function R(){try{r.compressedTexImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function $(){try{r.compressedTexImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function le(){try{r.texSubImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function xe(){try{r.texSubImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function ue(){try{r.compressedTexSubImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Je(){try{r.compressedTexSubImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Ae(){try{r.texStorage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function We(){try{r.texStorage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Be(){try{r.texImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Se(){try{r.texImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Ce(W){Lt.equals(W)===!1&&(r.scissor(W.x,W.y,W.z,W.w),Lt.copy(W))}function rt(W){Ht.equals(W)===!1&&(r.viewport(W.x,W.y,W.z,W.w),Ht.copy(W))}function Ke(W,Ee){let Te=f.get(Ee);Te===void 0&&(Te=new WeakMap,f.set(Ee,Te));let ke=Te.get(W);ke===void 0&&(ke=r.getUniformBlockIndex(Ee,W.name),Te.set(W,ke))}function De(W,Ee){const ke=f.get(Ee).get(W);c.get(Ee)!==ke&&(r.uniformBlockBinding(Ee,ke,W.__bindingPointIndex),c.set(Ee,ke))}function pt(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),o.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),h={},we=null,Ne={},d={},p=new WeakMap,g=[],y=null,M=!1,_=null,v=null,S=null,w=null,E=null,D=null,L=null,B=new ot(0,0,0),k=0,P=!1,A=null,O=null,X=null,Y=null,ee=null,Lt.set(0,0,r.canvas.width,r.canvas.height),Ht.set(0,0,r.canvas.width,r.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:ye,disable:Ve,bindFramebuffer:lt,drawBuffers:Ze,useProgram:bt,setBlending:Bt,setMaterial:ut,setFlipSided:nt,setCullFace:Ge,setLineWidth:Gt,setPolygonOffset:pe,setScissorTest:mt,activeTexture:Jt,bindTexture:Wt,unbindTexture:F,compressedTexImage2D:R,compressedTexImage3D:$,texImage2D:Be,texImage3D:Se,updateUBOMapping:Ke,uniformBlockBinding:De,texStorage2D:Ae,texStorage3D:We,texSubImage2D:le,texSubImage3D:xe,compressedTexSubImage2D:ue,compressedTexSubImage3D:Je,scissor:Ce,viewport:rt,reset:pt}}function yx(r,e,t,n,i,s,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),f=new ht,h=new WeakMap;let d;const p=new WeakMap;let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function y(F,R){return g?new OffscreenCanvas(F,R):Xs("canvas")}function M(F,R,$){let le=1;const xe=Wt(F);if((xe.width>$||xe.height>$)&&(le=$/Math.max(xe.width,xe.height)),le<1)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap||typeof VideoFrame<"u"&&F instanceof VideoFrame){const ue=Math.floor(le*xe.width),Je=Math.floor(le*xe.height);d===void 0&&(d=y(ue,Je));const Ae=R?y(ue,Je):d;return Ae.width=ue,Ae.height=Je,Ae.getContext("2d").drawImage(F,0,0,ue,Je),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+xe.width+"x"+xe.height+") to ("+ue+"x"+Je+")."),Ae}else return"data"in F&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+xe.width+"x"+xe.height+")."),F;return F}function _(F){return F.generateMipmaps}function v(F){r.generateMipmap(F)}function S(F){return F.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:F.isWebGL3DRenderTarget?r.TEXTURE_3D:F.isWebGLArrayRenderTarget||F.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function w(F,R,$,le,xe=!1){if(F!==null){if(r[F]!==void 0)return r[F];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let ue=R;if(R===r.RED&&($===r.FLOAT&&(ue=r.R32F),$===r.HALF_FLOAT&&(ue=r.R16F),$===r.UNSIGNED_BYTE&&(ue=r.R8)),R===r.RED_INTEGER&&($===r.UNSIGNED_BYTE&&(ue=r.R8UI),$===r.UNSIGNED_SHORT&&(ue=r.R16UI),$===r.UNSIGNED_INT&&(ue=r.R32UI),$===r.BYTE&&(ue=r.R8I),$===r.SHORT&&(ue=r.R16I),$===r.INT&&(ue=r.R32I)),R===r.RG&&($===r.FLOAT&&(ue=r.RG32F),$===r.HALF_FLOAT&&(ue=r.RG16F),$===r.UNSIGNED_BYTE&&(ue=r.RG8)),R===r.RG_INTEGER&&($===r.UNSIGNED_BYTE&&(ue=r.RG8UI),$===r.UNSIGNED_SHORT&&(ue=r.RG16UI),$===r.UNSIGNED_INT&&(ue=r.RG32UI),$===r.BYTE&&(ue=r.RG8I),$===r.SHORT&&(ue=r.RG16I),$===r.INT&&(ue=r.RG32I)),R===r.RGB_INTEGER&&($===r.UNSIGNED_BYTE&&(ue=r.RGB8UI),$===r.UNSIGNED_SHORT&&(ue=r.RGB16UI),$===r.UNSIGNED_INT&&(ue=r.RGB32UI),$===r.BYTE&&(ue=r.RGB8I),$===r.SHORT&&(ue=r.RGB16I),$===r.INT&&(ue=r.RGB32I)),R===r.RGBA_INTEGER&&($===r.UNSIGNED_BYTE&&(ue=r.RGBA8UI),$===r.UNSIGNED_SHORT&&(ue=r.RGBA16UI),$===r.UNSIGNED_INT&&(ue=r.RGBA32UI),$===r.BYTE&&(ue=r.RGBA8I),$===r.SHORT&&(ue=r.RGBA16I),$===r.INT&&(ue=r.RGBA32I)),R===r.RGB&&($===r.UNSIGNED_INT_5_9_9_9_REV&&(ue=r.RGB9_E5),$===r.UNSIGNED_INT_10F_11F_11F_REV&&(ue=r.R11F_G11F_B10F)),R===r.RGBA){const Je=xe?aa:It.getTransfer(le);$===r.FLOAT&&(ue=r.RGBA32F),$===r.HALF_FLOAT&&(ue=r.RGBA16F),$===r.UNSIGNED_BYTE&&(ue=Je===Ot?r.SRGB8_ALPHA8:r.RGBA8),$===r.UNSIGNED_SHORT_4_4_4_4&&(ue=r.RGBA4),$===r.UNSIGNED_SHORT_5_5_5_1&&(ue=r.RGB5_A1)}return(ue===r.R16F||ue===r.R32F||ue===r.RG16F||ue===r.RG32F||ue===r.RGBA16F||ue===r.RGBA32F)&&e.get("EXT_color_buffer_float"),ue}function E(F,R){let $;return F?R===null||R===yr||R===zs?$=r.DEPTH24_STENCIL8:R===ii?$=r.DEPTH32F_STENCIL8:R===ks&&($=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===yr||R===zs?$=r.DEPTH_COMPONENT24:R===ii?$=r.DEPTH_COMPONENT32F:R===ks&&($=r.DEPTH_COMPONENT16),$}function D(F,R){return _(F)===!0||F.isFramebufferTexture&&F.minFilter!==An&&F.minFilter!==cn?Math.log2(Math.max(R.width,R.height))+1:F.mipmaps!==void 0&&F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?R.mipmaps.length:1}function L(F){const R=F.target;R.removeEventListener("dispose",L),k(R),R.isVideoTexture&&h.delete(R)}function B(F){const R=F.target;R.removeEventListener("dispose",B),A(R)}function k(F){const R=n.get(F);if(R.__webglInit===void 0)return;const $=F.source,le=p.get($);if(le){const xe=le[R.__cacheKey];xe.usedTimes--,xe.usedTimes===0&&P(F),Object.keys(le).length===0&&p.delete($)}n.remove(F)}function P(F){const R=n.get(F);r.deleteTexture(R.__webglTexture);const $=F.source,le=p.get($);delete le[R.__cacheKey],o.memory.textures--}function A(F){const R=n.get(F);if(F.depthTexture&&(F.depthTexture.dispose(),n.remove(F.depthTexture)),F.isWebGLCubeRenderTarget)for(let le=0;le<6;le++){if(Array.isArray(R.__webglFramebuffer[le]))for(let xe=0;xe<R.__webglFramebuffer[le].length;xe++)r.deleteFramebuffer(R.__webglFramebuffer[le][xe]);else r.deleteFramebuffer(R.__webglFramebuffer[le]);R.__webglDepthbuffer&&r.deleteRenderbuffer(R.__webglDepthbuffer[le])}else{if(Array.isArray(R.__webglFramebuffer))for(let le=0;le<R.__webglFramebuffer.length;le++)r.deleteFramebuffer(R.__webglFramebuffer[le]);else r.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&r.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&r.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let le=0;le<R.__webglColorRenderbuffer.length;le++)R.__webglColorRenderbuffer[le]&&r.deleteRenderbuffer(R.__webglColorRenderbuffer[le]);R.__webglDepthRenderbuffer&&r.deleteRenderbuffer(R.__webglDepthRenderbuffer)}const $=F.textures;for(let le=0,xe=$.length;le<xe;le++){const ue=n.get($[le]);ue.__webglTexture&&(r.deleteTexture(ue.__webglTexture),o.memory.textures--),n.remove($[le])}n.remove(F)}let O=0;function X(){O=0}function Y(){const F=O;return F>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+F+" texture units while this GPU supports only "+i.maxTextures),O+=1,F}function ee(F){const R=[];return R.push(F.wrapS),R.push(F.wrapT),R.push(F.wrapR||0),R.push(F.magFilter),R.push(F.minFilter),R.push(F.anisotropy),R.push(F.internalFormat),R.push(F.format),R.push(F.type),R.push(F.generateMipmaps),R.push(F.premultiplyAlpha),R.push(F.flipY),R.push(F.unpackAlignment),R.push(F.colorSpace),R.join()}function ae(F,R){const $=n.get(F);if(F.isVideoTexture&&mt(F),F.isRenderTargetTexture===!1&&F.isExternalTexture!==!0&&F.version>0&&$.__version!==F.version){const le=F.image;if(le===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(le.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{fe($,F,R);return}}else F.isExternalTexture&&($.__webglTexture=F.sourceTexture?F.sourceTexture:null);t.bindTexture(r.TEXTURE_2D,$.__webglTexture,r.TEXTURE0+R)}function se(F,R){const $=n.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&$.__version!==F.version){fe($,F,R);return}t.bindTexture(r.TEXTURE_2D_ARRAY,$.__webglTexture,r.TEXTURE0+R)}function Me(F,R){const $=n.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&$.__version!==F.version){fe($,F,R);return}t.bindTexture(r.TEXTURE_3D,$.__webglTexture,r.TEXTURE0+R)}function ie(F,R){const $=n.get(F);if(F.version>0&&$.__version!==F.version){ye($,F,R);return}t.bindTexture(r.TEXTURE_CUBE_MAP,$.__webglTexture,r.TEXTURE0+R)}const we={[Ui]:r.REPEAT,[Ji]:r.CLAMP_TO_EDGE,[sa]:r.MIRRORED_REPEAT},Ne={[An]:r.NEAREST,[xh]:r.NEAREST_MIPMAP_NEAREST,[Ds]:r.NEAREST_MIPMAP_LINEAR,[cn]:r.LINEAR,[Ko]:r.LINEAR_MIPMAP_NEAREST,[Kn]:r.LINEAR_MIPMAP_LINEAR},Qe={[em]:r.NEVER,[om]:r.ALWAYS,[tm]:r.LESS,[Ch]:r.LEQUAL,[nm]:r.EQUAL,[sm]:r.GEQUAL,[im]:r.GREATER,[rm]:r.NOTEQUAL};function _t(F,R){if(R.type===ii&&e.has("OES_texture_float_linear")===!1&&(R.magFilter===cn||R.magFilter===Ko||R.magFilter===Ds||R.magFilter===Kn||R.minFilter===cn||R.minFilter===Ko||R.minFilter===Ds||R.minFilter===Kn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(F,r.TEXTURE_WRAP_S,we[R.wrapS]),r.texParameteri(F,r.TEXTURE_WRAP_T,we[R.wrapT]),(F===r.TEXTURE_3D||F===r.TEXTURE_2D_ARRAY)&&r.texParameteri(F,r.TEXTURE_WRAP_R,we[R.wrapR]),r.texParameteri(F,r.TEXTURE_MAG_FILTER,Ne[R.magFilter]),r.texParameteri(F,r.TEXTURE_MIN_FILTER,Ne[R.minFilter]),R.compareFunction&&(r.texParameteri(F,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(F,r.TEXTURE_COMPARE_FUNC,Qe[R.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===An||R.minFilter!==Ds&&R.minFilter!==Kn||R.type===ii&&e.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||n.get(R).__currentAnisotropy){const $=e.get("EXT_texture_filter_anisotropic");r.texParameterf(F,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,i.getMaxAnisotropy())),n.get(R).__currentAnisotropy=R.anisotropy}}}function Lt(F,R){let $=!1;F.__webglInit===void 0&&(F.__webglInit=!0,R.addEventListener("dispose",L));const le=R.source;let xe=p.get(le);xe===void 0&&(xe={},p.set(le,xe));const ue=ee(R);if(ue!==F.__cacheKey){xe[ue]===void 0&&(xe[ue]={texture:r.createTexture(),usedTimes:0},o.memory.textures++,$=!0),xe[ue].usedTimes++;const Je=xe[F.__cacheKey];Je!==void 0&&(xe[F.__cacheKey].usedTimes--,Je.usedTimes===0&&P(R)),F.__cacheKey=ue,F.__webglTexture=xe[ue].texture}return $}function Ht(F,R,$){return Math.floor(Math.floor(F/$)/R)}function Mt(F,R,$,le){const ue=F.updateRanges;if(ue.length===0)t.texSubImage2D(r.TEXTURE_2D,0,0,0,R.width,R.height,$,le,R.data);else{ue.sort((Se,Ce)=>Se.start-Ce.start);let Je=0;for(let Se=1;Se<ue.length;Se++){const Ce=ue[Je],rt=ue[Se],Ke=Ce.start+Ce.count,De=Ht(rt.start,R.width,4),pt=Ht(Ce.start,R.width,4);rt.start<=Ke+1&&De===pt&&Ht(rt.start+rt.count-1,R.width,4)===De?Ce.count=Math.max(Ce.count,rt.start+rt.count-Ce.start):(++Je,ue[Je]=rt)}ue.length=Je+1;const Ae=r.getParameter(r.UNPACK_ROW_LENGTH),We=r.getParameter(r.UNPACK_SKIP_PIXELS),Be=r.getParameter(r.UNPACK_SKIP_ROWS);r.pixelStorei(r.UNPACK_ROW_LENGTH,R.width);for(let Se=0,Ce=ue.length;Se<Ce;Se++){const rt=ue[Se],Ke=Math.floor(rt.start/4),De=Math.ceil(rt.count/4),pt=Ke%R.width,W=Math.floor(Ke/R.width),Ee=De,Te=1;r.pixelStorei(r.UNPACK_SKIP_PIXELS,pt),r.pixelStorei(r.UNPACK_SKIP_ROWS,W),t.texSubImage2D(r.TEXTURE_2D,0,pt,W,Ee,Te,$,le,R.data)}F.clearUpdateRanges(),r.pixelStorei(r.UNPACK_ROW_LENGTH,Ae),r.pixelStorei(r.UNPACK_SKIP_PIXELS,We),r.pixelStorei(r.UNPACK_SKIP_ROWS,Be)}}function fe(F,R,$){let le=r.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(le=r.TEXTURE_2D_ARRAY),R.isData3DTexture&&(le=r.TEXTURE_3D);const xe=Lt(F,R),ue=R.source;t.bindTexture(le,F.__webglTexture,r.TEXTURE0+$);const Je=n.get(ue);if(ue.version!==Je.__version||xe===!0){t.activeTexture(r.TEXTURE0+$);const Ae=It.getPrimaries(It.workingColorSpace),We=R.colorSpace===$i?null:It.getPrimaries(R.colorSpace),Be=R.colorSpace===$i||Ae===We?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,R.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,R.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Be);let Se=M(R.image,!1,i.maxTextureSize);Se=Jt(R,Se);const Ce=s.convert(R.format,R.colorSpace),rt=s.convert(R.type);let Ke=w(R.internalFormat,Ce,rt,R.colorSpace,R.isVideoTexture);_t(le,R);let De;const pt=R.mipmaps,W=R.isVideoTexture!==!0,Ee=Je.__version===void 0||xe===!0,Te=ue.dataReady,ke=D(R,Se);if(R.isDepthTexture)Ke=E(R.format===Hs,R.type),Ee&&(W?t.texStorage2D(r.TEXTURE_2D,1,Ke,Se.width,Se.height):t.texImage2D(r.TEXTURE_2D,0,Ke,Se.width,Se.height,0,Ce,rt,null));else if(R.isDataTexture)if(pt.length>0){W&&Ee&&t.texStorage2D(r.TEXTURE_2D,ke,Ke,pt[0].width,pt[0].height);for(let be=0,me=pt.length;be<me;be++)De=pt[be],W?Te&&t.texSubImage2D(r.TEXTURE_2D,be,0,0,De.width,De.height,Ce,rt,De.data):t.texImage2D(r.TEXTURE_2D,be,Ke,De.width,De.height,0,Ce,rt,De.data);R.generateMipmaps=!1}else W?(Ee&&t.texStorage2D(r.TEXTURE_2D,ke,Ke,Se.width,Se.height),Te&&Mt(R,Se,Ce,rt)):t.texImage2D(r.TEXTURE_2D,0,Ke,Se.width,Se.height,0,Ce,rt,Se.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){W&&Ee&&t.texStorage3D(r.TEXTURE_2D_ARRAY,ke,Ke,pt[0].width,pt[0].height,Se.depth);for(let be=0,me=pt.length;be<me;be++)if(De=pt[be],R.format!==kn)if(Ce!==null)if(W){if(Te)if(R.layerUpdates.size>0){const He=Nf(De.width,De.height,R.format,R.type);for(const at of R.layerUpdates){const Pt=De.data.subarray(at*He/De.data.BYTES_PER_ELEMENT,(at+1)*He/De.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,be,0,0,at,De.width,De.height,1,Ce,Pt)}R.clearLayerUpdates()}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,be,0,0,0,De.width,De.height,Se.depth,Ce,De.data)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,be,Ke,De.width,De.height,Se.depth,0,De.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else W?Te&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,be,0,0,0,De.width,De.height,Se.depth,Ce,rt,De.data):t.texImage3D(r.TEXTURE_2D_ARRAY,be,Ke,De.width,De.height,Se.depth,0,Ce,rt,De.data)}else{W&&Ee&&t.texStorage2D(r.TEXTURE_2D,ke,Ke,pt[0].width,pt[0].height);for(let be=0,me=pt.length;be<me;be++)De=pt[be],R.format!==kn?Ce!==null?W?Te&&t.compressedTexSubImage2D(r.TEXTURE_2D,be,0,0,De.width,De.height,Ce,De.data):t.compressedTexImage2D(r.TEXTURE_2D,be,Ke,De.width,De.height,0,De.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):W?Te&&t.texSubImage2D(r.TEXTURE_2D,be,0,0,De.width,De.height,Ce,rt,De.data):t.texImage2D(r.TEXTURE_2D,be,Ke,De.width,De.height,0,Ce,rt,De.data)}else if(R.isDataArrayTexture)if(W){if(Ee&&t.texStorage3D(r.TEXTURE_2D_ARRAY,ke,Ke,Se.width,Se.height,Se.depth),Te)if(R.layerUpdates.size>0){const be=Nf(Se.width,Se.height,R.format,R.type);for(const me of R.layerUpdates){const He=Se.data.subarray(me*be/Se.data.BYTES_PER_ELEMENT,(me+1)*be/Se.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,me,Se.width,Se.height,1,Ce,rt,He)}R.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,Se.width,Se.height,Se.depth,Ce,rt,Se.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,Ke,Se.width,Se.height,Se.depth,0,Ce,rt,Se.data);else if(R.isData3DTexture)W?(Ee&&t.texStorage3D(r.TEXTURE_3D,ke,Ke,Se.width,Se.height,Se.depth),Te&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,Se.width,Se.height,Se.depth,Ce,rt,Se.data)):t.texImage3D(r.TEXTURE_3D,0,Ke,Se.width,Se.height,Se.depth,0,Ce,rt,Se.data);else if(R.isFramebufferTexture){if(Ee)if(W)t.texStorage2D(r.TEXTURE_2D,ke,Ke,Se.width,Se.height);else{let be=Se.width,me=Se.height;for(let He=0;He<ke;He++)t.texImage2D(r.TEXTURE_2D,He,Ke,be,me,0,Ce,rt,null),be>>=1,me>>=1}}else if(pt.length>0){if(W&&Ee){const be=Wt(pt[0]);t.texStorage2D(r.TEXTURE_2D,ke,Ke,be.width,be.height)}for(let be=0,me=pt.length;be<me;be++)De=pt[be],W?Te&&t.texSubImage2D(r.TEXTURE_2D,be,0,0,Ce,rt,De):t.texImage2D(r.TEXTURE_2D,be,Ke,Ce,rt,De);R.generateMipmaps=!1}else if(W){if(Ee){const be=Wt(Se);t.texStorage2D(r.TEXTURE_2D,ke,Ke,be.width,be.height)}Te&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,Ce,rt,Se)}else t.texImage2D(r.TEXTURE_2D,0,Ke,Ce,rt,Se);_(R)&&v(le),Je.__version=ue.version,R.onUpdate&&R.onUpdate(R)}F.__version=R.version}function ye(F,R,$){if(R.image.length!==6)return;const le=Lt(F,R),xe=R.source;t.bindTexture(r.TEXTURE_CUBE_MAP,F.__webglTexture,r.TEXTURE0+$);const ue=n.get(xe);if(xe.version!==ue.__version||le===!0){t.activeTexture(r.TEXTURE0+$);const Je=It.getPrimaries(It.workingColorSpace),Ae=R.colorSpace===$i?null:It.getPrimaries(R.colorSpace),We=R.colorSpace===$i||Je===Ae?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,R.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,R.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,We);const Be=R.isCompressedTexture||R.image[0].isCompressedTexture,Se=R.image[0]&&R.image[0].isDataTexture,Ce=[];for(let me=0;me<6;me++)!Be&&!Se?Ce[me]=M(R.image[me],!0,i.maxCubemapSize):Ce[me]=Se?R.image[me].image:R.image[me],Ce[me]=Jt(R,Ce[me]);const rt=Ce[0],Ke=s.convert(R.format,R.colorSpace),De=s.convert(R.type),pt=w(R.internalFormat,Ke,De,R.colorSpace),W=R.isVideoTexture!==!0,Ee=ue.__version===void 0||le===!0,Te=xe.dataReady;let ke=D(R,rt);_t(r.TEXTURE_CUBE_MAP,R);let be;if(Be){W&&Ee&&t.texStorage2D(r.TEXTURE_CUBE_MAP,ke,pt,rt.width,rt.height);for(let me=0;me<6;me++){be=Ce[me].mipmaps;for(let He=0;He<be.length;He++){const at=be[He];R.format!==kn?Ke!==null?W?Te&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+me,He,0,0,at.width,at.height,Ke,at.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+me,He,pt,at.width,at.height,0,at.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):W?Te&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+me,He,0,0,at.width,at.height,Ke,De,at.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+me,He,pt,at.width,at.height,0,Ke,De,at.data)}}}else{if(be=R.mipmaps,W&&Ee){be.length>0&&ke++;const me=Wt(Ce[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,ke,pt,me.width,me.height)}for(let me=0;me<6;me++)if(Se){W?Te&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,0,0,Ce[me].width,Ce[me].height,Ke,De,Ce[me].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,pt,Ce[me].width,Ce[me].height,0,Ke,De,Ce[me].data);for(let He=0;He<be.length;He++){const Pt=be[He].image[me].image;W?Te&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+me,He+1,0,0,Pt.width,Pt.height,Ke,De,Pt.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+me,He+1,pt,Pt.width,Pt.height,0,Ke,De,Pt.data)}}else{W?Te&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,0,0,Ke,De,Ce[me]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,pt,Ke,De,Ce[me]);for(let He=0;He<be.length;He++){const at=be[He];W?Te&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+me,He+1,0,0,Ke,De,at.image[me]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+me,He+1,pt,Ke,De,at.image[me])}}}_(R)&&v(r.TEXTURE_CUBE_MAP),ue.__version=xe.version,R.onUpdate&&R.onUpdate(R)}F.__version=R.version}function Ve(F,R,$,le,xe,ue){const Je=s.convert($.format,$.colorSpace),Ae=s.convert($.type),We=w($.internalFormat,Je,Ae,$.colorSpace),Be=n.get(R),Se=n.get($);if(Se.__renderTarget=R,!Be.__hasExternalTextures){const Ce=Math.max(1,R.width>>ue),rt=Math.max(1,R.height>>ue);xe===r.TEXTURE_3D||xe===r.TEXTURE_2D_ARRAY?t.texImage3D(xe,ue,We,Ce,rt,R.depth,0,Je,Ae,null):t.texImage2D(xe,ue,We,Ce,rt,0,Je,Ae,null)}t.bindFramebuffer(r.FRAMEBUFFER,F),pe(R)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,le,xe,Se.__webglTexture,0,Gt(R)):(xe===r.TEXTURE_2D||xe>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&xe<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,le,xe,Se.__webglTexture,ue),t.bindFramebuffer(r.FRAMEBUFFER,null)}function lt(F,R,$){if(r.bindRenderbuffer(r.RENDERBUFFER,F),R.depthBuffer){const le=R.depthTexture,xe=le&&le.isDepthTexture?le.type:null,ue=E(R.stencilBuffer,xe),Je=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Ae=Gt(R);pe(R)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Ae,ue,R.width,R.height):$?r.renderbufferStorageMultisample(r.RENDERBUFFER,Ae,ue,R.width,R.height):r.renderbufferStorage(r.RENDERBUFFER,ue,R.width,R.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,Je,r.RENDERBUFFER,F)}else{const le=R.textures;for(let xe=0;xe<le.length;xe++){const ue=le[xe],Je=s.convert(ue.format,ue.colorSpace),Ae=s.convert(ue.type),We=w(ue.internalFormat,Je,Ae,ue.colorSpace),Be=Gt(R);$&&pe(R)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,Be,We,R.width,R.height):pe(R)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Be,We,R.width,R.height):r.renderbufferStorage(r.RENDERBUFFER,We,R.width,R.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function Ze(F,R){if(R&&R.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(r.FRAMEBUFFER,F),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const le=n.get(R.depthTexture);le.__renderTarget=R,(!le.__webglTexture||R.depthTexture.image.width!==R.width||R.depthTexture.image.height!==R.height)&&(R.depthTexture.image.width=R.width,R.depthTexture.image.height=R.height,R.depthTexture.needsUpdate=!0),ae(R.depthTexture,0);const xe=le.__webglTexture,ue=Gt(R);if(R.depthTexture.format===Vs)pe(R)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,xe,0,ue):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,xe,0);else if(R.depthTexture.format===Hs)pe(R)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,xe,0,ue):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,xe,0);else throw new Error("Unknown depthTexture format")}function bt(F){const R=n.get(F),$=F.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==F.depthTexture){const le=F.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),le){const xe=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,le.removeEventListener("dispose",xe)};le.addEventListener("dispose",xe),R.__depthDisposeCallback=xe}R.__boundDepthTexture=le}if(F.depthTexture&&!R.__autoAllocateDepthBuffer){if($)throw new Error("target.depthTexture not supported in Cube render targets");const le=F.texture.mipmaps;le&&le.length>0?Ze(R.__webglFramebuffer[0],F):Ze(R.__webglFramebuffer,F)}else if($){R.__webglDepthbuffer=[];for(let le=0;le<6;le++)if(t.bindFramebuffer(r.FRAMEBUFFER,R.__webglFramebuffer[le]),R.__webglDepthbuffer[le]===void 0)R.__webglDepthbuffer[le]=r.createRenderbuffer(),lt(R.__webglDepthbuffer[le],F,!1);else{const xe=F.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ue=R.__webglDepthbuffer[le];r.bindRenderbuffer(r.RENDERBUFFER,ue),r.framebufferRenderbuffer(r.FRAMEBUFFER,xe,r.RENDERBUFFER,ue)}}else{const le=F.texture.mipmaps;if(le&&le.length>0?t.bindFramebuffer(r.FRAMEBUFFER,R.__webglFramebuffer[0]):t.bindFramebuffer(r.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=r.createRenderbuffer(),lt(R.__webglDepthbuffer,F,!1);else{const xe=F.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ue=R.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,ue),r.framebufferRenderbuffer(r.FRAMEBUFFER,xe,r.RENDERBUFFER,ue)}}t.bindFramebuffer(r.FRAMEBUFFER,null)}function on(F,R,$){const le=n.get(F);R!==void 0&&Ve(le.__webglFramebuffer,F,F.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),$!==void 0&&bt(F)}function V(F){const R=F.texture,$=n.get(F),le=n.get(R);F.addEventListener("dispose",B);const xe=F.textures,ue=F.isWebGLCubeRenderTarget===!0,Je=xe.length>1;if(Je||(le.__webglTexture===void 0&&(le.__webglTexture=r.createTexture()),le.__version=R.version,o.memory.textures++),ue){$.__webglFramebuffer=[];for(let Ae=0;Ae<6;Ae++)if(R.mipmaps&&R.mipmaps.length>0){$.__webglFramebuffer[Ae]=[];for(let We=0;We<R.mipmaps.length;We++)$.__webglFramebuffer[Ae][We]=r.createFramebuffer()}else $.__webglFramebuffer[Ae]=r.createFramebuffer()}else{if(R.mipmaps&&R.mipmaps.length>0){$.__webglFramebuffer=[];for(let Ae=0;Ae<R.mipmaps.length;Ae++)$.__webglFramebuffer[Ae]=r.createFramebuffer()}else $.__webglFramebuffer=r.createFramebuffer();if(Je)for(let Ae=0,We=xe.length;Ae<We;Ae++){const Be=n.get(xe[Ae]);Be.__webglTexture===void 0&&(Be.__webglTexture=r.createTexture(),o.memory.textures++)}if(F.samples>0&&pe(F)===!1){$.__webglMultisampledFramebuffer=r.createFramebuffer(),$.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let Ae=0;Ae<xe.length;Ae++){const We=xe[Ae];$.__webglColorRenderbuffer[Ae]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,$.__webglColorRenderbuffer[Ae]);const Be=s.convert(We.format,We.colorSpace),Se=s.convert(We.type),Ce=w(We.internalFormat,Be,Se,We.colorSpace,F.isXRRenderTarget===!0),rt=Gt(F);r.renderbufferStorageMultisample(r.RENDERBUFFER,rt,Ce,F.width,F.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ae,r.RENDERBUFFER,$.__webglColorRenderbuffer[Ae])}r.bindRenderbuffer(r.RENDERBUFFER,null),F.depthBuffer&&($.__webglDepthRenderbuffer=r.createRenderbuffer(),lt($.__webglDepthRenderbuffer,F,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(ue){t.bindTexture(r.TEXTURE_CUBE_MAP,le.__webglTexture),_t(r.TEXTURE_CUBE_MAP,R);for(let Ae=0;Ae<6;Ae++)if(R.mipmaps&&R.mipmaps.length>0)for(let We=0;We<R.mipmaps.length;We++)Ve($.__webglFramebuffer[Ae][We],F,R,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,We);else Ve($.__webglFramebuffer[Ae],F,R,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0);_(R)&&v(r.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Je){for(let Ae=0,We=xe.length;Ae<We;Ae++){const Be=xe[Ae],Se=n.get(Be);let Ce=r.TEXTURE_2D;(F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(Ce=F.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(Ce,Se.__webglTexture),_t(Ce,Be),Ve($.__webglFramebuffer,F,Be,r.COLOR_ATTACHMENT0+Ae,Ce,0),_(Be)&&v(Ce)}t.unbindTexture()}else{let Ae=r.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(Ae=F.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(Ae,le.__webglTexture),_t(Ae,R),R.mipmaps&&R.mipmaps.length>0)for(let We=0;We<R.mipmaps.length;We++)Ve($.__webglFramebuffer[We],F,R,r.COLOR_ATTACHMENT0,Ae,We);else Ve($.__webglFramebuffer,F,R,r.COLOR_ATTACHMENT0,Ae,0);_(R)&&v(Ae),t.unbindTexture()}F.depthBuffer&&bt(F)}function Bt(F){const R=F.textures;for(let $=0,le=R.length;$<le;$++){const xe=R[$];if(_(xe)){const ue=S(F),Je=n.get(xe).__webglTexture;t.bindTexture(ue,Je),v(ue),t.unbindTexture()}}}const ut=[],nt=[];function Ge(F){if(F.samples>0){if(pe(F)===!1){const R=F.textures,$=F.width,le=F.height;let xe=r.COLOR_BUFFER_BIT;const ue=F.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Je=n.get(F),Ae=R.length>1;if(Ae)for(let Be=0;Be<R.length;Be++)t.bindFramebuffer(r.FRAMEBUFFER,Je.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Be,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,Je.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Be,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,Je.__webglMultisampledFramebuffer);const We=F.texture.mipmaps;We&&We.length>0?t.bindFramebuffer(r.DRAW_FRAMEBUFFER,Je.__webglFramebuffer[0]):t.bindFramebuffer(r.DRAW_FRAMEBUFFER,Je.__webglFramebuffer);for(let Be=0;Be<R.length;Be++){if(F.resolveDepthBuffer&&(F.depthBuffer&&(xe|=r.DEPTH_BUFFER_BIT),F.stencilBuffer&&F.resolveStencilBuffer&&(xe|=r.STENCIL_BUFFER_BIT)),Ae){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,Je.__webglColorRenderbuffer[Be]);const Se=n.get(R[Be]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,Se,0)}r.blitFramebuffer(0,0,$,le,0,0,$,le,xe,r.NEAREST),c===!0&&(ut.length=0,nt.length=0,ut.push(r.COLOR_ATTACHMENT0+Be),F.depthBuffer&&F.resolveDepthBuffer===!1&&(ut.push(ue),nt.push(ue),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,nt)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,ut))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),Ae)for(let Be=0;Be<R.length;Be++){t.bindFramebuffer(r.FRAMEBUFFER,Je.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Be,r.RENDERBUFFER,Je.__webglColorRenderbuffer[Be]);const Se=n.get(R[Be]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,Je.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Be,r.TEXTURE_2D,Se,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,Je.__webglMultisampledFramebuffer)}else if(F.depthBuffer&&F.resolveDepthBuffer===!1&&c){const R=F.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[R])}}}function Gt(F){return Math.min(i.maxSamples,F.samples)}function pe(F){const R=n.get(F);return F.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function mt(F){const R=o.render.frame;h.get(F)!==R&&(h.set(F,R),F.update())}function Jt(F,R){const $=F.colorSpace,le=F.format,xe=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||$!==Rn&&$!==$i&&(It.getTransfer($)===Ot?(le!==kn||xe!==li)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",$)),R}function Wt(F){return typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement?(f.width=F.naturalWidth||F.width,f.height=F.naturalHeight||F.height):typeof VideoFrame<"u"&&F instanceof VideoFrame?(f.width=F.displayWidth,f.height=F.displayHeight):(f.width=F.width,f.height=F.height),f}this.allocateTextureUnit=Y,this.resetTextureUnits=X,this.setTexture2D=ae,this.setTexture2DArray=se,this.setTexture3D=Me,this.setTextureCube=ie,this.rebindTextures=on,this.setupRenderTarget=V,this.updateRenderTargetMipmap=Bt,this.updateMultisampleRenderTarget=Ge,this.setupDepthRenderbuffer=bt,this.setupFrameBufferTexture=Ve,this.useMultisampledRTT=pe}function xx(r,e){function t(n,i=$i){let s;const o=It.getTransfer(i);if(n===li)return r.UNSIGNED_BYTE;if(n===Gl)return r.UNSIGNED_SHORT_4_4_4_4;if(n===Wl)return r.UNSIGNED_SHORT_5_5_5_1;if(n===Sh)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===Eh)return r.UNSIGNED_INT_10F_11F_11F_REV;if(n===Mh)return r.BYTE;if(n===bh)return r.SHORT;if(n===ks)return r.UNSIGNED_SHORT;if(n===Hl)return r.INT;if(n===yr)return r.UNSIGNED_INT;if(n===ii)return r.FLOAT;if(n===Mr)return r.HALF_FLOAT;if(n===Th)return r.ALPHA;if(n===wh)return r.RGB;if(n===kn)return r.RGBA;if(n===Vs)return r.DEPTH_COMPONENT;if(n===Hs)return r.DEPTH_STENCIL;if(n===ga)return r.RED;if(n===Xl)return r.RED_INTEGER;if(n===Ah)return r.RG;if(n===Kl)return r.RG_INTEGER;if(n===jl)return r.RGBA_INTEGER;if(n===jo||n===qo||n===Yo||n===$o)if(o===Ot)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===jo)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===qo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Yo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===$o)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===jo)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===qo)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Yo)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===$o)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Yc||n===$c||n===Zc||n===Jc)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Yc)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===$c)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Zc)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Jc)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Qc||n===el||n===tl)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Qc||n===el)return o===Ot?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===tl)return o===Ot?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===nl||n===il||n===rl||n===sl||n===ol||n===al||n===cl||n===ll||n===ul||n===fl||n===hl||n===dl||n===pl||n===ml)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===nl)return o===Ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===il)return o===Ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===rl)return o===Ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===sl)return o===Ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ol)return o===Ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===al)return o===Ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===cl)return o===Ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ll)return o===Ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ul)return o===Ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===fl)return o===Ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===hl)return o===Ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===dl)return o===Ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===pl)return o===Ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ml)return o===Ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===gl||n===vl||n===_l)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===gl)return o===Ot?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===vl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===_l)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===yl||n===xl||n===Ml||n===bl)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===yl)return s.COMPRESSED_RED_RGTC1_EXT;if(n===xl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ml)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===bl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===zs?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:t}}const Mx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,bx=`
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

}`;class Sx{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new Vh(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new qn({vertexShader:Mx,fragmentShader:bx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Sn(new va(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Ex extends br{constructor(e,t){super();const n=this;let i=null,s=1,o=null,a="local-floor",c=1,f=null,h=null,d=null,p=null,g=null,y=null;const M=typeof XRWebGLBinding<"u",_=new Sx,v={},S=t.getContextAttributes();let w=null,E=null;const D=[],L=[],B=new ht;let k=null;const P=new bn;P.viewport=new Dt;const A=new bn;A.viewport=new Dt;const O=[P,A],X=new Dg;let Y=null,ee=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(fe){let ye=D[fe];return ye===void 0&&(ye=new xc,D[fe]=ye),ye.getTargetRaySpace()},this.getControllerGrip=function(fe){let ye=D[fe];return ye===void 0&&(ye=new xc,D[fe]=ye),ye.getGripSpace()},this.getHand=function(fe){let ye=D[fe];return ye===void 0&&(ye=new xc,D[fe]=ye),ye.getHandSpace()};function ae(fe){const ye=L.indexOf(fe.inputSource);if(ye===-1)return;const Ve=D[ye];Ve!==void 0&&(Ve.update(fe.inputSource,fe.frame,f||o),Ve.dispatchEvent({type:fe.type,data:fe.inputSource}))}function se(){i.removeEventListener("select",ae),i.removeEventListener("selectstart",ae),i.removeEventListener("selectend",ae),i.removeEventListener("squeeze",ae),i.removeEventListener("squeezestart",ae),i.removeEventListener("squeezeend",ae),i.removeEventListener("end",se),i.removeEventListener("inputsourceschange",Me);for(let fe=0;fe<D.length;fe++){const ye=L[fe];ye!==null&&(L[fe]=null,D[fe].disconnect(ye))}Y=null,ee=null,_.reset();for(const fe in v)delete v[fe];e.setRenderTarget(w),g=null,p=null,d=null,i=null,E=null,Mt.stop(),n.isPresenting=!1,e.setPixelRatio(k),e.setSize(B.width,B.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(fe){s=fe,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(fe){a=fe,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return f||o},this.setReferenceSpace=function(fe){f=fe},this.getBaseLayer=function(){return p!==null?p:g},this.getBinding=function(){return d===null&&M&&(d=new XRWebGLBinding(i,t)),d},this.getFrame=function(){return y},this.getSession=function(){return i},this.setSession=async function(fe){if(i=fe,i!==null){if(w=e.getRenderTarget(),i.addEventListener("select",ae),i.addEventListener("selectstart",ae),i.addEventListener("selectend",ae),i.addEventListener("squeeze",ae),i.addEventListener("squeezestart",ae),i.addEventListener("squeezeend",ae),i.addEventListener("end",se),i.addEventListener("inputsourceschange",Me),S.xrCompatible!==!0&&await t.makeXRCompatible(),k=e.getPixelRatio(),e.getSize(B),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ve=null,lt=null,Ze=null;S.depth&&(Ze=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ve=S.stencil?Hs:Vs,lt=S.stencil?zs:yr);const bt={colorFormat:t.RGBA8,depthFormat:Ze,scaleFactor:s};d=this.getBinding(),p=d.createProjectionLayer(bt),i.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),E=new ui(p.textureWidth,p.textureHeight,{format:kn,type:li,depthTexture:new ru(p.textureWidth,p.textureHeight,lt,void 0,void 0,void 0,void 0,void 0,void 0,Ve),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{const Ve={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:s};g=new XRWebGLLayer(i,t,Ve),i.updateRenderState({baseLayer:g}),e.setPixelRatio(1),e.setSize(g.framebufferWidth,g.framebufferHeight,!1),E=new ui(g.framebufferWidth,g.framebufferHeight,{format:kn,type:li,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(c),f=null,o=await i.requestReferenceSpace(a),Mt.setContext(i),Mt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function Me(fe){for(let ye=0;ye<fe.removed.length;ye++){const Ve=fe.removed[ye],lt=L.indexOf(Ve);lt>=0&&(L[lt]=null,D[lt].disconnect(Ve))}for(let ye=0;ye<fe.added.length;ye++){const Ve=fe.added[ye];let lt=L.indexOf(Ve);if(lt===-1){for(let bt=0;bt<D.length;bt++)if(bt>=L.length){L.push(Ve),lt=bt;break}else if(L[bt]===null){L[bt]=Ve,lt=bt;break}if(lt===-1)break}const Ze=D[lt];Ze&&Ze.connect(Ve)}}const ie=new H,we=new H;function Ne(fe,ye,Ve){ie.setFromMatrixPosition(ye.matrixWorld),we.setFromMatrixPosition(Ve.matrixWorld);const lt=ie.distanceTo(we),Ze=ye.projectionMatrix.elements,bt=Ve.projectionMatrix.elements,on=Ze[14]/(Ze[10]-1),V=Ze[14]/(Ze[10]+1),Bt=(Ze[9]+1)/Ze[5],ut=(Ze[9]-1)/Ze[5],nt=(Ze[8]-1)/Ze[0],Ge=(bt[8]+1)/bt[0],Gt=on*nt,pe=on*Ge,mt=lt/(-nt+Ge),Jt=mt*-nt;if(ye.matrixWorld.decompose(fe.position,fe.quaternion,fe.scale),fe.translateX(Jt),fe.translateZ(mt),fe.matrixWorld.compose(fe.position,fe.quaternion,fe.scale),fe.matrixWorldInverse.copy(fe.matrixWorld).invert(),Ze[10]===-1)fe.projectionMatrix.copy(ye.projectionMatrix),fe.projectionMatrixInverse.copy(ye.projectionMatrixInverse);else{const Wt=on+mt,F=V+mt,R=Gt-Jt,$=pe+(lt-Jt),le=Bt*V/F*Wt,xe=ut*V/F*Wt;fe.projectionMatrix.makePerspective(R,$,le,xe,Wt,F),fe.projectionMatrixInverse.copy(fe.projectionMatrix).invert()}}function Qe(fe,ye){ye===null?fe.matrixWorld.copy(fe.matrix):fe.matrixWorld.multiplyMatrices(ye.matrixWorld,fe.matrix),fe.matrixWorldInverse.copy(fe.matrixWorld).invert()}this.updateCamera=function(fe){if(i===null)return;let ye=fe.near,Ve=fe.far;_.texture!==null&&(_.depthNear>0&&(ye=_.depthNear),_.depthFar>0&&(Ve=_.depthFar)),X.near=A.near=P.near=ye,X.far=A.far=P.far=Ve,(Y!==X.near||ee!==X.far)&&(i.updateRenderState({depthNear:X.near,depthFar:X.far}),Y=X.near,ee=X.far),X.layers.mask=fe.layers.mask|6,P.layers.mask=X.layers.mask&3,A.layers.mask=X.layers.mask&5;const lt=fe.parent,Ze=X.cameras;Qe(X,lt);for(let bt=0;bt<Ze.length;bt++)Qe(Ze[bt],lt);Ze.length===2?Ne(X,P,A):X.projectionMatrix.copy(P.projectionMatrix),_t(fe,X,lt)};function _t(fe,ye,Ve){Ve===null?fe.matrix.copy(ye.matrixWorld):(fe.matrix.copy(Ve.matrixWorld),fe.matrix.invert(),fe.matrix.multiply(ye.matrixWorld)),fe.matrix.decompose(fe.position,fe.quaternion,fe.scale),fe.updateMatrixWorld(!0),fe.projectionMatrix.copy(ye.projectionMatrix),fe.projectionMatrixInverse.copy(ye.projectionMatrixInverse),fe.isPerspectiveCamera&&(fe.fov=es*2*Math.atan(1/fe.projectionMatrix.elements[5]),fe.zoom=1)}this.getCamera=function(){return X},this.getFoveation=function(){if(!(p===null&&g===null))return c},this.setFoveation=function(fe){c=fe,p!==null&&(p.fixedFoveation=fe),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=fe)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(X)},this.getCameraTexture=function(fe){return v[fe]};let Lt=null;function Ht(fe,ye){if(h=ye.getViewerPose(f||o),y=ye,h!==null){const Ve=h.views;g!==null&&(e.setRenderTargetFramebuffer(E,g.framebuffer),e.setRenderTarget(E));let lt=!1;Ve.length!==X.cameras.length&&(X.cameras.length=0,lt=!0);for(let V=0;V<Ve.length;V++){const Bt=Ve[V];let ut=null;if(g!==null)ut=g.getViewport(Bt);else{const Ge=d.getViewSubImage(p,Bt);ut=Ge.viewport,V===0&&(e.setRenderTargetTextures(E,Ge.colorTexture,Ge.depthStencilTexture),e.setRenderTarget(E))}let nt=O[V];nt===void 0&&(nt=new bn,nt.layers.enable(V),nt.viewport=new Dt,O[V]=nt),nt.matrix.fromArray(Bt.transform.matrix),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.projectionMatrix.fromArray(Bt.projectionMatrix),nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert(),nt.viewport.set(ut.x,ut.y,ut.width,ut.height),V===0&&(X.matrix.copy(nt.matrix),X.matrix.decompose(X.position,X.quaternion,X.scale)),lt===!0&&X.cameras.push(nt)}const Ze=i.enabledFeatures;if(Ze&&Ze.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&M){d=n.getBinding();const V=d.getDepthInformation(Ve[0]);V&&V.isValid&&V.texture&&_.init(V,i.renderState)}if(Ze&&Ze.includes("camera-access")&&M){e.state.unbindTexture(),d=n.getBinding();for(let V=0;V<Ve.length;V++){const Bt=Ve[V].camera;if(Bt){let ut=v[Bt];ut||(ut=new Vh,v[Bt]=ut);const nt=d.getCameraImage(Bt);ut.sourceTexture=nt}}}}for(let Ve=0;Ve<D.length;Ve++){const lt=L[Ve],Ze=D[Ve];lt!==null&&Ze!==void 0&&Ze.update(lt,ye,f||o)}Lt&&Lt(fe,ye),ye.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ye}),y=null}const Mt=new jh;Mt.setAnimationLoop(Ht),this.setAnimationLoop=function(fe){Lt=fe},this.dispose=function(){}}}const pr=new jn,Tx=new dt;function wx(r,e){function t(_,v){_.matrixAutoUpdate===!0&&_.updateMatrix(),v.value.copy(_.matrix)}function n(_,v){v.color.getRGB(_.fogColor.value,Nh(r)),v.isFog?(_.fogNear.value=v.near,_.fogFar.value=v.far):v.isFogExp2&&(_.fogDensity.value=v.density)}function i(_,v,S,w,E){v.isMeshBasicMaterial||v.isMeshLambertMaterial?s(_,v):v.isMeshToonMaterial?(s(_,v),d(_,v)):v.isMeshPhongMaterial?(s(_,v),h(_,v)):v.isMeshStandardMaterial?(s(_,v),p(_,v),v.isMeshPhysicalMaterial&&g(_,v,E)):v.isMeshMatcapMaterial?(s(_,v),y(_,v)):v.isMeshDepthMaterial?s(_,v):v.isMeshDistanceMaterial?(s(_,v),M(_,v)):v.isMeshNormalMaterial?s(_,v):v.isLineBasicMaterial?(o(_,v),v.isLineDashedMaterial&&a(_,v)):v.isPointsMaterial?c(_,v,S,w):v.isSpriteMaterial?f(_,v):v.isShadowMaterial?(_.color.value.copy(v.color),_.opacity.value=v.opacity):v.isShaderMaterial&&(v.uniformsNeedUpdate=!1)}function s(_,v){_.opacity.value=v.opacity,v.color&&_.diffuse.value.copy(v.color),v.emissive&&_.emissive.value.copy(v.emissive).multiplyScalar(v.emissiveIntensity),v.map&&(_.map.value=v.map,t(v.map,_.mapTransform)),v.alphaMap&&(_.alphaMap.value=v.alphaMap,t(v.alphaMap,_.alphaMapTransform)),v.bumpMap&&(_.bumpMap.value=v.bumpMap,t(v.bumpMap,_.bumpMapTransform),_.bumpScale.value=v.bumpScale,v.side===Pn&&(_.bumpScale.value*=-1)),v.normalMap&&(_.normalMap.value=v.normalMap,t(v.normalMap,_.normalMapTransform),_.normalScale.value.copy(v.normalScale),v.side===Pn&&_.normalScale.value.negate()),v.displacementMap&&(_.displacementMap.value=v.displacementMap,t(v.displacementMap,_.displacementMapTransform),_.displacementScale.value=v.displacementScale,_.displacementBias.value=v.displacementBias),v.emissiveMap&&(_.emissiveMap.value=v.emissiveMap,t(v.emissiveMap,_.emissiveMapTransform)),v.specularMap&&(_.specularMap.value=v.specularMap,t(v.specularMap,_.specularMapTransform)),v.alphaTest>0&&(_.alphaTest.value=v.alphaTest);const S=e.get(v),w=S.envMap,E=S.envMapRotation;w&&(_.envMap.value=w,pr.copy(E),pr.x*=-1,pr.y*=-1,pr.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(pr.y*=-1,pr.z*=-1),_.envMapRotation.value.setFromMatrix4(Tx.makeRotationFromEuler(pr)),_.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,_.reflectivity.value=v.reflectivity,_.ior.value=v.ior,_.refractionRatio.value=v.refractionRatio),v.lightMap&&(_.lightMap.value=v.lightMap,_.lightMapIntensity.value=v.lightMapIntensity,t(v.lightMap,_.lightMapTransform)),v.aoMap&&(_.aoMap.value=v.aoMap,_.aoMapIntensity.value=v.aoMapIntensity,t(v.aoMap,_.aoMapTransform))}function o(_,v){_.diffuse.value.copy(v.color),_.opacity.value=v.opacity,v.map&&(_.map.value=v.map,t(v.map,_.mapTransform))}function a(_,v){_.dashSize.value=v.dashSize,_.totalSize.value=v.dashSize+v.gapSize,_.scale.value=v.scale}function c(_,v,S,w){_.diffuse.value.copy(v.color),_.opacity.value=v.opacity,_.size.value=v.size*S,_.scale.value=w*.5,v.map&&(_.map.value=v.map,t(v.map,_.uvTransform)),v.alphaMap&&(_.alphaMap.value=v.alphaMap,t(v.alphaMap,_.alphaMapTransform)),v.alphaTest>0&&(_.alphaTest.value=v.alphaTest)}function f(_,v){_.diffuse.value.copy(v.color),_.opacity.value=v.opacity,_.rotation.value=v.rotation,v.map&&(_.map.value=v.map,t(v.map,_.mapTransform)),v.alphaMap&&(_.alphaMap.value=v.alphaMap,t(v.alphaMap,_.alphaMapTransform)),v.alphaTest>0&&(_.alphaTest.value=v.alphaTest)}function h(_,v){_.specular.value.copy(v.specular),_.shininess.value=Math.max(v.shininess,1e-4)}function d(_,v){v.gradientMap&&(_.gradientMap.value=v.gradientMap)}function p(_,v){_.metalness.value=v.metalness,v.metalnessMap&&(_.metalnessMap.value=v.metalnessMap,t(v.metalnessMap,_.metalnessMapTransform)),_.roughness.value=v.roughness,v.roughnessMap&&(_.roughnessMap.value=v.roughnessMap,t(v.roughnessMap,_.roughnessMapTransform)),v.envMap&&(_.envMapIntensity.value=v.envMapIntensity)}function g(_,v,S){_.ior.value=v.ior,v.sheen>0&&(_.sheenColor.value.copy(v.sheenColor).multiplyScalar(v.sheen),_.sheenRoughness.value=v.sheenRoughness,v.sheenColorMap&&(_.sheenColorMap.value=v.sheenColorMap,t(v.sheenColorMap,_.sheenColorMapTransform)),v.sheenRoughnessMap&&(_.sheenRoughnessMap.value=v.sheenRoughnessMap,t(v.sheenRoughnessMap,_.sheenRoughnessMapTransform))),v.clearcoat>0&&(_.clearcoat.value=v.clearcoat,_.clearcoatRoughness.value=v.clearcoatRoughness,v.clearcoatMap&&(_.clearcoatMap.value=v.clearcoatMap,t(v.clearcoatMap,_.clearcoatMapTransform)),v.clearcoatRoughnessMap&&(_.clearcoatRoughnessMap.value=v.clearcoatRoughnessMap,t(v.clearcoatRoughnessMap,_.clearcoatRoughnessMapTransform)),v.clearcoatNormalMap&&(_.clearcoatNormalMap.value=v.clearcoatNormalMap,t(v.clearcoatNormalMap,_.clearcoatNormalMapTransform),_.clearcoatNormalScale.value.copy(v.clearcoatNormalScale),v.side===Pn&&_.clearcoatNormalScale.value.negate())),v.dispersion>0&&(_.dispersion.value=v.dispersion),v.iridescence>0&&(_.iridescence.value=v.iridescence,_.iridescenceIOR.value=v.iridescenceIOR,_.iridescenceThicknessMinimum.value=v.iridescenceThicknessRange[0],_.iridescenceThicknessMaximum.value=v.iridescenceThicknessRange[1],v.iridescenceMap&&(_.iridescenceMap.value=v.iridescenceMap,t(v.iridescenceMap,_.iridescenceMapTransform)),v.iridescenceThicknessMap&&(_.iridescenceThicknessMap.value=v.iridescenceThicknessMap,t(v.iridescenceThicknessMap,_.iridescenceThicknessMapTransform))),v.transmission>0&&(_.transmission.value=v.transmission,_.transmissionSamplerMap.value=S.texture,_.transmissionSamplerSize.value.set(S.width,S.height),v.transmissionMap&&(_.transmissionMap.value=v.transmissionMap,t(v.transmissionMap,_.transmissionMapTransform)),_.thickness.value=v.thickness,v.thicknessMap&&(_.thicknessMap.value=v.thicknessMap,t(v.thicknessMap,_.thicknessMapTransform)),_.attenuationDistance.value=v.attenuationDistance,_.attenuationColor.value.copy(v.attenuationColor)),v.anisotropy>0&&(_.anisotropyVector.value.set(v.anisotropy*Math.cos(v.anisotropyRotation),v.anisotropy*Math.sin(v.anisotropyRotation)),v.anisotropyMap&&(_.anisotropyMap.value=v.anisotropyMap,t(v.anisotropyMap,_.anisotropyMapTransform))),_.specularIntensity.value=v.specularIntensity,_.specularColor.value.copy(v.specularColor),v.specularColorMap&&(_.specularColorMap.value=v.specularColorMap,t(v.specularColorMap,_.specularColorMapTransform)),v.specularIntensityMap&&(_.specularIntensityMap.value=v.specularIntensityMap,t(v.specularIntensityMap,_.specularIntensityMapTransform))}function y(_,v){v.matcap&&(_.matcap.value=v.matcap)}function M(_,v){const S=e.get(v).light;_.referencePosition.value.setFromMatrixPosition(S.matrixWorld),_.nearDistance.value=S.shadow.camera.near,_.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Ax(r,e,t,n){let i={},s={},o=[];const a=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function c(S,w){const E=w.program;n.uniformBlockBinding(S,E)}function f(S,w){let E=i[S.id];E===void 0&&(y(S),E=h(S),i[S.id]=E,S.addEventListener("dispose",_));const D=w.program;n.updateUBOMapping(S,D);const L=e.render.frame;s[S.id]!==L&&(p(S),s[S.id]=L)}function h(S){const w=d();S.__bindingPointIndex=w;const E=r.createBuffer(),D=S.__size,L=S.usage;return r.bindBuffer(r.UNIFORM_BUFFER,E),r.bufferData(r.UNIFORM_BUFFER,D,L),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,w,E),E}function d(){for(let S=0;S<a;S++)if(o.indexOf(S)===-1)return o.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(S){const w=i[S.id],E=S.uniforms,D=S.__cache;r.bindBuffer(r.UNIFORM_BUFFER,w);for(let L=0,B=E.length;L<B;L++){const k=Array.isArray(E[L])?E[L]:[E[L]];for(let P=0,A=k.length;P<A;P++){const O=k[P];if(g(O,L,P,D)===!0){const X=O.__offset,Y=Array.isArray(O.value)?O.value:[O.value];let ee=0;for(let ae=0;ae<Y.length;ae++){const se=Y[ae],Me=M(se);typeof se=="number"||typeof se=="boolean"?(O.__data[0]=se,r.bufferSubData(r.UNIFORM_BUFFER,X+ee,O.__data)):se.isMatrix3?(O.__data[0]=se.elements[0],O.__data[1]=se.elements[1],O.__data[2]=se.elements[2],O.__data[3]=0,O.__data[4]=se.elements[3],O.__data[5]=se.elements[4],O.__data[6]=se.elements[5],O.__data[7]=0,O.__data[8]=se.elements[6],O.__data[9]=se.elements[7],O.__data[10]=se.elements[8],O.__data[11]=0):(se.toArray(O.__data,ee),ee+=Me.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,X,O.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function g(S,w,E,D){const L=S.value,B=w+"_"+E;if(D[B]===void 0)return typeof L=="number"||typeof L=="boolean"?D[B]=L:D[B]=L.clone(),!0;{const k=D[B];if(typeof L=="number"||typeof L=="boolean"){if(k!==L)return D[B]=L,!0}else if(k.equals(L)===!1)return k.copy(L),!0}return!1}function y(S){const w=S.uniforms;let E=0;const D=16;for(let B=0,k=w.length;B<k;B++){const P=Array.isArray(w[B])?w[B]:[w[B]];for(let A=0,O=P.length;A<O;A++){const X=P[A],Y=Array.isArray(X.value)?X.value:[X.value];for(let ee=0,ae=Y.length;ee<ae;ee++){const se=Y[ee],Me=M(se),ie=E%D,we=ie%Me.boundary,Ne=ie+we;E+=we,Ne!==0&&D-Ne<Me.storage&&(E+=D-Ne),X.__data=new Float32Array(Me.storage/Float32Array.BYTES_PER_ELEMENT),X.__offset=E,E+=Me.storage}}}const L=E%D;return L>0&&(E+=D-L),S.__size=E,S.__cache={},this}function M(S){const w={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(w.boundary=4,w.storage=4):S.isVector2?(w.boundary=8,w.storage=8):S.isVector3||S.isColor?(w.boundary=16,w.storage=12):S.isVector4?(w.boundary=16,w.storage=16):S.isMatrix3?(w.boundary=48,w.storage=48):S.isMatrix4?(w.boundary=64,w.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),w}function _(S){const w=S.target;w.removeEventListener("dispose",_);const E=o.indexOf(w.__bindingPointIndex);o.splice(E,1),r.deleteBuffer(i[w.id]),delete i[w.id],delete s[w.id]}function v(){for(const S in i)r.deleteBuffer(i[S]);o=[],i={},s={}}return{bind:c,update:f,dispose:v}}class Rx{constructor(e={}){const{canvas:t=Em(),context:n=null,depth:i=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:f=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:p=!1}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=o;const y=new Uint32Array(4),M=new Int32Array(4);let _=null,v=null;const S=[],w=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=er,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const E=this;let D=!1;this._outputColorSpace=hn;let L=0,B=0,k=null,P=-1,A=null;const O=new Dt,X=new Dt;let Y=null;const ee=new ot(0);let ae=0,se=t.width,Me=t.height,ie=1,we=null,Ne=null;const Qe=new Dt(0,0,se,Me),_t=new Dt(0,0,se,Me);let Lt=!1;const Ht=new ns;let Mt=!1,fe=!1;const ye=new dt,Ve=new H,lt=new Dt,Ze={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let bt=!1;function on(){return k===null?ie:1}let V=n;function Bt(I,j){return t.getContext(I,j)}try{const I={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:f,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${zl}`),t.addEventListener("webglcontextlost",Te,!1),t.addEventListener("webglcontextrestored",ke,!1),t.addEventListener("webglcontextcreationerror",be,!1),V===null){const j="webgl2";if(V=Bt(j,I),V===null)throw Bt(j)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(I){throw console.error("THREE.WebGLRenderer: "+I.message),I}let ut,nt,Ge,Gt,pe,mt,Jt,Wt,F,R,$,le,xe,ue,Je,Ae,We,Be,Se,Ce,rt,Ke,De,pt;function W(){ut=new B0(V),ut.init(),Ke=new xx(V,ut),nt=new I0(V,ut,e,Ke),Ge=new _x(V,ut),nt.reversedDepthBuffer&&p&&Ge.buffers.depth.setReversed(!0),Gt=new V0(V),pe=new sx,mt=new yx(V,ut,Ge,pe,nt,Ke,Gt),Jt=new L0(E),Wt=new O0(E),F=new jg(V),De=new C0(V,F),R=new k0(V,F,Gt,De),$=new G0(V,R,F,Gt),Se=new H0(V,nt,mt),Ae=new D0(pe),le=new rx(E,Jt,Wt,ut,nt,De,Ae),xe=new wx(E,pe),ue=new ax,Je=new dx(ut),Be=new R0(E,Jt,Wt,Ge,$,g,c),We=new gx(E,$,nt),pt=new Ax(V,Gt,nt,Ge),Ce=new P0(V,ut,Gt),rt=new z0(V,ut,Gt),Gt.programs=le.programs,E.capabilities=nt,E.extensions=ut,E.properties=pe,E.renderLists=ue,E.shadowMap=We,E.state=Ge,E.info=Gt}W();const Ee=new Ex(E,V);this.xr=Ee,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){const I=ut.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){const I=ut.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return ie},this.setPixelRatio=function(I){I!==void 0&&(ie=I,this.setSize(se,Me,!1))},this.getSize=function(I){return I.set(se,Me)},this.setSize=function(I,j,te=!0){if(Ee.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}se=I,Me=j,t.width=Math.floor(I*ie),t.height=Math.floor(j*ie),te===!0&&(t.style.width=I+"px",t.style.height=j+"px"),this.setViewport(0,0,I,j)},this.getDrawingBufferSize=function(I){return I.set(se*ie,Me*ie).floor()},this.setDrawingBufferSize=function(I,j,te){se=I,Me=j,ie=te,t.width=Math.floor(I*te),t.height=Math.floor(j*te),this.setViewport(0,0,I,j)},this.getCurrentViewport=function(I){return I.copy(O)},this.getViewport=function(I){return I.copy(Qe)},this.setViewport=function(I,j,te,Q){I.isVector4?Qe.set(I.x,I.y,I.z,I.w):Qe.set(I,j,te,Q),Ge.viewport(O.copy(Qe).multiplyScalar(ie).round())},this.getScissor=function(I){return I.copy(_t)},this.setScissor=function(I,j,te,Q){I.isVector4?_t.set(I.x,I.y,I.z,I.w):_t.set(I,j,te,Q),Ge.scissor(X.copy(_t).multiplyScalar(ie).round())},this.getScissorTest=function(){return Lt},this.setScissorTest=function(I){Ge.setScissorTest(Lt=I)},this.setOpaqueSort=function(I){we=I},this.setTransparentSort=function(I){Ne=I},this.getClearColor=function(I){return I.copy(Be.getClearColor())},this.setClearColor=function(){Be.setClearColor(...arguments)},this.getClearAlpha=function(){return Be.getClearAlpha()},this.setClearAlpha=function(){Be.setClearAlpha(...arguments)},this.clear=function(I=!0,j=!0,te=!0){let Q=0;if(I){let G=!1;if(k!==null){const ve=k.texture.format;G=ve===jl||ve===Kl||ve===Xl}if(G){const ve=k.texture.type,Fe=ve===li||ve===yr||ve===ks||ve===zs||ve===Gl||ve===Wl,ze=Be.getClearColor(),Oe=Be.getClearAlpha(),it=ze.r,st=ze.g,Xe=ze.b;Fe?(y[0]=it,y[1]=st,y[2]=Xe,y[3]=Oe,V.clearBufferuiv(V.COLOR,0,y)):(M[0]=it,M[1]=st,M[2]=Xe,M[3]=Oe,V.clearBufferiv(V.COLOR,0,M))}else Q|=V.COLOR_BUFFER_BIT}j&&(Q|=V.DEPTH_BUFFER_BIT),te&&(Q|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Te,!1),t.removeEventListener("webglcontextrestored",ke,!1),t.removeEventListener("webglcontextcreationerror",be,!1),Be.dispose(),ue.dispose(),Je.dispose(),pe.dispose(),Jt.dispose(),Wt.dispose(),$.dispose(),De.dispose(),pt.dispose(),le.dispose(),Ee.dispose(),Ee.removeEventListener("sessionstart",Qt),Ee.removeEventListener("sessionend",je),Ln.stop()};function Te(I){I.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),D=!0}function ke(){console.log("THREE.WebGLRenderer: Context Restored."),D=!1;const I=Gt.autoReset,j=We.enabled,te=We.autoUpdate,Q=We.needsUpdate,G=We.type;W(),Gt.autoReset=I,We.enabled=j,We.autoUpdate=te,We.needsUpdate=Q,We.type=G}function be(I){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function me(I){const j=I.target;j.removeEventListener("dispose",me),He(j)}function He(I){at(I),pe.remove(I)}function at(I){const j=pe.get(I).programs;j!==void 0&&(j.forEach(function(te){le.releaseProgram(te)}),I.isShaderMaterial&&le.releaseShaderCache(I))}this.renderBufferDirect=function(I,j,te,Q,G,ve){j===null&&(j=Ze);const Fe=G.isMesh&&G.matrixWorld.determinant()<0,ze=hs(I,j,te,Q,G);Ge.setMaterial(Q,Fe);let Oe=te.index,it=1;if(Q.wireframe===!0){if(Oe=R.getWireframeAttribute(te),Oe===void 0)return;it=2}const st=te.drawRange,Xe=te.attributes.position;let gt=st.start*it,Et=(st.start+st.count)*it;ve!==null&&(gt=Math.max(gt,ve.start*it),Et=Math.min(Et,(ve.start+ve.count)*it)),Oe!==null?(gt=Math.max(gt,0),Et=Math.min(Et,Oe.count)):Xe!=null&&(gt=Math.max(gt,0),Et=Math.min(Et,Xe.count));const kt=Et-gt;if(kt<0||kt===1/0)return;De.setup(G,Q,ze,te,Oe);let zt,Nt=Ce;if(Oe!==null&&(zt=F.get(Oe),Nt=rt,Nt.setIndex(zt)),G.isMesh)Q.wireframe===!0?(Ge.setLineWidth(Q.wireframeLinewidth*on()),Nt.setMode(V.LINES)):Nt.setMode(V.TRIANGLES);else if(G.isLine){let qe=Q.linewidth;qe===void 0&&(qe=1),Ge.setLineWidth(qe*on()),G.isLineSegments?Nt.setMode(V.LINES):G.isLineLoop?Nt.setMode(V.LINE_LOOP):Nt.setMode(V.LINE_STRIP)}else G.isPoints?Nt.setMode(V.POINTS):G.isSprite&&Nt.setMode(V.TRIANGLES);if(G.isBatchedMesh)if(G._multiDrawInstances!==null)Ks("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Nt.renderMultiDrawInstances(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount,G._multiDrawInstances);else if(ut.get("WEBGL_multi_draw"))Nt.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{const qe=G._multiDrawStarts,Xt=G._multiDrawCounts,yt=G._multiDrawCount,mn=Oe?F.get(Oe).bytesPerElement:1,di=pe.get(Q).currentProgram.getUniforms();for(let Rt=0;Rt<yt;Rt++)di.setValue(V,"_gl_DrawID",Rt),Nt.render(qe[Rt]/mn,Xt[Rt])}else if(G.isInstancedMesh)Nt.renderInstances(gt,kt,G.count);else if(te.isInstancedBufferGeometry){const qe=te._maxInstanceCount!==void 0?te._maxInstanceCount:1/0,Xt=Math.min(te.instanceCount,qe);Nt.renderInstances(gt,kt,Xt)}else Nt.render(gt,kt)};function Pt(I,j,te){I.transparent===!0&&I.side===On&&I.forceSinglePass===!1?(I.side=Pn,I.needsUpdate=!0,ir(I,j,te),I.side=Li,I.needsUpdate=!0,ir(I,j,te),I.side=On):ir(I,j,te)}this.compile=function(I,j,te=null){te===null&&(te=I),v=Je.get(te),v.init(j),w.push(v),te.traverseVisible(function(G){G.isLight&&G.layers.test(j.layers)&&(v.pushLight(G),G.castShadow&&v.pushShadow(G))}),I!==te&&I.traverseVisible(function(G){G.isLight&&G.layers.test(j.layers)&&(v.pushLight(G),G.castShadow&&v.pushShadow(G))}),v.setupLights();const Q=new Set;return I.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;const ve=G.material;if(ve)if(Array.isArray(ve))for(let Fe=0;Fe<ve.length;Fe++){const ze=ve[Fe];Pt(ze,te,G),Q.add(ze)}else Pt(ve,te,G),Q.add(ve)}),v=w.pop(),Q},this.compileAsync=function(I,j,te=null){const Q=this.compile(I,j,te);return new Promise(G=>{function ve(){if(Q.forEach(function(Fe){pe.get(Fe).currentProgram.isReady()&&Q.delete(Fe)}),Q.size===0){G(I);return}setTimeout(ve,10)}ut.get("KHR_parallel_shader_compile")!==null?ve():setTimeout(ve,10)})};let At=null;function Dn(I){At&&At(I)}function Qt(){Ln.stop()}function je(){Ln.start()}const Ln=new jh;Ln.setAnimationLoop(Dn),typeof self<"u"&&Ln.setContext(self),this.setAnimationLoop=function(I){At=I,Ee.setAnimationLoop(I),I===null?Ln.stop():Ln.start()},Ee.addEventListener("sessionstart",Qt),Ee.addEventListener("sessionend",je),this.render=function(I,j){if(j!==void 0&&j.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),j.parent===null&&j.matrixWorldAutoUpdate===!0&&j.updateMatrixWorld(),Ee.enabled===!0&&Ee.isPresenting===!0&&(Ee.cameraAutoUpdate===!0&&Ee.updateCamera(j),j=Ee.getCamera()),I.isScene===!0&&I.onBeforeRender(E,I,j,k),v=Je.get(I,w.length),v.init(j),w.push(v),ye.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),Ht.setFromProjectionMatrix(ye,gi,j.reversedDepth),fe=this.localClippingEnabled,Mt=Ae.init(this.clippingPlanes,fe),_=ue.get(I,S.length),_.init(),S.push(_),Ee.enabled===!0&&Ee.isPresenting===!0){const ve=E.xr.getDepthSensingMesh();ve!==null&&Yn(ve,j,-1/0,E.sortObjects)}Yn(I,j,0,E.sortObjects),_.finish(),E.sortObjects===!0&&_.sort(we,Ne),bt=Ee.enabled===!1||Ee.isPresenting===!1||Ee.hasDepthSensing()===!1,bt&&Be.addToRenderList(_,I),this.info.render.frame++,Mt===!0&&Ae.beginShadows();const te=v.state.shadowsArray;We.render(te,I,j),Mt===!0&&Ae.endShadows(),this.info.autoReset===!0&&this.info.reset();const Q=_.opaque,G=_.transmissive;if(v.setupLights(),j.isArrayCamera){const ve=j.cameras;if(G.length>0)for(let Fe=0,ze=ve.length;Fe<ze;Fe++){const Oe=ve[Fe];Pe(Q,G,I,Oe)}bt&&Be.render(I);for(let Fe=0,ze=ve.length;Fe<ze;Fe++){const Oe=ve[Fe];nr(_,I,Oe,Oe.viewport)}}else G.length>0&&Pe(Q,G,I,j),bt&&Be.render(I),nr(_,I,j);k!==null&&B===0&&(mt.updateMultisampleRenderTarget(k),mt.updateRenderTargetMipmap(k)),I.isScene===!0&&I.onAfterRender(E,I,j),De.resetDefaultState(),P=-1,A=null,w.pop(),w.length>0?(v=w[w.length-1],Mt===!0&&Ae.setGlobalState(E.clippingPlanes,v.state.camera)):v=null,S.pop(),S.length>0?_=S[S.length-1]:_=null};function Yn(I,j,te,Q){if(I.visible===!1)return;if(I.layers.test(j.layers)){if(I.isGroup)te=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(j);else if(I.isLight)v.pushLight(I),I.castShadow&&v.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||Ht.intersectsSprite(I)){Q&&lt.setFromMatrixPosition(I.matrixWorld).applyMatrix4(ye);const Fe=$.update(I),ze=I.material;ze.visible&&_.push(I,Fe,ze,te,lt.z,null)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||Ht.intersectsObject(I))){const Fe=$.update(I),ze=I.material;if(Q&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),lt.copy(I.boundingSphere.center)):(Fe.boundingSphere===null&&Fe.computeBoundingSphere(),lt.copy(Fe.boundingSphere.center)),lt.applyMatrix4(I.matrixWorld).applyMatrix4(ye)),Array.isArray(ze)){const Oe=Fe.groups;for(let it=0,st=Oe.length;it<st;it++){const Xe=Oe[it],gt=ze[Xe.materialIndex];gt&&gt.visible&&_.push(I,Fe,gt,te,lt.z,Xe)}}else ze.visible&&_.push(I,Fe,ze,te,lt.z,null)}}const ve=I.children;for(let Fe=0,ze=ve.length;Fe<ze;Fe++)Yn(ve[Fe],j,te,Q)}function nr(I,j,te,Q){const G=I.opaque,ve=I.transmissive,Fe=I.transparent;v.setupLightsView(te),Mt===!0&&Ae.setGlobalState(E.clippingPlanes,te),Q&&Ge.viewport(O.copy(Q)),G.length>0&&Ni(G,j,te),ve.length>0&&Ni(ve,j,te),Fe.length>0&&Ni(Fe,j,te),Ge.buffers.depth.setTest(!0),Ge.buffers.depth.setMask(!0),Ge.buffers.color.setMask(!0),Ge.setPolygonOffset(!1)}function Pe(I,j,te,Q){if((te.isScene===!0?te.overrideMaterial:null)!==null)return;v.state.transmissionRenderTarget[Q.id]===void 0&&(v.state.transmissionRenderTarget[Q.id]=new ui(1,1,{generateMipmaps:!0,type:ut.has("EXT_color_buffer_half_float")||ut.has("EXT_color_buffer_float")?Mr:li,minFilter:Kn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:It.workingColorSpace}));const ve=v.state.transmissionRenderTarget[Q.id],Fe=Q.viewport||O;ve.setSize(Fe.z*E.transmissionResolutionScale,Fe.w*E.transmissionResolutionScale);const ze=E.getRenderTarget(),Oe=E.getActiveCubeFace(),it=E.getActiveMipmapLevel();E.setRenderTarget(ve),E.getClearColor(ee),ae=E.getClearAlpha(),ae<1&&E.setClearColor(16777215,.5),E.clear(),bt&&Be.render(te);const st=E.toneMapping;E.toneMapping=er;const Xe=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),v.setupLightsView(Q),Mt===!0&&Ae.setGlobalState(E.clippingPlanes,Q),Ni(I,te,Q),mt.updateMultisampleRenderTarget(ve),mt.updateRenderTargetMipmap(ve),ut.has("WEBGL_multisampled_render_to_texture")===!1){let gt=!1;for(let Et=0,kt=j.length;Et<kt;Et++){const zt=j[Et],Nt=zt.object,qe=zt.geometry,Xt=zt.material,yt=zt.group;if(Xt.side===On&&Nt.layers.test(Q.layers)){const mn=Xt.side;Xt.side=Pn,Xt.needsUpdate=!0,us(Nt,te,Q,qe,Xt,yt),Xt.side=mn,Xt.needsUpdate=!0,gt=!0}}gt===!0&&(mt.updateMultisampleRenderTarget(ve),mt.updateRenderTargetMipmap(ve))}E.setRenderTarget(ze,Oe,it),E.setClearColor(ee,ae),Xe!==void 0&&(Q.viewport=Xe),E.toneMapping=st}function Ni(I,j,te){const Q=j.isScene===!0?j.overrideMaterial:null;for(let G=0,ve=I.length;G<ve;G++){const Fe=I[G],ze=Fe.object,Oe=Fe.geometry,it=Fe.group;let st=Fe.material;st.allowOverride===!0&&Q!==null&&(st=Q),ze.layers.test(te.layers)&&us(ze,j,te,Oe,st,it)}}function us(I,j,te,Q,G,ve){I.onBeforeRender(E,j,te,Q,G,ve),I.modelViewMatrix.multiplyMatrices(te.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),G.onBeforeRender(E,j,te,Q,I,ve),G.transparent===!0&&G.side===On&&G.forceSinglePass===!1?(G.side=Pn,G.needsUpdate=!0,E.renderBufferDirect(te,j,Q,G,I,ve),G.side=Li,G.needsUpdate=!0,E.renderBufferDirect(te,j,Q,G,I,ve),G.side=On):E.renderBufferDirect(te,j,Q,G,I,ve),I.onAfterRender(E,j,te,Q,G,ve)}function ir(I,j,te){j.isScene!==!0&&(j=Ze);const Q=pe.get(I),G=v.state.lights,ve=v.state.shadowsArray,Fe=G.state.version,ze=le.getParameters(I,G.state,ve,j,te),Oe=le.getProgramCacheKey(ze);let it=Q.programs;Q.environment=I.isMeshStandardMaterial?j.environment:null,Q.fog=j.fog,Q.envMap=(I.isMeshStandardMaterial?Wt:Jt).get(I.envMap||Q.environment),Q.envMapRotation=Q.environment!==null&&I.envMap===null?j.environmentRotation:I.envMapRotation,it===void 0&&(I.addEventListener("dispose",me),it=new Map,Q.programs=it);let st=it.get(Oe);if(st!==void 0){if(Q.currentProgram===st&&Q.lightsStateVersion===Fe)return fs(I,ze),st}else ze.uniforms=le.getUniforms(I),I.onBeforeCompile(ze,E),st=le.acquireProgram(ze,Oe),it.set(Oe,st),Q.uniforms=ze.uniforms;const Xe=Q.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(Xe.clippingPlanes=Ae.uniform),fs(I,ze),Q.needsLights=wa(I),Q.lightsStateVersion=Fe,Q.needsLights&&(Xe.ambientLightColor.value=G.state.ambient,Xe.lightProbe.value=G.state.probe,Xe.directionalLights.value=G.state.directional,Xe.directionalLightShadows.value=G.state.directionalShadow,Xe.spotLights.value=G.state.spot,Xe.spotLightShadows.value=G.state.spotShadow,Xe.rectAreaLights.value=G.state.rectArea,Xe.ltc_1.value=G.state.rectAreaLTC1,Xe.ltc_2.value=G.state.rectAreaLTC2,Xe.pointLights.value=G.state.point,Xe.pointLightShadows.value=G.state.pointShadow,Xe.hemisphereLights.value=G.state.hemi,Xe.directionalShadowMap.value=G.state.directionalShadowMap,Xe.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Xe.spotShadowMap.value=G.state.spotShadowMap,Xe.spotLightMatrix.value=G.state.spotLightMatrix,Xe.spotLightMap.value=G.state.spotLightMap,Xe.pointShadowMap.value=G.state.pointShadowMap,Xe.pointShadowMatrix.value=G.state.pointShadowMatrix),Q.currentProgram=st,Q.uniformsList=null,st}function Sr(I){if(I.uniformsList===null){const j=I.currentProgram.getUniforms();I.uniformsList=Zo.seqWithValue(j.seq,I.uniforms)}return I.uniformsList}function fs(I,j){const te=pe.get(I);te.outputColorSpace=j.outputColorSpace,te.batching=j.batching,te.batchingColor=j.batchingColor,te.instancing=j.instancing,te.instancingColor=j.instancingColor,te.instancingMorph=j.instancingMorph,te.skinning=j.skinning,te.morphTargets=j.morphTargets,te.morphNormals=j.morphNormals,te.morphColors=j.morphColors,te.morphTargetsCount=j.morphTargetsCount,te.numClippingPlanes=j.numClippingPlanes,te.numIntersection=j.numClipIntersection,te.vertexAlphas=j.vertexAlphas,te.vertexTangents=j.vertexTangents,te.toneMapping=j.toneMapping}function hs(I,j,te,Q,G){j.isScene!==!0&&(j=Ze),mt.resetTextureUnits();const ve=j.fog,Fe=Q.isMeshStandardMaterial?j.environment:null,ze=k===null?E.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:Rn,Oe=(Q.isMeshStandardMaterial?Wt:Jt).get(Q.envMap||Fe),it=Q.vertexColors===!0&&!!te.attributes.color&&te.attributes.color.itemSize===4,st=!!te.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),Xe=!!te.morphAttributes.position,gt=!!te.morphAttributes.normal,Et=!!te.morphAttributes.color;let kt=er;Q.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(kt=E.toneMapping);const zt=te.morphAttributes.position||te.morphAttributes.normal||te.morphAttributes.color,Nt=zt!==void 0?zt.length:0,qe=pe.get(Q),Xt=v.state.lights;if(Mt===!0&&(fe===!0||I!==A)){const Yt=I===A&&Q.id===P;Ae.setState(Q,I,Yt)}let yt=!1;Q.version===qe.__version?(qe.needsLights&&qe.lightsStateVersion!==Xt.state.version||qe.outputColorSpace!==ze||G.isBatchedMesh&&qe.batching===!1||!G.isBatchedMesh&&qe.batching===!0||G.isBatchedMesh&&qe.batchingColor===!0&&G.colorTexture===null||G.isBatchedMesh&&qe.batchingColor===!1&&G.colorTexture!==null||G.isInstancedMesh&&qe.instancing===!1||!G.isInstancedMesh&&qe.instancing===!0||G.isSkinnedMesh&&qe.skinning===!1||!G.isSkinnedMesh&&qe.skinning===!0||G.isInstancedMesh&&qe.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&qe.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&qe.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&qe.instancingMorph===!1&&G.morphTexture!==null||qe.envMap!==Oe||Q.fog===!0&&qe.fog!==ve||qe.numClippingPlanes!==void 0&&(qe.numClippingPlanes!==Ae.numPlanes||qe.numIntersection!==Ae.numIntersection)||qe.vertexAlphas!==it||qe.vertexTangents!==st||qe.morphTargets!==Xe||qe.morphNormals!==gt||qe.morphColors!==Et||qe.toneMapping!==kt||qe.morphTargetsCount!==Nt)&&(yt=!0):(yt=!0,qe.__version=Q.version);let mn=qe.currentProgram;yt===!0&&(mn=ir(Q,j,G));let di=!1,Rt=!1,yi=!1;const Kt=mn.getUniforms(),en=qe.uniforms;if(Ge.useProgram(mn.program)&&(di=!0,Rt=!0,yi=!0),Q.id!==P&&(P=Q.id,Rt=!0),di||A!==I){Ge.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),Kt.setValue(V,"projectionMatrix",I.projectionMatrix),Kt.setValue(V,"viewMatrix",I.matrixWorldInverse);const un=Kt.map.cameraPosition;un!==void 0&&un.setValue(V,Ve.setFromMatrixPosition(I.matrixWorld)),nt.logarithmicDepthBuffer&&Kt.setValue(V,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&Kt.setValue(V,"isOrthographic",I.isOrthographicCamera===!0),A!==I&&(A=I,Rt=!0,yi=!0)}if(G.isSkinnedMesh){Kt.setOptional(V,G,"bindMatrix"),Kt.setOptional(V,G,"bindMatrixInverse");const Yt=G.skeleton;Yt&&(Yt.boneTexture===null&&Yt.computeBoneTexture(),Kt.setValue(V,"boneTexture",Yt.boneTexture,mt))}G.isBatchedMesh&&(Kt.setOptional(V,G,"batchingTexture"),Kt.setValue(V,"batchingTexture",G._matricesTexture,mt),Kt.setOptional(V,G,"batchingIdTexture"),Kt.setValue(V,"batchingIdTexture",G._indirectTexture,mt),Kt.setOptional(V,G,"batchingColorTexture"),G._colorsTexture!==null&&Kt.setValue(V,"batchingColorTexture",G._colorsTexture,mt));const gn=te.morphAttributes;if((gn.position!==void 0||gn.normal!==void 0||gn.color!==void 0)&&Se.update(G,te,mn),(Rt||qe.receiveShadow!==G.receiveShadow)&&(qe.receiveShadow=G.receiveShadow,Kt.setValue(V,"receiveShadow",G.receiveShadow)),Q.isMeshGouraudMaterial&&Q.envMap!==null&&(en.envMap.value=Oe,en.flipEnvMap.value=Oe.isCubeTexture&&Oe.isRenderTargetTexture===!1?-1:1),Q.isMeshStandardMaterial&&Q.envMap===null&&j.environment!==null&&(en.envMapIntensity.value=j.environmentIntensity),Rt&&(Kt.setValue(V,"toneMappingExposure",E.toneMappingExposure),qe.needsLights&&Ta(en,yi),ve&&Q.fog===!0&&xe.refreshFogUniforms(en,ve),xe.refreshMaterialUniforms(en,Q,ie,Me,v.state.transmissionRenderTarget[I.id]),Zo.upload(V,Sr(qe),en,mt)),Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(Zo.upload(V,Sr(qe),en,mt),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&Kt.setValue(V,"center",G.center),Kt.setValue(V,"modelViewMatrix",G.modelViewMatrix),Kt.setValue(V,"normalMatrix",G.normalMatrix),Kt.setValue(V,"modelMatrix",G.matrixWorld),Q.isShaderMaterial||Q.isRawShaderMaterial){const Yt=Q.uniformsGroups;for(let un=0,Er=Yt.length;un<Er;un++){const Vn=Yt[un];pt.update(Vn,mn),pt.bind(Vn,mn)}}return mn}function Ta(I,j){I.ambientLightColor.needsUpdate=j,I.lightProbe.needsUpdate=j,I.directionalLights.needsUpdate=j,I.directionalLightShadows.needsUpdate=j,I.pointLights.needsUpdate=j,I.pointLightShadows.needsUpdate=j,I.spotLights.needsUpdate=j,I.spotLightShadows.needsUpdate=j,I.rectAreaLights.needsUpdate=j,I.hemisphereLights.needsUpdate=j}function wa(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return k},this.setRenderTargetTextures=function(I,j,te){const Q=pe.get(I);Q.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,Q.__autoAllocateDepthBuffer===!1&&(Q.__useRenderToTexture=!1),pe.get(I.texture).__webglTexture=j,pe.get(I.depthTexture).__webglTexture=Q.__autoAllocateDepthBuffer?void 0:te,Q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,j){const te=pe.get(I);te.__webglFramebuffer=j,te.__useDefaultFramebuffer=j===void 0};const Fi=V.createFramebuffer();this.setRenderTarget=function(I,j=0,te=0){k=I,L=j,B=te;let Q=!0,G=null,ve=!1,Fe=!1;if(I){const Oe=pe.get(I);if(Oe.__useDefaultFramebuffer!==void 0)Ge.bindFramebuffer(V.FRAMEBUFFER,null),Q=!1;else if(Oe.__webglFramebuffer===void 0)mt.setupRenderTarget(I);else if(Oe.__hasExternalTextures)mt.rebindTextures(I,pe.get(I.texture).__webglTexture,pe.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){const Xe=I.depthTexture;if(Oe.__boundDepthTexture!==Xe){if(Xe!==null&&pe.has(Xe)&&(I.width!==Xe.image.width||I.height!==Xe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");mt.setupDepthRenderbuffer(I)}}const it=I.texture;(it.isData3DTexture||it.isDataArrayTexture||it.isCompressedArrayTexture)&&(Fe=!0);const st=pe.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(st[j])?G=st[j][te]:G=st[j],ve=!0):I.samples>0&&mt.useMultisampledRTT(I)===!1?G=pe.get(I).__webglMultisampledFramebuffer:Array.isArray(st)?G=st[te]:G=st,O.copy(I.viewport),X.copy(I.scissor),Y=I.scissorTest}else O.copy(Qe).multiplyScalar(ie).floor(),X.copy(_t).multiplyScalar(ie).floor(),Y=Lt;if(te!==0&&(G=Fi),Ge.bindFramebuffer(V.FRAMEBUFFER,G)&&Q&&Ge.drawBuffers(I,G),Ge.viewport(O),Ge.scissor(X),Ge.setScissorTest(Y),ve){const Oe=pe.get(I.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+j,Oe.__webglTexture,te)}else if(Fe){const Oe=j;for(let it=0;it<I.textures.length;it++){const st=pe.get(I.textures[it]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+it,st.__webglTexture,te,Oe)}}else if(I!==null&&te!==0){const Oe=pe.get(I.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Oe.__webglTexture,te)}P=-1},this.readRenderTargetPixels=function(I,j,te,Q,G,ve,Fe,ze=0){if(!(I&&I.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Oe=pe.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Fe!==void 0&&(Oe=Oe[Fe]),Oe){Ge.bindFramebuffer(V.FRAMEBUFFER,Oe);try{const it=I.textures[ze],st=it.format,Xe=it.type;if(!nt.textureFormatReadable(st)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!nt.textureTypeReadable(Xe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}j>=0&&j<=I.width-Q&&te>=0&&te<=I.height-G&&(I.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+ze),V.readPixels(j,te,Q,G,Ke.convert(st),Ke.convert(Xe),ve))}finally{const it=k!==null?pe.get(k).__webglFramebuffer:null;Ge.bindFramebuffer(V.FRAMEBUFFER,it)}}},this.readRenderTargetPixelsAsync=async function(I,j,te,Q,G,ve,Fe,ze=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Oe=pe.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Fe!==void 0&&(Oe=Oe[Fe]),Oe)if(j>=0&&j<=I.width-Q&&te>=0&&te<=I.height-G){Ge.bindFramebuffer(V.FRAMEBUFFER,Oe);const it=I.textures[ze],st=it.format,Xe=it.type;if(!nt.textureFormatReadable(st))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!nt.textureTypeReadable(Xe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const gt=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,gt),V.bufferData(V.PIXEL_PACK_BUFFER,ve.byteLength,V.STREAM_READ),I.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+ze),V.readPixels(j,te,Q,G,Ke.convert(st),Ke.convert(Xe),0);const Et=k!==null?pe.get(k).__webglFramebuffer:null;Ge.bindFramebuffer(V.FRAMEBUFFER,Et);const kt=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await Tm(V,kt,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,gt),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,ve),V.deleteBuffer(gt),V.deleteSync(kt),ve}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,j=null,te=0){const Q=Math.pow(2,-te),G=Math.floor(I.image.width*Q),ve=Math.floor(I.image.height*Q),Fe=j!==null?j.x:0,ze=j!==null?j.y:0;mt.setTexture2D(I,0),V.copyTexSubImage2D(V.TEXTURE_2D,te,0,0,Fe,ze,G,ve),Ge.unbindTexture()};const Oi=V.createFramebuffer(),ds=V.createFramebuffer();this.copyTextureToTexture=function(I,j,te=null,Q=null,G=0,ve=null){ve===null&&(G!==0?(Ks("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ve=G,G=0):ve=0);let Fe,ze,Oe,it,st,Xe,gt,Et,kt;const zt=I.isCompressedTexture?I.mipmaps[ve]:I.image;if(te!==null)Fe=te.max.x-te.min.x,ze=te.max.y-te.min.y,Oe=te.isBox3?te.max.z-te.min.z:1,it=te.min.x,st=te.min.y,Xe=te.isBox3?te.min.z:0;else{const gn=Math.pow(2,-G);Fe=Math.floor(zt.width*gn),ze=Math.floor(zt.height*gn),I.isDataArrayTexture?Oe=zt.depth:I.isData3DTexture?Oe=Math.floor(zt.depth*gn):Oe=1,it=0,st=0,Xe=0}Q!==null?(gt=Q.x,Et=Q.y,kt=Q.z):(gt=0,Et=0,kt=0);const Nt=Ke.convert(j.format),qe=Ke.convert(j.type);let Xt;j.isData3DTexture?(mt.setTexture3D(j,0),Xt=V.TEXTURE_3D):j.isDataArrayTexture||j.isCompressedArrayTexture?(mt.setTexture2DArray(j,0),Xt=V.TEXTURE_2D_ARRAY):(mt.setTexture2D(j,0),Xt=V.TEXTURE_2D),V.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,j.flipY),V.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),V.pixelStorei(V.UNPACK_ALIGNMENT,j.unpackAlignment);const yt=V.getParameter(V.UNPACK_ROW_LENGTH),mn=V.getParameter(V.UNPACK_IMAGE_HEIGHT),di=V.getParameter(V.UNPACK_SKIP_PIXELS),Rt=V.getParameter(V.UNPACK_SKIP_ROWS),yi=V.getParameter(V.UNPACK_SKIP_IMAGES);V.pixelStorei(V.UNPACK_ROW_LENGTH,zt.width),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,zt.height),V.pixelStorei(V.UNPACK_SKIP_PIXELS,it),V.pixelStorei(V.UNPACK_SKIP_ROWS,st),V.pixelStorei(V.UNPACK_SKIP_IMAGES,Xe);const Kt=I.isDataArrayTexture||I.isData3DTexture,en=j.isDataArrayTexture||j.isData3DTexture;if(I.isDepthTexture){const gn=pe.get(I),Yt=pe.get(j),un=pe.get(gn.__renderTarget),Er=pe.get(Yt.__renderTarget);Ge.bindFramebuffer(V.READ_FRAMEBUFFER,un.__webglFramebuffer),Ge.bindFramebuffer(V.DRAW_FRAMEBUFFER,Er.__webglFramebuffer);for(let Vn=0;Vn<Oe;Vn++)Kt&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,pe.get(I).__webglTexture,G,Xe+Vn),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,pe.get(j).__webglTexture,ve,kt+Vn)),V.blitFramebuffer(it,st,Fe,ze,gt,Et,Fe,ze,V.DEPTH_BUFFER_BIT,V.NEAREST);Ge.bindFramebuffer(V.READ_FRAMEBUFFER,null),Ge.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(G!==0||I.isRenderTargetTexture||pe.has(I)){const gn=pe.get(I),Yt=pe.get(j);Ge.bindFramebuffer(V.READ_FRAMEBUFFER,Oi),Ge.bindFramebuffer(V.DRAW_FRAMEBUFFER,ds);for(let un=0;un<Oe;un++)Kt?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,gn.__webglTexture,G,Xe+un):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,gn.__webglTexture,G),en?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Yt.__webglTexture,ve,kt+un):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Yt.__webglTexture,ve),G!==0?V.blitFramebuffer(it,st,Fe,ze,gt,Et,Fe,ze,V.COLOR_BUFFER_BIT,V.NEAREST):en?V.copyTexSubImage3D(Xt,ve,gt,Et,kt+un,it,st,Fe,ze):V.copyTexSubImage2D(Xt,ve,gt,Et,it,st,Fe,ze);Ge.bindFramebuffer(V.READ_FRAMEBUFFER,null),Ge.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else en?I.isDataTexture||I.isData3DTexture?V.texSubImage3D(Xt,ve,gt,Et,kt,Fe,ze,Oe,Nt,qe,zt.data):j.isCompressedArrayTexture?V.compressedTexSubImage3D(Xt,ve,gt,Et,kt,Fe,ze,Oe,Nt,zt.data):V.texSubImage3D(Xt,ve,gt,Et,kt,Fe,ze,Oe,Nt,qe,zt):I.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,ve,gt,Et,Fe,ze,Nt,qe,zt.data):I.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,ve,gt,Et,zt.width,zt.height,Nt,zt.data):V.texSubImage2D(V.TEXTURE_2D,ve,gt,Et,Fe,ze,Nt,qe,zt);V.pixelStorei(V.UNPACK_ROW_LENGTH,yt),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,mn),V.pixelStorei(V.UNPACK_SKIP_PIXELS,di),V.pixelStorei(V.UNPACK_SKIP_ROWS,Rt),V.pixelStorei(V.UNPACK_SKIP_IMAGES,yi),ve===0&&j.generateMipmaps&&V.generateMipmap(Xt),Ge.unbindTexture()},this.initRenderTarget=function(I){pe.get(I).__webglFramebuffer===void 0&&mt.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?mt.setTextureCube(I,0):I.isData3DTexture?mt.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?mt.setTexture2DArray(I,0):mt.setTexture2D(I,0),Ge.unbindTexture()},this.resetState=function(){L=0,B=0,k=null,Ge.reset(),De.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return gi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=It._getDrawingBufferColorSpace(e),t.unpackColorSpace=It._getUnpackColorSpace()}}function Cx(r,e=!1){const t=r[0].index!==null,n=new Set(Object.keys(r[0].attributes)),i=new Set(Object.keys(r[0].morphAttributes)),s={},o={},a=r[0].morphTargetsRelative,c=new pn;let f=0;for(let h=0;h<r.length;++h){const d=r[h];let p=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const g in d.attributes){if(!n.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;s[g]===void 0&&(s[g]=[]),s[g].push(d.attributes[g]),p++}if(p!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const g in d.morphAttributes){if(!i.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[g]===void 0&&(o[g]=[]),o[g].push(d.morphAttributes[g])}if(e){let g;if(t)g=d.index.count;else if(d.attributes.position!==void 0)g=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(f,g,h),f+=g}}if(t){let h=0;const d=[];for(let p=0;p<r.length;++p){const g=r[p].index;for(let y=0;y<g.count;++y)d.push(g.getX(y)+h);h+=r[p].attributes.position.count}c.setIndex(d)}for(const h in s){const d=oh(s[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,d)}for(const h in o){const d=o[h][0].length;if(d===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let p=0;p<d;++p){const g=[];for(let M=0;M<o[h].length;++M)g.push(o[h][M][p]);const y=oh(g);if(!y)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(y)}}return c}function oh(r){let e,t,n,i=-1,s=0;for(let f=0;f<r.length;++f){const h=r[f];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*t}const o=new e(s),a=new dn(o,t,n);let c=0;for(let f=0;f<r.length;++f){const h=r[f];if(h.isInterleavedBufferAttribute){const d=c/t;for(let p=0,g=h.count;p<g;p++)for(let y=0;y<t;y++){const M=h.getComponent(p,y);a.setComponent(p+d,y,M)}}else o.set(h.array,c);c+=h.count*t}return i!==void 0&&(a.gpuType=i),a}function ah(r,e){if(e===$p)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),r;if(e===Sl||e===Rh){let t=r.getIndex();if(t===null){const o=[],a=r.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);r.setIndex(o),t=r.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),r}const n=t.count-2,i=[];if(e===Sl)for(let o=1;o<=n;o++)i.push(t.getX(0)),i.push(t.getX(o)),i.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(t.getX(o)),i.push(t.getX(o+1)),i.push(t.getX(o+2))):(i.push(t.getX(o+2)),i.push(t.getX(o+1)),i.push(t.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const s=r.clone();return s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),r}const fa=[[-2,-3.8],[2,-3.8],[-4.6,-5.6],[4.6,-5.6],[-4.7,-12.4],[4.7,-12.4]],Jh=[[10,-11],[1,28],[-19,-11],[1,17],[-12,-12],[17,-12],[-3,5],[-4,-32],[1,-16],[-27,-13]],Qh=[[1.4,4.6],[-4,2],[5,1],[3,-1],[-6,3],[11,-19],[-20,-3],[-17,-16],[-23,10],[-24,18],[7,2],[-22,2],[3,23],[15,-29],[29,14],[-11,-31],[11,-30],[-18,3],[7,13],[-19,-22],[-21,-17],[-27,9],[-14,-7],[-20,19],[5,29],[30,-5],[27,8],[24,21],[5,-15],[-26,1],[-23,-12],[-18,14],[13,-2],[7,24],[25,13],[-3,16],[-6,29],[6,-23],[-25,-7],[-10,-17]];function Px(r,e){const t=[];function n(o,a,c,f,h,d=0,p=0,g=0){const y=o.index?o.toNonIndexed():o;y.deleteAttribute("uv"),y.applyMatrix4(new dt().makeRotationFromEuler(new jn(d,p,g))),y.translate(c,f,h);const M=new ot(a),_=new Float32Array(y.attributes.position.count*3);for(let v=0;v<_.length;v+=3)M.toArray(_,v);y.setAttribute("color",new dn(_,3)),t.push(y)}function i(o,a,c,f,h,d){n(new tr(1.16,.085,.24),d,o,a,c,.03,h,f)}function s(o,a,c,f){n(new cu(.34,.115,5,10),3222832,o,a,c,f,.12,.12)}if(r===0){n(new xr(.325,.34,.89,10),10571053,-.18,.44,0,.1,0,.14);for(const o of[-.34,.22,.445])n(new xr(.34,.34,.046,10),4932160,-.18-o*.14,.44+o,o*.1,.1,0,.14);i(.34,.23,.34,-.34,.15,12289354),i(.41,.11,.54,-.12,-.5,7687475)}else if(r===1)s(-.2,.13,.06,Math.PI/2),s(-.14,.38,.12,Math.PI/2+.1),s(.44,.4,-.04,.38),i(-.26,.23,-.39,.32,.13,9594955);else{for(let o=0;o<4;o++)n(new Zs(.23+e()*.12),o%2?8548969:5852228,e()-.5,.14,e()-.5,e(),e());n(new tr(.81,.05,.68),6583410,.14,.39,.16,-.24,-.42,-.32),i(-.17,.38,.27,.39,.74,11434310),i(-.25,.23,-.41,-.33,.1,8405802)}for(let o=0;o<9;o++){const a=o*2.4,c=.55+e()*.7,f=Math.cos(a)*c,h=Math.sin(a)*c;if(o%3===0)for(let d=-1;d<=1;d++)n(new su(.063,.32+e()*.34,3),10253118,f+d*.08,.14,h,.18,a,-d*.52);else{const d=o%2===0;n(new tr(.22,d?.14:.016,.16),d?9719609:14732185,f,d?.07:.036,h,.09,a,.075)}}return Cx(t)}function Ix(r,e,t){let n=871;const i=()=>(n=n*16807%2147483647)/2147483647,s={value:0},o=[],a=[...Qh,...Jh,...fa,[0,6]];function c(d,p){if(a.some(([v,S])=>Math.hypot(v-d,S-p)<1.55)||o.some(v=>Math.hypot(v.x-d,v.z-p)<2.7))return;const g=e.floor(d,p);if(g===null||t(d,p))return;const y=new $t;y.position.set(d,g,p),y.rotation.y=i()*Math.PI*2,y.scale.setScalar(.78+i()*.48),y.updateMatrix();const M=o.length,_=(M%na.phases+1)/na.phases;o.push({x:d,z:p,matrix:y.matrix,kind:M%3,threshold:_})}for(const[d,p]of[[-1.6,3.4],[3.5,3.5],[.28,.4],[-4.5,-.6],[6,-2.6],[-6,5.7],[8,4.5],[-9,-2]])c(d,p);for(let d=0;d<460&&o.length<72;d++)c(i()*63-31.5,i()*63-31.5);const f=new Js({vertexColors:!0,flatShading:!0}),h=[0,1,2].map(d=>{const p=new nu(Px(d,i),f,o.length);return p.castShadow=p.receiveShadow=!0,r.add(p),p});return{greenery:s,update(d,p){s.value=d;for(const g of h)g.count=0;for(const{x:g,z:y,threshold:M,kind:_,matrix:v}of o){if(d>=M||p.some(w=>Math.hypot(g-w.x,y-w.z)<1.65))continue;const S=h[_];S.setMatrixAt(S.count++,v)}for(const g of h)g.visible=g.count>0,g.instanceMatrix.needsUpdate=!0,g.visible&&g.computeBoundingSphere()}}}const ed="regreen.mobileControls";function Dx(r){var e,t;return((e=r.userAgentData)==null?void 0:e.mobile)===!0||/Android|iPhone|iPad|iPod|Mobile/i.test(r.userAgent)||r.platform==="MacIntel"&&r.maxTouchPoints>1||r.maxTouchPoints>0&&((t=globalThis.matchMedia)==null?void 0:t.call(globalThis,"(pointer: coarse) and (hover: none)").matches)===!0}let Us=typeof navigator<"u"&&Dx(navigator);try{if(typeof window<"u"){const r=localStorage.getItem(ed);r!==null&&(Us=r==="true")}}catch{}const ci={get enabled(){return Us},set enabled(r){Us=r;try{localStorage.setItem(ed,String(Us))}catch{}document.body.classList.toggle("mobile",Us)}},Lx={plant:'<path d="M12 20v-5C12 9 8 6 3 6c0 6 3 9 9 9Zm0-3v-6c0-5 4-8 10-8 0 6-3 10-10 10M5 21h14"/>',explore:'<circle cx="12" cy="12" r="9.5"/><path d="m16.4 7.6-2.6 6.2-6.2 2.6 2.6-6.2Z"/>',first:'<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3.3"/>',third:'<path d="M2 8V4h4m12 0h4v4M2 16v4h4m12 0h4v-4M6.5 18c0-5.4 11-5.4 11 0"/><circle cx="12" cy="9" r="3"/>',jump:'<path d="M12 16V3m-6 6 6-6 6 6M5 21h14"/>',sprint:'<circle cx="16.8" cy="3.7" r="2.2" fill="currentColor" stroke="none"/><path d="m7.8 9 2.6-2.7 4.4 1-3.4 5.6 4.8 2.4-1.5 6M14.8 7.3l2.7 4.2h4.1M11.4 13l-3 4.5-5 1.6M2 7h3m-4 4h4m-2 3.5h2"/>'};function pu(r){return`<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${Lx[r]}</svg>`}function Jo(r,e,t){r.innerHTML=pu(e),r.setAttribute("aria-label",t),r.title=t}const ha=[["perspective","View perspective","third"],["bobbing","Camera bobbing",!0],["resolution","Resolution scale",100,50,100,5],["shadows","Dynamic shadows",!0],["detail","Procedural texture strength",45,0,100,5],["normalStrength","Normal map strength",65,0,100,5],["parallax","Parallax depth",65,0,100,5],["hour","Solar time",6.75,0,23.75,.25],["cycle","Run day cycle",!1],["sun","Sunlight",100,0,160,5],["moon","Moonlight",15,0,100,5],["sky","Atmospheric scattering",!0],["haze","Aerosol density",100,0,200,5],["multiple","Multiple scattering",!0],["fog","Height fog density",40,0,100,5],["falloff","Fog height falloff",25,0,100,5],["ao","Ambient occlusion",55,0,100,5],["gi","Global illumination",50,0,100,5],["samples","Lighting samples",12,4,24,4],["clouds","Cloud coverage",18,0,100,1],["cloudSteps","Cloud ray steps",48,24,80,8],["wind","Cloud speed",20,0,100,5],["reflections","Planar reflections",!0],["absorption","Water absorption",80,0,200,5],["ripples","Water ripples",35,0,100,5],["autoExposure","Auto exposure",!0],["bloom","Bloom",20,0,100,5],["lensFlare","Lens flare",40,0,100,5],["exposure","ACES Filmic exposure",100,50,150,5],["grading","Color grading",!0],["warmth","Temperature",6,-50,50,1],["tint","Tint",0,-50,50,1],["gradeContrast","Contrast",106,50,150,1],["gradeSaturation","Saturation",108,0,160,1]],Bs=Object.fromEntries(ha.map(([r,,e])=>[r,e])),Zt={...Bs};try{const r=typeof window>"u"?null:JSON.parse(localStorage.getItem("regreen.graphics"));for(const e of Object.keys(Bs))Zt[e]=(r==null?void 0:r[e])??Bs[e];r&&!("cloudSteps"in r)&&(Zt.clouds=Bs.clouds)}catch{}function td(){Zt.perspective=Zt.perspective==="first"?"third":"first",Dl()}const nd=new Set;function mu(r){nd.add(r)}function Dl(r=!1){for(const e of nd)e();try{r?localStorage.removeItem("regreen.graphics"):localStorage.setItem("regreen.graphics",JSON.stringify(Zt))}catch{}}function Ux({canvas:r,view:e,player:t,shop:n,cleanup:i,garden:s,paused:o}){document.body.classList.toggle("mobile",ci.enabled);const a=document.createElement("div");a.id="touchPad",a.innerHTML=`
    <div id="stick" aria-label="Move"><i></i></div>
    <button id="touchView"></button>
    <button id="touchJump"></button>
    <button id="touchSprint" aria-pressed="false"></button>
    <div id="touchActions">
      <button id="touchCollect" hidden>Pick up</button>
      <button id="touchShop" hidden>Shop</button>
    </div>`,document.body.append(a);const c=O=>a.querySelector("#"+O),f=c("stick"),h=f.firstElementChild,d=new ht,p=c("touchSprint"),g=c("touchJump");Jo(g,"jump","Jump"),Jo(p,"sprint","Toggle sprint");function y(){const O=Zt.perspective==="first";Jo(c("touchView"),O?"third":"first",O?"Switch to third person":"Switch to first person")}mu(y),y();let M=!1;function _(O){O!==M&&(M=O,p.setAttribute("aria-pressed",String(O)))}let v=null,S=null,w,E,D,L;function B(){d.set(0,0),h.style.transform="",v=null}function k(O){if(O.pointerId!==v)return;const X=f.getBoundingClientRect(),Y=X.width*.32;d.set(O.clientX-X.left-X.width/2,O.clientY-X.top-X.height/2).divideScalar(Y).clampLength(0,1),d.length()<.1&&d.set(0,0),h.style.transform="translate("+d.x*Y+"px,"+d.y*Y+"px)"}f.onpointerdown=O=>{v!==null||o()||(v=O.pointerId,f.setPointerCapture(v),k(O))},f.onpointermove=k,f.onlostpointercapture=f.onpointercancel=f.onpointerup=O=>{v===O.pointerId&&B()},r.addEventListener("pointerdown",O=>{O.button!==0||S!==null||o()||!ci.enabled&&!s.active||(L=s.active,D=!1,S=O.pointerId,w=O.clientX,E=O.clientY,r.setPointerCapture(S))}),r.addEventListener("pointermove",O=>{if(O.pointerId!==S||o()||L!==s.active)return;const X=O.clientX-w,Y=O.clientY-E;if(L&&!D&&Math.hypot(X,Y)<6)return;D=!0;const ee=O.pointerType==="touch"?1.5:1;e.look(X*ee,Y*ee),w=O.clientX,E=O.clientY}),r.addEventListener("pointerup",O=>{O.pointerId===S&&(S=null,L&&!D&&!o()&&s.select(O.clientX,O.clientY))}),r.addEventListener("lostpointercapture",O=>{O.pointerId===S&&(S=null)});function P(){S=null,_(!1),B()}window.addEventListener("blur",P),document.addEventListener("visibilitychange",P),document.addEventListener("pointerdown",O=>{if(v===null||O.pointerType!=="touch"||O.isPrimary||o())return;const X=O.target.closest("#mode, #plotAction, #bar .slot");X&&(O.preventDefault(),X.click())});function A(O,X){O.onpointerdown=Y=>{Y.button===0&&!o()&&X()},O.onclick=Y=>{Y.detail===0&&!o()&&X()}}return A(g,()=>t.jump()),A(p,()=>_(!M)),c("touchView").onclick=td,c("touchCollect").onclick=()=>i.collect(),c("touchShop").onclick=()=>n.openNearby(),{axis:d,cancel:P,get sprinting(){return M},update(){ci.enabled&&(c("touchCollect").hidden=s.active||!i.nearby(),c("touchShop").hidden=s.active||!n.near)}}}function Nx(r){const e=r.geometry,{index:t,attributes:{position:n}}=e,i=new Map,s=8,o=[new H,new H,new H];for(let h=0;h<t.count;h+=3){let d=0,p=0;for(let M=0;M<3;M++){const _=o[M].fromBufferAttribute(n,t.getX(h+M)).applyMatrix4(r.matrixWorld);d+=_.x,p+=_.z}const g=Math.floor(d/(3*s))+","+Math.floor(p/(3*s));i.has(g)||i.set(g,{indices:[],box:new In});const y=i.get(g);for(let M=0;M<3;M++)y.box.expandByPoint(o[M]),y.indices.push(t.getX(h+M))}t.setUsage(am);let a=t.count,c=0,f=0;return r.onBeforeRender=(h,d,p)=>{p.userData.reflection?e.setDrawRange(c,f-c):e.setDrawRange(0,a)},r.onAfterRender=()=>e.setDrawRange(0,t.count),(h,d)=>{let p=!1;for(const y of i.values()){const M=h.intersectsBox(y.box),_=d==null?void 0:d.intersectsBox(y.box),v=M?_?1:0:_?2:3;v!==y.group&&(p=!0),y.group=v}if(!p)return;let g=0;for(let y=0;y<4;y++){for(const M of i.values())M.group===y&&(t.array.set(M.indices,g),g+=M.indices.length);y===0&&(c=g),y===1&&(a=g),y===2&&(f=g)}t.needsUpdate=!0}}function Fx(r,e){const t=new ns,n=new dt,i=["Island_Terrain","Village_Vegetation"].map(s=>Nx(r.getObjectByName(s)));return(s,o)=>{n.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),t.setFromProjectionMatrix(n);for(const a of i)a(t,o);e.update(s,t)}}const Ll=[96,24,96],[Ul,id,Ox]=Ll,Bx=Ul*id,Qo=[-48,-4,-48];function kx(r){const e=new Map,t=new H,n=new H,i=new H,s=new H,o=new ot,a=new ot;r.traverse(c=>{if(!c.isMesh||c.name.includes("Water"))return;const{index:f,attributes:{position:h,color:d}}=c.geometry;for(let p=0;p<f.count;p+=3){if(t.fromBufferAttribute(h,f.getX(p)).applyMatrix4(c.matrixWorld),n.fromBufferAttribute(h,f.getX(p+1)).applyMatrix4(c.matrixWorld),i.fromBufferAttribute(h,f.getX(p+2)).applyMatrix4(c.matrixWorld),Math.max(t.y,n.y,i.y)<-2)continue;if(o.copy(c.material.color),d){o.setRGB(0,0,0);for(let y=0;y<3;y++)o.add(a.fromBufferAttribute(d,f.getX(p+y)));o.multiplyScalar(1/3).multiply(c.material.color)}const g=Math.ceil(1.6*Math.max(t.distanceTo(n),t.distanceTo(i),n.distanceTo(i)));if(n.sub(t),i.sub(t),s.crossVectors(n,i).normalize(),!(!g||!s.lengthSq()))for(let y=0;y<=g;y++)for(let M=0;M<=g-y;M++){const _=Math.floor(t.x+(n.x*y+i.x*M)/g)-Qo[0],v=Math.floor(t.y+(n.y*y+i.y*M)/g)-Qo[1],S=Math.floor(t.z+(n.z*y+i.z*M)/g)-Qo[2];if(_<1||_>=Ul-1||v<1||v>=id-1||S<1||S>=Ox-1)continue;const w=_+Ul*v+Bx*S;e.has(w)||e.set(w,{id:w,x:_,y:v,z:S,r:0,g:0,b:0,nx:0,ny:0,nz:0,samples:0});const E=e.get(w);E.samples++,E.r+=o.r,E.g+=o.g,E.b+=o.b,E.nx+=s.x,E.ny+=s.y,E.nz+=s.z}}});for(const c of e.values()){c.r/=c.samples,c.g/=c.samples,c.b/=c.samples;const f=Math.hypot(c.nx,c.ny,c.nz)||1;c.nx/=f,c.ny/=f,c.nz/=f}return[...e.values()]}function zx(r){const e=new Jl(new Uint8Array(Ll.reduce((t,n)=>t*n,4)),...Ll);return e.minFilter=e.magFilter=cn,e.needsUpdate=!0,r.bounceVolume={value:e},r.gridOrigin={value:new H(...Qo)},e}function Vx(r,e){const t=new Set;r.traverse(n=>{n.isMesh&&n.material.isMeshLambertMaterial&&!n.name.includes("Water")&&t.add(n.material)});for(const n of t){const i=n.onBeforeCompile,s=n.customProgramCacheKey();n.customProgramCacheKey=()=>s+"-bounce",n.onBeforeCompile=(o,a)=>{i.call(n,o,a);for(const c of["gi","gridOrigin","bounceVolume"])o.uniforms[c]=e[c];o.fragmentShader=`uniform highp sampler3D bounceVolume;
        uniform vec3 gridOrigin;
        uniform float gi;
      `+o.fragmentShader.replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
        if(gi>0.){
          vec3 probe=cameraPosition+(vec4(normal*.95-vViewPosition,0.)*viewMatrix).xyz;
          vec3 uvw=(probe-gridOrigin)/vec3(textureSize(bounceVolume,0));
          vec3 indirectFlux=texture(bounceVolume,uvw).rgb*2.;
          reflectedLight.indirectDiffuse+=diffuseColor.rgb*indirectFlux*indirectFlux*(gi*.02*RECIPROCAL_PI);
        }`)}}}const ch=128,lh=48;function Hx(r){const e=new Tg(16777215,16777215,1),t=new Rl,n=new Rl;r.add(e,t,n);for(const i of[t,n])i.shadow.mapSize.set(2048,2048),Object.assign(i.shadow.camera,{left:-44,right:44,top:44,bottom:-44,near:.2,far:150}),i.shadow.normalBias=.035,i.shadow.bias=-15e-5,i.shadow.camera.updateProjectionMatrix();return{ambient:e,sun:t,moon:n}}function Gx(r,e,t,n){const{ambient:i,sun:s,moon:o}=r,a=new Uint16Array(ch*lh*4),c=new Ys(a,ch,lh,kn,Mr);c.wrapS=Ui,c.minFilter=c.magFilter=cn,e.skyMap={value:c},e.skyIrradiance={value:i.color};for(const A of["sunDir","moonDir","sunGround","moonGround","sunCloud","moonCloud"])e[A]={value:new H};const f=new Worker(new URL(""+new URL("sky.worker-Brxy01iv.js",import.meta.url).href,import.meta.url),{type:"module"}),h=zx(e);f.postMessage({cells:kx(n)});let d=!1,p=null,g="",y=t.hour,M=y,_,v;const S=new Promise((A,O)=>{_=A,v=O});f.onerror=A=>v(new Error(A.message));let w=1;function E({lights:A,diffuse:O,pixels:X,bounce:Y}){Y&&(h.image.data=Y,h.needsUpdate=!0);for(let ae=0;ae<a.length;ae++)a[ae]=Hm.toHalfFloat(X[ae]);c.needsUpdate=!0,i.color.fromArray(O),i.groundColor.copy(i.color);for(const[ae,se]of[s,o].entries()){const{dir:Me,ground:ie,cloud:we}=A[ae],Ne=ae===0?"sun":"moon";e[Ne+"Dir"].value.copy(Me),e[Ne+"Cloud"].value.fromArray(we),e[Ne+"Ground"].value.fromArray(ie),se.position.copy(Me).multiplyScalar(72),se.color.fromArray(ie),i.groundColor.add(se.color.clone().multiplyScalar(Math.max(0,Me.y)))}const ee=i.groundColor.g;w=Math.min(80,Math.pow(Math.max(.001,Math.min(1,ee)),-.8))*Math.pow(Math.max(1,ee/1.9),-.4),i.groundColor.multiplyScalar(.18),D()}function D(){const A=s.color.g>o.color.g;s.castShadow=t.shadows&&A,o.castShadow=t.shadows&&!A}function L(){!p||d||(d=!0,f.postMessage(p),p=null)}f.onmessage=({data:A})=>{d=!1,E(A),_(),L()};function B(){const{sun:A,moon:O,haze:X,sky:Y,multiple:ee}=t,ae=t.gi>0,se=[y,A,O,X,Y,ee,ae].join("/");g!==se&&(g=se,p={hour:y,config:{sun:A,moon:O,haze:X,sky:Y,multiple:ee,indirect:ae}},L())}function k(){(!t.cycle||M!==t.hour)&&(y=t.hour),M=t.hour,D(),B()}k();let P=0;return{ready:S,refresh:k,get exposure(){return w},tick(A){t.cycle&&(P+=A,P>=1&&(y=(y+P/60)%24,P=0,B()))}}}function Wx(){const r=new Qm,e=new bn(52,1,.05,100),t=new Rx({antialias:!0});return document.body.append(t.domElement),t.shadowMap.enabled=!0,t.shadowMap.type=vh,{scene:r,camera:e,renderer:t,lighting:Hx(r)}}const Xx=new xa(-1,1,1,-1,0,1);class Kx extends pn{constructor(){super(),this.setAttribute("position",new qt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new qt([0,2,0,0,2,0],2))}}const jx=new Kx;class ba{constructor(e){this._mesh=new Sn(jx,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Xx)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}var qx=`uniform sampler2D sceneColor,lastReading;\r
uniform vec2 size,sunUV;\r
uniform float delta,baseline,exposure,sunRadius;\r
uniform bool autoExposure,firstFrame;

float meterScene(){\r
  float total=0.,weights=0.;\r
  for(int y=0;y<10;y++)for(int x=0;x<16;x++){\r
    vec2 uv=(vec2(float(x),float(y))+.5)/vec2(16.,10.);\r
    vec2 p=uv-.5;\r
    float w=1./(1.+8.*dot(p,p));\r
    vec3 c=texture2D(sceneColor,uv).rgb;\r
    float luminance=dot(c,vec3(.2126,.7152,.0722))*baseline;\r
    total+=w*log2(clamp(luminance,.003,4.));\r
    weights+=w;\r
  }\r
  float compensation=clamp((log2(.14)-total/weights)*.70,-1.5,1.5);\r
  return log2(baseline)+compensation;\r
}

float sunVisibility(){\r
  vec2 edge=min(sunUV,1.-sunUV);\r
  if(min(edge.x,edge.y)<=0.)return 0.;\r
  vec2 radius=sunRadius*vec2(size.y/size.x,1.);\r
  float visible=0.;\r
  for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){\r
    visible+=texture2D(sceneColor,sunUV+vec2(float(x),float(y))*radius*.55).a;\r
  }\r
  return visible/9.*smoothstep(0.,.05,min(edge.x,edge.y));\r
}

void main(){\r
  float stops=0.;\r
  if(autoExposure){\r
    stops=meterScene();\r
    if(!firstFrame){\r
      vec4 prior=texture2D(lastReading,vec2(.5));\r
      float old=(prior.r+prior.a/255.)*16.-6.;\r
      float rate=stops<old?3.5:1.5;\r
      stops=mix(old,stops,1.-exp(-rate*delta));\r
    }\r
  }\r
  
  float total=stops+log2(exposure*.01);\r
  
  float encoded=(stops+6.)/16.*255.;\r
  gl_FragColor=vec4(floor(encoded)/255.,sunVisibility(),(total+6.)/16.,fract(encoded));\r
}`,Yx=`varying vec2 screenUV;
uniform sampler2D source,meter;
uniform bool extract;

void main(){
  vec2 d=vec2(.85)/vec2(textureSize(source,0));
  vec3 color=texture2D(source,screenUV).rgb*.5;
  color+=.125*(texture2D(source,screenUV+d).rgb+texture2D(source,screenUV-d).rgb
    +texture2D(source,screenUV+vec2(d.x,-d.y)).rgb+texture2D(source,screenUV+vec2(-d.x,d.y)).rgb);
  if(extract){
    color*=exp2(texture2D(meter,vec2(.5)).b*16.-6.);
    float peak=max(color.r,max(color.g,color.b));
    color*=smoothstep(.65,1.4,peak)*max(0.,peak-.55)/max(.001,peak);
  }
  gl_FragColor=vec4(color,1.);
}`,$x=`varying vec2 screenUV;\r
uniform sampler2D sceneColor,meter,fine,mediumGlow,wide,halo;\r
uniform float bloom,lensFlare;\r
uniform vec2 sunUV,size;\r
uniform vec3 sunGround;\r
uniform bool grading;\r
uniform float warmth,tint,gradeContrast,gradeSaturation;\r
void outputColor(vec3 color){
  
  if(grading){
    vec3 balance=vec3(warmth+tint*.5,-tint,-warmth+tint*.5);
    color*=exp2(balance*.01);
  }
  gl_FragColor=vec4(max(color,vec3(0.)),1.);
  #include <tonemapping_fragment>
  if(grading){
    vec3 rgb=gl_FragColor.rgb;
    float luma=dot(rgb,vec3(.2126,.7152,.0722));
    rgb=mix(vec3(luma),rgb,gradeSaturation*.01);
    
    rgb+=(gradeContrast*.01-1.)*(rgb-.18)*(1.-rgb)*rgb/(rgb+.04);
    gl_FragColor.rgb=clamp(rgb,0.,1.);
  }
  #include <colorspace_fragment>
}

float ghost(vec2 p,float radius){\r
  float r=length(p)/radius;\r
  return (1.-smoothstep(.75,1.,r))*(.3+.7*r*r);\r
}

vec3 flare(float visibility){\r
  vec2 aspect=vec2(size.x/size.y,1.);\r
  vec2 p=(screenUV-.5)*aspect,axis=(sunUV-.5)*aspect;\r
  vec2 v=p-axis;\r
  float r=length(v);\r
  vec3 light=sunGround*.12;\r
  
  float streak=exp(-abs(v.y)*370.-abs(v.x)*15.);\r
  float glow=.20/(1.+350.*r*r)+1.5*exp(-r*56.)+.45*streak;\r
  vec3 ghosts=vec3(.16,.31,.36)*ghost(p+.33*axis,.032)\r
    +vec3(.25,.14,.07)*ghost(p+.72*axis,.075)\r
    +vec3(.08,.13,.19)*ghost(p+1.14*axis,.115)\r
    +vec3(.26,.18,.09)*ghost(p-.56*axis,.018);\r
  return visibility*lensFlare*.01*(light*glow+.65*ghosts*min(1.,light.r));\r
}

void main(){\r
  vec3 reading=texture2D(meter,vec2(.5)).rgb;\r
  float scale=exp2(reading.b*16.-6.);\r
  vec3 color=texture2D(sceneColor,screenUV).rgb*scale;\r
  if(bloom>0.){\r
    vec3 glow=.24*texture2D(fine,screenUV).rgb+.26*texture2D(mediumGlow,screenUV).rgb\r
      +.28*texture2D(wide,screenUV).rgb+.22*texture2D(halo,screenUV).rgb;\r
    color+=glow*bloom*.01;\r
  }\r
  if(reading.g>0. && lensFlare>0.)color+=flare(reading.g)*scale;\r
  outputColor(color);\r
}`;function Uc(r,e){return new ba(new qn({uniforms:e,fragmentShader:r,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 screenUV;void main(){screenUV=uv;gl_Position=vec4(position.xy,0.,1.);}"}))}function Zx(r,e,t){const n=()=>new ui(1,1,{type:t,depthBuffer:!1}),i=n(),s=Array.from({length:5},n);let o=n(),a=n(),c=!1;const f={value:new ht},h=new H,d={value:i.texture},p={value:null},{size:g,exposure:y,autoExposure:M,bloom:_,lensFlare:v,sunGround:S}=e,w=Uc(qx,{sceneColor:d,autoExposure:M,exposure:y,size:g,sunUV:f,lastReading:{value:null},baseline:{value:1},delta:{value:0},firstFrame:{value:!0},sunRadius:{value:0}}),E=Uc(Yx,{meter:p,source:{value:null},extract:{value:!0}}),D=Uc($x,{sceneColor:d,meter:p,bloom:_,lensFlare:v,sunUV:f,sunGround:S,size:g,fine:{value:s[1].texture},mediumGlow:{value:s[2].texture},wide:{value:s[3].texture},halo:{value:s[4].texture},...Object.fromEntries(["grading","warmth","tint","gradeContrast","gradeSaturation"].map(k=>[k,e[k]]))});function L(){const{x:k,y:P}=g.value;i.setSize(k,P),s.forEach((A,O)=>{const X=2**(O+1);A.setSize(Math.ceil(k/X),Math.ceil(P/X))})}function B(k,P,A){const O=w.material.uniforms;O.firstFrame.value=!c,O.delta.value=Math.min(P,.5),O.baseline.value=A.exposure,O.lastReading.value=o.texture,O.sunRadius.value=.00465*r.projectionMatrix.elements[5]*.5,h.copy(e.sunDir.value).transformDirection(r.matrixWorldInverse),f.value.set(-1,-1),e.sky.value&&e.sunDir.value.y>0&&h.z<0&&v.value>0&&(h.applyMatrix4(r.projectionMatrix),f.value.set(h.x*.5+.5,h.y*.5+.5)),k.setRenderTarget(a),w.render(k),p.value=a.texture,c=!0;const X=o;if(o=a,a=X,_.value>0){let Y=i;for(const ee of s)E.material.uniforms.source.value=Y.texture,E.material.uniforms.extract.value=Y===i,k.setRenderTarget(ee),E.render(k),Y=ee}k.setRenderTarget(null),D.render(k)}return{scene:i,finish:B,resize:L}}var Jx=`varying vec2 groundUV;
uniform vec3 sunDir,moonDir,sunGround,moonGround;
uniform bool shadows;
uniform highp sampler3D cloudVolume;\r
uniform vec2 drift;\r
uniform float clouds;\r
const float baseKm=1.25;\r
const float topKm=6.25;

float cloudDensity(vec3 p,float lod){\r
  if(p.y<=baseKm || p.y>=topKm || clouds<=0.)return 0.;\r
  
  float spacing=11.*sqrt(18./max(1.,clouds));\r
  vec2 tile=(p.xz-drift)/spacing+vec2(.84,.95);\r
  vec2 cell=floor(tile);\r
  vec2 hash=fract(sin(vec2(dot(cell,vec2(23.3,91.7)),dot(cell,vec2(87.1,37.7))))*4375.1);\r
  vec2 local=fract(tile)-.5;\r
  local-=(hash-.5)*.16;\r
  float angle=hash.x*6.283185;\r
  local=mat2(cos(angle),sin(angle),-sin(angle),cos(angle))*local;\r
  vec2 uv=local*spacing/(9.*(.78+.26*hash.y))+.5;\r
  float v=(p.y-baseKm)/((topKm-baseKm)*(.60+.40*hash.x));\r
  if(v>1. || any(greaterThan(abs(uv-.5),vec2(.5))))return 0.;\r
  float fade=1.-smoothstep(.42,.5,max(abs(fract(tile).x-.5),abs(fract(tile).y-.5)));\r
  return smoothstep(0.,.065,v)*fade*textureLod(cloudVolume,vec3(uv.x,v,uv.y),lod).r;\r
}

float cloudDensity(vec3 p){return cloudDensity(p,0.);}

float cloudSunlight(vec3 p,vec3 light){\r
  if(light.y<=0.)return 0.;\r
  float depth=0.,start=0.;\r
  for(int i=0;i<7;i++){\r
    float stepSize=.12*exp2(float(i)*.54);\r
    depth+=cloudDensity(p+light*(start+stepSize*.5))*stepSize;\r
    start+=stepSize;\r
  }\r
  return exp(-depth*3.8);\r
}

float transmission(vec3 origin,vec3 light){
  if(light.y<=.035 || clouds<=0.)return 1.;
  float start=baseKm/light.y;
  float stepSize=(min(topKm/light.y,36.)-start)/64.;
  float depth=0.;
  for(int i=0;i<64;i++){
    vec3 p=origin+light*(start+(float(i)+.5)*stepSize);
    depth+=cloudDensity(p)*stepSize;
  }
  return exp(-5.*depth);
}

void main(){
  vec3 origin=vec3(groundUV.x-.5,0.,groundUV.y-.5)*.1;
  vec3 total=sunGround+moonGround;
  vec3 passed=sunGround*transmission(origin,sunDir)+moonGround*transmission(origin,moonDir);
  gl_FragColor=vec4(shadows?(passed+.00001)/(total+.00001):vec3(1.),1.);
}`;function Qx(){const t=new Uint8Array(516096);let n=731;function i(){return n=n*16807%2147483647,n/2147483647}const s=Float32Array.from({length:32**3},i),o=(d,p,g)=>s[(d&31)+32*(p&31)+1024*(g&31)];function a(d,p,g){const y=Math.floor(d),M=Math.floor(p),_=Math.floor(g),v=d-y,S=p-M,w=g-_,E=v*v*(3-2*v),D=S*S*(3-2*S),L=w*w*(3-2*w),B=((1-E)*o(y,M,_)+E*o(y+1,M,_))*(1-D)+((1-E)*o(y,M+1,_)+E*o(y+1,M+1,_))*D,k=((1-E)*o(y,M,_+1)+E*o(y+1,M,_+1))*(1-D)+((1-E)*o(y,M+1,_+1)+E*o(y+1,M+1,_+1))*D;return B+(k-B)*L}const c=[[0,1.6,0,1.65],[.38,2.6,-.25,1.33],[-1,2,.18,1.19]];for(let d=0;d<44;d++){const p=i()*Math.PI*2,g=i()*2.6,y=.4+i()*(3.1-g);c.push([Math.cos(p)*g,y,Math.sin(p)*g,.48+i()*.75])}let f=0;for(let d=0;d<96;d++)for(let p=0;p<56;p++)for(let g=0;g<96;g++){const y=((g+.5)/96-.5)*9,M=(p+.5)/56*5,_=((d+.5)/96-.5)*9;let v=-2;for(const S of c){const w=y-S[0],E=M-S[1],D=_-S[2];v=Math.max(v,S[3]-Math.sqrt(w*w+E*E+D*D))}if(v>-.65){let S=0;for(let D=1;D<=16;D*=2)S+=(a((y+6)*D,M*D,(_+6)*D)-.5)/D;const w=(v+S*.82+.08)*2.8,E=Math.min(M*4,(5-M)*3,(4.5-Math.max(Math.abs(y),Math.abs(_)))*3);t[f]=255*Math.max(0,Math.min(1,w,E))}f++}const h=new Jl(t,96,56,96);return h.format=ga,h.generateMipmaps=!0,h.minFilter=Kn,h.magFilter=cn,h.needsUpdate=!0,h}function eM(r){r.cloudVolume={value:Qx()},r.drift={value:new ht};const e=new ui(16,16,{depthBuffer:!1}),t=new ba(new qn({uniforms:r,fragmentShader:Jx,vertexShader:"varying vec2 groundUV;void main(){groundUV=uv;gl_Position=vec4(position.xy,0.,1.);}",depthTest:!1,depthWrite:!1}));return r.cloudShadow={value:e.texture},{tick(n,i,s){const o=i*s*55e-5;r.drift.value.x+=o,r.drift.value.y+=o*.32,n.setRenderTarget(e),t.render(n)}}}function tM(r,e,t){const n=r.getWorldDirection(new H);n.y*=-1,e.position.copy(r.position),e.position.y=2*t-r.position.y,e.lookAt(n.add(e.position)),e.updateMatrixWorld();const i=new Yi(new H(0,1,0),-t).applyMatrix4(e.matrixWorldInverse),s=new Dt(...i.normal.toArray(),i.constant),o=new Dt(Math.sign(s.x),Math.sign(s.y),1,1).applyMatrix4(r.projectionMatrixInverse),a=s.dot(o);if(a<=1e-4)return!1;s.multiplyScalar(2/a);const c=e.projectionMatrix.copy(r.projectionMatrix).elements;return c[2]=s.x,c[6]=s.y,c[10]=s.z+1,c[14]=s.w,e.projectionMatrixInverse.copy(e.projectionMatrix).invert(),!0}function nM(r,e,t,n,i){const s=new bn;s.layers.enable(2),s.userData.reflection=!0;const o=new In().setFromObject(r,!0).max.y,a=new ui(1,1,{type:t.texture.type}),c=new dt,f=new ns,{attributes:{position:h},index:d}=r.geometry,p=[],g=new H;for(let v=0;v<d.count;v+=6){const S=new In;for(let w=v;w<Math.min(v+6,d.count);w++)S.expandByPoint(g.fromBufferAttribute(h,d.getX(w)).applyMatrix4(r.matrixWorld));p.push(S)}i.mirrorMap={value:a.texture},i.mirrorMatrix={value:c},i.hasReflection={value:!1};const y=new ns;function M(){if(!(!n.reflections.value||e.position.y<=o)&&(f.setFromProjectionMatrix(c.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse)),!(!p.some(v=>f.intersectsBox(v))||!tM(e,s,o))))return c.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),y.setFromProjectionMatrix(c)}function _(v,S){const w=Math.min(.5,768/Math.max(t.width,t.height));a.setSize(Math.ceil(t.width*w),Math.ceil(t.height*w));const E=v.shadowMap.autoUpdate,D=v.getClearAlpha();try{v.shadowMap.autoUpdate=!1,v.setClearAlpha(0),v.setRenderTarget(a),v.render(S,s),i.hasReflection.value=!0}finally{v.shadowMap.autoUpdate=E,v.setClearAlpha(D)}}return{prepare:M,render:_}}var iM=`varying vec2 coord;
      uniform sampler2D source,sourceDepth;
      void main(){
        gl_FragColor=texture2D(source,coord);
        gl_FragDepth=texture2D(sourceDepth,coord).r;
      }`,rM=`#include <begin_vertex>
waterPos=(modelMatrix*vec4(position,1.)).xyz;`,sM=`varying vec3 waterPos;\r
uniform sampler2D bed,bedDepth,waves,cloudShadow;\r
uniform vec2 clipPlanes;\r
uniform float flow,absorption,ripples,cascade;\r
float linearDepth(float z){\r
  return clipPlanes.x*clipPlanes.y/mix(clipPlanes.y,clipPlanes.x,z);\r
}\r
uniform sampler2D mirrorMap;
uniform mat4 mirrorMatrix;
uniform bool hasReflection,sky;
uniform vec3 sunDir,moonDir;
uniform vec2 size;
uniform sampler2D skyMap;
uniform vec3 sunGround,moonGround,skyIrradiance;

vec3 skyRadiance(vec3 ray){
  float azimuth=atan(ray.x,-ray.z)/6.2831853;
  float rows=float(textureSize(skyMap,0).y);
  float v=(sqrt(clamp(ray.y,0.,1.))*(rows-1.)+.5)/rows;
  if(!sky)return skyIrradiance/3.14159265;
  return texture2D(skyMap,vec2(azimuth,v)).rgb;
}
vec3 skyColor(vec3 ray){
  vec3 color=skyRadiance(ray);
  if(sky && ray.y>0.){
    float pixel=1./size.y;
    color+=sunGround*24.*(1.-smoothstep(.00465-pixel,.00465+pixel,length(ray-sunDir)));
    color+=moonGround*9.*(1.-smoothstep(.0045-pixel,.0045+pixel,length(ray-moonDir)));
  }
  return color;
}`,oM=`#include <normal_fragment_maps>
vec2 st=mix(waterPos.xz,vec2(waterPos.z+waterPos.x,waterPos.y*.35),cascade);
vec2 drift=mix(vec2(flow,.3*flow),vec2(0.,flow*3.),cascade);
vec2 slope=texture2D(waves,st*.093+drift).rg+texture2D(waves,st.yx*.144-drift*.63).gr-vec2(.94,.98);
vec2 wavePhase=vec2(dot(st,vec2(1.6,4.3))+flow*61.,dot(st,vec2(-3.,1.7))-flow*49.);
slope+=.16*sin(wavePhase+2.*slope)+.065*sin(2.87*wavePhase.yx+flow*90.);
slope*=ripples*.005;
normal=normalize(normal+mat3(viewMatrix)*vec3(slope.x,0.,slope.y));`,aM=`vec2 coord=gl_FragCoord.xy/vec2(textureSize(bedDepth,0));
float behind=linearDepth(texture2D(bedDepth,coord).r);
float thickness=clamp((behind-vViewPosition.z)*length(vViewPosition)/max(vViewPosition.z,.001),0.,12.);
thickness=mix(thickness,min(thickness,.45),cascade);
vec2 offset=normal.xy*.028*min(thickness,1.);
vec2 refracted=coord+offset;
if(linearDepth(texture2D(bedDepth,refracted).r)<=vViewPosition.z)refracted=coord;
vec3 transmissionRGB=exp(-vec3(1.45,.48,.30)*thickness*absorption*.01);
outgoingLight=mix(outgoingLight,texture2D(bed,refracted).rgb,transmissionRGB);
if(cascade<.5){
  vec3 eye=normalize(cameraPosition-waterPos);
  vec3 surface=normalize(vec3(slope.x,1.,slope.y));
  float facing=clamp(dot(eye,surface),0.,1.);
  vec3 ray=reflect(-eye,surface);
  vec3 environment=skyColor(normalize(vec3(ray.x,max(.012,ray.y),ray.z)));
  if(hasReflection){
    vec4 projected=mirrorMatrix*vec4(waterPos,1.);
    vec2 uv=.5+.5*projected.xy/projected.w+vec2(slope.x,slope.y)*.095;
    vec4 reflected=texture2D(mirrorMap,clamp(uv,.001,.999));
    environment=reflected.rgb+environment*(1.-reflected.a);
  }
  float fresnel=.075+.925*pow(1.-facing,4.);
  outgoingLight=mix(outgoingLight,environment,fresnel);
}
float froth=texture2D(waves,st*.39+drift*1.7).g;
float shore=(1.-smoothstep(.02,.32,thickness))*smoothstep(.32,.58,froth);
float foam=mix(.55*shore,.28+.6*smoothstep(.3,.7,froth),cascade);
outgoingLight=mix(outgoingLight,skyIrradiance*.65+sunGround*max(sunDir.y,0.)*.16,foam);
#include <opaque_fragment>`;function cM(r,e,t,n,i,s,o){const a=n.clone(),c=new ba(new qn({uniforms:{source:{value:a.texture},sourceDepth:{value:a.depthTexture}},vertexShader:"varying vec2 coord; void main(){coord=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:iM,depthFunc:ra})),f={bed:{value:a.texture},bedDepth:{value:a.depthTexture},waves:{value:i},clipPlanes:{value:new ht(t.near,t.far)},flow:{value:0},cloudShadow:s.cloudShadow,absorption:s.absorption,ripples:s.ripples};for(const _ of["skyMap","sky","sunGround","moonGround","skyIrradiance","sunDir","moonDir","size"])f[_]=s[_];const h=nM(e.getObjectByName("River_Water"),t,n,s,f);r.traverse(_=>{_.isLight&&_.layers.enable(1)});for(const[_,v]of["River_Water","Waterfalls"].entries()){const S=e.getObjectByName(v);S.layers.set(1);const w=new Js({color:2651269,side:On});S.material=w,w.onBeforeCompile=E=>{Object.assign(E.uniforms,f,{cascade:{value:_}}),E.vertexShader=`varying vec3 waterPos;
`+E.vertexShader.replace("#include <begin_vertex>",rM),E.fragmentShader=sM+`
`+E.fragmentShader.replace("#include <normal_fragment_maps>",oM).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
          reflectedLight.directDiffuse*=texture2D(cloudShadow,waterPos.xz*.01+.5).rgb;`).replace("#include <opaque_fragment>",aM)}}const d=new dt,p=new dt;let g=null,y=!1,M=!0;return(_,v)=>{const S=_.getContext();y&&S.getQueryParameter(g,S.QUERY_RESULT_AVAILABLE)&&(M=S.getQueryParameter(g,S.QUERY_RESULT),y=!1),p.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),p.equals(d)||(M=!0),f.hasReflection.value=!1;const w=M?h.prepare():null;o(t,w),f.flow.value+=v*.027,a.setSize(n.width,n.height),_.setRenderTarget(a),_.render(r,t),w&&h.render(_,r),_.setRenderTarget(n),c.render(_);const E=t.layers.mask,D=_.autoClear;_.autoClear=!1,t.layers.set(1);const L=!y&&s.reflections.value;L&&(g??(g=S.createQuery()),S.beginQuery(S.ANY_SAMPLES_PASSED,g),d.copy(p));try{_.render(r,t)}finally{L&&(S.endQuery(S.ANY_SAMPLES_PASSED),y=!0),t.layers.mask=E,_.autoClear=D}}}const lM={ground:{width:2.4,height:.042},stone:{width:2.4,height:.055},timber:{width:2.4,height:.032},plaster:{width:1.8,height:.016}};function uM(r,e){const{width:t,height:n}=lM[r],{data:i,width:s}=e.image,o=new Float32Array(s*s),a=new Uint8Array(s*s*4),c=p=>Math.abs(p-Math.round(p)),f=(p,g,y)=>i[4*(g%s*s+p%s)+y]/255;for(let p=0;p<s;p++)for(let g=0;g<s;g++){const y=p*s+g,M=f(g,p,0)-.47,_=f(g,p,1)-.49;let v=.56+M*.75+_*.48,S=1;if(r==="stone"){const w=p/s*8+M*.23,E=g/s*5+Math.floor(w)*.5+(f(p,g,0)-.47)*.12,D=Bn.smoothstep(Math.min(c(w),c(E)*1.6),.015,.14);v=.12+D*.63+_*.16+M*.25,S=.48+.52*D}else if(r==="timber"){const w=Bn.smoothstep(c(p/s*9+M*.045),.012,.085),E=f(g,p*4,0)-.47;v=.14+w*.54+E*.32+_*.12,S=.49+w*.47+E*.22}else r==="plaster"?v=.55+M*.45+_*.44:S=.84+.16*Bn.smoothstep(v,.3,.56);o[y]=Bn.clamp(v,0,1),a[4*y+3]=Math.round(255*Math.min(1,S))}const h=n*s/(2*t);for(let p=0;p<s;p++)for(let g=0;g<s;g++){const y=p*s+g,M=(o[p*s+(g+s-1)%s]-o[p*s+(g+1)%s])*h,_=(o[(p+s-1)%s*s+g]-o[(p+1)%s*s+g])*h,v=127/Math.sqrt(1+M*M+_*_);a[4*y]=Math.round(128+M*v),a[4*y+1]=Math.round(128+_*v),a[4*y+2]=Math.round(255*o[y])}const d=new Ys(a,s,s);return d.wrapS=d.wrapT=Ui,d.generateMipmaps=!0,d.minFilter=Kn,d.magFilter=cn,d.needsUpdate=!0,{texture:d,width:t,height:n}}var fM=`#include <normal_fragment_maps>

vec3 axisU=weights.x>max(weights.y,weights.z)?vec3(0.,0.,1.):vec3(1.,0.,0.);\r
vec3 axisV=weights.y>=max(weights.x,weights.z)?vec3(0.,0.,1.):vec3(0.,1.,0.);\r
vec2 tile=vec2(dot(surfacePos,axisU),dot(surfacePos,axisV))*reliefScale.x;\r
vec2 tileDx=dFdx(tile),tileDy=dFdy(tile);\r
vec3 eye=cameraPosition-surfacePos;\r
float rangeToEye=length(eye);\r
float strength=1.-smoothstep(14.,31.,rangeToEye);\r
if(strength>0. && (normalStrength>0. || parallax>0.)){\r
  vec3 look=eye/max(.001,rangeToEye);\r
  float facing=abs(dot(face,look));\r
  float amount=parallax*.01*(1.-smoothstep(5.,11.,rangeToEye))*smoothstep(.08,.33,facing);\r
  vec4 relief=textureGrad(reliefMap,tile,tileDx,tileDy);\r
  if(amount>.001){\r
    
    vec3 tangent=look-face*dot(face,look);\r
    vec2 ray=vec2(dot(tangent,axisU),dot(tangent,axisV));\r
    vec2 strideUV=ray*reliefScale.y*amount/(5.*max(.26,facing));\r
    float gap=1.-relief.b;\r
    for(int layer=1;layer<=5;layer++){\r
      tile-=strideUV;\r
      vec4 nextSample=textureGrad(reliefMap,tile,tileDx,tileDy);\r
      float nextGap=1.-nextSample.b-float(layer)*.2;\r
      if(nextGap<=0.){\r
        float t=gap/max(.00001,gap-nextGap);\r
        relief=textureGrad(reliefMap,tile+strideUV*(1.-t),tileDx,tileDy);\r
        break;\r
      }\r
      gap=nextGap;\r
      relief=nextSample;\r
    }\r
  }\r
  vec2 slopeXY=(relief.rg*255.-128.)/127.;\r
  vec3 perturb=axisU*slopeXY.x+axisV*slopeXY.y;\r
  perturb-=face*dot(face,perturb);\r
  float nz=sqrt(max(.1,1.-dot(slopeXY,slopeXY)));\r
  normal=normalize(normal+mat3(viewMatrix)*perturb*(strength*normalStrength*.01/nz));\r
  diffuseColor.rgb*=mix(1.,relief.a,strength*max(normalStrength,parallax)*.01);\r
}`,hM=`#include <color_fragment>\r
vec3 face=normalize(cross(dFdx(surfacePos),dFdy(surfacePos)));\r
vec3 weights=abs(face);\r
weights/=max(dot(weights,vec3(1.)),0.001);\r
vec3 p=surfacePos*.34;\r
vec2 grainValue=texture2D(grain,p.zy).rg*weights.x+texture2D(grain,p.xz).rg*weights.y+texture2D(grain,p.xy).rg*weights.z;\r
diffuseColor.rgb*=1.+detail*.01*dot(grainValue-vec2(.47,.49),vec2(.85,1.15));

if(greenery<1.){\r
  vec2 weather=texture2D(grain,(surfacePos.xz+surfacePos.y*vec2(.42,.18))*.043).rg;\r
  float stain=smoothstep(.33,.60,weather.r+.22*(grainValue.g-.45));\r
  float luma=dot(diffuseColor.rgb,vec3(.2126,.7152,.0722));\r
  float green=smoothstep(.0,.04,diffuseColor.g-max(diffuseColor.r,diffuseColor.b));\r
  vec3 dust=luma*mix(vec3(.72,.55,.41),vec3(1.05,.72,.27),green);\r
  vec3 dirty=mix(diffuseColor.rgb,dust,.48+green*.32);\r
  dirty*=1.-.62*stain;\r
  diffuseColor.rgb=mix(dirty,diffuseColor.rgb,greenery);\r
}`;function dM(){const e=new Uint8Array(262144);let t=2831;for(let i=4;i<=256;i*=2){const s=Float32Array.from({length:i*i},()=>(t=t*16807%2147483647)/2147483647),o=(a,c)=>s[c%i*i+a%i];for(let a=0;a<256;a++)for(let c=0;c<256;c++){const f=c*i/256,h=a*i/256,d=Math.floor(f),p=Math.floor(h),g=Bn.smoothstep(f-d,0,1),y=Bn.smoothstep(h-p,0,1),M=Bn.lerp(Bn.lerp(o(d,p),o(d+1,p),g),Bn.lerp(o(d,p+1),o(d+1,p+1),g),y),_=(a*256+c)*4;e[_]+=Math.floor(M*96*Math.pow(4/i,.65)),i>=32&&(e[_+1]+=Math.floor(M*63)),e[_+3]=255}}const n=new Ys(e,256,256);return n.wrapS=n.wrapT=Ui,n.generateMipmaps=!0,n.minFilter=Kn,n.magFilter=cn,n.needsUpdate=!0,n}function pM(r,e,t){const n={Island_Terrain:"ground",Village_Paths:"stone",Bridge:"timber",Village_Props:"timber",Village_Buildings:"plaster"},i=new Map;r.traverse(s=>{if(!s.isMesh||s.name.includes("Water"))return;const o=n[s.name];o&&!i.has(o)&&i.set(o,uM(o,t));const a=i.get(o);s.material=s.material.clone(),s.material.customProgramCacheKey=()=>a?"village-relief":"village-color",s.material.onBeforeCompile=c=>{a&&(c.uniforms.normalStrength=e.normalStrength,c.uniforms.parallax=e.parallax,c.uniforms.reliefMap={value:a.texture},c.uniforms.reliefScale={value:new ht(1/a.width,a.height/a.width)},c.fragmentShader=`uniform sampler2D reliefMap; uniform vec2 reliefScale; uniform float normalStrength,parallax;
`+c.fragmentShader.replace("#include <normal_fragment_maps>",fM)),c.uniforms.greenery=e.greenery,c.uniforms.detail=e.detail,c.uniforms.grain={value:t},c.uniforms.cloudShadow=e.cloudShadow,c.vertexShader=`varying vec3 surfacePos;
`+c.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
surfacePos=(modelMatrix*vec4(position,1.)).xyz;`),c.fragmentShader=`varying vec3 surfacePos; uniform float detail,greenery; uniform sampler2D grain, cloudShadow;
`+c.fragmentShader.replace("#include <color_fragment>",hM).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
            reflectedLight.directDiffuse*=texture2D(cloudShadow,surfacePos.xz*.01+.5).rgb;`)}})}var mM=`varying vec2 screenUV;\r
uniform sampler2D frame,depthMap;\r
uniform mat4 inverseProjection,world;\r
uniform vec3 sunDir,moonDir;\r
uniform vec2 size;\r
uniform bool sky;\r
uniform float haze,fog,falloff,ao,gi;\r
uniform int samples;

vec3 viewPoint(vec2 coord,float depth){\r
  vec4 p=inverseProjection*vec4(coord*2.-1.,depth*2.-1.,1.);\r
  return p.xyz/p.w;\r
}\r

uniform sampler2D skyMap;
uniform vec3 sunGround,moonGround,skyIrradiance;

vec3 skyRadiance(vec3 ray){
  float azimuth=atan(ray.x,-ray.z)/6.2831853;
  float rows=float(textureSize(skyMap,0).y);
  float v=(sqrt(clamp(ray.y,0.,1.))*(rows-1.)+.5)/rows;
  if(!sky)return skyIrradiance/3.14159265;
  return texture2D(skyMap,vec2(azimuth,v)).rgb;
}
vec3 skyColor(vec3 ray){
  vec3 color=skyRadiance(ray);
  if(sky && ray.y>0.){
    float pixel=1./size.y;
    color+=sunGround*24.*(1.-smoothstep(.00465-pixel,.00465+pixel,length(ray-sunDir)));
    color+=moonGround*9.*(1.-smoothstep(.0045-pixel,.0045+pixel,length(ray-moonDir)));
  }
  return color;
}\r
uniform highp sampler3D cloudVolume;\r
uniform vec2 drift;\r
uniform float clouds;\r
const float baseKm=1.25;\r
const float topKm=6.25;

float cloudDensity(vec3 p,float lod){\r
  if(p.y<=baseKm || p.y>=topKm || clouds<=0.)return 0.;\r
  
  float spacing=11.*sqrt(18./max(1.,clouds));\r
  vec2 tile=(p.xz-drift)/spacing+vec2(.84,.95);\r
  vec2 cell=floor(tile);\r
  vec2 hash=fract(sin(vec2(dot(cell,vec2(23.3,91.7)),dot(cell,vec2(87.1,37.7))))*4375.1);\r
  vec2 local=fract(tile)-.5;\r
  local-=(hash-.5)*.16;\r
  float angle=hash.x*6.283185;\r
  local=mat2(cos(angle),sin(angle),-sin(angle),cos(angle))*local;\r
  vec2 uv=local*spacing/(9.*(.78+.26*hash.y))+.5;\r
  float v=(p.y-baseKm)/((topKm-baseKm)*(.60+.40*hash.x));\r
  if(v>1. || any(greaterThan(abs(uv-.5),vec2(.5))))return 0.;\r
  float fade=1.-smoothstep(.42,.5,max(abs(fract(tile).x-.5),abs(fract(tile).y-.5)));\r
  return smoothstep(0.,.065,v)*fade*textureLod(cloudVolume,vec3(uv.x,v,uv.y),lod).r;\r
}

float cloudDensity(vec3 p){return cloudDensity(p,0.);}

float cloudSunlight(vec3 p,vec3 light){\r
  if(light.y<=0.)return 0.;\r
  float depth=0.,start=0.;\r
  for(int i=0;i<7;i++){\r
    float stepSize=.12*exp2(float(i)*.54);\r
    depth+=cloudDensity(p+light*(start+stepSize*.5))*stepSize;\r
    start+=stepSize;\r
  }\r
  return exp(-depth*3.8);\r
}\r
uniform int cloudSteps;\r
uniform vec3 sunCloud,moonCloud;

vec3 cloudLight(vec3 p,vec3 ray,vec3 light,vec3 irradiance){\r
  if(light.y<=0. || dot(irradiance,irradiance)<.000001)return vec3(0.);\r
  float mu=dot(ray,light);\r
  const float g=.72;\r
  float phase=.079577*(1.-g*g)/pow(1.+g*g-2.*g*mu,1.5);\r
  float visibility=cloudSunlight(p,light);\r
  
  return irradiance*(visibility*(.025+.32*phase)+.105*pow(visibility,.25));\r
}

vec3 applyClouds(vec3 ray,vec3 background,out float trans){\r
  trans=1.;\r
  if(clouds<=0. || ray.y<.035)return background;\r
  vec3 origin=world[3].xyz*.001;\r
  float start=(baseKm-origin.y)/ray.y;\r
  float end=min((topKm-origin.y)/ray.y,36.);\r
  if(start>=end)return background;\r
  vec3 airLight=skyRadiance(ray);\r
  float stepSize=(end-start)/float(cloudSteps);\r
  vec3 seed=fract(gl_FragCoord.xyx*.1031);\r
  seed+=dot(seed,seed.yzx+33.33);\r
  float jitter=mix(.24,.76,fract((seed.x+seed.y)*seed.z));\r
  float lod=clamp(log2(stepSize/.12),0.,2.);\r
  vec3 sum=vec3(0.);\r
  for(int i=0;i<80;i++){\r
    if(i>=cloudSteps || trans<.012)break;\r
    float dist=start+(float(i)+jitter)*stepSize;\r
    vec3 p=origin+ray*dist;\r
    float rho=cloudDensity(p,lod);\r
    if(rho<.003)continue;\r
    float above=cloudDensity(p+vec3(0.,.65,0.))+.5*cloudDensity(p+vec3(0.,1.6,0.));\r
    vec3 incoming=skyIrradiance*(.105+.23*exp(-above*1.6));\r
    incoming+=cloudLight(p,ray,sunDir,sunCloud);\r
    incoming+=cloudLight(p,ray,moonDir,moonCloud);\r
    float opacity=1.-exp(-rho*stepSize*5.);\r
    vec3 air=exp(-dist*(vec3(.005802,.013558,.0331)+.00444*haze*.01));\r
    sum+=trans*opacity*mix(airLight,incoming,air);\r
    trans*=1.-opacity;\r
  }\r
  return sum+trans*background;\r
}\r
vec3 indirect(vec3 p,vec3 normal,vec3 base){\r
  float occlusion=0.;\r
  vec3 bounce=vec3(0.);\r
  vec2 radius=vec2(size.y/size.x,1.)*min(.32,1.15/max(-p.z,.1));\r
  vec2 offset=vec2(.92,.39);\r
  for(int i=0;i<24;i++){\r
    if(i>=samples)break;\r
    offset=mat2(-.73737,.67549,-.67549,-.73737)*offset;\r
    float t=(float(i)+.5)/float(samples);\r
    vec2 uv=screenUV+offset*radius*(.04+.96*t*t);\r
    if(any(lessThan(uv,vec2(0.)))||any(greaterThan(uv,vec2(1.))))continue;\r
    vec3 delta=viewPoint(uv,texture2D(depthMap,uv).r)-p;\r
    float dist=length(delta);\r
    float weight=max(dot(normal,delta)/max(dist,.001)-.06,0.)*(1.-smoothstep(.06,1.65,dist));\r
    occlusion+=weight;\r
    bounce+=texture2D(frame,uv).rgb*weight;\r
  }\r
  return base*(1.-min(.75,ao*.035*occlusion/float(samples)))+base*bounce*gi*.012/float(samples);\r
}\r
vec3 applyFog(vec3 p,vec3 dir,vec3 color){\r
  float distanceToEye=length(p);\r
  float k=falloff*.006;\r
  float h=dir.y*distanceToEye*k;\r
  float meanDensity=exp(-world[3].y*k)*(abs(h)<.001?1.:(1.-exp(-h))/h);\r
  float amount=1.-exp(-fog*.00014*max(distanceToEye-3.,0.)*meanDensity);\r
  vec3 air=skyRadiance(normalize(vec3(dir.x,max(dir.y,.04),dir.z)));\r
  return mix(color,air,amount);\r
}\r

void main(){\r
  float depth=texture2D(depthMap,screenUV).r;\r
  vec3 p=viewPoint(screenUV,depth);\r
  vec3 normal=normalize(cross(dFdx(p),dFdy(p)));\r
  vec3 dir=normalize(mat3(world)*p);\r
  vec3 color=texture2D(frame,screenUV).rgb;\r
  float visibleSky=0.;\r
  if(depth>=1.)color=applyClouds(dir,skyColor(dir),visibleSky);\r
  else{\r
    if(ao+gi>0.)color=indirect(p,normal,color);\r
    color=applyFog(p,dir,color);\r
  }\r
  gl_FragColor=vec4(max(color,vec3(0.)),visibleSky);\r
}`;async function gM(r,e,t,n,i,s,o){r.toneMapping=_h;const a=dM(),c=Object.fromEntries(ha.map(([S])=>[S,{value:Zt[S]}])),f=Gx(n,c,Zt,i),h=eM(c);c.greenery=o,pM(i,c,a),Vx(e,c);const d=new ht,p=new ui(1,1,{type:r.extensions.has("EXT_color_buffer_float")?Mr:li,depthTexture:new ru(1,1)});Object.assign(c,{frame:{value:p.texture},depthMap:{value:p.depthTexture},inverseProjection:{value:t.projectionMatrixInverse},world:{value:t.matrixWorld},size:{value:d}});const g=Zx(t,c,p.texture.type),y=cM(e,i,t,p,a,c,s),M=new ba(new qn({uniforms:c,fragmentShader:mM,vertexShader:"varying vec2 screenUV;void main(){screenUV=uv;gl_Position=vec4(position.xy,0.,1.);}",depthTest:!1,depthWrite:!1}));function _(){r.setPixelRatio(Math.min(devicePixelRatio,2)*Zt.resolution/100),r.setSize(innerWidth,innerHeight,!1),r.getDrawingBufferSize(d),p.setSize(d.x,d.y),g.resize(),t.aspect=innerWidth/innerHeight,t.updateProjectionMatrix()}function v(){for(const[S]of ha)c[S].value=Zt[S];f.refresh(),r.getPixelRatio()!==Math.min(devicePixelRatio,2)*Zt.resolution/100&&_()}return mu(v),v(),_(),window.addEventListener("resize",_),await f.ready,S=>{f.tick(S),h.tick(r,S,Zt.wind),y(r,S),r.setRenderTarget(g.scene),M.render(r),g.finish(r,S,f)}}class vM extends cs{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new bM(t)}),this.register(function(t){return new SM(t)}),this.register(function(t){return new DM(t)}),this.register(function(t){return new LM(t)}),this.register(function(t){return new UM(t)}),this.register(function(t){return new TM(t)}),this.register(function(t){return new wM(t)}),this.register(function(t){return new AM(t)}),this.register(function(t){return new RM(t)}),this.register(function(t){return new MM(t)}),this.register(function(t){return new CM(t)}),this.register(function(t){return new EM(t)}),this.register(function(t){return new IM(t)}),this.register(function(t){return new PM(t)}),this.register(function(t){return new yM(t)}),this.register(function(t){return new NM(t)}),this.register(function(t){return new FM(t)})}load(e,t,n,i){const s=this;let o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){const f=Os.extractUrlBase(e);o=Os.resolveURL(f,this.path)}else o=Os.extractUrlBase(e);this.manager.itemStart(e);const a=function(f){i?i(f):console.error(f),s.manager.itemError(e),s.manager.itemEnd(e)},c=new Xh(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(f){try{s.parse(f,o,function(h){t(h),s.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let s;const o={},a={},c=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===rd){try{o[Tt.KHR_BINARY_GLTF]=new OM(e)}catch(d){i&&i(d);return}s=JSON.parse(o[Tt.KHR_BINARY_GLTF].content)}else s=JSON.parse(c.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const f=new $M(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});f.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){const d=this.pluginCallbacks[h](f);d.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[d.name]=d,o[d.name]=!0}if(s.extensionsUsed)for(let h=0;h<s.extensionsUsed.length;++h){const d=s.extensionsUsed[h],p=s.extensionsRequired||[];switch(d){case Tt.KHR_MATERIALS_UNLIT:o[d]=new xM;break;case Tt.KHR_DRACO_MESH_COMPRESSION:o[d]=new BM(s,this.dracoLoader);break;case Tt.KHR_TEXTURE_TRANSFORM:o[d]=new kM;break;case Tt.KHR_MESH_QUANTIZATION:o[d]=new zM;break;default:p.indexOf(d)>=0&&a[d]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+d+'".')}}f.setExtensions(o),f.setPlugins(a),f.parse(n,i)}parseAsync(e,t){const n=this;return new Promise(function(i,s){n.parse(e,t,i,s)})}}function _M(){let r={};return{get:function(e){return r[e]},add:function(e,t){r[e]=t},remove:function(e){delete r[e]},removeAll:function(){r={}}}}const Tt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class yM{constructor(e){this.parser=e,this.name=Tt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){const s=t[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let i=t.cache.get(n);if(i)return i;const s=t.json,c=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e];let f;const h=new ot(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],Rn);const d=c.range!==void 0?c.range:0;switch(c.type){case"directional":f=new Rl(h),f.target.position.set(0,0,-1),f.add(f.target);break;case"point":f=new Cg(h),f.distance=d;break;case"spot":f=new Ag(h),f.distance=d,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,f.angle=c.spot.outerConeAngle,f.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,f.target.position.set(0,0,-1),f.add(f.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return f.position.set(0,0,0),pi(f,c),c.intensity!==void 0&&(f.intensity=c.intensity),f.name=t.createUniqueName(c.name||"light_"+e),i=Promise.resolve(f),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,s=n.json.nodes[e],a=(s.extensions&&s.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}}class xM{constructor(){this.name=Tt.KHR_MATERIALS_UNLIT}getMaterialType(){return Ci}extendParams(e,t,n){const i=[];e.color=new ot(1,1,1),e.opacity=1;const s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){const o=s.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Rn),e.opacity=o[3]}s.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",s.baseColorTexture,hn))}return Promise.all(i)}}class MM{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=i.extensions[this.name].emissiveStrength;return s!==void 0&&(t.emissiveIntensity=s),Promise.resolve()}}class bM{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:_i}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(s.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){const a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ht(a,a)}return Promise.all(s)}}class SM{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_DISPERSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:_i}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=i.extensions[this.name];return t.dispersion=s.dispersion!==void 0?s.dispersion:0,Promise.resolve()}}class EM{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:_i}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(s)}}class TM{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_SHEEN}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:_i}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[];t.sheenColor=new ot(0,0,0),t.sheenRoughness=0,t.sheen=1;const o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){const a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],Rn)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&s.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,hn)),o.sheenRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(s)}}class wM{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:_i}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&s.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(s)}}class AM{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_VOLUME}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:_i}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&s.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;const a=o.attenuationColor||[1,1,1];return t.attenuationColor=new ot().setRGB(a[0],a[1],a[2],Rn),Promise.all(s)}}class RM{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_IOR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:_i}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=i.extensions[this.name];return t.ior=s.ior!==void 0?s.ior:1.5,Promise.resolve()}}class CM{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_SPECULAR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:_i}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&s.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));const a=o.specularColorFactor||[1,1,1];return t.specularColor=new ot().setRGB(a[0],a[1],a[2],Rn),o.specularColorTexture!==void 0&&s.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,hn)),Promise.all(s)}}class PM{constructor(e){this.parser=e,this.name=Tt.EXT_MATERIALS_BUMP}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:_i}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&s.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(s)}}class IM{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:_i}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&s.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(s)}}class DM{constructor(e){this.parser=e,this.name=Tt.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;const s=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,o)}}class LM{constructor(e){this.parser=e,this.name=Tt.EXT_TEXTURE_WEBP}loadTexture(e){const t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;const o=s.extensions[t],a=i.images[o.source];let c=n.textureLoader;if(a.uri){const f=n.options.manager.getHandler(a.uri);f!==null&&(c=f)}return n.loadTextureImage(e,o.source,c)}}class UM{constructor(e){this.parser=e,this.name=Tt.EXT_TEXTURE_AVIF}loadTexture(e){const t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;const o=s.extensions[t],a=i.images[o.source];let c=n.textureLoader;if(a.uri){const f=n.options.manager.getHandler(a.uri);f!==null&&(c=f)}return n.loadTextureImage(e,o.source,c)}}class NM{constructor(e){this.name=Tt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const i=n.extensions[this.name],s=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(a){const c=i.byteOffset||0,f=i.byteLength||0,h=i.count,d=i.byteStride,p=new Uint8Array(a,c,f);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,d,p,i.mode,i.filter).then(function(g){return g.buffer}):o.ready.then(function(){const g=new ArrayBuffer(h*d);return o.decodeGltfBuffer(new Uint8Array(g),h,d,p,i.mode,i.filter),g})})}else return null}}class FM{constructor(e){this.name=Tt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const i=t.meshes[n.mesh];for(const f of i.primitives)if(f.mode!==Xn.TRIANGLES&&f.mode!==Xn.TRIANGLE_STRIP&&f.mode!==Xn.TRIANGLE_FAN&&f.mode!==void 0)return null;const o=n.extensions[this.name].attributes,a=[],c={};for(const f in o)a.push(this.parser.getDependency("accessor",o[f]).then(h=>(c[f]=h,c[f])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(f=>{const h=f.pop(),d=h.isGroup?h.children:[h],p=f[0].count,g=[];for(const y of d){const M=new dt,_=new H,v=new oi,S=new H(1,1,1),w=new nu(y.geometry,y.material,p);for(let E=0;E<p;E++)c.TRANSLATION&&_.fromBufferAttribute(c.TRANSLATION,E),c.ROTATION&&v.fromBufferAttribute(c.ROTATION,E),c.SCALE&&S.fromBufferAttribute(c.SCALE,E),w.setMatrixAt(E,M.compose(_,v,S));for(const E in c)if(E==="_COLOR_0"){const D=c[E];w.instanceColor=new Tl(D.array,D.itemSize,D.normalized)}else E!=="TRANSLATION"&&E!=="ROTATION"&&E!=="SCALE"&&y.geometry.setAttribute(E,c[E]);$t.prototype.copy.call(w,y),this.parser.assignFinalMaterial(w),g.push(w)}return h.isGroup?(h.clear(),h.add(...g),h):g[0]}))}}const rd="glTF",Is=12,uh={JSON:1313821514,BIN:5130562};class OM{constructor(e){this.name=Tt.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,Is),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==rd)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const i=this.header.length-Is,s=new DataView(e,Is);let o=0;for(;o<i;){const a=s.getUint32(o,!0);o+=4;const c=s.getUint32(o,!0);if(o+=4,c===uh.JSON){const f=new Uint8Array(e,Is+o,a);this.content=n.decode(f)}else if(c===uh.BIN){const f=Is+o;this.body=e.slice(f,f+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class BM{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Tt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,i=this.dracoLoader,s=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},f={};for(const h in o){const d=Nl[h]||h.toLowerCase();a[d]=o[h]}for(const h in e.attributes){const d=Nl[h]||h.toLowerCase();if(o[h]!==void 0){const p=n.accessors[e.attributes[h]],g=$r[p.componentType];f[d]=g.name,c[d]=p.normalized===!0}}return t.getDependency("bufferView",s).then(function(h){return new Promise(function(d,p){i.decodeDracoFile(h,function(g){for(const y in g.attributes){const M=g.attributes[y],_=c[y];_!==void 0&&(M.normalized=_)}d(g)},a,f,Rn,p)})})}}class kM{constructor(){this.name=Tt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class zM{constructor(){this.name=Tt.KHR_MESH_QUANTIZATION}}class sd extends Qs{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[s+o];return t}interpolate_(e,t,n,i){const s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,f=a*3,h=i-t,d=(n-t)/h,p=d*d,g=p*d,y=e*f,M=y-f,_=-2*g+3*p,v=g-p,S=1-_,w=v-p+d;for(let E=0;E!==a;E++){const D=o[M+E+a],L=o[M+E+c]*h,B=o[y+E+a],k=o[y+E]*h;s[E]=S*D+w*L+_*B+v*k}return s}}const VM=new oi;class HM extends sd{interpolate_(e,t,n,i){const s=super.interpolate_(e,t,n,i);return VM.fromArray(s).normalize().toArray(s),s}}const Xn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},$r={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},fh={9728:An,9729:cn,9984:xh,9985:Ko,9986:Ds,9987:Kn},hh={33071:Ji,33648:sa,10497:Ui},Nc={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Nl={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},qi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},GM={CUBICSPLINE:void 0,LINEAR:Ws,STEP:Gs},Fc={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function WM(r){return r.DefaultMaterial===void 0&&(r.DefaultMaterial=new lu({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Li})),r.DefaultMaterial}function mr(r,e,t){for(const n in t.extensions)r[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function pi(r,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(r.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function XM(r,e,t){let n=!1,i=!1,s=!1;for(let f=0,h=e.length;f<h;f++){const d=e[f];if(d.POSITION!==void 0&&(n=!0),d.NORMAL!==void 0&&(i=!0),d.COLOR_0!==void 0&&(s=!0),n&&i&&s)break}if(!n&&!i&&!s)return Promise.resolve(r);const o=[],a=[],c=[];for(let f=0,h=e.length;f<h;f++){const d=e[f];if(n){const p=d.POSITION!==void 0?t.getDependency("accessor",d.POSITION):r.attributes.position;o.push(p)}if(i){const p=d.NORMAL!==void 0?t.getDependency("accessor",d.NORMAL):r.attributes.normal;a.push(p)}if(s){const p=d.COLOR_0!==void 0?t.getDependency("accessor",d.COLOR_0):r.attributes.color;c.push(p)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(f){const h=f[0],d=f[1],p=f[2];return n&&(r.morphAttributes.position=h),i&&(r.morphAttributes.normal=d),s&&(r.morphAttributes.color=p),r.morphTargetsRelative=!0,r})}function KM(r,e){if(r.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)r.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(r.morphTargetInfluences.length===t.length){r.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)r.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function jM(r){let e;const t=r.extensions&&r.extensions[Tt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Oc(t.attributes):e=r.indices+":"+Oc(r.attributes)+":"+r.mode,r.targets!==void 0)for(let n=0,i=r.targets.length;n<i;n++)e+=":"+Oc(r.targets[n]);return e}function Oc(r){let e="";const t=Object.keys(r).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+r[t[n]]+";";return e}function Fl(r){switch(r){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function qM(r){return r.search(/\.jpe?g($|\?)/i)>0||r.search(/^data\:image\/jpeg/)===0?"image/jpeg":r.search(/\.webp($|\?)/i)>0||r.search(/^data\:image\/webp/)===0?"image/webp":r.search(/\.ktx2($|\?)/i)>0||r.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const YM=new dt;class $M{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new _M,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,s=!1,o=-1;if(typeof navigator<"u"){const a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;const c=a.match(/Version\/(\d+)/);i=n&&c?parseInt(c[1],10):-1,s=a.indexOf("Firefox")>-1,o=s?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||s&&o<98?this.textureLoader=new Eg(this.options.manager):this.textureLoader=new Ig(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Xh(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,i=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){const a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return mr(s,a,i),pi(a,i),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(const c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,s=t.length;i<s;i++){const o=t[i].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let i=0,s=e.length;i<s;i++){const o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const i=n.clone(),s=(o,a)=>{const c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(const[f,h]of o.children.entries())s(h,a.children[f])};return s(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const i=e(t[n]);if(i)return i}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let i=0;i<t.length;i++){const s=e(t[i]);s&&n.push(s)}return n}getDependency(e,t){const n=e+":"+t;let i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":i=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(s,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Tt.KHR_BINARY_GLTF].body);const i=this.options;return new Promise(function(s,o){n.load(Os.resolveURL(t.uri,i.path),s,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const i=t.byteLength||0,s=t.byteOffset||0;return n.slice(s,s+i)})}loadAccessor(e){const t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){const o=Nc[i.type],a=$r[i.componentType],c=i.normalized===!0,f=new a(i.count*o);return Promise.resolve(new dn(f,o,c))}const s=[];return i.bufferView!==void 0?s.push(this.getDependency("bufferView",i.bufferView)):s.push(null),i.sparse!==void 0&&(s.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(s).then(function(o){const a=o[0],c=Nc[i.type],f=$r[i.componentType],h=f.BYTES_PER_ELEMENT,d=h*c,p=i.byteOffset||0,g=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,y=i.normalized===!0;let M,_;if(g&&g!==d){const v=Math.floor(p/g),S="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+v+":"+i.count;let w=t.cache.get(S);w||(M=new f(a,v*g,i.count*g/h),w=new eg(M,g/h),t.cache.add(S,w)),_=new eu(w,c,p%g/h,y)}else a===null?M=new f(i.count*c):M=new f(a,p,i.count*c),_=new dn(M,c,y);if(i.sparse!==void 0){const v=Nc.SCALAR,S=$r[i.sparse.indices.componentType],w=i.sparse.indices.byteOffset||0,E=i.sparse.values.byteOffset||0,D=new S(o[1],w,i.sparse.count*v),L=new f(o[2],E,i.sparse.count*c);a!==null&&(_=new dn(_.array.slice(),_.itemSize,_.normalized)),_.normalized=!1;for(let B=0,k=D.length;B<k;B++){const P=D[B];if(_.setX(P,L[B*c]),c>=2&&_.setY(P,L[B*c+1]),c>=3&&_.setZ(P,L[B*c+2]),c>=4&&_.setW(P,L[B*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}_.normalized=y}return _})}loadTexture(e){const t=this.json,n=this.options,s=t.textures[e].source,o=t.images[s];let a=this.textureLoader;if(o.uri){const c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,s,a)}loadTextureImage(e,t,n){const i=this,s=this.json,o=s.textures[e],a=s.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];const f=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);const p=(s.samplers||{})[o.sampler]||{};return h.magFilter=fh[p.magFilter]||cn,h.minFilter=fh[p.minFilter]||Kn,h.wrapS=hh[p.wrapS]||Ui,h.wrapT=hh[p.wrapT]||Ui,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==An&&h.minFilter!==cn,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=f,f}loadImageSource(e,t){const n=this,i=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());const o=i.images[e],a=self.URL||self.webkitURL;let c=o.uri||"",f=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(d){f=!0;const p=new Blob([d],{type:o.mimeType});return c=a.createObjectURL(p),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const h=Promise.resolve(c).then(function(d){return new Promise(function(p,g){let y=p;t.isImageBitmapLoader===!0&&(y=function(M){const _=new ln(M);_.needsUpdate=!0,p(_)}),t.load(Os.resolveURL(d,s.path),y,void 0,g)})}).then(function(d){return f===!0&&a.revokeObjectURL(c),pi(d,o),d.userData.mimeType=o.mimeType||qM(o.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),d});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){const s=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),s.extensions[Tt.KHR_TEXTURE_TRANSFORM]){const a=n.extensions!==void 0?n.extensions[Tt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){const c=s.associations.get(o);o=s.extensions[Tt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),s.associations.set(o,c)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const i=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){const a="PointsMaterial:"+n.uuid;let c=this.cache.get(a);c||(c=new zh,ai.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){const a="LineBasicMaterial:"+n.uuid;let c=this.cache.get(a);c||(c=new kh,ai.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(i||s||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),s&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),s&&(c.vertexColors=!0),o&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return lu}loadMaterial(e){const t=this,n=this.json,i=this.extensions,s=n.materials[e];let o;const a={},c=s.extensions||{},f=[];if(c[Tt.KHR_MATERIALS_UNLIT]){const d=i[Tt.KHR_MATERIALS_UNLIT];o=d.getMaterialType(),f.push(d.extendParams(a,s,t))}else{const d=s.pbrMetallicRoughness||{};if(a.color=new ot(1,1,1),a.opacity=1,Array.isArray(d.baseColorFactor)){const p=d.baseColorFactor;a.color.setRGB(p[0],p[1],p[2],Rn),a.opacity=p[3]}d.baseColorTexture!==void 0&&f.push(t.assignTexture(a,"map",d.baseColorTexture,hn)),a.metalness=d.metallicFactor!==void 0?d.metallicFactor:1,a.roughness=d.roughnessFactor!==void 0?d.roughnessFactor:1,d.metallicRoughnessTexture!==void 0&&(f.push(t.assignTexture(a,"metalnessMap",d.metallicRoughnessTexture)),f.push(t.assignTexture(a,"roughnessMap",d.metallicRoughnessTexture))),o=this._invokeOne(function(p){return p.getMaterialType&&p.getMaterialType(e)}),f.push(Promise.all(this._invokeAll(function(p){return p.extendMaterialParams&&p.extendMaterialParams(e,a)})))}s.doubleSided===!0&&(a.side=On);const h=s.alphaMode||Fc.OPAQUE;if(h===Fc.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===Fc.MASK&&(a.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&o!==Ci&&(f.push(t.assignTexture(a,"normalMap",s.normalTexture)),a.normalScale=new ht(1,1),s.normalTexture.scale!==void 0)){const d=s.normalTexture.scale;a.normalScale.set(d,d)}if(s.occlusionTexture!==void 0&&o!==Ci&&(f.push(t.assignTexture(a,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&o!==Ci){const d=s.emissiveFactor;a.emissive=new ot().setRGB(d[0],d[1],d[2],Rn)}return s.emissiveTexture!==void 0&&o!==Ci&&f.push(t.assignTexture(a,"emissiveMap",s.emissiveTexture,hn)),Promise.all(f).then(function(){const d=new o(a);return s.name&&(d.name=s.name),pi(d,s),t.associations.set(d,{materials:e}),s.extensions&&mr(i,d,s),d})}createUniqueName(e){const t=Ut.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,i=this.primitiveCache;function s(a){return n[Tt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return dh(c,a,t)})}const o=[];for(let a=0,c=e.length;a<c;a++){const f=e[a],h=jM(f),d=i[h];if(d)o.push(d.promise);else{let p;f.extensions&&f.extensions[Tt.KHR_DRACO_MESH_COMPRESSION]?p=s(f):p=dh(new pn,f,t),i[h]={primitive:f,promise:p},o.push(p)}}return Promise.all(o)}loadMesh(e){const t=this,n=this.json,i=this.extensions,s=n.meshes[e],o=s.primitives,a=[];for(let c=0,f=o.length;c<f;c++){const h=o[c].material===void 0?WM(this.cache):this.getDependency("material",o[c].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){const f=c.slice(0,c.length-1),h=c[c.length-1],d=[];for(let g=0,y=h.length;g<y;g++){const M=h[g],_=o[g];let v;const S=f[g];if(_.mode===Xn.TRIANGLES||_.mode===Xn.TRIANGLE_STRIP||_.mode===Xn.TRIANGLE_FAN||_.mode===void 0)v=s.isSkinnedMesh===!0?new ng(M,S):new Sn(M,S),v.isSkinnedMesh===!0&&v.normalizeSkinWeights(),_.mode===Xn.TRIANGLE_STRIP?v.geometry=ah(v.geometry,Rh):_.mode===Xn.TRIANGLE_FAN&&(v.geometry=ah(v.geometry,Sl));else if(_.mode===Xn.LINES)v=new cg(M,S);else if(_.mode===Xn.LINE_STRIP)v=new iu(M,S);else if(_.mode===Xn.LINE_LOOP)v=new lg(M,S);else if(_.mode===Xn.POINTS)v=new ug(M,S);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+_.mode);Object.keys(v.geometry.morphAttributes).length>0&&KM(v,s),v.name=t.createUniqueName(s.name||"mesh_"+e),pi(v,s),_.extensions&&mr(i,v,_),t.assignFinalMaterial(v),d.push(v)}for(let g=0,y=d.length;g<y;g++)t.associations.set(d[g],{meshes:e,primitives:g});if(d.length===1)return s.extensions&&mr(i,d[0],s),d[0];const p=new Pi;s.extensions&&mr(i,p,s),t.associations.set(p,{meshes:e});for(let g=0,y=d.length;g<y;g++)p.add(d[g]);return p})}loadCamera(e){let t;const n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new bn(Bn.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new xa(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),pi(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let i=0,s=t.joints.length;i<s;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){const s=i.pop(),o=i,a=[],c=[];for(let f=0,h=o.length;f<h;f++){const d=o[f];if(d){a.push(d);const p=new dt;s!==null&&p.fromArray(s.array,f*16),c.push(p)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[f])}return new tu(a,c)})}loadAnimation(e){const t=this.json,n=this,i=t.animations[e],s=i.name?i.name:"animation_"+e,o=[],a=[],c=[],f=[],h=[];for(let d=0,p=i.channels.length;d<p;d++){const g=i.channels[d],y=i.samplers[g.sampler],M=g.target,_=M.node,v=i.parameters!==void 0?i.parameters[y.input]:y.input,S=i.parameters!==void 0?i.parameters[y.output]:y.output;M.node!==void 0&&(o.push(this.getDependency("node",_)),a.push(this.getDependency("accessor",v)),c.push(this.getDependency("accessor",S)),f.push(y),h.push(M))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(f),Promise.all(h)]).then(function(d){const p=d[0],g=d[1],y=d[2],M=d[3],_=d[4],v=[];for(let w=0,E=p.length;w<E;w++){const D=p[w],L=g[w],B=y[w],k=M[w],P=_[w];if(D===void 0)continue;D.updateMatrix&&D.updateMatrix();const A=n._createAnimationTracks(D,L,B,k,P);if(A)for(let O=0;O<A.length;O++)v.push(A[O])}const S=new Al(s,void 0,v);return pi(S,i),S})}createNodeMesh(e){const t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(s){const o=n._getNodeRef(n.meshCache,i.mesh,s);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,f=i.weights.length;c<f;c++)a.morphTargetInfluences[c]=i.weights[c]}),o})}loadNode(e){const t=this.json,n=this,i=t.nodes[e],s=n._loadNodeShallow(e),o=[],a=i.children||[];for(let f=0,h=a.length;f<h;f++)o.push(n.getDependency("node",a[f]));const c=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([s,Promise.all(o),c]).then(function(f){const h=f[0],d=f[1],p=f[2];p!==null&&h.traverse(function(g){g.isSkinnedMesh&&g.bind(p,YM)});for(let g=0,y=d.length;g<y;g++)h.add(d[g]);return h})}_loadNodeShallow(e){const t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const s=t.nodes[e],o=s.name?i.createUniqueName(s.name):"",a=[],c=i._invokeOne(function(f){return f.createNodeMesh&&f.createNodeMesh(e)});return c&&a.push(c),s.camera!==void 0&&a.push(i.getDependency("camera",s.camera).then(function(f){return i._getNodeRef(i.cameraCache,s.camera,f)})),i._invokeAll(function(f){return f.createNodeAttachment&&f.createNodeAttachment(e)}).forEach(function(f){a.push(f)}),this.nodeCache[e]=Promise.all(a).then(function(f){let h;if(s.isBone===!0?h=new Bh:f.length>1?h=new Pi:f.length===1?h=f[0]:h=new $t,h!==f[0])for(let d=0,p=f.length;d<p;d++)h.add(f[d]);if(s.name&&(h.userData.name=s.name,h.name=o),pi(h,s),s.extensions&&mr(n,h,s),s.matrix!==void 0){const d=new dt;d.fromArray(s.matrix),h.applyMatrix4(d)}else s.translation!==void 0&&h.position.fromArray(s.translation),s.rotation!==void 0&&h.quaternion.fromArray(s.rotation),s.scale!==void 0&&h.scale.fromArray(s.scale);if(!i.associations.has(h))i.associations.set(h,{});else if(s.mesh!==void 0&&i.meshCache.refs[s.mesh]>1){const d=i.associations.get(h);i.associations.set(h,{...d})}return i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],i=this,s=new Pi;n.name&&(s.name=i.createUniqueName(n.name)),pi(s,n),n.extensions&&mr(t,s,n);const o=n.nodes||[],a=[];for(let c=0,f=o.length;c<f;c++)a.push(i.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let h=0,d=c.length;h<d;h++)s.add(c[h]);const f=h=>{const d=new Map;for(const[p,g]of i.associations)(p instanceof ai||p instanceof ln)&&d.set(p,g);return h.traverse(p=>{const g=i.associations.get(p);g!=null&&d.set(p,g)}),d};return i.associations=f(s),s})}_createAnimationTracks(e,t,n,i,s){const o=[],a=e.name?e.name:e.uuid,c=[];qi[s.path]===qi.weights?e.traverse(function(p){p.morphTargetInfluences&&c.push(p.name?p.name:p.uuid)}):c.push(a);let f;switch(qi[s.path]){case qi.weights:f=is;break;case qi.rotation:f=rs;break;case qi.translation:case qi.scale:f=ss;break;default:switch(n.itemSize){case 1:f=is;break;case 2:case 3:default:f=ss;break}break}const h=i.interpolation!==void 0?GM[i.interpolation]:Ws,d=this._getArrayFromAccessor(n);for(let p=0,g=c.length;p<g;p++){const y=new f(c[p]+"."+qi[s.path],t.array,d,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(y),o.push(y)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=Fl(t.constructor),i=new Float32Array(t.length);for(let s=0,o=t.length;s<o;s++)i[s]=t[s]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const i=this instanceof rs?HM:sd;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function ZM(r,e,t){const n=e.attributes,i=new In;if(n.POSITION!==void 0){const a=t.json.accessors[n.POSITION],c=a.min,f=a.max;if(c!==void 0&&f!==void 0){if(i.set(new H(c[0],c[1],c[2]),new H(f[0],f[1],f[2])),a.normalized){const h=Fl($r[a.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const s=e.targets;if(s!==void 0){const a=new H,c=new H;for(let f=0,h=s.length;f<h;f++){const d=s[f];if(d.POSITION!==void 0){const p=t.json.accessors[d.POSITION],g=p.min,y=p.max;if(g!==void 0&&y!==void 0){if(c.setX(Math.max(Math.abs(g[0]),Math.abs(y[0]))),c.setY(Math.max(Math.abs(g[1]),Math.abs(y[1]))),c.setZ(Math.max(Math.abs(g[2]),Math.abs(y[2]))),p.normalized){const M=Fl($r[p.componentType]);c.multiplyScalar(M)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}r.boundingBox=i;const o=new fi;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,r.boundingSphere=o}function dh(r,e,t){const n=e.attributes,i=[];function s(o,a){return t.getDependency("accessor",o).then(function(c){r.setAttribute(a,c)})}for(const o in n){const a=Nl[o]||o.toLowerCase();a in r.attributes||i.push(s(n[o],a))}if(e.indices!==void 0&&!r.index){const o=t.getDependency("accessor",e.indices).then(function(a){r.setIndex(a)});i.push(o)}return It.workingColorSpace!==Rn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${It.workingColorSpace}" not supported.`),pi(r,e),ZM(r,e,t),Promise.all(i).then(function(){return e.targets!==void 0?XM(r,e.targets,t):r})}const JM=new vM;function QM(r){const e=new Map;function t(n){if(!n.isMeshStandardMaterial)return n;if(!e.has(n)){const{name:i,color:s,map:o,vertexColors:a,flatShading:c,side:f,opacity:h,transparent:d,alphaTest:p,alphaMap:g,depthWrite:y,emissive:M,emissiveMap:_,emissiveIntensity:v,normalMap:S,normalScale:w,aoMap:E,aoMapIntensity:D}=n;e.set(n,new Js({name:i,color:s,map:o,vertexColors:a,flatShading:c,side:f,opacity:h,transparent:d,alphaTest:p,alphaMap:g,depthWrite:y,emissive:M,emissiveMap:_,emissiveIntensity:v,normalMap:S,normalScale:w,aoMap:E,aoMapIntensity:D}))}return e.get(n)}r.traverse(n=>{n.isMesh&&(n.material=Array.isArray(n.material)?n.material.map(t):t(n.material))})}async function Sa(r){const e=await JM.loadAsync("./assets/models/"+r+".glb");return QM(e.scene),e}function eb(r,e,t){const n=[...t,...e],i=new Cl(new H,new H(0,-1,0));i.layers.enable(1);function s(p,g){i.ray.origin.set(p,30,g);const y=i.intersectObjects(e,!1)[0];return!y||y.object.name==="River_Water"||y.face.normal.y<.35&&y.object.name==="Bridge"?null:y.point.y}r.position.y=-s(0,0),r.updateMatrixWorld(!0);const o=r.getObjectByName("River_Water"),a=new In().setFromObject(o).max.y;function c(p,g){const y=s(p,g);if(y===null||y<a+.1)return null;i.ray.origin.y=y+2;const M=i.intersectObjects(t,!1)[0];return M&&M.point.y>y+.22?null:y}const f=new Cl;f.layers.enable(1);const h=new H;function d(p,g){h.subVectors(g.position,p),f.far=h.length(),f.set(p,h.normalize());const y=f.intersectObjects(n,!1)[0];y&&g.position.copy(p).addScaledVector(h,Math.max(.4,y.distance-.24))}return{map:r,floor:c,adjustCamera:d,pick:p=>{var g;return(g=p.intersectObjects(e,!1)[0])==null?void 0:g.point}}}async function tb(r){const{scene:e}=await Sa("environments/medvil");e.getObjectByName("UCX_Island_Terrain").removeFromParent(),e.scale.setScalar(.4),e.rotation.y=Math.PI,e.traverse(s=>{s.isMesh&&(s.receiveShadow=!0,s.castShadow=!s.name.includes("Water"))}),r.add(e),e.updateMatrixWorld(!0);const t=(...s)=>s.map(o=>e.getObjectByName(o)),n=t("Island_Terrain","Village_Paths","Bridge","River_Water"),i=t("Village_Buildings","Village_Props");return eb(e,n,i)}function nb(r){const e=new Map,t=new Map,n=r.clone();return od(r,n,function(i,s){e.set(s,i),t.set(i,s)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;const s=i,o=e.get(i),a=o.skeleton.bones;s.skeleton=o.skeleton.clone(),s.bindMatrix.copy(o.bindMatrix),s.skeleton.bones=a.map(function(c){return t.get(c)}),s.bind(s.skeleton,s.bindMatrix)}),n}function od(r,e,t){t(r,e);for(let n=0;n<r.children.length;n++)od(r.children[n],e.children[n],t)}async function ib(r,e){const{scene:t,animations:n}=await Sa("characters/villager"),i=[["Green","Idle.001"],["Blue","Idle.002"],["Red","Idle"]],s=[...fa,...Jh].map(([o,a],c)=>{const f=c<fa.length,[h,d]=i[c%i.length],p=nb(t.getObjectByName("Villager_"+h+"_Rig")),g=f?Math.atan2(o,a+9):Math.atan2(-o,-a-8);f&&(o-=Math.sin(g)*1.05,a-=Math.cos(g)*1.05);const y=e.floor(o,a);if(y===null)throw new Error("Invalid villager position "+c);p.position.set(o,y,a),p.rotation.y=g,p.scale.setScalar(f?1.18:1.05),p.traverse(v=>{v.isMesh&&(v.castShadow=!0)}),r.add(p);const M=new Kh(p),_=M.clipAction(n.find(v=>v.name===d));return _.time=c*.31%_.getClip().duration,_.play(),{npc:p,mixer:M}});return{tick(o){for(const a of s)a.mixer.update(o)},blocked(o,a){return s.some(({npc:c})=>Math.hypot(o-c.position.x,a-c.position.z)<pa.npcRadius)}}}function rb(r){const e=[],t=[],n=[],i=new In().setFromObject(r,!0),s=i.getCenter(new H),o=.72/Math.max(...i.getSize(new H).toArray()),a=new H;return r.traverse(c=>{if(!c.isMesh)return;const{index:f,attributes:h}=c.geometry,d=new vt().getNormalMatrix(c.matrixWorld);for(let p=0;p<((f==null?void 0:f.count)??h.position.count);p++){const g=f?f.getX(p):p;a.fromBufferAttribute(h.position,g).applyMatrix4(c.matrixWorld),e.push((a.x-s.x)*o,(a.y-i.min.y)*o+.03,(a.z-s.z)*o),a.fromBufferAttribute(h.normal,g).applyNormalMatrix(d),t.push(a.x,a.y,a.z),c.material.color.toArray(n,n.length)}}),ad(e,n,t)}function ad(r,e,t){const n=new pn;return n.setAttribute("position",new qt(r,3)),n.setAttribute("color",new qt(e,3)),t?n.setAttribute("normal",new qt(t,3)):n.computeVertexNormals(),n}function sb(r){const{position:e,color:t}=r.attributes,n=new Map,i=[],s=[],o=[],a=new H;for(let c=0;c<e.count;c++){a.fromBufferAttribute(e,c);const f=[a.x,a.y,a.z].map(d=>Math.round(d/.14)).join(",");n.has(f)||n.set(f,{center:new H,count:0});const h=n.get(f);h.count++,h.center.lerp(a,1/h.count),i.push(h.center)}for(let c=0;c<i.length;c+=3){const f=i[c],h=i[c+1],d=i[c+2];if(!(f===h||f===d||h===d))for(let p=c;p<c+3;p++)i[p].toArray(s,s.length),o.push(t.getX(p),t.getY(p),t.getZ(p))}return ad(s,o)}function ob(r,e,t){const n=new Js({vertexColors:!0,side:On}),i=[];function s(p,g=n){const y=new nu(p,g,t.length);return y.castShadow=g===n,y.onBeforeShadow=()=>{y.count=y.userData.total},y.onAfterShadow=()=>{y.count=y.userData.visible},y.onBeforeRender=(M,_,v)=>{v.userData.reflection&&(y.count=y.userData.total)},y.onAfterRender=()=>{y.count=y.userData.visible},i.push(y),r.add(y),y}const o=e.map(p=>{const g=rb(p);return{near:s(g),far:s(sb(g))}}),a=s(new _a(.49,.54,24).rotateX(-Math.PI/2).translate(0,.025,0),new Ci({color:16775833})),c=t.map(p=>new dt().makeTranslation(p.position)),f=new Array(t.length),h=new Array(t.length),d=new fi(new H,.68);return(p,g)=>{let y=!1;for(let M=0;M<t.length;M++){const _=t[M],v=o[_.model],S=f[M]===v.near?14:12,w=p.position.distanceToSquared(_.position)<S*S,E=_.visible?w?v.near:v.far:null;d.center.copy(_.position),d.center.y+=.36;const D=_.visible&&g.intersectsSphere(d);(E!==f[M]||D!==h[M])&&(y=!0),h[M]=D,f[M]=E}if(y){for(const M of i)M.count=0;for(let M=0;M<f.length;M++){const _=f[M];!_||!h[M]||(_.setMatrixAt(_.count++,c[M]),a.setMatrixAt(a.count++,c[M]))}for(const M of i)M.userData.visible=M.count;for(let M=0;M<f.length;M++){const _=f[M];_&&!h[M]&&_.setMatrixAt(_.count++,c[M])}for(const M of i)M.userData.total=M.count,M.visible=M.count>0,M.visible&&(M.instanceMatrix.needsUpdate=!0,M.computeBoundingSphere(),M.count=M.userData.visible)}}}const vi={daisy:{price:1,name:"Daisy",seconds:20,color:"#fff5df"},poppy:{price:2,name:"Poppy",seconds:32,color:"#ff644b"},sunflower:{price:3,name:"Sunflower",seconds:48,color:"#ffbf28"}};function ab(r,e){return vi[r].seconds*e.factor}const ri={basic:{price:2,name:"Basic soil",factor:1,color:"#cf925c"},loam:{price:3,name:"Loamy soil",factor:.75,color:"#aa6340"},compost:{price:5,name:"Compost soil",factor:.5,color:"#704533"}},zn={bucket:{name:"Water bucket",category:"Others",price:1,effect:"Waters one plant. Consumed on use."},bottle:{name:"Plastic bottle",model:"water-bottle",recyclable:!0},can:{name:"Metal can",model:"can",recyclable:!0},bag:{name:"Rubbish bag",model:"rubbish-bag",recyclable:!0}};for(const[r,e]of Object.entries(ri))zn[r]={name:e.name,category:"Soil",price:e.price,detail:Math.round(100*e.factor)+"% growth time",effect:e.factor===1?"Grows plants at normal speed.":"Cuts growth time by "+Math.round(100*(1-e.factor))+"%."};for(const[r,e]of Object.entries(vi))zn[r]={name:e.name+" seed",category:"Seed",price:e.price,detail:e.seconds+"s base",effect:"Blooms in "+e.seconds+" seconds on basic soil."};const Bc=["bottle","can","bag"];async function cb(r,e){const t=await Promise.all(Bc.map(i=>Sa("props/"+zn[i].model))),n=Qh.map(([i,s],o)=>{const a=o%Bc.length,c=e.floor(i,s);if(c===null)throw new Error("Invalid litter spot "+o);return{position:new H(i,c,s),model:a,userData:{type:Bc[a]},visible:!0}});return{pickups:n,update:ob(r,t.map(i=>i.scene),n)}}function lb(r,e){const t=new Kh(r),n=Object.fromEntries(e.map(o=>[o.name,t.clipAction(o)]));let i;function s(o){o!==i&&(i==null||i.fadeOut(.13),i=o,i.reset().fadeIn(.13).play())}return{reset(){t.stopAllAction(),i=null,s(n.Idle)},update(o,a,c=1){n.Walk.timeScale=c,s(a?n.Walk:n.Idle),t.update(o)}}}const Vt={forward:"KeyW",back:"KeyS",left:"KeyA",right:"KeyD",jump:"Space",sprint:"ShiftLeft",sprintRight:"ShiftRight",reset:"KeyR",collect:"KeyC",shop:"KeyB",inventory:"KeyI",mode:"Tab",soil:"KeyP",plant:"KeyE",water:"KeyE",pause:"Escape",perspective:"KeyV"};function js(r){return r===Vt.sprint||r===Vt.sprintRight?"Shift":r.replace(/^Key/,"")}async function ub(r,e,t){const n=await Sa("characters/player"),i=n.scene;r.add(i),i.traverse(d=>{d.isMesh&&(d.castShadow=!0,d.layers.set(2))});const s=lb(i,n.animations),o=new H,a=new H(0,1,0);let c,f;function h(d,p,g,y,M){const v=M||p.has(Vt.sprint)||p.has(Vt.sprintRight)?Gr.sprintMultiplier:1;o.set(p.has(Vt.right)-p.has(Vt.left)+y.x,0,p.has(Vt.back)-p.has(Vt.forward)+y.y).clampLength(0,1).applyAxisAngle(a,g);const S=i.position.y-c;if(o.lengthSq())for(const E of["x","z"]){const D=i.position,L=D[E];D[E]+=o[E]*d*Gr.speed*v;const B=e.floor(D.x,D.z);B===null||Math.abs(B-c)>Gr.maxStep||t(D.x,D.z)?D[E]=L:c=B}o.lengthSq()&&(i.rotation.y=Math.atan2(o.x,o.z));const{gravity:w}=Gr;i.position.y=c+Math.max(0,S+f*d-.5*w*d*d),f=i.position.y>c?f-w*d:0,s.update(d,o.lengthSq()&&i.position.y===c,v)}return{tick:h,position:i.position,get floor(){return c},jump(){i.position.y===c&&f===0&&(f=Gr.jumpSpeed)},reset(){f=0,c=e.floor(0,6),i.position.set(0,c,6),i.rotation.y=Math.PI,s.reset()},snapshot(){return{position:i.position.toArray(),rotation:i.rotation.y,verticalSpeed:f}},restore(d){i.position.fromArray(d.position),c=e.floor(i.position.x,i.position.z),i.rotation.y=d.rotation,f=d.verticalSpeed}}}function fb(r,e,t,n,i){const{cameraHeight:s,cameraDistance:o,sensitivity:a,minPitch:c,maxPitch:f}=Gr,h=Math.hypot(s,o),d=new H(0,1,0),p=new H,g=new H;let y,M,_=0,v=0,S=!1;function w(){g.copy(t.position),_=v=0,S=!1}function E(B){return!i.active||S?M:Math.max(M,B?.68:Math.atan2(s,o))}function D(B,k){const P=Zt.perspective==="first";y-=B*a,k&&(M=Bn.clamp(E(P)+k*a,P?-1.45:c,f),S=i.active)}r.addEventListener("click",async B=>{if(!(i.active||document.pointerLockElement===r||B.pointerType==="touch"||ci.enabled))try{await r.requestPointerLock()}catch{}}),document.addEventListener("mousemove",B=>{document.pointerLockElement===r&&D(B.movementX,B.movementY)});function L(B){i.active||(S=!1);const k=Math.hypot(t.position.x-g.x,t.position.z-g.z);g.copy(t.position);const P=Zt.bobbing&&!i.active&&t.position.y===t.floor&&k>1e-4;P&&(_=(_+k*4.1)%(Math.PI*2));const A=Zt.perspective==="first"?.033:.046;v=Bn.damp(v,P?Math.sin(_)*A:0,18,B);const O=t.position.y+v;if(Zt.perspective==="first"){e.layers.disable(2),e.position.set(t.position.x,O+1.62,t.position.z),e.rotation.set(-E(!0),y,0,"YXZ"),e.updateMatrixWorld();return}e.layers.enable(2),M=Math.max(c,M),p.set(t.position.x,O+1,t.position.z);const X=E(!1);e.position.set(0,h*Math.sin(X),h*Math.cos(X)).applyAxisAngle(d,y).add(p),n.adjustCamera(p,e),i.active||(p.y+=.63*(1-Bn.smoothstep(X,.2,.45))*e.position.distanceTo(p)/h),e.lookAt(p),e.updateMatrixWorld()}return{update:L,look:D,get yaw(){return y},reset(){y=0,M=.2,w()},snapshot(){return{yaw:y,pitch:M}},restore(B){y=B.yaw,M=B.pitch,w()}}}function hb(){const r=Array(Mn.hotbar+Mn.rows*Mn.columns).fill(null);let e=0,t=0;const n=new Set;function i(){for(const o of n)o()}function s(){r.fill(null),Mn.starter.forEach((o,a)=>{r[a]={type:o,count:zn[o].recyclable?null:Mn.stack}}),t=Mn.coins,e=0,i()}return s(),{items:r,reset:s,subscribe(o){n.add(o)},get held(){var o;return(o=r[e])==null?void 0:o.type},get selected(){return e},get coins(){return t},select(o){e=o},swap(o,a){const c=r[a];r[a]=r[o],r[o]=c,e=a,i()},quantity(o){var a;return((a=r.find(c=>(c==null?void 0:c.type)===o))==null?void 0:a.count)||0},buy(o){var f;const a=(f=zn[o])==null?void 0:f.price;if(a===void 0)return"Unavailable item";if(t<a)return"Not enough coins";const c=r.find(h=>(h==null?void 0:h.type)===o);if(c)c.count++;else{const h=r.indexOf(null);if(h<0)return"Backpack full";r[h]={type:o,count:1}}return t-=a,i(),null},consume(){var o;return(o=r[e])!=null&&o.count?(--r[e].count===0&&(r[e]=null),i(),!0):!1},add(o){var c;const a=r.indexOf(null);return a<0||!((c=zn[o])!=null&&c.recyclable)?!1:(r[a]={type:o},i(),!0)},recycle(o){var a,c;return(c=zn[(a=r[o])==null?void 0:a.type])!=null&&c.recyclable?(t+=Mn.recycleReward,r[o]=null,i(),!0):!1},snapshot(){return{items:r,coins:t,selected:e}},restore(o){r.splice(0,r.length,...o.items),t=o.coins,e=o.selected,i()}}}function db(r,e,t,n=()=>{}){function i(){let s=null,o=pa.pickup;for(const a of r){const c=a.position.distanceTo(e.position);a.visible&&c<o&&(s=a,o=c)}return s}return{nearby:i,get complete(){return r.every(s=>!s.visible)},ensureAvailable(s){let o=s-r.filter(a=>a.visible).length;for(const a of r){if(o<=0)break;a.visible||(a.visible=!0,o--)}},clearRemaining(){for(const s of r)s.visible=!1},collect(){const s=i();!s||!t.add(s.userData.type)||(s.visible=!1,n())},snapshot(){return r.map(s=>s.visible)},restore(s=[]){r.forEach((o,a)=>o.visible=s[a]??!0)}}}function jr(r,e,t,n,i,s){const o=new Sn(e,new Js({color:t,flatShading:!0}));return o.position.set(n,i,s),o.castShadow=!0,r.add(o),o}function pb(r){const e=new Pi;r.base.add(e),e.position.y=.09;const t=vi[r.seed].seconds/32;jr(e,new xr(.024,.04,t,6),4490048,0,t/2,0);for(const i of[-1,1]){const s=jr(e,new au(.23),6665020,i*.15,t*.43,0);s.scale.set(1,.35,.46),s.rotation.z=i*.5}const n=new Pi;n.position.y=t,e.add(n),n.rotation.x=r.seed==="sunflower"?1:.42;for(let i=0;i<8;i++){const s=i*Math.PI/4,o=jr(n,new ou(.14),vi[r.seed].color,Math.cos(s)*.18,0,Math.sin(s)*.18);o.scale.set(1,.4,.65),o.rotation.y=-s}jr(n,new Zs(.115),r.seed==="daisy"?16760096:6895394,0,.04,0),r.head=n,r.plant=e,n.visible=!1,e.scale.setScalar(.12)}function mb(r,e,t,n,i){return{base:jr(r,new xr(.49,.54,.12,12),ri[e].color,t,n+.06,i),soil:e}}function gb(r,e){r.seed=e,r.duration=ab(e,ri[r.soil]),r.kernel=jr(r.base,new Zs(.09),16768642,0,.095,0)}function vb(r){r.kernel.visible=!1,r.base.material.color.multiplyScalar(.56),r.elapsed=0,pb(r)}function _b(r,e){if(!r.plant||e>0&&r.elapsed>=r.duration)return;r.elapsed=Math.min(r.duration,r.elapsed+e);const t=r.elapsed/r.duration;r.plant.scale.setScalar(.12+.88*t),r.head.visible=t>.65,r.head.scale.setScalar(Math.max(0,(t-.65)/.35))}function yb(r,e){const t=document.createElement("button"),n=document.createElement("button"),i=document.createElement("div");t.id="mode",n.id="plotAction",i.id="guide",document.body.append(t,n,i),t.onclick=r,n.onclick=e;function s(a){document.body.classList.toggle("planting",a),Jo(t,a?"explore":"plant",a?"Switch to exploration":"Switch to planting"),n.hidden=!0,i.hidden=!a}function o(a,c,f,h,d,p){let g=ci.enabled?"Tap the ground to select a plot":"Click the ground to select a plot";if(f&&(g=h?ri[h.soil].name+" · Select seeds":"Select soil in the hotbar",!h&&d&&(g=ri[p.held].name),h&&!h.seed&&d&&(g=ri[h.soil].name+" · "+vi[p.held].name),h!=null&&h.seed)){const D=p.quantity("bucket"),L=h.plant?h.elapsed>=h.duration?"Grown":Math.ceil(h.duration-h.elapsed)+"s left":D?"Needs water ("+D+" left)":"Buy a water bucket at the shop";g=vi[h.seed].name+" · "+ri[h.soil].name+" · "+L}if(i.textContent!==g&&(i.textContent=g),n.hidden=!d,!d)return;const y=c.position.clone().project(a);if(Math.abs(y.x)>1||Math.abs(y.y)>1||Math.abs(y.z)>1){n.hidden=!0;return}n.dataset.label!==d[1]&&(n.dataset.label=d[1],n.innerHTML="<kbd>"+js(d[0])+"</kbd>"+d[1]);const M=(y.x+1)*innerWidth/2,_=(1-y.y)*innerHeight/2,v=parseFloat(getComputedStyle(t).left),S=M+n.offsetWidth+50+v<innerWidth?M+50:M-n.offsetWidth-50,w=document.querySelector("#bar").getBoundingClientRect().top-24,E=S<t.offsetWidth+v+12?t.getBoundingClientRect().top:w;n.style.left=Math.max(v,Math.min(S,innerWidth-n.offsetWidth-v))+"px",n.style.top=Math.max(v,Math.min(E-n.offsetHeight-12,_-24))+"px"}return{setMode:s,showSelection:o,hideAction(){n.hidden=!0}}}const Cn=pa.plotSize;function xb(r,e,t,n,i,s,o){const a=new Map,c=new Cl;c.layers.enable(1);const f=new Sn(new _a(.55,.6,40),new Ci({color:16775830,side:On}));f.rotation.x=-Math.PI/2,r.add(f);const h=yb(()=>g(!d),_);let d=!1,p=null;function g(S){d=S,S&&document.pointerLockElement&&document.exitPointerLock(),h.setMode(S),p=null,f.visible=!1}function y(S,w){if(!d||n.open)return;c.setFromCamera({x:2*S/innerWidth-1,y:1-2*w/innerHeight},e),p=null,f.visible=!1;const E=s.pick(c);if(!E)return;const D=Math.round(E.x/Cn),L=Math.round(E.z/Cn),B=s.floor(D*Cn,L*Cn);B===null||i(D*Cn,L*Cn)||(p=D+","+L,f.position.set(D*Cn,B+.045,L*Cn),f.visible=!0)}function M(){if(!d||!p||n.open)return;const S=a.get(p),w=t.held;if(!S&&ri[w])return[Vt.soil,"Place soil"];if(S&&!S.seed&&vi[w])return[Vt.plant,"Plant seed"];if(S!=null&&S.seed&&!S.plant&&w==="bucket")return[Vt.water,"Shower"]}function _(){if(!M())return;const S=t.held;v(p,S,f.position.x,f.position.z),t.consume(),ri[S]&&o.updateClutter(),vi[S]&&o.plant(),h.hideAction()}function v(S,w,E,D){ri[w]?a.set(S,mb(r,w,E,s.floor(E,D),D)):vi[w]?gb(a.get(S),w):w==="bucket"&&vb(a.get(S))}return{select:y,get plots(){return a},snapshot(){return Array.from(a,([S,{soil:w,seed:E,elapsed:D}])=>({key:S,soil:w,seed:E,elapsed:D}))},restore(S,w=!1){this.reset();for(const{key:E,soil:D,seed:L,elapsed:B}of S){const[k,P]=E.split(",").map(Number);let A=E;if(w)e:for(let Y=0;Y<=32;Y++)for(let ee=-Y;ee<=Y;ee++)for(let ae=-Y;ae<=Y;ae++){if(Math.max(Math.abs(ee),Math.abs(ae))!==Y)continue;const se=k+ee,Me=P+ae,ie=se+","+Me;if(!(a.has(ie)||i(se*Cn,Me*Cn)||s.floor(se*Cn,Me*Cn)===null)){A=ie;break e}}const[O,X]=A.split(",").map(Number);v(A,D,O*Cn,X*Cn),L&&v(A,L),B!=null&&(v(A,"bucket"),a.get(A).elapsed=B)}this.tick(0)},explore(){g(!1)},get active(){return d},handle(S){if(S.code===Vt.mode)return S.preventDefault(),S.repeat||g(!d),!0;if(!d)return!1;if(S.code==="Escape")return g(!1),!0;const w=M();return w&&S.code===w[0]?(S.repeat||_(),!0):!1},tick(S){for(const w of a.values())_b(w,S);d&&h.showSelection(e,f,p,a.get(p),M(),t)},reset(){g(!1);for(const{base:S}of a.values())r.remove(S),S.traverse(w=>{var E,D;(E=w.geometry)==null||E.dispose(),(D=w.material)==null||D.dispose()});a.clear()}}}function Mb(r,e,t){return{get open(){return r.open},get near(){return fa.some(([n,i])=>Math.hypot(t.position.x-n,t.position.z-i)<pa.shop)},handle(n,i){return r.open?(n.code===Vt.shop&&!n.repeat&&r.close(),!0):!i||!this.near||n.code!==Vt.shop||n.repeat?!1:(this.openNearby(),!0)},openNearby(){r.open||!this.near||(e.clear(),document.pointerLockElement&&document.exitPointerLock(),r.show())}}}var bb=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};function Sb(r){return r&&r.__esModule&&Object.prototype.hasOwnProperty.call(r,"default")?r.default:r}var ea={exports:{}},Eb=ea.exports,ph;function Tb(){return ph||(ph=1,(function(r,e){(function(t,n){r.exports=n()})(Eb,(function(){var t=function(l,u){return t=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(m,x){m.__proto__=x}||function(m,x){for(var b in x)Object.prototype.hasOwnProperty.call(x,b)&&(m[b]=x[b])},t(l,u)};function n(l,u){if(typeof u!="function"&&u!==null)throw new TypeError("Class extends value "+String(u)+" is not a constructor or null");t(l,u);function m(){this.constructor=l}l.prototype=u===null?Object.create(u):(m.prototype=u.prototype,new m)}var i=function(){return i=Object.assign||function(u){for(var m,x=1,b=arguments.length;x<b;x++){m=arguments[x];for(var T in m)Object.prototype.hasOwnProperty.call(m,T)&&(u[T]=m[T])}return u},i.apply(this,arguments)};function s(l,u,m){for(var x=0,b=u.length,T;x<b;x++)(T||!(x in u))&&(T||(T=Array.prototype.slice.call(u,0,x)),T[x]=u[x]);return l.concat(T||Array.prototype.slice.call(u))}typeof SuppressedError=="function"&&SuppressedError;var o=typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:bb,a=Object.keys,c=Array.isArray;typeof Promise<"u"&&!o.Promise&&(o.Promise=Promise);function f(l,u){return typeof u!="object"||a(u).forEach(function(m){l[m]=u[m]}),l}var h=Object.getPrototypeOf,d={}.hasOwnProperty;function p(l,u){return d.call(l,u)}function g(l,u){typeof u=="function"&&(u=u(h(l))),(typeof Reflect>"u"?a:Reflect.ownKeys)(u).forEach(function(m){M(l,m,u[m])})}var y=Object.defineProperty;function M(l,u,m,x){y(l,u,f(m&&p(m,"get")&&typeof m.get=="function"?{get:m.get,set:m.set,configurable:!0}:{value:m,configurable:!0,writable:!0},x))}function _(l){return{from:function(u){return l.prototype=Object.create(u.prototype),M(l.prototype,"constructor",l),{extend:g.bind(null,l.prototype)}}}}var v=Object.getOwnPropertyDescriptor;function S(l,u){var m=v(l,u),x;return m||(x=h(l))&&S(x,u)}var w=[].slice;function E(l,u,m){return w.call(l,u,m)}function D(l,u){return u(l)}function L(l){if(!l)throw new Error("Assertion Failed")}function B(l){o.setImmediate?setImmediate(l):setTimeout(l,0)}function k(l,u){return l.reduce(function(m,x,b){var T=u(x,b);return T&&(m[T[0]]=T[1]),m},{})}function P(l,u){if(typeof u=="string"&&p(l,u))return l[u];if(!u)return l;if(typeof u!="string"){for(var m=[],x=0,b=u.length;x<b;++x){var T=P(l,u[x]);m.push(T)}return m}var C=u.indexOf(".");if(C!==-1){var U=l[u.substr(0,C)];return U==null?void 0:P(U,u.substr(C+1))}}function A(l,u,m){if(!(!l||u===void 0)&&!("isFrozen"in Object&&Object.isFrozen(l)))if(typeof u!="string"&&"length"in u){L(typeof m!="string"&&"length"in m);for(var x=0,b=u.length;x<b;++x)A(l,u[x],m[x])}else{var T=u.indexOf(".");if(T!==-1){var C=u.substr(0,T),U=u.substr(T+1);if(U==="")m===void 0?c(l)&&!isNaN(parseInt(C))?l.splice(C,1):delete l[C]:l[C]=m;else{var N=l[C];if(!N||!p(l,C)){if(m===void 0)return;N=l[C]={}}A(N,U,m)}}else m===void 0?c(l)&&!isNaN(parseInt(u))?l.splice(u,1):delete l[u]:l[u]=m}}function O(l,u){typeof u=="string"?A(l,u,void 0):"length"in u&&[].map.call(u,function(m){A(l,m,void 0)})}function X(l){var u={};for(var m in l)p(l,m)&&(u[m]=l[m]);return u}var Y=[].concat;function ee(l){return Y.apply([],l)}var ae="BigUint64Array,BigInt64Array,Array,Boolean,String,Date,RegExp,Blob,File,FileList,FileSystemFileHandle,FileSystemDirectoryHandle,ArrayBuffer,DataView,Uint8ClampedArray,ImageBitmap,ImageData,Map,Set,CryptoKey".split(",").concat(ee([8,16,32,64].map(function(l){return["Int","Uint","Float"].map(function(u){return u+l+"Array"})}))).filter(function(l){return o[l]}),se=new Set(ae.map(function(l){return o[l]}));function Me(l){var u={};for(var m in l)if(p(l,m)){var x=l[m];u[m]=!x||typeof x!="object"||se.has(x.constructor)?x:Me(x)}return u}var ie=null;function we(l){ie=new WeakMap;var u=Ne(l);return ie=null,u}function Ne(l){if(!l||typeof l!="object")return l;var u=ie.get(l);if(u)return u;if(c(l)){u=[],ie.set(l,u);for(var m=0,x=l.length;m<x;++m)u.push(Ne(l[m]))}else if(se.has(l.constructor))u=l;else{var b=h(l);u=b===Object.prototype?{}:Object.create(b),ie.set(l,u);for(var T in l)p(l,T)&&(u[T]=Ne(l[T]))}return u}var Qe={}.toString;function _t(l){return Qe.call(l).slice(8,-1)}var Lt=typeof Symbol<"u"?Symbol.iterator:"@@iterator",Ht=typeof Lt=="symbol"?function(l){var u;return l!=null&&(u=l[Lt])&&u.apply(l)}:function(){return null};function Mt(l,u){var m=l.indexOf(u);return m>=0&&l.splice(m,1),m>=0}var fe={};function ye(l){var u,m,x,b;if(arguments.length===1){if(c(l))return l.slice();if(this===fe&&typeof l=="string")return[l];if(b=Ht(l)){for(m=[];x=b.next(),!x.done;)m.push(x.value);return m}if(l==null)return[l];if(u=l.length,typeof u=="number"){for(m=new Array(u);u--;)m[u]=l[u];return m}return[l]}for(u=arguments.length,m=new Array(u);u--;)m[u]=arguments[u];return m}var Ve=typeof Symbol<"u"?function(l){return l[Symbol.toStringTag]==="AsyncFunction"}:function(){return!1},lt=["Modify","Bulk","OpenFailed","VersionChange","Schema","Upgrade","InvalidTable","MissingAPI","NoSuchDatabase","InvalidArgument","SubTransaction","Unsupported","Internal","DatabaseClosed","PrematureCommit","ForeignAwait"],Ze=["Unknown","Constraint","Data","TransactionInactive","ReadOnly","Version","NotFound","InvalidState","InvalidAccess","Abort","Timeout","QuotaExceeded","Syntax","DataClone"],bt=lt.concat(Ze),on={VersionChanged:"Database version changed by other database connection",DatabaseClosed:"Database has been closed",Abort:"Transaction aborted",TransactionInactive:"Transaction has already completed or failed",MissingAPI:"IndexedDB API missing. Please visit https://tinyurl.com/y2uuvskb"};function V(l,u){this.name=l,this.message=u}_(V).from(Error).extend({toString:function(){return this.name+": "+this.message}});function Bt(l,u){return l+". Errors: "+Object.keys(u).map(function(m){return u[m].toString()}).filter(function(m,x,b){return b.indexOf(m)===x}).join(`
`)}function ut(l,u,m,x){this.failures=u,this.failedKeys=x,this.successCount=m,this.message=Bt(l,u)}_(ut).from(V);function nt(l,u){this.name="BulkError",this.failures=Object.keys(u).map(function(m){return u[m]}),this.failuresByPos=u,this.message=Bt(l,this.failures)}_(nt).from(V);var Ge=bt.reduce(function(l,u){return l[u]=u+"Error",l},{}),Gt=V,pe=bt.reduce(function(l,u){var m=u+"Error";function x(b,T){this.name=m,b?typeof b=="string"?(this.message="".concat(b).concat(T?`
 `+T:""),this.inner=T||null):typeof b=="object"&&(this.message="".concat(b.name," ").concat(b.message),this.inner=b):(this.message=on[u]||m,this.inner=null)}return _(x).from(Gt),l[u]=x,l},{});pe.Syntax=SyntaxError,pe.Type=TypeError,pe.Range=RangeError;var mt=Ze.reduce(function(l,u){return l[u+"Error"]=pe[u],l},{});function Jt(l,u){if(!l||l instanceof V||l instanceof TypeError||l instanceof SyntaxError||!l.name||!mt[l.name])return l;var m=new mt[l.name](u||l.message,l);return"stack"in l&&M(m,"stack",{get:function(){return this.inner.stack}}),m}var Wt=bt.reduce(function(l,u){return["Syntax","Type","Range"].indexOf(u)===-1&&(l[u+"Error"]=pe[u]),l},{});Wt.ModifyError=ut,Wt.DexieError=V,Wt.BulkError=nt;function F(){}function R(l){return l}function $(l,u){return l==null||l===R?u:function(m){return u(l(m))}}function le(l,u){return function(){l.apply(this,arguments),u.apply(this,arguments)}}function xe(l,u){return l===F?u:function(){var m=l.apply(this,arguments);m!==void 0&&(arguments[0]=m);var x=this.onsuccess,b=this.onerror;this.onsuccess=null,this.onerror=null;var T=u.apply(this,arguments);return x&&(this.onsuccess=this.onsuccess?le(x,this.onsuccess):x),b&&(this.onerror=this.onerror?le(b,this.onerror):b),T!==void 0?T:m}}function ue(l,u){return l===F?u:function(){l.apply(this,arguments);var m=this.onsuccess,x=this.onerror;this.onsuccess=this.onerror=null,u.apply(this,arguments),m&&(this.onsuccess=this.onsuccess?le(m,this.onsuccess):m),x&&(this.onerror=this.onerror?le(x,this.onerror):x)}}function Je(l,u){return l===F?u:function(){var m=l.apply(this,arguments),x=arguments[0];f(x,m);var b=this.onsuccess,T=this.onerror;this.onsuccess=null,this.onerror=null;var C=u.apply(this,arguments);return b&&(this.onsuccess=this.onsuccess?le(b,this.onsuccess):b),T&&(this.onerror=this.onerror?le(T,this.onerror):T),m===void 0?C===void 0?void 0:C:f(m,C)}}function Ae(l,u){return l===F?u:function(){return u.apply(this,arguments)===!1?!1:l.apply(this,arguments)}}function We(l,u){return l===F?u:function(){var m=l.apply(this,arguments);if(m&&typeof m.then=="function"){for(var x=this,b=arguments.length,T=new Array(b);b--;)T[b]=arguments[b];return m.then(function(){return u.apply(x,T)})}return u.apply(this,arguments)}}var Be=typeof location<"u"&&/^(http|https):\/\/(localhost|127\.0\.0\.1)/.test(location.href);function Se(l,u){Be=l}var Ce={},rt=100,Ke=typeof Promise>"u"?[]:(function(){var l=Promise.resolve();if(typeof crypto>"u"||!crypto.subtle)return[l,h(l),l];var u=crypto.subtle.digest("SHA-512",new Uint8Array([0]));return[u,h(u),l]})(),De=Ke[0],pt=Ke[1],W=Ke[2],Ee=pt&&pt.then,Te=De&&De.constructor,ke=!!W;function be(){queueMicrotask(wa)}var me=function(l,u){Ln.push([l,u]),at&&(be(),at=!1)},He=!0,at=!0,Pt=[],At=[],Dn=R,Qt={id:"global",global:!0,ref:0,unhandleds:[],onunhandled:F,pgp:!1,env:{},finalize:F},je=Qt,Ln=[],Yn=0,nr=[];function Pe(l){if(typeof this!="object")throw new TypeError("Promises must be constructed via new");this._listeners=[],this._lib=!1;var u=this._PSD=je;if(typeof l!="function"){if(l!==Ce)throw new TypeError("Not a function");this._state=arguments[1],this._value=arguments[2],this._state===!1&&Sr(this,this._value);return}this._state=null,this._value=null,++u.ref,ir(this,l)}var Ni={get:function(){var l=je,u=it;function m(x,b){var T=this,C=!l.global&&(l!==je||u!==it),U=C&&!Et(),N=new Pe(function(z,K){hs(T,new us(mn(x,l,C,U),mn(b,l,C,U),z,K,l))});return this._consoleTask&&(N._consoleTask=this._consoleTask),N}return m.prototype=Ce,m},set:function(l){M(this,"then",l&&l.prototype===Ce?Ni:{get:function(){return l},set:Ni.set})}};g(Pe.prototype,{then:Ni,_then:function(l,u){hs(this,new us(null,null,l,u,je))},catch:function(l){if(arguments.length===1)return this.then(null,l);var u=arguments[0],m=arguments[1];return typeof u=="function"?this.then(null,function(x){return x instanceof u?m(x):Q(x)}):this.then(null,function(x){return x&&x.name===u?m(x):Q(x)})},finally:function(l){return this.then(function(u){return Pe.resolve(l()).then(function(){return u})},function(u){return Pe.resolve(l()).then(function(){return Q(u)})})},timeout:function(l,u){var m=this;return l<1/0?new Pe(function(x,b){var T=setTimeout(function(){return b(new pe.Timeout(u))},l);m.then(x,b).finally(clearTimeout.bind(null,T))}):this}}),typeof Symbol<"u"&&Symbol.toStringTag&&M(Pe.prototype,Symbol.toStringTag,"Dexie.Promise"),Qt.env=Xt();function us(l,u,m,x,b){this.onFulfilled=typeof l=="function"?l:null,this.onRejected=typeof u=="function"?u:null,this.resolve=m,this.reject=x,this.psd=b}g(Pe,{all:function(){var l=ye.apply(null,arguments).map(kt);return new Pe(function(u,m){l.length===0&&u([]);var x=l.length;l.forEach(function(b,T){return Pe.resolve(b).then(function(C){l[T]=C,--x||u(l)},m)})})},resolve:function(l){if(l instanceof Pe)return l;if(l&&typeof l.then=="function")return new Pe(function(m,x){l.then(m,x)});var u=new Pe(Ce,!0,l);return u},reject:Q,race:function(){var l=ye.apply(null,arguments).map(kt);return new Pe(function(u,m){l.map(function(x){return Pe.resolve(x).then(u,m)})})},PSD:{get:function(){return je},set:function(l){return je=l}},totalEchoes:{get:function(){return it}},newPSD:Xe,usePSD:yt,scheduler:{get:function(){return me},set:function(l){me=l}},rejectionMapper:{get:function(){return Dn},set:function(l){Dn=l}},follow:function(l,u){return new Pe(function(m,x){return Xe(function(b,T){var C=je;C.unhandleds=[],C.onunhandled=T,C.finalize=le(function(){var U=this;I(function(){U.unhandleds.length===0?b():T(U.unhandleds[0])})},C.finalize),l()},u,m,x)})}}),Te&&(Te.allSettled&&M(Pe,"allSettled",function(){var l=ye.apply(null,arguments).map(kt);return new Pe(function(u){l.length===0&&u([]);var m=l.length,x=new Array(m);l.forEach(function(b,T){return Pe.resolve(b).then(function(C){return x[T]={status:"fulfilled",value:C}},function(C){return x[T]={status:"rejected",reason:C}}).then(function(){return--m||u(x)})})})}),Te.any&&typeof AggregateError<"u"&&M(Pe,"any",function(){var l=ye.apply(null,arguments).map(kt);return new Pe(function(u,m){l.length===0&&m(new AggregateError([]));var x=l.length,b=new Array(x);l.forEach(function(T,C){return Pe.resolve(T).then(function(U){return u(U)},function(U){b[C]=U,--x||m(new AggregateError(b))})})})}),Te.withResolvers&&(Pe.withResolvers=Te.withResolvers));function ir(l,u){try{u(function(m){if(l._state===null){if(m===l)throw new TypeError("A promise cannot be resolved with itself.");var x=l._lib&&Fi();m&&typeof m.then=="function"?ir(l,function(b,T){m instanceof Pe?m._then(b,T):m.then(b,T)}):(l._state=!0,l._value=m,fs(l)),x&&Oi()}},Sr.bind(null,l))}catch(m){Sr(l,m)}}function Sr(l,u){if(At.push(u),l._state===null){var m=l._lib&&Fi();u=Dn(u),l._state=!1,l._value=u,j(l),fs(l),m&&Oi()}}function fs(l){var u=l._listeners;l._listeners=[];for(var m=0,x=u.length;m<x;++m)hs(l,u[m]);var b=l._PSD;--b.ref||b.finalize(),Yn===0&&(++Yn,me(function(){--Yn===0&&ds()},[]))}function hs(l,u){if(l._state===null){l._listeners.push(u);return}var m=l._state?u.onFulfilled:u.onRejected;if(m===null)return(l._state?u.resolve:u.reject)(l._value);++u.psd.ref,++Yn,me(Ta,[m,l,u])}function Ta(l,u,m){try{var x,b=u._value;!u._state&&At.length&&(At=[]),x=Be&&u._consoleTask?u._consoleTask.run(function(){return l(b)}):l(b),!u._state&&At.indexOf(b)===-1&&te(u),m.resolve(x)}catch(T){m.reject(T)}finally{--Yn===0&&ds(),--m.psd.ref||m.psd.finalize()}}function wa(){yt(Qt,function(){Fi()&&Oi()})}function Fi(){var l=He;return He=!1,at=!1,l}function Oi(){var l,u,m;do for(;Ln.length>0;)for(l=Ln,Ln=[],m=l.length,u=0;u<m;++u){var x=l[u];x[0].apply(null,x[1])}while(Ln.length>0);He=!0,at=!0}function ds(){var l=Pt;Pt=[],l.forEach(function(x){x._PSD.onunhandled.call(null,x._value,x)});for(var u=nr.slice(0),m=u.length;m;)u[--m]()}function I(l){function u(){l(),nr.splice(nr.indexOf(u),1)}nr.push(u),++Yn,me(function(){--Yn===0&&ds()},[])}function j(l){Pt.some(function(u){return u._value===l._value})||Pt.push(l)}function te(l){for(var u=Pt.length;u;)if(Pt[--u]._value===l._value){Pt.splice(u,1);return}}function Q(l){return new Pe(Ce,!1,l)}function G(l,u){var m=je;return function(){var x=Fi(),b=je;try{return qe(m,!0),l.apply(this,arguments)}catch(T){u&&u(T)}finally{qe(b,!1),x&&Oi()}}}var ve={awaits:0,echoes:0,id:0},Fe=0,ze=[],Oe=0,it=0,st=0;function Xe(l,u,m,x){var b=je,T=Object.create(b);T.parent=b,T.ref=0,T.global=!1,T.id=++st,Qt.env,T.env=ke?{Promise:Pe,PromiseProp:{value:Pe,configurable:!0,writable:!0},all:Pe.all,race:Pe.race,allSettled:Pe.allSettled,any:Pe.any,resolve:Pe.resolve,reject:Pe.reject}:{},u&&f(T,u),++b.ref,T.finalize=function(){--this.parent.ref||this.parent.finalize()};var C=yt(T,l,m,x);return T.ref===0&&T.finalize(),C}function gt(){return ve.id||(ve.id=++Fe),++ve.awaits,ve.echoes+=rt,ve.id}function Et(){return ve.awaits?(--ve.awaits===0&&(ve.id=0),ve.echoes=ve.awaits*rt,!0):!1}(""+Ee).indexOf("[native code]")===-1&&(gt=Et=F);function kt(l){return ve.echoes&&l&&l.constructor===Te?(gt(),l.then(function(u){return Et(),u},function(u){return Et(),Rt(u)})):l}function zt(l){++it,(!ve.echoes||--ve.echoes===0)&&(ve.echoes=ve.awaits=ve.id=0),ze.push(je),qe(l,!0)}function Nt(){var l=ze[ze.length-1];ze.pop(),qe(l,!1)}function qe(l,u){var m=je;if((u?ve.echoes&&(!Oe++||l!==je):Oe&&(!--Oe||l!==je))&&queueMicrotask(u?zt.bind(null,l):Nt),l!==je&&(je=l,m===Qt&&(Qt.env=Xt()),ke)){var x=Qt.env.Promise,b=l.env;(m.global||l.global)&&(Object.defineProperty(o,"Promise",b.PromiseProp),x.all=b.all,x.race=b.race,x.resolve=b.resolve,x.reject=b.reject,b.allSettled&&(x.allSettled=b.allSettled),b.any&&(x.any=b.any))}}function Xt(){var l=o.Promise;return ke?{Promise:l,PromiseProp:Object.getOwnPropertyDescriptor(o,"Promise"),all:l.all,race:l.race,allSettled:l.allSettled,any:l.any,resolve:l.resolve,reject:l.reject}:{}}function yt(l,u,m,x,b){var T=je;try{return qe(l,!0),u(m,x,b)}finally{qe(T,!1)}}function mn(l,u,m,x){return typeof l!="function"?l:function(){var b=je;m&&gt(),qe(u,!0);try{return l.apply(this,arguments)}finally{qe(b,!1),x&&queueMicrotask(Et)}}}function di(l){Promise===Te&&ve.echoes===0?Oe===0?l():enqueueNativeMicroTask(l):setTimeout(l,0)}var Rt=Pe.reject;function yi(l,u,m,x){if(!l.idbdb||!l._state.openComplete&&!je.letThrough&&!l._vip){if(l._state.openComplete)return Rt(new pe.DatabaseClosed(l._state.dbOpenError));if(!l._state.isBeingOpened){if(!l._state.autoOpen)return Rt(new pe.DatabaseClosed);l.open().catch(F)}return l._state.dbReadyPromise.then(function(){return yi(l,u,m,x)})}else{var b=l._createTransaction(u,m,l._dbSchema);try{b.create(),l._state.PR1398_maxLoop=3}catch(T){return T.name===Ge.InvalidState&&l.isOpen()&&--l._state.PR1398_maxLoop>0?(console.warn("Dexie: Need to reopen db"),l.close({disableAutoOpen:!1}),l.open().then(function(){return yi(l,u,m,x)})):Rt(T)}return b._promise(u,function(T,C){return Xe(function(){return je.trans=b,x(T,C,b)})}).then(function(T){if(u==="readwrite")try{b.idbtrans.commit()}catch{}return u==="readonly"?T:b._completion.then(function(){return T})})}}var Kt="4.4.7",en="￿",gn=-1/0,Yt="Invalid key provided. Keys must be of type string, number, Date or Array<string | number | Date>.",un="String expected.",Er=1e3,Vn="__dbnames",Aa="readonly",Ra="readwrite";function rr(l,u){return l?u?function(){return l.apply(this,arguments)&&u.apply(this,arguments)}:l:u}var gu={type:3,lower:-1/0,lowerOpen:!1,upper:[[]],upperOpen:!1};function eo(l){return typeof l=="string"&&!/\./.test(l)?function(u){return u[l]===void 0&&l in u&&(u=we(u),delete u[l]),u}:function(u){return u}}function vu(){throw pe.Type("Entity instances must never be new:ed. Instances are generated by the framework bypassing the constructor.")}function Ct(l,u){try{var m=_u(l),x=_u(u);if(m!==x)return m==="Array"?1:x==="Array"?-1:m==="binary"?1:x==="binary"?-1:m==="string"?1:x==="string"?-1:m==="Date"?1:x!=="Date"?NaN:-1;switch(m){case"number":case"Date":case"string":return l>u?1:l<u?-1:0;case"binary":return ld(yu(l),yu(u));case"Array":return cd(l,u)}}catch{}return NaN}function cd(l,u){for(var m=l.length,x=u.length,b=m<x?m:x,T=0;T<b;++T){var C=Ct(l[T],u[T]);if(C!==0)return C}return m===x?0:m<x?-1:1}function ld(l,u){for(var m=l.length,x=u.length,b=m<x?m:x,T=0;T<b;++T)if(l[T]!==u[T])return l[T]<u[T]?-1:1;return m===x?0:m<x?-1:1}function _u(l){var u=typeof l;if(u!=="object")return u;if(ArrayBuffer.isView(l))return"binary";var m=_t(l);return m==="ArrayBuffer"?"binary":m}function yu(l){return l instanceof Uint8Array?l:ArrayBuffer.isView(l)?new Uint8Array(l.buffer,l.byteOffset,l.byteLength):new Uint8Array(l)}function to(l,u,m){var x=l.schema.yProps;return x?(u&&m.numFailures>0&&(u=u.filter(function(b,T){return!m.failures[T]})),Promise.all(x.map(function(b){var T=b.updatesTable;return u?l.db.table(T).where("k").anyOf(u).delete():l.db.table(T).clear()})).then(function(){return m})):m}var ps=(function(){function l(u){this["@@propmod"]=u}return l.prototype.execute=function(u){var m,x=this["@@propmod"];if(x.add!==void 0){var b=x.add;if(c(b))return s(s([],c(u)?u:[],!0),b).sort();if(typeof b=="number")return(Number(u)||0)+b;if(typeof b=="bigint")try{return BigInt(u)+b}catch{return BigInt(0)+b}throw new TypeError("Invalid term ".concat(b))}if(x.remove!==void 0){var T=x.remove;if(c(T))return c(u)?u.filter(function(U){return!T.includes(U)}).sort():[];if(typeof T=="number")return Number(u)-T;if(typeof T=="bigint")try{return BigInt(u)-T}catch{return BigInt(0)-T}throw new TypeError("Invalid subtrahend ".concat(T))}var C=(m=x.replacePrefix)===null||m===void 0?void 0:m[0];return C&&typeof u=="string"&&u.startsWith(C)?x.replacePrefix[1]+u.substring(C.length):u},l})();function xu(l,u){for(var m=a(u),x=m.length,b=!1,T=0;T<x;++T){var C=m[T],U=u[C],N=P(l,C);U instanceof ps?(A(l,C,U.execute(N)),b=!0):N!==U&&(A(l,C,U),b=!0)}return b}var Mu=(function(){function l(){}return l.prototype._trans=function(u,m,x){var b=this._tx||je.trans,T=this.name,C=Be&&typeof console<"u"&&console.createTask&&console.createTask("Dexie: ".concat(u==="readonly"?"read":"write"," ").concat(this.name));function U(K,J,ne){if(!ne.schema[T])throw new pe.NotFound("Table "+T+" not part of transaction");return m(ne.idbtrans,ne)}var N=Fi();try{var z=b&&b.db._novip===this.db._novip?b===je.trans?b._promise(u,U,x):Xe(function(){return b._promise(u,U,x)},{trans:b,transless:je.transless||je}):yi(this.db,u,[this.name],U);return C&&(z._consoleTask=C,z=z.catch(function(K){return console.trace(K),Rt(K)})),z}finally{N&&Oi()}},l.prototype.get=function(u,m){var x=this;return u&&u.constructor===Object?this.where(u).first(m):u==null?Rt(new pe.Type("Invalid argument to Table.get()")):this._trans("readonly",function(b){return x.core.get({trans:b,key:u}).then(function(T){return x.hook.reading.fire(T)})}).then(m)},l.prototype.where=function(u){if(typeof u=="string")return new this.db.WhereClause(this,u);if(c(u))return new this.db.WhereClause(this,"[".concat(u.join("+"),"]"));var m=a(u);if(m.length===1)return this.where(m[0]).equals(u[m[0]]);var x=this.schema.indexes.concat(this.schema.primKey).filter(function(K){if(K.compound&&m.every(function(ne){return K.keyPath.indexOf(ne)>=0})){for(var J=0;J<m.length;++J)if(m.indexOf(K.keyPath[J])===-1)return!1;return!0}return!1}).sort(function(K,J){return K.keyPath.length-J.keyPath.length})[0];if(x&&this.db._maxKey!==en){var b=x.keyPath.slice(0,m.length);return this.where(b).equals(b.map(function(K){return u[K]}))}!x&&Be&&console.warn("The query ".concat(JSON.stringify(u)," on ").concat(this.name," would benefit from a ")+"compound index [".concat(m.join("+"),"]"));var T=this.schema.idxByName;function C(K,J){return Ct(K,J)===0}var U=m.reduce(function(K,J){var ne=K[0],de=K[1],q=T[J],Z=u[J];return[ne||q,ne||!q?rr(de,q&&q.multi?function(oe){var re=P(oe,J);return c(re)&&re.some(function(_e){return C(Z,_e)})}:function(oe){return C(Z,P(oe,J))}):de]},[null,null]),N=U[0],z=U[1];return N?this.where(N.name).equals(u[N.keyPath]).filter(z):x?this.filter(z):this.where(m).equals("")},l.prototype.filter=function(u){return this.toCollection().and(u)},l.prototype.count=function(u){return this.toCollection().count(u)},l.prototype.offset=function(u){return this.toCollection().offset(u)},l.prototype.limit=function(u){return this.toCollection().limit(u)},l.prototype.each=function(u){return this.toCollection().each(u)},l.prototype.toArray=function(u){return this.toCollection().toArray(u)},l.prototype.toCollection=function(){return new this.db.Collection(new this.db.WhereClause(this))},l.prototype.orderBy=function(u){return new this.db.Collection(new this.db.WhereClause(this,c(u)?"[".concat(u.join("+"),"]"):u))},l.prototype.reverse=function(){return this.toCollection().reverse()},l.prototype.mapToClass=function(u){var m=this,x=m.db,b=m.name;this.schema.mappedClass=u,u.prototype instanceof vu&&(u=(function(N){n(z,N);function z(){return N!==null&&N.apply(this,arguments)||this}return Object.defineProperty(z.prototype,"db",{get:function(){return x},enumerable:!1,configurable:!0}),z.prototype.table=function(){return b},z})(u));for(var T=new Set,C=u.prototype;C;C=h(C))Object.getOwnPropertyNames(C).forEach(function(N){return T.add(N)});var U=function(N){if(!N)return N;var z=Object.create(u.prototype);for(var K in N)if(!T.has(K))try{z[K]=N[K]}catch{}return z};return this.schema.readHook&&this.hook.reading.unsubscribe(this.schema.readHook),this.schema.readHook=U,this.hook("reading",U),u},l.prototype.defineClass=function(){function u(m){f(this,m)}return this.mapToClass(u)},l.prototype.add=function(u,m){var x=this,b=this.schema.primKey,T=b.auto,C=b.keyPath,U=u;return C&&T&&(U=eo(C)(u)),this._trans("readwrite",function(N){return x.core.mutate({trans:N,type:"add",keys:m!=null?[m]:null,values:[U]})}).then(function(N){return N.numFailures?Pe.reject(N.failures[0]):N.lastResult}).then(function(N){if(C)try{A(u,C,N)}catch{}return N})},l.prototype.upsert=function(u,m){var x=this,b=this.schema.primKey.keyPath;return this._trans("readwrite",function(T){return x.core.get({trans:T,key:u}).then(function(C){var U=C??{};return xu(U,m),b&&A(U,b,u),x.core.mutate({trans:T,type:"put",values:[U],keys:[u],upsert:!0,updates:{keys:[u],changeSpecs:[m]}}).then(function(N){return N.numFailures?Pe.reject(N.failures[0]):!!C})})})},l.prototype.update=function(u,m){if(typeof u=="object"&&!c(u)){var x=P(u,this.schema.primKey.keyPath);return x===void 0?Rt(new pe.InvalidArgument("Given object does not contain its primary key")):this.where(":id").equals(x).modify(m)}else return this.where(":id").equals(u).modify(m)},l.prototype.put=function(u,m){var x=this,b=this.schema.primKey,T=b.auto,C=b.keyPath,U=u;return C&&T&&(U=eo(C)(u)),this._trans("readwrite",function(N){return x.core.mutate({trans:N,type:"put",values:[U],keys:m!=null?[m]:null})}).then(function(N){return N.numFailures?Pe.reject(N.failures[0]):N.lastResult}).then(function(N){if(C)try{A(u,C,N)}catch{}return N})},l.prototype.delete=function(u){var m=this;return this._trans("readwrite",function(x){return m.core.mutate({trans:x,type:"delete",keys:[u]}).then(function(b){return to(m,[u],b)}).then(function(b){return b.numFailures?Pe.reject(b.failures[0]):void 0})})},l.prototype.clear=function(){var u=this;return this._trans("readwrite",function(m){return u.core.mutate({trans:m,type:"deleteRange",range:gu}).then(function(x){return to(u,null,x)})}).then(function(m){return m.numFailures?Pe.reject(m.failures[0]):void 0})},l.prototype.bulkGet=function(u){var m=this;return this._trans("readonly",function(x){return m.core.getMany({keys:u,trans:x}).then(function(b){return b.map(function(T){return m.hook.reading.fire(T)})})})},l.prototype.bulkAdd=function(u,m,x){var b=this,T=Array.isArray(m)?m:void 0;x=x||(T?void 0:m);var C=x?x.allKeys:void 0;return this._trans("readwrite",function(U){var N=b.schema.primKey,z=N.auto,K=N.keyPath;if(K&&T)throw new pe.InvalidArgument("bulkAdd(): keys argument invalid on tables with inbound keys");if(T&&T.length!==u.length)throw new pe.InvalidArgument("Arguments objects and keys must have the same length");var J=u.length,ne=K&&z?u.map(eo(K)):u;return b.core.mutate({trans:U,type:"add",keys:T,values:ne,wantResults:C}).then(function(de){var q=de.numFailures,Z=de.results,oe=de.lastResult,re=de.failures,_e=C?Z:oe;if(q===0)return _e;throw new nt("".concat(b.name,".bulkAdd(): ").concat(q," of ").concat(J," operations failed"),re)})})},l.prototype.bulkPut=function(u,m,x){var b=this,T=Array.isArray(m)?m:void 0;x=x||(T?void 0:m);var C=x?x.allKeys:void 0;return this._trans("readwrite",function(U){var N=b.schema.primKey,z=N.auto,K=N.keyPath;if(K&&T)throw new pe.InvalidArgument("bulkPut(): keys argument invalid on tables with inbound keys");if(T&&T.length!==u.length)throw new pe.InvalidArgument("Arguments objects and keys must have the same length");var J=u.length,ne=K&&z?u.map(eo(K)):u;return b.core.mutate({trans:U,type:"put",keys:T,values:ne,wantResults:C}).then(function(de){var q=de.numFailures,Z=de.results,oe=de.lastResult,re=de.failures,_e=C?Z:oe;if(q===0)return _e;throw new nt("".concat(b.name,".bulkPut(): ").concat(q," of ").concat(J," operations failed"),re)})})},l.prototype.bulkUpdate=function(u){var m=this,x=u.map(function(C){return C.key}),b=u.map(function(C){return C.changes}),T=[];return this._trans("readwrite",function(C){var U=m.core;return U.getMany({trans:C,keys:x,cache:"clone"}).then(function(N){var z=U.schema.primaryKey,K=z.outbound,J=z.extractKey,ne=[],de=[];u.forEach(function(Z,oe){var re=Z.key,_e=Z.changes,ge=N[oe];if(ge){for(var ce=0,he=Object.keys(_e);ce<he.length;ce++){var Le=he[ce];A(ge,Le,_e[Le])}if(!K&&Ct(J(ge),re)!==0)throw new pe.Constraint("Cannot update primary key in bulkUpdate()");T.push(oe),ne.push(re),de.push(ge)}});var q=ne.length;return U.mutate({trans:C,type:"put",keys:ne,values:de,updates:{keys:x,changeSpecs:b}}).then(function(Z){var oe=Z.numFailures,re=Z.failures;if(oe===0)return q;for(var _e=0,ge=Object.keys(re);_e<ge.length;_e++){var ce=ge[_e],he=T[Number(ce)];if(he!=null){var Le=re[ce];delete re[ce],re[he]=Le}}throw new nt("".concat(m.name,".bulkUpdate(): ").concat(oe," of ").concat(q," operations failed"),re)})})})},l.prototype.bulkDelete=function(u){var m=this,x=u.length;return this._trans("readwrite",function(b){return m.core.mutate({trans:b,type:"delete",keys:u}).then(function(T){return to(m,u,T)})}).then(function(b){var T=b.numFailures,C=b.lastResult,U=b.failures;if(T===0)return C;throw new nt("".concat(m.name,".bulkDelete(): ").concat(T," of ").concat(x," operations failed"),U)})},l})();function ms(l){var u={},m=function(U,N){if(N){for(var z=arguments.length,K=new Array(z-1);--z;)K[z-1]=arguments[z];return u[U].subscribe.apply(null,K),l}else if(typeof U=="string")return u[U]};m.addEventType=T;for(var x=1,b=arguments.length;x<b;++x)T(arguments[x]);return m;function T(U,N,z){if(typeof U=="object")return C(U);N||(N=Ae),z||(z=F);var K={subscribers:[],fire:z,subscribe:function(J){K.subscribers.indexOf(J)===-1&&(K.subscribers.push(J),K.fire=N(K.fire,J))},unsubscribe:function(J){K.subscribers=K.subscribers.filter(function(ne){return ne!==J}),K.fire=K.subscribers.reduce(N,z)}};return u[U]=m[U]=K,K}function C(U){a(U).forEach(function(N){var z=U[N];if(c(z))T(N,U[N][0],U[N][1]);else if(z==="asap")var K=T(N,R,function(){for(var ne=arguments.length,de=new Array(ne);ne--;)de[ne]=arguments[ne];K.subscribers.forEach(function(q){B(function(){q.apply(null,de)})})});else throw new pe.InvalidArgument("Invalid event config")})}}function gs(l,u){return _(u).from({prototype:l}),u}function ud(l){return gs(Mu.prototype,function(m,x,b){this.db=l,this._tx=b,this.name=m,this.schema=x,this.hook=l._allTables[m]?l._allTables[m].hook:ms(null,{creating:[xe,F],reading:[$,R],updating:[Je,F],deleting:[ue,F]})})}function Tr(l,u){return!(l.filter||l.algorithm||l.or)&&(u?l.justLimit:!l.replayFilter)}function Ca(l,u){l.filter=rr(l.filter,u)}function Pa(l,u,m){var x=l.replayFilter;l.replayFilter=x?function(){return rr(x(),u())}:u,l.justLimit=m&&!x}function fd(l,u){l.isMatch=rr(l.isMatch,u)}function no(l,u){if(l.isPrimKey)return u.primaryKey;var m=u.getIndexByKeyPath(l.index);if(!m)throw new pe.Schema("KeyPath "+l.index+" on object store "+u.name+" is not indexed");return m}function bu(l,u,m){var x=no(l,u.schema);return u.openCursor({trans:m,values:!l.keysOnly,reverse:l.dir==="prev",unique:!!l.unique,query:{index:x,range:l.range}})}function io(l,u,m,x){var b=l.replayFilter?rr(l.filter,l.replayFilter()):l.filter;if(l.or){var T={},C=function(U,N,z){if(!b||b(N,z,function(ne){return N.stop(ne)},function(ne){return N.fail(ne)})){var K=N.primaryKey,J=""+K;J==="[object ArrayBuffer]"&&(J=""+new Uint8Array(K)),p(T,J)||(T[J]=!0,u(U,N,z))}};return Promise.all([l.or._iterate(C,m),Su(bu(l,x,m),l.algorithm,C,!l.keysOnly&&l.valueMapper)])}else return Su(bu(l,x,m),rr(l.algorithm,b),u,!l.keysOnly&&l.valueMapper)}function Su(l,u,m,x){var b=x?function(C,U,N){return m(x(C),U,N)}:m,T=G(b);return l.then(function(C){if(C)return C.start(function(){var U=function(){return C.continue()};(!u||u(C,function(N){return U=N},function(N){C.stop(N),U=F},function(N){C.fail(N),U=F}))&&T(C.value,C,function(N){return U=N}),U()})})}var hd=(function(){function l(){}return l.prototype._read=function(u,m){var x=this._ctx;return x.error?x.table._trans(null,Rt.bind(null,x.error)):x.table._trans("readonly",u).then(m)},l.prototype._write=function(u){var m=this._ctx;return m.error?m.table._trans(null,Rt.bind(null,m.error)):m.table._trans("readwrite",u,"locked")},l.prototype._addAlgorithm=function(u){var m=this._ctx;m.algorithm=rr(m.algorithm,u)},l.prototype._iterate=function(u,m){return io(this._ctx,u,m,this._ctx.table.core)},l.prototype.clone=function(u){var m=Object.create(this.constructor.prototype),x=Object.create(this._ctx);return u&&f(x,u),m._ctx=x,m},l.prototype.raw=function(){return this._ctx.valueMapper=null,this},l.prototype.each=function(u){var m=this._ctx;return this._read(function(x){return io(m,u,x,m.table.core)})},l.prototype.count=function(u){var m=this;return this._read(function(x){var b=m._ctx,T=b.table.core;if(Tr(b,!0))return T.count({trans:x,query:{index:no(b,T.schema),range:b.range}}).then(function(U){return Math.min(U,b.limit)});var C=0;return io(b,function(){return++C,!1},x,T).then(function(){return C})}).then(u)},l.prototype.sortBy=function(u,m){var x=u.split(".").reverse(),b=x[0],T=x.length-1;function C(z,K){return K?C(z[x[K]],K-1):z[b]}var U=this._ctx.dir==="next"?1:-1;function N(z,K){var J=C(z,T),ne=C(K,T);return Ct(J,ne)*U}return this.toArray(function(z){return z.slice().sort(N)}).then(m)},l.prototype.toArray=function(u){var m=this;return this._read(function(x){var b=m._ctx;if(Tr(b,!0)&&b.limit>0){var T=b.valueMapper,C=no(b,b.table.core.schema);return b.table.core.query({trans:x,limit:b.limit,values:!0,direction:b.dir==="prev"?"prev":void 0,query:{index:C,range:b.range}}).then(function(N){var z=N.result;return T?z.map(T):z})}else{var U=[];return io(b,function(N){return U.push(N)},x,b.table.core).then(function(){return U})}},u)},l.prototype.offset=function(u){var m=this._ctx;return u<=0?this:(m.offset+=u,Tr(m)?Pa(m,function(){var x=u;return function(b,T){return x===0?!0:x===1?(--x,!1):(T(function(){b.advance(x),x=0}),!1)}}):Pa(m,function(){var x=u;return function(){return--x<0}}),this)},l.prototype.limit=function(u){return this._ctx.limit=Math.min(this._ctx.limit,u),Pa(this._ctx,function(){var m=u;return function(x,b,T){return--m<=0&&b(T),m>=0}},!0),this},l.prototype.until=function(u,m){return Ca(this._ctx,function(x,b,T){return u(x.value)?(b(T),m):!0}),this},l.prototype.first=function(u){return this.limit(1).toArray(function(m){return m[0]}).then(u)},l.prototype.last=function(u){return this.reverse().first(u)},l.prototype.filter=function(u){return Ca(this._ctx,function(m){return u(m.value)}),fd(this._ctx,u),this},l.prototype.and=function(u){return this.filter(u)},l.prototype.or=function(u){return new this.db.WhereClause(this._ctx.table,u,this)},l.prototype.reverse=function(){return this._ctx.dir=this._ctx.dir==="prev"?"next":"prev",this._ondirectionchange&&this._ondirectionchange(this._ctx.dir),this},l.prototype.desc=function(){return this.reverse()},l.prototype.eachKey=function(u){var m=this._ctx;return m.keysOnly=!m.isMatch,this.each(function(x,b){u(b.key,b)})},l.prototype.eachUniqueKey=function(u){return this._ctx.unique="unique",this.eachKey(u)},l.prototype.eachPrimaryKey=function(u){var m=this._ctx;return m.keysOnly=!m.isMatch,this.each(function(x,b){u(b.primaryKey,b)})},l.prototype.keys=function(u){var m=this._ctx;m.keysOnly=!m.isMatch;var x=[];return this.each(function(b,T){x.push(T.key)}).then(function(){return x}).then(u)},l.prototype.primaryKeys=function(u){var m=this._ctx;if(Tr(m,!0)&&m.limit>0)return this._read(function(b){var T=no(m,m.table.core.schema);return m.table.core.query({trans:b,values:!1,limit:m.limit,direction:m.dir==="prev"?"prev":void 0,query:{index:T,range:m.range}})}).then(function(b){var T=b.result;return T}).then(u);m.keysOnly=!m.isMatch;var x=[];return this.each(function(b,T){x.push(T.primaryKey)}).then(function(){return x}).then(u)},l.prototype.uniqueKeys=function(u){return this._ctx.unique="unique",this.keys(u)},l.prototype.firstKey=function(u){return this.limit(1).keys(function(m){return m[0]}).then(u)},l.prototype.lastKey=function(u){return this.reverse().firstKey(u)},l.prototype.distinct=function(){var u=this._ctx,m=u.index&&u.table.schema.idxByName[u.index];if(!m||!m.multi)return this;var x={};return Ca(this._ctx,function(b){var T=b.primaryKey.toString(),C=p(x,T);return x[T]=!0,!C}),this},l.prototype.modify=function(u){var m=this,x=this._ctx;return this._write(function(b){var T;typeof u=="function"?T=u:T=function(re){return xu(re,u)};var C=x.table.core,U=C.schema.primaryKey,N=U.outbound,z=U.extractKey,K=200,J=m.db._options.modifyChunkSize;J&&(typeof J=="object"?K=J[C.name]||J["*"]||200:K=J);var ne=[],de=0,q=[],Z=function(re,_e){var ge=_e.failures,ce=_e.numFailures;de+=re-ce;for(var he=0,Le=a(ge);he<Le.length;he++){var Re=Le[he];ne.push(ge[Re])}},oe=u===Eu;return m.clone().primaryKeys().then(function(re){var _e=Tr(x)&&x.limit===1/0&&(typeof u!="function"||oe)&&{index:x.index,range:x.range},ge=function(ce){var he=Math.min(K,re.length-ce),Le=re.slice(ce,ce+he);return(oe?Promise.resolve([]):C.getMany({trans:b,keys:Le,cache:"immutable"})).then(function(Re){var Ie=[],Ye=[],wt=N?[]:null,et=oe?Le:[];if(!oe)for(var $e=0;$e<he;++$e){var ct=Re[$e],ft={value:we(ct),primKey:re[ce+$e]};T.call(ft,ft.value,ft)!==!1&&(ft.value==null?et.push(re[ce+$e]):!N&&Ct(z(ct),z(ft.value))!==0?(et.push(re[ce+$e]),Ie.push(ft.value)):(Ye.push(ft.value),N&&wt.push(re[ce+$e])))}return Promise.resolve(Ie.length>0&&C.mutate({trans:b,type:"add",values:Ie}).then(function(jt){for(var tt in jt.failures)et.splice(parseInt(tt),1);Z(Ie.length,jt)})).then(function(){return(Ye.length>0||_e&&typeof u=="object")&&C.mutate({trans:b,type:"put",keys:wt,values:Ye,criteria:_e,changeSpec:typeof u!="function"&&u,isAdditionalChunk:ce>0}).then(function(jt){return Z(Ye.length,jt)})}).then(function(){return(et.length>0||_e&&oe)&&C.mutate({trans:b,type:"delete",keys:et,criteria:_e,isAdditionalChunk:ce>0}).then(function(jt){return to(x.table,et,jt)}).then(function(jt){return Z(et.length,jt)})}).then(function(){return re.length>ce+he&&ge(ce+K)})})};return ge(0).then(function(){if(ne.length>0)throw new ut("Error modifying one or more objects",ne,de,q);return re.length})})})},l.prototype.delete=function(){var u=this._ctx,m=u.range;return Tr(u)&&!u.table.schema.yProps&&(u.isPrimKey||m.type===3)?this._write(function(x){var b=u.table.core.schema.primaryKey,T=m;return u.table.core.count({trans:x,query:{index:b,range:T}}).then(function(C){return u.table.core.mutate({trans:x,type:"deleteRange",range:T}).then(function(U){var N=U.failures,z=U.numFailures;if(z)throw new ut("Could not delete some values",Object.keys(N).map(function(K){return N[K]}),C-z);return C-z})})}):this.modify(Eu)},l})(),Eu=function(l,u){return u.value=null};function dd(l){return gs(hd.prototype,function(m,x){this.db=l;var b=gu,T=null;if(x)try{b=x()}catch(z){T=z}var C=m._ctx,U=C.table,N=U.hook.reading.fire;this._ctx={table:U,index:C.index,isPrimKey:!C.index||U.schema.primKey.keyPath&&C.index===U.schema.primKey.name,range:b,keysOnly:!1,dir:"next",unique:"",algorithm:null,filter:null,replayFilter:null,justLimit:!0,isMatch:null,offset:0,limit:1/0,error:T,or:C.or,valueMapper:N!==R?N:null}})}function pd(l,u){return l<u?-1:l===u?0:1}function md(l,u){return l>u?-1:l===u?0:1}function Un(l,u,m){var x=l instanceof wu?new l.Collection(l):l;return x._ctx.error=m?new m(u):new TypeError(u),x}function wr(l){var u=new l.Collection(l,function(){return Tu("")});return u._addAlgorithm(function(){return!1}),u}function gd(l){return l==="next"?function(u){return u.toUpperCase()}:function(u){return u.toLowerCase()}}function vd(l){return l==="next"?function(u){return u.toLowerCase()}:function(u){return u.toUpperCase()}}function _d(l,u,m,x,b,T){for(var C=Math.min(l.length,x.length),U=-1,N=0;N<C;++N){var z=u[N];if(z!==x[N])return b(l[N],m[N])<0?l.substr(0,N)+m[N]+m.substr(N+1):b(l[N],x[N])<0?l.substr(0,N)+x[N]+m.substr(N+1):U>=0?l.substr(0,U)+u[U]+m.substr(U+1):null;b(l[N],z)<0&&(U=N)}return C<x.length&&T==="next"?l+m.substr(l.length):C<l.length&&T==="prev"?l.substr(0,m.length):U<0?null:l.substr(0,U)+x[U]+m.substr(U+1)}function ro(l,u,m,x){var b,T,C,U,N,z,K,J=m.length;if(!m.every(function(Z){return typeof Z=="string"}))return Un(l,un);function ne(Z){b=gd(Z),T=vd(Z),C=Z==="next"?pd:md;var oe=m.map(function(re){return{lower:T(re),upper:b(re)}}).sort(function(re,_e){return C(re.lower,_e.lower)});U=oe.map(function(re){return re.upper}),N=oe.map(function(re){return re.lower}),z=Z,K=Z==="next"?"":x}ne("next");var de=new l.Collection(l,function(){return Bi(U[0],N[J-1]+x)});de._ondirectionchange=function(Z){ne(Z)};var q=0;return de._addAlgorithm(function(Z,oe,re){var _e=Z.key;if(typeof _e!="string")return!1;var ge=T(_e);if(u(ge,N,q))return!0;for(var ce=null,he=q;he<J;++he){var Le=_d(_e,ge,U[he],N[he],C,z);Le===null&&ce===null?q=he+1:(ce===null||C(ce,Le)>0)&&(ce=Le)}return oe(ce!==null?function(){Z.continue(ce+K)}:re),!1}),de}function Bi(l,u,m,x){return{type:2,lower:l,upper:u,lowerOpen:m,upperOpen:x}}function Tu(l){return{type:1,lower:l,upper:l}}var wu=(function(){function l(){}return Object.defineProperty(l.prototype,"Collection",{get:function(){return this._ctx.table.db.Collection},enumerable:!1,configurable:!0}),l.prototype.between=function(u,m,x,b){x=x!==!1,b=b===!0;try{return this._cmp(u,m)>0||this._cmp(u,m)===0&&(x||b)&&!(x&&b)?wr(this):new this.Collection(this,function(){return Bi(u,m,!x,!b)})}catch{return Un(this,Yt)}},l.prototype.equals=function(u){return u==null?Un(this,Yt):new this.Collection(this,function(){return Tu(u)})},l.prototype.above=function(u){return u==null?Un(this,Yt):new this.Collection(this,function(){return Bi(u,void 0,!0)})},l.prototype.aboveOrEqual=function(u){return u==null?Un(this,Yt):new this.Collection(this,function(){return Bi(u,void 0,!1)})},l.prototype.below=function(u){return u==null?Un(this,Yt):new this.Collection(this,function(){return Bi(void 0,u,!1,!0)})},l.prototype.belowOrEqual=function(u){return u==null?Un(this,Yt):new this.Collection(this,function(){return Bi(void 0,u)})},l.prototype.startsWith=function(u){return typeof u!="string"?Un(this,un):this.between(u,u+en,!0,!0)},l.prototype.startsWithIgnoreCase=function(u){return u===""?this.startsWith(u):ro(this,function(m,x){return m.indexOf(x[0])===0},[u],en)},l.prototype.equalsIgnoreCase=function(u){return ro(this,function(m,x){return m===x[0]},[u],"")},l.prototype.anyOfIgnoreCase=function(){var u=ye.apply(fe,arguments);return u.length===0?wr(this):ro(this,function(m,x){return x.indexOf(m)!==-1},u,"")},l.prototype.startsWithAnyOfIgnoreCase=function(){var u=ye.apply(fe,arguments);return u.length===0?wr(this):ro(this,function(m,x){return x.some(function(b){return m.indexOf(b)===0})},u,en)},l.prototype.anyOf=function(){var u=this,m=ye.apply(fe,arguments),x=this._cmp;try{m.sort(x)}catch{return Un(this,Yt)}if(m.length===0)return wr(this);var b=new this.Collection(this,function(){return Bi(m[0],m[m.length-1])});b._ondirectionchange=function(C){x=C==="next"?u._ascending:u._descending,m.sort(x)};var T=0;return b._addAlgorithm(function(C,U,N){for(var z=C.key;x(z,m[T])>0;)if(++T,T===m.length)return U(N),!1;return x(z,m[T])===0?!0:(U(function(){C.continue(m[T])}),!1)}),b},l.prototype.notEqual=function(u){return this.inAnyRange([[gn,u],[u,this.db._maxKey]],{includeLowers:!1,includeUppers:!1})},l.prototype.noneOf=function(){var u=ye.apply(fe,arguments);if(u.length===0)return new this.Collection(this);try{u.sort(this._ascending)}catch{return Un(this,Yt)}var m=u.reduce(function(x,b){return x?x.concat([[x[x.length-1][1],b]]):[[gn,b]]},null);return m.push([u[u.length-1],this.db._maxKey]),this.inAnyRange(m,{includeLowers:!1,includeUppers:!1})},l.prototype.inAnyRange=function(u,m){var x=this,b=this._cmp,T=this._ascending,C=this._descending,U=this._min,N=this._max;if(u.length===0)return wr(this);if(!u.every(function(he){return he[0]!==void 0&&he[1]!==void 0&&T(he[0],he[1])<=0}))return Un(this,"First argument to inAnyRange() must be an Array of two-value Arrays [lower,upper] where upper must not be lower than lower",pe.InvalidArgument);var z=!m||m.includeLowers!==!1,K=m&&m.includeUppers===!0;function J(he,Le){for(var Re=0,Ie=he.length;Re<Ie;++Re){var Ye=he[Re];if(b(Le[0],Ye[1])<0&&b(Le[1],Ye[0])>0){Ye[0]=U(Ye[0],Le[0]),Ye[1]=N(Ye[1],Le[1]);break}}return Re===Ie&&he.push(Le),he}var ne=T;function de(he,Le){return ne(he[0],Le[0])}var q;try{q=u.reduce(J,[]),q.sort(de)}catch{return Un(this,Yt)}var Z=0,oe=K?function(he){return T(he,q[Z][1])>0}:function(he){return T(he,q[Z][1])>=0},re=z?function(he){return C(he,q[Z][0])>0}:function(he){return C(he,q[Z][0])>=0};function _e(he){return!oe(he)&&!re(he)}var ge=oe,ce=new this.Collection(this,function(){return Bi(q[0][0],q[q.length-1][1],!z,!K)});return ce._ondirectionchange=function(he){he==="next"?(ge=oe,ne=T):(ge=re,ne=C),q.sort(de)},ce._addAlgorithm(function(he,Le,Re){for(var Ie=he.key;ge(Ie);)if(++Z,Z===q.length)return Le(Re),!1;return _e(Ie)?!0:(x._cmp(Ie,q[Z][1])===0||x._cmp(Ie,q[Z][0])===0||Le(function(){ne===T?he.continue(q[Z][0]):he.continue(q[Z][1])}),!1)}),ce},l.prototype.startsWithAnyOf=function(){var u=ye.apply(fe,arguments);return u.every(function(m){return typeof m=="string"})?u.length===0?wr(this):this.inAnyRange(u.map(function(m){return[m,m+en]})):Un(this,"startsWithAnyOf() only works with strings")},l})();function yd(l){return gs(wu.prototype,function(m,x,b){if(this.db=l,this._ctx={table:m,index:x===":id"?null:x,or:b},this._cmp=this._ascending=Ct,this._descending=function(T,C){return Ct(C,T)},this._max=function(T,C){return Ct(T,C)>0?T:C},this._min=function(T,C){return Ct(T,C)<0?T:C},this._IDBKeyRange=l._deps.IDBKeyRange,!this._IDBKeyRange)throw new pe.MissingAPI})}function $n(l){return G(function(u){return vs(u),l(u.target.error),!1})}function vs(l){l.stopPropagation&&l.stopPropagation(),l.preventDefault&&l.preventDefault()}var so="storagemutated",Ia="x-storagemutated-1",ki=ms(null,so),xd=(function(){function l(){}return l.prototype._lock=function(){return L(!je.global),++this._reculock,this._reculock===1&&!je.global&&(je.lockOwnerFor=this),this},l.prototype._unlock=function(){if(L(!je.global),--this._reculock===0)for(je.global||(je.lockOwnerFor=null);this._blockedFuncs.length>0&&!this._locked();){var u=this._blockedFuncs.shift();try{yt(u[1],u[0])}catch{}}return this},l.prototype._locked=function(){return this._reculock&&je.lockOwnerFor!==this},l.prototype.create=function(u){var m=this;if(!this.mode)return this;var x=this.db.idbdb,b=this.db._state.dbOpenError;if(L(!this.idbtrans),!u&&!x)switch(b&&b.name){case"DatabaseClosedError":throw new pe.DatabaseClosed(b);case"MissingAPIError":throw new pe.MissingAPI(b.message,b);default:throw new pe.OpenFailed(b)}if(!this.active)throw new pe.TransactionInactive;return L(this._completion._state===null),u=this.idbtrans=u||(this.db.core?this.db.core.transaction(this.storeNames,this.mode,{durability:this.chromeTransactionDurability}):x.transaction(this.storeNames,this.mode,{durability:this.chromeTransactionDurability})),u.onerror=G(function(T){vs(T),m._reject(u.error)}),u.onabort=G(function(T){vs(T),m.active&&m._reject(new pe.Abort(u.error)),m.active=!1,m.on("abort").fire(T)}),u.oncomplete=G(function(){m.active=!1,m._resolve(),"mutatedParts"in u&&ki.storagemutated.fire(u.mutatedParts)}),this},l.prototype._promise=function(u,m,x){var b=this;if(u==="readwrite"&&this.mode!=="readwrite")return Rt(new pe.ReadOnly("Transaction is readonly"));if(!this.active)return Rt(new pe.TransactionInactive);if(this._locked())return new Pe(function(C,U){b._blockedFuncs.push([function(){b._promise(u,m,x).then(C,U)},je])});if(x)return Xe(function(){var C=new Pe(function(U,N){b._lock();var z=m(U,N,b);z&&z.then&&z.then(U,N)});return C.finally(function(){return b._unlock()}),C._lib=!0,C});var T=new Pe(function(C,U){var N=m(C,U,b);N&&N.then&&N.then(C,U)});return T._lib=!0,T},l.prototype._root=function(){return this.parent?this.parent._root():this},l.prototype.waitFor=function(u){var m=this._root(),x=Pe.resolve(u);if(m._waitingFor)m._waitingFor=m._waitingFor.then(function(){return x});else{m._waitingFor=x,m._waitingQueue=[];var b=m.idbtrans.objectStore(m.storeNames[0]);(function C(){for(++m._spinCount;m._waitingQueue.length;)m._waitingQueue.shift()();m._waitingFor&&(b.get(-1/0).onsuccess=C)})()}var T=m._waitingFor;return new Pe(function(C,U){x.then(function(N){return m._waitingQueue.push(G(C.bind(null,N)))},function(N){return m._waitingQueue.push(G(U.bind(null,N)))}).finally(function(){m._waitingFor===T&&(m._waitingFor=null)})})},l.prototype.abort=function(){this.active&&(this.active=!1,this.idbtrans&&this.idbtrans.abort(),this._reject(new pe.Abort))},l.prototype.table=function(u){var m=this._memoizedTables||(this._memoizedTables={});if(p(m,u))return m[u];var x=this.schema[u];if(!x)throw new pe.NotFound("Table "+u+" not part of transaction");var b=new this.db.Table(u,x,this);return b.core=this.db.core.table(u),m[u]=b,b},l})();function Md(l){return gs(xd.prototype,function(m,x,b,T,C){var U=this;m!=="readonly"&&x.forEach(function(N){var z,K=(z=b[N])===null||z===void 0?void 0:z.yProps;K&&(x=x.concat(K.map(function(J){return J.updatesTable})))}),this.db=l,this.mode=m,this.storeNames=x,this.schema=b,this.chromeTransactionDurability=T,this.idbtrans=null,this.on=ms(this,"complete","error","abort"),this.parent=C||null,this.active=!0,this._reculock=0,this._blockedFuncs=[],this._resolve=null,this._reject=null,this._waitingFor=null,this._waitingQueue=null,this._spinCount=0,this._completion=new Pe(function(N,z){U._resolve=N,U._reject=z}),this._completion.then(function(){U.active=!1,U.on.complete.fire()},function(N){var z=U.active;return U.active=!1,U.on.error.fire(N),U.parent?U.parent._reject(N):z&&U.idbtrans&&U.idbtrans.abort(),Rt(N)})})}function Da(l,u,m,x,b,T,C,U){return{name:l,keyPath:u,unique:m,multi:x,auto:b,compound:T,src:(m&&!C?"&":"")+(x?"*":"")+(b?"++":"")+Au(u),type:U}}function Au(l){return typeof l=="string"?l:l?"["+[].join.call(l,"+")+"]":""}function La(l,u,m){return{name:l,primKey:u,indexes:m,mappedClass:null,idxByName:k(m,function(x){return[x.name,x]})}}function bd(l){return l.length===1?l[0]:l}var _s=function(l){try{return l.only([[]]),_s=function(){return[[]]},[[]]}catch{return _s=function(){return en},en}};function Ua(l){return l==null?function(){}:typeof l=="string"?Sd(l):function(u){return P(u,l)}}function Sd(l){var u=l.split(".");return u.length===1?function(m){return m[l]}:function(m){return P(m,l)}}function Ru(l){return[].slice.call(l)}var Ed=0;function ys(l){return l==null?":id":typeof l=="string"?l:"[".concat(l.join("+"),"]")}function Td(l,u,m){function x(ne,de){var q=Ru(ne.objectStoreNames),Z=q.length>0?de.objectStore(q[0]):{};return{schema:{name:ne.name,tables:q.map(function(oe){return de.objectStore(oe)}).map(function(oe){var re=oe.keyPath,_e=oe.autoIncrement,ge=c(re),ce=re==null,he={},Le={name:oe.name,primaryKey:{name:null,isPrimaryKey:!0,outbound:ce,compound:ge,keyPath:re,autoIncrement:_e,unique:!0,extractKey:Ua(re)},indexes:Ru(oe.indexNames).map(function(Re){return oe.index(Re)}).map(function(Re){var Ie=Re.name,Ye=Re.unique,wt=Re.multiEntry,et=Re.keyPath,$e=c(et),ct={name:Ie,compound:$e,keyPath:et,unique:Ye,multiEntry:wt,extractKey:Ua(et)};return he[ys(et)]=ct,ct}),getIndexByKeyPath:function(Re){return he[ys(Re)]}};return he[":id"]=Le.primaryKey,re!=null&&(he[ys(re)]=Le.primaryKey),Le})},hasGetAll:q.length>0&&"getAll"in Z&&!(typeof navigator<"u"&&/Safari/.test(navigator.userAgent)&&!/(Chrome\/|Edge\/)/.test(navigator.userAgent)&&[].concat(navigator.userAgent.match(/Safari\/(\d*)/))[1]<604),hasIdb3Features:"getAllRecords"in Z}}function b(ne){if(ne.type===3)return null;if(ne.type===4)throw new Error("Cannot convert never type to IDBKeyRange");var de=ne.lower,q=ne.upper,Z=ne.lowerOpen,oe=ne.upperOpen,re=de===void 0?q===void 0?null:u.upperBound(q,!!oe):q===void 0?u.lowerBound(de,!!Z):u.bound(de,q,!!Z,!!oe);return re}function T(ne){var de=ne.name;function q(re){var _e=re.trans,ge=re.type,ce=re.keys,he=re.values,Le=re.range;return new Promise(function(Re,Ie){Re=G(Re);var Ye=_e.objectStore(de),wt=Ye.keyPath==null,et=ge==="put"||ge==="add";if(!et&&ge!=="delete"&&ge!=="deleteRange")throw new Error("Invalid operation type: "+ge);var $e=(ce||he||{length:1}).length;if(ce&&he&&ce.length!==he.length)throw new Error("Given keys array must have same length as given values array.");if($e===0)return Re({numFailures:0,failures:{},results:[],lastResult:void 0});var ct,ft=[],jt=[],tt=0,nn=function(fn){++tt,vs(fn)};if(ge==="deleteRange"){if(Le.type===4)return Re({numFailures:tt,failures:jt,results:[],lastResult:void 0});Le.type===3?ft.push(ct=Ye.clear()):ft.push(ct=Ye.delete(b(Le)))}else{var Hn=et?wt?[he,ce]:[he,null]:[ce,null],En=Hn[0],ar=Hn[1];if(et)for(var _n=0;_n<$e;++_n)ft.push(ct=ar&&ar[_n]!==void 0?Ye[ge](En[_n],ar[_n]):Ye[ge](En[_n])),ct.onerror=nn;else for(var _n=0;_n<$e;++_n)ft.push(ct=Ye[ge](En[_n])),ct.onerror=nn}var Gn=function(fn){var cr=fn.target.result;ft.forEach(function(Zn,_o){return Zn.error!=null&&(jt[_o]=Zn.error)}),Re({numFailures:tt,failures:jt,results:ge==="delete"?ce:ft.map(function(Zn){return Zn.result}),lastResult:cr})};ct.onerror=function(fn){nn(fn),Gn(fn)},ct.onsuccess=Gn})}function Z(re){var _e=re.trans,ge=re.values,ce=re.query,he=re.reverse,Le=re.unique;return new Promise(function(Re,Ie){Re=G(Re);var Ye=ce.index,wt=ce.range,et=_e.objectStore(de),$e=Ye.isPrimaryKey?et:et.index(Ye.name),ct=he?Le?"prevunique":"prev":Le?"nextunique":"next",ft=ge||!("openKeyCursor"in $e)?$e.openCursor(b(wt),ct):$e.openKeyCursor(b(wt),ct);ft.onerror=$n(Ie),ft.onsuccess=G(function(jt){var tt=ft.result;if(!tt){Re(null);return}tt.___id=++Ed,tt.done=!1;var nn=tt.continue.bind(tt),Hn=tt.continuePrimaryKey;Hn&&(Hn=Hn.bind(tt));var En=tt.advance.bind(tt),ar=function(){throw new Error("Cursor not started")},_n=function(){throw new Error("Cursor not stopped")};tt.trans=_e,tt.stop=tt.continue=tt.continuePrimaryKey=tt.advance=ar,tt.fail=G(Ie),tt.next=function(){var Gn=this,fn=1;return this.start(function(){return fn--?Gn.continue():Gn.stop()}).then(function(){return Gn})},tt.start=function(Gn){var fn=new Promise(function(Zn,_o){Zn=G(Zn),ft.onerror=$n(_o),tt.fail=_o,tt.stop=function(dp){tt.stop=tt.continue=tt.continuePrimaryKey=tt.advance=_n,Zn(dp)}}),cr=function(){if(ft.result)try{Gn()}catch(Zn){tt.fail(Zn)}else tt.done=!0,tt.start=function(){throw new Error("Cursor behind last entry")},tt.stop()};return ft.onsuccess=G(function(Zn){ft.onsuccess=cr,cr()}),tt.continue=nn,tt.continuePrimaryKey=Hn,tt.advance=En,cr(),fn},Re(tt)},Ie)})}function oe(re,_e){return function(ge){return new Promise(function(ce,he){var Le;ce=G(ce);var Re=ge.trans,Ie=ge.values,Ye=ge.limit,wt=ge.query,et=(Le=ge.direction)!==null&&Le!==void 0?Le:"next",$e=Ye===1/0?void 0:Ye,ct=wt.index,ft=wt.range,jt=Re.objectStore(de),tt=ct.isPrimaryKey?jt:jt.index(ct.name),nn=b(ft);if(Ye===0)return ce({result:[]});if(_e){var Hn={query:nn,count:$e,direction:et},En=Ie?tt.getAll(Hn):tt.getAllKeys(Hn);En.onsuccess=function(fn){return ce({result:fn.target.result})},En.onerror=$n(he)}else if(re&&et==="next"){var En=Ie?tt.getAll(nn,$e):tt.getAllKeys(nn,$e);En.onsuccess=function(cr){return ce({result:cr.target.result})},En.onerror=$n(he)}else{var ar=0,_n=Ie||!("openKeyCursor"in tt)?tt.openCursor(nn,et):tt.openKeyCursor(nn,et),Gn=[];_n.onsuccess=function(){var fn=_n.result;if(!fn)return ce({result:Gn});if(Gn.push(Ie?fn.value:fn.primaryKey),++ar===Ye)return ce({result:Gn});fn.continue()},_n.onerror=$n(he)}})}}return{name:de,schema:ne,mutate:q,getMany:function(re){var _e=re.trans,ge=re.keys;return new Promise(function(ce,he){ce=G(ce);for(var Le=_e.objectStore(de),Re=ge.length,Ie=new Array(Re),Ye=0,wt=0,et,$e=function(tt){var nn=tt.target;(Ie[nn._pos]=nn.result)!=null,++wt===Ye&&ce(Ie)},ct=$n(he),ft=0;ft<Re;++ft){var jt=ge[ft];jt!=null&&(et=Le.get(ge[ft]),et._pos=ft,et.onsuccess=$e,et.onerror=ct,++Ye)}Ye===0&&ce(Ie)})},get:function(re){var _e=re.trans,ge=re.key;return new Promise(function(ce,he){ce=G(ce);var Le=_e.objectStore(de),Re=Le.get(ge);Re.onsuccess=function(Ie){return ce(Ie.target.result)},Re.onerror=$n(he)})},query:oe(N,z),openCursor:Z,count:function(re){var _e=re.query,ge=re.trans,ce=_e.index,he=_e.range;return new Promise(function(Le,Re){var Ie=ge.objectStore(de),Ye=ce.isPrimaryKey?Ie:Ie.index(ce.name),wt=b(he),et=wt?Ye.count(wt):Ye.count();et.onsuccess=G(function($e){return Le($e.target.result)}),et.onerror=$n(Re)})}}}var C=x(l,m),U=C.schema,N=C.hasGetAll,z=C.hasIdb3Features,K=U.tables.map(function(ne){return T(ne)}),J={};return K.forEach(function(ne){return J[ne.name]=ne}),{stack:"dbcore",transaction:l.transaction.bind(l),table:function(ne){var de=J[ne];if(!de)throw new Error("Table '".concat(ne,"' not found"));return J[ne]},MIN_KEY:-1/0,MAX_KEY:_s(u),schema:U}}function wd(l,u){return u.reduce(function(m,x){var b=x.create;return i(i({},m),b(m))},l)}function Ad(l,u,m,x){var b=m.IDBKeyRange;m.indexedDB;var T=wd(Td(u,b,x),l.dbcore);return{dbcore:T}}function oo(l,u){var m=u.db,x=Ad(l._middlewares,m,l._deps,u);l.core=x.dbcore,l.tables.forEach(function(b){var T=b.name;l.core.schema.tables.some(function(C){return C.name===T})&&(b.core=l.core.table(T),l[T]instanceof l.Table&&(l[T].core=b.core))})}function ao(l,u,m,x){m.forEach(function(b){var T=x[b];u.forEach(function(C){var U=S(C,b);(!U||"value"in U&&U.value===void 0)&&(C===l.Transaction.prototype||C instanceof l.Transaction?M(C,b,{get:function(){return this.table(b)},set:function(N){y(this,b,{value:N,writable:!0,configurable:!0,enumerable:!0})}}):C[b]=new l.Table(b,T))})})}function Na(l,u){u.forEach(function(m){for(var x in m)m[x]instanceof l.Table&&delete m[x]})}function Rd(l,u){return l._cfg.version-u._cfg.version}function Cd(l,u,m,x){var b=l._dbSchema;m.objectStoreNames.contains("$meta")&&!b.$meta&&(b.$meta=La("$meta",Pu("")[0],[]),l._storeNames.push("$meta"));var T=l._createTransaction("readwrite",l._storeNames,b);T.create(m),T._completion.catch(x);var C=T._reject.bind(T),U=je.transless||je;Xe(function(){if(je.trans=T,je.transless=U,u===0)a(b).forEach(function(N){Oa(m,N,b[N].primKey,b[N].indexes)}),oo(l,m),Pe.follow(function(){return l.on.populate.fire(T)}).catch(C);else return oo(l,m),Id(l,T,u).then(function(N){return Dd(l,N,T,m)}).catch(C)})}function Pd(l,u){Cu(l._dbSchema,u),u.db.version%10===0&&!u.objectStoreNames.contains("$meta")&&u.db.createObjectStore("$meta").add(Math.ceil(u.db.version/10-1),"version");var m=lo(l,l.idbdb,u);uo(l,l._dbSchema,u);for(var x=Fa(m,l._dbSchema),b=function(z){if(z.change.length||z.recreate)return console.warn("Unable to patch indexes of table ".concat(z.name," because it has changes on the type of index or primary key.")),{value:void 0};var K=u.objectStore(z.name);z.add.forEach(function(J){Be&&console.debug("Dexie upgrade patch: Creating missing index ".concat(z.name,".").concat(J.src)),co(K,J)})},T=0,C=x.change;T<C.length;T++){var U=C[T],N=b(U);if(typeof N=="object")return N.value}}function Id(l,u,m){return u.storeNames.includes("$meta")?u.table("$meta").get("version").then(function(x){return x??m}):Pe.resolve(m)}function Dd(l,u,m,x){var b=[],T=l._versions,C=l._dbSchema=lo(l,l.idbdb,x),U=T.filter(function(z){return z._cfg.version>=u});if(U.length===0)return Pe.resolve();U.forEach(function(z){b.push(function(){var K=C,J=z._cfg.dbschema;uo(l,K,x),uo(l,J,x),C=l._dbSchema=J;var ne=Fa(K,J);ne.add.forEach(function(_e){Oa(x,_e[0],_e[1].primKey,_e[1].indexes)}),ne.change.forEach(function(_e){if(_e.recreate)throw new pe.Upgrade("Not yet support for changing primary key");var ge=x.objectStore(_e.name);_e.add.forEach(function(ce){return co(ge,ce)}),_e.change.forEach(function(ce){ge.deleteIndex(ce.name),co(ge,ce)}),_e.del.forEach(function(ce){return ge.deleteIndex(ce)})});var de=z._cfg.contentUpgrade;if(de&&z._cfg.version>u){oo(l,x),m._memoizedTables={};var q=X(J);ne.del.forEach(function(_e){q[_e]=K[_e]}),Na(l,[l.Transaction.prototype]),ao(l,[l.Transaction.prototype],a(q),q),m.schema=q;var Z=Ve(de);Z&&gt();var oe,re=Pe.follow(function(){if(oe=de(m),oe&&Z){var _e=Et.bind(null,null);oe.then(_e,_e)}});return oe&&typeof oe.then=="function"?Pe.resolve(oe):re.then(function(){return oe})}}),b.push(function(K){var J=z._cfg.dbschema;Ld(J,K),Na(l,[l.Transaction.prototype]),ao(l,[l.Transaction.prototype],l._storeNames,l._dbSchema),m.schema=l._dbSchema}),b.push(function(K){l.idbdb.objectStoreNames.contains("$meta")&&(Math.ceil(l.idbdb.version/10)===z._cfg.version?(l.idbdb.deleteObjectStore("$meta"),delete l._dbSchema.$meta,l._storeNames=l._storeNames.filter(function(J){return J!=="$meta"})):K.objectStore("$meta").put(z._cfg.version,"version"))})});function N(){return b.length?Pe.resolve(b.shift()(m.idbtrans)).then(N):Pe.resolve()}return N().then(function(){Cu(C,x)})}function Fa(l,u){var m={del:[],add:[],change:[]},x;for(x in l)u[x]||m.del.push(x);for(x in u){var b=l[x],T=u[x];if(!b)m.add.push([x,T]);else{var C={name:x,def:T,recreate:!1,del:[],add:[],change:[]};if(""+(b.primKey.keyPath||"")!=""+(T.primKey.keyPath||"")||b.primKey.auto!==T.primKey.auto)C.recreate=!0,m.change.push(C);else{var U=b.idxByName,N=T.idxByName,z=void 0;for(z in U)N[z]||C.del.push(z);for(z in N){var K=U[z],J=N[z];K?K.src!==J.src&&C.change.push(J):C.add.push(J)}(C.del.length>0||C.add.length>0||C.change.length>0)&&m.change.push(C)}}}return m}function Oa(l,u,m,x){var b=l.db.createObjectStore(u,m.keyPath?{keyPath:m.keyPath,autoIncrement:m.auto}:{autoIncrement:m.auto});return x.forEach(function(T){return co(b,T)}),b}function Cu(l,u){a(l).forEach(function(m){u.db.objectStoreNames.contains(m)||(Be&&console.debug("Dexie: Creating missing table",m),Oa(u,m,l[m].primKey,l[m].indexes))})}function Ld(l,u){[].slice.call(u.db.objectStoreNames).forEach(function(m){return l[m]==null&&u.db.deleteObjectStore(m)})}function co(l,u){l.createIndex(u.name,u.keyPath,{unique:u.unique,multiEntry:u.multi})}function lo(l,u,m){var x={},b=E(u.objectStoreNames,0);return b.forEach(function(T){for(var C=m.objectStore(T),U=C.keyPath,N=Da(Au(U),U||"",!0,!1,!!C.autoIncrement,U&&typeof U!="string",!0),z=[],K=0;K<C.indexNames.length;++K){var J=C.index(C.indexNames[K]);U=J.keyPath;var ne=Da(J.name,U,!!J.unique,!!J.multiEntry,!1,U&&typeof U!="string",!1);z.push(ne)}x[T]=La(T,N,z)}),x}function Ud(l,u,m){l.verno=u.version/10;var x=l._dbSchema=lo(l,u,m);l._storeNames=E(u.objectStoreNames,0),ao(l,[l._allTables],a(x),x)}function Nd(l,u){var m=lo(l,l.idbdb,u),x=Fa(m,l._dbSchema);return!(x.add.length||x.change.some(function(b){return b.add.length||b.change.length}))}function uo(l,u,m){for(var x=m.db.objectStoreNames,b=0;b<x.length;++b){var T=x[b],C=m.objectStore(T);l._hasGetAll="getAll"in C;for(var U=0;U<C.indexNames.length;++U){var N=C.indexNames[U],z=C.index(N).keyPath,K=typeof z=="string"?z:"["+E(z).join("+")+"]";if(u[T]){var J=u[T].idxByName[K];J&&(J.name=N,delete u[T].idxByName[K],u[T].idxByName[N]=J)}}}typeof navigator<"u"&&/Safari/.test(navigator.userAgent)&&!/(Chrome\/|Edge\/)/.test(navigator.userAgent)&&o.WorkerGlobalScope&&o instanceof o.WorkerGlobalScope&&[].concat(navigator.userAgent.match(/Safari\/(\d*)/))[1]<604&&(l._hasGetAll=!1)}function Pu(l){return l.split(",").map(function(u,m){var x,b=u.split(":"),T=(x=b[1])===null||x===void 0?void 0:x.trim();u=b[0].trim();var C=u.replace(/([&*]|\+\+)/g,""),U=/^\[/.test(C)?C.match(/^\[(.*)\]$/)[1].split("+"):C;return Da(C,U||null,/\&/.test(u),/\*/.test(u),/\+\+/.test(u),c(U),m===0,T)})}var Fd=(function(){function l(){}return l.prototype._createTableSchema=function(u,m,x){return La(u,m,x)},l.prototype._parseIndexSyntax=function(u){return Pu(u)},l.prototype._parseStoresSpec=function(u,m){var x=this;a(u).forEach(function(b){if(u[b]!==null){var T=x._parseIndexSyntax(u[b]),C=T.shift();if(!C)throw new pe.Schema("Invalid schema for table "+b+": "+u[b]);if(C.unique=!0,C.multi)throw new pe.Schema("Primary key cannot be multiEntry*");T.forEach(function(N){if(N.auto)throw new pe.Schema("Only primary key can be marked as autoIncrement (++)");if(!N.keyPath)throw new pe.Schema("Index must have a name and cannot be an empty string")});var U=x._createTableSchema(b,C,T);m[b]=U}})},l.prototype.stores=function(u){var m=this.db;this._cfg.storesSource=this._cfg.storesSource?f(this._cfg.storesSource,u):u;var x=m._versions,b={},T={};return x.forEach(function(C){f(b,C._cfg.storesSource),T=C._cfg.dbschema={},C._parseStoresSpec(b,T)}),m._dbSchema=T,Na(m,[m._allTables,m,m.Transaction.prototype]),ao(m,[m._allTables,m,m.Transaction.prototype,this._cfg.tables],a(T),T),m._storeNames=a(T),this},l.prototype.upgrade=function(u){return this._cfg.contentUpgrade=We(this._cfg.contentUpgrade||F,u),this},l})();function Od(l){return gs(Fd.prototype,function(m){this.db=l,this._cfg={version:m,storesSource:null,dbschema:{},tables:{},contentUpgrade:null}})}var xs=Bd();function Bd(){if(typeof FinalizationRegistry<"u"&&typeof WeakRef<"u"){var l=new Set,u=new FinalizationRegistry(function(C){l.delete(C)}),m=function(){return Array.from(l).map(function(C){return C.deref()}).filter(function(C){return C!==void 0})},x=function(C){var U=new WeakRef(C._novip);if(l.add(U),u.register(C._novip,U,U),l.size>C._options.maxConnections){var N=l.values().next().value;l.delete(N),u.unregister(N)}},b=function(C){if(C)for(var U=l.values(),N=U.next();!N.done;){var z=N.value;if(z.deref()===C._novip){l.delete(z),u.unregister(z);return}N=U.next()}};return{toArray:m,add:x,remove:b}}else{var T=[],m=function(){return T},x=function(z){T.push(z._novip)},b=function(z){if(z){var K=T.indexOf(z._novip);K!==-1&&T.splice(K,1)}};return{toArray:m,add:x,remove:b}}}function Ba(l,u){var m=l._dbNamesDB;return m||(m=l._dbNamesDB=new xi(Vn,{addons:[],indexedDB:l,IDBKeyRange:u}),m.version(1).stores({dbnames:"name"})),m.table("dbnames")}function ka(l){return l&&typeof l.databases=="function"}function kd(l){var u=l.indexedDB,m=l.IDBKeyRange;return ka(u)?Promise.resolve(u.databases()).then(function(x){return x.map(function(b){return b.name}).filter(function(b){return b!==Vn})}):Ba(u,m).toCollection().primaryKeys()}function zd(l,u){var m=l.indexedDB,x=l.IDBKeyRange;!ka(m)&&u!==Vn&&Ba(m,x).put({name:u}).catch(F)}function Vd(l,u){var m=l.indexedDB,x=l.IDBKeyRange;!ka(m)&&u!==Vn&&Ba(m,x).delete(u).catch(F)}function za(l){return Xe(function(){return je.letThrough=!0,l()})}function Hd(){var l=!navigator.userAgentData&&/Safari\//.test(navigator.userAgent)&&!/Chrom(e|ium)\//.test(navigator.userAgent);if(!l||!indexedDB.databases)return Promise.resolve();var u;return new Promise(function(m){var x=function(){return indexedDB.databases().finally(m)};u=setInterval(x,100),x()}).finally(function(){return clearInterval(u)})}var Va;function Ha(l){return!("from"in l)}var vn=function(l,u){if(this)f(this,arguments.length?{d:1,from:l,to:arguments.length>1?u:l}:{d:0});else{var m=new vn;return l&&"d"in l&&f(m,l),m}};g(vn.prototype,(Va={add:function(l){return bs(this,l),this},addKey:function(l){return Ms(this,l,l),this},addKeys:function(l){var u=this;return l.forEach(function(m){return Ms(u,m,m)}),this},hasKey:function(l){var u=fo(this).next(l).value;return u&&Ct(u.from,l)<=0&&Ct(u.to,l)>=0}},Va[Lt]=function(){return fo(this)},Va));function Ms(l,u,m){var x=Ct(u,m);if(!isNaN(x)){if(x>0)throw RangeError();if(Ha(l))return f(l,{from:u,to:m,d:1});var b=l.l,T=l.r;if(Ct(m,l.from)<0)return b?Ms(b,u,m):l.l={from:u,to:m,d:1,l:null,r:null},Du(l);if(Ct(u,l.to)>0)return T?Ms(T,u,m):l.r={from:u,to:m,d:1,l:null,r:null},Du(l);Ct(u,l.from)<0&&(l.from=u,l.l=null,l.d=T?T.d+1:1),Ct(m,l.to)>0&&(l.to=m,l.r=null,l.d=l.l?l.l.d+1:1);var C=!l.r;b&&!l.l&&bs(l,b),T&&C&&bs(l,T)}}function bs(l,u){function m(x,b){var T=b.from,C=b.to,U=b.l,N=b.r;Ms(x,T,C),U&&m(x,U),N&&m(x,N)}Ha(u)||m(l,u)}function Iu(l,u){var m=fo(u),x=m.next();if(x.done)return!1;for(var b=x.value,T=fo(l),C=T.next(b.from),U=C.value;!x.done&&!C.done;){if(Ct(U.from,b.to)<=0&&Ct(U.to,b.from)>=0)return!0;Ct(b.from,U.from)<0?b=(x=m.next(U.from)).value:U=(C=T.next(b.from)).value}return!1}function fo(l){var u=Ha(l)?null:{s:0,n:l};return{next:function(m){for(var x=arguments.length>0;u;)switch(u.s){case 0:if(u.s=1,x)for(;u.n.l&&Ct(m,u.n.from)<0;)u={up:u,n:u.n.l,s:1};else for(;u.n.l;)u={up:u,n:u.n.l,s:1};case 1:if(u.s=2,!x||Ct(m,u.n.to)<=0)return{value:u.n,done:!1};case 2:if(u.n.r){u.s=3,u={up:u,n:u.n.r,s:0};continue}case 3:u=u.up}return{done:!0}}}}function Du(l){var u,m,x=(((u=l.r)===null||u===void 0?void 0:u.d)||0)-(((m=l.l)===null||m===void 0?void 0:m.d)||0),b=x>1?"r":x<-1?"l":"";if(b){var T=b==="r"?"l":"r",C=i({},l),U=l[b];l.from=U.from,l.to=U.to,l[b]=U[b],C[b]=U[T],l[T]=C,C.d=Lu(C)}l.d=Lu(l)}function Lu(l){var u=l.r,m=l.l;return(u?m?Math.max(u.d,m.d):u.d:m?m.d:0)+1}function ho(l,u){return a(u).forEach(function(m){l[m]?bs(l[m],u[m]):l[m]=Me(u[m])}),l}function Ga(l,u){return l.all||u.all||Object.keys(l).some(function(m){return u[m]&&Iu(u[m],l[m])})}var sr={},Wa={},Xa=!1;function po(l,u){ho(Wa,l),Xa||(Xa=!0,setTimeout(function(){Xa=!1;var m=Wa;Wa={},Ka(m,!1)},0))}function Ka(l,u){u===void 0&&(u=!1);var m=new Set;if(l.all)for(var x=0,b=Object.values(sr);x<b.length;x++){var T=b[x];Uu(T,l,m,u)}else for(var C in l){var U=/^idb\:\/\/(.*)\/(.*)\//.exec(C);if(U){var N=U[1],z=U[2],T=sr["idb://".concat(N,"/").concat(z)];T&&Uu(T,l,m,u)}}m.forEach(function(K){return K()})}function Uu(l,u,m,x){for(var b=[],T=0,C=Object.entries(l.queries.query);T<C.length;T++){for(var U=C[T],N=U[0],z=U[1],K=[],J=0,ne=z;J<ne.length;J++){var de=ne[J];Ga(u,de.obsSet)?de.subscribers.forEach(function(re){return m.add(re)}):x&&K.push(de)}x&&b.push([N,K])}if(x)for(var q=0,Z=b;q<Z.length;q++){var oe=Z[q],N=oe[0],K=oe[1];l.queries.query[N]=K}}function Gd(l){var u=l._state,m=l._deps.indexedDB;if(u.isBeingOpened||l.idbdb)return u.dbReadyPromise.then(function(){return u.dbOpenError?Rt(u.dbOpenError):l});u.isBeingOpened=!0,u.dbOpenError=null,u.openComplete=!1;var x=u.openCanceller,b=Math.round(l.verno*10),T=!1;function C(){if(u.openCanceller!==x)throw new pe.DatabaseClosed("db.open() was cancelled")}var U=u.dbReadyResolve,N=null,z=!1,K=function(){return new Pe(function(ne,de){if(C(),!m)throw new pe.MissingAPI;var q=l.name,Z=u.autoSchema||!b?m.open(q):m.open(q,b);if(!Z)throw new pe.MissingAPI;Z.onerror=$n(de),Z.onblocked=G(l._fireOnBlocked),Z.onupgradeneeded=G(function(oe){if(N=Z.transaction,u.autoSchema&&!l._options.allowEmptyDB){Z.onerror=vs,N.abort(),Z.result.close();var re=m.deleteDatabase(q);re.onsuccess=re.onerror=G(function(){de(new pe.NoSuchDatabase("Database ".concat(q," doesnt exist")))})}else{N.onerror=$n(de);var _e=oe.oldVersion>Math.pow(2,62)?0:oe.oldVersion;z=_e<1,l.idbdb=Z.result,T&&Pd(l,N),Cd(l,_e/10,N,de)}},de),Z.onsuccess=G(function(){N=null;var oe=l.idbdb=Z.result,re=E(oe.objectStoreNames);if(re.length>0)try{var _e=oe.transaction(bd(re),"readonly");if(u.autoSchema)Ud(l,oe,_e);else if(uo(l,l._dbSchema,_e),!Nd(l,_e)&&!T)return console.warn("Dexie SchemaDiff: Schema was extended without increasing the number passed to db.version(). Dexie will add missing parts and increment native version number to workaround this."),oe.close(),b=oe.version+1,T=!0,ne(K());oo(l,_e)}catch{}xs.add(l),oe.onversionchange=G(function(ge){u.vcFired=!0,l.on("versionchange").fire(ge)}),oe.onclose=G(function(){l.close({disableAutoOpen:!1})}),z&&zd(l._deps,q),ne()},de)}).catch(function(ne){switch(ne==null?void 0:ne.name){case"UnknownError":if(u.PR1398_maxLoop>0)return u.PR1398_maxLoop--,console.warn("Dexie: Workaround for Chrome UnknownError on open()"),K();break;case"VersionError":if(b>0)return b=0,K();break}return Pe.reject(ne)})},J=typeof navigator<"u"&&!!m&&m===o.indexedDB;return Pe.race([x,(J?Hd():Pe.resolve()).then(K)]).then(function(){return C(),u.onReadyBeingFired=[],Pe.resolve(za(function(){return l.on.ready.fire(l.vip)})).then(function ne(){if(u.onReadyBeingFired.length>0){var de=u.onReadyBeingFired.reduce(We,F);return u.onReadyBeingFired=[],Pe.resolve(za(function(){return de(l.vip)})).then(ne)}})}).finally(function(){u.openCanceller===x&&(u.onReadyBeingFired=null,u.isBeingOpened=!1)}).catch(function(ne){u.dbOpenError=ne;try{N&&N.abort()}catch{}return x===u.openCanceller&&l._close(),Rt(ne)}).finally(function(){u.openComplete=!0,U()}).then(function(){if(z){var ne={};l.tables.forEach(function(de){de.schema.indexes.forEach(function(q){q.name&&(ne["idb://".concat(l.name,"/").concat(de.name,"/").concat(q.name)]=new vn(-1/0,[[[]]]))}),ne["idb://".concat(l.name,"/").concat(de.name,"/")]=ne["idb://".concat(l.name,"/").concat(de.name,"/:dels")]=new vn(-1/0,[[[]]])}),ki(so).fire(ne),Ka(ne,!0)}return l})}function ja(l){var u=function(C){return l.next(C)},m=function(C){return l.throw(C)},x=T(u),b=T(m);function T(C){return function(U){var N=C(U),z=N.value;return N.done?z:!z||typeof z.then!="function"?c(z)?Promise.all(z).then(x,b):x(z):z.then(x,b)}}return T(u)()}function Wd(l,u,m){var x=arguments.length;if(x<2)throw new pe.InvalidArgument("Too few arguments");for(var b=new Array(x-1);--x;)b[x-1]=arguments[x];m=b.pop();var T=ee(b);return[l,T,m]}function Nu(l,u,m,x,b){return Pe.resolve().then(function(){var T=je.transless||je,C=l._createTransaction(u,m,l._dbSchema,x);C.explicit=!0;var U={trans:C,transless:T};if(x)C.idbtrans=x.idbtrans;else try{C.create(),C.idbtrans._explicit=!0,l._state.PR1398_maxLoop=3}catch(J){return J.name===Ge.InvalidState&&l.isOpen()&&--l._state.PR1398_maxLoop>0?(console.warn("Dexie: Need to reopen db"),l.close({disableAutoOpen:!1}),l.open().then(function(){return Nu(l,u,m,null,b)})):Rt(J)}var N=Ve(b);N&&gt();var z,K=Pe.follow(function(){if(z=b.call(C,C),z)if(N){var J=Et.bind(null,null);z.then(J,J)}else typeof z.next=="function"&&typeof z.throw=="function"&&(z=ja(z))},U);return(z&&typeof z.then=="function"?Pe.resolve(z).then(function(J){return C.active?J:Rt(new pe.PrematureCommit("Transaction committed too early. See http://bit.ly/2kdckMn"))}):K.then(function(){return z})).then(function(J){return x&&C._resolve(),C._completion.then(function(){return J})}).catch(function(J){return C._reject(J),Rt(J)})})}function mo(l,u,m){for(var x=c(l)?l.slice():[l],b=0;b<m;++b)x.push(u);return x}function Xd(l){return i(i({},l),{table:function(u){var m=l.table(u),x=m.schema,b=Object.create(null),T=[];function C(Z,oe,re){var _e=ys(Z),ge=b[_e]=b[_e]||[],ce=Z==null?0:typeof Z=="string"?1:Z.length,he=oe>0,Le=i(i({},re),{name:he?"".concat(_e,"(virtual-from:").concat(re.name,")"):re.name,lowLevelIndex:re,isVirtual:he,keyTail:oe,keyLength:ce,extractKey:Ua(Z),unique:!he&&re.unique});if(ge.push(Le),Le.isPrimaryKey||T.push(Le),ce>1){var Re=ce===2?Z[0]:Z.slice(0,ce-1);C(Re,oe+1,re)}return ge.sort(function(Ie,Ye){return Ie.keyTail-Ye.keyTail}),Le}var U=C(x.primaryKey.keyPath,0,x.primaryKey);b[":id"]=[U];for(var N=0,z=x.indexes;N<z.length;N++){var K=z[N];C(K.keyPath,0,K)}function J(Z){var oe=b[ys(Z)];return oe&&oe[0]}function ne(Z,oe){return{type:Z.type===1?2:Z.type,lower:mo(Z.lower,Z.lowerOpen?l.MAX_KEY:l.MIN_KEY,oe),lowerOpen:!0,upper:mo(Z.upper,Z.upperOpen?l.MIN_KEY:l.MAX_KEY,oe),upperOpen:!0}}function de(Z){var oe=Z.query.index;return oe.isVirtual?i(i({},Z),{query:{index:oe.lowLevelIndex,range:ne(Z.query.range,oe.keyTail)}}):Z}var q=i(i({},m),{schema:i(i({},x),{primaryKey:U,indexes:T,getIndexByKeyPath:J}),count:function(Z){return m.count(de(Z))},query:function(Z){return m.query(de(Z))},openCursor:function(Z){var oe=Z.query.index,re=oe.keyTail,_e=oe.isVirtual,ge=oe.keyLength;if(!_e)return m.openCursor(Z);function ce(he){function Le(Ie){Ie!=null?he.continue(mo(Ie,Z.reverse?l.MAX_KEY:l.MIN_KEY,re)):Z.unique?he.continue(he.key.slice(0,ge).concat(Z.reverse?l.MIN_KEY:l.MAX_KEY,re)):he.continue()}var Re=Object.create(he,{continue:{value:Le},continuePrimaryKey:{value:function(Ie,Ye){he.continuePrimaryKey(mo(Ie,l.MAX_KEY,re),Ye)}},primaryKey:{get:function(){return he.primaryKey}},key:{get:function(){var Ie=he.key;return ge===1?Ie[0]:Ie.slice(0,ge)}},value:{get:function(){return he.value}}});return Re}return m.openCursor(de(Z)).then(function(he){return he&&ce(he)})}});return q}})}var Kd={stack:"dbcore",name:"VirtualIndexMiddleware",level:1,create:Xd};function qa(l,u,m,x){return m=m||{},x=x||"",a(l).forEach(function(b){if(!p(u,b))m[x+b]=void 0;else{var T=l[b],C=u[b];if(typeof T=="object"&&typeof C=="object"&&T&&C){var U=_t(T),N=_t(C);U!==N?m[x+b]=u[b]:U==="Object"?qa(T,C,m,x+b+"."):T!==C&&(m[x+b]=u[b])}else T!==C&&(m[x+b]=u[b])}}),a(u).forEach(function(b){p(l,b)||(m[x+b]=u[b])}),m}function Ya(l,u){return u.type==="delete"?u.keys:u.keys||u.values.map(l.extractKey)}var jd={stack:"dbcore",name:"HooksMiddleware",level:2,create:function(l){return i(i({},l),{table:function(u){var m=l.table(u),x=m.schema.primaryKey,b=i(i({},m),{mutate:function(T){var C=je.trans,U=C.table(u).hook,N=U.deleting,z=U.creating,K=U.updating;switch(T.type){case"add":if(z.fire===F)break;return C._promise("readwrite",function(){return J(T)},!0);case"put":if(z.fire===F&&K.fire===F)break;return C._promise("readwrite",function(){return J(T)},!0);case"delete":if(N.fire===F)break;return C._promise("readwrite",function(){return J(T)},!0);case"deleteRange":if(N.fire===F)break;return C._promise("readwrite",function(){return ne(T)},!0)}return m.mutate(T);function J(q){var Z=je.trans,oe=q.keys||Ya(x,q);if(!oe)throw new Error("Keys missing");return q=q.type==="add"||q.type==="put"?i(i({},q),{keys:oe}):i({},q),q.type!=="delete"&&(q.values=s([],q.values)),q.keys&&(q.keys=s([],q.keys)),qd(m,q,oe).then(function(re){var _e=oe.map(function(ge,ce){var he=re[ce],Le={onerror:null,onsuccess:null};if(q.type==="delete")N.fire.call(Le,ge,he,Z);else if(q.type==="add"||he===void 0){var Re=z.fire.call(Le,ge,q.values[ce],Z);ge==null&&Re!=null&&(ge=Re,q.keys[ce]=ge,x.outbound||A(q.values[ce],x.keyPath,ge))}else{var Ie=qa(he,q.values[ce]),Ye=K.fire.call(Le,Ie,ge,he,Z);if(Ye){var wt=q.values[ce];Object.keys(Ye).forEach(function(et){p(wt,et)?wt[et]=Ye[et]:A(wt,et,Ye[et])})}}return Le});return m.mutate(q).then(function(ge){for(var ce=ge.failures,he=ge.results,Le=ge.numFailures,Re=ge.lastResult,Ie=0;Ie<oe.length;++Ie){var Ye=he?he[Ie]:oe[Ie],wt=_e[Ie];Ye==null?wt.onerror&&wt.onerror(ce[Ie]):wt.onsuccess&&wt.onsuccess(q.type==="put"&&re[Ie]?q.values[Ie]:Ye)}return{failures:ce,results:he,numFailures:Le,lastResult:Re}}).catch(function(ge){return _e.forEach(function(ce){return ce.onerror&&ce.onerror(ge)}),Promise.reject(ge)})})}function ne(q){return de(q.trans,q.range,1e4)}function de(q,Z,oe){return m.query({trans:q,values:!1,query:{index:x,range:Z},limit:oe}).then(function(re){var _e=re.result;return J({type:"delete",keys:_e,trans:q}).then(function(ge){return ge.numFailures>0?Promise.reject(ge.failures[0]):_e.length<oe?{failures:[],numFailures:0,lastResult:void 0}:de(q,i(i({},Z),{lower:_e[_e.length-1],lowerOpen:!0}),oe)})})}}});return b}})}};function qd(l,u,m){return u.type==="add"?Promise.resolve([]):l.getMany({trans:u.trans,keys:m,cache:"immutable"})}function Fu(l,u,m){try{if(!u||u.keys.length<l.length)return null;for(var x=[],b=0,T=0;b<u.keys.length&&T<l.length;++b)Ct(u.keys[b],l[T])===0&&(x.push(m?we(u.values[b]):u.values[b]),++T);return x.length===l.length?x:null}catch{return null}}var Yd={stack:"dbcore",level:-1,create:function(l){return{table:function(u){var m=l.table(u);return i(i({},m),{getMany:function(x){if(!x.cache)return m.getMany(x);var b=Fu(x.keys,x.trans._cache,x.cache==="clone");return b?Pe.resolve(b):m.getMany(x).then(function(T){return x.trans._cache={keys:x.keys,values:x.cache==="clone"?we(T):T},T})},mutate:function(x){return x.type!=="add"&&(x.trans._cache=null),m.mutate(x)}})}}}};function Ou(l,u){return l.trans.mode==="readonly"&&!!l.subscr&&!l.trans.explicit&&l.trans.db._options.cache!=="disabled"&&!u.schema.primaryKey.outbound}function Bu(l,u){switch(l){case"query":return u.values&&!u.unique;case"get":return!1;case"getMany":return!1;case"count":return!1;case"openCursor":return!1}}var $d={stack:"dbcore",level:0,name:"Observability",create:function(l){var u=l.schema.name,m=new vn(l.MIN_KEY,l.MAX_KEY);return i(i({},l),{transaction:function(x,b,T){if(je.subscr&&b!=="readonly")throw new pe.ReadOnly("Readwrite transaction in liveQuery context. Querier source: ".concat(je.querier));return l.transaction(x,b,T)},table:function(x){var b=l.table(x),T=b.schema,C=T.primaryKey,U=T.indexes,N=C.extractKey,z=C.outbound,K=C.autoIncrement&&U.filter(function(q){return q.compound&&q.keyPath.includes(C.keyPath)}),J=i(i({},b),{mutate:function(q){var Z,oe,re=q.trans,_e=q.mutatedParts||(q.mutatedParts={}),ge=function(ct){var ft="idb://".concat(u,"/").concat(x,"/").concat(ct);return _e[ft]||(_e[ft]=new vn)},ce=ge(""),he=ge(":dels"),Le=q.type,Re=q.type==="deleteRange"?[q.range]:q.type==="delete"?[q.keys]:q.values.length<50?[Ya(C,q).filter(function(ct){return ct!=null}),q.values]:[],Ie=Re[0],Ye=Re[1],wt=q.trans._cache;if(c(Ie)){ce.addKeys(Ie);var et=Le==="delete"||Ie.length===Ye.length?Fu(Ie,wt):null;et||he.addKeys(Ie),(et||Ye)&&Zd(ge,T,et,Ye)}else if(Ie){var $e={from:(Z=Ie.lower)!==null&&Z!==void 0?Z:l.MIN_KEY,to:(oe=Ie.upper)!==null&&oe!==void 0?oe:l.MAX_KEY};he.add($e),ce.add($e)}else ce.add(m),he.add(m),T.indexes.forEach(function(ct){return ge(ct.name).add(m)});return b.mutate(q).then(function(ct){return Ie&&(q.type==="add"||q.type==="put")&&(ce.addKeys(ct.results),K&&K.forEach(function(ft){for(var jt=q.values.map(function(En){return ft.extractKey(En)}),tt=ft.keyPath.findIndex(function(En){return En===C.keyPath}),nn=0,Hn=ct.results.length;nn<Hn;++nn)jt[nn][tt]=ct.results[nn];ge(ft.name).addKeys(jt)})),re.mutatedParts=ho(re.mutatedParts||{},_e),ct})}}),ne=function(q){var Z,oe,re=q.query,_e=re.index,ge=re.range;return[_e,new vn((Z=ge.lower)!==null&&Z!==void 0?Z:l.MIN_KEY,(oe=ge.upper)!==null&&oe!==void 0?oe:l.MAX_KEY)]},de={get:function(q){return[C,new vn(q.key)]},getMany:function(q){return[C,new vn().addKeys(q.keys)]},count:ne,query:ne,openCursor:ne};return a(de).forEach(function(q){J[q]=function(Z){var oe=je.subscr,re=!!oe,_e=Ou(je,b)&&Bu(q,Z),ge=_e?Z.obsSet={}:oe;if(re){var ce=function(et){var $e="idb://".concat(u,"/").concat(x,"/").concat(et);return ge[$e]||(ge[$e]=new vn)},he=ce(""),Le=ce(":dels"),Re=de[q](Z),Ie=Re[0],Ye=Re[1];if(q==="query"&&Ie.isPrimaryKey&&!Z.values?Le.add(Ye):ce(Ie.name||"").add(Ye),!Ie.isPrimaryKey)if(q==="count")Le.add(m);else{var wt=q==="query"&&z&&Z.values&&b.query(i(i({},Z),{values:!1}));return b[q].apply(this,arguments).then(function(et){if(q==="query"){if(z&&Z.values)return wt.then(function(jt){var tt=jt.result;return he.addKeys(tt),et});var $e=Z.values?et.result.map(N):et.result;Z.values?he.addKeys($e):Le.addKeys($e)}else if(q==="openCursor"){var ct=et,ft=Z.values;return ct&&Object.create(ct,{key:{get:function(){return Le.addKey(ct.primaryKey),ct.key}},primaryKey:{get:function(){var jt=ct.primaryKey;return Le.addKey(jt),jt}},value:{get:function(){return ft&&he.addKey(ct.primaryKey),ct.value}}})}return et})}}return b[q].apply(this,arguments)}}),J}})}};function Zd(l,u,m,x){function b(T){var C=l(T.name||"");function U(z){return z!=null?T.extractKey(z):null}var N=function(z){return T.multiEntry&&c(z)?z.forEach(function(K){return C.addKey(K)}):C.addKey(z)};(m||x).forEach(function(z,K){var J=m&&U(m[K]),ne=x&&U(x[K]);Ct(J,ne)!==0&&(J!=null&&N(J),ne!=null&&N(ne))})}u.indexes.forEach(b)}function ku(l,u,m){if(m.numFailures===0)return u;if(u.type==="deleteRange")return null;var x=u.keys?u.keys.length:"values"in u&&u.values?u.values.length:1;if(m.numFailures===x)return null;var b=i({},u);return c(b.keys)&&(b.keys=b.keys.filter(function(T,C){return!(C in m.failures)})),"values"in b&&c(b.values)&&(b.values=b.values.filter(function(T,C){return!(C in m.failures)})),b}function Jd(l,u){return u.lower===void 0?!0:u.lowerOpen?Ct(l,u.lower)>0:Ct(l,u.lower)>=0}function Qd(l,u){return u.upper===void 0?!0:u.upperOpen?Ct(l,u.upper)<0:Ct(l,u.upper)<=0}function $a(l,u){return Jd(l,u)&&Qd(l,u)}function zu(l,u,m,x,b,T){if(!m||m.length===0)return l;var C=u.query.index,U=C.multiEntry,N=u.query.range,z=x.schema.primaryKey,K=z.extractKey,J=C.extractKey,ne=(C.lowLevelIndex||C).extractKey,de=m.reduce(function(Z,oe){var re=Z,_e=[];if(oe.type==="add"||oe.type==="put")for(var ge=new vn,ce=oe.values.length-1;ce>=0;--ce){var he=oe.values[ce],Le=K(he);if(!ge.hasKey(Le)){var Re=J(he);(U&&c(Re)?Re.some(function($e){return $a($e,N)}):$a(Re,N))&&(ge.addKey(Le),_e.push(he))}}switch(oe.type){case"add":{var Ie=new vn().addKeys(u.values?Z.map(function($e){return K($e)}):Z);re=Z.concat(u.values?_e.filter(function($e){var ct=K($e);return Ie.hasKey(ct)?!1:(Ie.addKey(ct),!0)}):_e.map(function($e){return K($e)}).filter(function($e){return Ie.hasKey($e)?!1:(Ie.addKey($e),!0)}));break}case"put":{var Ye=new vn().addKeys(oe.values.map(function($e){return K($e)}));re=Z.filter(function($e){return!Ye.hasKey(u.values?K($e):$e)}).concat(u.values?_e:_e.map(function($e){return K($e)}));break}case"delete":var wt=new vn().addKeys(oe.keys);re=Z.filter(function($e){return!wt.hasKey(u.values?K($e):$e)});break;case"deleteRange":var et=oe.range;re=Z.filter(function($e){return!$a(K($e),et)});break}return re},l);if(de===l)return l;var q=function(Z,oe){return Ct(ne(Z),ne(oe))||Ct(K(Z),K(oe))};return de.sort(u.direction==="prev"||u.direction==="prevunique"?function(Z,oe){return q(oe,Z)}:q),u.limit&&u.limit<1/0&&(de.length>u.limit?de.length=u.limit:l.length===u.limit&&de.length<u.limit&&(b.dirty=!0)),T?Object.freeze(de):de}function Vu(l,u){return Ct(l.lower,u.lower)===0&&Ct(l.upper,u.upper)===0&&!!l.lowerOpen==!!u.lowerOpen&&!!l.upperOpen==!!u.upperOpen}function ep(l,u,m,x){if(l===void 0)return u!==void 0?-1:0;if(u===void 0)return 1;var b=Ct(l,u);if(b===0){if(m&&x)return 0;if(m)return 1;if(x)return-1}return b}function tp(l,u,m,x){if(l===void 0)return u!==void 0?1:0;if(u===void 0)return-1;var b=Ct(l,u);if(b===0){if(m&&x)return 0;if(m)return-1;if(x)return 1}return b}function np(l,u){return ep(l.lower,u.lower,l.lowerOpen,u.lowerOpen)<=0&&tp(l.upper,u.upper,l.upperOpen,u.upperOpen)>=0}function ip(l,u,m,x){var b,T=sr["idb://".concat(l,"/").concat(u)];if(!T)return[];var C=T.queries[m];if(!C)return[null,!1,T,null];var U=x.query?x.query.index.name:null,N=C[U||""];if(!N)return[null,!1,T,null];switch(m){case"query":var z=(b=x.direction)!==null&&b!==void 0?b:"next",K=N.find(function(de){var q;return de.req.limit===x.limit&&de.req.values===x.values&&((q=de.req.direction)!==null&&q!==void 0?q:"next")===z&&Vu(de.req.query.range,x.query.range)});if(K)return[K,!0,T,N];var J=N.find(function(de){var q,Z="limit"in de.req?de.req.limit:1/0;return Z>=x.limit&&((q=de.req.direction)!==null&&q!==void 0?q:"next")===z&&(x.values?de.req.values:!0)&&np(de.req.query.range,x.query.range)});return[J,!1,T,N];case"count":var ne=N.find(function(de){return Vu(de.req.query.range,x.query.range)});return[ne,!!ne,T,N]}}function rp(l,u,m,x){l.subscribers.add(m),x.addEventListener("abort",function(){l.subscribers.delete(m),l.subscribers.size===0&&sp(l,u)})}function sp(l,u){setTimeout(function(){l.subscribers.size===0&&Mt(u,l)},3e3)}var op={stack:"dbcore",level:0,name:"Cache",create:function(l){var u=l.schema.name,m=i(i({},l),{transaction:function(x,b,T){var C=l.transaction(x,b,T);if(b==="readwrite"){var U=new AbortController,N=U.signal,z=function(K){return function(){if(U.abort(),b==="readwrite"){for(var J=new Set,ne=0,de=x;ne<de.length;ne++){var q=de[ne],Z=sr["idb://".concat(u,"/").concat(q)];if(Z){var oe=l.table(q),re=Z.optimisticOps.filter(function(ft){return ft.trans===C});if(C._explicit&&K&&C.mutatedParts)for(var _e=0,ge=Object.values(Z.queries.query);_e<ge.length;_e++)for(var ce=ge[_e],he=0,Le=ce.slice();he<Le.length;he++){var Re=Le[he];Ga(Re.obsSet,C.mutatedParts)&&(Mt(ce,Re),Re.subscribers.forEach(function(ft){return J.add(ft)}))}else if(re.length>0){Z.optimisticOps=Z.optimisticOps.filter(function(ft){return ft.trans!==C});for(var Ie=0,Ye=Object.values(Z.queries.query);Ie<Ye.length;Ie++)for(var ce=Ye[Ie],wt=0,et=ce.slice();wt<et.length;wt++){var Re=et[wt];if(Re.res!=null&&C.mutatedParts)if(K&&!Re.dirty){var $e=Object.isFrozen(Re.res),ct=zu(Re.res,Re.req,re,oe,Re,$e);Re.dirty?(Mt(ce,Re),Re.subscribers.forEach(function(tt){return J.add(tt)})):ct!==Re.res&&(Re.res=ct,Re.promise=Pe.resolve({result:ct}))}else Re.dirty&&Mt(ce,Re),Re.subscribers.forEach(function(tt){return J.add(tt)})}}}}J.forEach(function(ft){return ft()})}}};C.addEventListener("abort",z(!1),{signal:N}),C.addEventListener("error",z(!1),{signal:N}),C.addEventListener("complete",z(!0),{signal:N})}return C},table:function(x){var b=l.table(x),T=b.schema.primaryKey,C=i(i({},b),{mutate:function(U){var N=je.trans;if(T.outbound||N.db._options.cache==="disabled"||N.explicit||N.idbtrans.mode!=="readwrite")return b.mutate(U);var z=sr["idb://".concat(u,"/").concat(x)];if(!z)return b.mutate(U);var K=b.mutate(U);return(U.type==="add"||U.type==="put")&&(U.values.length>=50||Ya(T,U).some(function(J){return J==null}))?K.then(function(J){var ne=i(i({},U),{values:U.values.map(function(q,Z){var oe;if(J.failures[Z])return q;var re=!((oe=T.keyPath)===null||oe===void 0)&&oe.includes(".")?we(q):i({},q);return A(re,T.keyPath,J.results[Z]),re})}),de=ku(z,ne,J);z.optimisticOps.push(de),queueMicrotask(function(){return U.mutatedParts&&po(U.mutatedParts)})}):(z.optimisticOps.push(U),U.mutatedParts&&po(U.mutatedParts),K.then(function(J){if(J.numFailures>0){Mt(z.optimisticOps,U);var ne=ku(z,U,J);ne&&z.optimisticOps.push(ne),U.mutatedParts&&po(U.mutatedParts)}}),K.catch(function(){Mt(z.optimisticOps,U),U.mutatedParts&&po(U.mutatedParts)})),K},query:function(U){var N;if(!Ou(je,b)||!Bu("query",U))return b.query(U);var z=((N=je.trans)===null||N===void 0?void 0:N.db._options.cache)==="immutable",K=je,J=K.requery,ne=K.signal,de=ip(u,x,"query",U),q=de[0],Z=de[1],oe=de[2],re=de[3];if(q&&Z)q.obsSet=U.obsSet;else{var _e=b.query(U).then(function(ge){var ce=ge.result;if(q&&(q.res=ce),z){for(var he=0,Le=ce.length;he<Le;++he)Object.freeze(ce[he]);Object.freeze(ce)}return ge}).catch(function(ge){return re&&q&&Mt(re,q),Promise.reject(ge)});q={obsSet:U.obsSet,promise:_e,subscribers:new Set,type:"query",req:U,dirty:!1},re?re.push(q):(re=[q],oe||(oe=sr["idb://".concat(u,"/").concat(x)]={queries:{query:{},count:{}},objs:new Map,optimisticOps:[],unsignaledParts:{}}),oe.queries.query[U.query.index.name||""]=re)}return rp(q,re,J,ne),q.promise.then(function(ge){var ce=zu(ge.result,U,oe==null?void 0:oe.optimisticOps,b,q,z);return{result:z?ce:we(ce)}})}});return C}});return m}};function go(l,u){return new Proxy(l,{get:function(m,x,b){return x==="db"?u:Reflect.get(m,x,b)}})}var xi=(function(){function l(u,m){var x=this;this._middlewares={},this.verno=0;var b=l.dependencies;this._options=m=i({addons:l.addons,autoOpen:!0,indexedDB:b.indexedDB,IDBKeyRange:b.IDBKeyRange,cache:"cloned",maxConnections:Er},m),this._deps={indexedDB:m.indexedDB,IDBKeyRange:m.IDBKeyRange};var T=m.addons;this._dbSchema={},this._versions=[],this._storeNames=[],this._allTables={},this.idbdb=null,this._novip=this;var C={dbOpenError:null,isBeingOpened:!1,onReadyBeingFired:null,openComplete:!1,dbReadyResolve:F,dbReadyPromise:null,cancelOpen:F,openCanceller:null,autoSchema:!0,PR1398_maxLoop:3,autoOpen:m.autoOpen};C.dbReadyPromise=new Pe(function(N){C.dbReadyResolve=N}),C.openCanceller=new Pe(function(N,z){C.cancelOpen=z}),this._state=C,this.name=u,this.on=ms(this,"populate","blocked","versionchange","close",{ready:[We,F]}),this.once=function(N,z){var K=function(){for(var J=[],ne=0;ne<arguments.length;ne++)J[ne]=arguments[ne];x.on(N).unsubscribe(K),z.apply(x,J)};return x.on(N,K)},this.on.ready.subscribe=D(this.on.ready.subscribe,function(N){return function(z,K){l.vip(function(){var J=x._state;if(J.openComplete)J.dbOpenError||Pe.resolve().then(z),K&&N(z);else if(J.onReadyBeingFired)J.onReadyBeingFired.push(z),K&&N(z);else{N(z);var ne=x;K||N(function de(){ne.on.ready.unsubscribe(z),ne.on.ready.unsubscribe(de)})}})}}),this.Collection=dd(this),this.Table=ud(this),this.Transaction=Md(this),this.Version=Od(this),this.WhereClause=yd(this),this.on("versionchange",function(N){N.newVersion>0?console.warn("Another connection wants to upgrade database '".concat(x.name,"'. Closing db now to resume the upgrade.")):console.warn("Another connection wants to delete database '".concat(x.name,"'. Closing db now to resume the delete request.")),x.close({disableAutoOpen:!1})}),this.on("blocked",function(N){!N.newVersion||N.newVersion<N.oldVersion?console.warn("Dexie.delete('".concat(x.name,"') was blocked")):console.warn("Upgrade '".concat(x.name,"' blocked by other connection holding version ").concat(N.oldVersion/10))}),this._maxKey=_s(m.IDBKeyRange),this._createTransaction=function(N,z,K,J){return new x.Transaction(N,z,K,x._options.chromeTransactionDurability,J)},this._fireOnBlocked=function(N){x.on("blocked").fire(N),xs.toArray().filter(function(z){return z.name===x.name&&z!==x&&!z._state.vcFired}).map(function(z){return z.on("versionchange").fire(N)})},this.use(Yd),this.use(op),this.use($d),this.use(Kd),this.use(jd);var U=new Proxy(this,{get:function(N,z,K){if(z==="_vip")return!0;if(z==="table")return function(ne){return go(x.table(ne),U)};var J=Reflect.get(N,z,K);return J instanceof Mu?go(J,U):z==="tables"?J.map(function(ne){return go(ne,U)}):z==="_createTransaction"?function(){var ne=J.apply(this,arguments);return go(ne,U)}:J}});this.vip=U,T.forEach(function(N){return N(x)})}return l.prototype.version=function(u){if(isNaN(u)||u<.1)throw new pe.Type("Given version is not a positive number");if(u=Math.round(u*10)/10,this.idbdb||this._state.isBeingOpened)throw new pe.Schema("Cannot add version when database is open");this.verno=Math.max(this.verno,u);var m=this._versions,x=m.filter(function(b){return b._cfg.version===u})[0];return x||(x=new this.Version(u),m.push(x),m.sort(Rd),x.stores({}),this._state.autoSchema=!1,x)},l.prototype._whenReady=function(u){var m=this;return this.idbdb&&(this._state.openComplete||je.letThrough||this._vip)?u():new Pe(function(x,b){if(m._state.openComplete)return b(new pe.DatabaseClosed(m._state.dbOpenError));if(!m._state.isBeingOpened){if(!m._state.autoOpen){b(new pe.DatabaseClosed);return}m.open().catch(F)}m._state.dbReadyPromise.then(x,b)}).then(u)},l.prototype.use=function(u){var m=u.stack,x=u.create,b=u.level,T=u.name;T&&this.unuse({stack:m,name:T});var C=this._middlewares[m]||(this._middlewares[m]=[]);return C.push({stack:m,create:x,level:b??10,name:T}),C.sort(function(U,N){return U.level-N.level}),this},l.prototype.unuse=function(u){var m=u.stack,x=u.name,b=u.create;return m&&this._middlewares[m]&&(this._middlewares[m]=this._middlewares[m].filter(function(T){return b?T.create!==b:x?T.name!==x:!1})),this},l.prototype.open=function(){var u=this;return yt(Qt,function(){return Gd(u)})},l.prototype._close=function(){this.on.close.fire(new CustomEvent("close"));var u=this._state;if(xs.remove(this),this.idbdb){try{this.idbdb.close()}catch{}this.idbdb=null}u.isBeingOpened||(u.dbReadyPromise=new Pe(function(m){u.dbReadyResolve=m}),u.openCanceller=new Pe(function(m,x){u.cancelOpen=x}))},l.prototype.close=function(u){var m=u===void 0?{disableAutoOpen:!0}:u,x=m.disableAutoOpen,b=this._state;x?(b.isBeingOpened&&b.cancelOpen(new pe.DatabaseClosed),this._close(),b.autoOpen=!1,b.dbOpenError=new pe.DatabaseClosed):(this._close(),b.autoOpen=this._options.autoOpen||b.isBeingOpened,b.openComplete=!1,b.dbOpenError=null)},l.prototype.delete=function(u){var m=this;u===void 0&&(u={disableAutoOpen:!0});var x=arguments.length>0&&typeof arguments[0]!="object",b=this._state;return new Pe(function(T,C){var U=function(){m.close(u);var N=m._deps.indexedDB.deleteDatabase(m.name);N.onsuccess=G(function(){Vd(m._deps,m.name),T()}),N.onerror=$n(C),N.onblocked=m._fireOnBlocked};if(x)throw new pe.InvalidArgument("Invalid closeOptions argument to db.delete()");b.isBeingOpened?b.dbReadyPromise.then(U):U()})},l.prototype.backendDB=function(){return this.idbdb},l.prototype.isOpen=function(){return this.idbdb!==null},l.prototype.hasBeenClosed=function(){var u=this._state.dbOpenError;return u&&u.name==="DatabaseClosedError"},l.prototype.hasFailed=function(){return this._state.dbOpenError!==null},l.prototype.dynamicallyOpened=function(){return this._state.autoSchema},Object.defineProperty(l.prototype,"tables",{get:function(){var u=this;return a(this._allTables).map(function(m){return u._allTables[m]})},enumerable:!1,configurable:!0}),l.prototype.transaction=function(){var u=Wd.apply(this,arguments);return this._transaction.apply(this,u)},l.prototype._transaction=function(u,m,x){var b=this,T=je.trans;(!T||T.db!==this||u.indexOf("!")!==-1)&&(T=null);var C=u.indexOf("?")!==-1;u=u.replace("!","").replace("?","");var U,N;try{if(N=m.map(function(K){var J=K instanceof b.Table?K.name:K;if(typeof J!="string")throw new TypeError("Invalid table argument to Dexie.transaction(). Only Table or String are allowed");return J}),u=="r"||u===Aa)U=Aa;else if(u=="rw"||u==Ra)U=Ra;else throw new pe.InvalidArgument("Invalid transaction mode: "+u);if(T){if(T.mode===Aa&&U===Ra)if(C)T=null;else throw new pe.SubTransaction("Cannot enter a sub-transaction with READWRITE mode when parent transaction is READONLY");T&&N.forEach(function(K){if(T&&T.storeNames.indexOf(K)===-1)if(C)T=null;else throw new pe.SubTransaction("Table "+K+" not included in parent transaction.")}),C&&T&&!T.active&&(T=null)}}catch(K){return T?T._promise(null,function(J,ne){ne(K)}):Rt(K)}var z=Nu.bind(null,this,U,N,T,x);return T?T._promise(U,z,"lock"):je.trans?yt(je.transless,function(){return b._whenReady(z)}):this._whenReady(z)},l.prototype.table=function(u){if(!p(this._allTables,u))throw new pe.InvalidTable("Table ".concat(u," does not exist"));return this._allTables[u]},l})(),ap=typeof Symbol<"u"&&"observable"in Symbol?Symbol.observable:"@@observable",cp=(function(){function l(u){this._subscribe=u}return l.prototype.subscribe=function(u,m,x){return this._subscribe(!u||typeof u=="function"?{next:u,error:m,complete:x}:u)},l.prototype[ap]=function(){return this},l})(),vo;try{vo={indexedDB:o.indexedDB||o.mozIndexedDB||o.webkitIndexedDB||o.msIndexedDB,IDBKeyRange:o.IDBKeyRange||o.webkitIDBKeyRange}}catch{vo={indexedDB:null,IDBKeyRange:null}}function Hu(l){var u=!1,m,x=new cp(function(b){var T=Ve(l);function C(re){var _e=Fi();try{T&&gt();var ge=Xe(l,re);return T&&(ge=ge.finally(Et)),ge}finally{_e&&Oi()}}var U=!1,N,z={},K={},J={get closed(){return U},unsubscribe:function(){U||(U=!0,N&&N.abort(),ne&&ki.storagemutated.unsubscribe(Z))}};b.start&&b.start(J);var ne=!1,de=function(){return di(oe)};function q(){return Ga(K,z)}var Z=function(re){ho(z,re),q()&&de()},oe=function(){if(!(U||!vo.indexedDB)){z={};var re={};N&&N.abort(),N=new AbortController;var _e={subscr:re,signal:N.signal,requery:de,querier:l,trans:null},ge=C(_e);ne||(ki.storagemutated.subscribe(Z),ne=!0),Promise.resolve(ge).then(function(ce){u=!0,m=ce,!(U||_e.signal.aborted)&&(q()?de():(K=re,q()?de():(z={},di(function(){return!U&&b.next&&b.next(ce)}))))},function(ce){U||_e.signal.aborted||(u=!1,["DatabaseClosedError","AbortError"].includes(ce==null?void 0:ce.name)||U||di(function(){U||b.error&&b.error(ce)}))})}};return setTimeout(de,0),J});return x.hasValue=function(){return u},x.getValue=function(){return m},x}var or=xi;g(or,i(i({},Wt),{delete:function(l){var u=new or(l,{addons:[]});return u.delete()},exists:function(l){return new or(l,{addons:[]}).open().then(function(u){return u.close(),!0}).catch("NoSuchDatabaseError",function(){return!1})},getDatabaseNames:function(l){try{return kd(or.dependencies).then(l)}catch{return Rt(new pe.MissingAPI)}},defineClass:function(){function l(u){f(this,u)}return l},ignoreTransaction:function(l){return je.trans?yt(je.transless||Qt,l):l()},vip:za,async:function(l){return function(){try{var u=ja(l.apply(this,arguments));return!u||typeof u.then!="function"?Pe.resolve(u):u}catch(m){return Rt(m)}}},spawn:function(l,u,m){try{var x=ja(l.apply(m,u||[]));return!x||typeof x.then!="function"?Pe.resolve(x):x}catch(b){return Rt(b)}},currentTransaction:{get:function(){return je.trans||null}},waitFor:function(l,u){var m=Pe.resolve(typeof l=="function"?or.ignoreTransaction(l):l).timeout(u||6e4);return je.trans?je.trans.waitFor(m):m},Promise:Pe,debug:{get:function(){return Be},set:function(l){Se(l)}},derive:_,extend:f,props:g,override:D,Events:ms,on:ki,liveQuery:Hu,extendObservabilitySet:ho,getByKeyPath:P,setByKeyPath:A,delByKeyPath:O,shallowClone:X,deepClone:we,getObjectDiff:qa,cmp:Ct,asap:B,minKey:gn,addons:[],connections:{get:xs.toArray},errnames:Ge,dependencies:vo,cache:sr,semVer:Kt,version:Kt.split(".").map(function(l){return parseInt(l)}).reduce(function(l,u,m){return l+u/Math.pow(10,m*2)})})),or.maxKey=_s(or.dependencies.IDBKeyRange),typeof dispatchEvent<"u"&&typeof addEventListener<"u"&&(ki(so,function(l){if(!zi){var u;u=new CustomEvent(Ia,{detail:l}),zi=!0,dispatchEvent(u),zi=!1}}),addEventListener(Ia,function(l){var u=l.detail;zi||Za(u)}));function Za(l){var u=zi;try{zi=!0,ki.storagemutated.fire(l),Ka(l,!0)}finally{zi=u}}var zi=!1,Vi,Ja=function(){};typeof BroadcastChannel<"u"&&(Ja=function(){Vi=new BroadcastChannel(Ia),Vi.onmessage=function(l){return l.data&&Za(l.data)}},Ja(),typeof Vi.unref=="function"&&Vi.unref(),ki(so,function(l){zi||Vi.postMessage(l)})),typeof addEventListener<"u"&&(addEventListener("pagehide",function(l){if(!xi.disableBfCache&&l.persisted){Be&&console.debug("Dexie: handling persisted pagehide"),Vi==null||Vi.close();for(var u=0,m=xs.toArray();u<m.length;u++){var x=m[u];x.close({disableAutoOpen:!1})}}}),addEventListener("pageshow",function(l){!xi.disableBfCache&&l.persisted&&(Be&&console.debug("Dexie: handling persisted pageshow"),Ja(),Za({all:new vn(-1/0,[[]])}))}));function lp(l){return new ps({add:l})}function up(l){return new ps({remove:l})}function fp(l,u){return new ps({replacePrefix:[l,u]})}Pe.rejectionMapper=Jt,Se(Be);var hp=Object.freeze({__proto__:null,DEFAULT_MAX_CONNECTIONS:Er,Dexie:xi,Entity:vu,PropModification:ps,RangeSet:vn,add:lp,cmp:Ct,default:xi,liveQuery:Hu,mergeRanges:bs,rangesOverlap:Iu,remove:up,replacePrefix:fp});return i(xi,hp,{default:xi}),xi}))})(ea)),ea.exports}var wb=Tb();const Ol=Sb(wb),mh=Symbol.for("Dexie"),da=globalThis[mh]||(globalThis[mh]=Ol);if(Ol.semVer!==da.semVer)throw new Error(`Two different versions of Dexie loaded in the same app: ${Ol.semVer} and ${da.semVer}`);const{liveQuery:Hb,mergeRanges:Gb,rangesOverlap:Wb,RangeSet:Xb,cmp:Kb,Entity:jb,PropModification:qb,replacePrefix:Yb,add:$b,remove:Zb,DexieYProvider:Jb}=da,Bl=new da("ReGreen");Bl.version(1).stores({games:"id"});async function Ab(r,e,t,n){let i,s=!1;function o(){if(!s||!t())return;const a={id:1,...r()},c=JSON.stringify(a);c!==i&&(i=c,Bl.games.put(structuredClone(a)).then(()=>{n("")}).catch(()=>{i=null,n("Autosave failed. Check browser storage.")}))}try{const a=await Bl.games.get(1);a&&e(a),s=!0}catch{n("Could not load local progress.")}setInterval(o,pp);for(const a of["click","drop","keyup","pagehide"])window.addEventListener(a,o);return document.addEventListener("visibilitychange",()=>{document.hidden&&o()}),o}function Rb(r,e,t){const n=document.createElement("dialog");n.id="completion",n.setAttribute("aria-labelledby","result"),n.innerHTML=`
    <div class="sprout">${pu("plant")}</div>
    <small>Medvil Village</small>
    <h2 id="result">The village now has become better</h2>
    <div class="choices">
      <button data-do="restart">Restart</button>
      <button data-do="lookAround" autofocus>Look around</button>
    </div>`,document.body.append(n);function i(s){n.close(),s(),t()}return n.querySelector("[data-do=restart]").onclick=()=>i(r),n.querySelector("[data-do=lookAround]").onclick=()=>i(e),n.oncancel=s=>{s.preventDefault(),i(e)},n}function Cb(r){const e=document.createElement("article");e.id="controls",e.innerHTML='<label>Enable mobile controls<input type="checkbox" name="mobileControls"></label>';const t=e.querySelector("input");t.checked=ci.enabled,t.onchange=()=>{ci.enabled=t.checked};const n={"Movement and camera":[["Move forward","forward"],["Move left","left"],["Move backward","back"],["Move right","right"],["Jump","jump"],["Sprint (hold)","sprint"],["Switch perspective","perspective"],["Capture mouse","Click scene"],["Look around","Move mouse"],["Release mouse","Esc"]],"Exploration and backpack":[["Pick up litter","collect"],["Open or close shop","shop"],["Open or close backpack","inventory"],["Select hotbar slot","1 - 5"],["Move or swap items","Drag and drop"],["Recycle litter","Right-click item"],["Reset game and save","reset"]],Planting:[["Planting or exploration","mode"],["Move while planting","WASD"],["Look around","Drag scene"],["Select ground","Left click"],["Place soil","soil"],["Plant seed","plant"],["Shower","water"]],Menus:[["Pause, resume or close","pause"],["Navigate menu","Up / Down"],["Confirm choice","Enter / Space"]],"Mobile controls":[["Move","Left stick"],["Look around","Swipe scene"],["Use an action","Tap button"],["Jump","Tap arrow","jump"],["Sprint on or off","Tap runner","sprint"],["First person","Tap eye","first"],["Third person","Tap portrait","third"],["Planting","Tap sprout","plant"],["Explore","Tap compass","explore"],["Select plot","Tap ground"],["Move item","Tap two slots"],["Recycle litter","Select, then Recycle"]]};for(const[i,s]of Object.entries(n)){const o=document.createElement("h3");o.textContent=i,e.append(o);for(const[a,c,f]of s){const h=document.createElement("p"),d=document.createElement("kbd");d.textContent=Vt[c]?js(Vt[c]):c,f&&d.insertAdjacentHTML("afterbegin",pu(f)),h.append(a,d),e.append(h)}}return r.append(e),e}function Pb(r){const e=document.createElement("form"),t=[];e.id="graphics",r.append(e);for(const[i,s,o,a,c,f]of ha){let y=function(){if(p.type==="checkbox"&&(p.checked=!!Zt[i]),p.value=Zt[i],d)g.textContent="V";else if(i==="hour"){const M=Math.floor(Zt.hour),_=Math.round((Zt.hour-M)*60);g.textContent=String(M).padStart(2,"0")+":"+String(_).padStart(2,"0")}else p.type==="range"&&(g.textContent=Zt[i]+(["samples","cloudSteps"].includes(i)?"":"%"))};const h=document.createElement("label"),d=i==="perspective",p=document.createElement(d?"select":"input"),g=document.createElement("span");p.name=i,d?(p.add(new Option("Third person","third")),p.add(new Option("First person","first"))):p.type=typeof o=="boolean"?"checkbox":"range",p.type==="range"&&Object.assign(p,{min:a,max:c,step:f}),p.oninput=()=>{Zt[i]=d?p.value:p.type==="range"?+p.value:p.checked,y(),Dl()},t.push(y),y(),h.append(s,p,g),e.append(h)}mu(()=>t.forEach(i=>i()));const n=document.createElement("button");return n.type="button",n.textContent="Restore defaults",n.onclick=()=>{Object.assign(Zt,Bs),Dl(!0)},e.append(n),e}function Ib(){const r=document.createElement("dialog");r.id="settings",r.setAttribute("aria-label","Settings"),r.innerHTML=`<div><h2>Settings</h2><button aria-label="Close settings">×</button></div>
    <nav><button>Graphics</button><button>Controls</button><button>Audio</button></nav>`,document.body.append(r),r.querySelector("button").onclick=()=>r.close();const e=[Pb(r),Cb(r)],t=r.querySelectorAll("nav button");for(const n of t)n.onclick=()=>{e.forEach((i,s)=>i.hidden=n!==t[s]);for(const i of t)i.setAttribute("aria-pressed",i===n)};return t[0].click(),r}function Db(r,e,t,n){const i=document.createElement("div");i.id="gameMenu",i.innerHTML=`
    <div class="menuContent">
      <h1></h1>
      <nav aria-label="Game menu">
        <button data-do="play">Play</button>
        <button data-do="resume">Resume</button>
        <button data-do="settings">Settings</button>
        <button data-do="home">Back to Home Screen</button>
      </nav>
      <div role="status"></div>
    </div>`;const s=document.createElement("button");s.id="pause",s.title="Pause (Esc)",s.setAttribute("aria-label","Pause"),s.innerHTML='<svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor"><rect x="4" y="2" width="4" height="16" rx="1"/><rect x="12" y="2" width="4" height="16" rx="1"/></svg>',document.body.append(i,s);const o=Ib(),a=Rb(t,n,e),c=[...i.querySelectorAll("button")],f=i.querySelector("[role=status]");let h;function d(g){for(const y of c)y.classList.toggle("chosen",y===g)}function p(g){var y;g==="pause"&&e(),h=g,i.dataset.screen=g,r.clear(),(y=document.activeElement)==null||y.blur(),document.pointerLockElement&&document.exitPointerLock(),document.body.classList.toggle("inMenu",g!=="game"),i.hidden=g==="game",s.hidden=!i.hidden,i.querySelector("h1").textContent=g==="pause"?"Paused":"Re:Green";for(const M of c){const _=M.dataset.do;M.hidden=g==="pause"?_==="play":["resume","home"].includes(_)}d(c.find(M=>!M.hidden))}s.onclick=()=>p("pause");for(const g of c)g.onpointerenter=g.onfocus=()=>d(g),g.onclick=()=>{switch(g.dataset.do){case"settings":o.showModal();break;case"play":case"resume":p("game");break;case"home":p("home");break}};return p("home"),i.inert=!0,{ready(){i.inert=!1},report(g){f.textContent=g},finish(){r.clear(),document.pointerLockElement&&document.exitPointerLock(),e(),a.showModal()},get active(){return h!=="game"||a.open},handle(g){var _;if(o.open||a.open)return!0;if(h==="game")return g.code!==Vt.pause||g.repeat?!1:(p("pause"),!0);g.code===Vt.pause&&h==="pause"&&p("game");const y=c.filter(v=>!v.hidden),M=y.findIndex(v=>v.classList.contains("chosen"));return["ArrowUp","ArrowDown","Enter","Space"].includes(g.code)&&(g.preventDefault(),g.code==="Enter"||g.code==="Space"?g.repeat||(_=y[M])==null||_.click():y[(M+(g.code==="ArrowDown"?1:-1)+y.length)%y.length].focus()),!0}}}const Ea={bottle:'<rect x="18" y="3" width="12" height="6" rx="2" fill="#67eec5"/><path fill="#b5ecff" d="M19 10h10v4l6 6v21q0 4-5 4H18q-5 0-5-4V20l6-6z"/><path fill="#439cca" d="M13 24h22v12H13z"/>',can:'<rect x="10" y="6" width="28" height="36" rx="5" fill="#e6ebda"/><path fill="#ed794e" d="M10 13h28v23H10z"/><circle cx="24" cy="24" r="7" fill="#ffdf8e"/>',bag:'<path fill="#99a6be" d="M15 5h18l-5 10Q55 43 30 44H18Q-7 43 20 15z"/><path stroke="#f8d986" stroke-width="4" d="M16 15h16"/><path stroke="#d2deef" stroke-width="4" fill="none" d="M19 23q-7 8-5 13"/>',bucket:'<path d="M10 22Q9 -8 36 11L39 22" fill="none" stroke="#dceeee" stroke-width="3"/><path fill="#79bce5" d="M5 18H43L37 42H11Z"/><ellipse cx="24" cy="18" rx="18" ry="5" fill="#158fc6" stroke="#c1f4ff" stroke-width="3"/>'};for(const[r,e]of Object.entries(ri))Ea[r]=`<path d="M3 34L9 23L20 12L31 15L45 32L32 40L13 39Z" fill="${e.color}" stroke="#f2c58b" stroke-width="2"/><path stroke="#ffda97" stroke-width="3" d="M14 28h5m8-6h4m-6 10h4"/>`;for(const[r,e]of Object.entries(vi))Ea[r]=`<rect x="8" y="4" width="32" height="40" rx="4" fill="#f6dfb3"/><path stroke="#659447" stroke-width="4" d="M9 10h30M24 23v15l8-7"/><circle cx="24" cy="22" r="10" fill="${e.color}"/><circle cx="24" cy="22" r="4" fill="#895533"/>`;function ta(r){if(!r)return"Empty slot";const{name:e,detail:t}=zn[r.type];return t?e+" · "+t:e}function Lb(r,e,t,n){const i=e<Mn.hotbar;r.draggable=!!t&&n,r.title=ta(t);const s=i?"Hotbar "+(e+1):"Backpack "+(e+1-Mn.hotbar);r.setAttribute("aria-label",s+" "+r.title),r.innerHTML=i?"<sup>"+(e+1)+"</sup>":"",t&&(r.innerHTML+='<svg viewBox="0 0 48 48">'+Ea[t.type]+"</svg>"),t!=null&&t.count&&(r.innerHTML+='<span class="qty">'+t.count+"</span>")}function Ub(r){const e=document.createElement("span");e.id="hotbarName",e.setAttribute("role","status"),e.hidden=!0,r.append(e);let t,n,i;function s(){if(e.hidden)return;const a=n.offsetLeft+n.offsetWidth/2,c=8-r.getBoundingClientRect().left+e.offsetWidth/2;e.style.left=Math.max(c,Math.min(a,r.clientWidth-c))+"px"}function o(){t==null||t.cancel(),e.hidden=!0,i=null}return window.addEventListener("resize",s),{hide:o,get item(){return i},show(a,c){o(),n=a,i=c,e.textContent=zn[i.type].name,e.hidden=!1,s(),t=e.animate([{opacity:1,offset:.85},{opacity:0}],2e3),t.onfinish=o}}}function Nb(r,e){const t=document.createElement("div");t.id="inventory",t.innerHTML=`
    <div id="pack" hidden>
      <div class="packTitle">Backpack <span id="coins"></span><button id="closePack" aria-label="Close backpack">×</button></div>
      <div id="grid"></div>
      <div id="details" aria-live="polite"></div>
    </div>
    <div id="bar"><button id="more" title="Backpack (${js(Vt.inventory)})" aria-label="Open backpack">...</button></div>
    <div id="actions" hidden></div>`,document.body.append(t);const n=_=>t.querySelector("#"+_),i=n("pack"),s=n("actions"),o=n("more");let a=null,c=null;const{items:f}=e;t.style.setProperty("--columns",Mn.columns);const h=f.map((_,v)=>{const S=document.createElement("button");return S.className="slot",v<Mn.hotbar?n("bar").insertBefore(S,o):n("grid").append(S),S.onclick=()=>{if(!ci.enabled||i.hidden)return g(v);const w=c;if(c=null,w!==null&&w!==v)return e.swap(w,v);w===null&&f[v]&&(c=v),g(v)},S.oncontextmenu=w=>{var B;if(w.preventDefault(),i.hidden)return;g(v);const E=f[v];if(!((B=zn[E==null?void 0:E.type])!=null&&B.recyclable))return;const D=document.createElement("button");D.textContent="Recycle (+"+Mn.recycleReward+" coin)",D.onclick=()=>{f[v]===E&&e.recycle(v)},s.replaceChildren(D),s.hidden=!1;const L=parseFloat(getComputedStyle(t).paddingLeft);s.style.left=Math.max(L,Math.min(w.clientX,innerWidth-s.offsetWidth-L))+"px",s.style.top=Math.max(L,Math.min(w.clientY,innerHeight-s.offsetHeight-L))+"px"},S.ondragstart=w=>{if(i.hidden||!f[v])return w.preventDefault();a=v,w.dataTransfer.setData("text/plain",String(v)),w.dataTransfer.effectAllowed="move",g(v)},S.ondragover=w=>{a!==null&&(w.preventDefault(),S.classList.add("target"))},S.ondragleave=()=>S.classList.remove("target"),S.ondragend=p,S.ondrop=w=>{w.preventDefault(),a!==null&&(e.swap(a,v),p())},S}),d=Ub(n("bar"));function p(){a=null,h.forEach(_=>_.classList.remove("target"))}function g(_,v=!0){var E,D;s.hidden=!0,e.select(_),h.forEach((L,B)=>L.classList.toggle("selected",B===_));const S=f[_];if(!i.hidden||!S||_>=Mn.hotbar?d.hide():v?d.show(h[_],S):S!==d.item&&d.hide(),ci.enabled&&!i.hidden){const L=n("details");if(L.textContent=c===null?"Tap an item to move it":ta(S)+" - Tap destination",(E=zn[S==null?void 0:S.type])!=null&&E.recyclable){const B=document.createElement("button");B.textContent="Recycle +"+Mn.recycleReward,B.onclick=()=>{c=null,e.recycle(_)},L.replaceChildren(ta(S)+" ",B)}return}const w=(D=zn[S==null?void 0:S.type])!=null&&D.recyclable?"Right-click to recycle":(S==null?void 0:S.type)==="bucket"?"One bucket waters one plant":"Select in hotbar to plant";n("details").textContent=S?ta(S)+" · "+w:"Drag items between slots"}function y(){const{coins:_,selected:v}=e;h.forEach((S,w)=>Lb(S,w,f[w],!i.hidden&&!ci.enabled)),n("coins").textContent=_+(_===1?" coin":" coins"),g(v,!1)}function M(){c=null,r.clear(),p(),i.hidden=!i.hidden,o.hidden=!i.hidden,document.body.classList.toggle("packing",!i.hidden),!i.hidden&&document.pointerLockElement&&document.exitPointerLock(),i.hidden&&e.selected>=Mn.hotbar&&e.select(0),y()}return o.onclick=n("closePack").onclick=M,document.addEventListener("pointerdown",_=>{s.contains(_.target)||(s.hidden=!0)}),e.subscribe(y),y(),{get open(){return!i.hidden},handle(_){if(_.code===Vt.inventory||_.code==="Escape"&&!i.hidden)return _.preventDefault(),_.repeat||(_.code==="Escape"&&!s.hidden?s.hidden=!0:M()),!0;const v=Number(_.code.replace("Digit",""));return!_.repeat&&v>=1&&v<=Mn.hotbar&&g(v-1),!i.hidden}}}const kl={Soil:[],Seed:[],Others:[]};for(const[r,e]of Object.entries(zn))e.category&&kl[e.category].push({id:r,...e});function Fb(r){const e=document.createElement("dialog");e.id="shop",e.setAttribute("aria-label","Shop"),e.innerHTML=`
    <div class="shopTop"><strong id="balance"></strong><button aria-label="Close shop">×</button></div>
    <h2>Garden Shop</h2><nav></nav><div id="products"></div><div id="receipt" role="status"></div>`,document.body.append(e);const t=s=>e.querySelector(s);t(".shopTop button").onclick=()=>e.close();function n(){t("#balance").textContent=r.coins+(r.coins===1?" coin":" coins")}function i(s){t("#receipt").textContent="";for(const o of t("nav").children)o.setAttribute("aria-pressed",o.textContent===s);t("#products").replaceChildren();for(const{id:o,name:a,effect:c,price:f}of kl[s]){const h=document.createElement("div");h.className="product",h.innerHTML=`<svg viewBox="0 0 48 48">${Ea[o]}</svg>
        <div><strong>${a}</strong><p>${c}</p></div>
        <span>${f} ${f===1?"coin":"coins"}</span><button>Buy</button>`;const d=h.querySelector("button");d.onclick=()=>{const p=r.buy(o);n(),t("#receipt").textContent=p||"Purchased "+a+" · "+r.quantity(o)+" owned"},t("#products").append(h)}}for(const s of Object.keys(kl)){const o=document.createElement("button");o.textContent=s,o.onclick=()=>i(s),t("nav").append(o)}return{get open(){return e.open},close(){e.close()},show(){n(),i("Soil"),e.showModal()}}}function Ob(){const r=document.querySelector("output"),e=document.querySelector("#count"),t=document.querySelector("#greenProgress"),n=document.querySelector("#planted"),i=document.querySelector("#collected"),{phases:s,perTask:o}=na;return t.max=s*2*o,{update({completed:a,planted:c,collected:f}){const h=Math.min(a+1,s);e.textContent="Phase "+h+"/"+s,n.textContent="Planted "+c+"/"+o,i.textContent="Rubbish "+f+"/"+o,n.classList.toggle("done",c===o),i.classList.toggle("done",f===o),t.value=(h-1)*2*o+c+f},showPrompt(a,c,f){let h="";!a.active&&!ci.enabled&&(c.near?h=js(Vt.shop)+" · Shop":f.nearby()&&(h=js(Vt.collect)+" · Pick up litter")),r.textContent!==h&&(r.textContent=h,r.classList.toggle("interaction",!!h)),r.hidden=!h}}}function Bb({garden:r,inventory:e,cleanup:t,player:n,view:i,keys:s,restoration:o}){return{reset(){s.clear(),e.reset(),r.reset(),t.restore(),o.restore(r.plots),n.reset(),i.reset()},snapshot(){return{map:"medvil",inventory:e.snapshot(),plots:r.snapshot(),restoration:o.snapshot(),lookAround:o.lookingAround,litter:t.snapshot(),...n.snapshot(),...i.snapshot()}},restore(a){e.restore(a.inventory),t.restore(a.litter),r.restore(a.plots,a.map!=="medvil"),o.restore(r.plots,a.restoration),a.lookAround&&o.lookAround(),a.map==="medvil"&&(n.restore(a),i.restore(a))}}}function kb({keys:r,shop:e,backpack:t,menus:n,garden:i,cleanup:s,player:o,reset:a}){window.onkeydown=c=>{!e.open&&!t.open&&n.handle(c)||e.handle(c,!i.active&&!t.open)||t.handle(c)||i.handle(c)||(r.add(c.code),c.code===Vt.jump&&c.preventDefault(),!c.repeat&&(c.code===Vt.perspective&&td(),c.code===Vt.reset&&a(),c.code===Vt.jump&&o.jump(),!i.active&&c.code===Vt.collect&&s.collect()))},window.onkeyup=c=>r.delete(c.code),window.onblur=()=>r.clear()}function zb(r,e,t){const n=new Lg;r.setAnimationLoop(()=>{const i=n.getDelta();e()||t(Math.min(.05,i),i)})}async function Vb(){const{renderer:r,camera:e,scene:t,lighting:n}=Wx(),i=await tb(t),[s,o]=await Promise.all([ib(t,i),cb(t,i)]),a=Fx(i.map,o),c=await ub(t,i,s.blocked),f=Ix(t,i,s.blocked),h=await gM(r,t,e,n,i.map,a,f.greenery),d=new Set,p=Ob(),g=hb(),y=Nb(d,g),M=Mb(Fb(g),d,c),_=db(o.pickups,c,g,()=>v.collect()),v=gp(p,f,_),S=r.domElement,w=xb(t,e,g,y,s.blocked,i,v),E=fb(S,e,c,i,w),D=Bb({garden:w,inventory:g,cleanup:_,player:c,view:E,keys:d,restoration:v});D.reset();const L=Db(d,()=>B(),D.reset,v.lookAround),B=await Ab(D.snapshot,D.restore,()=>!L.active,L.report);L.ready(),kb({keys:d,shop:M,backpack:y,menus:L,garden:w,cleanup:_,player:c,reset:D.reset});const k=()=>L.active||y.open||M.open,P=Ux({canvas:S,view:E,player:c,shop:M,cleanup:_,garden:w,paused:k});zb(r,()=>{const A=k();return A&&P.cancel(),A},(A,O)=>{s.tick(A),c.tick(A,d,E.yaw,P.axis,P.sprinting),P.update(),E.update(A),w.tick(O),p.showPrompt(w,M,_),h(O),v.pending&&(w.explore(),L.finish())})}Vb().catch(r=>{document.querySelector("output").textContent="Could not load game. See console.",console.error(r)});
