(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const s of i)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function t(i){const s={};return i.integrity&&(s.integrity=i.integrity),i.referrerPolicy&&(s.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?s.credentials="include":i.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(i){if(i.ep)return;i.ep=!0;const s=t(i);fetch(i.href,s)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Ol="180",op=0,Fu=1,ap=2,ch=1,lh=2,Ti=3,Ii=0,Pn=1,On=2,Zi=0,Xr=1,Ou=2,Bu=3,ku=4,cp=5,mr=100,lp=101,up=102,fp=103,hp=104,dp=200,pp=201,mp=202,gp=203,Nc=204,Fc=205,vp=206,_p=207,yp=208,xp=209,Mp=210,bp=211,Sp=212,Ep=213,Tp=214,Oc=0,Zo=1,Bc=2,Yr=3,kc=4,zc=5,Vc=6,Hc=7,Bl=0,wp=1,Ap=2,Ji=0,Rp=1,Cp=2,Pp=3,uh=4,Ip=5,Dp=6,Lp=7,zu="attached",Up="detached",fh=300,$r=301,Zr=302,Gc=303,Wc=304,oa=306,Qi=1e3,$i=1001,Jo=1002,Tn=1003,hh=1004,Ps=1005,hn=1006,Vo=1007,ti=1008,oi=1009,dh=1010,ph=1011,Os=1012,kl=1013,vr=1014,ni=1015,_r=1016,zl=1017,Vl=1018,Bs=1020,mh=35902,gh=35899,vh=1021,_h=1022,Bn=1023,ks=1026,zs=1027,aa=1028,Hl=1029,yh=1030,Gl=1031,Wl=1033,Ho=33776,Go=33777,Wo=33778,Xo=33779,Xc=35840,Kc=35841,jc=35842,qc=35843,Yc=36196,$c=37492,Zc=37496,Jc=37808,Qc=37809,el=37810,tl=37811,nl=37812,il=37813,rl=37814,sl=37815,ol=37816,al=37817,cl=37818,ll=37819,ul=37820,fl=37821,hl=36492,dl=36494,pl=36495,ml=36283,gl=36284,vl=36285,_l=36286,Np=2200,Fp=2201,Op=2202,Vs=2300,Hs=2301,Ya=2302,Vr=2400,Hr=2401,Qo=2402,Xl=2500,Bp=2501,kp=0,xh=1,yl=2,zp=3200,Vp=3201,Kl=0,Hp=1,qi="",fn="srgb",An="srgb-linear",ea="linear",Bt="srgb",Er=7680,Vu=519,Gp=512,Wp=513,Xp=514,Mh=515,Kp=516,jp=517,qp=518,Yp=519,xl=35044,$p=35048,Hu="300 es",pi=2e3,ta=2001;class yr{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const i=n[e];if(i!==void 0){const s=i.indexOf(t);s!==-1&&i.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const i=n.slice(0);for(let s=0,o=i.length;s<o;s++)i[s].call(this,e);e.target=null}}}const vn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Gu=1234567;const Ls=Math.PI/180,Jr=180/Math.PI;function ii(){const r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(vn[r&255]+vn[r>>8&255]+vn[r>>16&255]+vn[r>>24&255]+"-"+vn[e&255]+vn[e>>8&255]+"-"+vn[e>>16&15|64]+vn[e>>24&255]+"-"+vn[t&63|128]+vn[t>>8&255]+"-"+vn[t>>16&255]+vn[t>>24&255]+vn[n&255]+vn[n>>8&255]+vn[n>>16&255]+vn[n>>24&255]).toLowerCase()}function St(r,e,t){return Math.max(e,Math.min(t,r))}function jl(r,e){return(r%e+e)%e}function Zp(r,e,t,n,i){return n+(r-e)*(i-n)/(t-e)}function Jp(r,e,t){return r!==e?(t-r)/(e-r):0}function Us(r,e,t){return(1-t)*r+t*e}function Qp(r,e,t,n){return Us(r,e,1-Math.exp(-t*n))}function em(r,e=1){return e-Math.abs(jl(r,e*2)-e)}function tm(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*(3-2*r))}function nm(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*r*(r*(r*6-15)+10))}function im(r,e){return r+Math.floor(Math.random()*(e-r+1))}function rm(r,e){return r+Math.random()*(e-r)}function sm(r){return r*(.5-Math.random())}function om(r){r!==void 0&&(Gu=r);let e=Gu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function am(r){return r*Ls}function cm(r){return r*Jr}function lm(r){return(r&r-1)===0&&r!==0}function um(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function fm(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function hm(r,e,t,n,i){const s=Math.cos,o=Math.sin,a=s(t/2),c=o(t/2),f=s((e+n)/2),h=o((e+n)/2),d=s((e-n)/2),p=o((e-n)/2),v=s((n-e)/2),x=o((n-e)/2);switch(i){case"XYX":r.set(a*h,c*d,c*p,a*f);break;case"YZY":r.set(c*p,a*h,c*d,a*f);break;case"ZXZ":r.set(c*d,c*p,a*h,a*f);break;case"XZX":r.set(a*h,c*x,c*v,a*f);break;case"YXY":r.set(c*v,a*h,c*x,a*f);break;case"ZYZ":r.set(c*x,c*v,a*h,a*f);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Qn(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function Ft(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}const Yi={DEG2RAD:Ls,RAD2DEG:Jr,generateUUID:ii,clamp:St,euclideanModulo:jl,mapLinear:Zp,inverseLerp:Jp,lerp:Us,damp:Qp,pingpong:em,smoothstep:tm,smootherstep:nm,randInt:im,randFloat:rm,randFloatSpread:sm,seededRandom:om,degToRad:am,radToDeg:cm,isPowerOfTwo:lm,ceilPowerOfTwo:um,floorPowerOfTwo:fm,setQuaternionFromProperEuler:hm,normalize:Ft,denormalize:Qn};class ht{constructor(e=0,t=0){ht.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=St(this.x,e.x,t.x),this.y=St(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=St(this.x,e,t),this.y=St(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(St(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(St(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*i+e.x,this.y=s*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ri{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,o,a){let c=n[i+0],f=n[i+1],h=n[i+2],d=n[i+3];const p=s[o+0],v=s[o+1],x=s[o+2],b=s[o+3];if(a===0){e[t+0]=c,e[t+1]=f,e[t+2]=h,e[t+3]=d;return}if(a===1){e[t+0]=p,e[t+1]=v,e[t+2]=x,e[t+3]=b;return}if(d!==b||c!==p||f!==v||h!==x){let _=1-a;const g=c*p+f*v+h*x+d*b,T=g>=0?1:-1,A=1-g*g;if(A>Number.EPSILON){const D=Math.sqrt(A),F=Math.atan2(D,g*T);_=Math.sin(_*F)/D,a=Math.sin(a*F)/D}const E=a*T;if(c=c*_+p*E,f=f*_+v*E,h=h*_+x*E,d=d*_+b*E,_===1-a){const D=1/Math.sqrt(c*c+f*f+h*h+d*d);c*=D,f*=D,h*=D,d*=D}}e[t]=c,e[t+1]=f,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,i,s,o){const a=n[i],c=n[i+1],f=n[i+2],h=n[i+3],d=s[o],p=s[o+1],v=s[o+2],x=s[o+3];return e[t]=a*x+h*d+c*v-f*p,e[t+1]=c*x+h*p+f*d-a*v,e[t+2]=f*x+h*v+a*p-c*d,e[t+3]=h*x-a*d-c*p-f*v,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,i=e._y,s=e._z,o=e._order,a=Math.cos,c=Math.sin,f=a(n/2),h=a(i/2),d=a(s/2),p=c(n/2),v=c(i/2),x=c(s/2);switch(o){case"XYZ":this._x=p*h*d+f*v*x,this._y=f*v*d-p*h*x,this._z=f*h*x+p*v*d,this._w=f*h*d-p*v*x;break;case"YXZ":this._x=p*h*d+f*v*x,this._y=f*v*d-p*h*x,this._z=f*h*x-p*v*d,this._w=f*h*d+p*v*x;break;case"ZXY":this._x=p*h*d-f*v*x,this._y=f*v*d+p*h*x,this._z=f*h*x+p*v*d,this._w=f*h*d-p*v*x;break;case"ZYX":this._x=p*h*d-f*v*x,this._y=f*v*d+p*h*x,this._z=f*h*x-p*v*d,this._w=f*h*d+p*v*x;break;case"YZX":this._x=p*h*d+f*v*x,this._y=f*v*d+p*h*x,this._z=f*h*x-p*v*d,this._w=f*h*d-p*v*x;break;case"XZY":this._x=p*h*d-f*v*x,this._y=f*v*d-p*h*x,this._z=f*h*x+p*v*d,this._w=f*h*d+p*v*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],i=t[4],s=t[8],o=t[1],a=t[5],c=t[9],f=t[2],h=t[6],d=t[10],p=n+a+d;if(p>0){const v=.5/Math.sqrt(p+1);this._w=.25/v,this._x=(h-c)*v,this._y=(s-f)*v,this._z=(o-i)*v}else if(n>a&&n>d){const v=2*Math.sqrt(1+n-a-d);this._w=(h-c)/v,this._x=.25*v,this._y=(i+o)/v,this._z=(s+f)/v}else if(a>d){const v=2*Math.sqrt(1+a-n-d);this._w=(s-f)/v,this._x=(i+o)/v,this._y=.25*v,this._z=(c+h)/v}else{const v=2*Math.sqrt(1+d-n-a);this._w=(o-i)/v,this._x=(s+f)/v,this._y=(c+h)/v,this._z=.25*v}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(St(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,i=e._y,s=e._z,o=e._w,a=t._x,c=t._y,f=t._z,h=t._w;return this._x=n*h+o*a+i*f-s*c,this._y=i*h+o*c+s*a-n*f,this._z=s*h+o*f+n*c-i*a,this._w=o*h-n*a-i*c-s*f,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,i=this._y,s=this._z,o=this._w;let a=o*e._w+n*e._x+i*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=s,this;const c=1-a*a;if(c<=Number.EPSILON){const v=1-t;return this._w=v*o+t*this._w,this._x=v*n+t*this._x,this._y=v*i+t*this._y,this._z=v*s+t*this._z,this.normalize(),this}const f=Math.sqrt(c),h=Math.atan2(f,a),d=Math.sin((1-t)*h)/f,p=Math.sin(t*h)/f;return this._w=o*d+this._w*p,this._x=n*d+this._x*p,this._y=i*d+this._y*p,this._z=s*d+this._z*p,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class H{constructor(e=0,t=0,n=0){H.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Wu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Wu.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,i=this.z,s=e.x,o=e.y,a=e.z,c=e.w,f=2*(o*i-a*n),h=2*(a*t-s*i),d=2*(s*n-o*t);return this.x=t+c*f+o*d-a*h,this.y=n+c*h+a*f-s*d,this.z=i+c*d+s*h-o*f,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=St(this.x,e.x,t.x),this.y=St(this.y,e.y,t.y),this.z=St(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=St(this.x,e,t),this.y=St(this.y,e,t),this.z=St(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(St(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,i=e.y,s=e.z,o=t.x,a=t.y,c=t.z;return this.x=i*c-s*a,this.y=s*o-n*c,this.z=n*a-i*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return $a.copy(this).projectOnVector(e),this.sub($a)}reflect(e){return this.sub($a.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(St(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const $a=new H,Wu=new ri;class vt{constructor(e,t,n,i,s,o,a,c,f){vt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,o,a,c,f)}set(e,t,n,i,s,o,a,c,f){const h=this.elements;return h[0]=e,h[1]=i,h[2]=a,h[3]=t,h[4]=s,h[5]=c,h[6]=n,h[7]=o,h[8]=f,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,s=this.elements,o=n[0],a=n[3],c=n[6],f=n[1],h=n[4],d=n[7],p=n[2],v=n[5],x=n[8],b=i[0],_=i[3],g=i[6],T=i[1],A=i[4],E=i[7],D=i[2],F=i[5],O=i[8];return s[0]=o*b+a*T+c*D,s[3]=o*_+a*A+c*F,s[6]=o*g+a*E+c*O,s[1]=f*b+h*T+d*D,s[4]=f*_+h*A+d*F,s[7]=f*g+h*E+d*O,s[2]=p*b+v*T+x*D,s[5]=p*_+v*A+x*F,s[8]=p*g+v*E+x*O,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],c=e[6],f=e[7],h=e[8];return t*o*h-t*a*f-n*s*h+n*a*c+i*s*f-i*o*c}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],c=e[6],f=e[7],h=e[8],d=h*o-a*f,p=a*c-h*s,v=f*s-o*c,x=t*d+n*p+i*v;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);const b=1/x;return e[0]=d*b,e[1]=(i*f-h*n)*b,e[2]=(a*n-i*o)*b,e[3]=p*b,e[4]=(h*t-i*c)*b,e[5]=(i*s-a*t)*b,e[6]=v*b,e[7]=(n*c-f*t)*b,e[8]=(o*t-n*s)*b,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,o,a){const c=Math.cos(s),f=Math.sin(s);return this.set(n*c,n*f,-n*(c*o+f*a)+o+e,-i*f,i*c,-i*(-f*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Za.makeScale(e,t)),this}rotate(e){return this.premultiply(Za.makeRotation(-e)),this}translate(e,t){return this.premultiply(Za.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Za=new vt;function bh(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function Gs(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function dm(){const r=Gs("canvas");return r.style.display="block",r}const Xu={};function Ws(r){r in Xu||(Xu[r]=!0,console.warn(r))}function pm(r,e,t){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(e,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}const Ku=new vt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ju=new vt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function mm(){const r={enabled:!0,workingColorSpace:An,spaces:{},convert:function(i,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===Bt&&(i.r=Pi(i.r),i.g=Pi(i.g),i.b=Pi(i.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Bt&&(i.r=Kr(i.r),i.g=Kr(i.g),i.b=Kr(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===qi?ea:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,o){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,s){return Ws("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),r.workingToColorSpace(i,s)},toWorkingColorSpace:function(i,s){return Ws("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),r.colorSpaceToWorking(i,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[An]:{primaries:e,whitePoint:n,transfer:ea,toXYZ:Ku,fromXYZ:ju,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:fn},outputColorSpaceConfig:{drawingBufferColorSpace:fn}},[fn]:{primaries:e,whitePoint:n,transfer:Bt,toXYZ:Ku,fromXYZ:ju,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:fn}}}),r}const It=mm();function Pi(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function Kr(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}let Tr;class gm{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Tr===void 0&&(Tr=Gs("canvas")),Tr.width=e.width,Tr.height=e.height;const i=Tr.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=Tr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Gs("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let o=0;o<s.length;o++)s[o]=Pi(s[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Pi(t[n]/255)*255):t[n]=Pi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let vm=0;class ql{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:vm++}),this.uuid=ii(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?s.push(Ja(i[o].image)):s.push(Ja(i[o]))}else s=Ja(i);n.url=s}return t||(e.images[this.uuid]=n),n}}function Ja(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?gm.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let _m=0;const Qa=new H;class cn extends yr{constructor(e=cn.DEFAULT_IMAGE,t=cn.DEFAULT_MAPPING,n=$i,i=$i,s=hn,o=ti,a=Bn,c=oi,f=cn.DEFAULT_ANISOTROPY,h=qi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:_m++}),this.uuid=ii(),this.name="",this.source=new ql(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=o,this.anisotropy=f,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ht(0,0),this.repeat=new ht(1,1),this.center=new ht(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new vt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Qa).x}get height(){return this.source.getSize(Qa).y}get depth(){return this.source.getSize(Qa).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==fh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Qi:e.x=e.x-Math.floor(e.x);break;case $i:e.x=e.x<0?0:1;break;case Jo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Qi:e.y=e.y-Math.floor(e.y);break;case $i:e.y=e.y<0?0:1;break;case Jo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}cn.DEFAULT_IMAGE=null;cn.DEFAULT_MAPPING=fh;cn.DEFAULT_ANISOTROPY=1;class Dt{constructor(e=0,t=0,n=0,i=1){Dt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,s;const c=e.elements,f=c[0],h=c[4],d=c[8],p=c[1],v=c[5],x=c[9],b=c[2],_=c[6],g=c[10];if(Math.abs(h-p)<.01&&Math.abs(d-b)<.01&&Math.abs(x-_)<.01){if(Math.abs(h+p)<.1&&Math.abs(d+b)<.1&&Math.abs(x+_)<.1&&Math.abs(f+v+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const A=(f+1)/2,E=(v+1)/2,D=(g+1)/2,F=(h+p)/4,O=(d+b)/4,z=(x+_)/4;return A>E&&A>D?A<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(A),i=F/n,s=O/n):E>D?E<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(E),n=F/i,s=z/i):D<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(D),n=O/s,i=z/s),this.set(n,i,s,t),this}let T=Math.sqrt((_-x)*(_-x)+(d-b)*(d-b)+(p-h)*(p-h));return Math.abs(T)<.001&&(T=1),this.x=(_-x)/T,this.y=(d-b)/T,this.z=(p-h)/T,this.w=Math.acos((f+v+g-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=St(this.x,e.x,t.x),this.y=St(this.y,e.y,t.y),this.z=St(this.z,e.z,t.z),this.w=St(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=St(this.x,e,t),this.y=St(this.y,e,t),this.z=St(this.z,e,t),this.w=St(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(St(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class ym extends yr{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:hn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Dt(0,0,e,t),this.scissorTest=!1,this.viewport=new Dt(0,0,e,t);const i={width:e,height:t,depth:n.depth},s=new cn(i);this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){const t={minFilter:hn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const i=Object.assign({},e.textures[t].image);this.textures[t].source=new ql(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ai extends ym{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Sh extends cn{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Tn,this.minFilter=Tn,this.wrapR=$i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Yl extends cn{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Tn,this.minFilter=Tn,this.wrapR=$i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class In{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint($n.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint($n.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=$n.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,$n):$n.fromBufferAttribute(s,o),$n.applyMatrix4(e.matrixWorld),this.expandByPoint($n);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),po.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),po.copy(n.boundingBox)),po.applyMatrix4(e.matrixWorld),this.union(po)}const i=e.children;for(let s=0,o=i.length;s<o;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,$n),$n.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ms),mo.subVectors(this.max,Ms),wr.subVectors(e.a,Ms),Ar.subVectors(e.b,Ms),Rr.subVectors(e.c,Ms),zi.subVectors(Ar,wr),Vi.subVectors(Rr,Ar),ar.subVectors(wr,Rr);let t=[0,-zi.z,zi.y,0,-Vi.z,Vi.y,0,-ar.z,ar.y,zi.z,0,-zi.x,Vi.z,0,-Vi.x,ar.z,0,-ar.x,-zi.y,zi.x,0,-Vi.y,Vi.x,0,-ar.y,ar.x,0];return!ec(t,wr,Ar,Rr,mo)||(t=[1,0,0,0,1,0,0,0,1],!ec(t,wr,Ar,Rr,mo))?!1:(go.crossVectors(zi,Vi),t=[go.x,go.y,go.z],ec(t,wr,Ar,Rr,mo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,$n).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize($n).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(yi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),yi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),yi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),yi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),yi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),yi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),yi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),yi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(yi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const yi=[new H,new H,new H,new H,new H,new H,new H,new H],$n=new H,po=new In,wr=new H,Ar=new H,Rr=new H,zi=new H,Vi=new H,ar=new H,Ms=new H,mo=new H,go=new H,cr=new H;function ec(r,e,t,n,i){for(let s=0,o=r.length-3;s<=o;s+=3){cr.fromArray(r,s);const a=i.x*Math.abs(cr.x)+i.y*Math.abs(cr.y)+i.z*Math.abs(cr.z),c=e.dot(cr),f=t.dot(cr),h=n.dot(cr);if(Math.max(-Math.max(c,f,h),Math.min(c,f,h))>a)return!1}return!0}const xm=new In,bs=new H,tc=new H;class li{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):xm.setFromPoints(e).getCenter(n);let i=0;for(let s=0,o=e.length;s<o;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;bs.subVectors(e,this.center);const t=bs.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(bs,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(tc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(bs.copy(e.center).add(tc)),this.expandByPoint(bs.copy(e.center).sub(tc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const xi=new H,nc=new H,vo=new H,Hi=new H,ic=new H,_o=new H,rc=new H;class Xs{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,xi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=xi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(xi.copy(this.origin).addScaledVector(this.direction,t),xi.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){nc.copy(e).add(t).multiplyScalar(.5),vo.copy(t).sub(e).normalize(),Hi.copy(this.origin).sub(nc);const s=e.distanceTo(t)*.5,o=-this.direction.dot(vo),a=Hi.dot(this.direction),c=-Hi.dot(vo),f=Hi.lengthSq(),h=Math.abs(1-o*o);let d,p,v,x;if(h>0)if(d=o*c-a,p=o*a-c,x=s*h,d>=0)if(p>=-x)if(p<=x){const b=1/h;d*=b,p*=b,v=d*(d+o*p+2*a)+p*(o*d+p+2*c)+f}else p=s,d=Math.max(0,-(o*p+a)),v=-d*d+p*(p+2*c)+f;else p=-s,d=Math.max(0,-(o*p+a)),v=-d*d+p*(p+2*c)+f;else p<=-x?(d=Math.max(0,-(-o*s+a)),p=d>0?-s:Math.min(Math.max(-s,-c),s),v=-d*d+p*(p+2*c)+f):p<=x?(d=0,p=Math.min(Math.max(-s,-c),s),v=p*(p+2*c)+f):(d=Math.max(0,-(o*s+a)),p=d>0?s:Math.min(Math.max(-s,-c),s),v=-d*d+p*(p+2*c)+f);else p=o>0?-s:s,d=Math.max(0,-(o*p+a)),v=-d*d+p*(p+2*c)+f;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(nc).addScaledVector(vo,p),v}intersectSphere(e,t){xi.subVectors(e.center,this.origin);const n=xi.dot(this.direction),i=xi.dot(xi)-n*n,s=e.radius*e.radius;if(i>s)return null;const o=Math.sqrt(s-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,s,o,a,c;const f=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,p=this.origin;return f>=0?(n=(e.min.x-p.x)*f,i=(e.max.x-p.x)*f):(n=(e.max.x-p.x)*f,i=(e.min.x-p.x)*f),h>=0?(s=(e.min.y-p.y)*h,o=(e.max.y-p.y)*h):(s=(e.max.y-p.y)*h,o=(e.min.y-p.y)*h),n>o||s>i||((s>n||isNaN(n))&&(n=s),(o<i||isNaN(i))&&(i=o),d>=0?(a=(e.min.z-p.z)*d,c=(e.max.z-p.z)*d):(a=(e.max.z-p.z)*d,c=(e.min.z-p.z)*d),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,xi)!==null}intersectTriangle(e,t,n,i,s){ic.subVectors(t,e),_o.subVectors(n,e),rc.crossVectors(ic,_o);let o=this.direction.dot(rc),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Hi.subVectors(this.origin,e);const c=a*this.direction.dot(_o.crossVectors(Hi,_o));if(c<0)return null;const f=a*this.direction.dot(ic.cross(Hi));if(f<0||c+f>o)return null;const h=-a*Hi.dot(rc);return h<0?null:this.at(h/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class dt{constructor(e,t,n,i,s,o,a,c,f,h,d,p,v,x,b,_){dt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,o,a,c,f,h,d,p,v,x,b,_)}set(e,t,n,i,s,o,a,c,f,h,d,p,v,x,b,_){const g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=i,g[1]=s,g[5]=o,g[9]=a,g[13]=c,g[2]=f,g[6]=h,g[10]=d,g[14]=p,g[3]=v,g[7]=x,g[11]=b,g[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new dt().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,i=1/Cr.setFromMatrixColumn(e,0).length(),s=1/Cr.setFromMatrixColumn(e,1).length(),o=1/Cr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,i=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),f=Math.sin(i),h=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){const p=o*h,v=o*d,x=a*h,b=a*d;t[0]=c*h,t[4]=-c*d,t[8]=f,t[1]=v+x*f,t[5]=p-b*f,t[9]=-a*c,t[2]=b-p*f,t[6]=x+v*f,t[10]=o*c}else if(e.order==="YXZ"){const p=c*h,v=c*d,x=f*h,b=f*d;t[0]=p+b*a,t[4]=x*a-v,t[8]=o*f,t[1]=o*d,t[5]=o*h,t[9]=-a,t[2]=v*a-x,t[6]=b+p*a,t[10]=o*c}else if(e.order==="ZXY"){const p=c*h,v=c*d,x=f*h,b=f*d;t[0]=p-b*a,t[4]=-o*d,t[8]=x+v*a,t[1]=v+x*a,t[5]=o*h,t[9]=b-p*a,t[2]=-o*f,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){const p=o*h,v=o*d,x=a*h,b=a*d;t[0]=c*h,t[4]=x*f-v,t[8]=p*f+b,t[1]=c*d,t[5]=b*f+p,t[9]=v*f-x,t[2]=-f,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){const p=o*c,v=o*f,x=a*c,b=a*f;t[0]=c*h,t[4]=b-p*d,t[8]=x*d+v,t[1]=d,t[5]=o*h,t[9]=-a*h,t[2]=-f*h,t[6]=v*d+x,t[10]=p-b*d}else if(e.order==="XZY"){const p=o*c,v=o*f,x=a*c,b=a*f;t[0]=c*h,t[4]=-d,t[8]=f*h,t[1]=p*d+b,t[5]=o*h,t[9]=v*d-x,t[2]=x*d-v,t[6]=a*h,t[10]=b*d+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Mm,e,bm)}lookAt(e,t,n){const i=this.elements;return Nn.subVectors(e,t),Nn.lengthSq()===0&&(Nn.z=1),Nn.normalize(),Gi.crossVectors(n,Nn),Gi.lengthSq()===0&&(Math.abs(n.z)===1?Nn.x+=1e-4:Nn.z+=1e-4,Nn.normalize(),Gi.crossVectors(n,Nn)),Gi.normalize(),yo.crossVectors(Nn,Gi),i[0]=Gi.x,i[4]=yo.x,i[8]=Nn.x,i[1]=Gi.y,i[5]=yo.y,i[9]=Nn.y,i[2]=Gi.z,i[6]=yo.z,i[10]=Nn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,s=this.elements,o=n[0],a=n[4],c=n[8],f=n[12],h=n[1],d=n[5],p=n[9],v=n[13],x=n[2],b=n[6],_=n[10],g=n[14],T=n[3],A=n[7],E=n[11],D=n[15],F=i[0],O=i[4],z=i[8],P=i[12],w=i[1],B=i[5],X=i[9],J=i[13],ne=i[2],ae=i[6],se=i[10],Me=i[14],ie=i[3],we=i[7],Ne=i[11],Qe=i[15];return s[0]=o*F+a*w+c*ne+f*ie,s[4]=o*O+a*B+c*ae+f*we,s[8]=o*z+a*X+c*se+f*Ne,s[12]=o*P+a*J+c*Me+f*Qe,s[1]=h*F+d*w+p*ne+v*ie,s[5]=h*O+d*B+p*ae+v*we,s[9]=h*z+d*X+p*se+v*Ne,s[13]=h*P+d*J+p*Me+v*Qe,s[2]=x*F+b*w+_*ne+g*ie,s[6]=x*O+b*B+_*ae+g*we,s[10]=x*z+b*X+_*se+g*Ne,s[14]=x*P+b*J+_*Me+g*Qe,s[3]=T*F+A*w+E*ne+D*ie,s[7]=T*O+A*B+E*ae+D*we,s[11]=T*z+A*X+E*se+D*Ne,s[15]=T*P+A*J+E*Me+D*Qe,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],o=e[1],a=e[5],c=e[9],f=e[13],h=e[2],d=e[6],p=e[10],v=e[14],x=e[3],b=e[7],_=e[11],g=e[15];return x*(+s*c*d-i*f*d-s*a*p+n*f*p+i*a*v-n*c*v)+b*(+t*c*v-t*f*p+s*o*p-i*o*v+i*f*h-s*c*h)+_*(+t*f*d-t*a*v-s*o*d+n*o*v+s*a*h-n*f*h)+g*(-i*a*h-t*c*d+t*a*p+i*o*d-n*o*p+n*c*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],c=e[6],f=e[7],h=e[8],d=e[9],p=e[10],v=e[11],x=e[12],b=e[13],_=e[14],g=e[15],T=d*_*f-b*p*f+b*c*v-a*_*v-d*c*g+a*p*g,A=x*p*f-h*_*f-x*c*v+o*_*v+h*c*g-o*p*g,E=h*b*f-x*d*f+x*a*v-o*b*v-h*a*g+o*d*g,D=x*d*c-h*b*c-x*a*p+o*b*p+h*a*_-o*d*_,F=t*T+n*A+i*E+s*D;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const O=1/F;return e[0]=T*O,e[1]=(b*p*s-d*_*s-b*i*v+n*_*v+d*i*g-n*p*g)*O,e[2]=(a*_*s-b*c*s+b*i*f-n*_*f-a*i*g+n*c*g)*O,e[3]=(d*c*s-a*p*s-d*i*f+n*p*f+a*i*v-n*c*v)*O,e[4]=A*O,e[5]=(h*_*s-x*p*s+x*i*v-t*_*v-h*i*g+t*p*g)*O,e[6]=(x*c*s-o*_*s-x*i*f+t*_*f+o*i*g-t*c*g)*O,e[7]=(o*p*s-h*c*s+h*i*f-t*p*f-o*i*v+t*c*v)*O,e[8]=E*O,e[9]=(x*d*s-h*b*s-x*n*v+t*b*v+h*n*g-t*d*g)*O,e[10]=(o*b*s-x*a*s+x*n*f-t*b*f-o*n*g+t*a*g)*O,e[11]=(h*a*s-o*d*s-h*n*f+t*d*f+o*n*v-t*a*v)*O,e[12]=D*O,e[13]=(h*b*i-x*d*i+x*n*p-t*b*p-h*n*_+t*d*_)*O,e[14]=(x*a*i-o*b*i-x*n*c+t*b*c+o*n*_-t*a*_)*O,e[15]=(o*d*i-h*a*i+h*n*c-t*d*c-o*n*p+t*a*p)*O,this}scale(e){const t=this.elements,n=e.x,i=e.y,s=e.z;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),i=Math.sin(t),s=1-n,o=e.x,a=e.y,c=e.z,f=s*o,h=s*a;return this.set(f*o+n,f*a-i*c,f*c+i*a,0,f*a+i*c,h*a+n,h*c-i*o,0,f*c-i*a,h*c+i*o,s*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,o){return this.set(1,n,s,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){const i=this.elements,s=t._x,o=t._y,a=t._z,c=t._w,f=s+s,h=o+o,d=a+a,p=s*f,v=s*h,x=s*d,b=o*h,_=o*d,g=a*d,T=c*f,A=c*h,E=c*d,D=n.x,F=n.y,O=n.z;return i[0]=(1-(b+g))*D,i[1]=(v+E)*D,i[2]=(x-A)*D,i[3]=0,i[4]=(v-E)*F,i[5]=(1-(p+g))*F,i[6]=(_+T)*F,i[7]=0,i[8]=(x+A)*O,i[9]=(_-T)*O,i[10]=(1-(p+b))*O,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){const i=this.elements;let s=Cr.set(i[0],i[1],i[2]).length();const o=Cr.set(i[4],i[5],i[6]).length(),a=Cr.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),e.x=i[12],e.y=i[13],e.z=i[14],Zn.copy(this);const f=1/s,h=1/o,d=1/a;return Zn.elements[0]*=f,Zn.elements[1]*=f,Zn.elements[2]*=f,Zn.elements[4]*=h,Zn.elements[5]*=h,Zn.elements[6]*=h,Zn.elements[8]*=d,Zn.elements[9]*=d,Zn.elements[10]*=d,t.setFromRotationMatrix(Zn),n.x=s,n.y=o,n.z=a,this}makePerspective(e,t,n,i,s,o,a=pi,c=!1){const f=this.elements,h=2*s/(t-e),d=2*s/(n-i),p=(t+e)/(t-e),v=(n+i)/(n-i);let x,b;if(c)x=s/(o-s),b=o*s/(o-s);else if(a===pi)x=-(o+s)/(o-s),b=-2*o*s/(o-s);else if(a===ta)x=-o/(o-s),b=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return f[0]=h,f[4]=0,f[8]=p,f[12]=0,f[1]=0,f[5]=d,f[9]=v,f[13]=0,f[2]=0,f[6]=0,f[10]=x,f[14]=b,f[3]=0,f[7]=0,f[11]=-1,f[15]=0,this}makeOrthographic(e,t,n,i,s,o,a=pi,c=!1){const f=this.elements,h=2/(t-e),d=2/(n-i),p=-(t+e)/(t-e),v=-(n+i)/(n-i);let x,b;if(c)x=1/(o-s),b=o/(o-s);else if(a===pi)x=-2/(o-s),b=-(o+s)/(o-s);else if(a===ta)x=-1/(o-s),b=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return f[0]=h,f[4]=0,f[8]=0,f[12]=p,f[1]=0,f[5]=d,f[9]=0,f[13]=v,f[2]=0,f[6]=0,f[10]=x,f[14]=b,f[3]=0,f[7]=0,f[11]=0,f[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Cr=new H,Zn=new dt,Mm=new H(0,0,0),bm=new H(1,1,1),Gi=new H,yo=new H,Nn=new H,qu=new dt,Yu=new ri;class ci{constructor(e=0,t=0,n=0,i=ci.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const i=e.elements,s=i[0],o=i[4],a=i[8],c=i[1],f=i[5],h=i[9],d=i[2],p=i[6],v=i[10];switch(t){case"XYZ":this._y=Math.asin(St(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,v),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(p,f),this._z=0);break;case"YXZ":this._x=Math.asin(-St(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,v),this._z=Math.atan2(c,f)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(St(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-d,v),this._z=Math.atan2(-o,f)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-St(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(p,v),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,f));break;case"YZX":this._z=Math.asin(St(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,f),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(a,v));break;case"XZY":this._z=Math.asin(-St(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,f),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,v),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return qu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(qu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Yu.setFromEuler(this),this.setFromQuaternion(Yu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ci.DEFAULT_ORDER="XYZ";class $l{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Sm=0;const $u=new H,Pr=new ri,Mi=new dt,xo=new H,Ss=new H,Em=new H,Tm=new ri,Zu=new H(1,0,0),Ju=new H(0,1,0),Qu=new H(0,0,1),ef={type:"added"},wm={type:"removed"},Ir={type:"childadded",child:null},sc={type:"childremoved",child:null};class Yt extends yr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Sm++}),this.uuid=ii(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Yt.DEFAULT_UP.clone();const e=new H,t=new ci,n=new ri,i=new H(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new dt},normalMatrix:{value:new vt}}),this.matrix=new dt,this.matrixWorld=new dt,this.matrixAutoUpdate=Yt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Yt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new $l,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Pr.setFromAxisAngle(e,t),this.quaternion.multiply(Pr),this}rotateOnWorldAxis(e,t){return Pr.setFromAxisAngle(e,t),this.quaternion.premultiply(Pr),this}rotateX(e){return this.rotateOnAxis(Zu,e)}rotateY(e){return this.rotateOnAxis(Ju,e)}rotateZ(e){return this.rotateOnAxis(Qu,e)}translateOnAxis(e,t){return $u.copy(e).applyQuaternion(this.quaternion),this.position.add($u.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Zu,e)}translateY(e){return this.translateOnAxis(Ju,e)}translateZ(e){return this.translateOnAxis(Qu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Mi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?xo.copy(e):xo.set(e,t,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Ss.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Mi.lookAt(Ss,xo,this.up):Mi.lookAt(xo,Ss,this.up),this.quaternion.setFromRotationMatrix(Mi),i&&(Mi.extractRotation(i.matrixWorld),Pr.setFromRotationMatrix(Mi),this.quaternion.premultiply(Pr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ef),Ir.child=e,this.dispatchEvent(Ir),Ir.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(wm),sc.child=e,this.dispatchEvent(sc),sc.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Mi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Mi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Mi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ef),Ir.child=e,this.dispatchEvent(Ir),Ir.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ss,e,Em),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ss,Tm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let f=0,h=c.length;f<h;f++){const d=c[f];s(e.shapes,d)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,f=this.material.length;c<f;c++)a.push(s(e.materials,this.material[c]));i.material=a}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];i.animations.push(s(e.animations,c))}}if(t){const a=o(e.geometries),c=o(e.materials),f=o(e.textures),h=o(e.images),d=o(e.shapes),p=o(e.skeletons),v=o(e.animations),x=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),f.length>0&&(n.textures=f),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),p.length>0&&(n.skeletons=p),v.length>0&&(n.animations=v),x.length>0&&(n.nodes=x)}return n.object=i,n;function o(a){const c=[];for(const f in a){const h=a[f];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const i=e.children[n];this.add(i.clone())}return this}}Yt.DEFAULT_UP=new H(0,1,0);Yt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Yt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Jn=new H,bi=new H,oc=new H,Si=new H,Dr=new H,Lr=new H,tf=new H,ac=new H,cc=new H,lc=new H,uc=new Dt,fc=new Dt,hc=new Dt;class ei{constructor(e=new H,t=new H,n=new H){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Jn.subVectors(e,t),i.cross(Jn);const s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,t,n,i,s){Jn.subVectors(i,t),bi.subVectors(n,t),oc.subVectors(e,t);const o=Jn.dot(Jn),a=Jn.dot(bi),c=Jn.dot(oc),f=bi.dot(bi),h=bi.dot(oc),d=o*f-a*a;if(d===0)return s.set(0,0,0),null;const p=1/d,v=(f*c-a*h)*p,x=(o*h-a*c)*p;return s.set(1-v-x,x,v)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Si)===null?!1:Si.x>=0&&Si.y>=0&&Si.x+Si.y<=1}static getInterpolation(e,t,n,i,s,o,a,c){return this.getBarycoord(e,t,n,i,Si)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Si.x),c.addScaledVector(o,Si.y),c.addScaledVector(a,Si.z),c)}static getInterpolatedAttribute(e,t,n,i,s,o){return uc.setScalar(0),fc.setScalar(0),hc.setScalar(0),uc.fromBufferAttribute(e,t),fc.fromBufferAttribute(e,n),hc.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(uc,s.x),o.addScaledVector(fc,s.y),o.addScaledVector(hc,s.z),o}static isFrontFacing(e,t,n,i){return Jn.subVectors(n,t),bi.subVectors(e,t),Jn.cross(bi).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Jn.subVectors(this.c,this.b),bi.subVectors(this.a,this.b),Jn.cross(bi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return ei.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return ei.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return ei.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return ei.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return ei.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,i=this.b,s=this.c;let o,a;Dr.subVectors(i,n),Lr.subVectors(s,n),ac.subVectors(e,n);const c=Dr.dot(ac),f=Lr.dot(ac);if(c<=0&&f<=0)return t.copy(n);cc.subVectors(e,i);const h=Dr.dot(cc),d=Lr.dot(cc);if(h>=0&&d<=h)return t.copy(i);const p=c*d-h*f;if(p<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(n).addScaledVector(Dr,o);lc.subVectors(e,s);const v=Dr.dot(lc),x=Lr.dot(lc);if(x>=0&&v<=x)return t.copy(s);const b=v*f-c*x;if(b<=0&&f>=0&&x<=0)return a=f/(f-x),t.copy(n).addScaledVector(Lr,a);const _=h*x-v*d;if(_<=0&&d-h>=0&&v-x>=0)return tf.subVectors(s,i),a=(d-h)/(d-h+(v-x)),t.copy(i).addScaledVector(tf,a);const g=1/(_+b+p);return o=b*g,a=p*g,t.copy(n).addScaledVector(Dr,o).addScaledVector(Lr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Eh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Wi={h:0,s:0,l:0},Mo={h:0,s:0,l:0};function dc(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+(e-r)*6*t:t<1/2?e:t<2/3?r+(e-r)*6*(2/3-t):r}class ct{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=fn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,It.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=It.workingColorSpace){return this.r=e,this.g=t,this.b=n,It.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=It.workingColorSpace){if(e=jl(e,1),t=St(t,0,1),n=St(n,0,1),t===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=dc(o,s,e+1/3),this.g=dc(o,s,e),this.b=dc(o,s,e-1/3)}return It.colorSpaceToWorking(this,i),this}setStyle(e,t=fn){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=i[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=fn){const n=Eh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Pi(e.r),this.g=Pi(e.g),this.b=Pi(e.b),this}copyLinearToSRGB(e){return this.r=Kr(e.r),this.g=Kr(e.g),this.b=Kr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=fn){return It.workingToColorSpace(_n.copy(this),e),Math.round(St(_n.r*255,0,255))*65536+Math.round(St(_n.g*255,0,255))*256+Math.round(St(_n.b*255,0,255))}getHexString(e=fn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=It.workingColorSpace){It.workingToColorSpace(_n.copy(this),t);const n=_n.r,i=_n.g,s=_n.b,o=Math.max(n,i,s),a=Math.min(n,i,s);let c,f;const h=(a+o)/2;if(a===o)c=0,f=0;else{const d=o-a;switch(f=h<=.5?d/(o+a):d/(2-o-a),o){case n:c=(i-s)/d+(i<s?6:0);break;case i:c=(s-n)/d+2;break;case s:c=(n-i)/d+4;break}c/=6}return e.h=c,e.s=f,e.l=h,e}getRGB(e,t=It.workingColorSpace){return It.workingToColorSpace(_n.copy(this),t),e.r=_n.r,e.g=_n.g,e.b=_n.b,e}getStyle(e=fn){It.workingToColorSpace(_n.copy(this),e);const t=_n.r,n=_n.g,i=_n.b;return e!==fn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Wi),this.setHSL(Wi.h+e,Wi.s+t,Wi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Wi),e.getHSL(Mo);const n=Us(Wi.h,Mo.h,t),i=Us(Wi.s,Mo.s,t),s=Us(Wi.l,Mo.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const _n=new ct;ct.NAMES=Eh;let Am=0;class si extends yr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Am++}),this.uuid=ii(),this.name="",this.type="Material",this.blending=Xr,this.side=Ii,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Nc,this.blendDst=Fc,this.blendEquation=mr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ct(0,0,0),this.blendAlpha=0,this.depthFunc=Yr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Vu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Er,this.stencilZFail=Er,this.stencilZPass=Er,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Xr&&(n.blending=this.blending),this.side!==Ii&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Nc&&(n.blendSrc=this.blendSrc),this.blendDst!==Fc&&(n.blendDst=this.blendDst),this.blendEquation!==mr&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Yr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Vu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Er&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Er&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Er&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){const o=[];for(const a in s){const c=s[a];delete c.metadata,o.push(c)}return o}if(t){const s=i(e.textures),o=i(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const i=t.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Ai extends si{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ct(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ci,this.combine=Bl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const wi=Rm();function Rm(){const r=new ArrayBuffer(4),e=new Float32Array(r),t=new Uint32Array(r),n=new Uint32Array(512),i=new Uint32Array(512);for(let c=0;c<256;++c){const f=c-127;f<-27?(n[c]=0,n[c|256]=32768,i[c]=24,i[c|256]=24):f<-14?(n[c]=1024>>-f-14,n[c|256]=1024>>-f-14|32768,i[c]=-f-1,i[c|256]=-f-1):f<=15?(n[c]=f+15<<10,n[c|256]=f+15<<10|32768,i[c]=13,i[c|256]=13):f<128?(n[c]=31744,n[c|256]=64512,i[c]=24,i[c|256]=24):(n[c]=31744,n[c|256]=64512,i[c]=13,i[c|256]=13)}const s=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let c=1;c<1024;++c){let f=c<<13,h=0;for(;(f&8388608)===0;)f<<=1,h-=8388608;f&=-8388609,h+=947912704,s[c]=f|h}for(let c=1024;c<2048;++c)s[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)o[c]=c<<23;o[31]=1199570944,o[32]=2147483648;for(let c=33;c<63;++c)o[c]=2147483648+(c-32<<23);o[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(a[c]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:i,mantissaTable:s,exponentTable:o,offsetTable:a}}function Cm(r){Math.abs(r)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),r=St(r,-65504,65504),wi.floatView[0]=r;const e=wi.uint32View[0],t=e>>23&511;return wi.baseTable[t]+((e&8388607)>>wi.shiftTable[t])}function Pm(r){const e=r>>10;return wi.uint32View[0]=wi.mantissaTable[wi.offsetTable[e]+(r&1023)]+wi.exponentTable[e],wi.floatView[0]}class Im{static toHalfFloat(e){return Cm(e)}static fromHalfFloat(e){return Pm(e)}}const tn=new H,bo=new ht;let Dm=0;class wn{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Dm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=xl,this.updateRanges=[],this.gpuType=ni,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)bo.fromBufferAttribute(this,t),bo.applyMatrix3(e),this.setXY(t,bo.x,bo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)tn.fromBufferAttribute(this,t),tn.applyMatrix3(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)tn.fromBufferAttribute(this,t),tn.applyMatrix4(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)tn.fromBufferAttribute(this,t),tn.applyNormalMatrix(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)tn.fromBufferAttribute(this,t),tn.transformDirection(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Qn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Ft(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Qn(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ft(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Qn(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ft(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Qn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ft(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Qn(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ft(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Ft(t,this.array),n=Ft(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=Ft(t,this.array),n=Ft(n,this.array),i=Ft(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e*=this.itemSize,this.normalized&&(t=Ft(t,this.array),n=Ft(n,this.array),i=Ft(i,this.array),s=Ft(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==xl&&(e.usage=this.usage),e}}class Th extends wn{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class wh extends wn{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class $t extends wn{constructor(e,t,n){super(new Float32Array(e),t,n)}}let Lm=0;const Hn=new dt,pc=new Yt,Ur=new H,Fn=new In,Es=new In,an=new H;class Rn extends yr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Lm++}),this.uuid=ii(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(bh(e)?wh:Th)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new vt().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Hn.makeRotationFromQuaternion(e),this.applyMatrix4(Hn),this}rotateX(e){return Hn.makeRotationX(e),this.applyMatrix4(Hn),this}rotateY(e){return Hn.makeRotationY(e),this.applyMatrix4(Hn),this}rotateZ(e){return Hn.makeRotationZ(e),this.applyMatrix4(Hn),this}translate(e,t,n){return Hn.makeTranslation(e,t,n),this.applyMatrix4(Hn),this}scale(e,t,n){return Hn.makeScale(e,t,n),this.applyMatrix4(Hn),this}lookAt(e){return pc.lookAt(e),pc.updateMatrix(),this.applyMatrix4(pc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ur).negate(),this.translate(Ur.x,Ur.y,Ur.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let i=0,s=e.length;i<s;i++){const o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new $t(n,3))}else{const n=Math.min(e.length,t.count);for(let i=0;i<n;i++){const s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new In);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){const s=t[n];Fn.setFromBufferAttribute(s),this.morphTargetsRelative?(an.addVectors(this.boundingBox.min,Fn.min),this.boundingBox.expandByPoint(an),an.addVectors(this.boundingBox.max,Fn.max),this.boundingBox.expandByPoint(an)):(this.boundingBox.expandByPoint(Fn.min),this.boundingBox.expandByPoint(Fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new li);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(e){const n=this.boundingSphere.center;if(Fn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){const a=t[s];Es.setFromBufferAttribute(a),this.morphTargetsRelative?(an.addVectors(Fn.min,Es.min),Fn.expandByPoint(an),an.addVectors(Fn.max,Es.max),Fn.expandByPoint(an)):(Fn.expandByPoint(Es.min),Fn.expandByPoint(Es.max))}Fn.getCenter(n);let i=0;for(let s=0,o=e.count;s<o;s++)an.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(an));if(t)for(let s=0,o=t.length;s<o;s++){const a=t[s],c=this.morphTargetsRelative;for(let f=0,h=a.count;f<h;f++)an.fromBufferAttribute(a,f),c&&(Ur.fromBufferAttribute(e,f),an.add(Ur)),i=Math.max(i,n.distanceToSquared(an))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,i=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new wn(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let z=0;z<n.count;z++)a[z]=new H,c[z]=new H;const f=new H,h=new H,d=new H,p=new ht,v=new ht,x=new ht,b=new H,_=new H;function g(z,P,w){f.fromBufferAttribute(n,z),h.fromBufferAttribute(n,P),d.fromBufferAttribute(n,w),p.fromBufferAttribute(s,z),v.fromBufferAttribute(s,P),x.fromBufferAttribute(s,w),h.sub(f),d.sub(f),v.sub(p),x.sub(p);const B=1/(v.x*x.y-x.x*v.y);isFinite(B)&&(b.copy(h).multiplyScalar(x.y).addScaledVector(d,-v.y).multiplyScalar(B),_.copy(d).multiplyScalar(v.x).addScaledVector(h,-x.x).multiplyScalar(B),a[z].add(b),a[P].add(b),a[w].add(b),c[z].add(_),c[P].add(_),c[w].add(_))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let z=0,P=T.length;z<P;++z){const w=T[z],B=w.start,X=w.count;for(let J=B,ne=B+X;J<ne;J+=3)g(e.getX(J+0),e.getX(J+1),e.getX(J+2))}const A=new H,E=new H,D=new H,F=new H;function O(z){D.fromBufferAttribute(i,z),F.copy(D);const P=a[z];A.copy(P),A.sub(D.multiplyScalar(D.dot(P))).normalize(),E.crossVectors(F,P);const B=E.dot(c[z])<0?-1:1;o.setXYZW(z,A.x,A.y,A.z,B)}for(let z=0,P=T.length;z<P;++z){const w=T[z],B=w.start,X=w.count;for(let J=B,ne=B+X;J<ne;J+=3)O(e.getX(J+0)),O(e.getX(J+1)),O(e.getX(J+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new wn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let p=0,v=n.count;p<v;p++)n.setXYZ(p,0,0,0);const i=new H,s=new H,o=new H,a=new H,c=new H,f=new H,h=new H,d=new H;if(e)for(let p=0,v=e.count;p<v;p+=3){const x=e.getX(p+0),b=e.getX(p+1),_=e.getX(p+2);i.fromBufferAttribute(t,x),s.fromBufferAttribute(t,b),o.fromBufferAttribute(t,_),h.subVectors(o,s),d.subVectors(i,s),h.cross(d),a.fromBufferAttribute(n,x),c.fromBufferAttribute(n,b),f.fromBufferAttribute(n,_),a.add(h),c.add(h),f.add(h),n.setXYZ(x,a.x,a.y,a.z),n.setXYZ(b,c.x,c.y,c.z),n.setXYZ(_,f.x,f.y,f.z)}else for(let p=0,v=t.count;p<v;p+=3)i.fromBufferAttribute(t,p+0),s.fromBufferAttribute(t,p+1),o.fromBufferAttribute(t,p+2),h.subVectors(o,s),d.subVectors(i,s),h.cross(d),n.setXYZ(p+0,h.x,h.y,h.z),n.setXYZ(p+1,h.x,h.y,h.z),n.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)an.fromBufferAttribute(e,t),an.normalize(),e.setXYZ(t,an.x,an.y,an.z)}toNonIndexed(){function e(a,c){const f=a.array,h=a.itemSize,d=a.normalized,p=new f.constructor(c.length*h);let v=0,x=0;for(let b=0,_=c.length;b<_;b++){a.isInterleavedBufferAttribute?v=c[b]*a.data.stride+a.offset:v=c[b]*h;for(let g=0;g<h;g++)p[x++]=f[v++]}return new wn(p,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Rn,n=this.index.array,i=this.attributes;for(const a in i){const c=i[a],f=e(c,n);t.setAttribute(a,f)}const s=this.morphAttributes;for(const a in s){const c=[],f=s[a];for(let h=0,d=f.length;h<d;h++){const p=f[h],v=e(p,n);c.push(v)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const f=o[a];t.addGroup(f.start,f.count,f.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const f in c)c[f]!==void 0&&(e[f]=c[f]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const c in n){const f=n[c];e.data.attributes[c]=f.toJSON(e.data)}const i={};let s=!1;for(const c in this.morphAttributes){const f=this.morphAttributes[c],h=[];for(let d=0,p=f.length;d<p;d++){const v=f[d];h.push(v.toJSON(e.data))}h.length>0&&(i[c]=h,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const i=e.attributes;for(const f in i){const h=i[f];this.setAttribute(f,h.clone(t))}const s=e.morphAttributes;for(const f in s){const h=[],d=s[f];for(let p=0,v=d.length;p<v;p++)h.push(d[p].clone(t));this.morphAttributes[f]=h}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let f=0,h=o.length;f<h;f++){const d=o[f];this.addGroup(d.start,d.count,d.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const nf=new dt,lr=new Xs,So=new li,rf=new H,Eo=new H,To=new H,wo=new H,mc=new H,Ao=new H,sf=new H,Ro=new H;class xn extends Yt{constructor(e=new Rn,t=new Ai){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){const a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){const n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);const a=this.morphTargetInfluences;if(s&&a){Ao.set(0,0,0);for(let c=0,f=s.length;c<f;c++){const h=a[c],d=s[c];h!==0&&(mc.fromBufferAttribute(d,e),o?Ao.addScaledVector(mc,h):Ao.addScaledVector(mc.sub(t),h))}t.add(Ao)}return t}raycast(e,t){const n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),So.copy(n.boundingSphere),So.applyMatrix4(s),lr.copy(e.ray).recast(e.near),!(So.containsPoint(lr.origin)===!1&&(lr.intersectSphere(So,rf)===null||lr.origin.distanceToSquared(rf)>(e.far-e.near)**2))&&(nf.copy(s).invert(),lr.copy(e.ray).applyMatrix4(nf),!(n.boundingBox!==null&&lr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,lr)))}_computeIntersections(e,t,n){let i;const s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,f=s.attributes.uv,h=s.attributes.uv1,d=s.attributes.normal,p=s.groups,v=s.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,b=p.length;x<b;x++){const _=p[x],g=o[_.materialIndex],T=Math.max(_.start,v.start),A=Math.min(a.count,Math.min(_.start+_.count,v.start+v.count));for(let E=T,D=A;E<D;E+=3){const F=a.getX(E),O=a.getX(E+1),z=a.getX(E+2);i=Co(this,g,e,n,f,h,d,F,O,z),i&&(i.faceIndex=Math.floor(E/3),i.face.materialIndex=_.materialIndex,t.push(i))}}else{const x=Math.max(0,v.start),b=Math.min(a.count,v.start+v.count);for(let _=x,g=b;_<g;_+=3){const T=a.getX(_),A=a.getX(_+1),E=a.getX(_+2);i=Co(this,o,e,n,f,h,d,T,A,E),i&&(i.faceIndex=Math.floor(_/3),t.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let x=0,b=p.length;x<b;x++){const _=p[x],g=o[_.materialIndex],T=Math.max(_.start,v.start),A=Math.min(c.count,Math.min(_.start+_.count,v.start+v.count));for(let E=T,D=A;E<D;E+=3){const F=E,O=E+1,z=E+2;i=Co(this,g,e,n,f,h,d,F,O,z),i&&(i.faceIndex=Math.floor(E/3),i.face.materialIndex=_.materialIndex,t.push(i))}}else{const x=Math.max(0,v.start),b=Math.min(c.count,v.start+v.count);for(let _=x,g=b;_<g;_+=3){const T=_,A=_+1,E=_+2;i=Co(this,o,e,n,f,h,d,T,A,E),i&&(i.faceIndex=Math.floor(_/3),t.push(i))}}}}function Um(r,e,t,n,i,s,o,a){let c;if(e.side===Pn?c=n.intersectTriangle(o,s,i,!0,a):c=n.intersectTriangle(i,s,o,e.side===Ii,a),c===null)return null;Ro.copy(a),Ro.applyMatrix4(r.matrixWorld);const f=t.ray.origin.distanceTo(Ro);return f<t.near||f>t.far?null:{distance:f,point:Ro.clone(),object:r}}function Co(r,e,t,n,i,s,o,a,c,f){r.getVertexPosition(a,Eo),r.getVertexPosition(c,To),r.getVertexPosition(f,wo);const h=Um(r,e,t,n,Eo,To,wo,sf);if(h){const d=new H;ei.getBarycoord(sf,Eo,To,wo,d),i&&(h.uv=ei.getInterpolatedAttribute(i,a,c,f,d,new ht)),s&&(h.uv1=ei.getInterpolatedAttribute(s,a,c,f,d,new ht)),o&&(h.normal=ei.getInterpolatedAttribute(o,a,c,f,d,new H),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const p={a,b:c,c:f,normal:new H,materialIndex:0};ei.getNormal(Eo,To,wo,p.normal),h.face=p,h.barycoord=d}return h}class Ks extends Rn{constructor(e=1,t=1,n=1,i=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:o};const a=this;i=Math.floor(i),s=Math.floor(s),o=Math.floor(o);const c=[],f=[],h=[],d=[];let p=0,v=0;x("z","y","x",-1,-1,n,t,e,o,s,0),x("z","y","x",1,-1,n,t,-e,o,s,1),x("x","z","y",1,1,e,n,t,i,o,2),x("x","z","y",1,-1,e,n,-t,i,o,3),x("x","y","z",1,-1,e,t,n,i,s,4),x("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(c),this.setAttribute("position",new $t(f,3)),this.setAttribute("normal",new $t(h,3)),this.setAttribute("uv",new $t(d,2));function x(b,_,g,T,A,E,D,F,O,z,P){const w=E/O,B=D/z,X=E/2,J=D/2,ne=F/2,ae=O+1,se=z+1;let Me=0,ie=0;const we=new H;for(let Ne=0;Ne<se;Ne++){const Qe=Ne*B-J;for(let _t=0;_t<ae;_t++){const Lt=_t*w-X;we[b]=Lt*T,we[_]=Qe*A,we[g]=ne,f.push(we.x,we.y,we.z),we[b]=0,we[_]=0,we[g]=F>0?1:-1,h.push(we.x,we.y,we.z),d.push(_t/O),d.push(1-Ne/z),Me+=1}}for(let Ne=0;Ne<z;Ne++)for(let Qe=0;Qe<O;Qe++){const _t=p+Qe+ae*Ne,Lt=p+Qe+ae*(Ne+1),Ht=p+(Qe+1)+ae*(Ne+1),Mt=p+(Qe+1)+ae*Ne;c.push(_t,Lt,Mt),c.push(Lt,Ht,Mt),ie+=6}a.addGroup(v,ie,P),v+=ie,p+=Me}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ks(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Qr(r){const e={};for(const t in r){e[t]={};for(const n in r[t]){const i=r[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function Sn(r){const e={};for(let t=0;t<r.length;t++){const n=Qr(r[t]);for(const i in n)e[i]=n[i]}return e}function Nm(r){const e=[];for(let t=0;t<r.length;t++)e.push(r[t].clone());return e}function Ah(r){const e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:It.workingColorSpace}const Fm={clone:Qr,merge:Sn};var Om=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Bm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Kn extends si{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Om,this.fragmentShader=Bm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Qr(e.uniforms),this.uniformsGroups=Nm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class Rh extends Yt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new dt,this.projectionMatrix=new dt,this.projectionMatrixInverse=new dt,this.coordinateSystem=pi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Xi=new H,of=new ht,af=new ht;class yn extends Rh{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Jr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Ls*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Jr*2*Math.atan(Math.tan(Ls*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Xi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Xi.x,Xi.y).multiplyScalar(-e/Xi.z),Xi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Xi.x,Xi.y).multiplyScalar(-e/Xi.z)}getViewSize(e,t){return this.getViewBounds(e,of,af),t.subVectors(af,of)}setViewOffset(e,t,n,i,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Ls*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,f=o.fullHeight;s+=o.offsetX*i/c,t-=o.offsetY*n/f,i*=o.width/c,n*=o.height/f}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Nr=-90,Fr=1;class km extends Yt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new yn(Nr,Fr,e,t);i.layers=this.layers,this.add(i);const s=new yn(Nr,Fr,e,t);s.layers=this.layers,this.add(s);const o=new yn(Nr,Fr,e,t);o.layers=this.layers,this.add(o);const a=new yn(Nr,Fr,e,t);a.layers=this.layers,this.add(a);const c=new yn(Nr,Fr,e,t);c.layers=this.layers,this.add(c);const f=new yn(Nr,Fr,e,t);f.layers=this.layers,this.add(f)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,i,s,o,a,c]=t;for(const f of t)this.remove(f);if(e===pi)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===ta)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const f of t)this.add(f),f.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,c,f,h]=this.children,d=e.getRenderTarget(),p=e.getActiveCubeFace(),v=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;const b=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,s),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,c),e.setRenderTarget(n,4,i),e.render(t,f),n.texture.generateMipmaps=b,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(d,p,v),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}}class Ch extends cn{constructor(e=[],t=$r,n,i,s,o,a,c,f,h){super(e,t,n,i,s,o,a,c,f,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class zm extends ai{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Ch(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Ks(5,5,5),s=new Kn({name:"CubemapFromEquirect",uniforms:Qr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Pn,blending:Zi});s.uniforms.tEquirect.value=t;const o=new xn(i,s),a=t.minFilter;return t.minFilter===ti&&(t.minFilter=hn),new km(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(s)}}class Ri extends Yt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Vm={type:"move"};class gc{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ri,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ri,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ri,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,s=null,o=null;const a=this._targetRay,c=this._grip,f=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(f&&e.hand){o=!0;for(const b of e.hand.values()){const _=t.getJointPose(b,n),g=this._getHandJoint(f,b);_!==null&&(g.matrix.fromArray(_.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=_.radius),g.visible=_!==null}const h=f.joints["index-finger-tip"],d=f.joints["thumb-tip"],p=h.position.distanceTo(d.position),v=.02,x=.005;f.inputState.pinching&&p>v+x?(f.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!f.inputState.pinching&&p<=v-x&&(f.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Vm)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=s!==null),f!==null&&(f.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Ri;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class Hm extends Yt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ci,this.environmentIntensity=1,this.environmentRotation=new ci,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Gm{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=xl,this.updateRanges=[],this.version=0,this.uuid=ii()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,s=this.stride;i<s;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ii()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ii()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const bn=new H;class Zl{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)bn.fromBufferAttribute(this,t),bn.applyMatrix4(e),this.setXYZ(t,bn.x,bn.y,bn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)bn.fromBufferAttribute(this,t),bn.applyNormalMatrix(e),this.setXYZ(t,bn.x,bn.y,bn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)bn.fromBufferAttribute(this,t),bn.transformDirection(e),this.setXYZ(t,bn.x,bn.y,bn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Qn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Ft(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Ft(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Ft(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Ft(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Ft(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Qn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Qn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Qn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Qn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ft(t,this.array),n=Ft(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ft(t,this.array),n=Ft(n,this.array),i=Ft(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ft(t,this.array),n=Ft(n,this.array),i=Ft(i,this.array),s=Ft(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return new wn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Zl(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}const cf=new H,lf=new Dt,uf=new Dt,Wm=new H,ff=new dt,Po=new H,vc=new li,hf=new dt,_c=new Xs;class Xm extends xn{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=zu,this.bindMatrix=new dt,this.bindMatrixInverse=new dt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new In),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Po),this.boundingBox.expandByPoint(Po)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new li),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Po),this.boundingSphere.expandByPoint(Po)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),vc.copy(this.boundingSphere),vc.applyMatrix4(i),e.ray.intersectsSphere(vc)!==!1&&(hf.copy(i).invert(),_c.copy(e.ray).applyMatrix4(hf),!(this.boundingBox!==null&&_c.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,_c)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new Dt,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);const s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===zu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Up?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,i=this.geometry;lf.fromBufferAttribute(i.attributes.skinIndex,e),uf.fromBufferAttribute(i.attributes.skinWeight,e),cf.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){const o=uf.getComponent(s);if(o!==0){const a=lf.getComponent(s);ff.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(Wm.copy(cf).applyMatrix4(ff),o)}}return t.applyMatrix4(this.bindMatrixInverse)}}class Ph extends Yt{constructor(){super(),this.isBone=!0,this.type="Bone"}}class ca extends cn{constructor(e=null,t=1,n=1,i,s,o,a,c,f=Tn,h=Tn,d,p){super(null,o,a,c,f,h,i,s,d,p),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const df=new dt,Km=new dt;class Jl{constructor(e=[],t=[]){this.uuid=ii(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new dt)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new dt;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let s=0,o=e.length;s<o;s++){const a=e[s]?e[s].matrixWorld:Km;df.multiplyMatrices(a,t[s]),df.toArray(n,s*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new Jl(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new ca(t,e,e,Bn,ni);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){const s=e.bones[n];let o=t[s];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),o=new Ph),this.bones.push(o),this.boneInverses.push(new dt().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let i=0,s=t.length;i<s;i++){const o=t[i];e.bones.push(o.uuid);const a=n[i];e.boneInverses.push(a.toArray())}return e}}class Ml extends wn{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Or=new dt,pf=new dt,Io=[],mf=new In,jm=new dt,Ts=new xn,ws=new li;class Ih extends xn{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ml(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,jm)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new In),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Or),mf.copy(e.boundingBox).applyMatrix4(Or),this.boundingBox.union(mf)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new li),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Or),ws.copy(e.boundingSphere).applyMatrix4(Or),this.boundingSphere.union(ws)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,o=e*s+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){const n=this.matrixWorld,i=this.count;if(Ts.geometry=this.geometry,Ts.material=this.material,Ts.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ws.copy(this.boundingSphere),ws.applyMatrix4(n),e.ray.intersectsSphere(ws)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,Or),pf.multiplyMatrices(n,Or),Ts.matrixWorld=pf,Ts.raycast(e,Io);for(let o=0,a=Io.length;o<a;o++){const c=Io[o];c.instanceId=s,c.object=this,t.push(c)}Io.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Ml(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new ca(new Float32Array(i*this.count),i,this.count,aa,ni));const s=this.morphTexture.source.data.data;let o=0;for(let f=0;f<n.length;f++)o+=n[f];const a=this.geometry.morphTargetsRelative?1:1-o,c=i*e;s[c]=a,s.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const yc=new H,qm=new H,Ym=new vt;class ji{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const i=yc.subVectors(n,t).cross(qm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(yc),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||Ym.getNormalMatrix(e),i=this.coplanarPoint(yc).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ur=new li,$m=new ht(.5,.5),Do=new H;class es{constructor(e=new ji,t=new ji,n=new ji,i=new ji,s=new ji,o=new ji){this.planes=[e,t,n,i,s,o]}set(e,t,n,i,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=pi,n=!1){const i=this.planes,s=e.elements,o=s[0],a=s[1],c=s[2],f=s[3],h=s[4],d=s[5],p=s[6],v=s[7],x=s[8],b=s[9],_=s[10],g=s[11],T=s[12],A=s[13],E=s[14],D=s[15];if(i[0].setComponents(f-o,v-h,g-x,D-T).normalize(),i[1].setComponents(f+o,v+h,g+x,D+T).normalize(),i[2].setComponents(f+a,v+d,g+b,D+A).normalize(),i[3].setComponents(f-a,v-d,g-b,D-A).normalize(),n)i[4].setComponents(c,p,_,E).normalize(),i[5].setComponents(f-c,v-p,g-_,D-E).normalize();else if(i[4].setComponents(f-c,v-p,g-_,D-E).normalize(),t===pi)i[5].setComponents(f+c,v+p,g+_,D+E).normalize();else if(t===ta)i[5].setComponents(c,p,_,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ur.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ur.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ur)}intersectsSprite(e){ur.center.set(0,0,0);const t=$m.distanceTo(e.center);return ur.radius=.7071067811865476+t,ur.applyMatrix4(e.matrixWorld),this.intersectsSphere(ur)}intersectsSphere(e){const t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const i=t[n];if(Do.x=i.normal.x>0?e.max.x:e.min.x,Do.y=i.normal.y>0?e.max.y:e.min.y,Do.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Do)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Dh extends si{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ct(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const na=new H,ia=new H,gf=new dt,As=new Xs,Lo=new li,xc=new H,vf=new H;class Ql extends Yt{constructor(e=new Rn,t=new Dh){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let i=1,s=t.count;i<s;i++)na.fromBufferAttribute(t,i-1),ia.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=na.distanceTo(ia);e.setAttribute("lineDistance",new $t(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,s=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Lo.copy(n.boundingSphere),Lo.applyMatrix4(i),Lo.radius+=s,e.ray.intersectsSphere(Lo)===!1)return;gf.copy(i).invert(),As.copy(e.ray).applyMatrix4(gf);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,f=this.isLineSegments?2:1,h=n.index,p=n.attributes.position;if(h!==null){const v=Math.max(0,o.start),x=Math.min(h.count,o.start+o.count);for(let b=v,_=x-1;b<_;b+=f){const g=h.getX(b),T=h.getX(b+1),A=Uo(this,e,As,c,g,T,b);A&&t.push(A)}if(this.isLineLoop){const b=h.getX(x-1),_=h.getX(v),g=Uo(this,e,As,c,b,_,x-1);g&&t.push(g)}}else{const v=Math.max(0,o.start),x=Math.min(p.count,o.start+o.count);for(let b=v,_=x-1;b<_;b+=f){const g=Uo(this,e,As,c,b,b+1,b);g&&t.push(g)}if(this.isLineLoop){const b=Uo(this,e,As,c,x-1,v,x-1);b&&t.push(b)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){const a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function Uo(r,e,t,n,i,s,o){const a=r.geometry.attributes.position;if(na.fromBufferAttribute(a,i),ia.fromBufferAttribute(a,s),t.distanceSqToSegment(na,ia,xc,vf)>n)return;xc.applyMatrix4(r.matrixWorld);const f=e.ray.origin.distanceTo(xc);if(!(f<e.near||f>e.far))return{distance:f,point:vf.clone().applyMatrix4(r.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:r}}const _f=new H,yf=new H;class Zm extends Ql{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let i=0,s=t.count;i<s;i+=2)_f.fromBufferAttribute(t,i),yf.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+_f.distanceTo(yf);e.setAttribute("lineDistance",new $t(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Jm extends Ql{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class Lh extends si{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ct(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const xf=new dt,bl=new Xs,No=new li,Fo=new H;class Qm extends Yt{constructor(e=new Rn,t=new Lh){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,s=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),No.copy(n.boundingSphere),No.applyMatrix4(i),No.radius+=s,e.ray.intersectsSphere(No)===!1)return;xf.copy(i).invert(),bl.copy(e.ray).applyMatrix4(xf);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,f=n.index,d=n.attributes.position;if(f!==null){const p=Math.max(0,o.start),v=Math.min(f.count,o.start+o.count);for(let x=p,b=v;x<b;x++){const _=f.getX(x);Fo.fromBufferAttribute(d,_),Mf(Fo,_,c,i,e,t,this)}}else{const p=Math.max(0,o.start),v=Math.min(d.count,o.start+o.count);for(let x=p,b=v;x<b;x++)Fo.fromBufferAttribute(d,x),Mf(Fo,x,c,i,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){const a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function Mf(r,e,t,n,i,s,o){const a=bl.distanceSqToPoint(r);if(a<t){const c=new H;bl.closestPointToPoint(r,c),c.applyMatrix4(n);const f=i.ray.origin.distanceTo(c);if(f<i.near||f>i.far)return;s.push({distance:f,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class eu extends cn{constructor(e,t,n=vr,i,s,o,a=Tn,c=Tn,f,h=ks,d=1){if(h!==ks&&h!==zs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const p={width:e,height:t,depth:d};super(p,i,s,o,a,c,h,n,f),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ql(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Uh extends cn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class la extends Rn{constructor(e=1,t=1,n=1,i=32,s=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:c};const f=this;i=Math.floor(i),s=Math.floor(s);const h=[],d=[],p=[],v=[];let x=0;const b=[],_=n/2;let g=0;T(),o===!1&&(e>0&&A(!0),t>0&&A(!1)),this.setIndex(h),this.setAttribute("position",new $t(d,3)),this.setAttribute("normal",new $t(p,3)),this.setAttribute("uv",new $t(v,2));function T(){const E=new H,D=new H;let F=0;const O=(t-e)/n;for(let z=0;z<=s;z++){const P=[],w=z/s,B=w*(t-e)+e;for(let X=0;X<=i;X++){const J=X/i,ne=J*c+a,ae=Math.sin(ne),se=Math.cos(ne);D.x=B*ae,D.y=-w*n+_,D.z=B*se,d.push(D.x,D.y,D.z),E.set(ae,O,se).normalize(),p.push(E.x,E.y,E.z),v.push(J,1-w),P.push(x++)}b.push(P)}for(let z=0;z<i;z++)for(let P=0;P<s;P++){const w=b[P][z],B=b[P+1][z],X=b[P+1][z+1],J=b[P][z+1];(e>0||P!==0)&&(h.push(w,B,J),F+=3),(t>0||P!==s-1)&&(h.push(B,X,J),F+=3)}f.addGroup(g,F,0),g+=F}function A(E){const D=x,F=new ht,O=new H;let z=0;const P=E===!0?e:t,w=E===!0?1:-1;for(let X=1;X<=i;X++)d.push(0,_*w,0),p.push(0,w,0),v.push(.5,.5),x++;const B=x;for(let X=0;X<=i;X++){const ne=X/i*c+a,ae=Math.cos(ne),se=Math.sin(ne);O.x=P*se,O.y=_*w,O.z=P*ae,d.push(O.x,O.y,O.z),p.push(0,w,0),F.x=ae*.5+.5,F.y=se*.5*w+.5,v.push(F.x,F.y),x++}for(let X=0;X<i;X++){const J=D+X,ne=B+X;E===!0?h.push(ne,ne+1,J):h.push(ne+1,ne,J),z+=3}f.addGroup(g,z,E===!0?1:2),g+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new la(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class js extends Rn{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};const s=[],o=[];a(i),f(n),h(),this.setAttribute("position",new $t(s,3)),this.setAttribute("normal",new $t(s.slice(),3)),this.setAttribute("uv",new $t(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(T){const A=new H,E=new H,D=new H;for(let F=0;F<t.length;F+=3)v(t[F+0],A),v(t[F+1],E),v(t[F+2],D),c(A,E,D,T)}function c(T,A,E,D){const F=D+1,O=[];for(let z=0;z<=F;z++){O[z]=[];const P=T.clone().lerp(E,z/F),w=A.clone().lerp(E,z/F),B=F-z;for(let X=0;X<=B;X++)X===0&&z===F?O[z][X]=P:O[z][X]=P.clone().lerp(w,X/B)}for(let z=0;z<F;z++)for(let P=0;P<2*(F-z)-1;P++){const w=Math.floor(P/2);P%2===0?(p(O[z][w+1]),p(O[z+1][w]),p(O[z][w])):(p(O[z][w+1]),p(O[z+1][w+1]),p(O[z+1][w]))}}function f(T){const A=new H;for(let E=0;E<s.length;E+=3)A.x=s[E+0],A.y=s[E+1],A.z=s[E+2],A.normalize().multiplyScalar(T),s[E+0]=A.x,s[E+1]=A.y,s[E+2]=A.z}function h(){const T=new H;for(let A=0;A<s.length;A+=3){T.x=s[A+0],T.y=s[A+1],T.z=s[A+2];const E=_(T)/2/Math.PI+.5,D=g(T)/Math.PI+.5;o.push(E,1-D)}x(),d()}function d(){for(let T=0;T<o.length;T+=6){const A=o[T+0],E=o[T+2],D=o[T+4],F=Math.max(A,E,D),O=Math.min(A,E,D);F>.9&&O<.1&&(A<.2&&(o[T+0]+=1),E<.2&&(o[T+2]+=1),D<.2&&(o[T+4]+=1))}}function p(T){s.push(T.x,T.y,T.z)}function v(T,A){const E=T*3;A.x=e[E+0],A.y=e[E+1],A.z=e[E+2]}function x(){const T=new H,A=new H,E=new H,D=new H,F=new ht,O=new ht,z=new ht;for(let P=0,w=0;P<s.length;P+=9,w+=6){T.set(s[P+0],s[P+1],s[P+2]),A.set(s[P+3],s[P+4],s[P+5]),E.set(s[P+6],s[P+7],s[P+8]),F.set(o[w+0],o[w+1]),O.set(o[w+2],o[w+3]),z.set(o[w+4],o[w+5]),D.copy(T).add(A).add(E).divideScalar(3);const B=_(D);b(F,w+0,T,B),b(O,w+2,A,B),b(z,w+4,E,B)}}function b(T,A,E,D){D<0&&T.x===1&&(o[A]=T.x-1),E.x===0&&E.z===0&&(o[A]=D/2/Math.PI+.5)}function _(T){return Math.atan2(T.z,-T.x)}function g(T){return Math.atan2(-T.y,Math.sqrt(T.x*T.x+T.z*T.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new js(e.vertices,e.indices,e.radius,e.details)}}class ua extends js{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,i=1/n,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new ua(e.radius,e.detail)}}class tu extends js{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new tu(e.radius,e.detail)}}class nu extends js{constructor(e=1,t=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new nu(e.radius,e.detail)}}class fa extends Rn{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};const s=e/2,o=t/2,a=Math.floor(n),c=Math.floor(i),f=a+1,h=c+1,d=e/a,p=t/c,v=[],x=[],b=[],_=[];for(let g=0;g<h;g++){const T=g*p-o;for(let A=0;A<f;A++){const E=A*d-s;x.push(E,-T,0),b.push(0,0,1),_.push(A/a),_.push(1-g/c)}}for(let g=0;g<c;g++)for(let T=0;T<a;T++){const A=T+f*g,E=T+f*(g+1),D=T+1+f*(g+1),F=T+1+f*g;v.push(A,E,F),v.push(E,D,F)}this.setIndex(v),this.setAttribute("position",new $t(x,3)),this.setAttribute("normal",new $t(b,3)),this.setAttribute("uv",new $t(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new fa(e.width,e.height,e.widthSegments,e.heightSegments)}}class ha extends Rn{constructor(e=.5,t=1,n=32,i=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);const a=[],c=[],f=[],h=[];let d=e;const p=(t-e)/i,v=new H,x=new ht;for(let b=0;b<=i;b++){for(let _=0;_<=n;_++){const g=s+_/n*o;v.x=d*Math.cos(g),v.y=d*Math.sin(g),c.push(v.x,v.y,v.z),f.push(0,0,1),x.x=(v.x/t+1)/2,x.y=(v.y/t+1)/2,h.push(x.x,x.y)}d+=p}for(let b=0;b<i;b++){const _=b*(n+1);for(let g=0;g<n;g++){const T=g+_,A=T,E=T+n+1,D=T+n+2,F=T+1;a.push(A,E,F),a.push(E,D,F)}}this.setIndex(a),this.setAttribute("position",new $t(c,3)),this.setAttribute("normal",new $t(f,3)),this.setAttribute("uv",new $t(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ha(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class iu extends si{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ct(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ct(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Kl,this.normalScale=new ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ci,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class gi extends iu{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ht(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return St(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ct(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ct(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ct(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class da extends si{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ct(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ct(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Kl,this.normalScale=new ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ci,this.combine=Bl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class eg extends si{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=zp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class tg extends si{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function Oo(r,e){return!r||r.constructor===e?r:typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r)}function ng(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function ig(r){function e(i,s){return r[i]-r[s]}const t=r.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function bf(r,e,t){const n=r.length,i=new r.constructor(n);for(let s=0,o=0;o!==n;++s){const a=t[s]*e;for(let c=0;c!==e;++c)i[o++]=r[a+c]}return i}function Nh(r,e,t,n){let i=1,s=r[0];for(;s!==void 0&&s[n]===void 0;)s=r[i++];if(s===void 0)return;let o=s[n];if(o!==void 0)if(Array.isArray(o))do o=s[n],o!==void 0&&(e.push(s.time),t.push(...o)),s=r[i++];while(s!==void 0);else if(o.toArray!==void 0)do o=s[n],o!==void 0&&(e.push(s.time),o.toArray(t,t.length)),s=r[i++];while(s!==void 0);else do o=s[n],o!==void 0&&(e.push(s.time),t.push(o)),s=r[i++];while(s!==void 0)}class qs{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,i=t[n],s=t[n-1];e:{t:{let o;n:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=t[++n],e<i)break t}o=t.length;break n}if(!(e>=s)){const a=t[1];e<a&&(n=2,s=a);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=s,s=t[--n-1],e>=s)break t}o=n,n=0;break n}break e}for(;n<o;){const a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let o=0;o!==i;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class rg extends qs{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Vr,endingEnd:Vr}}intervalChanged_(e,t,n){const i=this.parameterPositions;let s=e-2,o=e+1,a=i[s],c=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Hr:s=e,a=2*t-n;break;case Qo:s=i.length-2,a=t+i[s]-i[s+1];break;default:s=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Hr:o=e,c=2*n-t;break;case Qo:o=1,c=n+i[1]-i[0];break;default:o=e-1,c=t}const f=(n-t)*.5,h=this.valueSize;this._weightPrev=f/(t-a),this._weightNext=f/(c-n),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(e,t,n,i){const s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,f=c-a,h=this._offsetPrev,d=this._offsetNext,p=this._weightPrev,v=this._weightNext,x=(n-t)/(i-t),b=x*x,_=b*x,g=-p*_+2*p*b-p*x,T=(1+p)*_+(-1.5-2*p)*b+(-.5+p)*x+1,A=(-1-v)*_+(1.5+v)*b+.5*x,E=v*_-v*b;for(let D=0;D!==a;++D)s[D]=g*o[h+D]+T*o[f+D]+A*o[c+D]+E*o[d+D];return s}}class Fh extends qs{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,f=c-a,h=(n-t)/(i-t),d=1-h;for(let p=0;p!==a;++p)s[p]=o[f+p]*d+o[c+p]*h;return s}}class sg extends qs{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class ui{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Oo(t,this.TimeBufferType),this.values=Oo(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Oo(e.times,Array),values:Oo(e.values,Array)};const i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new sg(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Fh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new rg(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Vs:t=this.InterpolantFactoryMethodDiscrete;break;case Hs:t=this.InterpolantFactoryMethodLinear;break;case Ya:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Vs;case this.InterpolantFactoryMethodLinear:return Hs;case this.InterpolantFactoryMethodSmooth:return Ya}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){const n=this.times,i=n.length;let s=0,o=i-1;for(;s!==i&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==i){s>=o&&(o=Math.max(o,1),s=o-1);const a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){const c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(i!==void 0&&ng(i))for(let a=0,c=i.length;a!==c;++a){const f=i[a];if(isNaN(f)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,f),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Ya,s=e.length-1;let o=1;for(let a=1;a<s;++a){let c=!1;const f=e[a],h=e[a+1];if(f!==h&&(a!==1||f!==e[0]))if(i)c=!0;else{const d=a*n,p=d-n,v=d+n;for(let x=0;x!==n;++x){const b=t[d+x];if(b!==t[p+x]||b!==t[v+x]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];const d=a*n,p=o*n;for(let v=0;v!==n;++v)t[p+v]=t[d+v]}++o}}if(s>0){e[o]=e[s];for(let a=s*n,c=o*n,f=0;f!==n;++f)t[c+f]=t[a+f];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}}ui.prototype.ValueTypeName="";ui.prototype.TimeBufferType=Float32Array;ui.prototype.ValueBufferType=Float32Array;ui.prototype.DefaultInterpolation=Hs;class rs extends ui{constructor(e,t,n){super(e,t,n)}}rs.prototype.ValueTypeName="bool";rs.prototype.ValueBufferType=Array;rs.prototype.DefaultInterpolation=Vs;rs.prototype.InterpolantFactoryMethodLinear=void 0;rs.prototype.InterpolantFactoryMethodSmooth=void 0;class Oh extends ui{constructor(e,t,n,i){super(e,t,n,i)}}Oh.prototype.ValueTypeName="color";class ts extends ui{constructor(e,t,n,i){super(e,t,n,i)}}ts.prototype.ValueTypeName="number";class og extends qs{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(i-t);let f=e*a;for(let h=f+a;f!==h;f+=4)ri.slerpFlat(s,0,o,f-a,o,f,c);return s}}class ns extends ui{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new og(this.times,this.values,this.getValueSize(),e)}}ns.prototype.ValueTypeName="quaternion";ns.prototype.InterpolantFactoryMethodSmooth=void 0;class ss extends ui{constructor(e,t,n){super(e,t,n)}}ss.prototype.ValueTypeName="string";ss.prototype.ValueBufferType=Array;ss.prototype.DefaultInterpolation=Vs;ss.prototype.InterpolantFactoryMethodLinear=void 0;ss.prototype.InterpolantFactoryMethodSmooth=void 0;class is extends ui{constructor(e,t,n,i){super(e,t,n,i)}}is.prototype.ValueTypeName="vector";class Sl{constructor(e="",t=-1,n=[],i=Xl){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=ii(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(cg(n[o]).scale(i));const s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s.userData=JSON.parse(e.userData||"{}"),s}static toJSON(e){const t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let s=0,o=n.length;s!==o;++s)t.push(ui.toJSON(n[s]));return i}static CreateFromMorphTargetSequence(e,t,n,i){const s=t.length,o=[];for(let a=0;a<s;a++){let c=[],f=[];c.push((a+s-1)%s,a,(a+1)%s),f.push(0,1,0);const h=ig(c);c=bf(c,1,h),f=bf(f,1,h),!i&&c[0]===0&&(c.push(s),f.push(f[0])),o.push(new ts(".morphTargetInfluences["+t[a].name+"]",c,f).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const i={},s=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){const f=e[a],h=f.name.match(s);if(h&&h.length>1){const d=h[1];let p=i[d];p||(i[d]=p=[]),p.push(f)}}const o=[];for(const a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(d,p,v,x,b){if(v.length!==0){const _=[],g=[];Nh(v,_,g,x),_.length!==0&&b.push(new d(p,_,g))}},i=[],s=e.name||"default",o=e.fps||30,a=e.blendMode;let c=e.length||-1;const f=e.hierarchy||[];for(let d=0;d<f.length;d++){const p=f[d].keys;if(!(!p||p.length===0))if(p[0].morphTargets){const v={};let x;for(x=0;x<p.length;x++)if(p[x].morphTargets)for(let b=0;b<p[x].morphTargets.length;b++)v[p[x].morphTargets[b]]=-1;for(const b in v){const _=[],g=[];for(let T=0;T!==p[x].morphTargets.length;++T){const A=p[x];_.push(A.time),g.push(A.morphTarget===b?1:0)}i.push(new ts(".morphTargetInfluence["+b+"]",_,g))}c=v.length*o}else{const v=".bones["+t[d].name+"]";n(is,v+".position",p,"pos",i),n(ns,v+".quaternion",p,"rot",i),n(is,v+".scale",p,"scl",i)}}return i.length===0?null:new this(s,c,i,a)}resetDuration(){const e=this.tracks;let t=0;for(let n=0,i=e.length;n!==i;++n){const s=this.tracks[n];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());const t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}}function ag(r){switch(r.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ts;case"vector":case"vector2":case"vector3":case"vector4":return is;case"color":return Oh;case"quaternion":return ns;case"bool":case"boolean":return rs;case"string":return ss}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+r)}function cg(r){if(r.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=ag(r.type);if(r.times===void 0){const t=[],n=[];Nh(r.keys,t,n,"value"),r.times=t,r.values=n}return e.parse!==void 0?e.parse(r):new e(r.name,r.times,r.values,r.interpolation)}const Ci={enabled:!1,files:{},add:function(r,e){this.enabled!==!1&&(this.files[r]=e)},get:function(r){if(this.enabled!==!1)return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}};class lg{constructor(e,t,n){const i=this;let s=!1,o=0,a=0,c;const f=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,s===!1&&i.onStart!==void 0&&i.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,d){return f.push(h,d),this},this.removeHandler=function(h){const d=f.indexOf(h);return d!==-1&&f.splice(d,2),this},this.getHandler=function(h){for(let d=0,p=f.length;d<p;d+=2){const v=f[d],x=f[d+1];if(v.global&&(v.lastIndex=0),v.test(h))return x}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const ug=new lg;class os{constructor(e){this.manager=e!==void 0?e:ug,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}os.DEFAULT_MATERIAL_NAME="__DEFAULT";const Ei={};class fg extends Error{constructor(e,t){super(e),this.response=t}}class Bh extends os{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=Ci.get(`file:${e}`);if(s!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0),s;if(Ei[e]!==void 0){Ei[e].push({onLoad:t,onProgress:n,onError:i});return}Ei[e]=[],Ei[e].push({onLoad:t,onProgress:n,onError:i});const o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,c=this.responseType;fetch(o).then(f=>{if(f.status===200||f.status===0){if(f.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||f.body===void 0||f.body.getReader===void 0)return f;const h=Ei[e],d=f.body.getReader(),p=f.headers.get("X-File-Size")||f.headers.get("Content-Length"),v=p?parseInt(p):0,x=v!==0;let b=0;const _=new ReadableStream({start(g){T();function T(){d.read().then(({done:A,value:E})=>{if(A)g.close();else{b+=E.byteLength;const D=new ProgressEvent("progress",{lengthComputable:x,loaded:b,total:v});for(let F=0,O=h.length;F<O;F++){const z=h[F];z.onProgress&&z.onProgress(D)}g.enqueue(E),T()}},A=>{g.error(A)})}}});return new Response(_)}else throw new fg(`fetch for "${f.url}" responded with ${f.status}: ${f.statusText}`,f)}).then(f=>{switch(c){case"arraybuffer":return f.arrayBuffer();case"blob":return f.blob();case"document":return f.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return f.json();default:if(a==="")return f.text();{const d=/charset="?([^;"\s]*)"?/i.exec(a),p=d&&d[1]?d[1].toLowerCase():void 0,v=new TextDecoder(p);return f.arrayBuffer().then(x=>v.decode(x))}}}).then(f=>{Ci.add(`file:${e}`,f);const h=Ei[e];delete Ei[e];for(let d=0,p=h.length;d<p;d++){const v=h[d];v.onLoad&&v.onLoad(f)}}).catch(f=>{const h=Ei[e];if(h===void 0)throw this.manager.itemError(e),f;delete Ei[e];for(let d=0,p=h.length;d<p;d++){const v=h[d];v.onError&&v.onError(f)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const Br=new WeakMap;class hg extends os{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,o=Ci.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0);else{let d=Br.get(o);d===void 0&&(d=[],Br.set(o,d)),d.push({onLoad:t,onError:i})}return o}const a=Gs("img");function c(){h(),t&&t(this);const d=Br.get(this)||[];for(let p=0;p<d.length;p++){const v=d[p];v.onLoad&&v.onLoad(this)}Br.delete(this),s.manager.itemEnd(e)}function f(d){h(),i&&i(d),Ci.remove(`image:${e}`);const p=Br.get(this)||[];for(let v=0;v<p.length;v++){const x=p[v];x.onError&&x.onError(d)}Br.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",f,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",f,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Ci.add(`image:${e}`,a),s.manager.itemStart(e),a.src=e,a}}class dg extends os{constructor(e){super(e)}load(e,t,n,i){const s=new cn,o=new hg(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){s.image=a,s.needsUpdate=!0,t!==void 0&&t(s)},n,i),s}}class pa extends Yt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ct(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class pg extends pa{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Yt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ct(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Mc=new dt,Sf=new H,Ef=new H;class ru{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ht(512,512),this.mapType=oi,this.map=null,this.mapPass=null,this.matrix=new dt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new es,this._frameExtents=new ht(1,1),this._viewportCount=1,this._viewports=[new Dt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;Sf.setFromMatrixPosition(e.matrixWorld),t.position.copy(Sf),Ef.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ef),t.updateMatrixWorld(),Mc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Mc,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Mc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class mg extends ru{constructor(){super(new yn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,n=Jr*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,s=e.distance||t.far;(n!==t.fov||i!==t.aspect||s!==t.far)&&(t.fov=n,t.aspect=i,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class gg extends pa{constructor(e,t,n=0,i=Math.PI/3,s=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Yt.DEFAULT_UP),this.updateMatrix(),this.target=new Yt,this.distance=n,this.angle=i,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new mg}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const Tf=new dt,Rs=new H,bc=new H;class vg extends ru{constructor(){super(new yn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ht(4,2),this._viewportCount=6,this._viewports=[new Dt(2,1,1,1),new Dt(0,1,1,1),new Dt(3,1,1,1),new Dt(1,1,1,1),new Dt(3,0,1,1),new Dt(1,0,1,1)],this._cubeDirections=[new H(1,0,0),new H(-1,0,0),new H(0,0,1),new H(0,0,-1),new H(0,1,0),new H(0,-1,0)],this._cubeUps=[new H(0,1,0),new H(0,1,0),new H(0,1,0),new H(0,1,0),new H(0,0,1),new H(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,i=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),Rs.setFromMatrixPosition(e.matrixWorld),n.position.copy(Rs),bc.copy(n.position),bc.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(bc),n.updateMatrixWorld(),i.makeTranslation(-Rs.x,-Rs.y,-Rs.z),Tf.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Tf,n.coordinateSystem,n.reversedDepth)}}class _g extends pa{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new vg}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class ma extends Rh{constructor(e=-1,t=1,n=1,i=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let s=n-e,o=n+e,a=i+t,c=i-t;if(this.view!==null&&this.view.enabled){const f=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=f*this.view.offsetX,o=s+f*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class yg extends ru{constructor(){super(new ma(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class El extends pa{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Yt.DEFAULT_UP),this.updateMatrix(),this.target=new Yt,this.shadow=new yg}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Ns{static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}const Sc=new WeakMap;class xg extends os{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,o=Ci.get(`image-bitmap:${e}`);if(o!==void 0){if(s.manager.itemStart(e),o.then){o.then(f=>{if(Sc.has(o)===!0)i&&i(Sc.get(o)),s.manager.itemError(e),s.manager.itemEnd(e);else return t&&t(f),s.manager.itemEnd(e),f});return}return setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0),o}const a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;const c=fetch(e,a).then(function(f){return f.blob()}).then(function(f){return createImageBitmap(f,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(f){return Ci.add(`image-bitmap:${e}`,f),t&&t(f),s.manager.itemEnd(e),f}).catch(function(f){i&&i(f),Sc.set(c,f),Ci.remove(`image-bitmap:${e}`),s.manager.itemError(e),s.manager.itemEnd(e)});Ci.add(`image-bitmap:${e}`,c),s.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}class Mg extends yn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class bg{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}class Sg{constructor(e,t,n){this.binding=e,this.valueSize=n;let i,s,o;switch(t){case"quaternion":i=this._slerp,s=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,s=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,s=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=s,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){const n=this.buffer,i=this.valueSize,s=e*i+i;let o=this.cumulativeWeight;if(o===0){for(let a=0;a!==i;++a)n[s+a]=n[a];o=t}else{o+=t;const a=t/o;this._mixBufferRegion(n,s,0,a,i)}this.cumulativeWeight=o}accumulateAdditive(e){const t=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,i,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){const t=this.valueSize,n=this.buffer,i=e*t+t,s=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,s<1){const c=t*this._origIndex;this._mixBufferRegion(n,i,c,1-s,t)}o>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*t,1,t);for(let c=t,f=t+t;c!==f;++c)if(n[c]!==n[c+t]){a.setValue(n,i);break}}saveOriginalState(){const e=this.binding,t=this.buffer,n=this.valueSize,i=n*this._origIndex;e.getValue(t,i);for(let s=n,o=i;s!==o;++s)t[s]=t[i+s%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){const e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){const e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){const e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,i,s){if(i>=.5)for(let o=0;o!==s;++o)e[t+o]=e[n+o]}_slerp(e,t,n,i){ri.slerpFlat(e,t,e,t,e,n,i)}_slerpAdditive(e,t,n,i,s){const o=this._workIndex*s;ri.multiplyQuaternionsFlat(e,o,e,t,e,n),ri.slerpFlat(e,t,e,t,e,o,i)}_lerp(e,t,n,i,s){const o=1-i;for(let a=0;a!==s;++a){const c=t+a;e[c]=e[c]*o+e[n+a]*i}}_lerpAdditive(e,t,n,i,s){for(let o=0;o!==s;++o){const a=t+o;e[a]=e[a]+e[n+o]*i}}}const su="\\[\\]\\.:\\/",Eg=new RegExp("["+su+"]","g"),ou="[^"+su+"]",Tg="[^"+su.replace("\\.","")+"]",wg=/((?:WC+[\/:])*)/.source.replace("WC",ou),Ag=/(WCOD+)?/.source.replace("WCOD",Tg),Rg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ou),Cg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ou),Pg=new RegExp("^"+wg+Ag+Rg+Cg+"$"),Ig=["material","materials","bones","map"];class Dg{constructor(e,t,n){const i=n||Ut.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class Ut{constructor(e,t,n){this.path=t,this.parsedPath=n||Ut.parseTrackName(t),this.node=Ut.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new Ut.Composite(e,t,n):new Ut(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Eg,"")}static parseTrackName(e){const t=Pg.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){const s=n.nodeName.substring(i+1);Ig.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(s){for(let o=0;o<s.length;o++){const a=s[o];if(a.name===t||a.uuid===t)return a;const c=n(a.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,i=t.propertyName;let s=t.propertyIndex;if(e||(e=Ut.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let f=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===f){f=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(f!==void 0){if(e[f]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[f]}}const o=e[i];if(o===void 0){const f=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+f+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}Ut.Composite=Dg;Ut.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ut.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ut.prototype.GetterByBindingType=[Ut.prototype._getValue_direct,Ut.prototype._getValue_array,Ut.prototype._getValue_arrayElement,Ut.prototype._getValue_toArray];Ut.prototype.SetterByBindingTypeAndVersioning=[[Ut.prototype._setValue_direct,Ut.prototype._setValue_direct_setNeedsUpdate,Ut.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ut.prototype._setValue_array,Ut.prototype._setValue_array_setNeedsUpdate,Ut.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ut.prototype._setValue_arrayElement,Ut.prototype._setValue_arrayElement_setNeedsUpdate,Ut.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ut.prototype._setValue_fromArray,Ut.prototype._setValue_fromArray_setNeedsUpdate,Ut.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class Lg{constructor(e,t,n=null,i=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=i;const s=t.tracks,o=s.length,a=new Array(o),c={endingStart:Vr,endingEnd:Vr};for(let f=0;f!==o;++f){const h=s[f].createInterpolant(null);a[f]=h,h.settings=c}this._interpolantSettings=c,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=Fp,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){const i=this._clip.duration,s=e._clip.duration,o=s/i,a=i/s;e.warp(1,o,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){const e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){const i=this._mixer,s=i.time,o=this.timeScale;let a=this._timeScaleInterpolant;a===null&&(a=i._lendControlInterpolant(),this._timeScaleInterpolant=a);const c=a.parameterPositions,f=a.sampleValues;return c[0]=s,c[1]=s+n,f[0]=e/o,f[1]=t/o,this}stopWarping(){const e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,i){if(!this.enabled){this._updateWeight(e);return}const s=this._startTime;if(s!==null){const c=(e-s)*n;c<0||n===0?t=0:(this._startTime=null,t=n*c)}t*=this._updateTimeScale(e);const o=this._updateTime(t),a=this._updateWeight(e);if(a>0){const c=this._interpolants,f=this._propertyBindings;switch(this.blendMode){case Bp:for(let h=0,d=c.length;h!==d;++h)c[h].evaluate(o),f[h].accumulateAdditive(a);break;case Xl:default:for(let h=0,d=c.length;h!==d;++h)c[h].evaluate(o),f[h].accumulate(i,a)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;const n=this._weightInterpolant;if(n!==null){const i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;const n=this._timeScaleInterpolant;if(n!==null){const i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){const t=this._clip.duration,n=this.loop;let i=this.time+e,s=this._loopCount;const o=n===Op;if(e===0)return s===-1?i:o&&(s&1)===1?t-i:i;if(n===Np){s===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(i>=t)i=t;else if(i<0)i=0;else{this.time=i;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(s===-1&&(e>=0?(s=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),i>=t||i<0){const a=Math.floor(i/t);i-=t*a,s+=Math.abs(a);const c=this.repetitions-s;if(c<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=e>0?t:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(c===1){const f=e<0;this._setEndings(f,!f,o)}else this._setEndings(!1,!1,o);this._loopCount=s,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this.time=i;if(o&&(s&1)===1)return t-i}return i}_setEndings(e,t,n){const i=this._interpolantSettings;n?(i.endingStart=Hr,i.endingEnd=Hr):(e?i.endingStart=this.zeroSlopeAtStart?Hr:Vr:i.endingStart=Qo,t?i.endingEnd=this.zeroSlopeAtEnd?Hr:Vr:i.endingEnd=Qo)}_scheduleFading(e,t,n){const i=this._mixer,s=i.time;let o=this._weightInterpolant;o===null&&(o=i._lendControlInterpolant(),this._weightInterpolant=o);const a=o.parameterPositions,c=o.sampleValues;return a[0]=s,c[0]=t,a[1]=s+e,c[1]=n,this}}const Ug=new Float32Array(1);class kh extends yr{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){const n=e._localRoot||this._root,i=e._clip.tracks,s=i.length,o=e._propertyBindings,a=e._interpolants,c=n.uuid,f=this._bindingsByRootAndName;let h=f[c];h===void 0&&(h={},f[c]=h);for(let d=0;d!==s;++d){const p=i[d],v=p.name;let x=h[v];if(x!==void 0)++x.referenceCount,o[d]=x;else{if(x=o[d],x!==void 0){x._cacheIndex===null&&(++x.referenceCount,this._addInactiveBinding(x,c,v));continue}const b=t&&t._propertyBindings[d].binding.parsedPath;x=new Sg(Ut.create(n,v,b),p.ValueTypeName,p.getValueSize()),++x.referenceCount,this._addInactiveBinding(x,c,v),o[d]=x}a[d].resultBuffer=x.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){const n=(e._localRoot||this._root).uuid,i=e._clip.uuid,s=this._actionsByClip[i];this._bindAction(e,s&&s.knownActions[0]),this._addInactiveAction(e,i,n)}const t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){const s=t[n];s.useCount++===0&&(this._lendBinding(s),s.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){const t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){const s=t[n];--s.useCount===0&&(s.restoreOriginalState(),this._takeBackBinding(s))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;const e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){const t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){const i=this._actions,s=this._actionsByClip;let o=s[t];if(o===void 0)o={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,s[t]=o;else{const a=o.knownActions;e._byClipCacheIndex=a.length,a.push(e)}e._cacheIndex=i.length,i.push(e),o.actionByRoot[n]=e}_removeInactiveAction(e){const t=this._actions,n=t[t.length-1],i=e._cacheIndex;n._cacheIndex=i,t[i]=n,t.pop(),e._cacheIndex=null;const s=e._clip.uuid,o=this._actionsByClip,a=o[s],c=a.knownActions,f=c[c.length-1],h=e._byClipCacheIndex;f._byClipCacheIndex=h,c[h]=f,c.pop(),e._byClipCacheIndex=null;const d=a.actionByRoot,p=(e._localRoot||this._root).uuid;delete d[p],c.length===0&&delete o[s],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){const t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){const s=t[n];--s.referenceCount===0&&this._removeInactiveBinding(s)}}_lendAction(e){const t=this._actions,n=e._cacheIndex,i=this._nActiveActions++,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_takeBackAction(e){const t=this._actions,n=e._cacheIndex,i=--this._nActiveActions,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_addInactiveBinding(e,t,n){const i=this._bindingsByRootAndName,s=this._bindings;let o=i[t];o===void 0&&(o={},i[t]=o),o[n]=e,e._cacheIndex=s.length,s.push(e)}_removeInactiveBinding(e){const t=this._bindings,n=e.binding,i=n.rootNode.uuid,s=n.path,o=this._bindingsByRootAndName,a=o[i],c=t[t.length-1],f=e._cacheIndex;c._cacheIndex=f,t[f]=c,t.pop(),delete a[s],Object.keys(a).length===0&&delete o[i]}_lendBinding(e){const t=this._bindings,n=e._cacheIndex,i=this._nActiveBindings++,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_takeBackBinding(e){const t=this._bindings,n=e._cacheIndex,i=--this._nActiveBindings,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_lendControlInterpolant(){const e=this._controlInterpolants,t=this._nActiveControlInterpolants++;let n=e[t];return n===void 0&&(n=new Fh(new Float32Array(2),new Float32Array(2),1,Ug),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){const t=this._controlInterpolants,n=e.__cacheIndex,i=--this._nActiveControlInterpolants,s=t[i];e.__cacheIndex=i,t[i]=e,s.__cacheIndex=n,t[n]=s}clipAction(e,t,n){const i=t||this._root,s=i.uuid;let o=typeof e=="string"?Sl.findByName(i,e):e;const a=o!==null?o.uuid:e,c=this._actionsByClip[a];let f=null;if(n===void 0&&(o!==null?n=o.blendMode:n=Xl),c!==void 0){const d=c.actionByRoot[s];if(d!==void 0&&d.blendMode===n)return d;f=c.knownActions[0],o===null&&(o=f._clip)}if(o===null)return null;const h=new Lg(this,o,t,n);return this._bindAction(h,f),this._addInactiveAction(h,a,s),h}existingAction(e,t){const n=t||this._root,i=n.uuid,s=typeof e=="string"?Sl.findByName(n,e):e,o=s?s.uuid:e,a=this._actionsByClip[o];return a!==void 0&&a.actionByRoot[i]||null}stopAllAction(){const e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;const t=this._actions,n=this._nActiveActions,i=this.time+=e,s=Math.sign(e),o=this._accuIndex^=1;for(let f=0;f!==n;++f)t[f]._update(i,e,s,o);const a=this._bindings,c=this._nActiveBindings;for(let f=0;f!==c;++f)a[f].apply(o);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){const t=this._actions,n=e.uuid,i=this._actionsByClip,s=i[n];if(s!==void 0){const o=s.knownActions;for(let a=0,c=o.length;a!==c;++a){const f=o[a];this._deactivateAction(f);const h=f._cacheIndex,d=t[t.length-1];f._cacheIndex=null,f._byClipCacheIndex=null,d._cacheIndex=h,t[h]=d,t.pop(),this._removeInactiveBindingsForAction(f)}delete i[n]}}uncacheRoot(e){const t=e.uuid,n=this._actionsByClip;for(const o in n){const a=n[o].actionByRoot,c=a[t];c!==void 0&&(this._deactivateAction(c),this._removeInactiveAction(c))}const i=this._bindingsByRootAndName,s=i[t];if(s!==void 0)for(const o in s){const a=s[o];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(e,t){const n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}}const wf=new dt;class Tl{constructor(e,t,n=0,i=1/0){this.ray=new Xs(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new $l,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return wf.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(wf),this}intersectObject(e,t=!0,n=[]){return wl(e,this,n,t),n.sort(Af),n}intersectObjects(e,t=!0,n=[]){for(let i=0,s=e.length;i<s;i++)wl(e[i],this,n,t);return n.sort(Af),n}}function Af(r,e){return r.distance-e.distance}function wl(r,e,t,n){let i=!0;if(r.layers.test(e.layers)&&r.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){const s=r.children;for(let o=0,a=s.length;o<a;o++)wl(s[o],e,t,!0)}}function Rf(r,e,t,n){const i=Ng(n);switch(t){case vh:return r*e;case aa:return r*e/i.components*i.byteLength;case Hl:return r*e/i.components*i.byteLength;case yh:return r*e*2/i.components*i.byteLength;case Gl:return r*e*2/i.components*i.byteLength;case _h:return r*e*3/i.components*i.byteLength;case Bn:return r*e*4/i.components*i.byteLength;case Wl:return r*e*4/i.components*i.byteLength;case Ho:case Go:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case Wo:case Xo:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Kc:case qc:return Math.max(r,16)*Math.max(e,8)/4;case Xc:case jc:return Math.max(r,8)*Math.max(e,8)/2;case Yc:case $c:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case Zc:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Jc:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Qc:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case el:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case tl:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case nl:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case il:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case rl:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case sl:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case ol:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case al:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case cl:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case ll:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case ul:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case fl:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case hl:case dl:case pl:return Math.ceil(r/4)*Math.ceil(e/4)*16;case ml:case gl:return Math.ceil(r/4)*Math.ceil(e/4)*8;case vl:case _l:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Ng(r){switch(r){case oi:case dh:return{byteLength:1,components:1};case Os:case ph:case _r:return{byteLength:2,components:1};case zl:case Vl:return{byteLength:2,components:4};case vr:case kl:case ni:return{byteLength:4,components:1};case mh:case gh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ol}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ol);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function zh(){let r=null,e=!1,t=null,n=null;function i(s,o){t(s,o),n=r.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=r.requestAnimationFrame(i),e=!0)},stop:function(){r.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){r=s}}}function Fg(r){const e=new WeakMap;function t(a,c){const f=a.array,h=a.usage,d=f.byteLength,p=r.createBuffer();r.bindBuffer(c,p),r.bufferData(c,f,h),a.onUploadCallback();let v;if(f instanceof Float32Array)v=r.FLOAT;else if(typeof Float16Array<"u"&&f instanceof Float16Array)v=r.HALF_FLOAT;else if(f instanceof Uint16Array)a.isFloat16BufferAttribute?v=r.HALF_FLOAT:v=r.UNSIGNED_SHORT;else if(f instanceof Int16Array)v=r.SHORT;else if(f instanceof Uint32Array)v=r.UNSIGNED_INT;else if(f instanceof Int32Array)v=r.INT;else if(f instanceof Int8Array)v=r.BYTE;else if(f instanceof Uint8Array)v=r.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)v=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:p,type:v,bytesPerElement:f.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,c,f){const h=c.array,d=c.updateRanges;if(r.bindBuffer(f,a),d.length===0)r.bufferSubData(f,0,h);else{d.sort((v,x)=>v.start-x.start);let p=0;for(let v=1;v<d.length;v++){const x=d[p],b=d[v];b.start<=x.start+x.count+1?x.count=Math.max(x.count,b.start+b.count-x.start):(++p,d[p]=b)}d.length=p+1;for(let v=0,x=d.length;v<x;v++){const b=d[v];r.bufferSubData(f,b.start*h.BYTES_PER_ELEMENT,h,b.start,b.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=e.get(a);c&&(r.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const f=e.get(a);if(f===void 0)e.set(a,t(a,c));else if(f.version<a.version){if(f.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(f.buffer,a,c),f.version=a.version}}return{get:i,remove:s,update:o}}var Og=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Bg=`#ifdef USE_ALPHAHASH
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
#endif`,kg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,zg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Vg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Hg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Gg=`#ifdef USE_AOMAP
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
#endif`,Wg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Xg=`#ifdef USE_BATCHING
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
#endif`,Kg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,jg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,qg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Yg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,$g=`#ifdef USE_IRIDESCENCE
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
#endif`,Zg=`#ifdef USE_BUMPMAP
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
#endif`,Jg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Qg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ev=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,tv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,nv=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,iv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,rv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,sv=`#if defined( USE_COLOR_ALPHA )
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
#endif`,ov=`#define PI 3.141592653589793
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
} // validated`,av=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,cv=`vec3 transformedNormal = objectNormal;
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
#endif`,lv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,uv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,fv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,hv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,dv="gl_FragColor = linearToOutputTexel( gl_FragColor );",pv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,mv=`#ifdef USE_ENVMAP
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
#endif`,gv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,vv=`#ifdef USE_ENVMAP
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
#endif`,_v=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,yv=`#ifdef USE_ENVMAP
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
#endif`,xv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Mv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,bv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Sv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ev=`#ifdef USE_GRADIENTMAP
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
}`,Tv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,wv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Av=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Rv=`uniform bool receiveShadow;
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
#endif`,Cv=`#ifdef USE_ENVMAP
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
#endif`,Pv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Iv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Dv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Lv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Uv=`PhysicalMaterial material;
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
#endif`,Nv=`struct PhysicalMaterial {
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
}`,Fv=`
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
#endif`,Ov=`#if defined( RE_IndirectDiffuse )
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
#endif`,Bv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,kv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,zv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Hv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Gv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Wv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Xv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Kv=`#if defined( USE_POINTS_UV )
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
#endif`,jv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,qv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Yv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,$v=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Zv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Jv=`#ifdef USE_MORPHTARGETS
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
#endif`,Qv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,e_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,t_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,n_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,i_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,r_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,s_=`#ifdef USE_NORMALMAP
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
#endif`,o_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,a_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,c_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,l_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,u_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,f_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,h_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,d_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,p_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,m_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,g_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,v_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,__=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,y_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,x_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,M_=`float getShadowMask() {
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
}`,b_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,S_=`#ifdef USE_SKINNING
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
#endif`,E_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,T_=`#ifdef USE_SKINNING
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
#endif`,w_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,A_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,R_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,C_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,P_=`#ifdef USE_TRANSMISSION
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
#endif`,I_=`#ifdef USE_TRANSMISSION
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
#endif`,D_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,L_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,U_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,N_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const F_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,O_=`uniform sampler2D t2D;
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
}`,B_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,k_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,z_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,V_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,H_=`#include <common>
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
}`,G_=`#if DEPTH_PACKING == 3200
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
}`,W_=`#define DISTANCE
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
}`,X_=`#define DISTANCE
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
}`,K_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,j_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,q_=`uniform float scale;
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
}`,Y_=`uniform vec3 diffuse;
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
}`,$_=`#include <common>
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
}`,Z_=`uniform vec3 diffuse;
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
}`,J_=`#define LAMBERT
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
}`,Q_=`#define LAMBERT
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
}`,e0=`#define MATCAP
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
}`,t0=`#define MATCAP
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
}`,n0=`#define NORMAL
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
}`,i0=`#define NORMAL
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
}`,r0=`#define PHONG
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
}`,s0=`#define PHONG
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
}`,o0=`#define STANDARD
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
}`,a0=`#define STANDARD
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
}`,c0=`#define TOON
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
}`,l0=`#define TOON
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
}`,u0=`uniform float size;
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
}`,f0=`uniform vec3 diffuse;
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
}`,h0=`#include <common>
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
}`,d0=`uniform vec3 color;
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
}`,p0=`uniform float rotation;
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
}`,m0=`uniform vec3 diffuse;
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
}`,xt={alphahash_fragment:Og,alphahash_pars_fragment:Bg,alphamap_fragment:kg,alphamap_pars_fragment:zg,alphatest_fragment:Vg,alphatest_pars_fragment:Hg,aomap_fragment:Gg,aomap_pars_fragment:Wg,batching_pars_vertex:Xg,batching_vertex:Kg,begin_vertex:jg,beginnormal_vertex:qg,bsdfs:Yg,iridescence_fragment:$g,bumpmap_pars_fragment:Zg,clipping_planes_fragment:Jg,clipping_planes_pars_fragment:Qg,clipping_planes_pars_vertex:ev,clipping_planes_vertex:tv,color_fragment:nv,color_pars_fragment:iv,color_pars_vertex:rv,color_vertex:sv,common:ov,cube_uv_reflection_fragment:av,defaultnormal_vertex:cv,displacementmap_pars_vertex:lv,displacementmap_vertex:uv,emissivemap_fragment:fv,emissivemap_pars_fragment:hv,colorspace_fragment:dv,colorspace_pars_fragment:pv,envmap_fragment:mv,envmap_common_pars_fragment:gv,envmap_pars_fragment:vv,envmap_pars_vertex:_v,envmap_physical_pars_fragment:Cv,envmap_vertex:yv,fog_vertex:xv,fog_pars_vertex:Mv,fog_fragment:bv,fog_pars_fragment:Sv,gradientmap_pars_fragment:Ev,lightmap_pars_fragment:Tv,lights_lambert_fragment:wv,lights_lambert_pars_fragment:Av,lights_pars_begin:Rv,lights_toon_fragment:Pv,lights_toon_pars_fragment:Iv,lights_phong_fragment:Dv,lights_phong_pars_fragment:Lv,lights_physical_fragment:Uv,lights_physical_pars_fragment:Nv,lights_fragment_begin:Fv,lights_fragment_maps:Ov,lights_fragment_end:Bv,logdepthbuf_fragment:kv,logdepthbuf_pars_fragment:zv,logdepthbuf_pars_vertex:Vv,logdepthbuf_vertex:Hv,map_fragment:Gv,map_pars_fragment:Wv,map_particle_fragment:Xv,map_particle_pars_fragment:Kv,metalnessmap_fragment:jv,metalnessmap_pars_fragment:qv,morphinstance_vertex:Yv,morphcolor_vertex:$v,morphnormal_vertex:Zv,morphtarget_pars_vertex:Jv,morphtarget_vertex:Qv,normal_fragment_begin:e_,normal_fragment_maps:t_,normal_pars_fragment:n_,normal_pars_vertex:i_,normal_vertex:r_,normalmap_pars_fragment:s_,clearcoat_normal_fragment_begin:o_,clearcoat_normal_fragment_maps:a_,clearcoat_pars_fragment:c_,iridescence_pars_fragment:l_,opaque_fragment:u_,packing:f_,premultiplied_alpha_fragment:h_,project_vertex:d_,dithering_fragment:p_,dithering_pars_fragment:m_,roughnessmap_fragment:g_,roughnessmap_pars_fragment:v_,shadowmap_pars_fragment:__,shadowmap_pars_vertex:y_,shadowmap_vertex:x_,shadowmask_pars_fragment:M_,skinbase_vertex:b_,skinning_pars_vertex:S_,skinning_vertex:E_,skinnormal_vertex:T_,specularmap_fragment:w_,specularmap_pars_fragment:A_,tonemapping_fragment:R_,tonemapping_pars_fragment:C_,transmission_fragment:P_,transmission_pars_fragment:I_,uv_pars_fragment:D_,uv_pars_vertex:L_,uv_vertex:U_,worldpos_vertex:N_,background_vert:F_,background_frag:O_,backgroundCube_vert:B_,backgroundCube_frag:k_,cube_vert:z_,cube_frag:V_,depth_vert:H_,depth_frag:G_,distanceRGBA_vert:W_,distanceRGBA_frag:X_,equirect_vert:K_,equirect_frag:j_,linedashed_vert:q_,linedashed_frag:Y_,meshbasic_vert:$_,meshbasic_frag:Z_,meshlambert_vert:J_,meshlambert_frag:Q_,meshmatcap_vert:e0,meshmatcap_frag:t0,meshnormal_vert:n0,meshnormal_frag:i0,meshphong_vert:r0,meshphong_frag:s0,meshphysical_vert:o0,meshphysical_frag:a0,meshtoon_vert:c0,meshtoon_frag:l0,points_vert:u0,points_frag:f0,shadow_vert:h0,shadow_frag:d0,sprite_vert:p0,sprite_frag:m0},Ue={common:{diffuse:{value:new ct(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new vt},alphaMap:{value:null},alphaMapTransform:{value:new vt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new vt}},envmap:{envMap:{value:null},envMapRotation:{value:new vt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new vt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new vt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new vt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new vt},normalScale:{value:new ht(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new vt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new vt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new vt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new vt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ct(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ct(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new vt},alphaTest:{value:0},uvTransform:{value:new vt}},sprite:{diffuse:{value:new ct(16777215)},opacity:{value:1},center:{value:new ht(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new vt},alphaMap:{value:null},alphaMapTransform:{value:new vt},alphaTest:{value:0}}},di={basic:{uniforms:Sn([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.fog]),vertexShader:xt.meshbasic_vert,fragmentShader:xt.meshbasic_frag},lambert:{uniforms:Sn([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,Ue.lights,{emissive:{value:new ct(0)}}]),vertexShader:xt.meshlambert_vert,fragmentShader:xt.meshlambert_frag},phong:{uniforms:Sn([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,Ue.lights,{emissive:{value:new ct(0)},specular:{value:new ct(1118481)},shininess:{value:30}}]),vertexShader:xt.meshphong_vert,fragmentShader:xt.meshphong_frag},standard:{uniforms:Sn([Ue.common,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.roughnessmap,Ue.metalnessmap,Ue.fog,Ue.lights,{emissive:{value:new ct(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:xt.meshphysical_vert,fragmentShader:xt.meshphysical_frag},toon:{uniforms:Sn([Ue.common,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.gradientmap,Ue.fog,Ue.lights,{emissive:{value:new ct(0)}}]),vertexShader:xt.meshtoon_vert,fragmentShader:xt.meshtoon_frag},matcap:{uniforms:Sn([Ue.common,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,{matcap:{value:null}}]),vertexShader:xt.meshmatcap_vert,fragmentShader:xt.meshmatcap_frag},points:{uniforms:Sn([Ue.points,Ue.fog]),vertexShader:xt.points_vert,fragmentShader:xt.points_frag},dashed:{uniforms:Sn([Ue.common,Ue.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:xt.linedashed_vert,fragmentShader:xt.linedashed_frag},depth:{uniforms:Sn([Ue.common,Ue.displacementmap]),vertexShader:xt.depth_vert,fragmentShader:xt.depth_frag},normal:{uniforms:Sn([Ue.common,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,{opacity:{value:1}}]),vertexShader:xt.meshnormal_vert,fragmentShader:xt.meshnormal_frag},sprite:{uniforms:Sn([Ue.sprite,Ue.fog]),vertexShader:xt.sprite_vert,fragmentShader:xt.sprite_frag},background:{uniforms:{uvTransform:{value:new vt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:xt.background_vert,fragmentShader:xt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new vt}},vertexShader:xt.backgroundCube_vert,fragmentShader:xt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:xt.cube_vert,fragmentShader:xt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:xt.equirect_vert,fragmentShader:xt.equirect_frag},distanceRGBA:{uniforms:Sn([Ue.common,Ue.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:xt.distanceRGBA_vert,fragmentShader:xt.distanceRGBA_frag},shadow:{uniforms:Sn([Ue.lights,Ue.fog,{color:{value:new ct(0)},opacity:{value:1}}]),vertexShader:xt.shadow_vert,fragmentShader:xt.shadow_frag}};di.physical={uniforms:Sn([di.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new vt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new vt},clearcoatNormalScale:{value:new ht(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new vt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new vt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new vt},sheen:{value:0},sheenColor:{value:new ct(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new vt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new vt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new vt},transmissionSamplerSize:{value:new ht},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new vt},attenuationDistance:{value:0},attenuationColor:{value:new ct(0)},specularColor:{value:new ct(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new vt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new vt},anisotropyVector:{value:new ht},anisotropyMap:{value:null},anisotropyMapTransform:{value:new vt}}]),vertexShader:xt.meshphysical_vert,fragmentShader:xt.meshphysical_frag};const Bo={r:0,b:0,g:0},fr=new ci,g0=new dt;function v0(r,e,t,n,i,s,o){const a=new ct(0);let c=s===!0?0:1,f,h,d=null,p=0,v=null;function x(A){let E=A.isScene===!0?A.background:null;return E&&E.isTexture&&(E=(A.backgroundBlurriness>0?t:e).get(E)),E}function b(A){let E=!1;const D=x(A);D===null?g(a,c):D&&D.isColor&&(g(D,1),E=!0);const F=r.xr.getEnvironmentBlendMode();F==="additive"?n.buffers.color.setClear(0,0,0,1,o):F==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(r.autoClear||E)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function _(A,E){const D=x(E);D&&(D.isCubeTexture||D.mapping===oa)?(h===void 0&&(h=new xn(new Ks(1,1,1),new Kn({name:"BackgroundCubeMaterial",uniforms:Qr(di.backgroundCube.uniforms),vertexShader:di.backgroundCube.vertexShader,fragmentShader:di.backgroundCube.fragmentShader,side:Pn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(F,O,z){this.matrixWorld.copyPosition(z.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),fr.copy(E.backgroundRotation),fr.x*=-1,fr.y*=-1,fr.z*=-1,D.isCubeTexture&&D.isRenderTargetTexture===!1&&(fr.y*=-1,fr.z*=-1),h.material.uniforms.envMap.value=D,h.material.uniforms.flipEnvMap.value=D.isCubeTexture&&D.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(g0.makeRotationFromEuler(fr)),h.material.toneMapped=It.getTransfer(D.colorSpace)!==Bt,(d!==D||p!==D.version||v!==r.toneMapping)&&(h.material.needsUpdate=!0,d=D,p=D.version,v=r.toneMapping),h.layers.enableAll(),A.unshift(h,h.geometry,h.material,0,0,null)):D&&D.isTexture&&(f===void 0&&(f=new xn(new fa(2,2),new Kn({name:"BackgroundMaterial",uniforms:Qr(di.background.uniforms),vertexShader:di.background.vertexShader,fragmentShader:di.background.fragmentShader,side:Ii,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),Object.defineProperty(f.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(f)),f.material.uniforms.t2D.value=D,f.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,f.material.toneMapped=It.getTransfer(D.colorSpace)!==Bt,D.matrixAutoUpdate===!0&&D.updateMatrix(),f.material.uniforms.uvTransform.value.copy(D.matrix),(d!==D||p!==D.version||v!==r.toneMapping)&&(f.material.needsUpdate=!0,d=D,p=D.version,v=r.toneMapping),f.layers.enableAll(),A.unshift(f,f.geometry,f.material,0,0,null))}function g(A,E){A.getRGB(Bo,Ah(r)),n.buffers.color.setClear(Bo.r,Bo.g,Bo.b,E,o)}function T(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0)}return{getClearColor:function(){return a},setClearColor:function(A,E=1){a.set(A),c=E,g(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(A){c=A,g(a,c)},render:b,addToRenderList:_,dispose:T}}function _0(r,e){const t=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=p(null);let s=i,o=!1;function a(w,B,X,J,ne){let ae=!1;const se=d(J,X,B);s!==se&&(s=se,f(s.object)),ae=v(w,J,X,ne),ae&&x(w,J,X,ne),ne!==null&&e.update(ne,r.ELEMENT_ARRAY_BUFFER),(ae||o)&&(o=!1,E(w,B,X,J),ne!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(ne).buffer))}function c(){return r.createVertexArray()}function f(w){return r.bindVertexArray(w)}function h(w){return r.deleteVertexArray(w)}function d(w,B,X){const J=X.wireframe===!0;let ne=n[w.id];ne===void 0&&(ne={},n[w.id]=ne);let ae=ne[B.id];ae===void 0&&(ae={},ne[B.id]=ae);let se=ae[J];return se===void 0&&(se=p(c()),ae[J]=se),se}function p(w){const B=[],X=[],J=[];for(let ne=0;ne<t;ne++)B[ne]=0,X[ne]=0,J[ne]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:X,attributeDivisors:J,object:w,attributes:{},index:null}}function v(w,B,X,J){const ne=s.attributes,ae=B.attributes;let se=0;const Me=X.getAttributes();for(const ie in Me)if(Me[ie].location>=0){const Ne=ne[ie];let Qe=ae[ie];if(Qe===void 0&&(ie==="instanceMatrix"&&w.instanceMatrix&&(Qe=w.instanceMatrix),ie==="instanceColor"&&w.instanceColor&&(Qe=w.instanceColor)),Ne===void 0||Ne.attribute!==Qe||Qe&&Ne.data!==Qe.data)return!0;se++}return s.attributesNum!==se||s.index!==J}function x(w,B,X,J){const ne={},ae=B.attributes;let se=0;const Me=X.getAttributes();for(const ie in Me)if(Me[ie].location>=0){let Ne=ae[ie];Ne===void 0&&(ie==="instanceMatrix"&&w.instanceMatrix&&(Ne=w.instanceMatrix),ie==="instanceColor"&&w.instanceColor&&(Ne=w.instanceColor));const Qe={};Qe.attribute=Ne,Ne&&Ne.data&&(Qe.data=Ne.data),ne[ie]=Qe,se++}s.attributes=ne,s.attributesNum=se,s.index=J}function b(){const w=s.newAttributes;for(let B=0,X=w.length;B<X;B++)w[B]=0}function _(w){g(w,0)}function g(w,B){const X=s.newAttributes,J=s.enabledAttributes,ne=s.attributeDivisors;X[w]=1,J[w]===0&&(r.enableVertexAttribArray(w),J[w]=1),ne[w]!==B&&(r.vertexAttribDivisor(w,B),ne[w]=B)}function T(){const w=s.newAttributes,B=s.enabledAttributes;for(let X=0,J=B.length;X<J;X++)B[X]!==w[X]&&(r.disableVertexAttribArray(X),B[X]=0)}function A(w,B,X,J,ne,ae,se){se===!0?r.vertexAttribIPointer(w,B,X,ne,ae):r.vertexAttribPointer(w,B,X,J,ne,ae)}function E(w,B,X,J){b();const ne=J.attributes,ae=X.getAttributes(),se=B.defaultAttributeValues;for(const Me in ae){const ie=ae[Me];if(ie.location>=0){let we=ne[Me];if(we===void 0&&(Me==="instanceMatrix"&&w.instanceMatrix&&(we=w.instanceMatrix),Me==="instanceColor"&&w.instanceColor&&(we=w.instanceColor)),we!==void 0){const Ne=we.normalized,Qe=we.itemSize,_t=e.get(we);if(_t===void 0)continue;const Lt=_t.buffer,Ht=_t.type,Mt=_t.bytesPerElement,fe=Ht===r.INT||Ht===r.UNSIGNED_INT||we.gpuType===kl;if(we.isInterleavedBufferAttribute){const ye=we.data,Ve=ye.stride,lt=we.offset;if(ye.isInstancedInterleavedBuffer){for(let Ze=0;Ze<ie.locationSize;Ze++)g(ie.location+Ze,ye.meshPerAttribute);w.isInstancedMesh!==!0&&J._maxInstanceCount===void 0&&(J._maxInstanceCount=ye.meshPerAttribute*ye.count)}else for(let Ze=0;Ze<ie.locationSize;Ze++)_(ie.location+Ze);r.bindBuffer(r.ARRAY_BUFFER,Lt);for(let Ze=0;Ze<ie.locationSize;Ze++)A(ie.location+Ze,Qe/ie.locationSize,Ht,Ne,Ve*Mt,(lt+Qe/ie.locationSize*Ze)*Mt,fe)}else{if(we.isInstancedBufferAttribute){for(let ye=0;ye<ie.locationSize;ye++)g(ie.location+ye,we.meshPerAttribute);w.isInstancedMesh!==!0&&J._maxInstanceCount===void 0&&(J._maxInstanceCount=we.meshPerAttribute*we.count)}else for(let ye=0;ye<ie.locationSize;ye++)_(ie.location+ye);r.bindBuffer(r.ARRAY_BUFFER,Lt);for(let ye=0;ye<ie.locationSize;ye++)A(ie.location+ye,Qe/ie.locationSize,Ht,Ne,Qe*Mt,Qe/ie.locationSize*ye*Mt,fe)}}else if(se!==void 0){const Ne=se[Me];if(Ne!==void 0)switch(Ne.length){case 2:r.vertexAttrib2fv(ie.location,Ne);break;case 3:r.vertexAttrib3fv(ie.location,Ne);break;case 4:r.vertexAttrib4fv(ie.location,Ne);break;default:r.vertexAttrib1fv(ie.location,Ne)}}}}T()}function D(){z();for(const w in n){const B=n[w];for(const X in B){const J=B[X];for(const ne in J)h(J[ne].object),delete J[ne];delete B[X]}delete n[w]}}function F(w){if(n[w.id]===void 0)return;const B=n[w.id];for(const X in B){const J=B[X];for(const ne in J)h(J[ne].object),delete J[ne];delete B[X]}delete n[w.id]}function O(w){for(const B in n){const X=n[B];if(X[w.id]===void 0)continue;const J=X[w.id];for(const ne in J)h(J[ne].object),delete J[ne];delete X[w.id]}}function z(){P(),o=!0,s!==i&&(s=i,f(s.object))}function P(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:z,resetDefaultState:P,dispose:D,releaseStatesOfGeometry:F,releaseStatesOfProgram:O,initAttributes:b,enableAttribute:_,disableUnusedAttributes:T}}function y0(r,e,t){let n;function i(f){n=f}function s(f,h){r.drawArrays(n,f,h),t.update(h,n,1)}function o(f,h,d){d!==0&&(r.drawArraysInstanced(n,f,h,d),t.update(h,n,d))}function a(f,h,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,f,0,h,0,d);let v=0;for(let x=0;x<d;x++)v+=h[x];t.update(v,n,1)}function c(f,h,d,p){if(d===0)return;const v=e.get("WEBGL_multi_draw");if(v===null)for(let x=0;x<f.length;x++)o(f[x],h[x],p[x]);else{v.multiDrawArraysInstancedWEBGL(n,f,0,h,0,p,0,d);let x=0;for(let b=0;b<d;b++)x+=h[b]*p[b];t.update(x,n,1)}}this.setMode=i,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function x0(r,e,t,n){let i;function s(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){const O=e.get("EXT_texture_filter_anisotropic");i=r.getParameter(O.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(O){return!(O!==Bn&&n.convert(O)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(O){const z=O===_r&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(O!==oi&&n.convert(O)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&O!==ni&&!z)}function c(O){if(O==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";O="mediump"}return O==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let f=t.precision!==void 0?t.precision:"highp";const h=c(f);h!==f&&(console.warn("THREE.WebGLRenderer:",f,"not supported, using",h,"instead."),f=h);const d=t.logarithmicDepthBuffer===!0,p=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),v=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),x=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=r.getParameter(r.MAX_TEXTURE_SIZE),_=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),g=r.getParameter(r.MAX_VERTEX_ATTRIBS),T=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),A=r.getParameter(r.MAX_VARYING_VECTORS),E=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),D=x>0,F=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:f,logarithmicDepthBuffer:d,reversedDepthBuffer:p,maxTextures:v,maxVertexTextures:x,maxTextureSize:b,maxCubemapSize:_,maxAttributes:g,maxVertexUniforms:T,maxVaryings:A,maxFragmentUniforms:E,vertexTextures:D,maxSamples:F}}function M0(r){const e=this;let t=null,n=0,i=!1,s=!1;const o=new ji,a=new vt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,p){const v=d.length!==0||p||n!==0||i;return i=p,n=d.length,v},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,p){t=h(d,p,0)},this.setState=function(d,p,v){const x=d.clippingPlanes,b=d.clipIntersection,_=d.clipShadows,g=r.get(d);if(!i||x===null||x.length===0||s&&!_)s?h(null):f();else{const T=s?0:n,A=T*4;let E=g.clippingState||null;c.value=E,E=h(x,p,A,v);for(let D=0;D!==A;++D)E[D]=t[D];g.clippingState=E,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=T}};function f(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,p,v,x){const b=d!==null?d.length:0;let _=null;if(b!==0){if(_=c.value,x!==!0||_===null){const g=v+b*4,T=p.matrixWorldInverse;a.getNormalMatrix(T),(_===null||_.length<g)&&(_=new Float32Array(g));for(let A=0,E=v;A!==b;++A,E+=4)o.copy(d[A]).applyMatrix4(T,a),o.normal.toArray(_,E),_[E+3]=o.constant}c.value=_,c.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,_}}function b0(r){let e=new WeakMap;function t(o,a){return a===Gc?o.mapping=$r:a===Wc&&(o.mapping=Zr),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===Gc||a===Wc)if(e.has(o)){const c=e.get(o).texture;return t(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const f=new zm(c.height);return f.fromEquirectangularTexture(r,o),e.set(o,f),o.addEventListener("dispose",i),t(f.texture,o.mapping)}else return null}}return o}function i(o){const a=o.target;a.removeEventListener("dispose",i);const c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}const Gr=4,Cf=[.125,.215,.35,.446,.526,.582],gr=20,Ec=new ma,Pf=new ct;let Tc=null,wc=0,Ac=0,Rc=!1;const pr=(1+Math.sqrt(5))/2,kr=1/pr,If=[new H(-pr,kr,0),new H(pr,kr,0),new H(-kr,0,pr),new H(kr,0,pr),new H(0,pr,-kr),new H(0,pr,kr),new H(-1,1,-1),new H(1,1,-1),new H(-1,1,1),new H(1,1,1)],S0=new H;class Df{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100,s={}){const{size:o=256,position:a=S0}=s;Tc=this._renderer.getRenderTarget(),wc=this._renderer.getActiveCubeFace(),Ac=this._renderer.getActiveMipmapLevel(),Rc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,i,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Nf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Uf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Tc,wc,Ac),this._renderer.xr.enabled=Rc,e.scissorTest=!1,ko(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===$r||e.mapping===Zr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Tc=this._renderer.getRenderTarget(),wc=this._renderer.getActiveCubeFace(),Ac=this._renderer.getActiveMipmapLevel(),Rc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:hn,minFilter:hn,generateMipmaps:!1,type:_r,format:Bn,colorSpace:An,depthBuffer:!1},i=Lf(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Lf(e,t,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=E0(s)),this._blurMaterial=T0(s,e,t)}return i}_compileMaterial(e){const t=new xn(this._lodPlanes[0],e);this._renderer.compile(t,Ec)}_sceneToCubeUV(e,t,n,i,s){const c=new yn(90,1,t,n),f=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,p=d.autoClear,v=d.toneMapping;d.getClearColor(Pf),d.toneMapping=Ji,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(i),d.clearDepth(),d.setRenderTarget(null));const b=new Ai({name:"PMREM.Background",side:Pn,depthWrite:!1,depthTest:!1}),_=new xn(new Ks,b);let g=!1;const T=e.background;T?T.isColor&&(b.color.copy(T),e.background=null,g=!0):(b.color.copy(Pf),g=!0);for(let A=0;A<6;A++){const E=A%3;E===0?(c.up.set(0,f[A],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+h[A],s.y,s.z)):E===1?(c.up.set(0,0,f[A]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+h[A],s.z)):(c.up.set(0,f[A],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+h[A]));const D=this._cubeSize;ko(i,E*D,A>2?D:0,D,D),d.setRenderTarget(i),g&&d.render(_,c),d.render(e,c)}_.geometry.dispose(),_.material.dispose(),d.toneMapping=v,d.autoClear=p,e.background=T}_textureToCubeUV(e,t){const n=this._renderer,i=e.mapping===$r||e.mapping===Zr;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Nf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Uf());const s=i?this._cubemapMaterial:this._equirectMaterial,o=new xn(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;const c=this._cubeSize;ko(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,Ec)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const i=this._lodPlanes.length;for(let s=1;s<i;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=If[(i-s-1)%If.length];this._blur(e,s-1,s,o,a)}t.autoClear=n}_blur(e,t,n,i,s){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",s),this._halfBlur(o,e,n,n,i,"longitudinal",s)}_halfBlur(e,t,n,i,s,o,a){const c=this._renderer,f=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,d=new xn(this._lodPlanes[i],f),p=f.uniforms,v=this._sizeLods[n]-1,x=isFinite(s)?Math.PI/(2*v):2*Math.PI/(2*gr-1),b=s/x,_=isFinite(s)?1+Math.floor(h*b):gr;_>gr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${_} samples when the maximum is set to ${gr}`);const g=[];let T=0;for(let O=0;O<gr;++O){const z=O/b,P=Math.exp(-z*z/2);g.push(P),O===0?T+=P:O<_&&(T+=2*P)}for(let O=0;O<g.length;O++)g[O]=g[O]/T;p.envMap.value=e.texture,p.samples.value=_,p.weights.value=g,p.latitudinal.value=o==="latitudinal",a&&(p.poleAxis.value=a);const{_lodMax:A}=this;p.dTheta.value=x,p.mipInt.value=A-n;const E=this._sizeLods[i],D=3*E*(i>A-Gr?i-A+Gr:0),F=4*(this._cubeSize-E);ko(t,D,F,3*E,2*E),c.setRenderTarget(t),c.render(d,Ec)}}function E0(r){const e=[],t=[],n=[];let i=r;const s=r-Gr+1+Cf.length;for(let o=0;o<s;o++){const a=Math.pow(2,i);t.push(a);let c=1/a;o>r-Gr?c=Cf[o-r+Gr-1]:o===0&&(c=0),n.push(c);const f=1/(a-2),h=-f,d=1+f,p=[h,h,d,h,d,d,h,h,d,d,h,d],v=6,x=6,b=3,_=2,g=1,T=new Float32Array(b*x*v),A=new Float32Array(_*x*v),E=new Float32Array(g*x*v);for(let F=0;F<v;F++){const O=F%3*2/3-1,z=F>2?0:-1,P=[O,z,0,O+2/3,z,0,O+2/3,z+1,0,O,z,0,O+2/3,z+1,0,O,z+1,0];T.set(P,b*x*F),A.set(p,_*x*F);const w=[F,F,F,F,F,F];E.set(w,g*x*F)}const D=new Rn;D.setAttribute("position",new wn(T,b)),D.setAttribute("uv",new wn(A,_)),D.setAttribute("faceIndex",new wn(E,g)),e.push(D),i>Gr&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Lf(r,e,t){const n=new ai(r,e,t);return n.texture.mapping=oa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ko(r,e,t,n,i){r.viewport.set(e,t,n,i),r.scissor.set(e,t,n,i)}function T0(r,e,t){const n=new Float32Array(gr),i=new H(0,1,0);return new Kn({name:"SphericalGaussianBlur",defines:{n:gr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:au(),fragmentShader:`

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
		`,blending:Zi,depthTest:!1,depthWrite:!1})}function Uf(){return new Kn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:au(),fragmentShader:`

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
		`,blending:Zi,depthTest:!1,depthWrite:!1})}function Nf(){return new Kn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:au(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Zi,depthTest:!1,depthWrite:!1})}function au(){return`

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
	`}function w0(r){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){const c=a.mapping,f=c===Gc||c===Wc,h=c===$r||c===Zr;if(f||h){let d=e.get(a);const p=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==p)return t===null&&(t=new Df(r)),d=f?t.fromEquirectangular(a,d):t.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),d.texture;if(d!==void 0)return d.texture;{const v=a.image;return f&&v&&v.height>0||h&&v&&i(v)?(t===null&&(t=new Df(r)),d=f?t.fromEquirectangular(a):t.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),a.addEventListener("dispose",s),d.texture):null}}}return a}function i(a){let c=0;const f=6;for(let h=0;h<f;h++)a[h]!==void 0&&c++;return c===f}function s(a){const c=a.target;c.removeEventListener("dispose",s);const f=e.get(c);f!==void 0&&(e.delete(c),f.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function A0(r){const e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const i=t(n);return i===null&&Ws("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function R0(r,e,t,n){const i={},s=new WeakMap;function o(d){const p=d.target;p.index!==null&&e.remove(p.index);for(const x in p.attributes)e.remove(p.attributes[x]);p.removeEventListener("dispose",o),delete i[p.id];const v=s.get(p);v&&(e.remove(v),s.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function a(d,p){return i[p.id]===!0||(p.addEventListener("dispose",o),i[p.id]=!0,t.memory.geometries++),p}function c(d){const p=d.attributes;for(const v in p)e.update(p[v],r.ARRAY_BUFFER)}function f(d){const p=[],v=d.index,x=d.attributes.position;let b=0;if(v!==null){const T=v.array;b=v.version;for(let A=0,E=T.length;A<E;A+=3){const D=T[A+0],F=T[A+1],O=T[A+2];p.push(D,F,F,O,O,D)}}else if(x!==void 0){const T=x.array;b=x.version;for(let A=0,E=T.length/3-1;A<E;A+=3){const D=A+0,F=A+1,O=A+2;p.push(D,F,F,O,O,D)}}else return;const _=new(bh(p)?wh:Th)(p,1);_.version=b;const g=s.get(d);g&&e.remove(g),s.set(d,_)}function h(d){const p=s.get(d);if(p){const v=d.index;v!==null&&p.version<v.version&&f(d)}else f(d);return s.get(d)}return{get:a,update:c,getWireframeAttribute:h}}function C0(r,e,t){let n;function i(p){n=p}let s,o;function a(p){s=p.type,o=p.bytesPerElement}function c(p,v){r.drawElements(n,v,s,p*o),t.update(v,n,1)}function f(p,v,x){x!==0&&(r.drawElementsInstanced(n,v,s,p*o,x),t.update(v,n,x))}function h(p,v,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,v,0,s,p,0,x);let _=0;for(let g=0;g<x;g++)_+=v[g];t.update(_,n,1)}function d(p,v,x,b){if(x===0)return;const _=e.get("WEBGL_multi_draw");if(_===null)for(let g=0;g<p.length;g++)f(p[g]/o,v[g],b[g]);else{_.multiDrawElementsInstancedWEBGL(n,v,0,s,p,0,b,0,x);let g=0;for(let T=0;T<x;T++)g+=v[T]*b[T];t.update(g,n,1)}}this.setMode=i,this.setIndex=a,this.render=c,this.renderInstances=f,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function P0(r){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case r.TRIANGLES:t.triangles+=a*(s/3);break;case r.LINES:t.lines+=a*(s/2);break;case r.LINE_STRIP:t.lines+=a*(s-1);break;case r.LINE_LOOP:t.lines+=a*s;break;case r.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function I0(r,e,t){const n=new WeakMap,i=new Dt;function s(o,a,c){const f=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0;let p=n.get(a);if(p===void 0||p.count!==d){let P=function(){O.dispose(),n.delete(a),a.removeEventListener("dispose",P)};p!==void 0&&p.texture.dispose();const v=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,b=a.morphAttributes.color!==void 0,_=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],T=a.morphAttributes.color||[];let A=0;v===!0&&(A=1),x===!0&&(A=2),b===!0&&(A=3);let E=a.attributes.position.count*A,D=1;E>e.maxTextureSize&&(D=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);const F=new Float32Array(E*D*4*d),O=new Sh(F,E,D,d);O.type=ni,O.needsUpdate=!0;const z=A*4;for(let w=0;w<d;w++){const B=_[w],X=g[w],J=T[w],ne=E*D*4*w;for(let ae=0;ae<B.count;ae++){const se=ae*z;v===!0&&(i.fromBufferAttribute(B,ae),F[ne+se+0]=i.x,F[ne+se+1]=i.y,F[ne+se+2]=i.z,F[ne+se+3]=0),x===!0&&(i.fromBufferAttribute(X,ae),F[ne+se+4]=i.x,F[ne+se+5]=i.y,F[ne+se+6]=i.z,F[ne+se+7]=0),b===!0&&(i.fromBufferAttribute(J,ae),F[ne+se+8]=i.x,F[ne+se+9]=i.y,F[ne+se+10]=i.z,F[ne+se+11]=J.itemSize===4?i.w:1)}}p={count:d,texture:O,size:new ht(E,D)},n.set(a,p),a.addEventListener("dispose",P)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(r,"morphTexture",o.morphTexture,t);else{let v=0;for(let b=0;b<f.length;b++)v+=f[b];const x=a.morphTargetsRelative?1:1-v;c.getUniforms().setValue(r,"morphTargetBaseInfluence",x),c.getUniforms().setValue(r,"morphTargetInfluences",f)}c.getUniforms().setValue(r,"morphTargetsTexture",p.texture,t),c.getUniforms().setValue(r,"morphTargetsTextureSize",p.size)}return{update:s}}function D0(r,e,t,n){let i=new WeakMap;function s(c){const f=n.render.frame,h=c.geometry,d=e.get(c,h);if(i.get(d)!==f&&(e.update(d),i.set(d,f)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),i.get(c)!==f&&(t.update(c.instanceMatrix,r.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,r.ARRAY_BUFFER),i.set(c,f))),c.isSkinnedMesh){const p=c.skeleton;i.get(p)!==f&&(p.update(),i.set(p,f))}return d}function o(){i=new WeakMap}function a(c){const f=c.target;f.removeEventListener("dispose",a),t.remove(f.instanceMatrix),f.instanceColor!==null&&t.remove(f.instanceColor)}return{update:s,dispose:o}}const Vh=new cn,Ff=new eu(1,1),Hh=new Sh,Gh=new Yl,Wh=new Ch,Of=[],Bf=[],kf=new Float32Array(16),zf=new Float32Array(9),Vf=new Float32Array(4);function as(r,e,t){const n=r[0];if(n<=0||n>0)return r;const i=e*t;let s=Of[i];if(s===void 0&&(s=new Float32Array(i),Of[i]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,r[o].toArray(s,a)}return s}function rn(r,e){if(r.length!==e.length)return!1;for(let t=0,n=r.length;t<n;t++)if(r[t]!==e[t])return!1;return!0}function sn(r,e){for(let t=0,n=e.length;t<n;t++)r[t]=e[t]}function ga(r,e){let t=Bf[e];t===void 0&&(t=new Int32Array(e),Bf[e]=t);for(let n=0;n!==e;++n)t[n]=r.allocateTextureUnit();return t}function L0(r,e){const t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function U0(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(rn(t,e))return;r.uniform2fv(this.addr,e),sn(t,e)}}function N0(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(rn(t,e))return;r.uniform3fv(this.addr,e),sn(t,e)}}function F0(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(rn(t,e))return;r.uniform4fv(this.addr,e),sn(t,e)}}function O0(r,e){const t=this.cache,n=e.elements;if(n===void 0){if(rn(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),sn(t,e)}else{if(rn(t,n))return;Vf.set(n),r.uniformMatrix2fv(this.addr,!1,Vf),sn(t,n)}}function B0(r,e){const t=this.cache,n=e.elements;if(n===void 0){if(rn(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),sn(t,e)}else{if(rn(t,n))return;zf.set(n),r.uniformMatrix3fv(this.addr,!1,zf),sn(t,n)}}function k0(r,e){const t=this.cache,n=e.elements;if(n===void 0){if(rn(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),sn(t,e)}else{if(rn(t,n))return;kf.set(n),r.uniformMatrix4fv(this.addr,!1,kf),sn(t,n)}}function z0(r,e){const t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function V0(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(rn(t,e))return;r.uniform2iv(this.addr,e),sn(t,e)}}function H0(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(rn(t,e))return;r.uniform3iv(this.addr,e),sn(t,e)}}function G0(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(rn(t,e))return;r.uniform4iv(this.addr,e),sn(t,e)}}function W0(r,e){const t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function X0(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(rn(t,e))return;r.uniform2uiv(this.addr,e),sn(t,e)}}function K0(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(rn(t,e))return;r.uniform3uiv(this.addr,e),sn(t,e)}}function j0(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(rn(t,e))return;r.uniform4uiv(this.addr,e),sn(t,e)}}function q0(r,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?(Ff.compareFunction=Mh,s=Ff):s=Vh,t.setTexture2D(e||s,i)}function Y0(r,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Gh,i)}function $0(r,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||Wh,i)}function Z0(r,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Hh,i)}function J0(r){switch(r){case 5126:return L0;case 35664:return U0;case 35665:return N0;case 35666:return F0;case 35674:return O0;case 35675:return B0;case 35676:return k0;case 5124:case 35670:return z0;case 35667:case 35671:return V0;case 35668:case 35672:return H0;case 35669:case 35673:return G0;case 5125:return W0;case 36294:return X0;case 36295:return K0;case 36296:return j0;case 35678:case 36198:case 36298:case 36306:case 35682:return q0;case 35679:case 36299:case 36307:return Y0;case 35680:case 36300:case 36308:case 36293:return $0;case 36289:case 36303:case 36311:case 36292:return Z0}}function Q0(r,e){r.uniform1fv(this.addr,e)}function ey(r,e){const t=as(e,this.size,2);r.uniform2fv(this.addr,t)}function ty(r,e){const t=as(e,this.size,3);r.uniform3fv(this.addr,t)}function ny(r,e){const t=as(e,this.size,4);r.uniform4fv(this.addr,t)}function iy(r,e){const t=as(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function ry(r,e){const t=as(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function sy(r,e){const t=as(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function oy(r,e){r.uniform1iv(this.addr,e)}function ay(r,e){r.uniform2iv(this.addr,e)}function cy(r,e){r.uniform3iv(this.addr,e)}function ly(r,e){r.uniform4iv(this.addr,e)}function uy(r,e){r.uniform1uiv(this.addr,e)}function fy(r,e){r.uniform2uiv(this.addr,e)}function hy(r,e){r.uniform3uiv(this.addr,e)}function dy(r,e){r.uniform4uiv(this.addr,e)}function py(r,e,t){const n=this.cache,i=e.length,s=ga(t,i);rn(n,s)||(r.uniform1iv(this.addr,s),sn(n,s));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||Vh,s[o])}function my(r,e,t){const n=this.cache,i=e.length,s=ga(t,i);rn(n,s)||(r.uniform1iv(this.addr,s),sn(n,s));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||Gh,s[o])}function gy(r,e,t){const n=this.cache,i=e.length,s=ga(t,i);rn(n,s)||(r.uniform1iv(this.addr,s),sn(n,s));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||Wh,s[o])}function vy(r,e,t){const n=this.cache,i=e.length,s=ga(t,i);rn(n,s)||(r.uniform1iv(this.addr,s),sn(n,s));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||Hh,s[o])}function _y(r){switch(r){case 5126:return Q0;case 35664:return ey;case 35665:return ty;case 35666:return ny;case 35674:return iy;case 35675:return ry;case 35676:return sy;case 5124:case 35670:return oy;case 35667:case 35671:return ay;case 35668:case 35672:return cy;case 35669:case 35673:return ly;case 5125:return uy;case 36294:return fy;case 36295:return hy;case 36296:return dy;case 35678:case 36198:case 36298:case 36306:case 35682:return py;case 35679:case 36299:case 36307:return my;case 35680:case 36300:case 36308:case 36293:return gy;case 36289:case 36303:case 36311:case 36292:return vy}}class yy{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=J0(t.type)}}class xy{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=_y(t.type)}}class My{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const i=this.seq;for(let s=0,o=i.length;s!==o;++s){const a=i[s];a.setValue(e,t[a.id],n)}}}const Cc=/(\w+)(\])?(\[|\.)?/g;function Hf(r,e){r.seq.push(e),r.map[e.id]=e}function by(r,e,t){const n=r.name,i=n.length;for(Cc.lastIndex=0;;){const s=Cc.exec(n),o=Cc.lastIndex;let a=s[1];const c=s[2]==="]",f=s[3];if(c&&(a=a|0),f===void 0||f==="["&&o+2===i){Hf(t,f===void 0?new yy(a,r,e):new xy(a,r,e));break}else{let d=t.map[a];d===void 0&&(d=new My(a),Hf(t,d)),t=d}}}class Ko{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const s=e.getActiveUniform(t,i),o=e.getUniformLocation(t,s.name);by(s,o,this)}}setValue(e,t,n,i){const s=this.map[t];s!==void 0&&s.setValue(e,n,i)}setOptional(e,t,n){const i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,o=t.length;s!==o;++s){const a=t[s],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,i)}}static seqWithValue(e,t){const n=[];for(let i=0,s=e.length;i!==s;++i){const o=e[i];o.id in t&&n.push(o)}return n}}function Gf(r,e,t){const n=r.createShader(e);return r.shaderSource(n,t),r.compileShader(n),n}const Sy=37297;let Ey=0;function Ty(r,e){const t=r.split(`
`),n=[],i=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=i;o<s;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}const Wf=new vt;function wy(r){It._getMatrix(Wf,It.workingColorSpace,r);const e=`mat3( ${Wf.elements.map(t=>t.toFixed(4))} )`;switch(It.getTransfer(r)){case ea:return[e,"LinearTransferOETF"];case Bt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[e,"LinearTransferOETF"]}}function Xf(r,e,t){const n=r.getShaderParameter(e,r.COMPILE_STATUS),s=(r.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+Ty(r.getShaderSource(e),a)}else return s}function Ay(r,e){const t=wy(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Ry(r,e){let t;switch(e){case Rp:t="Linear";break;case Cp:t="Reinhard";break;case Pp:t="Cineon";break;case uh:t="ACESFilmic";break;case Dp:t="AgX";break;case Lp:t="Neutral";break;case Ip:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const zo=new H;function Cy(){It.getLuminanceCoefficients(zo);const r=zo.x.toFixed(4),e=zo.y.toFixed(4),t=zo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Py(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Is).join(`
`)}function Iy(r){const e=[];for(const t in r){const n=r[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Dy(r,e){const t={},n=r.getProgramParameter(e,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const s=r.getActiveAttrib(e,i),o=s.name;let a=1;s.type===r.FLOAT_MAT2&&(a=2),s.type===r.FLOAT_MAT3&&(a=3),s.type===r.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:r.getAttribLocation(e,o),locationSize:a}}return t}function Is(r){return r!==""}function Kf(r,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function jf(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Ly=/^[ \t]*#include +<([\w\d./]+)>/gm;function Al(r){return r.replace(Ly,Ny)}const Uy=new Map;function Ny(r,e){let t=xt[e];if(t===void 0){const n=Uy.get(e);if(n!==void 0)t=xt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Al(t)}const Fy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function qf(r){return r.replace(Fy,Oy)}function Oy(r,e,t,n){let i="";for(let s=parseInt(e);s<parseInt(t);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function Yf(r){let e=`precision ${r.precision} float;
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
#define LOW_PRECISION`),e}function By(r){let e="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===ch?e="SHADOWMAP_TYPE_PCF":r.shadowMapType===lh?e="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===Ti&&(e="SHADOWMAP_TYPE_VSM"),e}function ky(r){let e="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case $r:case Zr:e="ENVMAP_TYPE_CUBE";break;case oa:e="ENVMAP_TYPE_CUBE_UV";break}return e}function zy(r){let e="ENVMAP_MODE_REFLECTION";if(r.envMap)switch(r.envMapMode){case Zr:e="ENVMAP_MODE_REFRACTION";break}return e}function Vy(r){let e="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case Bl:e="ENVMAP_BLENDING_MULTIPLY";break;case wp:e="ENVMAP_BLENDING_MIX";break;case Ap:e="ENVMAP_BLENDING_ADD";break}return e}function Hy(r){const e=r.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Gy(r,e,t,n){const i=r.getContext(),s=t.defines;let o=t.vertexShader,a=t.fragmentShader;const c=By(t),f=ky(t),h=zy(t),d=Vy(t),p=Hy(t),v=Py(t),x=Iy(s),b=i.createProgram();let _,g,T=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Is).join(`
`),_.length>0&&(_+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Is).join(`
`),g.length>0&&(g+=`
`)):(_=[Yf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Is).join(`
`),g=[Yf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ji?"#define TONE_MAPPING":"",t.toneMapping!==Ji?xt.tonemapping_pars_fragment:"",t.toneMapping!==Ji?Ry("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",xt.colorspace_pars_fragment,Ay("linearToOutputTexel",t.outputColorSpace),Cy(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Is).join(`
`)),o=Al(o),o=Kf(o,t),o=jf(o,t),a=Al(a),a=Kf(a,t),a=jf(a,t),o=qf(o),a=qf(a),t.isRawShaderMaterial!==!0&&(T=`#version 300 es
`,_=[v,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,g=["#define varying in",t.glslVersion===Hu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Hu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const A=T+_+o,E=T+g+a,D=Gf(i,i.VERTEX_SHADER,A),F=Gf(i,i.FRAGMENT_SHADER,E);i.attachShader(b,D),i.attachShader(b,F),t.index0AttributeName!==void 0?i.bindAttribLocation(b,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(b,0,"position"),i.linkProgram(b);function O(B){if(r.debug.checkShaderErrors){const X=i.getProgramInfoLog(b)||"",J=i.getShaderInfoLog(D)||"",ne=i.getShaderInfoLog(F)||"",ae=X.trim(),se=J.trim(),Me=ne.trim();let ie=!0,we=!0;if(i.getProgramParameter(b,i.LINK_STATUS)===!1)if(ie=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,b,D,F);else{const Ne=Xf(i,D,"vertex"),Qe=Xf(i,F,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(b,i.VALIDATE_STATUS)+`

Material Name: `+B.name+`
Material Type: `+B.type+`

Program Info Log: `+ae+`
`+Ne+`
`+Qe)}else ae!==""?console.warn("THREE.WebGLProgram: Program Info Log:",ae):(se===""||Me==="")&&(we=!1);we&&(B.diagnostics={runnable:ie,programLog:ae,vertexShader:{log:se,prefix:_},fragmentShader:{log:Me,prefix:g}})}i.deleteShader(D),i.deleteShader(F),z=new Ko(i,b),P=Dy(i,b)}let z;this.getUniforms=function(){return z===void 0&&O(this),z};let P;this.getAttributes=function(){return P===void 0&&O(this),P};let w=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=i.getProgramParameter(b,Sy)),w},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(b),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Ey++,this.cacheKey=e,this.usedTimes=1,this.program=b,this.vertexShader=D,this.fragmentShader=F,this}let Wy=0;class Xy{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new Ky(e),t.set(e,n)),n}}class Ky{constructor(e){this.id=Wy++,this.code=e,this.usedTimes=0}}function jy(r,e,t,n,i,s,o){const a=new $l,c=new Xy,f=new Set,h=[],d=i.logarithmicDepthBuffer,p=i.vertexTextures;let v=i.precision;const x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function b(P){return f.add(P),P===0?"uv":`uv${P}`}function _(P,w,B,X,J){const ne=X.fog,ae=J.geometry,se=P.isMeshStandardMaterial?X.environment:null,Me=(P.isMeshStandardMaterial?t:e).get(P.envMap||se),ie=Me&&Me.mapping===oa?Me.image.height:null,we=x[P.type];P.precision!==null&&(v=i.getMaxPrecision(P.precision),v!==P.precision&&console.warn("THREE.WebGLProgram.getParameters:",P.precision,"not supported, using",v,"instead."));const Ne=ae.morphAttributes.position||ae.morphAttributes.normal||ae.morphAttributes.color,Qe=Ne!==void 0?Ne.length:0;let _t=0;ae.morphAttributes.position!==void 0&&(_t=1),ae.morphAttributes.normal!==void 0&&(_t=2),ae.morphAttributes.color!==void 0&&(_t=3);let Lt,Ht,Mt,fe;if(we){const At=di[we];Lt=At.vertexShader,Ht=At.fragmentShader}else Lt=P.vertexShader,Ht=P.fragmentShader,c.update(P),Mt=c.getVertexShaderID(P),fe=c.getFragmentShaderID(P);const ye=r.getRenderTarget(),Ve=r.state.buffers.depth.getReversed(),lt=J.isInstancedMesh===!0,Ze=J.isBatchedMesh===!0,bt=!!P.map,on=!!P.matcap,V=!!Me,kt=!!P.aoMap,ut=!!P.lightMap,nt=!!P.bumpMap,Ge=!!P.normalMap,Gt=!!P.displacementMap,pe=!!P.emissiveMap,mt=!!P.metalnessMap,Jt=!!P.roughnessMap,Wt=P.anisotropy>0,N=P.clearcoat>0,R=P.dispersion>0,Y=P.iridescence>0,le=P.sheen>0,xe=P.transmission>0,ue=Wt&&!!P.anisotropyMap,Je=N&&!!P.clearcoatMap,Ae=N&&!!P.clearcoatNormalMap,We=N&&!!P.clearcoatRoughnessMap,Be=Y&&!!P.iridescenceMap,Se=Y&&!!P.iridescenceThicknessMap,Ce=le&&!!P.sheenColorMap,rt=le&&!!P.sheenRoughnessMap,Ke=!!P.specularMap,De=!!P.specularColorMap,pt=!!P.specularIntensityMap,W=xe&&!!P.transmissionMap,Ee=xe&&!!P.thicknessMap,Te=!!P.gradientMap,ke=!!P.alphaMap,be=P.alphaTest>0,me=!!P.alphaHash,He=!!P.extensions;let ot=Ji;P.toneMapped&&(ye===null||ye.isXRRenderTarget===!0)&&(ot=r.toneMapping);const Pt={shaderID:we,shaderType:P.type,shaderName:P.name,vertexShader:Lt,fragmentShader:Ht,defines:P.defines,customVertexShaderID:Mt,customFragmentShaderID:fe,isRawShaderMaterial:P.isRawShaderMaterial===!0,glslVersion:P.glslVersion,precision:v,batching:Ze,batchingColor:Ze&&J._colorsTexture!==null,instancing:lt,instancingColor:lt&&J.instanceColor!==null,instancingMorph:lt&&J.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:ye===null?r.outputColorSpace:ye.isXRRenderTarget===!0?ye.texture.colorSpace:An,alphaToCoverage:!!P.alphaToCoverage,map:bt,matcap:on,envMap:V,envMapMode:V&&Me.mapping,envMapCubeUVHeight:ie,aoMap:kt,lightMap:ut,bumpMap:nt,normalMap:Ge,displacementMap:p&&Gt,emissiveMap:pe,normalMapObjectSpace:Ge&&P.normalMapType===Hp,normalMapTangentSpace:Ge&&P.normalMapType===Kl,metalnessMap:mt,roughnessMap:Jt,anisotropy:Wt,anisotropyMap:ue,clearcoat:N,clearcoatMap:Je,clearcoatNormalMap:Ae,clearcoatRoughnessMap:We,dispersion:R,iridescence:Y,iridescenceMap:Be,iridescenceThicknessMap:Se,sheen:le,sheenColorMap:Ce,sheenRoughnessMap:rt,specularMap:Ke,specularColorMap:De,specularIntensityMap:pt,transmission:xe,transmissionMap:W,thicknessMap:Ee,gradientMap:Te,opaque:P.transparent===!1&&P.blending===Xr&&P.alphaToCoverage===!1,alphaMap:ke,alphaTest:be,alphaHash:me,combine:P.combine,mapUv:bt&&b(P.map.channel),aoMapUv:kt&&b(P.aoMap.channel),lightMapUv:ut&&b(P.lightMap.channel),bumpMapUv:nt&&b(P.bumpMap.channel),normalMapUv:Ge&&b(P.normalMap.channel),displacementMapUv:Gt&&b(P.displacementMap.channel),emissiveMapUv:pe&&b(P.emissiveMap.channel),metalnessMapUv:mt&&b(P.metalnessMap.channel),roughnessMapUv:Jt&&b(P.roughnessMap.channel),anisotropyMapUv:ue&&b(P.anisotropyMap.channel),clearcoatMapUv:Je&&b(P.clearcoatMap.channel),clearcoatNormalMapUv:Ae&&b(P.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:We&&b(P.clearcoatRoughnessMap.channel),iridescenceMapUv:Be&&b(P.iridescenceMap.channel),iridescenceThicknessMapUv:Se&&b(P.iridescenceThicknessMap.channel),sheenColorMapUv:Ce&&b(P.sheenColorMap.channel),sheenRoughnessMapUv:rt&&b(P.sheenRoughnessMap.channel),specularMapUv:Ke&&b(P.specularMap.channel),specularColorMapUv:De&&b(P.specularColorMap.channel),specularIntensityMapUv:pt&&b(P.specularIntensityMap.channel),transmissionMapUv:W&&b(P.transmissionMap.channel),thicknessMapUv:Ee&&b(P.thicknessMap.channel),alphaMapUv:ke&&b(P.alphaMap.channel),vertexTangents:!!ae.attributes.tangent&&(Ge||Wt),vertexColors:P.vertexColors,vertexAlphas:P.vertexColors===!0&&!!ae.attributes.color&&ae.attributes.color.itemSize===4,pointsUvs:J.isPoints===!0&&!!ae.attributes.uv&&(bt||ke),fog:!!ne,useFog:P.fog===!0,fogExp2:!!ne&&ne.isFogExp2,flatShading:P.flatShading===!0&&P.wireframe===!1,sizeAttenuation:P.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Ve,skinning:J.isSkinnedMesh===!0,morphTargets:ae.morphAttributes.position!==void 0,morphNormals:ae.morphAttributes.normal!==void 0,morphColors:ae.morphAttributes.color!==void 0,morphTargetsCount:Qe,morphTextureStride:_t,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:P.dithering,shadowMapEnabled:r.shadowMap.enabled&&B.length>0,shadowMapType:r.shadowMap.type,toneMapping:ot,decodeVideoTexture:bt&&P.map.isVideoTexture===!0&&It.getTransfer(P.map.colorSpace)===Bt,decodeVideoTextureEmissive:pe&&P.emissiveMap.isVideoTexture===!0&&It.getTransfer(P.emissiveMap.colorSpace)===Bt,premultipliedAlpha:P.premultipliedAlpha,doubleSided:P.side===On,flipSided:P.side===Pn,useDepthPacking:P.depthPacking>=0,depthPacking:P.depthPacking||0,index0AttributeName:P.index0AttributeName,extensionClipCullDistance:He&&P.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(He&&P.extensions.multiDraw===!0||Ze)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:P.customProgramCacheKey()};return Pt.vertexUv1s=f.has(1),Pt.vertexUv2s=f.has(2),Pt.vertexUv3s=f.has(3),f.clear(),Pt}function g(P){const w=[];if(P.shaderID?w.push(P.shaderID):(w.push(P.customVertexShaderID),w.push(P.customFragmentShaderID)),P.defines!==void 0)for(const B in P.defines)w.push(B),w.push(P.defines[B]);return P.isRawShaderMaterial===!1&&(T(w,P),A(w,P),w.push(r.outputColorSpace)),w.push(P.customProgramCacheKey),w.join()}function T(P,w){P.push(w.precision),P.push(w.outputColorSpace),P.push(w.envMapMode),P.push(w.envMapCubeUVHeight),P.push(w.mapUv),P.push(w.alphaMapUv),P.push(w.lightMapUv),P.push(w.aoMapUv),P.push(w.bumpMapUv),P.push(w.normalMapUv),P.push(w.displacementMapUv),P.push(w.emissiveMapUv),P.push(w.metalnessMapUv),P.push(w.roughnessMapUv),P.push(w.anisotropyMapUv),P.push(w.clearcoatMapUv),P.push(w.clearcoatNormalMapUv),P.push(w.clearcoatRoughnessMapUv),P.push(w.iridescenceMapUv),P.push(w.iridescenceThicknessMapUv),P.push(w.sheenColorMapUv),P.push(w.sheenRoughnessMapUv),P.push(w.specularMapUv),P.push(w.specularColorMapUv),P.push(w.specularIntensityMapUv),P.push(w.transmissionMapUv),P.push(w.thicknessMapUv),P.push(w.combine),P.push(w.fogExp2),P.push(w.sizeAttenuation),P.push(w.morphTargetsCount),P.push(w.morphAttributeCount),P.push(w.numDirLights),P.push(w.numPointLights),P.push(w.numSpotLights),P.push(w.numSpotLightMaps),P.push(w.numHemiLights),P.push(w.numRectAreaLights),P.push(w.numDirLightShadows),P.push(w.numPointLightShadows),P.push(w.numSpotLightShadows),P.push(w.numSpotLightShadowsWithMaps),P.push(w.numLightProbes),P.push(w.shadowMapType),P.push(w.toneMapping),P.push(w.numClippingPlanes),P.push(w.numClipIntersection),P.push(w.depthPacking)}function A(P,w){a.disableAll(),w.supportsVertexTextures&&a.enable(0),w.instancing&&a.enable(1),w.instancingColor&&a.enable(2),w.instancingMorph&&a.enable(3),w.matcap&&a.enable(4),w.envMap&&a.enable(5),w.normalMapObjectSpace&&a.enable(6),w.normalMapTangentSpace&&a.enable(7),w.clearcoat&&a.enable(8),w.iridescence&&a.enable(9),w.alphaTest&&a.enable(10),w.vertexColors&&a.enable(11),w.vertexAlphas&&a.enable(12),w.vertexUv1s&&a.enable(13),w.vertexUv2s&&a.enable(14),w.vertexUv3s&&a.enable(15),w.vertexTangents&&a.enable(16),w.anisotropy&&a.enable(17),w.alphaHash&&a.enable(18),w.batching&&a.enable(19),w.dispersion&&a.enable(20),w.batchingColor&&a.enable(21),w.gradientMap&&a.enable(22),P.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),P.push(a.mask)}function E(P){const w=x[P.type];let B;if(w){const X=di[w];B=Fm.clone(X.uniforms)}else B=P.uniforms;return B}function D(P,w){let B;for(let X=0,J=h.length;X<J;X++){const ne=h[X];if(ne.cacheKey===w){B=ne,++B.usedTimes;break}}return B===void 0&&(B=new Gy(r,w,P,s),h.push(B)),B}function F(P){if(--P.usedTimes===0){const w=h.indexOf(P);h[w]=h[h.length-1],h.pop(),P.destroy()}}function O(P){c.remove(P)}function z(){c.dispose()}return{getParameters:_,getProgramCacheKey:g,getUniforms:E,acquireProgram:D,releaseProgram:F,releaseShaderCache:O,programs:h,dispose:z}}function qy(){let r=new WeakMap;function e(o){return r.has(o)}function t(o){let a=r.get(o);return a===void 0&&(a={},r.set(o,a)),a}function n(o){r.delete(o)}function i(o,a,c){r.get(o)[a]=c}function s(){r=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:s}}function Yy(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.z!==e.z?r.z-e.z:r.id-e.id}function $f(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function Zf(){const r=[];let e=0;const t=[],n=[],i=[];function s(){e=0,t.length=0,n.length=0,i.length=0}function o(d,p,v,x,b,_){let g=r[e];return g===void 0?(g={id:d.id,object:d,geometry:p,material:v,groupOrder:x,renderOrder:d.renderOrder,z:b,group:_},r[e]=g):(g.id=d.id,g.object=d,g.geometry=p,g.material=v,g.groupOrder=x,g.renderOrder=d.renderOrder,g.z=b,g.group=_),e++,g}function a(d,p,v,x,b,_){const g=o(d,p,v,x,b,_);v.transmission>0?n.push(g):v.transparent===!0?i.push(g):t.push(g)}function c(d,p,v,x,b,_){const g=o(d,p,v,x,b,_);v.transmission>0?n.unshift(g):v.transparent===!0?i.unshift(g):t.unshift(g)}function f(d,p){t.length>1&&t.sort(d||Yy),n.length>1&&n.sort(p||$f),i.length>1&&i.sort(p||$f)}function h(){for(let d=e,p=r.length;d<p;d++){const v=r[d];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:t,transmissive:n,transparent:i,init:s,push:a,unshift:c,finish:h,sort:f}}function $y(){let r=new WeakMap;function e(n,i){const s=r.get(n);let o;return s===void 0?(o=new Zf,r.set(n,[o])):i>=s.length?(o=new Zf,s.push(o)):o=s[i],o}function t(){r=new WeakMap}return{get:e,dispose:t}}function Zy(){const r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new H,color:new ct};break;case"SpotLight":t={position:new H,direction:new H,color:new ct,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new H,color:new ct,distance:0,decay:0};break;case"HemisphereLight":t={direction:new H,skyColor:new ct,groundColor:new ct};break;case"RectAreaLight":t={color:new ct,position:new H,halfWidth:new H,halfHeight:new H};break}return r[e.id]=t,t}}}function Jy(){const r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[e.id]=t,t}}}let Qy=0;function ex(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function tx(r){const e=new Zy,t=Jy(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let f=0;f<9;f++)n.probe.push(new H);const i=new H,s=new dt,o=new dt;function a(f){let h=0,d=0,p=0;for(let P=0;P<9;P++)n.probe[P].set(0,0,0);let v=0,x=0,b=0,_=0,g=0,T=0,A=0,E=0,D=0,F=0,O=0;f.sort(ex);for(let P=0,w=f.length;P<w;P++){const B=f[P],X=B.color,J=B.intensity,ne=B.distance,ae=B.shadow&&B.shadow.map?B.shadow.map.texture:null;if(B.isAmbientLight)h+=X.r*J,d+=X.g*J,p+=X.b*J;else if(B.isLightProbe){for(let se=0;se<9;se++)n.probe[se].addScaledVector(B.sh.coefficients[se],J);O++}else if(B.isDirectionalLight){const se=e.get(B);if(se.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){const Me=B.shadow,ie=t.get(B);ie.shadowIntensity=Me.intensity,ie.shadowBias=Me.bias,ie.shadowNormalBias=Me.normalBias,ie.shadowRadius=Me.radius,ie.shadowMapSize=Me.mapSize,n.directionalShadow[v]=ie,n.directionalShadowMap[v]=ae,n.directionalShadowMatrix[v]=B.shadow.matrix,T++}n.directional[v]=se,v++}else if(B.isSpotLight){const se=e.get(B);se.position.setFromMatrixPosition(B.matrixWorld),se.color.copy(X).multiplyScalar(J),se.distance=ne,se.coneCos=Math.cos(B.angle),se.penumbraCos=Math.cos(B.angle*(1-B.penumbra)),se.decay=B.decay,n.spot[b]=se;const Me=B.shadow;if(B.map&&(n.spotLightMap[D]=B.map,D++,Me.updateMatrices(B),B.castShadow&&F++),n.spotLightMatrix[b]=Me.matrix,B.castShadow){const ie=t.get(B);ie.shadowIntensity=Me.intensity,ie.shadowBias=Me.bias,ie.shadowNormalBias=Me.normalBias,ie.shadowRadius=Me.radius,ie.shadowMapSize=Me.mapSize,n.spotShadow[b]=ie,n.spotShadowMap[b]=ae,E++}b++}else if(B.isRectAreaLight){const se=e.get(B);se.color.copy(X).multiplyScalar(J),se.halfWidth.set(B.width*.5,0,0),se.halfHeight.set(0,B.height*.5,0),n.rectArea[_]=se,_++}else if(B.isPointLight){const se=e.get(B);if(se.color.copy(B.color).multiplyScalar(B.intensity),se.distance=B.distance,se.decay=B.decay,B.castShadow){const Me=B.shadow,ie=t.get(B);ie.shadowIntensity=Me.intensity,ie.shadowBias=Me.bias,ie.shadowNormalBias=Me.normalBias,ie.shadowRadius=Me.radius,ie.shadowMapSize=Me.mapSize,ie.shadowCameraNear=Me.camera.near,ie.shadowCameraFar=Me.camera.far,n.pointShadow[x]=ie,n.pointShadowMap[x]=ae,n.pointShadowMatrix[x]=B.shadow.matrix,A++}n.point[x]=se,x++}else if(B.isHemisphereLight){const se=e.get(B);se.skyColor.copy(B.color).multiplyScalar(J),se.groundColor.copy(B.groundColor).multiplyScalar(J),n.hemi[g]=se,g++}}_>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ue.LTC_FLOAT_1,n.rectAreaLTC2=Ue.LTC_FLOAT_2):(n.rectAreaLTC1=Ue.LTC_HALF_1,n.rectAreaLTC2=Ue.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=p;const z=n.hash;(z.directionalLength!==v||z.pointLength!==x||z.spotLength!==b||z.rectAreaLength!==_||z.hemiLength!==g||z.numDirectionalShadows!==T||z.numPointShadows!==A||z.numSpotShadows!==E||z.numSpotMaps!==D||z.numLightProbes!==O)&&(n.directional.length=v,n.spot.length=b,n.rectArea.length=_,n.point.length=x,n.hemi.length=g,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.pointShadow.length=A,n.pointShadowMap.length=A,n.spotShadow.length=E,n.spotShadowMap.length=E,n.directionalShadowMatrix.length=T,n.pointShadowMatrix.length=A,n.spotLightMatrix.length=E+D-F,n.spotLightMap.length=D,n.numSpotLightShadowsWithMaps=F,n.numLightProbes=O,z.directionalLength=v,z.pointLength=x,z.spotLength=b,z.rectAreaLength=_,z.hemiLength=g,z.numDirectionalShadows=T,z.numPointShadows=A,z.numSpotShadows=E,z.numSpotMaps=D,z.numLightProbes=O,n.version=Qy++)}function c(f,h){let d=0,p=0,v=0,x=0,b=0;const _=h.matrixWorldInverse;for(let g=0,T=f.length;g<T;g++){const A=f[g];if(A.isDirectionalLight){const E=n.directional[d];E.direction.setFromMatrixPosition(A.matrixWorld),i.setFromMatrixPosition(A.target.matrixWorld),E.direction.sub(i),E.direction.transformDirection(_),d++}else if(A.isSpotLight){const E=n.spot[v];E.position.setFromMatrixPosition(A.matrixWorld),E.position.applyMatrix4(_),E.direction.setFromMatrixPosition(A.matrixWorld),i.setFromMatrixPosition(A.target.matrixWorld),E.direction.sub(i),E.direction.transformDirection(_),v++}else if(A.isRectAreaLight){const E=n.rectArea[x];E.position.setFromMatrixPosition(A.matrixWorld),E.position.applyMatrix4(_),o.identity(),s.copy(A.matrixWorld),s.premultiply(_),o.extractRotation(s),E.halfWidth.set(A.width*.5,0,0),E.halfHeight.set(0,A.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),x++}else if(A.isPointLight){const E=n.point[p];E.position.setFromMatrixPosition(A.matrixWorld),E.position.applyMatrix4(_),p++}else if(A.isHemisphereLight){const E=n.hemi[b];E.direction.setFromMatrixPosition(A.matrixWorld),E.direction.transformDirection(_),b++}}}return{setup:a,setupView:c,state:n}}function Jf(r){const e=new tx(r),t=[],n=[];function i(h){f.camera=h,t.length=0,n.length=0}function s(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}const f={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:f,setupLights:a,setupLightsView:c,pushLight:s,pushShadow:o}}function nx(r){let e=new WeakMap;function t(i,s=0){const o=e.get(i);let a;return o===void 0?(a=new Jf(r),e.set(i,[a])):s>=o.length?(a=new Jf(r),o.push(a)):a=o[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}const ix=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,rx=`uniform sampler2D shadow_pass;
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
}`;function sx(r,e,t){let n=new es;const i=new ht,s=new ht,o=new Dt,a=new eg({depthPacking:Vp}),c=new tg,f={},h=t.maxTextureSize,d={[Ii]:Pn,[Pn]:Ii,[On]:On},p=new Kn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ht},radius:{value:4}},vertexShader:ix,fragmentShader:rx}),v=p.clone();v.defines.HORIZONTAL_PASS=1;const x=new Rn;x.setAttribute("position",new wn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const b=new xn(x,p),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ch;let g=this.type;this.render=function(F,O,z){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||F.length===0)return;const P=r.getRenderTarget(),w=r.getActiveCubeFace(),B=r.getActiveMipmapLevel(),X=r.state;X.setBlending(Zi),X.buffers.depth.getReversed()===!0?X.buffers.color.setClear(0,0,0,0):X.buffers.color.setClear(1,1,1,1),X.buffers.depth.setTest(!0),X.setScissorTest(!1);const J=g!==Ti&&this.type===Ti,ne=g===Ti&&this.type!==Ti;for(let ae=0,se=F.length;ae<se;ae++){const Me=F[ae],ie=Me.shadow;if(ie===void 0){console.warn("THREE.WebGLShadowMap:",Me,"has no shadow.");continue}if(ie.autoUpdate===!1&&ie.needsUpdate===!1)continue;i.copy(ie.mapSize);const we=ie.getFrameExtents();if(i.multiply(we),s.copy(ie.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/we.x),i.x=s.x*we.x,ie.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/we.y),i.y=s.y*we.y,ie.mapSize.y=s.y)),ie.map===null||J===!0||ne===!0){const Qe=this.type!==Ti?{minFilter:Tn,magFilter:Tn}:{};ie.map!==null&&ie.map.dispose(),ie.map=new ai(i.x,i.y,Qe),ie.map.texture.name=Me.name+".shadowMap",ie.camera.updateProjectionMatrix()}r.setRenderTarget(ie.map),r.clear();const Ne=ie.getViewportCount();for(let Qe=0;Qe<Ne;Qe++){const _t=ie.getViewport(Qe);o.set(s.x*_t.x,s.y*_t.y,s.x*_t.z,s.y*_t.w),X.viewport(o),ie.updateMatrices(Me,Qe),n=ie.getFrustum(),E(O,z,ie.camera,Me,this.type)}ie.isPointLightShadow!==!0&&this.type===Ti&&T(ie,z),ie.needsUpdate=!1}g=this.type,_.needsUpdate=!1,r.setRenderTarget(P,w,B)};function T(F,O){const z=e.update(b);p.defines.VSM_SAMPLES!==F.blurSamples&&(p.defines.VSM_SAMPLES=F.blurSamples,v.defines.VSM_SAMPLES=F.blurSamples,p.needsUpdate=!0,v.needsUpdate=!0),F.mapPass===null&&(F.mapPass=new ai(i.x,i.y)),p.uniforms.shadow_pass.value=F.map.texture,p.uniforms.resolution.value=F.mapSize,p.uniforms.radius.value=F.radius,r.setRenderTarget(F.mapPass),r.clear(),r.renderBufferDirect(O,null,z,p,b,null),v.uniforms.shadow_pass.value=F.mapPass.texture,v.uniforms.resolution.value=F.mapSize,v.uniforms.radius.value=F.radius,r.setRenderTarget(F.map),r.clear(),r.renderBufferDirect(O,null,z,v,b,null)}function A(F,O,z,P){let w=null;const B=z.isPointLight===!0?F.customDistanceMaterial:F.customDepthMaterial;if(B!==void 0)w=B;else if(w=z.isPointLight===!0?c:a,r.localClippingEnabled&&O.clipShadows===!0&&Array.isArray(O.clippingPlanes)&&O.clippingPlanes.length!==0||O.displacementMap&&O.displacementScale!==0||O.alphaMap&&O.alphaTest>0||O.map&&O.alphaTest>0||O.alphaToCoverage===!0){const X=w.uuid,J=O.uuid;let ne=f[X];ne===void 0&&(ne={},f[X]=ne);let ae=ne[J];ae===void 0&&(ae=w.clone(),ne[J]=ae,O.addEventListener("dispose",D)),w=ae}if(w.visible=O.visible,w.wireframe=O.wireframe,P===Ti?w.side=O.shadowSide!==null?O.shadowSide:O.side:w.side=O.shadowSide!==null?O.shadowSide:d[O.side],w.alphaMap=O.alphaMap,w.alphaTest=O.alphaToCoverage===!0?.5:O.alphaTest,w.map=O.map,w.clipShadows=O.clipShadows,w.clippingPlanes=O.clippingPlanes,w.clipIntersection=O.clipIntersection,w.displacementMap=O.displacementMap,w.displacementScale=O.displacementScale,w.displacementBias=O.displacementBias,w.wireframeLinewidth=O.wireframeLinewidth,w.linewidth=O.linewidth,z.isPointLight===!0&&w.isMeshDistanceMaterial===!0){const X=r.properties.get(w);X.light=z}return w}function E(F,O,z,P,w){if(F.visible===!1)return;if(F.layers.test(O.layers)&&(F.isMesh||F.isLine||F.isPoints)&&(F.castShadow||F.receiveShadow&&w===Ti)&&(!F.frustumCulled||n.intersectsObject(F))){F.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,F.matrixWorld);const J=e.update(F),ne=F.material;if(Array.isArray(ne)){const ae=J.groups;for(let se=0,Me=ae.length;se<Me;se++){const ie=ae[se],we=ne[ie.materialIndex];if(we&&we.visible){const Ne=A(F,we,P,w);F.onBeforeShadow(r,F,O,z,J,Ne,ie),r.renderBufferDirect(z,null,J,Ne,F,ie),F.onAfterShadow(r,F,O,z,J,Ne,ie)}}}else if(ne.visible){const ae=A(F,ne,P,w);F.onBeforeShadow(r,F,O,z,J,ae,null),r.renderBufferDirect(z,null,J,ae,F,null),F.onAfterShadow(r,F,O,z,J,ae,null)}}const X=F.children;for(let J=0,ne=X.length;J<ne;J++)E(X[J],O,z,P,w)}function D(F){F.target.removeEventListener("dispose",D);for(const z in f){const P=f[z],w=F.target.uuid;w in P&&(P[w].dispose(),delete P[w])}}}const ox={[Oc]:Zo,[Bc]:Vc,[kc]:Hc,[Yr]:zc,[Zo]:Oc,[Vc]:Bc,[Hc]:kc,[zc]:Yr};function ax(r,e){function t(){let W=!1;const Ee=new Dt;let Te=null;const ke=new Dt(0,0,0,0);return{setMask:function(be){Te!==be&&!W&&(r.colorMask(be,be,be,be),Te=be)},setLocked:function(be){W=be},setClear:function(be,me,He,ot,Pt){Pt===!0&&(be*=ot,me*=ot,He*=ot),Ee.set(be,me,He,ot),ke.equals(Ee)===!1&&(r.clearColor(be,me,He,ot),ke.copy(Ee))},reset:function(){W=!1,Te=null,ke.set(-1,0,0,0)}}}function n(){let W=!1,Ee=!1,Te=null,ke=null,be=null;return{setReversed:function(me){if(Ee!==me){const He=e.get("EXT_clip_control");me?He.clipControlEXT(He.LOWER_LEFT_EXT,He.ZERO_TO_ONE_EXT):He.clipControlEXT(He.LOWER_LEFT_EXT,He.NEGATIVE_ONE_TO_ONE_EXT),Ee=me;const ot=be;be=null,this.setClear(ot)}},getReversed:function(){return Ee},setTest:function(me){me?ye(r.DEPTH_TEST):Ve(r.DEPTH_TEST)},setMask:function(me){Te!==me&&!W&&(r.depthMask(me),Te=me)},setFunc:function(me){if(Ee&&(me=ox[me]),ke!==me){switch(me){case Oc:r.depthFunc(r.NEVER);break;case Zo:r.depthFunc(r.ALWAYS);break;case Bc:r.depthFunc(r.LESS);break;case Yr:r.depthFunc(r.LEQUAL);break;case kc:r.depthFunc(r.EQUAL);break;case zc:r.depthFunc(r.GEQUAL);break;case Vc:r.depthFunc(r.GREATER);break;case Hc:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}ke=me}},setLocked:function(me){W=me},setClear:function(me){be!==me&&(Ee&&(me=1-me),r.clearDepth(me),be=me)},reset:function(){W=!1,Te=null,ke=null,be=null,Ee=!1}}}function i(){let W=!1,Ee=null,Te=null,ke=null,be=null,me=null,He=null,ot=null,Pt=null;return{setTest:function(At){W||(At?ye(r.STENCIL_TEST):Ve(r.STENCIL_TEST))},setMask:function(At){Ee!==At&&!W&&(r.stencilMask(At),Ee=At)},setFunc:function(At,Dn,Qt){(Te!==At||ke!==Dn||be!==Qt)&&(r.stencilFunc(At,Dn,Qt),Te=At,ke=Dn,be=Qt)},setOp:function(At,Dn,Qt){(me!==At||He!==Dn||ot!==Qt)&&(r.stencilOp(At,Dn,Qt),me=At,He=Dn,ot=Qt)},setLocked:function(At){W=At},setClear:function(At){Pt!==At&&(r.clearStencil(At),Pt=At)},reset:function(){W=!1,Ee=null,Te=null,ke=null,be=null,me=null,He=null,ot=null,Pt=null}}}const s=new t,o=new n,a=new i,c=new WeakMap,f=new WeakMap;let h={},d={},p=new WeakMap,v=[],x=null,b=!1,_=null,g=null,T=null,A=null,E=null,D=null,F=null,O=new ct(0,0,0),z=0,P=!1,w=null,B=null,X=null,J=null,ne=null;const ae=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let se=!1,Me=0;const ie=r.getParameter(r.VERSION);ie.indexOf("WebGL")!==-1?(Me=parseFloat(/^WebGL (\d)/.exec(ie)[1]),se=Me>=1):ie.indexOf("OpenGL ES")!==-1&&(Me=parseFloat(/^OpenGL ES (\d)/.exec(ie)[1]),se=Me>=2);let we=null,Ne={};const Qe=r.getParameter(r.SCISSOR_BOX),_t=r.getParameter(r.VIEWPORT),Lt=new Dt().fromArray(Qe),Ht=new Dt().fromArray(_t);function Mt(W,Ee,Te,ke){const be=new Uint8Array(4),me=r.createTexture();r.bindTexture(W,me),r.texParameteri(W,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(W,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let He=0;He<Te;He++)W===r.TEXTURE_3D||W===r.TEXTURE_2D_ARRAY?r.texImage3D(Ee,0,r.RGBA,1,1,ke,0,r.RGBA,r.UNSIGNED_BYTE,be):r.texImage2D(Ee+He,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,be);return me}const fe={};fe[r.TEXTURE_2D]=Mt(r.TEXTURE_2D,r.TEXTURE_2D,1),fe[r.TEXTURE_CUBE_MAP]=Mt(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),fe[r.TEXTURE_2D_ARRAY]=Mt(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),fe[r.TEXTURE_3D]=Mt(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ye(r.DEPTH_TEST),o.setFunc(Yr),nt(!1),Ge(Fu),ye(r.CULL_FACE),kt(Zi);function ye(W){h[W]!==!0&&(r.enable(W),h[W]=!0)}function Ve(W){h[W]!==!1&&(r.disable(W),h[W]=!1)}function lt(W,Ee){return d[W]!==Ee?(r.bindFramebuffer(W,Ee),d[W]=Ee,W===r.DRAW_FRAMEBUFFER&&(d[r.FRAMEBUFFER]=Ee),W===r.FRAMEBUFFER&&(d[r.DRAW_FRAMEBUFFER]=Ee),!0):!1}function Ze(W,Ee){let Te=v,ke=!1;if(W){Te=p.get(Ee),Te===void 0&&(Te=[],p.set(Ee,Te));const be=W.textures;if(Te.length!==be.length||Te[0]!==r.COLOR_ATTACHMENT0){for(let me=0,He=be.length;me<He;me++)Te[me]=r.COLOR_ATTACHMENT0+me;Te.length=be.length,ke=!0}}else Te[0]!==r.BACK&&(Te[0]=r.BACK,ke=!0);ke&&r.drawBuffers(Te)}function bt(W){return x!==W?(r.useProgram(W),x=W,!0):!1}const on={[mr]:r.FUNC_ADD,[lp]:r.FUNC_SUBTRACT,[up]:r.FUNC_REVERSE_SUBTRACT};on[fp]=r.MIN,on[hp]=r.MAX;const V={[dp]:r.ZERO,[pp]:r.ONE,[mp]:r.SRC_COLOR,[Nc]:r.SRC_ALPHA,[Mp]:r.SRC_ALPHA_SATURATE,[yp]:r.DST_COLOR,[vp]:r.DST_ALPHA,[gp]:r.ONE_MINUS_SRC_COLOR,[Fc]:r.ONE_MINUS_SRC_ALPHA,[xp]:r.ONE_MINUS_DST_COLOR,[_p]:r.ONE_MINUS_DST_ALPHA,[bp]:r.CONSTANT_COLOR,[Sp]:r.ONE_MINUS_CONSTANT_COLOR,[Ep]:r.CONSTANT_ALPHA,[Tp]:r.ONE_MINUS_CONSTANT_ALPHA};function kt(W,Ee,Te,ke,be,me,He,ot,Pt,At){if(W===Zi){b===!0&&(Ve(r.BLEND),b=!1);return}if(b===!1&&(ye(r.BLEND),b=!0),W!==cp){if(W!==_||At!==P){if((g!==mr||E!==mr)&&(r.blendEquation(r.FUNC_ADD),g=mr,E=mr),At)switch(W){case Xr:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Ou:r.blendFunc(r.ONE,r.ONE);break;case Bu:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case ku:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}else switch(W){case Xr:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Ou:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case Bu:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ku:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}T=null,A=null,D=null,F=null,O.set(0,0,0),z=0,_=W,P=At}return}be=be||Ee,me=me||Te,He=He||ke,(Ee!==g||be!==E)&&(r.blendEquationSeparate(on[Ee],on[be]),g=Ee,E=be),(Te!==T||ke!==A||me!==D||He!==F)&&(r.blendFuncSeparate(V[Te],V[ke],V[me],V[He]),T=Te,A=ke,D=me,F=He),(ot.equals(O)===!1||Pt!==z)&&(r.blendColor(ot.r,ot.g,ot.b,Pt),O.copy(ot),z=Pt),_=W,P=!1}function ut(W,Ee){W.side===On?Ve(r.CULL_FACE):ye(r.CULL_FACE);let Te=W.side===Pn;Ee&&(Te=!Te),nt(Te),W.blending===Xr&&W.transparent===!1?kt(Zi):kt(W.blending,W.blendEquation,W.blendSrc,W.blendDst,W.blendEquationAlpha,W.blendSrcAlpha,W.blendDstAlpha,W.blendColor,W.blendAlpha,W.premultipliedAlpha),o.setFunc(W.depthFunc),o.setTest(W.depthTest),o.setMask(W.depthWrite),s.setMask(W.colorWrite);const ke=W.stencilWrite;a.setTest(ke),ke&&(a.setMask(W.stencilWriteMask),a.setFunc(W.stencilFunc,W.stencilRef,W.stencilFuncMask),a.setOp(W.stencilFail,W.stencilZFail,W.stencilZPass)),pe(W.polygonOffset,W.polygonOffsetFactor,W.polygonOffsetUnits),W.alphaToCoverage===!0?ye(r.SAMPLE_ALPHA_TO_COVERAGE):Ve(r.SAMPLE_ALPHA_TO_COVERAGE)}function nt(W){w!==W&&(W?r.frontFace(r.CW):r.frontFace(r.CCW),w=W)}function Ge(W){W!==op?(ye(r.CULL_FACE),W!==B&&(W===Fu?r.cullFace(r.BACK):W===ap?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):Ve(r.CULL_FACE),B=W}function Gt(W){W!==X&&(se&&r.lineWidth(W),X=W)}function pe(W,Ee,Te){W?(ye(r.POLYGON_OFFSET_FILL),(J!==Ee||ne!==Te)&&(r.polygonOffset(Ee,Te),J=Ee,ne=Te)):Ve(r.POLYGON_OFFSET_FILL)}function mt(W){W?ye(r.SCISSOR_TEST):Ve(r.SCISSOR_TEST)}function Jt(W){W===void 0&&(W=r.TEXTURE0+ae-1),we!==W&&(r.activeTexture(W),we=W)}function Wt(W,Ee,Te){Te===void 0&&(we===null?Te=r.TEXTURE0+ae-1:Te=we);let ke=Ne[Te];ke===void 0&&(ke={type:void 0,texture:void 0},Ne[Te]=ke),(ke.type!==W||ke.texture!==Ee)&&(we!==Te&&(r.activeTexture(Te),we=Te),r.bindTexture(W,Ee||fe[W]),ke.type=W,ke.texture=Ee)}function N(){const W=Ne[we];W!==void 0&&W.type!==void 0&&(r.bindTexture(W.type,null),W.type=void 0,W.texture=void 0)}function R(){try{r.compressedTexImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Y(){try{r.compressedTexImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function le(){try{r.texSubImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function xe(){try{r.texSubImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function ue(){try{r.compressedTexSubImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Je(){try{r.compressedTexSubImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Ae(){try{r.texStorage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function We(){try{r.texStorage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Be(){try{r.texImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Se(){try{r.texImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Ce(W){Lt.equals(W)===!1&&(r.scissor(W.x,W.y,W.z,W.w),Lt.copy(W))}function rt(W){Ht.equals(W)===!1&&(r.viewport(W.x,W.y,W.z,W.w),Ht.copy(W))}function Ke(W,Ee){let Te=f.get(Ee);Te===void 0&&(Te=new WeakMap,f.set(Ee,Te));let ke=Te.get(W);ke===void 0&&(ke=r.getUniformBlockIndex(Ee,W.name),Te.set(W,ke))}function De(W,Ee){const ke=f.get(Ee).get(W);c.get(Ee)!==ke&&(r.uniformBlockBinding(Ee,ke,W.__bindingPointIndex),c.set(Ee,ke))}function pt(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),o.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),h={},we=null,Ne={},d={},p=new WeakMap,v=[],x=null,b=!1,_=null,g=null,T=null,A=null,E=null,D=null,F=null,O=new ct(0,0,0),z=0,P=!1,w=null,B=null,X=null,J=null,ne=null,Lt.set(0,0,r.canvas.width,r.canvas.height),Ht.set(0,0,r.canvas.width,r.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:ye,disable:Ve,bindFramebuffer:lt,drawBuffers:Ze,useProgram:bt,setBlending:kt,setMaterial:ut,setFlipSided:nt,setCullFace:Ge,setLineWidth:Gt,setPolygonOffset:pe,setScissorTest:mt,activeTexture:Jt,bindTexture:Wt,unbindTexture:N,compressedTexImage2D:R,compressedTexImage3D:Y,texImage2D:Be,texImage3D:Se,updateUBOMapping:Ke,uniformBlockBinding:De,texStorage2D:Ae,texStorage3D:We,texSubImage2D:le,texSubImage3D:xe,compressedTexSubImage2D:ue,compressedTexSubImage3D:Je,scissor:Ce,viewport:rt,reset:pt}}function cx(r,e,t,n,i,s,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),f=new ht,h=new WeakMap;let d;const p=new WeakMap;let v=!1;try{v=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(N,R){return v?new OffscreenCanvas(N,R):Gs("canvas")}function b(N,R,Y){let le=1;const xe=Wt(N);if((xe.width>Y||xe.height>Y)&&(le=Y/Math.max(xe.width,xe.height)),le<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){const ue=Math.floor(le*xe.width),Je=Math.floor(le*xe.height);d===void 0&&(d=x(ue,Je));const Ae=R?x(ue,Je):d;return Ae.width=ue,Ae.height=Je,Ae.getContext("2d").drawImage(N,0,0,ue,Je),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+xe.width+"x"+xe.height+") to ("+ue+"x"+Je+")."),Ae}else return"data"in N&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+xe.width+"x"+xe.height+")."),N;return N}function _(N){return N.generateMipmaps}function g(N){r.generateMipmap(N)}function T(N){return N.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?r.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function A(N,R,Y,le,xe=!1){if(N!==null){if(r[N]!==void 0)return r[N];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let ue=R;if(R===r.RED&&(Y===r.FLOAT&&(ue=r.R32F),Y===r.HALF_FLOAT&&(ue=r.R16F),Y===r.UNSIGNED_BYTE&&(ue=r.R8)),R===r.RED_INTEGER&&(Y===r.UNSIGNED_BYTE&&(ue=r.R8UI),Y===r.UNSIGNED_SHORT&&(ue=r.R16UI),Y===r.UNSIGNED_INT&&(ue=r.R32UI),Y===r.BYTE&&(ue=r.R8I),Y===r.SHORT&&(ue=r.R16I),Y===r.INT&&(ue=r.R32I)),R===r.RG&&(Y===r.FLOAT&&(ue=r.RG32F),Y===r.HALF_FLOAT&&(ue=r.RG16F),Y===r.UNSIGNED_BYTE&&(ue=r.RG8)),R===r.RG_INTEGER&&(Y===r.UNSIGNED_BYTE&&(ue=r.RG8UI),Y===r.UNSIGNED_SHORT&&(ue=r.RG16UI),Y===r.UNSIGNED_INT&&(ue=r.RG32UI),Y===r.BYTE&&(ue=r.RG8I),Y===r.SHORT&&(ue=r.RG16I),Y===r.INT&&(ue=r.RG32I)),R===r.RGB_INTEGER&&(Y===r.UNSIGNED_BYTE&&(ue=r.RGB8UI),Y===r.UNSIGNED_SHORT&&(ue=r.RGB16UI),Y===r.UNSIGNED_INT&&(ue=r.RGB32UI),Y===r.BYTE&&(ue=r.RGB8I),Y===r.SHORT&&(ue=r.RGB16I),Y===r.INT&&(ue=r.RGB32I)),R===r.RGBA_INTEGER&&(Y===r.UNSIGNED_BYTE&&(ue=r.RGBA8UI),Y===r.UNSIGNED_SHORT&&(ue=r.RGBA16UI),Y===r.UNSIGNED_INT&&(ue=r.RGBA32UI),Y===r.BYTE&&(ue=r.RGBA8I),Y===r.SHORT&&(ue=r.RGBA16I),Y===r.INT&&(ue=r.RGBA32I)),R===r.RGB&&(Y===r.UNSIGNED_INT_5_9_9_9_REV&&(ue=r.RGB9_E5),Y===r.UNSIGNED_INT_10F_11F_11F_REV&&(ue=r.R11F_G11F_B10F)),R===r.RGBA){const Je=xe?ea:It.getTransfer(le);Y===r.FLOAT&&(ue=r.RGBA32F),Y===r.HALF_FLOAT&&(ue=r.RGBA16F),Y===r.UNSIGNED_BYTE&&(ue=Je===Bt?r.SRGB8_ALPHA8:r.RGBA8),Y===r.UNSIGNED_SHORT_4_4_4_4&&(ue=r.RGBA4),Y===r.UNSIGNED_SHORT_5_5_5_1&&(ue=r.RGB5_A1)}return(ue===r.R16F||ue===r.R32F||ue===r.RG16F||ue===r.RG32F||ue===r.RGBA16F||ue===r.RGBA32F)&&e.get("EXT_color_buffer_float"),ue}function E(N,R){let Y;return N?R===null||R===vr||R===Bs?Y=r.DEPTH24_STENCIL8:R===ni?Y=r.DEPTH32F_STENCIL8:R===Os&&(Y=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===vr||R===Bs?Y=r.DEPTH_COMPONENT24:R===ni?Y=r.DEPTH_COMPONENT32F:R===Os&&(Y=r.DEPTH_COMPONENT16),Y}function D(N,R){return _(N)===!0||N.isFramebufferTexture&&N.minFilter!==Tn&&N.minFilter!==hn?Math.log2(Math.max(R.width,R.height))+1:N.mipmaps!==void 0&&N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?R.mipmaps.length:1}function F(N){const R=N.target;R.removeEventListener("dispose",F),z(R),R.isVideoTexture&&h.delete(R)}function O(N){const R=N.target;R.removeEventListener("dispose",O),w(R)}function z(N){const R=n.get(N);if(R.__webglInit===void 0)return;const Y=N.source,le=p.get(Y);if(le){const xe=le[R.__cacheKey];xe.usedTimes--,xe.usedTimes===0&&P(N),Object.keys(le).length===0&&p.delete(Y)}n.remove(N)}function P(N){const R=n.get(N);r.deleteTexture(R.__webglTexture);const Y=N.source,le=p.get(Y);delete le[R.__cacheKey],o.memory.textures--}function w(N){const R=n.get(N);if(N.depthTexture&&(N.depthTexture.dispose(),n.remove(N.depthTexture)),N.isWebGLCubeRenderTarget)for(let le=0;le<6;le++){if(Array.isArray(R.__webglFramebuffer[le]))for(let xe=0;xe<R.__webglFramebuffer[le].length;xe++)r.deleteFramebuffer(R.__webglFramebuffer[le][xe]);else r.deleteFramebuffer(R.__webglFramebuffer[le]);R.__webglDepthbuffer&&r.deleteRenderbuffer(R.__webglDepthbuffer[le])}else{if(Array.isArray(R.__webglFramebuffer))for(let le=0;le<R.__webglFramebuffer.length;le++)r.deleteFramebuffer(R.__webglFramebuffer[le]);else r.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&r.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&r.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let le=0;le<R.__webglColorRenderbuffer.length;le++)R.__webglColorRenderbuffer[le]&&r.deleteRenderbuffer(R.__webglColorRenderbuffer[le]);R.__webglDepthRenderbuffer&&r.deleteRenderbuffer(R.__webglDepthRenderbuffer)}const Y=N.textures;for(let le=0,xe=Y.length;le<xe;le++){const ue=n.get(Y[le]);ue.__webglTexture&&(r.deleteTexture(ue.__webglTexture),o.memory.textures--),n.remove(Y[le])}n.remove(N)}let B=0;function X(){B=0}function J(){const N=B;return N>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+N+" texture units while this GPU supports only "+i.maxTextures),B+=1,N}function ne(N){const R=[];return R.push(N.wrapS),R.push(N.wrapT),R.push(N.wrapR||0),R.push(N.magFilter),R.push(N.minFilter),R.push(N.anisotropy),R.push(N.internalFormat),R.push(N.format),R.push(N.type),R.push(N.generateMipmaps),R.push(N.premultiplyAlpha),R.push(N.flipY),R.push(N.unpackAlignment),R.push(N.colorSpace),R.join()}function ae(N,R){const Y=n.get(N);if(N.isVideoTexture&&mt(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&Y.__version!==N.version){const le=N.image;if(le===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(le.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{fe(Y,N,R);return}}else N.isExternalTexture&&(Y.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(r.TEXTURE_2D,Y.__webglTexture,r.TEXTURE0+R)}function se(N,R){const Y=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&Y.__version!==N.version){fe(Y,N,R);return}t.bindTexture(r.TEXTURE_2D_ARRAY,Y.__webglTexture,r.TEXTURE0+R)}function Me(N,R){const Y=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&Y.__version!==N.version){fe(Y,N,R);return}t.bindTexture(r.TEXTURE_3D,Y.__webglTexture,r.TEXTURE0+R)}function ie(N,R){const Y=n.get(N);if(N.version>0&&Y.__version!==N.version){ye(Y,N,R);return}t.bindTexture(r.TEXTURE_CUBE_MAP,Y.__webglTexture,r.TEXTURE0+R)}const we={[Qi]:r.REPEAT,[$i]:r.CLAMP_TO_EDGE,[Jo]:r.MIRRORED_REPEAT},Ne={[Tn]:r.NEAREST,[hh]:r.NEAREST_MIPMAP_NEAREST,[Ps]:r.NEAREST_MIPMAP_LINEAR,[hn]:r.LINEAR,[Vo]:r.LINEAR_MIPMAP_NEAREST,[ti]:r.LINEAR_MIPMAP_LINEAR},Qe={[Gp]:r.NEVER,[Yp]:r.ALWAYS,[Wp]:r.LESS,[Mh]:r.LEQUAL,[Xp]:r.EQUAL,[qp]:r.GEQUAL,[Kp]:r.GREATER,[jp]:r.NOTEQUAL};function _t(N,R){if(R.type===ni&&e.has("OES_texture_float_linear")===!1&&(R.magFilter===hn||R.magFilter===Vo||R.magFilter===Ps||R.magFilter===ti||R.minFilter===hn||R.minFilter===Vo||R.minFilter===Ps||R.minFilter===ti)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(N,r.TEXTURE_WRAP_S,we[R.wrapS]),r.texParameteri(N,r.TEXTURE_WRAP_T,we[R.wrapT]),(N===r.TEXTURE_3D||N===r.TEXTURE_2D_ARRAY)&&r.texParameteri(N,r.TEXTURE_WRAP_R,we[R.wrapR]),r.texParameteri(N,r.TEXTURE_MAG_FILTER,Ne[R.magFilter]),r.texParameteri(N,r.TEXTURE_MIN_FILTER,Ne[R.minFilter]),R.compareFunction&&(r.texParameteri(N,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(N,r.TEXTURE_COMPARE_FUNC,Qe[R.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===Tn||R.minFilter!==Ps&&R.minFilter!==ti||R.type===ni&&e.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||n.get(R).__currentAnisotropy){const Y=e.get("EXT_texture_filter_anisotropic");r.texParameterf(N,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,i.getMaxAnisotropy())),n.get(R).__currentAnisotropy=R.anisotropy}}}function Lt(N,R){let Y=!1;N.__webglInit===void 0&&(N.__webglInit=!0,R.addEventListener("dispose",F));const le=R.source;let xe=p.get(le);xe===void 0&&(xe={},p.set(le,xe));const ue=ne(R);if(ue!==N.__cacheKey){xe[ue]===void 0&&(xe[ue]={texture:r.createTexture(),usedTimes:0},o.memory.textures++,Y=!0),xe[ue].usedTimes++;const Je=xe[N.__cacheKey];Je!==void 0&&(xe[N.__cacheKey].usedTimes--,Je.usedTimes===0&&P(R)),N.__cacheKey=ue,N.__webglTexture=xe[ue].texture}return Y}function Ht(N,R,Y){return Math.floor(Math.floor(N/Y)/R)}function Mt(N,R,Y,le){const ue=N.updateRanges;if(ue.length===0)t.texSubImage2D(r.TEXTURE_2D,0,0,0,R.width,R.height,Y,le,R.data);else{ue.sort((Se,Ce)=>Se.start-Ce.start);let Je=0;for(let Se=1;Se<ue.length;Se++){const Ce=ue[Je],rt=ue[Se],Ke=Ce.start+Ce.count,De=Ht(rt.start,R.width,4),pt=Ht(Ce.start,R.width,4);rt.start<=Ke+1&&De===pt&&Ht(rt.start+rt.count-1,R.width,4)===De?Ce.count=Math.max(Ce.count,rt.start+rt.count-Ce.start):(++Je,ue[Je]=rt)}ue.length=Je+1;const Ae=r.getParameter(r.UNPACK_ROW_LENGTH),We=r.getParameter(r.UNPACK_SKIP_PIXELS),Be=r.getParameter(r.UNPACK_SKIP_ROWS);r.pixelStorei(r.UNPACK_ROW_LENGTH,R.width);for(let Se=0,Ce=ue.length;Se<Ce;Se++){const rt=ue[Se],Ke=Math.floor(rt.start/4),De=Math.ceil(rt.count/4),pt=Ke%R.width,W=Math.floor(Ke/R.width),Ee=De,Te=1;r.pixelStorei(r.UNPACK_SKIP_PIXELS,pt),r.pixelStorei(r.UNPACK_SKIP_ROWS,W),t.texSubImage2D(r.TEXTURE_2D,0,pt,W,Ee,Te,Y,le,R.data)}N.clearUpdateRanges(),r.pixelStorei(r.UNPACK_ROW_LENGTH,Ae),r.pixelStorei(r.UNPACK_SKIP_PIXELS,We),r.pixelStorei(r.UNPACK_SKIP_ROWS,Be)}}function fe(N,R,Y){let le=r.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(le=r.TEXTURE_2D_ARRAY),R.isData3DTexture&&(le=r.TEXTURE_3D);const xe=Lt(N,R),ue=R.source;t.bindTexture(le,N.__webglTexture,r.TEXTURE0+Y);const Je=n.get(ue);if(ue.version!==Je.__version||xe===!0){t.activeTexture(r.TEXTURE0+Y);const Ae=It.getPrimaries(It.workingColorSpace),We=R.colorSpace===qi?null:It.getPrimaries(R.colorSpace),Be=R.colorSpace===qi||Ae===We?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,R.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,R.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Be);let Se=b(R.image,!1,i.maxTextureSize);Se=Jt(R,Se);const Ce=s.convert(R.format,R.colorSpace),rt=s.convert(R.type);let Ke=A(R.internalFormat,Ce,rt,R.colorSpace,R.isVideoTexture);_t(le,R);let De;const pt=R.mipmaps,W=R.isVideoTexture!==!0,Ee=Je.__version===void 0||xe===!0,Te=ue.dataReady,ke=D(R,Se);if(R.isDepthTexture)Ke=E(R.format===zs,R.type),Ee&&(W?t.texStorage2D(r.TEXTURE_2D,1,Ke,Se.width,Se.height):t.texImage2D(r.TEXTURE_2D,0,Ke,Se.width,Se.height,0,Ce,rt,null));else if(R.isDataTexture)if(pt.length>0){W&&Ee&&t.texStorage2D(r.TEXTURE_2D,ke,Ke,pt[0].width,pt[0].height);for(let be=0,me=pt.length;be<me;be++)De=pt[be],W?Te&&t.texSubImage2D(r.TEXTURE_2D,be,0,0,De.width,De.height,Ce,rt,De.data):t.texImage2D(r.TEXTURE_2D,be,Ke,De.width,De.height,0,Ce,rt,De.data);R.generateMipmaps=!1}else W?(Ee&&t.texStorage2D(r.TEXTURE_2D,ke,Ke,Se.width,Se.height),Te&&Mt(R,Se,Ce,rt)):t.texImage2D(r.TEXTURE_2D,0,Ke,Se.width,Se.height,0,Ce,rt,Se.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){W&&Ee&&t.texStorage3D(r.TEXTURE_2D_ARRAY,ke,Ke,pt[0].width,pt[0].height,Se.depth);for(let be=0,me=pt.length;be<me;be++)if(De=pt[be],R.format!==Bn)if(Ce!==null)if(W){if(Te)if(R.layerUpdates.size>0){const He=Rf(De.width,De.height,R.format,R.type);for(const ot of R.layerUpdates){const Pt=De.data.subarray(ot*He/De.data.BYTES_PER_ELEMENT,(ot+1)*He/De.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,be,0,0,ot,De.width,De.height,1,Ce,Pt)}R.clearLayerUpdates()}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,be,0,0,0,De.width,De.height,Se.depth,Ce,De.data)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,be,Ke,De.width,De.height,Se.depth,0,De.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else W?Te&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,be,0,0,0,De.width,De.height,Se.depth,Ce,rt,De.data):t.texImage3D(r.TEXTURE_2D_ARRAY,be,Ke,De.width,De.height,Se.depth,0,Ce,rt,De.data)}else{W&&Ee&&t.texStorage2D(r.TEXTURE_2D,ke,Ke,pt[0].width,pt[0].height);for(let be=0,me=pt.length;be<me;be++)De=pt[be],R.format!==Bn?Ce!==null?W?Te&&t.compressedTexSubImage2D(r.TEXTURE_2D,be,0,0,De.width,De.height,Ce,De.data):t.compressedTexImage2D(r.TEXTURE_2D,be,Ke,De.width,De.height,0,De.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):W?Te&&t.texSubImage2D(r.TEXTURE_2D,be,0,0,De.width,De.height,Ce,rt,De.data):t.texImage2D(r.TEXTURE_2D,be,Ke,De.width,De.height,0,Ce,rt,De.data)}else if(R.isDataArrayTexture)if(W){if(Ee&&t.texStorage3D(r.TEXTURE_2D_ARRAY,ke,Ke,Se.width,Se.height,Se.depth),Te)if(R.layerUpdates.size>0){const be=Rf(Se.width,Se.height,R.format,R.type);for(const me of R.layerUpdates){const He=Se.data.subarray(me*be/Se.data.BYTES_PER_ELEMENT,(me+1)*be/Se.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,me,Se.width,Se.height,1,Ce,rt,He)}R.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,Se.width,Se.height,Se.depth,Ce,rt,Se.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,Ke,Se.width,Se.height,Se.depth,0,Ce,rt,Se.data);else if(R.isData3DTexture)W?(Ee&&t.texStorage3D(r.TEXTURE_3D,ke,Ke,Se.width,Se.height,Se.depth),Te&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,Se.width,Se.height,Se.depth,Ce,rt,Se.data)):t.texImage3D(r.TEXTURE_3D,0,Ke,Se.width,Se.height,Se.depth,0,Ce,rt,Se.data);else if(R.isFramebufferTexture){if(Ee)if(W)t.texStorage2D(r.TEXTURE_2D,ke,Ke,Se.width,Se.height);else{let be=Se.width,me=Se.height;for(let He=0;He<ke;He++)t.texImage2D(r.TEXTURE_2D,He,Ke,be,me,0,Ce,rt,null),be>>=1,me>>=1}}else if(pt.length>0){if(W&&Ee){const be=Wt(pt[0]);t.texStorage2D(r.TEXTURE_2D,ke,Ke,be.width,be.height)}for(let be=0,me=pt.length;be<me;be++)De=pt[be],W?Te&&t.texSubImage2D(r.TEXTURE_2D,be,0,0,Ce,rt,De):t.texImage2D(r.TEXTURE_2D,be,Ke,Ce,rt,De);R.generateMipmaps=!1}else if(W){if(Ee){const be=Wt(Se);t.texStorage2D(r.TEXTURE_2D,ke,Ke,be.width,be.height)}Te&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,Ce,rt,Se)}else t.texImage2D(r.TEXTURE_2D,0,Ke,Ce,rt,Se);_(R)&&g(le),Je.__version=ue.version,R.onUpdate&&R.onUpdate(R)}N.__version=R.version}function ye(N,R,Y){if(R.image.length!==6)return;const le=Lt(N,R),xe=R.source;t.bindTexture(r.TEXTURE_CUBE_MAP,N.__webglTexture,r.TEXTURE0+Y);const ue=n.get(xe);if(xe.version!==ue.__version||le===!0){t.activeTexture(r.TEXTURE0+Y);const Je=It.getPrimaries(It.workingColorSpace),Ae=R.colorSpace===qi?null:It.getPrimaries(R.colorSpace),We=R.colorSpace===qi||Je===Ae?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,R.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,R.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,We);const Be=R.isCompressedTexture||R.image[0].isCompressedTexture,Se=R.image[0]&&R.image[0].isDataTexture,Ce=[];for(let me=0;me<6;me++)!Be&&!Se?Ce[me]=b(R.image[me],!0,i.maxCubemapSize):Ce[me]=Se?R.image[me].image:R.image[me],Ce[me]=Jt(R,Ce[me]);const rt=Ce[0],Ke=s.convert(R.format,R.colorSpace),De=s.convert(R.type),pt=A(R.internalFormat,Ke,De,R.colorSpace),W=R.isVideoTexture!==!0,Ee=ue.__version===void 0||le===!0,Te=xe.dataReady;let ke=D(R,rt);_t(r.TEXTURE_CUBE_MAP,R);let be;if(Be){W&&Ee&&t.texStorage2D(r.TEXTURE_CUBE_MAP,ke,pt,rt.width,rt.height);for(let me=0;me<6;me++){be=Ce[me].mipmaps;for(let He=0;He<be.length;He++){const ot=be[He];R.format!==Bn?Ke!==null?W?Te&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+me,He,0,0,ot.width,ot.height,Ke,ot.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+me,He,pt,ot.width,ot.height,0,ot.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):W?Te&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+me,He,0,0,ot.width,ot.height,Ke,De,ot.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+me,He,pt,ot.width,ot.height,0,Ke,De,ot.data)}}}else{if(be=R.mipmaps,W&&Ee){be.length>0&&ke++;const me=Wt(Ce[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,ke,pt,me.width,me.height)}for(let me=0;me<6;me++)if(Se){W?Te&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,0,0,Ce[me].width,Ce[me].height,Ke,De,Ce[me].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,pt,Ce[me].width,Ce[me].height,0,Ke,De,Ce[me].data);for(let He=0;He<be.length;He++){const Pt=be[He].image[me].image;W?Te&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+me,He+1,0,0,Pt.width,Pt.height,Ke,De,Pt.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+me,He+1,pt,Pt.width,Pt.height,0,Ke,De,Pt.data)}}else{W?Te&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,0,0,Ke,De,Ce[me]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,pt,Ke,De,Ce[me]);for(let He=0;He<be.length;He++){const ot=be[He];W?Te&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+me,He+1,0,0,Ke,De,ot.image[me]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+me,He+1,pt,Ke,De,ot.image[me])}}}_(R)&&g(r.TEXTURE_CUBE_MAP),ue.__version=xe.version,R.onUpdate&&R.onUpdate(R)}N.__version=R.version}function Ve(N,R,Y,le,xe,ue){const Je=s.convert(Y.format,Y.colorSpace),Ae=s.convert(Y.type),We=A(Y.internalFormat,Je,Ae,Y.colorSpace),Be=n.get(R),Se=n.get(Y);if(Se.__renderTarget=R,!Be.__hasExternalTextures){const Ce=Math.max(1,R.width>>ue),rt=Math.max(1,R.height>>ue);xe===r.TEXTURE_3D||xe===r.TEXTURE_2D_ARRAY?t.texImage3D(xe,ue,We,Ce,rt,R.depth,0,Je,Ae,null):t.texImage2D(xe,ue,We,Ce,rt,0,Je,Ae,null)}t.bindFramebuffer(r.FRAMEBUFFER,N),pe(R)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,le,xe,Se.__webglTexture,0,Gt(R)):(xe===r.TEXTURE_2D||xe>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&xe<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,le,xe,Se.__webglTexture,ue),t.bindFramebuffer(r.FRAMEBUFFER,null)}function lt(N,R,Y){if(r.bindRenderbuffer(r.RENDERBUFFER,N),R.depthBuffer){const le=R.depthTexture,xe=le&&le.isDepthTexture?le.type:null,ue=E(R.stencilBuffer,xe),Je=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Ae=Gt(R);pe(R)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Ae,ue,R.width,R.height):Y?r.renderbufferStorageMultisample(r.RENDERBUFFER,Ae,ue,R.width,R.height):r.renderbufferStorage(r.RENDERBUFFER,ue,R.width,R.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,Je,r.RENDERBUFFER,N)}else{const le=R.textures;for(let xe=0;xe<le.length;xe++){const ue=le[xe],Je=s.convert(ue.format,ue.colorSpace),Ae=s.convert(ue.type),We=A(ue.internalFormat,Je,Ae,ue.colorSpace),Be=Gt(R);Y&&pe(R)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,Be,We,R.width,R.height):pe(R)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Be,We,R.width,R.height):r.renderbufferStorage(r.RENDERBUFFER,We,R.width,R.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function Ze(N,R){if(R&&R.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(r.FRAMEBUFFER,N),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const le=n.get(R.depthTexture);le.__renderTarget=R,(!le.__webglTexture||R.depthTexture.image.width!==R.width||R.depthTexture.image.height!==R.height)&&(R.depthTexture.image.width=R.width,R.depthTexture.image.height=R.height,R.depthTexture.needsUpdate=!0),ae(R.depthTexture,0);const xe=le.__webglTexture,ue=Gt(R);if(R.depthTexture.format===ks)pe(R)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,xe,0,ue):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,xe,0);else if(R.depthTexture.format===zs)pe(R)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,xe,0,ue):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,xe,0);else throw new Error("Unknown depthTexture format")}function bt(N){const R=n.get(N),Y=N.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==N.depthTexture){const le=N.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),le){const xe=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,le.removeEventListener("dispose",xe)};le.addEventListener("dispose",xe),R.__depthDisposeCallback=xe}R.__boundDepthTexture=le}if(N.depthTexture&&!R.__autoAllocateDepthBuffer){if(Y)throw new Error("target.depthTexture not supported in Cube render targets");const le=N.texture.mipmaps;le&&le.length>0?Ze(R.__webglFramebuffer[0],N):Ze(R.__webglFramebuffer,N)}else if(Y){R.__webglDepthbuffer=[];for(let le=0;le<6;le++)if(t.bindFramebuffer(r.FRAMEBUFFER,R.__webglFramebuffer[le]),R.__webglDepthbuffer[le]===void 0)R.__webglDepthbuffer[le]=r.createRenderbuffer(),lt(R.__webglDepthbuffer[le],N,!1);else{const xe=N.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ue=R.__webglDepthbuffer[le];r.bindRenderbuffer(r.RENDERBUFFER,ue),r.framebufferRenderbuffer(r.FRAMEBUFFER,xe,r.RENDERBUFFER,ue)}}else{const le=N.texture.mipmaps;if(le&&le.length>0?t.bindFramebuffer(r.FRAMEBUFFER,R.__webglFramebuffer[0]):t.bindFramebuffer(r.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=r.createRenderbuffer(),lt(R.__webglDepthbuffer,N,!1);else{const xe=N.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ue=R.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,ue),r.framebufferRenderbuffer(r.FRAMEBUFFER,xe,r.RENDERBUFFER,ue)}}t.bindFramebuffer(r.FRAMEBUFFER,null)}function on(N,R,Y){const le=n.get(N);R!==void 0&&Ve(le.__webglFramebuffer,N,N.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),Y!==void 0&&bt(N)}function V(N){const R=N.texture,Y=n.get(N),le=n.get(R);N.addEventListener("dispose",O);const xe=N.textures,ue=N.isWebGLCubeRenderTarget===!0,Je=xe.length>1;if(Je||(le.__webglTexture===void 0&&(le.__webglTexture=r.createTexture()),le.__version=R.version,o.memory.textures++),ue){Y.__webglFramebuffer=[];for(let Ae=0;Ae<6;Ae++)if(R.mipmaps&&R.mipmaps.length>0){Y.__webglFramebuffer[Ae]=[];for(let We=0;We<R.mipmaps.length;We++)Y.__webglFramebuffer[Ae][We]=r.createFramebuffer()}else Y.__webglFramebuffer[Ae]=r.createFramebuffer()}else{if(R.mipmaps&&R.mipmaps.length>0){Y.__webglFramebuffer=[];for(let Ae=0;Ae<R.mipmaps.length;Ae++)Y.__webglFramebuffer[Ae]=r.createFramebuffer()}else Y.__webglFramebuffer=r.createFramebuffer();if(Je)for(let Ae=0,We=xe.length;Ae<We;Ae++){const Be=n.get(xe[Ae]);Be.__webglTexture===void 0&&(Be.__webglTexture=r.createTexture(),o.memory.textures++)}if(N.samples>0&&pe(N)===!1){Y.__webglMultisampledFramebuffer=r.createFramebuffer(),Y.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let Ae=0;Ae<xe.length;Ae++){const We=xe[Ae];Y.__webglColorRenderbuffer[Ae]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,Y.__webglColorRenderbuffer[Ae]);const Be=s.convert(We.format,We.colorSpace),Se=s.convert(We.type),Ce=A(We.internalFormat,Be,Se,We.colorSpace,N.isXRRenderTarget===!0),rt=Gt(N);r.renderbufferStorageMultisample(r.RENDERBUFFER,rt,Ce,N.width,N.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ae,r.RENDERBUFFER,Y.__webglColorRenderbuffer[Ae])}r.bindRenderbuffer(r.RENDERBUFFER,null),N.depthBuffer&&(Y.__webglDepthRenderbuffer=r.createRenderbuffer(),lt(Y.__webglDepthRenderbuffer,N,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(ue){t.bindTexture(r.TEXTURE_CUBE_MAP,le.__webglTexture),_t(r.TEXTURE_CUBE_MAP,R);for(let Ae=0;Ae<6;Ae++)if(R.mipmaps&&R.mipmaps.length>0)for(let We=0;We<R.mipmaps.length;We++)Ve(Y.__webglFramebuffer[Ae][We],N,R,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,We);else Ve(Y.__webglFramebuffer[Ae],N,R,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0);_(R)&&g(r.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Je){for(let Ae=0,We=xe.length;Ae<We;Ae++){const Be=xe[Ae],Se=n.get(Be);let Ce=r.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(Ce=N.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(Ce,Se.__webglTexture),_t(Ce,Be),Ve(Y.__webglFramebuffer,N,Be,r.COLOR_ATTACHMENT0+Ae,Ce,0),_(Be)&&g(Ce)}t.unbindTexture()}else{let Ae=r.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(Ae=N.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(Ae,le.__webglTexture),_t(Ae,R),R.mipmaps&&R.mipmaps.length>0)for(let We=0;We<R.mipmaps.length;We++)Ve(Y.__webglFramebuffer[We],N,R,r.COLOR_ATTACHMENT0,Ae,We);else Ve(Y.__webglFramebuffer,N,R,r.COLOR_ATTACHMENT0,Ae,0);_(R)&&g(Ae),t.unbindTexture()}N.depthBuffer&&bt(N)}function kt(N){const R=N.textures;for(let Y=0,le=R.length;Y<le;Y++){const xe=R[Y];if(_(xe)){const ue=T(N),Je=n.get(xe).__webglTexture;t.bindTexture(ue,Je),g(ue),t.unbindTexture()}}}const ut=[],nt=[];function Ge(N){if(N.samples>0){if(pe(N)===!1){const R=N.textures,Y=N.width,le=N.height;let xe=r.COLOR_BUFFER_BIT;const ue=N.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Je=n.get(N),Ae=R.length>1;if(Ae)for(let Be=0;Be<R.length;Be++)t.bindFramebuffer(r.FRAMEBUFFER,Je.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Be,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,Je.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Be,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,Je.__webglMultisampledFramebuffer);const We=N.texture.mipmaps;We&&We.length>0?t.bindFramebuffer(r.DRAW_FRAMEBUFFER,Je.__webglFramebuffer[0]):t.bindFramebuffer(r.DRAW_FRAMEBUFFER,Je.__webglFramebuffer);for(let Be=0;Be<R.length;Be++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(xe|=r.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(xe|=r.STENCIL_BUFFER_BIT)),Ae){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,Je.__webglColorRenderbuffer[Be]);const Se=n.get(R[Be]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,Se,0)}r.blitFramebuffer(0,0,Y,le,0,0,Y,le,xe,r.NEAREST),c===!0&&(ut.length=0,nt.length=0,ut.push(r.COLOR_ATTACHMENT0+Be),N.depthBuffer&&N.resolveDepthBuffer===!1&&(ut.push(ue),nt.push(ue),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,nt)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,ut))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),Ae)for(let Be=0;Be<R.length;Be++){t.bindFramebuffer(r.FRAMEBUFFER,Je.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Be,r.RENDERBUFFER,Je.__webglColorRenderbuffer[Be]);const Se=n.get(R[Be]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,Je.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Be,r.TEXTURE_2D,Se,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,Je.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.resolveDepthBuffer===!1&&c){const R=N.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[R])}}}function Gt(N){return Math.min(i.maxSamples,N.samples)}function pe(N){const R=n.get(N);return N.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function mt(N){const R=o.render.frame;h.get(N)!==R&&(h.set(N,R),N.update())}function Jt(N,R){const Y=N.colorSpace,le=N.format,xe=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||Y!==An&&Y!==qi&&(It.getTransfer(Y)===Bt?(le!==Bn||xe!==oi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Y)),R}function Wt(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(f.width=N.naturalWidth||N.width,f.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(f.width=N.displayWidth,f.height=N.displayHeight):(f.width=N.width,f.height=N.height),f}this.allocateTextureUnit=J,this.resetTextureUnits=X,this.setTexture2D=ae,this.setTexture2DArray=se,this.setTexture3D=Me,this.setTextureCube=ie,this.rebindTextures=on,this.setupRenderTarget=V,this.updateRenderTargetMipmap=kt,this.updateMultisampleRenderTarget=Ge,this.setupDepthRenderbuffer=bt,this.setupFrameBufferTexture=Ve,this.useMultisampledRTT=pe}function lx(r,e){function t(n,i=qi){let s;const o=It.getTransfer(i);if(n===oi)return r.UNSIGNED_BYTE;if(n===zl)return r.UNSIGNED_SHORT_4_4_4_4;if(n===Vl)return r.UNSIGNED_SHORT_5_5_5_1;if(n===mh)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===gh)return r.UNSIGNED_INT_10F_11F_11F_REV;if(n===dh)return r.BYTE;if(n===ph)return r.SHORT;if(n===Os)return r.UNSIGNED_SHORT;if(n===kl)return r.INT;if(n===vr)return r.UNSIGNED_INT;if(n===ni)return r.FLOAT;if(n===_r)return r.HALF_FLOAT;if(n===vh)return r.ALPHA;if(n===_h)return r.RGB;if(n===Bn)return r.RGBA;if(n===ks)return r.DEPTH_COMPONENT;if(n===zs)return r.DEPTH_STENCIL;if(n===aa)return r.RED;if(n===Hl)return r.RED_INTEGER;if(n===yh)return r.RG;if(n===Gl)return r.RG_INTEGER;if(n===Wl)return r.RGBA_INTEGER;if(n===Ho||n===Go||n===Wo||n===Xo)if(o===Bt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Ho)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Go)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Wo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Xo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Ho)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Go)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Wo)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Xo)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Xc||n===Kc||n===jc||n===qc)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Xc)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Kc)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===jc)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===qc)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Yc||n===$c||n===Zc)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Yc||n===$c)return o===Bt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Zc)return o===Bt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Jc||n===Qc||n===el||n===tl||n===nl||n===il||n===rl||n===sl||n===ol||n===al||n===cl||n===ll||n===ul||n===fl)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Jc)return o===Bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Qc)return o===Bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===el)return o===Bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===tl)return o===Bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===nl)return o===Bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===il)return o===Bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===rl)return o===Bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===sl)return o===Bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ol)return o===Bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===al)return o===Bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===cl)return o===Bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ll)return o===Bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ul)return o===Bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===fl)return o===Bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===hl||n===dl||n===pl)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===hl)return o===Bt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===dl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===pl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ml||n===gl||n===vl||n===_l)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===ml)return s.COMPRESSED_RED_RGTC1_EXT;if(n===gl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===vl)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===_l)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Bs?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:t}}const ux=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,fx=`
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

}`;class hx{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new Uh(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Kn({vertexShader:ux,fragmentShader:fx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new xn(new fa(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class dx extends yr{constructor(e,t){super();const n=this;let i=null,s=1,o=null,a="local-floor",c=1,f=null,h=null,d=null,p=null,v=null,x=null;const b=typeof XRWebGLBinding<"u",_=new hx,g={},T=t.getContextAttributes();let A=null,E=null;const D=[],F=[],O=new ht;let z=null;const P=new yn;P.viewport=new Dt;const w=new yn;w.viewport=new Dt;const B=[P,w],X=new Mg;let J=null,ne=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(fe){let ye=D[fe];return ye===void 0&&(ye=new gc,D[fe]=ye),ye.getTargetRaySpace()},this.getControllerGrip=function(fe){let ye=D[fe];return ye===void 0&&(ye=new gc,D[fe]=ye),ye.getGripSpace()},this.getHand=function(fe){let ye=D[fe];return ye===void 0&&(ye=new gc,D[fe]=ye),ye.getHandSpace()};function ae(fe){const ye=F.indexOf(fe.inputSource);if(ye===-1)return;const Ve=D[ye];Ve!==void 0&&(Ve.update(fe.inputSource,fe.frame,f||o),Ve.dispatchEvent({type:fe.type,data:fe.inputSource}))}function se(){i.removeEventListener("select",ae),i.removeEventListener("selectstart",ae),i.removeEventListener("selectend",ae),i.removeEventListener("squeeze",ae),i.removeEventListener("squeezestart",ae),i.removeEventListener("squeezeend",ae),i.removeEventListener("end",se),i.removeEventListener("inputsourceschange",Me);for(let fe=0;fe<D.length;fe++){const ye=F[fe];ye!==null&&(F[fe]=null,D[fe].disconnect(ye))}J=null,ne=null,_.reset();for(const fe in g)delete g[fe];e.setRenderTarget(A),v=null,p=null,d=null,i=null,E=null,Mt.stop(),n.isPresenting=!1,e.setPixelRatio(z),e.setSize(O.width,O.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(fe){s=fe,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(fe){a=fe,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return f||o},this.setReferenceSpace=function(fe){f=fe},this.getBaseLayer=function(){return p!==null?p:v},this.getBinding=function(){return d===null&&b&&(d=new XRWebGLBinding(i,t)),d},this.getFrame=function(){return x},this.getSession=function(){return i},this.setSession=async function(fe){if(i=fe,i!==null){if(A=e.getRenderTarget(),i.addEventListener("select",ae),i.addEventListener("selectstart",ae),i.addEventListener("selectend",ae),i.addEventListener("squeeze",ae),i.addEventListener("squeezestart",ae),i.addEventListener("squeezeend",ae),i.addEventListener("end",se),i.addEventListener("inputsourceschange",Me),T.xrCompatible!==!0&&await t.makeXRCompatible(),z=e.getPixelRatio(),e.getSize(O),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ve=null,lt=null,Ze=null;T.depth&&(Ze=T.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ve=T.stencil?zs:ks,lt=T.stencil?Bs:vr);const bt={colorFormat:t.RGBA8,depthFormat:Ze,scaleFactor:s};d=this.getBinding(),p=d.createProjectionLayer(bt),i.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),E=new ai(p.textureWidth,p.textureHeight,{format:Bn,type:oi,depthTexture:new eu(p.textureWidth,p.textureHeight,lt,void 0,void 0,void 0,void 0,void 0,void 0,Ve),stencilBuffer:T.stencil,colorSpace:e.outputColorSpace,samples:T.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{const Ve={antialias:T.antialias,alpha:!0,depth:T.depth,stencil:T.stencil,framebufferScaleFactor:s};v=new XRWebGLLayer(i,t,Ve),i.updateRenderState({baseLayer:v}),e.setPixelRatio(1),e.setSize(v.framebufferWidth,v.framebufferHeight,!1),E=new ai(v.framebufferWidth,v.framebufferHeight,{format:Bn,type:oi,colorSpace:e.outputColorSpace,stencilBuffer:T.stencil,resolveDepthBuffer:v.ignoreDepthValues===!1,resolveStencilBuffer:v.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(c),f=null,o=await i.requestReferenceSpace(a),Mt.setContext(i),Mt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function Me(fe){for(let ye=0;ye<fe.removed.length;ye++){const Ve=fe.removed[ye],lt=F.indexOf(Ve);lt>=0&&(F[lt]=null,D[lt].disconnect(Ve))}for(let ye=0;ye<fe.added.length;ye++){const Ve=fe.added[ye];let lt=F.indexOf(Ve);if(lt===-1){for(let bt=0;bt<D.length;bt++)if(bt>=F.length){F.push(Ve),lt=bt;break}else if(F[bt]===null){F[bt]=Ve,lt=bt;break}if(lt===-1)break}const Ze=D[lt];Ze&&Ze.connect(Ve)}}const ie=new H,we=new H;function Ne(fe,ye,Ve){ie.setFromMatrixPosition(ye.matrixWorld),we.setFromMatrixPosition(Ve.matrixWorld);const lt=ie.distanceTo(we),Ze=ye.projectionMatrix.elements,bt=Ve.projectionMatrix.elements,on=Ze[14]/(Ze[10]-1),V=Ze[14]/(Ze[10]+1),kt=(Ze[9]+1)/Ze[5],ut=(Ze[9]-1)/Ze[5],nt=(Ze[8]-1)/Ze[0],Ge=(bt[8]+1)/bt[0],Gt=on*nt,pe=on*Ge,mt=lt/(-nt+Ge),Jt=mt*-nt;if(ye.matrixWorld.decompose(fe.position,fe.quaternion,fe.scale),fe.translateX(Jt),fe.translateZ(mt),fe.matrixWorld.compose(fe.position,fe.quaternion,fe.scale),fe.matrixWorldInverse.copy(fe.matrixWorld).invert(),Ze[10]===-1)fe.projectionMatrix.copy(ye.projectionMatrix),fe.projectionMatrixInverse.copy(ye.projectionMatrixInverse);else{const Wt=on+mt,N=V+mt,R=Gt-Jt,Y=pe+(lt-Jt),le=kt*V/N*Wt,xe=ut*V/N*Wt;fe.projectionMatrix.makePerspective(R,Y,le,xe,Wt,N),fe.projectionMatrixInverse.copy(fe.projectionMatrix).invert()}}function Qe(fe,ye){ye===null?fe.matrixWorld.copy(fe.matrix):fe.matrixWorld.multiplyMatrices(ye.matrixWorld,fe.matrix),fe.matrixWorldInverse.copy(fe.matrixWorld).invert()}this.updateCamera=function(fe){if(i===null)return;let ye=fe.near,Ve=fe.far;_.texture!==null&&(_.depthNear>0&&(ye=_.depthNear),_.depthFar>0&&(Ve=_.depthFar)),X.near=w.near=P.near=ye,X.far=w.far=P.far=Ve,(J!==X.near||ne!==X.far)&&(i.updateRenderState({depthNear:X.near,depthFar:X.far}),J=X.near,ne=X.far),X.layers.mask=fe.layers.mask|6,P.layers.mask=X.layers.mask&3,w.layers.mask=X.layers.mask&5;const lt=fe.parent,Ze=X.cameras;Qe(X,lt);for(let bt=0;bt<Ze.length;bt++)Qe(Ze[bt],lt);Ze.length===2?Ne(X,P,w):X.projectionMatrix.copy(P.projectionMatrix),_t(fe,X,lt)};function _t(fe,ye,Ve){Ve===null?fe.matrix.copy(ye.matrixWorld):(fe.matrix.copy(Ve.matrixWorld),fe.matrix.invert(),fe.matrix.multiply(ye.matrixWorld)),fe.matrix.decompose(fe.position,fe.quaternion,fe.scale),fe.updateMatrixWorld(!0),fe.projectionMatrix.copy(ye.projectionMatrix),fe.projectionMatrixInverse.copy(ye.projectionMatrixInverse),fe.isPerspectiveCamera&&(fe.fov=Jr*2*Math.atan(1/fe.projectionMatrix.elements[5]),fe.zoom=1)}this.getCamera=function(){return X},this.getFoveation=function(){if(!(p===null&&v===null))return c},this.setFoveation=function(fe){c=fe,p!==null&&(p.fixedFoveation=fe),v!==null&&v.fixedFoveation!==void 0&&(v.fixedFoveation=fe)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(X)},this.getCameraTexture=function(fe){return g[fe]};let Lt=null;function Ht(fe,ye){if(h=ye.getViewerPose(f||o),x=ye,h!==null){const Ve=h.views;v!==null&&(e.setRenderTargetFramebuffer(E,v.framebuffer),e.setRenderTarget(E));let lt=!1;Ve.length!==X.cameras.length&&(X.cameras.length=0,lt=!0);for(let V=0;V<Ve.length;V++){const kt=Ve[V];let ut=null;if(v!==null)ut=v.getViewport(kt);else{const Ge=d.getViewSubImage(p,kt);ut=Ge.viewport,V===0&&(e.setRenderTargetTextures(E,Ge.colorTexture,Ge.depthStencilTexture),e.setRenderTarget(E))}let nt=B[V];nt===void 0&&(nt=new yn,nt.layers.enable(V),nt.viewport=new Dt,B[V]=nt),nt.matrix.fromArray(kt.transform.matrix),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.projectionMatrix.fromArray(kt.projectionMatrix),nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert(),nt.viewport.set(ut.x,ut.y,ut.width,ut.height),V===0&&(X.matrix.copy(nt.matrix),X.matrix.decompose(X.position,X.quaternion,X.scale)),lt===!0&&X.cameras.push(nt)}const Ze=i.enabledFeatures;if(Ze&&Ze.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&b){d=n.getBinding();const V=d.getDepthInformation(Ve[0]);V&&V.isValid&&V.texture&&_.init(V,i.renderState)}if(Ze&&Ze.includes("camera-access")&&b){e.state.unbindTexture(),d=n.getBinding();for(let V=0;V<Ve.length;V++){const kt=Ve[V].camera;if(kt){let ut=g[kt];ut||(ut=new Uh,g[kt]=ut);const nt=d.getCameraImage(kt);ut.sourceTexture=nt}}}}for(let Ve=0;Ve<D.length;Ve++){const lt=F[Ve],Ze=D[Ve];lt!==null&&Ze!==void 0&&Ze.update(lt,ye,f||o)}Lt&&Lt(fe,ye),ye.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ye}),x=null}const Mt=new zh;Mt.setAnimationLoop(Ht),this.setAnimationLoop=function(fe){Lt=fe},this.dispose=function(){}}}const hr=new ci,px=new dt;function mx(r,e){function t(_,g){_.matrixAutoUpdate===!0&&_.updateMatrix(),g.value.copy(_.matrix)}function n(_,g){g.color.getRGB(_.fogColor.value,Ah(r)),g.isFog?(_.fogNear.value=g.near,_.fogFar.value=g.far):g.isFogExp2&&(_.fogDensity.value=g.density)}function i(_,g,T,A,E){g.isMeshBasicMaterial||g.isMeshLambertMaterial?s(_,g):g.isMeshToonMaterial?(s(_,g),d(_,g)):g.isMeshPhongMaterial?(s(_,g),h(_,g)):g.isMeshStandardMaterial?(s(_,g),p(_,g),g.isMeshPhysicalMaterial&&v(_,g,E)):g.isMeshMatcapMaterial?(s(_,g),x(_,g)):g.isMeshDepthMaterial?s(_,g):g.isMeshDistanceMaterial?(s(_,g),b(_,g)):g.isMeshNormalMaterial?s(_,g):g.isLineBasicMaterial?(o(_,g),g.isLineDashedMaterial&&a(_,g)):g.isPointsMaterial?c(_,g,T,A):g.isSpriteMaterial?f(_,g):g.isShadowMaterial?(_.color.value.copy(g.color),_.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function s(_,g){_.opacity.value=g.opacity,g.color&&_.diffuse.value.copy(g.color),g.emissive&&_.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(_.map.value=g.map,t(g.map,_.mapTransform)),g.alphaMap&&(_.alphaMap.value=g.alphaMap,t(g.alphaMap,_.alphaMapTransform)),g.bumpMap&&(_.bumpMap.value=g.bumpMap,t(g.bumpMap,_.bumpMapTransform),_.bumpScale.value=g.bumpScale,g.side===Pn&&(_.bumpScale.value*=-1)),g.normalMap&&(_.normalMap.value=g.normalMap,t(g.normalMap,_.normalMapTransform),_.normalScale.value.copy(g.normalScale),g.side===Pn&&_.normalScale.value.negate()),g.displacementMap&&(_.displacementMap.value=g.displacementMap,t(g.displacementMap,_.displacementMapTransform),_.displacementScale.value=g.displacementScale,_.displacementBias.value=g.displacementBias),g.emissiveMap&&(_.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,_.emissiveMapTransform)),g.specularMap&&(_.specularMap.value=g.specularMap,t(g.specularMap,_.specularMapTransform)),g.alphaTest>0&&(_.alphaTest.value=g.alphaTest);const T=e.get(g),A=T.envMap,E=T.envMapRotation;A&&(_.envMap.value=A,hr.copy(E),hr.x*=-1,hr.y*=-1,hr.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(hr.y*=-1,hr.z*=-1),_.envMapRotation.value.setFromMatrix4(px.makeRotationFromEuler(hr)),_.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,_.reflectivity.value=g.reflectivity,_.ior.value=g.ior,_.refractionRatio.value=g.refractionRatio),g.lightMap&&(_.lightMap.value=g.lightMap,_.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,_.lightMapTransform)),g.aoMap&&(_.aoMap.value=g.aoMap,_.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,_.aoMapTransform))}function o(_,g){_.diffuse.value.copy(g.color),_.opacity.value=g.opacity,g.map&&(_.map.value=g.map,t(g.map,_.mapTransform))}function a(_,g){_.dashSize.value=g.dashSize,_.totalSize.value=g.dashSize+g.gapSize,_.scale.value=g.scale}function c(_,g,T,A){_.diffuse.value.copy(g.color),_.opacity.value=g.opacity,_.size.value=g.size*T,_.scale.value=A*.5,g.map&&(_.map.value=g.map,t(g.map,_.uvTransform)),g.alphaMap&&(_.alphaMap.value=g.alphaMap,t(g.alphaMap,_.alphaMapTransform)),g.alphaTest>0&&(_.alphaTest.value=g.alphaTest)}function f(_,g){_.diffuse.value.copy(g.color),_.opacity.value=g.opacity,_.rotation.value=g.rotation,g.map&&(_.map.value=g.map,t(g.map,_.mapTransform)),g.alphaMap&&(_.alphaMap.value=g.alphaMap,t(g.alphaMap,_.alphaMapTransform)),g.alphaTest>0&&(_.alphaTest.value=g.alphaTest)}function h(_,g){_.specular.value.copy(g.specular),_.shininess.value=Math.max(g.shininess,1e-4)}function d(_,g){g.gradientMap&&(_.gradientMap.value=g.gradientMap)}function p(_,g){_.metalness.value=g.metalness,g.metalnessMap&&(_.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,_.metalnessMapTransform)),_.roughness.value=g.roughness,g.roughnessMap&&(_.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,_.roughnessMapTransform)),g.envMap&&(_.envMapIntensity.value=g.envMapIntensity)}function v(_,g,T){_.ior.value=g.ior,g.sheen>0&&(_.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),_.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(_.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,_.sheenColorMapTransform)),g.sheenRoughnessMap&&(_.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,_.sheenRoughnessMapTransform))),g.clearcoat>0&&(_.clearcoat.value=g.clearcoat,_.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(_.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,_.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(_.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,_.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(_.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,_.clearcoatNormalMapTransform),_.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Pn&&_.clearcoatNormalScale.value.negate())),g.dispersion>0&&(_.dispersion.value=g.dispersion),g.iridescence>0&&(_.iridescence.value=g.iridescence,_.iridescenceIOR.value=g.iridescenceIOR,_.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],_.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(_.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,_.iridescenceMapTransform)),g.iridescenceThicknessMap&&(_.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,_.iridescenceThicknessMapTransform))),g.transmission>0&&(_.transmission.value=g.transmission,_.transmissionSamplerMap.value=T.texture,_.transmissionSamplerSize.value.set(T.width,T.height),g.transmissionMap&&(_.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,_.transmissionMapTransform)),_.thickness.value=g.thickness,g.thicknessMap&&(_.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,_.thicknessMapTransform)),_.attenuationDistance.value=g.attenuationDistance,_.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(_.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(_.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,_.anisotropyMapTransform))),_.specularIntensity.value=g.specularIntensity,_.specularColor.value.copy(g.specularColor),g.specularColorMap&&(_.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,_.specularColorMapTransform)),g.specularIntensityMap&&(_.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,_.specularIntensityMapTransform))}function x(_,g){g.matcap&&(_.matcap.value=g.matcap)}function b(_,g){const T=e.get(g).light;_.referencePosition.value.setFromMatrixPosition(T.matrixWorld),_.nearDistance.value=T.shadow.camera.near,_.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function gx(r,e,t,n){let i={},s={},o=[];const a=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function c(T,A){const E=A.program;n.uniformBlockBinding(T,E)}function f(T,A){let E=i[T.id];E===void 0&&(x(T),E=h(T),i[T.id]=E,T.addEventListener("dispose",_));const D=A.program;n.updateUBOMapping(T,D);const F=e.render.frame;s[T.id]!==F&&(p(T),s[T.id]=F)}function h(T){const A=d();T.__bindingPointIndex=A;const E=r.createBuffer(),D=T.__size,F=T.usage;return r.bindBuffer(r.UNIFORM_BUFFER,E),r.bufferData(r.UNIFORM_BUFFER,D,F),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,A,E),E}function d(){for(let T=0;T<a;T++)if(o.indexOf(T)===-1)return o.push(T),T;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(T){const A=i[T.id],E=T.uniforms,D=T.__cache;r.bindBuffer(r.UNIFORM_BUFFER,A);for(let F=0,O=E.length;F<O;F++){const z=Array.isArray(E[F])?E[F]:[E[F]];for(let P=0,w=z.length;P<w;P++){const B=z[P];if(v(B,F,P,D)===!0){const X=B.__offset,J=Array.isArray(B.value)?B.value:[B.value];let ne=0;for(let ae=0;ae<J.length;ae++){const se=J[ae],Me=b(se);typeof se=="number"||typeof se=="boolean"?(B.__data[0]=se,r.bufferSubData(r.UNIFORM_BUFFER,X+ne,B.__data)):se.isMatrix3?(B.__data[0]=se.elements[0],B.__data[1]=se.elements[1],B.__data[2]=se.elements[2],B.__data[3]=0,B.__data[4]=se.elements[3],B.__data[5]=se.elements[4],B.__data[6]=se.elements[5],B.__data[7]=0,B.__data[8]=se.elements[6],B.__data[9]=se.elements[7],B.__data[10]=se.elements[8],B.__data[11]=0):(se.toArray(B.__data,ne),ne+=Me.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,X,B.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function v(T,A,E,D){const F=T.value,O=A+"_"+E;if(D[O]===void 0)return typeof F=="number"||typeof F=="boolean"?D[O]=F:D[O]=F.clone(),!0;{const z=D[O];if(typeof F=="number"||typeof F=="boolean"){if(z!==F)return D[O]=F,!0}else if(z.equals(F)===!1)return z.copy(F),!0}return!1}function x(T){const A=T.uniforms;let E=0;const D=16;for(let O=0,z=A.length;O<z;O++){const P=Array.isArray(A[O])?A[O]:[A[O]];for(let w=0,B=P.length;w<B;w++){const X=P[w],J=Array.isArray(X.value)?X.value:[X.value];for(let ne=0,ae=J.length;ne<ae;ne++){const se=J[ne],Me=b(se),ie=E%D,we=ie%Me.boundary,Ne=ie+we;E+=we,Ne!==0&&D-Ne<Me.storage&&(E+=D-Ne),X.__data=new Float32Array(Me.storage/Float32Array.BYTES_PER_ELEMENT),X.__offset=E,E+=Me.storage}}}const F=E%D;return F>0&&(E+=D-F),T.__size=E,T.__cache={},this}function b(T){const A={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(A.boundary=4,A.storage=4):T.isVector2?(A.boundary=8,A.storage=8):T.isVector3||T.isColor?(A.boundary=16,A.storage=12):T.isVector4?(A.boundary=16,A.storage=16):T.isMatrix3?(A.boundary=48,A.storage=48):T.isMatrix4?(A.boundary=64,A.storage=64):T.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",T),A}function _(T){const A=T.target;A.removeEventListener("dispose",_);const E=o.indexOf(A.__bindingPointIndex);o.splice(E,1),r.deleteBuffer(i[A.id]),delete i[A.id],delete s[A.id]}function g(){for(const T in i)r.deleteBuffer(i[T]);o=[],i={},s={}}return{bind:c,update:f,dispose:g}}class vx{constructor(e={}){const{canvas:t=dm(),context:n=null,depth:i=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:f=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:p=!1}=e;this.isWebGLRenderer=!0;let v;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");v=n.getContextAttributes().alpha}else v=o;const x=new Uint32Array(4),b=new Int32Array(4);let _=null,g=null;const T=[],A=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ji,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const E=this;let D=!1;this._outputColorSpace=fn;let F=0,O=0,z=null,P=-1,w=null;const B=new Dt,X=new Dt;let J=null;const ne=new ct(0);let ae=0,se=t.width,Me=t.height,ie=1,we=null,Ne=null;const Qe=new Dt(0,0,se,Me),_t=new Dt(0,0,se,Me);let Lt=!1;const Ht=new es;let Mt=!1,fe=!1;const ye=new dt,Ve=new H,lt=new Dt,Ze={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let bt=!1;function on(){return z===null?ie:1}let V=n;function kt(I,j){return t.getContext(I,j)}try{const I={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:f,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Ol}`),t.addEventListener("webglcontextlost",Te,!1),t.addEventListener("webglcontextrestored",ke,!1),t.addEventListener("webglcontextcreationerror",be,!1),V===null){const j="webgl2";if(V=kt(j,I),V===null)throw kt(j)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(I){throw console.error("THREE.WebGLRenderer: "+I.message),I}let ut,nt,Ge,Gt,pe,mt,Jt,Wt,N,R,Y,le,xe,ue,Je,Ae,We,Be,Se,Ce,rt,Ke,De,pt;function W(){ut=new A0(V),ut.init(),Ke=new lx(V,ut),nt=new x0(V,ut,e,Ke),Ge=new ax(V,ut),nt.reversedDepthBuffer&&p&&Ge.buffers.depth.setReversed(!0),Gt=new P0(V),pe=new qy,mt=new cx(V,ut,Ge,pe,nt,Ke,Gt),Jt=new b0(E),Wt=new w0(E),N=new Fg(V),De=new _0(V,N),R=new R0(V,N,Gt,De),Y=new D0(V,R,N,Gt),Se=new I0(V,nt,mt),Ae=new M0(pe),le=new jy(E,Jt,Wt,ut,nt,De,Ae),xe=new mx(E,pe),ue=new $y,Je=new nx(ut),Be=new v0(E,Jt,Wt,Ge,Y,v,c),We=new sx(E,Y,nt),pt=new gx(V,Gt,nt,Ge),Ce=new y0(V,ut,Gt),rt=new C0(V,ut,Gt),Gt.programs=le.programs,E.capabilities=nt,E.extensions=ut,E.properties=pe,E.renderLists=ue,E.shadowMap=We,E.state=Ge,E.info=Gt}W();const Ee=new dx(E,V);this.xr=Ee,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){const I=ut.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){const I=ut.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return ie},this.setPixelRatio=function(I){I!==void 0&&(ie=I,this.setSize(se,Me,!1))},this.getSize=function(I){return I.set(se,Me)},this.setSize=function(I,j,ee=!0){if(Ee.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}se=I,Me=j,t.width=Math.floor(I*ie),t.height=Math.floor(j*ie),ee===!0&&(t.style.width=I+"px",t.style.height=j+"px"),this.setViewport(0,0,I,j)},this.getDrawingBufferSize=function(I){return I.set(se*ie,Me*ie).floor()},this.setDrawingBufferSize=function(I,j,ee){se=I,Me=j,ie=ee,t.width=Math.floor(I*ee),t.height=Math.floor(j*ee),this.setViewport(0,0,I,j)},this.getCurrentViewport=function(I){return I.copy(B)},this.getViewport=function(I){return I.copy(Qe)},this.setViewport=function(I,j,ee,Q){I.isVector4?Qe.set(I.x,I.y,I.z,I.w):Qe.set(I,j,ee,Q),Ge.viewport(B.copy(Qe).multiplyScalar(ie).round())},this.getScissor=function(I){return I.copy(_t)},this.setScissor=function(I,j,ee,Q){I.isVector4?_t.set(I.x,I.y,I.z,I.w):_t.set(I,j,ee,Q),Ge.scissor(X.copy(_t).multiplyScalar(ie).round())},this.getScissorTest=function(){return Lt},this.setScissorTest=function(I){Ge.setScissorTest(Lt=I)},this.setOpaqueSort=function(I){we=I},this.setTransparentSort=function(I){Ne=I},this.getClearColor=function(I){return I.copy(Be.getClearColor())},this.setClearColor=function(){Be.setClearColor(...arguments)},this.getClearAlpha=function(){return Be.getClearAlpha()},this.setClearAlpha=function(){Be.setClearAlpha(...arguments)},this.clear=function(I=!0,j=!0,ee=!0){let Q=0;if(I){let G=!1;if(z!==null){const ve=z.texture.format;G=ve===Wl||ve===Gl||ve===Hl}if(G){const ve=z.texture.type,Fe=ve===oi||ve===vr||ve===Os||ve===Bs||ve===zl||ve===Vl,ze=Be.getClearColor(),Oe=Be.getClearAlpha(),it=ze.r,st=ze.g,Xe=ze.b;Fe?(x[0]=it,x[1]=st,x[2]=Xe,x[3]=Oe,V.clearBufferuiv(V.COLOR,0,x)):(b[0]=it,b[1]=st,b[2]=Xe,b[3]=Oe,V.clearBufferiv(V.COLOR,0,b))}else Q|=V.COLOR_BUFFER_BIT}j&&(Q|=V.DEPTH_BUFFER_BIT),ee&&(Q|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Te,!1),t.removeEventListener("webglcontextrestored",ke,!1),t.removeEventListener("webglcontextcreationerror",be,!1),Be.dispose(),ue.dispose(),Je.dispose(),pe.dispose(),Jt.dispose(),Wt.dispose(),Y.dispose(),De.dispose(),pt.dispose(),le.dispose(),Ee.dispose(),Ee.removeEventListener("sessionstart",Qt),Ee.removeEventListener("sessionend",je),Ln.stop()};function Te(I){I.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),D=!0}function ke(){console.log("THREE.WebGLRenderer: Context Restored."),D=!1;const I=Gt.autoReset,j=We.enabled,ee=We.autoUpdate,Q=We.needsUpdate,G=We.type;W(),Gt.autoReset=I,We.enabled=j,We.autoUpdate=ee,We.needsUpdate=Q,We.type=G}function be(I){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function me(I){const j=I.target;j.removeEventListener("dispose",me),He(j)}function He(I){ot(I),pe.remove(I)}function ot(I){const j=pe.get(I).programs;j!==void 0&&(j.forEach(function(ee){le.releaseProgram(ee)}),I.isShaderMaterial&&le.releaseShaderCache(I))}this.renderBufferDirect=function(I,j,ee,Q,G,ve){j===null&&(j=Ze);const Fe=G.isMesh&&G.matrixWorld.determinant()<0,ze=us(I,j,ee,Q,G);Ge.setMaterial(Q,Fe);let Oe=ee.index,it=1;if(Q.wireframe===!0){if(Oe=R.getWireframeAttribute(ee),Oe===void 0)return;it=2}const st=ee.drawRange,Xe=ee.attributes.position;let gt=st.start*it,Et=(st.start+st.count)*it;ve!==null&&(gt=Math.max(gt,ve.start*it),Et=Math.min(Et,(ve.start+ve.count)*it)),Oe!==null?(gt=Math.max(gt,0),Et=Math.min(Et,Oe.count)):Xe!=null&&(gt=Math.max(gt,0),Et=Math.min(Et,Xe.count));const zt=Et-gt;if(zt<0||zt===1/0)return;De.setup(G,Q,ze,ee,Oe);let Vt,Nt=Ce;if(Oe!==null&&(Vt=N.get(Oe),Nt=rt,Nt.setIndex(Vt)),G.isMesh)Q.wireframe===!0?(Ge.setLineWidth(Q.wireframeLinewidth*on()),Nt.setMode(V.LINES)):Nt.setMode(V.TRIANGLES);else if(G.isLine){let qe=Q.linewidth;qe===void 0&&(qe=1),Ge.setLineWidth(qe*on()),G.isLineSegments?Nt.setMode(V.LINES):G.isLineLoop?Nt.setMode(V.LINE_LOOP):Nt.setMode(V.LINE_STRIP)}else G.isPoints?Nt.setMode(V.POINTS):G.isSprite&&Nt.setMode(V.TRIANGLES);if(G.isBatchedMesh)if(G._multiDrawInstances!==null)Ws("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Nt.renderMultiDrawInstances(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount,G._multiDrawInstances);else if(ut.get("WEBGL_multi_draw"))Nt.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{const qe=G._multiDrawStarts,Xt=G._multiDrawCounts,yt=G._multiDrawCount,dn=Oe?N.get(Oe).bytesPerElement:1,fi=pe.get(Q).currentProgram.getUniforms();for(let Rt=0;Rt<yt;Rt++)fi.setValue(V,"_gl_DrawID",Rt),Nt.render(qe[Rt]/dn,Xt[Rt])}else if(G.isInstancedMesh)Nt.renderInstances(gt,zt,G.count);else if(ee.isInstancedBufferGeometry){const qe=ee._maxInstanceCount!==void 0?ee._maxInstanceCount:1/0,Xt=Math.min(ee.instanceCount,qe);Nt.renderInstances(gt,zt,Xt)}else Nt.render(gt,zt)};function Pt(I,j,ee){I.transparent===!0&&I.side===On&&I.forceSinglePass===!1?(I.side=Pn,I.needsUpdate=!0,tr(I,j,ee),I.side=Ii,I.needsUpdate=!0,tr(I,j,ee),I.side=On):tr(I,j,ee)}this.compile=function(I,j,ee=null){ee===null&&(ee=I),g=Je.get(ee),g.init(j),A.push(g),ee.traverseVisible(function(G){G.isLight&&G.layers.test(j.layers)&&(g.pushLight(G),G.castShadow&&g.pushShadow(G))}),I!==ee&&I.traverseVisible(function(G){G.isLight&&G.layers.test(j.layers)&&(g.pushLight(G),G.castShadow&&g.pushShadow(G))}),g.setupLights();const Q=new Set;return I.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;const ve=G.material;if(ve)if(Array.isArray(ve))for(let Fe=0;Fe<ve.length;Fe++){const ze=ve[Fe];Pt(ze,ee,G),Q.add(ze)}else Pt(ve,ee,G),Q.add(ve)}),g=A.pop(),Q},this.compileAsync=function(I,j,ee=null){const Q=this.compile(I,j,ee);return new Promise(G=>{function ve(){if(Q.forEach(function(Fe){pe.get(Fe).currentProgram.isReady()&&Q.delete(Fe)}),Q.size===0){G(I);return}setTimeout(ve,10)}ut.get("KHR_parallel_shader_compile")!==null?ve():setTimeout(ve,10)})};let At=null;function Dn(I){At&&At(I)}function Qt(){Ln.stop()}function je(){Ln.start()}const Ln=new zh;Ln.setAnimationLoop(Dn),typeof self<"u"&&Ln.setContext(self),this.setAnimationLoop=function(I){At=I,Ee.setAnimationLoop(I),I===null?Ln.stop():Ln.start()},Ee.addEventListener("sessionstart",Qt),Ee.addEventListener("sessionend",je),this.render=function(I,j){if(j!==void 0&&j.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),j.parent===null&&j.matrixWorldAutoUpdate===!0&&j.updateMatrixWorld(),Ee.enabled===!0&&Ee.isPresenting===!0&&(Ee.cameraAutoUpdate===!0&&Ee.updateCamera(j),j=Ee.getCamera()),I.isScene===!0&&I.onBeforeRender(E,I,j,z),g=Je.get(I,A.length),g.init(j),A.push(g),ye.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),Ht.setFromProjectionMatrix(ye,pi,j.reversedDepth),fe=this.localClippingEnabled,Mt=Ae.init(this.clippingPlanes,fe),_=ue.get(I,T.length),_.init(),T.push(_),Ee.enabled===!0&&Ee.isPresenting===!0){const ve=E.xr.getDepthSensingMesh();ve!==null&&jn(ve,j,-1/0,E.sortObjects)}jn(I,j,0,E.sortObjects),_.finish(),E.sortObjects===!0&&_.sort(we,Ne),bt=Ee.enabled===!1||Ee.isPresenting===!1||Ee.hasDepthSensing()===!1,bt&&Be.addToRenderList(_,I),this.info.render.frame++,Mt===!0&&Ae.beginShadows();const ee=g.state.shadowsArray;We.render(ee,I,j),Mt===!0&&Ae.endShadows(),this.info.autoReset===!0&&this.info.reset();const Q=_.opaque,G=_.transmissive;if(g.setupLights(),j.isArrayCamera){const ve=j.cameras;if(G.length>0)for(let Fe=0,ze=ve.length;Fe<ze;Fe++){const Oe=ve[Fe];Pe(Q,G,I,Oe)}bt&&Be.render(I);for(let Fe=0,ze=ve.length;Fe<ze;Fe++){const Oe=ve[Fe];er(_,I,Oe,Oe.viewport)}}else G.length>0&&Pe(Q,G,I,j),bt&&Be.render(I),er(_,I,j);z!==null&&O===0&&(mt.updateMultisampleRenderTarget(z),mt.updateRenderTargetMipmap(z)),I.isScene===!0&&I.onAfterRender(E,I,j),De.resetDefaultState(),P=-1,w=null,A.pop(),A.length>0?(g=A[A.length-1],Mt===!0&&Ae.setGlobalState(E.clippingPlanes,g.state.camera)):g=null,T.pop(),T.length>0?_=T[T.length-1]:_=null};function jn(I,j,ee,Q){if(I.visible===!1)return;if(I.layers.test(j.layers)){if(I.isGroup)ee=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(j);else if(I.isLight)g.pushLight(I),I.castShadow&&g.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||Ht.intersectsSprite(I)){Q&&lt.setFromMatrixPosition(I.matrixWorld).applyMatrix4(ye);const Fe=Y.update(I),ze=I.material;ze.visible&&_.push(I,Fe,ze,ee,lt.z,null)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||Ht.intersectsObject(I))){const Fe=Y.update(I),ze=I.material;if(Q&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),lt.copy(I.boundingSphere.center)):(Fe.boundingSphere===null&&Fe.computeBoundingSphere(),lt.copy(Fe.boundingSphere.center)),lt.applyMatrix4(I.matrixWorld).applyMatrix4(ye)),Array.isArray(ze)){const Oe=Fe.groups;for(let it=0,st=Oe.length;it<st;it++){const Xe=Oe[it],gt=ze[Xe.materialIndex];gt&&gt.visible&&_.push(I,Fe,gt,ee,lt.z,Xe)}}else ze.visible&&_.push(I,Fe,ze,ee,lt.z,null)}}const ve=I.children;for(let Fe=0,ze=ve.length;Fe<ze;Fe++)jn(ve[Fe],j,ee,Q)}function er(I,j,ee,Q){const G=I.opaque,ve=I.transmissive,Fe=I.transparent;g.setupLightsView(ee),Mt===!0&&Ae.setGlobalState(E.clippingPlanes,ee),Q&&Ge.viewport(B.copy(Q)),G.length>0&&Li(G,j,ee),ve.length>0&&Li(ve,j,ee),Fe.length>0&&Li(Fe,j,ee),Ge.buffers.depth.setTest(!0),Ge.buffers.depth.setMask(!0),Ge.buffers.color.setMask(!0),Ge.setPolygonOffset(!1)}function Pe(I,j,ee,Q){if((ee.isScene===!0?ee.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[Q.id]===void 0&&(g.state.transmissionRenderTarget[Q.id]=new ai(1,1,{generateMipmaps:!0,type:ut.has("EXT_color_buffer_half_float")||ut.has("EXT_color_buffer_float")?_r:oi,minFilter:ti,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:It.workingColorSpace}));const ve=g.state.transmissionRenderTarget[Q.id],Fe=Q.viewport||B;ve.setSize(Fe.z*E.transmissionResolutionScale,Fe.w*E.transmissionResolutionScale);const ze=E.getRenderTarget(),Oe=E.getActiveCubeFace(),it=E.getActiveMipmapLevel();E.setRenderTarget(ve),E.getClearColor(ne),ae=E.getClearAlpha(),ae<1&&E.setClearColor(16777215,.5),E.clear(),bt&&Be.render(ee);const st=E.toneMapping;E.toneMapping=Ji;const Xe=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),g.setupLightsView(Q),Mt===!0&&Ae.setGlobalState(E.clippingPlanes,Q),Li(I,ee,Q),mt.updateMultisampleRenderTarget(ve),mt.updateRenderTargetMipmap(ve),ut.has("WEBGL_multisampled_render_to_texture")===!1){let gt=!1;for(let Et=0,zt=j.length;Et<zt;Et++){const Vt=j[Et],Nt=Vt.object,qe=Vt.geometry,Xt=Vt.material,yt=Vt.group;if(Xt.side===On&&Nt.layers.test(Q.layers)){const dn=Xt.side;Xt.side=Pn,Xt.needsUpdate=!0,cs(Nt,ee,Q,qe,Xt,yt),Xt.side=dn,Xt.needsUpdate=!0,gt=!0}}gt===!0&&(mt.updateMultisampleRenderTarget(ve),mt.updateRenderTargetMipmap(ve))}E.setRenderTarget(ze,Oe,it),E.setClearColor(ne,ae),Xe!==void 0&&(Q.viewport=Xe),E.toneMapping=st}function Li(I,j,ee){const Q=j.isScene===!0?j.overrideMaterial:null;for(let G=0,ve=I.length;G<ve;G++){const Fe=I[G],ze=Fe.object,Oe=Fe.geometry,it=Fe.group;let st=Fe.material;st.allowOverride===!0&&Q!==null&&(st=Q),ze.layers.test(ee.layers)&&cs(ze,j,ee,Oe,st,it)}}function cs(I,j,ee,Q,G,ve){I.onBeforeRender(E,j,ee,Q,G,ve),I.modelViewMatrix.multiplyMatrices(ee.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),G.onBeforeRender(E,j,ee,Q,I,ve),G.transparent===!0&&G.side===On&&G.forceSinglePass===!1?(G.side=Pn,G.needsUpdate=!0,E.renderBufferDirect(ee,j,Q,G,I,ve),G.side=Ii,G.needsUpdate=!0,E.renderBufferDirect(ee,j,Q,G,I,ve),G.side=On):E.renderBufferDirect(ee,j,Q,G,I,ve),I.onAfterRender(E,j,ee,Q,G,ve)}function tr(I,j,ee){j.isScene!==!0&&(j=Ze);const Q=pe.get(I),G=g.state.lights,ve=g.state.shadowsArray,Fe=G.state.version,ze=le.getParameters(I,G.state,ve,j,ee),Oe=le.getProgramCacheKey(ze);let it=Q.programs;Q.environment=I.isMeshStandardMaterial?j.environment:null,Q.fog=j.fog,Q.envMap=(I.isMeshStandardMaterial?Wt:Jt).get(I.envMap||Q.environment),Q.envMapRotation=Q.environment!==null&&I.envMap===null?j.environmentRotation:I.envMapRotation,it===void 0&&(I.addEventListener("dispose",me),it=new Map,Q.programs=it);let st=it.get(Oe);if(st!==void 0){if(Q.currentProgram===st&&Q.lightsStateVersion===Fe)return ls(I,ze),st}else ze.uniforms=le.getUniforms(I),I.onBeforeCompile(ze,E),st=le.acquireProgram(ze,Oe),it.set(Oe,st),Q.uniforms=ze.uniforms;const Xe=Q.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(Xe.clippingPlanes=Ae.uniform),ls(I,ze),Q.needsLights=ba(I),Q.lightsStateVersion=Fe,Q.needsLights&&(Xe.ambientLightColor.value=G.state.ambient,Xe.lightProbe.value=G.state.probe,Xe.directionalLights.value=G.state.directional,Xe.directionalLightShadows.value=G.state.directionalShadow,Xe.spotLights.value=G.state.spot,Xe.spotLightShadows.value=G.state.spotShadow,Xe.rectAreaLights.value=G.state.rectArea,Xe.ltc_1.value=G.state.rectAreaLTC1,Xe.ltc_2.value=G.state.rectAreaLTC2,Xe.pointLights.value=G.state.point,Xe.pointLightShadows.value=G.state.pointShadow,Xe.hemisphereLights.value=G.state.hemi,Xe.directionalShadowMap.value=G.state.directionalShadowMap,Xe.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Xe.spotShadowMap.value=G.state.spotShadowMap,Xe.spotLightMatrix.value=G.state.spotLightMatrix,Xe.spotLightMap.value=G.state.spotLightMap,Xe.pointShadowMap.value=G.state.pointShadowMap,Xe.pointShadowMatrix.value=G.state.pointShadowMatrix),Q.currentProgram=st,Q.uniformsList=null,st}function xr(I){if(I.uniformsList===null){const j=I.currentProgram.getUniforms();I.uniformsList=Ko.seqWithValue(j.seq,I.uniforms)}return I.uniformsList}function ls(I,j){const ee=pe.get(I);ee.outputColorSpace=j.outputColorSpace,ee.batching=j.batching,ee.batchingColor=j.batchingColor,ee.instancing=j.instancing,ee.instancingColor=j.instancingColor,ee.instancingMorph=j.instancingMorph,ee.skinning=j.skinning,ee.morphTargets=j.morphTargets,ee.morphNormals=j.morphNormals,ee.morphColors=j.morphColors,ee.morphTargetsCount=j.morphTargetsCount,ee.numClippingPlanes=j.numClippingPlanes,ee.numIntersection=j.numClipIntersection,ee.vertexAlphas=j.vertexAlphas,ee.vertexTangents=j.vertexTangents,ee.toneMapping=j.toneMapping}function us(I,j,ee,Q,G){j.isScene!==!0&&(j=Ze),mt.resetTextureUnits();const ve=j.fog,Fe=Q.isMeshStandardMaterial?j.environment:null,ze=z===null?E.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:An,Oe=(Q.isMeshStandardMaterial?Wt:Jt).get(Q.envMap||Fe),it=Q.vertexColors===!0&&!!ee.attributes.color&&ee.attributes.color.itemSize===4,st=!!ee.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),Xe=!!ee.morphAttributes.position,gt=!!ee.morphAttributes.normal,Et=!!ee.morphAttributes.color;let zt=Ji;Q.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(zt=E.toneMapping);const Vt=ee.morphAttributes.position||ee.morphAttributes.normal||ee.morphAttributes.color,Nt=Vt!==void 0?Vt.length:0,qe=pe.get(Q),Xt=g.state.lights;if(Mt===!0&&(fe===!0||I!==w)){const qt=I===w&&Q.id===P;Ae.setState(Q,I,qt)}let yt=!1;Q.version===qe.__version?(qe.needsLights&&qe.lightsStateVersion!==Xt.state.version||qe.outputColorSpace!==ze||G.isBatchedMesh&&qe.batching===!1||!G.isBatchedMesh&&qe.batching===!0||G.isBatchedMesh&&qe.batchingColor===!0&&G.colorTexture===null||G.isBatchedMesh&&qe.batchingColor===!1&&G.colorTexture!==null||G.isInstancedMesh&&qe.instancing===!1||!G.isInstancedMesh&&qe.instancing===!0||G.isSkinnedMesh&&qe.skinning===!1||!G.isSkinnedMesh&&qe.skinning===!0||G.isInstancedMesh&&qe.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&qe.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&qe.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&qe.instancingMorph===!1&&G.morphTexture!==null||qe.envMap!==Oe||Q.fog===!0&&qe.fog!==ve||qe.numClippingPlanes!==void 0&&(qe.numClippingPlanes!==Ae.numPlanes||qe.numIntersection!==Ae.numIntersection)||qe.vertexAlphas!==it||qe.vertexTangents!==st||qe.morphTargets!==Xe||qe.morphNormals!==gt||qe.morphColors!==Et||qe.toneMapping!==zt||qe.morphTargetsCount!==Nt)&&(yt=!0):(yt=!0,qe.__version=Q.version);let dn=qe.currentProgram;yt===!0&&(dn=tr(Q,j,G));let fi=!1,Rt=!1,vi=!1;const Kt=dn.getUniforms(),en=qe.uniforms;if(Ge.useProgram(dn.program)&&(fi=!0,Rt=!0,vi=!0),Q.id!==P&&(P=Q.id,Rt=!0),fi||w!==I){Ge.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),Kt.setValue(V,"projectionMatrix",I.projectionMatrix),Kt.setValue(V,"viewMatrix",I.matrixWorldInverse);const ln=Kt.map.cameraPosition;ln!==void 0&&ln.setValue(V,Ve.setFromMatrixPosition(I.matrixWorld)),nt.logarithmicDepthBuffer&&Kt.setValue(V,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&Kt.setValue(V,"isOrthographic",I.isOrthographicCamera===!0),w!==I&&(w=I,Rt=!0,vi=!0)}if(G.isSkinnedMesh){Kt.setOptional(V,G,"bindMatrix"),Kt.setOptional(V,G,"bindMatrixInverse");const qt=G.skeleton;qt&&(qt.boneTexture===null&&qt.computeBoneTexture(),Kt.setValue(V,"boneTexture",qt.boneTexture,mt))}G.isBatchedMesh&&(Kt.setOptional(V,G,"batchingTexture"),Kt.setValue(V,"batchingTexture",G._matricesTexture,mt),Kt.setOptional(V,G,"batchingIdTexture"),Kt.setValue(V,"batchingIdTexture",G._indirectTexture,mt),Kt.setOptional(V,G,"batchingColorTexture"),G._colorsTexture!==null&&Kt.setValue(V,"batchingColorTexture",G._colorsTexture,mt));const pn=ee.morphAttributes;if((pn.position!==void 0||pn.normal!==void 0||pn.color!==void 0)&&Se.update(G,ee,dn),(Rt||qe.receiveShadow!==G.receiveShadow)&&(qe.receiveShadow=G.receiveShadow,Kt.setValue(V,"receiveShadow",G.receiveShadow)),Q.isMeshGouraudMaterial&&Q.envMap!==null&&(en.envMap.value=Oe,en.flipEnvMap.value=Oe.isCubeTexture&&Oe.isRenderTargetTexture===!1?-1:1),Q.isMeshStandardMaterial&&Q.envMap===null&&j.environment!==null&&(en.envMapIntensity.value=j.environmentIntensity),Rt&&(Kt.setValue(V,"toneMappingExposure",E.toneMappingExposure),qe.needsLights&&Ma(en,vi),ve&&Q.fog===!0&&xe.refreshFogUniforms(en,ve),xe.refreshMaterialUniforms(en,Q,ie,Me,g.state.transmissionRenderTarget[I.id]),Ko.upload(V,xr(qe),en,mt)),Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(Ko.upload(V,xr(qe),en,mt),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&Kt.setValue(V,"center",G.center),Kt.setValue(V,"modelViewMatrix",G.modelViewMatrix),Kt.setValue(V,"normalMatrix",G.normalMatrix),Kt.setValue(V,"modelMatrix",G.matrixWorld),Q.isShaderMaterial||Q.isRawShaderMaterial){const qt=Q.uniformsGroups;for(let ln=0,Mr=qt.length;ln<Mr;ln++){const kn=qt[ln];pt.update(kn,dn),pt.bind(kn,dn)}}return dn}function Ma(I,j){I.ambientLightColor.needsUpdate=j,I.lightProbe.needsUpdate=j,I.directionalLights.needsUpdate=j,I.directionalLightShadows.needsUpdate=j,I.pointLights.needsUpdate=j,I.pointLightShadows.needsUpdate=j,I.spotLights.needsUpdate=j,I.spotLightShadows.needsUpdate=j,I.rectAreaLights.needsUpdate=j,I.hemisphereLights.needsUpdate=j}function ba(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return F},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(I,j,ee){const Q=pe.get(I);Q.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,Q.__autoAllocateDepthBuffer===!1&&(Q.__useRenderToTexture=!1),pe.get(I.texture).__webglTexture=j,pe.get(I.depthTexture).__webglTexture=Q.__autoAllocateDepthBuffer?void 0:ee,Q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,j){const ee=pe.get(I);ee.__webglFramebuffer=j,ee.__useDefaultFramebuffer=j===void 0};const Ui=V.createFramebuffer();this.setRenderTarget=function(I,j=0,ee=0){z=I,F=j,O=ee;let Q=!0,G=null,ve=!1,Fe=!1;if(I){const Oe=pe.get(I);if(Oe.__useDefaultFramebuffer!==void 0)Ge.bindFramebuffer(V.FRAMEBUFFER,null),Q=!1;else if(Oe.__webglFramebuffer===void 0)mt.setupRenderTarget(I);else if(Oe.__hasExternalTextures)mt.rebindTextures(I,pe.get(I.texture).__webglTexture,pe.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){const Xe=I.depthTexture;if(Oe.__boundDepthTexture!==Xe){if(Xe!==null&&pe.has(Xe)&&(I.width!==Xe.image.width||I.height!==Xe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");mt.setupDepthRenderbuffer(I)}}const it=I.texture;(it.isData3DTexture||it.isDataArrayTexture||it.isCompressedArrayTexture)&&(Fe=!0);const st=pe.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(st[j])?G=st[j][ee]:G=st[j],ve=!0):I.samples>0&&mt.useMultisampledRTT(I)===!1?G=pe.get(I).__webglMultisampledFramebuffer:Array.isArray(st)?G=st[ee]:G=st,B.copy(I.viewport),X.copy(I.scissor),J=I.scissorTest}else B.copy(Qe).multiplyScalar(ie).floor(),X.copy(_t).multiplyScalar(ie).floor(),J=Lt;if(ee!==0&&(G=Ui),Ge.bindFramebuffer(V.FRAMEBUFFER,G)&&Q&&Ge.drawBuffers(I,G),Ge.viewport(B),Ge.scissor(X),Ge.setScissorTest(J),ve){const Oe=pe.get(I.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+j,Oe.__webglTexture,ee)}else if(Fe){const Oe=j;for(let it=0;it<I.textures.length;it++){const st=pe.get(I.textures[it]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+it,st.__webglTexture,ee,Oe)}}else if(I!==null&&ee!==0){const Oe=pe.get(I.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Oe.__webglTexture,ee)}P=-1},this.readRenderTargetPixels=function(I,j,ee,Q,G,ve,Fe,ze=0){if(!(I&&I.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Oe=pe.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Fe!==void 0&&(Oe=Oe[Fe]),Oe){Ge.bindFramebuffer(V.FRAMEBUFFER,Oe);try{const it=I.textures[ze],st=it.format,Xe=it.type;if(!nt.textureFormatReadable(st)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!nt.textureTypeReadable(Xe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}j>=0&&j<=I.width-Q&&ee>=0&&ee<=I.height-G&&(I.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+ze),V.readPixels(j,ee,Q,G,Ke.convert(st),Ke.convert(Xe),ve))}finally{const it=z!==null?pe.get(z).__webglFramebuffer:null;Ge.bindFramebuffer(V.FRAMEBUFFER,it)}}},this.readRenderTargetPixelsAsync=async function(I,j,ee,Q,G,ve,Fe,ze=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Oe=pe.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Fe!==void 0&&(Oe=Oe[Fe]),Oe)if(j>=0&&j<=I.width-Q&&ee>=0&&ee<=I.height-G){Ge.bindFramebuffer(V.FRAMEBUFFER,Oe);const it=I.textures[ze],st=it.format,Xe=it.type;if(!nt.textureFormatReadable(st))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!nt.textureTypeReadable(Xe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const gt=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,gt),V.bufferData(V.PIXEL_PACK_BUFFER,ve.byteLength,V.STREAM_READ),I.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+ze),V.readPixels(j,ee,Q,G,Ke.convert(st),Ke.convert(Xe),0);const Et=z!==null?pe.get(z).__webglFramebuffer:null;Ge.bindFramebuffer(V.FRAMEBUFFER,Et);const zt=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await pm(V,zt,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,gt),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,ve),V.deleteBuffer(gt),V.deleteSync(zt),ve}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,j=null,ee=0){const Q=Math.pow(2,-ee),G=Math.floor(I.image.width*Q),ve=Math.floor(I.image.height*Q),Fe=j!==null?j.x:0,ze=j!==null?j.y:0;mt.setTexture2D(I,0),V.copyTexSubImage2D(V.TEXTURE_2D,ee,0,0,Fe,ze,G,ve),Ge.unbindTexture()};const Ni=V.createFramebuffer(),fs=V.createFramebuffer();this.copyTextureToTexture=function(I,j,ee=null,Q=null,G=0,ve=null){ve===null&&(G!==0?(Ws("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ve=G,G=0):ve=0);let Fe,ze,Oe,it,st,Xe,gt,Et,zt;const Vt=I.isCompressedTexture?I.mipmaps[ve]:I.image;if(ee!==null)Fe=ee.max.x-ee.min.x,ze=ee.max.y-ee.min.y,Oe=ee.isBox3?ee.max.z-ee.min.z:1,it=ee.min.x,st=ee.min.y,Xe=ee.isBox3?ee.min.z:0;else{const pn=Math.pow(2,-G);Fe=Math.floor(Vt.width*pn),ze=Math.floor(Vt.height*pn),I.isDataArrayTexture?Oe=Vt.depth:I.isData3DTexture?Oe=Math.floor(Vt.depth*pn):Oe=1,it=0,st=0,Xe=0}Q!==null?(gt=Q.x,Et=Q.y,zt=Q.z):(gt=0,Et=0,zt=0);const Nt=Ke.convert(j.format),qe=Ke.convert(j.type);let Xt;j.isData3DTexture?(mt.setTexture3D(j,0),Xt=V.TEXTURE_3D):j.isDataArrayTexture||j.isCompressedArrayTexture?(mt.setTexture2DArray(j,0),Xt=V.TEXTURE_2D_ARRAY):(mt.setTexture2D(j,0),Xt=V.TEXTURE_2D),V.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,j.flipY),V.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),V.pixelStorei(V.UNPACK_ALIGNMENT,j.unpackAlignment);const yt=V.getParameter(V.UNPACK_ROW_LENGTH),dn=V.getParameter(V.UNPACK_IMAGE_HEIGHT),fi=V.getParameter(V.UNPACK_SKIP_PIXELS),Rt=V.getParameter(V.UNPACK_SKIP_ROWS),vi=V.getParameter(V.UNPACK_SKIP_IMAGES);V.pixelStorei(V.UNPACK_ROW_LENGTH,Vt.width),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Vt.height),V.pixelStorei(V.UNPACK_SKIP_PIXELS,it),V.pixelStorei(V.UNPACK_SKIP_ROWS,st),V.pixelStorei(V.UNPACK_SKIP_IMAGES,Xe);const Kt=I.isDataArrayTexture||I.isData3DTexture,en=j.isDataArrayTexture||j.isData3DTexture;if(I.isDepthTexture){const pn=pe.get(I),qt=pe.get(j),ln=pe.get(pn.__renderTarget),Mr=pe.get(qt.__renderTarget);Ge.bindFramebuffer(V.READ_FRAMEBUFFER,ln.__webglFramebuffer),Ge.bindFramebuffer(V.DRAW_FRAMEBUFFER,Mr.__webglFramebuffer);for(let kn=0;kn<Oe;kn++)Kt&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,pe.get(I).__webglTexture,G,Xe+kn),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,pe.get(j).__webglTexture,ve,zt+kn)),V.blitFramebuffer(it,st,Fe,ze,gt,Et,Fe,ze,V.DEPTH_BUFFER_BIT,V.NEAREST);Ge.bindFramebuffer(V.READ_FRAMEBUFFER,null),Ge.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(G!==0||I.isRenderTargetTexture||pe.has(I)){const pn=pe.get(I),qt=pe.get(j);Ge.bindFramebuffer(V.READ_FRAMEBUFFER,Ni),Ge.bindFramebuffer(V.DRAW_FRAMEBUFFER,fs);for(let ln=0;ln<Oe;ln++)Kt?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,pn.__webglTexture,G,Xe+ln):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,pn.__webglTexture,G),en?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,qt.__webglTexture,ve,zt+ln):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,qt.__webglTexture,ve),G!==0?V.blitFramebuffer(it,st,Fe,ze,gt,Et,Fe,ze,V.COLOR_BUFFER_BIT,V.NEAREST):en?V.copyTexSubImage3D(Xt,ve,gt,Et,zt+ln,it,st,Fe,ze):V.copyTexSubImage2D(Xt,ve,gt,Et,it,st,Fe,ze);Ge.bindFramebuffer(V.READ_FRAMEBUFFER,null),Ge.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else en?I.isDataTexture||I.isData3DTexture?V.texSubImage3D(Xt,ve,gt,Et,zt,Fe,ze,Oe,Nt,qe,Vt.data):j.isCompressedArrayTexture?V.compressedTexSubImage3D(Xt,ve,gt,Et,zt,Fe,ze,Oe,Nt,Vt.data):V.texSubImage3D(Xt,ve,gt,Et,zt,Fe,ze,Oe,Nt,qe,Vt):I.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,ve,gt,Et,Fe,ze,Nt,qe,Vt.data):I.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,ve,gt,Et,Vt.width,Vt.height,Nt,Vt.data):V.texSubImage2D(V.TEXTURE_2D,ve,gt,Et,Fe,ze,Nt,qe,Vt);V.pixelStorei(V.UNPACK_ROW_LENGTH,yt),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,dn),V.pixelStorei(V.UNPACK_SKIP_PIXELS,fi),V.pixelStorei(V.UNPACK_SKIP_ROWS,Rt),V.pixelStorei(V.UNPACK_SKIP_IMAGES,vi),ve===0&&j.generateMipmaps&&V.generateMipmap(Xt),Ge.unbindTexture()},this.initRenderTarget=function(I){pe.get(I).__webglFramebuffer===void 0&&mt.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?mt.setTextureCube(I,0):I.isData3DTexture?mt.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?mt.setTexture2DArray(I,0):mt.setTexture2D(I,0),Ge.unbindTexture()},this.resetState=function(){F=0,O=0,z=null,Ge.reset(),De.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return pi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=It._getDrawingBufferColorSpace(e),t.unpackColorSpace=It._getUnpackColorSpace()}}const Xh="regreen.mobileControls";function _x(r){var e,t;return((e=r.userAgentData)==null?void 0:e.mobile)===!0||/Android|iPhone|iPad|iPod|Mobile/i.test(r.userAgent)||r.platform==="MacIntel"&&r.maxTouchPoints>1||r.maxTouchPoints>0&&((t=globalThis.matchMedia)==null?void 0:t.call(globalThis,"(pointer: coarse) and (hover: none)").matches)===!0}let Ds=typeof navigator<"u"&&_x(navigator);try{if(typeof window<"u"){const r=localStorage.getItem(Xh);r!==null&&(Ds=r==="true")}}catch{}const Wn={get enabled(){return Ds},set enabled(r){Ds=r;try{localStorage.setItem(Xh,String(Ds))}catch{}document.body.classList.toggle("mobile",Ds)}},yx={plant:'<path d="M12 20v-5C12 9 8 6 3 6c0 6 3 9 9 9Zm0-3v-6c0-5 4-8 10-8 0 6-3 10-10 10M5 21h14"/>',explore:'<circle cx="12" cy="12" r="9.5"/><path d="m16.4 7.6-2.6 6.2-6.2 2.6 2.6-6.2Z"/>',first:'<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3.3"/>',third:'<path d="M2 8V4h4m12 0h4v4M2 16v4h4m12 0h4v-4M6.5 18c0-5.4 11-5.4 11 0"/><circle cx="12" cy="9" r="3"/>',jump:'<path d="M12 16V3m-6 6 6-6 6 6M5 21h14"/>',sprint:'<circle cx="16.8" cy="3.7" r="2.2" fill="currentColor" stroke="none"/><path d="m7.8 9 2.6-2.7 4.4 1-3.4 5.6 4.8 2.4-1.5 6M14.8 7.3l2.7 4.2h4.1M11.4 13l-3 4.5-5 1.6M2 7h3m-4 4h4m-2 3.5h2"/>'};function Kh(r){return`<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${yx[r]}</svg>`}function jo(r,e,t){r.innerHTML=Kh(e),r.setAttribute("aria-label",t),r.title=t}const ra=[["perspective","View perspective","third"],["resolution","Resolution scale",100,50,100,5],["shadows","Dynamic shadows",!0],["detail","Procedural texture strength",45,0,100,5],["hour","Solar time",6.75,0,23.75,.25],["cycle","Run day cycle",!1],["sun","Sunlight",100,0,160,5],["moon","Moonlight",15,0,100,5],["sky","Atmospheric scattering",!0],["haze","Aerosol density",100,0,200,5],["multiple","Multiple scattering",!0],["fog","Height fog density",40,0,100,5],["falloff","Fog height falloff",25,0,100,5],["ao","Ambient occlusion",55,0,100,5],["gi","Global illumination",50,0,100,5],["samples","Lighting samples",12,4,24,4],["clouds","Cloud coverage",18,0,100,1],["cloudSteps","Cloud ray steps",48,24,80,8],["wind","Cloud speed",20,0,100,5],["reflections","Planar reflections",!0],["absorption","Water absorption",80,0,200,5],["ripples","Water ripples",35,0,100,5],["autoExposure","Auto exposure",!0],["bloom","Bloom",20,0,100,5],["lensFlare","Lens flare",40,0,100,5],["exposure","ACES Filmic exposure",100,50,150,5],["grading","Color grading",!0],["warmth","Temperature",6,-50,50,1],["tint","Tint",0,-50,50,1],["gradeContrast","Contrast",106,50,150,1],["gradeSaturation","Saturation",108,0,160,1]],Fs=Object.fromEntries(ra.map(([r,,e])=>[r,e])),Zt={...Fs};try{const r=typeof window>"u"?null:JSON.parse(localStorage.getItem("regreen.graphics"));for(const e of Object.keys(Fs))Zt[e]=(r==null?void 0:r[e])??Fs[e];r&&!("cloudSteps"in r)&&(Zt.clouds=Fs.clouds)}catch{}function jh(){Zt.perspective=Zt.perspective==="first"?"third":"first",Rl()}const qh=new Set;function cu(r){qh.add(r)}function Rl(r=!1){for(const e of qh)e();try{r?localStorage.removeItem("regreen.graphics"):localStorage.setItem("regreen.graphics",JSON.stringify(Zt))}catch{}}function xx({canvas:r,view:e,player:t,shop:n,cleanup:i,garden:s,reset:o,paused:a}){document.body.classList.toggle("mobile",Wn.enabled);const c=document.createElement("div");c.id="touchPad",c.innerHTML=`
    <div id="stick" aria-label="Move"><i></i></div>
    <button id="touchView"></button>
    <button id="touchJump"></button>
    <button id="touchSprint" aria-pressed="false"></button>
    <div id="touchActions">
      <button id="touchCollect" hidden>Pick up</button>
      <button id="touchShop" hidden>Shop</button>
      <button id="touchReplay" hidden>Play again</button>
    </div>`,document.body.append(c);const f=w=>c.querySelector("#"+w),h=f("stick"),d=h.firstElementChild,p=new ht,v=f("touchSprint"),x=f("touchJump");jo(x,"jump","Jump"),jo(v,"sprint","Toggle sprint");function b(){const w=Zt.perspective==="first";jo(f("touchView"),w?"third":"first",w?"Switch to third person":"Switch to first person")}cu(b),b();let _=!1;function g(w){w!==_&&(_=w,v.setAttribute("aria-pressed",String(w)))}let T=null,A=null,E,D;function F(){p.set(0,0),d.style.transform="",T=null}function O(w){if(w.pointerId!==T)return;const B=h.getBoundingClientRect(),X=B.width*.32;p.set(w.clientX-B.left-B.width/2,w.clientY-B.top-B.height/2).divideScalar(X).clampLength(0,1),p.length()<.1&&p.set(0,0),d.style.transform="translate("+p.x*X+"px,"+p.y*X+"px)"}h.onpointerdown=w=>{T!==null||a()||(T=w.pointerId,h.setPointerCapture(T),O(w))},h.onpointermove=O,h.onlostpointercapture=h.onpointercancel=h.onpointerup=w=>{T===w.pointerId&&F()},r.addEventListener("pointerdown",w=>{!Wn.enabled||A!==null||a()||s.active||(A=w.pointerId,E=w.clientX,D=w.clientY,r.setPointerCapture(A))}),r.addEventListener("pointermove",w=>{w.pointerId!==A||a()||!Wn.enabled||s.active||(e.look((w.clientX-E)*1.5,(w.clientY-D)*1.5),E=w.clientX,D=w.clientY)}),r.addEventListener("lostpointercapture",w=>{w.pointerId===A&&(A=null)});function z(){A=null,g(!1),F()}window.addEventListener("blur",z),document.addEventListener("visibilitychange",z);function P(w,B){w.onpointerdown=X=>{X.button===0&&!a()&&B()},w.onclick=X=>{X.detail===0&&!a()&&B()}}return P(x,()=>t.jump()),P(v,()=>g(!_)),f("touchView").onclick=jh,f("touchCollect").onclick=()=>i.collect(),f("touchShop").onclick=()=>n.openNearby(),f("touchReplay").onclick=()=>{z(),o()},{axis:p,cancel:z,get sprinting(){return _},update(){Wn.enabled&&(f("touchCollect").hidden=s.active||!i.nearby(),f("touchShop").hidden=s.active||!n.near,f("touchReplay").hidden=s.active||!i.complete)}}}function Mx(r){const e=r.geometry,{index:t,attributes:{position:n}}=e,i=new Map,s=8,o=[new H,new H,new H];for(let h=0;h<t.count;h+=3){let d=0,p=0;for(let b=0;b<3;b++){const _=o[b].fromBufferAttribute(n,t.getX(h+b)).applyMatrix4(r.matrixWorld);d+=_.x,p+=_.z}const v=Math.floor(d/(3*s))+","+Math.floor(p/(3*s));i.has(v)||i.set(v,{indices:[],box:new In});const x=i.get(v);for(let b=0;b<3;b++)x.box.expandByPoint(o[b]),x.indices.push(t.getX(h+b))}t.setUsage($p);let a=t.count,c=0,f=0;return r.onBeforeRender=(h,d,p)=>{p.userData.reflection?e.setDrawRange(c,f-c):e.setDrawRange(0,a)},r.onAfterRender=()=>e.setDrawRange(0,t.count),(h,d)=>{let p=!1;for(const x of i.values()){const b=h.intersectsBox(x.box),_=d==null?void 0:d.intersectsBox(x.box),g=b?_?1:0:_?2:3;g!==x.group&&(p=!0),x.group=g}if(!p)return;let v=0;for(let x=0;x<4;x++){for(const b of i.values())b.group===x&&(t.array.set(b.indices,v),v+=b.indices.length);x===0&&(c=v),x===1&&(a=v),x===2&&(f=v)}t.needsUpdate=!0}}function bx(r,e){const t=new es,n=new dt,i=["Island_Terrain","Village_Vegetation"].map(s=>Mx(r.getObjectByName(s)));return(s,o)=>{n.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),t.setFromProjectionMatrix(n);for(const a of i)a(t,o);e.update(s,t)}}const Cl=[96,24,96],[Pl,Yh,Sx]=Cl,Ex=Pl*Yh,qo=[-48,-4,-48];function Tx(r){const e=new Map,t=new H,n=new H,i=new H,s=new H,o=new ct,a=new ct;r.traverse(c=>{if(!c.isMesh||c.name.includes("Water"))return;const{index:f,attributes:{position:h,color:d}}=c.geometry;for(let p=0;p<f.count;p+=3){if(t.fromBufferAttribute(h,f.getX(p)).applyMatrix4(c.matrixWorld),n.fromBufferAttribute(h,f.getX(p+1)).applyMatrix4(c.matrixWorld),i.fromBufferAttribute(h,f.getX(p+2)).applyMatrix4(c.matrixWorld),Math.max(t.y,n.y,i.y)<-2)continue;if(o.copy(c.material.color),d){o.setRGB(0,0,0);for(let x=0;x<3;x++)o.add(a.fromBufferAttribute(d,f.getX(p+x)));o.multiplyScalar(1/3).multiply(c.material.color)}const v=Math.ceil(1.6*Math.max(t.distanceTo(n),t.distanceTo(i),n.distanceTo(i)));if(n.sub(t),i.sub(t),s.crossVectors(n,i).normalize(),!(!v||!s.lengthSq()))for(let x=0;x<=v;x++)for(let b=0;b<=v-x;b++){const _=Math.floor(t.x+(n.x*x+i.x*b)/v)-qo[0],g=Math.floor(t.y+(n.y*x+i.y*b)/v)-qo[1],T=Math.floor(t.z+(n.z*x+i.z*b)/v)-qo[2];if(_<1||_>=Pl-1||g<1||g>=Yh-1||T<1||T>=Sx-1)continue;const A=_+Pl*g+Ex*T;e.has(A)||e.set(A,{id:A,x:_,y:g,z:T,r:0,g:0,b:0,nx:0,ny:0,nz:0,samples:0});const E=e.get(A);E.samples++,E.r+=o.r,E.g+=o.g,E.b+=o.b,E.nx+=s.x,E.ny+=s.y,E.nz+=s.z}}});for(const c of e.values()){c.r/=c.samples,c.g/=c.samples,c.b/=c.samples;const f=Math.hypot(c.nx,c.ny,c.nz)||1;c.nx/=f,c.ny/=f,c.nz/=f}return[...e.values()]}function wx(r){const e=new Yl(new Uint8Array(Cl.reduce((t,n)=>t*n,4)),...Cl);return e.minFilter=e.magFilter=hn,e.needsUpdate=!0,r.bounceVolume={value:e},r.gridOrigin={value:new H(...qo)},e}function Ax(r,e){const t=new Set;r.traverse(n=>{n.isMesh&&n.material.isMeshLambertMaterial&&!n.name.includes("Water")&&t.add(n.material)});for(const n of t){const i=n.onBeforeCompile,s=n.customProgramCacheKey();n.customProgramCacheKey=()=>s+"-bounce",n.onBeforeCompile=(o,a)=>{i.call(n,o,a);for(const c of["gi","gridOrigin","bounceVolume"])o.uniforms[c]=e[c];o.fragmentShader=`uniform highp sampler3D bounceVolume;
        uniform vec3 gridOrigin;
        uniform float gi;
      `+o.fragmentShader.replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
        if(gi>0.){
          vec3 probe=cameraPosition+(vec4(normal*.95-vViewPosition,0.)*viewMatrix).xyz;
          vec3 uvw=(probe-gridOrigin)/vec3(textureSize(bounceVolume,0));
          vec3 indirectFlux=texture(bounceVolume,uvw).rgb*2.;
          reflectedLight.indirectDiffuse+=diffuseColor.rgb*indirectFlux*indirectFlux*(gi*.02*RECIPROCAL_PI);
        }`)}}}const Qf=128,eh=48;function Rx(r){const e=new pg(16777215,16777215,1),t=new El,n=new El;r.add(e,t,n);for(const i of[t,n])i.shadow.mapSize.set(2048,2048),Object.assign(i.shadow.camera,{left:-44,right:44,top:44,bottom:-44,near:.2,far:150}),i.shadow.normalBias=.035,i.shadow.bias=-15e-5,i.shadow.camera.updateProjectionMatrix();return{ambient:e,sun:t,moon:n}}function Cx(r,e,t,n){const{ambient:i,sun:s,moon:o}=r,a=new Uint16Array(Qf*eh*4),c=new ca(a,Qf,eh,Bn,_r);c.wrapS=Qi,c.minFilter=c.magFilter=hn,e.skyMap={value:c},e.skyIrradiance={value:i.color};for(const w of["sunDir","moonDir","sunGround","moonGround","sunCloud","moonCloud"])e[w]={value:new H};const f=new Worker(new URL(""+new URL("sky.worker-Brxy01iv.js",import.meta.url).href,import.meta.url),{type:"module"}),h=wx(e);f.postMessage({cells:Tx(n)});let d=!1,p=null,v="",x=t.hour,b=x,_,g;const T=new Promise((w,B)=>{_=w,g=B});f.onerror=w=>g(new Error(w.message));let A=1;function E({lights:w,diffuse:B,pixels:X,bounce:J}){J&&(h.image.data=J,h.needsUpdate=!0);for(let ae=0;ae<a.length;ae++)a[ae]=Im.toHalfFloat(X[ae]);c.needsUpdate=!0,i.color.fromArray(B),i.groundColor.copy(i.color);for(const[ae,se]of[s,o].entries()){const{dir:Me,ground:ie,cloud:we}=w[ae],Ne=ae===0?"sun":"moon";e[Ne+"Dir"].value.copy(Me),e[Ne+"Cloud"].value.fromArray(we),e[Ne+"Ground"].value.fromArray(ie),se.position.copy(Me).multiplyScalar(72),se.color.fromArray(ie),i.groundColor.add(se.color.clone().multiplyScalar(Math.max(0,Me.y)))}const ne=i.groundColor.g;A=Math.min(80,Math.pow(Math.max(.001,Math.min(1,ne)),-.8))*Math.pow(Math.max(1,ne/1.9),-.4),i.groundColor.multiplyScalar(.18),D()}function D(){const w=s.color.g>o.color.g;s.castShadow=t.shadows&&w,o.castShadow=t.shadows&&!w}function F(){!p||d||(d=!0,f.postMessage(p),p=null)}f.onmessage=({data:w})=>{d=!1,E(w),_(),F()};function O(){const{sun:w,moon:B,haze:X,sky:J,multiple:ne}=t,ae=t.gi>0,se=[x,w,B,X,J,ne,ae].join("/");v!==se&&(v=se,p={hour:x,config:{sun:w,moon:B,haze:X,sky:J,multiple:ne,indirect:ae}},F())}function z(){(!t.cycle||b!==t.hour)&&(x=t.hour),b=t.hour,D(),O()}z();let P=0;return{ready:T,refresh:z,get exposure(){return A},tick(w){t.cycle&&(P+=w,P>=1&&(x=(x+P/60)%24,P=0,O()))}}}function Px(){const r=new Hm,e=new yn(52,1,.05,100),t=new vx({antialias:!0});return document.body.append(t.domElement),t.shadowMap.enabled=!0,t.shadowMap.type=lh,{scene:r,camera:e,renderer:t,lighting:Rx(r)}}const Ix=new ma(-1,1,1,-1,0,1);class Dx extends Rn{constructor(){super(),this.setAttribute("position",new $t([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new $t([0,2,0,0,2,0],2))}}const Lx=new Dx;class va{constructor(e){this._mesh=new xn(Lx,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Ix)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}var Ux=`uniform sampler2D sceneColor,lastReading;\r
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
}`,Nx=`varying vec2 screenUV;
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
}`,Fx=`varying vec2 screenUV;\r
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
}`;function Pc(r,e){return new va(new Kn({uniforms:e,fragmentShader:r,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 screenUV;void main(){screenUV=uv;gl_Position=vec4(position.xy,0.,1.);}"}))}function Ox(r,e,t){const n=()=>new ai(1,1,{type:t,depthBuffer:!1}),i=n(),s=Array.from({length:5},n);let o=n(),a=n(),c=!1;const f={value:new ht},h=new H,d={value:i.texture},p={value:null},{size:v,exposure:x,autoExposure:b,bloom:_,lensFlare:g,sunGround:T}=e,A=Pc(Ux,{sceneColor:d,autoExposure:b,exposure:x,size:v,sunUV:f,lastReading:{value:null},baseline:{value:1},delta:{value:0},firstFrame:{value:!0},sunRadius:{value:0}}),E=Pc(Nx,{meter:p,source:{value:null},extract:{value:!0}}),D=Pc(Fx,{sceneColor:d,meter:p,bloom:_,lensFlare:g,sunUV:f,sunGround:T,size:v,fine:{value:s[1].texture},mediumGlow:{value:s[2].texture},wide:{value:s[3].texture},halo:{value:s[4].texture},...Object.fromEntries(["grading","warmth","tint","gradeContrast","gradeSaturation"].map(z=>[z,e[z]]))});function F(){const{x:z,y:P}=v.value;i.setSize(z,P),s.forEach((w,B)=>{const X=2**(B+1);w.setSize(Math.ceil(z/X),Math.ceil(P/X))})}function O(z,P,w){const B=A.material.uniforms;B.firstFrame.value=!c,B.delta.value=Math.min(P,.5),B.baseline.value=w.exposure,B.lastReading.value=o.texture,B.sunRadius.value=.00465*r.projectionMatrix.elements[5]*.5,h.copy(e.sunDir.value).transformDirection(r.matrixWorldInverse),f.value.set(-1,-1),e.sky.value&&e.sunDir.value.y>0&&h.z<0&&g.value>0&&(h.applyMatrix4(r.projectionMatrix),f.value.set(h.x*.5+.5,h.y*.5+.5)),z.setRenderTarget(a),A.render(z),p.value=a.texture,c=!0;const X=o;if(o=a,a=X,_.value>0){let J=i;for(const ne of s)E.material.uniforms.source.value=J.texture,E.material.uniforms.extract.value=J===i,z.setRenderTarget(ne),E.render(z),J=ne}z.setRenderTarget(null),D.render(z)}return{scene:i,finish:O,resize:F}}var Bx=`varying vec2 groundUV;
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
}`;function kx(){const t=new Uint8Array(516096);let n=731;function i(){return n=n*16807%2147483647,n/2147483647}const s=Float32Array.from({length:32**3},i),o=(d,p,v)=>s[(d&31)+32*(p&31)+1024*(v&31)];function a(d,p,v){const x=Math.floor(d),b=Math.floor(p),_=Math.floor(v),g=d-x,T=p-b,A=v-_,E=g*g*(3-2*g),D=T*T*(3-2*T),F=A*A*(3-2*A),O=((1-E)*o(x,b,_)+E*o(x+1,b,_))*(1-D)+((1-E)*o(x,b+1,_)+E*o(x+1,b+1,_))*D,z=((1-E)*o(x,b,_+1)+E*o(x+1,b,_+1))*(1-D)+((1-E)*o(x,b+1,_+1)+E*o(x+1,b+1,_+1))*D;return O+(z-O)*F}const c=[[0,1.6,0,1.65],[.38,2.6,-.25,1.33],[-1,2,.18,1.19]];for(let d=0;d<44;d++){const p=i()*Math.PI*2,v=i()*2.6,x=.4+i()*(3.1-v);c.push([Math.cos(p)*v,x,Math.sin(p)*v,.48+i()*.75])}let f=0;for(let d=0;d<96;d++)for(let p=0;p<56;p++)for(let v=0;v<96;v++){const x=((v+.5)/96-.5)*9,b=(p+.5)/56*5,_=((d+.5)/96-.5)*9;let g=-2;for(const T of c){const A=x-T[0],E=b-T[1],D=_-T[2];g=Math.max(g,T[3]-Math.sqrt(A*A+E*E+D*D))}if(g>-.65){let T=0;for(let D=1;D<=16;D*=2)T+=(a((x+6)*D,b*D,(_+6)*D)-.5)/D;const A=(g+T*.82+.08)*2.8,E=Math.min(b*4,(5-b)*3,(4.5-Math.max(Math.abs(x),Math.abs(_)))*3);t[f]=255*Math.max(0,Math.min(1,A,E))}f++}const h=new Yl(t,96,56,96);return h.format=aa,h.generateMipmaps=!0,h.minFilter=ti,h.magFilter=hn,h.needsUpdate=!0,h}function zx(r){r.cloudVolume={value:kx()},r.drift={value:new ht};const e=new ai(16,16,{depthBuffer:!1}),t=new va(new Kn({uniforms:r,fragmentShader:Bx,vertexShader:"varying vec2 groundUV;void main(){groundUV=uv;gl_Position=vec4(position.xy,0.,1.);}",depthTest:!1,depthWrite:!1}));return r.cloudShadow={value:e.texture},{tick(n,i,s){const o=i*s*55e-5;r.drift.value.x+=o,r.drift.value.y+=o*.32,n.setRenderTarget(e),t.render(n)}}}function Vx(r,e,t){const n=r.getWorldDirection(new H);n.y*=-1,e.position.copy(r.position),e.position.y=2*t-r.position.y,e.lookAt(n.add(e.position)),e.updateMatrixWorld();const i=new ji(new H(0,1,0),-t).applyMatrix4(e.matrixWorldInverse),s=new Dt(...i.normal.toArray(),i.constant),o=new Dt(Math.sign(s.x),Math.sign(s.y),1,1).applyMatrix4(r.projectionMatrixInverse),a=s.dot(o);if(a<=1e-4)return!1;s.multiplyScalar(2/a);const c=e.projectionMatrix.copy(r.projectionMatrix).elements;return c[2]=s.x,c[6]=s.y,c[10]=s.z+1,c[14]=s.w,e.projectionMatrixInverse.copy(e.projectionMatrix).invert(),!0}function Hx(r,e,t,n,i){const s=new yn;s.layers.enable(2),s.userData.reflection=!0;const o=new In().setFromObject(r,!0).max.y,a=new ai(1,1,{type:t.texture.type}),c=new dt,f=new es,{attributes:{position:h},index:d}=r.geometry,p=[],v=new H;for(let g=0;g<d.count;g+=6){const T=new In;for(let A=g;A<Math.min(g+6,d.count);A++)T.expandByPoint(v.fromBufferAttribute(h,d.getX(A)).applyMatrix4(r.matrixWorld));p.push(T)}i.mirrorMap={value:a.texture},i.mirrorMatrix={value:c},i.hasReflection={value:!1};const x=new es;function b(){if(!(!n.reflections.value||e.position.y<=o)&&(f.setFromProjectionMatrix(c.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse)),!(!p.some(g=>f.intersectsBox(g))||!Vx(e,s,o))))return c.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),x.setFromProjectionMatrix(c)}function _(g,T){const A=Math.min(.5,768/Math.max(t.width,t.height));a.setSize(Math.ceil(t.width*A),Math.ceil(t.height*A));const E=g.shadowMap.autoUpdate,D=g.getClearAlpha();try{g.shadowMap.autoUpdate=!1,g.setClearAlpha(0),g.setRenderTarget(a),g.render(T,s),i.hasReflection.value=!0}finally{g.shadowMap.autoUpdate=E,g.setClearAlpha(D)}}return{prepare:b,render:_}}var Gx=`varying vec2 coord;
      uniform sampler2D source,sourceDepth;
      void main(){
        gl_FragColor=texture2D(source,coord);
        gl_FragDepth=texture2D(sourceDepth,coord).r;
      }`,Wx=`#include <begin_vertex>
waterPos=(modelMatrix*vec4(position,1.)).xyz;`,Xx=`varying vec3 waterPos;\r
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
}`,Kx=`#include <normal_fragment_maps>
vec2 st=mix(waterPos.xz,vec2(waterPos.z+waterPos.x,waterPos.y*.35),cascade);
vec2 drift=mix(vec2(flow,.3*flow),vec2(0.,flow*3.),cascade);
vec2 slope=texture2D(waves,st*.093+drift).rg+texture2D(waves,st.yx*.144-drift*.63).gr-vec2(.94,.98);
vec2 wavePhase=vec2(dot(st,vec2(1.6,4.3))+flow*61.,dot(st,vec2(-3.,1.7))-flow*49.);
slope+=.16*sin(wavePhase+2.*slope)+.065*sin(2.87*wavePhase.yx+flow*90.);
slope*=ripples*.005;
normal=normalize(normal+mat3(viewMatrix)*vec3(slope.x,0.,slope.y));`,jx=`vec2 coord=gl_FragCoord.xy/vec2(textureSize(bedDepth,0));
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
#include <opaque_fragment>`;function qx(r,e,t,n,i,s,o){const a=n.clone(),c=new va(new Kn({uniforms:{source:{value:a.texture},sourceDepth:{value:a.depthTexture}},vertexShader:"varying vec2 coord; void main(){coord=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:Gx,depthFunc:Zo})),f={bed:{value:a.texture},bedDepth:{value:a.depthTexture},waves:{value:i},clipPlanes:{value:new ht(t.near,t.far)},flow:{value:0},cloudShadow:s.cloudShadow,absorption:s.absorption,ripples:s.ripples};for(const _ of["skyMap","sky","sunGround","moonGround","skyIrradiance","sunDir","moonDir","size"])f[_]=s[_];const h=Hx(e.getObjectByName("River_Water"),t,n,s,f);r.traverse(_=>{_.isLight&&_.layers.enable(1)});for(const[_,g]of["River_Water","Waterfalls"].entries()){const T=e.getObjectByName(g);T.layers.set(1);const A=new da({color:2651269,side:On});T.material=A,A.onBeforeCompile=E=>{Object.assign(E.uniforms,f,{cascade:{value:_}}),E.vertexShader=`varying vec3 waterPos;
`+E.vertexShader.replace("#include <begin_vertex>",Wx),E.fragmentShader=Xx+`
`+E.fragmentShader.replace("#include <normal_fragment_maps>",Kx).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
          reflectedLight.directDiffuse*=texture2D(cloudShadow,waterPos.xz*.01+.5).rgb;`).replace("#include <opaque_fragment>",jx)}}const d=new dt,p=new dt;let v=null,x=!1,b=!0;return(_,g)=>{const T=_.getContext();x&&T.getQueryParameter(v,T.QUERY_RESULT_AVAILABLE)&&(b=T.getQueryParameter(v,T.QUERY_RESULT),x=!1),p.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),p.equals(d)||(b=!0),f.hasReflection.value=!1;const A=b?h.prepare():null;o(t,A),f.flow.value+=g*.027,a.setSize(n.width,n.height),_.setRenderTarget(a),_.render(r,t),A&&h.render(_,r),_.setRenderTarget(n),c.render(_);const E=t.layers.mask,D=_.autoClear;_.autoClear=!1,t.layers.set(1);const F=!x&&s.reflections.value;F&&(v??(v=T.createQuery()),T.beginQuery(T.ANY_SAMPLES_PASSED,v),d.copy(p));try{_.render(r,t)}finally{F&&(T.endQuery(T.ANY_SAMPLES_PASSED),x=!0),t.layers.mask=E,_.autoClear=D}}}var Yx=`#include <color_fragment>
vec3 weights=abs(normalize(cross(dFdx(surfacePos),dFdy(surfacePos))));
weights/=max(dot(weights,vec3(1.)),0.001);
vec3 p=surfacePos*.34;
vec2 grainValue=texture2D(grain,p.zy).rg*weights.x+texture2D(grain,p.xz).rg*weights.y+texture2D(grain,p.xy).rg*weights.z;
diffuseColor.rgb*=1.+detail*.01*dot(grainValue-vec2(.47,.49),vec2(.85,1.15));`;function $x(){const e=new Uint8Array(262144);let t=2831;for(let i=4;i<=256;i*=2){const s=Float32Array.from({length:i*i},()=>(t=t*16807%2147483647)/2147483647),o=(a,c)=>s[c%i*i+a%i];for(let a=0;a<256;a++)for(let c=0;c<256;c++){const f=c*i/256,h=a*i/256,d=Math.floor(f),p=Math.floor(h),v=Yi.smoothstep(f-d,0,1),x=Yi.smoothstep(h-p,0,1),b=Yi.lerp(Yi.lerp(o(d,p),o(d+1,p),v),Yi.lerp(o(d,p+1),o(d+1,p+1),v),x),_=(a*256+c)*4;e[_]+=Math.floor(b*96*Math.pow(4/i,.65)),i>=32&&(e[_+1]+=Math.floor(b*63)),e[_+3]=255}}const n=new ca(e,256,256);return n.wrapS=n.wrapT=Qi,n.generateMipmaps=!0,n.minFilter=ti,n.magFilter=hn,n.needsUpdate=!0,n}function Zx(r,e,t){const n=new Set;r.traverse(i=>{!i.isMesh||n.has(i.material)||i.name.includes("Water")||(n.add(i.material),i.material.onBeforeCompile=s=>{s.uniforms.detail=e.detail,s.uniforms.grain={value:t},s.uniforms.cloudShadow=e.cloudShadow,s.vertexShader=`varying vec3 surfacePos;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
surfacePos=(modelMatrix*vec4(position,1.)).xyz;`),s.fragmentShader=`varying vec3 surfacePos; uniform float detail; uniform sampler2D grain, cloudShadow;
`+s.fragmentShader.replace("#include <color_fragment>",Yx).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
            reflectedLight.directDiffuse*=texture2D(cloudShadow,surfacePos.xz*.01+.5).rgb;`)})})}var Jx=`varying vec2 screenUV;\r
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
}`;async function Qx(r,e,t,n,i,s){r.toneMapping=uh;const o=$x(),a=Object.fromEntries(ra.map(([g])=>[g,{value:Zt[g]}])),c=Cx(n,a,Zt,i),f=zx(a);Zx(i,a,o),Ax(e,a);const h=new ht,d=new ai(1,1,{type:r.extensions.has("EXT_color_buffer_float")?_r:oi,depthTexture:new eu(1,1)});Object.assign(a,{frame:{value:d.texture},depthMap:{value:d.depthTexture},inverseProjection:{value:t.projectionMatrixInverse},world:{value:t.matrixWorld},size:{value:h}});const p=Ox(t,a,d.texture.type),v=qx(e,i,t,d,o,a,s),x=new va(new Kn({uniforms:a,fragmentShader:Jx,vertexShader:"varying vec2 screenUV;void main(){screenUV=uv;gl_Position=vec4(position.xy,0.,1.);}",depthTest:!1,depthWrite:!1}));function b(){r.setPixelRatio(Math.min(devicePixelRatio,2)*Zt.resolution/100),r.setSize(innerWidth,innerHeight,!1),r.getDrawingBufferSize(h),d.setSize(h.x,h.y),p.resize(),t.aspect=innerWidth/innerHeight,t.updateProjectionMatrix()}function _(){for(const[g]of ra)a[g].value=Zt[g];c.refresh(),r.getPixelRatio()!==Math.min(devicePixelRatio,2)*Zt.resolution/100&&b()}return cu(_),_(),b(),window.addEventListener("resize",b),await c.ready,g=>{c.tick(g),f.tick(r,g,Zt.wind),v(r,g),r.setRenderTarget(p.scene),x.render(r),p.finish(r,g,c)}}function th(r,e){if(e===kp)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),r;if(e===yl||e===xh){let t=r.getIndex();if(t===null){const o=[],a=r.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);r.setIndex(o),t=r.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),r}const n=t.count-2,i=[];if(e===yl)for(let o=1;o<=n;o++)i.push(t.getX(0)),i.push(t.getX(o)),i.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(t.getX(o)),i.push(t.getX(o+1)),i.push(t.getX(o+2))):(i.push(t.getX(o+2)),i.push(t.getX(o+1)),i.push(t.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const s=r.clone();return s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),r}class eM extends os{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new sM(t)}),this.register(function(t){return new oM(t)}),this.register(function(t){return new mM(t)}),this.register(function(t){return new gM(t)}),this.register(function(t){return new vM(t)}),this.register(function(t){return new cM(t)}),this.register(function(t){return new lM(t)}),this.register(function(t){return new uM(t)}),this.register(function(t){return new fM(t)}),this.register(function(t){return new rM(t)}),this.register(function(t){return new hM(t)}),this.register(function(t){return new aM(t)}),this.register(function(t){return new pM(t)}),this.register(function(t){return new dM(t)}),this.register(function(t){return new nM(t)}),this.register(function(t){return new _M(t)}),this.register(function(t){return new yM(t)})}load(e,t,n,i){const s=this;let o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){const f=Ns.extractUrlBase(e);o=Ns.resolveURL(f,this.path)}else o=Ns.extractUrlBase(e);this.manager.itemStart(e);const a=function(f){i?i(f):console.error(f),s.manager.itemError(e),s.manager.itemEnd(e)},c=new Bh(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(f){try{s.parse(f,o,function(h){t(h),s.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let s;const o={},a={},c=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===$h){try{o[Tt.KHR_BINARY_GLTF]=new xM(e)}catch(d){i&&i(d);return}s=JSON.parse(o[Tt.KHR_BINARY_GLTF].content)}else s=JSON.parse(c.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const f=new LM(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});f.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){const d=this.pluginCallbacks[h](f);d.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[d.name]=d,o[d.name]=!0}if(s.extensionsUsed)for(let h=0;h<s.extensionsUsed.length;++h){const d=s.extensionsUsed[h],p=s.extensionsRequired||[];switch(d){case Tt.KHR_MATERIALS_UNLIT:o[d]=new iM;break;case Tt.KHR_DRACO_MESH_COMPRESSION:o[d]=new MM(s,this.dracoLoader);break;case Tt.KHR_TEXTURE_TRANSFORM:o[d]=new bM;break;case Tt.KHR_MESH_QUANTIZATION:o[d]=new SM;break;default:p.indexOf(d)>=0&&a[d]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+d+'".')}}f.setExtensions(o),f.setPlugins(a),f.parse(n,i)}parseAsync(e,t){const n=this;return new Promise(function(i,s){n.parse(e,t,i,s)})}}function tM(){let r={};return{get:function(e){return r[e]},add:function(e,t){r[e]=t},remove:function(e){delete r[e]},removeAll:function(){r={}}}}const Tt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class nM{constructor(e){this.parser=e,this.name=Tt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){const s=t[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let i=t.cache.get(n);if(i)return i;const s=t.json,c=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e];let f;const h=new ct(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],An);const d=c.range!==void 0?c.range:0;switch(c.type){case"directional":f=new El(h),f.target.position.set(0,0,-1),f.add(f.target);break;case"point":f=new _g(h),f.distance=d;break;case"spot":f=new gg(h),f.distance=d,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,f.angle=c.spot.outerConeAngle,f.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,f.target.position.set(0,0,-1),f.add(f.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return f.position.set(0,0,0),hi(f,c),c.intensity!==void 0&&(f.intensity=c.intensity),f.name=t.createUniqueName(c.name||"light_"+e),i=Promise.resolve(f),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,s=n.json.nodes[e],a=(s.extensions&&s.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}}class iM{constructor(){this.name=Tt.KHR_MATERIALS_UNLIT}getMaterialType(){return Ai}extendParams(e,t,n){const i=[];e.color=new ct(1,1,1),e.opacity=1;const s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){const o=s.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],An),e.opacity=o[3]}s.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",s.baseColorTexture,fn))}return Promise.all(i)}}class rM{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=i.extensions[this.name].emissiveStrength;return s!==void 0&&(t.emissiveIntensity=s),Promise.resolve()}}class sM{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:gi}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(s.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){const a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ht(a,a)}return Promise.all(s)}}class oM{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_DISPERSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:gi}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=i.extensions[this.name];return t.dispersion=s.dispersion!==void 0?s.dispersion:0,Promise.resolve()}}class aM{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:gi}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(s)}}class cM{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_SHEEN}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:gi}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[];t.sheenColor=new ct(0,0,0),t.sheenRoughness=0,t.sheen=1;const o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){const a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],An)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&s.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,fn)),o.sheenRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(s)}}class lM{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:gi}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&s.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(s)}}class uM{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_VOLUME}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:gi}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&s.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;const a=o.attenuationColor||[1,1,1];return t.attenuationColor=new ct().setRGB(a[0],a[1],a[2],An),Promise.all(s)}}class fM{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_IOR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:gi}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=i.extensions[this.name];return t.ior=s.ior!==void 0?s.ior:1.5,Promise.resolve()}}class hM{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_SPECULAR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:gi}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&s.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));const a=o.specularColorFactor||[1,1,1];return t.specularColor=new ct().setRGB(a[0],a[1],a[2],An),o.specularColorTexture!==void 0&&s.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,fn)),Promise.all(s)}}class dM{constructor(e){this.parser=e,this.name=Tt.EXT_MATERIALS_BUMP}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:gi}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&s.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(s)}}class pM{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:gi}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&s.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(s)}}class mM{constructor(e){this.parser=e,this.name=Tt.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;const s=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,o)}}class gM{constructor(e){this.parser=e,this.name=Tt.EXT_TEXTURE_WEBP}loadTexture(e){const t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;const o=s.extensions[t],a=i.images[o.source];let c=n.textureLoader;if(a.uri){const f=n.options.manager.getHandler(a.uri);f!==null&&(c=f)}return n.loadTextureImage(e,o.source,c)}}class vM{constructor(e){this.parser=e,this.name=Tt.EXT_TEXTURE_AVIF}loadTexture(e){const t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;const o=s.extensions[t],a=i.images[o.source];let c=n.textureLoader;if(a.uri){const f=n.options.manager.getHandler(a.uri);f!==null&&(c=f)}return n.loadTextureImage(e,o.source,c)}}class _M{constructor(e){this.name=Tt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const i=n.extensions[this.name],s=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(a){const c=i.byteOffset||0,f=i.byteLength||0,h=i.count,d=i.byteStride,p=new Uint8Array(a,c,f);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,d,p,i.mode,i.filter).then(function(v){return v.buffer}):o.ready.then(function(){const v=new ArrayBuffer(h*d);return o.decodeGltfBuffer(new Uint8Array(v),h,d,p,i.mode,i.filter),v})})}else return null}}class yM{constructor(e){this.name=Tt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const i=t.meshes[n.mesh];for(const f of i.primitives)if(f.mode!==Gn.TRIANGLES&&f.mode!==Gn.TRIANGLE_STRIP&&f.mode!==Gn.TRIANGLE_FAN&&f.mode!==void 0)return null;const o=n.extensions[this.name].attributes,a=[],c={};for(const f in o)a.push(this.parser.getDependency("accessor",o[f]).then(h=>(c[f]=h,c[f])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(f=>{const h=f.pop(),d=h.isGroup?h.children:[h],p=f[0].count,v=[];for(const x of d){const b=new dt,_=new H,g=new ri,T=new H(1,1,1),A=new Ih(x.geometry,x.material,p);for(let E=0;E<p;E++)c.TRANSLATION&&_.fromBufferAttribute(c.TRANSLATION,E),c.ROTATION&&g.fromBufferAttribute(c.ROTATION,E),c.SCALE&&T.fromBufferAttribute(c.SCALE,E),A.setMatrixAt(E,b.compose(_,g,T));for(const E in c)if(E==="_COLOR_0"){const D=c[E];A.instanceColor=new Ml(D.array,D.itemSize,D.normalized)}else E!=="TRANSLATION"&&E!=="ROTATION"&&E!=="SCALE"&&x.geometry.setAttribute(E,c[E]);Yt.prototype.copy.call(A,x),this.parser.assignFinalMaterial(A),v.push(A)}return h.isGroup?(h.clear(),h.add(...v),h):v[0]}))}}const $h="glTF",Cs=12,nh={JSON:1313821514,BIN:5130562};class xM{constructor(e){this.name=Tt.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,Cs),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==$h)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const i=this.header.length-Cs,s=new DataView(e,Cs);let o=0;for(;o<i;){const a=s.getUint32(o,!0);o+=4;const c=s.getUint32(o,!0);if(o+=4,c===nh.JSON){const f=new Uint8Array(e,Cs+o,a);this.content=n.decode(f)}else if(c===nh.BIN){const f=Cs+o;this.body=e.slice(f,f+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class MM{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Tt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,i=this.dracoLoader,s=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},f={};for(const h in o){const d=Il[h]||h.toLowerCase();a[d]=o[h]}for(const h in e.attributes){const d=Il[h]||h.toLowerCase();if(o[h]!==void 0){const p=n.accessors[e.attributes[h]],v=jr[p.componentType];f[d]=v.name,c[d]=p.normalized===!0}}return t.getDependency("bufferView",s).then(function(h){return new Promise(function(d,p){i.decodeDracoFile(h,function(v){for(const x in v.attributes){const b=v.attributes[x],_=c[x];_!==void 0&&(b.normalized=_)}d(v)},a,f,An,p)})})}}class bM{constructor(){this.name=Tt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class SM{constructor(){this.name=Tt.KHR_MESH_QUANTIZATION}}class Zh extends qs{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[s+o];return t}interpolate_(e,t,n,i){const s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,f=a*3,h=i-t,d=(n-t)/h,p=d*d,v=p*d,x=e*f,b=x-f,_=-2*v+3*p,g=v-p,T=1-_,A=g-p+d;for(let E=0;E!==a;E++){const D=o[b+E+a],F=o[b+E+c]*h,O=o[x+E+a],z=o[x+E]*h;s[E]=T*D+A*F+_*O+g*z}return s}}const EM=new ri;class TM extends Zh{interpolate_(e,t,n,i){const s=super.interpolate_(e,t,n,i);return EM.fromArray(s).normalize().toArray(s),s}}const Gn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},jr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},ih={9728:Tn,9729:hn,9984:hh,9985:Vo,9986:Ps,9987:ti},rh={33071:$i,33648:Jo,10497:Qi},Ic={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Il={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Ki={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},wM={CUBICSPLINE:void 0,LINEAR:Hs,STEP:Vs},Dc={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function AM(r){return r.DefaultMaterial===void 0&&(r.DefaultMaterial=new iu({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Ii})),r.DefaultMaterial}function dr(r,e,t){for(const n in t.extensions)r[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function hi(r,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(r.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function RM(r,e,t){let n=!1,i=!1,s=!1;for(let f=0,h=e.length;f<h;f++){const d=e[f];if(d.POSITION!==void 0&&(n=!0),d.NORMAL!==void 0&&(i=!0),d.COLOR_0!==void 0&&(s=!0),n&&i&&s)break}if(!n&&!i&&!s)return Promise.resolve(r);const o=[],a=[],c=[];for(let f=0,h=e.length;f<h;f++){const d=e[f];if(n){const p=d.POSITION!==void 0?t.getDependency("accessor",d.POSITION):r.attributes.position;o.push(p)}if(i){const p=d.NORMAL!==void 0?t.getDependency("accessor",d.NORMAL):r.attributes.normal;a.push(p)}if(s){const p=d.COLOR_0!==void 0?t.getDependency("accessor",d.COLOR_0):r.attributes.color;c.push(p)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(f){const h=f[0],d=f[1],p=f[2];return n&&(r.morphAttributes.position=h),i&&(r.morphAttributes.normal=d),s&&(r.morphAttributes.color=p),r.morphTargetsRelative=!0,r})}function CM(r,e){if(r.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)r.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(r.morphTargetInfluences.length===t.length){r.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)r.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function PM(r){let e;const t=r.extensions&&r.extensions[Tt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Lc(t.attributes):e=r.indices+":"+Lc(r.attributes)+":"+r.mode,r.targets!==void 0)for(let n=0,i=r.targets.length;n<i;n++)e+=":"+Lc(r.targets[n]);return e}function Lc(r){let e="";const t=Object.keys(r).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+r[t[n]]+";";return e}function Dl(r){switch(r){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function IM(r){return r.search(/\.jpe?g($|\?)/i)>0||r.search(/^data\:image\/jpeg/)===0?"image/jpeg":r.search(/\.webp($|\?)/i)>0||r.search(/^data\:image\/webp/)===0?"image/webp":r.search(/\.ktx2($|\?)/i)>0||r.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const DM=new dt;class LM{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new tM,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,s=!1,o=-1;if(typeof navigator<"u"){const a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;const c=a.match(/Version\/(\d+)/);i=n&&c?parseInt(c[1],10):-1,s=a.indexOf("Firefox")>-1,o=s?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||s&&o<98?this.textureLoader=new dg(this.options.manager):this.textureLoader=new xg(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Bh(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,i=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){const a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return dr(s,a,i),hi(a,i),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(const c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,s=t.length;i<s;i++){const o=t[i].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let i=0,s=e.length;i<s;i++){const o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const i=n.clone(),s=(o,a)=>{const c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(const[f,h]of o.children.entries())s(h,a.children[f])};return s(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const i=e(t[n]);if(i)return i}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let i=0;i<t.length;i++){const s=e(t[i]);s&&n.push(s)}return n}getDependency(e,t){const n=e+":"+t;let i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":i=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(s,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Tt.KHR_BINARY_GLTF].body);const i=this.options;return new Promise(function(s,o){n.load(Ns.resolveURL(t.uri,i.path),s,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const i=t.byteLength||0,s=t.byteOffset||0;return n.slice(s,s+i)})}loadAccessor(e){const t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){const o=Ic[i.type],a=jr[i.componentType],c=i.normalized===!0,f=new a(i.count*o);return Promise.resolve(new wn(f,o,c))}const s=[];return i.bufferView!==void 0?s.push(this.getDependency("bufferView",i.bufferView)):s.push(null),i.sparse!==void 0&&(s.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(s).then(function(o){const a=o[0],c=Ic[i.type],f=jr[i.componentType],h=f.BYTES_PER_ELEMENT,d=h*c,p=i.byteOffset||0,v=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,x=i.normalized===!0;let b,_;if(v&&v!==d){const g=Math.floor(p/v),T="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+g+":"+i.count;let A=t.cache.get(T);A||(b=new f(a,g*v,i.count*v/h),A=new Gm(b,v/h),t.cache.add(T,A)),_=new Zl(A,c,p%v/h,x)}else a===null?b=new f(i.count*c):b=new f(a,p,i.count*c),_=new wn(b,c,x);if(i.sparse!==void 0){const g=Ic.SCALAR,T=jr[i.sparse.indices.componentType],A=i.sparse.indices.byteOffset||0,E=i.sparse.values.byteOffset||0,D=new T(o[1],A,i.sparse.count*g),F=new f(o[2],E,i.sparse.count*c);a!==null&&(_=new wn(_.array.slice(),_.itemSize,_.normalized)),_.normalized=!1;for(let O=0,z=D.length;O<z;O++){const P=D[O];if(_.setX(P,F[O*c]),c>=2&&_.setY(P,F[O*c+1]),c>=3&&_.setZ(P,F[O*c+2]),c>=4&&_.setW(P,F[O*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}_.normalized=x}return _})}loadTexture(e){const t=this.json,n=this.options,s=t.textures[e].source,o=t.images[s];let a=this.textureLoader;if(o.uri){const c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,s,a)}loadTextureImage(e,t,n){const i=this,s=this.json,o=s.textures[e],a=s.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];const f=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);const p=(s.samplers||{})[o.sampler]||{};return h.magFilter=ih[p.magFilter]||hn,h.minFilter=ih[p.minFilter]||ti,h.wrapS=rh[p.wrapS]||Qi,h.wrapT=rh[p.wrapT]||Qi,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Tn&&h.minFilter!==hn,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=f,f}loadImageSource(e,t){const n=this,i=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());const o=i.images[e],a=self.URL||self.webkitURL;let c=o.uri||"",f=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(d){f=!0;const p=new Blob([d],{type:o.mimeType});return c=a.createObjectURL(p),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const h=Promise.resolve(c).then(function(d){return new Promise(function(p,v){let x=p;t.isImageBitmapLoader===!0&&(x=function(b){const _=new cn(b);_.needsUpdate=!0,p(_)}),t.load(Ns.resolveURL(d,s.path),x,void 0,v)})}).then(function(d){return f===!0&&a.revokeObjectURL(c),hi(d,o),d.userData.mimeType=o.mimeType||IM(o.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),d});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){const s=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),s.extensions[Tt.KHR_TEXTURE_TRANSFORM]){const a=n.extensions!==void 0?n.extensions[Tt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){const c=s.associations.get(o);o=s.extensions[Tt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),s.associations.set(o,c)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const i=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){const a="PointsMaterial:"+n.uuid;let c=this.cache.get(a);c||(c=new Lh,si.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){const a="LineBasicMaterial:"+n.uuid;let c=this.cache.get(a);c||(c=new Dh,si.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(i||s||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),s&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),s&&(c.vertexColors=!0),o&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return iu}loadMaterial(e){const t=this,n=this.json,i=this.extensions,s=n.materials[e];let o;const a={},c=s.extensions||{},f=[];if(c[Tt.KHR_MATERIALS_UNLIT]){const d=i[Tt.KHR_MATERIALS_UNLIT];o=d.getMaterialType(),f.push(d.extendParams(a,s,t))}else{const d=s.pbrMetallicRoughness||{};if(a.color=new ct(1,1,1),a.opacity=1,Array.isArray(d.baseColorFactor)){const p=d.baseColorFactor;a.color.setRGB(p[0],p[1],p[2],An),a.opacity=p[3]}d.baseColorTexture!==void 0&&f.push(t.assignTexture(a,"map",d.baseColorTexture,fn)),a.metalness=d.metallicFactor!==void 0?d.metallicFactor:1,a.roughness=d.roughnessFactor!==void 0?d.roughnessFactor:1,d.metallicRoughnessTexture!==void 0&&(f.push(t.assignTexture(a,"metalnessMap",d.metallicRoughnessTexture)),f.push(t.assignTexture(a,"roughnessMap",d.metallicRoughnessTexture))),o=this._invokeOne(function(p){return p.getMaterialType&&p.getMaterialType(e)}),f.push(Promise.all(this._invokeAll(function(p){return p.extendMaterialParams&&p.extendMaterialParams(e,a)})))}s.doubleSided===!0&&(a.side=On);const h=s.alphaMode||Dc.OPAQUE;if(h===Dc.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===Dc.MASK&&(a.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&o!==Ai&&(f.push(t.assignTexture(a,"normalMap",s.normalTexture)),a.normalScale=new ht(1,1),s.normalTexture.scale!==void 0)){const d=s.normalTexture.scale;a.normalScale.set(d,d)}if(s.occlusionTexture!==void 0&&o!==Ai&&(f.push(t.assignTexture(a,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&o!==Ai){const d=s.emissiveFactor;a.emissive=new ct().setRGB(d[0],d[1],d[2],An)}return s.emissiveTexture!==void 0&&o!==Ai&&f.push(t.assignTexture(a,"emissiveMap",s.emissiveTexture,fn)),Promise.all(f).then(function(){const d=new o(a);return s.name&&(d.name=s.name),hi(d,s),t.associations.set(d,{materials:e}),s.extensions&&dr(i,d,s),d})}createUniqueName(e){const t=Ut.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,i=this.primitiveCache;function s(a){return n[Tt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return sh(c,a,t)})}const o=[];for(let a=0,c=e.length;a<c;a++){const f=e[a],h=PM(f),d=i[h];if(d)o.push(d.promise);else{let p;f.extensions&&f.extensions[Tt.KHR_DRACO_MESH_COMPRESSION]?p=s(f):p=sh(new Rn,f,t),i[h]={primitive:f,promise:p},o.push(p)}}return Promise.all(o)}loadMesh(e){const t=this,n=this.json,i=this.extensions,s=n.meshes[e],o=s.primitives,a=[];for(let c=0,f=o.length;c<f;c++){const h=o[c].material===void 0?AM(this.cache):this.getDependency("material",o[c].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){const f=c.slice(0,c.length-1),h=c[c.length-1],d=[];for(let v=0,x=h.length;v<x;v++){const b=h[v],_=o[v];let g;const T=f[v];if(_.mode===Gn.TRIANGLES||_.mode===Gn.TRIANGLE_STRIP||_.mode===Gn.TRIANGLE_FAN||_.mode===void 0)g=s.isSkinnedMesh===!0?new Xm(b,T):new xn(b,T),g.isSkinnedMesh===!0&&g.normalizeSkinWeights(),_.mode===Gn.TRIANGLE_STRIP?g.geometry=th(g.geometry,xh):_.mode===Gn.TRIANGLE_FAN&&(g.geometry=th(g.geometry,yl));else if(_.mode===Gn.LINES)g=new Zm(b,T);else if(_.mode===Gn.LINE_STRIP)g=new Ql(b,T);else if(_.mode===Gn.LINE_LOOP)g=new Jm(b,T);else if(_.mode===Gn.POINTS)g=new Qm(b,T);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+_.mode);Object.keys(g.geometry.morphAttributes).length>0&&CM(g,s),g.name=t.createUniqueName(s.name||"mesh_"+e),hi(g,s),_.extensions&&dr(i,g,_),t.assignFinalMaterial(g),d.push(g)}for(let v=0,x=d.length;v<x;v++)t.associations.set(d[v],{meshes:e,primitives:v});if(d.length===1)return s.extensions&&dr(i,d[0],s),d[0];const p=new Ri;s.extensions&&dr(i,p,s),t.associations.set(p,{meshes:e});for(let v=0,x=d.length;v<x;v++)p.add(d[v]);return p})}loadCamera(e){let t;const n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new yn(Yi.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new ma(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),hi(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let i=0,s=t.joints.length;i<s;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){const s=i.pop(),o=i,a=[],c=[];for(let f=0,h=o.length;f<h;f++){const d=o[f];if(d){a.push(d);const p=new dt;s!==null&&p.fromArray(s.array,f*16),c.push(p)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[f])}return new Jl(a,c)})}loadAnimation(e){const t=this.json,n=this,i=t.animations[e],s=i.name?i.name:"animation_"+e,o=[],a=[],c=[],f=[],h=[];for(let d=0,p=i.channels.length;d<p;d++){const v=i.channels[d],x=i.samplers[v.sampler],b=v.target,_=b.node,g=i.parameters!==void 0?i.parameters[x.input]:x.input,T=i.parameters!==void 0?i.parameters[x.output]:x.output;b.node!==void 0&&(o.push(this.getDependency("node",_)),a.push(this.getDependency("accessor",g)),c.push(this.getDependency("accessor",T)),f.push(x),h.push(b))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(f),Promise.all(h)]).then(function(d){const p=d[0],v=d[1],x=d[2],b=d[3],_=d[4],g=[];for(let A=0,E=p.length;A<E;A++){const D=p[A],F=v[A],O=x[A],z=b[A],P=_[A];if(D===void 0)continue;D.updateMatrix&&D.updateMatrix();const w=n._createAnimationTracks(D,F,O,z,P);if(w)for(let B=0;B<w.length;B++)g.push(w[B])}const T=new Sl(s,void 0,g);return hi(T,i),T})}createNodeMesh(e){const t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(s){const o=n._getNodeRef(n.meshCache,i.mesh,s);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,f=i.weights.length;c<f;c++)a.morphTargetInfluences[c]=i.weights[c]}),o})}loadNode(e){const t=this.json,n=this,i=t.nodes[e],s=n._loadNodeShallow(e),o=[],a=i.children||[];for(let f=0,h=a.length;f<h;f++)o.push(n.getDependency("node",a[f]));const c=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([s,Promise.all(o),c]).then(function(f){const h=f[0],d=f[1],p=f[2];p!==null&&h.traverse(function(v){v.isSkinnedMesh&&v.bind(p,DM)});for(let v=0,x=d.length;v<x;v++)h.add(d[v]);return h})}_loadNodeShallow(e){const t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const s=t.nodes[e],o=s.name?i.createUniqueName(s.name):"",a=[],c=i._invokeOne(function(f){return f.createNodeMesh&&f.createNodeMesh(e)});return c&&a.push(c),s.camera!==void 0&&a.push(i.getDependency("camera",s.camera).then(function(f){return i._getNodeRef(i.cameraCache,s.camera,f)})),i._invokeAll(function(f){return f.createNodeAttachment&&f.createNodeAttachment(e)}).forEach(function(f){a.push(f)}),this.nodeCache[e]=Promise.all(a).then(function(f){let h;if(s.isBone===!0?h=new Ph:f.length>1?h=new Ri:f.length===1?h=f[0]:h=new Yt,h!==f[0])for(let d=0,p=f.length;d<p;d++)h.add(f[d]);if(s.name&&(h.userData.name=s.name,h.name=o),hi(h,s),s.extensions&&dr(n,h,s),s.matrix!==void 0){const d=new dt;d.fromArray(s.matrix),h.applyMatrix4(d)}else s.translation!==void 0&&h.position.fromArray(s.translation),s.rotation!==void 0&&h.quaternion.fromArray(s.rotation),s.scale!==void 0&&h.scale.fromArray(s.scale);if(!i.associations.has(h))i.associations.set(h,{});else if(s.mesh!==void 0&&i.meshCache.refs[s.mesh]>1){const d=i.associations.get(h);i.associations.set(h,{...d})}return i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],i=this,s=new Ri;n.name&&(s.name=i.createUniqueName(n.name)),hi(s,n),n.extensions&&dr(t,s,n);const o=n.nodes||[],a=[];for(let c=0,f=o.length;c<f;c++)a.push(i.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let h=0,d=c.length;h<d;h++)s.add(c[h]);const f=h=>{const d=new Map;for(const[p,v]of i.associations)(p instanceof si||p instanceof cn)&&d.set(p,v);return h.traverse(p=>{const v=i.associations.get(p);v!=null&&d.set(p,v)}),d};return i.associations=f(s),s})}_createAnimationTracks(e,t,n,i,s){const o=[],a=e.name?e.name:e.uuid,c=[];Ki[s.path]===Ki.weights?e.traverse(function(p){p.morphTargetInfluences&&c.push(p.name?p.name:p.uuid)}):c.push(a);let f;switch(Ki[s.path]){case Ki.weights:f=ts;break;case Ki.rotation:f=ns;break;case Ki.translation:case Ki.scale:f=is;break;default:switch(n.itemSize){case 1:f=ts;break;case 2:case 3:default:f=is;break}break}const h=i.interpolation!==void 0?wM[i.interpolation]:Hs,d=this._getArrayFromAccessor(n);for(let p=0,v=c.length;p<v;p++){const x=new f(c[p]+"."+Ki[s.path],t.array,d,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(x),o.push(x)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=Dl(t.constructor),i=new Float32Array(t.length);for(let s=0,o=t.length;s<o;s++)i[s]=t[s]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const i=this instanceof ns?TM:Zh;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function UM(r,e,t){const n=e.attributes,i=new In;if(n.POSITION!==void 0){const a=t.json.accessors[n.POSITION],c=a.min,f=a.max;if(c!==void 0&&f!==void 0){if(i.set(new H(c[0],c[1],c[2]),new H(f[0],f[1],f[2])),a.normalized){const h=Dl(jr[a.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const s=e.targets;if(s!==void 0){const a=new H,c=new H;for(let f=0,h=s.length;f<h;f++){const d=s[f];if(d.POSITION!==void 0){const p=t.json.accessors[d.POSITION],v=p.min,x=p.max;if(v!==void 0&&x!==void 0){if(c.setX(Math.max(Math.abs(v[0]),Math.abs(x[0]))),c.setY(Math.max(Math.abs(v[1]),Math.abs(x[1]))),c.setZ(Math.max(Math.abs(v[2]),Math.abs(x[2]))),p.normalized){const b=Dl(jr[p.componentType]);c.multiplyScalar(b)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}r.boundingBox=i;const o=new li;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,r.boundingSphere=o}function sh(r,e,t){const n=e.attributes,i=[];function s(o,a){return t.getDependency("accessor",o).then(function(c){r.setAttribute(a,c)})}for(const o in n){const a=Il[o]||o.toLowerCase();a in r.attributes||i.push(s(n[o],a))}if(e.indices!==void 0&&!r.index){const o=t.getDependency("accessor",e.indices).then(function(a){r.setIndex(a)});i.push(o)}return It.workingColorSpace!==An&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${It.workingColorSpace}" not supported.`),hi(r,e),UM(r,e,t),Promise.all(i).then(function(){return e.targets!==void 0?RM(r,e.targets,t):r})}const NM=new eM;function FM(r){const e=new Map;function t(n){if(!n.isMeshStandardMaterial)return n;if(!e.has(n)){const{name:i,color:s,map:o,vertexColors:a,flatShading:c,side:f,opacity:h,transparent:d,alphaTest:p,alphaMap:v,depthWrite:x,emissive:b,emissiveMap:_,emissiveIntensity:g,normalMap:T,normalScale:A,aoMap:E,aoMapIntensity:D}=n;e.set(n,new da({name:i,color:s,map:o,vertexColors:a,flatShading:c,side:f,opacity:h,transparent:d,alphaTest:p,alphaMap:v,depthWrite:x,emissive:b,emissiveMap:_,emissiveIntensity:g,normalMap:T,normalScale:A,aoMap:E,aoMapIntensity:D}))}return e.get(n)}r.traverse(n=>{n.isMesh&&(n.material=Array.isArray(n.material)?n.material.map(t):t(n.material))})}async function _a(r){const e=await NM.loadAsync("./assets/models/"+r+".glb");return FM(e.scene),e}function OM(r,e,t){const n=[...t,...e],i=new Tl(new H,new H(0,-1,0));i.layers.enable(1);function s(p,v){i.ray.origin.set(p,30,v);const x=i.intersectObjects(e,!1)[0];return!x||x.object.name==="River_Water"||x.face.normal.y<.35&&x.object.name==="Bridge"?null:x.point.y}r.position.y=-s(0,0),r.updateMatrixWorld(!0);const o=r.getObjectByName("River_Water"),a=new In().setFromObject(o).max.y;function c(p,v){const x=s(p,v);if(x===null||x<a+.1)return null;i.ray.origin.y=x+2;const b=i.intersectObjects(t,!1)[0];return b&&b.point.y>x+.22?null:x}const f=new Tl;f.layers.enable(1);const h=new H;function d(p,v){h.subVectors(v.position,p),f.far=h.length(),f.set(p,h.normalize());const x=f.intersectObjects(n,!1)[0];x&&v.position.copy(p).addScaledVector(h,Math.max(.4,x.distance-.24))}return{map:r,floor:c,adjustCamera:d,pick:p=>{var v;return(v=p.intersectObjects(e,!1)[0])==null?void 0:v.point}}}async function BM(r){const{scene:e}=await _a("environments/medvil");e.getObjectByName("UCX_Island_Terrain").removeFromParent(),e.scale.setScalar(.4),e.rotation.y=Math.PI,e.traverse(s=>{s.isMesh&&(s.receiveShadow=!0,s.castShadow=!s.name.includes("Water"))}),r.add(e),e.updateMatrixWorld(!0);const t=(...s)=>s.map(o=>e.getObjectByName(o)),n=t("Island_Terrain","Village_Paths","Bridge","River_Water"),i=t("Village_Buildings","Village_Props");return OM(e,n,i)}function kM(r){const e=new Map,t=new Map,n=r.clone();return Jh(r,n,function(i,s){e.set(s,i),t.set(i,s)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;const s=i,o=e.get(i),a=o.skeleton.bones;s.skeleton=o.skeleton.clone(),s.bindMatrix.copy(o.bindMatrix),s.skeleton.bones=a.map(function(c){return t.get(c)}),s.bind(s.skeleton,s.bindMatrix)}),n}function Jh(r,e,t){t(r,e);for(let n=0;n<r.children.length;n++)Jh(r.children[n],e.children[n],t)}const Ll=[[-2,-3.8],[2,-3.8],[-4.6,-5.6],[4.6,-5.6],[-4.7,-12.4],[4.7,-12.4]],zM=[[10,-11],[1,28],[-19,-11],[1,17],[-12,-12],[17,-12],[-3,5],[-4,-32],[1,-16],[-27,-13]],VM=[[1.4,4.6],[-4,2],[5,1],[3,-1],[-6,3],[11,-19],[-20,-3],[-17,-16],[-23,10],[-24,18],[7,2],[-22,2],[3,23],[15,-29],[29,14],[-11,-31],[11,-30],[-18,3],[7,13],[-19,-22],[-21,-17],[-27,9],[-14,-7],[-20,19],[5,29],[30,-5],[27,8],[24,21],[5,-15],[-26,1],[-23,-12],[-18,14],[13,-2],[7,24],[25,13],[-3,16],[-6,29],[6,-23],[-25,-7],[-10,-17]],zr={speed:3.6,sprintMultiplier:1.65,jumpSpeed:6,gravity:18,maxStep:.35,sensitivity:.003,minPitch:-.13,maxPitch:1.35,cameraHeight:2.6,cameraDistance:5.3},En={hotbar:5,rows:10,columns:10,coins:20,stack:6,recycleReward:1,starter:["basic","daisy","bucket","loam","sunflower","compost","poppy","bottle"]},ya={pickup:1.65,shop:2.85,npcRadius:.48,plotSize:1.2},HM=3e3;async function GM(r,e){const{scene:t,animations:n}=await _a("characters/villager"),i=[["Green","Idle.001"],["Blue","Idle.002"],["Red","Idle"]],s=[...Ll,...zM].map(([o,a],c)=>{const f=c<Ll.length,[h,d]=i[c%i.length],p=kM(t.getObjectByName("Villager_"+h+"_Rig")),v=f?Math.atan2(o,a+9):Math.atan2(-o,-a-8);f&&(o-=Math.sin(v)*1.05,a-=Math.cos(v)*1.05);const x=e.floor(o,a);if(x===null)throw new Error("Invalid villager position "+c);p.position.set(o,x,a),p.rotation.y=v,p.scale.setScalar(f?1.18:1.05),p.traverse(g=>{g.isMesh&&(g.castShadow=!0)}),r.add(p);const b=new kh(p),_=b.clipAction(n.find(g=>g.name===d));return _.time=c*.31%_.getClip().duration,_.play(),{npc:p,mixer:b}});return{tick(o){for(const a of s)a.mixer.update(o)},blocked(o,a){return s.some(({npc:c})=>Math.hypot(o-c.position.x,a-c.position.z)<ya.npcRadius)}}}function WM(r){const e=[],t=[],n=[],i=new In().setFromObject(r,!0),s=i.getCenter(new H),o=.72/Math.max(...i.getSize(new H).toArray()),a=new H;return r.traverse(c=>{if(!c.isMesh)return;const{index:f,attributes:h}=c.geometry,d=new vt().getNormalMatrix(c.matrixWorld);for(let p=0;p<((f==null?void 0:f.count)??h.position.count);p++){const v=f?f.getX(p):p;a.fromBufferAttribute(h.position,v).applyMatrix4(c.matrixWorld),e.push((a.x-s.x)*o,(a.y-i.min.y)*o+.03,(a.z-s.z)*o),a.fromBufferAttribute(h.normal,v).applyNormalMatrix(d),t.push(a.x,a.y,a.z),c.material.color.toArray(n,n.length)}}),Qh(e,n,t)}function Qh(r,e,t){const n=new Rn;return n.setAttribute("position",new $t(r,3)),n.setAttribute("color",new $t(e,3)),t?n.setAttribute("normal",new $t(t,3)):n.computeVertexNormals(),n}function XM(r){const{position:e,color:t}=r.attributes,n=new Map,i=[],s=[],o=[],a=new H;for(let c=0;c<e.count;c++){a.fromBufferAttribute(e,c);const f=[a.x,a.y,a.z].map(d=>Math.round(d/.14)).join(",");n.has(f)||n.set(f,{center:new H,count:0});const h=n.get(f);h.count++,h.center.lerp(a,1/h.count),i.push(h.center)}for(let c=0;c<i.length;c+=3){const f=i[c],h=i[c+1],d=i[c+2];if(!(f===h||f===d||h===d))for(let p=c;p<c+3;p++)i[p].toArray(s,s.length),o.push(t.getX(p),t.getY(p),t.getZ(p))}return Qh(s,o)}function KM(r,e,t){const n=new da({vertexColors:!0,side:On}),i=[];function s(p,v=n){const x=new Ih(p,v,t.length);return x.castShadow=v===n,x.onBeforeShadow=()=>{x.count=x.userData.total},x.onAfterShadow=()=>{x.count=x.userData.visible},x.onBeforeRender=(b,_,g)=>{g.userData.reflection&&(x.count=x.userData.total)},x.onAfterRender=()=>{x.count=x.userData.visible},i.push(x),r.add(x),x}const o=e.map(p=>{const v=WM(p);return{near:s(v),far:s(XM(v))}}),a=s(new ha(.49,.54,24).rotateX(-Math.PI/2).translate(0,.025,0),new Ai({color:16775833})),c=t.map(p=>new dt().makeTranslation(p.position)),f=new Array(t.length),h=new Array(t.length),d=new li(new H,.68);return(p,v)=>{let x=!1;for(let b=0;b<t.length;b++){const _=t[b],g=o[_.model],T=f[b]===g.near?14:12,A=p.position.distanceToSquared(_.position)<T*T,E=_.visible?A?g.near:g.far:null;d.center.copy(_.position),d.center.y+=.36;const D=_.visible&&v.intersectsSphere(d);(E!==f[b]||D!==h[b])&&(x=!0),h[b]=D,f[b]=E}if(x){for(const b of i)b.count=0;for(let b=0;b<f.length;b++){const _=f[b];!_||!h[b]||(_.setMatrixAt(_.count++,c[b]),a.setMatrixAt(a.count++,c[b]))}for(const b of i)b.userData.visible=b.count;for(let b=0;b<f.length;b++){const _=f[b];_&&!h[b]&&_.setMatrixAt(_.count++,c[b])}for(const b of i)b.userData.total=b.count,b.visible=b.count>0,b.visible&&(b.instanceMatrix.needsUpdate=!0,b.computeBoundingSphere(),b.count=b.userData.visible)}}}const Di={daisy:{price:1,name:"Daisy",seconds:20,color:"#fff5df"},poppy:{price:2,name:"Poppy",seconds:32,color:"#ff644b"},sunflower:{price:3,name:"Sunflower",seconds:48,color:"#ffbf28"}};function jM(r,e){return Di[r].seconds*e.factor}const mi={basic:{price:2,name:"Basic soil",factor:1,color:"#cf925c"},loam:{price:3,name:"Loamy soil",factor:.75,color:"#aa6340"},compost:{price:5,name:"Compost soil",factor:.5,color:"#704533"}},Xn={bucket:{name:"Water bucket",category:"Others",price:1,effect:"Waters one plant. Consumed on use."},bottle:{name:"Plastic bottle",model:"water-bottle",recyclable:!0},can:{name:"Metal can",model:"can",recyclable:!0},bag:{name:"Rubbish bag",model:"rubbish-bag",recyclable:!0}};for(const[r,e]of Object.entries(mi))Xn[r]={name:e.name,category:"Soil",price:e.price,detail:Math.round(100*e.factor)+"% growth time",effect:e.factor===1?"Grows plants at normal speed.":"Cuts growth time by "+Math.round(100*(1-e.factor))+"%."};for(const[r,e]of Object.entries(Di))Xn[r]={name:e.name+" seed",category:"Seed",price:e.price,detail:e.seconds+"s base",effect:"Blooms in "+e.seconds+" seconds on basic soil."};const Uc=["bottle","can","bag"];async function qM(r,e){const t=await Promise.all(Uc.map(i=>_a("props/"+Xn[i].model))),n=VM.map(([i,s],o)=>{const a=o%Uc.length,c=e.floor(i,s);if(c===null)throw new Error("Invalid litter spot "+o);return{position:new H(i,c,s),model:a,userData:{type:Uc[a]},visible:!0}});return{pickups:n,update:KM(r,t.map(i=>i.scene),n)}}function YM(r,e){const t=new kh(r),n=Object.fromEntries(e.map(o=>[o.name,t.clipAction(o)]));let i;function s(o){o!==i&&(i==null||i.fadeOut(.13),i=o,i.reset().fadeIn(.13).play())}return{reset(){t.stopAllAction(),i=null,s(n.Idle)},update(o,a,c=1){n.Walk.timeScale=c,s(a?n.Walk:n.Idle),t.update(o)}}}const Ot={forward:"KeyW",back:"KeyS",left:"KeyA",right:"KeyD",jump:"Space",sprint:"ShiftLeft",sprintRight:"ShiftRight",reset:"KeyR",collect:"KeyC",shop:"KeyB",inventory:"KeyI",mode:"Tab",soil:"KeyP",plant:"KeyS",water:"KeyS",pause:"Escape",perspective:"KeyV"};function qr(r){return r===Ot.sprint||r===Ot.sprintRight?"Shift":r.replace(/^Key/,"")}async function $M(r,e,t){const n=await _a("characters/player"),i=n.scene;r.add(i),i.traverse(d=>{d.isMesh&&(d.castShadow=!0,d.layers.set(2))});const s=YM(i,n.animations),o=new H,a=new H(0,1,0);let c,f;function h(d,p,v,x,b){const g=b||p.has(Ot.sprint)||p.has(Ot.sprintRight)?zr.sprintMultiplier:1;o.set(p.has(Ot.right)-p.has(Ot.left)+x.x,0,p.has(Ot.back)-p.has(Ot.forward)+x.y).clampLength(0,1).applyAxisAngle(a,v);const T=i.position.y-c;if(o.lengthSq())for(const E of["x","z"]){const D=i.position,F=D[E];D[E]+=o[E]*d*zr.speed*g;const O=e.floor(D.x,D.z);O===null||Math.abs(O-c)>zr.maxStep||t(D.x,D.z)?D[E]=F:c=O}o.lengthSq()&&(i.rotation.y=Math.atan2(o.x,o.z));const{gravity:A}=zr;i.position.y=c+Math.max(0,T+f*d-.5*A*d*d),f=i.position.y>c?f-A*d:0,s.update(d,o.lengthSq()&&i.position.y===c,g)}return{tick:h,position:i.position,get floor(){return c},jump(){i.position.y===c&&f===0&&(f=zr.jumpSpeed)},reset(){f=0,c=e.floor(0,6),i.position.set(0,c,6),i.rotation.y=Math.PI,s.reset()},snapshot(){return{position:i.position.toArray(),rotation:i.rotation.y,verticalSpeed:f}},restore(d){i.position.fromArray(d.position),c=e.floor(i.position.x,i.position.z),i.rotation.y=d.rotation,f=d.verticalSpeed}}}function ZM(r,e,t,n,i){const{cameraHeight:s,cameraDistance:o,sensitivity:a,minPitch:c,maxPitch:f}=zr,h=Math.hypot(s,o),d=new H(0,1,0),p=new H;let v,x;function b(g,T){const A=Zt.perspective==="first";v-=g*a,x=Yi.clamp(x+T*a,A?-1.45:c,f)}r.addEventListener("click",async g=>{if(!(i.active||document.pointerLockElement===r||g.pointerType==="touch"||Wn.enabled))try{await r.requestPointerLock()}catch{}}),document.addEventListener("mousemove",g=>{document.pointerLockElement===r&&b(g.movementX,g.movementY)});function _(){if(Zt.perspective==="first"){e.layers.disable(2),e.position.set(t.position.x,t.floor+1.62,t.position.z),e.rotation.set(-(i.active?Math.max(x,.68):x),v,0,"YXZ"),e.updateMatrixWorld();return}e.layers.enable(2),x=Math.max(c,x),p.set(t.position.x,t.floor+1,t.position.z);const g=i.active?Math.max(x,Math.atan2(s,o)):x;e.position.set(0,h*Math.sin(g),h*Math.cos(g)).applyAxisAngle(d,v).add(p),n.adjustCamera(p,e),i.active||(p.y+=.63*(1-Yi.smoothstep(g,.2,.45))*e.position.distanceTo(p)/h),e.lookAt(p),e.updateMatrixWorld()}return{update:_,look:b,get yaw(){return v},reset(){v=0,x=.2},snapshot(){return{yaw:v,pitch:x}},restore(g){v=g.yaw,x=g.pitch}}}function JM(){const r=Array(En.hotbar+En.rows*En.columns).fill(null);let e=0,t=0;const n=new Set;function i(){for(const o of n)o()}function s(){r.fill(null),En.starter.forEach((o,a)=>{r[a]={type:o,count:Xn[o].recyclable?null:En.stack}}),t=En.coins,e=0,i()}return s(),{items:r,reset:s,subscribe(o){n.add(o)},get held(){var o;return(o=r[e])==null?void 0:o.type},get selected(){return e},get coins(){return t},select(o){e=o},swap(o,a){const c=r[a];r[a]=r[o],r[o]=c,e=a,i()},quantity(o){var a;return((a=r.find(c=>(c==null?void 0:c.type)===o))==null?void 0:a.count)||0},buy(o){var f;const a=(f=Xn[o])==null?void 0:f.price;if(a===void 0)return"Unavailable item";if(t<a)return"Not enough coins";const c=r.find(h=>(h==null?void 0:h.type)===o);if(c)c.count++;else{const h=r.indexOf(null);if(h<0)return"Backpack full";r[h]={type:o,count:1}}return t-=a,i(),null},consume(){var o;return(o=r[e])!=null&&o.count?(--r[e].count===0&&(r[e]=null),i(),!0):!1},add(o){var c;const a=r.indexOf(null);return a<0||!((c=Xn[o])!=null&&c.recyclable)?!1:(r[a]={type:o},i(),!0)},recycle(o){var a,c;return(c=Xn[(a=r[o])==null?void 0:a.type])!=null&&c.recyclable?(t+=En.recycleReward,r[o]=null,i(),!0):!1},snapshot(){return{items:r,coins:t,selected:e}},restore(o){r.splice(0,r.length,...o.items),t=o.coins,e=o.selected,i()}}}function QM(r,e,t,n){let i=0;function s(){i=r.filter(a=>!a.visible).length,n.update(i,r.length)}function o(){let a=null,c=ya.pickup;for(const f of r){const h=f.position.distanceTo(e.position);f.visible&&h<c&&(a=f,c=h)}return a}return{nearby:o,get complete(){return i===r.length},collect(){const a=o();!a||!t.add(a.userData.type)||(a.visible=!1,s())},snapshot(){return r.map(a=>a.visible)},restore(a=[]){r.forEach((c,f)=>c.visible=a[f]??!0),s()}}}function Wr(r,e,t,n,i,s){const o=new xn(e,new da({color:t,flatShading:!0}));return o.position.set(n,i,s),o.castShadow=!0,r.add(o),o}function eb(r){const e=new Ri;r.base.add(e),e.position.y=.09;const t=Di[r.seed].seconds/32;Wr(e,new la(.024,.04,t,6),4490048,0,t/2,0);for(const i of[-1,1]){const s=Wr(e,new nu(.23),6665020,i*.15,t*.43,0);s.scale.set(1,.35,.46),s.rotation.z=i*.5}const n=new Ri;n.position.y=t,e.add(n),n.rotation.x=r.seed==="sunflower"?1:.42;for(let i=0;i<8;i++){const s=i*Math.PI/4,o=Wr(n,new tu(.14),Di[r.seed].color,Math.cos(s)*.18,0,Math.sin(s)*.18);o.scale.set(1,.4,.65),o.rotation.y=-s}Wr(n,new ua(.115),r.seed==="daisy"?16760096:6895394,0,.04,0),r.head=n,r.plant=e,n.visible=!1,e.scale.setScalar(.12)}function tb(r,e,t,n,i){return{base:Wr(r,new la(.49,.54,.12,12),mi[e].color,t,n+.06,i),soil:e}}function nb(r,e){r.seed=e,r.duration=jM(e,mi[r.soil]),r.kernel=Wr(r.base,new ua(.09),16768642,0,.095,0)}function ib(r){r.kernel.visible=!1,r.base.material.color.multiplyScalar(.56),r.elapsed=0,eb(r)}function rb(r,e){if(!r.plant||e>0&&r.elapsed>=r.duration)return;r.elapsed=Math.min(r.duration,r.elapsed+e);const t=r.elapsed/r.duration;r.plant.scale.setScalar(.12+.88*t),r.head.visible=t>.65,r.head.scale.setScalar(Math.max(0,(t-.65)/.35))}function sb(r,e){const t=document.createElement("button"),n=document.createElement("button"),i=document.createElement("div");t.id="mode",n.id="plotAction",i.id="guide",document.body.append(t,n,i),t.onclick=r,n.onclick=e;function s(a){document.body.classList.toggle("planting",a),jo(t,a?"explore":"plant",a?"Switch to exploration":"Switch to planting"),n.hidden=!0,i.hidden=!a}function o(a,c,f,h,d,p){let v=Wn.enabled?"Tap the ground to select a plot":"Click the ground to select a plot";if(f&&(v=h?mi[h.soil].name+" · Select seeds":"Select soil in the hotbar",!h&&d&&(v=mi[p.held].name),h&&!h.seed&&d&&(v=mi[h.soil].name+" · "+Di[p.held].name),h!=null&&h.seed)){const D=p.quantity("bucket"),F=h.plant?h.elapsed>=h.duration?"Grown":Math.ceil(h.duration-h.elapsed)+"s left":D?"Needs water ("+D+" left)":"Buy a water bucket at the shop";v=Di[h.seed].name+" · "+mi[h.soil].name+" · "+F}if(i.textContent!==v&&(i.textContent=v),n.hidden=!d,!d)return;const x=c.position.clone().project(a);if(Math.abs(x.x)>1||Math.abs(x.y)>1||Math.abs(x.z)>1){n.hidden=!0;return}n.dataset.label!==d[1]&&(n.dataset.label=d[1],n.innerHTML="<kbd>"+qr(d[0])+"</kbd>"+d[1]);const b=(x.x+1)*innerWidth/2,_=(1-x.y)*innerHeight/2,g=parseFloat(getComputedStyle(t).left),T=b+n.offsetWidth+50+g<innerWidth?b+50:b-n.offsetWidth-50,A=document.querySelector("#bar").getBoundingClientRect().top,E=T<t.offsetWidth+g+12?t.getBoundingClientRect().top:A;n.style.left=Math.max(g,Math.min(T,innerWidth-n.offsetWidth-g))+"px",n.style.top=Math.max(g,Math.min(E-n.offsetHeight-12,_-24))+"px"}return{setMode:s,showSelection:o,hideAction(){n.hidden=!0}}}const Cn=ya.plotSize;function ob(r,e,t,n,i,s,o,a){const c=new Map,f=new Tl;f.layers.enable(1);const h=new xn(new ha(.55,.6,40),new Ai({color:16775830,side:On}));h.rotation.x=-Math.PI/2,r.add(h);const d=sb(()=>x(!p),_);let p=!1,v=null;function x(T){p=T,s.clear(),T&&document.pointerLockElement&&document.exitPointerLock(),d.setMode(T),v=null,h.visible=!1}t.addEventListener("click",T=>{if(!p||i.open)return;f.setFromCamera({x:2*T.clientX/innerWidth-1,y:1-2*T.clientY/innerHeight},e),v=null,h.visible=!1;const A=a.pick(f);if(!A)return;const E=Math.round(A.x/Cn),D=Math.round(A.z/Cn),F=a.floor(E*Cn,D*Cn);F===null||o(E*Cn,D*Cn)||(v=E+","+D,h.position.set(E*Cn,F+.045,D*Cn),h.visible=!0)});function b(){if(!p||!v||i.open)return;const T=c.get(v),A=n.held;if(!T&&mi[A])return[Ot.soil,"Place soil"];if(T&&!T.seed&&Di[A])return[Ot.plant,"Plant seed"];if(T!=null&&T.seed&&!T.plant&&A==="bucket")return[Ot.water,"Shower"]}function _(){b()&&(g(v,n.held,h.position.x,h.position.z),n.consume(),d.hideAction())}function g(T,A,E,D){mi[A]?c.set(T,tb(r,A,E,a.floor(E,D),D)):Di[A]?nb(c.get(T),A):A==="bucket"&&ib(c.get(T))}return{snapshot(){return Array.from(c,([T,{soil:A,seed:E,elapsed:D}])=>({key:T,soil:A,seed:E,elapsed:D}))},restore(T,A=!1){this.reset();for(const{key:E,soil:D,seed:F,elapsed:O}of T){const[z,P]=E.split(",").map(Number);let w=E;if(A)e:for(let J=0;J<=32;J++)for(let ne=-J;ne<=J;ne++)for(let ae=-J;ae<=J;ae++){if(Math.max(Math.abs(ne),Math.abs(ae))!==J)continue;const se=z+ne,Me=P+ae,ie=se+","+Me;if(!(c.has(ie)||o(se*Cn,Me*Cn)||a.floor(se*Cn,Me*Cn)===null)){w=ie;break e}}const[B,X]=w.split(",").map(Number);g(w,D,B*Cn,X*Cn),F&&g(w,F),O!=null&&(g(w,"bucket"),c.get(w).elapsed=O)}this.tick(0)},get active(){return p},handle(T){if(T.code===Ot.mode)return T.preventDefault(),T.repeat||x(!p),!0;if(!p)return!1;if(T.code==="Escape")return x(!1),!0;if(T.code===Ot.back&&T.repeat)return!0;const A=b();return A&&T.code===A[0]?(T.repeat||_(),!0):!1},tick(T){for(const A of c.values())rb(A,T);p&&d.showSelection(e,h,v,c.get(v),b(),n)},reset(){x(!1);for(const{base:T}of c.values())r.remove(T),T.traverse(A=>{var E,D;(E=A.geometry)==null||E.dispose(),(D=A.material)==null||D.dispose()});c.clear()}}}function ab(r,e,t){return{get open(){return r.open},get near(){return Ll.some(([n,i])=>Math.hypot(t.position.x-n,t.position.z-i)<ya.shop)},handle(n,i){return r.open?(n.code===Ot.shop&&!n.repeat&&r.close(),!0):!i||!this.near||n.code!==Ot.shop||n.repeat?!1:(this.openNearby(),!0)},openNearby(){r.open||!this.near||(e.clear(),document.pointerLockElement&&document.exitPointerLock(),r.show())}}}var cb=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};function lb(r){return r&&r.__esModule&&Object.prototype.hasOwnProperty.call(r,"default")?r.default:r}var Yo={exports:{}},ub=Yo.exports,oh;function fb(){return oh||(oh=1,(function(r,e){(function(t,n){r.exports=n()})(ub,(function(){var t=function(l,u){return t=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(m,y){m.__proto__=y}||function(m,y){for(var M in y)Object.prototype.hasOwnProperty.call(y,M)&&(m[M]=y[M])},t(l,u)};function n(l,u){if(typeof u!="function"&&u!==null)throw new TypeError("Class extends value "+String(u)+" is not a constructor or null");t(l,u);function m(){this.constructor=l}l.prototype=u===null?Object.create(u):(m.prototype=u.prototype,new m)}var i=function(){return i=Object.assign||function(u){for(var m,y=1,M=arguments.length;y<M;y++){m=arguments[y];for(var S in m)Object.prototype.hasOwnProperty.call(m,S)&&(u[S]=m[S])}return u},i.apply(this,arguments)};function s(l,u,m){for(var y=0,M=u.length,S;y<M;y++)(S||!(y in u))&&(S||(S=Array.prototype.slice.call(u,0,y)),S[y]=u[y]);return l.concat(S||Array.prototype.slice.call(u))}typeof SuppressedError=="function"&&SuppressedError;var o=typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:cb,a=Object.keys,c=Array.isArray;typeof Promise<"u"&&!o.Promise&&(o.Promise=Promise);function f(l,u){return typeof u!="object"||a(u).forEach(function(m){l[m]=u[m]}),l}var h=Object.getPrototypeOf,d={}.hasOwnProperty;function p(l,u){return d.call(l,u)}function v(l,u){typeof u=="function"&&(u=u(h(l))),(typeof Reflect>"u"?a:Reflect.ownKeys)(u).forEach(function(m){b(l,m,u[m])})}var x=Object.defineProperty;function b(l,u,m,y){x(l,u,f(m&&p(m,"get")&&typeof m.get=="function"?{get:m.get,set:m.set,configurable:!0}:{value:m,configurable:!0,writable:!0},y))}function _(l){return{from:function(u){return l.prototype=Object.create(u.prototype),b(l.prototype,"constructor",l),{extend:v.bind(null,l.prototype)}}}}var g=Object.getOwnPropertyDescriptor;function T(l,u){var m=g(l,u),y;return m||(y=h(l))&&T(y,u)}var A=[].slice;function E(l,u,m){return A.call(l,u,m)}function D(l,u){return u(l)}function F(l){if(!l)throw new Error("Assertion Failed")}function O(l){o.setImmediate?setImmediate(l):setTimeout(l,0)}function z(l,u){return l.reduce(function(m,y,M){var S=u(y,M);return S&&(m[S[0]]=S[1]),m},{})}function P(l,u){if(typeof u=="string"&&p(l,u))return l[u];if(!u)return l;if(typeof u!="string"){for(var m=[],y=0,M=u.length;y<M;++y){var S=P(l,u[y]);m.push(S)}return m}var C=u.indexOf(".");if(C!==-1){var L=l[u.substr(0,C)];return L==null?void 0:P(L,u.substr(C+1))}}function w(l,u,m){if(!(!l||u===void 0)&&!("isFrozen"in Object&&Object.isFrozen(l)))if(typeof u!="string"&&"length"in u){F(typeof m!="string"&&"length"in m);for(var y=0,M=u.length;y<M;++y)w(l,u[y],m[y])}else{var S=u.indexOf(".");if(S!==-1){var C=u.substr(0,S),L=u.substr(S+1);if(L==="")m===void 0?c(l)&&!isNaN(parseInt(C))?l.splice(C,1):delete l[C]:l[C]=m;else{var U=l[C];if(!U||!p(l,C)){if(m===void 0)return;U=l[C]={}}w(U,L,m)}}else m===void 0?c(l)&&!isNaN(parseInt(u))?l.splice(u,1):delete l[u]:l[u]=m}}function B(l,u){typeof u=="string"?w(l,u,void 0):"length"in u&&[].map.call(u,function(m){w(l,m,void 0)})}function X(l){var u={};for(var m in l)p(l,m)&&(u[m]=l[m]);return u}var J=[].concat;function ne(l){return J.apply([],l)}var ae="BigUint64Array,BigInt64Array,Array,Boolean,String,Date,RegExp,Blob,File,FileList,FileSystemFileHandle,FileSystemDirectoryHandle,ArrayBuffer,DataView,Uint8ClampedArray,ImageBitmap,ImageData,Map,Set,CryptoKey".split(",").concat(ne([8,16,32,64].map(function(l){return["Int","Uint","Float"].map(function(u){return u+l+"Array"})}))).filter(function(l){return o[l]}),se=new Set(ae.map(function(l){return o[l]}));function Me(l){var u={};for(var m in l)if(p(l,m)){var y=l[m];u[m]=!y||typeof y!="object"||se.has(y.constructor)?y:Me(y)}return u}var ie=null;function we(l){ie=new WeakMap;var u=Ne(l);return ie=null,u}function Ne(l){if(!l||typeof l!="object")return l;var u=ie.get(l);if(u)return u;if(c(l)){u=[],ie.set(l,u);for(var m=0,y=l.length;m<y;++m)u.push(Ne(l[m]))}else if(se.has(l.constructor))u=l;else{var M=h(l);u=M===Object.prototype?{}:Object.create(M),ie.set(l,u);for(var S in l)p(l,S)&&(u[S]=Ne(l[S]))}return u}var Qe={}.toString;function _t(l){return Qe.call(l).slice(8,-1)}var Lt=typeof Symbol<"u"?Symbol.iterator:"@@iterator",Ht=typeof Lt=="symbol"?function(l){var u;return l!=null&&(u=l[Lt])&&u.apply(l)}:function(){return null};function Mt(l,u){var m=l.indexOf(u);return m>=0&&l.splice(m,1),m>=0}var fe={};function ye(l){var u,m,y,M;if(arguments.length===1){if(c(l))return l.slice();if(this===fe&&typeof l=="string")return[l];if(M=Ht(l)){for(m=[];y=M.next(),!y.done;)m.push(y.value);return m}if(l==null)return[l];if(u=l.length,typeof u=="number"){for(m=new Array(u);u--;)m[u]=l[u];return m}return[l]}for(u=arguments.length,m=new Array(u);u--;)m[u]=arguments[u];return m}var Ve=typeof Symbol<"u"?function(l){return l[Symbol.toStringTag]==="AsyncFunction"}:function(){return!1},lt=["Modify","Bulk","OpenFailed","VersionChange","Schema","Upgrade","InvalidTable","MissingAPI","NoSuchDatabase","InvalidArgument","SubTransaction","Unsupported","Internal","DatabaseClosed","PrematureCommit","ForeignAwait"],Ze=["Unknown","Constraint","Data","TransactionInactive","ReadOnly","Version","NotFound","InvalidState","InvalidAccess","Abort","Timeout","QuotaExceeded","Syntax","DataClone"],bt=lt.concat(Ze),on={VersionChanged:"Database version changed by other database connection",DatabaseClosed:"Database has been closed",Abort:"Transaction aborted",TransactionInactive:"Transaction has already completed or failed",MissingAPI:"IndexedDB API missing. Please visit https://tinyurl.com/y2uuvskb"};function V(l,u){this.name=l,this.message=u}_(V).from(Error).extend({toString:function(){return this.name+": "+this.message}});function kt(l,u){return l+". Errors: "+Object.keys(u).map(function(m){return u[m].toString()}).filter(function(m,y,M){return M.indexOf(m)===y}).join(`
`)}function ut(l,u,m,y){this.failures=u,this.failedKeys=y,this.successCount=m,this.message=kt(l,u)}_(ut).from(V);function nt(l,u){this.name="BulkError",this.failures=Object.keys(u).map(function(m){return u[m]}),this.failuresByPos=u,this.message=kt(l,this.failures)}_(nt).from(V);var Ge=bt.reduce(function(l,u){return l[u]=u+"Error",l},{}),Gt=V,pe=bt.reduce(function(l,u){var m=u+"Error";function y(M,S){this.name=m,M?typeof M=="string"?(this.message="".concat(M).concat(S?`
 `+S:""),this.inner=S||null):typeof M=="object"&&(this.message="".concat(M.name," ").concat(M.message),this.inner=M):(this.message=on[u]||m,this.inner=null)}return _(y).from(Gt),l[u]=y,l},{});pe.Syntax=SyntaxError,pe.Type=TypeError,pe.Range=RangeError;var mt=Ze.reduce(function(l,u){return l[u+"Error"]=pe[u],l},{});function Jt(l,u){if(!l||l instanceof V||l instanceof TypeError||l instanceof SyntaxError||!l.name||!mt[l.name])return l;var m=new mt[l.name](u||l.message,l);return"stack"in l&&b(m,"stack",{get:function(){return this.inner.stack}}),m}var Wt=bt.reduce(function(l,u){return["Syntax","Type","Range"].indexOf(u)===-1&&(l[u+"Error"]=pe[u]),l},{});Wt.ModifyError=ut,Wt.DexieError=V,Wt.BulkError=nt;function N(){}function R(l){return l}function Y(l,u){return l==null||l===R?u:function(m){return u(l(m))}}function le(l,u){return function(){l.apply(this,arguments),u.apply(this,arguments)}}function xe(l,u){return l===N?u:function(){var m=l.apply(this,arguments);m!==void 0&&(arguments[0]=m);var y=this.onsuccess,M=this.onerror;this.onsuccess=null,this.onerror=null;var S=u.apply(this,arguments);return y&&(this.onsuccess=this.onsuccess?le(y,this.onsuccess):y),M&&(this.onerror=this.onerror?le(M,this.onerror):M),S!==void 0?S:m}}function ue(l,u){return l===N?u:function(){l.apply(this,arguments);var m=this.onsuccess,y=this.onerror;this.onsuccess=this.onerror=null,u.apply(this,arguments),m&&(this.onsuccess=this.onsuccess?le(m,this.onsuccess):m),y&&(this.onerror=this.onerror?le(y,this.onerror):y)}}function Je(l,u){return l===N?u:function(){var m=l.apply(this,arguments),y=arguments[0];f(y,m);var M=this.onsuccess,S=this.onerror;this.onsuccess=null,this.onerror=null;var C=u.apply(this,arguments);return M&&(this.onsuccess=this.onsuccess?le(M,this.onsuccess):M),S&&(this.onerror=this.onerror?le(S,this.onerror):S),m===void 0?C===void 0?void 0:C:f(m,C)}}function Ae(l,u){return l===N?u:function(){return u.apply(this,arguments)===!1?!1:l.apply(this,arguments)}}function We(l,u){return l===N?u:function(){var m=l.apply(this,arguments);if(m&&typeof m.then=="function"){for(var y=this,M=arguments.length,S=new Array(M);M--;)S[M]=arguments[M];return m.then(function(){return u.apply(y,S)})}return u.apply(this,arguments)}}var Be=typeof location<"u"&&/^(http|https):\/\/(localhost|127\.0\.0\.1)/.test(location.href);function Se(l,u){Be=l}var Ce={},rt=100,Ke=typeof Promise>"u"?[]:(function(){var l=Promise.resolve();if(typeof crypto>"u"||!crypto.subtle)return[l,h(l),l];var u=crypto.subtle.digest("SHA-512",new Uint8Array([0]));return[u,h(u),l]})(),De=Ke[0],pt=Ke[1],W=Ke[2],Ee=pt&&pt.then,Te=De&&De.constructor,ke=!!W;function be(){queueMicrotask(ba)}var me=function(l,u){Ln.push([l,u]),ot&&(be(),ot=!1)},He=!0,ot=!0,Pt=[],At=[],Dn=R,Qt={id:"global",global:!0,ref:0,unhandleds:[],onunhandled:N,pgp:!1,env:{},finalize:N},je=Qt,Ln=[],jn=0,er=[];function Pe(l){if(typeof this!="object")throw new TypeError("Promises must be constructed via new");this._listeners=[],this._lib=!1;var u=this._PSD=je;if(typeof l!="function"){if(l!==Ce)throw new TypeError("Not a function");this._state=arguments[1],this._value=arguments[2],this._state===!1&&xr(this,this._value);return}this._state=null,this._value=null,++u.ref,tr(this,l)}var Li={get:function(){var l=je,u=it;function m(y,M){var S=this,C=!l.global&&(l!==je||u!==it),L=C&&!Et(),U=new Pe(function(k,K){us(S,new cs(dn(y,l,C,L),dn(M,l,C,L),k,K,l))});return this._consoleTask&&(U._consoleTask=this._consoleTask),U}return m.prototype=Ce,m},set:function(l){b(this,"then",l&&l.prototype===Ce?Li:{get:function(){return l},set:Li.set})}};v(Pe.prototype,{then:Li,_then:function(l,u){us(this,new cs(null,null,l,u,je))},catch:function(l){if(arguments.length===1)return this.then(null,l);var u=arguments[0],m=arguments[1];return typeof u=="function"?this.then(null,function(y){return y instanceof u?m(y):Q(y)}):this.then(null,function(y){return y&&y.name===u?m(y):Q(y)})},finally:function(l){return this.then(function(u){return Pe.resolve(l()).then(function(){return u})},function(u){return Pe.resolve(l()).then(function(){return Q(u)})})},timeout:function(l,u){var m=this;return l<1/0?new Pe(function(y,M){var S=setTimeout(function(){return M(new pe.Timeout(u))},l);m.then(y,M).finally(clearTimeout.bind(null,S))}):this}}),typeof Symbol<"u"&&Symbol.toStringTag&&b(Pe.prototype,Symbol.toStringTag,"Dexie.Promise"),Qt.env=Xt();function cs(l,u,m,y,M){this.onFulfilled=typeof l=="function"?l:null,this.onRejected=typeof u=="function"?u:null,this.resolve=m,this.reject=y,this.psd=M}v(Pe,{all:function(){var l=ye.apply(null,arguments).map(zt);return new Pe(function(u,m){l.length===0&&u([]);var y=l.length;l.forEach(function(M,S){return Pe.resolve(M).then(function(C){l[S]=C,--y||u(l)},m)})})},resolve:function(l){if(l instanceof Pe)return l;if(l&&typeof l.then=="function")return new Pe(function(m,y){l.then(m,y)});var u=new Pe(Ce,!0,l);return u},reject:Q,race:function(){var l=ye.apply(null,arguments).map(zt);return new Pe(function(u,m){l.map(function(y){return Pe.resolve(y).then(u,m)})})},PSD:{get:function(){return je},set:function(l){return je=l}},totalEchoes:{get:function(){return it}},newPSD:Xe,usePSD:yt,scheduler:{get:function(){return me},set:function(l){me=l}},rejectionMapper:{get:function(){return Dn},set:function(l){Dn=l}},follow:function(l,u){return new Pe(function(m,y){return Xe(function(M,S){var C=je;C.unhandleds=[],C.onunhandled=S,C.finalize=le(function(){var L=this;I(function(){L.unhandleds.length===0?M():S(L.unhandleds[0])})},C.finalize),l()},u,m,y)})}}),Te&&(Te.allSettled&&b(Pe,"allSettled",function(){var l=ye.apply(null,arguments).map(zt);return new Pe(function(u){l.length===0&&u([]);var m=l.length,y=new Array(m);l.forEach(function(M,S){return Pe.resolve(M).then(function(C){return y[S]={status:"fulfilled",value:C}},function(C){return y[S]={status:"rejected",reason:C}}).then(function(){return--m||u(y)})})})}),Te.any&&typeof AggregateError<"u"&&b(Pe,"any",function(){var l=ye.apply(null,arguments).map(zt);return new Pe(function(u,m){l.length===0&&m(new AggregateError([]));var y=l.length,M=new Array(y);l.forEach(function(S,C){return Pe.resolve(S).then(function(L){return u(L)},function(L){M[C]=L,--y||m(new AggregateError(M))})})})}),Te.withResolvers&&(Pe.withResolvers=Te.withResolvers));function tr(l,u){try{u(function(m){if(l._state===null){if(m===l)throw new TypeError("A promise cannot be resolved with itself.");var y=l._lib&&Ui();m&&typeof m.then=="function"?tr(l,function(M,S){m instanceof Pe?m._then(M,S):m.then(M,S)}):(l._state=!0,l._value=m,ls(l)),y&&Ni()}},xr.bind(null,l))}catch(m){xr(l,m)}}function xr(l,u){if(At.push(u),l._state===null){var m=l._lib&&Ui();u=Dn(u),l._state=!1,l._value=u,j(l),ls(l),m&&Ni()}}function ls(l){var u=l._listeners;l._listeners=[];for(var m=0,y=u.length;m<y;++m)us(l,u[m]);var M=l._PSD;--M.ref||M.finalize(),jn===0&&(++jn,me(function(){--jn===0&&fs()},[]))}function us(l,u){if(l._state===null){l._listeners.push(u);return}var m=l._state?u.onFulfilled:u.onRejected;if(m===null)return(l._state?u.resolve:u.reject)(l._value);++u.psd.ref,++jn,me(Ma,[m,l,u])}function Ma(l,u,m){try{var y,M=u._value;!u._state&&At.length&&(At=[]),y=Be&&u._consoleTask?u._consoleTask.run(function(){return l(M)}):l(M),!u._state&&At.indexOf(M)===-1&&ee(u),m.resolve(y)}catch(S){m.reject(S)}finally{--jn===0&&fs(),--m.psd.ref||m.psd.finalize()}}function ba(){yt(Qt,function(){Ui()&&Ni()})}function Ui(){var l=He;return He=!1,ot=!1,l}function Ni(){var l,u,m;do for(;Ln.length>0;)for(l=Ln,Ln=[],m=l.length,u=0;u<m;++u){var y=l[u];y[0].apply(null,y[1])}while(Ln.length>0);He=!0,ot=!0}function fs(){var l=Pt;Pt=[],l.forEach(function(y){y._PSD.onunhandled.call(null,y._value,y)});for(var u=er.slice(0),m=u.length;m;)u[--m]()}function I(l){function u(){l(),er.splice(er.indexOf(u),1)}er.push(u),++jn,me(function(){--jn===0&&fs()},[])}function j(l){Pt.some(function(u){return u._value===l._value})||Pt.push(l)}function ee(l){for(var u=Pt.length;u;)if(Pt[--u]._value===l._value){Pt.splice(u,1);return}}function Q(l){return new Pe(Ce,!1,l)}function G(l,u){var m=je;return function(){var y=Ui(),M=je;try{return qe(m,!0),l.apply(this,arguments)}catch(S){u&&u(S)}finally{qe(M,!1),y&&Ni()}}}var ve={awaits:0,echoes:0,id:0},Fe=0,ze=[],Oe=0,it=0,st=0;function Xe(l,u,m,y){var M=je,S=Object.create(M);S.parent=M,S.ref=0,S.global=!1,S.id=++st,Qt.env,S.env=ke?{Promise:Pe,PromiseProp:{value:Pe,configurable:!0,writable:!0},all:Pe.all,race:Pe.race,allSettled:Pe.allSettled,any:Pe.any,resolve:Pe.resolve,reject:Pe.reject}:{},u&&f(S,u),++M.ref,S.finalize=function(){--this.parent.ref||this.parent.finalize()};var C=yt(S,l,m,y);return S.ref===0&&S.finalize(),C}function gt(){return ve.id||(ve.id=++Fe),++ve.awaits,ve.echoes+=rt,ve.id}function Et(){return ve.awaits?(--ve.awaits===0&&(ve.id=0),ve.echoes=ve.awaits*rt,!0):!1}(""+Ee).indexOf("[native code]")===-1&&(gt=Et=N);function zt(l){return ve.echoes&&l&&l.constructor===Te?(gt(),l.then(function(u){return Et(),u},function(u){return Et(),Rt(u)})):l}function Vt(l){++it,(!ve.echoes||--ve.echoes===0)&&(ve.echoes=ve.awaits=ve.id=0),ze.push(je),qe(l,!0)}function Nt(){var l=ze[ze.length-1];ze.pop(),qe(l,!1)}function qe(l,u){var m=je;if((u?ve.echoes&&(!Oe++||l!==je):Oe&&(!--Oe||l!==je))&&queueMicrotask(u?Vt.bind(null,l):Nt),l!==je&&(je=l,m===Qt&&(Qt.env=Xt()),ke)){var y=Qt.env.Promise,M=l.env;(m.global||l.global)&&(Object.defineProperty(o,"Promise",M.PromiseProp),y.all=M.all,y.race=M.race,y.resolve=M.resolve,y.reject=M.reject,M.allSettled&&(y.allSettled=M.allSettled),M.any&&(y.any=M.any))}}function Xt(){var l=o.Promise;return ke?{Promise:l,PromiseProp:Object.getOwnPropertyDescriptor(o,"Promise"),all:l.all,race:l.race,allSettled:l.allSettled,any:l.any,resolve:l.resolve,reject:l.reject}:{}}function yt(l,u,m,y,M){var S=je;try{return qe(l,!0),u(m,y,M)}finally{qe(S,!1)}}function dn(l,u,m,y){return typeof l!="function"?l:function(){var M=je;m&&gt(),qe(u,!0);try{return l.apply(this,arguments)}finally{qe(M,!1),y&&queueMicrotask(Et)}}}function fi(l){Promise===Te&&ve.echoes===0?Oe===0?l():enqueueNativeMicroTask(l):setTimeout(l,0)}var Rt=Pe.reject;function vi(l,u,m,y){if(!l.idbdb||!l._state.openComplete&&!je.letThrough&&!l._vip){if(l._state.openComplete)return Rt(new pe.DatabaseClosed(l._state.dbOpenError));if(!l._state.isBeingOpened){if(!l._state.autoOpen)return Rt(new pe.DatabaseClosed);l.open().catch(N)}return l._state.dbReadyPromise.then(function(){return vi(l,u,m,y)})}else{var M=l._createTransaction(u,m,l._dbSchema);try{M.create(),l._state.PR1398_maxLoop=3}catch(S){return S.name===Ge.InvalidState&&l.isOpen()&&--l._state.PR1398_maxLoop>0?(console.warn("Dexie: Need to reopen db"),l.close({disableAutoOpen:!1}),l.open().then(function(){return vi(l,u,m,y)})):Rt(S)}return M._promise(u,function(S,C){return Xe(function(){return je.trans=M,y(S,C,M)})}).then(function(S){if(u==="readwrite")try{M.idbtrans.commit()}catch{}return u==="readonly"?S:M._completion.then(function(){return S})})}}var Kt="4.4.7",en="￿",pn=-1/0,qt="Invalid key provided. Keys must be of type string, number, Date or Array<string | number | Date>.",ln="String expected.",Mr=1e3,kn="__dbnames",Sa="readonly",Ea="readwrite";function nr(l,u){return l?u?function(){return l.apply(this,arguments)&&u.apply(this,arguments)}:l:u}var lu={type:3,lower:-1/0,lowerOpen:!1,upper:[[]],upperOpen:!1};function Ys(l){return typeof l=="string"&&!/\./.test(l)?function(u){return u[l]===void 0&&l in u&&(u=we(u),delete u[l]),u}:function(u){return u}}function uu(){throw pe.Type("Entity instances must never be new:ed. Instances are generated by the framework bypassing the constructor.")}function Ct(l,u){try{var m=fu(l),y=fu(u);if(m!==y)return m==="Array"?1:y==="Array"?-1:m==="binary"?1:y==="binary"?-1:m==="string"?1:y==="string"?-1:m==="Date"?1:y!=="Date"?NaN:-1;switch(m){case"number":case"Date":case"string":return l>u?1:l<u?-1:0;case"binary":return td(hu(l),hu(u));case"Array":return ed(l,u)}}catch{}return NaN}function ed(l,u){for(var m=l.length,y=u.length,M=m<y?m:y,S=0;S<M;++S){var C=Ct(l[S],u[S]);if(C!==0)return C}return m===y?0:m<y?-1:1}function td(l,u){for(var m=l.length,y=u.length,M=m<y?m:y,S=0;S<M;++S)if(l[S]!==u[S])return l[S]<u[S]?-1:1;return m===y?0:m<y?-1:1}function fu(l){var u=typeof l;if(u!=="object")return u;if(ArrayBuffer.isView(l))return"binary";var m=_t(l);return m==="ArrayBuffer"?"binary":m}function hu(l){return l instanceof Uint8Array?l:ArrayBuffer.isView(l)?new Uint8Array(l.buffer,l.byteOffset,l.byteLength):new Uint8Array(l)}function $s(l,u,m){var y=l.schema.yProps;return y?(u&&m.numFailures>0&&(u=u.filter(function(M,S){return!m.failures[S]})),Promise.all(y.map(function(M){var S=M.updatesTable;return u?l.db.table(S).where("k").anyOf(u).delete():l.db.table(S).clear()})).then(function(){return m})):m}var hs=(function(){function l(u){this["@@propmod"]=u}return l.prototype.execute=function(u){var m,y=this["@@propmod"];if(y.add!==void 0){var M=y.add;if(c(M))return s(s([],c(u)?u:[],!0),M).sort();if(typeof M=="number")return(Number(u)||0)+M;if(typeof M=="bigint")try{return BigInt(u)+M}catch{return BigInt(0)+M}throw new TypeError("Invalid term ".concat(M))}if(y.remove!==void 0){var S=y.remove;if(c(S))return c(u)?u.filter(function(L){return!S.includes(L)}).sort():[];if(typeof S=="number")return Number(u)-S;if(typeof S=="bigint")try{return BigInt(u)-S}catch{return BigInt(0)-S}throw new TypeError("Invalid subtrahend ".concat(S))}var C=(m=y.replacePrefix)===null||m===void 0?void 0:m[0];return C&&typeof u=="string"&&u.startsWith(C)?y.replacePrefix[1]+u.substring(C.length):u},l})();function du(l,u){for(var m=a(u),y=m.length,M=!1,S=0;S<y;++S){var C=m[S],L=u[C],U=P(l,C);L instanceof hs?(w(l,C,L.execute(U)),M=!0):U!==L&&(w(l,C,L),M=!0)}return M}var pu=(function(){function l(){}return l.prototype._trans=function(u,m,y){var M=this._tx||je.trans,S=this.name,C=Be&&typeof console<"u"&&console.createTask&&console.createTask("Dexie: ".concat(u==="readonly"?"read":"write"," ").concat(this.name));function L(K,Z,te){if(!te.schema[S])throw new pe.NotFound("Table "+S+" not part of transaction");return m(te.idbtrans,te)}var U=Ui();try{var k=M&&M.db._novip===this.db._novip?M===je.trans?M._promise(u,L,y):Xe(function(){return M._promise(u,L,y)},{trans:M,transless:je.transless||je}):vi(this.db,u,[this.name],L);return C&&(k._consoleTask=C,k=k.catch(function(K){return console.trace(K),Rt(K)})),k}finally{U&&Ni()}},l.prototype.get=function(u,m){var y=this;return u&&u.constructor===Object?this.where(u).first(m):u==null?Rt(new pe.Type("Invalid argument to Table.get()")):this._trans("readonly",function(M){return y.core.get({trans:M,key:u}).then(function(S){return y.hook.reading.fire(S)})}).then(m)},l.prototype.where=function(u){if(typeof u=="string")return new this.db.WhereClause(this,u);if(c(u))return new this.db.WhereClause(this,"[".concat(u.join("+"),"]"));var m=a(u);if(m.length===1)return this.where(m[0]).equals(u[m[0]]);var y=this.schema.indexes.concat(this.schema.primKey).filter(function(K){if(K.compound&&m.every(function(te){return K.keyPath.indexOf(te)>=0})){for(var Z=0;Z<m.length;++Z)if(m.indexOf(K.keyPath[Z])===-1)return!1;return!0}return!1}).sort(function(K,Z){return K.keyPath.length-Z.keyPath.length})[0];if(y&&this.db._maxKey!==en){var M=y.keyPath.slice(0,m.length);return this.where(M).equals(M.map(function(K){return u[K]}))}!y&&Be&&console.warn("The query ".concat(JSON.stringify(u)," on ").concat(this.name," would benefit from a ")+"compound index [".concat(m.join("+"),"]"));var S=this.schema.idxByName;function C(K,Z){return Ct(K,Z)===0}var L=m.reduce(function(K,Z){var te=K[0],de=K[1],q=S[Z],$=u[Z];return[te||q,te||!q?nr(de,q&&q.multi?function(oe){var re=P(oe,Z);return c(re)&&re.some(function(_e){return C($,_e)})}:function(oe){return C($,P(oe,Z))}):de]},[null,null]),U=L[0],k=L[1];return U?this.where(U.name).equals(u[U.keyPath]).filter(k):y?this.filter(k):this.where(m).equals("")},l.prototype.filter=function(u){return this.toCollection().and(u)},l.prototype.count=function(u){return this.toCollection().count(u)},l.prototype.offset=function(u){return this.toCollection().offset(u)},l.prototype.limit=function(u){return this.toCollection().limit(u)},l.prototype.each=function(u){return this.toCollection().each(u)},l.prototype.toArray=function(u){return this.toCollection().toArray(u)},l.prototype.toCollection=function(){return new this.db.Collection(new this.db.WhereClause(this))},l.prototype.orderBy=function(u){return new this.db.Collection(new this.db.WhereClause(this,c(u)?"[".concat(u.join("+"),"]"):u))},l.prototype.reverse=function(){return this.toCollection().reverse()},l.prototype.mapToClass=function(u){var m=this,y=m.db,M=m.name;this.schema.mappedClass=u,u.prototype instanceof uu&&(u=(function(U){n(k,U);function k(){return U!==null&&U.apply(this,arguments)||this}return Object.defineProperty(k.prototype,"db",{get:function(){return y},enumerable:!1,configurable:!0}),k.prototype.table=function(){return M},k})(u));for(var S=new Set,C=u.prototype;C;C=h(C))Object.getOwnPropertyNames(C).forEach(function(U){return S.add(U)});var L=function(U){if(!U)return U;var k=Object.create(u.prototype);for(var K in U)if(!S.has(K))try{k[K]=U[K]}catch{}return k};return this.schema.readHook&&this.hook.reading.unsubscribe(this.schema.readHook),this.schema.readHook=L,this.hook("reading",L),u},l.prototype.defineClass=function(){function u(m){f(this,m)}return this.mapToClass(u)},l.prototype.add=function(u,m){var y=this,M=this.schema.primKey,S=M.auto,C=M.keyPath,L=u;return C&&S&&(L=Ys(C)(u)),this._trans("readwrite",function(U){return y.core.mutate({trans:U,type:"add",keys:m!=null?[m]:null,values:[L]})}).then(function(U){return U.numFailures?Pe.reject(U.failures[0]):U.lastResult}).then(function(U){if(C)try{w(u,C,U)}catch{}return U})},l.prototype.upsert=function(u,m){var y=this,M=this.schema.primKey.keyPath;return this._trans("readwrite",function(S){return y.core.get({trans:S,key:u}).then(function(C){var L=C??{};return du(L,m),M&&w(L,M,u),y.core.mutate({trans:S,type:"put",values:[L],keys:[u],upsert:!0,updates:{keys:[u],changeSpecs:[m]}}).then(function(U){return U.numFailures?Pe.reject(U.failures[0]):!!C})})})},l.prototype.update=function(u,m){if(typeof u=="object"&&!c(u)){var y=P(u,this.schema.primKey.keyPath);return y===void 0?Rt(new pe.InvalidArgument("Given object does not contain its primary key")):this.where(":id").equals(y).modify(m)}else return this.where(":id").equals(u).modify(m)},l.prototype.put=function(u,m){var y=this,M=this.schema.primKey,S=M.auto,C=M.keyPath,L=u;return C&&S&&(L=Ys(C)(u)),this._trans("readwrite",function(U){return y.core.mutate({trans:U,type:"put",values:[L],keys:m!=null?[m]:null})}).then(function(U){return U.numFailures?Pe.reject(U.failures[0]):U.lastResult}).then(function(U){if(C)try{w(u,C,U)}catch{}return U})},l.prototype.delete=function(u){var m=this;return this._trans("readwrite",function(y){return m.core.mutate({trans:y,type:"delete",keys:[u]}).then(function(M){return $s(m,[u],M)}).then(function(M){return M.numFailures?Pe.reject(M.failures[0]):void 0})})},l.prototype.clear=function(){var u=this;return this._trans("readwrite",function(m){return u.core.mutate({trans:m,type:"deleteRange",range:lu}).then(function(y){return $s(u,null,y)})}).then(function(m){return m.numFailures?Pe.reject(m.failures[0]):void 0})},l.prototype.bulkGet=function(u){var m=this;return this._trans("readonly",function(y){return m.core.getMany({keys:u,trans:y}).then(function(M){return M.map(function(S){return m.hook.reading.fire(S)})})})},l.prototype.bulkAdd=function(u,m,y){var M=this,S=Array.isArray(m)?m:void 0;y=y||(S?void 0:m);var C=y?y.allKeys:void 0;return this._trans("readwrite",function(L){var U=M.schema.primKey,k=U.auto,K=U.keyPath;if(K&&S)throw new pe.InvalidArgument("bulkAdd(): keys argument invalid on tables with inbound keys");if(S&&S.length!==u.length)throw new pe.InvalidArgument("Arguments objects and keys must have the same length");var Z=u.length,te=K&&k?u.map(Ys(K)):u;return M.core.mutate({trans:L,type:"add",keys:S,values:te,wantResults:C}).then(function(de){var q=de.numFailures,$=de.results,oe=de.lastResult,re=de.failures,_e=C?$:oe;if(q===0)return _e;throw new nt("".concat(M.name,".bulkAdd(): ").concat(q," of ").concat(Z," operations failed"),re)})})},l.prototype.bulkPut=function(u,m,y){var M=this,S=Array.isArray(m)?m:void 0;y=y||(S?void 0:m);var C=y?y.allKeys:void 0;return this._trans("readwrite",function(L){var U=M.schema.primKey,k=U.auto,K=U.keyPath;if(K&&S)throw new pe.InvalidArgument("bulkPut(): keys argument invalid on tables with inbound keys");if(S&&S.length!==u.length)throw new pe.InvalidArgument("Arguments objects and keys must have the same length");var Z=u.length,te=K&&k?u.map(Ys(K)):u;return M.core.mutate({trans:L,type:"put",keys:S,values:te,wantResults:C}).then(function(de){var q=de.numFailures,$=de.results,oe=de.lastResult,re=de.failures,_e=C?$:oe;if(q===0)return _e;throw new nt("".concat(M.name,".bulkPut(): ").concat(q," of ").concat(Z," operations failed"),re)})})},l.prototype.bulkUpdate=function(u){var m=this,y=u.map(function(C){return C.key}),M=u.map(function(C){return C.changes}),S=[];return this._trans("readwrite",function(C){var L=m.core;return L.getMany({trans:C,keys:y,cache:"clone"}).then(function(U){var k=L.schema.primaryKey,K=k.outbound,Z=k.extractKey,te=[],de=[];u.forEach(function($,oe){var re=$.key,_e=$.changes,ge=U[oe];if(ge){for(var ce=0,he=Object.keys(_e);ce<he.length;ce++){var Le=he[ce];w(ge,Le,_e[Le])}if(!K&&Ct(Z(ge),re)!==0)throw new pe.Constraint("Cannot update primary key in bulkUpdate()");S.push(oe),te.push(re),de.push(ge)}});var q=te.length;return L.mutate({trans:C,type:"put",keys:te,values:de,updates:{keys:y,changeSpecs:M}}).then(function($){var oe=$.numFailures,re=$.failures;if(oe===0)return q;for(var _e=0,ge=Object.keys(re);_e<ge.length;_e++){var ce=ge[_e],he=S[Number(ce)];if(he!=null){var Le=re[ce];delete re[ce],re[he]=Le}}throw new nt("".concat(m.name,".bulkUpdate(): ").concat(oe," of ").concat(q," operations failed"),re)})})})},l.prototype.bulkDelete=function(u){var m=this,y=u.length;return this._trans("readwrite",function(M){return m.core.mutate({trans:M,type:"delete",keys:u}).then(function(S){return $s(m,u,S)})}).then(function(M){var S=M.numFailures,C=M.lastResult,L=M.failures;if(S===0)return C;throw new nt("".concat(m.name,".bulkDelete(): ").concat(S," of ").concat(y," operations failed"),L)})},l})();function ds(l){var u={},m=function(L,U){if(U){for(var k=arguments.length,K=new Array(k-1);--k;)K[k-1]=arguments[k];return u[L].subscribe.apply(null,K),l}else if(typeof L=="string")return u[L]};m.addEventType=S;for(var y=1,M=arguments.length;y<M;++y)S(arguments[y]);return m;function S(L,U,k){if(typeof L=="object")return C(L);U||(U=Ae),k||(k=N);var K={subscribers:[],fire:k,subscribe:function(Z){K.subscribers.indexOf(Z)===-1&&(K.subscribers.push(Z),K.fire=U(K.fire,Z))},unsubscribe:function(Z){K.subscribers=K.subscribers.filter(function(te){return te!==Z}),K.fire=K.subscribers.reduce(U,k)}};return u[L]=m[L]=K,K}function C(L){a(L).forEach(function(U){var k=L[U];if(c(k))S(U,L[U][0],L[U][1]);else if(k==="asap")var K=S(U,R,function(){for(var te=arguments.length,de=new Array(te);te--;)de[te]=arguments[te];K.subscribers.forEach(function(q){O(function(){q.apply(null,de)})})});else throw new pe.InvalidArgument("Invalid event config")})}}function ps(l,u){return _(u).from({prototype:l}),u}function nd(l){return ps(pu.prototype,function(m,y,M){this.db=l,this._tx=M,this.name=m,this.schema=y,this.hook=l._allTables[m]?l._allTables[m].hook:ds(null,{creating:[xe,N],reading:[Y,R],updating:[Je,N],deleting:[ue,N]})})}function br(l,u){return!(l.filter||l.algorithm||l.or)&&(u?l.justLimit:!l.replayFilter)}function Ta(l,u){l.filter=nr(l.filter,u)}function wa(l,u,m){var y=l.replayFilter;l.replayFilter=y?function(){return nr(y(),u())}:u,l.justLimit=m&&!y}function id(l,u){l.isMatch=nr(l.isMatch,u)}function Zs(l,u){if(l.isPrimKey)return u.primaryKey;var m=u.getIndexByKeyPath(l.index);if(!m)throw new pe.Schema("KeyPath "+l.index+" on object store "+u.name+" is not indexed");return m}function mu(l,u,m){var y=Zs(l,u.schema);return u.openCursor({trans:m,values:!l.keysOnly,reverse:l.dir==="prev",unique:!!l.unique,query:{index:y,range:l.range}})}function Js(l,u,m,y){var M=l.replayFilter?nr(l.filter,l.replayFilter()):l.filter;if(l.or){var S={},C=function(L,U,k){if(!M||M(U,k,function(te){return U.stop(te)},function(te){return U.fail(te)})){var K=U.primaryKey,Z=""+K;Z==="[object ArrayBuffer]"&&(Z=""+new Uint8Array(K)),p(S,Z)||(S[Z]=!0,u(L,U,k))}};return Promise.all([l.or._iterate(C,m),gu(mu(l,y,m),l.algorithm,C,!l.keysOnly&&l.valueMapper)])}else return gu(mu(l,y,m),nr(l.algorithm,M),u,!l.keysOnly&&l.valueMapper)}function gu(l,u,m,y){var M=y?function(C,L,U){return m(y(C),L,U)}:m,S=G(M);return l.then(function(C){if(C)return C.start(function(){var L=function(){return C.continue()};(!u||u(C,function(U){return L=U},function(U){C.stop(U),L=N},function(U){C.fail(U),L=N}))&&S(C.value,C,function(U){return L=U}),L()})})}var rd=(function(){function l(){}return l.prototype._read=function(u,m){var y=this._ctx;return y.error?y.table._trans(null,Rt.bind(null,y.error)):y.table._trans("readonly",u).then(m)},l.prototype._write=function(u){var m=this._ctx;return m.error?m.table._trans(null,Rt.bind(null,m.error)):m.table._trans("readwrite",u,"locked")},l.prototype._addAlgorithm=function(u){var m=this._ctx;m.algorithm=nr(m.algorithm,u)},l.prototype._iterate=function(u,m){return Js(this._ctx,u,m,this._ctx.table.core)},l.prototype.clone=function(u){var m=Object.create(this.constructor.prototype),y=Object.create(this._ctx);return u&&f(y,u),m._ctx=y,m},l.prototype.raw=function(){return this._ctx.valueMapper=null,this},l.prototype.each=function(u){var m=this._ctx;return this._read(function(y){return Js(m,u,y,m.table.core)})},l.prototype.count=function(u){var m=this;return this._read(function(y){var M=m._ctx,S=M.table.core;if(br(M,!0))return S.count({trans:y,query:{index:Zs(M,S.schema),range:M.range}}).then(function(L){return Math.min(L,M.limit)});var C=0;return Js(M,function(){return++C,!1},y,S).then(function(){return C})}).then(u)},l.prototype.sortBy=function(u,m){var y=u.split(".").reverse(),M=y[0],S=y.length-1;function C(k,K){return K?C(k[y[K]],K-1):k[M]}var L=this._ctx.dir==="next"?1:-1;function U(k,K){var Z=C(k,S),te=C(K,S);return Ct(Z,te)*L}return this.toArray(function(k){return k.slice().sort(U)}).then(m)},l.prototype.toArray=function(u){var m=this;return this._read(function(y){var M=m._ctx;if(br(M,!0)&&M.limit>0){var S=M.valueMapper,C=Zs(M,M.table.core.schema);return M.table.core.query({trans:y,limit:M.limit,values:!0,direction:M.dir==="prev"?"prev":void 0,query:{index:C,range:M.range}}).then(function(U){var k=U.result;return S?k.map(S):k})}else{var L=[];return Js(M,function(U){return L.push(U)},y,M.table.core).then(function(){return L})}},u)},l.prototype.offset=function(u){var m=this._ctx;return u<=0?this:(m.offset+=u,br(m)?wa(m,function(){var y=u;return function(M,S){return y===0?!0:y===1?(--y,!1):(S(function(){M.advance(y),y=0}),!1)}}):wa(m,function(){var y=u;return function(){return--y<0}}),this)},l.prototype.limit=function(u){return this._ctx.limit=Math.min(this._ctx.limit,u),wa(this._ctx,function(){var m=u;return function(y,M,S){return--m<=0&&M(S),m>=0}},!0),this},l.prototype.until=function(u,m){return Ta(this._ctx,function(y,M,S){return u(y.value)?(M(S),m):!0}),this},l.prototype.first=function(u){return this.limit(1).toArray(function(m){return m[0]}).then(u)},l.prototype.last=function(u){return this.reverse().first(u)},l.prototype.filter=function(u){return Ta(this._ctx,function(m){return u(m.value)}),id(this._ctx,u),this},l.prototype.and=function(u){return this.filter(u)},l.prototype.or=function(u){return new this.db.WhereClause(this._ctx.table,u,this)},l.prototype.reverse=function(){return this._ctx.dir=this._ctx.dir==="prev"?"next":"prev",this._ondirectionchange&&this._ondirectionchange(this._ctx.dir),this},l.prototype.desc=function(){return this.reverse()},l.prototype.eachKey=function(u){var m=this._ctx;return m.keysOnly=!m.isMatch,this.each(function(y,M){u(M.key,M)})},l.prototype.eachUniqueKey=function(u){return this._ctx.unique="unique",this.eachKey(u)},l.prototype.eachPrimaryKey=function(u){var m=this._ctx;return m.keysOnly=!m.isMatch,this.each(function(y,M){u(M.primaryKey,M)})},l.prototype.keys=function(u){var m=this._ctx;m.keysOnly=!m.isMatch;var y=[];return this.each(function(M,S){y.push(S.key)}).then(function(){return y}).then(u)},l.prototype.primaryKeys=function(u){var m=this._ctx;if(br(m,!0)&&m.limit>0)return this._read(function(M){var S=Zs(m,m.table.core.schema);return m.table.core.query({trans:M,values:!1,limit:m.limit,direction:m.dir==="prev"?"prev":void 0,query:{index:S,range:m.range}})}).then(function(M){var S=M.result;return S}).then(u);m.keysOnly=!m.isMatch;var y=[];return this.each(function(M,S){y.push(S.primaryKey)}).then(function(){return y}).then(u)},l.prototype.uniqueKeys=function(u){return this._ctx.unique="unique",this.keys(u)},l.prototype.firstKey=function(u){return this.limit(1).keys(function(m){return m[0]}).then(u)},l.prototype.lastKey=function(u){return this.reverse().firstKey(u)},l.prototype.distinct=function(){var u=this._ctx,m=u.index&&u.table.schema.idxByName[u.index];if(!m||!m.multi)return this;var y={};return Ta(this._ctx,function(M){var S=M.primaryKey.toString(),C=p(y,S);return y[S]=!0,!C}),this},l.prototype.modify=function(u){var m=this,y=this._ctx;return this._write(function(M){var S;typeof u=="function"?S=u:S=function(re){return du(re,u)};var C=y.table.core,L=C.schema.primaryKey,U=L.outbound,k=L.extractKey,K=200,Z=m.db._options.modifyChunkSize;Z&&(typeof Z=="object"?K=Z[C.name]||Z["*"]||200:K=Z);var te=[],de=0,q=[],$=function(re,_e){var ge=_e.failures,ce=_e.numFailures;de+=re-ce;for(var he=0,Le=a(ge);he<Le.length;he++){var Re=Le[he];te.push(ge[Re])}},oe=u===vu;return m.clone().primaryKeys().then(function(re){var _e=br(y)&&y.limit===1/0&&(typeof u!="function"||oe)&&{index:y.index,range:y.range},ge=function(ce){var he=Math.min(K,re.length-ce),Le=re.slice(ce,ce+he);return(oe?Promise.resolve([]):C.getMany({trans:M,keys:Le,cache:"immutable"})).then(function(Re){var Ie=[],Ye=[],wt=U?[]:null,et=oe?Le:[];if(!oe)for(var $e=0;$e<he;++$e){var at=Re[$e],ft={value:we(at),primKey:re[ce+$e]};S.call(ft,ft.value,ft)!==!1&&(ft.value==null?et.push(re[ce+$e]):!U&&Ct(k(at),k(ft.value))!==0?(et.push(re[ce+$e]),Ie.push(ft.value)):(Ye.push(ft.value),U&&wt.push(re[ce+$e])))}return Promise.resolve(Ie.length>0&&C.mutate({trans:M,type:"add",values:Ie}).then(function(jt){for(var tt in jt.failures)et.splice(parseInt(tt),1);$(Ie.length,jt)})).then(function(){return(Ye.length>0||_e&&typeof u=="object")&&C.mutate({trans:M,type:"put",keys:wt,values:Ye,criteria:_e,changeSpec:typeof u!="function"&&u,isAdditionalChunk:ce>0}).then(function(jt){return $(Ye.length,jt)})}).then(function(){return(et.length>0||_e&&oe)&&C.mutate({trans:M,type:"delete",keys:et,criteria:_e,isAdditionalChunk:ce>0}).then(function(jt){return $s(y.table,et,jt)}).then(function(jt){return $(et.length,jt)})}).then(function(){return re.length>ce+he&&ge(ce+K)})})};return ge(0).then(function(){if(te.length>0)throw new ut("Error modifying one or more objects",te,de,q);return re.length})})})},l.prototype.delete=function(){var u=this._ctx,m=u.range;return br(u)&&!u.table.schema.yProps&&(u.isPrimKey||m.type===3)?this._write(function(y){var M=u.table.core.schema.primaryKey,S=m;return u.table.core.count({trans:y,query:{index:M,range:S}}).then(function(C){return u.table.core.mutate({trans:y,type:"deleteRange",range:S}).then(function(L){var U=L.failures,k=L.numFailures;if(k)throw new ut("Could not delete some values",Object.keys(U).map(function(K){return U[K]}),C-k);return C-k})})}):this.modify(vu)},l})(),vu=function(l,u){return u.value=null};function sd(l){return ps(rd.prototype,function(m,y){this.db=l;var M=lu,S=null;if(y)try{M=y()}catch(k){S=k}var C=m._ctx,L=C.table,U=L.hook.reading.fire;this._ctx={table:L,index:C.index,isPrimKey:!C.index||L.schema.primKey.keyPath&&C.index===L.schema.primKey.name,range:M,keysOnly:!1,dir:"next",unique:"",algorithm:null,filter:null,replayFilter:null,justLimit:!0,isMatch:null,offset:0,limit:1/0,error:S,or:C.or,valueMapper:U!==R?U:null}})}function od(l,u){return l<u?-1:l===u?0:1}function ad(l,u){return l>u?-1:l===u?0:1}function Un(l,u,m){var y=l instanceof yu?new l.Collection(l):l;return y._ctx.error=m?new m(u):new TypeError(u),y}function Sr(l){var u=new l.Collection(l,function(){return _u("")});return u._addAlgorithm(function(){return!1}),u}function cd(l){return l==="next"?function(u){return u.toUpperCase()}:function(u){return u.toLowerCase()}}function ld(l){return l==="next"?function(u){return u.toLowerCase()}:function(u){return u.toUpperCase()}}function ud(l,u,m,y,M,S){for(var C=Math.min(l.length,y.length),L=-1,U=0;U<C;++U){var k=u[U];if(k!==y[U])return M(l[U],m[U])<0?l.substr(0,U)+m[U]+m.substr(U+1):M(l[U],y[U])<0?l.substr(0,U)+y[U]+m.substr(U+1):L>=0?l.substr(0,L)+u[L]+m.substr(L+1):null;M(l[U],k)<0&&(L=U)}return C<y.length&&S==="next"?l+m.substr(l.length):C<l.length&&S==="prev"?l.substr(0,m.length):L<0?null:l.substr(0,L)+y[L]+m.substr(L+1)}function Qs(l,u,m,y){var M,S,C,L,U,k,K,Z=m.length;if(!m.every(function($){return typeof $=="string"}))return Un(l,ln);function te($){M=cd($),S=ld($),C=$==="next"?od:ad;var oe=m.map(function(re){return{lower:S(re),upper:M(re)}}).sort(function(re,_e){return C(re.lower,_e.lower)});L=oe.map(function(re){return re.upper}),U=oe.map(function(re){return re.lower}),k=$,K=$==="next"?"":y}te("next");var de=new l.Collection(l,function(){return Fi(L[0],U[Z-1]+y)});de._ondirectionchange=function($){te($)};var q=0;return de._addAlgorithm(function($,oe,re){var _e=$.key;if(typeof _e!="string")return!1;var ge=S(_e);if(u(ge,U,q))return!0;for(var ce=null,he=q;he<Z;++he){var Le=ud(_e,ge,L[he],U[he],C,k);Le===null&&ce===null?q=he+1:(ce===null||C(ce,Le)>0)&&(ce=Le)}return oe(ce!==null?function(){$.continue(ce+K)}:re),!1}),de}function Fi(l,u,m,y){return{type:2,lower:l,upper:u,lowerOpen:m,upperOpen:y}}function _u(l){return{type:1,lower:l,upper:l}}var yu=(function(){function l(){}return Object.defineProperty(l.prototype,"Collection",{get:function(){return this._ctx.table.db.Collection},enumerable:!1,configurable:!0}),l.prototype.between=function(u,m,y,M){y=y!==!1,M=M===!0;try{return this._cmp(u,m)>0||this._cmp(u,m)===0&&(y||M)&&!(y&&M)?Sr(this):new this.Collection(this,function(){return Fi(u,m,!y,!M)})}catch{return Un(this,qt)}},l.prototype.equals=function(u){return u==null?Un(this,qt):new this.Collection(this,function(){return _u(u)})},l.prototype.above=function(u){return u==null?Un(this,qt):new this.Collection(this,function(){return Fi(u,void 0,!0)})},l.prototype.aboveOrEqual=function(u){return u==null?Un(this,qt):new this.Collection(this,function(){return Fi(u,void 0,!1)})},l.prototype.below=function(u){return u==null?Un(this,qt):new this.Collection(this,function(){return Fi(void 0,u,!1,!0)})},l.prototype.belowOrEqual=function(u){return u==null?Un(this,qt):new this.Collection(this,function(){return Fi(void 0,u)})},l.prototype.startsWith=function(u){return typeof u!="string"?Un(this,ln):this.between(u,u+en,!0,!0)},l.prototype.startsWithIgnoreCase=function(u){return u===""?this.startsWith(u):Qs(this,function(m,y){return m.indexOf(y[0])===0},[u],en)},l.prototype.equalsIgnoreCase=function(u){return Qs(this,function(m,y){return m===y[0]},[u],"")},l.prototype.anyOfIgnoreCase=function(){var u=ye.apply(fe,arguments);return u.length===0?Sr(this):Qs(this,function(m,y){return y.indexOf(m)!==-1},u,"")},l.prototype.startsWithAnyOfIgnoreCase=function(){var u=ye.apply(fe,arguments);return u.length===0?Sr(this):Qs(this,function(m,y){return y.some(function(M){return m.indexOf(M)===0})},u,en)},l.prototype.anyOf=function(){var u=this,m=ye.apply(fe,arguments),y=this._cmp;try{m.sort(y)}catch{return Un(this,qt)}if(m.length===0)return Sr(this);var M=new this.Collection(this,function(){return Fi(m[0],m[m.length-1])});M._ondirectionchange=function(C){y=C==="next"?u._ascending:u._descending,m.sort(y)};var S=0;return M._addAlgorithm(function(C,L,U){for(var k=C.key;y(k,m[S])>0;)if(++S,S===m.length)return L(U),!1;return y(k,m[S])===0?!0:(L(function(){C.continue(m[S])}),!1)}),M},l.prototype.notEqual=function(u){return this.inAnyRange([[pn,u],[u,this.db._maxKey]],{includeLowers:!1,includeUppers:!1})},l.prototype.noneOf=function(){var u=ye.apply(fe,arguments);if(u.length===0)return new this.Collection(this);try{u.sort(this._ascending)}catch{return Un(this,qt)}var m=u.reduce(function(y,M){return y?y.concat([[y[y.length-1][1],M]]):[[pn,M]]},null);return m.push([u[u.length-1],this.db._maxKey]),this.inAnyRange(m,{includeLowers:!1,includeUppers:!1})},l.prototype.inAnyRange=function(u,m){var y=this,M=this._cmp,S=this._ascending,C=this._descending,L=this._min,U=this._max;if(u.length===0)return Sr(this);if(!u.every(function(he){return he[0]!==void 0&&he[1]!==void 0&&S(he[0],he[1])<=0}))return Un(this,"First argument to inAnyRange() must be an Array of two-value Arrays [lower,upper] where upper must not be lower than lower",pe.InvalidArgument);var k=!m||m.includeLowers!==!1,K=m&&m.includeUppers===!0;function Z(he,Le){for(var Re=0,Ie=he.length;Re<Ie;++Re){var Ye=he[Re];if(M(Le[0],Ye[1])<0&&M(Le[1],Ye[0])>0){Ye[0]=L(Ye[0],Le[0]),Ye[1]=U(Ye[1],Le[1]);break}}return Re===Ie&&he.push(Le),he}var te=S;function de(he,Le){return te(he[0],Le[0])}var q;try{q=u.reduce(Z,[]),q.sort(de)}catch{return Un(this,qt)}var $=0,oe=K?function(he){return S(he,q[$][1])>0}:function(he){return S(he,q[$][1])>=0},re=k?function(he){return C(he,q[$][0])>0}:function(he){return C(he,q[$][0])>=0};function _e(he){return!oe(he)&&!re(he)}var ge=oe,ce=new this.Collection(this,function(){return Fi(q[0][0],q[q.length-1][1],!k,!K)});return ce._ondirectionchange=function(he){he==="next"?(ge=oe,te=S):(ge=re,te=C),q.sort(de)},ce._addAlgorithm(function(he,Le,Re){for(var Ie=he.key;ge(Ie);)if(++$,$===q.length)return Le(Re),!1;return _e(Ie)?!0:(y._cmp(Ie,q[$][1])===0||y._cmp(Ie,q[$][0])===0||Le(function(){te===S?he.continue(q[$][0]):he.continue(q[$][1])}),!1)}),ce},l.prototype.startsWithAnyOf=function(){var u=ye.apply(fe,arguments);return u.every(function(m){return typeof m=="string"})?u.length===0?Sr(this):this.inAnyRange(u.map(function(m){return[m,m+en]})):Un(this,"startsWithAnyOf() only works with strings")},l})();function fd(l){return ps(yu.prototype,function(m,y,M){if(this.db=l,this._ctx={table:m,index:y===":id"?null:y,or:M},this._cmp=this._ascending=Ct,this._descending=function(S,C){return Ct(C,S)},this._max=function(S,C){return Ct(S,C)>0?S:C},this._min=function(S,C){return Ct(S,C)<0?S:C},this._IDBKeyRange=l._deps.IDBKeyRange,!this._IDBKeyRange)throw new pe.MissingAPI})}function qn(l){return G(function(u){return ms(u),l(u.target.error),!1})}function ms(l){l.stopPropagation&&l.stopPropagation(),l.preventDefault&&l.preventDefault()}var eo="storagemutated",Aa="x-storagemutated-1",Oi=ds(null,eo),hd=(function(){function l(){}return l.prototype._lock=function(){return F(!je.global),++this._reculock,this._reculock===1&&!je.global&&(je.lockOwnerFor=this),this},l.prototype._unlock=function(){if(F(!je.global),--this._reculock===0)for(je.global||(je.lockOwnerFor=null);this._blockedFuncs.length>0&&!this._locked();){var u=this._blockedFuncs.shift();try{yt(u[1],u[0])}catch{}}return this},l.prototype._locked=function(){return this._reculock&&je.lockOwnerFor!==this},l.prototype.create=function(u){var m=this;if(!this.mode)return this;var y=this.db.idbdb,M=this.db._state.dbOpenError;if(F(!this.idbtrans),!u&&!y)switch(M&&M.name){case"DatabaseClosedError":throw new pe.DatabaseClosed(M);case"MissingAPIError":throw new pe.MissingAPI(M.message,M);default:throw new pe.OpenFailed(M)}if(!this.active)throw new pe.TransactionInactive;return F(this._completion._state===null),u=this.idbtrans=u||(this.db.core?this.db.core.transaction(this.storeNames,this.mode,{durability:this.chromeTransactionDurability}):y.transaction(this.storeNames,this.mode,{durability:this.chromeTransactionDurability})),u.onerror=G(function(S){ms(S),m._reject(u.error)}),u.onabort=G(function(S){ms(S),m.active&&m._reject(new pe.Abort(u.error)),m.active=!1,m.on("abort").fire(S)}),u.oncomplete=G(function(){m.active=!1,m._resolve(),"mutatedParts"in u&&Oi.storagemutated.fire(u.mutatedParts)}),this},l.prototype._promise=function(u,m,y){var M=this;if(u==="readwrite"&&this.mode!=="readwrite")return Rt(new pe.ReadOnly("Transaction is readonly"));if(!this.active)return Rt(new pe.TransactionInactive);if(this._locked())return new Pe(function(C,L){M._blockedFuncs.push([function(){M._promise(u,m,y).then(C,L)},je])});if(y)return Xe(function(){var C=new Pe(function(L,U){M._lock();var k=m(L,U,M);k&&k.then&&k.then(L,U)});return C.finally(function(){return M._unlock()}),C._lib=!0,C});var S=new Pe(function(C,L){var U=m(C,L,M);U&&U.then&&U.then(C,L)});return S._lib=!0,S},l.prototype._root=function(){return this.parent?this.parent._root():this},l.prototype.waitFor=function(u){var m=this._root(),y=Pe.resolve(u);if(m._waitingFor)m._waitingFor=m._waitingFor.then(function(){return y});else{m._waitingFor=y,m._waitingQueue=[];var M=m.idbtrans.objectStore(m.storeNames[0]);(function C(){for(++m._spinCount;m._waitingQueue.length;)m._waitingQueue.shift()();m._waitingFor&&(M.get(-1/0).onsuccess=C)})()}var S=m._waitingFor;return new Pe(function(C,L){y.then(function(U){return m._waitingQueue.push(G(C.bind(null,U)))},function(U){return m._waitingQueue.push(G(L.bind(null,U)))}).finally(function(){m._waitingFor===S&&(m._waitingFor=null)})})},l.prototype.abort=function(){this.active&&(this.active=!1,this.idbtrans&&this.idbtrans.abort(),this._reject(new pe.Abort))},l.prototype.table=function(u){var m=this._memoizedTables||(this._memoizedTables={});if(p(m,u))return m[u];var y=this.schema[u];if(!y)throw new pe.NotFound("Table "+u+" not part of transaction");var M=new this.db.Table(u,y,this);return M.core=this.db.core.table(u),m[u]=M,M},l})();function dd(l){return ps(hd.prototype,function(m,y,M,S,C){var L=this;m!=="readonly"&&y.forEach(function(U){var k,K=(k=M[U])===null||k===void 0?void 0:k.yProps;K&&(y=y.concat(K.map(function(Z){return Z.updatesTable})))}),this.db=l,this.mode=m,this.storeNames=y,this.schema=M,this.chromeTransactionDurability=S,this.idbtrans=null,this.on=ds(this,"complete","error","abort"),this.parent=C||null,this.active=!0,this._reculock=0,this._blockedFuncs=[],this._resolve=null,this._reject=null,this._waitingFor=null,this._waitingQueue=null,this._spinCount=0,this._completion=new Pe(function(U,k){L._resolve=U,L._reject=k}),this._completion.then(function(){L.active=!1,L.on.complete.fire()},function(U){var k=L.active;return L.active=!1,L.on.error.fire(U),L.parent?L.parent._reject(U):k&&L.idbtrans&&L.idbtrans.abort(),Rt(U)})})}function Ra(l,u,m,y,M,S,C,L){return{name:l,keyPath:u,unique:m,multi:y,auto:M,compound:S,src:(m&&!C?"&":"")+(y?"*":"")+(M?"++":"")+xu(u),type:L}}function xu(l){return typeof l=="string"?l:l?"["+[].join.call(l,"+")+"]":""}function Ca(l,u,m){return{name:l,primKey:u,indexes:m,mappedClass:null,idxByName:z(m,function(y){return[y.name,y]})}}function pd(l){return l.length===1?l[0]:l}var gs=function(l){try{return l.only([[]]),gs=function(){return[[]]},[[]]}catch{return gs=function(){return en},en}};function Pa(l){return l==null?function(){}:typeof l=="string"?md(l):function(u){return P(u,l)}}function md(l){var u=l.split(".");return u.length===1?function(m){return m[l]}:function(m){return P(m,l)}}function Mu(l){return[].slice.call(l)}var gd=0;function vs(l){return l==null?":id":typeof l=="string"?l:"[".concat(l.join("+"),"]")}function vd(l,u,m){function y(te,de){var q=Mu(te.objectStoreNames),$=q.length>0?de.objectStore(q[0]):{};return{schema:{name:te.name,tables:q.map(function(oe){return de.objectStore(oe)}).map(function(oe){var re=oe.keyPath,_e=oe.autoIncrement,ge=c(re),ce=re==null,he={},Le={name:oe.name,primaryKey:{name:null,isPrimaryKey:!0,outbound:ce,compound:ge,keyPath:re,autoIncrement:_e,unique:!0,extractKey:Pa(re)},indexes:Mu(oe.indexNames).map(function(Re){return oe.index(Re)}).map(function(Re){var Ie=Re.name,Ye=Re.unique,wt=Re.multiEntry,et=Re.keyPath,$e=c(et),at={name:Ie,compound:$e,keyPath:et,unique:Ye,multiEntry:wt,extractKey:Pa(et)};return he[vs(et)]=at,at}),getIndexByKeyPath:function(Re){return he[vs(Re)]}};return he[":id"]=Le.primaryKey,re!=null&&(he[vs(re)]=Le.primaryKey),Le})},hasGetAll:q.length>0&&"getAll"in $&&!(typeof navigator<"u"&&/Safari/.test(navigator.userAgent)&&!/(Chrome\/|Edge\/)/.test(navigator.userAgent)&&[].concat(navigator.userAgent.match(/Safari\/(\d*)/))[1]<604),hasIdb3Features:"getAllRecords"in $}}function M(te){if(te.type===3)return null;if(te.type===4)throw new Error("Cannot convert never type to IDBKeyRange");var de=te.lower,q=te.upper,$=te.lowerOpen,oe=te.upperOpen,re=de===void 0?q===void 0?null:u.upperBound(q,!!oe):q===void 0?u.lowerBound(de,!!$):u.bound(de,q,!!$,!!oe);return re}function S(te){var de=te.name;function q(re){var _e=re.trans,ge=re.type,ce=re.keys,he=re.values,Le=re.range;return new Promise(function(Re,Ie){Re=G(Re);var Ye=_e.objectStore(de),wt=Ye.keyPath==null,et=ge==="put"||ge==="add";if(!et&&ge!=="delete"&&ge!=="deleteRange")throw new Error("Invalid operation type: "+ge);var $e=(ce||he||{length:1}).length;if(ce&&he&&ce.length!==he.length)throw new Error("Given keys array must have same length as given values array.");if($e===0)return Re({numFailures:0,failures:{},results:[],lastResult:void 0});var at,ft=[],jt=[],tt=0,nn=function(un){++tt,ms(un)};if(ge==="deleteRange"){if(Le.type===4)return Re({numFailures:tt,failures:jt,results:[],lastResult:void 0});Le.type===3?ft.push(at=Ye.clear()):ft.push(at=Ye.delete(M(Le)))}else{var zn=et?wt?[he,ce]:[he,null]:[ce,null],Mn=zn[0],sr=zn[1];if(et)for(var gn=0;gn<$e;++gn)ft.push(at=sr&&sr[gn]!==void 0?Ye[ge](Mn[gn],sr[gn]):Ye[ge](Mn[gn])),at.onerror=nn;else for(var gn=0;gn<$e;++gn)ft.push(at=Ye[ge](Mn[gn])),at.onerror=nn}var Vn=function(un){var or=un.target.result;ft.forEach(function(Yn,ho){return Yn.error!=null&&(jt[ho]=Yn.error)}),Re({numFailures:tt,failures:jt,results:ge==="delete"?ce:ft.map(function(Yn){return Yn.result}),lastResult:or})};at.onerror=function(un){nn(un),Vn(un)},at.onsuccess=Vn})}function $(re){var _e=re.trans,ge=re.values,ce=re.query,he=re.reverse,Le=re.unique;return new Promise(function(Re,Ie){Re=G(Re);var Ye=ce.index,wt=ce.range,et=_e.objectStore(de),$e=Ye.isPrimaryKey?et:et.index(Ye.name),at=he?Le?"prevunique":"prev":Le?"nextunique":"next",ft=ge||!("openKeyCursor"in $e)?$e.openCursor(M(wt),at):$e.openKeyCursor(M(wt),at);ft.onerror=qn(Ie),ft.onsuccess=G(function(jt){var tt=ft.result;if(!tt){Re(null);return}tt.___id=++gd,tt.done=!1;var nn=tt.continue.bind(tt),zn=tt.continuePrimaryKey;zn&&(zn=zn.bind(tt));var Mn=tt.advance.bind(tt),sr=function(){throw new Error("Cursor not started")},gn=function(){throw new Error("Cursor not stopped")};tt.trans=_e,tt.stop=tt.continue=tt.continuePrimaryKey=tt.advance=sr,tt.fail=G(Ie),tt.next=function(){var Vn=this,un=1;return this.start(function(){return un--?Vn.continue():Vn.stop()}).then(function(){return Vn})},tt.start=function(Vn){var un=new Promise(function(Yn,ho){Yn=G(Yn),ft.onerror=qn(ho),tt.fail=ho,tt.stop=function(sp){tt.stop=tt.continue=tt.continuePrimaryKey=tt.advance=gn,Yn(sp)}}),or=function(){if(ft.result)try{Vn()}catch(Yn){tt.fail(Yn)}else tt.done=!0,tt.start=function(){throw new Error("Cursor behind last entry")},tt.stop()};return ft.onsuccess=G(function(Yn){ft.onsuccess=or,or()}),tt.continue=nn,tt.continuePrimaryKey=zn,tt.advance=Mn,or(),un},Re(tt)},Ie)})}function oe(re,_e){return function(ge){return new Promise(function(ce,he){var Le;ce=G(ce);var Re=ge.trans,Ie=ge.values,Ye=ge.limit,wt=ge.query,et=(Le=ge.direction)!==null&&Le!==void 0?Le:"next",$e=Ye===1/0?void 0:Ye,at=wt.index,ft=wt.range,jt=Re.objectStore(de),tt=at.isPrimaryKey?jt:jt.index(at.name),nn=M(ft);if(Ye===0)return ce({result:[]});if(_e){var zn={query:nn,count:$e,direction:et},Mn=Ie?tt.getAll(zn):tt.getAllKeys(zn);Mn.onsuccess=function(un){return ce({result:un.target.result})},Mn.onerror=qn(he)}else if(re&&et==="next"){var Mn=Ie?tt.getAll(nn,$e):tt.getAllKeys(nn,$e);Mn.onsuccess=function(or){return ce({result:or.target.result})},Mn.onerror=qn(he)}else{var sr=0,gn=Ie||!("openKeyCursor"in tt)?tt.openCursor(nn,et):tt.openKeyCursor(nn,et),Vn=[];gn.onsuccess=function(){var un=gn.result;if(!un)return ce({result:Vn});if(Vn.push(Ie?un.value:un.primaryKey),++sr===Ye)return ce({result:Vn});un.continue()},gn.onerror=qn(he)}})}}return{name:de,schema:te,mutate:q,getMany:function(re){var _e=re.trans,ge=re.keys;return new Promise(function(ce,he){ce=G(ce);for(var Le=_e.objectStore(de),Re=ge.length,Ie=new Array(Re),Ye=0,wt=0,et,$e=function(tt){var nn=tt.target;(Ie[nn._pos]=nn.result)!=null,++wt===Ye&&ce(Ie)},at=qn(he),ft=0;ft<Re;++ft){var jt=ge[ft];jt!=null&&(et=Le.get(ge[ft]),et._pos=ft,et.onsuccess=$e,et.onerror=at,++Ye)}Ye===0&&ce(Ie)})},get:function(re){var _e=re.trans,ge=re.key;return new Promise(function(ce,he){ce=G(ce);var Le=_e.objectStore(de),Re=Le.get(ge);Re.onsuccess=function(Ie){return ce(Ie.target.result)},Re.onerror=qn(he)})},query:oe(U,k),openCursor:$,count:function(re){var _e=re.query,ge=re.trans,ce=_e.index,he=_e.range;return new Promise(function(Le,Re){var Ie=ge.objectStore(de),Ye=ce.isPrimaryKey?Ie:Ie.index(ce.name),wt=M(he),et=wt?Ye.count(wt):Ye.count();et.onsuccess=G(function($e){return Le($e.target.result)}),et.onerror=qn(Re)})}}}var C=y(l,m),L=C.schema,U=C.hasGetAll,k=C.hasIdb3Features,K=L.tables.map(function(te){return S(te)}),Z={};return K.forEach(function(te){return Z[te.name]=te}),{stack:"dbcore",transaction:l.transaction.bind(l),table:function(te){var de=Z[te];if(!de)throw new Error("Table '".concat(te,"' not found"));return Z[te]},MIN_KEY:-1/0,MAX_KEY:gs(u),schema:L}}function _d(l,u){return u.reduce(function(m,y){var M=y.create;return i(i({},m),M(m))},l)}function yd(l,u,m,y){var M=m.IDBKeyRange;m.indexedDB;var S=_d(vd(u,M,y),l.dbcore);return{dbcore:S}}function to(l,u){var m=u.db,y=yd(l._middlewares,m,l._deps,u);l.core=y.dbcore,l.tables.forEach(function(M){var S=M.name;l.core.schema.tables.some(function(C){return C.name===S})&&(M.core=l.core.table(S),l[S]instanceof l.Table&&(l[S].core=M.core))})}function no(l,u,m,y){m.forEach(function(M){var S=y[M];u.forEach(function(C){var L=T(C,M);(!L||"value"in L&&L.value===void 0)&&(C===l.Transaction.prototype||C instanceof l.Transaction?b(C,M,{get:function(){return this.table(M)},set:function(U){x(this,M,{value:U,writable:!0,configurable:!0,enumerable:!0})}}):C[M]=new l.Table(M,S))})})}function Ia(l,u){u.forEach(function(m){for(var y in m)m[y]instanceof l.Table&&delete m[y]})}function xd(l,u){return l._cfg.version-u._cfg.version}function Md(l,u,m,y){var M=l._dbSchema;m.objectStoreNames.contains("$meta")&&!M.$meta&&(M.$meta=Ca("$meta",Su("")[0],[]),l._storeNames.push("$meta"));var S=l._createTransaction("readwrite",l._storeNames,M);S.create(m),S._completion.catch(y);var C=S._reject.bind(S),L=je.transless||je;Xe(function(){if(je.trans=S,je.transless=L,u===0)a(M).forEach(function(U){La(m,U,M[U].primKey,M[U].indexes)}),to(l,m),Pe.follow(function(){return l.on.populate.fire(S)}).catch(C);else return to(l,m),Sd(l,S,u).then(function(U){return Ed(l,U,S,m)}).catch(C)})}function bd(l,u){bu(l._dbSchema,u),u.db.version%10===0&&!u.objectStoreNames.contains("$meta")&&u.db.createObjectStore("$meta").add(Math.ceil(u.db.version/10-1),"version");var m=ro(l,l.idbdb,u);so(l,l._dbSchema,u);for(var y=Da(m,l._dbSchema),M=function(k){if(k.change.length||k.recreate)return console.warn("Unable to patch indexes of table ".concat(k.name," because it has changes on the type of index or primary key.")),{value:void 0};var K=u.objectStore(k.name);k.add.forEach(function(Z){Be&&console.debug("Dexie upgrade patch: Creating missing index ".concat(k.name,".").concat(Z.src)),io(K,Z)})},S=0,C=y.change;S<C.length;S++){var L=C[S],U=M(L);if(typeof U=="object")return U.value}}function Sd(l,u,m){return u.storeNames.includes("$meta")?u.table("$meta").get("version").then(function(y){return y??m}):Pe.resolve(m)}function Ed(l,u,m,y){var M=[],S=l._versions,C=l._dbSchema=ro(l,l.idbdb,y),L=S.filter(function(k){return k._cfg.version>=u});if(L.length===0)return Pe.resolve();L.forEach(function(k){M.push(function(){var K=C,Z=k._cfg.dbschema;so(l,K,y),so(l,Z,y),C=l._dbSchema=Z;var te=Da(K,Z);te.add.forEach(function(_e){La(y,_e[0],_e[1].primKey,_e[1].indexes)}),te.change.forEach(function(_e){if(_e.recreate)throw new pe.Upgrade("Not yet support for changing primary key");var ge=y.objectStore(_e.name);_e.add.forEach(function(ce){return io(ge,ce)}),_e.change.forEach(function(ce){ge.deleteIndex(ce.name),io(ge,ce)}),_e.del.forEach(function(ce){return ge.deleteIndex(ce)})});var de=k._cfg.contentUpgrade;if(de&&k._cfg.version>u){to(l,y),m._memoizedTables={};var q=X(Z);te.del.forEach(function(_e){q[_e]=K[_e]}),Ia(l,[l.Transaction.prototype]),no(l,[l.Transaction.prototype],a(q),q),m.schema=q;var $=Ve(de);$&&gt();var oe,re=Pe.follow(function(){if(oe=de(m),oe&&$){var _e=Et.bind(null,null);oe.then(_e,_e)}});return oe&&typeof oe.then=="function"?Pe.resolve(oe):re.then(function(){return oe})}}),M.push(function(K){var Z=k._cfg.dbschema;Td(Z,K),Ia(l,[l.Transaction.prototype]),no(l,[l.Transaction.prototype],l._storeNames,l._dbSchema),m.schema=l._dbSchema}),M.push(function(K){l.idbdb.objectStoreNames.contains("$meta")&&(Math.ceil(l.idbdb.version/10)===k._cfg.version?(l.idbdb.deleteObjectStore("$meta"),delete l._dbSchema.$meta,l._storeNames=l._storeNames.filter(function(Z){return Z!=="$meta"})):K.objectStore("$meta").put(k._cfg.version,"version"))})});function U(){return M.length?Pe.resolve(M.shift()(m.idbtrans)).then(U):Pe.resolve()}return U().then(function(){bu(C,y)})}function Da(l,u){var m={del:[],add:[],change:[]},y;for(y in l)u[y]||m.del.push(y);for(y in u){var M=l[y],S=u[y];if(!M)m.add.push([y,S]);else{var C={name:y,def:S,recreate:!1,del:[],add:[],change:[]};if(""+(M.primKey.keyPath||"")!=""+(S.primKey.keyPath||"")||M.primKey.auto!==S.primKey.auto)C.recreate=!0,m.change.push(C);else{var L=M.idxByName,U=S.idxByName,k=void 0;for(k in L)U[k]||C.del.push(k);for(k in U){var K=L[k],Z=U[k];K?K.src!==Z.src&&C.change.push(Z):C.add.push(Z)}(C.del.length>0||C.add.length>0||C.change.length>0)&&m.change.push(C)}}}return m}function La(l,u,m,y){var M=l.db.createObjectStore(u,m.keyPath?{keyPath:m.keyPath,autoIncrement:m.auto}:{autoIncrement:m.auto});return y.forEach(function(S){return io(M,S)}),M}function bu(l,u){a(l).forEach(function(m){u.db.objectStoreNames.contains(m)||(Be&&console.debug("Dexie: Creating missing table",m),La(u,m,l[m].primKey,l[m].indexes))})}function Td(l,u){[].slice.call(u.db.objectStoreNames).forEach(function(m){return l[m]==null&&u.db.deleteObjectStore(m)})}function io(l,u){l.createIndex(u.name,u.keyPath,{unique:u.unique,multiEntry:u.multi})}function ro(l,u,m){var y={},M=E(u.objectStoreNames,0);return M.forEach(function(S){for(var C=m.objectStore(S),L=C.keyPath,U=Ra(xu(L),L||"",!0,!1,!!C.autoIncrement,L&&typeof L!="string",!0),k=[],K=0;K<C.indexNames.length;++K){var Z=C.index(C.indexNames[K]);L=Z.keyPath;var te=Ra(Z.name,L,!!Z.unique,!!Z.multiEntry,!1,L&&typeof L!="string",!1);k.push(te)}y[S]=Ca(S,U,k)}),y}function wd(l,u,m){l.verno=u.version/10;var y=l._dbSchema=ro(l,u,m);l._storeNames=E(u.objectStoreNames,0),no(l,[l._allTables],a(y),y)}function Ad(l,u){var m=ro(l,l.idbdb,u),y=Da(m,l._dbSchema);return!(y.add.length||y.change.some(function(M){return M.add.length||M.change.length}))}function so(l,u,m){for(var y=m.db.objectStoreNames,M=0;M<y.length;++M){var S=y[M],C=m.objectStore(S);l._hasGetAll="getAll"in C;for(var L=0;L<C.indexNames.length;++L){var U=C.indexNames[L],k=C.index(U).keyPath,K=typeof k=="string"?k:"["+E(k).join("+")+"]";if(u[S]){var Z=u[S].idxByName[K];Z&&(Z.name=U,delete u[S].idxByName[K],u[S].idxByName[U]=Z)}}}typeof navigator<"u"&&/Safari/.test(navigator.userAgent)&&!/(Chrome\/|Edge\/)/.test(navigator.userAgent)&&o.WorkerGlobalScope&&o instanceof o.WorkerGlobalScope&&[].concat(navigator.userAgent.match(/Safari\/(\d*)/))[1]<604&&(l._hasGetAll=!1)}function Su(l){return l.split(",").map(function(u,m){var y,M=u.split(":"),S=(y=M[1])===null||y===void 0?void 0:y.trim();u=M[0].trim();var C=u.replace(/([&*]|\+\+)/g,""),L=/^\[/.test(C)?C.match(/^\[(.*)\]$/)[1].split("+"):C;return Ra(C,L||null,/\&/.test(u),/\*/.test(u),/\+\+/.test(u),c(L),m===0,S)})}var Rd=(function(){function l(){}return l.prototype._createTableSchema=function(u,m,y){return Ca(u,m,y)},l.prototype._parseIndexSyntax=function(u){return Su(u)},l.prototype._parseStoresSpec=function(u,m){var y=this;a(u).forEach(function(M){if(u[M]!==null){var S=y._parseIndexSyntax(u[M]),C=S.shift();if(!C)throw new pe.Schema("Invalid schema for table "+M+": "+u[M]);if(C.unique=!0,C.multi)throw new pe.Schema("Primary key cannot be multiEntry*");S.forEach(function(U){if(U.auto)throw new pe.Schema("Only primary key can be marked as autoIncrement (++)");if(!U.keyPath)throw new pe.Schema("Index must have a name and cannot be an empty string")});var L=y._createTableSchema(M,C,S);m[M]=L}})},l.prototype.stores=function(u){var m=this.db;this._cfg.storesSource=this._cfg.storesSource?f(this._cfg.storesSource,u):u;var y=m._versions,M={},S={};return y.forEach(function(C){f(M,C._cfg.storesSource),S=C._cfg.dbschema={},C._parseStoresSpec(M,S)}),m._dbSchema=S,Ia(m,[m._allTables,m,m.Transaction.prototype]),no(m,[m._allTables,m,m.Transaction.prototype,this._cfg.tables],a(S),S),m._storeNames=a(S),this},l.prototype.upgrade=function(u){return this._cfg.contentUpgrade=We(this._cfg.contentUpgrade||N,u),this},l})();function Cd(l){return ps(Rd.prototype,function(m){this.db=l,this._cfg={version:m,storesSource:null,dbschema:{},tables:{},contentUpgrade:null}})}var _s=Pd();function Pd(){if(typeof FinalizationRegistry<"u"&&typeof WeakRef<"u"){var l=new Set,u=new FinalizationRegistry(function(C){l.delete(C)}),m=function(){return Array.from(l).map(function(C){return C.deref()}).filter(function(C){return C!==void 0})},y=function(C){var L=new WeakRef(C._novip);if(l.add(L),u.register(C._novip,L,L),l.size>C._options.maxConnections){var U=l.values().next().value;l.delete(U),u.unregister(U)}},M=function(C){if(C)for(var L=l.values(),U=L.next();!U.done;){var k=U.value;if(k.deref()===C._novip){l.delete(k),u.unregister(k);return}U=L.next()}};return{toArray:m,add:y,remove:M}}else{var S=[],m=function(){return S},y=function(k){S.push(k._novip)},M=function(k){if(k){var K=S.indexOf(k._novip);K!==-1&&S.splice(K,1)}};return{toArray:m,add:y,remove:M}}}function Ua(l,u){var m=l._dbNamesDB;return m||(m=l._dbNamesDB=new _i(kn,{addons:[],indexedDB:l,IDBKeyRange:u}),m.version(1).stores({dbnames:"name"})),m.table("dbnames")}function Na(l){return l&&typeof l.databases=="function"}function Id(l){var u=l.indexedDB,m=l.IDBKeyRange;return Na(u)?Promise.resolve(u.databases()).then(function(y){return y.map(function(M){return M.name}).filter(function(M){return M!==kn})}):Ua(u,m).toCollection().primaryKeys()}function Dd(l,u){var m=l.indexedDB,y=l.IDBKeyRange;!Na(m)&&u!==kn&&Ua(m,y).put({name:u}).catch(N)}function Ld(l,u){var m=l.indexedDB,y=l.IDBKeyRange;!Na(m)&&u!==kn&&Ua(m,y).delete(u).catch(N)}function Fa(l){return Xe(function(){return je.letThrough=!0,l()})}function Ud(){var l=!navigator.userAgentData&&/Safari\//.test(navigator.userAgent)&&!/Chrom(e|ium)\//.test(navigator.userAgent);if(!l||!indexedDB.databases)return Promise.resolve();var u;return new Promise(function(m){var y=function(){return indexedDB.databases().finally(m)};u=setInterval(y,100),y()}).finally(function(){return clearInterval(u)})}var Oa;function Ba(l){return!("from"in l)}var mn=function(l,u){if(this)f(this,arguments.length?{d:1,from:l,to:arguments.length>1?u:l}:{d:0});else{var m=new mn;return l&&"d"in l&&f(m,l),m}};v(mn.prototype,(Oa={add:function(l){return xs(this,l),this},addKey:function(l){return ys(this,l,l),this},addKeys:function(l){var u=this;return l.forEach(function(m){return ys(u,m,m)}),this},hasKey:function(l){var u=oo(this).next(l).value;return u&&Ct(u.from,l)<=0&&Ct(u.to,l)>=0}},Oa[Lt]=function(){return oo(this)},Oa));function ys(l,u,m){var y=Ct(u,m);if(!isNaN(y)){if(y>0)throw RangeError();if(Ba(l))return f(l,{from:u,to:m,d:1});var M=l.l,S=l.r;if(Ct(m,l.from)<0)return M?ys(M,u,m):l.l={from:u,to:m,d:1,l:null,r:null},Tu(l);if(Ct(u,l.to)>0)return S?ys(S,u,m):l.r={from:u,to:m,d:1,l:null,r:null},Tu(l);Ct(u,l.from)<0&&(l.from=u,l.l=null,l.d=S?S.d+1:1),Ct(m,l.to)>0&&(l.to=m,l.r=null,l.d=l.l?l.l.d+1:1);var C=!l.r;M&&!l.l&&xs(l,M),S&&C&&xs(l,S)}}function xs(l,u){function m(y,M){var S=M.from,C=M.to,L=M.l,U=M.r;ys(y,S,C),L&&m(y,L),U&&m(y,U)}Ba(u)||m(l,u)}function Eu(l,u){var m=oo(u),y=m.next();if(y.done)return!1;for(var M=y.value,S=oo(l),C=S.next(M.from),L=C.value;!y.done&&!C.done;){if(Ct(L.from,M.to)<=0&&Ct(L.to,M.from)>=0)return!0;Ct(M.from,L.from)<0?M=(y=m.next(L.from)).value:L=(C=S.next(M.from)).value}return!1}function oo(l){var u=Ba(l)?null:{s:0,n:l};return{next:function(m){for(var y=arguments.length>0;u;)switch(u.s){case 0:if(u.s=1,y)for(;u.n.l&&Ct(m,u.n.from)<0;)u={up:u,n:u.n.l,s:1};else for(;u.n.l;)u={up:u,n:u.n.l,s:1};case 1:if(u.s=2,!y||Ct(m,u.n.to)<=0)return{value:u.n,done:!1};case 2:if(u.n.r){u.s=3,u={up:u,n:u.n.r,s:0};continue}case 3:u=u.up}return{done:!0}}}}function Tu(l){var u,m,y=(((u=l.r)===null||u===void 0?void 0:u.d)||0)-(((m=l.l)===null||m===void 0?void 0:m.d)||0),M=y>1?"r":y<-1?"l":"";if(M){var S=M==="r"?"l":"r",C=i({},l),L=l[M];l.from=L.from,l.to=L.to,l[M]=L[M],C[M]=L[S],l[S]=C,C.d=wu(C)}l.d=wu(l)}function wu(l){var u=l.r,m=l.l;return(u?m?Math.max(u.d,m.d):u.d:m?m.d:0)+1}function ao(l,u){return a(u).forEach(function(m){l[m]?xs(l[m],u[m]):l[m]=Me(u[m])}),l}function ka(l,u){return l.all||u.all||Object.keys(l).some(function(m){return u[m]&&Eu(u[m],l[m])})}var ir={},za={},Va=!1;function co(l,u){ao(za,l),Va||(Va=!0,setTimeout(function(){Va=!1;var m=za;za={},Ha(m,!1)},0))}function Ha(l,u){u===void 0&&(u=!1);var m=new Set;if(l.all)for(var y=0,M=Object.values(ir);y<M.length;y++){var S=M[y];Au(S,l,m,u)}else for(var C in l){var L=/^idb\:\/\/(.*)\/(.*)\//.exec(C);if(L){var U=L[1],k=L[2],S=ir["idb://".concat(U,"/").concat(k)];S&&Au(S,l,m,u)}}m.forEach(function(K){return K()})}function Au(l,u,m,y){for(var M=[],S=0,C=Object.entries(l.queries.query);S<C.length;S++){for(var L=C[S],U=L[0],k=L[1],K=[],Z=0,te=k;Z<te.length;Z++){var de=te[Z];ka(u,de.obsSet)?de.subscribers.forEach(function(re){return m.add(re)}):y&&K.push(de)}y&&M.push([U,K])}if(y)for(var q=0,$=M;q<$.length;q++){var oe=$[q],U=oe[0],K=oe[1];l.queries.query[U]=K}}function Nd(l){var u=l._state,m=l._deps.indexedDB;if(u.isBeingOpened||l.idbdb)return u.dbReadyPromise.then(function(){return u.dbOpenError?Rt(u.dbOpenError):l});u.isBeingOpened=!0,u.dbOpenError=null,u.openComplete=!1;var y=u.openCanceller,M=Math.round(l.verno*10),S=!1;function C(){if(u.openCanceller!==y)throw new pe.DatabaseClosed("db.open() was cancelled")}var L=u.dbReadyResolve,U=null,k=!1,K=function(){return new Pe(function(te,de){if(C(),!m)throw new pe.MissingAPI;var q=l.name,$=u.autoSchema||!M?m.open(q):m.open(q,M);if(!$)throw new pe.MissingAPI;$.onerror=qn(de),$.onblocked=G(l._fireOnBlocked),$.onupgradeneeded=G(function(oe){if(U=$.transaction,u.autoSchema&&!l._options.allowEmptyDB){$.onerror=ms,U.abort(),$.result.close();var re=m.deleteDatabase(q);re.onsuccess=re.onerror=G(function(){de(new pe.NoSuchDatabase("Database ".concat(q," doesnt exist")))})}else{U.onerror=qn(de);var _e=oe.oldVersion>Math.pow(2,62)?0:oe.oldVersion;k=_e<1,l.idbdb=$.result,S&&bd(l,U),Md(l,_e/10,U,de)}},de),$.onsuccess=G(function(){U=null;var oe=l.idbdb=$.result,re=E(oe.objectStoreNames);if(re.length>0)try{var _e=oe.transaction(pd(re),"readonly");if(u.autoSchema)wd(l,oe,_e);else if(so(l,l._dbSchema,_e),!Ad(l,_e)&&!S)return console.warn("Dexie SchemaDiff: Schema was extended without increasing the number passed to db.version(). Dexie will add missing parts and increment native version number to workaround this."),oe.close(),M=oe.version+1,S=!0,te(K());to(l,_e)}catch{}_s.add(l),oe.onversionchange=G(function(ge){u.vcFired=!0,l.on("versionchange").fire(ge)}),oe.onclose=G(function(){l.close({disableAutoOpen:!1})}),k&&Dd(l._deps,q),te()},de)}).catch(function(te){switch(te==null?void 0:te.name){case"UnknownError":if(u.PR1398_maxLoop>0)return u.PR1398_maxLoop--,console.warn("Dexie: Workaround for Chrome UnknownError on open()"),K();break;case"VersionError":if(M>0)return M=0,K();break}return Pe.reject(te)})},Z=typeof navigator<"u"&&!!m&&m===o.indexedDB;return Pe.race([y,(Z?Ud():Pe.resolve()).then(K)]).then(function(){return C(),u.onReadyBeingFired=[],Pe.resolve(Fa(function(){return l.on.ready.fire(l.vip)})).then(function te(){if(u.onReadyBeingFired.length>0){var de=u.onReadyBeingFired.reduce(We,N);return u.onReadyBeingFired=[],Pe.resolve(Fa(function(){return de(l.vip)})).then(te)}})}).finally(function(){u.openCanceller===y&&(u.onReadyBeingFired=null,u.isBeingOpened=!1)}).catch(function(te){u.dbOpenError=te;try{U&&U.abort()}catch{}return y===u.openCanceller&&l._close(),Rt(te)}).finally(function(){u.openComplete=!0,L()}).then(function(){if(k){var te={};l.tables.forEach(function(de){de.schema.indexes.forEach(function(q){q.name&&(te["idb://".concat(l.name,"/").concat(de.name,"/").concat(q.name)]=new mn(-1/0,[[[]]]))}),te["idb://".concat(l.name,"/").concat(de.name,"/")]=te["idb://".concat(l.name,"/").concat(de.name,"/:dels")]=new mn(-1/0,[[[]]])}),Oi(eo).fire(te),Ha(te,!0)}return l})}function Ga(l){var u=function(C){return l.next(C)},m=function(C){return l.throw(C)},y=S(u),M=S(m);function S(C){return function(L){var U=C(L),k=U.value;return U.done?k:!k||typeof k.then!="function"?c(k)?Promise.all(k).then(y,M):y(k):k.then(y,M)}}return S(u)()}function Fd(l,u,m){var y=arguments.length;if(y<2)throw new pe.InvalidArgument("Too few arguments");for(var M=new Array(y-1);--y;)M[y-1]=arguments[y];m=M.pop();var S=ne(M);return[l,S,m]}function Ru(l,u,m,y,M){return Pe.resolve().then(function(){var S=je.transless||je,C=l._createTransaction(u,m,l._dbSchema,y);C.explicit=!0;var L={trans:C,transless:S};if(y)C.idbtrans=y.idbtrans;else try{C.create(),C.idbtrans._explicit=!0,l._state.PR1398_maxLoop=3}catch(Z){return Z.name===Ge.InvalidState&&l.isOpen()&&--l._state.PR1398_maxLoop>0?(console.warn("Dexie: Need to reopen db"),l.close({disableAutoOpen:!1}),l.open().then(function(){return Ru(l,u,m,null,M)})):Rt(Z)}var U=Ve(M);U&&gt();var k,K=Pe.follow(function(){if(k=M.call(C,C),k)if(U){var Z=Et.bind(null,null);k.then(Z,Z)}else typeof k.next=="function"&&typeof k.throw=="function"&&(k=Ga(k))},L);return(k&&typeof k.then=="function"?Pe.resolve(k).then(function(Z){return C.active?Z:Rt(new pe.PrematureCommit("Transaction committed too early. See http://bit.ly/2kdckMn"))}):K.then(function(){return k})).then(function(Z){return y&&C._resolve(),C._completion.then(function(){return Z})}).catch(function(Z){return C._reject(Z),Rt(Z)})})}function lo(l,u,m){for(var y=c(l)?l.slice():[l],M=0;M<m;++M)y.push(u);return y}function Od(l){return i(i({},l),{table:function(u){var m=l.table(u),y=m.schema,M=Object.create(null),S=[];function C($,oe,re){var _e=vs($),ge=M[_e]=M[_e]||[],ce=$==null?0:typeof $=="string"?1:$.length,he=oe>0,Le=i(i({},re),{name:he?"".concat(_e,"(virtual-from:").concat(re.name,")"):re.name,lowLevelIndex:re,isVirtual:he,keyTail:oe,keyLength:ce,extractKey:Pa($),unique:!he&&re.unique});if(ge.push(Le),Le.isPrimaryKey||S.push(Le),ce>1){var Re=ce===2?$[0]:$.slice(0,ce-1);C(Re,oe+1,re)}return ge.sort(function(Ie,Ye){return Ie.keyTail-Ye.keyTail}),Le}var L=C(y.primaryKey.keyPath,0,y.primaryKey);M[":id"]=[L];for(var U=0,k=y.indexes;U<k.length;U++){var K=k[U];C(K.keyPath,0,K)}function Z($){var oe=M[vs($)];return oe&&oe[0]}function te($,oe){return{type:$.type===1?2:$.type,lower:lo($.lower,$.lowerOpen?l.MAX_KEY:l.MIN_KEY,oe),lowerOpen:!0,upper:lo($.upper,$.upperOpen?l.MIN_KEY:l.MAX_KEY,oe),upperOpen:!0}}function de($){var oe=$.query.index;return oe.isVirtual?i(i({},$),{query:{index:oe.lowLevelIndex,range:te($.query.range,oe.keyTail)}}):$}var q=i(i({},m),{schema:i(i({},y),{primaryKey:L,indexes:S,getIndexByKeyPath:Z}),count:function($){return m.count(de($))},query:function($){return m.query(de($))},openCursor:function($){var oe=$.query.index,re=oe.keyTail,_e=oe.isVirtual,ge=oe.keyLength;if(!_e)return m.openCursor($);function ce(he){function Le(Ie){Ie!=null?he.continue(lo(Ie,$.reverse?l.MAX_KEY:l.MIN_KEY,re)):$.unique?he.continue(he.key.slice(0,ge).concat($.reverse?l.MIN_KEY:l.MAX_KEY,re)):he.continue()}var Re=Object.create(he,{continue:{value:Le},continuePrimaryKey:{value:function(Ie,Ye){he.continuePrimaryKey(lo(Ie,l.MAX_KEY,re),Ye)}},primaryKey:{get:function(){return he.primaryKey}},key:{get:function(){var Ie=he.key;return ge===1?Ie[0]:Ie.slice(0,ge)}},value:{get:function(){return he.value}}});return Re}return m.openCursor(de($)).then(function(he){return he&&ce(he)})}});return q}})}var Bd={stack:"dbcore",name:"VirtualIndexMiddleware",level:1,create:Od};function Wa(l,u,m,y){return m=m||{},y=y||"",a(l).forEach(function(M){if(!p(u,M))m[y+M]=void 0;else{var S=l[M],C=u[M];if(typeof S=="object"&&typeof C=="object"&&S&&C){var L=_t(S),U=_t(C);L!==U?m[y+M]=u[M]:L==="Object"?Wa(S,C,m,y+M+"."):S!==C&&(m[y+M]=u[M])}else S!==C&&(m[y+M]=u[M])}}),a(u).forEach(function(M){p(l,M)||(m[y+M]=u[M])}),m}function Xa(l,u){return u.type==="delete"?u.keys:u.keys||u.values.map(l.extractKey)}var kd={stack:"dbcore",name:"HooksMiddleware",level:2,create:function(l){return i(i({},l),{table:function(u){var m=l.table(u),y=m.schema.primaryKey,M=i(i({},m),{mutate:function(S){var C=je.trans,L=C.table(u).hook,U=L.deleting,k=L.creating,K=L.updating;switch(S.type){case"add":if(k.fire===N)break;return C._promise("readwrite",function(){return Z(S)},!0);case"put":if(k.fire===N&&K.fire===N)break;return C._promise("readwrite",function(){return Z(S)},!0);case"delete":if(U.fire===N)break;return C._promise("readwrite",function(){return Z(S)},!0);case"deleteRange":if(U.fire===N)break;return C._promise("readwrite",function(){return te(S)},!0)}return m.mutate(S);function Z(q){var $=je.trans,oe=q.keys||Xa(y,q);if(!oe)throw new Error("Keys missing");return q=q.type==="add"||q.type==="put"?i(i({},q),{keys:oe}):i({},q),q.type!=="delete"&&(q.values=s([],q.values)),q.keys&&(q.keys=s([],q.keys)),zd(m,q,oe).then(function(re){var _e=oe.map(function(ge,ce){var he=re[ce],Le={onerror:null,onsuccess:null};if(q.type==="delete")U.fire.call(Le,ge,he,$);else if(q.type==="add"||he===void 0){var Re=k.fire.call(Le,ge,q.values[ce],$);ge==null&&Re!=null&&(ge=Re,q.keys[ce]=ge,y.outbound||w(q.values[ce],y.keyPath,ge))}else{var Ie=Wa(he,q.values[ce]),Ye=K.fire.call(Le,Ie,ge,he,$);if(Ye){var wt=q.values[ce];Object.keys(Ye).forEach(function(et){p(wt,et)?wt[et]=Ye[et]:w(wt,et,Ye[et])})}}return Le});return m.mutate(q).then(function(ge){for(var ce=ge.failures,he=ge.results,Le=ge.numFailures,Re=ge.lastResult,Ie=0;Ie<oe.length;++Ie){var Ye=he?he[Ie]:oe[Ie],wt=_e[Ie];Ye==null?wt.onerror&&wt.onerror(ce[Ie]):wt.onsuccess&&wt.onsuccess(q.type==="put"&&re[Ie]?q.values[Ie]:Ye)}return{failures:ce,results:he,numFailures:Le,lastResult:Re}}).catch(function(ge){return _e.forEach(function(ce){return ce.onerror&&ce.onerror(ge)}),Promise.reject(ge)})})}function te(q){return de(q.trans,q.range,1e4)}function de(q,$,oe){return m.query({trans:q,values:!1,query:{index:y,range:$},limit:oe}).then(function(re){var _e=re.result;return Z({type:"delete",keys:_e,trans:q}).then(function(ge){return ge.numFailures>0?Promise.reject(ge.failures[0]):_e.length<oe?{failures:[],numFailures:0,lastResult:void 0}:de(q,i(i({},$),{lower:_e[_e.length-1],lowerOpen:!0}),oe)})})}}});return M}})}};function zd(l,u,m){return u.type==="add"?Promise.resolve([]):l.getMany({trans:u.trans,keys:m,cache:"immutable"})}function Cu(l,u,m){try{if(!u||u.keys.length<l.length)return null;for(var y=[],M=0,S=0;M<u.keys.length&&S<l.length;++M)Ct(u.keys[M],l[S])===0&&(y.push(m?we(u.values[M]):u.values[M]),++S);return y.length===l.length?y:null}catch{return null}}var Vd={stack:"dbcore",level:-1,create:function(l){return{table:function(u){var m=l.table(u);return i(i({},m),{getMany:function(y){if(!y.cache)return m.getMany(y);var M=Cu(y.keys,y.trans._cache,y.cache==="clone");return M?Pe.resolve(M):m.getMany(y).then(function(S){return y.trans._cache={keys:y.keys,values:y.cache==="clone"?we(S):S},S})},mutate:function(y){return y.type!=="add"&&(y.trans._cache=null),m.mutate(y)}})}}}};function Pu(l,u){return l.trans.mode==="readonly"&&!!l.subscr&&!l.trans.explicit&&l.trans.db._options.cache!=="disabled"&&!u.schema.primaryKey.outbound}function Iu(l,u){switch(l){case"query":return u.values&&!u.unique;case"get":return!1;case"getMany":return!1;case"count":return!1;case"openCursor":return!1}}var Hd={stack:"dbcore",level:0,name:"Observability",create:function(l){var u=l.schema.name,m=new mn(l.MIN_KEY,l.MAX_KEY);return i(i({},l),{transaction:function(y,M,S){if(je.subscr&&M!=="readonly")throw new pe.ReadOnly("Readwrite transaction in liveQuery context. Querier source: ".concat(je.querier));return l.transaction(y,M,S)},table:function(y){var M=l.table(y),S=M.schema,C=S.primaryKey,L=S.indexes,U=C.extractKey,k=C.outbound,K=C.autoIncrement&&L.filter(function(q){return q.compound&&q.keyPath.includes(C.keyPath)}),Z=i(i({},M),{mutate:function(q){var $,oe,re=q.trans,_e=q.mutatedParts||(q.mutatedParts={}),ge=function(at){var ft="idb://".concat(u,"/").concat(y,"/").concat(at);return _e[ft]||(_e[ft]=new mn)},ce=ge(""),he=ge(":dels"),Le=q.type,Re=q.type==="deleteRange"?[q.range]:q.type==="delete"?[q.keys]:q.values.length<50?[Xa(C,q).filter(function(at){return at!=null}),q.values]:[],Ie=Re[0],Ye=Re[1],wt=q.trans._cache;if(c(Ie)){ce.addKeys(Ie);var et=Le==="delete"||Ie.length===Ye.length?Cu(Ie,wt):null;et||he.addKeys(Ie),(et||Ye)&&Gd(ge,S,et,Ye)}else if(Ie){var $e={from:($=Ie.lower)!==null&&$!==void 0?$:l.MIN_KEY,to:(oe=Ie.upper)!==null&&oe!==void 0?oe:l.MAX_KEY};he.add($e),ce.add($e)}else ce.add(m),he.add(m),S.indexes.forEach(function(at){return ge(at.name).add(m)});return M.mutate(q).then(function(at){return Ie&&(q.type==="add"||q.type==="put")&&(ce.addKeys(at.results),K&&K.forEach(function(ft){for(var jt=q.values.map(function(Mn){return ft.extractKey(Mn)}),tt=ft.keyPath.findIndex(function(Mn){return Mn===C.keyPath}),nn=0,zn=at.results.length;nn<zn;++nn)jt[nn][tt]=at.results[nn];ge(ft.name).addKeys(jt)})),re.mutatedParts=ao(re.mutatedParts||{},_e),at})}}),te=function(q){var $,oe,re=q.query,_e=re.index,ge=re.range;return[_e,new mn(($=ge.lower)!==null&&$!==void 0?$:l.MIN_KEY,(oe=ge.upper)!==null&&oe!==void 0?oe:l.MAX_KEY)]},de={get:function(q){return[C,new mn(q.key)]},getMany:function(q){return[C,new mn().addKeys(q.keys)]},count:te,query:te,openCursor:te};return a(de).forEach(function(q){Z[q]=function($){var oe=je.subscr,re=!!oe,_e=Pu(je,M)&&Iu(q,$),ge=_e?$.obsSet={}:oe;if(re){var ce=function(et){var $e="idb://".concat(u,"/").concat(y,"/").concat(et);return ge[$e]||(ge[$e]=new mn)},he=ce(""),Le=ce(":dels"),Re=de[q]($),Ie=Re[0],Ye=Re[1];if(q==="query"&&Ie.isPrimaryKey&&!$.values?Le.add(Ye):ce(Ie.name||"").add(Ye),!Ie.isPrimaryKey)if(q==="count")Le.add(m);else{var wt=q==="query"&&k&&$.values&&M.query(i(i({},$),{values:!1}));return M[q].apply(this,arguments).then(function(et){if(q==="query"){if(k&&$.values)return wt.then(function(jt){var tt=jt.result;return he.addKeys(tt),et});var $e=$.values?et.result.map(U):et.result;$.values?he.addKeys($e):Le.addKeys($e)}else if(q==="openCursor"){var at=et,ft=$.values;return at&&Object.create(at,{key:{get:function(){return Le.addKey(at.primaryKey),at.key}},primaryKey:{get:function(){var jt=at.primaryKey;return Le.addKey(jt),jt}},value:{get:function(){return ft&&he.addKey(at.primaryKey),at.value}}})}return et})}}return M[q].apply(this,arguments)}}),Z}})}};function Gd(l,u,m,y){function M(S){var C=l(S.name||"");function L(k){return k!=null?S.extractKey(k):null}var U=function(k){return S.multiEntry&&c(k)?k.forEach(function(K){return C.addKey(K)}):C.addKey(k)};(m||y).forEach(function(k,K){var Z=m&&L(m[K]),te=y&&L(y[K]);Ct(Z,te)!==0&&(Z!=null&&U(Z),te!=null&&U(te))})}u.indexes.forEach(M)}function Du(l,u,m){if(m.numFailures===0)return u;if(u.type==="deleteRange")return null;var y=u.keys?u.keys.length:"values"in u&&u.values?u.values.length:1;if(m.numFailures===y)return null;var M=i({},u);return c(M.keys)&&(M.keys=M.keys.filter(function(S,C){return!(C in m.failures)})),"values"in M&&c(M.values)&&(M.values=M.values.filter(function(S,C){return!(C in m.failures)})),M}function Wd(l,u){return u.lower===void 0?!0:u.lowerOpen?Ct(l,u.lower)>0:Ct(l,u.lower)>=0}function Xd(l,u){return u.upper===void 0?!0:u.upperOpen?Ct(l,u.upper)<0:Ct(l,u.upper)<=0}function Ka(l,u){return Wd(l,u)&&Xd(l,u)}function Lu(l,u,m,y,M,S){if(!m||m.length===0)return l;var C=u.query.index,L=C.multiEntry,U=u.query.range,k=y.schema.primaryKey,K=k.extractKey,Z=C.extractKey,te=(C.lowLevelIndex||C).extractKey,de=m.reduce(function($,oe){var re=$,_e=[];if(oe.type==="add"||oe.type==="put")for(var ge=new mn,ce=oe.values.length-1;ce>=0;--ce){var he=oe.values[ce],Le=K(he);if(!ge.hasKey(Le)){var Re=Z(he);(L&&c(Re)?Re.some(function($e){return Ka($e,U)}):Ka(Re,U))&&(ge.addKey(Le),_e.push(he))}}switch(oe.type){case"add":{var Ie=new mn().addKeys(u.values?$.map(function($e){return K($e)}):$);re=$.concat(u.values?_e.filter(function($e){var at=K($e);return Ie.hasKey(at)?!1:(Ie.addKey(at),!0)}):_e.map(function($e){return K($e)}).filter(function($e){return Ie.hasKey($e)?!1:(Ie.addKey($e),!0)}));break}case"put":{var Ye=new mn().addKeys(oe.values.map(function($e){return K($e)}));re=$.filter(function($e){return!Ye.hasKey(u.values?K($e):$e)}).concat(u.values?_e:_e.map(function($e){return K($e)}));break}case"delete":var wt=new mn().addKeys(oe.keys);re=$.filter(function($e){return!wt.hasKey(u.values?K($e):$e)});break;case"deleteRange":var et=oe.range;re=$.filter(function($e){return!Ka(K($e),et)});break}return re},l);if(de===l)return l;var q=function($,oe){return Ct(te($),te(oe))||Ct(K($),K(oe))};return de.sort(u.direction==="prev"||u.direction==="prevunique"?function($,oe){return q(oe,$)}:q),u.limit&&u.limit<1/0&&(de.length>u.limit?de.length=u.limit:l.length===u.limit&&de.length<u.limit&&(M.dirty=!0)),S?Object.freeze(de):de}function Uu(l,u){return Ct(l.lower,u.lower)===0&&Ct(l.upper,u.upper)===0&&!!l.lowerOpen==!!u.lowerOpen&&!!l.upperOpen==!!u.upperOpen}function Kd(l,u,m,y){if(l===void 0)return u!==void 0?-1:0;if(u===void 0)return 1;var M=Ct(l,u);if(M===0){if(m&&y)return 0;if(m)return 1;if(y)return-1}return M}function jd(l,u,m,y){if(l===void 0)return u!==void 0?1:0;if(u===void 0)return-1;var M=Ct(l,u);if(M===0){if(m&&y)return 0;if(m)return-1;if(y)return 1}return M}function qd(l,u){return Kd(l.lower,u.lower,l.lowerOpen,u.lowerOpen)<=0&&jd(l.upper,u.upper,l.upperOpen,u.upperOpen)>=0}function Yd(l,u,m,y){var M,S=ir["idb://".concat(l,"/").concat(u)];if(!S)return[];var C=S.queries[m];if(!C)return[null,!1,S,null];var L=y.query?y.query.index.name:null,U=C[L||""];if(!U)return[null,!1,S,null];switch(m){case"query":var k=(M=y.direction)!==null&&M!==void 0?M:"next",K=U.find(function(de){var q;return de.req.limit===y.limit&&de.req.values===y.values&&((q=de.req.direction)!==null&&q!==void 0?q:"next")===k&&Uu(de.req.query.range,y.query.range)});if(K)return[K,!0,S,U];var Z=U.find(function(de){var q,$="limit"in de.req?de.req.limit:1/0;return $>=y.limit&&((q=de.req.direction)!==null&&q!==void 0?q:"next")===k&&(y.values?de.req.values:!0)&&qd(de.req.query.range,y.query.range)});return[Z,!1,S,U];case"count":var te=U.find(function(de){return Uu(de.req.query.range,y.query.range)});return[te,!!te,S,U]}}function $d(l,u,m,y){l.subscribers.add(m),y.addEventListener("abort",function(){l.subscribers.delete(m),l.subscribers.size===0&&Zd(l,u)})}function Zd(l,u){setTimeout(function(){l.subscribers.size===0&&Mt(u,l)},3e3)}var Jd={stack:"dbcore",level:0,name:"Cache",create:function(l){var u=l.schema.name,m=i(i({},l),{transaction:function(y,M,S){var C=l.transaction(y,M,S);if(M==="readwrite"){var L=new AbortController,U=L.signal,k=function(K){return function(){if(L.abort(),M==="readwrite"){for(var Z=new Set,te=0,de=y;te<de.length;te++){var q=de[te],$=ir["idb://".concat(u,"/").concat(q)];if($){var oe=l.table(q),re=$.optimisticOps.filter(function(ft){return ft.trans===C});if(C._explicit&&K&&C.mutatedParts)for(var _e=0,ge=Object.values($.queries.query);_e<ge.length;_e++)for(var ce=ge[_e],he=0,Le=ce.slice();he<Le.length;he++){var Re=Le[he];ka(Re.obsSet,C.mutatedParts)&&(Mt(ce,Re),Re.subscribers.forEach(function(ft){return Z.add(ft)}))}else if(re.length>0){$.optimisticOps=$.optimisticOps.filter(function(ft){return ft.trans!==C});for(var Ie=0,Ye=Object.values($.queries.query);Ie<Ye.length;Ie++)for(var ce=Ye[Ie],wt=0,et=ce.slice();wt<et.length;wt++){var Re=et[wt];if(Re.res!=null&&C.mutatedParts)if(K&&!Re.dirty){var $e=Object.isFrozen(Re.res),at=Lu(Re.res,Re.req,re,oe,Re,$e);Re.dirty?(Mt(ce,Re),Re.subscribers.forEach(function(tt){return Z.add(tt)})):at!==Re.res&&(Re.res=at,Re.promise=Pe.resolve({result:at}))}else Re.dirty&&Mt(ce,Re),Re.subscribers.forEach(function(tt){return Z.add(tt)})}}}}Z.forEach(function(ft){return ft()})}}};C.addEventListener("abort",k(!1),{signal:U}),C.addEventListener("error",k(!1),{signal:U}),C.addEventListener("complete",k(!0),{signal:U})}return C},table:function(y){var M=l.table(y),S=M.schema.primaryKey,C=i(i({},M),{mutate:function(L){var U=je.trans;if(S.outbound||U.db._options.cache==="disabled"||U.explicit||U.idbtrans.mode!=="readwrite")return M.mutate(L);var k=ir["idb://".concat(u,"/").concat(y)];if(!k)return M.mutate(L);var K=M.mutate(L);return(L.type==="add"||L.type==="put")&&(L.values.length>=50||Xa(S,L).some(function(Z){return Z==null}))?K.then(function(Z){var te=i(i({},L),{values:L.values.map(function(q,$){var oe;if(Z.failures[$])return q;var re=!((oe=S.keyPath)===null||oe===void 0)&&oe.includes(".")?we(q):i({},q);return w(re,S.keyPath,Z.results[$]),re})}),de=Du(k,te,Z);k.optimisticOps.push(de),queueMicrotask(function(){return L.mutatedParts&&co(L.mutatedParts)})}):(k.optimisticOps.push(L),L.mutatedParts&&co(L.mutatedParts),K.then(function(Z){if(Z.numFailures>0){Mt(k.optimisticOps,L);var te=Du(k,L,Z);te&&k.optimisticOps.push(te),L.mutatedParts&&co(L.mutatedParts)}}),K.catch(function(){Mt(k.optimisticOps,L),L.mutatedParts&&co(L.mutatedParts)})),K},query:function(L){var U;if(!Pu(je,M)||!Iu("query",L))return M.query(L);var k=((U=je.trans)===null||U===void 0?void 0:U.db._options.cache)==="immutable",K=je,Z=K.requery,te=K.signal,de=Yd(u,y,"query",L),q=de[0],$=de[1],oe=de[2],re=de[3];if(q&&$)q.obsSet=L.obsSet;else{var _e=M.query(L).then(function(ge){var ce=ge.result;if(q&&(q.res=ce),k){for(var he=0,Le=ce.length;he<Le;++he)Object.freeze(ce[he]);Object.freeze(ce)}return ge}).catch(function(ge){return re&&q&&Mt(re,q),Promise.reject(ge)});q={obsSet:L.obsSet,promise:_e,subscribers:new Set,type:"query",req:L,dirty:!1},re?re.push(q):(re=[q],oe||(oe=ir["idb://".concat(u,"/").concat(y)]={queries:{query:{},count:{}},objs:new Map,optimisticOps:[],unsignaledParts:{}}),oe.queries.query[L.query.index.name||""]=re)}return $d(q,re,Z,te),q.promise.then(function(ge){var ce=Lu(ge.result,L,oe==null?void 0:oe.optimisticOps,M,q,k);return{result:k?ce:we(ce)}})}});return C}});return m}};function uo(l,u){return new Proxy(l,{get:function(m,y,M){return y==="db"?u:Reflect.get(m,y,M)}})}var _i=(function(){function l(u,m){var y=this;this._middlewares={},this.verno=0;var M=l.dependencies;this._options=m=i({addons:l.addons,autoOpen:!0,indexedDB:M.indexedDB,IDBKeyRange:M.IDBKeyRange,cache:"cloned",maxConnections:Mr},m),this._deps={indexedDB:m.indexedDB,IDBKeyRange:m.IDBKeyRange};var S=m.addons;this._dbSchema={},this._versions=[],this._storeNames=[],this._allTables={},this.idbdb=null,this._novip=this;var C={dbOpenError:null,isBeingOpened:!1,onReadyBeingFired:null,openComplete:!1,dbReadyResolve:N,dbReadyPromise:null,cancelOpen:N,openCanceller:null,autoSchema:!0,PR1398_maxLoop:3,autoOpen:m.autoOpen};C.dbReadyPromise=new Pe(function(U){C.dbReadyResolve=U}),C.openCanceller=new Pe(function(U,k){C.cancelOpen=k}),this._state=C,this.name=u,this.on=ds(this,"populate","blocked","versionchange","close",{ready:[We,N]}),this.once=function(U,k){var K=function(){for(var Z=[],te=0;te<arguments.length;te++)Z[te]=arguments[te];y.on(U).unsubscribe(K),k.apply(y,Z)};return y.on(U,K)},this.on.ready.subscribe=D(this.on.ready.subscribe,function(U){return function(k,K){l.vip(function(){var Z=y._state;if(Z.openComplete)Z.dbOpenError||Pe.resolve().then(k),K&&U(k);else if(Z.onReadyBeingFired)Z.onReadyBeingFired.push(k),K&&U(k);else{U(k);var te=y;K||U(function de(){te.on.ready.unsubscribe(k),te.on.ready.unsubscribe(de)})}})}}),this.Collection=sd(this),this.Table=nd(this),this.Transaction=dd(this),this.Version=Cd(this),this.WhereClause=fd(this),this.on("versionchange",function(U){U.newVersion>0?console.warn("Another connection wants to upgrade database '".concat(y.name,"'. Closing db now to resume the upgrade.")):console.warn("Another connection wants to delete database '".concat(y.name,"'. Closing db now to resume the delete request.")),y.close({disableAutoOpen:!1})}),this.on("blocked",function(U){!U.newVersion||U.newVersion<U.oldVersion?console.warn("Dexie.delete('".concat(y.name,"') was blocked")):console.warn("Upgrade '".concat(y.name,"' blocked by other connection holding version ").concat(U.oldVersion/10))}),this._maxKey=gs(m.IDBKeyRange),this._createTransaction=function(U,k,K,Z){return new y.Transaction(U,k,K,y._options.chromeTransactionDurability,Z)},this._fireOnBlocked=function(U){y.on("blocked").fire(U),_s.toArray().filter(function(k){return k.name===y.name&&k!==y&&!k._state.vcFired}).map(function(k){return k.on("versionchange").fire(U)})},this.use(Vd),this.use(Jd),this.use(Hd),this.use(Bd),this.use(kd);var L=new Proxy(this,{get:function(U,k,K){if(k==="_vip")return!0;if(k==="table")return function(te){return uo(y.table(te),L)};var Z=Reflect.get(U,k,K);return Z instanceof pu?uo(Z,L):k==="tables"?Z.map(function(te){return uo(te,L)}):k==="_createTransaction"?function(){var te=Z.apply(this,arguments);return uo(te,L)}:Z}});this.vip=L,S.forEach(function(U){return U(y)})}return l.prototype.version=function(u){if(isNaN(u)||u<.1)throw new pe.Type("Given version is not a positive number");if(u=Math.round(u*10)/10,this.idbdb||this._state.isBeingOpened)throw new pe.Schema("Cannot add version when database is open");this.verno=Math.max(this.verno,u);var m=this._versions,y=m.filter(function(M){return M._cfg.version===u})[0];return y||(y=new this.Version(u),m.push(y),m.sort(xd),y.stores({}),this._state.autoSchema=!1,y)},l.prototype._whenReady=function(u){var m=this;return this.idbdb&&(this._state.openComplete||je.letThrough||this._vip)?u():new Pe(function(y,M){if(m._state.openComplete)return M(new pe.DatabaseClosed(m._state.dbOpenError));if(!m._state.isBeingOpened){if(!m._state.autoOpen){M(new pe.DatabaseClosed);return}m.open().catch(N)}m._state.dbReadyPromise.then(y,M)}).then(u)},l.prototype.use=function(u){var m=u.stack,y=u.create,M=u.level,S=u.name;S&&this.unuse({stack:m,name:S});var C=this._middlewares[m]||(this._middlewares[m]=[]);return C.push({stack:m,create:y,level:M??10,name:S}),C.sort(function(L,U){return L.level-U.level}),this},l.prototype.unuse=function(u){var m=u.stack,y=u.name,M=u.create;return m&&this._middlewares[m]&&(this._middlewares[m]=this._middlewares[m].filter(function(S){return M?S.create!==M:y?S.name!==y:!1})),this},l.prototype.open=function(){var u=this;return yt(Qt,function(){return Nd(u)})},l.prototype._close=function(){this.on.close.fire(new CustomEvent("close"));var u=this._state;if(_s.remove(this),this.idbdb){try{this.idbdb.close()}catch{}this.idbdb=null}u.isBeingOpened||(u.dbReadyPromise=new Pe(function(m){u.dbReadyResolve=m}),u.openCanceller=new Pe(function(m,y){u.cancelOpen=y}))},l.prototype.close=function(u){var m=u===void 0?{disableAutoOpen:!0}:u,y=m.disableAutoOpen,M=this._state;y?(M.isBeingOpened&&M.cancelOpen(new pe.DatabaseClosed),this._close(),M.autoOpen=!1,M.dbOpenError=new pe.DatabaseClosed):(this._close(),M.autoOpen=this._options.autoOpen||M.isBeingOpened,M.openComplete=!1,M.dbOpenError=null)},l.prototype.delete=function(u){var m=this;u===void 0&&(u={disableAutoOpen:!0});var y=arguments.length>0&&typeof arguments[0]!="object",M=this._state;return new Pe(function(S,C){var L=function(){m.close(u);var U=m._deps.indexedDB.deleteDatabase(m.name);U.onsuccess=G(function(){Ld(m._deps,m.name),S()}),U.onerror=qn(C),U.onblocked=m._fireOnBlocked};if(y)throw new pe.InvalidArgument("Invalid closeOptions argument to db.delete()");M.isBeingOpened?M.dbReadyPromise.then(L):L()})},l.prototype.backendDB=function(){return this.idbdb},l.prototype.isOpen=function(){return this.idbdb!==null},l.prototype.hasBeenClosed=function(){var u=this._state.dbOpenError;return u&&u.name==="DatabaseClosedError"},l.prototype.hasFailed=function(){return this._state.dbOpenError!==null},l.prototype.dynamicallyOpened=function(){return this._state.autoSchema},Object.defineProperty(l.prototype,"tables",{get:function(){var u=this;return a(this._allTables).map(function(m){return u._allTables[m]})},enumerable:!1,configurable:!0}),l.prototype.transaction=function(){var u=Fd.apply(this,arguments);return this._transaction.apply(this,u)},l.prototype._transaction=function(u,m,y){var M=this,S=je.trans;(!S||S.db!==this||u.indexOf("!")!==-1)&&(S=null);var C=u.indexOf("?")!==-1;u=u.replace("!","").replace("?","");var L,U;try{if(U=m.map(function(K){var Z=K instanceof M.Table?K.name:K;if(typeof Z!="string")throw new TypeError("Invalid table argument to Dexie.transaction(). Only Table or String are allowed");return Z}),u=="r"||u===Sa)L=Sa;else if(u=="rw"||u==Ea)L=Ea;else throw new pe.InvalidArgument("Invalid transaction mode: "+u);if(S){if(S.mode===Sa&&L===Ea)if(C)S=null;else throw new pe.SubTransaction("Cannot enter a sub-transaction with READWRITE mode when parent transaction is READONLY");S&&U.forEach(function(K){if(S&&S.storeNames.indexOf(K)===-1)if(C)S=null;else throw new pe.SubTransaction("Table "+K+" not included in parent transaction.")}),C&&S&&!S.active&&(S=null)}}catch(K){return S?S._promise(null,function(Z,te){te(K)}):Rt(K)}var k=Ru.bind(null,this,L,U,S,y);return S?S._promise(L,k,"lock"):je.trans?yt(je.transless,function(){return M._whenReady(k)}):this._whenReady(k)},l.prototype.table=function(u){if(!p(this._allTables,u))throw new pe.InvalidTable("Table ".concat(u," does not exist"));return this._allTables[u]},l})(),Qd=typeof Symbol<"u"&&"observable"in Symbol?Symbol.observable:"@@observable",ep=(function(){function l(u){this._subscribe=u}return l.prototype.subscribe=function(u,m,y){return this._subscribe(!u||typeof u=="function"?{next:u,error:m,complete:y}:u)},l.prototype[Qd]=function(){return this},l})(),fo;try{fo={indexedDB:o.indexedDB||o.mozIndexedDB||o.webkitIndexedDB||o.msIndexedDB,IDBKeyRange:o.IDBKeyRange||o.webkitIDBKeyRange}}catch{fo={indexedDB:null,IDBKeyRange:null}}function Nu(l){var u=!1,m,y=new ep(function(M){var S=Ve(l);function C(re){var _e=Ui();try{S&&gt();var ge=Xe(l,re);return S&&(ge=ge.finally(Et)),ge}finally{_e&&Ni()}}var L=!1,U,k={},K={},Z={get closed(){return L},unsubscribe:function(){L||(L=!0,U&&U.abort(),te&&Oi.storagemutated.unsubscribe($))}};M.start&&M.start(Z);var te=!1,de=function(){return fi(oe)};function q(){return ka(K,k)}var $=function(re){ao(k,re),q()&&de()},oe=function(){if(!(L||!fo.indexedDB)){k={};var re={};U&&U.abort(),U=new AbortController;var _e={subscr:re,signal:U.signal,requery:de,querier:l,trans:null},ge=C(_e);te||(Oi.storagemutated.subscribe($),te=!0),Promise.resolve(ge).then(function(ce){u=!0,m=ce,!(L||_e.signal.aborted)&&(q()?de():(K=re,q()?de():(k={},fi(function(){return!L&&M.next&&M.next(ce)}))))},function(ce){L||_e.signal.aborted||(u=!1,["DatabaseClosedError","AbortError"].includes(ce==null?void 0:ce.name)||L||fi(function(){L||M.error&&M.error(ce)}))})}};return setTimeout(de,0),Z});return y.hasValue=function(){return u},y.getValue=function(){return m},y}var rr=_i;v(rr,i(i({},Wt),{delete:function(l){var u=new rr(l,{addons:[]});return u.delete()},exists:function(l){return new rr(l,{addons:[]}).open().then(function(u){return u.close(),!0}).catch("NoSuchDatabaseError",function(){return!1})},getDatabaseNames:function(l){try{return Id(rr.dependencies).then(l)}catch{return Rt(new pe.MissingAPI)}},defineClass:function(){function l(u){f(this,u)}return l},ignoreTransaction:function(l){return je.trans?yt(je.transless||Qt,l):l()},vip:Fa,async:function(l){return function(){try{var u=Ga(l.apply(this,arguments));return!u||typeof u.then!="function"?Pe.resolve(u):u}catch(m){return Rt(m)}}},spawn:function(l,u,m){try{var y=Ga(l.apply(m,u||[]));return!y||typeof y.then!="function"?Pe.resolve(y):y}catch(M){return Rt(M)}},currentTransaction:{get:function(){return je.trans||null}},waitFor:function(l,u){var m=Pe.resolve(typeof l=="function"?rr.ignoreTransaction(l):l).timeout(u||6e4);return je.trans?je.trans.waitFor(m):m},Promise:Pe,debug:{get:function(){return Be},set:function(l){Se(l)}},derive:_,extend:f,props:v,override:D,Events:ds,on:Oi,liveQuery:Nu,extendObservabilitySet:ao,getByKeyPath:P,setByKeyPath:w,delByKeyPath:B,shallowClone:X,deepClone:we,getObjectDiff:Wa,cmp:Ct,asap:O,minKey:pn,addons:[],connections:{get:_s.toArray},errnames:Ge,dependencies:fo,cache:ir,semVer:Kt,version:Kt.split(".").map(function(l){return parseInt(l)}).reduce(function(l,u,m){return l+u/Math.pow(10,m*2)})})),rr.maxKey=gs(rr.dependencies.IDBKeyRange),typeof dispatchEvent<"u"&&typeof addEventListener<"u"&&(Oi(eo,function(l){if(!Bi){var u;u=new CustomEvent(Aa,{detail:l}),Bi=!0,dispatchEvent(u),Bi=!1}}),addEventListener(Aa,function(l){var u=l.detail;Bi||ja(u)}));function ja(l){var u=Bi;try{Bi=!0,Oi.storagemutated.fire(l),Ha(l,!0)}finally{Bi=u}}var Bi=!1,ki,qa=function(){};typeof BroadcastChannel<"u"&&(qa=function(){ki=new BroadcastChannel(Aa),ki.onmessage=function(l){return l.data&&ja(l.data)}},qa(),typeof ki.unref=="function"&&ki.unref(),Oi(eo,function(l){Bi||ki.postMessage(l)})),typeof addEventListener<"u"&&(addEventListener("pagehide",function(l){if(!_i.disableBfCache&&l.persisted){Be&&console.debug("Dexie: handling persisted pagehide"),ki==null||ki.close();for(var u=0,m=_s.toArray();u<m.length;u++){var y=m[u];y.close({disableAutoOpen:!1})}}}),addEventListener("pageshow",function(l){!_i.disableBfCache&&l.persisted&&(Be&&console.debug("Dexie: handling persisted pageshow"),qa(),ja({all:new mn(-1/0,[[]])}))}));function tp(l){return new hs({add:l})}function np(l){return new hs({remove:l})}function ip(l,u){return new hs({replacePrefix:[l,u]})}Pe.rejectionMapper=Jt,Se(Be);var rp=Object.freeze({__proto__:null,DEFAULT_MAX_CONNECTIONS:Mr,Dexie:_i,Entity:uu,PropModification:hs,RangeSet:mn,add:tp,cmp:Ct,default:_i,liveQuery:Nu,mergeRanges:xs,rangesOverlap:Eu,remove:np,replacePrefix:ip});return i(_i,rp,{default:_i}),_i}))})(Yo)),Yo.exports}var hb=fb();const Ul=lb(hb),ah=Symbol.for("Dexie"),sa=globalThis[ah]||(globalThis[ah]=Ul);if(Ul.semVer!==sa.semVer)throw new Error(`Two different versions of Dexie loaded in the same app: ${Ul.semVer} and ${sa.semVer}`);const{liveQuery:wb,mergeRanges:Ab,rangesOverlap:Rb,RangeSet:Cb,cmp:Pb,Entity:Ib,PropModification:Db,replacePrefix:Lb,add:Ub,remove:Nb,DexieYProvider:Fb}=sa,Nl=new sa("ReGreen");Nl.version(1).stores({games:"id"});async function db(r,e,t,n){let i,s=!1;function o(){if(!s||!t())return;const a={id:1,...r()},c=JSON.stringify(a);c!==i&&(i=c,Nl.games.put(structuredClone(a)).then(()=>{n("")}).catch(()=>{i=null,n("Autosave failed. Check browser storage.")}))}try{const a=await Nl.games.get(1);a&&e(a),s=!0}catch{n("Could not load local progress.")}setInterval(o,HM);for(const a of["click","drop","keyup","pagehide"])window.addEventListener(a,o);return document.addEventListener("visibilitychange",()=>{document.hidden&&o()}),o}function pb(r){const e=document.createElement("article");e.id="controls",e.innerHTML='<label>Enable mobile controls<input type="checkbox" name="mobileControls"></label>';const t=e.querySelector("input");t.checked=Wn.enabled,t.onchange=()=>{Wn.enabled=t.checked};const n={"Movement and camera":[["Move forward","forward"],["Move left","left"],["Move backward","back"],["Move right","right"],["Jump","jump"],["Sprint (hold)","sprint"],["Switch perspective","perspective"],["Capture mouse","Click scene"],["Look around","Move mouse"],["Release mouse","Esc"]],"Exploration and backpack":[["Pick up litter","collect"],["Open or close shop","shop"],["Open or close backpack","inventory"],["Select hotbar slot","1 - 5"],["Move or swap items","Drag and drop"],["Recycle litter","Right-click item"],["Reset game and save","reset"]],Planting:[["Planting or exploration","mode"],["Select ground","Left click"],["Place soil","soil"],["Plant seed","plant"],["Shower","water"]],Menus:[["Pause, resume or close","pause"],["Navigate menu","Up / Down"],["Confirm choice","Enter / Space"]],"Mobile controls":[["Move","Left stick"],["Look around","Swipe scene"],["Use an action","Tap button"],["Jump","Tap arrow","jump"],["Sprint on or off","Tap runner","sprint"],["First person","Tap eye","first"],["Third person","Tap portrait","third"],["Planting","Tap sprout","plant"],["Explore","Tap compass","explore"],["Select plot","Tap ground"],["Move item","Tap two slots"],["Recycle litter","Select, then Recycle"]]};for(const[i,s]of Object.entries(n)){const o=document.createElement("h3");o.textContent=i,e.append(o);for(const[a,c,f]of s){const h=document.createElement("p"),d=document.createElement("kbd");d.textContent=Ot[c]?qr(Ot[c]):c,f&&d.insertAdjacentHTML("afterbegin",Kh(f)),h.append(a,d),e.append(h)}}return r.append(e),e}function mb(r){const e=document.createElement("form"),t=[];e.id="graphics",r.append(e);for(const[i,s,o,a,c,f]of ra){let x=function(){if(p.type==="checkbox"&&(p.checked=!!Zt[i]),p.value=Zt[i],d)v.textContent="V";else if(i==="hour"){const b=Math.floor(Zt.hour),_=Math.round((Zt.hour-b)*60);v.textContent=String(b).padStart(2,"0")+":"+String(_).padStart(2,"0")}else p.type==="range"&&(v.textContent=Zt[i]+(["samples","cloudSteps"].includes(i)?"":"%"))};const h=document.createElement("label"),d=i==="perspective",p=document.createElement(d?"select":"input"),v=document.createElement("span");p.name=i,d?(p.add(new Option("Third person","third")),p.add(new Option("First person","first"))):p.type=typeof o=="boolean"?"checkbox":"range",p.type==="range"&&Object.assign(p,{min:a,max:c,step:f}),p.oninput=()=>{Zt[i]=d?p.value:p.type==="range"?+p.value:p.checked,x(),Rl()},t.push(x),x(),h.append(s,p,v),e.append(h)}cu(()=>t.forEach(i=>i()));const n=document.createElement("button");return n.type="button",n.textContent="Restore defaults",n.onclick=()=>{Object.assign(Zt,Fs),Rl(!0)},e.append(n),e}function gb(){const r=document.createElement("dialog");r.id="settings",r.setAttribute("aria-label","Settings"),r.innerHTML=`<div><h2>Settings</h2><button aria-label="Close settings">×</button></div>
    <nav><button>Graphics</button><button>Controls</button><button>Audio</button></nav>`,document.body.append(r),r.querySelector("button").onclick=()=>r.close();const e=[mb(r),pb(r)],t=r.querySelectorAll("nav button");for(const n of t)n.onclick=()=>{e.forEach((i,s)=>i.hidden=n!==t[s]);for(const i of t)i.setAttribute("aria-pressed",i===n)};return t[0].click(),r}function vb(r,e){const t=document.createElement("div");t.id="gameMenu",t.innerHTML=`
    <div class="menuContent">
      <h1></h1>
      <nav aria-label="Game menu">
        <button data-do="play">Play</button>
        <button data-do="resume">Resume</button>
        <button data-do="settings">Settings</button>
        <button data-do="home">Back to Home Screen</button>
      </nav>
      <div role="status"></div>
    </div>`;const n=document.createElement("button");n.id="pause",n.title="Pause (Esc)",n.setAttribute("aria-label","Pause"),n.innerHTML='<svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor"><rect x="4" y="2" width="4" height="16" rx="1"/><rect x="12" y="2" width="4" height="16" rx="1"/></svg>',document.body.append(t,n);const i=gb(),s=[...t.querySelectorAll("button")],o=t.querySelector("[role=status]");let a;function c(h){for(const d of s)d.classList.toggle("chosen",d===h)}function f(h){var d;h==="pause"&&e(),a=h,t.dataset.screen=h,r.clear(),(d=document.activeElement)==null||d.blur(),document.pointerLockElement&&document.exitPointerLock(),document.body.classList.toggle("inMenu",h!=="game"),t.hidden=h==="game",n.hidden=!t.hidden,t.querySelector("h1").textContent=h==="pause"?"Paused":"Re:Green";for(const p of s){const v=p.dataset.do;p.hidden=h==="pause"?v==="play":["resume","home"].includes(v)}c(s.find(p=>!p.hidden))}n.onclick=()=>f("pause");for(const h of s)h.onpointerenter=h.onfocus=()=>c(h),h.onclick=()=>{switch(h.dataset.do){case"settings":i.showModal();break;case"play":case"resume":f("game");break;case"home":f("home");break}};return f("home"),t.inert=!0,{ready(){t.inert=!1},report(h){o.textContent=h},get active(){return a!=="game"},handle(h){var v;if(i.open)return!0;if(a==="game")return h.code!==Ot.pause||h.repeat?!1:(f("pause"),!0);h.code===Ot.pause&&a==="pause"&&f("game");const d=s.filter(x=>!x.hidden),p=d.findIndex(x=>x.classList.contains("chosen"));return["ArrowUp","ArrowDown","Enter","Space"].includes(h.code)&&(h.preventDefault(),h.code==="Enter"||h.code==="Space"?h.repeat||(v=d[p])==null||v.click():d[(p+(h.code==="ArrowDown"?1:-1)+d.length)%d.length].focus()),!0}}}const xa={bottle:'<rect x="18" y="3" width="12" height="6" rx="2" fill="#67eec5"/><path fill="#b5ecff" d="M19 10h10v4l6 6v21q0 4-5 4H18q-5 0-5-4V20l6-6z"/><path fill="#439cca" d="M13 24h22v12H13z"/>',can:'<rect x="10" y="6" width="28" height="36" rx="5" fill="#e6ebda"/><path fill="#ed794e" d="M10 13h28v23H10z"/><circle cx="24" cy="24" r="7" fill="#ffdf8e"/>',bag:'<path fill="#99a6be" d="M15 5h18l-5 10Q55 43 30 44H18Q-7 43 20 15z"/><path stroke="#f8d986" stroke-width="4" d="M16 15h16"/><path stroke="#d2deef" stroke-width="4" fill="none" d="M19 23q-7 8-5 13"/>',bucket:'<path d="M10 22Q9 -8 36 11L39 22" fill="none" stroke="#dceeee" stroke-width="3"/><path fill="#79bce5" d="M5 18H43L37 42H11Z"/><ellipse cx="24" cy="18" rx="18" ry="5" fill="#158fc6" stroke="#c1f4ff" stroke-width="3"/>'};for(const[r,e]of Object.entries(mi))xa[r]=`<path d="M3 34L9 23L20 12L31 15L45 32L32 40L13 39Z" fill="${e.color}" stroke="#f2c58b" stroke-width="2"/><path stroke="#ffda97" stroke-width="3" d="M14 28h5m8-6h4m-6 10h4"/>`;for(const[r,e]of Object.entries(Di))xa[r]=`<rect x="8" y="4" width="32" height="40" rx="4" fill="#f6dfb3"/><path stroke="#659447" stroke-width="4" d="M9 10h30M24 23v15l8-7"/><circle cx="24" cy="22" r="10" fill="${e.color}"/><circle cx="24" cy="22" r="4" fill="#895533"/>`;function $o(r){if(!r)return"Empty slot";const{name:e,detail:t}=Xn[r.type];return t?e+" · "+t:e}function _b(r,e,t,n){const i=e<En.hotbar;r.draggable=!!t&&n,r.title=$o(t);const s=i?"Hotbar "+(e+1):"Backpack "+(e+1-En.hotbar);r.setAttribute("aria-label",s+" "+r.title),r.innerHTML=i?"<sup>"+(e+1)+"</sup>":"",t&&(r.innerHTML+='<svg viewBox="0 0 48 48">'+xa[t.type]+"</svg>"),t!=null&&t.count&&(r.innerHTML+='<span class="qty">'+t.count+"</span>")}function yb(r,e){const t=document.createElement("div");t.id="inventory",t.innerHTML=`
    <div id="pack" hidden>
      <div class="packTitle">Backpack <span id="coins"></span><button id="closePack" aria-label="Close backpack">×</button></div>
      <div id="grid"></div>
      <div id="details" aria-live="polite"></div>
    </div>
    <div id="bar"><button id="more" title="Backpack (${qr(Ot.inventory)})" aria-label="Open backpack">...</button></div>
    <div id="actions" hidden></div>`,document.body.append(t);const n=b=>t.querySelector("#"+b),i=n("pack"),s=n("actions"),o=n("more");let a=null,c=null;const{items:f}=e;t.style.setProperty("--columns",En.columns);const h=f.map((b,_)=>{const g=document.createElement("button");return g.className="slot",_<En.hotbar?n("bar").insertBefore(g,o):n("grid").append(g),g.onclick=()=>{if(!Wn.enabled||i.hidden)return p(_);const T=c;if(c=null,T!==null&&T!==_)return e.swap(T,_);T===null&&f[_]&&(c=_),p(_)},g.oncontextmenu=T=>{var F;if(T.preventDefault(),i.hidden)return;p(_);const A=f[_];if(!((F=Xn[A==null?void 0:A.type])!=null&&F.recyclable))return;const E=document.createElement("button");E.textContent="Recycle (+"+En.recycleReward+" coin)",E.onclick=()=>{f[_]===A&&e.recycle(_)},s.replaceChildren(E),s.hidden=!1;const D=parseFloat(getComputedStyle(t).paddingLeft);s.style.left=Math.max(D,Math.min(T.clientX,innerWidth-s.offsetWidth-D))+"px",s.style.top=Math.max(D,Math.min(T.clientY,innerHeight-s.offsetHeight-D))+"px"},g.ondragstart=T=>{if(i.hidden||!f[_])return T.preventDefault();a=_,T.dataTransfer.setData("text/plain",String(_)),T.dataTransfer.effectAllowed="move",p(_)},g.ondragover=T=>{a!==null&&(T.preventDefault(),g.classList.add("target"))},g.ondragleave=()=>g.classList.remove("target"),g.ondragend=d,g.ondrop=T=>{T.preventDefault(),a!==null&&(e.swap(a,_),d())},g});function d(){a=null,h.forEach(b=>b.classList.remove("target"))}function p(b){var T,A;s.hidden=!0,e.select(b),h.forEach((E,D)=>E.classList.toggle("selected",D===b));const _=f[b];if(Wn.enabled&&!i.hidden){const E=n("details");if(E.textContent=c===null?"Tap an item to move it":$o(_)+" - Tap destination",(T=Xn[_==null?void 0:_.type])!=null&&T.recyclable){const D=document.createElement("button");D.textContent="Recycle +"+En.recycleReward,D.onclick=()=>{c=null,e.recycle(b)},E.replaceChildren($o(_)+" ",D)}return}const g=(A=Xn[_==null?void 0:_.type])!=null&&A.recyclable?"Right-click to recycle":(_==null?void 0:_.type)==="bucket"?"One bucket waters one plant":"Select in hotbar to plant";n("details").textContent=_?$o(_)+" · "+g:"Drag items between slots"}function v(){const{coins:b,selected:_}=e;h.forEach((g,T)=>_b(g,T,f[T],!i.hidden&&!Wn.enabled)),n("coins").textContent=b+(b===1?" coin":" coins"),p(_)}function x(){c=null,r.clear(),d(),i.hidden=!i.hidden,o.hidden=!i.hidden,document.body.classList.toggle("packing",!i.hidden),!i.hidden&&document.pointerLockElement&&document.exitPointerLock(),i.hidden&&e.selected>=En.hotbar&&e.select(0),v()}return o.onclick=n("closePack").onclick=x,document.addEventListener("pointerdown",b=>{s.contains(b.target)||(s.hidden=!0)}),e.subscribe(v),v(),{get open(){return!i.hidden},handle(b){if(b.code===Ot.inventory||b.code==="Escape"&&!i.hidden)return b.preventDefault(),b.repeat||(b.code==="Escape"&&!s.hidden?s.hidden=!0:x()),!0;const _=Number(b.code.replace("Digit",""));return _>=1&&_<=En.hotbar&&p(_-1),!i.hidden}}}const Fl={Soil:[],Seed:[],Others:[]};for(const[r,e]of Object.entries(Xn))e.category&&Fl[e.category].push({id:r,...e});function xb(r){const e=document.createElement("dialog");e.id="shop",e.setAttribute("aria-label","Shop"),e.innerHTML=`
    <div class="shopTop"><strong id="balance"></strong><button aria-label="Close shop">×</button></div>
    <h2>Garden Shop</h2><nav></nav><div id="products"></div><div id="receipt" role="status"></div>`,document.body.append(e);const t=s=>e.querySelector(s);t(".shopTop button").onclick=()=>e.close();function n(){t("#balance").textContent=r.coins+(r.coins===1?" coin":" coins")}function i(s){t("#receipt").textContent="";for(const o of t("nav").children)o.setAttribute("aria-pressed",o.textContent===s);t("#products").replaceChildren();for(const{id:o,name:a,effect:c,price:f}of Fl[s]){const h=document.createElement("div");h.className="product",h.innerHTML=`<svg viewBox="0 0 48 48">${xa[o]}</svg>
        <div><strong>${a}</strong><p>${c}</p></div>
        <span>${f} ${f===1?"coin":"coins"}</span><button>Buy</button>`;const d=h.querySelector("button");d.onclick=()=>{const p=r.buy(o);n(),t("#receipt").textContent=p||"Purchased "+a+" · "+r.quantity(o)+" owned"},t("#products").append(h)}}for(const s of Object.keys(Fl)){const o=document.createElement("button");o.textContent=s,o.onclick=()=>i(s),t("nav").append(o)}return{get open(){return e.open},close(){e.close()},show(){n(),i("Soil"),e.showModal()}}}function Mb(){const r=document.querySelector("output"),e=document.querySelector("#count"),t=document.querySelector("progress");return{update(n,i){e.textContent=n+" / "+i+" collected",t.max=i,t.value=n},showPrompt(n,i,s){const o=s.complete&&!i.near;let a="";!n.active&&!Wn.enabled&&(o?a="Village restored! Press "+qr(Ot.reset)+" to replay":i.near?a=qr(Ot.shop)+" · Shop":s.nearby()&&(a=qr(Ot.collect)+" · Pick up litter")),r.textContent!==a&&(r.textContent=a,r.classList.toggle("interaction",!!a&&!o)),r.hidden=!a}}}function bb({garden:r,inventory:e,cleanup:t,player:n,view:i,keys:s}){return{reset(){s.clear(),e.reset(),r.reset(),t.restore(),n.reset(),i.reset()},snapshot(){return{map:"medvil",inventory:e.snapshot(),plots:r.snapshot(),litter:t.snapshot(),...n.snapshot(),...i.snapshot()}},restore(o){e.restore(o.inventory),r.restore(o.plots,o.map!=="medvil"),t.restore(o.litter),o.map==="medvil"&&(n.restore(o),i.restore(o))}}}function Sb({keys:r,shop:e,backpack:t,menus:n,garden:i,cleanup:s,player:o,reset:a}){window.onkeydown=c=>{!e.open&&!t.open&&n.handle(c)||e.handle(c,!i.active&&!t.open)||t.handle(c)||i.handle(c)||(r.add(c.code),c.code===Ot.jump&&c.preventDefault(),!c.repeat&&(c.code===Ot.perspective&&jh(),c.code===Ot.reset&&a(),c.code===Ot.jump&&o.jump(),!i.active&&c.code===Ot.collect&&s.collect()))},window.onkeyup=c=>r.delete(c.code),window.onblur=()=>r.clear()}function Eb(r,e,t){const n=new bg;r.setAnimationLoop(()=>{const i=n.getDelta();e()||t(Math.min(.05,i),i)})}async function Tb(){const{renderer:r,camera:e,scene:t,lighting:n}=Px(),i=await BM(t),[s,o]=await Promise.all([GM(t,i),qM(t,i)]),a=bx(i.map,o),c=await $M(t,i,s.blocked),f=await Qx(r,t,e,n,i.map,a),h=new Set,d=Mb(),p=JM(),v=yb(h,p),x=ab(xb(p),h,c),b=QM(o.pickups,c,p,d),_=r.domElement,g=ob(t,e,_,p,v,h,s.blocked,i),T=ZM(_,e,c,i,g),A=bb({garden:g,inventory:p,cleanup:b,player:c,view:T,keys:h});A.reset();const E=vb(h,()=>D()),D=await db(A.snapshot,A.restore,()=>!E.active,E.report);E.ready(),Sb({keys:h,shop:x,backpack:v,menus:E,garden:g,cleanup:b,player:c,reset:A.reset});const F=()=>E.active||v.open||x.open,O=xx({canvas:_,view:T,player:c,shop:x,cleanup:b,garden:g,reset:A.reset,paused:F});Eb(r,()=>{const z=F();return z&&O.cancel(),z},(z,P)=>{s.tick(z),c.tick(z,h,T.yaw,O.axis,O.sprinting),O.update(),T.update(),g.tick(P),d.showPrompt(g,x,b),f(P)})}Tb().catch(r=>{document.querySelector("output").textContent="Could not load game. See console.",console.error(r)});
