(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const s of i)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function t(i){const s={};return i.integrity&&(s.integrity=i.integrity),i.referrerPolicy&&(s.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?s.credentials="include":i.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(i){if(i.ep)return;i.ep=!0;const s=t(i);fetch(i.href,s)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const vl="180",Bd=0,_u=1,kd=2,Vh=1,Gh=2,Mi=3,Ti=0,wn=1,kn=2,Gi=0,Vr=1,vu=2,yu=3,xu=4,zd=5,cr=100,Hd=101,Vd=102,Gd=103,Wd=104,Xd=200,Kd=201,jd=202,qd=203,Mc=204,Sc=205,Yd=206,$d=207,Zd=208,Jd=209,Qd=210,ep=211,tp=212,np=213,ip=214,bc=0,Ga=1,Ec=2,Xr=3,Tc=4,wc=5,Ac=6,Rc=7,Wh=0,rp=1,sp=2,Wi=0,ap=1,op=2,cp=3,Xh=4,lp=5,up=6,hp=7,Mu="attached",fp="detached",Kh=300,Kr=301,jr=302,Cc=303,Pc=304,Ja=306,fr=1e3,Vi=1001,Wa=1002,Sn=1003,jh=1004,ws=1005,Tn=1006,Fa=1007,ai=1008,Qn=1009,qh=1010,Yh=1011,Ds=1012,yl=1013,dr=1014,$n=1015,Qr=1016,xl=1017,Ml=1018,Ls=1020,$h=35902,Zh=35899,Jh=1021,Qh=1022,zn=1023,Us=1026,Ns=1027,Sl=1028,bl=1029,ef=1030,El=1031,Tl=1033,Oa=33776,Ba=33777,ka=33778,za=33779,Ic=35840,Dc=35841,Lc=35842,Uc=35843,Nc=36196,Fc=37492,Oc=37496,Bc=37808,kc=37809,zc=37810,Hc=37811,Vc=37812,Gc=37813,Wc=37814,Xc=37815,Kc=37816,jc=37817,qc=37818,Yc=37819,$c=37820,Zc=37821,Jc=36492,Qc=36494,el=36495,tl=36283,nl=36284,il=36285,rl=36286,dp=2200,pp=2201,mp=2202,Fs=2300,Os=2301,Fo=2302,Br=2400,kr=2401,Xa=2402,wl=2500,gp=2501,_p=0,tf=1,sl=2,vp=3200,yp=3201,nf=0,xp=1,Hi="",ln="srgb",En="srgb-linear",Ka="linear",Bt="srgb",xr=7680,Su=519,Mp=512,Sp=513,bp=514,rf=515,Ep=516,Tp=517,wp=518,Ap=519,al=35044,bu="300 es",oi=2e3,ja=2001;class pr{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const i=n[e];if(i!==void 0){const s=i.indexOf(t);s!==-1&&i.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const i=n.slice(0);for(let s=0,a=i.length;s<a;s++)i[s].call(this,e);e.target=null}}}const mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Eu=1234567;const Cs=Math.PI/180,qr=180/Math.PI;function Zn(){const r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(mn[r&255]+mn[r>>8&255]+mn[r>>16&255]+mn[r>>24&255]+"-"+mn[e&255]+mn[e>>8&255]+"-"+mn[e>>16&15|64]+mn[e>>24&255]+"-"+mn[t&63|128]+mn[t>>8&255]+"-"+mn[t>>16&255]+mn[t>>24&255]+mn[n&255]+mn[n>>8&255]+mn[n>>16&255]+mn[n>>24&255]).toLowerCase()}function Tt(r,e,t){return Math.max(e,Math.min(t,r))}function Al(r,e){return(r%e+e)%e}function Rp(r,e,t,n,i){return n+(r-e)*(i-n)/(t-e)}function Cp(r,e,t){return r!==e?(t-r)/(e-r):0}function Ps(r,e,t){return(1-t)*r+t*e}function Pp(r,e,t,n){return Ps(r,e,1-Math.exp(-t*n))}function Ip(r,e=1){return e-Math.abs(Al(r,e*2)-e)}function Dp(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*(3-2*r))}function Lp(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*r*(r*(r*6-15)+10))}function Up(r,e){return r+Math.floor(Math.random()*(e-r+1))}function Np(r,e){return r+Math.random()*(e-r)}function Fp(r){return r*(.5-Math.random())}function Op(r){r!==void 0&&(Eu=r);let e=Eu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Bp(r){return r*Cs}function kp(r){return r*qr}function zp(r){return(r&r-1)===0&&r!==0}function Hp(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function Vp(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function Gp(r,e,t,n,i){const s=Math.cos,a=Math.sin,o=s(t/2),u=a(t/2),h=s((e+n)/2),p=a((e+n)/2),d=s((e-n)/2),m=a((e-n)/2),_=s((n-e)/2),S=a((n-e)/2);switch(i){case"XYX":r.set(o*p,u*d,u*m,o*h);break;case"YZY":r.set(u*m,o*p,u*d,o*h);break;case"ZXZ":r.set(u*d,u*m,o*p,o*h);break;case"XZX":r.set(o*p,u*S,u*_,o*h);break;case"YXY":r.set(u*_,o*p,u*S,o*h);break;case"ZYZ":r.set(u*S,u*_,o*p,o*h);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function jn(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function Ot(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}const lr={DEG2RAD:Cs,RAD2DEG:qr,generateUUID:Zn,clamp:Tt,euclideanModulo:Al,mapLinear:Rp,inverseLerp:Cp,lerp:Ps,damp:Pp,pingpong:Ip,smoothstep:Dp,smootherstep:Lp,randInt:Up,randFloat:Np,randFloatSpread:Fp,seededRandom:Op,degToRad:Bp,radToDeg:kp,isPowerOfTwo:zp,ceilPowerOfTwo:Hp,floorPowerOfTwo:Vp,setQuaternionFromProperEuler:Gp,normalize:Ot,denormalize:jn};class vt{constructor(e=0,t=0){vt.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Tt(this.x,e.x,t.x),this.y=Tt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Tt(this.x,e,t),this.y=Tt(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Tt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*i+e.x,this.y=s*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Jn{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,a,o){let u=n[i+0],h=n[i+1],p=n[i+2],d=n[i+3];const m=s[a+0],_=s[a+1],S=s[a+2],M=s[a+3];if(o===0){e[t+0]=u,e[t+1]=h,e[t+2]=p,e[t+3]=d;return}if(o===1){e[t+0]=m,e[t+1]=_,e[t+2]=S,e[t+3]=M;return}if(d!==M||u!==m||h!==_||p!==S){let y=1-o;const g=u*m+h*_+p*S+d*M,C=g>=0?1:-1,I=1-g*g;if(I>Number.EPSILON){const D=Math.sqrt(I),F=Math.atan2(D,g*C);y=Math.sin(y*F)/D,o=Math.sin(o*F)/D}const E=o*C;if(u=u*y+m*E,h=h*y+_*E,p=p*y+S*E,d=d*y+M*E,y===1-o){const D=1/Math.sqrt(u*u+h*h+p*p+d*d);u*=D,h*=D,p*=D,d*=D}}e[t]=u,e[t+1]=h,e[t+2]=p,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,i,s,a){const o=n[i],u=n[i+1],h=n[i+2],p=n[i+3],d=s[a],m=s[a+1],_=s[a+2],S=s[a+3];return e[t]=o*S+p*d+u*_-h*m,e[t+1]=u*S+p*m+h*d-o*_,e[t+2]=h*S+p*_+o*m-u*d,e[t+3]=p*S-o*d-u*m-h*_,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,i=e._y,s=e._z,a=e._order,o=Math.cos,u=Math.sin,h=o(n/2),p=o(i/2),d=o(s/2),m=u(n/2),_=u(i/2),S=u(s/2);switch(a){case"XYZ":this._x=m*p*d+h*_*S,this._y=h*_*d-m*p*S,this._z=h*p*S+m*_*d,this._w=h*p*d-m*_*S;break;case"YXZ":this._x=m*p*d+h*_*S,this._y=h*_*d-m*p*S,this._z=h*p*S-m*_*d,this._w=h*p*d+m*_*S;break;case"ZXY":this._x=m*p*d-h*_*S,this._y=h*_*d+m*p*S,this._z=h*p*S+m*_*d,this._w=h*p*d-m*_*S;break;case"ZYX":this._x=m*p*d-h*_*S,this._y=h*_*d+m*p*S,this._z=h*p*S-m*_*d,this._w=h*p*d+m*_*S;break;case"YZX":this._x=m*p*d+h*_*S,this._y=h*_*d+m*p*S,this._z=h*p*S-m*_*d,this._w=h*p*d-m*_*S;break;case"XZY":this._x=m*p*d-h*_*S,this._y=h*_*d-m*p*S,this._z=h*p*S+m*_*d,this._w=h*p*d+m*_*S;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],i=t[4],s=t[8],a=t[1],o=t[5],u=t[9],h=t[2],p=t[6],d=t[10],m=n+o+d;if(m>0){const _=.5/Math.sqrt(m+1);this._w=.25/_,this._x=(p-u)*_,this._y=(s-h)*_,this._z=(a-i)*_}else if(n>o&&n>d){const _=2*Math.sqrt(1+n-o-d);this._w=(p-u)/_,this._x=.25*_,this._y=(i+a)/_,this._z=(s+h)/_}else if(o>d){const _=2*Math.sqrt(1+o-n-d);this._w=(s-h)/_,this._x=(i+a)/_,this._y=.25*_,this._z=(u+p)/_}else{const _=2*Math.sqrt(1+d-n-o);this._w=(a-i)/_,this._x=(s+h)/_,this._y=(u+p)/_,this._z=.25*_}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Tt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,i=e._y,s=e._z,a=e._w,o=t._x,u=t._y,h=t._z,p=t._w;return this._x=n*p+a*o+i*h-s*u,this._y=i*p+a*u+s*o-n*h,this._z=s*p+a*h+n*u-i*o,this._w=a*p-n*o-i*u-s*h,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,i=this._y,s=this._z,a=this._w;let o=a*e._w+n*e._x+i*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=i,this._z=s,this;const u=1-o*o;if(u<=Number.EPSILON){const _=1-t;return this._w=_*a+t*this._w,this._x=_*n+t*this._x,this._y=_*i+t*this._y,this._z=_*s+t*this._z,this.normalize(),this}const h=Math.sqrt(u),p=Math.atan2(h,o),d=Math.sin((1-t)*p)/h,m=Math.sin(t*p)/h;return this._w=a*d+this._w*m,this._x=n*d+this._x*m,this._y=i*d+this._y*m,this._z=s*d+this._z*m,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class G{constructor(e=0,t=0,n=0){G.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Tu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Tu.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,i=this.z,s=e.x,a=e.y,o=e.z,u=e.w,h=2*(a*i-o*n),p=2*(o*t-s*i),d=2*(s*n-a*t);return this.x=t+u*h+a*d-o*p,this.y=n+u*p+o*h-s*d,this.z=i+u*d+s*p-a*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Tt(this.x,e.x,t.x),this.y=Tt(this.y,e.y,t.y),this.z=Tt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Tt(this.x,e,t),this.y=Tt(this.y,e,t),this.z=Tt(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,i=e.y,s=e.z,a=t.x,o=t.y,u=t.z;return this.x=i*u-s*o,this.y=s*a-n*u,this.z=n*o-i*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Oo.copy(this).projectOnVector(e),this.sub(Oo)}reflect(e){return this.sub(Oo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Tt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Oo=new G,Tu=new Jn;class yt{constructor(e,t,n,i,s,a,o,u,h){yt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,a,o,u,h)}set(e,t,n,i,s,a,o,u,h){const p=this.elements;return p[0]=e,p[1]=i,p[2]=o,p[3]=t,p[4]=s,p[5]=u,p[6]=n,p[7]=a,p[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,s=this.elements,a=n[0],o=n[3],u=n[6],h=n[1],p=n[4],d=n[7],m=n[2],_=n[5],S=n[8],M=i[0],y=i[3],g=i[6],C=i[1],I=i[4],E=i[7],D=i[2],F=i[5],O=i[8];return s[0]=a*M+o*C+u*D,s[3]=a*y+o*I+u*F,s[6]=a*g+o*E+u*O,s[1]=h*M+p*C+d*D,s[4]=h*y+p*I+d*F,s[7]=h*g+p*E+d*O,s[2]=m*M+_*C+S*D,s[5]=m*y+_*I+S*F,s[8]=m*g+_*E+S*O,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],u=e[6],h=e[7],p=e[8];return t*a*p-t*o*h-n*s*p+n*o*u+i*s*h-i*a*u}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],u=e[6],h=e[7],p=e[8],d=p*a-o*h,m=o*u-p*s,_=h*s-a*u,S=t*d+n*m+i*_;if(S===0)return this.set(0,0,0,0,0,0,0,0,0);const M=1/S;return e[0]=d*M,e[1]=(i*h-p*n)*M,e[2]=(o*n-i*a)*M,e[3]=m*M,e[4]=(p*t-i*u)*M,e[5]=(i*s-o*t)*M,e[6]=_*M,e[7]=(n*u-h*t)*M,e[8]=(a*t-n*s)*M,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,a,o){const u=Math.cos(s),h=Math.sin(s);return this.set(n*u,n*h,-n*(u*a+h*o)+a+e,-i*h,i*u,-i*(-h*a+u*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Bo.makeScale(e,t)),this}rotate(e){return this.premultiply(Bo.makeRotation(-e)),this}translate(e,t){return this.premultiply(Bo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Bo=new yt;function sf(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function Bs(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function Wp(){const r=Bs("canvas");return r.style.display="block",r}const wu={};function ks(r){r in wu||(wu[r]=!0,console.warn(r))}function Xp(r,e,t){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(e,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}const Au=new yt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ru=new yt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Kp(){const r={enabled:!0,workingColorSpace:En,spaces:{},convert:function(i,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===Bt&&(i.r=Ei(i.r),i.g=Ei(i.g),i.b=Ei(i.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Bt&&(i.r=Gr(i.r),i.g=Gr(i.g),i.b=Gr(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Hi?Ka:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,a){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,s){return ks("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),r.workingToColorSpace(i,s)},toWorkingColorSpace:function(i,s){return ks("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),r.colorSpaceToWorking(i,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[En]:{primaries:e,whitePoint:n,transfer:Ka,toXYZ:Au,fromXYZ:Ru,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:ln},outputColorSpaceConfig:{drawingBufferColorSpace:ln}},[ln]:{primaries:e,whitePoint:n,transfer:Bt,toXYZ:Au,fromXYZ:Ru,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:ln}}}),r}const Dt=Kp();function Ei(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function Gr(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}let Mr;class jp{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Mr===void 0&&(Mr=Bs("canvas")),Mr.width=e.width,Mr.height=e.height;const i=Mr.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=Mr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Bs("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let a=0;a<s.length;a++)s[a]=Ei(s[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ei(t[n]/255)*255):t[n]=Ei(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let qp=0;class Rl{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:qp++}),this.uuid=Zn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?s.push(ko(i[a].image)):s.push(ko(i[a]))}else s=ko(i);n.url=s}return t||(e.images[this.uuid]=n),n}}function ko(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?jp.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Yp=0;const zo=new G;class an extends pr{constructor(e=an.DEFAULT_IMAGE,t=an.DEFAULT_MAPPING,n=Vi,i=Vi,s=Tn,a=ai,o=zn,u=Qn,h=an.DEFAULT_ANISOTROPY,p=Hi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Yp++}),this.uuid=Zn(),this.name="",this.source=new Rl(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=a,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=u,this.offset=new vt(0,0),this.repeat=new vt(1,1),this.center=new vt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new yt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(zo).x}get height(){return this.source.getSize(zo).y}get depth(){return this.source.getSize(zo).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Kh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case fr:e.x=e.x-Math.floor(e.x);break;case Vi:e.x=e.x<0?0:1;break;case Wa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case fr:e.y=e.y-Math.floor(e.y);break;case Vi:e.y=e.y<0?0:1;break;case Wa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}an.DEFAULT_IMAGE=null;an.DEFAULT_MAPPING=Kh;an.DEFAULT_ANISOTROPY=1;class Ut{constructor(e=0,t=0,n=0,i=1){Ut.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,s;const u=e.elements,h=u[0],p=u[4],d=u[8],m=u[1],_=u[5],S=u[9],M=u[2],y=u[6],g=u[10];if(Math.abs(p-m)<.01&&Math.abs(d-M)<.01&&Math.abs(S-y)<.01){if(Math.abs(p+m)<.1&&Math.abs(d+M)<.1&&Math.abs(S+y)<.1&&Math.abs(h+_+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const I=(h+1)/2,E=(_+1)/2,D=(g+1)/2,F=(p+m)/4,O=(d+M)/4,z=(S+y)/4;return I>E&&I>D?I<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(I),i=F/n,s=O/n):E>D?E<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(E),n=F/i,s=z/i):D<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(D),n=O/s,i=z/s),this.set(n,i,s,t),this}let C=Math.sqrt((y-S)*(y-S)+(d-M)*(d-M)+(m-p)*(m-p));return Math.abs(C)<.001&&(C=1),this.x=(y-S)/C,this.y=(d-M)/C,this.z=(m-p)/C,this.w=Math.acos((h+_+g-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Tt(this.x,e.x,t.x),this.y=Tt(this.y,e.y,t.y),this.z=Tt(this.z,e.z,t.z),this.w=Tt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Tt(this.x,e,t),this.y=Tt(this.y,e,t),this.z=Tt(this.z,e,t),this.w=Tt(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class $p extends pr{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Tn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Ut(0,0,e,t),this.scissorTest=!1,this.viewport=new Ut(0,0,e,t);const i={width:e,height:t,depth:n.depth},s=new an(i);this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){const t={minFilter:Tn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const i=Object.assign({},e.textures[t].image);this.textures[t].source=new Rl(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Xi extends $p{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class af extends an{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Sn,this.minFilter=Sn,this.wrapR=Vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Zp extends an{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Sn,this.minFilter=Sn,this.wrapR=Vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ei{constructor(e=new G(1/0,1/0,1/0),t=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Wn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Wn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Wn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Wn):Wn.fromBufferAttribute(s,a),Wn.applyMatrix4(e.matrixWorld),this.expandByPoint(Wn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),la.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),la.copy(n.boundingBox)),la.applyMatrix4(e.matrixWorld),this.union(la)}const i=e.children;for(let s=0,a=i.length;s<a;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Wn),Wn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(_s),ua.subVectors(this.max,_s),Sr.subVectors(e.a,_s),br.subVectors(e.b,_s),Er.subVectors(e.c,_s),Li.subVectors(br,Sr),Ui.subVectors(Er,br),Qi.subVectors(Sr,Er);let t=[0,-Li.z,Li.y,0,-Ui.z,Ui.y,0,-Qi.z,Qi.y,Li.z,0,-Li.x,Ui.z,0,-Ui.x,Qi.z,0,-Qi.x,-Li.y,Li.x,0,-Ui.y,Ui.x,0,-Qi.y,Qi.x,0];return!Ho(t,Sr,br,Er,ua)||(t=[1,0,0,0,1,0,0,0,1],!Ho(t,Sr,br,Er,ua))?!1:(ha.crossVectors(Li,Ui),t=[ha.x,ha.y,ha.z],Ho(t,Sr,br,Er,ua))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Wn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Wn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(mi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),mi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),mi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),mi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),mi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),mi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),mi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),mi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(mi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const mi=[new G,new G,new G,new G,new G,new G,new G,new G],Wn=new G,la=new ei,Sr=new G,br=new G,Er=new G,Li=new G,Ui=new G,Qi=new G,_s=new G,ua=new G,ha=new G,er=new G;function Ho(r,e,t,n,i){for(let s=0,a=r.length-3;s<=a;s+=3){er.fromArray(r,s);const o=i.x*Math.abs(er.x)+i.y*Math.abs(er.y)+i.z*Math.abs(er.z),u=e.dot(er),h=t.dot(er),p=n.dot(er);if(Math.max(-Math.max(u,h,p),Math.min(u,h,p))>o)return!1}return!0}const Jp=new ei,vs=new G,Vo=new G;class fi{constructor(e=new G,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Jp.setFromPoints(e).getCenter(n);let i=0;for(let s=0,a=e.length;s<a;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;vs.subVectors(e,this.center);const t=vs.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(vs,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Vo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(vs.copy(e.center).add(Vo)),this.expandByPoint(vs.copy(e.center).sub(Vo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const gi=new G,Go=new G,fa=new G,Ni=new G,Wo=new G,da=new G,Xo=new G;class zs{constructor(e=new G,t=new G(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,gi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=gi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(gi.copy(this.origin).addScaledVector(this.direction,t),gi.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Go.copy(e).add(t).multiplyScalar(.5),fa.copy(t).sub(e).normalize(),Ni.copy(this.origin).sub(Go);const s=e.distanceTo(t)*.5,a=-this.direction.dot(fa),o=Ni.dot(this.direction),u=-Ni.dot(fa),h=Ni.lengthSq(),p=Math.abs(1-a*a);let d,m,_,S;if(p>0)if(d=a*u-o,m=a*o-u,S=s*p,d>=0)if(m>=-S)if(m<=S){const M=1/p;d*=M,m*=M,_=d*(d+a*m+2*o)+m*(a*d+m+2*u)+h}else m=s,d=Math.max(0,-(a*m+o)),_=-d*d+m*(m+2*u)+h;else m=-s,d=Math.max(0,-(a*m+o)),_=-d*d+m*(m+2*u)+h;else m<=-S?(d=Math.max(0,-(-a*s+o)),m=d>0?-s:Math.min(Math.max(-s,-u),s),_=-d*d+m*(m+2*u)+h):m<=S?(d=0,m=Math.min(Math.max(-s,-u),s),_=m*(m+2*u)+h):(d=Math.max(0,-(a*s+o)),m=d>0?s:Math.min(Math.max(-s,-u),s),_=-d*d+m*(m+2*u)+h);else m=a>0?-s:s,d=Math.max(0,-(a*m+o)),_=-d*d+m*(m+2*u)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(Go).addScaledVector(fa,m),_}intersectSphere(e,t){gi.subVectors(e.center,this.origin);const n=gi.dot(this.direction),i=gi.dot(gi)-n*n,s=e.radius*e.radius;if(i>s)return null;const a=Math.sqrt(s-i),o=n-a,u=n+a;return u<0?null:o<0?this.at(u,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,s,a,o,u;const h=1/this.direction.x,p=1/this.direction.y,d=1/this.direction.z,m=this.origin;return h>=0?(n=(e.min.x-m.x)*h,i=(e.max.x-m.x)*h):(n=(e.max.x-m.x)*h,i=(e.min.x-m.x)*h),p>=0?(s=(e.min.y-m.y)*p,a=(e.max.y-m.y)*p):(s=(e.max.y-m.y)*p,a=(e.min.y-m.y)*p),n>a||s>i||((s>n||isNaN(n))&&(n=s),(a<i||isNaN(i))&&(i=a),d>=0?(o=(e.min.z-m.z)*d,u=(e.max.z-m.z)*d):(o=(e.max.z-m.z)*d,u=(e.min.z-m.z)*d),n>u||o>i)||((o>n||n!==n)&&(n=o),(u<i||i!==i)&&(i=u),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,gi)!==null}intersectTriangle(e,t,n,i,s){Wo.subVectors(t,e),da.subVectors(n,e),Xo.crossVectors(Wo,da);let a=this.direction.dot(Xo),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Ni.subVectors(this.origin,e);const u=o*this.direction.dot(da.crossVectors(Ni,da));if(u<0)return null;const h=o*this.direction.dot(Wo.cross(Ni));if(h<0||u+h>a)return null;const p=-o*Ni.dot(Xo);return p<0?null:this.at(p/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class xt{constructor(e,t,n,i,s,a,o,u,h,p,d,m,_,S,M,y){xt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,a,o,u,h,p,d,m,_,S,M,y)}set(e,t,n,i,s,a,o,u,h,p,d,m,_,S,M,y){const g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=i,g[1]=s,g[5]=a,g[9]=o,g[13]=u,g[2]=h,g[6]=p,g[10]=d,g[14]=m,g[3]=_,g[7]=S,g[11]=M,g[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new xt().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,i=1/Tr.setFromMatrixColumn(e,0).length(),s=1/Tr.setFromMatrixColumn(e,1).length(),a=1/Tr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,i=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),u=Math.cos(i),h=Math.sin(i),p=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){const m=a*p,_=a*d,S=o*p,M=o*d;t[0]=u*p,t[4]=-u*d,t[8]=h,t[1]=_+S*h,t[5]=m-M*h,t[9]=-o*u,t[2]=M-m*h,t[6]=S+_*h,t[10]=a*u}else if(e.order==="YXZ"){const m=u*p,_=u*d,S=h*p,M=h*d;t[0]=m+M*o,t[4]=S*o-_,t[8]=a*h,t[1]=a*d,t[5]=a*p,t[9]=-o,t[2]=_*o-S,t[6]=M+m*o,t[10]=a*u}else if(e.order==="ZXY"){const m=u*p,_=u*d,S=h*p,M=h*d;t[0]=m-M*o,t[4]=-a*d,t[8]=S+_*o,t[1]=_+S*o,t[5]=a*p,t[9]=M-m*o,t[2]=-a*h,t[6]=o,t[10]=a*u}else if(e.order==="ZYX"){const m=a*p,_=a*d,S=o*p,M=o*d;t[0]=u*p,t[4]=S*h-_,t[8]=m*h+M,t[1]=u*d,t[5]=M*h+m,t[9]=_*h-S,t[2]=-h,t[6]=o*u,t[10]=a*u}else if(e.order==="YZX"){const m=a*u,_=a*h,S=o*u,M=o*h;t[0]=u*p,t[4]=M-m*d,t[8]=S*d+_,t[1]=d,t[5]=a*p,t[9]=-o*p,t[2]=-h*p,t[6]=_*d+S,t[10]=m-M*d}else if(e.order==="XZY"){const m=a*u,_=a*h,S=o*u,M=o*h;t[0]=u*p,t[4]=-d,t[8]=h*p,t[1]=m*d+M,t[5]=a*p,t[9]=_*d-S,t[2]=S*d-_,t[6]=o*p,t[10]=M*d+m}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Qp,e,em)}lookAt(e,t,n){const i=this.elements;return In.subVectors(e,t),In.lengthSq()===0&&(In.z=1),In.normalize(),Fi.crossVectors(n,In),Fi.lengthSq()===0&&(Math.abs(n.z)===1?In.x+=1e-4:In.z+=1e-4,In.normalize(),Fi.crossVectors(n,In)),Fi.normalize(),pa.crossVectors(In,Fi),i[0]=Fi.x,i[4]=pa.x,i[8]=In.x,i[1]=Fi.y,i[5]=pa.y,i[9]=In.y,i[2]=Fi.z,i[6]=pa.z,i[10]=In.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,s=this.elements,a=n[0],o=n[4],u=n[8],h=n[12],p=n[1],d=n[5],m=n[9],_=n[13],S=n[2],M=n[6],y=n[10],g=n[14],C=n[3],I=n[7],E=n[11],D=n[15],F=i[0],O=i[4],z=i[8],R=i[12],A=i[1],H=i[5],Y=i[9],ie=i[13],re=i[2],oe=i[6],X=i[10],pe=i[14],Q=i[3],Se=i[7],Re=i[11],ze=i[15];return s[0]=a*F+o*A+u*re+h*Q,s[4]=a*O+o*H+u*oe+h*Se,s[8]=a*z+o*Y+u*X+h*Re,s[12]=a*R+o*ie+u*pe+h*ze,s[1]=p*F+d*A+m*re+_*Q,s[5]=p*O+d*H+m*oe+_*Se,s[9]=p*z+d*Y+m*X+_*Re,s[13]=p*R+d*ie+m*pe+_*ze,s[2]=S*F+M*A+y*re+g*Q,s[6]=S*O+M*H+y*oe+g*Se,s[10]=S*z+M*Y+y*X+g*Re,s[14]=S*R+M*ie+y*pe+g*ze,s[3]=C*F+I*A+E*re+D*Q,s[7]=C*O+I*H+E*oe+D*Se,s[11]=C*z+I*Y+E*X+D*Re,s[15]=C*R+I*ie+E*pe+D*ze,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],a=e[1],o=e[5],u=e[9],h=e[13],p=e[2],d=e[6],m=e[10],_=e[14],S=e[3],M=e[7],y=e[11],g=e[15];return S*(+s*u*d-i*h*d-s*o*m+n*h*m+i*o*_-n*u*_)+M*(+t*u*_-t*h*m+s*a*m-i*a*_+i*h*p-s*u*p)+y*(+t*h*d-t*o*_-s*a*d+n*a*_+s*o*p-n*h*p)+g*(-i*o*p-t*u*d+t*o*m+i*a*d-n*a*m+n*u*p)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],u=e[6],h=e[7],p=e[8],d=e[9],m=e[10],_=e[11],S=e[12],M=e[13],y=e[14],g=e[15],C=d*y*h-M*m*h+M*u*_-o*y*_-d*u*g+o*m*g,I=S*m*h-p*y*h-S*u*_+a*y*_+p*u*g-a*m*g,E=p*M*h-S*d*h+S*o*_-a*M*_-p*o*g+a*d*g,D=S*d*u-p*M*u-S*o*m+a*M*m+p*o*y-a*d*y,F=t*C+n*I+i*E+s*D;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const O=1/F;return e[0]=C*O,e[1]=(M*m*s-d*y*s-M*i*_+n*y*_+d*i*g-n*m*g)*O,e[2]=(o*y*s-M*u*s+M*i*h-n*y*h-o*i*g+n*u*g)*O,e[3]=(d*u*s-o*m*s-d*i*h+n*m*h+o*i*_-n*u*_)*O,e[4]=I*O,e[5]=(p*y*s-S*m*s+S*i*_-t*y*_-p*i*g+t*m*g)*O,e[6]=(S*u*s-a*y*s-S*i*h+t*y*h+a*i*g-t*u*g)*O,e[7]=(a*m*s-p*u*s+p*i*h-t*m*h-a*i*_+t*u*_)*O,e[8]=E*O,e[9]=(S*d*s-p*M*s-S*n*_+t*M*_+p*n*g-t*d*g)*O,e[10]=(a*M*s-S*o*s+S*n*h-t*M*h-a*n*g+t*o*g)*O,e[11]=(p*o*s-a*d*s-p*n*h+t*d*h+a*n*_-t*o*_)*O,e[12]=D*O,e[13]=(p*M*i-S*d*i+S*n*m-t*M*m-p*n*y+t*d*y)*O,e[14]=(S*o*i-a*M*i-S*n*u+t*M*u+a*n*y-t*o*y)*O,e[15]=(a*d*i-p*o*i+p*n*u-t*d*u-a*n*m+t*o*m)*O,this}scale(e){const t=this.elements,n=e.x,i=e.y,s=e.z;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),i=Math.sin(t),s=1-n,a=e.x,o=e.y,u=e.z,h=s*a,p=s*o;return this.set(h*a+n,h*o-i*u,h*u+i*o,0,h*o+i*u,p*o+n,p*u-i*a,0,h*u-i*o,p*u+i*a,s*u*u+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,a){return this.set(1,n,s,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){const i=this.elements,s=t._x,a=t._y,o=t._z,u=t._w,h=s+s,p=a+a,d=o+o,m=s*h,_=s*p,S=s*d,M=a*p,y=a*d,g=o*d,C=u*h,I=u*p,E=u*d,D=n.x,F=n.y,O=n.z;return i[0]=(1-(M+g))*D,i[1]=(_+E)*D,i[2]=(S-I)*D,i[3]=0,i[4]=(_-E)*F,i[5]=(1-(m+g))*F,i[6]=(y+C)*F,i[7]=0,i[8]=(S+I)*O,i[9]=(y-C)*O,i[10]=(1-(m+M))*O,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){const i=this.elements;let s=Tr.set(i[0],i[1],i[2]).length();const a=Tr.set(i[4],i[5],i[6]).length(),o=Tr.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),e.x=i[12],e.y=i[13],e.z=i[14],Xn.copy(this);const h=1/s,p=1/a,d=1/o;return Xn.elements[0]*=h,Xn.elements[1]*=h,Xn.elements[2]*=h,Xn.elements[4]*=p,Xn.elements[5]*=p,Xn.elements[6]*=p,Xn.elements[8]*=d,Xn.elements[9]*=d,Xn.elements[10]*=d,t.setFromRotationMatrix(Xn),n.x=s,n.y=a,n.z=o,this}makePerspective(e,t,n,i,s,a,o=oi,u=!1){const h=this.elements,p=2*s/(t-e),d=2*s/(n-i),m=(t+e)/(t-e),_=(n+i)/(n-i);let S,M;if(u)S=s/(a-s),M=a*s/(a-s);else if(o===oi)S=-(a+s)/(a-s),M=-2*a*s/(a-s);else if(o===ja)S=-a/(a-s),M=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return h[0]=p,h[4]=0,h[8]=m,h[12]=0,h[1]=0,h[5]=d,h[9]=_,h[13]=0,h[2]=0,h[6]=0,h[10]=S,h[14]=M,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(e,t,n,i,s,a,o=oi,u=!1){const h=this.elements,p=2/(t-e),d=2/(n-i),m=-(t+e)/(t-e),_=-(n+i)/(n-i);let S,M;if(u)S=1/(a-s),M=a/(a-s);else if(o===oi)S=-2/(a-s),M=-(a+s)/(a-s);else if(o===ja)S=-1/(a-s),M=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return h[0]=p,h[4]=0,h[8]=0,h[12]=m,h[1]=0,h[5]=d,h[9]=0,h[13]=_,h[2]=0,h[6]=0,h[10]=S,h[14]=M,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Tr=new G,Xn=new xt,Qp=new G(0,0,0),em=new G(1,1,1),Fi=new G,pa=new G,In=new G,Cu=new xt,Pu=new Jn;class ui{constructor(e=0,t=0,n=0,i=ui.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const i=e.elements,s=i[0],a=i[4],o=i[8],u=i[1],h=i[5],p=i[9],d=i[2],m=i[6],_=i[10];switch(t){case"XYZ":this._y=Math.asin(Tt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-p,_),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(m,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Tt(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(o,_),this._z=Math.atan2(u,h)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(Tt(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(-d,_),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(u,s));break;case"ZYX":this._y=Math.asin(-Tt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(m,_),this._z=Math.atan2(u,s)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(Tt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(-p,h),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(o,_));break;case"XZY":this._z=Math.asin(-Tt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(m,h),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-p,_),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Cu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Cu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Pu.setFromEuler(this),this.setFromQuaternion(Pu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ui.DEFAULT_ORDER="XYZ";class Cl{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let tm=0;const Iu=new G,wr=new Jn,_i=new xt,ma=new G,ys=new G,nm=new G,im=new Jn,Du=new G(1,0,0),Lu=new G(0,1,0),Uu=new G(0,0,1),Nu={type:"added"},rm={type:"removed"},Ar={type:"childadded",child:null},Ko={type:"childremoved",child:null};class qt extends pr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:tm++}),this.uuid=Zn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=qt.DEFAULT_UP.clone();const e=new G,t=new ui,n=new Jn,i=new G(1,1,1);function s(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new xt},normalMatrix:{value:new yt}}),this.matrix=new xt,this.matrixWorld=new xt,this.matrixAutoUpdate=qt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=qt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Cl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return wr.setFromAxisAngle(e,t),this.quaternion.multiply(wr),this}rotateOnWorldAxis(e,t){return wr.setFromAxisAngle(e,t),this.quaternion.premultiply(wr),this}rotateX(e){return this.rotateOnAxis(Du,e)}rotateY(e){return this.rotateOnAxis(Lu,e)}rotateZ(e){return this.rotateOnAxis(Uu,e)}translateOnAxis(e,t){return Iu.copy(e).applyQuaternion(this.quaternion),this.position.add(Iu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Du,e)}translateY(e){return this.translateOnAxis(Lu,e)}translateZ(e){return this.translateOnAxis(Uu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(_i.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ma.copy(e):ma.set(e,t,n);const i=this.parent;this.updateWorldMatrix(!0,!1),ys.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?_i.lookAt(ys,ma,this.up):_i.lookAt(ma,ys,this.up),this.quaternion.setFromRotationMatrix(_i),i&&(_i.extractRotation(i.matrixWorld),wr.setFromRotationMatrix(_i),this.quaternion.premultiply(wr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Nu),Ar.child=e,this.dispatchEvent(Ar),Ar.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(rm),Ko.child=e,this.dispatchEvent(Ko),Ko.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),_i.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),_i.multiply(e.parent.matrixWorld)),e.applyMatrix4(_i),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Nu),Ar.child=e,this.dispatchEvent(Ar),Ar.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ys,e,nm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ys,im,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(o,u){return o[u.uuid]===void 0&&(o[u.uuid]=u.toJSON(e)),u.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const u=o.shapes;if(Array.isArray(u))for(let h=0,p=u.length;h<p;h++){const d=u[h];s(e.shapes,d)}else s(e.shapes,u)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let u=0,h=this.material.length;u<h;u++)o.push(s(e.materials,this.material[u]));i.material=o}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const u=this.animations[o];i.animations.push(s(e.animations,u))}}if(t){const o=a(e.geometries),u=a(e.materials),h=a(e.textures),p=a(e.images),d=a(e.shapes),m=a(e.skeletons),_=a(e.animations),S=a(e.nodes);o.length>0&&(n.geometries=o),u.length>0&&(n.materials=u),h.length>0&&(n.textures=h),p.length>0&&(n.images=p),d.length>0&&(n.shapes=d),m.length>0&&(n.skeletons=m),_.length>0&&(n.animations=_),S.length>0&&(n.nodes=S)}return n.object=i,n;function a(o){const u=[];for(const h in o){const p=o[h];delete p.metadata,u.push(p)}return u}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const i=e.children[n];this.add(i.clone())}return this}}qt.DEFAULT_UP=new G(0,1,0);qt.DEFAULT_MATRIX_AUTO_UPDATE=!0;qt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Kn=new G,vi=new G,jo=new G,yi=new G,Rr=new G,Cr=new G,Fu=new G,qo=new G,Yo=new G,$o=new G,Zo=new Ut,Jo=new Ut,Qo=new Ut;class qn{constructor(e=new G,t=new G,n=new G){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Kn.subVectors(e,t),i.cross(Kn);const s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,t,n,i,s){Kn.subVectors(i,t),vi.subVectors(n,t),jo.subVectors(e,t);const a=Kn.dot(Kn),o=Kn.dot(vi),u=Kn.dot(jo),h=vi.dot(vi),p=vi.dot(jo),d=a*h-o*o;if(d===0)return s.set(0,0,0),null;const m=1/d,_=(h*u-o*p)*m,S=(a*p-o*u)*m;return s.set(1-_-S,S,_)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,yi)===null?!1:yi.x>=0&&yi.y>=0&&yi.x+yi.y<=1}static getInterpolation(e,t,n,i,s,a,o,u){return this.getBarycoord(e,t,n,i,yi)===null?(u.x=0,u.y=0,"z"in u&&(u.z=0),"w"in u&&(u.w=0),null):(u.setScalar(0),u.addScaledVector(s,yi.x),u.addScaledVector(a,yi.y),u.addScaledVector(o,yi.z),u)}static getInterpolatedAttribute(e,t,n,i,s,a){return Zo.setScalar(0),Jo.setScalar(0),Qo.setScalar(0),Zo.fromBufferAttribute(e,t),Jo.fromBufferAttribute(e,n),Qo.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(Zo,s.x),a.addScaledVector(Jo,s.y),a.addScaledVector(Qo,s.z),a}static isFrontFacing(e,t,n,i){return Kn.subVectors(n,t),vi.subVectors(e,t),Kn.cross(vi).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Kn.subVectors(this.c,this.b),vi.subVectors(this.a,this.b),Kn.cross(vi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return qn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return qn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return qn.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return qn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return qn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,i=this.b,s=this.c;let a,o;Rr.subVectors(i,n),Cr.subVectors(s,n),qo.subVectors(e,n);const u=Rr.dot(qo),h=Cr.dot(qo);if(u<=0&&h<=0)return t.copy(n);Yo.subVectors(e,i);const p=Rr.dot(Yo),d=Cr.dot(Yo);if(p>=0&&d<=p)return t.copy(i);const m=u*d-p*h;if(m<=0&&u>=0&&p<=0)return a=u/(u-p),t.copy(n).addScaledVector(Rr,a);$o.subVectors(e,s);const _=Rr.dot($o),S=Cr.dot($o);if(S>=0&&_<=S)return t.copy(s);const M=_*h-u*S;if(M<=0&&h>=0&&S<=0)return o=h/(h-S),t.copy(n).addScaledVector(Cr,o);const y=p*S-_*d;if(y<=0&&d-p>=0&&_-S>=0)return Fu.subVectors(s,i),o=(d-p)/(d-p+(_-S)),t.copy(i).addScaledVector(Fu,o);const g=1/(y+M+m);return a=M*g,o=m*g,t.copy(n).addScaledVector(Rr,a).addScaledVector(Cr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const of={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Oi={h:0,s:0,l:0},ga={h:0,s:0,l:0};function ec(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+(e-r)*6*t:t<1/2?e:t<2/3?r+(e-r)*6*(2/3-t):r}class pt{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ln){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Dt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=Dt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Dt.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=Dt.workingColorSpace){if(e=Al(e,1),t=Tt(t,0,1),n=Tt(n,0,1),t===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=ec(a,s,e+1/3),this.g=ec(a,s,e),this.b=ec(a,s,e-1/3)}return Dt.colorSpaceToWorking(this,i),this}setStyle(e,t=ln){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=i[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ln){const n=of[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ei(e.r),this.g=Ei(e.g),this.b=Ei(e.b),this}copyLinearToSRGB(e){return this.r=Gr(e.r),this.g=Gr(e.g),this.b=Gr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ln){return Dt.workingToColorSpace(gn.copy(this),e),Math.round(Tt(gn.r*255,0,255))*65536+Math.round(Tt(gn.g*255,0,255))*256+Math.round(Tt(gn.b*255,0,255))}getHexString(e=ln){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Dt.workingColorSpace){Dt.workingToColorSpace(gn.copy(this),t);const n=gn.r,i=gn.g,s=gn.b,a=Math.max(n,i,s),o=Math.min(n,i,s);let u,h;const p=(o+a)/2;if(o===a)u=0,h=0;else{const d=a-o;switch(h=p<=.5?d/(a+o):d/(2-a-o),a){case n:u=(i-s)/d+(i<s?6:0);break;case i:u=(s-n)/d+2;break;case s:u=(n-i)/d+4;break}u/=6}return e.h=u,e.s=h,e.l=p,e}getRGB(e,t=Dt.workingColorSpace){return Dt.workingToColorSpace(gn.copy(this),t),e.r=gn.r,e.g=gn.g,e.b=gn.b,e}getStyle(e=ln){Dt.workingToColorSpace(gn.copy(this),e);const t=gn.r,n=gn.g,i=gn.b;return e!==ln?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Oi),this.setHSL(Oi.h+e,Oi.s+t,Oi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Oi),e.getHSL(ga);const n=Ps(Oi.h,ga.h,t),i=Ps(Oi.s,ga.s,t),s=Ps(Oi.l,ga.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const gn=new pt;pt.NAMES=of;let sm=0;class li extends pr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:sm++}),this.uuid=Zn(),this.name="",this.type="Material",this.blending=Vr,this.side=Ti,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Mc,this.blendDst=Sc,this.blendEquation=cr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new pt(0,0,0),this.blendAlpha=0,this.depthFunc=Xr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Su,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=xr,this.stencilZFail=xr,this.stencilZPass=xr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Vr&&(n.blending=this.blending),this.side!==Ti&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Mc&&(n.blendSrc=this.blendSrc),this.blendDst!==Sc&&(n.blendDst=this.blendDst),this.blendEquation!==cr&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Xr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Su&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==xr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==xr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==xr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){const a=[];for(const o in s){const u=s[o];delete u.metadata,a.push(u)}return a}if(t){const s=i(e.textures),a=i(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const i=t.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Si extends li{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new pt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ui,this.combine=Wh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Jt=new G,_a=new vt;let am=0;class bn{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:am++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=al,this.updateRanges=[],this.gpuType=$n,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)_a.fromBufferAttribute(this,t),_a.applyMatrix3(e),this.setXY(t,_a.x,_a.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.applyMatrix3(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.applyMatrix4(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.applyNormalMatrix(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.transformDirection(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=jn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Ot(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=jn(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ot(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=jn(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ot(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=jn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ot(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=jn(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ot(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Ot(t,this.array),n=Ot(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=Ot(t,this.array),n=Ot(n,this.array),i=Ot(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e*=this.itemSize,this.normalized&&(t=Ot(t,this.array),n=Ot(n,this.array),i=Ot(i,this.array),s=Ot(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==al&&(e.usage=this.usage),e}}class cf extends bn{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class lf extends bn{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Qt extends bn{constructor(e,t,n){super(new Float32Array(e),t,n)}}let om=0;const Fn=new xt,tc=new qt,Pr=new G,Dn=new ei,xs=new ei,sn=new G;class An extends pr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:om++}),this.uuid=Zn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(sf(e)?lf:cf)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new yt().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Fn.makeRotationFromQuaternion(e),this.applyMatrix4(Fn),this}rotateX(e){return Fn.makeRotationX(e),this.applyMatrix4(Fn),this}rotateY(e){return Fn.makeRotationY(e),this.applyMatrix4(Fn),this}rotateZ(e){return Fn.makeRotationZ(e),this.applyMatrix4(Fn),this}translate(e,t,n){return Fn.makeTranslation(e,t,n),this.applyMatrix4(Fn),this}scale(e,t,n){return Fn.makeScale(e,t,n),this.applyMatrix4(Fn),this}lookAt(e){return tc.lookAt(e),tc.updateMatrix(),this.applyMatrix4(tc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Pr).negate(),this.translate(Pr.x,Pr.y,Pr.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let i=0,s=e.length;i<s;i++){const a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Qt(n,3))}else{const n=Math.min(e.length,t.count);for(let i=0;i<n;i++){const s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ei);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){const s=t[n];Dn.setFromBufferAttribute(s),this.morphTargetsRelative?(sn.addVectors(this.boundingBox.min,Dn.min),this.boundingBox.expandByPoint(sn),sn.addVectors(this.boundingBox.max,Dn.max),this.boundingBox.expandByPoint(sn)):(this.boundingBox.expandByPoint(Dn.min),this.boundingBox.expandByPoint(Dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new fi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(e){const n=this.boundingSphere.center;if(Dn.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){const o=t[s];xs.setFromBufferAttribute(o),this.morphTargetsRelative?(sn.addVectors(Dn.min,xs.min),Dn.expandByPoint(sn),sn.addVectors(Dn.max,xs.max),Dn.expandByPoint(sn)):(Dn.expandByPoint(xs.min),Dn.expandByPoint(xs.max))}Dn.getCenter(n);let i=0;for(let s=0,a=e.count;s<a;s++)sn.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(sn));if(t)for(let s=0,a=t.length;s<a;s++){const o=t[s],u=this.morphTargetsRelative;for(let h=0,p=o.count;h<p;h++)sn.fromBufferAttribute(o,h),u&&(Pr.fromBufferAttribute(e,h),sn.add(Pr)),i=Math.max(i,n.distanceToSquared(sn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,i=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new bn(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],u=[];for(let z=0;z<n.count;z++)o[z]=new G,u[z]=new G;const h=new G,p=new G,d=new G,m=new vt,_=new vt,S=new vt,M=new G,y=new G;function g(z,R,A){h.fromBufferAttribute(n,z),p.fromBufferAttribute(n,R),d.fromBufferAttribute(n,A),m.fromBufferAttribute(s,z),_.fromBufferAttribute(s,R),S.fromBufferAttribute(s,A),p.sub(h),d.sub(h),_.sub(m),S.sub(m);const H=1/(_.x*S.y-S.x*_.y);isFinite(H)&&(M.copy(p).multiplyScalar(S.y).addScaledVector(d,-_.y).multiplyScalar(H),y.copy(d).multiplyScalar(_.x).addScaledVector(p,-S.x).multiplyScalar(H),o[z].add(M),o[R].add(M),o[A].add(M),u[z].add(y),u[R].add(y),u[A].add(y))}let C=this.groups;C.length===0&&(C=[{start:0,count:e.count}]);for(let z=0,R=C.length;z<R;++z){const A=C[z],H=A.start,Y=A.count;for(let ie=H,re=H+Y;ie<re;ie+=3)g(e.getX(ie+0),e.getX(ie+1),e.getX(ie+2))}const I=new G,E=new G,D=new G,F=new G;function O(z){D.fromBufferAttribute(i,z),F.copy(D);const R=o[z];I.copy(R),I.sub(D.multiplyScalar(D.dot(R))).normalize(),E.crossVectors(F,R);const H=E.dot(u[z])<0?-1:1;a.setXYZW(z,I.x,I.y,I.z,H)}for(let z=0,R=C.length;z<R;++z){const A=C[z],H=A.start,Y=A.count;for(let ie=H,re=H+Y;ie<re;ie+=3)O(e.getX(ie+0)),O(e.getX(ie+1)),O(e.getX(ie+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new bn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let m=0,_=n.count;m<_;m++)n.setXYZ(m,0,0,0);const i=new G,s=new G,a=new G,o=new G,u=new G,h=new G,p=new G,d=new G;if(e)for(let m=0,_=e.count;m<_;m+=3){const S=e.getX(m+0),M=e.getX(m+1),y=e.getX(m+2);i.fromBufferAttribute(t,S),s.fromBufferAttribute(t,M),a.fromBufferAttribute(t,y),p.subVectors(a,s),d.subVectors(i,s),p.cross(d),o.fromBufferAttribute(n,S),u.fromBufferAttribute(n,M),h.fromBufferAttribute(n,y),o.add(p),u.add(p),h.add(p),n.setXYZ(S,o.x,o.y,o.z),n.setXYZ(M,u.x,u.y,u.z),n.setXYZ(y,h.x,h.y,h.z)}else for(let m=0,_=t.count;m<_;m+=3)i.fromBufferAttribute(t,m+0),s.fromBufferAttribute(t,m+1),a.fromBufferAttribute(t,m+2),p.subVectors(a,s),d.subVectors(i,s),p.cross(d),n.setXYZ(m+0,p.x,p.y,p.z),n.setXYZ(m+1,p.x,p.y,p.z),n.setXYZ(m+2,p.x,p.y,p.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)sn.fromBufferAttribute(e,t),sn.normalize(),e.setXYZ(t,sn.x,sn.y,sn.z)}toNonIndexed(){function e(o,u){const h=o.array,p=o.itemSize,d=o.normalized,m=new h.constructor(u.length*p);let _=0,S=0;for(let M=0,y=u.length;M<y;M++){o.isInterleavedBufferAttribute?_=u[M]*o.data.stride+o.offset:_=u[M]*p;for(let g=0;g<p;g++)m[S++]=h[_++]}return new bn(m,p,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new An,n=this.index.array,i=this.attributes;for(const o in i){const u=i[o],h=e(u,n);t.setAttribute(o,h)}const s=this.morphAttributes;for(const o in s){const u=[],h=s[o];for(let p=0,d=h.length;p<d;p++){const m=h[p],_=e(m,n);u.push(_)}t.morphAttributes[o]=u}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,u=a.length;o<u;o++){const h=a[o];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const u=this.parameters;for(const h in u)u[h]!==void 0&&(e[h]=u[h]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const u in n){const h=n[u];e.data.attributes[u]=h.toJSON(e.data)}const i={};let s=!1;for(const u in this.morphAttributes){const h=this.morphAttributes[u],p=[];for(let d=0,m=h.length;d<m;d++){const _=h[d];p.push(_.toJSON(e.data))}p.length>0&&(i[u]=p,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const i=e.attributes;for(const h in i){const p=i[h];this.setAttribute(h,p.clone(t))}const s=e.morphAttributes;for(const h in s){const p=[],d=s[h];for(let m=0,_=d.length;m<_;m++)p.push(d[m].clone(t));this.morphAttributes[h]=p}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let h=0,p=a.length;h<p;h++){const d=a[h];this.addGroup(d.start,d.count,d.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const u=e.boundingSphere;return u!==null&&(this.boundingSphere=u.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Ou=new xt,tr=new zs,va=new fi,Bu=new G,ya=new G,xa=new G,Ma=new G,nc=new G,Sa=new G,ku=new G,ba=new G;class un extends qt{constructor(e=new An,t=new Si){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){const o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){const n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(i,e);const o=this.morphTargetInfluences;if(s&&o){Sa.set(0,0,0);for(let u=0,h=s.length;u<h;u++){const p=o[u],d=s[u];p!==0&&(nc.fromBufferAttribute(d,e),a?Sa.addScaledVector(nc,p):Sa.addScaledVector(nc.sub(t),p))}t.add(Sa)}return t}raycast(e,t){const n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),va.copy(n.boundingSphere),va.applyMatrix4(s),tr.copy(e.ray).recast(e.near),!(va.containsPoint(tr.origin)===!1&&(tr.intersectSphere(va,Bu)===null||tr.origin.distanceToSquared(Bu)>(e.far-e.near)**2))&&(Ou.copy(s).invert(),tr.copy(e.ray).applyMatrix4(Ou),!(n.boundingBox!==null&&tr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,tr)))}_computeIntersections(e,t,n){let i;const s=this.geometry,a=this.material,o=s.index,u=s.attributes.position,h=s.attributes.uv,p=s.attributes.uv1,d=s.attributes.normal,m=s.groups,_=s.drawRange;if(o!==null)if(Array.isArray(a))for(let S=0,M=m.length;S<M;S++){const y=m[S],g=a[y.materialIndex],C=Math.max(y.start,_.start),I=Math.min(o.count,Math.min(y.start+y.count,_.start+_.count));for(let E=C,D=I;E<D;E+=3){const F=o.getX(E),O=o.getX(E+1),z=o.getX(E+2);i=Ea(this,g,e,n,h,p,d,F,O,z),i&&(i.faceIndex=Math.floor(E/3),i.face.materialIndex=y.materialIndex,t.push(i))}}else{const S=Math.max(0,_.start),M=Math.min(o.count,_.start+_.count);for(let y=S,g=M;y<g;y+=3){const C=o.getX(y),I=o.getX(y+1),E=o.getX(y+2);i=Ea(this,a,e,n,h,p,d,C,I,E),i&&(i.faceIndex=Math.floor(y/3),t.push(i))}}else if(u!==void 0)if(Array.isArray(a))for(let S=0,M=m.length;S<M;S++){const y=m[S],g=a[y.materialIndex],C=Math.max(y.start,_.start),I=Math.min(u.count,Math.min(y.start+y.count,_.start+_.count));for(let E=C,D=I;E<D;E+=3){const F=E,O=E+1,z=E+2;i=Ea(this,g,e,n,h,p,d,F,O,z),i&&(i.faceIndex=Math.floor(E/3),i.face.materialIndex=y.materialIndex,t.push(i))}}else{const S=Math.max(0,_.start),M=Math.min(u.count,_.start+_.count);for(let y=S,g=M;y<g;y+=3){const C=y,I=y+1,E=y+2;i=Ea(this,a,e,n,h,p,d,C,I,E),i&&(i.faceIndex=Math.floor(y/3),t.push(i))}}}}function cm(r,e,t,n,i,s,a,o){let u;if(e.side===wn?u=n.intersectTriangle(a,s,i,!0,o):u=n.intersectTriangle(i,s,a,e.side===Ti,o),u===null)return null;ba.copy(o),ba.applyMatrix4(r.matrixWorld);const h=t.ray.origin.distanceTo(ba);return h<t.near||h>t.far?null:{distance:h,point:ba.clone(),object:r}}function Ea(r,e,t,n,i,s,a,o,u,h){r.getVertexPosition(o,ya),r.getVertexPosition(u,xa),r.getVertexPosition(h,Ma);const p=cm(r,e,t,n,ya,xa,Ma,ku);if(p){const d=new G;qn.getBarycoord(ku,ya,xa,Ma,d),i&&(p.uv=qn.getInterpolatedAttribute(i,o,u,h,d,new vt)),s&&(p.uv1=qn.getInterpolatedAttribute(s,o,u,h,d,new vt)),a&&(p.normal=qn.getInterpolatedAttribute(a,o,u,h,d,new G),p.normal.dot(n.direction)>0&&p.normal.multiplyScalar(-1));const m={a:o,b:u,c:h,normal:new G,materialIndex:0};qn.getNormal(ya,xa,Ma,m.normal),p.face=m,p.barycoord=d}return p}class Hs extends An{constructor(e=1,t=1,n=1,i=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:a};const o=this;i=Math.floor(i),s=Math.floor(s),a=Math.floor(a);const u=[],h=[],p=[],d=[];let m=0,_=0;S("z","y","x",-1,-1,n,t,e,a,s,0),S("z","y","x",1,-1,n,t,-e,a,s,1),S("x","z","y",1,1,e,n,t,i,a,2),S("x","z","y",1,-1,e,n,-t,i,a,3),S("x","y","z",1,-1,e,t,n,i,s,4),S("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(u),this.setAttribute("position",new Qt(h,3)),this.setAttribute("normal",new Qt(p,3)),this.setAttribute("uv",new Qt(d,2));function S(M,y,g,C,I,E,D,F,O,z,R){const A=E/O,H=D/z,Y=E/2,ie=D/2,re=F/2,oe=O+1,X=z+1;let pe=0,Q=0;const Se=new G;for(let Re=0;Re<X;Re++){const ze=Re*H-ie;for(let st=0;st<oe;st++){const _t=st*A-Y;Se[M]=_t*C,Se[y]=ze*I,Se[g]=re,h.push(Se.x,Se.y,Se.z),Se[M]=0,Se[y]=0,Se[g]=F>0?1:-1,p.push(Se.x,Se.y,Se.z),d.push(st/O),d.push(1-Re/z),pe+=1}}for(let Re=0;Re<z;Re++)for(let ze=0;ze<O;ze++){const st=m+ze+oe*Re,_t=m+ze+oe*(Re+1),Lt=m+(ze+1)+oe*(Re+1),ft=m+(ze+1)+oe*Re;u.push(st,_t,ft),u.push(_t,Lt,ft),Q+=6}o.addGroup(_,Q,R),_+=Q,m+=pe}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Hs(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Yr(r){const e={};for(const t in r){e[t]={};for(const n in r[t]){const i=r[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function xn(r){const e={};for(let t=0;t<r.length;t++){const n=Yr(r[t]);for(const i in n)e[i]=n[i]}return e}function lm(r){const e=[];for(let t=0;t<r.length;t++)e.push(r[t].clone());return e}function uf(r){const e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Dt.workingColorSpace}const um={clone:Yr,merge:xn};var hm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,fm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class hi extends li{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=hm,this.fragmentShader=fm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Yr(e.uniforms),this.uniformsGroups=lm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const i in this.uniforms){const a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class hf extends qt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new xt,this.projectionMatrix=new xt,this.projectionMatrixInverse=new xt,this.coordinateSystem=oi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Bi=new G,zu=new vt,Hu=new vt;class Mn extends hf{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=qr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Cs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return qr*2*Math.atan(Math.tan(Cs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Bi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Bi.x,Bi.y).multiplyScalar(-e/Bi.z),Bi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Bi.x,Bi.y).multiplyScalar(-e/Bi.z)}getViewSize(e,t){return this.getViewBounds(e,zu,Hu),t.subVectors(Hu,zu)}setViewOffset(e,t,n,i,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Cs*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-.5*i;const a=this.view;if(this.view!==null&&this.view.enabled){const u=a.fullWidth,h=a.fullHeight;s+=a.offsetX*i/u,t-=a.offsetY*n/h,i*=a.width/u,n*=a.height/h}const o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Ir=-90,Dr=1;class dm extends qt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new Mn(Ir,Dr,e,t);i.layers=this.layers,this.add(i);const s=new Mn(Ir,Dr,e,t);s.layers=this.layers,this.add(s);const a=new Mn(Ir,Dr,e,t);a.layers=this.layers,this.add(a);const o=new Mn(Ir,Dr,e,t);o.layers=this.layers,this.add(o);const u=new Mn(Ir,Dr,e,t);u.layers=this.layers,this.add(u);const h=new Mn(Ir,Dr,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,i,s,a,o,u]=t;for(const h of t)this.remove(h);if(e===oi)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),u.up.set(0,1,0),u.lookAt(0,0,-1);else if(e===ja)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),u.up.set(0,-1,0),u.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,u,h,p]=this.children,d=e.getRenderTarget(),m=e.getActiveCubeFace(),_=e.getActiveMipmapLevel(),S=e.xr.enabled;e.xr.enabled=!1;const M=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,s),e.setRenderTarget(n,1,i),e.render(t,a),e.setRenderTarget(n,2,i),e.render(t,o),e.setRenderTarget(n,3,i),e.render(t,u),e.setRenderTarget(n,4,i),e.render(t,h),n.texture.generateMipmaps=M,e.setRenderTarget(n,5,i),e.render(t,p),e.setRenderTarget(d,m,_),e.xr.enabled=S,n.texture.needsPMREMUpdate=!0}}class ff extends an{constructor(e=[],t=Kr,n,i,s,a,o,u,h,p){super(e,t,n,i,s,a,o,u,h,p),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class pm extends Xi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new ff(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Hs(5,5,5),s=new hi({name:"CubemapFromEquirect",uniforms:Yr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:wn,blending:Gi});s.uniforms.tEquirect.value=t;const a=new un(i,s),o=t.minFilter;return t.minFilter===ai&&(t.minFilter=Tn),new dm(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){const s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(s)}}class ci extends qt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const mm={type:"move"};class ic{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ci,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ci,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ci,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,s=null,a=null;const o=this._targetRay,u=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){a=!0;for(const M of e.hand.values()){const y=t.getJointPose(M,n),g=this._getHandJoint(h,M);y!==null&&(g.matrix.fromArray(y.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=y.radius),g.visible=y!==null}const p=h.joints["index-finger-tip"],d=h.joints["thumb-tip"],m=p.position.distanceTo(d.position),_=.02,S=.005;h.inputState.pinching&&m>_+S?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&m<=_-S&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else u!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(u.matrix.fromArray(s.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,s.linearVelocity?(u.hasLinearVelocity=!0,u.linearVelocity.copy(s.linearVelocity)):u.hasLinearVelocity=!1,s.angularVelocity?(u.hasAngularVelocity=!0,u.angularVelocity.copy(s.angularVelocity)):u.hasAngularVelocity=!1));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(mm)))}return o!==null&&(o.visible=i!==null),u!==null&&(u.visible=s!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new ci;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class gm extends qt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ui,this.environmentIntensity=1,this.environmentRotation=new ui,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class _m{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=al,this.updateRanges=[],this.version=0,this.uuid=Zn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,s=this.stride;i<s;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Zn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Zn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const yn=new G;class Pl{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)yn.fromBufferAttribute(this,t),yn.applyMatrix4(e),this.setXYZ(t,yn.x,yn.y,yn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)yn.fromBufferAttribute(this,t),yn.applyNormalMatrix(e),this.setXYZ(t,yn.x,yn.y,yn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)yn.fromBufferAttribute(this,t),yn.transformDirection(e),this.setXYZ(t,yn.x,yn.y,yn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=jn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Ot(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Ot(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Ot(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Ot(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Ot(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=jn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=jn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=jn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=jn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ot(t,this.array),n=Ot(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ot(t,this.array),n=Ot(n,this.array),i=Ot(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ot(t,this.array),n=Ot(n,this.array),i=Ot(i,this.array),s=Ot(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return new bn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Pl(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}const Vu=new G,Gu=new Ut,Wu=new Ut,vm=new G,Xu=new xt,Ta=new G,rc=new fi,Ku=new xt,sc=new zs;class ym extends un{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Mu,this.bindMatrix=new xt,this.bindMatrixInverse=new xt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new ei),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ta),this.boundingBox.expandByPoint(Ta)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new fi),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ta),this.boundingSphere.expandByPoint(Ta)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),rc.copy(this.boundingSphere),rc.applyMatrix4(i),e.ray.intersectsSphere(rc)!==!1&&(Ku.copy(i).invert(),sc.copy(e.ray).applyMatrix4(Ku),!(this.boundingBox!==null&&sc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,sc)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new Ut,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);const s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Mu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===fp?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,i=this.geometry;Gu.fromBufferAttribute(i.attributes.skinIndex,e),Wu.fromBufferAttribute(i.attributes.skinWeight,e),Vu.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){const a=Wu.getComponent(s);if(a!==0){const o=Gu.getComponent(s);Xu.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(vm.copy(Vu).applyMatrix4(Xu),a)}}return t.applyMatrix4(this.bindMatrixInverse)}}class df extends qt{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Il extends an{constructor(e=null,t=1,n=1,i,s,a,o,u,h=Sn,p=Sn,d,m){super(null,a,o,u,h,p,i,s,d,m),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const ju=new xt,xm=new xt;class Dl{constructor(e=[],t=[]){this.uuid=Zn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new xt)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new xt;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let s=0,a=e.length;s<a;s++){const o=e[s]?e[s].matrixWorld:xm;ju.multiplyMatrices(o,t[s]),ju.toArray(n,s*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new Dl(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new Il(t,e,e,zn,$n);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){const s=e.bones[n];let a=t[s];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),a=new df),this.bones.push(a),this.boneInverses.push(new xt().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let i=0,s=t.length;i<s;i++){const a=t[i];e.bones.push(a.uuid);const o=n[i];e.boneInverses.push(o.toArray())}return e}}class ol extends bn{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Lr=new xt,qu=new xt,wa=[],Yu=new ei,Mm=new xt,Ms=new un,Ss=new fi;class Sm extends un{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ol(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Mm)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ei),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Lr),Yu.copy(e.boundingBox).applyMatrix4(Lr),this.boundingBox.union(Yu)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new fi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Lr),Ss.copy(e.boundingSphere).applyMatrix4(Lr),this.boundingSphere.union(Ss)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,a=e*s+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(e,t){const n=this.matrixWorld,i=this.count;if(Ms.geometry=this.geometry,Ms.material=this.material,Ms.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ss.copy(this.boundingSphere),Ss.applyMatrix4(n),e.ray.intersectsSphere(Ss)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,Lr),qu.multiplyMatrices(n,Lr),Ms.matrixWorld=qu,Ms.raycast(e,wa);for(let a=0,o=wa.length;a<o;a++){const u=wa[a];u.instanceId=s,u.object=this,t.push(u)}wa.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new ol(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Il(new Float32Array(i*this.count),i,this.count,Sl,$n));const s=this.morphTexture.source.data.data;let a=0;for(let h=0;h<n.length;h++)a+=n[h];const o=this.geometry.morphTargetsRelative?1:1-a,u=i*e;s[u]=o,s.set(n,u+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const ac=new G,bm=new G,Em=new yt;class ar{constructor(e=new G(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const i=ac.subVectors(n,t).cross(bm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(ac),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||Em.getNormalMatrix(e),i=this.coplanarPoint(ac).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const nr=new fi,Tm=new vt(.5,.5),Aa=new G;class Ll{constructor(e=new ar,t=new ar,n=new ar,i=new ar,s=new ar,a=new ar){this.planes=[e,t,n,i,s,a]}set(e,t,n,i,s,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(s),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=oi,n=!1){const i=this.planes,s=e.elements,a=s[0],o=s[1],u=s[2],h=s[3],p=s[4],d=s[5],m=s[6],_=s[7],S=s[8],M=s[9],y=s[10],g=s[11],C=s[12],I=s[13],E=s[14],D=s[15];if(i[0].setComponents(h-a,_-p,g-S,D-C).normalize(),i[1].setComponents(h+a,_+p,g+S,D+C).normalize(),i[2].setComponents(h+o,_+d,g+M,D+I).normalize(),i[3].setComponents(h-o,_-d,g-M,D-I).normalize(),n)i[4].setComponents(u,m,y,E).normalize(),i[5].setComponents(h-u,_-m,g-y,D-E).normalize();else if(i[4].setComponents(h-u,_-m,g-y,D-E).normalize(),t===oi)i[5].setComponents(h+u,_+m,g+y,D+E).normalize();else if(t===ja)i[5].setComponents(u,m,y,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),nr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),nr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(nr)}intersectsSprite(e){nr.center.set(0,0,0);const t=Tm.distanceTo(e.center);return nr.radius=.7071067811865476+t,nr.applyMatrix4(e.matrixWorld),this.intersectsSphere(nr)}intersectsSphere(e){const t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const i=t[n];if(Aa.x=i.normal.x>0?e.max.x:e.min.x,Aa.y=i.normal.y>0?e.max.y:e.min.y,Aa.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Aa)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class pf extends li{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new pt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const qa=new G,Ya=new G,$u=new xt,bs=new zs,Ra=new fi,oc=new G,Zu=new G;class Ul extends qt{constructor(e=new An,t=new pf){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let i=1,s=t.count;i<s;i++)qa.fromBufferAttribute(t,i-1),Ya.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=qa.distanceTo(Ya);e.setAttribute("lineDistance",new Qt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,s=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ra.copy(n.boundingSphere),Ra.applyMatrix4(i),Ra.radius+=s,e.ray.intersectsSphere(Ra)===!1)return;$u.copy(i).invert(),bs.copy(e.ray).applyMatrix4($u);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),u=o*o,h=this.isLineSegments?2:1,p=n.index,m=n.attributes.position;if(p!==null){const _=Math.max(0,a.start),S=Math.min(p.count,a.start+a.count);for(let M=_,y=S-1;M<y;M+=h){const g=p.getX(M),C=p.getX(M+1),I=Ca(this,e,bs,u,g,C,M);I&&t.push(I)}if(this.isLineLoop){const M=p.getX(S-1),y=p.getX(_),g=Ca(this,e,bs,u,M,y,S-1);g&&t.push(g)}}else{const _=Math.max(0,a.start),S=Math.min(m.count,a.start+a.count);for(let M=_,y=S-1;M<y;M+=h){const g=Ca(this,e,bs,u,M,M+1,M);g&&t.push(g)}if(this.isLineLoop){const M=Ca(this,e,bs,u,S-1,_,S-1);M&&t.push(M)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){const o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function Ca(r,e,t,n,i,s,a){const o=r.geometry.attributes.position;if(qa.fromBufferAttribute(o,i),Ya.fromBufferAttribute(o,s),t.distanceSqToSegment(qa,Ya,oc,Zu)>n)return;oc.applyMatrix4(r.matrixWorld);const h=e.ray.origin.distanceTo(oc);if(!(h<e.near||h>e.far))return{distance:h,point:Zu.clone().applyMatrix4(r.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:r}}const Ju=new G,Qu=new G;class wm extends Ul{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let i=0,s=t.count;i<s;i+=2)Ju.fromBufferAttribute(t,i),Qu.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Ju.distanceTo(Qu);e.setAttribute("lineDistance",new Qt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Am extends Ul{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class mf extends li{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new pt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const eh=new xt,cl=new zs,Pa=new fi,Ia=new G;class Rm extends qt{constructor(e=new An,t=new mf){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,s=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Pa.copy(n.boundingSphere),Pa.applyMatrix4(i),Pa.radius+=s,e.ray.intersectsSphere(Pa)===!1)return;eh.copy(i).invert(),cl.copy(e.ray).applyMatrix4(eh);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),u=o*o,h=n.index,d=n.attributes.position;if(h!==null){const m=Math.max(0,a.start),_=Math.min(h.count,a.start+a.count);for(let S=m,M=_;S<M;S++){const y=h.getX(S);Ia.fromBufferAttribute(d,y),th(Ia,y,u,i,e,t,this)}}else{const m=Math.max(0,a.start),_=Math.min(d.count,a.start+a.count);for(let S=m,M=_;S<M;S++)Ia.fromBufferAttribute(d,S),th(Ia,S,u,i,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){const o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function th(r,e,t,n,i,s,a){const o=cl.distanceSqToPoint(r);if(o<t){const u=new G;cl.closestPointToPoint(r,u),u.applyMatrix4(n);const h=i.ray.origin.distanceTo(u);if(h<i.near||h>i.far)return;s.push({distance:h,distanceToRay:Math.sqrt(o),point:u,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class Nl extends an{constructor(e,t,n=dr,i,s,a,o=Sn,u=Sn,h,p=Us,d=1){if(p!==Us&&p!==Ns)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const m={width:e,height:t,depth:d};super(m,i,s,a,o,u,p,n,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Rl(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class gf extends an{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Qa extends An{constructor(e=1,t=1,n=1,i=32,s=1,a=!1,o=0,u=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:u};const h=this;i=Math.floor(i),s=Math.floor(s);const p=[],d=[],m=[],_=[];let S=0;const M=[],y=n/2;let g=0;C(),a===!1&&(e>0&&I(!0),t>0&&I(!1)),this.setIndex(p),this.setAttribute("position",new Qt(d,3)),this.setAttribute("normal",new Qt(m,3)),this.setAttribute("uv",new Qt(_,2));function C(){const E=new G,D=new G;let F=0;const O=(t-e)/n;for(let z=0;z<=s;z++){const R=[],A=z/s,H=A*(t-e)+e;for(let Y=0;Y<=i;Y++){const ie=Y/i,re=ie*u+o,oe=Math.sin(re),X=Math.cos(re);D.x=H*oe,D.y=-A*n+y,D.z=H*X,d.push(D.x,D.y,D.z),E.set(oe,O,X).normalize(),m.push(E.x,E.y,E.z),_.push(ie,1-A),R.push(S++)}M.push(R)}for(let z=0;z<i;z++)for(let R=0;R<s;R++){const A=M[R][z],H=M[R+1][z],Y=M[R+1][z+1],ie=M[R][z+1];(e>0||R!==0)&&(p.push(A,H,ie),F+=3),(t>0||R!==s-1)&&(p.push(H,Y,ie),F+=3)}h.addGroup(g,F,0),g+=F}function I(E){const D=S,F=new vt,O=new G;let z=0;const R=E===!0?e:t,A=E===!0?1:-1;for(let Y=1;Y<=i;Y++)d.push(0,y*A,0),m.push(0,A,0),_.push(.5,.5),S++;const H=S;for(let Y=0;Y<=i;Y++){const re=Y/i*u+o,oe=Math.cos(re),X=Math.sin(re);O.x=R*X,O.y=y*A,O.z=R*oe,d.push(O.x,O.y,O.z),m.push(0,A,0),F.x=oe*.5+.5,F.y=X*.5*A+.5,_.push(F.x,F.y),S++}for(let Y=0;Y<i;Y++){const ie=D+Y,re=H+Y;E===!0?p.push(re,re+1,ie):p.push(re+1,re,ie),z+=3}h.addGroup(g,z,E===!0?1:2),g+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Qa(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Vs extends An{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};const s=[],a=[];o(i),h(n),p(),this.setAttribute("position",new Qt(s,3)),this.setAttribute("normal",new Qt(s.slice(),3)),this.setAttribute("uv",new Qt(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(C){const I=new G,E=new G,D=new G;for(let F=0;F<t.length;F+=3)_(t[F+0],I),_(t[F+1],E),_(t[F+2],D),u(I,E,D,C)}function u(C,I,E,D){const F=D+1,O=[];for(let z=0;z<=F;z++){O[z]=[];const R=C.clone().lerp(E,z/F),A=I.clone().lerp(E,z/F),H=F-z;for(let Y=0;Y<=H;Y++)Y===0&&z===F?O[z][Y]=R:O[z][Y]=R.clone().lerp(A,Y/H)}for(let z=0;z<F;z++)for(let R=0;R<2*(F-z)-1;R++){const A=Math.floor(R/2);R%2===0?(m(O[z][A+1]),m(O[z+1][A]),m(O[z][A])):(m(O[z][A+1]),m(O[z+1][A+1]),m(O[z+1][A]))}}function h(C){const I=new G;for(let E=0;E<s.length;E+=3)I.x=s[E+0],I.y=s[E+1],I.z=s[E+2],I.normalize().multiplyScalar(C),s[E+0]=I.x,s[E+1]=I.y,s[E+2]=I.z}function p(){const C=new G;for(let I=0;I<s.length;I+=3){C.x=s[I+0],C.y=s[I+1],C.z=s[I+2];const E=y(C)/2/Math.PI+.5,D=g(C)/Math.PI+.5;a.push(E,1-D)}S(),d()}function d(){for(let C=0;C<a.length;C+=6){const I=a[C+0],E=a[C+2],D=a[C+4],F=Math.max(I,E,D),O=Math.min(I,E,D);F>.9&&O<.1&&(I<.2&&(a[C+0]+=1),E<.2&&(a[C+2]+=1),D<.2&&(a[C+4]+=1))}}function m(C){s.push(C.x,C.y,C.z)}function _(C,I){const E=C*3;I.x=e[E+0],I.y=e[E+1],I.z=e[E+2]}function S(){const C=new G,I=new G,E=new G,D=new G,F=new vt,O=new vt,z=new vt;for(let R=0,A=0;R<s.length;R+=9,A+=6){C.set(s[R+0],s[R+1],s[R+2]),I.set(s[R+3],s[R+4],s[R+5]),E.set(s[R+6],s[R+7],s[R+8]),F.set(a[A+0],a[A+1]),O.set(a[A+2],a[A+3]),z.set(a[A+4],a[A+5]),D.copy(C).add(I).add(E).divideScalar(3);const H=y(D);M(F,A+0,C,H),M(O,A+2,I,H),M(z,A+4,E,H)}}function M(C,I,E,D){D<0&&C.x===1&&(a[I]=C.x-1),E.x===0&&E.z===0&&(a[I]=D/2/Math.PI+.5)}function y(C){return Math.atan2(C.z,-C.x)}function g(C){return Math.atan2(-C.y,Math.sqrt(C.x*C.x+C.z*C.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Vs(e.vertices,e.indices,e.radius,e.details)}}class eo extends Vs{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,i=1/n,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new eo(e.radius,e.detail)}}class Fl extends Vs{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Fl(e.radius,e.detail)}}class Ol extends Vs{constructor(e=1,t=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Ol(e.radius,e.detail)}}class to extends An{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};const s=e/2,a=t/2,o=Math.floor(n),u=Math.floor(i),h=o+1,p=u+1,d=e/o,m=t/u,_=[],S=[],M=[],y=[];for(let g=0;g<p;g++){const C=g*m-a;for(let I=0;I<h;I++){const E=I*d-s;S.push(E,-C,0),M.push(0,0,1),y.push(I/o),y.push(1-g/u)}}for(let g=0;g<u;g++)for(let C=0;C<o;C++){const I=C+h*g,E=C+h*(g+1),D=C+1+h*(g+1),F=C+1+h*g;_.push(I,E,F),_.push(E,D,F)}this.setIndex(_),this.setAttribute("position",new Qt(S,3)),this.setAttribute("normal",new Qt(M,3)),this.setAttribute("uv",new Qt(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new to(e.width,e.height,e.widthSegments,e.heightSegments)}}class no extends An{constructor(e=.5,t=1,n=32,i=1,s=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);const o=[],u=[],h=[],p=[];let d=e;const m=(t-e)/i,_=new G,S=new vt;for(let M=0;M<=i;M++){for(let y=0;y<=n;y++){const g=s+y/n*a;_.x=d*Math.cos(g),_.y=d*Math.sin(g),u.push(_.x,_.y,_.z),h.push(0,0,1),S.x=(_.x/t+1)/2,S.y=(_.y/t+1)/2,p.push(S.x,S.y)}d+=m}for(let M=0;M<i;M++){const y=M*(n+1);for(let g=0;g<n;g++){const C=g+y,I=C,E=C+n+1,D=C+n+2,F=C+1;o.push(I,E,F),o.push(E,D,F)}}this.setIndex(o),this.setAttribute("position",new Qt(u,3)),this.setAttribute("normal",new Qt(h,3)),this.setAttribute("uv",new Qt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new no(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class io extends li{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new pt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new pt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=nf,this.normalScale=new vt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ui,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class ti extends io{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new vt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Tt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new pt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new pt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new pt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class Cm extends li{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=vp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Pm extends li{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function Da(r,e){return!r||r.constructor===e?r:typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r)}function Im(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function Dm(r){function e(i,s){return r[i]-r[s]}const t=r.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function nh(r,e,t){const n=r.length,i=new r.constructor(n);for(let s=0,a=0;a!==n;++s){const o=t[s]*e;for(let u=0;u!==e;++u)i[a++]=r[o+u]}return i}function _f(r,e,t,n){let i=1,s=r[0];for(;s!==void 0&&s[n]===void 0;)s=r[i++];if(s===void 0)return;let a=s[n];if(a!==void 0)if(Array.isArray(a))do a=s[n],a!==void 0&&(e.push(s.time),t.push(...a)),s=r[i++];while(s!==void 0);else if(a.toArray!==void 0)do a=s[n],a!==void 0&&(e.push(s.time),a.toArray(t,t.length)),s=r[i++];while(s!==void 0);else do a=s[n],a!==void 0&&(e.push(s.time),t.push(a)),s=r[i++];while(s!==void 0)}class Gs{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,i=t[n],s=t[n-1];e:{t:{let a;n:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=i,i=t[++n],e<i)break t}a=t.length;break n}if(!(e>=s)){const o=t[1];e<o&&(n=2,s=o);for(let u=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===u)break;if(i=s,s=t[--n-1],e>=s)break t}a=n,n=0;break n}break e}for(;n<a;){const o=n+a>>>1;e<t[o]?a=o:n=o+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let a=0;a!==i;++a)t[a]=n[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class Lm extends Gs{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Br,endingEnd:Br}}intervalChanged_(e,t,n){const i=this.parameterPositions;let s=e-2,a=e+1,o=i[s],u=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case kr:s=e,o=2*t-n;break;case Xa:s=i.length-2,o=t+i[s]-i[s+1];break;default:s=e,o=n}if(u===void 0)switch(this.getSettings_().endingEnd){case kr:a=e,u=2*n-t;break;case Xa:a=1,u=n+i[1]-i[0];break;default:a=e-1,u=t}const h=(n-t)*.5,p=this.valueSize;this._weightPrev=h/(t-o),this._weightNext=h/(u-n),this._offsetPrev=s*p,this._offsetNext=a*p}interpolate_(e,t,n,i){const s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,u=e*o,h=u-o,p=this._offsetPrev,d=this._offsetNext,m=this._weightPrev,_=this._weightNext,S=(n-t)/(i-t),M=S*S,y=M*S,g=-m*y+2*m*M-m*S,C=(1+m)*y+(-1.5-2*m)*M+(-.5+m)*S+1,I=(-1-_)*y+(1.5+_)*M+.5*S,E=_*y-_*M;for(let D=0;D!==o;++D)s[D]=g*a[p+D]+C*a[h+D]+I*a[u+D]+E*a[d+D];return s}}class vf extends Gs{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,u=e*o,h=u-o,p=(n-t)/(i-t),d=1-p;for(let m=0;m!==o;++m)s[m]=a[h+m]*d+a[u+m]*p;return s}}class Um extends Gs{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class ni{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Da(t,this.TimeBufferType),this.values=Da(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Da(e.times,Array),values:Da(e.values,Array)};const i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Um(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new vf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Lm(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Fs:t=this.InterpolantFactoryMethodDiscrete;break;case Os:t=this.InterpolantFactoryMethodLinear;break;case Fo:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Fs;case this.InterpolantFactoryMethodLinear:return Os;case this.InterpolantFactoryMethodSmooth:return Fo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){const n=this.times,i=n.length;let s=0,a=i-1;for(;s!==i&&n[s]<e;)++s;for(;a!==-1&&n[a]>t;)--a;if(++a,s!==0||a!==i){s>=a&&(a=Math.max(a,1),s=a-1);const o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){const u=n[o];if(typeof u=="number"&&isNaN(u)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,u),e=!1;break}if(a!==null&&a>u){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,u,a),e=!1;break}a=u}if(i!==void 0&&Im(i))for(let o=0,u=i.length;o!==u;++o){const h=i[o];if(isNaN(h)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,h),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Fo,s=e.length-1;let a=1;for(let o=1;o<s;++o){let u=!1;const h=e[o],p=e[o+1];if(h!==p&&(o!==1||h!==e[0]))if(i)u=!0;else{const d=o*n,m=d-n,_=d+n;for(let S=0;S!==n;++S){const M=t[d+S];if(M!==t[m+S]||M!==t[_+S]){u=!0;break}}}if(u){if(o!==a){e[a]=e[o];const d=o*n,m=a*n;for(let _=0;_!==n;++_)t[m+_]=t[d+_]}++a}}if(s>0){e[a]=e[s];for(let o=s*n,u=a*n,h=0;h!==n;++h)t[u+h]=t[o+h];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}}ni.prototype.ValueTypeName="";ni.prototype.TimeBufferType=Float32Array;ni.prototype.ValueBufferType=Float32Array;ni.prototype.DefaultInterpolation=Os;class es extends ni{constructor(e,t,n){super(e,t,n)}}es.prototype.ValueTypeName="bool";es.prototype.ValueBufferType=Array;es.prototype.DefaultInterpolation=Fs;es.prototype.InterpolantFactoryMethodLinear=void 0;es.prototype.InterpolantFactoryMethodSmooth=void 0;class yf extends ni{constructor(e,t,n,i){super(e,t,n,i)}}yf.prototype.ValueTypeName="color";class $r extends ni{constructor(e,t,n,i){super(e,t,n,i)}}$r.prototype.ValueTypeName="number";class Nm extends Gs{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,u=(n-t)/(i-t);let h=e*o;for(let p=h+o;h!==p;h+=4)Jn.slerpFlat(s,0,a,h-o,a,h,u);return s}}class Zr extends ni{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new Nm(this.times,this.values,this.getValueSize(),e)}}Zr.prototype.ValueTypeName="quaternion";Zr.prototype.InterpolantFactoryMethodSmooth=void 0;class ts extends ni{constructor(e,t,n){super(e,t,n)}}ts.prototype.ValueTypeName="string";ts.prototype.ValueBufferType=Array;ts.prototype.DefaultInterpolation=Fs;ts.prototype.InterpolantFactoryMethodLinear=void 0;ts.prototype.InterpolantFactoryMethodSmooth=void 0;class Jr extends ni{constructor(e,t,n,i){super(e,t,n,i)}}Jr.prototype.ValueTypeName="vector";class ll{constructor(e="",t=-1,n=[],i=wl){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=Zn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,i=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(Om(n[a]).scale(i));const s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s.userData=JSON.parse(e.userData||"{}"),s}static toJSON(e){const t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let s=0,a=n.length;s!==a;++s)t.push(ni.toJSON(n[s]));return i}static CreateFromMorphTargetSequence(e,t,n,i){const s=t.length,a=[];for(let o=0;o<s;o++){let u=[],h=[];u.push((o+s-1)%s,o,(o+1)%s),h.push(0,1,0);const p=Dm(u);u=nh(u,1,p),h=nh(h,1,p),!i&&u[0]===0&&(u.push(s),h.push(h[0])),a.push(new $r(".morphTargetInfluences["+t[o].name+"]",u,h).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const i={},s=/^([\w-]*?)([\d]+)$/;for(let o=0,u=e.length;o<u;o++){const h=e[o],p=h.name.match(s);if(p&&p.length>1){const d=p[1];let m=i[d];m||(i[d]=m=[]),m.push(h)}}const a=[];for(const o in i)a.push(this.CreateFromMorphTargetSequence(o,i[o],t,n));return a}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(d,m,_,S,M){if(_.length!==0){const y=[],g=[];_f(_,y,g,S),y.length!==0&&M.push(new d(m,y,g))}},i=[],s=e.name||"default",a=e.fps||30,o=e.blendMode;let u=e.length||-1;const h=e.hierarchy||[];for(let d=0;d<h.length;d++){const m=h[d].keys;if(!(!m||m.length===0))if(m[0].morphTargets){const _={};let S;for(S=0;S<m.length;S++)if(m[S].morphTargets)for(let M=0;M<m[S].morphTargets.length;M++)_[m[S].morphTargets[M]]=-1;for(const M in _){const y=[],g=[];for(let C=0;C!==m[S].morphTargets.length;++C){const I=m[S];y.push(I.time),g.push(I.morphTarget===M?1:0)}i.push(new $r(".morphTargetInfluence["+M+"]",y,g))}u=_.length*a}else{const _=".bones["+t[d].name+"]";n(Jr,_+".position",m,"pos",i),n(Zr,_+".quaternion",m,"rot",i),n(Jr,_+".scale",m,"scl",i)}}return i.length===0?null:new this(s,u,i,o)}resetDuration(){const e=this.tracks;let t=0;for(let n=0,i=e.length;n!==i;++n){const s=this.tracks[n];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());const t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}}function Fm(r){switch(r.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return $r;case"vector":case"vector2":case"vector3":case"vector4":return Jr;case"color":return yf;case"quaternion":return Zr;case"bool":case"boolean":return es;case"string":return ts}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+r)}function Om(r){if(r.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=Fm(r.type);if(r.times===void 0){const t=[],n=[];_f(r.keys,t,n,"value"),r.times=t,r.values=n}return e.parse!==void 0?e.parse(r):new e(r.name,r.times,r.values,r.interpolation)}const bi={enabled:!1,files:{},add:function(r,e){this.enabled!==!1&&(this.files[r]=e)},get:function(r){if(this.enabled!==!1)return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}};class Bm{constructor(e,t,n){const i=this;let s=!1,a=0,o=0,u;const h=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(p){o++,s===!1&&i.onStart!==void 0&&i.onStart(p,a,o),s=!0},this.itemEnd=function(p){a++,i.onProgress!==void 0&&i.onProgress(p,a,o),a===o&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(p){i.onError!==void 0&&i.onError(p)},this.resolveURL=function(p){return u?u(p):p},this.setURLModifier=function(p){return u=p,this},this.addHandler=function(p,d){return h.push(p,d),this},this.removeHandler=function(p){const d=h.indexOf(p);return d!==-1&&h.splice(d,2),this},this.getHandler=function(p){for(let d=0,m=h.length;d<m;d+=2){const _=h[d],S=h[d+1];if(_.global&&(_.lastIndex=0),_.test(p))return S}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const km=new Bm;class ns{constructor(e){this.manager=e!==void 0?e:km,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}ns.DEFAULT_MATERIAL_NAME="__DEFAULT";const xi={};class zm extends Error{constructor(e,t){super(e),this.response=t}}class xf extends ns{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=bi.get(`file:${e}`);if(s!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0),s;if(xi[e]!==void 0){xi[e].push({onLoad:t,onProgress:n,onError:i});return}xi[e]=[],xi[e].push({onLoad:t,onProgress:n,onError:i});const a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,u=this.responseType;fetch(a).then(h=>{if(h.status===200||h.status===0){if(h.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||h.body===void 0||h.body.getReader===void 0)return h;const p=xi[e],d=h.body.getReader(),m=h.headers.get("X-File-Size")||h.headers.get("Content-Length"),_=m?parseInt(m):0,S=_!==0;let M=0;const y=new ReadableStream({start(g){C();function C(){d.read().then(({done:I,value:E})=>{if(I)g.close();else{M+=E.byteLength;const D=new ProgressEvent("progress",{lengthComputable:S,loaded:M,total:_});for(let F=0,O=p.length;F<O;F++){const z=p[F];z.onProgress&&z.onProgress(D)}g.enqueue(E),C()}},I=>{g.error(I)})}}});return new Response(y)}else throw new zm(`fetch for "${h.url}" responded with ${h.status}: ${h.statusText}`,h)}).then(h=>{switch(u){case"arraybuffer":return h.arrayBuffer();case"blob":return h.blob();case"document":return h.text().then(p=>new DOMParser().parseFromString(p,o));case"json":return h.json();default:if(o==="")return h.text();{const d=/charset="?([^;"\s]*)"?/i.exec(o),m=d&&d[1]?d[1].toLowerCase():void 0,_=new TextDecoder(m);return h.arrayBuffer().then(S=>_.decode(S))}}}).then(h=>{bi.add(`file:${e}`,h);const p=xi[e];delete xi[e];for(let d=0,m=p.length;d<m;d++){const _=p[d];_.onLoad&&_.onLoad(h)}}).catch(h=>{const p=xi[e];if(p===void 0)throw this.manager.itemError(e),h;delete xi[e];for(let d=0,m=p.length;d<m;d++){const _=p[d];_.onError&&_.onError(h)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const Ur=new WeakMap;class Hm extends ns{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,a=bi.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0);else{let d=Ur.get(a);d===void 0&&(d=[],Ur.set(a,d)),d.push({onLoad:t,onError:i})}return a}const o=Bs("img");function u(){p(),t&&t(this);const d=Ur.get(this)||[];for(let m=0;m<d.length;m++){const _=d[m];_.onLoad&&_.onLoad(this)}Ur.delete(this),s.manager.itemEnd(e)}function h(d){p(),i&&i(d),bi.remove(`image:${e}`);const m=Ur.get(this)||[];for(let _=0;_<m.length;_++){const S=m[_];S.onError&&S.onError(d)}Ur.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function p(){o.removeEventListener("load",u,!1),o.removeEventListener("error",h,!1)}return o.addEventListener("load",u,!1),o.addEventListener("error",h,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),bi.add(`image:${e}`,o),s.manager.itemStart(e),o.src=e,o}}class Vm extends ns{constructor(e){super(e)}load(e,t,n,i){const s=new an,a=new Hm(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)},n,i),s}}class ro extends qt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new pt(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class Gm extends ro{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(qt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new pt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const cc=new xt,ih=new G,rh=new G;class Bl{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new vt(512,512),this.mapType=Qn,this.map=null,this.mapPass=null,this.matrix=new xt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ll,this._frameExtents=new vt(1,1),this._viewportCount=1,this._viewports=[new Ut(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;ih.setFromMatrixPosition(e.matrixWorld),t.position.copy(ih),rh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(rh),t.updateMatrixWorld(),cc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(cc,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(cc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class Wm extends Bl{constructor(){super(new Mn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,n=qr*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,s=e.distance||t.far;(n!==t.fov||i!==t.aspect||s!==t.far)&&(t.fov=n,t.aspect=i,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class Xm extends ro{constructor(e,t,n=0,i=Math.PI/3,s=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(qt.DEFAULT_UP),this.updateMatrix(),this.target=new qt,this.distance=n,this.angle=i,this.penumbra=s,this.decay=a,this.map=null,this.shadow=new Wm}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const sh=new xt,Es=new G,lc=new G;class Km extends Bl{constructor(){super(new Mn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new vt(4,2),this._viewportCount=6,this._viewports=[new Ut(2,1,1,1),new Ut(0,1,1,1),new Ut(3,1,1,1),new Ut(1,1,1,1),new Ut(3,0,1,1),new Ut(1,0,1,1)],this._cubeDirections=[new G(1,0,0),new G(-1,0,0),new G(0,0,1),new G(0,0,-1),new G(0,1,0),new G(0,-1,0)],this._cubeUps=[new G(0,1,0),new G(0,1,0),new G(0,1,0),new G(0,1,0),new G(0,0,1),new G(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,i=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),Es.setFromMatrixPosition(e.matrixWorld),n.position.copy(Es),lc.copy(n.position),lc.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(lc),n.updateMatrixWorld(),i.makeTranslation(-Es.x,-Es.y,-Es.z),sh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(sh,n.coordinateSystem,n.reversedDepth)}}class jm extends ro{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Km}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class so extends hf{constructor(e=-1,t=1,n=1,i=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let s=n-e,a=n+e,o=i+t,u=i-t;if(this.view!==null&&this.view.enabled){const h=(this.right-this.left)/this.view.fullWidth/this.zoom,p=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=h*this.view.offsetX,a=s+h*this.view.width,o-=p*this.view.offsetY,u=o-p*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,u,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class qm extends Bl{constructor(){super(new so(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class kl extends ro{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(qt.DEFAULT_UP),this.updateMatrix(),this.target=new qt,this.shadow=new qm}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Is{static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}const uc=new WeakMap;class Ym extends ns{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,a=bi.get(`image-bitmap:${e}`);if(a!==void 0){if(s.manager.itemStart(e),a.then){a.then(h=>{if(uc.has(a)===!0)i&&i(uc.get(a)),s.manager.itemError(e),s.manager.itemEnd(e);else return t&&t(h),s.manager.itemEnd(e),h});return}return setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0),a}const o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;const u=fetch(e,o).then(function(h){return h.blob()}).then(function(h){return createImageBitmap(h,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(h){return bi.add(`image-bitmap:${e}`,h),t&&t(h),s.manager.itemEnd(e),h}).catch(function(h){i&&i(h),uc.set(u,h),bi.remove(`image-bitmap:${e}`),s.manager.itemError(e),s.manager.itemEnd(e)});bi.add(`image-bitmap:${e}`,u),s.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}class $m extends Mn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class Zm{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}class Jm{constructor(e,t,n){this.binding=e,this.valueSize=n;let i,s,a;switch(t){case"quaternion":i=this._slerp,s=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,s=this._select,a=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,s=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=s,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){const n=this.buffer,i=this.valueSize,s=e*i+i;let a=this.cumulativeWeight;if(a===0){for(let o=0;o!==i;++o)n[s+o]=n[o];a=t}else{a+=t;const o=t/a;this._mixBufferRegion(n,s,0,o,i)}this.cumulativeWeight=a}accumulateAdditive(e){const t=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,i,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){const t=this.valueSize,n=this.buffer,i=e*t+t,s=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,s<1){const u=t*this._origIndex;this._mixBufferRegion(n,i,u,1-s,t)}a>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*t,1,t);for(let u=t,h=t+t;u!==h;++u)if(n[u]!==n[u+t]){o.setValue(n,i);break}}saveOriginalState(){const e=this.binding,t=this.buffer,n=this.valueSize,i=n*this._origIndex;e.getValue(t,i);for(let s=n,a=i;s!==a;++s)t[s]=t[i+s%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){const e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){const e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){const e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,i,s){if(i>=.5)for(let a=0;a!==s;++a)e[t+a]=e[n+a]}_slerp(e,t,n,i){Jn.slerpFlat(e,t,e,t,e,n,i)}_slerpAdditive(e,t,n,i,s){const a=this._workIndex*s;Jn.multiplyQuaternionsFlat(e,a,e,t,e,n),Jn.slerpFlat(e,t,e,t,e,a,i)}_lerp(e,t,n,i,s){const a=1-i;for(let o=0;o!==s;++o){const u=t+o;e[u]=e[u]*a+e[n+o]*i}}_lerpAdditive(e,t,n,i,s){for(let a=0;a!==s;++a){const o=t+a;e[o]=e[o]+e[n+a]*i}}}const zl="\\[\\]\\.:\\/",Qm=new RegExp("["+zl+"]","g"),Hl="[^"+zl+"]",eg="[^"+zl.replace("\\.","")+"]",tg=/((?:WC+[\/:])*)/.source.replace("WC",Hl),ng=/(WCOD+)?/.source.replace("WCOD",eg),ig=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Hl),rg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Hl),sg=new RegExp("^"+tg+ng+ig+rg+"$"),ag=["material","materials","bones","map"];class og{constructor(e,t,n){const i=n||Nt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class Nt{constructor(e,t,n){this.path=t,this.parsedPath=n||Nt.parseTrackName(t),this.node=Nt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new Nt.Composite(e,t,n):new Nt(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Qm,"")}static parseTrackName(e){const t=sg.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){const s=n.nodeName.substring(i+1);ag.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(s){for(let a=0;a<s.length;a++){const o=s[a];if(o.name===t||o.uuid===t)return o;const u=n(o.children);if(u)return u}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,i=t.propertyName;let s=t.propertyIndex;if(e||(e=Nt.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let h=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let p=0;p<e.length;p++)if(e[p].name===h){h=p;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(h!==void 0){if(e[h]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[h]}}const a=e[i];if(a===void 0){const h=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let u=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}u=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(u=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(u=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[u],this.setValue=this.SetterByBindingTypeAndVersioning[u][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}Nt.Composite=og;Nt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Nt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Nt.prototype.GetterByBindingType=[Nt.prototype._getValue_direct,Nt.prototype._getValue_array,Nt.prototype._getValue_arrayElement,Nt.prototype._getValue_toArray];Nt.prototype.SetterByBindingTypeAndVersioning=[[Nt.prototype._setValue_direct,Nt.prototype._setValue_direct_setNeedsUpdate,Nt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Nt.prototype._setValue_array,Nt.prototype._setValue_array_setNeedsUpdate,Nt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Nt.prototype._setValue_arrayElement,Nt.prototype._setValue_arrayElement_setNeedsUpdate,Nt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Nt.prototype._setValue_fromArray,Nt.prototype._setValue_fromArray_setNeedsUpdate,Nt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class cg{constructor(e,t,n=null,i=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=i;const s=t.tracks,a=s.length,o=new Array(a),u={endingStart:Br,endingEnd:Br};for(let h=0;h!==a;++h){const p=s[h].createInterpolant(null);o[h]=p,p.settings=u}this._interpolantSettings=u,this._interpolants=o,this._propertyBindings=new Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=pp,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){const i=this._clip.duration,s=e._clip.duration,a=s/i,o=i/s;e.warp(1,a,t),this.warp(o,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){const e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){const i=this._mixer,s=i.time,a=this.timeScale;let o=this._timeScaleInterpolant;o===null&&(o=i._lendControlInterpolant(),this._timeScaleInterpolant=o);const u=o.parameterPositions,h=o.sampleValues;return u[0]=s,u[1]=s+n,h[0]=e/a,h[1]=t/a,this}stopWarping(){const e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,i){if(!this.enabled){this._updateWeight(e);return}const s=this._startTime;if(s!==null){const u=(e-s)*n;u<0||n===0?t=0:(this._startTime=null,t=n*u)}t*=this._updateTimeScale(e);const a=this._updateTime(t),o=this._updateWeight(e);if(o>0){const u=this._interpolants,h=this._propertyBindings;switch(this.blendMode){case gp:for(let p=0,d=u.length;p!==d;++p)u[p].evaluate(a),h[p].accumulateAdditive(o);break;case wl:default:for(let p=0,d=u.length;p!==d;++p)u[p].evaluate(a),h[p].accumulate(i,o)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;const n=this._weightInterpolant;if(n!==null){const i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;const n=this._timeScaleInterpolant;if(n!==null){const i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){const t=this._clip.duration,n=this.loop;let i=this.time+e,s=this._loopCount;const a=n===mp;if(e===0)return s===-1?i:a&&(s&1)===1?t-i:i;if(n===dp){s===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(i>=t)i=t;else if(i<0)i=0;else{this.time=i;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(s===-1&&(e>=0?(s=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),i>=t||i<0){const o=Math.floor(i/t);i-=t*o,s+=Math.abs(o);const u=this.repetitions-s;if(u<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=e>0?t:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(u===1){const h=e<0;this._setEndings(h,!h,a)}else this._setEndings(!1,!1,a);this._loopCount=s,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this.time=i;if(a&&(s&1)===1)return t-i}return i}_setEndings(e,t,n){const i=this._interpolantSettings;n?(i.endingStart=kr,i.endingEnd=kr):(e?i.endingStart=this.zeroSlopeAtStart?kr:Br:i.endingStart=Xa,t?i.endingEnd=this.zeroSlopeAtEnd?kr:Br:i.endingEnd=Xa)}_scheduleFading(e,t,n){const i=this._mixer,s=i.time;let a=this._weightInterpolant;a===null&&(a=i._lendControlInterpolant(),this._weightInterpolant=a);const o=a.parameterPositions,u=a.sampleValues;return o[0]=s,u[0]=t,o[1]=s+e,u[1]=n,this}}const lg=new Float32Array(1);class Mf extends pr{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){const n=e._localRoot||this._root,i=e._clip.tracks,s=i.length,a=e._propertyBindings,o=e._interpolants,u=n.uuid,h=this._bindingsByRootAndName;let p=h[u];p===void 0&&(p={},h[u]=p);for(let d=0;d!==s;++d){const m=i[d],_=m.name;let S=p[_];if(S!==void 0)++S.referenceCount,a[d]=S;else{if(S=a[d],S!==void 0){S._cacheIndex===null&&(++S.referenceCount,this._addInactiveBinding(S,u,_));continue}const M=t&&t._propertyBindings[d].binding.parsedPath;S=new Jm(Nt.create(n,_,M),m.ValueTypeName,m.getValueSize()),++S.referenceCount,this._addInactiveBinding(S,u,_),a[d]=S}o[d].resultBuffer=S.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){const n=(e._localRoot||this._root).uuid,i=e._clip.uuid,s=this._actionsByClip[i];this._bindAction(e,s&&s.knownActions[0]),this._addInactiveAction(e,i,n)}const t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){const s=t[n];s.useCount++===0&&(this._lendBinding(s),s.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){const t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){const s=t[n];--s.useCount===0&&(s.restoreOriginalState(),this._takeBackBinding(s))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;const e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){const t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){const i=this._actions,s=this._actionsByClip;let a=s[t];if(a===void 0)a={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,s[t]=a;else{const o=a.knownActions;e._byClipCacheIndex=o.length,o.push(e)}e._cacheIndex=i.length,i.push(e),a.actionByRoot[n]=e}_removeInactiveAction(e){const t=this._actions,n=t[t.length-1],i=e._cacheIndex;n._cacheIndex=i,t[i]=n,t.pop(),e._cacheIndex=null;const s=e._clip.uuid,a=this._actionsByClip,o=a[s],u=o.knownActions,h=u[u.length-1],p=e._byClipCacheIndex;h._byClipCacheIndex=p,u[p]=h,u.pop(),e._byClipCacheIndex=null;const d=o.actionByRoot,m=(e._localRoot||this._root).uuid;delete d[m],u.length===0&&delete a[s],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){const t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){const s=t[n];--s.referenceCount===0&&this._removeInactiveBinding(s)}}_lendAction(e){const t=this._actions,n=e._cacheIndex,i=this._nActiveActions++,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_takeBackAction(e){const t=this._actions,n=e._cacheIndex,i=--this._nActiveActions,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_addInactiveBinding(e,t,n){const i=this._bindingsByRootAndName,s=this._bindings;let a=i[t];a===void 0&&(a={},i[t]=a),a[n]=e,e._cacheIndex=s.length,s.push(e)}_removeInactiveBinding(e){const t=this._bindings,n=e.binding,i=n.rootNode.uuid,s=n.path,a=this._bindingsByRootAndName,o=a[i],u=t[t.length-1],h=e._cacheIndex;u._cacheIndex=h,t[h]=u,t.pop(),delete o[s],Object.keys(o).length===0&&delete a[i]}_lendBinding(e){const t=this._bindings,n=e._cacheIndex,i=this._nActiveBindings++,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_takeBackBinding(e){const t=this._bindings,n=e._cacheIndex,i=--this._nActiveBindings,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_lendControlInterpolant(){const e=this._controlInterpolants,t=this._nActiveControlInterpolants++;let n=e[t];return n===void 0&&(n=new vf(new Float32Array(2),new Float32Array(2),1,lg),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){const t=this._controlInterpolants,n=e.__cacheIndex,i=--this._nActiveControlInterpolants,s=t[i];e.__cacheIndex=i,t[i]=e,s.__cacheIndex=n,t[n]=s}clipAction(e,t,n){const i=t||this._root,s=i.uuid;let a=typeof e=="string"?ll.findByName(i,e):e;const o=a!==null?a.uuid:e,u=this._actionsByClip[o];let h=null;if(n===void 0&&(a!==null?n=a.blendMode:n=wl),u!==void 0){const d=u.actionByRoot[s];if(d!==void 0&&d.blendMode===n)return d;h=u.knownActions[0],a===null&&(a=h._clip)}if(a===null)return null;const p=new cg(this,a,t,n);return this._bindAction(p,h),this._addInactiveAction(p,o,s),p}existingAction(e,t){const n=t||this._root,i=n.uuid,s=typeof e=="string"?ll.findByName(n,e):e,a=s?s.uuid:e,o=this._actionsByClip[a];return o!==void 0&&o.actionByRoot[i]||null}stopAllAction(){const e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;const t=this._actions,n=this._nActiveActions,i=this.time+=e,s=Math.sign(e),a=this._accuIndex^=1;for(let h=0;h!==n;++h)t[h]._update(i,e,s,a);const o=this._bindings,u=this._nActiveBindings;for(let h=0;h!==u;++h)o[h].apply(a);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){const t=this._actions,n=e.uuid,i=this._actionsByClip,s=i[n];if(s!==void 0){const a=s.knownActions;for(let o=0,u=a.length;o!==u;++o){const h=a[o];this._deactivateAction(h);const p=h._cacheIndex,d=t[t.length-1];h._cacheIndex=null,h._byClipCacheIndex=null,d._cacheIndex=p,t[p]=d,t.pop(),this._removeInactiveBindingsForAction(h)}delete i[n]}}uncacheRoot(e){const t=e.uuid,n=this._actionsByClip;for(const a in n){const o=n[a].actionByRoot,u=o[t];u!==void 0&&(this._deactivateAction(u),this._removeInactiveAction(u))}const i=this._bindingsByRootAndName,s=i[t];if(s!==void 0)for(const a in s){const o=s[a];o.restoreOriginalState(),this._removeInactiveBinding(o)}}uncacheAction(e,t){const n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}}const ah=new xt;class ul{constructor(e,t,n=0,i=1/0){this.ray=new zs(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new Cl,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return ah.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ah),this}intersectObject(e,t=!0,n=[]){return hl(e,this,n,t),n.sort(oh),n}intersectObjects(e,t=!0,n=[]){for(let i=0,s=e.length;i<s;i++)hl(e[i],this,n,t);return n.sort(oh),n}}function oh(r,e){return r.distance-e.distance}function hl(r,e,t,n){let i=!0;if(r.layers.test(e.layers)&&r.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){const s=r.children;for(let a=0,o=s.length;a<o;a++)hl(s[a],e,t,!0)}}function ch(r,e,t,n){const i=ug(n);switch(t){case Jh:return r*e;case Sl:return r*e/i.components*i.byteLength;case bl:return r*e/i.components*i.byteLength;case ef:return r*e*2/i.components*i.byteLength;case El:return r*e*2/i.components*i.byteLength;case Qh:return r*e*3/i.components*i.byteLength;case zn:return r*e*4/i.components*i.byteLength;case Tl:return r*e*4/i.components*i.byteLength;case Oa:case Ba:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case ka:case za:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Dc:case Uc:return Math.max(r,16)*Math.max(e,8)/4;case Ic:case Lc:return Math.max(r,8)*Math.max(e,8)/2;case Nc:case Fc:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case Oc:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Bc:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case kc:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case zc:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case Hc:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case Vc:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case Gc:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case Wc:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case Xc:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case Kc:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case jc:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case qc:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case Yc:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case $c:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case Zc:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case Jc:case Qc:case el:return Math.ceil(r/4)*Math.ceil(e/4)*16;case tl:case nl:return Math.ceil(r/4)*Math.ceil(e/4)*8;case il:case rl:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function ug(r){switch(r){case Qn:case qh:return{byteLength:1,components:1};case Ds:case Yh:case Qr:return{byteLength:2,components:1};case xl:case Ml:return{byteLength:2,components:4};case dr:case yl:case $n:return{byteLength:4,components:1};case $h:case Zh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:vl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=vl);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Sf(){let r=null,e=!1,t=null,n=null;function i(s,a){t(s,a),n=r.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=r.requestAnimationFrame(i),e=!0)},stop:function(){r.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){r=s}}}function hg(r){const e=new WeakMap;function t(o,u){const h=o.array,p=o.usage,d=h.byteLength,m=r.createBuffer();r.bindBuffer(u,m),r.bufferData(u,h,p),o.onUploadCallback();let _;if(h instanceof Float32Array)_=r.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)_=r.HALF_FLOAT;else if(h instanceof Uint16Array)o.isFloat16BufferAttribute?_=r.HALF_FLOAT:_=r.UNSIGNED_SHORT;else if(h instanceof Int16Array)_=r.SHORT;else if(h instanceof Uint32Array)_=r.UNSIGNED_INT;else if(h instanceof Int32Array)_=r.INT;else if(h instanceof Int8Array)_=r.BYTE;else if(h instanceof Uint8Array)_=r.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)_=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:m,type:_,bytesPerElement:h.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,u,h){const p=u.array,d=u.updateRanges;if(r.bindBuffer(h,o),d.length===0)r.bufferSubData(h,0,p);else{d.sort((_,S)=>_.start-S.start);let m=0;for(let _=1;_<d.length;_++){const S=d[m],M=d[_];M.start<=S.start+S.count+1?S.count=Math.max(S.count,M.start+M.count-S.start):(++m,d[m]=M)}d.length=m+1;for(let _=0,S=d.length;_<S;_++){const M=d[_];r.bufferSubData(h,M.start*p.BYTES_PER_ELEMENT,p,M.start,M.count)}u.clearUpdateRanges()}u.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const u=e.get(o);u&&(r.deleteBuffer(u.buffer),e.delete(o))}function a(o,u){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const p=e.get(o);(!p||p.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const h=e.get(o);if(h===void 0)e.set(o,t(o,u));else if(h.version<o.version){if(h.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,o,u),h.version=o.version}}return{get:i,remove:s,update:a}}var fg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,dg=`#ifdef USE_ALPHAHASH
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
#endif`,pg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,mg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,gg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,_g=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,vg=`#ifdef USE_AOMAP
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
#endif`,yg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,xg=`#ifdef USE_BATCHING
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
#endif`,Mg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Sg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,bg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Eg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Tg=`#ifdef USE_IRIDESCENCE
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
#endif`,wg=`#ifdef USE_BUMPMAP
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
#endif`,Ag=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Rg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Cg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Pg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ig=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Dg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Lg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ug=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Ng=`#define PI 3.141592653589793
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
} // validated`,Fg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Og=`vec3 transformedNormal = objectNormal;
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
#endif`,Bg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,kg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,zg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Hg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Vg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Gg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Wg=`#ifdef USE_ENVMAP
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
#endif`,Xg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Kg=`#ifdef USE_ENVMAP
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
#endif`,jg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,qg=`#ifdef USE_ENVMAP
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
#endif`,Yg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,$g=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Zg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Jg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Qg=`#ifdef USE_GRADIENTMAP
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
}`,e_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,t_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,n_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,i_=`uniform bool receiveShadow;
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
#endif`,r_=`#ifdef USE_ENVMAP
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
#endif`,s_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,a_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,o_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,c_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,l_=`PhysicalMaterial material;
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
#endif`,u_=`struct PhysicalMaterial {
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
}`,h_=`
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
#endif`,f_=`#if defined( RE_IndirectDiffuse )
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
#endif`,d_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,p_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,m_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,g_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,__=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,v_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,y_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,x_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,M_=`#if defined( USE_POINTS_UV )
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
#endif`,S_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,b_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,E_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,T_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,w_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,A_=`#ifdef USE_MORPHTARGETS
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
#endif`,R_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,C_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,P_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,I_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,D_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,L_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,U_=`#ifdef USE_NORMALMAP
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
#endif`,N_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,F_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,O_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,B_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,k_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,z_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,H_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,V_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,G_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,W_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,X_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,K_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,j_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,q_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Y_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,$_=`float getShadowMask() {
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
}`,Z_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,J_=`#ifdef USE_SKINNING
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
#endif`,Q_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ev=`#ifdef USE_SKINNING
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
#endif`,tv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,nv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,iv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,rv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,sv=`#ifdef USE_TRANSMISSION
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
#endif`,av=`#ifdef USE_TRANSMISSION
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
#endif`,ov=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const hv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,fv=`uniform sampler2D t2D;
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
}`,dv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,pv=`#ifdef ENVMAP_TYPE_CUBE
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
}`,mv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_v=`#include <common>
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
}`,vv=`#if DEPTH_PACKING == 3200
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
}`,yv=`#define DISTANCE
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
}`,xv=`#define DISTANCE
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
}`,Mv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Sv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bv=`uniform float scale;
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
}`,Ev=`uniform vec3 diffuse;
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
}`,Tv=`#include <common>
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
}`,wv=`uniform vec3 diffuse;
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
}`,Av=`#define LAMBERT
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
}`,Rv=`#define LAMBERT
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
}`,Cv=`#define MATCAP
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
}`,Pv=`#define MATCAP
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
}`,Iv=`#define NORMAL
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
}`,Dv=`#define NORMAL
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
}`,Lv=`#define PHONG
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
}`,Uv=`#define PHONG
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
}`,Nv=`#define STANDARD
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
}`,Fv=`#define STANDARD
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
}`,Ov=`#define TOON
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
}`,Bv=`#define TOON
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
}`,kv=`uniform float size;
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
}`,zv=`uniform vec3 diffuse;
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
}`,Hv=`#include <common>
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
}`,Vv=`uniform vec3 color;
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
}`,Gv=`uniform float rotation;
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
}`,Wv=`uniform vec3 diffuse;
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
}`,St={alphahash_fragment:fg,alphahash_pars_fragment:dg,alphamap_fragment:pg,alphamap_pars_fragment:mg,alphatest_fragment:gg,alphatest_pars_fragment:_g,aomap_fragment:vg,aomap_pars_fragment:yg,batching_pars_vertex:xg,batching_vertex:Mg,begin_vertex:Sg,beginnormal_vertex:bg,bsdfs:Eg,iridescence_fragment:Tg,bumpmap_pars_fragment:wg,clipping_planes_fragment:Ag,clipping_planes_pars_fragment:Rg,clipping_planes_pars_vertex:Cg,clipping_planes_vertex:Pg,color_fragment:Ig,color_pars_fragment:Dg,color_pars_vertex:Lg,color_vertex:Ug,common:Ng,cube_uv_reflection_fragment:Fg,defaultnormal_vertex:Og,displacementmap_pars_vertex:Bg,displacementmap_vertex:kg,emissivemap_fragment:zg,emissivemap_pars_fragment:Hg,colorspace_fragment:Vg,colorspace_pars_fragment:Gg,envmap_fragment:Wg,envmap_common_pars_fragment:Xg,envmap_pars_fragment:Kg,envmap_pars_vertex:jg,envmap_physical_pars_fragment:r_,envmap_vertex:qg,fog_vertex:Yg,fog_pars_vertex:$g,fog_fragment:Zg,fog_pars_fragment:Jg,gradientmap_pars_fragment:Qg,lightmap_pars_fragment:e_,lights_lambert_fragment:t_,lights_lambert_pars_fragment:n_,lights_pars_begin:i_,lights_toon_fragment:s_,lights_toon_pars_fragment:a_,lights_phong_fragment:o_,lights_phong_pars_fragment:c_,lights_physical_fragment:l_,lights_physical_pars_fragment:u_,lights_fragment_begin:h_,lights_fragment_maps:f_,lights_fragment_end:d_,logdepthbuf_fragment:p_,logdepthbuf_pars_fragment:m_,logdepthbuf_pars_vertex:g_,logdepthbuf_vertex:__,map_fragment:v_,map_pars_fragment:y_,map_particle_fragment:x_,map_particle_pars_fragment:M_,metalnessmap_fragment:S_,metalnessmap_pars_fragment:b_,morphinstance_vertex:E_,morphcolor_vertex:T_,morphnormal_vertex:w_,morphtarget_pars_vertex:A_,morphtarget_vertex:R_,normal_fragment_begin:C_,normal_fragment_maps:P_,normal_pars_fragment:I_,normal_pars_vertex:D_,normal_vertex:L_,normalmap_pars_fragment:U_,clearcoat_normal_fragment_begin:N_,clearcoat_normal_fragment_maps:F_,clearcoat_pars_fragment:O_,iridescence_pars_fragment:B_,opaque_fragment:k_,packing:z_,premultiplied_alpha_fragment:H_,project_vertex:V_,dithering_fragment:G_,dithering_pars_fragment:W_,roughnessmap_fragment:X_,roughnessmap_pars_fragment:K_,shadowmap_pars_fragment:j_,shadowmap_pars_vertex:q_,shadowmap_vertex:Y_,shadowmask_pars_fragment:$_,skinbase_vertex:Z_,skinning_pars_vertex:J_,skinning_vertex:Q_,skinnormal_vertex:ev,specularmap_fragment:tv,specularmap_pars_fragment:nv,tonemapping_fragment:iv,tonemapping_pars_fragment:rv,transmission_fragment:sv,transmission_pars_fragment:av,uv_pars_fragment:ov,uv_pars_vertex:cv,uv_vertex:lv,worldpos_vertex:uv,background_vert:hv,background_frag:fv,backgroundCube_vert:dv,backgroundCube_frag:pv,cube_vert:mv,cube_frag:gv,depth_vert:_v,depth_frag:vv,distanceRGBA_vert:yv,distanceRGBA_frag:xv,equirect_vert:Mv,equirect_frag:Sv,linedashed_vert:bv,linedashed_frag:Ev,meshbasic_vert:Tv,meshbasic_frag:wv,meshlambert_vert:Av,meshlambert_frag:Rv,meshmatcap_vert:Cv,meshmatcap_frag:Pv,meshnormal_vert:Iv,meshnormal_frag:Dv,meshphong_vert:Lv,meshphong_frag:Uv,meshphysical_vert:Nv,meshphysical_frag:Fv,meshtoon_vert:Ov,meshtoon_frag:Bv,points_vert:kv,points_frag:zv,shadow_vert:Hv,shadow_frag:Vv,sprite_vert:Gv,sprite_frag:Wv},Ne={common:{diffuse:{value:new pt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new yt},alphaMap:{value:null},alphaMapTransform:{value:new yt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new yt}},envmap:{envMap:{value:null},envMapRotation:{value:new yt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new yt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new yt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new yt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new yt},normalScale:{value:new vt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new yt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new yt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new yt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new yt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new pt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new pt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new yt},alphaTest:{value:0},uvTransform:{value:new yt}},sprite:{diffuse:{value:new pt(16777215)},opacity:{value:1},center:{value:new vt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new yt},alphaMap:{value:null},alphaMapTransform:{value:new yt},alphaTest:{value:0}}},si={basic:{uniforms:xn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.fog]),vertexShader:St.meshbasic_vert,fragmentShader:St.meshbasic_frag},lambert:{uniforms:xn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new pt(0)}}]),vertexShader:St.meshlambert_vert,fragmentShader:St.meshlambert_frag},phong:{uniforms:xn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new pt(0)},specular:{value:new pt(1118481)},shininess:{value:30}}]),vertexShader:St.meshphong_vert,fragmentShader:St.meshphong_frag},standard:{uniforms:xn([Ne.common,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.roughnessmap,Ne.metalnessmap,Ne.fog,Ne.lights,{emissive:{value:new pt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:St.meshphysical_vert,fragmentShader:St.meshphysical_frag},toon:{uniforms:xn([Ne.common,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.gradientmap,Ne.fog,Ne.lights,{emissive:{value:new pt(0)}}]),vertexShader:St.meshtoon_vert,fragmentShader:St.meshtoon_frag},matcap:{uniforms:xn([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,{matcap:{value:null}}]),vertexShader:St.meshmatcap_vert,fragmentShader:St.meshmatcap_frag},points:{uniforms:xn([Ne.points,Ne.fog]),vertexShader:St.points_vert,fragmentShader:St.points_frag},dashed:{uniforms:xn([Ne.common,Ne.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:St.linedashed_vert,fragmentShader:St.linedashed_frag},depth:{uniforms:xn([Ne.common,Ne.displacementmap]),vertexShader:St.depth_vert,fragmentShader:St.depth_frag},normal:{uniforms:xn([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,{opacity:{value:1}}]),vertexShader:St.meshnormal_vert,fragmentShader:St.meshnormal_frag},sprite:{uniforms:xn([Ne.sprite,Ne.fog]),vertexShader:St.sprite_vert,fragmentShader:St.sprite_frag},background:{uniforms:{uvTransform:{value:new yt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:St.background_vert,fragmentShader:St.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new yt}},vertexShader:St.backgroundCube_vert,fragmentShader:St.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:St.cube_vert,fragmentShader:St.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:St.equirect_vert,fragmentShader:St.equirect_frag},distanceRGBA:{uniforms:xn([Ne.common,Ne.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:St.distanceRGBA_vert,fragmentShader:St.distanceRGBA_frag},shadow:{uniforms:xn([Ne.lights,Ne.fog,{color:{value:new pt(0)},opacity:{value:1}}]),vertexShader:St.shadow_vert,fragmentShader:St.shadow_frag}};si.physical={uniforms:xn([si.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new yt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new yt},clearcoatNormalScale:{value:new vt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new yt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new yt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new yt},sheen:{value:0},sheenColor:{value:new pt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new yt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new yt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new yt},transmissionSamplerSize:{value:new vt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new yt},attenuationDistance:{value:0},attenuationColor:{value:new pt(0)},specularColor:{value:new pt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new yt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new yt},anisotropyVector:{value:new vt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new yt}}]),vertexShader:St.meshphysical_vert,fragmentShader:St.meshphysical_frag};const La={r:0,b:0,g:0},ir=new ui,Xv=new xt;function Kv(r,e,t,n,i,s,a){const o=new pt(0);let u=s===!0?0:1,h,p,d=null,m=0,_=null;function S(I){let E=I.isScene===!0?I.background:null;return E&&E.isTexture&&(E=(I.backgroundBlurriness>0?t:e).get(E)),E}function M(I){let E=!1;const D=S(I);D===null?g(o,u):D&&D.isColor&&(g(D,1),E=!0);const F=r.xr.getEnvironmentBlendMode();F==="additive"?n.buffers.color.setClear(0,0,0,1,a):F==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(r.autoClear||E)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function y(I,E){const D=S(E);D&&(D.isCubeTexture||D.mapping===Ja)?(p===void 0&&(p=new un(new Hs(1,1,1),new hi({name:"BackgroundCubeMaterial",uniforms:Yr(si.backgroundCube.uniforms),vertexShader:si.backgroundCube.vertexShader,fragmentShader:si.backgroundCube.fragmentShader,side:wn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),p.geometry.deleteAttribute("normal"),p.geometry.deleteAttribute("uv"),p.onBeforeRender=function(F,O,z){this.matrixWorld.copyPosition(z.matrixWorld)},Object.defineProperty(p.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(p)),ir.copy(E.backgroundRotation),ir.x*=-1,ir.y*=-1,ir.z*=-1,D.isCubeTexture&&D.isRenderTargetTexture===!1&&(ir.y*=-1,ir.z*=-1),p.material.uniforms.envMap.value=D,p.material.uniforms.flipEnvMap.value=D.isCubeTexture&&D.isRenderTargetTexture===!1?-1:1,p.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,p.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,p.material.uniforms.backgroundRotation.value.setFromMatrix4(Xv.makeRotationFromEuler(ir)),p.material.toneMapped=Dt.getTransfer(D.colorSpace)!==Bt,(d!==D||m!==D.version||_!==r.toneMapping)&&(p.material.needsUpdate=!0,d=D,m=D.version,_=r.toneMapping),p.layers.enableAll(),I.unshift(p,p.geometry,p.material,0,0,null)):D&&D.isTexture&&(h===void 0&&(h=new un(new to(2,2),new hi({name:"BackgroundMaterial",uniforms:Yr(si.background.uniforms),vertexShader:si.background.vertexShader,fragmentShader:si.background.fragmentShader,side:Ti,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(h)),h.material.uniforms.t2D.value=D,h.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,h.material.toneMapped=Dt.getTransfer(D.colorSpace)!==Bt,D.matrixAutoUpdate===!0&&D.updateMatrix(),h.material.uniforms.uvTransform.value.copy(D.matrix),(d!==D||m!==D.version||_!==r.toneMapping)&&(h.material.needsUpdate=!0,d=D,m=D.version,_=r.toneMapping),h.layers.enableAll(),I.unshift(h,h.geometry,h.material,0,0,null))}function g(I,E){I.getRGB(La,uf(r)),n.buffers.color.setClear(La.r,La.g,La.b,E,a)}function C(){p!==void 0&&(p.geometry.dispose(),p.material.dispose(),p=void 0),h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0)}return{getClearColor:function(){return o},setClearColor:function(I,E=1){o.set(I),u=E,g(o,u)},getClearAlpha:function(){return u},setClearAlpha:function(I){u=I,g(o,u)},render:M,addToRenderList:y,dispose:C}}function jv(r,e){const t=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=m(null);let s=i,a=!1;function o(A,H,Y,ie,re){let oe=!1;const X=d(ie,Y,H);s!==X&&(s=X,h(s.object)),oe=_(A,ie,Y,re),oe&&S(A,ie,Y,re),re!==null&&e.update(re,r.ELEMENT_ARRAY_BUFFER),(oe||a)&&(a=!1,E(A,H,Y,ie),re!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(re).buffer))}function u(){return r.createVertexArray()}function h(A){return r.bindVertexArray(A)}function p(A){return r.deleteVertexArray(A)}function d(A,H,Y){const ie=Y.wireframe===!0;let re=n[A.id];re===void 0&&(re={},n[A.id]=re);let oe=re[H.id];oe===void 0&&(oe={},re[H.id]=oe);let X=oe[ie];return X===void 0&&(X=m(u()),oe[ie]=X),X}function m(A){const H=[],Y=[],ie=[];for(let re=0;re<t;re++)H[re]=0,Y[re]=0,ie[re]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:H,enabledAttributes:Y,attributeDivisors:ie,object:A,attributes:{},index:null}}function _(A,H,Y,ie){const re=s.attributes,oe=H.attributes;let X=0;const pe=Y.getAttributes();for(const Q in pe)if(pe[Q].location>=0){const Re=re[Q];let ze=oe[Q];if(ze===void 0&&(Q==="instanceMatrix"&&A.instanceMatrix&&(ze=A.instanceMatrix),Q==="instanceColor"&&A.instanceColor&&(ze=A.instanceColor)),Re===void 0||Re.attribute!==ze||ze&&Re.data!==ze.data)return!0;X++}return s.attributesNum!==X||s.index!==ie}function S(A,H,Y,ie){const re={},oe=H.attributes;let X=0;const pe=Y.getAttributes();for(const Q in pe)if(pe[Q].location>=0){let Re=oe[Q];Re===void 0&&(Q==="instanceMatrix"&&A.instanceMatrix&&(Re=A.instanceMatrix),Q==="instanceColor"&&A.instanceColor&&(Re=A.instanceColor));const ze={};ze.attribute=Re,Re&&Re.data&&(ze.data=Re.data),re[Q]=ze,X++}s.attributes=re,s.attributesNum=X,s.index=ie}function M(){const A=s.newAttributes;for(let H=0,Y=A.length;H<Y;H++)A[H]=0}function y(A){g(A,0)}function g(A,H){const Y=s.newAttributes,ie=s.enabledAttributes,re=s.attributeDivisors;Y[A]=1,ie[A]===0&&(r.enableVertexAttribArray(A),ie[A]=1),re[A]!==H&&(r.vertexAttribDivisor(A,H),re[A]=H)}function C(){const A=s.newAttributes,H=s.enabledAttributes;for(let Y=0,ie=H.length;Y<ie;Y++)H[Y]!==A[Y]&&(r.disableVertexAttribArray(Y),H[Y]=0)}function I(A,H,Y,ie,re,oe,X){X===!0?r.vertexAttribIPointer(A,H,Y,re,oe):r.vertexAttribPointer(A,H,Y,ie,re,oe)}function E(A,H,Y,ie){M();const re=ie.attributes,oe=Y.getAttributes(),X=H.defaultAttributeValues;for(const pe in oe){const Q=oe[pe];if(Q.location>=0){let Se=re[pe];if(Se===void 0&&(pe==="instanceMatrix"&&A.instanceMatrix&&(Se=A.instanceMatrix),pe==="instanceColor"&&A.instanceColor&&(Se=A.instanceColor)),Se!==void 0){const Re=Se.normalized,ze=Se.itemSize,st=e.get(Se);if(st===void 0)continue;const _t=st.buffer,Lt=st.type,ft=st.bytesPerElement,he=Lt===r.INT||Lt===r.UNSIGNED_INT||Se.gpuType===yl;if(Se.isInterleavedBufferAttribute){const xe=Se.data,Ve=xe.stride,lt=Se.offset;if(xe.isInstancedInterleavedBuffer){for(let Je=0;Je<Q.locationSize;Je++)g(Q.location+Je,xe.meshPerAttribute);A.isInstancedMesh!==!0&&ie._maxInstanceCount===void 0&&(ie._maxInstanceCount=xe.meshPerAttribute*xe.count)}else for(let Je=0;Je<Q.locationSize;Je++)y(Q.location+Je);r.bindBuffer(r.ARRAY_BUFFER,_t);for(let Je=0;Je<Q.locationSize;Je++)I(Q.location+Je,ze/Q.locationSize,Lt,Re,Ve*ft,(lt+ze/Q.locationSize*Je)*ft,he)}else{if(Se.isInstancedBufferAttribute){for(let xe=0;xe<Q.locationSize;xe++)g(Q.location+xe,Se.meshPerAttribute);A.isInstancedMesh!==!0&&ie._maxInstanceCount===void 0&&(ie._maxInstanceCount=Se.meshPerAttribute*Se.count)}else for(let xe=0;xe<Q.locationSize;xe++)y(Q.location+xe);r.bindBuffer(r.ARRAY_BUFFER,_t);for(let xe=0;xe<Q.locationSize;xe++)I(Q.location+xe,ze/Q.locationSize,Lt,Re,ze*ft,ze/Q.locationSize*xe*ft,he)}}else if(X!==void 0){const Re=X[pe];if(Re!==void 0)switch(Re.length){case 2:r.vertexAttrib2fv(Q.location,Re);break;case 3:r.vertexAttrib3fv(Q.location,Re);break;case 4:r.vertexAttrib4fv(Q.location,Re);break;default:r.vertexAttrib1fv(Q.location,Re)}}}}C()}function D(){z();for(const A in n){const H=n[A];for(const Y in H){const ie=H[Y];for(const re in ie)p(ie[re].object),delete ie[re];delete H[Y]}delete n[A]}}function F(A){if(n[A.id]===void 0)return;const H=n[A.id];for(const Y in H){const ie=H[Y];for(const re in ie)p(ie[re].object),delete ie[re];delete H[Y]}delete n[A.id]}function O(A){for(const H in n){const Y=n[H];if(Y[A.id]===void 0)continue;const ie=Y[A.id];for(const re in ie)p(ie[re].object),delete ie[re];delete Y[A.id]}}function z(){R(),a=!0,s!==i&&(s=i,h(s.object))}function R(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:z,resetDefaultState:R,dispose:D,releaseStatesOfGeometry:F,releaseStatesOfProgram:O,initAttributes:M,enableAttribute:y,disableUnusedAttributes:C}}function qv(r,e,t){let n;function i(h){n=h}function s(h,p){r.drawArrays(n,h,p),t.update(p,n,1)}function a(h,p,d){d!==0&&(r.drawArraysInstanced(n,h,p,d),t.update(p,n,d))}function o(h,p,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,h,0,p,0,d);let _=0;for(let S=0;S<d;S++)_+=p[S];t.update(_,n,1)}function u(h,p,d,m){if(d===0)return;const _=e.get("WEBGL_multi_draw");if(_===null)for(let S=0;S<h.length;S++)a(h[S],p[S],m[S]);else{_.multiDrawArraysInstancedWEBGL(n,h,0,p,0,m,0,d);let S=0;for(let M=0;M<d;M++)S+=p[M]*m[M];t.update(S,n,1)}}this.setMode=i,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=u}function Yv(r,e,t,n){let i;function s(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){const O=e.get("EXT_texture_filter_anisotropic");i=r.getParameter(O.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(O){return!(O!==zn&&n.convert(O)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(O){const z=O===Qr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(O!==Qn&&n.convert(O)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&O!==$n&&!z)}function u(O){if(O==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";O="mediump"}return O==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=t.precision!==void 0?t.precision:"highp";const p=u(h);p!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",p,"instead."),h=p);const d=t.logarithmicDepthBuffer===!0,m=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),_=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),S=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=r.getParameter(r.MAX_TEXTURE_SIZE),y=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),g=r.getParameter(r.MAX_VERTEX_ATTRIBS),C=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),I=r.getParameter(r.MAX_VARYING_VECTORS),E=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),D=S>0,F=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:u,textureFormatReadable:a,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:d,reversedDepthBuffer:m,maxTextures:_,maxVertexTextures:S,maxTextureSize:M,maxCubemapSize:y,maxAttributes:g,maxVertexUniforms:C,maxVaryings:I,maxFragmentUniforms:E,vertexTextures:D,maxSamples:F}}function $v(r){const e=this;let t=null,n=0,i=!1,s=!1;const a=new ar,o=new yt,u={value:null,needsUpdate:!1};this.uniform=u,this.numPlanes=0,this.numIntersection=0,this.init=function(d,m){const _=d.length!==0||m||n!==0||i;return i=m,n=d.length,_},this.beginShadows=function(){s=!0,p(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,m){t=p(d,m,0)},this.setState=function(d,m,_){const S=d.clippingPlanes,M=d.clipIntersection,y=d.clipShadows,g=r.get(d);if(!i||S===null||S.length===0||s&&!y)s?p(null):h();else{const C=s?0:n,I=C*4;let E=g.clippingState||null;u.value=E,E=p(S,m,I,_);for(let D=0;D!==I;++D)E[D]=t[D];g.clippingState=E,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=C}};function h(){u.value!==t&&(u.value=t,u.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function p(d,m,_,S){const M=d!==null?d.length:0;let y=null;if(M!==0){if(y=u.value,S!==!0||y===null){const g=_+M*4,C=m.matrixWorldInverse;o.getNormalMatrix(C),(y===null||y.length<g)&&(y=new Float32Array(g));for(let I=0,E=_;I!==M;++I,E+=4)a.copy(d[I]).applyMatrix4(C,o),a.normal.toArray(y,E),y[E+3]=a.constant}u.value=y,u.needsUpdate=!0}return e.numPlanes=M,e.numIntersection=0,y}}function Zv(r){let e=new WeakMap;function t(a,o){return o===Cc?a.mapping=Kr:o===Pc&&(a.mapping=jr),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===Cc||o===Pc)if(e.has(a)){const u=e.get(a).texture;return t(u,a.mapping)}else{const u=a.image;if(u&&u.height>0){const h=new pm(u.height);return h.fromEquirectangularTexture(r,a),e.set(a,h),a.addEventListener("dispose",i),t(h.texture,a.mapping)}else return null}}return a}function i(a){const o=a.target;o.removeEventListener("dispose",i);const u=e.get(o);u!==void 0&&(e.delete(o),u.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}const zr=4,lh=[.125,.215,.35,.446,.526,.582],ur=20,hc=new so,uh=new pt;let fc=null,dc=0,pc=0,mc=!1;const or=(1+Math.sqrt(5))/2,Nr=1/or,hh=[new G(-or,Nr,0),new G(or,Nr,0),new G(-Nr,0,or),new G(Nr,0,or),new G(0,or,-Nr),new G(0,or,Nr),new G(-1,1,-1),new G(1,1,-1),new G(-1,1,1),new G(1,1,1)],Jv=new G;class fh{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100,s={}){const{size:a=256,position:o=Jv}=s;fc=this._renderer.getRenderTarget(),dc=this._renderer.getActiveCubeFace(),pc=this._renderer.getActiveMipmapLevel(),mc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const u=this._allocateTargets();return u.depthBuffer=!0,this._sceneToCubeUV(e,n,i,u,o),t>0&&this._blur(u,0,0,t),this._applyPMREM(u),this._cleanup(u),u}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=mh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ph(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(fc,dc,pc),this._renderer.xr.enabled=mc,e.scissorTest=!1,Ua(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Kr||e.mapping===jr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),fc=this._renderer.getRenderTarget(),dc=this._renderer.getActiveCubeFace(),pc=this._renderer.getActiveMipmapLevel(),mc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Tn,minFilter:Tn,generateMipmaps:!1,type:Qr,format:zn,colorSpace:En,depthBuffer:!1},i=dh(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=dh(e,t,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Qv(s)),this._blurMaterial=ey(s,e,t)}return i}_compileMaterial(e){const t=new un(this._lodPlanes[0],e);this._renderer.compile(t,hc)}_sceneToCubeUV(e,t,n,i,s){const u=new Mn(90,1,t,n),h=[1,-1,1,1,1,1],p=[1,1,1,-1,-1,-1],d=this._renderer,m=d.autoClear,_=d.toneMapping;d.getClearColor(uh),d.toneMapping=Wi,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(i),d.clearDepth(),d.setRenderTarget(null));const M=new Si({name:"PMREM.Background",side:wn,depthWrite:!1,depthTest:!1}),y=new un(new Hs,M);let g=!1;const C=e.background;C?C.isColor&&(M.color.copy(C),e.background=null,g=!0):(M.color.copy(uh),g=!0);for(let I=0;I<6;I++){const E=I%3;E===0?(u.up.set(0,h[I],0),u.position.set(s.x,s.y,s.z),u.lookAt(s.x+p[I],s.y,s.z)):E===1?(u.up.set(0,0,h[I]),u.position.set(s.x,s.y,s.z),u.lookAt(s.x,s.y+p[I],s.z)):(u.up.set(0,h[I],0),u.position.set(s.x,s.y,s.z),u.lookAt(s.x,s.y,s.z+p[I]));const D=this._cubeSize;Ua(i,E*D,I>2?D:0,D,D),d.setRenderTarget(i),g&&d.render(y,u),d.render(e,u)}y.geometry.dispose(),y.material.dispose(),d.toneMapping=_,d.autoClear=m,e.background=C}_textureToCubeUV(e,t){const n=this._renderer,i=e.mapping===Kr||e.mapping===jr;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=mh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ph());const s=i?this._cubemapMaterial:this._equirectMaterial,a=new un(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;const u=this._cubeSize;Ua(t,0,0,3*u,2*u),n.setRenderTarget(t),n.render(a,hc)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const i=this._lodPlanes.length;for(let s=1;s<i;s++){const a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=hh[(i-s-1)%hh.length];this._blur(e,s-1,s,a,o)}t.autoClear=n}_blur(e,t,n,i,s){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,i,"latitudinal",s),this._halfBlur(a,e,n,n,i,"longitudinal",s)}_halfBlur(e,t,n,i,s,a,o){const u=this._renderer,h=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const p=3,d=new un(this._lodPlanes[i],h),m=h.uniforms,_=this._sizeLods[n]-1,S=isFinite(s)?Math.PI/(2*_):2*Math.PI/(2*ur-1),M=s/S,y=isFinite(s)?1+Math.floor(p*M):ur;y>ur&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${y} samples when the maximum is set to ${ur}`);const g=[];let C=0;for(let O=0;O<ur;++O){const z=O/M,R=Math.exp(-z*z/2);g.push(R),O===0?C+=R:O<y&&(C+=2*R)}for(let O=0;O<g.length;O++)g[O]=g[O]/C;m.envMap.value=e.texture,m.samples.value=y,m.weights.value=g,m.latitudinal.value=a==="latitudinal",o&&(m.poleAxis.value=o);const{_lodMax:I}=this;m.dTheta.value=S,m.mipInt.value=I-n;const E=this._sizeLods[i],D=3*E*(i>I-zr?i-I+zr:0),F=4*(this._cubeSize-E);Ua(t,D,F,3*E,2*E),u.setRenderTarget(t),u.render(d,hc)}}function Qv(r){const e=[],t=[],n=[];let i=r;const s=r-zr+1+lh.length;for(let a=0;a<s;a++){const o=Math.pow(2,i);t.push(o);let u=1/o;a>r-zr?u=lh[a-r+zr-1]:a===0&&(u=0),n.push(u);const h=1/(o-2),p=-h,d=1+h,m=[p,p,d,p,d,d,p,p,d,d,p,d],_=6,S=6,M=3,y=2,g=1,C=new Float32Array(M*S*_),I=new Float32Array(y*S*_),E=new Float32Array(g*S*_);for(let F=0;F<_;F++){const O=F%3*2/3-1,z=F>2?0:-1,R=[O,z,0,O+2/3,z,0,O+2/3,z+1,0,O,z,0,O+2/3,z+1,0,O,z+1,0];C.set(R,M*S*F),I.set(m,y*S*F);const A=[F,F,F,F,F,F];E.set(A,g*S*F)}const D=new An;D.setAttribute("position",new bn(C,M)),D.setAttribute("uv",new bn(I,y)),D.setAttribute("faceIndex",new bn(E,g)),e.push(D),i>zr&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function dh(r,e,t){const n=new Xi(r,e,t);return n.texture.mapping=Ja,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ua(r,e,t,n,i){r.viewport.set(e,t,n,i),r.scissor.set(e,t,n,i)}function ey(r,e,t){const n=new Float32Array(ur),i=new G(0,1,0);return new hi({name:"SphericalGaussianBlur",defines:{n:ur,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Vl(),fragmentShader:`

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
		`,blending:Gi,depthTest:!1,depthWrite:!1})}function ph(){return new hi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Vl(),fragmentShader:`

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
		`,blending:Gi,depthTest:!1,depthWrite:!1})}function mh(){return new hi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Vl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Gi,depthTest:!1,depthWrite:!1})}function Vl(){return`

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
	`}function ty(r){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){const u=o.mapping,h=u===Cc||u===Pc,p=u===Kr||u===jr;if(h||p){let d=e.get(o);const m=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==m)return t===null&&(t=new fh(r)),d=h?t.fromEquirectangular(o,d):t.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),d.texture;if(d!==void 0)return d.texture;{const _=o.image;return h&&_&&_.height>0||p&&_&&i(_)?(t===null&&(t=new fh(r)),d=h?t.fromEquirectangular(o):t.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),o.addEventListener("dispose",s),d.texture):null}}}return o}function i(o){let u=0;const h=6;for(let p=0;p<h;p++)o[p]!==void 0&&u++;return u===h}function s(o){const u=o.target;u.removeEventListener("dispose",s);const h=e.get(u);h!==void 0&&(e.delete(u),h.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function ny(r){const e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const i=t(n);return i===null&&ks("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function iy(r,e,t,n){const i={},s=new WeakMap;function a(d){const m=d.target;m.index!==null&&e.remove(m.index);for(const S in m.attributes)e.remove(m.attributes[S]);m.removeEventListener("dispose",a),delete i[m.id];const _=s.get(m);_&&(e.remove(_),s.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function o(d,m){return i[m.id]===!0||(m.addEventListener("dispose",a),i[m.id]=!0,t.memory.geometries++),m}function u(d){const m=d.attributes;for(const _ in m)e.update(m[_],r.ARRAY_BUFFER)}function h(d){const m=[],_=d.index,S=d.attributes.position;let M=0;if(_!==null){const C=_.array;M=_.version;for(let I=0,E=C.length;I<E;I+=3){const D=C[I+0],F=C[I+1],O=C[I+2];m.push(D,F,F,O,O,D)}}else if(S!==void 0){const C=S.array;M=S.version;for(let I=0,E=C.length/3-1;I<E;I+=3){const D=I+0,F=I+1,O=I+2;m.push(D,F,F,O,O,D)}}else return;const y=new(sf(m)?lf:cf)(m,1);y.version=M;const g=s.get(d);g&&e.remove(g),s.set(d,y)}function p(d){const m=s.get(d);if(m){const _=d.index;_!==null&&m.version<_.version&&h(d)}else h(d);return s.get(d)}return{get:o,update:u,getWireframeAttribute:p}}function ry(r,e,t){let n;function i(m){n=m}let s,a;function o(m){s=m.type,a=m.bytesPerElement}function u(m,_){r.drawElements(n,_,s,m*a),t.update(_,n,1)}function h(m,_,S){S!==0&&(r.drawElementsInstanced(n,_,s,m*a,S),t.update(_,n,S))}function p(m,_,S){if(S===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,_,0,s,m,0,S);let y=0;for(let g=0;g<S;g++)y+=_[g];t.update(y,n,1)}function d(m,_,S,M){if(S===0)return;const y=e.get("WEBGL_multi_draw");if(y===null)for(let g=0;g<m.length;g++)h(m[g]/a,_[g],M[g]);else{y.multiDrawElementsInstancedWEBGL(n,_,0,s,m,0,M,0,S);let g=0;for(let C=0;C<S;C++)g+=_[C]*M[C];t.update(g,n,1)}}this.setMode=i,this.setIndex=o,this.render=u,this.renderInstances=h,this.renderMultiDraw=p,this.renderMultiDrawInstances=d}function sy(r){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(t.calls++,a){case r.TRIANGLES:t.triangles+=o*(s/3);break;case r.LINES:t.lines+=o*(s/2);break;case r.LINE_STRIP:t.lines+=o*(s-1);break;case r.LINE_LOOP:t.lines+=o*s;break;case r.POINTS:t.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function ay(r,e,t){const n=new WeakMap,i=new Ut;function s(a,o,u){const h=a.morphTargetInfluences,p=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=p!==void 0?p.length:0;let m=n.get(o);if(m===void 0||m.count!==d){let R=function(){O.dispose(),n.delete(o),o.removeEventListener("dispose",R)};m!==void 0&&m.texture.dispose();const _=o.morphAttributes.position!==void 0,S=o.morphAttributes.normal!==void 0,M=o.morphAttributes.color!==void 0,y=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],C=o.morphAttributes.color||[];let I=0;_===!0&&(I=1),S===!0&&(I=2),M===!0&&(I=3);let E=o.attributes.position.count*I,D=1;E>e.maxTextureSize&&(D=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);const F=new Float32Array(E*D*4*d),O=new af(F,E,D,d);O.type=$n,O.needsUpdate=!0;const z=I*4;for(let A=0;A<d;A++){const H=y[A],Y=g[A],ie=C[A],re=E*D*4*A;for(let oe=0;oe<H.count;oe++){const X=oe*z;_===!0&&(i.fromBufferAttribute(H,oe),F[re+X+0]=i.x,F[re+X+1]=i.y,F[re+X+2]=i.z,F[re+X+3]=0),S===!0&&(i.fromBufferAttribute(Y,oe),F[re+X+4]=i.x,F[re+X+5]=i.y,F[re+X+6]=i.z,F[re+X+7]=0),M===!0&&(i.fromBufferAttribute(ie,oe),F[re+X+8]=i.x,F[re+X+9]=i.y,F[re+X+10]=i.z,F[re+X+11]=ie.itemSize===4?i.w:1)}}m={count:d,texture:O,size:new vt(E,D)},n.set(o,m),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)u.getUniforms().setValue(r,"morphTexture",a.morphTexture,t);else{let _=0;for(let M=0;M<h.length;M++)_+=h[M];const S=o.morphTargetsRelative?1:1-_;u.getUniforms().setValue(r,"morphTargetBaseInfluence",S),u.getUniforms().setValue(r,"morphTargetInfluences",h)}u.getUniforms().setValue(r,"morphTargetsTexture",m.texture,t),u.getUniforms().setValue(r,"morphTargetsTextureSize",m.size)}return{update:s}}function oy(r,e,t,n){let i=new WeakMap;function s(u){const h=n.render.frame,p=u.geometry,d=e.get(u,p);if(i.get(d)!==h&&(e.update(d),i.set(d,h)),u.isInstancedMesh&&(u.hasEventListener("dispose",o)===!1&&u.addEventListener("dispose",o),i.get(u)!==h&&(t.update(u.instanceMatrix,r.ARRAY_BUFFER),u.instanceColor!==null&&t.update(u.instanceColor,r.ARRAY_BUFFER),i.set(u,h))),u.isSkinnedMesh){const m=u.skeleton;i.get(m)!==h&&(m.update(),i.set(m,h))}return d}function a(){i=new WeakMap}function o(u){const h=u.target;h.removeEventListener("dispose",o),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:s,dispose:a}}const bf=new an,gh=new Nl(1,1),Ef=new af,Tf=new Zp,wf=new ff,_h=[],vh=[],yh=new Float32Array(16),xh=new Float32Array(9),Mh=new Float32Array(4);function is(r,e,t){const n=r[0];if(n<=0||n>0)return r;const i=e*t;let s=_h[i];if(s===void 0&&(s=new Float32Array(i),_h[i]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,r[a].toArray(s,o)}return s}function tn(r,e){if(r.length!==e.length)return!1;for(let t=0,n=r.length;t<n;t++)if(r[t]!==e[t])return!1;return!0}function nn(r,e){for(let t=0,n=e.length;t<n;t++)r[t]=e[t]}function ao(r,e){let t=vh[e];t===void 0&&(t=new Int32Array(e),vh[e]=t);for(let n=0;n!==e;++n)t[n]=r.allocateTextureUnit();return t}function cy(r,e){const t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function ly(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;r.uniform2fv(this.addr,e),nn(t,e)}}function uy(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(tn(t,e))return;r.uniform3fv(this.addr,e),nn(t,e)}}function hy(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;r.uniform4fv(this.addr,e),nn(t,e)}}function fy(r,e){const t=this.cache,n=e.elements;if(n===void 0){if(tn(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),nn(t,e)}else{if(tn(t,n))return;Mh.set(n),r.uniformMatrix2fv(this.addr,!1,Mh),nn(t,n)}}function dy(r,e){const t=this.cache,n=e.elements;if(n===void 0){if(tn(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),nn(t,e)}else{if(tn(t,n))return;xh.set(n),r.uniformMatrix3fv(this.addr,!1,xh),nn(t,n)}}function py(r,e){const t=this.cache,n=e.elements;if(n===void 0){if(tn(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),nn(t,e)}else{if(tn(t,n))return;yh.set(n),r.uniformMatrix4fv(this.addr,!1,yh),nn(t,n)}}function my(r,e){const t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function gy(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;r.uniform2iv(this.addr,e),nn(t,e)}}function _y(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(tn(t,e))return;r.uniform3iv(this.addr,e),nn(t,e)}}function vy(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;r.uniform4iv(this.addr,e),nn(t,e)}}function yy(r,e){const t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function xy(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;r.uniform2uiv(this.addr,e),nn(t,e)}}function My(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(tn(t,e))return;r.uniform3uiv(this.addr,e),nn(t,e)}}function Sy(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;r.uniform4uiv(this.addr,e),nn(t,e)}}function by(r,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?(gh.compareFunction=rf,s=gh):s=bf,t.setTexture2D(e||s,i)}function Ey(r,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Tf,i)}function Ty(r,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||wf,i)}function wy(r,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Ef,i)}function Ay(r){switch(r){case 5126:return cy;case 35664:return ly;case 35665:return uy;case 35666:return hy;case 35674:return fy;case 35675:return dy;case 35676:return py;case 5124:case 35670:return my;case 35667:case 35671:return gy;case 35668:case 35672:return _y;case 35669:case 35673:return vy;case 5125:return yy;case 36294:return xy;case 36295:return My;case 36296:return Sy;case 35678:case 36198:case 36298:case 36306:case 35682:return by;case 35679:case 36299:case 36307:return Ey;case 35680:case 36300:case 36308:case 36293:return Ty;case 36289:case 36303:case 36311:case 36292:return wy}}function Ry(r,e){r.uniform1fv(this.addr,e)}function Cy(r,e){const t=is(e,this.size,2);r.uniform2fv(this.addr,t)}function Py(r,e){const t=is(e,this.size,3);r.uniform3fv(this.addr,t)}function Iy(r,e){const t=is(e,this.size,4);r.uniform4fv(this.addr,t)}function Dy(r,e){const t=is(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function Ly(r,e){const t=is(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function Uy(r,e){const t=is(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function Ny(r,e){r.uniform1iv(this.addr,e)}function Fy(r,e){r.uniform2iv(this.addr,e)}function Oy(r,e){r.uniform3iv(this.addr,e)}function By(r,e){r.uniform4iv(this.addr,e)}function ky(r,e){r.uniform1uiv(this.addr,e)}function zy(r,e){r.uniform2uiv(this.addr,e)}function Hy(r,e){r.uniform3uiv(this.addr,e)}function Vy(r,e){r.uniform4uiv(this.addr,e)}function Gy(r,e,t){const n=this.cache,i=e.length,s=ao(t,i);tn(n,s)||(r.uniform1iv(this.addr,s),nn(n,s));for(let a=0;a!==i;++a)t.setTexture2D(e[a]||bf,s[a])}function Wy(r,e,t){const n=this.cache,i=e.length,s=ao(t,i);tn(n,s)||(r.uniform1iv(this.addr,s),nn(n,s));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||Tf,s[a])}function Xy(r,e,t){const n=this.cache,i=e.length,s=ao(t,i);tn(n,s)||(r.uniform1iv(this.addr,s),nn(n,s));for(let a=0;a!==i;++a)t.setTextureCube(e[a]||wf,s[a])}function Ky(r,e,t){const n=this.cache,i=e.length,s=ao(t,i);tn(n,s)||(r.uniform1iv(this.addr,s),nn(n,s));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||Ef,s[a])}function jy(r){switch(r){case 5126:return Ry;case 35664:return Cy;case 35665:return Py;case 35666:return Iy;case 35674:return Dy;case 35675:return Ly;case 35676:return Uy;case 5124:case 35670:return Ny;case 35667:case 35671:return Fy;case 35668:case 35672:return Oy;case 35669:case 35673:return By;case 5125:return ky;case 36294:return zy;case 36295:return Hy;case 36296:return Vy;case 35678:case 36198:case 36298:case 36306:case 35682:return Gy;case 35679:case 36299:case 36307:return Wy;case 35680:case 36300:case 36308:case 36293:return Xy;case 36289:case 36303:case 36311:case 36292:return Ky}}class qy{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Ay(t.type)}}class Yy{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=jy(t.type)}}class $y{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const i=this.seq;for(let s=0,a=i.length;s!==a;++s){const o=i[s];o.setValue(e,t[o.id],n)}}}const gc=/(\w+)(\])?(\[|\.)?/g;function Sh(r,e){r.seq.push(e),r.map[e.id]=e}function Zy(r,e,t){const n=r.name,i=n.length;for(gc.lastIndex=0;;){const s=gc.exec(n),a=gc.lastIndex;let o=s[1];const u=s[2]==="]",h=s[3];if(u&&(o=o|0),h===void 0||h==="["&&a+2===i){Sh(t,h===void 0?new qy(o,r,e):new Yy(o,r,e));break}else{let d=t.map[o];d===void 0&&(d=new $y(o),Sh(t,d)),t=d}}}class Ha{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const s=e.getActiveUniform(t,i),a=e.getUniformLocation(t,s.name);Zy(s,a,this)}}setValue(e,t,n,i){const s=this.map[t];s!==void 0&&s.setValue(e,n,i)}setOptional(e,t,n){const i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,a=t.length;s!==a;++s){const o=t[s],u=n[o.id];u.needsUpdate!==!1&&o.setValue(e,u.value,i)}}static seqWithValue(e,t){const n=[];for(let i=0,s=e.length;i!==s;++i){const a=e[i];a.id in t&&n.push(a)}return n}}function bh(r,e,t){const n=r.createShader(e);return r.shaderSource(n,t),r.compileShader(n),n}const Jy=37297;let Qy=0;function e0(r,e){const t=r.split(`
`),n=[],i=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=i;a<s;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const Eh=new yt;function t0(r){Dt._getMatrix(Eh,Dt.workingColorSpace,r);const e=`mat3( ${Eh.elements.map(t=>t.toFixed(4))} )`;switch(Dt.getTransfer(r)){case Ka:return[e,"LinearTransferOETF"];case Bt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[e,"LinearTransferOETF"]}}function Th(r,e,t){const n=r.getShaderParameter(e,r.COMPILE_STATUS),s=(r.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";const a=/ERROR: 0:(\d+)/.exec(s);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+e0(r.getShaderSource(e),o)}else return s}function n0(r,e){const t=t0(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function i0(r,e){let t;switch(e){case ap:t="Linear";break;case op:t="Reinhard";break;case cp:t="Cineon";break;case Xh:t="ACESFilmic";break;case up:t="AgX";break;case hp:t="Neutral";break;case lp:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Na=new G;function r0(){Dt.getLuminanceCoefficients(Na);const r=Na.x.toFixed(4),e=Na.y.toFixed(4),t=Na.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function s0(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(As).join(`
`)}function a0(r){const e=[];for(const t in r){const n=r[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function o0(r,e){const t={},n=r.getProgramParameter(e,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const s=r.getActiveAttrib(e,i),a=s.name;let o=1;s.type===r.FLOAT_MAT2&&(o=2),s.type===r.FLOAT_MAT3&&(o=3),s.type===r.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:r.getAttribLocation(e,a),locationSize:o}}return t}function As(r){return r!==""}function wh(r,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Ah(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const c0=/^[ \t]*#include +<([\w\d./]+)>/gm;function fl(r){return r.replace(c0,u0)}const l0=new Map;function u0(r,e){let t=St[e];if(t===void 0){const n=l0.get(e);if(n!==void 0)t=St[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return fl(t)}const h0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Rh(r){return r.replace(h0,f0)}function f0(r,e,t,n){let i="";for(let s=parseInt(e);s<parseInt(t);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function Ch(r){let e=`precision ${r.precision} float;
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
#define LOW_PRECISION`),e}function d0(r){let e="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===Vh?e="SHADOWMAP_TYPE_PCF":r.shadowMapType===Gh?e="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===Mi&&(e="SHADOWMAP_TYPE_VSM"),e}function p0(r){let e="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case Kr:case jr:e="ENVMAP_TYPE_CUBE";break;case Ja:e="ENVMAP_TYPE_CUBE_UV";break}return e}function m0(r){let e="ENVMAP_MODE_REFLECTION";if(r.envMap)switch(r.envMapMode){case jr:e="ENVMAP_MODE_REFRACTION";break}return e}function g0(r){let e="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case Wh:e="ENVMAP_BLENDING_MULTIPLY";break;case rp:e="ENVMAP_BLENDING_MIX";break;case sp:e="ENVMAP_BLENDING_ADD";break}return e}function _0(r){const e=r.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function v0(r,e,t,n){const i=r.getContext(),s=t.defines;let a=t.vertexShader,o=t.fragmentShader;const u=d0(t),h=p0(t),p=m0(t),d=g0(t),m=_0(t),_=s0(t),S=a0(s),M=i.createProgram();let y,g,C=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,S].filter(As).join(`
`),y.length>0&&(y+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,S].filter(As).join(`
`),g.length>0&&(g+=`
`)):(y=[Ch(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,S,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+p:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+u:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(As).join(`
`),g=[Ch(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,S,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+p:"",t.envMap?"#define "+d:"",m?"#define CUBEUV_TEXEL_WIDTH "+m.texelWidth:"",m?"#define CUBEUV_TEXEL_HEIGHT "+m.texelHeight:"",m?"#define CUBEUV_MAX_MIP "+m.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+u:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Wi?"#define TONE_MAPPING":"",t.toneMapping!==Wi?St.tonemapping_pars_fragment:"",t.toneMapping!==Wi?i0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",St.colorspace_pars_fragment,n0("linearToOutputTexel",t.outputColorSpace),r0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(As).join(`
`)),a=fl(a),a=wh(a,t),a=Ah(a,t),o=fl(o),o=wh(o,t),o=Ah(o,t),a=Rh(a),o=Rh(o),t.isRawShaderMaterial!==!0&&(C=`#version 300 es
`,y=[_,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,g=["#define varying in",t.glslVersion===bu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===bu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const I=C+y+a,E=C+g+o,D=bh(i,i.VERTEX_SHADER,I),F=bh(i,i.FRAGMENT_SHADER,E);i.attachShader(M,D),i.attachShader(M,F),t.index0AttributeName!==void 0?i.bindAttribLocation(M,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(M,0,"position"),i.linkProgram(M);function O(H){if(r.debug.checkShaderErrors){const Y=i.getProgramInfoLog(M)||"",ie=i.getShaderInfoLog(D)||"",re=i.getShaderInfoLog(F)||"",oe=Y.trim(),X=ie.trim(),pe=re.trim();let Q=!0,Se=!0;if(i.getProgramParameter(M,i.LINK_STATUS)===!1)if(Q=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,M,D,F);else{const Re=Th(i,D,"vertex"),ze=Th(i,F,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(M,i.VALIDATE_STATUS)+`

Material Name: `+H.name+`
Material Type: `+H.type+`

Program Info Log: `+oe+`
`+Re+`
`+ze)}else oe!==""?console.warn("THREE.WebGLProgram: Program Info Log:",oe):(X===""||pe==="")&&(Se=!1);Se&&(H.diagnostics={runnable:Q,programLog:oe,vertexShader:{log:X,prefix:y},fragmentShader:{log:pe,prefix:g}})}i.deleteShader(D),i.deleteShader(F),z=new Ha(i,M),R=o0(i,M)}let z;this.getUniforms=function(){return z===void 0&&O(this),z};let R;this.getAttributes=function(){return R===void 0&&O(this),R};let A=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=i.getProgramParameter(M,Jy)),A},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(M),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Qy++,this.cacheKey=e,this.usedTimes=1,this.program=M,this.vertexShader=D,this.fragmentShader=F,this}let y0=0;class x0{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new M0(e),t.set(e,n)),n}}class M0{constructor(e){this.id=y0++,this.code=e,this.usedTimes=0}}function S0(r,e,t,n,i,s,a){const o=new Cl,u=new x0,h=new Set,p=[],d=i.logarithmicDepthBuffer,m=i.vertexTextures;let _=i.precision;const S={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function M(R){return h.add(R),R===0?"uv":`uv${R}`}function y(R,A,H,Y,ie){const re=Y.fog,oe=ie.geometry,X=R.isMeshStandardMaterial?Y.environment:null,pe=(R.isMeshStandardMaterial?t:e).get(R.envMap||X),Q=pe&&pe.mapping===Ja?pe.image.height:null,Se=S[R.type];R.precision!==null&&(_=i.getMaxPrecision(R.precision),_!==R.precision&&console.warn("THREE.WebGLProgram.getParameters:",R.precision,"not supported, using",_,"instead."));const Re=oe.morphAttributes.position||oe.morphAttributes.normal||oe.morphAttributes.color,ze=Re!==void 0?Re.length:0;let st=0;oe.morphAttributes.position!==void 0&&(st=1),oe.morphAttributes.normal!==void 0&&(st=2),oe.morphAttributes.color!==void 0&&(st=3);let _t,Lt,ft,he;if(Se){const Rt=si[Se];_t=Rt.vertexShader,Lt=Rt.fragmentShader}else _t=R.vertexShader,Lt=R.fragmentShader,u.update(R),ft=u.getVertexShaderID(R),he=u.getFragmentShaderID(R);const xe=r.getRenderTarget(),Ve=r.state.buffers.depth.getReversed(),lt=ie.isInstancedMesh===!0,Je=ie.isBatchedMesh===!0,bt=!!R.map,rn=!!R.matcap,k=!!pe,kt=!!R.aoMap,ut=!!R.lightMap,nt=!!R.bumpMap,We=!!R.normalMap,Vt=!!R.displacementMap,me=!!R.emissiveMap,mt=!!R.metalnessMap,Yt=!!R.roughnessMap,Gt=R.anisotropy>0,N=R.clearcoat>0,T=R.dispersion>0,$=R.iridescence>0,le=R.sheen>0,Me=R.transmission>0,ue=Gt&&!!R.anisotropyMap,Qe=N&&!!R.clearcoatMap,Ae=N&&!!R.clearcoatNormalMap,Xe=N&&!!R.clearcoatRoughnessMap,Be=$&&!!R.iridescenceMap,Ee=$&&!!R.iridescenceThicknessMap,Pe=le&&!!R.sheenColorMap,rt=le&&!!R.sheenRoughnessMap,je=!!R.specularMap,Le=!!R.specularColorMap,dt=!!R.specularIntensityMap,W=Me&&!!R.transmissionMap,Te=Me&&!!R.thicknessMap,we=!!R.gradientMap,ke=!!R.alphaMap,be=R.alphaTest>0,ge=!!R.alphaHash,Ge=!!R.extensions;let ot=Wi;R.toneMapped&&(xe===null||xe.isXRRenderTarget===!0)&&(ot=r.toneMapping);const It={shaderID:Se,shaderType:R.type,shaderName:R.name,vertexShader:_t,fragmentShader:Lt,defines:R.defines,customVertexShaderID:ft,customFragmentShaderID:he,isRawShaderMaterial:R.isRawShaderMaterial===!0,glslVersion:R.glslVersion,precision:_,batching:Je,batchingColor:Je&&ie._colorsTexture!==null,instancing:lt,instancingColor:lt&&ie.instanceColor!==null,instancingMorph:lt&&ie.morphTexture!==null,supportsVertexTextures:m,outputColorSpace:xe===null?r.outputColorSpace:xe.isXRRenderTarget===!0?xe.texture.colorSpace:En,alphaToCoverage:!!R.alphaToCoverage,map:bt,matcap:rn,envMap:k,envMapMode:k&&pe.mapping,envMapCubeUVHeight:Q,aoMap:kt,lightMap:ut,bumpMap:nt,normalMap:We,displacementMap:m&&Vt,emissiveMap:me,normalMapObjectSpace:We&&R.normalMapType===xp,normalMapTangentSpace:We&&R.normalMapType===nf,metalnessMap:mt,roughnessMap:Yt,anisotropy:Gt,anisotropyMap:ue,clearcoat:N,clearcoatMap:Qe,clearcoatNormalMap:Ae,clearcoatRoughnessMap:Xe,dispersion:T,iridescence:$,iridescenceMap:Be,iridescenceThicknessMap:Ee,sheen:le,sheenColorMap:Pe,sheenRoughnessMap:rt,specularMap:je,specularColorMap:Le,specularIntensityMap:dt,transmission:Me,transmissionMap:W,thicknessMap:Te,gradientMap:we,opaque:R.transparent===!1&&R.blending===Vr&&R.alphaToCoverage===!1,alphaMap:ke,alphaTest:be,alphaHash:ge,combine:R.combine,mapUv:bt&&M(R.map.channel),aoMapUv:kt&&M(R.aoMap.channel),lightMapUv:ut&&M(R.lightMap.channel),bumpMapUv:nt&&M(R.bumpMap.channel),normalMapUv:We&&M(R.normalMap.channel),displacementMapUv:Vt&&M(R.displacementMap.channel),emissiveMapUv:me&&M(R.emissiveMap.channel),metalnessMapUv:mt&&M(R.metalnessMap.channel),roughnessMapUv:Yt&&M(R.roughnessMap.channel),anisotropyMapUv:ue&&M(R.anisotropyMap.channel),clearcoatMapUv:Qe&&M(R.clearcoatMap.channel),clearcoatNormalMapUv:Ae&&M(R.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Xe&&M(R.clearcoatRoughnessMap.channel),iridescenceMapUv:Be&&M(R.iridescenceMap.channel),iridescenceThicknessMapUv:Ee&&M(R.iridescenceThicknessMap.channel),sheenColorMapUv:Pe&&M(R.sheenColorMap.channel),sheenRoughnessMapUv:rt&&M(R.sheenRoughnessMap.channel),specularMapUv:je&&M(R.specularMap.channel),specularColorMapUv:Le&&M(R.specularColorMap.channel),specularIntensityMapUv:dt&&M(R.specularIntensityMap.channel),transmissionMapUv:W&&M(R.transmissionMap.channel),thicknessMapUv:Te&&M(R.thicknessMap.channel),alphaMapUv:ke&&M(R.alphaMap.channel),vertexTangents:!!oe.attributes.tangent&&(We||Gt),vertexColors:R.vertexColors,vertexAlphas:R.vertexColors===!0&&!!oe.attributes.color&&oe.attributes.color.itemSize===4,pointsUvs:ie.isPoints===!0&&!!oe.attributes.uv&&(bt||ke),fog:!!re,useFog:R.fog===!0,fogExp2:!!re&&re.isFogExp2,flatShading:R.flatShading===!0&&R.wireframe===!1,sizeAttenuation:R.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Ve,skinning:ie.isSkinnedMesh===!0,morphTargets:oe.morphAttributes.position!==void 0,morphNormals:oe.morphAttributes.normal!==void 0,morphColors:oe.morphAttributes.color!==void 0,morphTargetsCount:ze,morphTextureStride:st,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:R.dithering,shadowMapEnabled:r.shadowMap.enabled&&H.length>0,shadowMapType:r.shadowMap.type,toneMapping:ot,decodeVideoTexture:bt&&R.map.isVideoTexture===!0&&Dt.getTransfer(R.map.colorSpace)===Bt,decodeVideoTextureEmissive:me&&R.emissiveMap.isVideoTexture===!0&&Dt.getTransfer(R.emissiveMap.colorSpace)===Bt,premultipliedAlpha:R.premultipliedAlpha,doubleSided:R.side===kn,flipSided:R.side===wn,useDepthPacking:R.depthPacking>=0,depthPacking:R.depthPacking||0,index0AttributeName:R.index0AttributeName,extensionClipCullDistance:Ge&&R.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ge&&R.extensions.multiDraw===!0||Je)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:R.customProgramCacheKey()};return It.vertexUv1s=h.has(1),It.vertexUv2s=h.has(2),It.vertexUv3s=h.has(3),h.clear(),It}function g(R){const A=[];if(R.shaderID?A.push(R.shaderID):(A.push(R.customVertexShaderID),A.push(R.customFragmentShaderID)),R.defines!==void 0)for(const H in R.defines)A.push(H),A.push(R.defines[H]);return R.isRawShaderMaterial===!1&&(C(A,R),I(A,R),A.push(r.outputColorSpace)),A.push(R.customProgramCacheKey),A.join()}function C(R,A){R.push(A.precision),R.push(A.outputColorSpace),R.push(A.envMapMode),R.push(A.envMapCubeUVHeight),R.push(A.mapUv),R.push(A.alphaMapUv),R.push(A.lightMapUv),R.push(A.aoMapUv),R.push(A.bumpMapUv),R.push(A.normalMapUv),R.push(A.displacementMapUv),R.push(A.emissiveMapUv),R.push(A.metalnessMapUv),R.push(A.roughnessMapUv),R.push(A.anisotropyMapUv),R.push(A.clearcoatMapUv),R.push(A.clearcoatNormalMapUv),R.push(A.clearcoatRoughnessMapUv),R.push(A.iridescenceMapUv),R.push(A.iridescenceThicknessMapUv),R.push(A.sheenColorMapUv),R.push(A.sheenRoughnessMapUv),R.push(A.specularMapUv),R.push(A.specularColorMapUv),R.push(A.specularIntensityMapUv),R.push(A.transmissionMapUv),R.push(A.thicknessMapUv),R.push(A.combine),R.push(A.fogExp2),R.push(A.sizeAttenuation),R.push(A.morphTargetsCount),R.push(A.morphAttributeCount),R.push(A.numDirLights),R.push(A.numPointLights),R.push(A.numSpotLights),R.push(A.numSpotLightMaps),R.push(A.numHemiLights),R.push(A.numRectAreaLights),R.push(A.numDirLightShadows),R.push(A.numPointLightShadows),R.push(A.numSpotLightShadows),R.push(A.numSpotLightShadowsWithMaps),R.push(A.numLightProbes),R.push(A.shadowMapType),R.push(A.toneMapping),R.push(A.numClippingPlanes),R.push(A.numClipIntersection),R.push(A.depthPacking)}function I(R,A){o.disableAll(),A.supportsVertexTextures&&o.enable(0),A.instancing&&o.enable(1),A.instancingColor&&o.enable(2),A.instancingMorph&&o.enable(3),A.matcap&&o.enable(4),A.envMap&&o.enable(5),A.normalMapObjectSpace&&o.enable(6),A.normalMapTangentSpace&&o.enable(7),A.clearcoat&&o.enable(8),A.iridescence&&o.enable(9),A.alphaTest&&o.enable(10),A.vertexColors&&o.enable(11),A.vertexAlphas&&o.enable(12),A.vertexUv1s&&o.enable(13),A.vertexUv2s&&o.enable(14),A.vertexUv3s&&o.enable(15),A.vertexTangents&&o.enable(16),A.anisotropy&&o.enable(17),A.alphaHash&&o.enable(18),A.batching&&o.enable(19),A.dispersion&&o.enable(20),A.batchingColor&&o.enable(21),A.gradientMap&&o.enable(22),R.push(o.mask),o.disableAll(),A.fog&&o.enable(0),A.useFog&&o.enable(1),A.flatShading&&o.enable(2),A.logarithmicDepthBuffer&&o.enable(3),A.reversedDepthBuffer&&o.enable(4),A.skinning&&o.enable(5),A.morphTargets&&o.enable(6),A.morphNormals&&o.enable(7),A.morphColors&&o.enable(8),A.premultipliedAlpha&&o.enable(9),A.shadowMapEnabled&&o.enable(10),A.doubleSided&&o.enable(11),A.flipSided&&o.enable(12),A.useDepthPacking&&o.enable(13),A.dithering&&o.enable(14),A.transmission&&o.enable(15),A.sheen&&o.enable(16),A.opaque&&o.enable(17),A.pointsUvs&&o.enable(18),A.decodeVideoTexture&&o.enable(19),A.decodeVideoTextureEmissive&&o.enable(20),A.alphaToCoverage&&o.enable(21),R.push(o.mask)}function E(R){const A=S[R.type];let H;if(A){const Y=si[A];H=um.clone(Y.uniforms)}else H=R.uniforms;return H}function D(R,A){let H;for(let Y=0,ie=p.length;Y<ie;Y++){const re=p[Y];if(re.cacheKey===A){H=re,++H.usedTimes;break}}return H===void 0&&(H=new v0(r,A,R,s),p.push(H)),H}function F(R){if(--R.usedTimes===0){const A=p.indexOf(R);p[A]=p[p.length-1],p.pop(),R.destroy()}}function O(R){u.remove(R)}function z(){u.dispose()}return{getParameters:y,getProgramCacheKey:g,getUniforms:E,acquireProgram:D,releaseProgram:F,releaseShaderCache:O,programs:p,dispose:z}}function b0(){let r=new WeakMap;function e(a){return r.has(a)}function t(a){let o=r.get(a);return o===void 0&&(o={},r.set(a,o)),o}function n(a){r.delete(a)}function i(a,o,u){r.get(a)[o]=u}function s(){r=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:s}}function E0(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.z!==e.z?r.z-e.z:r.id-e.id}function Ph(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function Ih(){const r=[];let e=0;const t=[],n=[],i=[];function s(){e=0,t.length=0,n.length=0,i.length=0}function a(d,m,_,S,M,y){let g=r[e];return g===void 0?(g={id:d.id,object:d,geometry:m,material:_,groupOrder:S,renderOrder:d.renderOrder,z:M,group:y},r[e]=g):(g.id=d.id,g.object=d,g.geometry=m,g.material=_,g.groupOrder=S,g.renderOrder=d.renderOrder,g.z=M,g.group=y),e++,g}function o(d,m,_,S,M,y){const g=a(d,m,_,S,M,y);_.transmission>0?n.push(g):_.transparent===!0?i.push(g):t.push(g)}function u(d,m,_,S,M,y){const g=a(d,m,_,S,M,y);_.transmission>0?n.unshift(g):_.transparent===!0?i.unshift(g):t.unshift(g)}function h(d,m){t.length>1&&t.sort(d||E0),n.length>1&&n.sort(m||Ph),i.length>1&&i.sort(m||Ph)}function p(){for(let d=e,m=r.length;d<m;d++){const _=r[d];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:t,transmissive:n,transparent:i,init:s,push:o,unshift:u,finish:p,sort:h}}function T0(){let r=new WeakMap;function e(n,i){const s=r.get(n);let a;return s===void 0?(a=new Ih,r.set(n,[a])):i>=s.length?(a=new Ih,s.push(a)):a=s[i],a}function t(){r=new WeakMap}return{get:e,dispose:t}}function w0(){const r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new G,color:new pt};break;case"SpotLight":t={position:new G,direction:new G,color:new pt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new G,color:new pt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new G,skyColor:new pt,groundColor:new pt};break;case"RectAreaLight":t={color:new pt,position:new G,halfWidth:new G,halfHeight:new G};break}return r[e.id]=t,t}}}function A0(){const r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[e.id]=t,t}}}let R0=0;function C0(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function P0(r){const e=new w0,t=A0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)n.probe.push(new G);const i=new G,s=new xt,a=new xt;function o(h){let p=0,d=0,m=0;for(let R=0;R<9;R++)n.probe[R].set(0,0,0);let _=0,S=0,M=0,y=0,g=0,C=0,I=0,E=0,D=0,F=0,O=0;h.sort(C0);for(let R=0,A=h.length;R<A;R++){const H=h[R],Y=H.color,ie=H.intensity,re=H.distance,oe=H.shadow&&H.shadow.map?H.shadow.map.texture:null;if(H.isAmbientLight)p+=Y.r*ie,d+=Y.g*ie,m+=Y.b*ie;else if(H.isLightProbe){for(let X=0;X<9;X++)n.probe[X].addScaledVector(H.sh.coefficients[X],ie);O++}else if(H.isDirectionalLight){const X=e.get(H);if(X.color.copy(H.color).multiplyScalar(H.intensity),H.castShadow){const pe=H.shadow,Q=t.get(H);Q.shadowIntensity=pe.intensity,Q.shadowBias=pe.bias,Q.shadowNormalBias=pe.normalBias,Q.shadowRadius=pe.radius,Q.shadowMapSize=pe.mapSize,n.directionalShadow[_]=Q,n.directionalShadowMap[_]=oe,n.directionalShadowMatrix[_]=H.shadow.matrix,C++}n.directional[_]=X,_++}else if(H.isSpotLight){const X=e.get(H);X.position.setFromMatrixPosition(H.matrixWorld),X.color.copy(Y).multiplyScalar(ie),X.distance=re,X.coneCos=Math.cos(H.angle),X.penumbraCos=Math.cos(H.angle*(1-H.penumbra)),X.decay=H.decay,n.spot[M]=X;const pe=H.shadow;if(H.map&&(n.spotLightMap[D]=H.map,D++,pe.updateMatrices(H),H.castShadow&&F++),n.spotLightMatrix[M]=pe.matrix,H.castShadow){const Q=t.get(H);Q.shadowIntensity=pe.intensity,Q.shadowBias=pe.bias,Q.shadowNormalBias=pe.normalBias,Q.shadowRadius=pe.radius,Q.shadowMapSize=pe.mapSize,n.spotShadow[M]=Q,n.spotShadowMap[M]=oe,E++}M++}else if(H.isRectAreaLight){const X=e.get(H);X.color.copy(Y).multiplyScalar(ie),X.halfWidth.set(H.width*.5,0,0),X.halfHeight.set(0,H.height*.5,0),n.rectArea[y]=X,y++}else if(H.isPointLight){const X=e.get(H);if(X.color.copy(H.color).multiplyScalar(H.intensity),X.distance=H.distance,X.decay=H.decay,H.castShadow){const pe=H.shadow,Q=t.get(H);Q.shadowIntensity=pe.intensity,Q.shadowBias=pe.bias,Q.shadowNormalBias=pe.normalBias,Q.shadowRadius=pe.radius,Q.shadowMapSize=pe.mapSize,Q.shadowCameraNear=pe.camera.near,Q.shadowCameraFar=pe.camera.far,n.pointShadow[S]=Q,n.pointShadowMap[S]=oe,n.pointShadowMatrix[S]=H.shadow.matrix,I++}n.point[S]=X,S++}else if(H.isHemisphereLight){const X=e.get(H);X.skyColor.copy(H.color).multiplyScalar(ie),X.groundColor.copy(H.groundColor).multiplyScalar(ie),n.hemi[g]=X,g++}}y>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ne.LTC_FLOAT_1,n.rectAreaLTC2=Ne.LTC_FLOAT_2):(n.rectAreaLTC1=Ne.LTC_HALF_1,n.rectAreaLTC2=Ne.LTC_HALF_2)),n.ambient[0]=p,n.ambient[1]=d,n.ambient[2]=m;const z=n.hash;(z.directionalLength!==_||z.pointLength!==S||z.spotLength!==M||z.rectAreaLength!==y||z.hemiLength!==g||z.numDirectionalShadows!==C||z.numPointShadows!==I||z.numSpotShadows!==E||z.numSpotMaps!==D||z.numLightProbes!==O)&&(n.directional.length=_,n.spot.length=M,n.rectArea.length=y,n.point.length=S,n.hemi.length=g,n.directionalShadow.length=C,n.directionalShadowMap.length=C,n.pointShadow.length=I,n.pointShadowMap.length=I,n.spotShadow.length=E,n.spotShadowMap.length=E,n.directionalShadowMatrix.length=C,n.pointShadowMatrix.length=I,n.spotLightMatrix.length=E+D-F,n.spotLightMap.length=D,n.numSpotLightShadowsWithMaps=F,n.numLightProbes=O,z.directionalLength=_,z.pointLength=S,z.spotLength=M,z.rectAreaLength=y,z.hemiLength=g,z.numDirectionalShadows=C,z.numPointShadows=I,z.numSpotShadows=E,z.numSpotMaps=D,z.numLightProbes=O,n.version=R0++)}function u(h,p){let d=0,m=0,_=0,S=0,M=0;const y=p.matrixWorldInverse;for(let g=0,C=h.length;g<C;g++){const I=h[g];if(I.isDirectionalLight){const E=n.directional[d];E.direction.setFromMatrixPosition(I.matrixWorld),i.setFromMatrixPosition(I.target.matrixWorld),E.direction.sub(i),E.direction.transformDirection(y),d++}else if(I.isSpotLight){const E=n.spot[_];E.position.setFromMatrixPosition(I.matrixWorld),E.position.applyMatrix4(y),E.direction.setFromMatrixPosition(I.matrixWorld),i.setFromMatrixPosition(I.target.matrixWorld),E.direction.sub(i),E.direction.transformDirection(y),_++}else if(I.isRectAreaLight){const E=n.rectArea[S];E.position.setFromMatrixPosition(I.matrixWorld),E.position.applyMatrix4(y),a.identity(),s.copy(I.matrixWorld),s.premultiply(y),a.extractRotation(s),E.halfWidth.set(I.width*.5,0,0),E.halfHeight.set(0,I.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),S++}else if(I.isPointLight){const E=n.point[m];E.position.setFromMatrixPosition(I.matrixWorld),E.position.applyMatrix4(y),m++}else if(I.isHemisphereLight){const E=n.hemi[M];E.direction.setFromMatrixPosition(I.matrixWorld),E.direction.transformDirection(y),M++}}}return{setup:o,setupView:u,state:n}}function Dh(r){const e=new P0(r),t=[],n=[];function i(p){h.camera=p,t.length=0,n.length=0}function s(p){t.push(p)}function a(p){n.push(p)}function o(){e.setup(t)}function u(p){e.setupView(t,p)}const h={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:h,setupLights:o,setupLightsView:u,pushLight:s,pushShadow:a}}function I0(r){let e=new WeakMap;function t(i,s=0){const a=e.get(i);let o;return a===void 0?(o=new Dh(r),e.set(i,[o])):s>=a.length?(o=new Dh(r),a.push(o)):o=a[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const D0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,L0=`uniform sampler2D shadow_pass;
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
}`;function U0(r,e,t){let n=new Ll;const i=new vt,s=new vt,a=new Ut,o=new Cm({depthPacking:yp}),u=new Pm,h={},p=t.maxTextureSize,d={[Ti]:wn,[wn]:Ti,[kn]:kn},m=new hi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new vt},radius:{value:4}},vertexShader:D0,fragmentShader:L0}),_=m.clone();_.defines.HORIZONTAL_PASS=1;const S=new An;S.setAttribute("position",new bn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const M=new un(S,m),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Vh;let g=this.type;this.render=function(F,O,z){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||F.length===0)return;const R=r.getRenderTarget(),A=r.getActiveCubeFace(),H=r.getActiveMipmapLevel(),Y=r.state;Y.setBlending(Gi),Y.buffers.depth.getReversed()===!0?Y.buffers.color.setClear(0,0,0,0):Y.buffers.color.setClear(1,1,1,1),Y.buffers.depth.setTest(!0),Y.setScissorTest(!1);const ie=g!==Mi&&this.type===Mi,re=g===Mi&&this.type!==Mi;for(let oe=0,X=F.length;oe<X;oe++){const pe=F[oe],Q=pe.shadow;if(Q===void 0){console.warn("THREE.WebGLShadowMap:",pe,"has no shadow.");continue}if(Q.autoUpdate===!1&&Q.needsUpdate===!1)continue;i.copy(Q.mapSize);const Se=Q.getFrameExtents();if(i.multiply(Se),s.copy(Q.mapSize),(i.x>p||i.y>p)&&(i.x>p&&(s.x=Math.floor(p/Se.x),i.x=s.x*Se.x,Q.mapSize.x=s.x),i.y>p&&(s.y=Math.floor(p/Se.y),i.y=s.y*Se.y,Q.mapSize.y=s.y)),Q.map===null||ie===!0||re===!0){const ze=this.type!==Mi?{minFilter:Sn,magFilter:Sn}:{};Q.map!==null&&Q.map.dispose(),Q.map=new Xi(i.x,i.y,ze),Q.map.texture.name=pe.name+".shadowMap",Q.camera.updateProjectionMatrix()}r.setRenderTarget(Q.map),r.clear();const Re=Q.getViewportCount();for(let ze=0;ze<Re;ze++){const st=Q.getViewport(ze);a.set(s.x*st.x,s.y*st.y,s.x*st.z,s.y*st.w),Y.viewport(a),Q.updateMatrices(pe,ze),n=Q.getFrustum(),E(O,z,Q.camera,pe,this.type)}Q.isPointLightShadow!==!0&&this.type===Mi&&C(Q,z),Q.needsUpdate=!1}g=this.type,y.needsUpdate=!1,r.setRenderTarget(R,A,H)};function C(F,O){const z=e.update(M);m.defines.VSM_SAMPLES!==F.blurSamples&&(m.defines.VSM_SAMPLES=F.blurSamples,_.defines.VSM_SAMPLES=F.blurSamples,m.needsUpdate=!0,_.needsUpdate=!0),F.mapPass===null&&(F.mapPass=new Xi(i.x,i.y)),m.uniforms.shadow_pass.value=F.map.texture,m.uniforms.resolution.value=F.mapSize,m.uniforms.radius.value=F.radius,r.setRenderTarget(F.mapPass),r.clear(),r.renderBufferDirect(O,null,z,m,M,null),_.uniforms.shadow_pass.value=F.mapPass.texture,_.uniforms.resolution.value=F.mapSize,_.uniforms.radius.value=F.radius,r.setRenderTarget(F.map),r.clear(),r.renderBufferDirect(O,null,z,_,M,null)}function I(F,O,z,R){let A=null;const H=z.isPointLight===!0?F.customDistanceMaterial:F.customDepthMaterial;if(H!==void 0)A=H;else if(A=z.isPointLight===!0?u:o,r.localClippingEnabled&&O.clipShadows===!0&&Array.isArray(O.clippingPlanes)&&O.clippingPlanes.length!==0||O.displacementMap&&O.displacementScale!==0||O.alphaMap&&O.alphaTest>0||O.map&&O.alphaTest>0||O.alphaToCoverage===!0){const Y=A.uuid,ie=O.uuid;let re=h[Y];re===void 0&&(re={},h[Y]=re);let oe=re[ie];oe===void 0&&(oe=A.clone(),re[ie]=oe,O.addEventListener("dispose",D)),A=oe}if(A.visible=O.visible,A.wireframe=O.wireframe,R===Mi?A.side=O.shadowSide!==null?O.shadowSide:O.side:A.side=O.shadowSide!==null?O.shadowSide:d[O.side],A.alphaMap=O.alphaMap,A.alphaTest=O.alphaToCoverage===!0?.5:O.alphaTest,A.map=O.map,A.clipShadows=O.clipShadows,A.clippingPlanes=O.clippingPlanes,A.clipIntersection=O.clipIntersection,A.displacementMap=O.displacementMap,A.displacementScale=O.displacementScale,A.displacementBias=O.displacementBias,A.wireframeLinewidth=O.wireframeLinewidth,A.linewidth=O.linewidth,z.isPointLight===!0&&A.isMeshDistanceMaterial===!0){const Y=r.properties.get(A);Y.light=z}return A}function E(F,O,z,R,A){if(F.visible===!1)return;if(F.layers.test(O.layers)&&(F.isMesh||F.isLine||F.isPoints)&&(F.castShadow||F.receiveShadow&&A===Mi)&&(!F.frustumCulled||n.intersectsObject(F))){F.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,F.matrixWorld);const ie=e.update(F),re=F.material;if(Array.isArray(re)){const oe=ie.groups;for(let X=0,pe=oe.length;X<pe;X++){const Q=oe[X],Se=re[Q.materialIndex];if(Se&&Se.visible){const Re=I(F,Se,R,A);F.onBeforeShadow(r,F,O,z,ie,Re,Q),r.renderBufferDirect(z,null,ie,Re,F,Q),F.onAfterShadow(r,F,O,z,ie,Re,Q)}}}else if(re.visible){const oe=I(F,re,R,A);F.onBeforeShadow(r,F,O,z,ie,oe,null),r.renderBufferDirect(z,null,ie,oe,F,null),F.onAfterShadow(r,F,O,z,ie,oe,null)}}const Y=F.children;for(let ie=0,re=Y.length;ie<re;ie++)E(Y[ie],O,z,R,A)}function D(F){F.target.removeEventListener("dispose",D);for(const z in h){const R=h[z],A=F.target.uuid;A in R&&(R[A].dispose(),delete R[A])}}}const N0={[bc]:Ga,[Ec]:Ac,[Tc]:Rc,[Xr]:wc,[Ga]:bc,[Ac]:Ec,[Rc]:Tc,[wc]:Xr};function F0(r,e){function t(){let W=!1;const Te=new Ut;let we=null;const ke=new Ut(0,0,0,0);return{setMask:function(be){we!==be&&!W&&(r.colorMask(be,be,be,be),we=be)},setLocked:function(be){W=be},setClear:function(be,ge,Ge,ot,It){It===!0&&(be*=ot,ge*=ot,Ge*=ot),Te.set(be,ge,Ge,ot),ke.equals(Te)===!1&&(r.clearColor(be,ge,Ge,ot),ke.copy(Te))},reset:function(){W=!1,we=null,ke.set(-1,0,0,0)}}}function n(){let W=!1,Te=!1,we=null,ke=null,be=null;return{setReversed:function(ge){if(Te!==ge){const Ge=e.get("EXT_clip_control");ge?Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.ZERO_TO_ONE_EXT):Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.NEGATIVE_ONE_TO_ONE_EXT),Te=ge;const ot=be;be=null,this.setClear(ot)}},getReversed:function(){return Te},setTest:function(ge){ge?xe(r.DEPTH_TEST):Ve(r.DEPTH_TEST)},setMask:function(ge){we!==ge&&!W&&(r.depthMask(ge),we=ge)},setFunc:function(ge){if(Te&&(ge=N0[ge]),ke!==ge){switch(ge){case bc:r.depthFunc(r.NEVER);break;case Ga:r.depthFunc(r.ALWAYS);break;case Ec:r.depthFunc(r.LESS);break;case Xr:r.depthFunc(r.LEQUAL);break;case Tc:r.depthFunc(r.EQUAL);break;case wc:r.depthFunc(r.GEQUAL);break;case Ac:r.depthFunc(r.GREATER);break;case Rc:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}ke=ge}},setLocked:function(ge){W=ge},setClear:function(ge){be!==ge&&(Te&&(ge=1-ge),r.clearDepth(ge),be=ge)},reset:function(){W=!1,we=null,ke=null,be=null,Te=!1}}}function i(){let W=!1,Te=null,we=null,ke=null,be=null,ge=null,Ge=null,ot=null,It=null;return{setTest:function(Rt){W||(Rt?xe(r.STENCIL_TEST):Ve(r.STENCIL_TEST))},setMask:function(Rt){Te!==Rt&&!W&&(r.stencilMask(Rt),Te=Rt)},setFunc:function(Rt,Rn,$t){(we!==Rt||ke!==Rn||be!==$t)&&(r.stencilFunc(Rt,Rn,$t),we=Rt,ke=Rn,be=$t)},setOp:function(Rt,Rn,$t){(ge!==Rt||Ge!==Rn||ot!==$t)&&(r.stencilOp(Rt,Rn,$t),ge=Rt,Ge=Rn,ot=$t)},setLocked:function(Rt){W=Rt},setClear:function(Rt){It!==Rt&&(r.clearStencil(Rt),It=Rt)},reset:function(){W=!1,Te=null,we=null,ke=null,be=null,ge=null,Ge=null,ot=null,It=null}}}const s=new t,a=new n,o=new i,u=new WeakMap,h=new WeakMap;let p={},d={},m=new WeakMap,_=[],S=null,M=!1,y=null,g=null,C=null,I=null,E=null,D=null,F=null,O=new pt(0,0,0),z=0,R=!1,A=null,H=null,Y=null,ie=null,re=null;const oe=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let X=!1,pe=0;const Q=r.getParameter(r.VERSION);Q.indexOf("WebGL")!==-1?(pe=parseFloat(/^WebGL (\d)/.exec(Q)[1]),X=pe>=1):Q.indexOf("OpenGL ES")!==-1&&(pe=parseFloat(/^OpenGL ES (\d)/.exec(Q)[1]),X=pe>=2);let Se=null,Re={};const ze=r.getParameter(r.SCISSOR_BOX),st=r.getParameter(r.VIEWPORT),_t=new Ut().fromArray(ze),Lt=new Ut().fromArray(st);function ft(W,Te,we,ke){const be=new Uint8Array(4),ge=r.createTexture();r.bindTexture(W,ge),r.texParameteri(W,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(W,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Ge=0;Ge<we;Ge++)W===r.TEXTURE_3D||W===r.TEXTURE_2D_ARRAY?r.texImage3D(Te,0,r.RGBA,1,1,ke,0,r.RGBA,r.UNSIGNED_BYTE,be):r.texImage2D(Te+Ge,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,be);return ge}const he={};he[r.TEXTURE_2D]=ft(r.TEXTURE_2D,r.TEXTURE_2D,1),he[r.TEXTURE_CUBE_MAP]=ft(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),he[r.TEXTURE_2D_ARRAY]=ft(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),he[r.TEXTURE_3D]=ft(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),xe(r.DEPTH_TEST),a.setFunc(Xr),nt(!1),We(_u),xe(r.CULL_FACE),kt(Gi);function xe(W){p[W]!==!0&&(r.enable(W),p[W]=!0)}function Ve(W){p[W]!==!1&&(r.disable(W),p[W]=!1)}function lt(W,Te){return d[W]!==Te?(r.bindFramebuffer(W,Te),d[W]=Te,W===r.DRAW_FRAMEBUFFER&&(d[r.FRAMEBUFFER]=Te),W===r.FRAMEBUFFER&&(d[r.DRAW_FRAMEBUFFER]=Te),!0):!1}function Je(W,Te){let we=_,ke=!1;if(W){we=m.get(Te),we===void 0&&(we=[],m.set(Te,we));const be=W.textures;if(we.length!==be.length||we[0]!==r.COLOR_ATTACHMENT0){for(let ge=0,Ge=be.length;ge<Ge;ge++)we[ge]=r.COLOR_ATTACHMENT0+ge;we.length=be.length,ke=!0}}else we[0]!==r.BACK&&(we[0]=r.BACK,ke=!0);ke&&r.drawBuffers(we)}function bt(W){return S!==W?(r.useProgram(W),S=W,!0):!1}const rn={[cr]:r.FUNC_ADD,[Hd]:r.FUNC_SUBTRACT,[Vd]:r.FUNC_REVERSE_SUBTRACT};rn[Gd]=r.MIN,rn[Wd]=r.MAX;const k={[Xd]:r.ZERO,[Kd]:r.ONE,[jd]:r.SRC_COLOR,[Mc]:r.SRC_ALPHA,[Qd]:r.SRC_ALPHA_SATURATE,[Zd]:r.DST_COLOR,[Yd]:r.DST_ALPHA,[qd]:r.ONE_MINUS_SRC_COLOR,[Sc]:r.ONE_MINUS_SRC_ALPHA,[Jd]:r.ONE_MINUS_DST_COLOR,[$d]:r.ONE_MINUS_DST_ALPHA,[ep]:r.CONSTANT_COLOR,[tp]:r.ONE_MINUS_CONSTANT_COLOR,[np]:r.CONSTANT_ALPHA,[ip]:r.ONE_MINUS_CONSTANT_ALPHA};function kt(W,Te,we,ke,be,ge,Ge,ot,It,Rt){if(W===Gi){M===!0&&(Ve(r.BLEND),M=!1);return}if(M===!1&&(xe(r.BLEND),M=!0),W!==zd){if(W!==y||Rt!==R){if((g!==cr||E!==cr)&&(r.blendEquation(r.FUNC_ADD),g=cr,E=cr),Rt)switch(W){case Vr:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case vu:r.blendFunc(r.ONE,r.ONE);break;case yu:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case xu:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}else switch(W){case Vr:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case vu:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case yu:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case xu:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}C=null,I=null,D=null,F=null,O.set(0,0,0),z=0,y=W,R=Rt}return}be=be||Te,ge=ge||we,Ge=Ge||ke,(Te!==g||be!==E)&&(r.blendEquationSeparate(rn[Te],rn[be]),g=Te,E=be),(we!==C||ke!==I||ge!==D||Ge!==F)&&(r.blendFuncSeparate(k[we],k[ke],k[ge],k[Ge]),C=we,I=ke,D=ge,F=Ge),(ot.equals(O)===!1||It!==z)&&(r.blendColor(ot.r,ot.g,ot.b,It),O.copy(ot),z=It),y=W,R=!1}function ut(W,Te){W.side===kn?Ve(r.CULL_FACE):xe(r.CULL_FACE);let we=W.side===wn;Te&&(we=!we),nt(we),W.blending===Vr&&W.transparent===!1?kt(Gi):kt(W.blending,W.blendEquation,W.blendSrc,W.blendDst,W.blendEquationAlpha,W.blendSrcAlpha,W.blendDstAlpha,W.blendColor,W.blendAlpha,W.premultipliedAlpha),a.setFunc(W.depthFunc),a.setTest(W.depthTest),a.setMask(W.depthWrite),s.setMask(W.colorWrite);const ke=W.stencilWrite;o.setTest(ke),ke&&(o.setMask(W.stencilWriteMask),o.setFunc(W.stencilFunc,W.stencilRef,W.stencilFuncMask),o.setOp(W.stencilFail,W.stencilZFail,W.stencilZPass)),me(W.polygonOffset,W.polygonOffsetFactor,W.polygonOffsetUnits),W.alphaToCoverage===!0?xe(r.SAMPLE_ALPHA_TO_COVERAGE):Ve(r.SAMPLE_ALPHA_TO_COVERAGE)}function nt(W){A!==W&&(W?r.frontFace(r.CW):r.frontFace(r.CCW),A=W)}function We(W){W!==Bd?(xe(r.CULL_FACE),W!==H&&(W===_u?r.cullFace(r.BACK):W===kd?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):Ve(r.CULL_FACE),H=W}function Vt(W){W!==Y&&(X&&r.lineWidth(W),Y=W)}function me(W,Te,we){W?(xe(r.POLYGON_OFFSET_FILL),(ie!==Te||re!==we)&&(r.polygonOffset(Te,we),ie=Te,re=we)):Ve(r.POLYGON_OFFSET_FILL)}function mt(W){W?xe(r.SCISSOR_TEST):Ve(r.SCISSOR_TEST)}function Yt(W){W===void 0&&(W=r.TEXTURE0+oe-1),Se!==W&&(r.activeTexture(W),Se=W)}function Gt(W,Te,we){we===void 0&&(Se===null?we=r.TEXTURE0+oe-1:we=Se);let ke=Re[we];ke===void 0&&(ke={type:void 0,texture:void 0},Re[we]=ke),(ke.type!==W||ke.texture!==Te)&&(Se!==we&&(r.activeTexture(we),Se=we),r.bindTexture(W,Te||he[W]),ke.type=W,ke.texture=Te)}function N(){const W=Re[Se];W!==void 0&&W.type!==void 0&&(r.bindTexture(W.type,null),W.type=void 0,W.texture=void 0)}function T(){try{r.compressedTexImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function $(){try{r.compressedTexImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function le(){try{r.texSubImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Me(){try{r.texSubImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function ue(){try{r.compressedTexSubImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Qe(){try{r.compressedTexSubImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Ae(){try{r.texStorage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Xe(){try{r.texStorage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Be(){try{r.texImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Ee(){try{r.texImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Pe(W){_t.equals(W)===!1&&(r.scissor(W.x,W.y,W.z,W.w),_t.copy(W))}function rt(W){Lt.equals(W)===!1&&(r.viewport(W.x,W.y,W.z,W.w),Lt.copy(W))}function je(W,Te){let we=h.get(Te);we===void 0&&(we=new WeakMap,h.set(Te,we));let ke=we.get(W);ke===void 0&&(ke=r.getUniformBlockIndex(Te,W.name),we.set(W,ke))}function Le(W,Te){const ke=h.get(Te).get(W);u.get(Te)!==ke&&(r.uniformBlockBinding(Te,ke,W.__bindingPointIndex),u.set(Te,ke))}function dt(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),a.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),p={},Se=null,Re={},d={},m=new WeakMap,_=[],S=null,M=!1,y=null,g=null,C=null,I=null,E=null,D=null,F=null,O=new pt(0,0,0),z=0,R=!1,A=null,H=null,Y=null,ie=null,re=null,_t.set(0,0,r.canvas.width,r.canvas.height),Lt.set(0,0,r.canvas.width,r.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:xe,disable:Ve,bindFramebuffer:lt,drawBuffers:Je,useProgram:bt,setBlending:kt,setMaterial:ut,setFlipSided:nt,setCullFace:We,setLineWidth:Vt,setPolygonOffset:me,setScissorTest:mt,activeTexture:Yt,bindTexture:Gt,unbindTexture:N,compressedTexImage2D:T,compressedTexImage3D:$,texImage2D:Be,texImage3D:Ee,updateUBOMapping:je,uniformBlockBinding:Le,texStorage2D:Ae,texStorage3D:Xe,texSubImage2D:le,texSubImage3D:Me,compressedTexSubImage2D:ue,compressedTexSubImage3D:Qe,scissor:Pe,viewport:rt,reset:dt}}function O0(r,e,t,n,i,s,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,u=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new vt,p=new WeakMap;let d;const m=new WeakMap;let _=!1;try{_=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function S(N,T){return _?new OffscreenCanvas(N,T):Bs("canvas")}function M(N,T,$){let le=1;const Me=Gt(N);if((Me.width>$||Me.height>$)&&(le=$/Math.max(Me.width,Me.height)),le<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){const ue=Math.floor(le*Me.width),Qe=Math.floor(le*Me.height);d===void 0&&(d=S(ue,Qe));const Ae=T?S(ue,Qe):d;return Ae.width=ue,Ae.height=Qe,Ae.getContext("2d").drawImage(N,0,0,ue,Qe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Me.width+"x"+Me.height+") to ("+ue+"x"+Qe+")."),Ae}else return"data"in N&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Me.width+"x"+Me.height+")."),N;return N}function y(N){return N.generateMipmaps}function g(N){r.generateMipmap(N)}function C(N){return N.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?r.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function I(N,T,$,le,Me=!1){if(N!==null){if(r[N]!==void 0)return r[N];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let ue=T;if(T===r.RED&&($===r.FLOAT&&(ue=r.R32F),$===r.HALF_FLOAT&&(ue=r.R16F),$===r.UNSIGNED_BYTE&&(ue=r.R8)),T===r.RED_INTEGER&&($===r.UNSIGNED_BYTE&&(ue=r.R8UI),$===r.UNSIGNED_SHORT&&(ue=r.R16UI),$===r.UNSIGNED_INT&&(ue=r.R32UI),$===r.BYTE&&(ue=r.R8I),$===r.SHORT&&(ue=r.R16I),$===r.INT&&(ue=r.R32I)),T===r.RG&&($===r.FLOAT&&(ue=r.RG32F),$===r.HALF_FLOAT&&(ue=r.RG16F),$===r.UNSIGNED_BYTE&&(ue=r.RG8)),T===r.RG_INTEGER&&($===r.UNSIGNED_BYTE&&(ue=r.RG8UI),$===r.UNSIGNED_SHORT&&(ue=r.RG16UI),$===r.UNSIGNED_INT&&(ue=r.RG32UI),$===r.BYTE&&(ue=r.RG8I),$===r.SHORT&&(ue=r.RG16I),$===r.INT&&(ue=r.RG32I)),T===r.RGB_INTEGER&&($===r.UNSIGNED_BYTE&&(ue=r.RGB8UI),$===r.UNSIGNED_SHORT&&(ue=r.RGB16UI),$===r.UNSIGNED_INT&&(ue=r.RGB32UI),$===r.BYTE&&(ue=r.RGB8I),$===r.SHORT&&(ue=r.RGB16I),$===r.INT&&(ue=r.RGB32I)),T===r.RGBA_INTEGER&&($===r.UNSIGNED_BYTE&&(ue=r.RGBA8UI),$===r.UNSIGNED_SHORT&&(ue=r.RGBA16UI),$===r.UNSIGNED_INT&&(ue=r.RGBA32UI),$===r.BYTE&&(ue=r.RGBA8I),$===r.SHORT&&(ue=r.RGBA16I),$===r.INT&&(ue=r.RGBA32I)),T===r.RGB&&($===r.UNSIGNED_INT_5_9_9_9_REV&&(ue=r.RGB9_E5),$===r.UNSIGNED_INT_10F_11F_11F_REV&&(ue=r.R11F_G11F_B10F)),T===r.RGBA){const Qe=Me?Ka:Dt.getTransfer(le);$===r.FLOAT&&(ue=r.RGBA32F),$===r.HALF_FLOAT&&(ue=r.RGBA16F),$===r.UNSIGNED_BYTE&&(ue=Qe===Bt?r.SRGB8_ALPHA8:r.RGBA8),$===r.UNSIGNED_SHORT_4_4_4_4&&(ue=r.RGBA4),$===r.UNSIGNED_SHORT_5_5_5_1&&(ue=r.RGB5_A1)}return(ue===r.R16F||ue===r.R32F||ue===r.RG16F||ue===r.RG32F||ue===r.RGBA16F||ue===r.RGBA32F)&&e.get("EXT_color_buffer_float"),ue}function E(N,T){let $;return N?T===null||T===dr||T===Ls?$=r.DEPTH24_STENCIL8:T===$n?$=r.DEPTH32F_STENCIL8:T===Ds&&($=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===dr||T===Ls?$=r.DEPTH_COMPONENT24:T===$n?$=r.DEPTH_COMPONENT32F:T===Ds&&($=r.DEPTH_COMPONENT16),$}function D(N,T){return y(N)===!0||N.isFramebufferTexture&&N.minFilter!==Sn&&N.minFilter!==Tn?Math.log2(Math.max(T.width,T.height))+1:N.mipmaps!==void 0&&N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?T.mipmaps.length:1}function F(N){const T=N.target;T.removeEventListener("dispose",F),z(T),T.isVideoTexture&&p.delete(T)}function O(N){const T=N.target;T.removeEventListener("dispose",O),A(T)}function z(N){const T=n.get(N);if(T.__webglInit===void 0)return;const $=N.source,le=m.get($);if(le){const Me=le[T.__cacheKey];Me.usedTimes--,Me.usedTimes===0&&R(N),Object.keys(le).length===0&&m.delete($)}n.remove(N)}function R(N){const T=n.get(N);r.deleteTexture(T.__webglTexture);const $=N.source,le=m.get($);delete le[T.__cacheKey],a.memory.textures--}function A(N){const T=n.get(N);if(N.depthTexture&&(N.depthTexture.dispose(),n.remove(N.depthTexture)),N.isWebGLCubeRenderTarget)for(let le=0;le<6;le++){if(Array.isArray(T.__webglFramebuffer[le]))for(let Me=0;Me<T.__webglFramebuffer[le].length;Me++)r.deleteFramebuffer(T.__webglFramebuffer[le][Me]);else r.deleteFramebuffer(T.__webglFramebuffer[le]);T.__webglDepthbuffer&&r.deleteRenderbuffer(T.__webglDepthbuffer[le])}else{if(Array.isArray(T.__webglFramebuffer))for(let le=0;le<T.__webglFramebuffer.length;le++)r.deleteFramebuffer(T.__webglFramebuffer[le]);else r.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&r.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&r.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let le=0;le<T.__webglColorRenderbuffer.length;le++)T.__webglColorRenderbuffer[le]&&r.deleteRenderbuffer(T.__webglColorRenderbuffer[le]);T.__webglDepthRenderbuffer&&r.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const $=N.textures;for(let le=0,Me=$.length;le<Me;le++){const ue=n.get($[le]);ue.__webglTexture&&(r.deleteTexture(ue.__webglTexture),a.memory.textures--),n.remove($[le])}n.remove(N)}let H=0;function Y(){H=0}function ie(){const N=H;return N>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+N+" texture units while this GPU supports only "+i.maxTextures),H+=1,N}function re(N){const T=[];return T.push(N.wrapS),T.push(N.wrapT),T.push(N.wrapR||0),T.push(N.magFilter),T.push(N.minFilter),T.push(N.anisotropy),T.push(N.internalFormat),T.push(N.format),T.push(N.type),T.push(N.generateMipmaps),T.push(N.premultiplyAlpha),T.push(N.flipY),T.push(N.unpackAlignment),T.push(N.colorSpace),T.join()}function oe(N,T){const $=n.get(N);if(N.isVideoTexture&&mt(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&$.__version!==N.version){const le=N.image;if(le===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(le.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{he($,N,T);return}}else N.isExternalTexture&&($.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(r.TEXTURE_2D,$.__webglTexture,r.TEXTURE0+T)}function X(N,T){const $=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&$.__version!==N.version){he($,N,T);return}t.bindTexture(r.TEXTURE_2D_ARRAY,$.__webglTexture,r.TEXTURE0+T)}function pe(N,T){const $=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&$.__version!==N.version){he($,N,T);return}t.bindTexture(r.TEXTURE_3D,$.__webglTexture,r.TEXTURE0+T)}function Q(N,T){const $=n.get(N);if(N.version>0&&$.__version!==N.version){xe($,N,T);return}t.bindTexture(r.TEXTURE_CUBE_MAP,$.__webglTexture,r.TEXTURE0+T)}const Se={[fr]:r.REPEAT,[Vi]:r.CLAMP_TO_EDGE,[Wa]:r.MIRRORED_REPEAT},Re={[Sn]:r.NEAREST,[jh]:r.NEAREST_MIPMAP_NEAREST,[ws]:r.NEAREST_MIPMAP_LINEAR,[Tn]:r.LINEAR,[Fa]:r.LINEAR_MIPMAP_NEAREST,[ai]:r.LINEAR_MIPMAP_LINEAR},ze={[Mp]:r.NEVER,[Ap]:r.ALWAYS,[Sp]:r.LESS,[rf]:r.LEQUAL,[bp]:r.EQUAL,[wp]:r.GEQUAL,[Ep]:r.GREATER,[Tp]:r.NOTEQUAL};function st(N,T){if(T.type===$n&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===Tn||T.magFilter===Fa||T.magFilter===ws||T.magFilter===ai||T.minFilter===Tn||T.minFilter===Fa||T.minFilter===ws||T.minFilter===ai)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(N,r.TEXTURE_WRAP_S,Se[T.wrapS]),r.texParameteri(N,r.TEXTURE_WRAP_T,Se[T.wrapT]),(N===r.TEXTURE_3D||N===r.TEXTURE_2D_ARRAY)&&r.texParameteri(N,r.TEXTURE_WRAP_R,Se[T.wrapR]),r.texParameteri(N,r.TEXTURE_MAG_FILTER,Re[T.magFilter]),r.texParameteri(N,r.TEXTURE_MIN_FILTER,Re[T.minFilter]),T.compareFunction&&(r.texParameteri(N,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(N,r.TEXTURE_COMPARE_FUNC,ze[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Sn||T.minFilter!==ws&&T.minFilter!==ai||T.type===$n&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){const $=e.get("EXT_texture_filter_anisotropic");r.texParameterf(N,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,i.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function _t(N,T){let $=!1;N.__webglInit===void 0&&(N.__webglInit=!0,T.addEventListener("dispose",F));const le=T.source;let Me=m.get(le);Me===void 0&&(Me={},m.set(le,Me));const ue=re(T);if(ue!==N.__cacheKey){Me[ue]===void 0&&(Me[ue]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,$=!0),Me[ue].usedTimes++;const Qe=Me[N.__cacheKey];Qe!==void 0&&(Me[N.__cacheKey].usedTimes--,Qe.usedTimes===0&&R(T)),N.__cacheKey=ue,N.__webglTexture=Me[ue].texture}return $}function Lt(N,T,$){return Math.floor(Math.floor(N/$)/T)}function ft(N,T,$,le){const ue=N.updateRanges;if(ue.length===0)t.texSubImage2D(r.TEXTURE_2D,0,0,0,T.width,T.height,$,le,T.data);else{ue.sort((Ee,Pe)=>Ee.start-Pe.start);let Qe=0;for(let Ee=1;Ee<ue.length;Ee++){const Pe=ue[Qe],rt=ue[Ee],je=Pe.start+Pe.count,Le=Lt(rt.start,T.width,4),dt=Lt(Pe.start,T.width,4);rt.start<=je+1&&Le===dt&&Lt(rt.start+rt.count-1,T.width,4)===Le?Pe.count=Math.max(Pe.count,rt.start+rt.count-Pe.start):(++Qe,ue[Qe]=rt)}ue.length=Qe+1;const Ae=r.getParameter(r.UNPACK_ROW_LENGTH),Xe=r.getParameter(r.UNPACK_SKIP_PIXELS),Be=r.getParameter(r.UNPACK_SKIP_ROWS);r.pixelStorei(r.UNPACK_ROW_LENGTH,T.width);for(let Ee=0,Pe=ue.length;Ee<Pe;Ee++){const rt=ue[Ee],je=Math.floor(rt.start/4),Le=Math.ceil(rt.count/4),dt=je%T.width,W=Math.floor(je/T.width),Te=Le,we=1;r.pixelStorei(r.UNPACK_SKIP_PIXELS,dt),r.pixelStorei(r.UNPACK_SKIP_ROWS,W),t.texSubImage2D(r.TEXTURE_2D,0,dt,W,Te,we,$,le,T.data)}N.clearUpdateRanges(),r.pixelStorei(r.UNPACK_ROW_LENGTH,Ae),r.pixelStorei(r.UNPACK_SKIP_PIXELS,Xe),r.pixelStorei(r.UNPACK_SKIP_ROWS,Be)}}function he(N,T,$){let le=r.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(le=r.TEXTURE_2D_ARRAY),T.isData3DTexture&&(le=r.TEXTURE_3D);const Me=_t(N,T),ue=T.source;t.bindTexture(le,N.__webglTexture,r.TEXTURE0+$);const Qe=n.get(ue);if(ue.version!==Qe.__version||Me===!0){t.activeTexture(r.TEXTURE0+$);const Ae=Dt.getPrimaries(Dt.workingColorSpace),Xe=T.colorSpace===Hi?null:Dt.getPrimaries(T.colorSpace),Be=T.colorSpace===Hi||Ae===Xe?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,T.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,T.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Be);let Ee=M(T.image,!1,i.maxTextureSize);Ee=Yt(T,Ee);const Pe=s.convert(T.format,T.colorSpace),rt=s.convert(T.type);let je=I(T.internalFormat,Pe,rt,T.colorSpace,T.isVideoTexture);st(le,T);let Le;const dt=T.mipmaps,W=T.isVideoTexture!==!0,Te=Qe.__version===void 0||Me===!0,we=ue.dataReady,ke=D(T,Ee);if(T.isDepthTexture)je=E(T.format===Ns,T.type),Te&&(W?t.texStorage2D(r.TEXTURE_2D,1,je,Ee.width,Ee.height):t.texImage2D(r.TEXTURE_2D,0,je,Ee.width,Ee.height,0,Pe,rt,null));else if(T.isDataTexture)if(dt.length>0){W&&Te&&t.texStorage2D(r.TEXTURE_2D,ke,je,dt[0].width,dt[0].height);for(let be=0,ge=dt.length;be<ge;be++)Le=dt[be],W?we&&t.texSubImage2D(r.TEXTURE_2D,be,0,0,Le.width,Le.height,Pe,rt,Le.data):t.texImage2D(r.TEXTURE_2D,be,je,Le.width,Le.height,0,Pe,rt,Le.data);T.generateMipmaps=!1}else W?(Te&&t.texStorage2D(r.TEXTURE_2D,ke,je,Ee.width,Ee.height),we&&ft(T,Ee,Pe,rt)):t.texImage2D(r.TEXTURE_2D,0,je,Ee.width,Ee.height,0,Pe,rt,Ee.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){W&&Te&&t.texStorage3D(r.TEXTURE_2D_ARRAY,ke,je,dt[0].width,dt[0].height,Ee.depth);for(let be=0,ge=dt.length;be<ge;be++)if(Le=dt[be],T.format!==zn)if(Pe!==null)if(W){if(we)if(T.layerUpdates.size>0){const Ge=ch(Le.width,Le.height,T.format,T.type);for(const ot of T.layerUpdates){const It=Le.data.subarray(ot*Ge/Le.data.BYTES_PER_ELEMENT,(ot+1)*Ge/Le.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,be,0,0,ot,Le.width,Le.height,1,Pe,It)}T.clearLayerUpdates()}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,be,0,0,0,Le.width,Le.height,Ee.depth,Pe,Le.data)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,be,je,Le.width,Le.height,Ee.depth,0,Le.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else W?we&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,be,0,0,0,Le.width,Le.height,Ee.depth,Pe,rt,Le.data):t.texImage3D(r.TEXTURE_2D_ARRAY,be,je,Le.width,Le.height,Ee.depth,0,Pe,rt,Le.data)}else{W&&Te&&t.texStorage2D(r.TEXTURE_2D,ke,je,dt[0].width,dt[0].height);for(let be=0,ge=dt.length;be<ge;be++)Le=dt[be],T.format!==zn?Pe!==null?W?we&&t.compressedTexSubImage2D(r.TEXTURE_2D,be,0,0,Le.width,Le.height,Pe,Le.data):t.compressedTexImage2D(r.TEXTURE_2D,be,je,Le.width,Le.height,0,Le.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):W?we&&t.texSubImage2D(r.TEXTURE_2D,be,0,0,Le.width,Le.height,Pe,rt,Le.data):t.texImage2D(r.TEXTURE_2D,be,je,Le.width,Le.height,0,Pe,rt,Le.data)}else if(T.isDataArrayTexture)if(W){if(Te&&t.texStorage3D(r.TEXTURE_2D_ARRAY,ke,je,Ee.width,Ee.height,Ee.depth),we)if(T.layerUpdates.size>0){const be=ch(Ee.width,Ee.height,T.format,T.type);for(const ge of T.layerUpdates){const Ge=Ee.data.subarray(ge*be/Ee.data.BYTES_PER_ELEMENT,(ge+1)*be/Ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,ge,Ee.width,Ee.height,1,Pe,rt,Ge)}T.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,Ee.width,Ee.height,Ee.depth,Pe,rt,Ee.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,je,Ee.width,Ee.height,Ee.depth,0,Pe,rt,Ee.data);else if(T.isData3DTexture)W?(Te&&t.texStorage3D(r.TEXTURE_3D,ke,je,Ee.width,Ee.height,Ee.depth),we&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,Ee.width,Ee.height,Ee.depth,Pe,rt,Ee.data)):t.texImage3D(r.TEXTURE_3D,0,je,Ee.width,Ee.height,Ee.depth,0,Pe,rt,Ee.data);else if(T.isFramebufferTexture){if(Te)if(W)t.texStorage2D(r.TEXTURE_2D,ke,je,Ee.width,Ee.height);else{let be=Ee.width,ge=Ee.height;for(let Ge=0;Ge<ke;Ge++)t.texImage2D(r.TEXTURE_2D,Ge,je,be,ge,0,Pe,rt,null),be>>=1,ge>>=1}}else if(dt.length>0){if(W&&Te){const be=Gt(dt[0]);t.texStorage2D(r.TEXTURE_2D,ke,je,be.width,be.height)}for(let be=0,ge=dt.length;be<ge;be++)Le=dt[be],W?we&&t.texSubImage2D(r.TEXTURE_2D,be,0,0,Pe,rt,Le):t.texImage2D(r.TEXTURE_2D,be,je,Pe,rt,Le);T.generateMipmaps=!1}else if(W){if(Te){const be=Gt(Ee);t.texStorage2D(r.TEXTURE_2D,ke,je,be.width,be.height)}we&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,Pe,rt,Ee)}else t.texImage2D(r.TEXTURE_2D,0,je,Pe,rt,Ee);y(T)&&g(le),Qe.__version=ue.version,T.onUpdate&&T.onUpdate(T)}N.__version=T.version}function xe(N,T,$){if(T.image.length!==6)return;const le=_t(N,T),Me=T.source;t.bindTexture(r.TEXTURE_CUBE_MAP,N.__webglTexture,r.TEXTURE0+$);const ue=n.get(Me);if(Me.version!==ue.__version||le===!0){t.activeTexture(r.TEXTURE0+$);const Qe=Dt.getPrimaries(Dt.workingColorSpace),Ae=T.colorSpace===Hi?null:Dt.getPrimaries(T.colorSpace),Xe=T.colorSpace===Hi||Qe===Ae?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,T.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,T.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xe);const Be=T.isCompressedTexture||T.image[0].isCompressedTexture,Ee=T.image[0]&&T.image[0].isDataTexture,Pe=[];for(let ge=0;ge<6;ge++)!Be&&!Ee?Pe[ge]=M(T.image[ge],!0,i.maxCubemapSize):Pe[ge]=Ee?T.image[ge].image:T.image[ge],Pe[ge]=Yt(T,Pe[ge]);const rt=Pe[0],je=s.convert(T.format,T.colorSpace),Le=s.convert(T.type),dt=I(T.internalFormat,je,Le,T.colorSpace),W=T.isVideoTexture!==!0,Te=ue.__version===void 0||le===!0,we=Me.dataReady;let ke=D(T,rt);st(r.TEXTURE_CUBE_MAP,T);let be;if(Be){W&&Te&&t.texStorage2D(r.TEXTURE_CUBE_MAP,ke,dt,rt.width,rt.height);for(let ge=0;ge<6;ge++){be=Pe[ge].mipmaps;for(let Ge=0;Ge<be.length;Ge++){const ot=be[Ge];T.format!==zn?je!==null?W?we&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ge,0,0,ot.width,ot.height,je,ot.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ge,dt,ot.width,ot.height,0,ot.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):W?we&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ge,0,0,ot.width,ot.height,je,Le,ot.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ge,dt,ot.width,ot.height,0,je,Le,ot.data)}}}else{if(be=T.mipmaps,W&&Te){be.length>0&&ke++;const ge=Gt(Pe[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,ke,dt,ge.width,ge.height)}for(let ge=0;ge<6;ge++)if(Ee){W?we&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,Pe[ge].width,Pe[ge].height,je,Le,Pe[ge].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,dt,Pe[ge].width,Pe[ge].height,0,je,Le,Pe[ge].data);for(let Ge=0;Ge<be.length;Ge++){const It=be[Ge].image[ge].image;W?we&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ge+1,0,0,It.width,It.height,je,Le,It.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ge+1,dt,It.width,It.height,0,je,Le,It.data)}}else{W?we&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,je,Le,Pe[ge]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,dt,je,Le,Pe[ge]);for(let Ge=0;Ge<be.length;Ge++){const ot=be[Ge];W?we&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ge+1,0,0,je,Le,ot.image[ge]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ge+1,dt,je,Le,ot.image[ge])}}}y(T)&&g(r.TEXTURE_CUBE_MAP),ue.__version=Me.version,T.onUpdate&&T.onUpdate(T)}N.__version=T.version}function Ve(N,T,$,le,Me,ue){const Qe=s.convert($.format,$.colorSpace),Ae=s.convert($.type),Xe=I($.internalFormat,Qe,Ae,$.colorSpace),Be=n.get(T),Ee=n.get($);if(Ee.__renderTarget=T,!Be.__hasExternalTextures){const Pe=Math.max(1,T.width>>ue),rt=Math.max(1,T.height>>ue);Me===r.TEXTURE_3D||Me===r.TEXTURE_2D_ARRAY?t.texImage3D(Me,ue,Xe,Pe,rt,T.depth,0,Qe,Ae,null):t.texImage2D(Me,ue,Xe,Pe,rt,0,Qe,Ae,null)}t.bindFramebuffer(r.FRAMEBUFFER,N),me(T)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,le,Me,Ee.__webglTexture,0,Vt(T)):(Me===r.TEXTURE_2D||Me>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&Me<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,le,Me,Ee.__webglTexture,ue),t.bindFramebuffer(r.FRAMEBUFFER,null)}function lt(N,T,$){if(r.bindRenderbuffer(r.RENDERBUFFER,N),T.depthBuffer){const le=T.depthTexture,Me=le&&le.isDepthTexture?le.type:null,ue=E(T.stencilBuffer,Me),Qe=T.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Ae=Vt(T);me(T)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Ae,ue,T.width,T.height):$?r.renderbufferStorageMultisample(r.RENDERBUFFER,Ae,ue,T.width,T.height):r.renderbufferStorage(r.RENDERBUFFER,ue,T.width,T.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,Qe,r.RENDERBUFFER,N)}else{const le=T.textures;for(let Me=0;Me<le.length;Me++){const ue=le[Me],Qe=s.convert(ue.format,ue.colorSpace),Ae=s.convert(ue.type),Xe=I(ue.internalFormat,Qe,Ae,ue.colorSpace),Be=Vt(T);$&&me(T)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,Be,Xe,T.width,T.height):me(T)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Be,Xe,T.width,T.height):r.renderbufferStorage(r.RENDERBUFFER,Xe,T.width,T.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function Je(N,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(r.FRAMEBUFFER,N),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const le=n.get(T.depthTexture);le.__renderTarget=T,(!le.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),oe(T.depthTexture,0);const Me=le.__webglTexture,ue=Vt(T);if(T.depthTexture.format===Us)me(T)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,Me,0,ue):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,Me,0);else if(T.depthTexture.format===Ns)me(T)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,Me,0,ue):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,Me,0);else throw new Error("Unknown depthTexture format")}function bt(N){const T=n.get(N),$=N.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==N.depthTexture){const le=N.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),le){const Me=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,le.removeEventListener("dispose",Me)};le.addEventListener("dispose",Me),T.__depthDisposeCallback=Me}T.__boundDepthTexture=le}if(N.depthTexture&&!T.__autoAllocateDepthBuffer){if($)throw new Error("target.depthTexture not supported in Cube render targets");const le=N.texture.mipmaps;le&&le.length>0?Je(T.__webglFramebuffer[0],N):Je(T.__webglFramebuffer,N)}else if($){T.__webglDepthbuffer=[];for(let le=0;le<6;le++)if(t.bindFramebuffer(r.FRAMEBUFFER,T.__webglFramebuffer[le]),T.__webglDepthbuffer[le]===void 0)T.__webglDepthbuffer[le]=r.createRenderbuffer(),lt(T.__webglDepthbuffer[le],N,!1);else{const Me=N.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ue=T.__webglDepthbuffer[le];r.bindRenderbuffer(r.RENDERBUFFER,ue),r.framebufferRenderbuffer(r.FRAMEBUFFER,Me,r.RENDERBUFFER,ue)}}else{const le=N.texture.mipmaps;if(le&&le.length>0?t.bindFramebuffer(r.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(r.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=r.createRenderbuffer(),lt(T.__webglDepthbuffer,N,!1);else{const Me=N.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ue=T.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,ue),r.framebufferRenderbuffer(r.FRAMEBUFFER,Me,r.RENDERBUFFER,ue)}}t.bindFramebuffer(r.FRAMEBUFFER,null)}function rn(N,T,$){const le=n.get(N);T!==void 0&&Ve(le.__webglFramebuffer,N,N.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),$!==void 0&&bt(N)}function k(N){const T=N.texture,$=n.get(N),le=n.get(T);N.addEventListener("dispose",O);const Me=N.textures,ue=N.isWebGLCubeRenderTarget===!0,Qe=Me.length>1;if(Qe||(le.__webglTexture===void 0&&(le.__webglTexture=r.createTexture()),le.__version=T.version,a.memory.textures++),ue){$.__webglFramebuffer=[];for(let Ae=0;Ae<6;Ae++)if(T.mipmaps&&T.mipmaps.length>0){$.__webglFramebuffer[Ae]=[];for(let Xe=0;Xe<T.mipmaps.length;Xe++)$.__webglFramebuffer[Ae][Xe]=r.createFramebuffer()}else $.__webglFramebuffer[Ae]=r.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){$.__webglFramebuffer=[];for(let Ae=0;Ae<T.mipmaps.length;Ae++)$.__webglFramebuffer[Ae]=r.createFramebuffer()}else $.__webglFramebuffer=r.createFramebuffer();if(Qe)for(let Ae=0,Xe=Me.length;Ae<Xe;Ae++){const Be=n.get(Me[Ae]);Be.__webglTexture===void 0&&(Be.__webglTexture=r.createTexture(),a.memory.textures++)}if(N.samples>0&&me(N)===!1){$.__webglMultisampledFramebuffer=r.createFramebuffer(),$.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let Ae=0;Ae<Me.length;Ae++){const Xe=Me[Ae];$.__webglColorRenderbuffer[Ae]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,$.__webglColorRenderbuffer[Ae]);const Be=s.convert(Xe.format,Xe.colorSpace),Ee=s.convert(Xe.type),Pe=I(Xe.internalFormat,Be,Ee,Xe.colorSpace,N.isXRRenderTarget===!0),rt=Vt(N);r.renderbufferStorageMultisample(r.RENDERBUFFER,rt,Pe,N.width,N.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ae,r.RENDERBUFFER,$.__webglColorRenderbuffer[Ae])}r.bindRenderbuffer(r.RENDERBUFFER,null),N.depthBuffer&&($.__webglDepthRenderbuffer=r.createRenderbuffer(),lt($.__webglDepthRenderbuffer,N,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(ue){t.bindTexture(r.TEXTURE_CUBE_MAP,le.__webglTexture),st(r.TEXTURE_CUBE_MAP,T);for(let Ae=0;Ae<6;Ae++)if(T.mipmaps&&T.mipmaps.length>0)for(let Xe=0;Xe<T.mipmaps.length;Xe++)Ve($.__webglFramebuffer[Ae][Xe],N,T,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Xe);else Ve($.__webglFramebuffer[Ae],N,T,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0);y(T)&&g(r.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Qe){for(let Ae=0,Xe=Me.length;Ae<Xe;Ae++){const Be=Me[Ae],Ee=n.get(Be);let Pe=r.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(Pe=N.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(Pe,Ee.__webglTexture),st(Pe,Be),Ve($.__webglFramebuffer,N,Be,r.COLOR_ATTACHMENT0+Ae,Pe,0),y(Be)&&g(Pe)}t.unbindTexture()}else{let Ae=r.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(Ae=N.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(Ae,le.__webglTexture),st(Ae,T),T.mipmaps&&T.mipmaps.length>0)for(let Xe=0;Xe<T.mipmaps.length;Xe++)Ve($.__webglFramebuffer[Xe],N,T,r.COLOR_ATTACHMENT0,Ae,Xe);else Ve($.__webglFramebuffer,N,T,r.COLOR_ATTACHMENT0,Ae,0);y(T)&&g(Ae),t.unbindTexture()}N.depthBuffer&&bt(N)}function kt(N){const T=N.textures;for(let $=0,le=T.length;$<le;$++){const Me=T[$];if(y(Me)){const ue=C(N),Qe=n.get(Me).__webglTexture;t.bindTexture(ue,Qe),g(ue),t.unbindTexture()}}}const ut=[],nt=[];function We(N){if(N.samples>0){if(me(N)===!1){const T=N.textures,$=N.width,le=N.height;let Me=r.COLOR_BUFFER_BIT;const ue=N.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Qe=n.get(N),Ae=T.length>1;if(Ae)for(let Be=0;Be<T.length;Be++)t.bindFramebuffer(r.FRAMEBUFFER,Qe.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Be,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,Qe.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Be,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,Qe.__webglMultisampledFramebuffer);const Xe=N.texture.mipmaps;Xe&&Xe.length>0?t.bindFramebuffer(r.DRAW_FRAMEBUFFER,Qe.__webglFramebuffer[0]):t.bindFramebuffer(r.DRAW_FRAMEBUFFER,Qe.__webglFramebuffer);for(let Be=0;Be<T.length;Be++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(Me|=r.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(Me|=r.STENCIL_BUFFER_BIT)),Ae){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,Qe.__webglColorRenderbuffer[Be]);const Ee=n.get(T[Be]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,Ee,0)}r.blitFramebuffer(0,0,$,le,0,0,$,le,Me,r.NEAREST),u===!0&&(ut.length=0,nt.length=0,ut.push(r.COLOR_ATTACHMENT0+Be),N.depthBuffer&&N.resolveDepthBuffer===!1&&(ut.push(ue),nt.push(ue),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,nt)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,ut))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),Ae)for(let Be=0;Be<T.length;Be++){t.bindFramebuffer(r.FRAMEBUFFER,Qe.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Be,r.RENDERBUFFER,Qe.__webglColorRenderbuffer[Be]);const Ee=n.get(T[Be]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,Qe.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Be,r.TEXTURE_2D,Ee,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,Qe.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.resolveDepthBuffer===!1&&u){const T=N.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[T])}}}function Vt(N){return Math.min(i.maxSamples,N.samples)}function me(N){const T=n.get(N);return N.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function mt(N){const T=a.render.frame;p.get(N)!==T&&(p.set(N,T),N.update())}function Yt(N,T){const $=N.colorSpace,le=N.format,Me=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||$!==En&&$!==Hi&&(Dt.getTransfer($)===Bt?(le!==zn||Me!==Qn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",$)),T}function Gt(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(h.width=N.naturalWidth||N.width,h.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(h.width=N.displayWidth,h.height=N.displayHeight):(h.width=N.width,h.height=N.height),h}this.allocateTextureUnit=ie,this.resetTextureUnits=Y,this.setTexture2D=oe,this.setTexture2DArray=X,this.setTexture3D=pe,this.setTextureCube=Q,this.rebindTextures=rn,this.setupRenderTarget=k,this.updateRenderTargetMipmap=kt,this.updateMultisampleRenderTarget=We,this.setupDepthRenderbuffer=bt,this.setupFrameBufferTexture=Ve,this.useMultisampledRTT=me}function B0(r,e){function t(n,i=Hi){let s;const a=Dt.getTransfer(i);if(n===Qn)return r.UNSIGNED_BYTE;if(n===xl)return r.UNSIGNED_SHORT_4_4_4_4;if(n===Ml)return r.UNSIGNED_SHORT_5_5_5_1;if(n===$h)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===Zh)return r.UNSIGNED_INT_10F_11F_11F_REV;if(n===qh)return r.BYTE;if(n===Yh)return r.SHORT;if(n===Ds)return r.UNSIGNED_SHORT;if(n===yl)return r.INT;if(n===dr)return r.UNSIGNED_INT;if(n===$n)return r.FLOAT;if(n===Qr)return r.HALF_FLOAT;if(n===Jh)return r.ALPHA;if(n===Qh)return r.RGB;if(n===zn)return r.RGBA;if(n===Us)return r.DEPTH_COMPONENT;if(n===Ns)return r.DEPTH_STENCIL;if(n===Sl)return r.RED;if(n===bl)return r.RED_INTEGER;if(n===ef)return r.RG;if(n===El)return r.RG_INTEGER;if(n===Tl)return r.RGBA_INTEGER;if(n===Oa||n===Ba||n===ka||n===za)if(a===Bt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Oa)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ba)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ka)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===za)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Oa)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ba)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ka)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===za)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ic||n===Dc||n===Lc||n===Uc)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Ic)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Dc)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Lc)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Uc)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Nc||n===Fc||n===Oc)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Nc||n===Fc)return a===Bt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Oc)return a===Bt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Bc||n===kc||n===zc||n===Hc||n===Vc||n===Gc||n===Wc||n===Xc||n===Kc||n===jc||n===qc||n===Yc||n===$c||n===Zc)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Bc)return a===Bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===kc)return a===Bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===zc)return a===Bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Hc)return a===Bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Vc)return a===Bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Gc)return a===Bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Wc)return a===Bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Xc)return a===Bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Kc)return a===Bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===jc)return a===Bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===qc)return a===Bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Yc)return a===Bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===$c)return a===Bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Zc)return a===Bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Jc||n===Qc||n===el)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===Jc)return a===Bt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Qc)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===el)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===tl||n===nl||n===il||n===rl)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===tl)return s.COMPRESSED_RED_RGTC1_EXT;if(n===nl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===il)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===rl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ls?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:t}}const k0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,z0=`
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

}`;class H0{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new gf(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new hi({vertexShader:k0,fragmentShader:z0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new un(new to(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class V0 extends pr{constructor(e,t){super();const n=this;let i=null,s=1,a=null,o="local-floor",u=1,h=null,p=null,d=null,m=null,_=null,S=null;const M=typeof XRWebGLBinding<"u",y=new H0,g={},C=t.getContextAttributes();let I=null,E=null;const D=[],F=[],O=new vt;let z=null;const R=new Mn;R.viewport=new Ut;const A=new Mn;A.viewport=new Ut;const H=[R,A],Y=new $m;let ie=null,re=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(he){let xe=D[he];return xe===void 0&&(xe=new ic,D[he]=xe),xe.getTargetRaySpace()},this.getControllerGrip=function(he){let xe=D[he];return xe===void 0&&(xe=new ic,D[he]=xe),xe.getGripSpace()},this.getHand=function(he){let xe=D[he];return xe===void 0&&(xe=new ic,D[he]=xe),xe.getHandSpace()};function oe(he){const xe=F.indexOf(he.inputSource);if(xe===-1)return;const Ve=D[xe];Ve!==void 0&&(Ve.update(he.inputSource,he.frame,h||a),Ve.dispatchEvent({type:he.type,data:he.inputSource}))}function X(){i.removeEventListener("select",oe),i.removeEventListener("selectstart",oe),i.removeEventListener("selectend",oe),i.removeEventListener("squeeze",oe),i.removeEventListener("squeezestart",oe),i.removeEventListener("squeezeend",oe),i.removeEventListener("end",X),i.removeEventListener("inputsourceschange",pe);for(let he=0;he<D.length;he++){const xe=F[he];xe!==null&&(F[he]=null,D[he].disconnect(xe))}ie=null,re=null,y.reset();for(const he in g)delete g[he];e.setRenderTarget(I),_=null,m=null,d=null,i=null,E=null,ft.stop(),n.isPresenting=!1,e.setPixelRatio(z),e.setSize(O.width,O.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(he){s=he,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(he){o=he,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(he){h=he},this.getBaseLayer=function(){return m!==null?m:_},this.getBinding=function(){return d===null&&M&&(d=new XRWebGLBinding(i,t)),d},this.getFrame=function(){return S},this.getSession=function(){return i},this.setSession=async function(he){if(i=he,i!==null){if(I=e.getRenderTarget(),i.addEventListener("select",oe),i.addEventListener("selectstart",oe),i.addEventListener("selectend",oe),i.addEventListener("squeeze",oe),i.addEventListener("squeezestart",oe),i.addEventListener("squeezeend",oe),i.addEventListener("end",X),i.addEventListener("inputsourceschange",pe),C.xrCompatible!==!0&&await t.makeXRCompatible(),z=e.getPixelRatio(),e.getSize(O),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ve=null,lt=null,Je=null;C.depth&&(Je=C.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ve=C.stencil?Ns:Us,lt=C.stencil?Ls:dr);const bt={colorFormat:t.RGBA8,depthFormat:Je,scaleFactor:s};d=this.getBinding(),m=d.createProjectionLayer(bt),i.updateRenderState({layers:[m]}),e.setPixelRatio(1),e.setSize(m.textureWidth,m.textureHeight,!1),E=new Xi(m.textureWidth,m.textureHeight,{format:zn,type:Qn,depthTexture:new Nl(m.textureWidth,m.textureHeight,lt,void 0,void 0,void 0,void 0,void 0,void 0,Ve),stencilBuffer:C.stencil,colorSpace:e.outputColorSpace,samples:C.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}else{const Ve={antialias:C.antialias,alpha:!0,depth:C.depth,stencil:C.stencil,framebufferScaleFactor:s};_=new XRWebGLLayer(i,t,Ve),i.updateRenderState({baseLayer:_}),e.setPixelRatio(1),e.setSize(_.framebufferWidth,_.framebufferHeight,!1),E=new Xi(_.framebufferWidth,_.framebufferHeight,{format:zn,type:Qn,colorSpace:e.outputColorSpace,stencilBuffer:C.stencil,resolveDepthBuffer:_.ignoreDepthValues===!1,resolveStencilBuffer:_.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(u),h=null,a=await i.requestReferenceSpace(o),ft.setContext(i),ft.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function pe(he){for(let xe=0;xe<he.removed.length;xe++){const Ve=he.removed[xe],lt=F.indexOf(Ve);lt>=0&&(F[lt]=null,D[lt].disconnect(Ve))}for(let xe=0;xe<he.added.length;xe++){const Ve=he.added[xe];let lt=F.indexOf(Ve);if(lt===-1){for(let bt=0;bt<D.length;bt++)if(bt>=F.length){F.push(Ve),lt=bt;break}else if(F[bt]===null){F[bt]=Ve,lt=bt;break}if(lt===-1)break}const Je=D[lt];Je&&Je.connect(Ve)}}const Q=new G,Se=new G;function Re(he,xe,Ve){Q.setFromMatrixPosition(xe.matrixWorld),Se.setFromMatrixPosition(Ve.matrixWorld);const lt=Q.distanceTo(Se),Je=xe.projectionMatrix.elements,bt=Ve.projectionMatrix.elements,rn=Je[14]/(Je[10]-1),k=Je[14]/(Je[10]+1),kt=(Je[9]+1)/Je[5],ut=(Je[9]-1)/Je[5],nt=(Je[8]-1)/Je[0],We=(bt[8]+1)/bt[0],Vt=rn*nt,me=rn*We,mt=lt/(-nt+We),Yt=mt*-nt;if(xe.matrixWorld.decompose(he.position,he.quaternion,he.scale),he.translateX(Yt),he.translateZ(mt),he.matrixWorld.compose(he.position,he.quaternion,he.scale),he.matrixWorldInverse.copy(he.matrixWorld).invert(),Je[10]===-1)he.projectionMatrix.copy(xe.projectionMatrix),he.projectionMatrixInverse.copy(xe.projectionMatrixInverse);else{const Gt=rn+mt,N=k+mt,T=Vt-Yt,$=me+(lt-Yt),le=kt*k/N*Gt,Me=ut*k/N*Gt;he.projectionMatrix.makePerspective(T,$,le,Me,Gt,N),he.projectionMatrixInverse.copy(he.projectionMatrix).invert()}}function ze(he,xe){xe===null?he.matrixWorld.copy(he.matrix):he.matrixWorld.multiplyMatrices(xe.matrixWorld,he.matrix),he.matrixWorldInverse.copy(he.matrixWorld).invert()}this.updateCamera=function(he){if(i===null)return;let xe=he.near,Ve=he.far;y.texture!==null&&(y.depthNear>0&&(xe=y.depthNear),y.depthFar>0&&(Ve=y.depthFar)),Y.near=A.near=R.near=xe,Y.far=A.far=R.far=Ve,(ie!==Y.near||re!==Y.far)&&(i.updateRenderState({depthNear:Y.near,depthFar:Y.far}),ie=Y.near,re=Y.far),Y.layers.mask=he.layers.mask|6,R.layers.mask=Y.layers.mask&3,A.layers.mask=Y.layers.mask&5;const lt=he.parent,Je=Y.cameras;ze(Y,lt);for(let bt=0;bt<Je.length;bt++)ze(Je[bt],lt);Je.length===2?Re(Y,R,A):Y.projectionMatrix.copy(R.projectionMatrix),st(he,Y,lt)};function st(he,xe,Ve){Ve===null?he.matrix.copy(xe.matrixWorld):(he.matrix.copy(Ve.matrixWorld),he.matrix.invert(),he.matrix.multiply(xe.matrixWorld)),he.matrix.decompose(he.position,he.quaternion,he.scale),he.updateMatrixWorld(!0),he.projectionMatrix.copy(xe.projectionMatrix),he.projectionMatrixInverse.copy(xe.projectionMatrixInverse),he.isPerspectiveCamera&&(he.fov=qr*2*Math.atan(1/he.projectionMatrix.elements[5]),he.zoom=1)}this.getCamera=function(){return Y},this.getFoveation=function(){if(!(m===null&&_===null))return u},this.setFoveation=function(he){u=he,m!==null&&(m.fixedFoveation=he),_!==null&&_.fixedFoveation!==void 0&&(_.fixedFoveation=he)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(Y)},this.getCameraTexture=function(he){return g[he]};let _t=null;function Lt(he,xe){if(p=xe.getViewerPose(h||a),S=xe,p!==null){const Ve=p.views;_!==null&&(e.setRenderTargetFramebuffer(E,_.framebuffer),e.setRenderTarget(E));let lt=!1;Ve.length!==Y.cameras.length&&(Y.cameras.length=0,lt=!0);for(let k=0;k<Ve.length;k++){const kt=Ve[k];let ut=null;if(_!==null)ut=_.getViewport(kt);else{const We=d.getViewSubImage(m,kt);ut=We.viewport,k===0&&(e.setRenderTargetTextures(E,We.colorTexture,We.depthStencilTexture),e.setRenderTarget(E))}let nt=H[k];nt===void 0&&(nt=new Mn,nt.layers.enable(k),nt.viewport=new Ut,H[k]=nt),nt.matrix.fromArray(kt.transform.matrix),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.projectionMatrix.fromArray(kt.projectionMatrix),nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert(),nt.viewport.set(ut.x,ut.y,ut.width,ut.height),k===0&&(Y.matrix.copy(nt.matrix),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale)),lt===!0&&Y.cameras.push(nt)}const Je=i.enabledFeatures;if(Je&&Je.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&M){d=n.getBinding();const k=d.getDepthInformation(Ve[0]);k&&k.isValid&&k.texture&&y.init(k,i.renderState)}if(Je&&Je.includes("camera-access")&&M){e.state.unbindTexture(),d=n.getBinding();for(let k=0;k<Ve.length;k++){const kt=Ve[k].camera;if(kt){let ut=g[kt];ut||(ut=new gf,g[kt]=ut);const nt=d.getCameraImage(kt);ut.sourceTexture=nt}}}}for(let Ve=0;Ve<D.length;Ve++){const lt=F[Ve],Je=D[Ve];lt!==null&&Je!==void 0&&Je.update(lt,xe,h||a)}_t&&_t(he,xe),xe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:xe}),S=null}const ft=new Sf;ft.setAnimationLoop(Lt),this.setAnimationLoop=function(he){_t=he},this.dispose=function(){}}}const rr=new ui,G0=new xt;function W0(r,e){function t(y,g){y.matrixAutoUpdate===!0&&y.updateMatrix(),g.value.copy(y.matrix)}function n(y,g){g.color.getRGB(y.fogColor.value,uf(r)),g.isFog?(y.fogNear.value=g.near,y.fogFar.value=g.far):g.isFogExp2&&(y.fogDensity.value=g.density)}function i(y,g,C,I,E){g.isMeshBasicMaterial||g.isMeshLambertMaterial?s(y,g):g.isMeshToonMaterial?(s(y,g),d(y,g)):g.isMeshPhongMaterial?(s(y,g),p(y,g)):g.isMeshStandardMaterial?(s(y,g),m(y,g),g.isMeshPhysicalMaterial&&_(y,g,E)):g.isMeshMatcapMaterial?(s(y,g),S(y,g)):g.isMeshDepthMaterial?s(y,g):g.isMeshDistanceMaterial?(s(y,g),M(y,g)):g.isMeshNormalMaterial?s(y,g):g.isLineBasicMaterial?(a(y,g),g.isLineDashedMaterial&&o(y,g)):g.isPointsMaterial?u(y,g,C,I):g.isSpriteMaterial?h(y,g):g.isShadowMaterial?(y.color.value.copy(g.color),y.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function s(y,g){y.opacity.value=g.opacity,g.color&&y.diffuse.value.copy(g.color),g.emissive&&y.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(y.map.value=g.map,t(g.map,y.mapTransform)),g.alphaMap&&(y.alphaMap.value=g.alphaMap,t(g.alphaMap,y.alphaMapTransform)),g.bumpMap&&(y.bumpMap.value=g.bumpMap,t(g.bumpMap,y.bumpMapTransform),y.bumpScale.value=g.bumpScale,g.side===wn&&(y.bumpScale.value*=-1)),g.normalMap&&(y.normalMap.value=g.normalMap,t(g.normalMap,y.normalMapTransform),y.normalScale.value.copy(g.normalScale),g.side===wn&&y.normalScale.value.negate()),g.displacementMap&&(y.displacementMap.value=g.displacementMap,t(g.displacementMap,y.displacementMapTransform),y.displacementScale.value=g.displacementScale,y.displacementBias.value=g.displacementBias),g.emissiveMap&&(y.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,y.emissiveMapTransform)),g.specularMap&&(y.specularMap.value=g.specularMap,t(g.specularMap,y.specularMapTransform)),g.alphaTest>0&&(y.alphaTest.value=g.alphaTest);const C=e.get(g),I=C.envMap,E=C.envMapRotation;I&&(y.envMap.value=I,rr.copy(E),rr.x*=-1,rr.y*=-1,rr.z*=-1,I.isCubeTexture&&I.isRenderTargetTexture===!1&&(rr.y*=-1,rr.z*=-1),y.envMapRotation.value.setFromMatrix4(G0.makeRotationFromEuler(rr)),y.flipEnvMap.value=I.isCubeTexture&&I.isRenderTargetTexture===!1?-1:1,y.reflectivity.value=g.reflectivity,y.ior.value=g.ior,y.refractionRatio.value=g.refractionRatio),g.lightMap&&(y.lightMap.value=g.lightMap,y.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,y.lightMapTransform)),g.aoMap&&(y.aoMap.value=g.aoMap,y.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,y.aoMapTransform))}function a(y,g){y.diffuse.value.copy(g.color),y.opacity.value=g.opacity,g.map&&(y.map.value=g.map,t(g.map,y.mapTransform))}function o(y,g){y.dashSize.value=g.dashSize,y.totalSize.value=g.dashSize+g.gapSize,y.scale.value=g.scale}function u(y,g,C,I){y.diffuse.value.copy(g.color),y.opacity.value=g.opacity,y.size.value=g.size*C,y.scale.value=I*.5,g.map&&(y.map.value=g.map,t(g.map,y.uvTransform)),g.alphaMap&&(y.alphaMap.value=g.alphaMap,t(g.alphaMap,y.alphaMapTransform)),g.alphaTest>0&&(y.alphaTest.value=g.alphaTest)}function h(y,g){y.diffuse.value.copy(g.color),y.opacity.value=g.opacity,y.rotation.value=g.rotation,g.map&&(y.map.value=g.map,t(g.map,y.mapTransform)),g.alphaMap&&(y.alphaMap.value=g.alphaMap,t(g.alphaMap,y.alphaMapTransform)),g.alphaTest>0&&(y.alphaTest.value=g.alphaTest)}function p(y,g){y.specular.value.copy(g.specular),y.shininess.value=Math.max(g.shininess,1e-4)}function d(y,g){g.gradientMap&&(y.gradientMap.value=g.gradientMap)}function m(y,g){y.metalness.value=g.metalness,g.metalnessMap&&(y.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,y.metalnessMapTransform)),y.roughness.value=g.roughness,g.roughnessMap&&(y.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,y.roughnessMapTransform)),g.envMap&&(y.envMapIntensity.value=g.envMapIntensity)}function _(y,g,C){y.ior.value=g.ior,g.sheen>0&&(y.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),y.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(y.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,y.sheenColorMapTransform)),g.sheenRoughnessMap&&(y.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,y.sheenRoughnessMapTransform))),g.clearcoat>0&&(y.clearcoat.value=g.clearcoat,y.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(y.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,y.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(y.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,y.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(y.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,y.clearcoatNormalMapTransform),y.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===wn&&y.clearcoatNormalScale.value.negate())),g.dispersion>0&&(y.dispersion.value=g.dispersion),g.iridescence>0&&(y.iridescence.value=g.iridescence,y.iridescenceIOR.value=g.iridescenceIOR,y.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],y.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(y.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,y.iridescenceMapTransform)),g.iridescenceThicknessMap&&(y.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,y.iridescenceThicknessMapTransform))),g.transmission>0&&(y.transmission.value=g.transmission,y.transmissionSamplerMap.value=C.texture,y.transmissionSamplerSize.value.set(C.width,C.height),g.transmissionMap&&(y.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,y.transmissionMapTransform)),y.thickness.value=g.thickness,g.thicknessMap&&(y.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,y.thicknessMapTransform)),y.attenuationDistance.value=g.attenuationDistance,y.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(y.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(y.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,y.anisotropyMapTransform))),y.specularIntensity.value=g.specularIntensity,y.specularColor.value.copy(g.specularColor),g.specularColorMap&&(y.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,y.specularColorMapTransform)),g.specularIntensityMap&&(y.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,y.specularIntensityMapTransform))}function S(y,g){g.matcap&&(y.matcap.value=g.matcap)}function M(y,g){const C=e.get(g).light;y.referencePosition.value.setFromMatrixPosition(C.matrixWorld),y.nearDistance.value=C.shadow.camera.near,y.farDistance.value=C.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function X0(r,e,t,n){let i={},s={},a=[];const o=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function u(C,I){const E=I.program;n.uniformBlockBinding(C,E)}function h(C,I){let E=i[C.id];E===void 0&&(S(C),E=p(C),i[C.id]=E,C.addEventListener("dispose",y));const D=I.program;n.updateUBOMapping(C,D);const F=e.render.frame;s[C.id]!==F&&(m(C),s[C.id]=F)}function p(C){const I=d();C.__bindingPointIndex=I;const E=r.createBuffer(),D=C.__size,F=C.usage;return r.bindBuffer(r.UNIFORM_BUFFER,E),r.bufferData(r.UNIFORM_BUFFER,D,F),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,I,E),E}function d(){for(let C=0;C<o;C++)if(a.indexOf(C)===-1)return a.push(C),C;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function m(C){const I=i[C.id],E=C.uniforms,D=C.__cache;r.bindBuffer(r.UNIFORM_BUFFER,I);for(let F=0,O=E.length;F<O;F++){const z=Array.isArray(E[F])?E[F]:[E[F]];for(let R=0,A=z.length;R<A;R++){const H=z[R];if(_(H,F,R,D)===!0){const Y=H.__offset,ie=Array.isArray(H.value)?H.value:[H.value];let re=0;for(let oe=0;oe<ie.length;oe++){const X=ie[oe],pe=M(X);typeof X=="number"||typeof X=="boolean"?(H.__data[0]=X,r.bufferSubData(r.UNIFORM_BUFFER,Y+re,H.__data)):X.isMatrix3?(H.__data[0]=X.elements[0],H.__data[1]=X.elements[1],H.__data[2]=X.elements[2],H.__data[3]=0,H.__data[4]=X.elements[3],H.__data[5]=X.elements[4],H.__data[6]=X.elements[5],H.__data[7]=0,H.__data[8]=X.elements[6],H.__data[9]=X.elements[7],H.__data[10]=X.elements[8],H.__data[11]=0):(X.toArray(H.__data,re),re+=pe.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,Y,H.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function _(C,I,E,D){const F=C.value,O=I+"_"+E;if(D[O]===void 0)return typeof F=="number"||typeof F=="boolean"?D[O]=F:D[O]=F.clone(),!0;{const z=D[O];if(typeof F=="number"||typeof F=="boolean"){if(z!==F)return D[O]=F,!0}else if(z.equals(F)===!1)return z.copy(F),!0}return!1}function S(C){const I=C.uniforms;let E=0;const D=16;for(let O=0,z=I.length;O<z;O++){const R=Array.isArray(I[O])?I[O]:[I[O]];for(let A=0,H=R.length;A<H;A++){const Y=R[A],ie=Array.isArray(Y.value)?Y.value:[Y.value];for(let re=0,oe=ie.length;re<oe;re++){const X=ie[re],pe=M(X),Q=E%D,Se=Q%pe.boundary,Re=Q+Se;E+=Se,Re!==0&&D-Re<pe.storage&&(E+=D-Re),Y.__data=new Float32Array(pe.storage/Float32Array.BYTES_PER_ELEMENT),Y.__offset=E,E+=pe.storage}}}const F=E%D;return F>0&&(E+=D-F),C.__size=E,C.__cache={},this}function M(C){const I={boundary:0,storage:0};return typeof C=="number"||typeof C=="boolean"?(I.boundary=4,I.storage=4):C.isVector2?(I.boundary=8,I.storage=8):C.isVector3||C.isColor?(I.boundary=16,I.storage=12):C.isVector4?(I.boundary=16,I.storage=16):C.isMatrix3?(I.boundary=48,I.storage=48):C.isMatrix4?(I.boundary=64,I.storage=64):C.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",C),I}function y(C){const I=C.target;I.removeEventListener("dispose",y);const E=a.indexOf(I.__bindingPointIndex);a.splice(E,1),r.deleteBuffer(i[I.id]),delete i[I.id],delete s[I.id]}function g(){for(const C in i)r.deleteBuffer(i[C]);a=[],i={},s={}}return{bind:u,update:h,dispose:g}}class K0{constructor(e={}){const{canvas:t=Wp(),context:n=null,depth:i=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:u=!0,preserveDrawingBuffer:h=!1,powerPreference:p="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:m=!1}=e;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=a;const S=new Uint32Array(4),M=new Int32Array(4);let y=null,g=null;const C=[],I=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Wi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const E=this;let D=!1;this._outputColorSpace=ln;let F=0,O=0,z=null,R=-1,A=null;const H=new Ut,Y=new Ut;let ie=null;const re=new pt(0);let oe=0,X=t.width,pe=t.height,Q=1,Se=null,Re=null;const ze=new Ut(0,0,X,pe),st=new Ut(0,0,X,pe);let _t=!1;const Lt=new Ll;let ft=!1,he=!1;const xe=new xt,Ve=new G,lt=new Ut,Je={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let bt=!1;function rn(){return z===null?Q:1}let k=n;function kt(P,j){return t.getContext(P,j)}try{const P={alpha:!0,depth:i,stencil:s,antialias:o,premultipliedAlpha:u,preserveDrawingBuffer:h,powerPreference:p,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${vl}`),t.addEventListener("webglcontextlost",we,!1),t.addEventListener("webglcontextrestored",ke,!1),t.addEventListener("webglcontextcreationerror",be,!1),k===null){const j="webgl2";if(k=kt(j,P),k===null)throw kt(j)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let ut,nt,We,Vt,me,mt,Yt,Gt,N,T,$,le,Me,ue,Qe,Ae,Xe,Be,Ee,Pe,rt,je,Le,dt;function W(){ut=new ny(k),ut.init(),je=new B0(k,ut),nt=new Yv(k,ut,e,je),We=new F0(k,ut),nt.reversedDepthBuffer&&m&&We.buffers.depth.setReversed(!0),Vt=new sy(k),me=new b0,mt=new O0(k,ut,We,me,nt,je,Vt),Yt=new Zv(E),Gt=new ty(E),N=new hg(k),Le=new jv(k,N),T=new iy(k,N,Vt,Le),$=new oy(k,T,N,Vt),Ee=new ay(k,nt,mt),Ae=new $v(me),le=new S0(E,Yt,Gt,ut,nt,Le,Ae),Me=new W0(E,me),ue=new T0,Qe=new I0(ut),Be=new Kv(E,Yt,Gt,We,$,_,u),Xe=new U0(E,$,nt),dt=new X0(k,Vt,nt,We),Pe=new qv(k,ut,Vt),rt=new ry(k,ut,Vt),Vt.programs=le.programs,E.capabilities=nt,E.extensions=ut,E.properties=me,E.renderLists=ue,E.shadowMap=Xe,E.state=We,E.info=Vt}W();const Te=new V0(E,k);this.xr=Te,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){const P=ut.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){const P=ut.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return Q},this.setPixelRatio=function(P){P!==void 0&&(Q=P,this.setSize(X,pe,!1))},this.getSize=function(P){return P.set(X,pe)},this.setSize=function(P,j,te=!0){if(Te.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=P,pe=j,t.width=Math.floor(P*Q),t.height=Math.floor(j*Q),te===!0&&(t.style.width=P+"px",t.style.height=j+"px"),this.setViewport(0,0,P,j)},this.getDrawingBufferSize=function(P){return P.set(X*Q,pe*Q).floor()},this.setDrawingBufferSize=function(P,j,te){X=P,pe=j,Q=te,t.width=Math.floor(P*te),t.height=Math.floor(j*te),this.setViewport(0,0,P,j)},this.getCurrentViewport=function(P){return P.copy(H)},this.getViewport=function(P){return P.copy(ze)},this.setViewport=function(P,j,te,ee){P.isVector4?ze.set(P.x,P.y,P.z,P.w):ze.set(P,j,te,ee),We.viewport(H.copy(ze).multiplyScalar(Q).round())},this.getScissor=function(P){return P.copy(st)},this.setScissor=function(P,j,te,ee){P.isVector4?st.set(P.x,P.y,P.z,P.w):st.set(P,j,te,ee),We.scissor(Y.copy(st).multiplyScalar(Q).round())},this.getScissorTest=function(){return _t},this.setScissorTest=function(P){We.setScissorTest(_t=P)},this.setOpaqueSort=function(P){Se=P},this.setTransparentSort=function(P){Re=P},this.getClearColor=function(P){return P.copy(Be.getClearColor())},this.setClearColor=function(){Be.setClearColor(...arguments)},this.getClearAlpha=function(){return Be.getClearAlpha()},this.setClearAlpha=function(){Be.setClearAlpha(...arguments)},this.clear=function(P=!0,j=!0,te=!0){let ee=0;if(P){let V=!1;if(z!==null){const ve=z.texture.format;V=ve===Tl||ve===El||ve===bl}if(V){const ve=z.texture.type,Fe=ve===Qn||ve===dr||ve===Ds||ve===Ls||ve===xl||ve===Ml,He=Be.getClearColor(),Oe=Be.getClearAlpha(),it=He.r,at=He.g,Ke=He.b;Fe?(S[0]=it,S[1]=at,S[2]=Ke,S[3]=Oe,k.clearBufferuiv(k.COLOR,0,S)):(M[0]=it,M[1]=at,M[2]=Ke,M[3]=Oe,k.clearBufferiv(k.COLOR,0,M))}else ee|=k.COLOR_BUFFER_BIT}j&&(ee|=k.DEPTH_BUFFER_BIT),te&&(ee|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k.clear(ee)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",we,!1),t.removeEventListener("webglcontextrestored",ke,!1),t.removeEventListener("webglcontextcreationerror",be,!1),Be.dispose(),ue.dispose(),Qe.dispose(),me.dispose(),Yt.dispose(),Gt.dispose(),$.dispose(),Le.dispose(),dt.dispose(),le.dispose(),Te.dispose(),Te.removeEventListener("sessionstart",$t),Te.removeEventListener("sessionend",qe),Cn.stop()};function we(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),D=!0}function ke(){console.log("THREE.WebGLRenderer: Context Restored."),D=!1;const P=Vt.autoReset,j=Xe.enabled,te=Xe.autoUpdate,ee=Xe.needsUpdate,V=Xe.type;W(),Vt.autoReset=P,Xe.enabled=j,Xe.autoUpdate=te,Xe.needsUpdate=ee,Xe.type=V}function be(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function ge(P){const j=P.target;j.removeEventListener("dispose",ge),Ge(j)}function Ge(P){ot(P),me.remove(P)}function ot(P){const j=me.get(P).programs;j!==void 0&&(j.forEach(function(te){le.releaseProgram(te)}),P.isShaderMaterial&&le.releaseShaderCache(P))}this.renderBufferDirect=function(P,j,te,ee,V,ve){j===null&&(j=Je);const Fe=V.isMesh&&V.matrixWorld.determinant()<0,He=as(P,j,te,ee,V);We.setMaterial(ee,Fe);let Oe=te.index,it=1;if(ee.wireframe===!0){if(Oe=T.getWireframeAttribute(te),Oe===void 0)return;it=2}const at=te.drawRange,Ke=te.attributes.position;let gt=at.start*it,Et=(at.start+at.count)*it;ve!==null&&(gt=Math.max(gt,ve.start*it),Et=Math.min(Et,(ve.start+ve.count)*it)),Oe!==null?(gt=Math.max(gt,0),Et=Math.min(Et,Oe.count)):Ke!=null&&(gt=Math.max(gt,0),Et=Math.min(Et,Ke.count));const zt=Et-gt;if(zt<0||zt===1/0)return;Le.setup(V,ee,He,te,Oe);let Ht,Ft=Pe;if(Oe!==null&&(Ht=N.get(Oe),Ft=rt,Ft.setIndex(Ht)),V.isMesh)ee.wireframe===!0?(We.setLineWidth(ee.wireframeLinewidth*rn()),Ft.setMode(k.LINES)):Ft.setMode(k.TRIANGLES);else if(V.isLine){let Ye=ee.linewidth;Ye===void 0&&(Ye=1),We.setLineWidth(Ye*rn()),V.isLineSegments?Ft.setMode(k.LINES):V.isLineLoop?Ft.setMode(k.LINE_LOOP):Ft.setMode(k.LINE_STRIP)}else V.isPoints?Ft.setMode(k.POINTS):V.isSprite&&Ft.setMode(k.TRIANGLES);if(V.isBatchedMesh)if(V._multiDrawInstances!==null)ks("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ft.renderMultiDrawInstances(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount,V._multiDrawInstances);else if(ut.get("WEBGL_multi_draw"))Ft.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{const Ye=V._multiDrawStarts,Wt=V._multiDrawCounts,Mt=V._multiDrawCount,hn=Oe?N.get(Oe).bytesPerElement:1,ii=me.get(ee).currentProgram.getUniforms();for(let Ct=0;Ct<Mt;Ct++)ii.setValue(k,"_gl_DrawID",Ct),Ft.render(Ye[Ct]/hn,Wt[Ct])}else if(V.isInstancedMesh)Ft.renderInstances(gt,zt,V.count);else if(te.isInstancedBufferGeometry){const Ye=te._maxInstanceCount!==void 0?te._maxInstanceCount:1/0,Wt=Math.min(te.instanceCount,Ye);Ft.renderInstances(gt,zt,Wt)}else Ft.render(gt,zt)};function It(P,j,te){P.transparent===!0&&P.side===kn&&P.forceSinglePass===!1?(P.side=wn,P.needsUpdate=!0,ji(P,j,te),P.side=Ti,P.needsUpdate=!0,ji(P,j,te),P.side=kn):ji(P,j,te)}this.compile=function(P,j,te=null){te===null&&(te=P),g=Qe.get(te),g.init(j),I.push(g),te.traverseVisible(function(V){V.isLight&&V.layers.test(j.layers)&&(g.pushLight(V),V.castShadow&&g.pushShadow(V))}),P!==te&&P.traverseVisible(function(V){V.isLight&&V.layers.test(j.layers)&&(g.pushLight(V),V.castShadow&&g.pushShadow(V))}),g.setupLights();const ee=new Set;return P.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;const ve=V.material;if(ve)if(Array.isArray(ve))for(let Fe=0;Fe<ve.length;Fe++){const He=ve[Fe];It(He,te,V),ee.add(He)}else It(ve,te,V),ee.add(ve)}),g=I.pop(),ee},this.compileAsync=function(P,j,te=null){const ee=this.compile(P,j,te);return new Promise(V=>{function ve(){if(ee.forEach(function(Fe){me.get(Fe).currentProgram.isReady()&&ee.delete(Fe)}),ee.size===0){V(P);return}setTimeout(ve,10)}ut.get("KHR_parallel_shader_compile")!==null?ve():setTimeout(ve,10)})};let Rt=null;function Rn(P){Rt&&Rt(P)}function $t(){Cn.stop()}function qe(){Cn.start()}const Cn=new Sf;Cn.setAnimationLoop(Rn),typeof self<"u"&&Cn.setContext(self),this.setAnimationLoop=function(P){Rt=P,Te.setAnimationLoop(P),P===null?Cn.stop():Cn.start()},Te.addEventListener("sessionstart",$t),Te.addEventListener("sessionend",qe),this.render=function(P,j){if(j!==void 0&&j.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),j.parent===null&&j.matrixWorldAutoUpdate===!0&&j.updateMatrixWorld(),Te.enabled===!0&&Te.isPresenting===!0&&(Te.cameraAutoUpdate===!0&&Te.updateCamera(j),j=Te.getCamera()),P.isScene===!0&&P.onBeforeRender(E,P,j,z),g=Qe.get(P,I.length),g.init(j),I.push(g),xe.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),Lt.setFromProjectionMatrix(xe,oi,j.reversedDepth),he=this.localClippingEnabled,ft=Ae.init(this.clippingPlanes,he),y=ue.get(P,C.length),y.init(),C.push(y),Te.enabled===!0&&Te.isPresenting===!0){const ve=E.xr.getDepthSensingMesh();ve!==null&&Hn(ve,j,-1/0,E.sortObjects)}Hn(P,j,0,E.sortObjects),y.finish(),E.sortObjects===!0&&y.sort(Se,Re),bt=Te.enabled===!1||Te.isPresenting===!1||Te.hasDepthSensing()===!1,bt&&Be.addToRenderList(y,P),this.info.render.frame++,ft===!0&&Ae.beginShadows();const te=g.state.shadowsArray;Xe.render(te,P,j),ft===!0&&Ae.endShadows(),this.info.autoReset===!0&&this.info.reset();const ee=y.opaque,V=y.transmissive;if(g.setupLights(),j.isArrayCamera){const ve=j.cameras;if(V.length>0)for(let Fe=0,He=ve.length;Fe<He;Fe++){const Oe=ve[Fe];Ie(ee,V,P,Oe)}bt&&Be.render(P);for(let Fe=0,He=ve.length;Fe<He;Fe++){const Oe=ve[Fe];Ki(y,P,Oe,Oe.viewport)}}else V.length>0&&Ie(ee,V,P,j),bt&&Be.render(P),Ki(y,P,j);z!==null&&O===0&&(mt.updateMultisampleRenderTarget(z),mt.updateRenderTargetMipmap(z)),P.isScene===!0&&P.onAfterRender(E,P,j),Le.resetDefaultState(),R=-1,A=null,I.pop(),I.length>0?(g=I[I.length-1],ft===!0&&Ae.setGlobalState(E.clippingPlanes,g.state.camera)):g=null,C.pop(),C.length>0?y=C[C.length-1]:y=null};function Hn(P,j,te,ee){if(P.visible===!1)return;if(P.layers.test(j.layers)){if(P.isGroup)te=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(j);else if(P.isLight)g.pushLight(P),P.castShadow&&g.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||Lt.intersectsSprite(P)){ee&&lt.setFromMatrixPosition(P.matrixWorld).applyMatrix4(xe);const Fe=$.update(P),He=P.material;He.visible&&y.push(P,Fe,He,te,lt.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||Lt.intersectsObject(P))){const Fe=$.update(P),He=P.material;if(ee&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),lt.copy(P.boundingSphere.center)):(Fe.boundingSphere===null&&Fe.computeBoundingSphere(),lt.copy(Fe.boundingSphere.center)),lt.applyMatrix4(P.matrixWorld).applyMatrix4(xe)),Array.isArray(He)){const Oe=Fe.groups;for(let it=0,at=Oe.length;it<at;it++){const Ke=Oe[it],gt=He[Ke.materialIndex];gt&&gt.visible&&y.push(P,Fe,gt,te,lt.z,Ke)}}else He.visible&&y.push(P,Fe,He,te,lt.z,null)}}const ve=P.children;for(let Fe=0,He=ve.length;Fe<He;Fe++)Hn(ve[Fe],j,te,ee)}function Ki(P,j,te,ee){const V=P.opaque,ve=P.transmissive,Fe=P.transparent;g.setupLightsView(te),ft===!0&&Ae.setGlobalState(E.clippingPlanes,te),ee&&We.viewport(H.copy(ee)),V.length>0&&wi(V,j,te),ve.length>0&&wi(ve,j,te),Fe.length>0&&wi(Fe,j,te),We.buffers.depth.setTest(!0),We.buffers.depth.setMask(!0),We.buffers.color.setMask(!0),We.setPolygonOffset(!1)}function Ie(P,j,te,ee){if((te.isScene===!0?te.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[ee.id]===void 0&&(g.state.transmissionRenderTarget[ee.id]=new Xi(1,1,{generateMipmaps:!0,type:ut.has("EXT_color_buffer_half_float")||ut.has("EXT_color_buffer_float")?Qr:Qn,minFilter:ai,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Dt.workingColorSpace}));const ve=g.state.transmissionRenderTarget[ee.id],Fe=ee.viewport||H;ve.setSize(Fe.z*E.transmissionResolutionScale,Fe.w*E.transmissionResolutionScale);const He=E.getRenderTarget(),Oe=E.getActiveCubeFace(),it=E.getActiveMipmapLevel();E.setRenderTarget(ve),E.getClearColor(re),oe=E.getClearAlpha(),oe<1&&E.setClearColor(16777215,.5),E.clear(),bt&&Be.render(te);const at=E.toneMapping;E.toneMapping=Wi;const Ke=ee.viewport;if(ee.viewport!==void 0&&(ee.viewport=void 0),g.setupLightsView(ee),ft===!0&&Ae.setGlobalState(E.clippingPlanes,ee),wi(P,te,ee),mt.updateMultisampleRenderTarget(ve),mt.updateRenderTargetMipmap(ve),ut.has("WEBGL_multisampled_render_to_texture")===!1){let gt=!1;for(let Et=0,zt=j.length;Et<zt;Et++){const Ht=j[Et],Ft=Ht.object,Ye=Ht.geometry,Wt=Ht.material,Mt=Ht.group;if(Wt.side===kn&&Ft.layers.test(ee.layers)){const hn=Wt.side;Wt.side=wn,Wt.needsUpdate=!0,rs(Ft,te,ee,Ye,Wt,Mt),Wt.side=hn,Wt.needsUpdate=!0,gt=!0}}gt===!0&&(mt.updateMultisampleRenderTarget(ve),mt.updateRenderTargetMipmap(ve))}E.setRenderTarget(He,Oe,it),E.setClearColor(re,oe),Ke!==void 0&&(ee.viewport=Ke),E.toneMapping=at}function wi(P,j,te){const ee=j.isScene===!0?j.overrideMaterial:null;for(let V=0,ve=P.length;V<ve;V++){const Fe=P[V],He=Fe.object,Oe=Fe.geometry,it=Fe.group;let at=Fe.material;at.allowOverride===!0&&ee!==null&&(at=ee),He.layers.test(te.layers)&&rs(He,j,te,Oe,at,it)}}function rs(P,j,te,ee,V,ve){P.onBeforeRender(E,j,te,ee,V,ve),P.modelViewMatrix.multiplyMatrices(te.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),V.onBeforeRender(E,j,te,ee,P,ve),V.transparent===!0&&V.side===kn&&V.forceSinglePass===!1?(V.side=wn,V.needsUpdate=!0,E.renderBufferDirect(te,j,ee,V,P,ve),V.side=Ti,V.needsUpdate=!0,E.renderBufferDirect(te,j,ee,V,P,ve),V.side=kn):E.renderBufferDirect(te,j,ee,V,P,ve),P.onAfterRender(E,j,te,ee,V,ve)}function ji(P,j,te){j.isScene!==!0&&(j=Je);const ee=me.get(P),V=g.state.lights,ve=g.state.shadowsArray,Fe=V.state.version,He=le.getParameters(P,V.state,ve,j,te),Oe=le.getProgramCacheKey(He);let it=ee.programs;ee.environment=P.isMeshStandardMaterial?j.environment:null,ee.fog=j.fog,ee.envMap=(P.isMeshStandardMaterial?Gt:Yt).get(P.envMap||ee.environment),ee.envMapRotation=ee.environment!==null&&P.envMap===null?j.environmentRotation:P.envMapRotation,it===void 0&&(P.addEventListener("dispose",ge),it=new Map,ee.programs=it);let at=it.get(Oe);if(at!==void 0){if(ee.currentProgram===at&&ee.lightsStateVersion===Fe)return ss(P,He),at}else He.uniforms=le.getUniforms(P),P.onBeforeCompile(He,E),at=le.acquireProgram(He,Oe),it.set(Oe,at),ee.uniforms=He.uniforms;const Ke=ee.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(Ke.clippingPlanes=Ae.uniform),ss(P,He),ee.needsLights=co(P),ee.lightsStateVersion=Fe,ee.needsLights&&(Ke.ambientLightColor.value=V.state.ambient,Ke.lightProbe.value=V.state.probe,Ke.directionalLights.value=V.state.directional,Ke.directionalLightShadows.value=V.state.directionalShadow,Ke.spotLights.value=V.state.spot,Ke.spotLightShadows.value=V.state.spotShadow,Ke.rectAreaLights.value=V.state.rectArea,Ke.ltc_1.value=V.state.rectAreaLTC1,Ke.ltc_2.value=V.state.rectAreaLTC2,Ke.pointLights.value=V.state.point,Ke.pointLightShadows.value=V.state.pointShadow,Ke.hemisphereLights.value=V.state.hemi,Ke.directionalShadowMap.value=V.state.directionalShadowMap,Ke.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Ke.spotShadowMap.value=V.state.spotShadowMap,Ke.spotLightMatrix.value=V.state.spotLightMatrix,Ke.spotLightMap.value=V.state.spotLightMap,Ke.pointShadowMap.value=V.state.pointShadowMap,Ke.pointShadowMatrix.value=V.state.pointShadowMatrix),ee.currentProgram=at,ee.uniformsList=null,at}function gr(P){if(P.uniformsList===null){const j=P.currentProgram.getUniforms();P.uniformsList=Ha.seqWithValue(j.seq,P.uniforms)}return P.uniformsList}function ss(P,j){const te=me.get(P);te.outputColorSpace=j.outputColorSpace,te.batching=j.batching,te.batchingColor=j.batchingColor,te.instancing=j.instancing,te.instancingColor=j.instancingColor,te.instancingMorph=j.instancingMorph,te.skinning=j.skinning,te.morphTargets=j.morphTargets,te.morphNormals=j.morphNormals,te.morphColors=j.morphColors,te.morphTargetsCount=j.morphTargetsCount,te.numClippingPlanes=j.numClippingPlanes,te.numIntersection=j.numClipIntersection,te.vertexAlphas=j.vertexAlphas,te.vertexTangents=j.vertexTangents,te.toneMapping=j.toneMapping}function as(P,j,te,ee,V){j.isScene!==!0&&(j=Je),mt.resetTextureUnits();const ve=j.fog,Fe=ee.isMeshStandardMaterial?j.environment:null,He=z===null?E.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:En,Oe=(ee.isMeshStandardMaterial?Gt:Yt).get(ee.envMap||Fe),it=ee.vertexColors===!0&&!!te.attributes.color&&te.attributes.color.itemSize===4,at=!!te.attributes.tangent&&(!!ee.normalMap||ee.anisotropy>0),Ke=!!te.morphAttributes.position,gt=!!te.morphAttributes.normal,Et=!!te.morphAttributes.color;let zt=Wi;ee.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(zt=E.toneMapping);const Ht=te.morphAttributes.position||te.morphAttributes.normal||te.morphAttributes.color,Ft=Ht!==void 0?Ht.length:0,Ye=me.get(ee),Wt=g.state.lights;if(ft===!0&&(he===!0||P!==A)){const jt=P===A&&ee.id===R;Ae.setState(ee,P,jt)}let Mt=!1;ee.version===Ye.__version?(Ye.needsLights&&Ye.lightsStateVersion!==Wt.state.version||Ye.outputColorSpace!==He||V.isBatchedMesh&&Ye.batching===!1||!V.isBatchedMesh&&Ye.batching===!0||V.isBatchedMesh&&Ye.batchingColor===!0&&V.colorTexture===null||V.isBatchedMesh&&Ye.batchingColor===!1&&V.colorTexture!==null||V.isInstancedMesh&&Ye.instancing===!1||!V.isInstancedMesh&&Ye.instancing===!0||V.isSkinnedMesh&&Ye.skinning===!1||!V.isSkinnedMesh&&Ye.skinning===!0||V.isInstancedMesh&&Ye.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Ye.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Ye.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Ye.instancingMorph===!1&&V.morphTexture!==null||Ye.envMap!==Oe||ee.fog===!0&&Ye.fog!==ve||Ye.numClippingPlanes!==void 0&&(Ye.numClippingPlanes!==Ae.numPlanes||Ye.numIntersection!==Ae.numIntersection)||Ye.vertexAlphas!==it||Ye.vertexTangents!==at||Ye.morphTargets!==Ke||Ye.morphNormals!==gt||Ye.morphColors!==Et||Ye.toneMapping!==zt||Ye.morphTargetsCount!==Ft)&&(Mt=!0):(Mt=!0,Ye.__version=ee.version);let hn=Ye.currentProgram;Mt===!0&&(hn=ji(ee,j,V));let ii=!1,Ct=!1,di=!1;const Xt=hn.getUniforms(),Zt=Ye.uniforms;if(We.useProgram(hn.program)&&(ii=!0,Ct=!0,di=!0),ee.id!==R&&(R=ee.id,Ct=!0),ii||A!==P){We.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),Xt.setValue(k,"projectionMatrix",P.projectionMatrix),Xt.setValue(k,"viewMatrix",P.matrixWorldInverse);const on=Xt.map.cameraPosition;on!==void 0&&on.setValue(k,Ve.setFromMatrixPosition(P.matrixWorld)),nt.logarithmicDepthBuffer&&Xt.setValue(k,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(ee.isMeshPhongMaterial||ee.isMeshToonMaterial||ee.isMeshLambertMaterial||ee.isMeshBasicMaterial||ee.isMeshStandardMaterial||ee.isShaderMaterial)&&Xt.setValue(k,"isOrthographic",P.isOrthographicCamera===!0),A!==P&&(A=P,Ct=!0,di=!0)}if(V.isSkinnedMesh){Xt.setOptional(k,V,"bindMatrix"),Xt.setOptional(k,V,"bindMatrixInverse");const jt=V.skeleton;jt&&(jt.boneTexture===null&&jt.computeBoneTexture(),Xt.setValue(k,"boneTexture",jt.boneTexture,mt))}V.isBatchedMesh&&(Xt.setOptional(k,V,"batchingTexture"),Xt.setValue(k,"batchingTexture",V._matricesTexture,mt),Xt.setOptional(k,V,"batchingIdTexture"),Xt.setValue(k,"batchingIdTexture",V._indirectTexture,mt),Xt.setOptional(k,V,"batchingColorTexture"),V._colorsTexture!==null&&Xt.setValue(k,"batchingColorTexture",V._colorsTexture,mt));const fn=te.morphAttributes;if((fn.position!==void 0||fn.normal!==void 0||fn.color!==void 0)&&Ee.update(V,te,hn),(Ct||Ye.receiveShadow!==V.receiveShadow)&&(Ye.receiveShadow=V.receiveShadow,Xt.setValue(k,"receiveShadow",V.receiveShadow)),ee.isMeshGouraudMaterial&&ee.envMap!==null&&(Zt.envMap.value=Oe,Zt.flipEnvMap.value=Oe.isCubeTexture&&Oe.isRenderTargetTexture===!1?-1:1),ee.isMeshStandardMaterial&&ee.envMap===null&&j.environment!==null&&(Zt.envMapIntensity.value=j.environmentIntensity),Ct&&(Xt.setValue(k,"toneMappingExposure",E.toneMappingExposure),Ye.needsLights&&oo(Zt,di),ve&&ee.fog===!0&&Me.refreshFogUniforms(Zt,ve),Me.refreshMaterialUniforms(Zt,ee,Q,pe,g.state.transmissionRenderTarget[P.id]),Ha.upload(k,gr(Ye),Zt,mt)),ee.isShaderMaterial&&ee.uniformsNeedUpdate===!0&&(Ha.upload(k,gr(Ye),Zt,mt),ee.uniformsNeedUpdate=!1),ee.isSpriteMaterial&&Xt.setValue(k,"center",V.center),Xt.setValue(k,"modelViewMatrix",V.modelViewMatrix),Xt.setValue(k,"normalMatrix",V.normalMatrix),Xt.setValue(k,"modelMatrix",V.matrixWorld),ee.isShaderMaterial||ee.isRawShaderMaterial){const jt=ee.uniformsGroups;for(let on=0,_r=jt.length;on<_r;on++){const Ln=jt[on];dt.update(Ln,hn),dt.bind(Ln,hn)}}return hn}function oo(P,j){P.ambientLightColor.needsUpdate=j,P.lightProbe.needsUpdate=j,P.directionalLights.needsUpdate=j,P.directionalLightShadows.needsUpdate=j,P.pointLights.needsUpdate=j,P.pointLightShadows.needsUpdate=j,P.spotLights.needsUpdate=j,P.spotLightShadows.needsUpdate=j,P.rectAreaLights.needsUpdate=j,P.hemisphereLights.needsUpdate=j}function co(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return F},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(P,j,te){const ee=me.get(P);ee.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,ee.__autoAllocateDepthBuffer===!1&&(ee.__useRenderToTexture=!1),me.get(P.texture).__webglTexture=j,me.get(P.depthTexture).__webglTexture=ee.__autoAllocateDepthBuffer?void 0:te,ee.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,j){const te=me.get(P);te.__webglFramebuffer=j,te.__useDefaultFramebuffer=j===void 0};const Ai=k.createFramebuffer();this.setRenderTarget=function(P,j=0,te=0){z=P,F=j,O=te;let ee=!0,V=null,ve=!1,Fe=!1;if(P){const Oe=me.get(P);if(Oe.__useDefaultFramebuffer!==void 0)We.bindFramebuffer(k.FRAMEBUFFER,null),ee=!1;else if(Oe.__webglFramebuffer===void 0)mt.setupRenderTarget(P);else if(Oe.__hasExternalTextures)mt.rebindTextures(P,me.get(P.texture).__webglTexture,me.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){const Ke=P.depthTexture;if(Oe.__boundDepthTexture!==Ke){if(Ke!==null&&me.has(Ke)&&(P.width!==Ke.image.width||P.height!==Ke.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");mt.setupDepthRenderbuffer(P)}}const it=P.texture;(it.isData3DTexture||it.isDataArrayTexture||it.isCompressedArrayTexture)&&(Fe=!0);const at=me.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(at[j])?V=at[j][te]:V=at[j],ve=!0):P.samples>0&&mt.useMultisampledRTT(P)===!1?V=me.get(P).__webglMultisampledFramebuffer:Array.isArray(at)?V=at[te]:V=at,H.copy(P.viewport),Y.copy(P.scissor),ie=P.scissorTest}else H.copy(ze).multiplyScalar(Q).floor(),Y.copy(st).multiplyScalar(Q).floor(),ie=_t;if(te!==0&&(V=Ai),We.bindFramebuffer(k.FRAMEBUFFER,V)&&ee&&We.drawBuffers(P,V),We.viewport(H),We.scissor(Y),We.setScissorTest(ie),ve){const Oe=me.get(P.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+j,Oe.__webglTexture,te)}else if(Fe){const Oe=j;for(let it=0;it<P.textures.length;it++){const at=me.get(P.textures[it]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+it,at.__webglTexture,te,Oe)}}else if(P!==null&&te!==0){const Oe=me.get(P.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Oe.__webglTexture,te)}R=-1},this.readRenderTargetPixels=function(P,j,te,ee,V,ve,Fe,He=0){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Oe=me.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Fe!==void 0&&(Oe=Oe[Fe]),Oe){We.bindFramebuffer(k.FRAMEBUFFER,Oe);try{const it=P.textures[He],at=it.format,Ke=it.type;if(!nt.textureFormatReadable(at)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!nt.textureTypeReadable(Ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}j>=0&&j<=P.width-ee&&te>=0&&te<=P.height-V&&(P.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+He),k.readPixels(j,te,ee,V,je.convert(at),je.convert(Ke),ve))}finally{const it=z!==null?me.get(z).__webglFramebuffer:null;We.bindFramebuffer(k.FRAMEBUFFER,it)}}},this.readRenderTargetPixelsAsync=async function(P,j,te,ee,V,ve,Fe,He=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Oe=me.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Fe!==void 0&&(Oe=Oe[Fe]),Oe)if(j>=0&&j<=P.width-ee&&te>=0&&te<=P.height-V){We.bindFramebuffer(k.FRAMEBUFFER,Oe);const it=P.textures[He],at=it.format,Ke=it.type;if(!nt.textureFormatReadable(at))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!nt.textureTypeReadable(Ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const gt=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,gt),k.bufferData(k.PIXEL_PACK_BUFFER,ve.byteLength,k.STREAM_READ),P.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+He),k.readPixels(j,te,ee,V,je.convert(at),je.convert(Ke),0);const Et=z!==null?me.get(z).__webglFramebuffer:null;We.bindFramebuffer(k.FRAMEBUFFER,Et);const zt=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await Xp(k,zt,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,gt),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,ve),k.deleteBuffer(gt),k.deleteSync(zt),ve}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,j=null,te=0){const ee=Math.pow(2,-te),V=Math.floor(P.image.width*ee),ve=Math.floor(P.image.height*ee),Fe=j!==null?j.x:0,He=j!==null?j.y:0;mt.setTexture2D(P,0),k.copyTexSubImage2D(k.TEXTURE_2D,te,0,0,Fe,He,V,ve),We.unbindTexture()};const Ri=k.createFramebuffer(),os=k.createFramebuffer();this.copyTextureToTexture=function(P,j,te=null,ee=null,V=0,ve=null){ve===null&&(V!==0?(ks("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ve=V,V=0):ve=0);let Fe,He,Oe,it,at,Ke,gt,Et,zt;const Ht=P.isCompressedTexture?P.mipmaps[ve]:P.image;if(te!==null)Fe=te.max.x-te.min.x,He=te.max.y-te.min.y,Oe=te.isBox3?te.max.z-te.min.z:1,it=te.min.x,at=te.min.y,Ke=te.isBox3?te.min.z:0;else{const fn=Math.pow(2,-V);Fe=Math.floor(Ht.width*fn),He=Math.floor(Ht.height*fn),P.isDataArrayTexture?Oe=Ht.depth:P.isData3DTexture?Oe=Math.floor(Ht.depth*fn):Oe=1,it=0,at=0,Ke=0}ee!==null?(gt=ee.x,Et=ee.y,zt=ee.z):(gt=0,Et=0,zt=0);const Ft=je.convert(j.format),Ye=je.convert(j.type);let Wt;j.isData3DTexture?(mt.setTexture3D(j,0),Wt=k.TEXTURE_3D):j.isDataArrayTexture||j.isCompressedArrayTexture?(mt.setTexture2DArray(j,0),Wt=k.TEXTURE_2D_ARRAY):(mt.setTexture2D(j,0),Wt=k.TEXTURE_2D),k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,j.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,j.unpackAlignment);const Mt=k.getParameter(k.UNPACK_ROW_LENGTH),hn=k.getParameter(k.UNPACK_IMAGE_HEIGHT),ii=k.getParameter(k.UNPACK_SKIP_PIXELS),Ct=k.getParameter(k.UNPACK_SKIP_ROWS),di=k.getParameter(k.UNPACK_SKIP_IMAGES);k.pixelStorei(k.UNPACK_ROW_LENGTH,Ht.width),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Ht.height),k.pixelStorei(k.UNPACK_SKIP_PIXELS,it),k.pixelStorei(k.UNPACK_SKIP_ROWS,at),k.pixelStorei(k.UNPACK_SKIP_IMAGES,Ke);const Xt=P.isDataArrayTexture||P.isData3DTexture,Zt=j.isDataArrayTexture||j.isData3DTexture;if(P.isDepthTexture){const fn=me.get(P),jt=me.get(j),on=me.get(fn.__renderTarget),_r=me.get(jt.__renderTarget);We.bindFramebuffer(k.READ_FRAMEBUFFER,on.__webglFramebuffer),We.bindFramebuffer(k.DRAW_FRAMEBUFFER,_r.__webglFramebuffer);for(let Ln=0;Ln<Oe;Ln++)Xt&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,me.get(P).__webglTexture,V,Ke+Ln),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,me.get(j).__webglTexture,ve,zt+Ln)),k.blitFramebuffer(it,at,Fe,He,gt,Et,Fe,He,k.DEPTH_BUFFER_BIT,k.NEAREST);We.bindFramebuffer(k.READ_FRAMEBUFFER,null),We.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(V!==0||P.isRenderTargetTexture||me.has(P)){const fn=me.get(P),jt=me.get(j);We.bindFramebuffer(k.READ_FRAMEBUFFER,Ri),We.bindFramebuffer(k.DRAW_FRAMEBUFFER,os);for(let on=0;on<Oe;on++)Xt?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,fn.__webglTexture,V,Ke+on):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,fn.__webglTexture,V),Zt?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,jt.__webglTexture,ve,zt+on):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,jt.__webglTexture,ve),V!==0?k.blitFramebuffer(it,at,Fe,He,gt,Et,Fe,He,k.COLOR_BUFFER_BIT,k.NEAREST):Zt?k.copyTexSubImage3D(Wt,ve,gt,Et,zt+on,it,at,Fe,He):k.copyTexSubImage2D(Wt,ve,gt,Et,it,at,Fe,He);We.bindFramebuffer(k.READ_FRAMEBUFFER,null),We.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else Zt?P.isDataTexture||P.isData3DTexture?k.texSubImage3D(Wt,ve,gt,Et,zt,Fe,He,Oe,Ft,Ye,Ht.data):j.isCompressedArrayTexture?k.compressedTexSubImage3D(Wt,ve,gt,Et,zt,Fe,He,Oe,Ft,Ht.data):k.texSubImage3D(Wt,ve,gt,Et,zt,Fe,He,Oe,Ft,Ye,Ht):P.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,ve,gt,Et,Fe,He,Ft,Ye,Ht.data):P.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,ve,gt,Et,Ht.width,Ht.height,Ft,Ht.data):k.texSubImage2D(k.TEXTURE_2D,ve,gt,Et,Fe,He,Ft,Ye,Ht);k.pixelStorei(k.UNPACK_ROW_LENGTH,Mt),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,hn),k.pixelStorei(k.UNPACK_SKIP_PIXELS,ii),k.pixelStorei(k.UNPACK_SKIP_ROWS,Ct),k.pixelStorei(k.UNPACK_SKIP_IMAGES,di),ve===0&&j.generateMipmaps&&k.generateMipmap(Wt),We.unbindTexture()},this.initRenderTarget=function(P){me.get(P).__webglFramebuffer===void 0&&mt.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?mt.setTextureCube(P,0):P.isData3DTexture?mt.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?mt.setTexture2DArray(P,0):mt.setTexture2D(P,0),We.unbindTexture()},this.resetState=function(){F=0,O=0,z=null,We.reset(),Le.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return oi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=Dt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Dt._getUnpackColorSpace()}}const j0=new so(-1,1,1,-1,0,1);class q0 extends An{constructor(){super(),this.setAttribute("position",new Qt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Qt([0,2,0,0,2,0],2))}}const Y0=new q0;class Af{constructor(e){this._mesh=new un(Y0,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,j0)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}function $0(r,e,t,n,i,s){const a=n.clone(),o=new Af(new hi({uniforms:{source:{value:a.texture},sourceDepth:{value:a.depthTexture}},vertexShader:"varying vec2 coord; void main(){coord=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 coord;
      uniform sampler2D source,sourceDepth;
      void main(){
        gl_FragColor=texture2D(source,coord);
        gl_FragDepth=texture2D(sourceDepth,coord).r;
      }`,depthFunc:Ga})),u={bed:{value:a.texture},bedDepth:{value:a.depthTexture},waves:{value:i},clipPlanes:{value:new vt(t.near,t.far)},flow:{value:0},absorption:s.absorption,ripples:s.ripples};r.traverse(p=>{p.isLight&&p.layers.enable(1)});const h=["River_Water","Waterfalls"].map((p,d)=>{const m=e.getObjectByName(p);m.layers.set(1);const _=new ti({color:2651269,metalness:0,ior:1.333,side:kn,roughness:.16});return m.material=_,_.onBeforeCompile=S=>{Object.assign(S.uniforms,u,{cascade:{value:d}}),S.vertexShader=`varying vec3 waterPos;
`+S.vertexShader.replace("#include <begin_vertex>",`
        #include <begin_vertex>
        waterPos=(modelMatrix*vec4(position,1.)).xyz;`),S.fragmentShader=`
        varying vec3 waterPos;
        uniform sampler2D bed,bedDepth,waves;
        uniform vec2 clipPlanes;
        uniform float flow,absorption,ripples,cascade;
        float linearDepth(float z){
          return clipPlanes.x*clipPlanes.y/mix(clipPlanes.y,clipPlanes.x,z);
        }
      `+S.fragmentShader.replace("#include <normal_fragment_maps>",`
        #include <normal_fragment_maps>
        vec2 st=mix(waterPos.xz,vec2(waterPos.z+waterPos.x,waterPos.y*.35),cascade);
        vec2 drift=mix(vec2(flow,.3*flow),vec2(0.,flow*3.),cascade);
        vec2 slope=texture2D(waves,st*.093+drift).rg+texture2D(waves,st.yx*.144-drift*.63).gr-vec2(.94,.98);
        normal=normalize(normal+mat3(viewMatrix)*vec3(slope.x,0.,slope.y)*ripples*.009);
      `).replace("#include <opaque_fragment>",`
        vec2 coord=gl_FragCoord.xy/vec2(textureSize(bedDepth,0));
        float behind=linearDepth(texture2D(bedDepth,coord).r);
        float thickness=clamp((behind-vViewPosition.z)*length(vViewPosition)/max(vViewPosition.z,.001),0.,12.);
        thickness=mix(thickness,min(thickness,.45),cascade);
        vec3 transmissionRGB=exp(-vec3(1.45,.48,.30)*thickness*absorption*.01);
        vec3 viewDir=normalize(vViewPosition);
        float fresnel=.02037+.97963*pow(1.-clamp(dot(normal,viewDir),0.,1.),5.);
        vec3 reflected=reflect(-viewDir,normal)*mat3(viewMatrix);
        vec3 horizon=mix(vec3(.7,.84,.93),vec3(.16,.4,.78),clamp(reflected.y,0.,1.));
        vec3 submerged=mix(totalDiffuse,texture2D(bed,coord).rgb,transmissionRGB);
        outgoingLight=mix(submerged,horizon,fresnel)+totalSpecular;
        outgoingLight+=cascade*vec3(.22,.29,.32)*(.7+slope.y);
        #include <opaque_fragment>
      `)},_});return(p,d)=>{u.flow.value+=d*.027;for(const S of h)S.roughness=s.waterRoughness.value*.01;a.setSize(n.width,n.height),p.setRenderTarget(a),p.render(r,t),p.setRenderTarget(n),o.render(p);const m=t.layers.mask,_=p.autoClear;p.autoClear=!1,t.layers.set(1),p.render(r,t),t.layers.mask=m,p.autoClear=_}}var Z0=`varying vec2 screenUV;\r
uniform sampler2D frame,depthMap,grain;\r
uniform mat4 inverseProjection,world;\r
uniform vec3 sunDir,moonDir;\r
uniform vec2 size;\r
uniform bool sky,multiple;\r
uniform float sun,moon,haze,fog,falloff,ao,gi,clouds,time;\r
uniform bool grading;\r
uniform float warmth,tint,gradeContrast,gradeSaturation;\r
uniform int samples;

vec3 viewPoint(vec2 coord,float depth){\r
  vec4 p=inverseProjection*vec4(coord*2.-1.,depth*2.-1.,1.);\r
  return p.xyz/p.w;\r
}

const float earth=6371.;\r
const vec3 betaR=vec3(.005802,.013558,.0331);\r
float boundary(vec3 p,vec3 d){\r
  float b=dot(p,d);\r
  return sqrt(max(0.,b*b+6451.*6451.-dot(p,p)))-b;\r
}\r
vec2 density(vec3 p){\r
  return exp(-max(length(p)-earth,0.)/vec2(8.,1.2));\r
}\r
vec3 optical(vec2 depth){\r
  return betaR*depth.x+vec3(.00444*haze*.01)*depth.y;\r
}\r
vec3 source(vec3 p,vec3 light,vec3 dir,vec2 rho){\r
  float stepL=boundary(p,light)/6.;\r
  vec2 od=vec2(0.);\r
  for(int j=0;j<6;j++)od+=density(p+light*((float(j)+.5)*stepL))*stepL;\r
  float mu=dot(dir,light);\r
  float g=.76;\r
  float rayleigh=.059683*(1.+mu*mu);\r
  float mie=.079577*(1.-g*g)/pow(max(1.+g*g-2.*g*mu,.001),1.5);\r
  vec3 scatter=betaR*rho.x+vec3(.003996*haze*.01)*rho.y;\r
  vec3 direct=exp(-optical(od));\r
  vec3 lightIn=direct*(betaR*rho.x*rayleigh+vec3(.003996*haze*.01)*rho.y*mie);\r
  if(multiple){\r
    
    vec3 bounce=.75*(1.-exp(-optical(rho*vec2(8.,1.2))*2.));\r
    lightIn+=scatter*direct*.079577*bounce/(1.-bounce);\r
  }\r
  return lightIn;\r
}\r
vec3 skyColor(vec3 ray){\r
  vec3 d=normalize(vec3(ray.x,max(.015,ray.y),ray.z));\r
  vec3 color=vec3(.51,.77,.91);\r
  if(sky){\r
    vec3 eye=vec3(0.,earth+.02,0.);\r
    float span=boundary(eye,d);\r
    vec3 trans=vec3(1.);\r
    color=vec3(0.);\r
    for(int i=0;i<16;i++){\r
      float a=float(i)/16., b=float(i+1)/16.;\r
      float ds=(b*b-a*a)*span;\r
      vec3 p=eye+d*(a*a*span+.5*ds);\r
      vec2 rho=density(p);\r
      vec3 incoming=source(p,sunDir,d,rho)*vec3(1.,.96,.88)*sun*.18;\r
      if(moon>0.)incoming+=source(p,moonDir,d,rho)*vec3(.55,.72,1.)*moon*.1;\r
      vec3 extinction=max(optical(rho),vec3(1e-8));\r
      vec3 segment=exp(-extinction*ds);\r
      color+=trans*incoming*(1.-segment)/extinction;\r
      trans*=segment;\r
    }\r
    color+=sun*.04*trans*smoothstep(.99985,.99996,dot(d,sunDir));\r
    color=mix(vec3(.66,.81,.89),color,smoothstep(-.1,.12,ray.y));\r
  }\r
  if(clouds>0. && ray.y>.015){\r
    vec2 uv=ray.xz/(ray.y+.04)*.085+vec2(time,time*.23);\r
    float f=texture2D(grain,uv).r*.8+texture2D(grain,uv*2.8).r*.2;\r
    float threshold=.78-clouds*.006;\r
    float mask=smoothstep(threshold,threshold+.14,f)*smoothstep(.015,.18,ray.y);\r
    color=mix(color,mix(vec3(.7,.79,.88),vec3(1.2,1.15,1.),f),mask*.94);\r
  }\r
  return color;\r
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
  return base*(1.-min(.75,ao*.035*occlusion/float(samples)))+base*bounce*gi*.035/float(samples);\r
}\r
void main(){\r
  float depth=texture2D(depthMap,screenUV).r;\r
  vec3 p=viewPoint(screenUV,depth);\r
  vec3 normal=normalize(cross(dFdx(p),dFdy(p)));\r
  vec3 dir=normalize(mat3(world)*p);\r
  vec3 color=texture2D(frame,screenUV).rgb;\r
  if(depth>=1.)color=skyColor(dir);\r
  else{\r
    if(ao+gi>0.)color=indirect(p,normal,color);\r
    float distanceToEye=length(p);\r
    float k=falloff*.006;\r
    float h=dir.y*distanceToEye*k;\r
    float meanDensity=exp(-world[3].y*k)*(abs(h)<.001?1.:(1.-exp(-h))/h);\r
    float amount=1.-exp(-fog*.00025*max(distanceToEye-3.,0.)*meanDensity);\r
    vec3 air=vec3(.61,.77,.84)+vec3(.22,.16,.09)*pow(max(dot(dir,sunDir),0.),6.)*sun*.01;\r
    color=mix(color,air,amount);\r
  }\r
  
  if(grading){\r
    vec3 balance=vec3(warmth+tint*.5,-tint,-warmth+tint*.5);\r
    color*=exp2(balance*.01);\r
  }\r
  gl_FragColor=vec4(max(color,vec3(0.)),1.);\r
  #include <tonemapping_fragment>\r
  if(grading){\r
    vec3 rgb=gl_FragColor.rgb;\r
    float luma=dot(rgb,vec3(.2126,.7152,.0722));\r
    rgb=mix(vec3(luma),rgb,gradeSaturation*.01);\r
    
    rgb+=(gradeContrast*.01-1.)*(rgb-.18)*(1.-rgb)*rgb/(rgb+.04);\r
    gl_FragColor.rgb=clamp(rgb,0.,1.);\r
  }\r
  #include <colorspace_fragment>\r
}`;const Gl=[["resolution","Resolution scale",100,50,100,5],["shadows","Dynamic shadows",!0],["detail","Procedural texture strength",45,0,100,5],["sun","Sunlight",100,0,160,5],["moon","Secondary light",15,0,100,5],["sky","Atmospheric scattering",!0],["haze","Aerosol density",100,0,200,5],["multiple","Multiple scattering",!0],["fog","Height fog density",40,0,100,5],["falloff","Fog height falloff",25,0,100,5],["ao","Ambient occlusion",55,0,100,5],["gi","Screen-space global illumination",50,0,100,5],["samples","Lighting samples",12,4,24,4],["clouds","Cloud coverage",59,0,100,5],["wind","Cloud speed",20,0,100,5],["absorption","Water absorption",80,0,200,5],["waterRoughness","Water roughness",16,4,100,2],["ripples","Water ripples",35,0,100,5],["exposure","ACES Filmic exposure",100,50,150,5],["grading","Color grading",!0],["warmth","Temperature",6,-50,50,1],["tint","Tint",0,-50,50,1],["gradeContrast","Contrast",106,50,150,1],["gradeSaturation","Saturation",108,0,160,1]],Rf=Object.fromEntries(Gl.map(([r,,e])=>[r,e])),_n={...Rf};try{Object.assign(_n,JSON.parse(localStorage.getItem("regreen.graphics")))}catch{}const Or=Object.fromEntries(Gl.map(([r])=>[r,{value:_n[r]}]));let $a=()=>{};function J0(r){const e=document.createElement("form"),t=[];e.id="graphics",r.append(e);for(const[i,s,a,o,u,h]of Gl){let _=function(){d.checked=!!_n[i],d.value=_n[i],m.textContent=d.type==="range"?_n[i]+(i==="samples"?"":"%"):"",Or[i].value=_n[i]};const p=document.createElement("label"),d=document.createElement("input"),m=document.createElement("span");d.name=i,d.type=typeof a=="boolean"?"checkbox":"range",d.type==="range"&&Object.assign(d,{min:o,max:u,step:h}),d.oninput=()=>{_n[i]=d.type==="range"?+d.value:d.checked,_(),$a();try{localStorage.setItem("regreen.graphics",JSON.stringify(_n))}catch{}},t.push(_),_(),p.append(s,d,m),e.append(p)}const n=document.createElement("button");return n.type="button",n.textContent="Restore defaults",n.onclick=()=>{Object.assign(_n,Rf),t.forEach(i=>i()),$a();try{localStorage.removeItem("regreen.graphics")}catch{}},e.append(n),e}function Q0(){const e=new Uint8Array(262144);let t=2831;for(let i=4;i<=256;i*=2){const s=Float32Array.from({length:i*i},()=>(t=t*16807%2147483647)/2147483647),a=(o,u)=>s[u%i*i+o%i];for(let o=0;o<256;o++)for(let u=0;u<256;u++){const h=u*i/256,p=o*i/256,d=Math.floor(h),m=Math.floor(p),_=lr.smoothstep(h-d,0,1),S=lr.smoothstep(p-m,0,1),M=lr.lerp(lr.lerp(a(d,m),a(d+1,m),_),lr.lerp(a(d,m+1),a(d+1,m+1),_),S),y=(o*256+u)*4;e[y]+=Math.floor(M*96*Math.pow(4/i,.65)),i>=32&&(e[y+1]+=Math.floor(M*63)),e[y+3]=255}}const n=new Il(e,256,256);return n.wrapS=n.wrapT=fr,n.generateMipmaps=!0,n.minFilter=ai,n.magFilter=Tn,n.needsUpdate=!0,n}function ex(r,e,t,n,i){r.toneMapping=Xh;const s=Q0(),a=new kl(10799871);a.position.set(12,6,-8),e.add(a);const o=new Set;i.traverse(_=>{!_.isMesh||o.has(_.material)||_.name.includes("Water")||(o.add(_.material),_.material.onBeforeCompile=S=>{S.uniforms.detail=Or.detail,S.uniforms.grain={value:s},S.vertexShader=`varying vec3 surfacePos;
`+S.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
surfacePos=(modelMatrix*vec4(position,1.)).xyz;`),S.fragmentShader=`varying vec3 surfacePos; uniform float detail; uniform sampler2D grain;
`+S.fragmentShader.replace("#include <color_fragment>",`
        #include <color_fragment>
        vec3 weights=abs(normalize(cross(dFdx(surfacePos),dFdy(surfacePos))));
        weights/=max(dot(weights,vec3(1.)),0.001);
        vec3 p=surfacePos*.34;
        vec2 grainValue=texture2D(grain,p.zy).rg*weights.x+texture2D(grain,p.xz).rg*weights.y+texture2D(grain,p.xy).rg*weights.z;
        diffuseColor.rgb*=1.+detail*.01*dot(grainValue-vec2(.47,.49),vec2(.85,1.15));
      `)})});const u=new vt,h=new Xi(1,1,{type:r.extensions.has("EXT_color_buffer_float")?Qr:Qn,depthTexture:new Nl(1,1)});Object.assign(Or,{frame:{value:h.texture},depthMap:{value:h.depthTexture},grain:{value:s},inverseProjection:{value:t.projectionMatrixInverse},world:{value:t.matrixWorld},sunDir:{value:n.position.clone().normalize()},moonDir:{value:a.position.clone().normalize()},size:{value:u},time:{value:0}});const p=$0(e,i,t,h,s,Or),d=new Af(new hi({uniforms:Or,fragmentShader:Z0,vertexShader:"varying vec2 screenUV;void main(){screenUV=uv;gl_Position=vec4(position.xy,0.,1.);}",depthTest:!1,depthWrite:!1}));function m(){r.setPixelRatio(Math.min(devicePixelRatio,2)*_n.resolution/100),r.setSize(innerWidth,innerHeight),r.getDrawingBufferSize(u),h.setSize(u.x,u.y),t.aspect=innerWidth/innerHeight,t.updateProjectionMatrix()}return $a=()=>{r.toneMappingExposure=_n.exposure/100,n.intensity=_n.sun*.021,a.intensity=_n.moon*.014,n.castShadow=_n.shadows,r.getPixelRatio()!==Math.min(devicePixelRatio,2)*_n.resolution/100&&m()},$a(),m(),window.addEventListener("resize",m),_=>{Or.time.value+=_*_n.wind*1e-4,p(r,_),r.setRenderTarget(null),d.render(r)}}const tx=""+new URL("medvil-v_n_0g8t.glb",import.meta.url).href;async function nx(r,e){const{scene:t}=await e.loadAsync(tx);t.getObjectByName("UCX_Island_Terrain").removeFromParent(),t.scale.setScalar(.4),t.rotation.y=Math.PI,t.traverse(M=>{M.isMesh&&(M.receiveShadow=!0,M.castShadow=!M.name.includes("Water"))}),r.add(t),t.updateMatrixWorld(!0);const n=(...M)=>M.map(y=>t.getObjectByName(y)),i=n("Island_Terrain","Village_Paths","Bridge","River_Water"),s=n("Village_Buildings","Village_Props"),a=[...s,...i],o=new ul(new G,new G(0,-1,0));o.layers.enable(1);function u(M,y){o.ray.origin.set(M,30,y);const g=o.intersectObjects(i,!1)[0];return!g||g.object.name==="River_Water"||g.face.normal.y<.35&&g.object.name==="Bridge"?null:g.point.y}t.position.y=-u(0,0),t.updateMatrixWorld(!0);const h=t.getObjectByName("River_Water"),p=new ei().setFromObject(h).max.y;function d(M,y){const g=u(M,y);if(g===null||g<p+.1)return null;o.ray.origin.y=g+2;const C=o.intersectObjects(s,!1)[0];return C&&C.point.y>g+.22?null:g}const m=new ul;m.layers.enable(1);const _=new G;function S(M,y){_.subVectors(y.position,M),m.far=_.length(),m.set(M,_.normalize());const g=m.intersectObjects(a,!1)[0];g&&y.position.copy(M).addScaledVector(_,Math.max(.4,g.distance-.24))}return{map:t,floor:d,adjustCamera:S,pick:M=>{var y;return(y=M.intersectObjects(i,!1)[0])==null?void 0:y.point}}}var ix=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};function rx(r){return r&&r.__esModule&&Object.prototype.hasOwnProperty.call(r,"default")?r.default:r}var Va={exports:{}},sx=Va.exports,Lh;function ax(){return Lh||(Lh=1,(function(r,e){(function(t,n){r.exports=n()})(sx,(function(){var t=function(c,l){return t=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(f,v){f.__proto__=v}||function(f,v){for(var x in v)Object.prototype.hasOwnProperty.call(v,x)&&(f[x]=v[x])},t(c,l)};function n(c,l){if(typeof l!="function"&&l!==null)throw new TypeError("Class extends value "+String(l)+" is not a constructor or null");t(c,l);function f(){this.constructor=c}c.prototype=l===null?Object.create(l):(f.prototype=l.prototype,new f)}var i=function(){return i=Object.assign||function(l){for(var f,v=1,x=arguments.length;v<x;v++){f=arguments[v];for(var b in f)Object.prototype.hasOwnProperty.call(f,b)&&(l[b]=f[b])}return l},i.apply(this,arguments)};function s(c,l,f){for(var v=0,x=l.length,b;v<x;v++)(b||!(v in l))&&(b||(b=Array.prototype.slice.call(l,0,v)),b[v]=l[v]);return c.concat(b||Array.prototype.slice.call(l))}typeof SuppressedError=="function"&&SuppressedError;var a=typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:ix,o=Object.keys,u=Array.isArray;typeof Promise<"u"&&!a.Promise&&(a.Promise=Promise);function h(c,l){return typeof l!="object"||o(l).forEach(function(f){c[f]=l[f]}),c}var p=Object.getPrototypeOf,d={}.hasOwnProperty;function m(c,l){return d.call(c,l)}function _(c,l){typeof l=="function"&&(l=l(p(c))),(typeof Reflect>"u"?o:Reflect.ownKeys)(l).forEach(function(f){M(c,f,l[f])})}var S=Object.defineProperty;function M(c,l,f,v){S(c,l,h(f&&m(f,"get")&&typeof f.get=="function"?{get:f.get,set:f.set,configurable:!0}:{value:f,configurable:!0,writable:!0},v))}function y(c){return{from:function(l){return c.prototype=Object.create(l.prototype),M(c.prototype,"constructor",c),{extend:_.bind(null,c.prototype)}}}}var g=Object.getOwnPropertyDescriptor;function C(c,l){var f=g(c,l),v;return f||(v=p(c))&&C(v,l)}var I=[].slice;function E(c,l,f){return I.call(c,l,f)}function D(c,l){return l(c)}function F(c){if(!c)throw new Error("Assertion Failed")}function O(c){a.setImmediate?setImmediate(c):setTimeout(c,0)}function z(c,l){return c.reduce(function(f,v,x){var b=l(v,x);return b&&(f[b[0]]=b[1]),f},{})}function R(c,l){if(typeof l=="string"&&m(c,l))return c[l];if(!l)return c;if(typeof l!="string"){for(var f=[],v=0,x=l.length;v<x;++v){var b=R(c,l[v]);f.push(b)}return f}var w=l.indexOf(".");if(w!==-1){var L=c[l.substr(0,w)];return L==null?void 0:R(L,l.substr(w+1))}}function A(c,l,f){if(!(!c||l===void 0)&&!("isFrozen"in Object&&Object.isFrozen(c)))if(typeof l!="string"&&"length"in l){F(typeof f!="string"&&"length"in f);for(var v=0,x=l.length;v<x;++v)A(c,l[v],f[v])}else{var b=l.indexOf(".");if(b!==-1){var w=l.substr(0,b),L=l.substr(b+1);if(L==="")f===void 0?u(c)&&!isNaN(parseInt(w))?c.splice(w,1):delete c[w]:c[w]=f;else{var U=c[w];if(!U||!m(c,w)){if(f===void 0)return;U=c[w]={}}A(U,L,f)}}else f===void 0?u(c)&&!isNaN(parseInt(l))?c.splice(l,1):delete c[l]:c[l]=f}}function H(c,l){typeof l=="string"?A(c,l,void 0):"length"in l&&[].map.call(l,function(f){A(c,f,void 0)})}function Y(c){var l={};for(var f in c)m(c,f)&&(l[f]=c[f]);return l}var ie=[].concat;function re(c){return ie.apply([],c)}var oe="BigUint64Array,BigInt64Array,Array,Boolean,String,Date,RegExp,Blob,File,FileList,FileSystemFileHandle,FileSystemDirectoryHandle,ArrayBuffer,DataView,Uint8ClampedArray,ImageBitmap,ImageData,Map,Set,CryptoKey".split(",").concat(re([8,16,32,64].map(function(c){return["Int","Uint","Float"].map(function(l){return l+c+"Array"})}))).filter(function(c){return a[c]}),X=new Set(oe.map(function(c){return a[c]}));function pe(c){var l={};for(var f in c)if(m(c,f)){var v=c[f];l[f]=!v||typeof v!="object"||X.has(v.constructor)?v:pe(v)}return l}var Q=null;function Se(c){Q=new WeakMap;var l=Re(c);return Q=null,l}function Re(c){if(!c||typeof c!="object")return c;var l=Q.get(c);if(l)return l;if(u(c)){l=[],Q.set(c,l);for(var f=0,v=c.length;f<v;++f)l.push(Re(c[f]))}else if(X.has(c.constructor))l=c;else{var x=p(c);l=x===Object.prototype?{}:Object.create(x),Q.set(c,l);for(var b in c)m(c,b)&&(l[b]=Re(c[b]))}return l}var ze={}.toString;function st(c){return ze.call(c).slice(8,-1)}var _t=typeof Symbol<"u"?Symbol.iterator:"@@iterator",Lt=typeof _t=="symbol"?function(c){var l;return c!=null&&(l=c[_t])&&l.apply(c)}:function(){return null};function ft(c,l){var f=c.indexOf(l);return f>=0&&c.splice(f,1),f>=0}var he={};function xe(c){var l,f,v,x;if(arguments.length===1){if(u(c))return c.slice();if(this===he&&typeof c=="string")return[c];if(x=Lt(c)){for(f=[];v=x.next(),!v.done;)f.push(v.value);return f}if(c==null)return[c];if(l=c.length,typeof l=="number"){for(f=new Array(l);l--;)f[l]=c[l];return f}return[c]}for(l=arguments.length,f=new Array(l);l--;)f[l]=arguments[l];return f}var Ve=typeof Symbol<"u"?function(c){return c[Symbol.toStringTag]==="AsyncFunction"}:function(){return!1},lt=["Modify","Bulk","OpenFailed","VersionChange","Schema","Upgrade","InvalidTable","MissingAPI","NoSuchDatabase","InvalidArgument","SubTransaction","Unsupported","Internal","DatabaseClosed","PrematureCommit","ForeignAwait"],Je=["Unknown","Constraint","Data","TransactionInactive","ReadOnly","Version","NotFound","InvalidState","InvalidAccess","Abort","Timeout","QuotaExceeded","Syntax","DataClone"],bt=lt.concat(Je),rn={VersionChanged:"Database version changed by other database connection",DatabaseClosed:"Database has been closed",Abort:"Transaction aborted",TransactionInactive:"Transaction has already completed or failed",MissingAPI:"IndexedDB API missing. Please visit https://tinyurl.com/y2uuvskb"};function k(c,l){this.name=c,this.message=l}y(k).from(Error).extend({toString:function(){return this.name+": "+this.message}});function kt(c,l){return c+". Errors: "+Object.keys(l).map(function(f){return l[f].toString()}).filter(function(f,v,x){return x.indexOf(f)===v}).join(`
`)}function ut(c,l,f,v){this.failures=l,this.failedKeys=v,this.successCount=f,this.message=kt(c,l)}y(ut).from(k);function nt(c,l){this.name="BulkError",this.failures=Object.keys(l).map(function(f){return l[f]}),this.failuresByPos=l,this.message=kt(c,this.failures)}y(nt).from(k);var We=bt.reduce(function(c,l){return c[l]=l+"Error",c},{}),Vt=k,me=bt.reduce(function(c,l){var f=l+"Error";function v(x,b){this.name=f,x?typeof x=="string"?(this.message="".concat(x).concat(b?`
 `+b:""),this.inner=b||null):typeof x=="object"&&(this.message="".concat(x.name," ").concat(x.message),this.inner=x):(this.message=rn[l]||f,this.inner=null)}return y(v).from(Vt),c[l]=v,c},{});me.Syntax=SyntaxError,me.Type=TypeError,me.Range=RangeError;var mt=Je.reduce(function(c,l){return c[l+"Error"]=me[l],c},{});function Yt(c,l){if(!c||c instanceof k||c instanceof TypeError||c instanceof SyntaxError||!c.name||!mt[c.name])return c;var f=new mt[c.name](l||c.message,c);return"stack"in c&&M(f,"stack",{get:function(){return this.inner.stack}}),f}var Gt=bt.reduce(function(c,l){return["Syntax","Type","Range"].indexOf(l)===-1&&(c[l+"Error"]=me[l]),c},{});Gt.ModifyError=ut,Gt.DexieError=k,Gt.BulkError=nt;function N(){}function T(c){return c}function $(c,l){return c==null||c===T?l:function(f){return l(c(f))}}function le(c,l){return function(){c.apply(this,arguments),l.apply(this,arguments)}}function Me(c,l){return c===N?l:function(){var f=c.apply(this,arguments);f!==void 0&&(arguments[0]=f);var v=this.onsuccess,x=this.onerror;this.onsuccess=null,this.onerror=null;var b=l.apply(this,arguments);return v&&(this.onsuccess=this.onsuccess?le(v,this.onsuccess):v),x&&(this.onerror=this.onerror?le(x,this.onerror):x),b!==void 0?b:f}}function ue(c,l){return c===N?l:function(){c.apply(this,arguments);var f=this.onsuccess,v=this.onerror;this.onsuccess=this.onerror=null,l.apply(this,arguments),f&&(this.onsuccess=this.onsuccess?le(f,this.onsuccess):f),v&&(this.onerror=this.onerror?le(v,this.onerror):v)}}function Qe(c,l){return c===N?l:function(){var f=c.apply(this,arguments),v=arguments[0];h(v,f);var x=this.onsuccess,b=this.onerror;this.onsuccess=null,this.onerror=null;var w=l.apply(this,arguments);return x&&(this.onsuccess=this.onsuccess?le(x,this.onsuccess):x),b&&(this.onerror=this.onerror?le(b,this.onerror):b),f===void 0?w===void 0?void 0:w:h(f,w)}}function Ae(c,l){return c===N?l:function(){return l.apply(this,arguments)===!1?!1:c.apply(this,arguments)}}function Xe(c,l){return c===N?l:function(){var f=c.apply(this,arguments);if(f&&typeof f.then=="function"){for(var v=this,x=arguments.length,b=new Array(x);x--;)b[x]=arguments[x];return f.then(function(){return l.apply(v,b)})}return l.apply(this,arguments)}}var Be=typeof location<"u"&&/^(http|https):\/\/(localhost|127\.0\.0\.1)/.test(location.href);function Ee(c,l){Be=c}var Pe={},rt=100,je=typeof Promise>"u"?[]:(function(){var c=Promise.resolve();if(typeof crypto>"u"||!crypto.subtle)return[c,p(c),c];var l=crypto.subtle.digest("SHA-512",new Uint8Array([0]));return[l,p(l),c]})(),Le=je[0],dt=je[1],W=je[2],Te=dt&&dt.then,we=Le&&Le.constructor,ke=!!W;function be(){queueMicrotask(co)}var ge=function(c,l){Cn.push([c,l]),ot&&(be(),ot=!1)},Ge=!0,ot=!0,It=[],Rt=[],Rn=T,$t={id:"global",global:!0,ref:0,unhandleds:[],onunhandled:N,pgp:!1,env:{},finalize:N},qe=$t,Cn=[],Hn=0,Ki=[];function Ie(c){if(typeof this!="object")throw new TypeError("Promises must be constructed via new");this._listeners=[],this._lib=!1;var l=this._PSD=qe;if(typeof c!="function"){if(c!==Pe)throw new TypeError("Not a function");this._state=arguments[1],this._value=arguments[2],this._state===!1&&gr(this,this._value);return}this._state=null,this._value=null,++l.ref,ji(this,c)}var wi={get:function(){var c=qe,l=it;function f(v,x){var b=this,w=!c.global&&(c!==qe||l!==it),L=w&&!Et(),U=new Ie(function(B,K){as(b,new rs(hn(v,c,w,L),hn(x,c,w,L),B,K,c))});return this._consoleTask&&(U._consoleTask=this._consoleTask),U}return f.prototype=Pe,f},set:function(c){M(this,"then",c&&c.prototype===Pe?wi:{get:function(){return c},set:wi.set})}};_(Ie.prototype,{then:wi,_then:function(c,l){as(this,new rs(null,null,c,l,qe))},catch:function(c){if(arguments.length===1)return this.then(null,c);var l=arguments[0],f=arguments[1];return typeof l=="function"?this.then(null,function(v){return v instanceof l?f(v):ee(v)}):this.then(null,function(v){return v&&v.name===l?f(v):ee(v)})},finally:function(c){return this.then(function(l){return Ie.resolve(c()).then(function(){return l})},function(l){return Ie.resolve(c()).then(function(){return ee(l)})})},timeout:function(c,l){var f=this;return c<1/0?new Ie(function(v,x){var b=setTimeout(function(){return x(new me.Timeout(l))},c);f.then(v,x).finally(clearTimeout.bind(null,b))}):this}}),typeof Symbol<"u"&&Symbol.toStringTag&&M(Ie.prototype,Symbol.toStringTag,"Dexie.Promise"),$t.env=Wt();function rs(c,l,f,v,x){this.onFulfilled=typeof c=="function"?c:null,this.onRejected=typeof l=="function"?l:null,this.resolve=f,this.reject=v,this.psd=x}_(Ie,{all:function(){var c=xe.apply(null,arguments).map(zt);return new Ie(function(l,f){c.length===0&&l([]);var v=c.length;c.forEach(function(x,b){return Ie.resolve(x).then(function(w){c[b]=w,--v||l(c)},f)})})},resolve:function(c){if(c instanceof Ie)return c;if(c&&typeof c.then=="function")return new Ie(function(f,v){c.then(f,v)});var l=new Ie(Pe,!0,c);return l},reject:ee,race:function(){var c=xe.apply(null,arguments).map(zt);return new Ie(function(l,f){c.map(function(v){return Ie.resolve(v).then(l,f)})})},PSD:{get:function(){return qe},set:function(c){return qe=c}},totalEchoes:{get:function(){return it}},newPSD:Ke,usePSD:Mt,scheduler:{get:function(){return ge},set:function(c){ge=c}},rejectionMapper:{get:function(){return Rn},set:function(c){Rn=c}},follow:function(c,l){return new Ie(function(f,v){return Ke(function(x,b){var w=qe;w.unhandleds=[],w.onunhandled=b,w.finalize=le(function(){var L=this;P(function(){L.unhandleds.length===0?x():b(L.unhandleds[0])})},w.finalize),c()},l,f,v)})}}),we&&(we.allSettled&&M(Ie,"allSettled",function(){var c=xe.apply(null,arguments).map(zt);return new Ie(function(l){c.length===0&&l([]);var f=c.length,v=new Array(f);c.forEach(function(x,b){return Ie.resolve(x).then(function(w){return v[b]={status:"fulfilled",value:w}},function(w){return v[b]={status:"rejected",reason:w}}).then(function(){return--f||l(v)})})})}),we.any&&typeof AggregateError<"u"&&M(Ie,"any",function(){var c=xe.apply(null,arguments).map(zt);return new Ie(function(l,f){c.length===0&&f(new AggregateError([]));var v=c.length,x=new Array(v);c.forEach(function(b,w){return Ie.resolve(b).then(function(L){return l(L)},function(L){x[w]=L,--v||f(new AggregateError(x))})})})}),we.withResolvers&&(Ie.withResolvers=we.withResolvers));function ji(c,l){try{l(function(f){if(c._state===null){if(f===c)throw new TypeError("A promise cannot be resolved with itself.");var v=c._lib&&Ai();f&&typeof f.then=="function"?ji(c,function(x,b){f instanceof Ie?f._then(x,b):f.then(x,b)}):(c._state=!0,c._value=f,ss(c)),v&&Ri()}},gr.bind(null,c))}catch(f){gr(c,f)}}function gr(c,l){if(Rt.push(l),c._state===null){var f=c._lib&&Ai();l=Rn(l),c._state=!1,c._value=l,j(c),ss(c),f&&Ri()}}function ss(c){var l=c._listeners;c._listeners=[];for(var f=0,v=l.length;f<v;++f)as(c,l[f]);var x=c._PSD;--x.ref||x.finalize(),Hn===0&&(++Hn,ge(function(){--Hn===0&&os()},[]))}function as(c,l){if(c._state===null){c._listeners.push(l);return}var f=c._state?l.onFulfilled:l.onRejected;if(f===null)return(c._state?l.resolve:l.reject)(c._value);++l.psd.ref,++Hn,ge(oo,[f,c,l])}function oo(c,l,f){try{var v,x=l._value;!l._state&&Rt.length&&(Rt=[]),v=Be&&l._consoleTask?l._consoleTask.run(function(){return c(x)}):c(x),!l._state&&Rt.indexOf(x)===-1&&te(l),f.resolve(v)}catch(b){f.reject(b)}finally{--Hn===0&&os(),--f.psd.ref||f.psd.finalize()}}function co(){Mt($t,function(){Ai()&&Ri()})}function Ai(){var c=Ge;return Ge=!1,ot=!1,c}function Ri(){var c,l,f;do for(;Cn.length>0;)for(c=Cn,Cn=[],f=c.length,l=0;l<f;++l){var v=c[l];v[0].apply(null,v[1])}while(Cn.length>0);Ge=!0,ot=!0}function os(){var c=It;It=[],c.forEach(function(v){v._PSD.onunhandled.call(null,v._value,v)});for(var l=Ki.slice(0),f=l.length;f;)l[--f]()}function P(c){function l(){c(),Ki.splice(Ki.indexOf(l),1)}Ki.push(l),++Hn,ge(function(){--Hn===0&&os()},[])}function j(c){It.some(function(l){return l._value===c._value})||It.push(c)}function te(c){for(var l=It.length;l;)if(It[--l]._value===c._value){It.splice(l,1);return}}function ee(c){return new Ie(Pe,!1,c)}function V(c,l){var f=qe;return function(){var v=Ai(),x=qe;try{return Ye(f,!0),c.apply(this,arguments)}catch(b){l&&l(b)}finally{Ye(x,!1),v&&Ri()}}}var ve={awaits:0,echoes:0,id:0},Fe=0,He=[],Oe=0,it=0,at=0;function Ke(c,l,f,v){var x=qe,b=Object.create(x);b.parent=x,b.ref=0,b.global=!1,b.id=++at,$t.env,b.env=ke?{Promise:Ie,PromiseProp:{value:Ie,configurable:!0,writable:!0},all:Ie.all,race:Ie.race,allSettled:Ie.allSettled,any:Ie.any,resolve:Ie.resolve,reject:Ie.reject}:{},l&&h(b,l),++x.ref,b.finalize=function(){--this.parent.ref||this.parent.finalize()};var w=Mt(b,c,f,v);return b.ref===0&&b.finalize(),w}function gt(){return ve.id||(ve.id=++Fe),++ve.awaits,ve.echoes+=rt,ve.id}function Et(){return ve.awaits?(--ve.awaits===0&&(ve.id=0),ve.echoes=ve.awaits*rt,!0):!1}(""+Te).indexOf("[native code]")===-1&&(gt=Et=N);function zt(c){return ve.echoes&&c&&c.constructor===we?(gt(),c.then(function(l){return Et(),l},function(l){return Et(),Ct(l)})):c}function Ht(c){++it,(!ve.echoes||--ve.echoes===0)&&(ve.echoes=ve.awaits=ve.id=0),He.push(qe),Ye(c,!0)}function Ft(){var c=He[He.length-1];He.pop(),Ye(c,!1)}function Ye(c,l){var f=qe;if((l?ve.echoes&&(!Oe++||c!==qe):Oe&&(!--Oe||c!==qe))&&queueMicrotask(l?Ht.bind(null,c):Ft),c!==qe&&(qe=c,f===$t&&($t.env=Wt()),ke)){var v=$t.env.Promise,x=c.env;(f.global||c.global)&&(Object.defineProperty(a,"Promise",x.PromiseProp),v.all=x.all,v.race=x.race,v.resolve=x.resolve,v.reject=x.reject,x.allSettled&&(v.allSettled=x.allSettled),x.any&&(v.any=x.any))}}function Wt(){var c=a.Promise;return ke?{Promise:c,PromiseProp:Object.getOwnPropertyDescriptor(a,"Promise"),all:c.all,race:c.race,allSettled:c.allSettled,any:c.any,resolve:c.resolve,reject:c.reject}:{}}function Mt(c,l,f,v,x){var b=qe;try{return Ye(c,!0),l(f,v,x)}finally{Ye(b,!1)}}function hn(c,l,f,v){return typeof c!="function"?c:function(){var x=qe;f&&gt(),Ye(l,!0);try{return c.apply(this,arguments)}finally{Ye(x,!1),v&&queueMicrotask(Et)}}}function ii(c){Promise===we&&ve.echoes===0?Oe===0?c():enqueueNativeMicroTask(c):setTimeout(c,0)}var Ct=Ie.reject;function di(c,l,f,v){if(!c.idbdb||!c._state.openComplete&&!qe.letThrough&&!c._vip){if(c._state.openComplete)return Ct(new me.DatabaseClosed(c._state.dbOpenError));if(!c._state.isBeingOpened){if(!c._state.autoOpen)return Ct(new me.DatabaseClosed);c.open().catch(N)}return c._state.dbReadyPromise.then(function(){return di(c,l,f,v)})}else{var x=c._createTransaction(l,f,c._dbSchema);try{x.create(),c._state.PR1398_maxLoop=3}catch(b){return b.name===We.InvalidState&&c.isOpen()&&--c._state.PR1398_maxLoop>0?(console.warn("Dexie: Need to reopen db"),c.close({disableAutoOpen:!1}),c.open().then(function(){return di(c,l,f,v)})):Ct(b)}return x._promise(l,function(b,w){return Ke(function(){return qe.trans=x,v(b,w,x)})}).then(function(b){if(l==="readwrite")try{x.idbtrans.commit()}catch{}return l==="readonly"?b:x._completion.then(function(){return b})})}}var Xt="4.4.7",Zt="￿",fn=-1/0,jt="Invalid key provided. Keys must be of type string, number, Date or Array<string | number | Date>.",on="String expected.",_r=1e3,Ln="__dbnames",lo="readonly",uo="readwrite";function qi(c,l){return c?l?function(){return c.apply(this,arguments)&&l.apply(this,arguments)}:c:l}var Wl={type:3,lower:-1/0,lowerOpen:!1,upper:[[]],upperOpen:!1};function Xs(c){return typeof c=="string"&&!/\./.test(c)?function(l){return l[c]===void 0&&c in l&&(l=Se(l),delete l[c]),l}:function(l){return l}}function Xl(){throw me.Type("Entity instances must never be new:ed. Instances are generated by the framework bypassing the constructor.")}function Pt(c,l){try{var f=Kl(c),v=Kl(l);if(f!==v)return f==="Array"?1:v==="Array"?-1:f==="binary"?1:v==="binary"?-1:f==="string"?1:v==="string"?-1:f==="Date"?1:v!=="Date"?NaN:-1;switch(f){case"number":case"Date":case"string":return c>l?1:c<l?-1:0;case"binary":return Lf(jl(c),jl(l));case"Array":return Df(c,l)}}catch{}return NaN}function Df(c,l){for(var f=c.length,v=l.length,x=f<v?f:v,b=0;b<x;++b){var w=Pt(c[b],l[b]);if(w!==0)return w}return f===v?0:f<v?-1:1}function Lf(c,l){for(var f=c.length,v=l.length,x=f<v?f:v,b=0;b<x;++b)if(c[b]!==l[b])return c[b]<l[b]?-1:1;return f===v?0:f<v?-1:1}function Kl(c){var l=typeof c;if(l!=="object")return l;if(ArrayBuffer.isView(c))return"binary";var f=st(c);return f==="ArrayBuffer"?"binary":f}function jl(c){return c instanceof Uint8Array?c:ArrayBuffer.isView(c)?new Uint8Array(c.buffer,c.byteOffset,c.byteLength):new Uint8Array(c)}function Ks(c,l,f){var v=c.schema.yProps;return v?(l&&f.numFailures>0&&(l=l.filter(function(x,b){return!f.failures[b]})),Promise.all(v.map(function(x){var b=x.updatesTable;return l?c.db.table(b).where("k").anyOf(l).delete():c.db.table(b).clear()})).then(function(){return f})):f}var cs=(function(){function c(l){this["@@propmod"]=l}return c.prototype.execute=function(l){var f,v=this["@@propmod"];if(v.add!==void 0){var x=v.add;if(u(x))return s(s([],u(l)?l:[],!0),x).sort();if(typeof x=="number")return(Number(l)||0)+x;if(typeof x=="bigint")try{return BigInt(l)+x}catch{return BigInt(0)+x}throw new TypeError("Invalid term ".concat(x))}if(v.remove!==void 0){var b=v.remove;if(u(b))return u(l)?l.filter(function(L){return!b.includes(L)}).sort():[];if(typeof b=="number")return Number(l)-b;if(typeof b=="bigint")try{return BigInt(l)-b}catch{return BigInt(0)-b}throw new TypeError("Invalid subtrahend ".concat(b))}var w=(f=v.replacePrefix)===null||f===void 0?void 0:f[0];return w&&typeof l=="string"&&l.startsWith(w)?v.replacePrefix[1]+l.substring(w.length):l},c})();function ql(c,l){for(var f=o(l),v=f.length,x=!1,b=0;b<v;++b){var w=f[b],L=l[w],U=R(c,w);L instanceof cs?(A(c,w,L.execute(U)),x=!0):U!==L&&(A(c,w,L),x=!0)}return x}var Yl=(function(){function c(){}return c.prototype._trans=function(l,f,v){var x=this._tx||qe.trans,b=this.name,w=Be&&typeof console<"u"&&console.createTask&&console.createTask("Dexie: ".concat(l==="readonly"?"read":"write"," ").concat(this.name));function L(K,J,ne){if(!ne.schema[b])throw new me.NotFound("Table "+b+" not part of transaction");return f(ne.idbtrans,ne)}var U=Ai();try{var B=x&&x.db._novip===this.db._novip?x===qe.trans?x._promise(l,L,v):Ke(function(){return x._promise(l,L,v)},{trans:x,transless:qe.transless||qe}):di(this.db,l,[this.name],L);return w&&(B._consoleTask=w,B=B.catch(function(K){return console.trace(K),Ct(K)})),B}finally{U&&Ri()}},c.prototype.get=function(l,f){var v=this;return l&&l.constructor===Object?this.where(l).first(f):l==null?Ct(new me.Type("Invalid argument to Table.get()")):this._trans("readonly",function(x){return v.core.get({trans:x,key:l}).then(function(b){return v.hook.reading.fire(b)})}).then(f)},c.prototype.where=function(l){if(typeof l=="string")return new this.db.WhereClause(this,l);if(u(l))return new this.db.WhereClause(this,"[".concat(l.join("+"),"]"));var f=o(l);if(f.length===1)return this.where(f[0]).equals(l[f[0]]);var v=this.schema.indexes.concat(this.schema.primKey).filter(function(K){if(K.compound&&f.every(function(ne){return K.keyPath.indexOf(ne)>=0})){for(var J=0;J<f.length;++J)if(f.indexOf(K.keyPath[J])===-1)return!1;return!0}return!1}).sort(function(K,J){return K.keyPath.length-J.keyPath.length})[0];if(v&&this.db._maxKey!==Zt){var x=v.keyPath.slice(0,f.length);return this.where(x).equals(x.map(function(K){return l[K]}))}!v&&Be&&console.warn("The query ".concat(JSON.stringify(l)," on ").concat(this.name," would benefit from a ")+"compound index [".concat(f.join("+"),"]"));var b=this.schema.idxByName;function w(K,J){return Pt(K,J)===0}var L=f.reduce(function(K,J){var ne=K[0],de=K[1],q=b[J],Z=l[J];return[ne||q,ne||!q?qi(de,q&&q.multi?function(ae){var se=R(ae,J);return u(se)&&se.some(function(ye){return w(Z,ye)})}:function(ae){return w(Z,R(ae,J))}):de]},[null,null]),U=L[0],B=L[1];return U?this.where(U.name).equals(l[U.keyPath]).filter(B):v?this.filter(B):this.where(f).equals("")},c.prototype.filter=function(l){return this.toCollection().and(l)},c.prototype.count=function(l){return this.toCollection().count(l)},c.prototype.offset=function(l){return this.toCollection().offset(l)},c.prototype.limit=function(l){return this.toCollection().limit(l)},c.prototype.each=function(l){return this.toCollection().each(l)},c.prototype.toArray=function(l){return this.toCollection().toArray(l)},c.prototype.toCollection=function(){return new this.db.Collection(new this.db.WhereClause(this))},c.prototype.orderBy=function(l){return new this.db.Collection(new this.db.WhereClause(this,u(l)?"[".concat(l.join("+"),"]"):l))},c.prototype.reverse=function(){return this.toCollection().reverse()},c.prototype.mapToClass=function(l){var f=this,v=f.db,x=f.name;this.schema.mappedClass=l,l.prototype instanceof Xl&&(l=(function(U){n(B,U);function B(){return U!==null&&U.apply(this,arguments)||this}return Object.defineProperty(B.prototype,"db",{get:function(){return v},enumerable:!1,configurable:!0}),B.prototype.table=function(){return x},B})(l));for(var b=new Set,w=l.prototype;w;w=p(w))Object.getOwnPropertyNames(w).forEach(function(U){return b.add(U)});var L=function(U){if(!U)return U;var B=Object.create(l.prototype);for(var K in U)if(!b.has(K))try{B[K]=U[K]}catch{}return B};return this.schema.readHook&&this.hook.reading.unsubscribe(this.schema.readHook),this.schema.readHook=L,this.hook("reading",L),l},c.prototype.defineClass=function(){function l(f){h(this,f)}return this.mapToClass(l)},c.prototype.add=function(l,f){var v=this,x=this.schema.primKey,b=x.auto,w=x.keyPath,L=l;return w&&b&&(L=Xs(w)(l)),this._trans("readwrite",function(U){return v.core.mutate({trans:U,type:"add",keys:f!=null?[f]:null,values:[L]})}).then(function(U){return U.numFailures?Ie.reject(U.failures[0]):U.lastResult}).then(function(U){if(w)try{A(l,w,U)}catch{}return U})},c.prototype.upsert=function(l,f){var v=this,x=this.schema.primKey.keyPath;return this._trans("readwrite",function(b){return v.core.get({trans:b,key:l}).then(function(w){var L=w??{};return ql(L,f),x&&A(L,x,l),v.core.mutate({trans:b,type:"put",values:[L],keys:[l],upsert:!0,updates:{keys:[l],changeSpecs:[f]}}).then(function(U){return U.numFailures?Ie.reject(U.failures[0]):!!w})})})},c.prototype.update=function(l,f){if(typeof l=="object"&&!u(l)){var v=R(l,this.schema.primKey.keyPath);return v===void 0?Ct(new me.InvalidArgument("Given object does not contain its primary key")):this.where(":id").equals(v).modify(f)}else return this.where(":id").equals(l).modify(f)},c.prototype.put=function(l,f){var v=this,x=this.schema.primKey,b=x.auto,w=x.keyPath,L=l;return w&&b&&(L=Xs(w)(l)),this._trans("readwrite",function(U){return v.core.mutate({trans:U,type:"put",values:[L],keys:f!=null?[f]:null})}).then(function(U){return U.numFailures?Ie.reject(U.failures[0]):U.lastResult}).then(function(U){if(w)try{A(l,w,U)}catch{}return U})},c.prototype.delete=function(l){var f=this;return this._trans("readwrite",function(v){return f.core.mutate({trans:v,type:"delete",keys:[l]}).then(function(x){return Ks(f,[l],x)}).then(function(x){return x.numFailures?Ie.reject(x.failures[0]):void 0})})},c.prototype.clear=function(){var l=this;return this._trans("readwrite",function(f){return l.core.mutate({trans:f,type:"deleteRange",range:Wl}).then(function(v){return Ks(l,null,v)})}).then(function(f){return f.numFailures?Ie.reject(f.failures[0]):void 0})},c.prototype.bulkGet=function(l){var f=this;return this._trans("readonly",function(v){return f.core.getMany({keys:l,trans:v}).then(function(x){return x.map(function(b){return f.hook.reading.fire(b)})})})},c.prototype.bulkAdd=function(l,f,v){var x=this,b=Array.isArray(f)?f:void 0;v=v||(b?void 0:f);var w=v?v.allKeys:void 0;return this._trans("readwrite",function(L){var U=x.schema.primKey,B=U.auto,K=U.keyPath;if(K&&b)throw new me.InvalidArgument("bulkAdd(): keys argument invalid on tables with inbound keys");if(b&&b.length!==l.length)throw new me.InvalidArgument("Arguments objects and keys must have the same length");var J=l.length,ne=K&&B?l.map(Xs(K)):l;return x.core.mutate({trans:L,type:"add",keys:b,values:ne,wantResults:w}).then(function(de){var q=de.numFailures,Z=de.results,ae=de.lastResult,se=de.failures,ye=w?Z:ae;if(q===0)return ye;throw new nt("".concat(x.name,".bulkAdd(): ").concat(q," of ").concat(J," operations failed"),se)})})},c.prototype.bulkPut=function(l,f,v){var x=this,b=Array.isArray(f)?f:void 0;v=v||(b?void 0:f);var w=v?v.allKeys:void 0;return this._trans("readwrite",function(L){var U=x.schema.primKey,B=U.auto,K=U.keyPath;if(K&&b)throw new me.InvalidArgument("bulkPut(): keys argument invalid on tables with inbound keys");if(b&&b.length!==l.length)throw new me.InvalidArgument("Arguments objects and keys must have the same length");var J=l.length,ne=K&&B?l.map(Xs(K)):l;return x.core.mutate({trans:L,type:"put",keys:b,values:ne,wantResults:w}).then(function(de){var q=de.numFailures,Z=de.results,ae=de.lastResult,se=de.failures,ye=w?Z:ae;if(q===0)return ye;throw new nt("".concat(x.name,".bulkPut(): ").concat(q," of ").concat(J," operations failed"),se)})})},c.prototype.bulkUpdate=function(l){var f=this,v=l.map(function(w){return w.key}),x=l.map(function(w){return w.changes}),b=[];return this._trans("readwrite",function(w){var L=f.core;return L.getMany({trans:w,keys:v,cache:"clone"}).then(function(U){var B=L.schema.primaryKey,K=B.outbound,J=B.extractKey,ne=[],de=[];l.forEach(function(Z,ae){var se=Z.key,ye=Z.changes,_e=U[ae];if(_e){for(var ce=0,fe=Object.keys(ye);ce<fe.length;ce++){var Ue=fe[ce];A(_e,Ue,ye[Ue])}if(!K&&Pt(J(_e),se)!==0)throw new me.Constraint("Cannot update primary key in bulkUpdate()");b.push(ae),ne.push(se),de.push(_e)}});var q=ne.length;return L.mutate({trans:w,type:"put",keys:ne,values:de,updates:{keys:v,changeSpecs:x}}).then(function(Z){var ae=Z.numFailures,se=Z.failures;if(ae===0)return q;for(var ye=0,_e=Object.keys(se);ye<_e.length;ye++){var ce=_e[ye],fe=b[Number(ce)];if(fe!=null){var Ue=se[ce];delete se[ce],se[fe]=Ue}}throw new nt("".concat(f.name,".bulkUpdate(): ").concat(ae," of ").concat(q," operations failed"),se)})})})},c.prototype.bulkDelete=function(l){var f=this,v=l.length;return this._trans("readwrite",function(x){return f.core.mutate({trans:x,type:"delete",keys:l}).then(function(b){return Ks(f,l,b)})}).then(function(x){var b=x.numFailures,w=x.lastResult,L=x.failures;if(b===0)return w;throw new nt("".concat(f.name,".bulkDelete(): ").concat(b," of ").concat(v," operations failed"),L)})},c})();function ls(c){var l={},f=function(L,U){if(U){for(var B=arguments.length,K=new Array(B-1);--B;)K[B-1]=arguments[B];return l[L].subscribe.apply(null,K),c}else if(typeof L=="string")return l[L]};f.addEventType=b;for(var v=1,x=arguments.length;v<x;++v)b(arguments[v]);return f;function b(L,U,B){if(typeof L=="object")return w(L);U||(U=Ae),B||(B=N);var K={subscribers:[],fire:B,subscribe:function(J){K.subscribers.indexOf(J)===-1&&(K.subscribers.push(J),K.fire=U(K.fire,J))},unsubscribe:function(J){K.subscribers=K.subscribers.filter(function(ne){return ne!==J}),K.fire=K.subscribers.reduce(U,B)}};return l[L]=f[L]=K,K}function w(L){o(L).forEach(function(U){var B=L[U];if(u(B))b(U,L[U][0],L[U][1]);else if(B==="asap")var K=b(U,T,function(){for(var ne=arguments.length,de=new Array(ne);ne--;)de[ne]=arguments[ne];K.subscribers.forEach(function(q){O(function(){q.apply(null,de)})})});else throw new me.InvalidArgument("Invalid event config")})}}function us(c,l){return y(l).from({prototype:c}),l}function Uf(c){return us(Yl.prototype,function(f,v,x){this.db=c,this._tx=x,this.name=f,this.schema=v,this.hook=c._allTables[f]?c._allTables[f].hook:ls(null,{creating:[Me,N],reading:[$,T],updating:[Qe,N],deleting:[ue,N]})})}function vr(c,l){return!(c.filter||c.algorithm||c.or)&&(l?c.justLimit:!c.replayFilter)}function ho(c,l){c.filter=qi(c.filter,l)}function fo(c,l,f){var v=c.replayFilter;c.replayFilter=v?function(){return qi(v(),l())}:l,c.justLimit=f&&!v}function Nf(c,l){c.isMatch=qi(c.isMatch,l)}function js(c,l){if(c.isPrimKey)return l.primaryKey;var f=l.getIndexByKeyPath(c.index);if(!f)throw new me.Schema("KeyPath "+c.index+" on object store "+l.name+" is not indexed");return f}function $l(c,l,f){var v=js(c,l.schema);return l.openCursor({trans:f,values:!c.keysOnly,reverse:c.dir==="prev",unique:!!c.unique,query:{index:v,range:c.range}})}function qs(c,l,f,v){var x=c.replayFilter?qi(c.filter,c.replayFilter()):c.filter;if(c.or){var b={},w=function(L,U,B){if(!x||x(U,B,function(ne){return U.stop(ne)},function(ne){return U.fail(ne)})){var K=U.primaryKey,J=""+K;J==="[object ArrayBuffer]"&&(J=""+new Uint8Array(K)),m(b,J)||(b[J]=!0,l(L,U,B))}};return Promise.all([c.or._iterate(w,f),Zl($l(c,v,f),c.algorithm,w,!c.keysOnly&&c.valueMapper)])}else return Zl($l(c,v,f),qi(c.algorithm,x),l,!c.keysOnly&&c.valueMapper)}function Zl(c,l,f,v){var x=v?function(w,L,U){return f(v(w),L,U)}:f,b=V(x);return c.then(function(w){if(w)return w.start(function(){var L=function(){return w.continue()};(!l||l(w,function(U){return L=U},function(U){w.stop(U),L=N},function(U){w.fail(U),L=N}))&&b(w.value,w,function(U){return L=U}),L()})})}var Ff=(function(){function c(){}return c.prototype._read=function(l,f){var v=this._ctx;return v.error?v.table._trans(null,Ct.bind(null,v.error)):v.table._trans("readonly",l).then(f)},c.prototype._write=function(l){var f=this._ctx;return f.error?f.table._trans(null,Ct.bind(null,f.error)):f.table._trans("readwrite",l,"locked")},c.prototype._addAlgorithm=function(l){var f=this._ctx;f.algorithm=qi(f.algorithm,l)},c.prototype._iterate=function(l,f){return qs(this._ctx,l,f,this._ctx.table.core)},c.prototype.clone=function(l){var f=Object.create(this.constructor.prototype),v=Object.create(this._ctx);return l&&h(v,l),f._ctx=v,f},c.prototype.raw=function(){return this._ctx.valueMapper=null,this},c.prototype.each=function(l){var f=this._ctx;return this._read(function(v){return qs(f,l,v,f.table.core)})},c.prototype.count=function(l){var f=this;return this._read(function(v){var x=f._ctx,b=x.table.core;if(vr(x,!0))return b.count({trans:v,query:{index:js(x,b.schema),range:x.range}}).then(function(L){return Math.min(L,x.limit)});var w=0;return qs(x,function(){return++w,!1},v,b).then(function(){return w})}).then(l)},c.prototype.sortBy=function(l,f){var v=l.split(".").reverse(),x=v[0],b=v.length-1;function w(B,K){return K?w(B[v[K]],K-1):B[x]}var L=this._ctx.dir==="next"?1:-1;function U(B,K){var J=w(B,b),ne=w(K,b);return Pt(J,ne)*L}return this.toArray(function(B){return B.slice().sort(U)}).then(f)},c.prototype.toArray=function(l){var f=this;return this._read(function(v){var x=f._ctx;if(vr(x,!0)&&x.limit>0){var b=x.valueMapper,w=js(x,x.table.core.schema);return x.table.core.query({trans:v,limit:x.limit,values:!0,direction:x.dir==="prev"?"prev":void 0,query:{index:w,range:x.range}}).then(function(U){var B=U.result;return b?B.map(b):B})}else{var L=[];return qs(x,function(U){return L.push(U)},v,x.table.core).then(function(){return L})}},l)},c.prototype.offset=function(l){var f=this._ctx;return l<=0?this:(f.offset+=l,vr(f)?fo(f,function(){var v=l;return function(x,b){return v===0?!0:v===1?(--v,!1):(b(function(){x.advance(v),v=0}),!1)}}):fo(f,function(){var v=l;return function(){return--v<0}}),this)},c.prototype.limit=function(l){return this._ctx.limit=Math.min(this._ctx.limit,l),fo(this._ctx,function(){var f=l;return function(v,x,b){return--f<=0&&x(b),f>=0}},!0),this},c.prototype.until=function(l,f){return ho(this._ctx,function(v,x,b){return l(v.value)?(x(b),f):!0}),this},c.prototype.first=function(l){return this.limit(1).toArray(function(f){return f[0]}).then(l)},c.prototype.last=function(l){return this.reverse().first(l)},c.prototype.filter=function(l){return ho(this._ctx,function(f){return l(f.value)}),Nf(this._ctx,l),this},c.prototype.and=function(l){return this.filter(l)},c.prototype.or=function(l){return new this.db.WhereClause(this._ctx.table,l,this)},c.prototype.reverse=function(){return this._ctx.dir=this._ctx.dir==="prev"?"next":"prev",this._ondirectionchange&&this._ondirectionchange(this._ctx.dir),this},c.prototype.desc=function(){return this.reverse()},c.prototype.eachKey=function(l){var f=this._ctx;return f.keysOnly=!f.isMatch,this.each(function(v,x){l(x.key,x)})},c.prototype.eachUniqueKey=function(l){return this._ctx.unique="unique",this.eachKey(l)},c.prototype.eachPrimaryKey=function(l){var f=this._ctx;return f.keysOnly=!f.isMatch,this.each(function(v,x){l(x.primaryKey,x)})},c.prototype.keys=function(l){var f=this._ctx;f.keysOnly=!f.isMatch;var v=[];return this.each(function(x,b){v.push(b.key)}).then(function(){return v}).then(l)},c.prototype.primaryKeys=function(l){var f=this._ctx;if(vr(f,!0)&&f.limit>0)return this._read(function(x){var b=js(f,f.table.core.schema);return f.table.core.query({trans:x,values:!1,limit:f.limit,direction:f.dir==="prev"?"prev":void 0,query:{index:b,range:f.range}})}).then(function(x){var b=x.result;return b}).then(l);f.keysOnly=!f.isMatch;var v=[];return this.each(function(x,b){v.push(b.primaryKey)}).then(function(){return v}).then(l)},c.prototype.uniqueKeys=function(l){return this._ctx.unique="unique",this.keys(l)},c.prototype.firstKey=function(l){return this.limit(1).keys(function(f){return f[0]}).then(l)},c.prototype.lastKey=function(l){return this.reverse().firstKey(l)},c.prototype.distinct=function(){var l=this._ctx,f=l.index&&l.table.schema.idxByName[l.index];if(!f||!f.multi)return this;var v={};return ho(this._ctx,function(x){var b=x.primaryKey.toString(),w=m(v,b);return v[b]=!0,!w}),this},c.prototype.modify=function(l){var f=this,v=this._ctx;return this._write(function(x){var b;typeof l=="function"?b=l:b=function(se){return ql(se,l)};var w=v.table.core,L=w.schema.primaryKey,U=L.outbound,B=L.extractKey,K=200,J=f.db._options.modifyChunkSize;J&&(typeof J=="object"?K=J[w.name]||J["*"]||200:K=J);var ne=[],de=0,q=[],Z=function(se,ye){var _e=ye.failures,ce=ye.numFailures;de+=se-ce;for(var fe=0,Ue=o(_e);fe<Ue.length;fe++){var Ce=Ue[fe];ne.push(_e[Ce])}},ae=l===Jl;return f.clone().primaryKeys().then(function(se){var ye=vr(v)&&v.limit===1/0&&(typeof l!="function"||ae)&&{index:v.index,range:v.range},_e=function(ce){var fe=Math.min(K,se.length-ce),Ue=se.slice(ce,ce+fe);return(ae?Promise.resolve([]):w.getMany({trans:x,keys:Ue,cache:"immutable"})).then(function(Ce){var De=[],$e=[],At=U?[]:null,et=ae?Ue:[];if(!ae)for(var Ze=0;Ze<fe;++Ze){var ct=Ce[Ze],ht={value:Se(ct),primKey:se[ce+Ze]};b.call(ht,ht.value,ht)!==!1&&(ht.value==null?et.push(se[ce+Ze]):!U&&Pt(B(ct),B(ht.value))!==0?(et.push(se[ce+Ze]),De.push(ht.value)):($e.push(ht.value),U&&At.push(se[ce+Ze])))}return Promise.resolve(De.length>0&&w.mutate({trans:x,type:"add",values:De}).then(function(Kt){for(var tt in Kt.failures)et.splice(parseInt(tt),1);Z(De.length,Kt)})).then(function(){return($e.length>0||ye&&typeof l=="object")&&w.mutate({trans:x,type:"put",keys:At,values:$e,criteria:ye,changeSpec:typeof l!="function"&&l,isAdditionalChunk:ce>0}).then(function(Kt){return Z($e.length,Kt)})}).then(function(){return(et.length>0||ye&&ae)&&w.mutate({trans:x,type:"delete",keys:et,criteria:ye,isAdditionalChunk:ce>0}).then(function(Kt){return Ks(v.table,et,Kt)}).then(function(Kt){return Z(et.length,Kt)})}).then(function(){return se.length>ce+fe&&_e(ce+K)})})};return _e(0).then(function(){if(ne.length>0)throw new ut("Error modifying one or more objects",ne,de,q);return se.length})})})},c.prototype.delete=function(){var l=this._ctx,f=l.range;return vr(l)&&!l.table.schema.yProps&&(l.isPrimKey||f.type===3)?this._write(function(v){var x=l.table.core.schema.primaryKey,b=f;return l.table.core.count({trans:v,query:{index:x,range:b}}).then(function(w){return l.table.core.mutate({trans:v,type:"deleteRange",range:b}).then(function(L){var U=L.failures,B=L.numFailures;if(B)throw new ut("Could not delete some values",Object.keys(U).map(function(K){return U[K]}),w-B);return w-B})})}):this.modify(Jl)},c})(),Jl=function(c,l){return l.value=null};function Of(c){return us(Ff.prototype,function(f,v){this.db=c;var x=Wl,b=null;if(v)try{x=v()}catch(B){b=B}var w=f._ctx,L=w.table,U=L.hook.reading.fire;this._ctx={table:L,index:w.index,isPrimKey:!w.index||L.schema.primKey.keyPath&&w.index===L.schema.primKey.name,range:x,keysOnly:!1,dir:"next",unique:"",algorithm:null,filter:null,replayFilter:null,justLimit:!0,isMatch:null,offset:0,limit:1/0,error:b,or:w.or,valueMapper:U!==T?U:null}})}function Bf(c,l){return c<l?-1:c===l?0:1}function kf(c,l){return c>l?-1:c===l?0:1}function Pn(c,l,f){var v=c instanceof eu?new c.Collection(c):c;return v._ctx.error=f?new f(l):new TypeError(l),v}function yr(c){var l=new c.Collection(c,function(){return Ql("")});return l._addAlgorithm(function(){return!1}),l}function zf(c){return c==="next"?function(l){return l.toUpperCase()}:function(l){return l.toLowerCase()}}function Hf(c){return c==="next"?function(l){return l.toLowerCase()}:function(l){return l.toUpperCase()}}function Vf(c,l,f,v,x,b){for(var w=Math.min(c.length,v.length),L=-1,U=0;U<w;++U){var B=l[U];if(B!==v[U])return x(c[U],f[U])<0?c.substr(0,U)+f[U]+f.substr(U+1):x(c[U],v[U])<0?c.substr(0,U)+v[U]+f.substr(U+1):L>=0?c.substr(0,L)+l[L]+f.substr(L+1):null;x(c[U],B)<0&&(L=U)}return w<v.length&&b==="next"?c+f.substr(c.length):w<c.length&&b==="prev"?c.substr(0,f.length):L<0?null:c.substr(0,L)+v[L]+f.substr(L+1)}function Ys(c,l,f,v){var x,b,w,L,U,B,K,J=f.length;if(!f.every(function(Z){return typeof Z=="string"}))return Pn(c,on);function ne(Z){x=zf(Z),b=Hf(Z),w=Z==="next"?Bf:kf;var ae=f.map(function(se){return{lower:b(se),upper:x(se)}}).sort(function(se,ye){return w(se.lower,ye.lower)});L=ae.map(function(se){return se.upper}),U=ae.map(function(se){return se.lower}),B=Z,K=Z==="next"?"":v}ne("next");var de=new c.Collection(c,function(){return Ci(L[0],U[J-1]+v)});de._ondirectionchange=function(Z){ne(Z)};var q=0;return de._addAlgorithm(function(Z,ae,se){var ye=Z.key;if(typeof ye!="string")return!1;var _e=b(ye);if(l(_e,U,q))return!0;for(var ce=null,fe=q;fe<J;++fe){var Ue=Vf(ye,_e,L[fe],U[fe],w,B);Ue===null&&ce===null?q=fe+1:(ce===null||w(ce,Ue)>0)&&(ce=Ue)}return ae(ce!==null?function(){Z.continue(ce+K)}:se),!1}),de}function Ci(c,l,f,v){return{type:2,lower:c,upper:l,lowerOpen:f,upperOpen:v}}function Ql(c){return{type:1,lower:c,upper:c}}var eu=(function(){function c(){}return Object.defineProperty(c.prototype,"Collection",{get:function(){return this._ctx.table.db.Collection},enumerable:!1,configurable:!0}),c.prototype.between=function(l,f,v,x){v=v!==!1,x=x===!0;try{return this._cmp(l,f)>0||this._cmp(l,f)===0&&(v||x)&&!(v&&x)?yr(this):new this.Collection(this,function(){return Ci(l,f,!v,!x)})}catch{return Pn(this,jt)}},c.prototype.equals=function(l){return l==null?Pn(this,jt):new this.Collection(this,function(){return Ql(l)})},c.prototype.above=function(l){return l==null?Pn(this,jt):new this.Collection(this,function(){return Ci(l,void 0,!0)})},c.prototype.aboveOrEqual=function(l){return l==null?Pn(this,jt):new this.Collection(this,function(){return Ci(l,void 0,!1)})},c.prototype.below=function(l){return l==null?Pn(this,jt):new this.Collection(this,function(){return Ci(void 0,l,!1,!0)})},c.prototype.belowOrEqual=function(l){return l==null?Pn(this,jt):new this.Collection(this,function(){return Ci(void 0,l)})},c.prototype.startsWith=function(l){return typeof l!="string"?Pn(this,on):this.between(l,l+Zt,!0,!0)},c.prototype.startsWithIgnoreCase=function(l){return l===""?this.startsWith(l):Ys(this,function(f,v){return f.indexOf(v[0])===0},[l],Zt)},c.prototype.equalsIgnoreCase=function(l){return Ys(this,function(f,v){return f===v[0]},[l],"")},c.prototype.anyOfIgnoreCase=function(){var l=xe.apply(he,arguments);return l.length===0?yr(this):Ys(this,function(f,v){return v.indexOf(f)!==-1},l,"")},c.prototype.startsWithAnyOfIgnoreCase=function(){var l=xe.apply(he,arguments);return l.length===0?yr(this):Ys(this,function(f,v){return v.some(function(x){return f.indexOf(x)===0})},l,Zt)},c.prototype.anyOf=function(){var l=this,f=xe.apply(he,arguments),v=this._cmp;try{f.sort(v)}catch{return Pn(this,jt)}if(f.length===0)return yr(this);var x=new this.Collection(this,function(){return Ci(f[0],f[f.length-1])});x._ondirectionchange=function(w){v=w==="next"?l._ascending:l._descending,f.sort(v)};var b=0;return x._addAlgorithm(function(w,L,U){for(var B=w.key;v(B,f[b])>0;)if(++b,b===f.length)return L(U),!1;return v(B,f[b])===0?!0:(L(function(){w.continue(f[b])}),!1)}),x},c.prototype.notEqual=function(l){return this.inAnyRange([[fn,l],[l,this.db._maxKey]],{includeLowers:!1,includeUppers:!1})},c.prototype.noneOf=function(){var l=xe.apply(he,arguments);if(l.length===0)return new this.Collection(this);try{l.sort(this._ascending)}catch{return Pn(this,jt)}var f=l.reduce(function(v,x){return v?v.concat([[v[v.length-1][1],x]]):[[fn,x]]},null);return f.push([l[l.length-1],this.db._maxKey]),this.inAnyRange(f,{includeLowers:!1,includeUppers:!1})},c.prototype.inAnyRange=function(l,f){var v=this,x=this._cmp,b=this._ascending,w=this._descending,L=this._min,U=this._max;if(l.length===0)return yr(this);if(!l.every(function(fe){return fe[0]!==void 0&&fe[1]!==void 0&&b(fe[0],fe[1])<=0}))return Pn(this,"First argument to inAnyRange() must be an Array of two-value Arrays [lower,upper] where upper must not be lower than lower",me.InvalidArgument);var B=!f||f.includeLowers!==!1,K=f&&f.includeUppers===!0;function J(fe,Ue){for(var Ce=0,De=fe.length;Ce<De;++Ce){var $e=fe[Ce];if(x(Ue[0],$e[1])<0&&x(Ue[1],$e[0])>0){$e[0]=L($e[0],Ue[0]),$e[1]=U($e[1],Ue[1]);break}}return Ce===De&&fe.push(Ue),fe}var ne=b;function de(fe,Ue){return ne(fe[0],Ue[0])}var q;try{q=l.reduce(J,[]),q.sort(de)}catch{return Pn(this,jt)}var Z=0,ae=K?function(fe){return b(fe,q[Z][1])>0}:function(fe){return b(fe,q[Z][1])>=0},se=B?function(fe){return w(fe,q[Z][0])>0}:function(fe){return w(fe,q[Z][0])>=0};function ye(fe){return!ae(fe)&&!se(fe)}var _e=ae,ce=new this.Collection(this,function(){return Ci(q[0][0],q[q.length-1][1],!B,!K)});return ce._ondirectionchange=function(fe){fe==="next"?(_e=ae,ne=b):(_e=se,ne=w),q.sort(de)},ce._addAlgorithm(function(fe,Ue,Ce){for(var De=fe.key;_e(De);)if(++Z,Z===q.length)return Ue(Ce),!1;return ye(De)?!0:(v._cmp(De,q[Z][1])===0||v._cmp(De,q[Z][0])===0||Ue(function(){ne===b?fe.continue(q[Z][0]):fe.continue(q[Z][1])}),!1)}),ce},c.prototype.startsWithAnyOf=function(){var l=xe.apply(he,arguments);return l.every(function(f){return typeof f=="string"})?l.length===0?yr(this):this.inAnyRange(l.map(function(f){return[f,f+Zt]})):Pn(this,"startsWithAnyOf() only works with strings")},c})();function Gf(c){return us(eu.prototype,function(f,v,x){if(this.db=c,this._ctx={table:f,index:v===":id"?null:v,or:x},this._cmp=this._ascending=Pt,this._descending=function(b,w){return Pt(w,b)},this._max=function(b,w){return Pt(b,w)>0?b:w},this._min=function(b,w){return Pt(b,w)<0?b:w},this._IDBKeyRange=c._deps.IDBKeyRange,!this._IDBKeyRange)throw new me.MissingAPI})}function Vn(c){return V(function(l){return hs(l),c(l.target.error),!1})}function hs(c){c.stopPropagation&&c.stopPropagation(),c.preventDefault&&c.preventDefault()}var $s="storagemutated",po="x-storagemutated-1",Pi=ls(null,$s),Wf=(function(){function c(){}return c.prototype._lock=function(){return F(!qe.global),++this._reculock,this._reculock===1&&!qe.global&&(qe.lockOwnerFor=this),this},c.prototype._unlock=function(){if(F(!qe.global),--this._reculock===0)for(qe.global||(qe.lockOwnerFor=null);this._blockedFuncs.length>0&&!this._locked();){var l=this._blockedFuncs.shift();try{Mt(l[1],l[0])}catch{}}return this},c.prototype._locked=function(){return this._reculock&&qe.lockOwnerFor!==this},c.prototype.create=function(l){var f=this;if(!this.mode)return this;var v=this.db.idbdb,x=this.db._state.dbOpenError;if(F(!this.idbtrans),!l&&!v)switch(x&&x.name){case"DatabaseClosedError":throw new me.DatabaseClosed(x);case"MissingAPIError":throw new me.MissingAPI(x.message,x);default:throw new me.OpenFailed(x)}if(!this.active)throw new me.TransactionInactive;return F(this._completion._state===null),l=this.idbtrans=l||(this.db.core?this.db.core.transaction(this.storeNames,this.mode,{durability:this.chromeTransactionDurability}):v.transaction(this.storeNames,this.mode,{durability:this.chromeTransactionDurability})),l.onerror=V(function(b){hs(b),f._reject(l.error)}),l.onabort=V(function(b){hs(b),f.active&&f._reject(new me.Abort(l.error)),f.active=!1,f.on("abort").fire(b)}),l.oncomplete=V(function(){f.active=!1,f._resolve(),"mutatedParts"in l&&Pi.storagemutated.fire(l.mutatedParts)}),this},c.prototype._promise=function(l,f,v){var x=this;if(l==="readwrite"&&this.mode!=="readwrite")return Ct(new me.ReadOnly("Transaction is readonly"));if(!this.active)return Ct(new me.TransactionInactive);if(this._locked())return new Ie(function(w,L){x._blockedFuncs.push([function(){x._promise(l,f,v).then(w,L)},qe])});if(v)return Ke(function(){var w=new Ie(function(L,U){x._lock();var B=f(L,U,x);B&&B.then&&B.then(L,U)});return w.finally(function(){return x._unlock()}),w._lib=!0,w});var b=new Ie(function(w,L){var U=f(w,L,x);U&&U.then&&U.then(w,L)});return b._lib=!0,b},c.prototype._root=function(){return this.parent?this.parent._root():this},c.prototype.waitFor=function(l){var f=this._root(),v=Ie.resolve(l);if(f._waitingFor)f._waitingFor=f._waitingFor.then(function(){return v});else{f._waitingFor=v,f._waitingQueue=[];var x=f.idbtrans.objectStore(f.storeNames[0]);(function w(){for(++f._spinCount;f._waitingQueue.length;)f._waitingQueue.shift()();f._waitingFor&&(x.get(-1/0).onsuccess=w)})()}var b=f._waitingFor;return new Ie(function(w,L){v.then(function(U){return f._waitingQueue.push(V(w.bind(null,U)))},function(U){return f._waitingQueue.push(V(L.bind(null,U)))}).finally(function(){f._waitingFor===b&&(f._waitingFor=null)})})},c.prototype.abort=function(){this.active&&(this.active=!1,this.idbtrans&&this.idbtrans.abort(),this._reject(new me.Abort))},c.prototype.table=function(l){var f=this._memoizedTables||(this._memoizedTables={});if(m(f,l))return f[l];var v=this.schema[l];if(!v)throw new me.NotFound("Table "+l+" not part of transaction");var x=new this.db.Table(l,v,this);return x.core=this.db.core.table(l),f[l]=x,x},c})();function Xf(c){return us(Wf.prototype,function(f,v,x,b,w){var L=this;f!=="readonly"&&v.forEach(function(U){var B,K=(B=x[U])===null||B===void 0?void 0:B.yProps;K&&(v=v.concat(K.map(function(J){return J.updatesTable})))}),this.db=c,this.mode=f,this.storeNames=v,this.schema=x,this.chromeTransactionDurability=b,this.idbtrans=null,this.on=ls(this,"complete","error","abort"),this.parent=w||null,this.active=!0,this._reculock=0,this._blockedFuncs=[],this._resolve=null,this._reject=null,this._waitingFor=null,this._waitingQueue=null,this._spinCount=0,this._completion=new Ie(function(U,B){L._resolve=U,L._reject=B}),this._completion.then(function(){L.active=!1,L.on.complete.fire()},function(U){var B=L.active;return L.active=!1,L.on.error.fire(U),L.parent?L.parent._reject(U):B&&L.idbtrans&&L.idbtrans.abort(),Ct(U)})})}function mo(c,l,f,v,x,b,w,L){return{name:c,keyPath:l,unique:f,multi:v,auto:x,compound:b,src:(f&&!w?"&":"")+(v?"*":"")+(x?"++":"")+tu(l),type:L}}function tu(c){return typeof c=="string"?c:c?"["+[].join.call(c,"+")+"]":""}function go(c,l,f){return{name:c,primKey:l,indexes:f,mappedClass:null,idxByName:z(f,function(v){return[v.name,v]})}}function Kf(c){return c.length===1?c[0]:c}var fs=function(c){try{return c.only([[]]),fs=function(){return[[]]},[[]]}catch{return fs=function(){return Zt},Zt}};function _o(c){return c==null?function(){}:typeof c=="string"?jf(c):function(l){return R(l,c)}}function jf(c){var l=c.split(".");return l.length===1?function(f){return f[c]}:function(f){return R(f,c)}}function nu(c){return[].slice.call(c)}var qf=0;function ds(c){return c==null?":id":typeof c=="string"?c:"[".concat(c.join("+"),"]")}function Yf(c,l,f){function v(ne,de){var q=nu(ne.objectStoreNames),Z=q.length>0?de.objectStore(q[0]):{};return{schema:{name:ne.name,tables:q.map(function(ae){return de.objectStore(ae)}).map(function(ae){var se=ae.keyPath,ye=ae.autoIncrement,_e=u(se),ce=se==null,fe={},Ue={name:ae.name,primaryKey:{name:null,isPrimaryKey:!0,outbound:ce,compound:_e,keyPath:se,autoIncrement:ye,unique:!0,extractKey:_o(se)},indexes:nu(ae.indexNames).map(function(Ce){return ae.index(Ce)}).map(function(Ce){var De=Ce.name,$e=Ce.unique,At=Ce.multiEntry,et=Ce.keyPath,Ze=u(et),ct={name:De,compound:Ze,keyPath:et,unique:$e,multiEntry:At,extractKey:_o(et)};return fe[ds(et)]=ct,ct}),getIndexByKeyPath:function(Ce){return fe[ds(Ce)]}};return fe[":id"]=Ue.primaryKey,se!=null&&(fe[ds(se)]=Ue.primaryKey),Ue})},hasGetAll:q.length>0&&"getAll"in Z&&!(typeof navigator<"u"&&/Safari/.test(navigator.userAgent)&&!/(Chrome\/|Edge\/)/.test(navigator.userAgent)&&[].concat(navigator.userAgent.match(/Safari\/(\d*)/))[1]<604),hasIdb3Features:"getAllRecords"in Z}}function x(ne){if(ne.type===3)return null;if(ne.type===4)throw new Error("Cannot convert never type to IDBKeyRange");var de=ne.lower,q=ne.upper,Z=ne.lowerOpen,ae=ne.upperOpen,se=de===void 0?q===void 0?null:l.upperBound(q,!!ae):q===void 0?l.lowerBound(de,!!Z):l.bound(de,q,!!Z,!!ae);return se}function b(ne){var de=ne.name;function q(se){var ye=se.trans,_e=se.type,ce=se.keys,fe=se.values,Ue=se.range;return new Promise(function(Ce,De){Ce=V(Ce);var $e=ye.objectStore(de),At=$e.keyPath==null,et=_e==="put"||_e==="add";if(!et&&_e!=="delete"&&_e!=="deleteRange")throw new Error("Invalid operation type: "+_e);var Ze=(ce||fe||{length:1}).length;if(ce&&fe&&ce.length!==fe.length)throw new Error("Given keys array must have same length as given values array.");if(Ze===0)return Ce({numFailures:0,failures:{},results:[],lastResult:void 0});var ct,ht=[],Kt=[],tt=0,en=function(cn){++tt,hs(cn)};if(_e==="deleteRange"){if(Ue.type===4)return Ce({numFailures:tt,failures:Kt,results:[],lastResult:void 0});Ue.type===3?ht.push(ct=$e.clear()):ht.push(ct=$e.delete(x(Ue)))}else{var Un=et?At?[fe,ce]:[fe,null]:[ce,null],vn=Un[0],Zi=Un[1];if(et)for(var pn=0;pn<Ze;++pn)ht.push(ct=Zi&&Zi[pn]!==void 0?$e[_e](vn[pn],Zi[pn]):$e[_e](vn[pn])),ct.onerror=en;else for(var pn=0;pn<Ze;++pn)ht.push(ct=$e[_e](vn[pn])),ct.onerror=en}var Nn=function(cn){var Ji=cn.target.result;ht.forEach(function(Gn,ca){return Gn.error!=null&&(Kt[ca]=Gn.error)}),Ce({numFailures:tt,failures:Kt,results:_e==="delete"?ce:ht.map(function(Gn){return Gn.result}),lastResult:Ji})};ct.onerror=function(cn){en(cn),Nn(cn)},ct.onsuccess=Nn})}function Z(se){var ye=se.trans,_e=se.values,ce=se.query,fe=se.reverse,Ue=se.unique;return new Promise(function(Ce,De){Ce=V(Ce);var $e=ce.index,At=ce.range,et=ye.objectStore(de),Ze=$e.isPrimaryKey?et:et.index($e.name),ct=fe?Ue?"prevunique":"prev":Ue?"nextunique":"next",ht=_e||!("openKeyCursor"in Ze)?Ze.openCursor(x(At),ct):Ze.openKeyCursor(x(At),ct);ht.onerror=Vn(De),ht.onsuccess=V(function(Kt){var tt=ht.result;if(!tt){Ce(null);return}tt.___id=++qf,tt.done=!1;var en=tt.continue.bind(tt),Un=tt.continuePrimaryKey;Un&&(Un=Un.bind(tt));var vn=tt.advance.bind(tt),Zi=function(){throw new Error("Cursor not started")},pn=function(){throw new Error("Cursor not stopped")};tt.trans=ye,tt.stop=tt.continue=tt.continuePrimaryKey=tt.advance=Zi,tt.fail=V(De),tt.next=function(){var Nn=this,cn=1;return this.start(function(){return cn--?Nn.continue():Nn.stop()}).then(function(){return Nn})},tt.start=function(Nn){var cn=new Promise(function(Gn,ca){Gn=V(Gn),ht.onerror=Vn(ca),tt.fail=ca,tt.stop=function(Od){tt.stop=tt.continue=tt.continuePrimaryKey=tt.advance=pn,Gn(Od)}}),Ji=function(){if(ht.result)try{Nn()}catch(Gn){tt.fail(Gn)}else tt.done=!0,tt.start=function(){throw new Error("Cursor behind last entry")},tt.stop()};return ht.onsuccess=V(function(Gn){ht.onsuccess=Ji,Ji()}),tt.continue=en,tt.continuePrimaryKey=Un,tt.advance=vn,Ji(),cn},Ce(tt)},De)})}function ae(se,ye){return function(_e){return new Promise(function(ce,fe){var Ue;ce=V(ce);var Ce=_e.trans,De=_e.values,$e=_e.limit,At=_e.query,et=(Ue=_e.direction)!==null&&Ue!==void 0?Ue:"next",Ze=$e===1/0?void 0:$e,ct=At.index,ht=At.range,Kt=Ce.objectStore(de),tt=ct.isPrimaryKey?Kt:Kt.index(ct.name),en=x(ht);if($e===0)return ce({result:[]});if(ye){var Un={query:en,count:Ze,direction:et},vn=De?tt.getAll(Un):tt.getAllKeys(Un);vn.onsuccess=function(cn){return ce({result:cn.target.result})},vn.onerror=Vn(fe)}else if(se&&et==="next"){var vn=De?tt.getAll(en,Ze):tt.getAllKeys(en,Ze);vn.onsuccess=function(Ji){return ce({result:Ji.target.result})},vn.onerror=Vn(fe)}else{var Zi=0,pn=De||!("openKeyCursor"in tt)?tt.openCursor(en,et):tt.openKeyCursor(en,et),Nn=[];pn.onsuccess=function(){var cn=pn.result;if(!cn)return ce({result:Nn});if(Nn.push(De?cn.value:cn.primaryKey),++Zi===$e)return ce({result:Nn});cn.continue()},pn.onerror=Vn(fe)}})}}return{name:de,schema:ne,mutate:q,getMany:function(se){var ye=se.trans,_e=se.keys;return new Promise(function(ce,fe){ce=V(ce);for(var Ue=ye.objectStore(de),Ce=_e.length,De=new Array(Ce),$e=0,At=0,et,Ze=function(tt){var en=tt.target;(De[en._pos]=en.result)!=null,++At===$e&&ce(De)},ct=Vn(fe),ht=0;ht<Ce;++ht){var Kt=_e[ht];Kt!=null&&(et=Ue.get(_e[ht]),et._pos=ht,et.onsuccess=Ze,et.onerror=ct,++$e)}$e===0&&ce(De)})},get:function(se){var ye=se.trans,_e=se.key;return new Promise(function(ce,fe){ce=V(ce);var Ue=ye.objectStore(de),Ce=Ue.get(_e);Ce.onsuccess=function(De){return ce(De.target.result)},Ce.onerror=Vn(fe)})},query:ae(U,B),openCursor:Z,count:function(se){var ye=se.query,_e=se.trans,ce=ye.index,fe=ye.range;return new Promise(function(Ue,Ce){var De=_e.objectStore(de),$e=ce.isPrimaryKey?De:De.index(ce.name),At=x(fe),et=At?$e.count(At):$e.count();et.onsuccess=V(function(Ze){return Ue(Ze.target.result)}),et.onerror=Vn(Ce)})}}}var w=v(c,f),L=w.schema,U=w.hasGetAll,B=w.hasIdb3Features,K=L.tables.map(function(ne){return b(ne)}),J={};return K.forEach(function(ne){return J[ne.name]=ne}),{stack:"dbcore",transaction:c.transaction.bind(c),table:function(ne){var de=J[ne];if(!de)throw new Error("Table '".concat(ne,"' not found"));return J[ne]},MIN_KEY:-1/0,MAX_KEY:fs(l),schema:L}}function $f(c,l){return l.reduce(function(f,v){var x=v.create;return i(i({},f),x(f))},c)}function Zf(c,l,f,v){var x=f.IDBKeyRange;f.indexedDB;var b=$f(Yf(l,x,v),c.dbcore);return{dbcore:b}}function Zs(c,l){var f=l.db,v=Zf(c._middlewares,f,c._deps,l);c.core=v.dbcore,c.tables.forEach(function(x){var b=x.name;c.core.schema.tables.some(function(w){return w.name===b})&&(x.core=c.core.table(b),c[b]instanceof c.Table&&(c[b].core=x.core))})}function Js(c,l,f,v){f.forEach(function(x){var b=v[x];l.forEach(function(w){var L=C(w,x);(!L||"value"in L&&L.value===void 0)&&(w===c.Transaction.prototype||w instanceof c.Transaction?M(w,x,{get:function(){return this.table(x)},set:function(U){S(this,x,{value:U,writable:!0,configurable:!0,enumerable:!0})}}):w[x]=new c.Table(x,b))})})}function vo(c,l){l.forEach(function(f){for(var v in f)f[v]instanceof c.Table&&delete f[v]})}function Jf(c,l){return c._cfg.version-l._cfg.version}function Qf(c,l,f,v){var x=c._dbSchema;f.objectStoreNames.contains("$meta")&&!x.$meta&&(x.$meta=go("$meta",ru("")[0],[]),c._storeNames.push("$meta"));var b=c._createTransaction("readwrite",c._storeNames,x);b.create(f),b._completion.catch(v);var w=b._reject.bind(b),L=qe.transless||qe;Ke(function(){if(qe.trans=b,qe.transless=L,l===0)o(x).forEach(function(U){xo(f,U,x[U].primKey,x[U].indexes)}),Zs(c,f),Ie.follow(function(){return c.on.populate.fire(b)}).catch(w);else return Zs(c,f),td(c,b,l).then(function(U){return nd(c,U,b,f)}).catch(w)})}function ed(c,l){iu(c._dbSchema,l),l.db.version%10===0&&!l.objectStoreNames.contains("$meta")&&l.db.createObjectStore("$meta").add(Math.ceil(l.db.version/10-1),"version");var f=ea(c,c.idbdb,l);ta(c,c._dbSchema,l);for(var v=yo(f,c._dbSchema),x=function(B){if(B.change.length||B.recreate)return console.warn("Unable to patch indexes of table ".concat(B.name," because it has changes on the type of index or primary key.")),{value:void 0};var K=l.objectStore(B.name);B.add.forEach(function(J){Be&&console.debug("Dexie upgrade patch: Creating missing index ".concat(B.name,".").concat(J.src)),Qs(K,J)})},b=0,w=v.change;b<w.length;b++){var L=w[b],U=x(L);if(typeof U=="object")return U.value}}function td(c,l,f){return l.storeNames.includes("$meta")?l.table("$meta").get("version").then(function(v){return v??f}):Ie.resolve(f)}function nd(c,l,f,v){var x=[],b=c._versions,w=c._dbSchema=ea(c,c.idbdb,v),L=b.filter(function(B){return B._cfg.version>=l});if(L.length===0)return Ie.resolve();L.forEach(function(B){x.push(function(){var K=w,J=B._cfg.dbschema;ta(c,K,v),ta(c,J,v),w=c._dbSchema=J;var ne=yo(K,J);ne.add.forEach(function(ye){xo(v,ye[0],ye[1].primKey,ye[1].indexes)}),ne.change.forEach(function(ye){if(ye.recreate)throw new me.Upgrade("Not yet support for changing primary key");var _e=v.objectStore(ye.name);ye.add.forEach(function(ce){return Qs(_e,ce)}),ye.change.forEach(function(ce){_e.deleteIndex(ce.name),Qs(_e,ce)}),ye.del.forEach(function(ce){return _e.deleteIndex(ce)})});var de=B._cfg.contentUpgrade;if(de&&B._cfg.version>l){Zs(c,v),f._memoizedTables={};var q=Y(J);ne.del.forEach(function(ye){q[ye]=K[ye]}),vo(c,[c.Transaction.prototype]),Js(c,[c.Transaction.prototype],o(q),q),f.schema=q;var Z=Ve(de);Z&&gt();var ae,se=Ie.follow(function(){if(ae=de(f),ae&&Z){var ye=Et.bind(null,null);ae.then(ye,ye)}});return ae&&typeof ae.then=="function"?Ie.resolve(ae):se.then(function(){return ae})}}),x.push(function(K){var J=B._cfg.dbschema;id(J,K),vo(c,[c.Transaction.prototype]),Js(c,[c.Transaction.prototype],c._storeNames,c._dbSchema),f.schema=c._dbSchema}),x.push(function(K){c.idbdb.objectStoreNames.contains("$meta")&&(Math.ceil(c.idbdb.version/10)===B._cfg.version?(c.idbdb.deleteObjectStore("$meta"),delete c._dbSchema.$meta,c._storeNames=c._storeNames.filter(function(J){return J!=="$meta"})):K.objectStore("$meta").put(B._cfg.version,"version"))})});function U(){return x.length?Ie.resolve(x.shift()(f.idbtrans)).then(U):Ie.resolve()}return U().then(function(){iu(w,v)})}function yo(c,l){var f={del:[],add:[],change:[]},v;for(v in c)l[v]||f.del.push(v);for(v in l){var x=c[v],b=l[v];if(!x)f.add.push([v,b]);else{var w={name:v,def:b,recreate:!1,del:[],add:[],change:[]};if(""+(x.primKey.keyPath||"")!=""+(b.primKey.keyPath||"")||x.primKey.auto!==b.primKey.auto)w.recreate=!0,f.change.push(w);else{var L=x.idxByName,U=b.idxByName,B=void 0;for(B in L)U[B]||w.del.push(B);for(B in U){var K=L[B],J=U[B];K?K.src!==J.src&&w.change.push(J):w.add.push(J)}(w.del.length>0||w.add.length>0||w.change.length>0)&&f.change.push(w)}}}return f}function xo(c,l,f,v){var x=c.db.createObjectStore(l,f.keyPath?{keyPath:f.keyPath,autoIncrement:f.auto}:{autoIncrement:f.auto});return v.forEach(function(b){return Qs(x,b)}),x}function iu(c,l){o(c).forEach(function(f){l.db.objectStoreNames.contains(f)||(Be&&console.debug("Dexie: Creating missing table",f),xo(l,f,c[f].primKey,c[f].indexes))})}function id(c,l){[].slice.call(l.db.objectStoreNames).forEach(function(f){return c[f]==null&&l.db.deleteObjectStore(f)})}function Qs(c,l){c.createIndex(l.name,l.keyPath,{unique:l.unique,multiEntry:l.multi})}function ea(c,l,f){var v={},x=E(l.objectStoreNames,0);return x.forEach(function(b){for(var w=f.objectStore(b),L=w.keyPath,U=mo(tu(L),L||"",!0,!1,!!w.autoIncrement,L&&typeof L!="string",!0),B=[],K=0;K<w.indexNames.length;++K){var J=w.index(w.indexNames[K]);L=J.keyPath;var ne=mo(J.name,L,!!J.unique,!!J.multiEntry,!1,L&&typeof L!="string",!1);B.push(ne)}v[b]=go(b,U,B)}),v}function rd(c,l,f){c.verno=l.version/10;var v=c._dbSchema=ea(c,l,f);c._storeNames=E(l.objectStoreNames,0),Js(c,[c._allTables],o(v),v)}function sd(c,l){var f=ea(c,c.idbdb,l),v=yo(f,c._dbSchema);return!(v.add.length||v.change.some(function(x){return x.add.length||x.change.length}))}function ta(c,l,f){for(var v=f.db.objectStoreNames,x=0;x<v.length;++x){var b=v[x],w=f.objectStore(b);c._hasGetAll="getAll"in w;for(var L=0;L<w.indexNames.length;++L){var U=w.indexNames[L],B=w.index(U).keyPath,K=typeof B=="string"?B:"["+E(B).join("+")+"]";if(l[b]){var J=l[b].idxByName[K];J&&(J.name=U,delete l[b].idxByName[K],l[b].idxByName[U]=J)}}}typeof navigator<"u"&&/Safari/.test(navigator.userAgent)&&!/(Chrome\/|Edge\/)/.test(navigator.userAgent)&&a.WorkerGlobalScope&&a instanceof a.WorkerGlobalScope&&[].concat(navigator.userAgent.match(/Safari\/(\d*)/))[1]<604&&(c._hasGetAll=!1)}function ru(c){return c.split(",").map(function(l,f){var v,x=l.split(":"),b=(v=x[1])===null||v===void 0?void 0:v.trim();l=x[0].trim();var w=l.replace(/([&*]|\+\+)/g,""),L=/^\[/.test(w)?w.match(/^\[(.*)\]$/)[1].split("+"):w;return mo(w,L||null,/\&/.test(l),/\*/.test(l),/\+\+/.test(l),u(L),f===0,b)})}var ad=(function(){function c(){}return c.prototype._createTableSchema=function(l,f,v){return go(l,f,v)},c.prototype._parseIndexSyntax=function(l){return ru(l)},c.prototype._parseStoresSpec=function(l,f){var v=this;o(l).forEach(function(x){if(l[x]!==null){var b=v._parseIndexSyntax(l[x]),w=b.shift();if(!w)throw new me.Schema("Invalid schema for table "+x+": "+l[x]);if(w.unique=!0,w.multi)throw new me.Schema("Primary key cannot be multiEntry*");b.forEach(function(U){if(U.auto)throw new me.Schema("Only primary key can be marked as autoIncrement (++)");if(!U.keyPath)throw new me.Schema("Index must have a name and cannot be an empty string")});var L=v._createTableSchema(x,w,b);f[x]=L}})},c.prototype.stores=function(l){var f=this.db;this._cfg.storesSource=this._cfg.storesSource?h(this._cfg.storesSource,l):l;var v=f._versions,x={},b={};return v.forEach(function(w){h(x,w._cfg.storesSource),b=w._cfg.dbschema={},w._parseStoresSpec(x,b)}),f._dbSchema=b,vo(f,[f._allTables,f,f.Transaction.prototype]),Js(f,[f._allTables,f,f.Transaction.prototype,this._cfg.tables],o(b),b),f._storeNames=o(b),this},c.prototype.upgrade=function(l){return this._cfg.contentUpgrade=Xe(this._cfg.contentUpgrade||N,l),this},c})();function od(c){return us(ad.prototype,function(f){this.db=c,this._cfg={version:f,storesSource:null,dbschema:{},tables:{},contentUpgrade:null}})}var ps=cd();function cd(){if(typeof FinalizationRegistry<"u"&&typeof WeakRef<"u"){var c=new Set,l=new FinalizationRegistry(function(w){c.delete(w)}),f=function(){return Array.from(c).map(function(w){return w.deref()}).filter(function(w){return w!==void 0})},v=function(w){var L=new WeakRef(w._novip);if(c.add(L),l.register(w._novip,L,L),c.size>w._options.maxConnections){var U=c.values().next().value;c.delete(U),l.unregister(U)}},x=function(w){if(w)for(var L=c.values(),U=L.next();!U.done;){var B=U.value;if(B.deref()===w._novip){c.delete(B),l.unregister(B);return}U=L.next()}};return{toArray:f,add:v,remove:x}}else{var b=[],f=function(){return b},v=function(B){b.push(B._novip)},x=function(B){if(B){var K=b.indexOf(B._novip);K!==-1&&b.splice(K,1)}};return{toArray:f,add:v,remove:x}}}function Mo(c,l){var f=c._dbNamesDB;return f||(f=c._dbNamesDB=new pi(Ln,{addons:[],indexedDB:c,IDBKeyRange:l}),f.version(1).stores({dbnames:"name"})),f.table("dbnames")}function So(c){return c&&typeof c.databases=="function"}function ld(c){var l=c.indexedDB,f=c.IDBKeyRange;return So(l)?Promise.resolve(l.databases()).then(function(v){return v.map(function(x){return x.name}).filter(function(x){return x!==Ln})}):Mo(l,f).toCollection().primaryKeys()}function ud(c,l){var f=c.indexedDB,v=c.IDBKeyRange;!So(f)&&l!==Ln&&Mo(f,v).put({name:l}).catch(N)}function hd(c,l){var f=c.indexedDB,v=c.IDBKeyRange;!So(f)&&l!==Ln&&Mo(f,v).delete(l).catch(N)}function bo(c){return Ke(function(){return qe.letThrough=!0,c()})}function fd(){var c=!navigator.userAgentData&&/Safari\//.test(navigator.userAgent)&&!/Chrom(e|ium)\//.test(navigator.userAgent);if(!c||!indexedDB.databases)return Promise.resolve();var l;return new Promise(function(f){var v=function(){return indexedDB.databases().finally(f)};l=setInterval(v,100),v()}).finally(function(){return clearInterval(l)})}var Eo;function To(c){return!("from"in c)}var dn=function(c,l){if(this)h(this,arguments.length?{d:1,from:c,to:arguments.length>1?l:c}:{d:0});else{var f=new dn;return c&&"d"in c&&h(f,c),f}};_(dn.prototype,(Eo={add:function(c){return gs(this,c),this},addKey:function(c){return ms(this,c,c),this},addKeys:function(c){var l=this;return c.forEach(function(f){return ms(l,f,f)}),this},hasKey:function(c){var l=na(this).next(c).value;return l&&Pt(l.from,c)<=0&&Pt(l.to,c)>=0}},Eo[_t]=function(){return na(this)},Eo));function ms(c,l,f){var v=Pt(l,f);if(!isNaN(v)){if(v>0)throw RangeError();if(To(c))return h(c,{from:l,to:f,d:1});var x=c.l,b=c.r;if(Pt(f,c.from)<0)return x?ms(x,l,f):c.l={from:l,to:f,d:1,l:null,r:null},au(c);if(Pt(l,c.to)>0)return b?ms(b,l,f):c.r={from:l,to:f,d:1,l:null,r:null},au(c);Pt(l,c.from)<0&&(c.from=l,c.l=null,c.d=b?b.d+1:1),Pt(f,c.to)>0&&(c.to=f,c.r=null,c.d=c.l?c.l.d+1:1);var w=!c.r;x&&!c.l&&gs(c,x),b&&w&&gs(c,b)}}function gs(c,l){function f(v,x){var b=x.from,w=x.to,L=x.l,U=x.r;ms(v,b,w),L&&f(v,L),U&&f(v,U)}To(l)||f(c,l)}function su(c,l){var f=na(l),v=f.next();if(v.done)return!1;for(var x=v.value,b=na(c),w=b.next(x.from),L=w.value;!v.done&&!w.done;){if(Pt(L.from,x.to)<=0&&Pt(L.to,x.from)>=0)return!0;Pt(x.from,L.from)<0?x=(v=f.next(L.from)).value:L=(w=b.next(x.from)).value}return!1}function na(c){var l=To(c)?null:{s:0,n:c};return{next:function(f){for(var v=arguments.length>0;l;)switch(l.s){case 0:if(l.s=1,v)for(;l.n.l&&Pt(f,l.n.from)<0;)l={up:l,n:l.n.l,s:1};else for(;l.n.l;)l={up:l,n:l.n.l,s:1};case 1:if(l.s=2,!v||Pt(f,l.n.to)<=0)return{value:l.n,done:!1};case 2:if(l.n.r){l.s=3,l={up:l,n:l.n.r,s:0};continue}case 3:l=l.up}return{done:!0}}}}function au(c){var l,f,v=(((l=c.r)===null||l===void 0?void 0:l.d)||0)-(((f=c.l)===null||f===void 0?void 0:f.d)||0),x=v>1?"r":v<-1?"l":"";if(x){var b=x==="r"?"l":"r",w=i({},c),L=c[x];c.from=L.from,c.to=L.to,c[x]=L[x],w[x]=L[b],c[b]=w,w.d=ou(w)}c.d=ou(c)}function ou(c){var l=c.r,f=c.l;return(l?f?Math.max(l.d,f.d):l.d:f?f.d:0)+1}function ia(c,l){return o(l).forEach(function(f){c[f]?gs(c[f],l[f]):c[f]=pe(l[f])}),c}function wo(c,l){return c.all||l.all||Object.keys(c).some(function(f){return l[f]&&su(l[f],c[f])})}var Yi={},Ao={},Ro=!1;function ra(c,l){ia(Ao,c),Ro||(Ro=!0,setTimeout(function(){Ro=!1;var f=Ao;Ao={},Co(f,!1)},0))}function Co(c,l){l===void 0&&(l=!1);var f=new Set;if(c.all)for(var v=0,x=Object.values(Yi);v<x.length;v++){var b=x[v];cu(b,c,f,l)}else for(var w in c){var L=/^idb\:\/\/(.*)\/(.*)\//.exec(w);if(L){var U=L[1],B=L[2],b=Yi["idb://".concat(U,"/").concat(B)];b&&cu(b,c,f,l)}}f.forEach(function(K){return K()})}function cu(c,l,f,v){for(var x=[],b=0,w=Object.entries(c.queries.query);b<w.length;b++){for(var L=w[b],U=L[0],B=L[1],K=[],J=0,ne=B;J<ne.length;J++){var de=ne[J];wo(l,de.obsSet)?de.subscribers.forEach(function(se){return f.add(se)}):v&&K.push(de)}v&&x.push([U,K])}if(v)for(var q=0,Z=x;q<Z.length;q++){var ae=Z[q],U=ae[0],K=ae[1];c.queries.query[U]=K}}function dd(c){var l=c._state,f=c._deps.indexedDB;if(l.isBeingOpened||c.idbdb)return l.dbReadyPromise.then(function(){return l.dbOpenError?Ct(l.dbOpenError):c});l.isBeingOpened=!0,l.dbOpenError=null,l.openComplete=!1;var v=l.openCanceller,x=Math.round(c.verno*10),b=!1;function w(){if(l.openCanceller!==v)throw new me.DatabaseClosed("db.open() was cancelled")}var L=l.dbReadyResolve,U=null,B=!1,K=function(){return new Ie(function(ne,de){if(w(),!f)throw new me.MissingAPI;var q=c.name,Z=l.autoSchema||!x?f.open(q):f.open(q,x);if(!Z)throw new me.MissingAPI;Z.onerror=Vn(de),Z.onblocked=V(c._fireOnBlocked),Z.onupgradeneeded=V(function(ae){if(U=Z.transaction,l.autoSchema&&!c._options.allowEmptyDB){Z.onerror=hs,U.abort(),Z.result.close();var se=f.deleteDatabase(q);se.onsuccess=se.onerror=V(function(){de(new me.NoSuchDatabase("Database ".concat(q," doesnt exist")))})}else{U.onerror=Vn(de);var ye=ae.oldVersion>Math.pow(2,62)?0:ae.oldVersion;B=ye<1,c.idbdb=Z.result,b&&ed(c,U),Qf(c,ye/10,U,de)}},de),Z.onsuccess=V(function(){U=null;var ae=c.idbdb=Z.result,se=E(ae.objectStoreNames);if(se.length>0)try{var ye=ae.transaction(Kf(se),"readonly");if(l.autoSchema)rd(c,ae,ye);else if(ta(c,c._dbSchema,ye),!sd(c,ye)&&!b)return console.warn("Dexie SchemaDiff: Schema was extended without increasing the number passed to db.version(). Dexie will add missing parts and increment native version number to workaround this."),ae.close(),x=ae.version+1,b=!0,ne(K());Zs(c,ye)}catch{}ps.add(c),ae.onversionchange=V(function(_e){l.vcFired=!0,c.on("versionchange").fire(_e)}),ae.onclose=V(function(){c.close({disableAutoOpen:!1})}),B&&ud(c._deps,q),ne()},de)}).catch(function(ne){switch(ne==null?void 0:ne.name){case"UnknownError":if(l.PR1398_maxLoop>0)return l.PR1398_maxLoop--,console.warn("Dexie: Workaround for Chrome UnknownError on open()"),K();break;case"VersionError":if(x>0)return x=0,K();break}return Ie.reject(ne)})},J=typeof navigator<"u"&&!!f&&f===a.indexedDB;return Ie.race([v,(J?fd():Ie.resolve()).then(K)]).then(function(){return w(),l.onReadyBeingFired=[],Ie.resolve(bo(function(){return c.on.ready.fire(c.vip)})).then(function ne(){if(l.onReadyBeingFired.length>0){var de=l.onReadyBeingFired.reduce(Xe,N);return l.onReadyBeingFired=[],Ie.resolve(bo(function(){return de(c.vip)})).then(ne)}})}).finally(function(){l.openCanceller===v&&(l.onReadyBeingFired=null,l.isBeingOpened=!1)}).catch(function(ne){l.dbOpenError=ne;try{U&&U.abort()}catch{}return v===l.openCanceller&&c._close(),Ct(ne)}).finally(function(){l.openComplete=!0,L()}).then(function(){if(B){var ne={};c.tables.forEach(function(de){de.schema.indexes.forEach(function(q){q.name&&(ne["idb://".concat(c.name,"/").concat(de.name,"/").concat(q.name)]=new dn(-1/0,[[[]]]))}),ne["idb://".concat(c.name,"/").concat(de.name,"/")]=ne["idb://".concat(c.name,"/").concat(de.name,"/:dels")]=new dn(-1/0,[[[]]])}),Pi($s).fire(ne),Co(ne,!0)}return c})}function Po(c){var l=function(w){return c.next(w)},f=function(w){return c.throw(w)},v=b(l),x=b(f);function b(w){return function(L){var U=w(L),B=U.value;return U.done?B:!B||typeof B.then!="function"?u(B)?Promise.all(B).then(v,x):v(B):B.then(v,x)}}return b(l)()}function pd(c,l,f){var v=arguments.length;if(v<2)throw new me.InvalidArgument("Too few arguments");for(var x=new Array(v-1);--v;)x[v-1]=arguments[v];f=x.pop();var b=re(x);return[c,b,f]}function lu(c,l,f,v,x){return Ie.resolve().then(function(){var b=qe.transless||qe,w=c._createTransaction(l,f,c._dbSchema,v);w.explicit=!0;var L={trans:w,transless:b};if(v)w.idbtrans=v.idbtrans;else try{w.create(),w.idbtrans._explicit=!0,c._state.PR1398_maxLoop=3}catch(J){return J.name===We.InvalidState&&c.isOpen()&&--c._state.PR1398_maxLoop>0?(console.warn("Dexie: Need to reopen db"),c.close({disableAutoOpen:!1}),c.open().then(function(){return lu(c,l,f,null,x)})):Ct(J)}var U=Ve(x);U&&gt();var B,K=Ie.follow(function(){if(B=x.call(w,w),B)if(U){var J=Et.bind(null,null);B.then(J,J)}else typeof B.next=="function"&&typeof B.throw=="function"&&(B=Po(B))},L);return(B&&typeof B.then=="function"?Ie.resolve(B).then(function(J){return w.active?J:Ct(new me.PrematureCommit("Transaction committed too early. See http://bit.ly/2kdckMn"))}):K.then(function(){return B})).then(function(J){return v&&w._resolve(),w._completion.then(function(){return J})}).catch(function(J){return w._reject(J),Ct(J)})})}function sa(c,l,f){for(var v=u(c)?c.slice():[c],x=0;x<f;++x)v.push(l);return v}function md(c){return i(i({},c),{table:function(l){var f=c.table(l),v=f.schema,x=Object.create(null),b=[];function w(Z,ae,se){var ye=ds(Z),_e=x[ye]=x[ye]||[],ce=Z==null?0:typeof Z=="string"?1:Z.length,fe=ae>0,Ue=i(i({},se),{name:fe?"".concat(ye,"(virtual-from:").concat(se.name,")"):se.name,lowLevelIndex:se,isVirtual:fe,keyTail:ae,keyLength:ce,extractKey:_o(Z),unique:!fe&&se.unique});if(_e.push(Ue),Ue.isPrimaryKey||b.push(Ue),ce>1){var Ce=ce===2?Z[0]:Z.slice(0,ce-1);w(Ce,ae+1,se)}return _e.sort(function(De,$e){return De.keyTail-$e.keyTail}),Ue}var L=w(v.primaryKey.keyPath,0,v.primaryKey);x[":id"]=[L];for(var U=0,B=v.indexes;U<B.length;U++){var K=B[U];w(K.keyPath,0,K)}function J(Z){var ae=x[ds(Z)];return ae&&ae[0]}function ne(Z,ae){return{type:Z.type===1?2:Z.type,lower:sa(Z.lower,Z.lowerOpen?c.MAX_KEY:c.MIN_KEY,ae),lowerOpen:!0,upper:sa(Z.upper,Z.upperOpen?c.MIN_KEY:c.MAX_KEY,ae),upperOpen:!0}}function de(Z){var ae=Z.query.index;return ae.isVirtual?i(i({},Z),{query:{index:ae.lowLevelIndex,range:ne(Z.query.range,ae.keyTail)}}):Z}var q=i(i({},f),{schema:i(i({},v),{primaryKey:L,indexes:b,getIndexByKeyPath:J}),count:function(Z){return f.count(de(Z))},query:function(Z){return f.query(de(Z))},openCursor:function(Z){var ae=Z.query.index,se=ae.keyTail,ye=ae.isVirtual,_e=ae.keyLength;if(!ye)return f.openCursor(Z);function ce(fe){function Ue(De){De!=null?fe.continue(sa(De,Z.reverse?c.MAX_KEY:c.MIN_KEY,se)):Z.unique?fe.continue(fe.key.slice(0,_e).concat(Z.reverse?c.MIN_KEY:c.MAX_KEY,se)):fe.continue()}var Ce=Object.create(fe,{continue:{value:Ue},continuePrimaryKey:{value:function(De,$e){fe.continuePrimaryKey(sa(De,c.MAX_KEY,se),$e)}},primaryKey:{get:function(){return fe.primaryKey}},key:{get:function(){var De=fe.key;return _e===1?De[0]:De.slice(0,_e)}},value:{get:function(){return fe.value}}});return Ce}return f.openCursor(de(Z)).then(function(fe){return fe&&ce(fe)})}});return q}})}var gd={stack:"dbcore",name:"VirtualIndexMiddleware",level:1,create:md};function Io(c,l,f,v){return f=f||{},v=v||"",o(c).forEach(function(x){if(!m(l,x))f[v+x]=void 0;else{var b=c[x],w=l[x];if(typeof b=="object"&&typeof w=="object"&&b&&w){var L=st(b),U=st(w);L!==U?f[v+x]=l[x]:L==="Object"?Io(b,w,f,v+x+"."):b!==w&&(f[v+x]=l[x])}else b!==w&&(f[v+x]=l[x])}}),o(l).forEach(function(x){m(c,x)||(f[v+x]=l[x])}),f}function Do(c,l){return l.type==="delete"?l.keys:l.keys||l.values.map(c.extractKey)}var _d={stack:"dbcore",name:"HooksMiddleware",level:2,create:function(c){return i(i({},c),{table:function(l){var f=c.table(l),v=f.schema.primaryKey,x=i(i({},f),{mutate:function(b){var w=qe.trans,L=w.table(l).hook,U=L.deleting,B=L.creating,K=L.updating;switch(b.type){case"add":if(B.fire===N)break;return w._promise("readwrite",function(){return J(b)},!0);case"put":if(B.fire===N&&K.fire===N)break;return w._promise("readwrite",function(){return J(b)},!0);case"delete":if(U.fire===N)break;return w._promise("readwrite",function(){return J(b)},!0);case"deleteRange":if(U.fire===N)break;return w._promise("readwrite",function(){return ne(b)},!0)}return f.mutate(b);function J(q){var Z=qe.trans,ae=q.keys||Do(v,q);if(!ae)throw new Error("Keys missing");return q=q.type==="add"||q.type==="put"?i(i({},q),{keys:ae}):i({},q),q.type!=="delete"&&(q.values=s([],q.values)),q.keys&&(q.keys=s([],q.keys)),vd(f,q,ae).then(function(se){var ye=ae.map(function(_e,ce){var fe=se[ce],Ue={onerror:null,onsuccess:null};if(q.type==="delete")U.fire.call(Ue,_e,fe,Z);else if(q.type==="add"||fe===void 0){var Ce=B.fire.call(Ue,_e,q.values[ce],Z);_e==null&&Ce!=null&&(_e=Ce,q.keys[ce]=_e,v.outbound||A(q.values[ce],v.keyPath,_e))}else{var De=Io(fe,q.values[ce]),$e=K.fire.call(Ue,De,_e,fe,Z);if($e){var At=q.values[ce];Object.keys($e).forEach(function(et){m(At,et)?At[et]=$e[et]:A(At,et,$e[et])})}}return Ue});return f.mutate(q).then(function(_e){for(var ce=_e.failures,fe=_e.results,Ue=_e.numFailures,Ce=_e.lastResult,De=0;De<ae.length;++De){var $e=fe?fe[De]:ae[De],At=ye[De];$e==null?At.onerror&&At.onerror(ce[De]):At.onsuccess&&At.onsuccess(q.type==="put"&&se[De]?q.values[De]:$e)}return{failures:ce,results:fe,numFailures:Ue,lastResult:Ce}}).catch(function(_e){return ye.forEach(function(ce){return ce.onerror&&ce.onerror(_e)}),Promise.reject(_e)})})}function ne(q){return de(q.trans,q.range,1e4)}function de(q,Z,ae){return f.query({trans:q,values:!1,query:{index:v,range:Z},limit:ae}).then(function(se){var ye=se.result;return J({type:"delete",keys:ye,trans:q}).then(function(_e){return _e.numFailures>0?Promise.reject(_e.failures[0]):ye.length<ae?{failures:[],numFailures:0,lastResult:void 0}:de(q,i(i({},Z),{lower:ye[ye.length-1],lowerOpen:!0}),ae)})})}}});return x}})}};function vd(c,l,f){return l.type==="add"?Promise.resolve([]):c.getMany({trans:l.trans,keys:f,cache:"immutable"})}function uu(c,l,f){try{if(!l||l.keys.length<c.length)return null;for(var v=[],x=0,b=0;x<l.keys.length&&b<c.length;++x)Pt(l.keys[x],c[b])===0&&(v.push(f?Se(l.values[x]):l.values[x]),++b);return v.length===c.length?v:null}catch{return null}}var yd={stack:"dbcore",level:-1,create:function(c){return{table:function(l){var f=c.table(l);return i(i({},f),{getMany:function(v){if(!v.cache)return f.getMany(v);var x=uu(v.keys,v.trans._cache,v.cache==="clone");return x?Ie.resolve(x):f.getMany(v).then(function(b){return v.trans._cache={keys:v.keys,values:v.cache==="clone"?Se(b):b},b})},mutate:function(v){return v.type!=="add"&&(v.trans._cache=null),f.mutate(v)}})}}}};function hu(c,l){return c.trans.mode==="readonly"&&!!c.subscr&&!c.trans.explicit&&c.trans.db._options.cache!=="disabled"&&!l.schema.primaryKey.outbound}function fu(c,l){switch(c){case"query":return l.values&&!l.unique;case"get":return!1;case"getMany":return!1;case"count":return!1;case"openCursor":return!1}}var xd={stack:"dbcore",level:0,name:"Observability",create:function(c){var l=c.schema.name,f=new dn(c.MIN_KEY,c.MAX_KEY);return i(i({},c),{transaction:function(v,x,b){if(qe.subscr&&x!=="readonly")throw new me.ReadOnly("Readwrite transaction in liveQuery context. Querier source: ".concat(qe.querier));return c.transaction(v,x,b)},table:function(v){var x=c.table(v),b=x.schema,w=b.primaryKey,L=b.indexes,U=w.extractKey,B=w.outbound,K=w.autoIncrement&&L.filter(function(q){return q.compound&&q.keyPath.includes(w.keyPath)}),J=i(i({},x),{mutate:function(q){var Z,ae,se=q.trans,ye=q.mutatedParts||(q.mutatedParts={}),_e=function(ct){var ht="idb://".concat(l,"/").concat(v,"/").concat(ct);return ye[ht]||(ye[ht]=new dn)},ce=_e(""),fe=_e(":dels"),Ue=q.type,Ce=q.type==="deleteRange"?[q.range]:q.type==="delete"?[q.keys]:q.values.length<50?[Do(w,q).filter(function(ct){return ct!=null}),q.values]:[],De=Ce[0],$e=Ce[1],At=q.trans._cache;if(u(De)){ce.addKeys(De);var et=Ue==="delete"||De.length===$e.length?uu(De,At):null;et||fe.addKeys(De),(et||$e)&&Md(_e,b,et,$e)}else if(De){var Ze={from:(Z=De.lower)!==null&&Z!==void 0?Z:c.MIN_KEY,to:(ae=De.upper)!==null&&ae!==void 0?ae:c.MAX_KEY};fe.add(Ze),ce.add(Ze)}else ce.add(f),fe.add(f),b.indexes.forEach(function(ct){return _e(ct.name).add(f)});return x.mutate(q).then(function(ct){return De&&(q.type==="add"||q.type==="put")&&(ce.addKeys(ct.results),K&&K.forEach(function(ht){for(var Kt=q.values.map(function(vn){return ht.extractKey(vn)}),tt=ht.keyPath.findIndex(function(vn){return vn===w.keyPath}),en=0,Un=ct.results.length;en<Un;++en)Kt[en][tt]=ct.results[en];_e(ht.name).addKeys(Kt)})),se.mutatedParts=ia(se.mutatedParts||{},ye),ct})}}),ne=function(q){var Z,ae,se=q.query,ye=se.index,_e=se.range;return[ye,new dn((Z=_e.lower)!==null&&Z!==void 0?Z:c.MIN_KEY,(ae=_e.upper)!==null&&ae!==void 0?ae:c.MAX_KEY)]},de={get:function(q){return[w,new dn(q.key)]},getMany:function(q){return[w,new dn().addKeys(q.keys)]},count:ne,query:ne,openCursor:ne};return o(de).forEach(function(q){J[q]=function(Z){var ae=qe.subscr,se=!!ae,ye=hu(qe,x)&&fu(q,Z),_e=ye?Z.obsSet={}:ae;if(se){var ce=function(et){var Ze="idb://".concat(l,"/").concat(v,"/").concat(et);return _e[Ze]||(_e[Ze]=new dn)},fe=ce(""),Ue=ce(":dels"),Ce=de[q](Z),De=Ce[0],$e=Ce[1];if(q==="query"&&De.isPrimaryKey&&!Z.values?Ue.add($e):ce(De.name||"").add($e),!De.isPrimaryKey)if(q==="count")Ue.add(f);else{var At=q==="query"&&B&&Z.values&&x.query(i(i({},Z),{values:!1}));return x[q].apply(this,arguments).then(function(et){if(q==="query"){if(B&&Z.values)return At.then(function(Kt){var tt=Kt.result;return fe.addKeys(tt),et});var Ze=Z.values?et.result.map(U):et.result;Z.values?fe.addKeys(Ze):Ue.addKeys(Ze)}else if(q==="openCursor"){var ct=et,ht=Z.values;return ct&&Object.create(ct,{key:{get:function(){return Ue.addKey(ct.primaryKey),ct.key}},primaryKey:{get:function(){var Kt=ct.primaryKey;return Ue.addKey(Kt),Kt}},value:{get:function(){return ht&&fe.addKey(ct.primaryKey),ct.value}}})}return et})}}return x[q].apply(this,arguments)}}),J}})}};function Md(c,l,f,v){function x(b){var w=c(b.name||"");function L(B){return B!=null?b.extractKey(B):null}var U=function(B){return b.multiEntry&&u(B)?B.forEach(function(K){return w.addKey(K)}):w.addKey(B)};(f||v).forEach(function(B,K){var J=f&&L(f[K]),ne=v&&L(v[K]);Pt(J,ne)!==0&&(J!=null&&U(J),ne!=null&&U(ne))})}l.indexes.forEach(x)}function du(c,l,f){if(f.numFailures===0)return l;if(l.type==="deleteRange")return null;var v=l.keys?l.keys.length:"values"in l&&l.values?l.values.length:1;if(f.numFailures===v)return null;var x=i({},l);return u(x.keys)&&(x.keys=x.keys.filter(function(b,w){return!(w in f.failures)})),"values"in x&&u(x.values)&&(x.values=x.values.filter(function(b,w){return!(w in f.failures)})),x}function Sd(c,l){return l.lower===void 0?!0:l.lowerOpen?Pt(c,l.lower)>0:Pt(c,l.lower)>=0}function bd(c,l){return l.upper===void 0?!0:l.upperOpen?Pt(c,l.upper)<0:Pt(c,l.upper)<=0}function Lo(c,l){return Sd(c,l)&&bd(c,l)}function pu(c,l,f,v,x,b){if(!f||f.length===0)return c;var w=l.query.index,L=w.multiEntry,U=l.query.range,B=v.schema.primaryKey,K=B.extractKey,J=w.extractKey,ne=(w.lowLevelIndex||w).extractKey,de=f.reduce(function(Z,ae){var se=Z,ye=[];if(ae.type==="add"||ae.type==="put")for(var _e=new dn,ce=ae.values.length-1;ce>=0;--ce){var fe=ae.values[ce],Ue=K(fe);if(!_e.hasKey(Ue)){var Ce=J(fe);(L&&u(Ce)?Ce.some(function(Ze){return Lo(Ze,U)}):Lo(Ce,U))&&(_e.addKey(Ue),ye.push(fe))}}switch(ae.type){case"add":{var De=new dn().addKeys(l.values?Z.map(function(Ze){return K(Ze)}):Z);se=Z.concat(l.values?ye.filter(function(Ze){var ct=K(Ze);return De.hasKey(ct)?!1:(De.addKey(ct),!0)}):ye.map(function(Ze){return K(Ze)}).filter(function(Ze){return De.hasKey(Ze)?!1:(De.addKey(Ze),!0)}));break}case"put":{var $e=new dn().addKeys(ae.values.map(function(Ze){return K(Ze)}));se=Z.filter(function(Ze){return!$e.hasKey(l.values?K(Ze):Ze)}).concat(l.values?ye:ye.map(function(Ze){return K(Ze)}));break}case"delete":var At=new dn().addKeys(ae.keys);se=Z.filter(function(Ze){return!At.hasKey(l.values?K(Ze):Ze)});break;case"deleteRange":var et=ae.range;se=Z.filter(function(Ze){return!Lo(K(Ze),et)});break}return se},c);if(de===c)return c;var q=function(Z,ae){return Pt(ne(Z),ne(ae))||Pt(K(Z),K(ae))};return de.sort(l.direction==="prev"||l.direction==="prevunique"?function(Z,ae){return q(ae,Z)}:q),l.limit&&l.limit<1/0&&(de.length>l.limit?de.length=l.limit:c.length===l.limit&&de.length<l.limit&&(x.dirty=!0)),b?Object.freeze(de):de}function mu(c,l){return Pt(c.lower,l.lower)===0&&Pt(c.upper,l.upper)===0&&!!c.lowerOpen==!!l.lowerOpen&&!!c.upperOpen==!!l.upperOpen}function Ed(c,l,f,v){if(c===void 0)return l!==void 0?-1:0;if(l===void 0)return 1;var x=Pt(c,l);if(x===0){if(f&&v)return 0;if(f)return 1;if(v)return-1}return x}function Td(c,l,f,v){if(c===void 0)return l!==void 0?1:0;if(l===void 0)return-1;var x=Pt(c,l);if(x===0){if(f&&v)return 0;if(f)return-1;if(v)return 1}return x}function wd(c,l){return Ed(c.lower,l.lower,c.lowerOpen,l.lowerOpen)<=0&&Td(c.upper,l.upper,c.upperOpen,l.upperOpen)>=0}function Ad(c,l,f,v){var x,b=Yi["idb://".concat(c,"/").concat(l)];if(!b)return[];var w=b.queries[f];if(!w)return[null,!1,b,null];var L=v.query?v.query.index.name:null,U=w[L||""];if(!U)return[null,!1,b,null];switch(f){case"query":var B=(x=v.direction)!==null&&x!==void 0?x:"next",K=U.find(function(de){var q;return de.req.limit===v.limit&&de.req.values===v.values&&((q=de.req.direction)!==null&&q!==void 0?q:"next")===B&&mu(de.req.query.range,v.query.range)});if(K)return[K,!0,b,U];var J=U.find(function(de){var q,Z="limit"in de.req?de.req.limit:1/0;return Z>=v.limit&&((q=de.req.direction)!==null&&q!==void 0?q:"next")===B&&(v.values?de.req.values:!0)&&wd(de.req.query.range,v.query.range)});return[J,!1,b,U];case"count":var ne=U.find(function(de){return mu(de.req.query.range,v.query.range)});return[ne,!!ne,b,U]}}function Rd(c,l,f,v){c.subscribers.add(f),v.addEventListener("abort",function(){c.subscribers.delete(f),c.subscribers.size===0&&Cd(c,l)})}function Cd(c,l){setTimeout(function(){c.subscribers.size===0&&ft(l,c)},3e3)}var Pd={stack:"dbcore",level:0,name:"Cache",create:function(c){var l=c.schema.name,f=i(i({},c),{transaction:function(v,x,b){var w=c.transaction(v,x,b);if(x==="readwrite"){var L=new AbortController,U=L.signal,B=function(K){return function(){if(L.abort(),x==="readwrite"){for(var J=new Set,ne=0,de=v;ne<de.length;ne++){var q=de[ne],Z=Yi["idb://".concat(l,"/").concat(q)];if(Z){var ae=c.table(q),se=Z.optimisticOps.filter(function(ht){return ht.trans===w});if(w._explicit&&K&&w.mutatedParts)for(var ye=0,_e=Object.values(Z.queries.query);ye<_e.length;ye++)for(var ce=_e[ye],fe=0,Ue=ce.slice();fe<Ue.length;fe++){var Ce=Ue[fe];wo(Ce.obsSet,w.mutatedParts)&&(ft(ce,Ce),Ce.subscribers.forEach(function(ht){return J.add(ht)}))}else if(se.length>0){Z.optimisticOps=Z.optimisticOps.filter(function(ht){return ht.trans!==w});for(var De=0,$e=Object.values(Z.queries.query);De<$e.length;De++)for(var ce=$e[De],At=0,et=ce.slice();At<et.length;At++){var Ce=et[At];if(Ce.res!=null&&w.mutatedParts)if(K&&!Ce.dirty){var Ze=Object.isFrozen(Ce.res),ct=pu(Ce.res,Ce.req,se,ae,Ce,Ze);Ce.dirty?(ft(ce,Ce),Ce.subscribers.forEach(function(tt){return J.add(tt)})):ct!==Ce.res&&(Ce.res=ct,Ce.promise=Ie.resolve({result:ct}))}else Ce.dirty&&ft(ce,Ce),Ce.subscribers.forEach(function(tt){return J.add(tt)})}}}}J.forEach(function(ht){return ht()})}}};w.addEventListener("abort",B(!1),{signal:U}),w.addEventListener("error",B(!1),{signal:U}),w.addEventListener("complete",B(!0),{signal:U})}return w},table:function(v){var x=c.table(v),b=x.schema.primaryKey,w=i(i({},x),{mutate:function(L){var U=qe.trans;if(b.outbound||U.db._options.cache==="disabled"||U.explicit||U.idbtrans.mode!=="readwrite")return x.mutate(L);var B=Yi["idb://".concat(l,"/").concat(v)];if(!B)return x.mutate(L);var K=x.mutate(L);return(L.type==="add"||L.type==="put")&&(L.values.length>=50||Do(b,L).some(function(J){return J==null}))?K.then(function(J){var ne=i(i({},L),{values:L.values.map(function(q,Z){var ae;if(J.failures[Z])return q;var se=!((ae=b.keyPath)===null||ae===void 0)&&ae.includes(".")?Se(q):i({},q);return A(se,b.keyPath,J.results[Z]),se})}),de=du(B,ne,J);B.optimisticOps.push(de),queueMicrotask(function(){return L.mutatedParts&&ra(L.mutatedParts)})}):(B.optimisticOps.push(L),L.mutatedParts&&ra(L.mutatedParts),K.then(function(J){if(J.numFailures>0){ft(B.optimisticOps,L);var ne=du(B,L,J);ne&&B.optimisticOps.push(ne),L.mutatedParts&&ra(L.mutatedParts)}}),K.catch(function(){ft(B.optimisticOps,L),L.mutatedParts&&ra(L.mutatedParts)})),K},query:function(L){var U;if(!hu(qe,x)||!fu("query",L))return x.query(L);var B=((U=qe.trans)===null||U===void 0?void 0:U.db._options.cache)==="immutable",K=qe,J=K.requery,ne=K.signal,de=Ad(l,v,"query",L),q=de[0],Z=de[1],ae=de[2],se=de[3];if(q&&Z)q.obsSet=L.obsSet;else{var ye=x.query(L).then(function(_e){var ce=_e.result;if(q&&(q.res=ce),B){for(var fe=0,Ue=ce.length;fe<Ue;++fe)Object.freeze(ce[fe]);Object.freeze(ce)}return _e}).catch(function(_e){return se&&q&&ft(se,q),Promise.reject(_e)});q={obsSet:L.obsSet,promise:ye,subscribers:new Set,type:"query",req:L,dirty:!1},se?se.push(q):(se=[q],ae||(ae=Yi["idb://".concat(l,"/").concat(v)]={queries:{query:{},count:{}},objs:new Map,optimisticOps:[],unsignaledParts:{}}),ae.queries.query[L.query.index.name||""]=se)}return Rd(q,se,J,ne),q.promise.then(function(_e){var ce=pu(_e.result,L,ae==null?void 0:ae.optimisticOps,x,q,B);return{result:B?ce:Se(ce)}})}});return w}});return f}};function aa(c,l){return new Proxy(c,{get:function(f,v,x){return v==="db"?l:Reflect.get(f,v,x)}})}var pi=(function(){function c(l,f){var v=this;this._middlewares={},this.verno=0;var x=c.dependencies;this._options=f=i({addons:c.addons,autoOpen:!0,indexedDB:x.indexedDB,IDBKeyRange:x.IDBKeyRange,cache:"cloned",maxConnections:_r},f),this._deps={indexedDB:f.indexedDB,IDBKeyRange:f.IDBKeyRange};var b=f.addons;this._dbSchema={},this._versions=[],this._storeNames=[],this._allTables={},this.idbdb=null,this._novip=this;var w={dbOpenError:null,isBeingOpened:!1,onReadyBeingFired:null,openComplete:!1,dbReadyResolve:N,dbReadyPromise:null,cancelOpen:N,openCanceller:null,autoSchema:!0,PR1398_maxLoop:3,autoOpen:f.autoOpen};w.dbReadyPromise=new Ie(function(U){w.dbReadyResolve=U}),w.openCanceller=new Ie(function(U,B){w.cancelOpen=B}),this._state=w,this.name=l,this.on=ls(this,"populate","blocked","versionchange","close",{ready:[Xe,N]}),this.once=function(U,B){var K=function(){for(var J=[],ne=0;ne<arguments.length;ne++)J[ne]=arguments[ne];v.on(U).unsubscribe(K),B.apply(v,J)};return v.on(U,K)},this.on.ready.subscribe=D(this.on.ready.subscribe,function(U){return function(B,K){c.vip(function(){var J=v._state;if(J.openComplete)J.dbOpenError||Ie.resolve().then(B),K&&U(B);else if(J.onReadyBeingFired)J.onReadyBeingFired.push(B),K&&U(B);else{U(B);var ne=v;K||U(function de(){ne.on.ready.unsubscribe(B),ne.on.ready.unsubscribe(de)})}})}}),this.Collection=Of(this),this.Table=Uf(this),this.Transaction=Xf(this),this.Version=od(this),this.WhereClause=Gf(this),this.on("versionchange",function(U){U.newVersion>0?console.warn("Another connection wants to upgrade database '".concat(v.name,"'. Closing db now to resume the upgrade.")):console.warn("Another connection wants to delete database '".concat(v.name,"'. Closing db now to resume the delete request.")),v.close({disableAutoOpen:!1})}),this.on("blocked",function(U){!U.newVersion||U.newVersion<U.oldVersion?console.warn("Dexie.delete('".concat(v.name,"') was blocked")):console.warn("Upgrade '".concat(v.name,"' blocked by other connection holding version ").concat(U.oldVersion/10))}),this._maxKey=fs(f.IDBKeyRange),this._createTransaction=function(U,B,K,J){return new v.Transaction(U,B,K,v._options.chromeTransactionDurability,J)},this._fireOnBlocked=function(U){v.on("blocked").fire(U),ps.toArray().filter(function(B){return B.name===v.name&&B!==v&&!B._state.vcFired}).map(function(B){return B.on("versionchange").fire(U)})},this.use(yd),this.use(Pd),this.use(xd),this.use(gd),this.use(_d);var L=new Proxy(this,{get:function(U,B,K){if(B==="_vip")return!0;if(B==="table")return function(ne){return aa(v.table(ne),L)};var J=Reflect.get(U,B,K);return J instanceof Yl?aa(J,L):B==="tables"?J.map(function(ne){return aa(ne,L)}):B==="_createTransaction"?function(){var ne=J.apply(this,arguments);return aa(ne,L)}:J}});this.vip=L,b.forEach(function(U){return U(v)})}return c.prototype.version=function(l){if(isNaN(l)||l<.1)throw new me.Type("Given version is not a positive number");if(l=Math.round(l*10)/10,this.idbdb||this._state.isBeingOpened)throw new me.Schema("Cannot add version when database is open");this.verno=Math.max(this.verno,l);var f=this._versions,v=f.filter(function(x){return x._cfg.version===l})[0];return v||(v=new this.Version(l),f.push(v),f.sort(Jf),v.stores({}),this._state.autoSchema=!1,v)},c.prototype._whenReady=function(l){var f=this;return this.idbdb&&(this._state.openComplete||qe.letThrough||this._vip)?l():new Ie(function(v,x){if(f._state.openComplete)return x(new me.DatabaseClosed(f._state.dbOpenError));if(!f._state.isBeingOpened){if(!f._state.autoOpen){x(new me.DatabaseClosed);return}f.open().catch(N)}f._state.dbReadyPromise.then(v,x)}).then(l)},c.prototype.use=function(l){var f=l.stack,v=l.create,x=l.level,b=l.name;b&&this.unuse({stack:f,name:b});var w=this._middlewares[f]||(this._middlewares[f]=[]);return w.push({stack:f,create:v,level:x??10,name:b}),w.sort(function(L,U){return L.level-U.level}),this},c.prototype.unuse=function(l){var f=l.stack,v=l.name,x=l.create;return f&&this._middlewares[f]&&(this._middlewares[f]=this._middlewares[f].filter(function(b){return x?b.create!==x:v?b.name!==v:!1})),this},c.prototype.open=function(){var l=this;return Mt($t,function(){return dd(l)})},c.prototype._close=function(){this.on.close.fire(new CustomEvent("close"));var l=this._state;if(ps.remove(this),this.idbdb){try{this.idbdb.close()}catch{}this.idbdb=null}l.isBeingOpened||(l.dbReadyPromise=new Ie(function(f){l.dbReadyResolve=f}),l.openCanceller=new Ie(function(f,v){l.cancelOpen=v}))},c.prototype.close=function(l){var f=l===void 0?{disableAutoOpen:!0}:l,v=f.disableAutoOpen,x=this._state;v?(x.isBeingOpened&&x.cancelOpen(new me.DatabaseClosed),this._close(),x.autoOpen=!1,x.dbOpenError=new me.DatabaseClosed):(this._close(),x.autoOpen=this._options.autoOpen||x.isBeingOpened,x.openComplete=!1,x.dbOpenError=null)},c.prototype.delete=function(l){var f=this;l===void 0&&(l={disableAutoOpen:!0});var v=arguments.length>0&&typeof arguments[0]!="object",x=this._state;return new Ie(function(b,w){var L=function(){f.close(l);var U=f._deps.indexedDB.deleteDatabase(f.name);U.onsuccess=V(function(){hd(f._deps,f.name),b()}),U.onerror=Vn(w),U.onblocked=f._fireOnBlocked};if(v)throw new me.InvalidArgument("Invalid closeOptions argument to db.delete()");x.isBeingOpened?x.dbReadyPromise.then(L):L()})},c.prototype.backendDB=function(){return this.idbdb},c.prototype.isOpen=function(){return this.idbdb!==null},c.prototype.hasBeenClosed=function(){var l=this._state.dbOpenError;return l&&l.name==="DatabaseClosedError"},c.prototype.hasFailed=function(){return this._state.dbOpenError!==null},c.prototype.dynamicallyOpened=function(){return this._state.autoSchema},Object.defineProperty(c.prototype,"tables",{get:function(){var l=this;return o(this._allTables).map(function(f){return l._allTables[f]})},enumerable:!1,configurable:!0}),c.prototype.transaction=function(){var l=pd.apply(this,arguments);return this._transaction.apply(this,l)},c.prototype._transaction=function(l,f,v){var x=this,b=qe.trans;(!b||b.db!==this||l.indexOf("!")!==-1)&&(b=null);var w=l.indexOf("?")!==-1;l=l.replace("!","").replace("?","");var L,U;try{if(U=f.map(function(K){var J=K instanceof x.Table?K.name:K;if(typeof J!="string")throw new TypeError("Invalid table argument to Dexie.transaction(). Only Table or String are allowed");return J}),l=="r"||l===lo)L=lo;else if(l=="rw"||l==uo)L=uo;else throw new me.InvalidArgument("Invalid transaction mode: "+l);if(b){if(b.mode===lo&&L===uo)if(w)b=null;else throw new me.SubTransaction("Cannot enter a sub-transaction with READWRITE mode when parent transaction is READONLY");b&&U.forEach(function(K){if(b&&b.storeNames.indexOf(K)===-1)if(w)b=null;else throw new me.SubTransaction("Table "+K+" not included in parent transaction.")}),w&&b&&!b.active&&(b=null)}}catch(K){return b?b._promise(null,function(J,ne){ne(K)}):Ct(K)}var B=lu.bind(null,this,L,U,b,v);return b?b._promise(L,B,"lock"):qe.trans?Mt(qe.transless,function(){return x._whenReady(B)}):this._whenReady(B)},c.prototype.table=function(l){if(!m(this._allTables,l))throw new me.InvalidTable("Table ".concat(l," does not exist"));return this._allTables[l]},c})(),Id=typeof Symbol<"u"&&"observable"in Symbol?Symbol.observable:"@@observable",Dd=(function(){function c(l){this._subscribe=l}return c.prototype.subscribe=function(l,f,v){return this._subscribe(!l||typeof l=="function"?{next:l,error:f,complete:v}:l)},c.prototype[Id]=function(){return this},c})(),oa;try{oa={indexedDB:a.indexedDB||a.mozIndexedDB||a.webkitIndexedDB||a.msIndexedDB,IDBKeyRange:a.IDBKeyRange||a.webkitIDBKeyRange}}catch{oa={indexedDB:null,IDBKeyRange:null}}function gu(c){var l=!1,f,v=new Dd(function(x){var b=Ve(c);function w(se){var ye=Ai();try{b&&gt();var _e=Ke(c,se);return b&&(_e=_e.finally(Et)),_e}finally{ye&&Ri()}}var L=!1,U,B={},K={},J={get closed(){return L},unsubscribe:function(){L||(L=!0,U&&U.abort(),ne&&Pi.storagemutated.unsubscribe(Z))}};x.start&&x.start(J);var ne=!1,de=function(){return ii(ae)};function q(){return wo(K,B)}var Z=function(se){ia(B,se),q()&&de()},ae=function(){if(!(L||!oa.indexedDB)){B={};var se={};U&&U.abort(),U=new AbortController;var ye={subscr:se,signal:U.signal,requery:de,querier:c,trans:null},_e=w(ye);ne||(Pi.storagemutated.subscribe(Z),ne=!0),Promise.resolve(_e).then(function(ce){l=!0,f=ce,!(L||ye.signal.aborted)&&(q()?de():(K=se,q()?de():(B={},ii(function(){return!L&&x.next&&x.next(ce)}))))},function(ce){L||ye.signal.aborted||(l=!1,["DatabaseClosedError","AbortError"].includes(ce==null?void 0:ce.name)||L||ii(function(){L||x.error&&x.error(ce)}))})}};return setTimeout(de,0),J});return v.hasValue=function(){return l},v.getValue=function(){return f},v}var $i=pi;_($i,i(i({},Gt),{delete:function(c){var l=new $i(c,{addons:[]});return l.delete()},exists:function(c){return new $i(c,{addons:[]}).open().then(function(l){return l.close(),!0}).catch("NoSuchDatabaseError",function(){return!1})},getDatabaseNames:function(c){try{return ld($i.dependencies).then(c)}catch{return Ct(new me.MissingAPI)}},defineClass:function(){function c(l){h(this,l)}return c},ignoreTransaction:function(c){return qe.trans?Mt(qe.transless||$t,c):c()},vip:bo,async:function(c){return function(){try{var l=Po(c.apply(this,arguments));return!l||typeof l.then!="function"?Ie.resolve(l):l}catch(f){return Ct(f)}}},spawn:function(c,l,f){try{var v=Po(c.apply(f,l||[]));return!v||typeof v.then!="function"?Ie.resolve(v):v}catch(x){return Ct(x)}},currentTransaction:{get:function(){return qe.trans||null}},waitFor:function(c,l){var f=Ie.resolve(typeof c=="function"?$i.ignoreTransaction(c):c).timeout(l||6e4);return qe.trans?qe.trans.waitFor(f):f},Promise:Ie,debug:{get:function(){return Be},set:function(c){Ee(c)}},derive:y,extend:h,props:_,override:D,Events:ls,on:Pi,liveQuery:gu,extendObservabilitySet:ia,getByKeyPath:R,setByKeyPath:A,delByKeyPath:H,shallowClone:Y,deepClone:Se,getObjectDiff:Io,cmp:Pt,asap:O,minKey:fn,addons:[],connections:{get:ps.toArray},errnames:We,dependencies:oa,cache:Yi,semVer:Xt,version:Xt.split(".").map(function(c){return parseInt(c)}).reduce(function(c,l,f){return c+l/Math.pow(10,f*2)})})),$i.maxKey=fs($i.dependencies.IDBKeyRange),typeof dispatchEvent<"u"&&typeof addEventListener<"u"&&(Pi($s,function(c){if(!Ii){var l;l=new CustomEvent(po,{detail:c}),Ii=!0,dispatchEvent(l),Ii=!1}}),addEventListener(po,function(c){var l=c.detail;Ii||Uo(l)}));function Uo(c){var l=Ii;try{Ii=!0,Pi.storagemutated.fire(c),Co(c,!0)}finally{Ii=l}}var Ii=!1,Di,No=function(){};typeof BroadcastChannel<"u"&&(No=function(){Di=new BroadcastChannel(po),Di.onmessage=function(c){return c.data&&Uo(c.data)}},No(),typeof Di.unref=="function"&&Di.unref(),Pi($s,function(c){Ii||Di.postMessage(c)})),typeof addEventListener<"u"&&(addEventListener("pagehide",function(c){if(!pi.disableBfCache&&c.persisted){Be&&console.debug("Dexie: handling persisted pagehide"),Di==null||Di.close();for(var l=0,f=ps.toArray();l<f.length;l++){var v=f[l];v.close({disableAutoOpen:!1})}}}),addEventListener("pageshow",function(c){!pi.disableBfCache&&c.persisted&&(Be&&console.debug("Dexie: handling persisted pageshow"),No(),Uo({all:new dn(-1/0,[[]])}))}));function Ld(c){return new cs({add:c})}function Ud(c){return new cs({remove:c})}function Nd(c,l){return new cs({replacePrefix:[c,l]})}Ie.rejectionMapper=Yt,Ee(Be);var Fd=Object.freeze({__proto__:null,DEFAULT_MAX_CONNECTIONS:_r,Dexie:pi,Entity:Xl,PropModification:cs,RangeSet:dn,add:Ld,cmp:Pt,default:pi,liveQuery:gu,mergeRanges:gs,rangesOverlap:su,remove:Ud,replacePrefix:Nd});return i(pi,Fd,{default:pi}),pi}))})(Va)),Va.exports}var ox=ax();const dl=rx(ox),Uh=Symbol.for("Dexie"),Za=globalThis[Uh]||(globalThis[Uh]=dl);if(dl.semVer!==Za.semVer)throw new Error(`Two different versions of Dexie loaded in the same app: ${dl.semVer} and ${Za.semVer}`);const{liveQuery:iM,mergeRanges:rM,rangesOverlap:sM,RangeSet:aM,cmp:oM,Entity:cM,PropModification:lM,replacePrefix:uM,add:hM,remove:fM,DexieYProvider:dM}=Za,pl=new Za("ReGreen");pl.version(1).stores({games:"id"});async function cx(r,e,t){const n=document.createElement("div");n.id="gameMenu",n.innerHTML=`
    <div class="menuContent">
      <h1></h1>
      <nav aria-label="Game menu">
        <button data-do="play">Play</button>
        <button data-do="resume">Resume</button>
        <button data-do="settings">Settings</button>
        <button data-do="home">Back to Home Screen</button>
      </nav>
      <div role="status"></div>
    </div>`;const i=document.createElement("button");i.id="pause",i.title="Pause (Esc)",i.setAttribute("aria-label","Pause"),i.innerHTML='<svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor"><rect x="4" y="2" width="4" height="16" rx="1"/><rect x="12" y="2" width="4" height="16" rx="1"/></svg>';const s=document.createElement("dialog");s.id="settings",s.setAttribute("aria-label","Settings"),s.innerHTML=`<div><h2>Settings</h2><button aria-label="Close settings">×</button></div>
    <nav><button>Graphics</button><button>Controls</button><button>Audio</button></nav>`,document.body.append(n,i,s),s.querySelector("button").onclick=()=>s.close(),J0(s);const a=s.querySelectorAll("nav button");for(const M of a)M.onclick=()=>{s.querySelector("#graphics").hidden=M!==a[0];for(const y of a)y.setAttribute("aria-pressed",y===M)};a[0].click();const o=[...n.querySelectorAll("button")],u=n.querySelector("[role=status]");let h,p,d=!1;function m(){if(!d||h!=="game")return;const M={id:1,...e()},y=JSON.stringify(M);y!==p&&(p=y,pl.games.put(structuredClone(M)).then(()=>{u.textContent=""}).catch(()=>{p=null,u.textContent="Autosave failed. Check browser storage."}))}function _(M){for(const y of o)y.classList.toggle("chosen",y===M)}function S(M){var y;M==="pause"&&m(),h=M,n.dataset.screen=M,r.clear(),(y=document.activeElement)==null||y.blur(),document.pointerLockElement&&document.exitPointerLock(),document.body.classList.toggle("inMenu",M!=="game"),n.hidden=M==="game",i.hidden=!n.hidden,n.querySelector("h1").textContent=M==="pause"?"Paused":"Re:Green";for(const g of o){const C=g.dataset.do;g.hidden=M==="pause"?C==="play":["resume","home"].includes(C)}_(o.find(g=>!g.hidden))}i.onclick=()=>S("pause");for(const M of o)M.onpointerenter=M.onfocus=()=>_(M),M.onclick=()=>{switch(M.dataset.do){case"settings":s.showModal();break;case"play":case"resume":S("game");break;case"home":S("home");break}};S("home"),n.inert=!0;try{const M=await pl.games.get(1);M&&t(M),d=!0}catch{u.textContent="Could not load local progress."}n.inert=!1,setInterval(m,3e3);for(const M of["click","drop","keyup","pagehide"])window.addEventListener(M,m);return document.addEventListener("visibilitychange",()=>{document.hidden&&m()}),{get active(){return h!=="game"},handle(M){var C;if(s.open)return!0;if(h==="game")return M.code!=="Escape"||M.repeat?!1:(S("pause"),!0);M.code==="Escape"&&h==="pause"&&S("game");const y=o.filter(I=>!I.hidden),g=y.findIndex(I=>I.classList.contains("chosen"));return["ArrowUp","ArrowDown","Enter","Space"].includes(M.code)&&(M.preventDefault(),M.code==="Enter"||M.code==="Space"?M.repeat||(C=y[g])==null||C.click():y[(g+(M.code==="ArrowDown"?1:-1)+y.length)%y.length].focus()),!0}}}function lx(r){const e=new Map,t=new Map,n=r.clone();return Cf(r,n,function(i,s){e.set(s,i),t.set(i,s)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;const s=i,a=e.get(i),o=a.skeleton.bones;s.skeleton=a.skeleton.clone(),s.bindMatrix.copy(a.bindMatrix),s.skeleton.bones=o.map(function(u){return t.get(u)}),s.bind(s.skeleton,s.bindMatrix)}),n}function Cf(r,e,t){t(r,e);for(let n=0;n<r.children.length;n++)Cf(r.children[n],e.children[n],t)}const ux=""+new URL("villager-DvgxWXUq.glb",import.meta.url).href,Bn={basic:{name:"Basic soil",factor:1,color:"#cf925c"},loam:{name:"Loamy soil",factor:.75,color:"#aa6340"},compost:{name:"Compost soil",factor:.5,color:"#704533"}},Yn={daisy:{name:"Daisy",seconds:20,color:"#fff5df"},poppy:{name:"Poppy",seconds:32,color:"#ff644b"},sunflower:{name:"Sunflower",seconds:48,color:"#ffbf28"}},Ws={bucket:["Water bucket",'<path d="M10 22Q9 -8 36 11L39 22" fill="none" stroke="#dceeee" stroke-width="3"/><path fill="#79bce5" d="M5 18H43L37 42H11Z"/><ellipse cx="24" cy="18" rx="18" ry="5" fill="#158fc6" stroke="#c1f4ff" stroke-width="3"/>']};for(const[r,e]of Object.entries(Bn))Ws[r]=[e.name+" · "+Math.round(100*e.factor)+"% growth time",`<path d="M3 34L9 23L20 12L31 15L45 32L32 40L13 39Z" fill="${e.color}" stroke="#f2c58b" stroke-width="2"/><path stroke="#ffda97" stroke-width="3" d="M14 28h5m8-6h4m-6 10h4"/>`];for(const[r,e]of Object.entries(Yn))Ws[r]=[e.name+" seeds · "+e.seconds+"s base",`<rect x="8" y="4" width="32" height="40" rx="4" fill="#f6dfb3"/><path stroke="#659447" stroke-width="4" d="M9 10h30M24 23v15l8-7"/><circle cx="24" cy="22" r="10" fill="${e.color}"/><circle cx="24" cy="22" r="4" fill="#895533"/>`];const Nh={Soil:Object.keys(Bn).map((r,e)=>[r,Bn[r].name,e?"Cuts growth time by "+Math.round((1-Bn[r].factor)*100)+"%.":"Grows plants at normal speed.",[2,3,5][e]]),Seed:Object.keys(Yn).map((r,e)=>[r,Yn[r].name+" seed","Blooms in "+Yn[r].seconds+" seconds on basic soil.",e+1]),Others:[["bucket","Water bucket","Waters one plant. Consumed on use.",1]]},ml=[[-2,-3.8],[2,-3.8],[-4.6,-5.6],[4.6,-5.6],[-4.7,-12.4],[4.7,-12.4]],hx=[[10,-11],[1,28],[-19,-11],[1,17],[-12,-12],[17,-12],[-3,5],[-4,-32],[1,-16],[-27,-13]];async function fx(r,e,t){const{scene:n,animations:i}=await e.loadAsync(ux),s=[["Green","Idle.001"],["Blue","Idle.002"],["Red","Idle"]];return[...ml,...hx].map(([a,o],u)=>{const h=u<ml.length,[p,d]=s[u%s.length],m=lx(n.getObjectByName("Villager_"+p+"_Rig")),_=h?Math.atan2(a,o+9):Math.atan2(-a,-o-8);h&&(a-=Math.sin(_)*1.05,o-=Math.cos(_)*1.05);const S=t.floor(a,o);if(S===null)throw new Error("Invalid villager position "+u);m.position.set(a,S,o),m.rotation.y=_,m.scale.setScalar(h?1.18:1.05),m.traverse(g=>{g.isMesh&&(g.castShadow=!0)}),r.add(m);const M=new Mf(m),y=M.clipAction(i.find(g=>g.name===d));return y.time=u*.31%y.getClip().duration,y.play(),{npc:m,mixer:M}})}async function dx(r,e,t,n,i,s){const a=await fx(r,e,s),o=document.createElement("dialog");o.id="shop",o.setAttribute("aria-label","Shop"),o.innerHTML=`
    <div class="shopTop"><strong id="balance"></strong><button aria-label="Close shop">×</button></div>
    <h2>Garden Shop</h2><nav></nav><div id="products"></div><div id="receipt" role="status"></div>`,document.body.append(o);const u=d=>o.querySelector(d);u(".shopTop button").onclick=()=>o.close();function h(){u("#balance").textContent=t.coins+(t.coins===1?" coin":" coins")}function p(d){u("#receipt").textContent="";for(const m of u("nav").children)m.setAttribute("aria-pressed",m.textContent===d);u("#products").replaceChildren();for(const[m,_,S,M]of Nh[d]){const y=document.createElement("div");y.className="product",y.innerHTML=`<svg viewBox="0 0 48 48">${Ws[m][1]}</svg>
        <div><strong>${_}</strong><p>${S}</p></div>
        <span>${M} ${M===1?"coin":"coins"}</span><button>Buy</button>`;const g=y.querySelector("button");g.onclick=()=>{const C=t.buy(m,M);h(),u("#receipt").textContent=C||"Purchased "+_+" · "+t.quantity(m)+" owned"},u("#products").append(y)}}for(const d of Object.keys(Nh)){const m=document.createElement("button");m.textContent=d,m.onclick=()=>p(d),u("nav").append(m)}return{tick(d){for(const m of a)m.mixer.update(d)},get open(){return o.open},get near(){return ml.some(([d,m])=>Math.hypot(i.position.x-d,i.position.z-m)<2.85)},blocked(d,m){return a.some(({npc:_})=>Math.hypot(d-_.position.x,m-_.position.z)<.48)},handle(d,m){return o.open?(d.code==="KeyB"&&!d.repeat&&o.close(),!0):!m||!this.near||d.code!=="KeyB"||d.repeat?!1:(n.clear(),document.pointerLockElement&&document.exitPointerLock(),h(),p("Soil"),o.showModal(),!0)}}}function Hr(r,e,t,n,i,s){const a=new un(e,new io({color:t,flatShading:!0}));return a.position.set(n,i,s),a.castShadow=!0,r.add(a),a}function px(r){const e=new ci;r.base.add(e),e.position.y=.09;const t=Yn[r.seed].seconds/32;Hr(e,new Qa(.024,.04,t,6),4490048,0,t/2,0);for(const i of[-1,1]){const s=Hr(e,new Ol(.23),6665020,i*.15,t*.43,0);s.scale.set(1,.35,.46),s.rotation.z=i*.5}const n=new ci;n.position.y=t,e.add(n),n.rotation.x=r.seed==="sunflower"?1:.42;for(let i=0;i<8;i++){const s=i*Math.PI/4,a=Hr(n,new Fl(.14),Yn[r.seed].color,Math.cos(s)*.18,0,Math.sin(s)*.18);a.scale.set(1,.4,.65),a.rotation.y=-s}Hr(n,new eo(.115),r.seed==="daisy"?16760096:6895394,0,.04,0),r.head=n,r.plant=e,n.visible=!1,e.scale.setScalar(.12)}function mx(r,e,t,n,i,s,a){const o=new Map,u=new ul;u.layers.enable(1);const h=new un(new no(.55,.6,40),new Si({color:16775830,side:kn}));h.rotation.x=-Math.PI/2,r.add(h);const p=document.createElement("button"),d=document.createElement("button"),m=document.createElement("div");p.id="mode",d.id="plotAction",m.id="guide",document.body.append(p,d,m);let _=!1,S=null;function M(E){_=E,i.clear(),E&&document.pointerLockElement&&document.exitPointerLock(),document.body.classList.toggle("planting",E),p.innerHTML="<kbd>Tab</kbd>"+(E?"Explore":"Planting"),S=null,h.visible=!1,d.hidden=!0,m.hidden=!E}p.onclick=()=>M(!_),t.addEventListener("click",E=>{if(!_||n.open)return;u.setFromCamera({x:2*E.clientX/innerWidth-1,y:1-2*E.clientY/innerHeight},e),S=null,h.visible=!1;const D=a.pick(u);if(!D)return;const F=Math.round(D.x/1.2),O=Math.round(D.z/1.2),z=a.floor(F*1.2,O*1.2);z===null||s(F*1.2,O*1.2)||(S=F+","+O,h.position.set(F*1.2,z+.045,O*1.2),h.visible=!0)});function y(){if(!_||!S||n.open)return;const E=o.get(S),D=n.held;if(!E&&Bn[D])return["P","Place soil"];if(E&&!E.seed&&Yn[D])return["S","Plant seed"];if(E!=null&&E.seed&&!E.plant&&D==="bucket")return["S","Shower"]}function g(){y()&&(C(S,n.held,h.position.x,h.position.z),n.consume(),d.hidden=!0)}function C(E,D,F,O){const z=o.get(E);if(Bn[D]){const R=Hr(r,new Qa(.49,.54,.12,12),Bn[D].color,F,a.floor(F,O)+.06,O);o.set(E,{base:R,soil:D})}else Yn[D]?(z.seed=D,z.duration=Yn[D].seconds*Bn[z.soil].factor,z.kernel=Hr(z.base,new eo(.09),16768642,0,.095,0)):(z.kernel.visible=!1,z.base.material.color.multiplyScalar(.56),z.elapsed=0,px(z))}d.onclick=g;function I(){const E=o.get(S),D=y();let F="Click the ground to select a plot";if(S&&(F=E?Bn[E.soil].name+" · Select seeds":"Select soil in the hotbar",!E&&D&&(F=Bn[n.held].name),E&&!E.seed&&D&&(F=Bn[E.soil].name+" · "+Yn[n.held].name),E!=null&&E.seed)){const re=n.quantity("bucket"),oe=E.plant?E.elapsed>=E.duration?"Grown":Math.ceil(E.duration-E.elapsed)+"s left":re?"Needs water ("+re+" left)":"Buy a water bucket at the shop";F=Yn[E.seed].name+" · "+Bn[E.soil].name+" · "+oe}if(m.textContent!==F&&(m.textContent=F),d.hidden=!D,!D)return;const O=h.position.clone().project(e);if(Math.abs(O.x)>1||Math.abs(O.y)>1||Math.abs(O.z)>1){d.hidden=!0;return}d.dataset.label!==D[1]&&(d.dataset.label=D[1],d.innerHTML="<kbd>"+D[0]+"</kbd>"+D[1]);const z=(O.x+1)*innerWidth/2,R=(1-O.y)*innerHeight/2,A=parseFloat(getComputedStyle(p).left),H=z+d.offsetWidth+50+A<innerWidth?z+50:z-d.offsetWidth-50,Y=document.querySelector("#bar").getBoundingClientRect().top,ie=H<p.offsetWidth+A+12?p.getBoundingClientRect().top:Y;d.style.left=Math.max(A,Math.min(H,innerWidth-d.offsetWidth-A))+"px",d.style.top=Math.max(A,Math.min(ie-d.offsetHeight-12,R-24))+"px"}return{snapshot(){return Array.from(o,([E,{soil:D,seed:F,elapsed:O}])=>({key:E,soil:D,seed:F,elapsed:O}))},restore(E,D=!1){this.reset();for(const{key:F,soil:O,seed:z,elapsed:R}of E){const[A,H]=F.split(",").map(Number);let Y=F;if(D)e:for(let oe=0;oe<=32;oe++)for(let X=-oe;X<=oe;X++)for(let pe=-oe;pe<=oe;pe++){if(Math.max(Math.abs(X),Math.abs(pe))!==oe)continue;const Q=A+X,Se=H+pe,Re=Q+","+Se;if(!(o.has(Re)||s(Q*1.2,Se*1.2)||a.floor(Q*1.2,Se*1.2)===null)){Y=Re;break e}}const[ie,re]=Y.split(",").map(Number);C(Y,O,ie*1.2,re*1.2),z&&C(Y,z),R!=null&&(C(Y,"bucket"),o.get(Y).elapsed=R)}this.tick(0)},get active(){return _},handle(E){if(E.code==="Tab")return E.preventDefault(),E.repeat||M(!_),!0;if(!_)return!1;if(E.code==="Escape")return M(!1),!0;if(E.code==="KeyS"&&E.repeat)return!0;const D=y();return D&&E.code==="Key"+D[0]?(E.repeat||g(),!0):!1},tick(E){for(const D of o.values()){if(!D.plant||E>0&&D.elapsed>=D.duration)continue;D.elapsed=Math.min(D.duration,D.elapsed+E);const F=D.elapsed/D.duration;D.plant.scale.setScalar(.12+.88*F),D.head.visible=F>.65,D.head.scale.setScalar(Math.max(0,(F-.65)/.35))}_&&I()},reset(){M(!1);for(const{base:E}of o.values())r.remove(E),E.traverse(D=>{var F,O;(F=D.geometry)==null||F.dispose(),(O=D.material)==null||O.dispose()});o.clear()}}}const _c={...Ws,bottle:["Plastic bottle",'<rect x="18" y="3" width="12" height="6" rx="2" fill="#67eec5"/><path fill="#b5ecff" d="M19 10h10v4l6 6v21q0 4-5 4H18q-5 0-5-4V20l6-6z"/><path fill="#439cca" d="M13 24h22v12H13z"/>'],can:["Metal can",'<rect x="10" y="6" width="28" height="36" rx="5" fill="#e6ebda"/><path fill="#ed794e" d="M10 13h28v23H10z"/><circle cx="24" cy="24" r="7" fill="#ffdf8e"/>'],bag:["Rubbish bag",'<path fill="#99a6be" d="M15 5h18l-5 10Q55 43 30 44H18Q-7 43 20 15z"/><path stroke="#f8d986" stroke-width="4" d="M16 15h16"/><path stroke="#d2deef" stroke-width="4" fill="none" d="M19 23q-7 8-5 13"/>']},Fh=new Set(["can","bottle","bag"]);function gx(r){const e=document.createElement("div");e.id="inventory",e.innerHTML=`
    <div id="pack" hidden>
      <div class="packTitle">Backpack <span id="coins"></span><button id="closePack" aria-label="Close backpack">×</button></div>
      <div id="grid"></div>
      <div id="details" aria-live="polite"></div>
    </div>
    <div id="bar"><button id="more" title="Backpack (I)" aria-label="Open backpack">...</button></div>
    <div id="actions" hidden></div>`,document.body.append(e);const t=M=>e.querySelector("#"+M),n=t("pack"),i=t("actions"),s=t("more");let a=0,o=0,u=null;const h=Array(105).fill(null),p=h.map((M,y)=>{const g=document.createElement("button");return g.className="slot",y<5?t("bar").insertBefore(g,s):t("grid").append(g),g.onclick=()=>m(y),g.oncontextmenu=C=>{if(C.preventDefault(),n.hidden)return;m(y);const I=h[y];if(!Fh.has(I==null?void 0:I.type))return;const E=document.createElement("button");E.textContent="Recycle (+1 coin)",E.onclick=()=>{h[y]===I&&(o++,h[y]=null,_())},i.replaceChildren(E),i.hidden=!1;const D=parseFloat(getComputedStyle(e).paddingLeft);i.style.left=Math.max(D,Math.min(C.clientX,innerWidth-i.offsetWidth-D))+"px",i.style.top=Math.max(D,Math.min(C.clientY,innerHeight-i.offsetHeight-D))+"px"},g.ondragstart=C=>{if(n.hidden||!h[y])return C.preventDefault();u=y,C.dataTransfer.setData("text/plain",String(y)),C.dataTransfer.effectAllowed="move",m(y)},g.ondragover=C=>{u!==null&&(C.preventDefault(),g.classList.add("target"))},g.ondragleave=()=>g.classList.remove("target"),g.ondragend=d,g.ondrop=C=>{if(C.preventDefault(),u===null)return;const I=h[y];h[y]=h[u],h[u]=I,d(),a=y,_()},g});function d(){u=null,p.forEach(M=>M.classList.remove("target"))}function m(M){i.hidden=!0,a=M,p.forEach((C,I)=>C.classList.toggle("selected",I===M));const y=h[M],g=Fh.has(y==null?void 0:y.type)?"Right-click to recycle":(y==null?void 0:y.type)==="bucket"?"One bucket waters one plant":"Select in hotbar to plant";t("details").textContent=y?_c[y.type][0]+" ? "+g:"Drag items between slots"}function _(){p.forEach((M,y)=>{const g=h[y];M.draggable=!!g&&!n.hidden,M.title=g?_c[g.type][0]:"Empty slot",M.setAttribute("aria-label",(y<5?"Hotbar "+(y+1):"Backpack "+(y-4))+" "+M.title),M.innerHTML=(y<5?"<sup>"+(y+1)+"</sup>":"")+(g?'<svg viewBox="0 0 48 48">'+_c[g.type][1]+"</svg>":"")+(g!=null&&g.equipped?"<b>✓</b>":""),g!=null&&g.count&&(M.innerHTML+='<span class="qty">'+g.count+"</span>")}),t("coins").textContent=o+(o===1?" coin":" coins"),m(a)}function S(){r.clear(),d(),n.hidden=!n.hidden,s.hidden=!n.hidden,document.body.classList.toggle("packing",!n.hidden),!n.hidden&&document.pointerLockElement&&document.exitPointerLock(),n.hidden&&a>=5&&(a=0),_()}return s.onclick=t("closePack").onclick=S,document.addEventListener("pointerdown",M=>{i.contains(M.target)||(i.hidden=!0)}),{snapshot(){return{items:h,coins:o,selected:a}},restore(M){h.splice(0,h.length,...M.items),o=M.coins,a=M.selected,_()},get held(){var M;return(M=h[a])==null?void 0:M.type},get coins(){return o},quantity(M){var y;return((y=h.find(g=>(g==null?void 0:g.type)===M))==null?void 0:y.count)||0},buy(M,y){if(o<y)return"Not enough coins";const g=h.findIndex(C=>(C==null?void 0:C.type)===M);if(g>=0)h[g].count++;else{const C=h.indexOf(null);if(C<0)return"Backpack full";h[C]={type:M,count:1}}return o-=y,_(),null},consume(){--h[a].count===0&&(h[a]=null),_()},get open(){return!n.hidden},reset(){h.fill(null),["basic","daisy","bucket","loam","sunflower","compost","poppy","bottle"].forEach((y,g)=>h[g]={type:y,count:Ws[y]?6:null}),o=20,a=0,_()},add(M){const y=h.indexOf(null);return y<0?!1:(h[y]={type:M},_(),!0)},handle(M){return M.code==="KeyI"||M.code==="Escape"&&!n.hidden?(M.preventDefault(),M.repeat||(M.code==="Escape"&&!i.hidden?i.hidden=!0:S()),!0):(/^Digit[1-5]$/.test(M.code)&&m(Number(M.code.at(-1))-1),!n.hidden)}}}function Oh(r,e){if(e===_p)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),r;if(e===sl||e===tf){let t=r.getIndex();if(t===null){const a=[],o=r.getAttribute("position");if(o!==void 0){for(let u=0;u<o.count;u++)a.push(u);r.setIndex(a),t=r.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),r}const n=t.count-2,i=[];if(e===sl)for(let a=1;a<=n;a++)i.push(t.getX(0)),i.push(t.getX(a)),i.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(i.push(t.getX(a)),i.push(t.getX(a+1)),i.push(t.getX(a+2))):(i.push(t.getX(a+2)),i.push(t.getX(a+1)),i.push(t.getX(a)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const s=r.clone();return s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),r}class _x extends ns{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Sx(t)}),this.register(function(t){return new bx(t)}),this.register(function(t){return new Dx(t)}),this.register(function(t){return new Lx(t)}),this.register(function(t){return new Ux(t)}),this.register(function(t){return new Tx(t)}),this.register(function(t){return new wx(t)}),this.register(function(t){return new Ax(t)}),this.register(function(t){return new Rx(t)}),this.register(function(t){return new Mx(t)}),this.register(function(t){return new Cx(t)}),this.register(function(t){return new Ex(t)}),this.register(function(t){return new Ix(t)}),this.register(function(t){return new Px(t)}),this.register(function(t){return new yx(t)}),this.register(function(t){return new Nx(t)}),this.register(function(t){return new Fx(t)})}load(e,t,n,i){const s=this;let a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){const h=Is.extractUrlBase(e);a=Is.resolveURL(h,this.path)}else a=Is.extractUrlBase(e);this.manager.itemStart(e);const o=function(h){i?i(h):console.error(h),s.manager.itemError(e),s.manager.itemEnd(e)},u=new xf(this.manager);u.setPath(this.path),u.setResponseType("arraybuffer"),u.setRequestHeader(this.requestHeader),u.setWithCredentials(this.withCredentials),u.load(e,function(h){try{s.parse(h,a,function(p){t(p),s.manager.itemEnd(e)},o)}catch(p){o(p)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let s;const a={},o={},u=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(u.decode(new Uint8Array(e,0,4))===Pf){try{a[wt.KHR_BINARY_GLTF]=new Ox(e)}catch(d){i&&i(d);return}s=JSON.parse(a[wt.KHR_BINARY_GLTF].content)}else s=JSON.parse(u.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const h=new $x(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});h.fileLoader.setRequestHeader(this.requestHeader);for(let p=0;p<this.pluginCallbacks.length;p++){const d=this.pluginCallbacks[p](h);d.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[d.name]=d,a[d.name]=!0}if(s.extensionsUsed)for(let p=0;p<s.extensionsUsed.length;++p){const d=s.extensionsUsed[p],m=s.extensionsRequired||[];switch(d){case wt.KHR_MATERIALS_UNLIT:a[d]=new xx;break;case wt.KHR_DRACO_MESH_COMPRESSION:a[d]=new Bx(s,this.dracoLoader);break;case wt.KHR_TEXTURE_TRANSFORM:a[d]=new kx;break;case wt.KHR_MESH_QUANTIZATION:a[d]=new zx;break;default:m.indexOf(d)>=0&&o[d]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+d+'".')}}h.setExtensions(a),h.setPlugins(o),h.parse(n,i)}parseAsync(e,t){const n=this;return new Promise(function(i,s){n.parse(e,t,i,s)})}}function vx(){let r={};return{get:function(e){return r[e]},add:function(e,t){r[e]=t},remove:function(e){delete r[e]},removeAll:function(){r={}}}}const wt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class yx{constructor(e){this.parser=e,this.name=wt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){const s=t[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let i=t.cache.get(n);if(i)return i;const s=t.json,u=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e];let h;const p=new pt(16777215);u.color!==void 0&&p.setRGB(u.color[0],u.color[1],u.color[2],En);const d=u.range!==void 0?u.range:0;switch(u.type){case"directional":h=new kl(p),h.target.position.set(0,0,-1),h.add(h.target);break;case"point":h=new jm(p),h.distance=d;break;case"spot":h=new Xm(p),h.distance=d,u.spot=u.spot||{},u.spot.innerConeAngle=u.spot.innerConeAngle!==void 0?u.spot.innerConeAngle:0,u.spot.outerConeAngle=u.spot.outerConeAngle!==void 0?u.spot.outerConeAngle:Math.PI/4,h.angle=u.spot.outerConeAngle,h.penumbra=1-u.spot.innerConeAngle/u.spot.outerConeAngle,h.target.position.set(0,0,-1),h.add(h.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+u.type)}return h.position.set(0,0,0),ri(h,u),u.intensity!==void 0&&(h.intensity=u.intensity),h.name=t.createUniqueName(u.name||"light_"+e),i=Promise.resolve(h),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,s=n.json.nodes[e],o=(s.extensions&&s.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(u){return n._getNodeRef(t.cache,o,u)})}}class xx{constructor(){this.name=wt.KHR_MATERIALS_UNLIT}getMaterialType(){return Si}extendParams(e,t,n){const i=[];e.color=new pt(1,1,1),e.opacity=1;const s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){const a=s.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],En),e.opacity=a[3]}s.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",s.baseColorTexture,ln))}return Promise.all(i)}}class Mx{constructor(e){this.parser=e,this.name=wt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=i.extensions[this.name].emissiveStrength;return s!==void 0&&(t.emissiveIntensity=s),Promise.resolve()}}class Sx{constructor(e){this.parser=e,this.name=wt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ti}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],a=i.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(s.push(n.assignTexture(t,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){const o=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new vt(o,o)}return Promise.all(s)}}class bx{constructor(e){this.parser=e,this.name=wt.KHR_MATERIALS_DISPERSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ti}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=i.extensions[this.name];return t.dispersion=s.dispersion!==void 0?s.dispersion:0,Promise.resolve()}}class Ex{constructor(e){this.parser=e,this.name=wt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ti}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],a=i.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(s)}}class Tx{constructor(e){this.parser=e,this.name=wt.KHR_MATERIALS_SHEEN}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ti}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[];t.sheenColor=new pt(0,0,0),t.sheenRoughness=0,t.sheen=1;const a=i.extensions[this.name];if(a.sheenColorFactor!==void 0){const o=a.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],En)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&s.push(n.assignTexture(t,"sheenColorMap",a.sheenColorTexture,ln)),a.sheenRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(s)}}class wx{constructor(e){this.parser=e,this.name=wt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ti}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],a=i.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&s.push(n.assignTexture(t,"transmissionMap",a.transmissionTexture)),Promise.all(s)}}class Ax{constructor(e){this.parser=e,this.name=wt.KHR_MATERIALS_VOLUME}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ti}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],a=i.extensions[this.name];t.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&s.push(n.assignTexture(t,"thicknessMap",a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;const o=a.attenuationColor||[1,1,1];return t.attenuationColor=new pt().setRGB(o[0],o[1],o[2],En),Promise.all(s)}}class Rx{constructor(e){this.parser=e,this.name=wt.KHR_MATERIALS_IOR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ti}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=i.extensions[this.name];return t.ior=s.ior!==void 0?s.ior:1.5,Promise.resolve()}}class Cx{constructor(e){this.parser=e,this.name=wt.KHR_MATERIALS_SPECULAR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ti}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],a=i.extensions[this.name];t.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&s.push(n.assignTexture(t,"specularIntensityMap",a.specularTexture));const o=a.specularColorFactor||[1,1,1];return t.specularColor=new pt().setRGB(o[0],o[1],o[2],En),a.specularColorTexture!==void 0&&s.push(n.assignTexture(t,"specularColorMap",a.specularColorTexture,ln)),Promise.all(s)}}class Px{constructor(e){this.parser=e,this.name=wt.EXT_MATERIALS_BUMP}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ti}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],a=i.extensions[this.name];return t.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&s.push(n.assignTexture(t,"bumpMap",a.bumpTexture)),Promise.all(s)}}class Ix{constructor(e){this.parser=e,this.name=wt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ti}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],a=i.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&s.push(n.assignTexture(t,"anisotropyMap",a.anisotropyTexture)),Promise.all(s)}}class Dx{constructor(e){this.parser=e,this.name=wt.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;const s=i.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,a)}}class Lx{constructor(e){this.parser=e,this.name=wt.EXT_TEXTURE_WEBP}loadTexture(e){const t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;const a=s.extensions[t],o=i.images[a.source];let u=n.textureLoader;if(o.uri){const h=n.options.manager.getHandler(o.uri);h!==null&&(u=h)}return n.loadTextureImage(e,a.source,u)}}class Ux{constructor(e){this.parser=e,this.name=wt.EXT_TEXTURE_AVIF}loadTexture(e){const t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;const a=s.extensions[t],o=i.images[a.source];let u=n.textureLoader;if(o.uri){const h=n.options.manager.getHandler(o.uri);h!==null&&(u=h)}return n.loadTextureImage(e,a.source,u)}}class Nx{constructor(e){this.name=wt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const i=n.extensions[this.name],s=this.parser.getDependency("buffer",i.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(o){const u=i.byteOffset||0,h=i.byteLength||0,p=i.count,d=i.byteStride,m=new Uint8Array(o,u,h);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(p,d,m,i.mode,i.filter).then(function(_){return _.buffer}):a.ready.then(function(){const _=new ArrayBuffer(p*d);return a.decodeGltfBuffer(new Uint8Array(_),p,d,m,i.mode,i.filter),_})})}else return null}}class Fx{constructor(e){this.name=wt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const i=t.meshes[n.mesh];for(const h of i.primitives)if(h.mode!==On.TRIANGLES&&h.mode!==On.TRIANGLE_STRIP&&h.mode!==On.TRIANGLE_FAN&&h.mode!==void 0)return null;const a=n.extensions[this.name].attributes,o=[],u={};for(const h in a)o.push(this.parser.getDependency("accessor",a[h]).then(p=>(u[h]=p,u[h])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(h=>{const p=h.pop(),d=p.isGroup?p.children:[p],m=h[0].count,_=[];for(const S of d){const M=new xt,y=new G,g=new Jn,C=new G(1,1,1),I=new Sm(S.geometry,S.material,m);for(let E=0;E<m;E++)u.TRANSLATION&&y.fromBufferAttribute(u.TRANSLATION,E),u.ROTATION&&g.fromBufferAttribute(u.ROTATION,E),u.SCALE&&C.fromBufferAttribute(u.SCALE,E),I.setMatrixAt(E,M.compose(y,g,C));for(const E in u)if(E==="_COLOR_0"){const D=u[E];I.instanceColor=new ol(D.array,D.itemSize,D.normalized)}else E!=="TRANSLATION"&&E!=="ROTATION"&&E!=="SCALE"&&S.geometry.setAttribute(E,u[E]);qt.prototype.copy.call(I,S),this.parser.assignFinalMaterial(I),_.push(I)}return p.isGroup?(p.clear(),p.add(..._),p):_[0]}))}}const Pf="glTF",Ts=12,Bh={JSON:1313821514,BIN:5130562};class Ox{constructor(e){this.name=wt.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,Ts),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Pf)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const i=this.header.length-Ts,s=new DataView(e,Ts);let a=0;for(;a<i;){const o=s.getUint32(a,!0);a+=4;const u=s.getUint32(a,!0);if(a+=4,u===Bh.JSON){const h=new Uint8Array(e,Ts+a,o);this.content=n.decode(h)}else if(u===Bh.BIN){const h=Ts+a;this.body=e.slice(h,h+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class Bx{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=wt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,i=this.dracoLoader,s=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},u={},h={};for(const p in a){const d=gl[p]||p.toLowerCase();o[d]=a[p]}for(const p in e.attributes){const d=gl[p]||p.toLowerCase();if(a[p]!==void 0){const m=n.accessors[e.attributes[p]],_=Wr[m.componentType];h[d]=_.name,u[d]=m.normalized===!0}}return t.getDependency("bufferView",s).then(function(p){return new Promise(function(d,m){i.decodeDracoFile(p,function(_){for(const S in _.attributes){const M=_.attributes[S],y=u[S];y!==void 0&&(M.normalized=y)}d(_)},o,h,En,m)})})}}class kx{constructor(){this.name=wt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class zx{constructor(){this.name=wt.KHR_MESH_QUANTIZATION}}class If extends Gs{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i*3+i;for(let a=0;a!==i;a++)t[a]=n[s+a];return t}interpolate_(e,t,n,i){const s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,u=o*2,h=o*3,p=i-t,d=(n-t)/p,m=d*d,_=m*d,S=e*h,M=S-h,y=-2*_+3*m,g=_-m,C=1-y,I=g-m+d;for(let E=0;E!==o;E++){const D=a[M+E+o],F=a[M+E+u]*p,O=a[S+E+o],z=a[S+E]*p;s[E]=C*D+I*F+y*O+g*z}return s}}const Hx=new Jn;class Vx extends If{interpolate_(e,t,n,i){const s=super.interpolate_(e,t,n,i);return Hx.fromArray(s).normalize().toArray(s),s}}const On={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},Wr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},kh={9728:Sn,9729:Tn,9984:jh,9985:Fa,9986:ws,9987:ai},zh={33071:Vi,33648:Wa,10497:fr},vc={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},gl={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ki={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Gx={CUBICSPLINE:void 0,LINEAR:Os,STEP:Fs},yc={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Wx(r){return r.DefaultMaterial===void 0&&(r.DefaultMaterial=new io({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Ti})),r.DefaultMaterial}function sr(r,e,t){for(const n in t.extensions)r[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function ri(r,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(r.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Xx(r,e,t){let n=!1,i=!1,s=!1;for(let h=0,p=e.length;h<p;h++){const d=e[h];if(d.POSITION!==void 0&&(n=!0),d.NORMAL!==void 0&&(i=!0),d.COLOR_0!==void 0&&(s=!0),n&&i&&s)break}if(!n&&!i&&!s)return Promise.resolve(r);const a=[],o=[],u=[];for(let h=0,p=e.length;h<p;h++){const d=e[h];if(n){const m=d.POSITION!==void 0?t.getDependency("accessor",d.POSITION):r.attributes.position;a.push(m)}if(i){const m=d.NORMAL!==void 0?t.getDependency("accessor",d.NORMAL):r.attributes.normal;o.push(m)}if(s){const m=d.COLOR_0!==void 0?t.getDependency("accessor",d.COLOR_0):r.attributes.color;u.push(m)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(u)]).then(function(h){const p=h[0],d=h[1],m=h[2];return n&&(r.morphAttributes.position=p),i&&(r.morphAttributes.normal=d),s&&(r.morphAttributes.color=m),r.morphTargetsRelative=!0,r})}function Kx(r,e){if(r.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)r.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(r.morphTargetInfluences.length===t.length){r.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)r.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function jx(r){let e;const t=r.extensions&&r.extensions[wt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+xc(t.attributes):e=r.indices+":"+xc(r.attributes)+":"+r.mode,r.targets!==void 0)for(let n=0,i=r.targets.length;n<i;n++)e+=":"+xc(r.targets[n]);return e}function xc(r){let e="";const t=Object.keys(r).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+r[t[n]]+";";return e}function _l(r){switch(r){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function qx(r){return r.search(/\.jpe?g($|\?)/i)>0||r.search(/^data\:image\/jpeg/)===0?"image/jpeg":r.search(/\.webp($|\?)/i)>0||r.search(/^data\:image\/webp/)===0?"image/webp":r.search(/\.ktx2($|\?)/i)>0||r.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const Yx=new xt;class $x{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new vx,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,s=!1,a=-1;if(typeof navigator<"u"){const o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;const u=o.match(/Version\/(\d+)/);i=n&&u?parseInt(u[1],10):-1,s=o.indexOf("Firefox")>-1,a=s?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||s&&a<98?this.textureLoader=new Vm(this.options.manager):this.textureLoader=new Ym(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new xf(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,i=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){const o={scene:a[0][i.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:i.asset,parser:n,userData:{}};return sr(s,o,i),ri(o,i),Promise.all(n._invokeAll(function(u){return u.afterRoot&&u.afterRoot(o)})).then(function(){for(const u of o.scenes)u.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,s=t.length;i<s;i++){const a=t[i].joints;for(let o=0,u=a.length;o<u;o++)e[a[o]].isBone=!0}for(let i=0,s=e.length;i<s;i++){const a=e[i];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const i=n.clone(),s=(a,o)=>{const u=this.associations.get(a);u!=null&&this.associations.set(o,u);for(const[h,p]of a.children.entries())s(p,o.children[h])};return s(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const i=e(t[n]);if(i)return i}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let i=0;i<t.length;i++){const s=e(t[i]);s&&n.push(s)}return n}getDependency(e,t){const n=e+":"+t;let i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":i=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(s,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[wt.KHR_BINARY_GLTF].body);const i=this.options;return new Promise(function(s,a){n.load(Is.resolveURL(t.uri,i.path),s,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const i=t.byteLength||0,s=t.byteOffset||0;return n.slice(s,s+i)})}loadAccessor(e){const t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){const a=vc[i.type],o=Wr[i.componentType],u=i.normalized===!0,h=new o(i.count*a);return Promise.resolve(new bn(h,a,u))}const s=[];return i.bufferView!==void 0?s.push(this.getDependency("bufferView",i.bufferView)):s.push(null),i.sparse!==void 0&&(s.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(s).then(function(a){const o=a[0],u=vc[i.type],h=Wr[i.componentType],p=h.BYTES_PER_ELEMENT,d=p*u,m=i.byteOffset||0,_=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,S=i.normalized===!0;let M,y;if(_&&_!==d){const g=Math.floor(m/_),C="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+g+":"+i.count;let I=t.cache.get(C);I||(M=new h(o,g*_,i.count*_/p),I=new _m(M,_/p),t.cache.add(C,I)),y=new Pl(I,u,m%_/p,S)}else o===null?M=new h(i.count*u):M=new h(o,m,i.count*u),y=new bn(M,u,S);if(i.sparse!==void 0){const g=vc.SCALAR,C=Wr[i.sparse.indices.componentType],I=i.sparse.indices.byteOffset||0,E=i.sparse.values.byteOffset||0,D=new C(a[1],I,i.sparse.count*g),F=new h(a[2],E,i.sparse.count*u);o!==null&&(y=new bn(y.array.slice(),y.itemSize,y.normalized)),y.normalized=!1;for(let O=0,z=D.length;O<z;O++){const R=D[O];if(y.setX(R,F[O*u]),u>=2&&y.setY(R,F[O*u+1]),u>=3&&y.setZ(R,F[O*u+2]),u>=4&&y.setW(R,F[O*u+3]),u>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}y.normalized=S}return y})}loadTexture(e){const t=this.json,n=this.options,s=t.textures[e].source,a=t.images[s];let o=this.textureLoader;if(a.uri){const u=n.manager.getHandler(a.uri);u!==null&&(o=u)}return this.loadTextureImage(e,s,o)}loadTextureImage(e,t,n){const i=this,s=this.json,a=s.textures[e],o=s.images[t],u=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[u])return this.textureCache[u];const h=this.loadImageSource(t,n).then(function(p){p.flipY=!1,p.name=a.name||o.name||"",p.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(p.name=o.uri);const m=(s.samplers||{})[a.sampler]||{};return p.magFilter=kh[m.magFilter]||Tn,p.minFilter=kh[m.minFilter]||ai,p.wrapS=zh[m.wrapS]||fr,p.wrapT=zh[m.wrapT]||fr,p.generateMipmaps=!p.isCompressedTexture&&p.minFilter!==Sn&&p.minFilter!==Tn,i.associations.set(p,{textures:e}),p}).catch(function(){return null});return this.textureCache[u]=h,h}loadImageSource(e,t){const n=this,i=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());const a=i.images[e],o=self.URL||self.webkitURL;let u=a.uri||"",h=!1;if(a.bufferView!==void 0)u=n.getDependency("bufferView",a.bufferView).then(function(d){h=!0;const m=new Blob([d],{type:a.mimeType});return u=o.createObjectURL(m),u});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const p=Promise.resolve(u).then(function(d){return new Promise(function(m,_){let S=m;t.isImageBitmapLoader===!0&&(S=function(M){const y=new an(M);y.needsUpdate=!0,m(y)}),t.load(Is.resolveURL(d,s.path),S,void 0,_)})}).then(function(d){return h===!0&&o.revokeObjectURL(u),ri(d,a),d.userData.mimeType=a.mimeType||qx(a.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",u),d});return this.sourceCache[e]=p,p}assignTexture(e,t,n,i){const s=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),s.extensions[wt.KHR_TEXTURE_TRANSFORM]){const o=n.extensions!==void 0?n.extensions[wt.KHR_TEXTURE_TRANSFORM]:void 0;if(o){const u=s.associations.get(a);a=s.extensions[wt.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),s.associations.set(a,u)}}return i!==void 0&&(a.colorSpace=i),e[t]=a,a})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const i=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){const o="PointsMaterial:"+n.uuid;let u=this.cache.get(o);u||(u=new mf,li.prototype.copy.call(u,n),u.color.copy(n.color),u.map=n.map,u.sizeAttenuation=!1,this.cache.add(o,u)),n=u}else if(e.isLine){const o="LineBasicMaterial:"+n.uuid;let u=this.cache.get(o);u||(u=new pf,li.prototype.copy.call(u,n),u.color.copy(n.color),u.map=n.map,this.cache.add(o,u)),n=u}if(i||s||a){let o="ClonedMaterial:"+n.uuid+":";i&&(o+="derivative-tangents:"),s&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let u=this.cache.get(o);u||(u=n.clone(),s&&(u.vertexColors=!0),a&&(u.flatShading=!0),i&&(u.normalScale&&(u.normalScale.y*=-1),u.clearcoatNormalScale&&(u.clearcoatNormalScale.y*=-1)),this.cache.add(o,u),this.associations.set(u,this.associations.get(n))),n=u}e.material=n}getMaterialType(){return io}loadMaterial(e){const t=this,n=this.json,i=this.extensions,s=n.materials[e];let a;const o={},u=s.extensions||{},h=[];if(u[wt.KHR_MATERIALS_UNLIT]){const d=i[wt.KHR_MATERIALS_UNLIT];a=d.getMaterialType(),h.push(d.extendParams(o,s,t))}else{const d=s.pbrMetallicRoughness||{};if(o.color=new pt(1,1,1),o.opacity=1,Array.isArray(d.baseColorFactor)){const m=d.baseColorFactor;o.color.setRGB(m[0],m[1],m[2],En),o.opacity=m[3]}d.baseColorTexture!==void 0&&h.push(t.assignTexture(o,"map",d.baseColorTexture,ln)),o.metalness=d.metallicFactor!==void 0?d.metallicFactor:1,o.roughness=d.roughnessFactor!==void 0?d.roughnessFactor:1,d.metallicRoughnessTexture!==void 0&&(h.push(t.assignTexture(o,"metalnessMap",d.metallicRoughnessTexture)),h.push(t.assignTexture(o,"roughnessMap",d.metallicRoughnessTexture))),a=this._invokeOne(function(m){return m.getMaterialType&&m.getMaterialType(e)}),h.push(Promise.all(this._invokeAll(function(m){return m.extendMaterialParams&&m.extendMaterialParams(e,o)})))}s.doubleSided===!0&&(o.side=kn);const p=s.alphaMode||yc.OPAQUE;if(p===yc.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,p===yc.MASK&&(o.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&a!==Si&&(h.push(t.assignTexture(o,"normalMap",s.normalTexture)),o.normalScale=new vt(1,1),s.normalTexture.scale!==void 0)){const d=s.normalTexture.scale;o.normalScale.set(d,d)}if(s.occlusionTexture!==void 0&&a!==Si&&(h.push(t.assignTexture(o,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&a!==Si){const d=s.emissiveFactor;o.emissive=new pt().setRGB(d[0],d[1],d[2],En)}return s.emissiveTexture!==void 0&&a!==Si&&h.push(t.assignTexture(o,"emissiveMap",s.emissiveTexture,ln)),Promise.all(h).then(function(){const d=new a(o);return s.name&&(d.name=s.name),ri(d,s),t.associations.set(d,{materials:e}),s.extensions&&sr(i,d,s),d})}createUniqueName(e){const t=Nt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,i=this.primitiveCache;function s(o){return n[wt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(u){return Hh(u,o,t)})}const a=[];for(let o=0,u=e.length;o<u;o++){const h=e[o],p=jx(h),d=i[p];if(d)a.push(d.promise);else{let m;h.extensions&&h.extensions[wt.KHR_DRACO_MESH_COMPRESSION]?m=s(h):m=Hh(new An,h,t),i[p]={primitive:h,promise:m},a.push(m)}}return Promise.all(a)}loadMesh(e){const t=this,n=this.json,i=this.extensions,s=n.meshes[e],a=s.primitives,o=[];for(let u=0,h=a.length;u<h;u++){const p=a[u].material===void 0?Wx(this.cache):this.getDependency("material",a[u].material);o.push(p)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(u){const h=u.slice(0,u.length-1),p=u[u.length-1],d=[];for(let _=0,S=p.length;_<S;_++){const M=p[_],y=a[_];let g;const C=h[_];if(y.mode===On.TRIANGLES||y.mode===On.TRIANGLE_STRIP||y.mode===On.TRIANGLE_FAN||y.mode===void 0)g=s.isSkinnedMesh===!0?new ym(M,C):new un(M,C),g.isSkinnedMesh===!0&&g.normalizeSkinWeights(),y.mode===On.TRIANGLE_STRIP?g.geometry=Oh(g.geometry,tf):y.mode===On.TRIANGLE_FAN&&(g.geometry=Oh(g.geometry,sl));else if(y.mode===On.LINES)g=new wm(M,C);else if(y.mode===On.LINE_STRIP)g=new Ul(M,C);else if(y.mode===On.LINE_LOOP)g=new Am(M,C);else if(y.mode===On.POINTS)g=new Rm(M,C);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+y.mode);Object.keys(g.geometry.morphAttributes).length>0&&Kx(g,s),g.name=t.createUniqueName(s.name||"mesh_"+e),ri(g,s),y.extensions&&sr(i,g,y),t.assignFinalMaterial(g),d.push(g)}for(let _=0,S=d.length;_<S;_++)t.associations.set(d[_],{meshes:e,primitives:_});if(d.length===1)return s.extensions&&sr(i,d[0],s),d[0];const m=new ci;s.extensions&&sr(i,m,s),t.associations.set(m,{meshes:e});for(let _=0,S=d.length;_<S;_++)m.add(d[_]);return m})}loadCamera(e){let t;const n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Mn(lr.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new so(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),ri(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let i=0,s=t.joints.length;i<s;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){const s=i.pop(),a=i,o=[],u=[];for(let h=0,p=a.length;h<p;h++){const d=a[h];if(d){o.push(d);const m=new xt;s!==null&&m.fromArray(s.array,h*16),u.push(m)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[h])}return new Dl(o,u)})}loadAnimation(e){const t=this.json,n=this,i=t.animations[e],s=i.name?i.name:"animation_"+e,a=[],o=[],u=[],h=[],p=[];for(let d=0,m=i.channels.length;d<m;d++){const _=i.channels[d],S=i.samplers[_.sampler],M=_.target,y=M.node,g=i.parameters!==void 0?i.parameters[S.input]:S.input,C=i.parameters!==void 0?i.parameters[S.output]:S.output;M.node!==void 0&&(a.push(this.getDependency("node",y)),o.push(this.getDependency("accessor",g)),u.push(this.getDependency("accessor",C)),h.push(S),p.push(M))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(u),Promise.all(h),Promise.all(p)]).then(function(d){const m=d[0],_=d[1],S=d[2],M=d[3],y=d[4],g=[];for(let I=0,E=m.length;I<E;I++){const D=m[I],F=_[I],O=S[I],z=M[I],R=y[I];if(D===void 0)continue;D.updateMatrix&&D.updateMatrix();const A=n._createAnimationTracks(D,F,O,z,R);if(A)for(let H=0;H<A.length;H++)g.push(A[H])}const C=new ll(s,void 0,g);return ri(C,i),C})}createNodeMesh(e){const t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(s){const a=n._getNodeRef(n.meshCache,i.mesh,s);return i.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let u=0,h=i.weights.length;u<h;u++)o.morphTargetInfluences[u]=i.weights[u]}),a})}loadNode(e){const t=this.json,n=this,i=t.nodes[e],s=n._loadNodeShallow(e),a=[],o=i.children||[];for(let h=0,p=o.length;h<p;h++)a.push(n.getDependency("node",o[h]));const u=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([s,Promise.all(a),u]).then(function(h){const p=h[0],d=h[1],m=h[2];m!==null&&p.traverse(function(_){_.isSkinnedMesh&&_.bind(m,Yx)});for(let _=0,S=d.length;_<S;_++)p.add(d[_]);return p})}_loadNodeShallow(e){const t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const s=t.nodes[e],a=s.name?i.createUniqueName(s.name):"",o=[],u=i._invokeOne(function(h){return h.createNodeMesh&&h.createNodeMesh(e)});return u&&o.push(u),s.camera!==void 0&&o.push(i.getDependency("camera",s.camera).then(function(h){return i._getNodeRef(i.cameraCache,s.camera,h)})),i._invokeAll(function(h){return h.createNodeAttachment&&h.createNodeAttachment(e)}).forEach(function(h){o.push(h)}),this.nodeCache[e]=Promise.all(o).then(function(h){let p;if(s.isBone===!0?p=new df:h.length>1?p=new ci:h.length===1?p=h[0]:p=new qt,p!==h[0])for(let d=0,m=h.length;d<m;d++)p.add(h[d]);if(s.name&&(p.userData.name=s.name,p.name=a),ri(p,s),s.extensions&&sr(n,p,s),s.matrix!==void 0){const d=new xt;d.fromArray(s.matrix),p.applyMatrix4(d)}else s.translation!==void 0&&p.position.fromArray(s.translation),s.rotation!==void 0&&p.quaternion.fromArray(s.rotation),s.scale!==void 0&&p.scale.fromArray(s.scale);if(!i.associations.has(p))i.associations.set(p,{});else if(s.mesh!==void 0&&i.meshCache.refs[s.mesh]>1){const d=i.associations.get(p);i.associations.set(p,{...d})}return i.associations.get(p).nodes=e,p}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],i=this,s=new ci;n.name&&(s.name=i.createUniqueName(n.name)),ri(s,n),n.extensions&&sr(t,s,n);const a=n.nodes||[],o=[];for(let u=0,h=a.length;u<h;u++)o.push(i.getDependency("node",a[u]));return Promise.all(o).then(function(u){for(let p=0,d=u.length;p<d;p++)s.add(u[p]);const h=p=>{const d=new Map;for(const[m,_]of i.associations)(m instanceof li||m instanceof an)&&d.set(m,_);return p.traverse(m=>{const _=i.associations.get(m);_!=null&&d.set(m,_)}),d};return i.associations=h(s),s})}_createAnimationTracks(e,t,n,i,s){const a=[],o=e.name?e.name:e.uuid,u=[];ki[s.path]===ki.weights?e.traverse(function(m){m.morphTargetInfluences&&u.push(m.name?m.name:m.uuid)}):u.push(o);let h;switch(ki[s.path]){case ki.weights:h=$r;break;case ki.rotation:h=Zr;break;case ki.translation:case ki.scale:h=Jr;break;default:switch(n.itemSize){case 1:h=$r;break;case 2:case 3:default:h=Jr;break}break}const p=i.interpolation!==void 0?Gx[i.interpolation]:Os,d=this._getArrayFromAccessor(n);for(let m=0,_=u.length;m<_;m++){const S=new h(u[m]+"."+ki[s.path],t.array,d,p);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(S),a.push(S)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=_l(t.constructor),i=new Float32Array(t.length);for(let s=0,a=t.length;s<a;s++)i[s]=t[s]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const i=this instanceof Zr?Vx:If;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function Zx(r,e,t){const n=e.attributes,i=new ei;if(n.POSITION!==void 0){const o=t.json.accessors[n.POSITION],u=o.min,h=o.max;if(u!==void 0&&h!==void 0){if(i.set(new G(u[0],u[1],u[2]),new G(h[0],h[1],h[2])),o.normalized){const p=_l(Wr[o.componentType]);i.min.multiplyScalar(p),i.max.multiplyScalar(p)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const s=e.targets;if(s!==void 0){const o=new G,u=new G;for(let h=0,p=s.length;h<p;h++){const d=s[h];if(d.POSITION!==void 0){const m=t.json.accessors[d.POSITION],_=m.min,S=m.max;if(_!==void 0&&S!==void 0){if(u.setX(Math.max(Math.abs(_[0]),Math.abs(S[0]))),u.setY(Math.max(Math.abs(_[1]),Math.abs(S[1]))),u.setZ(Math.max(Math.abs(_[2]),Math.abs(S[2]))),m.normalized){const M=_l(Wr[m.componentType]);u.multiplyScalar(M)}o.max(u)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(o)}r.boundingBox=i;const a=new fi;i.getCenter(a.center),a.radius=i.min.distanceTo(i.max)/2,r.boundingSphere=a}function Hh(r,e,t){const n=e.attributes,i=[];function s(a,o){return t.getDependency("accessor",a).then(function(u){r.setAttribute(o,u)})}for(const a in n){const o=gl[a]||a.toLowerCase();o in r.attributes||i.push(s(n[a],o))}if(e.indices!==void 0&&!r.index){const a=t.getDependency("accessor",e.indices).then(function(o){r.setIndex(o)});i.push(a)}return Dt.workingColorSpace!==En&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Dt.workingColorSpace}" not supported.`),ri(r,e),Zx(r,e,t),Promise.all(i).then(function(){return e.targets!==void 0?Xx(r,e.targets,t):r})}const Jx=""+new URL("player-nKmijeHQ.glb",import.meta.url).href,Qx=""+new URL("Water Bottle Assets-CNn-76W6.glb",import.meta.url).href,eM=""+new URL("Canned food waste-DDVGB-4s.glb",import.meta.url).href,tM=""+new URL("Rubbish Assets-CqIzQuvN.glb",import.meta.url).href,Rs=document.querySelector("output"),zi=new gm,Fr=new Mn(52,1,.05,100),hr=new K0({antialias:!0});document.body.append(hr.domElement);hr.shadowMap.enabled=!0;hr.shadowMap.type=Gh;zi.add(new Gm(16775662,12768688,1.8));const mr=new kl(16772543,2.1);mr.position.set(-9,16,7);mr.castShadow=!0;mr.shadow.mapSize.set(2048,2048);Object.assign(mr.shadow.camera,{left:-16,right:16,top:16,bottom:-16});mr.shadow.normalBias=.025;zi.add(mr);async function nM(){const r=new _x,e=await nx(zi,r),t=ex(hr,zi,Fr,mr,e.map),[n,...i]=await Promise.all([Jx,Qx,eM,tM].map(X=>r.loadAsync(X))),s=n.scene;zi.add(s),s.traverse(X=>{X.isMesh&&(X.castShadow=!0)});const a=new Mf(s),o=Object.fromEntries(n.animations.map(X=>[X.name,a.clipAction(X)]));let u;function h(X){X!==u&&(u==null||u.fadeOut(.13),u=X,u.reset().fadeIn(.13).play())}const d=[[1.4,4.6],[-4,2],[5,1],[3,-1],[-6,3],[11,-19],[-20,-3],[-17,-16],[-23,10],[-24,18],[7,2],[-22,2],[3,23],[15,-29],[29,14],[-11,-31],[11,-30],[-18,3],[7,13],[-19,-22],[-21,-17],[-27,9],[-14,-7],[-20,19],[5,29],[30,-5],[27,8],[24,21],[5,-15],[-26,1],[-23,-12],[-18,14],[13,-2],[7,24],[25,13],[-3,16],[-6,29],[6,-23],[-25,-7],[-10,-17]].map(([X,pe],Q)=>{const Se=new ci,Re=i[Q%3].scene.clone(),ze=new ei().setFromObject(Re),st=.72/Math.max(...ze.getSize(new G).toArray());Re.scale.multiplyScalar(st),Re.position.addScaledVector(ze.getCenter(new G),-st),Re.position.y+=(ze.max.y-ze.min.y)*st/2+.03,Re.traverse(ft=>{ft.isMesh&&(ft.castShadow=!0)});const _t=new un(new no(.49,.54,36),new Si({color:16775833}));_t.rotation.x=-Math.PI/2,_t.position.y=.025,Se.add(Re,_t);const Lt=e.floor(X,pe);if(Lt===null)throw new Error("Invalid litter spot "+Q);return Se.position.set(X,Lt,pe),zi.add(Se),Se}),m=new Set,_=gx(m),S=await dx(zi,r,_,m,s,e),M=mx(zi,Fr,hr.domElement,_,m,S.blocked,e),y=Math.hypot(2.6,5.3);let g=e.floor(0,6),C,I,E,D;function F(){document.querySelector("#count").textContent=D+" / "+d.length+" collected",document.querySelector("progress").max=d.length,document.querySelector("progress").value=D}function O(){M.reset(),_.reset(),m.clear(),E=0,D=C=0,I=Math.atan2(2.6,5.3),g=e.floor(0,6),s.position.set(0,g,6),s.rotation.y=Math.PI,d.forEach(X=>X.visible=!0),a.stopAllAction(),u=null,h(o.Idle),F()}O();const z=await cx(m,()=>({map:"medvil",inventory:_.snapshot(),plots:M.snapshot(),litter:d.map(X=>X.visible),position:s.position.toArray(),rotation:s.rotation.y,yaw:C,pitch:I,verticalSpeed:E}),X=>{_.restore(X.inventory),M.restore(X.plots,X.map!=="medvil"),d.forEach((pe,Q)=>pe.visible=X.litter[Q]??!0),D=d.filter(pe=>!pe.visible).length,F(),X.map==="medvil"&&(s.position.fromArray(X.position),g=e.floor(s.position.x,s.position.z),s.rotation.y=X.rotation,C=X.yaw,I=X.pitch,E=X.verticalSpeed)});function R(){let X=null,pe=1.65;for(const Q of d){const Se=Q.position.distanceTo(s.position);Q.visible&&Se<pe&&(X=Q,pe=Se)}return X}window.onkeydown=X=>{if(!(!S.open&&!_.open&&z.handle(X))&&!S.handle(X,!M.active&&!_.open)&&!_.handle(X)&&!M.handle(X)&&(m.add(X.code),X.code==="Space"&&X.preventDefault(),!X.repeat&&(X.code==="KeyR"&&O(),X.code==="Space"&&s.position.y===g&&E===0&&(E=6),!M.active&&X.code==="KeyC"))){const pe=R();if(!pe||!_.add(["bottle","can","bag"][d.indexOf(pe)%3]))return;pe.visible=!1,D++,F()}},window.onkeyup=X=>m.delete(X.code),window.onblur=()=>m.clear();const A=hr.domElement,H=document.querySelector("#look");A.addEventListener("click",async()=>{if(!(M.active||document.pointerLockElement===A))try{await A.requestPointerLock()}catch{H.textContent="Click again to look"}}),document.addEventListener("pointerlockchange",()=>{H.textContent=document.pointerLockElement===A?"Esc to release":"Click to look"}),document.addEventListener("mousemove",X=>{document.pointerLockElement===A&&(C-=X.movementX*.003,I=lr.clamp(I+X.movementY*.003,-.13,1.35))});const Y=new Zm,ie=new G(0,1,0),re=new G,oe=new G;hr.setAnimationLoop(()=>{const X=Y.getDelta(),pe=Math.min(.05,X);if(z.active||_.open||S.open)return;S.tick(pe),re.set(m.has("KeyD")-m.has("KeyA"),0,m.has("KeyS")-m.has("KeyW")).normalize().applyAxisAngle(ie,C);const Q=s.position.y-g;if(re.lengthSq())for(const st of["x","z"]){const _t=s.position,Lt=_t[st];_t[st]+=re[st]*pe*3.6;const ft=e.floor(_t.x,_t.z);ft===null||Math.abs(ft-g)>.35||S.blocked(_t.x,_t.z)?_t[st]=Lt:g=ft}re.lengthSq()&&(s.rotation.y=Math.atan2(re.x,re.z));const Se=18;s.position.y=g+Math.max(0,Q+E*pe-.5*Se*pe*pe),E=s.position.y>g?E-Se*pe:0,h(re.lengthSq()&&s.position.y===g?o.Walk:o.Idle),a.update(pe),oe.set(s.position.x,g+1,s.position.z),Fr.position.set(0,y*Math.sin(I),y*Math.cos(I)).applyAxisAngle(ie,C).add(oe),e.adjustCamera(oe,Fr),Fr.lookAt(oe),Fr.updateMatrixWorld(),M.tick(X);const Re=D===d.length&&!S.near,ze=M.active?"":Re?"Village restored! Press R to replay":S.near?"B  ·  Shop":R()?"C  ·  Pick up litter":"";Rs.textContent!==ze&&(Rs.textContent=ze,Rs.classList.toggle("interaction",!!ze&&!Re)),Rs.hidden=!ze,t(pe)})}nM().catch(r=>{Rs.textContent="Could not load models. See console.",console.error(r)});
