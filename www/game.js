(()=>{var th="170";var op=0,Au=1,lp=2;var Yd=1,cp=2,ii=3,Mn=0,Lt=1,tn=2,Hn=0,Li=1,bn=2,Ru=3,Cu=4,hp=5,os=100,up=101,dp=102,fp=103,pp=104,mp=200,gp=201,xp=202,yp=203,Gl=204,Wl=205,_p=206,vp=207,Mp=208,bp=209,Sp=210,wp=211,Tp=212,Ep=213,Ap=214,Xl=0,ql=1,$l=2,Ys=3,Yl=4,Zl=5,Kl=6,Jl=7,Eo=0,Rp=1,Cp=2,Di=0,nh=1,ih=2,sh=3,ra=4,Ip=5,rh=6,ah=7,Iu="attached",Pp="detached",Zd=300,Zs=301,Ks=302,jl=303,Ql=304,Ao=306,Sn=1e3,ri=1001,Zr=1002,Wt=1003,oh=1004;var Gs=1005;var nn=1006,Xr=1007;var zn=1008;var li=1009,Kd=1010,Jd=1011,Kr=1012,lh=1013,cs=1014,Dn=1015,pn=1016,ch=1017,hh=1018,Js=1020,jd=35902,Qd=1021,ef=1022,vn=1023,tf=1024,nf=1025,Xs=1026,js=1027,uh=1028,dh=1029,sf=1030,fh=1031;var ph=1033,Za=33776,Ka=33777,Ja=33778,ja=33779,ec=35840,tc=35841,nc=35842,ic=35843,sc=36196,rc=37492,ac=37496,oc=37808,lc=37809,cc=37810,hc=37811,uc=37812,dc=37813,fc=37814,pc=37815,mc=37816,gc=37817,xc=37818,yc=37819,_c=37820,vc=37821,Qa=36492,Mc=36494,bc=36495,rf=36283,Sc=36284,wc=36285,Tc=36286;var Qs=2300,er=2301,hl=2302,Pu=2400,Lu=2401,Du=2402,Lp=2500;var af=0,Ro=1,aa=2,Dp=3200,Np=3201;var Co=0,Up=1,Ci="",Ct="srgb",Yt="srgb-linear",Io="linear",it="srgb";var ws=7680;var Nu=519,kp=512,Fp=513,Op=514,of=515,Bp=516,zp=517,Hp=518,Vp=519,Ec=35044,lf=35048;var Uu="300 es",ai=2e3,eo=2001,Ni=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let i=this._listeners[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,e);e.target=null}}},Vt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ku=1234567,qr=Math.PI/180,tr=180/Math.PI;function Nn(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Vt[s&255]+Vt[s>>8&255]+Vt[s>>16&255]+Vt[s>>24&255]+"-"+Vt[e&255]+Vt[e>>8&255]+"-"+Vt[e>>16&15|64]+Vt[e>>24&255]+"-"+Vt[t&63|128]+Vt[t>>8&255]+"-"+Vt[t>>16&255]+Vt[t>>24&255]+Vt[n&255]+Vt[n>>8&255]+Vt[n>>16&255]+Vt[n>>24&255]).toLowerCase()}function Ot(s,e,t){return Math.max(e,Math.min(t,s))}function mh(s,e){return(s%e+e)%e}function Gp(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function Wp(s,e,t){return s!==e?(t-s)/(e-s):0}function $r(s,e,t){return(1-t)*s+t*e}function Xp(s,e,t,n){return $r(s,e,1-Math.exp(-t*n))}function qp(s,e=1){return e-Math.abs(mh(s,e*2)-e)}function $p(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function Yp(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function Zp(s,e){return s+Math.floor(Math.random()*(e-s+1))}function Kp(s,e){return s+Math.random()*(e-s)}function Jp(s){return s*(.5-Math.random())}function jp(s){s!==void 0&&(ku=s);let e=ku+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Qp(s){return s*qr}function em(s){return s*tr}function tm(s){return(s&s-1)===0&&s!==0}function nm(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function im(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function sm(s,e,t,n,i){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),d=a((e-n)/2),f=r((n-e)/2),g=a((n-e)/2);switch(i){case"XYX":s.set(o*h,l*u,l*d,o*c);break;case"YZY":s.set(l*d,o*h,l*u,o*c);break;case"ZXZ":s.set(l*u,l*d,o*h,o*c);break;case"XZX":s.set(o*h,l*g,l*f,o*c);break;case"YXY":s.set(l*f,o*h,l*g,o*c);break;case"ZYZ":s.set(l*g,l*f,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Ln(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function at(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var cf={DEG2RAD:qr,RAD2DEG:tr,generateUUID:Nn,clamp:Ot,euclideanModulo:mh,mapLinear:Gp,inverseLerp:Wp,lerp:$r,damp:Xp,pingpong:qp,smoothstep:$p,smootherstep:Yp,randInt:Zp,randFloat:Kp,randFloatSpread:Jp,seededRandom:jp,degToRad:Qp,radToDeg:em,isPowerOfTwo:tm,ceilPowerOfTwo:nm,floorPowerOfTwo:im,setQuaternionFromProperEuler:sm,normalize:at,denormalize:Ln},xe=class s{constructor(e=0,t=0){s.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ot(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*i+e.x,this.y=r*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},He=class s{constructor(e,t,n,i,r,a,o,l,c){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,l,c)}set(e,t,n,i,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=i,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],x=i[0],m=i[3],p=i[6],v=i[1],_=i[4],y=i[7],R=i[2],T=i[5],E=i[8];return r[0]=a*x+o*v+l*R,r[3]=a*m+o*_+l*T,r[6]=a*p+o*y+l*E,r[1]=c*x+h*v+u*R,r[4]=c*m+h*_+u*T,r[7]=c*p+h*y+u*E,r[2]=d*x+f*v+g*R,r[5]=d*m+f*_+g*T,r[8]=d*p+f*y+g*E,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+i*r*c-i*a*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,g=t*u+n*d+i*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=u*x,e[1]=(i*c-h*n)*x,e[2]=(o*n-i*a)*x,e[3]=d*x,e[4]=(h*t-i*l)*x,e[5]=(i*r-o*t)*x,e[6]=f*x,e[7]=(n*l-c*t)*x,e[8]=(a*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-i*c,i*l,-i*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(ul.makeScale(e,t)),this}rotate(e){return this.premultiply(ul.makeRotation(-e)),this}translate(e,t){return this.premultiply(ul.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ul=new He;function hf(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Jr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function rm(){let s=Jr("canvas");return s.style.display="block",s}var Fu={};function Gr(s){s in Fu||(Fu[s]=!0,console.warn(s))}function am(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function om(s){let e=s.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function lm(s){let e=s.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var We={enabled:!0,workingColorSpace:Yt,spaces:{},convert:function(s,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===it&&(s.r=oi(s.r),s.g=oi(s.g),s.b=oi(s.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(s.applyMatrix3(this.spaces[e].toXYZ),s.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===it&&(s.r=qs(s.r),s.g=qs(s.g),s.b=qs(s.b))),s},fromWorkingColorSpace:function(s,e){return this.convert(s,this.workingColorSpace,e)},toWorkingColorSpace:function(s,e){return this.convert(s,e,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ci?Io:this.spaces[s].transfer},getLuminanceCoefficients:function(s,e=this.workingColorSpace){return s.fromArray(this.spaces[e].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,e,t){return s.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function oi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function qs(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Ou=[.64,.33,.3,.6,.15,.06],Bu=[.2126,.7152,.0722],zu=[.3127,.329],Hu=new He().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Vu=new He().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);We.define({[Yt]:{primaries:Ou,whitePoint:zu,transfer:Io,toXYZ:Hu,fromXYZ:Vu,luminanceCoefficients:Bu,workingColorSpaceConfig:{unpackColorSpace:Ct},outputColorSpaceConfig:{drawingBufferColorSpace:Ct}},[Ct]:{primaries:Ou,whitePoint:zu,transfer:it,toXYZ:Hu,fromXYZ:Vu,luminanceCoefficients:Bu,outputColorSpaceConfig:{drawingBufferColorSpace:Ct}}});var Ts,Ac=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement=="undefined")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Ts===void 0&&(Ts=Jr("canvas")),Ts.width=e.width,Ts.height=e.height;let n=Ts.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Ts}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement!="undefined"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&e instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&e instanceof ImageBitmap){let t=Jr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=oi(r[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(oi(t[n]/255)*255):t[n]=oi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},cm=0,to=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:cm++}),this.uuid=Nn(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(dl(i[a].image)):r.push(dl(i[a]))}else r=dl(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function dl(s){return typeof HTMLImageElement!="undefined"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&s instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&s instanceof ImageBitmap?Ac.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var hm=0,Ft=class s extends Ni{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=ri,i=ri,r=nn,a=zn,o=vn,l=li,c=s.DEFAULT_ANISOTROPY,h=Ci){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:hm++}),this.uuid=Nn(),this.name="",this.source=new to(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new xe(0,0),this.repeat=new xe(1,1),this.center=new xe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new He,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Zd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Sn:e.x=e.x-Math.floor(e.x);break;case ri:e.x=e.x<0?0:1;break;case Zr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Sn:e.y=e.y-Math.floor(e.y);break;case ri:e.y=e.y<0?0:1;break;case Zr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ft.DEFAULT_IMAGE=null;Ft.DEFAULT_MAPPING=Zd;Ft.DEFAULT_ANISOTROPY=1;var et=class s{constructor(e=0,t=0,n=0,i=1){s.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(c+1)/2,y=(f+1)/2,R=(p+1)/2,T=(h+d)/4,E=(u+x)/4,C=(g+m)/4;return _>y&&_>R?_<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(_),i=T/n,r=E/n):y>R?y<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(y),n=T/i,r=C/i):R<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(R),n=E/r,i=C/r),this.set(n,i,r,t),this}let v=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(u-x)/v,this.z=(d-h)/v,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Rc=class extends Ni{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new et(0,0,e,t),this.scissorTest=!1,this.viewport=new et(0,0,e,t);let i={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:nn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Ft(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new to(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Bt=class extends Rc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},no=class extends Ft{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Wt,this.minFilter=Wt,this.wrapR=ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Cc=class extends Ft{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Wt,this.minFilter=Wt,this.wrapR=ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var It=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],d=r[a+0],f=r[a+1],g=r[a+2],x=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(o===1){e[t+0]=d,e[t+1]=f,e[t+2]=g,e[t+3]=x;return}if(u!==x||l!==d||c!==f||h!==g){let m=1-o,p=l*d+c*f+h*g+u*x,v=p>=0?1:-1,_=1-p*p;if(_>Number.EPSILON){let R=Math.sqrt(_),T=Math.atan2(R,p*v);m=Math.sin(m*T)/R,o=Math.sin(o*T)/R}let y=o*v;if(l=l*m+d*y,c=c*m+f*y,h=h*m+g*y,u=u*m+x*y,m===1-o){let R=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=R,c*=R,h*=R,u*=R}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,r,a){let o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[a],d=r[a+1],f=r[a+2],g=r[a+3];return e[t]=o*g+h*u+l*f-c*d,e[t+1]=l*g+h*d+c*u-o*f,e[t+2]=c*g+h*f+o*d-l*u,e[t+3]=h*g-o*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),u=o(r/2),d=l(n/2),f=l(i/2),g=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-i)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(i+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-c)/f,this._x=(i+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-i)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ot(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+i*c-r*l,this._y=i*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,r=this._z,a=this._w,o=a*e._w+n*e._x+i*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=i,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let f=1-t;return this._w=f*a+t*this._w,this._x=f*n+t*this._x,this._y=f*i+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class s{constructor(e=0,t=0,n=0){s.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Gu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Gu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*i-o*n),h=2*(o*t-r*i),u=2*(r*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=i+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return fl.copy(this).projectOnVector(e),this.sub(fl)}reflect(e){return this.sub(fl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ot(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},fl=new P,Gu=new It,sn=class{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Cn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Cn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Cn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Cn):Cn.fromBufferAttribute(r,a),Cn.applyMatrix4(e.matrixWorld),this.expandByPoint(Cn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),_a.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),_a.copy(n.boundingBox)),_a.applyMatrix4(e.matrixWorld),this.union(_a)}let i=e.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Cn),Cn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Lr),va.subVectors(this.max,Lr),Es.subVectors(e.a,Lr),As.subVectors(e.b,Lr),Rs.subVectors(e.c,Lr),Si.subVectors(As,Es),wi.subVectors(Rs,As),es.subVectors(Es,Rs);let t=[0,-Si.z,Si.y,0,-wi.z,wi.y,0,-es.z,es.y,Si.z,0,-Si.x,wi.z,0,-wi.x,es.z,0,-es.x,-Si.y,Si.x,0,-wi.y,wi.x,0,-es.y,es.x,0];return!pl(t,Es,As,Rs,va)||(t=[1,0,0,0,1,0,0,0,1],!pl(t,Es,As,Rs,va))?!1:(Ma.crossVectors(Si,wi),t=[Ma.x,Ma.y,Ma.z],pl(t,Es,As,Rs,va))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Cn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Cn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Jn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Jn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Jn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Jn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Jn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Jn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Jn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Jn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Jn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Jn=[new P,new P,new P,new P,new P,new P,new P,new P],Cn=new P,_a=new sn,Es=new P,As=new P,Rs=new P,Si=new P,wi=new P,es=new P,Lr=new P,va=new P,Ma=new P,ts=new P;function pl(s,e,t,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){ts.fromArray(s,r);let o=i.x*Math.abs(ts.x)+i.y*Math.abs(ts.y)+i.z*Math.abs(ts.z),l=e.dot(ts),c=t.dot(ts),h=n.dot(ts);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var um=new sn,Dr=new P,ml=new P,un=class{constructor(e=new P,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):um.setFromPoints(e).getCenter(n);let i=0;for(let r=0,a=e.length;r<a;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Dr.subVectors(e,this.center);let t=Dr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Dr,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ml.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Dr.copy(e.center).add(ml)),this.expandByPoint(Dr.copy(e.center).sub(ml))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},jn=new P,gl=new P,ba=new P,Ti=new P,xl=new P,Sa=new P,yl=new P,nr=class{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,jn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=jn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(jn.copy(this.origin).addScaledVector(this.direction,t),jn.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){gl.copy(e).add(t).multiplyScalar(.5),ba.copy(t).sub(e).normalize(),Ti.copy(this.origin).sub(gl);let r=e.distanceTo(t)*.5,a=-this.direction.dot(ba),o=Ti.dot(this.direction),l=-Ti.dot(ba),c=Ti.lengthSq(),h=Math.abs(1-a*a),u,d,f,g;if(h>0)if(u=a*l-o,d=a*o-l,g=r*h,u>=0)if(d>=-g)if(d<=g){let x=1/h;u*=x,d*=x,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(gl).addScaledVector(ba,d),f}intersectSphere(e,t){jn.subVectors(e.center,this.origin);let n=jn.dot(this.direction),i=jn.dot(jn)-n*n,r=e.radius*e.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,i=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,i=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,jn)!==null}intersectTriangle(e,t,n,i,r){xl.subVectors(t,e),Sa.subVectors(n,e),yl.crossVectors(xl,Sa);let a=this.direction.dot(yl),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Ti.subVectors(this.origin,e);let l=o*this.direction.dot(Sa.crossVectors(Ti,Sa));if(l<0)return null;let c=o*this.direction.dot(xl.cross(Ti));if(c<0||l+c>a)return null;let h=-o*Ti.dot(yl);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Le=class s{constructor(e,t,n,i,r,a,o,l,c,h,u,d,f,g,x,m){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,l,c,h,u,d,f,g,x,m)}set(e,t,n,i,r,a,o,l,c,h,u,d,f,g,x,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/Cs.setFromMatrixColumn(e,0).length(),r=1/Cs.setFromMatrixColumn(e,1).length(),a=1/Cs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*h,f=a*u,g=o*h,x=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+g*c,t[5]=d-x*c,t[9]=-o*l,t[2]=x-d*c,t[6]=g+f*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,g=c*h,x=c*u;t[0]=d+x*o,t[4]=g*o-f,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=f*o-g,t[6]=x+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,g=c*h,x=c*u;t[0]=d-x*o,t[4]=-a*u,t[8]=g+f*o,t[1]=f+g*o,t[5]=a*h,t[9]=x-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,f=a*u,g=o*h,x=o*u;t[0]=l*h,t[4]=g*c-f,t[8]=d*c+x,t[1]=l*u,t[5]=x*c+d,t[9]=f*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,f=a*c,g=o*l,x=o*c;t[0]=l*h,t[4]=x-d*u,t[8]=g*u+f,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*u+g,t[10]=d-x*u}else if(e.order==="XZY"){let d=a*l,f=a*c,g=o*l,x=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+x,t[5]=a*h,t[9]=f*u-g,t[2]=g*u-f,t[6]=o*h,t[10]=x*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(dm,e,fm)}lookAt(e,t,n){let i=this.elements;return cn.subVectors(e,t),cn.lengthSq()===0&&(cn.z=1),cn.normalize(),Ei.crossVectors(n,cn),Ei.lengthSq()===0&&(Math.abs(n.z)===1?cn.x+=1e-4:cn.z+=1e-4,cn.normalize(),Ei.crossVectors(n,cn)),Ei.normalize(),wa.crossVectors(cn,Ei),i[0]=Ei.x,i[4]=wa.x,i[8]=cn.x,i[1]=Ei.y,i[5]=wa.y,i[9]=cn.y,i[2]=Ei.z,i[6]=wa.z,i[10]=cn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],x=n[6],m=n[10],p=n[14],v=n[3],_=n[7],y=n[11],R=n[15],T=i[0],E=i[4],C=i[8],S=i[12],M=i[1],I=i[5],z=i[9],F=i[13],V=i[2],Z=i[6],H=i[10],ee=i[14],q=i[3],le=i[7],ce=i[11],J=i[15];return r[0]=a*T+o*M+l*V+c*q,r[4]=a*E+o*I+l*Z+c*le,r[8]=a*C+o*z+l*H+c*ce,r[12]=a*S+o*F+l*ee+c*J,r[1]=h*T+u*M+d*V+f*q,r[5]=h*E+u*I+d*Z+f*le,r[9]=h*C+u*z+d*H+f*ce,r[13]=h*S+u*F+d*ee+f*J,r[2]=g*T+x*M+m*V+p*q,r[6]=g*E+x*I+m*Z+p*le,r[10]=g*C+x*z+m*H+p*ce,r[14]=g*S+x*F+m*ee+p*J,r[3]=v*T+_*M+y*V+R*q,r[7]=v*E+_*I+y*Z+R*le,r[11]=v*C+_*z+y*H+R*ce,r[15]=v*S+_*F+y*ee+R*J,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],g=e[3],x=e[7],m=e[11],p=e[15];return g*(+r*l*u-i*c*u-r*o*d+n*c*d+i*o*f-n*l*f)+x*(+t*l*f-t*c*d+r*a*d-i*a*f+i*c*h-r*l*h)+m*(+t*c*u-t*o*f-r*a*u+n*a*f+r*o*h-n*c*h)+p*(-i*o*h-t*l*u+t*o*d+i*a*u-n*a*d+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],g=e[12],x=e[13],m=e[14],p=e[15],v=u*m*c-x*d*c+x*l*f-o*m*f-u*l*p+o*d*p,_=g*d*c-h*m*c-g*l*f+a*m*f+h*l*p-a*d*p,y=h*x*c-g*u*c+g*o*f-a*x*f-h*o*p+a*u*p,R=g*u*l-h*x*l-g*o*d+a*x*d+h*o*m-a*u*m,T=t*v+n*_+i*y+r*R;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/T;return e[0]=v*E,e[1]=(x*d*r-u*m*r-x*i*f+n*m*f+u*i*p-n*d*p)*E,e[2]=(o*m*r-x*l*r+x*i*c-n*m*c-o*i*p+n*l*p)*E,e[3]=(u*l*r-o*d*r-u*i*c+n*d*c+o*i*f-n*l*f)*E,e[4]=_*E,e[5]=(h*m*r-g*d*r+g*i*f-t*m*f-h*i*p+t*d*p)*E,e[6]=(g*l*r-a*m*r-g*i*c+t*m*c+a*i*p-t*l*p)*E,e[7]=(a*d*r-h*l*r+h*i*c-t*d*c-a*i*f+t*l*f)*E,e[8]=y*E,e[9]=(g*u*r-h*x*r-g*n*f+t*x*f+h*n*p-t*u*p)*E,e[10]=(a*x*r-g*o*r+g*n*c-t*x*c-a*n*p+t*o*p)*E,e[11]=(h*o*r-a*u*r-h*n*c+t*u*c+a*n*f-t*o*f)*E,e[12]=R*E,e[13]=(h*x*i-g*u*i+g*n*d-t*x*d-h*n*m+t*u*m)*E,e[14]=(g*o*i-a*x*i-g*n*l+t*x*l+a*n*m-t*o*m)*E,e[15]=(a*u*i-h*o*i+h*n*l-t*u*l-a*n*d+t*o*d)*E,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,a){return this.set(1,n,r,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,g=r*u,x=a*h,m=a*u,p=o*u,v=l*c,_=l*h,y=l*u,R=n.x,T=n.y,E=n.z;return i[0]=(1-(x+p))*R,i[1]=(f+y)*R,i[2]=(g-_)*R,i[3]=0,i[4]=(f-y)*T,i[5]=(1-(d+p))*T,i[6]=(m+v)*T,i[7]=0,i[8]=(g+_)*E,i[9]=(m-v)*E,i[10]=(1-(d+x))*E,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,r=Cs.set(i[0],i[1],i[2]).length(),a=Cs.set(i[4],i[5],i[6]).length(),o=Cs.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],In.copy(this);let c=1/r,h=1/a,u=1/o;return In.elements[0]*=c,In.elements[1]*=c,In.elements[2]*=c,In.elements[4]*=h,In.elements[5]*=h,In.elements[6]*=h,In.elements[8]*=u,In.elements[9]*=u,In.elements[10]*=u,t.setFromRotationMatrix(In),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,i,r,a,o=ai){let l=this.elements,c=2*r/(t-e),h=2*r/(n-i),u=(t+e)/(t-e),d=(n+i)/(n-i),f,g;if(o===ai)f=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===eo)f=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,r,a,o=ai){let l=this.elements,c=1/(t-e),h=1/(n-i),u=1/(a-r),d=(t+e)*c,f=(n+i)*h,g,x;if(o===ai)g=(a+r)*u,x=-2*u;else if(o===eo)g=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Cs=new P,In=new Le,dm=new P(0,0,0),fm=new P(1,1,1),Ei=new P,wa=new P,cn=new P,Wu=new Le,Xu=new It,rn=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(Ot(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ot(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ot(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ot(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ot(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Ot(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Wu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Wu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Xu.setFromEuler(this),this.setFromQuaternion(Xu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};rn.DEFAULT_ORDER="XYZ";var io=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},pm=0,qu=new P,Is=new It,Qn=new Le,Ta=new P,Nr=new P,mm=new P,gm=new It,$u=new P(1,0,0),Yu=new P(0,1,0),Zu=new P(0,0,1),Ku={type:"added"},xm={type:"removed"},Ps={type:"childadded",child:null},_l={type:"childremoved",child:null},xt=class s extends Ni{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:pm++}),this.uuid=Nn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new P,t=new rn,n=new It,i=new P(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Le},normalMatrix:{value:new He}}),this.matrix=new Le,this.matrixWorld=new Le,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new io,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Is.setFromAxisAngle(e,t),this.quaternion.multiply(Is),this}rotateOnWorldAxis(e,t){return Is.setFromAxisAngle(e,t),this.quaternion.premultiply(Is),this}rotateX(e){return this.rotateOnAxis($u,e)}rotateY(e){return this.rotateOnAxis(Yu,e)}rotateZ(e){return this.rotateOnAxis(Zu,e)}translateOnAxis(e,t){return qu.copy(e).applyQuaternion(this.quaternion),this.position.add(qu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis($u,e)}translateY(e){return this.translateOnAxis(Yu,e)}translateZ(e){return this.translateOnAxis(Zu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Qn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ta.copy(e):Ta.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Nr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Qn.lookAt(Nr,Ta,this.up):Qn.lookAt(Ta,Nr,this.up),this.quaternion.setFromRotationMatrix(Qn),i&&(Qn.extractRotation(i.matrixWorld),Is.setFromRotationMatrix(Qn),this.quaternion.premultiply(Is.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ku),Ps.child=e,this.dispatchEvent(Ps),Ps.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(xm),_l.child=e,this.dispatchEvent(_l),_l.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Qn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Qn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Qn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ku),Ps.child=e,this.dispatchEvent(Ps),Ps.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Nr,e,mm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Nr,gm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));i.material=o}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=i,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};xt.DEFAULT_UP=new P(0,1,0);xt.DEFAULT_MATRIX_AUTO_UPDATE=!0;xt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Pn=new P,ei=new P,vl=new P,ti=new P,Ls=new P,Ds=new P,Ju=new P,Ml=new P,bl=new P,Sl=new P,wl=new et,Tl=new et,El=new et,Ii=class s{constructor(e=new P,t=new P,n=new P){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Pn.subVectors(e,t),i.cross(Pn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){Pn.subVectors(i,t),ei.subVectors(n,t),vl.subVectors(e,t);let a=Pn.dot(Pn),o=Pn.dot(ei),l=Pn.dot(vl),c=ei.dot(ei),h=ei.dot(vl),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,g=(a*h-o*l)*d;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,ti)===null?!1:ti.x>=0&&ti.y>=0&&ti.x+ti.y<=1}static getInterpolation(e,t,n,i,r,a,o,l){return this.getBarycoord(e,t,n,i,ti)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ti.x),l.addScaledVector(a,ti.y),l.addScaledVector(o,ti.z),l)}static getInterpolatedAttribute(e,t,n,i,r,a){return wl.setScalar(0),Tl.setScalar(0),El.setScalar(0),wl.fromBufferAttribute(e,t),Tl.fromBufferAttribute(e,n),El.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(wl,r.x),a.addScaledVector(Tl,r.y),a.addScaledVector(El,r.z),a}static isFrontFacing(e,t,n,i){return Pn.subVectors(n,t),ei.subVectors(e,t),Pn.cross(ei).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Pn.subVectors(this.c,this.b),ei.subVectors(this.a,this.b),Pn.cross(ei).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,a,o;Ls.subVectors(i,n),Ds.subVectors(r,n),Ml.subVectors(e,n);let l=Ls.dot(Ml),c=Ds.dot(Ml);if(l<=0&&c<=0)return t.copy(n);bl.subVectors(e,i);let h=Ls.dot(bl),u=Ds.dot(bl);if(h>=0&&u<=h)return t.copy(i);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector(Ls,a);Sl.subVectors(e,r);let f=Ls.dot(Sl),g=Ds.dot(Sl);if(g>=0&&f<=g)return t.copy(r);let x=f*c-l*g;if(x<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(Ds,o);let m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return Ju.subVectors(r,i),o=(u-h)/(u-h+(f-g)),t.copy(i).addScaledVector(Ju,o);let p=1/(m+x+d);return a=x*p,o=d*p,t.copy(n).addScaledVector(Ls,a).addScaledVector(Ds,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},uf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ai={h:0,s:0,l:0},Ea={h:0,s:0,l:0};function Al(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var oe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ct){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,We.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=We.workingColorSpace){return this.r=e,this.g=t,this.b=n,We.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=We.workingColorSpace){if(e=mh(e,1),t=Ot(t,0,1),n=Ot(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Al(a,r,e+1/3),this.g=Al(a,r,e),this.b=Al(a,r,e-1/3)}return We.toWorkingColorSpace(this,i),this}setStyle(e,t=Ct){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ct){let n=uf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=oi(e.r),this.g=oi(e.g),this.b=oi(e.b),this}copyLinearToSRGB(e){return this.r=qs(e.r),this.g=qs(e.g),this.b=qs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ct){return We.fromWorkingColorSpace(Gt.copy(this),e),Math.round(Ot(Gt.r*255,0,255))*65536+Math.round(Ot(Gt.g*255,0,255))*256+Math.round(Ot(Gt.b*255,0,255))}getHexString(e=Ct){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=We.workingColorSpace){We.fromWorkingColorSpace(Gt.copy(this),t);let n=Gt.r,i=Gt.g,r=Gt.b,a=Math.max(n,i,r),o=Math.min(n,i,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=We.workingColorSpace){return We.fromWorkingColorSpace(Gt.copy(this),t),e.r=Gt.r,e.g=Gt.g,e.b=Gt.b,e}getStyle(e=Ct){We.fromWorkingColorSpace(Gt.copy(this),e);let t=Gt.r,n=Gt.g,i=Gt.b;return e!==Ct?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Ai),this.setHSL(Ai.h+e,Ai.s+t,Ai.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ai),e.getHSL(Ea);let n=$r(Ai.h,Ea.h,t),i=$r(Ai.s,Ea.s,t),r=$r(Ai.l,Ea.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Gt=new oe;oe.NAMES=uf;var ym=0,Xt=class extends Ni{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ym++}),this.uuid=Nn(),this.name="",this.blending=Li,this.side=Mn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Gl,this.blendDst=Wl,this.blendEquation=os,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new oe(0,0,0),this.blendAlpha=0,this.depthFunc=Ys,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Nu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ws,this.stencilZFail=ws,this.stencilZPass=ws,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Li&&(n.blending=this.blending),this.side!==Mn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Gl&&(n.blendSrc=this.blendSrc),this.blendDst!==Wl&&(n.blendDst=this.blendDst),this.blendEquation!==os&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ys&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Nu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ws&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ws&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ws&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=i(e.textures),a=i(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},ot=class extends Xt{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rn,this.combine=Eo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Rt=new P,Aa=new xe,st=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ec,this.updateRanges=[],this.gpuType=Dn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Aa.fromBufferAttribute(this,t),Aa.applyMatrix3(e),this.setXY(t,Aa.x,Aa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Rt.fromBufferAttribute(this,t),Rt.applyMatrix3(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Rt.fromBufferAttribute(this,t),Rt.applyMatrix4(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Rt.fromBufferAttribute(this,t),Rt.applyNormalMatrix(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Rt.fromBufferAttribute(this,t),Rt.transformDirection(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Ln(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=at(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ln(t,this.array)),t}setX(e,t){return this.normalized&&(t=at(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ln(t,this.array)),t}setY(e,t){return this.normalized&&(t=at(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ln(t,this.array)),t}setZ(e,t){return this.normalized&&(t=at(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ln(t,this.array)),t}setW(e,t){return this.normalized&&(t=at(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=at(t,this.array),n=at(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=at(t,this.array),n=at(n,this.array),i=at(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=at(t,this.array),n=at(n,this.array),i=at(i,this.array),r=at(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ec&&(e.usage=this.usage),e}};var so=class extends st{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ro=class extends st{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var dt=class extends st{constructor(e,t,n){super(new Float32Array(e),t,n)}},_m=0,_n=new Le,Rl=new xt,Ns=new P,hn=new sn,Ur=new sn,kt=new P,gt=class s extends Ni{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:_m++}),this.uuid=Nn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(hf(e)?ro:so)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new He().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return _n.makeRotationFromQuaternion(e),this.applyMatrix4(_n),this}rotateX(e){return _n.makeRotationX(e),this.applyMatrix4(_n),this}rotateY(e){return _n.makeRotationY(e),this.applyMatrix4(_n),this}rotateZ(e){return _n.makeRotationZ(e),this.applyMatrix4(_n),this}translate(e,t,n){return _n.makeTranslation(e,t,n),this.applyMatrix4(_n),this}scale(e,t,n){return _n.makeScale(e,t,n),this.applyMatrix4(_n),this}lookAt(e){return Rl.lookAt(e),Rl.updateMatrix(),this.applyMatrix4(Rl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ns).negate(),this.translate(Ns.x,Ns.y,Ns.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new dt(n,3))}else{for(let n=0,i=t.count;n<i;n++){let r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new sn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];hn.setFromBufferAttribute(r),this.morphTargetsRelative?(kt.addVectors(this.boundingBox.min,hn.min),this.boundingBox.expandByPoint(kt),kt.addVectors(this.boundingBox.max,hn.max),this.boundingBox.expandByPoint(kt)):(this.boundingBox.expandByPoint(hn.min),this.boundingBox.expandByPoint(hn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new un);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(e){let n=this.boundingSphere.center;if(hn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Ur.setFromBufferAttribute(o),this.morphTargetsRelative?(kt.addVectors(hn.min,Ur.min),hn.expandByPoint(kt),kt.addVectors(hn.max,Ur.max),hn.expandByPoint(kt)):(hn.expandByPoint(Ur.min),hn.expandByPoint(Ur.max))}hn.getCenter(n);let i=0;for(let r=0,a=e.count;r<a;r++)kt.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(kt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)kt.fromBufferAttribute(o,c),l&&(Ns.fromBufferAttribute(e,c),kt.add(Ns)),i=Math.max(i,n.distanceToSquared(kt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new st(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let C=0;C<n.count;C++)o[C]=new P,l[C]=new P;let c=new P,h=new P,u=new P,d=new xe,f=new xe,g=new xe,x=new P,m=new P;function p(C,S,M){c.fromBufferAttribute(n,C),h.fromBufferAttribute(n,S),u.fromBufferAttribute(n,M),d.fromBufferAttribute(r,C),f.fromBufferAttribute(r,S),g.fromBufferAttribute(r,M),h.sub(c),u.sub(c),f.sub(d),g.sub(d);let I=1/(f.x*g.y-g.x*f.y);isFinite(I)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(I),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(I),o[C].add(x),o[S].add(x),o[M].add(x),l[C].add(m),l[S].add(m),l[M].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let C=0,S=v.length;C<S;++C){let M=v[C],I=M.start,z=M.count;for(let F=I,V=I+z;F<V;F+=3)p(e.getX(F+0),e.getX(F+1),e.getX(F+2))}let _=new P,y=new P,R=new P,T=new P;function E(C){R.fromBufferAttribute(i,C),T.copy(R);let S=o[C];_.copy(S),_.sub(R.multiplyScalar(R.dot(S))).normalize(),y.crossVectors(T,S);let I=y.dot(l[C])<0?-1:1;a.setXYZW(C,_.x,_.y,_.z,I)}for(let C=0,S=v.length;C<S;++C){let M=v[C],I=M.start,z=M.count;for(let F=I,V=I+z;F<V;F+=3)E(e.getX(F+0)),E(e.getX(F+1)),E(e.getX(F+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new st(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let i=new P,r=new P,a=new P,o=new P,l=new P,c=new P,h=new P,u=new P;if(e)for(let d=0,f=e.count;d<f;d+=3){let g=e.getX(d+0),x=e.getX(d+1),m=e.getX(d+2);i.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,m),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)i.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)kt.fromBufferAttribute(e,t),kt.normalize(),e.setXYZ(t,kt.x,kt.y,kt.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,g=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?f=l[x]*o.data.stride+o.offset:f=l[x]*h;for(let p=0;p<h;p++)d[g++]=c[f++]}return new st(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=e(d,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(i[l]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let i=e.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},ju=new Le,ns=new nr,Ra=new un,Qu=new P,Ca=new P,Ia=new P,Pa=new P,Cl=new P,La=new P,ed=new P,Da=new P,Me=class extends xt{constructor(e=new gt,t=new ot){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let o=this.morphTargetInfluences;if(r&&o){La.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(Cl.fromBufferAttribute(u,e),a?La.addScaledVector(Cl,h):La.addScaledVector(Cl.sub(t),h))}t.add(La)}return t}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ra.copy(n.boundingSphere),Ra.applyMatrix4(r),ns.copy(e.ray).recast(e.near),!(Ra.containsPoint(ns.origin)===!1&&(ns.intersectSphere(Ra,Qu)===null||ns.origin.distanceToSquared(Qu)>(e.far-e.near)**2))&&(ju.copy(r).invert(),ns.copy(e.ray).applyMatrix4(ju),!(n.boundingBox!==null&&ns.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ns)))}_computeIntersections(e,t,n){let i,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=a[m.materialIndex],v=Math.max(m.start,f.start),_=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let y=v,R=_;y<R;y+=3){let T=o.getX(y),E=o.getX(y+1),C=o.getX(y+2);i=Na(this,p,e,n,c,h,u,T,E,C),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let g=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let v=o.getX(m),_=o.getX(m+1),y=o.getX(m+2);i=Na(this,a,e,n,c,h,u,v,_,y),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=a[m.materialIndex],v=Math.max(m.start,f.start),_=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let y=v,R=_;y<R;y+=3){let T=y,E=y+1,C=y+2;i=Na(this,p,e,n,c,h,u,T,E,C),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let g=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let v=m,_=m+1,y=m+2;i=Na(this,a,e,n,c,h,u,v,_,y),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}};function vm(s,e,t,n,i,r,a,o){let l;if(e.side===Lt?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,e.side===Mn,o),l===null)return null;Da.copy(o),Da.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(Da);return c<t.near||c>t.far?null:{distance:c,point:Da.clone(),object:s}}function Na(s,e,t,n,i,r,a,o,l,c){s.getVertexPosition(o,Ca),s.getVertexPosition(l,Ia),s.getVertexPosition(c,Pa);let h=vm(s,e,t,n,Ca,Ia,Pa,ed);if(h){let u=new P;Ii.getBarycoord(ed,Ca,Ia,Pa,u),i&&(h.uv=Ii.getInterpolatedAttribute(i,o,l,c,u,new xe)),r&&(h.uv1=Ii.getInterpolatedAttribute(r,o,l,c,u,new xe)),a&&(h.normal=Ii.getInterpolatedAttribute(a,o,l,c,u,new P),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new P,materialIndex:0};Ii.getNormal(Ca,Ia,Pa,d.normal),h.face=d,h.barycoord=u}return h}var qt=class s extends gt{constructor(e=1,t=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,i,a,2),g("x","z","y",1,-1,e,n,-t,i,a,3),g("x","y","z",1,-1,e,t,n,i,r,4),g("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new dt(c,3)),this.setAttribute("normal",new dt(h,3)),this.setAttribute("uv",new dt(u,2));function g(x,m,p,v,_,y,R,T,E,C,S){let M=y/E,I=R/C,z=y/2,F=R/2,V=T/2,Z=E+1,H=C+1,ee=0,q=0,le=new P;for(let ce=0;ce<H;ce++){let J=ce*I-F;for(let $=0;$<Z;$++){let W=$*M-z;le[x]=W*v,le[m]=J*_,le[p]=V,c.push(le.x,le.y,le.z),le[x]=0,le[m]=0,le[p]=T>0?1:-1,h.push(le.x,le.y,le.z),u.push($/E),u.push(1-ce/C),ee+=1}}for(let ce=0;ce<C;ce++)for(let J=0;J<E;J++){let $=d+J+Z*ce,W=d+J+Z*(ce+1),k=d+(J+1)+Z*(ce+1),O=d+(J+1)+Z*ce;l.push($,W,O),l.push(W,k,O),q+=6}o.addGroup(f,q,S),f+=q,d+=ee}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function ir(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function Kt(s){let e={};for(let t=0;t<s.length;t++){let n=ir(s[t]);for(let i in n)e[i]=n[i]}return e}function Mm(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function df(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:We.workingColorSpace}var Hi={clone:ir,merge:Kt},bm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Sm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Tt=class extends Xt{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=bm,this.fragmentShader=Sm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ir(e.uniforms),this.uniformsGroups=Mm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},ao=class extends xt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Le,this.projectionMatrix=new Le,this.projectionMatrixInverse=new Le,this.coordinateSystem=ai}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ri=new P,td=new xe,nd=new xe,wt=class extends ao{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=tr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(qr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return tr*2*Math.atan(Math.tan(qr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ri.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ri.x,Ri.y).multiplyScalar(-e/Ri.z),Ri.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ri.x,Ri.y).multiplyScalar(-e/Ri.z)}getViewSize(e,t){return this.getViewBounds(e,td,nd),t.subVectors(nd,td)}setViewOffset(e,t,n,i,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(qr*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,t-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Us=-90,ks=1,Ic=class extends xt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new wt(Us,ks,e,t);i.layers=this.layers,this.add(i);let r=new wt(Us,ks,e,t);r.layers=this.layers,this.add(r);let a=new wt(Us,ks,e,t);a.layers=this.layers,this.add(a);let o=new wt(Us,ks,e,t);o.layers=this.layers,this.add(o);let l=new wt(Us,ks,e,t);l.layers=this.layers,this.add(l);let c=new wt(Us,ks,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===ai)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===eo)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,a),e.setRenderTarget(n,2,i),e.render(t,o),e.setRenderTarget(n,3,i),e.render(t,l),e.setRenderTarget(n,4,i),e.render(t,c),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},oo=class extends Ft{constructor(e,t,n,i,r,a,o,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:Zs,super(e,t,n,i,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Pc=class extends Bt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new oo(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:nn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new qt(5,5,5),r=new Tt({name:"CubemapFromEquirect",uniforms:ir(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Lt,blending:Hn});r.uniforms.tEquirect.value=t;let a=new Me(i,r),o=t.minFilter;return t.minFilter===zn&&(t.minFilter=nn),new Ic(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,i){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(r)}},Il=new P,wm=new P,Tm=new He,si=class{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Il.subVectors(n,t).cross(wm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Il),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Tm.getNormalMatrix(e),i=this.coplanarPoint(Il).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},is=new un,Ua=new P,jr=class{constructor(e=new si,t=new si,n=new si,i=new si,r=new si,a=new si){this.planes=[e,t,n,i,r,a]}set(e,t,n,i,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ai){let n=this.planes,i=e.elements,r=i[0],a=i[1],o=i[2],l=i[3],c=i[4],h=i[5],u=i[6],d=i[7],f=i[8],g=i[9],x=i[10],m=i[11],p=i[12],v=i[13],_=i[14],y=i[15];if(n[0].setComponents(l-r,d-c,m-f,y-p).normalize(),n[1].setComponents(l+r,d+c,m+f,y+p).normalize(),n[2].setComponents(l+a,d+h,m+g,y+v).normalize(),n[3].setComponents(l-a,d-h,m-g,y-v).normalize(),n[4].setComponents(l-o,d-u,m-x,y-_).normalize(),t===ai)n[5].setComponents(l+o,d+u,m+x,y+_).normalize();else if(t===eo)n[5].setComponents(o,u,x,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),is.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),is.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(is)}intersectsSprite(e){return is.center.set(0,0,0),is.radius=.7071067811865476,is.applyMatrix4(e.matrixWorld),this.intersectsSphere(is)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Ua.x=i.normal.x>0?e.max.x:e.min.x,Ua.y=i.normal.y>0?e.max.y:e.min.y,Ua.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Ua)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function ff(){let s=null,e=!1,t=null,n=null;function i(r,a){t(r,a),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function Em(s){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,u=c.byteLength,d=s.createBuffer();s.bindBuffer(l,d),s.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=s.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=s.SHORT;else if(c instanceof Uint32Array)f=s.UNSIGNED_INT;else if(c instanceof Int32Array)f=s.INT;else if(c instanceof Int8Array)f=s.BYTE;else if(c instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){let h=l.array,u=l.updateRanges;if(s.bindBuffer(c,o),u.length===0)s.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){let g=u[d],x=u[f];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){let x=u[f];s.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(s.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:i,remove:r,update:a}}var dn=class s extends gt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,u=e/o,d=t/l,f=[],g=[],x=[],m=[];for(let p=0;p<h;p++){let v=p*d-a;for(let _=0;_<c;_++){let y=_*u-r;g.push(y,-v,0),x.push(0,0,1),m.push(_/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let v=0;v<o;v++){let _=v+c*p,y=v+c*(p+1),R=v+1+c*(p+1),T=v+1+c*p;f.push(_,y,T),f.push(y,R,T)}this.setIndex(f),this.setAttribute("position",new dt(g,3)),this.setAttribute("normal",new dt(x,3)),this.setAttribute("uv",new dt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}},Am=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Rm=`#ifdef USE_ALPHAHASH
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
#endif`,Cm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Im=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Pm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Lm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Dm=`#ifdef USE_AOMAP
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
#endif`,Nm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Um=`#ifdef USE_BATCHING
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
#endif`,km=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Fm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Om=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Bm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,zm=`#ifdef USE_IRIDESCENCE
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
#endif`,Hm=`#ifdef USE_BUMPMAP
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
#endif`,Vm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Gm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Wm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Xm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,qm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,$m=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Ym=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Zm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Km=`#define PI 3.141592653589793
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
} // validated`,Jm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,jm=`vec3 transformedNormal = objectNormal;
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
#endif`,Qm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,e0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,t0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,n0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,i0="gl_FragColor = linearToOutputTexel( gl_FragColor );",s0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,r0=`#ifdef USE_ENVMAP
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
#endif`,a0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,o0=`#ifdef USE_ENVMAP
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
#endif`,l0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,c0=`#ifdef USE_ENVMAP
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
#endif`,h0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,u0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,d0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,f0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,p0=`#ifdef USE_GRADIENTMAP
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
}`,m0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,g0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,x0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,y0=`uniform bool receiveShadow;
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
#endif`,_0=`#ifdef USE_ENVMAP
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
#endif`,v0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,M0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,b0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,S0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,w0=`PhysicalMaterial material;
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
#endif`,T0=`struct PhysicalMaterial {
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
}`,E0=`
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
#endif`,A0=`#if defined( RE_IndirectDiffuse )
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
#endif`,R0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,C0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,I0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,P0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,L0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,D0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,N0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,U0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,k0=`#if defined( USE_POINTS_UV )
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
#endif`,F0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,O0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,B0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,z0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,H0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,V0=`#ifdef USE_MORPHTARGETS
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
#endif`,G0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,W0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,X0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,q0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Y0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Z0=`#ifdef USE_NORMALMAP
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
#endif`,K0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,J0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,j0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Q0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,eg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,tg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ng=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ig=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,sg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,rg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ag=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,og=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,lg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,cg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,hg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ug=`float getShadowMask() {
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
}`,dg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,fg=`#ifdef USE_SKINNING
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
#endif`,pg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,mg=`#ifdef USE_SKINNING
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
#endif`,gg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,xg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,yg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,_g=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,vg=`#ifdef USE_TRANSMISSION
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
#endif`,Mg=`#ifdef USE_TRANSMISSION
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
#endif`,bg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Eg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ag=`uniform sampler2D t2D;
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
}`,Rg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Cg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Ig=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Pg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Lg=`#include <common>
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
}`,Dg=`#if DEPTH_PACKING == 3200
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
}`,Ng=`#define DISTANCE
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
}`,Ug=`#define DISTANCE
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
}`,kg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Fg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Og=`uniform float scale;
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
}`,Bg=`uniform vec3 diffuse;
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
}`,zg=`#include <common>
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
}`,Hg=`uniform vec3 diffuse;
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
}`,Vg=`#define LAMBERT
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
}`,Gg=`#define LAMBERT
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
}`,Wg=`#define MATCAP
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
}`,Xg=`#define MATCAP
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
}`,qg=`#define NORMAL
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
}`,$g=`#define NORMAL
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
}`,Yg=`#define PHONG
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
}`,Zg=`#define PHONG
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
}`,Kg=`#define STANDARD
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
}`,Jg=`#define STANDARD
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
}`,jg=`#define TOON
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
}`,Qg=`#define TOON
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
}`,ex=`uniform float size;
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
}`,tx=`uniform vec3 diffuse;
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
}`,nx=`#include <common>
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
}`,ix=`uniform vec3 color;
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
}`,sx=`uniform float rotation;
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
}`,rx=`uniform vec3 diffuse;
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
}`,Ge={alphahash_fragment:Am,alphahash_pars_fragment:Rm,alphamap_fragment:Cm,alphamap_pars_fragment:Im,alphatest_fragment:Pm,alphatest_pars_fragment:Lm,aomap_fragment:Dm,aomap_pars_fragment:Nm,batching_pars_vertex:Um,batching_vertex:km,begin_vertex:Fm,beginnormal_vertex:Om,bsdfs:Bm,iridescence_fragment:zm,bumpmap_pars_fragment:Hm,clipping_planes_fragment:Vm,clipping_planes_pars_fragment:Gm,clipping_planes_pars_vertex:Wm,clipping_planes_vertex:Xm,color_fragment:qm,color_pars_fragment:$m,color_pars_vertex:Ym,color_vertex:Zm,common:Km,cube_uv_reflection_fragment:Jm,defaultnormal_vertex:jm,displacementmap_pars_vertex:Qm,displacementmap_vertex:e0,emissivemap_fragment:t0,emissivemap_pars_fragment:n0,colorspace_fragment:i0,colorspace_pars_fragment:s0,envmap_fragment:r0,envmap_common_pars_fragment:a0,envmap_pars_fragment:o0,envmap_pars_vertex:l0,envmap_physical_pars_fragment:_0,envmap_vertex:c0,fog_vertex:h0,fog_pars_vertex:u0,fog_fragment:d0,fog_pars_fragment:f0,gradientmap_pars_fragment:p0,lightmap_pars_fragment:m0,lights_lambert_fragment:g0,lights_lambert_pars_fragment:x0,lights_pars_begin:y0,lights_toon_fragment:v0,lights_toon_pars_fragment:M0,lights_phong_fragment:b0,lights_phong_pars_fragment:S0,lights_physical_fragment:w0,lights_physical_pars_fragment:T0,lights_fragment_begin:E0,lights_fragment_maps:A0,lights_fragment_end:R0,logdepthbuf_fragment:C0,logdepthbuf_pars_fragment:I0,logdepthbuf_pars_vertex:P0,logdepthbuf_vertex:L0,map_fragment:D0,map_pars_fragment:N0,map_particle_fragment:U0,map_particle_pars_fragment:k0,metalnessmap_fragment:F0,metalnessmap_pars_fragment:O0,morphinstance_vertex:B0,morphcolor_vertex:z0,morphnormal_vertex:H0,morphtarget_pars_vertex:V0,morphtarget_vertex:G0,normal_fragment_begin:W0,normal_fragment_maps:X0,normal_pars_fragment:q0,normal_pars_vertex:$0,normal_vertex:Y0,normalmap_pars_fragment:Z0,clearcoat_normal_fragment_begin:K0,clearcoat_normal_fragment_maps:J0,clearcoat_pars_fragment:j0,iridescence_pars_fragment:Q0,opaque_fragment:eg,packing:tg,premultiplied_alpha_fragment:ng,project_vertex:ig,dithering_fragment:sg,dithering_pars_fragment:rg,roughnessmap_fragment:ag,roughnessmap_pars_fragment:og,shadowmap_pars_fragment:lg,shadowmap_pars_vertex:cg,shadowmap_vertex:hg,shadowmask_pars_fragment:ug,skinbase_vertex:dg,skinning_pars_vertex:fg,skinning_vertex:pg,skinnormal_vertex:mg,specularmap_fragment:gg,specularmap_pars_fragment:xg,tonemapping_fragment:yg,tonemapping_pars_fragment:_g,transmission_fragment:vg,transmission_pars_fragment:Mg,uv_pars_fragment:bg,uv_pars_vertex:Sg,uv_vertex:wg,worldpos_vertex:Tg,background_vert:Eg,background_frag:Ag,backgroundCube_vert:Rg,backgroundCube_frag:Cg,cube_vert:Ig,cube_frag:Pg,depth_vert:Lg,depth_frag:Dg,distanceRGBA_vert:Ng,distanceRGBA_frag:Ug,equirect_vert:kg,equirect_frag:Fg,linedashed_vert:Og,linedashed_frag:Bg,meshbasic_vert:zg,meshbasic_frag:Hg,meshlambert_vert:Vg,meshlambert_frag:Gg,meshmatcap_vert:Wg,meshmatcap_frag:Xg,meshnormal_vert:qg,meshnormal_frag:$g,meshphong_vert:Yg,meshphong_frag:Zg,meshphysical_vert:Kg,meshphysical_frag:Jg,meshtoon_vert:jg,meshtoon_frag:Qg,points_vert:ex,points_frag:tx,shadow_vert:nx,shadow_frag:ix,sprite_vert:sx,sprite_frag:rx},he={common:{diffuse:{value:new oe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new He}},envmap:{envMap:{value:null},envMapRotation:{value:new He},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new He}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new He}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new He},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new He},normalScale:{value:new xe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new He},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new He}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new He}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new He}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new oe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new oe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0},uvTransform:{value:new He}},sprite:{diffuse:{value:new oe(16777215)},opacity:{value:1},center:{value:new xe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}}},Bn={basic:{uniforms:Kt([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.fog]),vertexShader:Ge.meshbasic_vert,fragmentShader:Ge.meshbasic_frag},lambert:{uniforms:Kt([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.fog,he.lights,{emissive:{value:new oe(0)}}]),vertexShader:Ge.meshlambert_vert,fragmentShader:Ge.meshlambert_frag},phong:{uniforms:Kt([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.fog,he.lights,{emissive:{value:new oe(0)},specular:{value:new oe(1118481)},shininess:{value:30}}]),vertexShader:Ge.meshphong_vert,fragmentShader:Ge.meshphong_frag},standard:{uniforms:Kt([he.common,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.roughnessmap,he.metalnessmap,he.fog,he.lights,{emissive:{value:new oe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ge.meshphysical_vert,fragmentShader:Ge.meshphysical_frag},toon:{uniforms:Kt([he.common,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.gradientmap,he.fog,he.lights,{emissive:{value:new oe(0)}}]),vertexShader:Ge.meshtoon_vert,fragmentShader:Ge.meshtoon_frag},matcap:{uniforms:Kt([he.common,he.bumpmap,he.normalmap,he.displacementmap,he.fog,{matcap:{value:null}}]),vertexShader:Ge.meshmatcap_vert,fragmentShader:Ge.meshmatcap_frag},points:{uniforms:Kt([he.points,he.fog]),vertexShader:Ge.points_vert,fragmentShader:Ge.points_frag},dashed:{uniforms:Kt([he.common,he.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ge.linedashed_vert,fragmentShader:Ge.linedashed_frag},depth:{uniforms:Kt([he.common,he.displacementmap]),vertexShader:Ge.depth_vert,fragmentShader:Ge.depth_frag},normal:{uniforms:Kt([he.common,he.bumpmap,he.normalmap,he.displacementmap,{opacity:{value:1}}]),vertexShader:Ge.meshnormal_vert,fragmentShader:Ge.meshnormal_frag},sprite:{uniforms:Kt([he.sprite,he.fog]),vertexShader:Ge.sprite_vert,fragmentShader:Ge.sprite_frag},background:{uniforms:{uvTransform:{value:new He},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ge.background_vert,fragmentShader:Ge.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new He}},vertexShader:Ge.backgroundCube_vert,fragmentShader:Ge.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ge.cube_vert,fragmentShader:Ge.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ge.equirect_vert,fragmentShader:Ge.equirect_frag},distanceRGBA:{uniforms:Kt([he.common,he.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ge.distanceRGBA_vert,fragmentShader:Ge.distanceRGBA_frag},shadow:{uniforms:Kt([he.lights,he.fog,{color:{value:new oe(0)},opacity:{value:1}}]),vertexShader:Ge.shadow_vert,fragmentShader:Ge.shadow_frag}};Bn.physical={uniforms:Kt([Bn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new He},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new He},clearcoatNormalScale:{value:new xe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new He},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new He},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new He},sheen:{value:0},sheenColor:{value:new oe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new He},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new He},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new He},transmissionSamplerSize:{value:new xe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new He},attenuationDistance:{value:0},attenuationColor:{value:new oe(0)},specularColor:{value:new oe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new He},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new He},anisotropyVector:{value:new xe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new He}}]),vertexShader:Ge.meshphysical_vert,fragmentShader:Ge.meshphysical_frag};var ka={r:0,b:0,g:0},ss=new rn,ax=new Le;function ox(s,e,t,n,i,r,a){let o=new oe(0),l=r===!0?0:1,c,h,u=null,d=0,f=null;function g(v){let _=v.isScene===!0?v.background:null;return _&&_.isTexture&&(_=(v.backgroundBlurriness>0?t:e).get(_)),_}function x(v){let _=!1,y=g(v);y===null?p(o,l):y&&y.isColor&&(p(y,1),_=!0);let R=s.xr.getEnvironmentBlendMode();R==="additive"?n.buffers.color.setClear(0,0,0,1,a):R==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(s.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(v,_){let y=g(_);y&&(y.isCubeTexture||y.mapping===Ao)?(h===void 0&&(h=new Me(new qt(1,1,1),new Tt({name:"BackgroundCubeMaterial",uniforms:ir(Bn.backgroundCube.uniforms),vertexShader:Bn.backgroundCube.vertexShader,fragmentShader:Bn.backgroundCube.fragmentShader,side:Lt,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(R,T,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),ss.copy(_.backgroundRotation),ss.x*=-1,ss.y*=-1,ss.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(ss.y*=-1,ss.z*=-1),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(ax.makeRotationFromEuler(ss)),h.material.toneMapped=We.getTransfer(y.colorSpace)!==it,(u!==y||d!==y.version||f!==s.toneMapping)&&(h.material.needsUpdate=!0,u=y,d=y.version,f=s.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new Me(new dn(2,2),new Tt({name:"BackgroundMaterial",uniforms:ir(Bn.background.uniforms),vertexShader:Bn.background.vertexShader,fragmentShader:Bn.background.fragmentShader,side:Mn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=We.getTransfer(y.colorSpace)!==it,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||d!==y.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,u=y,d=y.version,f=s.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function p(v,_){v.getRGB(ka,df(s)),n.buffers.color.setClear(ka.r,ka.g,ka.b,_,a)}return{getClearColor:function(){return o},setClearColor:function(v,_=1){o.set(v),l=_,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(v){l=v,p(o,l)},render:x,addToRenderList:m}}function lx(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null),r=i,a=!1;function o(M,I,z,F,V){let Z=!1,H=u(F,z,I);r!==H&&(r=H,c(r.object)),Z=f(M,F,z,V),Z&&g(M,F,z,V),V!==null&&e.update(V,s.ELEMENT_ARRAY_BUFFER),(Z||a)&&(a=!1,y(M,I,z,F),V!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function l(){return s.createVertexArray()}function c(M){return s.bindVertexArray(M)}function h(M){return s.deleteVertexArray(M)}function u(M,I,z){let F=z.wireframe===!0,V=n[M.id];V===void 0&&(V={},n[M.id]=V);let Z=V[I.id];Z===void 0&&(Z={},V[I.id]=Z);let H=Z[F];return H===void 0&&(H=d(l()),Z[F]=H),H}function d(M){let I=[],z=[],F=[];for(let V=0;V<t;V++)I[V]=0,z[V]=0,F[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:z,attributeDivisors:F,object:M,attributes:{},index:null}}function f(M,I,z,F){let V=r.attributes,Z=I.attributes,H=0,ee=z.getAttributes();for(let q in ee)if(ee[q].location>=0){let ce=V[q],J=Z[q];if(J===void 0&&(q==="instanceMatrix"&&M.instanceMatrix&&(J=M.instanceMatrix),q==="instanceColor"&&M.instanceColor&&(J=M.instanceColor)),ce===void 0||ce.attribute!==J||J&&ce.data!==J.data)return!0;H++}return r.attributesNum!==H||r.index!==F}function g(M,I,z,F){let V={},Z=I.attributes,H=0,ee=z.getAttributes();for(let q in ee)if(ee[q].location>=0){let ce=Z[q];ce===void 0&&(q==="instanceMatrix"&&M.instanceMatrix&&(ce=M.instanceMatrix),q==="instanceColor"&&M.instanceColor&&(ce=M.instanceColor));let J={};J.attribute=ce,ce&&ce.data&&(J.data=ce.data),V[q]=J,H++}r.attributes=V,r.attributesNum=H,r.index=F}function x(){let M=r.newAttributes;for(let I=0,z=M.length;I<z;I++)M[I]=0}function m(M){p(M,0)}function p(M,I){let z=r.newAttributes,F=r.enabledAttributes,V=r.attributeDivisors;z[M]=1,F[M]===0&&(s.enableVertexAttribArray(M),F[M]=1),V[M]!==I&&(s.vertexAttribDivisor(M,I),V[M]=I)}function v(){let M=r.newAttributes,I=r.enabledAttributes;for(let z=0,F=I.length;z<F;z++)I[z]!==M[z]&&(s.disableVertexAttribArray(z),I[z]=0)}function _(M,I,z,F,V,Z,H){H===!0?s.vertexAttribIPointer(M,I,z,V,Z):s.vertexAttribPointer(M,I,z,F,V,Z)}function y(M,I,z,F){x();let V=F.attributes,Z=z.getAttributes(),H=I.defaultAttributeValues;for(let ee in Z){let q=Z[ee];if(q.location>=0){let le=V[ee];if(le===void 0&&(ee==="instanceMatrix"&&M.instanceMatrix&&(le=M.instanceMatrix),ee==="instanceColor"&&M.instanceColor&&(le=M.instanceColor)),le!==void 0){let ce=le.normalized,J=le.itemSize,$=e.get(le);if($===void 0)continue;let W=$.buffer,k=$.type,O=$.bytesPerElement,ae=k===s.INT||k===s.UNSIGNED_INT||le.gpuType===lh;if(le.isInterleavedBufferAttribute){let ne=le.data,ue=ne.stride,be=le.offset;if(ne.isInstancedInterleavedBuffer){for(let ke=0;ke<q.locationSize;ke++)p(q.location+ke,ne.meshPerAttribute);M.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let ke=0;ke<q.locationSize;ke++)m(q.location+ke);s.bindBuffer(s.ARRAY_BUFFER,W);for(let ke=0;ke<q.locationSize;ke++)_(q.location+ke,J/q.locationSize,k,ce,ue*O,(be+J/q.locationSize*ke)*O,ae)}else{if(le.isInstancedBufferAttribute){for(let ne=0;ne<q.locationSize;ne++)p(q.location+ne,le.meshPerAttribute);M.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let ne=0;ne<q.locationSize;ne++)m(q.location+ne);s.bindBuffer(s.ARRAY_BUFFER,W);for(let ne=0;ne<q.locationSize;ne++)_(q.location+ne,J/q.locationSize,k,ce,J*O,J/q.locationSize*ne*O,ae)}}else if(H!==void 0){let ce=H[ee];if(ce!==void 0)switch(ce.length){case 2:s.vertexAttrib2fv(q.location,ce);break;case 3:s.vertexAttrib3fv(q.location,ce);break;case 4:s.vertexAttrib4fv(q.location,ce);break;default:s.vertexAttrib1fv(q.location,ce)}}}}v()}function R(){C();for(let M in n){let I=n[M];for(let z in I){let F=I[z];for(let V in F)h(F[V].object),delete F[V];delete I[z]}delete n[M]}}function T(M){if(n[M.id]===void 0)return;let I=n[M.id];for(let z in I){let F=I[z];for(let V in F)h(F[V].object),delete F[V];delete I[z]}delete n[M.id]}function E(M){for(let I in n){let z=n[I];if(z[M.id]===void 0)continue;let F=z[M.id];for(let V in F)h(F[V].object),delete F[V];delete z[M.id]}}function C(){S(),a=!0,r!==i&&(r=i,c(r.object))}function S(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:C,resetDefaultState:S,dispose:R,releaseStatesOfGeometry:T,releaseStatesOfProgram:E,initAttributes:x,enableAttribute:m,disableUnusedAttributes:v}}function cx(s,e,t){let n;function i(c){n=c}function r(c,h){s.drawArrays(n,c,h),t.update(h,n,1)}function a(c,h,u){u!==0&&(s.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function o(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];t.update(f,n,1)}function l(c,h,u,d){if(u===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)a(c[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*d[x];t.update(g,n,1)}}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function hx(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let E=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(E){return!(E!==vn&&n.convert(E)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(E){let C=E===pn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==li&&n.convert(E)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==Dn&&!C)}function l(E){if(E==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),v=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),_=s.getParameter(s.MAX_VARYING_VECTORS),y=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),R=g>0,T=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:v,maxVaryings:_,maxFragmentUniforms:y,vertexTextures:R,maxSamples:T}}function ux(s){let e=this,t=null,n=0,i=!1,r=!1,a=new si,o=new He,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=s.get(u);if(!i||g===null||g.length===0||r&&!m)r?h(null):c();else{let v=r?0:n,_=v*4,y=p.clippingState||null;l.value=y,y=h(g,d,_,f);for(let R=0;R!==_;++R)y[R]=t[R];p.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let p=f+x*4,v=d.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<p)&&(m=new Float32Array(p));for(let _=0,y=f;_!==x;++_,y+=4)a.copy(u[_]).applyMatrix4(v,o),a.normal.toArray(m,y),m[y+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function dx(s){let e=new WeakMap;function t(a,o){return o===jl?a.mapping=Zs:o===Ql&&(a.mapping=Ks),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===jl||o===Ql)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new Pc(l.height);return c.fromEquirectangularTexture(s,a),e.set(a,c),a.addEventListener("dispose",i),t(c.texture,a.mapping)}else return null}}return a}function i(a){let o=a.target;o.removeEventListener("dispose",i);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Ui=class extends ao{constructor(e=-1,t=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,a=n+e,o=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ws=4,id=[.125,.215,.35,.446,.526,.582],ls=20,Pl=new Ui,sd=new oe,Ll=null,Dl=0,Nl=0,Ul=!1,as=(1+Math.sqrt(5))/2,Fs=1/as,rd=[new P(-as,Fs,0),new P(as,Fs,0),new P(-Fs,0,as),new P(Fs,0,as),new P(0,as,-Fs),new P(0,as,Fs),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)],ki=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){Ll=this._renderer.getRenderTarget(),Dl=this._renderer.getActiveCubeFace(),Nl=this._renderer.getActiveMipmapLevel(),Ul=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,i,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ld(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=od(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ll,Dl,Nl),this._renderer.xr.enabled=Ul,e.scissorTest=!1,Fa(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Zs||e.mapping===Ks?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ll=this._renderer.getRenderTarget(),Dl=this._renderer.getActiveCubeFace(),Nl=this._renderer.getActiveMipmapLevel(),Ul=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:nn,minFilter:nn,generateMipmaps:!1,type:pn,format:vn,colorSpace:Yt,depthBuffer:!1},i=ad(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ad(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=fx(r)),this._blurMaterial=px(r,e,t)}return i}_compileMaterial(e){let t=new Me(this._lodPlanes[0],e);this._renderer.compile(t,Pl)}_sceneToCubeUV(e,t,n,i){let o=new wt(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(sd),h.toneMapping=Di,h.autoClear=!1;let f=new ot({name:"PMREM.Background",side:Lt,depthWrite:!1,depthTest:!1}),g=new Me(new qt,f),x=!1,m=e.background;m?m.isColor&&(f.color.copy(m),e.background=null,x=!0):(f.color.copy(sd),x=!0);for(let p=0;p<6;p++){let v=p%3;v===0?(o.up.set(0,l[p],0),o.lookAt(c[p],0,0)):v===1?(o.up.set(0,0,l[p]),o.lookAt(0,c[p],0)):(o.up.set(0,l[p],0),o.lookAt(0,0,c[p]));let _=this._cubeSize;Fa(i,v*_,p>2?_:0,_,_),h.setRenderTarget(i),x&&h.render(g,o),h.render(e,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===Zs||e.mapping===Ks;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=ld()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=od());let r=i?this._cubemapMaterial:this._equirectMaterial,a=new Me(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;Fa(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,Pl)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let r=1;r<i;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=rd[(i-r-1)%rd.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,i,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,i,"latitudinal",r),this._halfBlur(a,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Me(this._lodPlanes[i],c),d=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*ls-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):ls;m>ls&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ls}`);let p=[],v=0;for(let E=0;E<ls;++E){let C=E/x,S=Math.exp(-C*C/2);p.push(S),E===0?v+=S:E<m&&(v+=2*S)}for(let E=0;E<p.length;E++)p[E]=p[E]/v;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:_}=this;d.dTheta.value=g,d.mipInt.value=_-n;let y=this._sizeLods[i],R=3*y*(i>_-Ws?i-_+Ws:0),T=4*(this._cubeSize-y);Fa(t,R,T,3*y,2*y),l.setRenderTarget(t),l.render(u,Pl)}};function fx(s){let e=[],t=[],n=[],i=s,r=s-Ws+1+id.length;for(let a=0;a<r;a++){let o=Math.pow(2,i);t.push(o);let l=1/o;a>s-Ws?l=id[a-s+Ws-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,x=3,m=2,p=1,v=new Float32Array(x*g*f),_=new Float32Array(m*g*f),y=new Float32Array(p*g*f);for(let T=0;T<f;T++){let E=T%3*2/3-1,C=T>2?0:-1,S=[E,C,0,E+2/3,C,0,E+2/3,C+1,0,E,C,0,E+2/3,C+1,0,E,C+1,0];v.set(S,x*g*T),_.set(d,m*g*T);let M=[T,T,T,T,T,T];y.set(M,p*g*T)}let R=new gt;R.setAttribute("position",new st(v,x)),R.setAttribute("uv",new st(_,m)),R.setAttribute("faceIndex",new st(y,p)),e.push(R),i>Ws&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function ad(s,e,t){let n=new Bt(s,e,t);return n.texture.mapping=Ao,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Fa(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function px(s,e,t){let n=new Float32Array(ls),i=new P(0,1,0);return new Tt({name:"SphericalGaussianBlur",defines:{n:ls,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:gh(),fragmentShader:`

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
		`,blending:Hn,depthTest:!1,depthWrite:!1})}function od(){return new Tt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:gh(),fragmentShader:`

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
		`,blending:Hn,depthTest:!1,depthWrite:!1})}function ld(){return new Tt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:gh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Hn,depthTest:!1,depthWrite:!1})}function gh(){return`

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
	`}function mx(s){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===jl||l===Ql,h=l===Zs||l===Ks;if(c||h){let u=e.get(o),d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return t===null&&(t=new ki(s)),u=c?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{let f=o.image;return c&&f&&f.height>0||h&&f&&i(f)?(t===null&&(t=new ki(s)),u=c?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function i(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function gx(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&Gr("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function xx(s,e,t,n){let i={},r=new WeakMap;function a(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);for(let g in d.morphAttributes){let x=d.morphAttributes[g];for(let m=0,p=x.length;m<p;m++)e.remove(x[m])}d.removeEventListener("dispose",a),delete i[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(u,d){return i[d.id]===!0||(d.addEventListener("dispose",a),i[d.id]=!0,t.memory.geometries++),d}function l(u){let d=u.attributes;for(let g in d)e.update(d[g],s.ARRAY_BUFFER);let f=u.morphAttributes;for(let g in f){let x=f[g];for(let m=0,p=x.length;m<p;m++)e.update(x[m],s.ARRAY_BUFFER)}}function c(u){let d=[],f=u.index,g=u.attributes.position,x=0;if(f!==null){let v=f.array;x=f.version;for(let _=0,y=v.length;_<y;_+=3){let R=v[_+0],T=v[_+1],E=v[_+2];d.push(R,T,T,E,E,R)}}else if(g!==void 0){let v=g.array;x=g.version;for(let _=0,y=v.length/3-1;_<y;_+=3){let R=_+0,T=_+1,E=_+2;d.push(R,T,T,E,E,R)}}else return;let m=new(hf(d)?ro:so)(d,1);m.version=x;let p=r.get(u);p&&e.remove(p),r.set(u,m)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function yx(s,e,t){let n;function i(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,f){s.drawElements(n,f,r,d*a),t.update(f,n,1)}function c(d,f,g){g!==0&&(s.drawElementsInstanced(n,f,r,d*a,g),t.update(f,n,g))}function h(d,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];t.update(m,n,1)}function u(d,f,g,x){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/a,f[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,x,0,g);let p=0;for(let v=0;v<g;v++)p+=f[v]*x[v];t.update(p,n,1)}}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function _x(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case s.TRIANGLES:t.triangles+=o*(r/3);break;case s.LINES:t.lines+=o*(r/2);break;case s.LINE_STRIP:t.lines+=o*(r-1);break;case s.LINE_LOOP:t.lines+=o*r;break;case s.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function vx(s,e,t){let n=new WeakMap,i=new et;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let S=function(){E.dispose(),n.delete(o),o.removeEventListener("dispose",S)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],_=0;f===!0&&(_=1),g===!0&&(_=2),x===!0&&(_=3);let y=o.attributes.position.count*_,R=1;y>e.maxTextureSize&&(R=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let T=new Float32Array(y*R*4*u),E=new no(T,y,R,u);E.type=Dn,E.needsUpdate=!0;let C=_*4;for(let M=0;M<u;M++){let I=m[M],z=p[M],F=v[M],V=y*R*4*M;for(let Z=0;Z<I.count;Z++){let H=Z*C;f===!0&&(i.fromBufferAttribute(I,Z),T[V+H+0]=i.x,T[V+H+1]=i.y,T[V+H+2]=i.z,T[V+H+3]=0),g===!0&&(i.fromBufferAttribute(z,Z),T[V+H+4]=i.x,T[V+H+5]=i.y,T[V+H+6]=i.z,T[V+H+7]=0),x===!0&&(i.fromBufferAttribute(F,Z),T[V+H+8]=i.x,T[V+H+9]=i.y,T[V+H+10]=i.z,T[V+H+11]=F.itemSize===4?i.w:1)}}d={count:u,texture:E,size:new xe(y,R)},n.set(o,d),o.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,t);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",g),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function Mx(s,e,t,n){let i=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=e.get(l,h);if(i.get(u)!==c&&(e.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),i.get(l)!==c&&(t.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;i.get(d)!==c&&(d.update(),i.set(d,c))}return u}function a(){i=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}var lo=class extends Ft{constructor(e,t,n,i,r,a,o,l,c,h=Xs){if(h!==Xs&&h!==js)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Xs&&(n=cs),n===void 0&&h===js&&(n=Js),super(null,i,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:Wt,this.minFilter=l!==void 0?l:Wt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},pf=new Ft,cd=new lo(1,1),mf=new no,gf=new Cc,xf=new oo,hd=[],ud=[],dd=new Float32Array(16),fd=new Float32Array(9),pd=new Float32Array(4);function pr(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=hd[i];if(r===void 0&&(r=new Float32Array(i),hd[i]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,s[a].toArray(r,o)}return r}function Dt(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Nt(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function Po(s,e){let t=ud[e];t===void 0&&(t=new Int32Array(e),ud[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function bx(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function Sx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dt(t,e))return;s.uniform2fv(this.addr,e),Nt(t,e)}}function wx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Dt(t,e))return;s.uniform3fv(this.addr,e),Nt(t,e)}}function Tx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dt(t,e))return;s.uniform4fv(this.addr,e),Nt(t,e)}}function Ex(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Dt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Nt(t,e)}else{if(Dt(t,n))return;pd.set(n),s.uniformMatrix2fv(this.addr,!1,pd),Nt(t,n)}}function Ax(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Dt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Nt(t,e)}else{if(Dt(t,n))return;fd.set(n),s.uniformMatrix3fv(this.addr,!1,fd),Nt(t,n)}}function Rx(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Dt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Nt(t,e)}else{if(Dt(t,n))return;dd.set(n),s.uniformMatrix4fv(this.addr,!1,dd),Nt(t,n)}}function Cx(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function Ix(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dt(t,e))return;s.uniform2iv(this.addr,e),Nt(t,e)}}function Px(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Dt(t,e))return;s.uniform3iv(this.addr,e),Nt(t,e)}}function Lx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dt(t,e))return;s.uniform4iv(this.addr,e),Nt(t,e)}}function Dx(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function Nx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dt(t,e))return;s.uniform2uiv(this.addr,e),Nt(t,e)}}function Ux(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Dt(t,e))return;s.uniform3uiv(this.addr,e),Nt(t,e)}}function kx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dt(t,e))return;s.uniform4uiv(this.addr,e),Nt(t,e)}}function Fx(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(cd.compareFunction=of,r=cd):r=pf,t.setTexture2D(e||r,i)}function Ox(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||gf,i)}function Bx(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||xf,i)}function zx(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||mf,i)}function Hx(s){switch(s){case 5126:return bx;case 35664:return Sx;case 35665:return wx;case 35666:return Tx;case 35674:return Ex;case 35675:return Ax;case 35676:return Rx;case 5124:case 35670:return Cx;case 35667:case 35671:return Ix;case 35668:case 35672:return Px;case 35669:case 35673:return Lx;case 5125:return Dx;case 36294:return Nx;case 36295:return Ux;case 36296:return kx;case 35678:case 36198:case 36298:case 36306:case 35682:return Fx;case 35679:case 36299:case 36307:return Ox;case 35680:case 36300:case 36308:case 36293:return Bx;case 36289:case 36303:case 36311:case 36292:return zx}}function Vx(s,e){s.uniform1fv(this.addr,e)}function Gx(s,e){let t=pr(e,this.size,2);s.uniform2fv(this.addr,t)}function Wx(s,e){let t=pr(e,this.size,3);s.uniform3fv(this.addr,t)}function Xx(s,e){let t=pr(e,this.size,4);s.uniform4fv(this.addr,t)}function qx(s,e){let t=pr(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function $x(s,e){let t=pr(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function Yx(s,e){let t=pr(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function Zx(s,e){s.uniform1iv(this.addr,e)}function Kx(s,e){s.uniform2iv(this.addr,e)}function Jx(s,e){s.uniform3iv(this.addr,e)}function jx(s,e){s.uniform4iv(this.addr,e)}function Qx(s,e){s.uniform1uiv(this.addr,e)}function ey(s,e){s.uniform2uiv(this.addr,e)}function ty(s,e){s.uniform3uiv(this.addr,e)}function ny(s,e){s.uniform4uiv(this.addr,e)}function iy(s,e,t){let n=this.cache,i=e.length,r=Po(t,i);Dt(n,r)||(s.uniform1iv(this.addr,r),Nt(n,r));for(let a=0;a!==i;++a)t.setTexture2D(e[a]||pf,r[a])}function sy(s,e,t){let n=this.cache,i=e.length,r=Po(t,i);Dt(n,r)||(s.uniform1iv(this.addr,r),Nt(n,r));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||gf,r[a])}function ry(s,e,t){let n=this.cache,i=e.length,r=Po(t,i);Dt(n,r)||(s.uniform1iv(this.addr,r),Nt(n,r));for(let a=0;a!==i;++a)t.setTextureCube(e[a]||xf,r[a])}function ay(s,e,t){let n=this.cache,i=e.length,r=Po(t,i);Dt(n,r)||(s.uniform1iv(this.addr,r),Nt(n,r));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||mf,r[a])}function oy(s){switch(s){case 5126:return Vx;case 35664:return Gx;case 35665:return Wx;case 35666:return Xx;case 35674:return qx;case 35675:return $x;case 35676:return Yx;case 5124:case 35670:return Zx;case 35667:case 35671:return Kx;case 35668:case 35672:return Jx;case 35669:case 35673:return jx;case 5125:return Qx;case 36294:return ey;case 36295:return ty;case 36296:return ny;case 35678:case 36198:case 36298:case 36306:case 35682:return iy;case 35679:case 36299:case 36307:return sy;case 35680:case 36300:case 36308:case 36293:return ry;case 36289:case 36303:case 36311:case 36292:return ay}}var Lc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Hx(t.type)}},Dc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=oy(t.type)}},Nc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(e,t[o.id],n)}}},kl=/(\w+)(\])?(\[|\.)?/g;function md(s,e){s.seq.push(e),s.map[e.id]=e}function ly(s,e,t){let n=s.name,i=n.length;for(kl.lastIndex=0;;){let r=kl.exec(n),a=kl.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){md(t,c===void 0?new Lc(o,s,e):new Dc(o,s,e));break}else{let u=t.map[o];u===void 0&&(u=new Nc(o),md(t,u)),t=u}}}var $s=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=e.getActiveUniform(t,i),a=e.getUniformLocation(t,r.name);ly(r,a,this)}}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let a=e[i];a.id in t&&n.push(a)}return n}};function gd(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var cy=37297,hy=0;function uy(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var xd=new He;function dy(s){We._getMatrix(xd,We.workingColorSpace,s);let e=`mat3( ${xd.elements.map(t=>t.toFixed(4))} )`;switch(We.getTransfer(s)){case Io:return[e,"LinearTransferOETF"];case it:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function yd(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),i=s.getShaderInfoLog(e).trim();if(n&&i==="")return"";let r=/ERROR: 0:(\d+)/.exec(i);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+i+`

`+uy(s.getShaderSource(e),a)}else return i}function fy(s,e){let t=dy(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function py(s,e){let t;switch(e){case nh:t="Linear";break;case ih:t="Reinhard";break;case sh:t="Cineon";break;case ra:t="ACESFilmic";break;case rh:t="AgX";break;case ah:t="Neutral";break;case Ip:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Oa=new P;function my(){We.getLuminanceCoefficients(Oa);let s=Oa.x.toFixed(4),e=Oa.y.toFixed(4),t=Oa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function gy(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Wr).join(`
`)}function xy(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function yy(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:s.getAttribLocation(e,a),locationSize:o}}return t}function Wr(s){return s!==""}function _d(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function vd(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var _y=/^[ \t]*#include +<([\w\d./]+)>/gm;function Uc(s){return s.replace(_y,My)}var vy=new Map;function My(s,e){let t=Ge[e];if(t===void 0){let n=vy.get(e);if(n!==void 0)t=Ge[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Uc(t)}var by=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Md(s){return s.replace(by,Sy)}function Sy(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function bd(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}function wy(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Yd?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===cp?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===ii&&(e="SHADOWMAP_TYPE_VSM"),e}function Ty(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Zs:case Ks:e="ENVMAP_TYPE_CUBE";break;case Ao:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Ey(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Ks:e="ENVMAP_MODE_REFRACTION";break}return e}function Ay(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Eo:e="ENVMAP_BLENDING_MULTIPLY";break;case Rp:e="ENVMAP_BLENDING_MIX";break;case Cp:e="ENVMAP_BLENDING_ADD";break}return e}function Ry(s){let e=s.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function Cy(s,e,t,n){let i=s.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=wy(t),c=Ty(t),h=Ey(t),u=Ay(t),d=Ry(t),f=gy(t),g=xy(r),x=i.createProgram(),m,p,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Wr).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Wr).join(`
`),p.length>0&&(p+=`
`)):(m=[bd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Wr).join(`
`),p=[bd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Di?"#define TONE_MAPPING":"",t.toneMapping!==Di?Ge.tonemapping_pars_fragment:"",t.toneMapping!==Di?py("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ge.colorspace_pars_fragment,fy("linearToOutputTexel",t.outputColorSpace),my(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Wr).join(`
`)),a=Uc(a),a=_d(a,t),a=vd(a,t),o=Uc(o),o=_d(o,t),o=vd(o,t),a=Md(a),o=Md(o),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Uu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Uu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=v+m+a,y=v+p+o,R=gd(i,i.VERTEX_SHADER,_),T=gd(i,i.FRAGMENT_SHADER,y);i.attachShader(x,R),i.attachShader(x,T),t.index0AttributeName!==void 0?i.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function E(I){if(s.debug.checkShaderErrors){let z=i.getProgramInfoLog(x).trim(),F=i.getShaderInfoLog(R).trim(),V=i.getShaderInfoLog(T).trim(),Z=!0,H=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(Z=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,x,R,T);else{let ee=yd(i,R,"vertex"),q=yd(i,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+z+`
`+ee+`
`+q)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(F===""||V==="")&&(H=!1);H&&(I.diagnostics={runnable:Z,programLog:z,vertexShader:{log:F,prefix:m},fragmentShader:{log:V,prefix:p}})}i.deleteShader(R),i.deleteShader(T),C=new $s(i,x),S=yy(i,x)}let C;this.getUniforms=function(){return C===void 0&&E(this),C};let S;this.getAttributes=function(){return S===void 0&&E(this),S};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=i.getProgramParameter(x,cy)),M},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=hy++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=R,this.fragmentShader=T,this}var Iy=0,kc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Fc(e),t.set(e,n)),n}},Fc=class{constructor(e){this.id=Iy++,this.code=e,this.usedTimes=0}};function Py(s,e,t,n,i,r,a){let o=new io,l=new kc,c=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures,f=i.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return c.add(S),S===0?"uv":`uv${S}`}function m(S,M,I,z,F){let V=z.fog,Z=F.geometry,H=S.isMeshStandardMaterial?z.environment:null,ee=(S.isMeshStandardMaterial?t:e).get(S.envMap||H),q=ee&&ee.mapping===Ao?ee.image.height:null,le=g[S.type];S.precision!==null&&(f=i.getMaxPrecision(S.precision),f!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",f,"instead."));let ce=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,J=ce!==void 0?ce.length:0,$=0;Z.morphAttributes.position!==void 0&&($=1),Z.morphAttributes.normal!==void 0&&($=2),Z.morphAttributes.color!==void 0&&($=3);let W,k,O,ae;if(le){let rt=Bn[le];W=rt.vertexShader,k=rt.fragmentShader}else W=S.vertexShader,k=S.fragmentShader,l.update(S),O=l.getVertexShaderID(S),ae=l.getFragmentShaderID(S);let ne=s.getRenderTarget(),ue=s.state.buffers.depth.getReversed(),be=F.isInstancedMesh===!0,ke=F.isBatchedMesh===!0,yt=!!S.map,Je=!!S.matcap,St=!!ee,U=!!S.aoMap,xn=!!S.lightMap,Ye=!!S.bumpMap,Ze=!!S.normalMap,Ie=!!S.displacementMap,ft=!!S.emissiveMap,Ce=!!S.metalnessMap,A=!!S.roughnessMap,b=S.anisotropy>0,B=S.clearcoat>0,j=S.dispersion>0,te=S.iridescence>0,K=S.sheen>0,Ae=S.transmission>0,fe=b&&!!S.anisotropyMap,ye=B&&!!S.clearcoatMap,je=B&&!!S.clearcoatNormalMap,ie=B&&!!S.clearcoatRoughnessMap,_e=te&&!!S.iridescenceMap,Pe=te&&!!S.iridescenceThicknessMap,De=K&&!!S.sheenColorMap,ve=K&&!!S.sheenRoughnessMap,Ke=!!S.specularMap,Ve=!!S.specularColorMap,ct=!!S.specularIntensityMap,L=Ae&&!!S.transmissionMap,de=Ae&&!!S.thicknessMap,Y=!!S.gradientMap,Q=!!S.alphaMap,ge=S.alphaTest>0,pe=!!S.alphaHash,Be=!!S.extensions,vt=Di;S.toneMapped&&(ne===null||ne.isXRRenderTarget===!0)&&(vt=s.toneMapping);let Ht={shaderID:le,shaderType:S.type,shaderName:S.name,vertexShader:W,fragmentShader:k,defines:S.defines,customVertexShaderID:O,customFragmentShaderID:ae,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:f,batching:ke,batchingColor:ke&&F._colorsTexture!==null,instancing:be,instancingColor:be&&F.instanceColor!==null,instancingMorph:be&&F.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ne===null?s.outputColorSpace:ne.isXRRenderTarget===!0?ne.texture.colorSpace:Yt,alphaToCoverage:!!S.alphaToCoverage,map:yt,matcap:Je,envMap:St,envMapMode:St&&ee.mapping,envMapCubeUVHeight:q,aoMap:U,lightMap:xn,bumpMap:Ye,normalMap:Ze,displacementMap:d&&Ie,emissiveMap:ft,normalMapObjectSpace:Ze&&S.normalMapType===Up,normalMapTangentSpace:Ze&&S.normalMapType===Co,metalnessMap:Ce,roughnessMap:A,anisotropy:b,anisotropyMap:fe,clearcoat:B,clearcoatMap:ye,clearcoatNormalMap:je,clearcoatRoughnessMap:ie,dispersion:j,iridescence:te,iridescenceMap:_e,iridescenceThicknessMap:Pe,sheen:K,sheenColorMap:De,sheenRoughnessMap:ve,specularMap:Ke,specularColorMap:Ve,specularIntensityMap:ct,transmission:Ae,transmissionMap:L,thicknessMap:de,gradientMap:Y,opaque:S.transparent===!1&&S.blending===Li&&S.alphaToCoverage===!1,alphaMap:Q,alphaTest:ge,alphaHash:pe,combine:S.combine,mapUv:yt&&x(S.map.channel),aoMapUv:U&&x(S.aoMap.channel),lightMapUv:xn&&x(S.lightMap.channel),bumpMapUv:Ye&&x(S.bumpMap.channel),normalMapUv:Ze&&x(S.normalMap.channel),displacementMapUv:Ie&&x(S.displacementMap.channel),emissiveMapUv:ft&&x(S.emissiveMap.channel),metalnessMapUv:Ce&&x(S.metalnessMap.channel),roughnessMapUv:A&&x(S.roughnessMap.channel),anisotropyMapUv:fe&&x(S.anisotropyMap.channel),clearcoatMapUv:ye&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:je&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ie&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:_e&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:Pe&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:De&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:ve&&x(S.sheenRoughnessMap.channel),specularMapUv:Ke&&x(S.specularMap.channel),specularColorMapUv:Ve&&x(S.specularColorMap.channel),specularIntensityMapUv:ct&&x(S.specularIntensityMap.channel),transmissionMapUv:L&&x(S.transmissionMap.channel),thicknessMapUv:de&&x(S.thicknessMap.channel),alphaMapUv:Q&&x(S.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(Ze||b),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!Z.attributes.uv&&(yt||Q),fog:!!V,useFog:S.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:ue,skinning:F.isSkinnedMesh===!0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:J,morphTextureStride:$,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:s.shadowMap.enabled&&I.length>0,shadowMapType:s.shadowMap.type,toneMapping:vt,decodeVideoTexture:yt&&S.map.isVideoTexture===!0&&We.getTransfer(S.map.colorSpace)===it,decodeVideoTextureEmissive:ft&&S.emissiveMap.isVideoTexture===!0&&We.getTransfer(S.emissiveMap.colorSpace)===it,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===tn,flipSided:S.side===Lt,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Be&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Be&&S.extensions.multiDraw===!0||ke)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Ht.vertexUv1s=c.has(1),Ht.vertexUv2s=c.has(2),Ht.vertexUv3s=c.has(3),c.clear(),Ht}function p(S){let M=[];if(S.shaderID?M.push(S.shaderID):(M.push(S.customVertexShaderID),M.push(S.customFragmentShaderID)),S.defines!==void 0)for(let I in S.defines)M.push(I),M.push(S.defines[I]);return S.isRawShaderMaterial===!1&&(v(M,S),_(M,S),M.push(s.outputColorSpace)),M.push(S.customProgramCacheKey),M.join()}function v(S,M){S.push(M.precision),S.push(M.outputColorSpace),S.push(M.envMapMode),S.push(M.envMapCubeUVHeight),S.push(M.mapUv),S.push(M.alphaMapUv),S.push(M.lightMapUv),S.push(M.aoMapUv),S.push(M.bumpMapUv),S.push(M.normalMapUv),S.push(M.displacementMapUv),S.push(M.emissiveMapUv),S.push(M.metalnessMapUv),S.push(M.roughnessMapUv),S.push(M.anisotropyMapUv),S.push(M.clearcoatMapUv),S.push(M.clearcoatNormalMapUv),S.push(M.clearcoatRoughnessMapUv),S.push(M.iridescenceMapUv),S.push(M.iridescenceThicknessMapUv),S.push(M.sheenColorMapUv),S.push(M.sheenRoughnessMapUv),S.push(M.specularMapUv),S.push(M.specularColorMapUv),S.push(M.specularIntensityMapUv),S.push(M.transmissionMapUv),S.push(M.thicknessMapUv),S.push(M.combine),S.push(M.fogExp2),S.push(M.sizeAttenuation),S.push(M.morphTargetsCount),S.push(M.morphAttributeCount),S.push(M.numDirLights),S.push(M.numPointLights),S.push(M.numSpotLights),S.push(M.numSpotLightMaps),S.push(M.numHemiLights),S.push(M.numRectAreaLights),S.push(M.numDirLightShadows),S.push(M.numPointLightShadows),S.push(M.numSpotLightShadows),S.push(M.numSpotLightShadowsWithMaps),S.push(M.numLightProbes),S.push(M.shadowMapType),S.push(M.toneMapping),S.push(M.numClippingPlanes),S.push(M.numClipIntersection),S.push(M.depthPacking)}function _(S,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),S.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reverseDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),S.push(o.mask)}function y(S){let M=g[S.type],I;if(M){let z=Bn[M];I=Hi.clone(z.uniforms)}else I=S.uniforms;return I}function R(S,M){let I;for(let z=0,F=h.length;z<F;z++){let V=h[z];if(V.cacheKey===M){I=V,++I.usedTimes;break}}return I===void 0&&(I=new Cy(s,M,S,r),h.push(I)),I}function T(S){if(--S.usedTimes===0){let M=h.indexOf(S);h[M]=h[h.length-1],h.pop(),S.destroy()}}function E(S){l.remove(S)}function C(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:y,acquireProgram:R,releaseProgram:T,releaseShaderCache:E,programs:h,dispose:C}}function Ly(){let s=new WeakMap;function e(a){return s.has(a)}function t(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function Dy(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function Sd(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function wd(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function a(u,d,f,g,x,m){let p=s[e];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},s[e]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=x,p.group=m),e++,p}function o(u,d,f,g,x,m){let p=a(u,d,f,g,x,m);f.transmission>0?n.push(p):f.transparent===!0?i.push(p):t.push(p)}function l(u,d,f,g,x,m){let p=a(u,d,f,g,x,m);f.transmission>0?n.unshift(p):f.transparent===!0?i.unshift(p):t.unshift(p)}function c(u,d){t.length>1&&t.sort(u||Dy),n.length>1&&n.sort(d||Sd),i.length>1&&i.sort(d||Sd)}function h(){for(let u=e,d=s.length;u<d;u++){let f=s[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:o,unshift:l,finish:h,sort:c}}function Ny(){let s=new WeakMap;function e(n,i){let r=s.get(n),a;return r===void 0?(a=new wd,s.set(n,[a])):i>=r.length?(a=new wd,r.push(a)):a=r[i],a}function t(){s=new WeakMap}return{get:e,dispose:t}}function Uy(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new P,color:new oe};break;case"SpotLight":t={position:new P,direction:new P,color:new oe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new P,color:new oe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new P,skyColor:new oe,groundColor:new oe};break;case"RectAreaLight":t={color:new oe,position:new P,halfWidth:new P,halfHeight:new P};break}return s[e.id]=t,t}}}function ky(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var Fy=0;function Oy(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function By(s){let e=new Uy,t=ky(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new P);let i=new P,r=new Le,a=new Le;function o(c){let h=0,u=0,d=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let f=0,g=0,x=0,m=0,p=0,v=0,_=0,y=0,R=0,T=0,E=0;c.sort(Oy);for(let S=0,M=c.length;S<M;S++){let I=c[S],z=I.color,F=I.intensity,V=I.distance,Z=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=z.r*F,u+=z.g*F,d+=z.b*F;else if(I.isLightProbe){for(let H=0;H<9;H++)n.probe[H].addScaledVector(I.sh.coefficients[H],F);E++}else if(I.isDirectionalLight){let H=e.get(I);if(H.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let ee=I.shadow,q=t.get(I);q.shadowIntensity=ee.intensity,q.shadowBias=ee.bias,q.shadowNormalBias=ee.normalBias,q.shadowRadius=ee.radius,q.shadowMapSize=ee.mapSize,n.directionalShadow[f]=q,n.directionalShadowMap[f]=Z,n.directionalShadowMatrix[f]=I.shadow.matrix,v++}n.directional[f]=H,f++}else if(I.isSpotLight){let H=e.get(I);H.position.setFromMatrixPosition(I.matrixWorld),H.color.copy(z).multiplyScalar(F),H.distance=V,H.coneCos=Math.cos(I.angle),H.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),H.decay=I.decay,n.spot[x]=H;let ee=I.shadow;if(I.map&&(n.spotLightMap[R]=I.map,R++,ee.updateMatrices(I),I.castShadow&&T++),n.spotLightMatrix[x]=ee.matrix,I.castShadow){let q=t.get(I);q.shadowIntensity=ee.intensity,q.shadowBias=ee.bias,q.shadowNormalBias=ee.normalBias,q.shadowRadius=ee.radius,q.shadowMapSize=ee.mapSize,n.spotShadow[x]=q,n.spotShadowMap[x]=Z,y++}x++}else if(I.isRectAreaLight){let H=e.get(I);H.color.copy(z).multiplyScalar(F),H.halfWidth.set(I.width*.5,0,0),H.halfHeight.set(0,I.height*.5,0),n.rectArea[m]=H,m++}else if(I.isPointLight){let H=e.get(I);if(H.color.copy(I.color).multiplyScalar(I.intensity),H.distance=I.distance,H.decay=I.decay,I.castShadow){let ee=I.shadow,q=t.get(I);q.shadowIntensity=ee.intensity,q.shadowBias=ee.bias,q.shadowNormalBias=ee.normalBias,q.shadowRadius=ee.radius,q.shadowMapSize=ee.mapSize,q.shadowCameraNear=ee.camera.near,q.shadowCameraFar=ee.camera.far,n.pointShadow[g]=q,n.pointShadowMap[g]=Z,n.pointShadowMatrix[g]=I.shadow.matrix,_++}n.point[g]=H,g++}else if(I.isHemisphereLight){let H=e.get(I);H.skyColor.copy(I.color).multiplyScalar(F),H.groundColor.copy(I.groundColor).multiplyScalar(F),n.hemi[p]=H,p++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=he.LTC_FLOAT_1,n.rectAreaLTC2=he.LTC_FLOAT_2):(n.rectAreaLTC1=he.LTC_HALF_1,n.rectAreaLTC2=he.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let C=n.hash;(C.directionalLength!==f||C.pointLength!==g||C.spotLength!==x||C.rectAreaLength!==m||C.hemiLength!==p||C.numDirectionalShadows!==v||C.numPointShadows!==_||C.numSpotShadows!==y||C.numSpotMaps!==R||C.numLightProbes!==E)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=y+R-T,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=E,C.directionalLength=f,C.pointLength=g,C.spotLength=x,C.rectAreaLength=m,C.hemiLength=p,C.numDirectionalShadows=v,C.numPointShadows=_,C.numSpotShadows=y,C.numSpotMaps=R,C.numLightProbes=E,n.version=Fy++)}function l(c,h){let u=0,d=0,f=0,g=0,x=0,m=h.matrixWorldInverse;for(let p=0,v=c.length;p<v;p++){let _=c[p];if(_.isDirectionalLight){let y=n.directional[u];y.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(m),u++}else if(_.isSpotLight){let y=n.spot[f];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(m),f++}else if(_.isRectAreaLight){let y=n.rectArea[g];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(m),a.identity(),r.copy(_.matrixWorld),r.premultiply(m),a.extractRotation(r),y.halfWidth.set(_.width*.5,0,0),y.halfHeight.set(0,_.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),g++}else if(_.isPointLight){let y=n.point[d];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(m),d++}else if(_.isHemisphereLight){let y=n.hemi[x];y.direction.setFromMatrixPosition(_.matrixWorld),y.direction.transformDirection(m),x++}}}return{setup:o,setupView:l,state:n}}function Td(s){let e=new By(s),t=[],n=[];function i(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function zy(s){let e=new WeakMap;function t(i,r=0){let a=e.get(i),o;return a===void 0?(o=new Td(s),e.set(i,[o])):r>=a.length?(o=new Td(s),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var Oc=class extends Xt{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Dp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Bc=class extends Xt{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},Hy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Vy=`uniform sampler2D shadow_pass;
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
}`;function Gy(s,e,t){let n=new jr,i=new xe,r=new xe,a=new et,o=new Oc({depthPacking:Np}),l=new Bc,c={},h=t.maxTextureSize,u={[Mn]:Lt,[Lt]:Mn,[tn]:tn},d=new Tt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new xe},radius:{value:4}},vertexShader:Hy,fragmentShader:Vy}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new gt;g.setAttribute("position",new st(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Me(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Yd;let p=this.type;this.render=function(T,E,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;let S=s.getRenderTarget(),M=s.getActiveCubeFace(),I=s.getActiveMipmapLevel(),z=s.state;z.setBlending(Hn),z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let F=p!==ii&&this.type===ii,V=p===ii&&this.type!==ii;for(let Z=0,H=T.length;Z<H;Z++){let ee=T[Z],q=ee.shadow;if(q===void 0){console.warn("THREE.WebGLShadowMap:",ee,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;i.copy(q.mapSize);let le=q.getFrameExtents();if(i.multiply(le),r.copy(q.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/le.x),i.x=r.x*le.x,q.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/le.y),i.y=r.y*le.y,q.mapSize.y=r.y)),q.map===null||F===!0||V===!0){let J=this.type!==ii?{minFilter:Wt,magFilter:Wt}:{};q.map!==null&&q.map.dispose(),q.map=new Bt(i.x,i.y,J),q.map.texture.name=ee.name+".shadowMap",q.camera.updateProjectionMatrix()}s.setRenderTarget(q.map),s.clear();let ce=q.getViewportCount();for(let J=0;J<ce;J++){let $=q.getViewport(J);a.set(r.x*$.x,r.y*$.y,r.x*$.z,r.y*$.w),z.viewport(a),q.updateMatrices(ee,J),n=q.getFrustum(),y(E,C,q.camera,ee,this.type)}q.isPointLightShadow!==!0&&this.type===ii&&v(q,C),q.needsUpdate=!1}p=this.type,m.needsUpdate=!1,s.setRenderTarget(S,M,I)};function v(T,E){let C=e.update(x);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Bt(i.x,i.y)),d.uniforms.shadow_pass.value=T.map.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,s.setRenderTarget(T.mapPass),s.clear(),s.renderBufferDirect(E,null,C,d,x,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,s.setRenderTarget(T.map),s.clear(),s.renderBufferDirect(E,null,C,f,x,null)}function _(T,E,C,S){let M=null,I=C.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(I!==void 0)M=I;else if(M=C.isPointLight===!0?l:o,s.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){let z=M.uuid,F=E.uuid,V=c[z];V===void 0&&(V={},c[z]=V);let Z=V[F];Z===void 0&&(Z=M.clone(),V[F]=Z,E.addEventListener("dispose",R)),M=Z}if(M.visible=E.visible,M.wireframe=E.wireframe,S===ii?M.side=E.shadowSide!==null?E.shadowSide:E.side:M.side=E.shadowSide!==null?E.shadowSide:u[E.side],M.alphaMap=E.alphaMap,M.alphaTest=E.alphaTest,M.map=E.map,M.clipShadows=E.clipShadows,M.clippingPlanes=E.clippingPlanes,M.clipIntersection=E.clipIntersection,M.displacementMap=E.displacementMap,M.displacementScale=E.displacementScale,M.displacementBias=E.displacementBias,M.wireframeLinewidth=E.wireframeLinewidth,M.linewidth=E.linewidth,C.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let z=s.properties.get(M);z.light=C}return M}function y(T,E,C,S,M){if(T.visible===!1)return;if(T.layers.test(E.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&M===ii)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,T.matrixWorld);let F=e.update(T),V=T.material;if(Array.isArray(V)){let Z=F.groups;for(let H=0,ee=Z.length;H<ee;H++){let q=Z[H],le=V[q.materialIndex];if(le&&le.visible){let ce=_(T,le,S,M);T.onBeforeShadow(s,T,E,C,F,ce,q),s.renderBufferDirect(C,null,F,ce,T,q),T.onAfterShadow(s,T,E,C,F,ce,q)}}}else if(V.visible){let Z=_(T,V,S,M);T.onBeforeShadow(s,T,E,C,F,Z,null),s.renderBufferDirect(C,null,F,Z,T,null),T.onAfterShadow(s,T,E,C,F,Z,null)}}let z=T.children;for(let F=0,V=z.length;F<V;F++)y(z[F],E,C,S,M)}function R(T){T.target.removeEventListener("dispose",R);for(let C in c){let S=c[C],M=T.target.uuid;M in S&&(S[M].dispose(),delete S[M])}}}var Wy={[Xl]:ql,[$l]:Kl,[Yl]:Jl,[Ys]:Zl,[ql]:Xl,[Kl]:$l,[Jl]:Yl,[Zl]:Ys};function Xy(s,e){function t(){let L=!1,de=new et,Y=null,Q=new et(0,0,0,0);return{setMask:function(ge){Y!==ge&&!L&&(s.colorMask(ge,ge,ge,ge),Y=ge)},setLocked:function(ge){L=ge},setClear:function(ge,pe,Be,vt,Ht){Ht===!0&&(ge*=vt,pe*=vt,Be*=vt),de.set(ge,pe,Be,vt),Q.equals(de)===!1&&(s.clearColor(ge,pe,Be,vt),Q.copy(de))},reset:function(){L=!1,Y=null,Q.set(-1,0,0,0)}}}function n(){let L=!1,de=!1,Y=null,Q=null,ge=null;return{setReversed:function(pe){if(de!==pe){let Be=e.get("EXT_clip_control");de?Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.ZERO_TO_ONE_EXT):Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.NEGATIVE_ONE_TO_ONE_EXT);let vt=ge;ge=null,this.setClear(vt)}de=pe},getReversed:function(){return de},setTest:function(pe){pe?ne(s.DEPTH_TEST):ue(s.DEPTH_TEST)},setMask:function(pe){Y!==pe&&!L&&(s.depthMask(pe),Y=pe)},setFunc:function(pe){if(de&&(pe=Wy[pe]),Q!==pe){switch(pe){case Xl:s.depthFunc(s.NEVER);break;case ql:s.depthFunc(s.ALWAYS);break;case $l:s.depthFunc(s.LESS);break;case Ys:s.depthFunc(s.LEQUAL);break;case Yl:s.depthFunc(s.EQUAL);break;case Zl:s.depthFunc(s.GEQUAL);break;case Kl:s.depthFunc(s.GREATER);break;case Jl:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Q=pe}},setLocked:function(pe){L=pe},setClear:function(pe){ge!==pe&&(de&&(pe=1-pe),s.clearDepth(pe),ge=pe)},reset:function(){L=!1,Y=null,Q=null,ge=null,de=!1}}}function i(){let L=!1,de=null,Y=null,Q=null,ge=null,pe=null,Be=null,vt=null,Ht=null;return{setTest:function(rt){L||(rt?ne(s.STENCIL_TEST):ue(s.STENCIL_TEST))},setMask:function(rt){de!==rt&&!L&&(s.stencilMask(rt),de=rt)},setFunc:function(rt,An,Zn){(Y!==rt||Q!==An||ge!==Zn)&&(s.stencilFunc(rt,An,Zn),Y=rt,Q=An,ge=Zn)},setOp:function(rt,An,Zn){(pe!==rt||Be!==An||vt!==Zn)&&(s.stencilOp(rt,An,Zn),pe=rt,Be=An,vt=Zn)},setLocked:function(rt){L=rt},setClear:function(rt){Ht!==rt&&(s.clearStencil(rt),Ht=rt)},reset:function(){L=!1,de=null,Y=null,Q=null,ge=null,pe=null,Be=null,vt=null,Ht=null}}}let r=new t,a=new n,o=new i,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,f=[],g=null,x=!1,m=null,p=null,v=null,_=null,y=null,R=null,T=null,E=new oe(0,0,0),C=0,S=!1,M=null,I=null,z=null,F=null,V=null,Z=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,ee=0,q=s.getParameter(s.VERSION);q.indexOf("WebGL")!==-1?(ee=parseFloat(/^WebGL (\d)/.exec(q)[1]),H=ee>=1):q.indexOf("OpenGL ES")!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),H=ee>=2);let le=null,ce={},J=s.getParameter(s.SCISSOR_BOX),$=s.getParameter(s.VIEWPORT),W=new et().fromArray(J),k=new et().fromArray($);function O(L,de,Y,Q){let ge=new Uint8Array(4),pe=s.createTexture();s.bindTexture(L,pe),s.texParameteri(L,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(L,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Be=0;Be<Y;Be++)L===s.TEXTURE_3D||L===s.TEXTURE_2D_ARRAY?s.texImage3D(de,0,s.RGBA,1,1,Q,0,s.RGBA,s.UNSIGNED_BYTE,ge):s.texImage2D(de+Be,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ge);return pe}let ae={};ae[s.TEXTURE_2D]=O(s.TEXTURE_2D,s.TEXTURE_2D,1),ae[s.TEXTURE_CUBE_MAP]=O(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),ae[s.TEXTURE_2D_ARRAY]=O(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),ae[s.TEXTURE_3D]=O(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ne(s.DEPTH_TEST),a.setFunc(Ys),Ye(!1),Ze(Au),ne(s.CULL_FACE),U(Hn);function ne(L){h[L]!==!0&&(s.enable(L),h[L]=!0)}function ue(L){h[L]!==!1&&(s.disable(L),h[L]=!1)}function be(L,de){return u[L]!==de?(s.bindFramebuffer(L,de),u[L]=de,L===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=de),L===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=de),!0):!1}function ke(L,de){let Y=f,Q=!1;if(L){Y=d.get(de),Y===void 0&&(Y=[],d.set(de,Y));let ge=L.textures;if(Y.length!==ge.length||Y[0]!==s.COLOR_ATTACHMENT0){for(let pe=0,Be=ge.length;pe<Be;pe++)Y[pe]=s.COLOR_ATTACHMENT0+pe;Y.length=ge.length,Q=!0}}else Y[0]!==s.BACK&&(Y[0]=s.BACK,Q=!0);Q&&s.drawBuffers(Y)}function yt(L){return g!==L?(s.useProgram(L),g=L,!0):!1}let Je={[os]:s.FUNC_ADD,[up]:s.FUNC_SUBTRACT,[dp]:s.FUNC_REVERSE_SUBTRACT};Je[fp]=s.MIN,Je[pp]=s.MAX;let St={[mp]:s.ZERO,[gp]:s.ONE,[xp]:s.SRC_COLOR,[Gl]:s.SRC_ALPHA,[Sp]:s.SRC_ALPHA_SATURATE,[Mp]:s.DST_COLOR,[_p]:s.DST_ALPHA,[yp]:s.ONE_MINUS_SRC_COLOR,[Wl]:s.ONE_MINUS_SRC_ALPHA,[bp]:s.ONE_MINUS_DST_COLOR,[vp]:s.ONE_MINUS_DST_ALPHA,[wp]:s.CONSTANT_COLOR,[Tp]:s.ONE_MINUS_CONSTANT_COLOR,[Ep]:s.CONSTANT_ALPHA,[Ap]:s.ONE_MINUS_CONSTANT_ALPHA};function U(L,de,Y,Q,ge,pe,Be,vt,Ht,rt){if(L===Hn){x===!0&&(ue(s.BLEND),x=!1);return}if(x===!1&&(ne(s.BLEND),x=!0),L!==hp){if(L!==m||rt!==S){if((p!==os||y!==os)&&(s.blendEquation(s.FUNC_ADD),p=os,y=os),rt)switch(L){case Li:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case bn:s.blendFunc(s.ONE,s.ONE);break;case Ru:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Cu:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}else switch(L){case Li:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case bn:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Ru:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Cu:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}v=null,_=null,R=null,T=null,E.set(0,0,0),C=0,m=L,S=rt}return}ge=ge||de,pe=pe||Y,Be=Be||Q,(de!==p||ge!==y)&&(s.blendEquationSeparate(Je[de],Je[ge]),p=de,y=ge),(Y!==v||Q!==_||pe!==R||Be!==T)&&(s.blendFuncSeparate(St[Y],St[Q],St[pe],St[Be]),v=Y,_=Q,R=pe,T=Be),(vt.equals(E)===!1||Ht!==C)&&(s.blendColor(vt.r,vt.g,vt.b,Ht),E.copy(vt),C=Ht),m=L,S=!1}function xn(L,de){L.side===tn?ue(s.CULL_FACE):ne(s.CULL_FACE);let Y=L.side===Lt;de&&(Y=!Y),Ye(Y),L.blending===Li&&L.transparent===!1?U(Hn):U(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),r.setMask(L.colorWrite);let Q=L.stencilWrite;o.setTest(Q),Q&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),ft(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?ne(s.SAMPLE_ALPHA_TO_COVERAGE):ue(s.SAMPLE_ALPHA_TO_COVERAGE)}function Ye(L){M!==L&&(L?s.frontFace(s.CW):s.frontFace(s.CCW),M=L)}function Ze(L){L!==op?(ne(s.CULL_FACE),L!==I&&(L===Au?s.cullFace(s.BACK):L===lp?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):ue(s.CULL_FACE),I=L}function Ie(L){L!==z&&(H&&s.lineWidth(L),z=L)}function ft(L,de,Y){L?(ne(s.POLYGON_OFFSET_FILL),(F!==de||V!==Y)&&(s.polygonOffset(de,Y),F=de,V=Y)):ue(s.POLYGON_OFFSET_FILL)}function Ce(L){L?ne(s.SCISSOR_TEST):ue(s.SCISSOR_TEST)}function A(L){L===void 0&&(L=s.TEXTURE0+Z-1),le!==L&&(s.activeTexture(L),le=L)}function b(L,de,Y){Y===void 0&&(le===null?Y=s.TEXTURE0+Z-1:Y=le);let Q=ce[Y];Q===void 0&&(Q={type:void 0,texture:void 0},ce[Y]=Q),(Q.type!==L||Q.texture!==de)&&(le!==Y&&(s.activeTexture(Y),le=Y),s.bindTexture(L,de||ae[L]),Q.type=L,Q.texture=de)}function B(){let L=ce[le];L!==void 0&&L.type!==void 0&&(s.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function j(){try{s.compressedTexImage2D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function te(){try{s.compressedTexImage3D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function K(){try{s.texSubImage2D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Ae(){try{s.texSubImage3D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function fe(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ye(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function je(){try{s.texStorage2D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ie(){try{s.texStorage3D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function _e(){try{s.texImage2D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Pe(){try{s.texImage3D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function De(L){W.equals(L)===!1&&(s.scissor(L.x,L.y,L.z,L.w),W.copy(L))}function ve(L){k.equals(L)===!1&&(s.viewport(L.x,L.y,L.z,L.w),k.copy(L))}function Ke(L,de){let Y=c.get(de);Y===void 0&&(Y=new WeakMap,c.set(de,Y));let Q=Y.get(L);Q===void 0&&(Q=s.getUniformBlockIndex(de,L.name),Y.set(L,Q))}function Ve(L,de){let Q=c.get(de).get(L);l.get(de)!==Q&&(s.uniformBlockBinding(de,Q,L.__bindingPointIndex),l.set(de,Q))}function ct(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},le=null,ce={},u={},d=new WeakMap,f=[],g=null,x=!1,m=null,p=null,v=null,_=null,y=null,R=null,T=null,E=new oe(0,0,0),C=0,S=!1,M=null,I=null,z=null,F=null,V=null,W.set(0,0,s.canvas.width,s.canvas.height),k.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ne,disable:ue,bindFramebuffer:be,drawBuffers:ke,useProgram:yt,setBlending:U,setMaterial:xn,setFlipSided:Ye,setCullFace:Ze,setLineWidth:Ie,setPolygonOffset:ft,setScissorTest:Ce,activeTexture:A,bindTexture:b,unbindTexture:B,compressedTexImage2D:j,compressedTexImage3D:te,texImage2D:_e,texImage3D:Pe,updateUBOMapping:Ke,uniformBlockBinding:Ve,texStorage2D:je,texStorage3D:ie,texSubImage2D:K,texSubImage3D:Ae,compressedTexSubImage2D:fe,compressedTexSubImage3D:ye,scissor:De,viewport:ve,reset:ct}}function Ed(s,e,t,n){let i=qy(n);switch(t){case Qd:return s*e;case tf:return s*e;case nf:return s*e*2;case uh:return s*e/i.components*i.byteLength;case dh:return s*e/i.components*i.byteLength;case sf:return s*e*2/i.components*i.byteLength;case fh:return s*e*2/i.components*i.byteLength;case ef:return s*e*3/i.components*i.byteLength;case vn:return s*e*4/i.components*i.byteLength;case ph:return s*e*4/i.components*i.byteLength;case Za:case Ka:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Ja:case ja:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case tc:case ic:return Math.max(s,16)*Math.max(e,8)/4;case ec:case nc:return Math.max(s,8)*Math.max(e,8)/2;case sc:case rc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case ac:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case oc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case lc:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case cc:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case hc:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case uc:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case dc:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case fc:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case pc:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case mc:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case gc:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case xc:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case yc:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case _c:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case vc:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Qa:case Mc:case bc:return Math.ceil(s/4)*Math.ceil(e/4)*16;case rf:case Sc:return Math.ceil(s/4)*Math.ceil(e/4)*8;case wc:case Tc:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function qy(s){switch(s){case li:case Kd:return{byteLength:1,components:1};case Kr:case Jd:case pn:return{byteLength:2,components:1};case ch:case hh:return{byteLength:2,components:4};case cs:case lh:case Dn:return{byteLength:4,components:1};case jd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function $y(s,e,t,n,i,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new xe,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,b){return f?new OffscreenCanvas(A,b):Jr("canvas")}function x(A,b,B){let j=1,te=Ce(A);if((te.width>B||te.height>B)&&(j=B/Math.max(te.width,te.height)),j<1)if(typeof HTMLImageElement!="undefined"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&A instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&A instanceof ImageBitmap||typeof VideoFrame!="undefined"&&A instanceof VideoFrame){let K=Math.floor(j*te.width),Ae=Math.floor(j*te.height);u===void 0&&(u=g(K,Ae));let fe=b?g(K,Ae):u;return fe.width=K,fe.height=Ae,fe.getContext("2d").drawImage(A,0,0,K,Ae),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+K+"x"+Ae+")."),fe}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+")."),A;return A}function m(A){return A.generateMipmaps}function p(A){s.generateMipmap(A)}function v(A){return A.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?s.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function _(A,b,B,j,te=!1){if(A!==null){if(s[A]!==void 0)return s[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let K=b;if(b===s.RED&&(B===s.FLOAT&&(K=s.R32F),B===s.HALF_FLOAT&&(K=s.R16F),B===s.UNSIGNED_BYTE&&(K=s.R8)),b===s.RED_INTEGER&&(B===s.UNSIGNED_BYTE&&(K=s.R8UI),B===s.UNSIGNED_SHORT&&(K=s.R16UI),B===s.UNSIGNED_INT&&(K=s.R32UI),B===s.BYTE&&(K=s.R8I),B===s.SHORT&&(K=s.R16I),B===s.INT&&(K=s.R32I)),b===s.RG&&(B===s.FLOAT&&(K=s.RG32F),B===s.HALF_FLOAT&&(K=s.RG16F),B===s.UNSIGNED_BYTE&&(K=s.RG8)),b===s.RG_INTEGER&&(B===s.UNSIGNED_BYTE&&(K=s.RG8UI),B===s.UNSIGNED_SHORT&&(K=s.RG16UI),B===s.UNSIGNED_INT&&(K=s.RG32UI),B===s.BYTE&&(K=s.RG8I),B===s.SHORT&&(K=s.RG16I),B===s.INT&&(K=s.RG32I)),b===s.RGB_INTEGER&&(B===s.UNSIGNED_BYTE&&(K=s.RGB8UI),B===s.UNSIGNED_SHORT&&(K=s.RGB16UI),B===s.UNSIGNED_INT&&(K=s.RGB32UI),B===s.BYTE&&(K=s.RGB8I),B===s.SHORT&&(K=s.RGB16I),B===s.INT&&(K=s.RGB32I)),b===s.RGBA_INTEGER&&(B===s.UNSIGNED_BYTE&&(K=s.RGBA8UI),B===s.UNSIGNED_SHORT&&(K=s.RGBA16UI),B===s.UNSIGNED_INT&&(K=s.RGBA32UI),B===s.BYTE&&(K=s.RGBA8I),B===s.SHORT&&(K=s.RGBA16I),B===s.INT&&(K=s.RGBA32I)),b===s.RGB&&B===s.UNSIGNED_INT_5_9_9_9_REV&&(K=s.RGB9_E5),b===s.RGBA){let Ae=te?Io:We.getTransfer(j);B===s.FLOAT&&(K=s.RGBA32F),B===s.HALF_FLOAT&&(K=s.RGBA16F),B===s.UNSIGNED_BYTE&&(K=Ae===it?s.SRGB8_ALPHA8:s.RGBA8),B===s.UNSIGNED_SHORT_4_4_4_4&&(K=s.RGBA4),B===s.UNSIGNED_SHORT_5_5_5_1&&(K=s.RGB5_A1)}return(K===s.R16F||K===s.R32F||K===s.RG16F||K===s.RG32F||K===s.RGBA16F||K===s.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function y(A,b){let B;return A?b===null||b===cs||b===Js?B=s.DEPTH24_STENCIL8:b===Dn?B=s.DEPTH32F_STENCIL8:b===Kr&&(B=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===cs||b===Js?B=s.DEPTH_COMPONENT24:b===Dn?B=s.DEPTH_COMPONENT32F:b===Kr&&(B=s.DEPTH_COMPONENT16),B}function R(A,b){return m(A)===!0||A.isFramebufferTexture&&A.minFilter!==Wt&&A.minFilter!==nn?Math.log2(Math.max(b.width,b.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?b.mipmaps.length:1}function T(A){let b=A.target;b.removeEventListener("dispose",T),C(b),b.isVideoTexture&&h.delete(b)}function E(A){let b=A.target;b.removeEventListener("dispose",E),M(b)}function C(A){let b=n.get(A);if(b.__webglInit===void 0)return;let B=A.source,j=d.get(B);if(j){let te=j[b.__cacheKey];te.usedTimes--,te.usedTimes===0&&S(A),Object.keys(j).length===0&&d.delete(B)}n.remove(A)}function S(A){let b=n.get(A);s.deleteTexture(b.__webglTexture);let B=A.source,j=d.get(B);delete j[b.__cacheKey],a.memory.textures--}function M(A){let b=n.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),n.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(b.__webglFramebuffer[j]))for(let te=0;te<b.__webglFramebuffer[j].length;te++)s.deleteFramebuffer(b.__webglFramebuffer[j][te]);else s.deleteFramebuffer(b.__webglFramebuffer[j]);b.__webglDepthbuffer&&s.deleteRenderbuffer(b.__webglDepthbuffer[j])}else{if(Array.isArray(b.__webglFramebuffer))for(let j=0;j<b.__webglFramebuffer.length;j++)s.deleteFramebuffer(b.__webglFramebuffer[j]);else s.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&s.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&s.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let j=0;j<b.__webglColorRenderbuffer.length;j++)b.__webglColorRenderbuffer[j]&&s.deleteRenderbuffer(b.__webglColorRenderbuffer[j]);b.__webglDepthRenderbuffer&&s.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let B=A.textures;for(let j=0,te=B.length;j<te;j++){let K=n.get(B[j]);K.__webglTexture&&(s.deleteTexture(K.__webglTexture),a.memory.textures--),n.remove(B[j])}n.remove(A)}let I=0;function z(){I=0}function F(){let A=I;return A>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+i.maxTextures),I+=1,A}function V(A){let b=[];return b.push(A.wrapS),b.push(A.wrapT),b.push(A.wrapR||0),b.push(A.magFilter),b.push(A.minFilter),b.push(A.anisotropy),b.push(A.internalFormat),b.push(A.format),b.push(A.type),b.push(A.generateMipmaps),b.push(A.premultiplyAlpha),b.push(A.flipY),b.push(A.unpackAlignment),b.push(A.colorSpace),b.join()}function Z(A,b){let B=n.get(A);if(A.isVideoTexture&&Ie(A),A.isRenderTargetTexture===!1&&A.version>0&&B.__version!==A.version){let j=A.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{k(B,A,b);return}}t.bindTexture(s.TEXTURE_2D,B.__webglTexture,s.TEXTURE0+b)}function H(A,b){let B=n.get(A);if(A.version>0&&B.__version!==A.version){k(B,A,b);return}t.bindTexture(s.TEXTURE_2D_ARRAY,B.__webglTexture,s.TEXTURE0+b)}function ee(A,b){let B=n.get(A);if(A.version>0&&B.__version!==A.version){k(B,A,b);return}t.bindTexture(s.TEXTURE_3D,B.__webglTexture,s.TEXTURE0+b)}function q(A,b){let B=n.get(A);if(A.version>0&&B.__version!==A.version){O(B,A,b);return}t.bindTexture(s.TEXTURE_CUBE_MAP,B.__webglTexture,s.TEXTURE0+b)}let le={[Sn]:s.REPEAT,[ri]:s.CLAMP_TO_EDGE,[Zr]:s.MIRRORED_REPEAT},ce={[Wt]:s.NEAREST,[oh]:s.NEAREST_MIPMAP_NEAREST,[Gs]:s.NEAREST_MIPMAP_LINEAR,[nn]:s.LINEAR,[Xr]:s.LINEAR_MIPMAP_NEAREST,[zn]:s.LINEAR_MIPMAP_LINEAR},J={[kp]:s.NEVER,[Vp]:s.ALWAYS,[Fp]:s.LESS,[of]:s.LEQUAL,[Op]:s.EQUAL,[Hp]:s.GEQUAL,[Bp]:s.GREATER,[zp]:s.NOTEQUAL};function $(A,b){if(b.type===Dn&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===nn||b.magFilter===Xr||b.magFilter===Gs||b.magFilter===zn||b.minFilter===nn||b.minFilter===Xr||b.minFilter===Gs||b.minFilter===zn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(A,s.TEXTURE_WRAP_S,le[b.wrapS]),s.texParameteri(A,s.TEXTURE_WRAP_T,le[b.wrapT]),(A===s.TEXTURE_3D||A===s.TEXTURE_2D_ARRAY)&&s.texParameteri(A,s.TEXTURE_WRAP_R,le[b.wrapR]),s.texParameteri(A,s.TEXTURE_MAG_FILTER,ce[b.magFilter]),s.texParameteri(A,s.TEXTURE_MIN_FILTER,ce[b.minFilter]),b.compareFunction&&(s.texParameteri(A,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(A,s.TEXTURE_COMPARE_FUNC,J[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Wt||b.minFilter!==Gs&&b.minFilter!==zn||b.type===Dn&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let B=e.get("EXT_texture_filter_anisotropic");s.texParameterf(A,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,i.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function W(A,b){let B=!1;A.__webglInit===void 0&&(A.__webglInit=!0,b.addEventListener("dispose",T));let j=b.source,te=d.get(j);te===void 0&&(te={},d.set(j,te));let K=V(b);if(K!==A.__cacheKey){te[K]===void 0&&(te[K]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,B=!0),te[K].usedTimes++;let Ae=te[A.__cacheKey];Ae!==void 0&&(te[A.__cacheKey].usedTimes--,Ae.usedTimes===0&&S(b)),A.__cacheKey=K,A.__webglTexture=te[K].texture}return B}function k(A,b,B){let j=s.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(j=s.TEXTURE_2D_ARRAY),b.isData3DTexture&&(j=s.TEXTURE_3D);let te=W(A,b),K=b.source;t.bindTexture(j,A.__webglTexture,s.TEXTURE0+B);let Ae=n.get(K);if(K.version!==Ae.__version||te===!0){t.activeTexture(s.TEXTURE0+B);let fe=We.getPrimaries(We.workingColorSpace),ye=b.colorSpace===Ci?null:We.getPrimaries(b.colorSpace),je=b.colorSpace===Ci||fe===ye?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,je);let ie=x(b.image,!1,i.maxTextureSize);ie=ft(b,ie);let _e=r.convert(b.format,b.colorSpace),Pe=r.convert(b.type),De=_(b.internalFormat,_e,Pe,b.colorSpace,b.isVideoTexture);$(j,b);let ve,Ke=b.mipmaps,Ve=b.isVideoTexture!==!0,ct=Ae.__version===void 0||te===!0,L=K.dataReady,de=R(b,ie);if(b.isDepthTexture)De=y(b.format===js,b.type),ct&&(Ve?t.texStorage2D(s.TEXTURE_2D,1,De,ie.width,ie.height):t.texImage2D(s.TEXTURE_2D,0,De,ie.width,ie.height,0,_e,Pe,null));else if(b.isDataTexture)if(Ke.length>0){Ve&&ct&&t.texStorage2D(s.TEXTURE_2D,de,De,Ke[0].width,Ke[0].height);for(let Y=0,Q=Ke.length;Y<Q;Y++)ve=Ke[Y],Ve?L&&t.texSubImage2D(s.TEXTURE_2D,Y,0,0,ve.width,ve.height,_e,Pe,ve.data):t.texImage2D(s.TEXTURE_2D,Y,De,ve.width,ve.height,0,_e,Pe,ve.data);b.generateMipmaps=!1}else Ve?(ct&&t.texStorage2D(s.TEXTURE_2D,de,De,ie.width,ie.height),L&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,ie.width,ie.height,_e,Pe,ie.data)):t.texImage2D(s.TEXTURE_2D,0,De,ie.width,ie.height,0,_e,Pe,ie.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Ve&&ct&&t.texStorage3D(s.TEXTURE_2D_ARRAY,de,De,Ke[0].width,Ke[0].height,ie.depth);for(let Y=0,Q=Ke.length;Y<Q;Y++)if(ve=Ke[Y],b.format!==vn)if(_e!==null)if(Ve){if(L)if(b.layerUpdates.size>0){let ge=Ed(ve.width,ve.height,b.format,b.type);for(let pe of b.layerUpdates){let Be=ve.data.subarray(pe*ge/ve.data.BYTES_PER_ELEMENT,(pe+1)*ge/ve.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Y,0,0,pe,ve.width,ve.height,1,_e,Be)}b.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Y,0,0,0,ve.width,ve.height,ie.depth,_e,ve.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,Y,De,ve.width,ve.height,ie.depth,0,ve.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ve?L&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,Y,0,0,0,ve.width,ve.height,ie.depth,_e,Pe,ve.data):t.texImage3D(s.TEXTURE_2D_ARRAY,Y,De,ve.width,ve.height,ie.depth,0,_e,Pe,ve.data)}else{Ve&&ct&&t.texStorage2D(s.TEXTURE_2D,de,De,Ke[0].width,Ke[0].height);for(let Y=0,Q=Ke.length;Y<Q;Y++)ve=Ke[Y],b.format!==vn?_e!==null?Ve?L&&t.compressedTexSubImage2D(s.TEXTURE_2D,Y,0,0,ve.width,ve.height,_e,ve.data):t.compressedTexImage2D(s.TEXTURE_2D,Y,De,ve.width,ve.height,0,ve.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ve?L&&t.texSubImage2D(s.TEXTURE_2D,Y,0,0,ve.width,ve.height,_e,Pe,ve.data):t.texImage2D(s.TEXTURE_2D,Y,De,ve.width,ve.height,0,_e,Pe,ve.data)}else if(b.isDataArrayTexture)if(Ve){if(ct&&t.texStorage3D(s.TEXTURE_2D_ARRAY,de,De,ie.width,ie.height,ie.depth),L)if(b.layerUpdates.size>0){let Y=Ed(ie.width,ie.height,b.format,b.type);for(let Q of b.layerUpdates){let ge=ie.data.subarray(Q*Y/ie.data.BYTES_PER_ELEMENT,(Q+1)*Y/ie.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Q,ie.width,ie.height,1,_e,Pe,ge)}b.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ie.width,ie.height,ie.depth,_e,Pe,ie.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,De,ie.width,ie.height,ie.depth,0,_e,Pe,ie.data);else if(b.isData3DTexture)Ve?(ct&&t.texStorage3D(s.TEXTURE_3D,de,De,ie.width,ie.height,ie.depth),L&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ie.width,ie.height,ie.depth,_e,Pe,ie.data)):t.texImage3D(s.TEXTURE_3D,0,De,ie.width,ie.height,ie.depth,0,_e,Pe,ie.data);else if(b.isFramebufferTexture){if(ct)if(Ve)t.texStorage2D(s.TEXTURE_2D,de,De,ie.width,ie.height);else{let Y=ie.width,Q=ie.height;for(let ge=0;ge<de;ge++)t.texImage2D(s.TEXTURE_2D,ge,De,Y,Q,0,_e,Pe,null),Y>>=1,Q>>=1}}else if(Ke.length>0){if(Ve&&ct){let Y=Ce(Ke[0]);t.texStorage2D(s.TEXTURE_2D,de,De,Y.width,Y.height)}for(let Y=0,Q=Ke.length;Y<Q;Y++)ve=Ke[Y],Ve?L&&t.texSubImage2D(s.TEXTURE_2D,Y,0,0,_e,Pe,ve):t.texImage2D(s.TEXTURE_2D,Y,De,_e,Pe,ve);b.generateMipmaps=!1}else if(Ve){if(ct){let Y=Ce(ie);t.texStorage2D(s.TEXTURE_2D,de,De,Y.width,Y.height)}L&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,_e,Pe,ie)}else t.texImage2D(s.TEXTURE_2D,0,De,_e,Pe,ie);m(b)&&p(j),Ae.__version=K.version,b.onUpdate&&b.onUpdate(b)}A.__version=b.version}function O(A,b,B){if(b.image.length!==6)return;let j=W(A,b),te=b.source;t.bindTexture(s.TEXTURE_CUBE_MAP,A.__webglTexture,s.TEXTURE0+B);let K=n.get(te);if(te.version!==K.__version||j===!0){t.activeTexture(s.TEXTURE0+B);let Ae=We.getPrimaries(We.workingColorSpace),fe=b.colorSpace===Ci?null:We.getPrimaries(b.colorSpace),ye=b.colorSpace===Ci||Ae===fe?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ye);let je=b.isCompressedTexture||b.image[0].isCompressedTexture,ie=b.image[0]&&b.image[0].isDataTexture,_e=[];for(let Q=0;Q<6;Q++)!je&&!ie?_e[Q]=x(b.image[Q],!0,i.maxCubemapSize):_e[Q]=ie?b.image[Q].image:b.image[Q],_e[Q]=ft(b,_e[Q]);let Pe=_e[0],De=r.convert(b.format,b.colorSpace),ve=r.convert(b.type),Ke=_(b.internalFormat,De,ve,b.colorSpace),Ve=b.isVideoTexture!==!0,ct=K.__version===void 0||j===!0,L=te.dataReady,de=R(b,Pe);$(s.TEXTURE_CUBE_MAP,b);let Y;if(je){Ve&&ct&&t.texStorage2D(s.TEXTURE_CUBE_MAP,de,Ke,Pe.width,Pe.height);for(let Q=0;Q<6;Q++){Y=_e[Q].mipmaps;for(let ge=0;ge<Y.length;ge++){let pe=Y[ge];b.format!==vn?De!==null?Ve?L&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ge,0,0,pe.width,pe.height,De,pe.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ge,Ke,pe.width,pe.height,0,pe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ve?L&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ge,0,0,pe.width,pe.height,De,ve,pe.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ge,Ke,pe.width,pe.height,0,De,ve,pe.data)}}}else{if(Y=b.mipmaps,Ve&&ct){Y.length>0&&de++;let Q=Ce(_e[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,de,Ke,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(ie){Ve?L&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,_e[Q].width,_e[Q].height,De,ve,_e[Q].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Ke,_e[Q].width,_e[Q].height,0,De,ve,_e[Q].data);for(let ge=0;ge<Y.length;ge++){let Be=Y[ge].image[Q].image;Ve?L&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ge+1,0,0,Be.width,Be.height,De,ve,Be.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ge+1,Ke,Be.width,Be.height,0,De,ve,Be.data)}}else{Ve?L&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,De,ve,_e[Q]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Ke,De,ve,_e[Q]);for(let ge=0;ge<Y.length;ge++){let pe=Y[ge];Ve?L&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ge+1,0,0,De,ve,pe.image[Q]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ge+1,Ke,De,ve,pe.image[Q])}}}m(b)&&p(s.TEXTURE_CUBE_MAP),K.__version=te.version,b.onUpdate&&b.onUpdate(b)}A.__version=b.version}function ae(A,b,B,j,te,K){let Ae=r.convert(B.format,B.colorSpace),fe=r.convert(B.type),ye=_(B.internalFormat,Ae,fe,B.colorSpace),je=n.get(b),ie=n.get(B);if(ie.__renderTarget=b,!je.__hasExternalTextures){let _e=Math.max(1,b.width>>K),Pe=Math.max(1,b.height>>K);te===s.TEXTURE_3D||te===s.TEXTURE_2D_ARRAY?t.texImage3D(te,K,ye,_e,Pe,b.depth,0,Ae,fe,null):t.texImage2D(te,K,ye,_e,Pe,0,Ae,fe,null)}t.bindFramebuffer(s.FRAMEBUFFER,A),Ze(b)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,j,te,ie.__webglTexture,0,Ye(b)):(te===s.TEXTURE_2D||te>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,j,te,ie.__webglTexture,K),t.bindFramebuffer(s.FRAMEBUFFER,null)}function ne(A,b,B){if(s.bindRenderbuffer(s.RENDERBUFFER,A),b.depthBuffer){let j=b.depthTexture,te=j&&j.isDepthTexture?j.type:null,K=y(b.stencilBuffer,te),Ae=b.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,fe=Ye(b);Ze(b)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,fe,K,b.width,b.height):B?s.renderbufferStorageMultisample(s.RENDERBUFFER,fe,K,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,K,b.width,b.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Ae,s.RENDERBUFFER,A)}else{let j=b.textures;for(let te=0;te<j.length;te++){let K=j[te],Ae=r.convert(K.format,K.colorSpace),fe=r.convert(K.type),ye=_(K.internalFormat,Ae,fe,K.colorSpace),je=Ye(b);B&&Ze(b)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,je,ye,b.width,b.height):Ze(b)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,je,ye,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,ye,b.width,b.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function ue(A,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,A),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let j=n.get(b.depthTexture);j.__renderTarget=b,(!j.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),Z(b.depthTexture,0);let te=j.__webglTexture,K=Ye(b);if(b.depthTexture.format===Xs)Ze(b)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,te,0,K):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,te,0);else if(b.depthTexture.format===js)Ze(b)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,te,0,K):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,te,0);else throw new Error("Unknown depthTexture format")}function be(A){let b=n.get(A),B=A.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==A.depthTexture){let j=A.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),j){let te=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,j.removeEventListener("dispose",te)};j.addEventListener("dispose",te),b.__depthDisposeCallback=te}b.__boundDepthTexture=j}if(A.depthTexture&&!b.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");ue(b.__webglFramebuffer,A)}else if(B){b.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(t.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer[j]),b.__webglDepthbuffer[j]===void 0)b.__webglDepthbuffer[j]=s.createRenderbuffer(),ne(b.__webglDepthbuffer[j],A,!1);else{let te=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,K=b.__webglDepthbuffer[j];s.bindRenderbuffer(s.RENDERBUFFER,K),s.framebufferRenderbuffer(s.FRAMEBUFFER,te,s.RENDERBUFFER,K)}}else if(t.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=s.createRenderbuffer(),ne(b.__webglDepthbuffer,A,!1);else{let j=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,te=b.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,te),s.framebufferRenderbuffer(s.FRAMEBUFFER,j,s.RENDERBUFFER,te)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function ke(A,b,B){let j=n.get(A);b!==void 0&&ae(j.__webglFramebuffer,A,A.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),B!==void 0&&be(A)}function yt(A){let b=A.texture,B=n.get(A),j=n.get(b);A.addEventListener("dispose",E);let te=A.textures,K=A.isWebGLCubeRenderTarget===!0,Ae=te.length>1;if(Ae||(j.__webglTexture===void 0&&(j.__webglTexture=s.createTexture()),j.__version=b.version,a.memory.textures++),K){B.__webglFramebuffer=[];for(let fe=0;fe<6;fe++)if(b.mipmaps&&b.mipmaps.length>0){B.__webglFramebuffer[fe]=[];for(let ye=0;ye<b.mipmaps.length;ye++)B.__webglFramebuffer[fe][ye]=s.createFramebuffer()}else B.__webglFramebuffer[fe]=s.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){B.__webglFramebuffer=[];for(let fe=0;fe<b.mipmaps.length;fe++)B.__webglFramebuffer[fe]=s.createFramebuffer()}else B.__webglFramebuffer=s.createFramebuffer();if(Ae)for(let fe=0,ye=te.length;fe<ye;fe++){let je=n.get(te[fe]);je.__webglTexture===void 0&&(je.__webglTexture=s.createTexture(),a.memory.textures++)}if(A.samples>0&&Ze(A)===!1){B.__webglMultisampledFramebuffer=s.createFramebuffer(),B.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let fe=0;fe<te.length;fe++){let ye=te[fe];B.__webglColorRenderbuffer[fe]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,B.__webglColorRenderbuffer[fe]);let je=r.convert(ye.format,ye.colorSpace),ie=r.convert(ye.type),_e=_(ye.internalFormat,je,ie,ye.colorSpace,A.isXRRenderTarget===!0),Pe=Ye(A);s.renderbufferStorageMultisample(s.RENDERBUFFER,Pe,_e,A.width,A.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+fe,s.RENDERBUFFER,B.__webglColorRenderbuffer[fe])}s.bindRenderbuffer(s.RENDERBUFFER,null),A.depthBuffer&&(B.__webglDepthRenderbuffer=s.createRenderbuffer(),ne(B.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(K){t.bindTexture(s.TEXTURE_CUBE_MAP,j.__webglTexture),$(s.TEXTURE_CUBE_MAP,b);for(let fe=0;fe<6;fe++)if(b.mipmaps&&b.mipmaps.length>0)for(let ye=0;ye<b.mipmaps.length;ye++)ae(B.__webglFramebuffer[fe][ye],A,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,ye);else ae(B.__webglFramebuffer[fe],A,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0);m(b)&&p(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ae){for(let fe=0,ye=te.length;fe<ye;fe++){let je=te[fe],ie=n.get(je);t.bindTexture(s.TEXTURE_2D,ie.__webglTexture),$(s.TEXTURE_2D,je),ae(B.__webglFramebuffer,A,je,s.COLOR_ATTACHMENT0+fe,s.TEXTURE_2D,0),m(je)&&p(s.TEXTURE_2D)}t.unbindTexture()}else{let fe=s.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(fe=A.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(fe,j.__webglTexture),$(fe,b),b.mipmaps&&b.mipmaps.length>0)for(let ye=0;ye<b.mipmaps.length;ye++)ae(B.__webglFramebuffer[ye],A,b,s.COLOR_ATTACHMENT0,fe,ye);else ae(B.__webglFramebuffer,A,b,s.COLOR_ATTACHMENT0,fe,0);m(b)&&p(fe),t.unbindTexture()}A.depthBuffer&&be(A)}function Je(A){let b=A.textures;for(let B=0,j=b.length;B<j;B++){let te=b[B];if(m(te)){let K=v(A),Ae=n.get(te).__webglTexture;t.bindTexture(K,Ae),p(K),t.unbindTexture()}}}let St=[],U=[];function xn(A){if(A.samples>0){if(Ze(A)===!1){let b=A.textures,B=A.width,j=A.height,te=s.COLOR_BUFFER_BIT,K=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ae=n.get(A),fe=b.length>1;if(fe)for(let ye=0;ye<b.length;ye++)t.bindFramebuffer(s.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ye,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Ae.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ye,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer);for(let ye=0;ye<b.length;ye++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(te|=s.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(te|=s.STENCIL_BUFFER_BIT)),fe){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Ae.__webglColorRenderbuffer[ye]);let je=n.get(b[ye]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,je,0)}s.blitFramebuffer(0,0,B,j,0,0,B,j,te,s.NEAREST),l===!0&&(St.length=0,U.length=0,St.push(s.COLOR_ATTACHMENT0+ye),A.depthBuffer&&A.resolveDepthBuffer===!1&&(St.push(K),U.push(K),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,U)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,St))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),fe)for(let ye=0;ye<b.length;ye++){t.bindFramebuffer(s.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ye,s.RENDERBUFFER,Ae.__webglColorRenderbuffer[ye]);let je=n.get(b[ye]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Ae.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ye,s.TEXTURE_2D,je,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&l){let b=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[b])}}}function Ye(A){return Math.min(i.maxSamples,A.samples)}function Ze(A){let b=n.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Ie(A){let b=a.render.frame;h.get(A)!==b&&(h.set(A,b),A.update())}function ft(A,b){let B=A.colorSpace,j=A.format,te=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||B!==Yt&&B!==Ci&&(We.getTransfer(B)===it?(j!==vn||te!==li)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),b}function Ce(A){return typeof HTMLImageElement!="undefined"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame!="undefined"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=F,this.resetTextureUnits=z,this.setTexture2D=Z,this.setTexture2DArray=H,this.setTexture3D=ee,this.setTextureCube=q,this.rebindTextures=ke,this.setupRenderTarget=yt,this.updateRenderTargetMipmap=Je,this.updateMultisampleRenderTarget=xn,this.setupDepthRenderbuffer=be,this.setupFrameBufferTexture=ae,this.useMultisampledRTT=Ze}function Yy(s,e){function t(n,i=Ci){let r,a=We.getTransfer(i);if(n===li)return s.UNSIGNED_BYTE;if(n===ch)return s.UNSIGNED_SHORT_4_4_4_4;if(n===hh)return s.UNSIGNED_SHORT_5_5_5_1;if(n===jd)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Kd)return s.BYTE;if(n===Jd)return s.SHORT;if(n===Kr)return s.UNSIGNED_SHORT;if(n===lh)return s.INT;if(n===cs)return s.UNSIGNED_INT;if(n===Dn)return s.FLOAT;if(n===pn)return s.HALF_FLOAT;if(n===Qd)return s.ALPHA;if(n===ef)return s.RGB;if(n===vn)return s.RGBA;if(n===tf)return s.LUMINANCE;if(n===nf)return s.LUMINANCE_ALPHA;if(n===Xs)return s.DEPTH_COMPONENT;if(n===js)return s.DEPTH_STENCIL;if(n===uh)return s.RED;if(n===dh)return s.RED_INTEGER;if(n===sf)return s.RG;if(n===fh)return s.RG_INTEGER;if(n===ph)return s.RGBA_INTEGER;if(n===Za||n===Ka||n===Ja||n===ja)if(a===it)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Za)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ka)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ja)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ja)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Za)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ka)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ja)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ja)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ec||n===tc||n===nc||n===ic)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ec)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===tc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===nc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ic)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===sc||n===rc||n===ac)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===sc||n===rc)return a===it?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ac)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===oc||n===lc||n===cc||n===hc||n===uc||n===dc||n===fc||n===pc||n===mc||n===gc||n===xc||n===yc||n===_c||n===vc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===oc)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===lc)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===cc)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===hc)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===uc)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===dc)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===fc)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===pc)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===mc)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===gc)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===xc)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===yc)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===_c)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===vc)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Qa||n===Mc||n===bc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Qa)return a===it?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Mc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===bc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===rf||n===Sc||n===wc||n===Tc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Qa)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Sc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===wc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Tc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Js?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var zc=class extends wt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Pt=class extends xt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Zy={type:"move"},Yr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Pt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Pt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Pt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),p=this._getHandJoint(c,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Zy)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Pt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Ky=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Jy=`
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

}`,Hc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let i=new Ft,r=e.properties.get(i);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Tt({vertexShader:Ky,fragmentShader:Jy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Me(new dn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Vc=class extends Ni{constructor(e,t){super();let n=this,i=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null,x=new Hc,m=t.getContextAttributes(),p=null,v=null,_=[],y=[],R=new xe,T=null,E=new wt;E.viewport=new et;let C=new wt;C.viewport=new et;let S=[E,C],M=new zc,I=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(k){let O=_[k];return O===void 0&&(O=new Yr,_[k]=O),O.getTargetRaySpace()},this.getControllerGrip=function(k){let O=_[k];return O===void 0&&(O=new Yr,_[k]=O),O.getGripSpace()},this.getHand=function(k){let O=_[k];return O===void 0&&(O=new Yr,_[k]=O),O.getHandSpace()};function F(k){let O=y.indexOf(k.inputSource);if(O===-1)return;let ae=_[O];ae!==void 0&&(ae.update(k.inputSource,k.frame,c||a),ae.dispatchEvent({type:k.type,data:k.inputSource}))}function V(){i.removeEventListener("select",F),i.removeEventListener("selectstart",F),i.removeEventListener("selectend",F),i.removeEventListener("squeeze",F),i.removeEventListener("squeezestart",F),i.removeEventListener("squeezeend",F),i.removeEventListener("end",V),i.removeEventListener("inputsourceschange",Z);for(let k=0;k<_.length;k++){let O=y[k];O!==null&&(y[k]=null,_[k].disconnect(O))}I=null,z=null,x.reset(),e.setRenderTarget(p),f=null,d=null,u=null,i=null,v=null,W.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(k){r=k,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(k){o=k,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(k){c=k},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(k){if(i=k,i!==null){if(p=e.getRenderTarget(),i.addEventListener("select",F),i.addEventListener("selectstart",F),i.addEventListener("selectend",F),i.addEventListener("squeeze",F),i.addEventListener("squeezestart",F),i.addEventListener("squeezeend",F),i.addEventListener("end",V),i.addEventListener("inputsourceschange",Z),m.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(R),i.renderState.layers===void 0){let O={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,t,O),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new Bt(f.framebufferWidth,f.framebufferHeight,{format:vn,type:li,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let O=null,ae=null,ne=null;m.depth&&(ne=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,O=m.stencil?js:Xs,ae=m.stencil?Js:cs);let ue={colorFormat:t.RGBA8,depthFormat:ne,scaleFactor:r};u=new XRWebGLBinding(i,t),d=u.createProjectionLayer(ue),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),v=new Bt(d.textureWidth,d.textureHeight,{format:vn,type:li,depthTexture:new lo(d.textureWidth,d.textureHeight,ae,void 0,void 0,void 0,void 0,void 0,void 0,O),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),W.setContext(i),W.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function Z(k){for(let O=0;O<k.removed.length;O++){let ae=k.removed[O],ne=y.indexOf(ae);ne>=0&&(y[ne]=null,_[ne].disconnect(ae))}for(let O=0;O<k.added.length;O++){let ae=k.added[O],ne=y.indexOf(ae);if(ne===-1){for(let be=0;be<_.length;be++)if(be>=y.length){y.push(ae),ne=be;break}else if(y[be]===null){y[be]=ae,ne=be;break}if(ne===-1)break}let ue=_[ne];ue&&ue.connect(ae)}}let H=new P,ee=new P;function q(k,O,ae){H.setFromMatrixPosition(O.matrixWorld),ee.setFromMatrixPosition(ae.matrixWorld);let ne=H.distanceTo(ee),ue=O.projectionMatrix.elements,be=ae.projectionMatrix.elements,ke=ue[14]/(ue[10]-1),yt=ue[14]/(ue[10]+1),Je=(ue[9]+1)/ue[5],St=(ue[9]-1)/ue[5],U=(ue[8]-1)/ue[0],xn=(be[8]+1)/be[0],Ye=ke*U,Ze=ke*xn,Ie=ne/(-U+xn),ft=Ie*-U;if(O.matrixWorld.decompose(k.position,k.quaternion,k.scale),k.translateX(ft),k.translateZ(Ie),k.matrixWorld.compose(k.position,k.quaternion,k.scale),k.matrixWorldInverse.copy(k.matrixWorld).invert(),ue[10]===-1)k.projectionMatrix.copy(O.projectionMatrix),k.projectionMatrixInverse.copy(O.projectionMatrixInverse);else{let Ce=ke+Ie,A=yt+Ie,b=Ye-ft,B=Ze+(ne-ft),j=Je*yt/A*Ce,te=St*yt/A*Ce;k.projectionMatrix.makePerspective(b,B,j,te,Ce,A),k.projectionMatrixInverse.copy(k.projectionMatrix).invert()}}function le(k,O){O===null?k.matrixWorld.copy(k.matrix):k.matrixWorld.multiplyMatrices(O.matrixWorld,k.matrix),k.matrixWorldInverse.copy(k.matrixWorld).invert()}this.updateCamera=function(k){if(i===null)return;let O=k.near,ae=k.far;x.texture!==null&&(x.depthNear>0&&(O=x.depthNear),x.depthFar>0&&(ae=x.depthFar)),M.near=C.near=E.near=O,M.far=C.far=E.far=ae,(I!==M.near||z!==M.far)&&(i.updateRenderState({depthNear:M.near,depthFar:M.far}),I=M.near,z=M.far),E.layers.mask=k.layers.mask|2,C.layers.mask=k.layers.mask|4,M.layers.mask=E.layers.mask|C.layers.mask;let ne=k.parent,ue=M.cameras;le(M,ne);for(let be=0;be<ue.length;be++)le(ue[be],ne);ue.length===2?q(M,E,C):M.projectionMatrix.copy(E.projectionMatrix),ce(k,M,ne)};function ce(k,O,ae){ae===null?k.matrix.copy(O.matrixWorld):(k.matrix.copy(ae.matrixWorld),k.matrix.invert(),k.matrix.multiply(O.matrixWorld)),k.matrix.decompose(k.position,k.quaternion,k.scale),k.updateMatrixWorld(!0),k.projectionMatrix.copy(O.projectionMatrix),k.projectionMatrixInverse.copy(O.projectionMatrixInverse),k.isPerspectiveCamera&&(k.fov=tr*2*Math.atan(1/k.projectionMatrix.elements[5]),k.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(k){l=k,d!==null&&(d.fixedFoveation=k),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=k)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(M)};let J=null;function $(k,O){if(h=O.getViewerPose(c||a),g=O,h!==null){let ae=h.views;f!==null&&(e.setRenderTargetFramebuffer(v,f.framebuffer),e.setRenderTarget(v));let ne=!1;ae.length!==M.cameras.length&&(M.cameras.length=0,ne=!0);for(let be=0;be<ae.length;be++){let ke=ae[be],yt=null;if(f!==null)yt=f.getViewport(ke);else{let St=u.getViewSubImage(d,ke);yt=St.viewport,be===0&&(e.setRenderTargetTextures(v,St.colorTexture,d.ignoreDepthValues?void 0:St.depthStencilTexture),e.setRenderTarget(v))}let Je=S[be];Je===void 0&&(Je=new wt,Je.layers.enable(be),Je.viewport=new et,S[be]=Je),Je.matrix.fromArray(ke.transform.matrix),Je.matrix.decompose(Je.position,Je.quaternion,Je.scale),Je.projectionMatrix.fromArray(ke.projectionMatrix),Je.projectionMatrixInverse.copy(Je.projectionMatrix).invert(),Je.viewport.set(yt.x,yt.y,yt.width,yt.height),be===0&&(M.matrix.copy(Je.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),ne===!0&&M.cameras.push(Je)}let ue=i.enabledFeatures;if(ue&&ue.includes("depth-sensing")){let be=u.getDepthInformation(ae[0]);be&&be.isValid&&be.texture&&x.init(e,be,i.renderState)}}for(let ae=0;ae<_.length;ae++){let ne=y[ae],ue=_[ae];ne!==null&&ue!==void 0&&ue.update(ne,O,c||a)}J&&J(k,O),O.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:O}),g=null}let W=new ff;W.setAnimationLoop($),this.setAnimationLoop=function(k){J=k},this.dispose=function(){}}},rs=new rn,jy=new Le;function Qy(s,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,df(s)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,v,_,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,y)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,v,_):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Lt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Lt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let v=e.get(p),_=v.envMap,y=v.envMapRotation;_&&(m.envMap.value=_,rs.copy(y),rs.x*=-1,rs.y*=-1,rs.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(rs.y*=-1,rs.z*=-1),m.envMapRotation.value.setFromMatrix4(jy.makeRotationFromEuler(rs)),m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,v,_){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*v,m.scale.value=_*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,v){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Lt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let v=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function e_(s,e,t,n){let i={},r={},a=[],o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,_){let y=_.program;n.uniformBlockBinding(v,y)}function c(v,_){let y=i[v.id];y===void 0&&(g(v),y=h(v),i[v.id]=y,v.addEventListener("dispose",m));let R=_.program;n.updateUBOMapping(v,R);let T=e.render.frame;r[v.id]!==T&&(d(v),r[v.id]=T)}function h(v){let _=u();v.__bindingPointIndex=_;let y=s.createBuffer(),R=v.__size,T=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,y),s.bufferData(s.UNIFORM_BUFFER,R,T),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,_,y),y}function u(){for(let v=0;v<o;v++)if(a.indexOf(v)===-1)return a.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(v){let _=i[v.id],y=v.uniforms,R=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,_);for(let T=0,E=y.length;T<E;T++){let C=Array.isArray(y[T])?y[T]:[y[T]];for(let S=0,M=C.length;S<M;S++){let I=C[S];if(f(I,T,S,R)===!0){let z=I.__offset,F=Array.isArray(I.value)?I.value:[I.value],V=0;for(let Z=0;Z<F.length;Z++){let H=F[Z],ee=x(H);typeof H=="number"||typeof H=="boolean"?(I.__data[0]=H,s.bufferSubData(s.UNIFORM_BUFFER,z+V,I.__data)):H.isMatrix3?(I.__data[0]=H.elements[0],I.__data[1]=H.elements[1],I.__data[2]=H.elements[2],I.__data[3]=0,I.__data[4]=H.elements[3],I.__data[5]=H.elements[4],I.__data[6]=H.elements[5],I.__data[7]=0,I.__data[8]=H.elements[6],I.__data[9]=H.elements[7],I.__data[10]=H.elements[8],I.__data[11]=0):(H.toArray(I.__data,V),V+=ee.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,z,I.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(v,_,y,R){let T=v.value,E=_+"_"+y;if(R[E]===void 0)return typeof T=="number"||typeof T=="boolean"?R[E]=T:R[E]=T.clone(),!0;{let C=R[E];if(typeof T=="number"||typeof T=="boolean"){if(C!==T)return R[E]=T,!0}else if(C.equals(T)===!1)return C.copy(T),!0}return!1}function g(v){let _=v.uniforms,y=0,R=16;for(let E=0,C=_.length;E<C;E++){let S=Array.isArray(_[E])?_[E]:[_[E]];for(let M=0,I=S.length;M<I;M++){let z=S[M],F=Array.isArray(z.value)?z.value:[z.value];for(let V=0,Z=F.length;V<Z;V++){let H=F[V],ee=x(H),q=y%R,le=q%ee.boundary,ce=q+le;y+=le,ce!==0&&R-ce<ee.storage&&(y+=R-ce),z.__data=new Float32Array(ee.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=y,y+=ee.storage}}}let T=y%R;return T>0&&(y+=R-T),v.__size=y,v.__cache={},this}function x(v){let _={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(_.boundary=4,_.storage=4):v.isVector2?(_.boundary=8,_.storage=8):v.isVector3||v.isColor?(_.boundary=16,_.storage=12):v.isVector4?(_.boundary=16,_.storage=16):v.isMatrix3?(_.boundary=48,_.storage=48):v.isMatrix4?(_.boundary=64,_.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),_}function m(v){let _=v.target;_.removeEventListener("dispose",m);let y=a.indexOf(_.__bindingPointIndex);a.splice(y,1),s.deleteBuffer(i[_.id]),delete i[_.id],delete r[_.id]}function p(){for(let v in i)s.deleteBuffer(i[v]);a=[],i={},r={}}return{bind:l,update:c,dispose:p}}var co=class{constructor(e={}){let{canvas:t=rm(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext!="undefined"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,v=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ct,this.toneMapping=Di,this.toneMappingExposure=1;let y=this,R=!1,T=0,E=0,C=null,S=-1,M=null,I=new et,z=new et,F=null,V=new oe(0),Z=0,H=t.width,ee=t.height,q=1,le=null,ce=null,J=new et(0,0,H,ee),$=new et(0,0,H,ee),W=!1,k=new jr,O=!1,ae=!1,ne=new Le,ue=new Le,be=new P,ke=new et,yt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Je=!1;function St(){return C===null?q:1}let U=n;function xn(w,D){return t.getContext(w,D)}try{let w={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${th}`),t.addEventListener("webglcontextlost",Q,!1),t.addEventListener("webglcontextrestored",ge,!1),t.addEventListener("webglcontextcreationerror",pe,!1),U===null){let D="webgl2";if(U=xn(D,w),U===null)throw xn(D)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let Ye,Ze,Ie,ft,Ce,A,b,B,j,te,K,Ae,fe,ye,je,ie,_e,Pe,De,ve,Ke,Ve,ct,L;function de(){Ye=new gx(U),Ye.init(),Ve=new Yy(U,Ye),Ze=new hx(U,Ye,e,Ve),Ie=new Xy(U,Ye),Ze.reverseDepthBuffer&&d&&Ie.buffers.depth.setReversed(!0),ft=new _x(U),Ce=new Ly,A=new $y(U,Ye,Ie,Ce,Ze,Ve,ft),b=new dx(y),B=new mx(y),j=new Em(U),ct=new lx(U,j),te=new xx(U,j,ft,ct),K=new Mx(U,te,j,ft),De=new vx(U,Ze,A),ie=new ux(Ce),Ae=new Py(y,b,B,Ye,Ze,ct,ie),fe=new Qy(y,Ce),ye=new Ny,je=new zy(Ye),Pe=new ox(y,b,B,Ie,K,f,l),_e=new Gy(y,K,Ze),L=new e_(U,ft,Ze,Ie),ve=new cx(U,Ye,ft),Ke=new yx(U,Ye,ft),ft.programs=Ae.programs,y.capabilities=Ze,y.extensions=Ye,y.properties=Ce,y.renderLists=ye,y.shadowMap=_e,y.state=Ie,y.info=ft}de();let Y=new Vc(y,U);this.xr=Y,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let w=Ye.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=Ye.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(w){w!==void 0&&(q=w,this.setSize(H,ee,!1))},this.getSize=function(w){return w.set(H,ee)},this.setSize=function(w,D,G=!0){if(Y.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=w,ee=D,t.width=Math.floor(w*q),t.height=Math.floor(D*q),G===!0&&(t.style.width=w+"px",t.style.height=D+"px"),this.setViewport(0,0,w,D)},this.getDrawingBufferSize=function(w){return w.set(H*q,ee*q).floor()},this.setDrawingBufferSize=function(w,D,G){H=w,ee=D,q=G,t.width=Math.floor(w*G),t.height=Math.floor(D*G),this.setViewport(0,0,w,D)},this.getCurrentViewport=function(w){return w.copy(I)},this.getViewport=function(w){return w.copy(J)},this.setViewport=function(w,D,G,X){w.isVector4?J.set(w.x,w.y,w.z,w.w):J.set(w,D,G,X),Ie.viewport(I.copy(J).multiplyScalar(q).round())},this.getScissor=function(w){return w.copy($)},this.setScissor=function(w,D,G,X){w.isVector4?$.set(w.x,w.y,w.z,w.w):$.set(w,D,G,X),Ie.scissor(z.copy($).multiplyScalar(q).round())},this.getScissorTest=function(){return W},this.setScissorTest=function(w){Ie.setScissorTest(W=w)},this.setOpaqueSort=function(w){le=w},this.setTransparentSort=function(w){ce=w},this.getClearColor=function(w){return w.copy(Pe.getClearColor())},this.setClearColor=function(){Pe.setClearColor.apply(Pe,arguments)},this.getClearAlpha=function(){return Pe.getClearAlpha()},this.setClearAlpha=function(){Pe.setClearAlpha.apply(Pe,arguments)},this.clear=function(w=!0,D=!0,G=!0){let X=0;if(w){let N=!1;if(C!==null){let se=C.texture.format;N=se===ph||se===fh||se===dh}if(N){let se=C.texture.type,me=se===li||se===cs||se===Kr||se===Js||se===ch||se===hh,we=Pe.getClearColor(),Te=Pe.getClearAlpha(),Ue=we.r,ze=we.g,Ee=we.b;me?(g[0]=Ue,g[1]=ze,g[2]=Ee,g[3]=Te,U.clearBufferuiv(U.COLOR,0,g)):(x[0]=Ue,x[1]=ze,x[2]=Ee,x[3]=Te,U.clearBufferiv(U.COLOR,0,x))}else X|=U.COLOR_BUFFER_BIT}D&&(X|=U.DEPTH_BUFFER_BIT),G&&(X|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Q,!1),t.removeEventListener("webglcontextrestored",ge,!1),t.removeEventListener("webglcontextcreationerror",pe,!1),ye.dispose(),je.dispose(),Ce.dispose(),b.dispose(),B.dispose(),K.dispose(),ct.dispose(),L.dispose(),Ae.dispose(),Y.dispose(),Y.removeEventListener("sessionstart",_u),Y.removeEventListener("sessionend",vu),Qi.stop()};function Q(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function ge(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;let w=ft.autoReset,D=_e.enabled,G=_e.autoUpdate,X=_e.needsUpdate,N=_e.type;de(),ft.autoReset=w,_e.enabled=D,_e.autoUpdate=G,_e.needsUpdate=X,_e.type=N}function pe(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Be(w){let D=w.target;D.removeEventListener("dispose",Be),vt(D)}function vt(w){Ht(w),Ce.remove(w)}function Ht(w){let D=Ce.get(w).programs;D!==void 0&&(D.forEach(function(G){Ae.releaseProgram(G)}),w.isShaderMaterial&&Ae.releaseShaderCache(w))}this.renderBufferDirect=function(w,D,G,X,N,se){D===null&&(D=yt);let me=N.isMesh&&N.matrixWorld.determinant()<0,we=sp(w,D,G,X,N);Ie.setMaterial(X,me);let Te=G.index,Ue=1;if(X.wireframe===!0){if(Te=te.getWireframeAttribute(G),Te===void 0)return;Ue=2}let ze=G.drawRange,Ee=G.attributes.position,Qe=ze.start*Ue,ht=(ze.start+ze.count)*Ue;se!==null&&(Qe=Math.max(Qe,se.start*Ue),ht=Math.min(ht,(se.start+se.count)*Ue)),Te!==null?(Qe=Math.max(Qe,0),ht=Math.min(ht,Te.count)):Ee!=null&&(Qe=Math.max(Qe,0),ht=Math.min(ht,Ee.count));let pt=ht-Qe;if(pt<0||pt===1/0)return;ct.setup(N,X,we,G,Te);let en,tt=ve;if(Te!==null&&(en=j.get(Te),tt=Ke,tt.setIndex(en)),N.isMesh)X.wireframe===!0?(Ie.setLineWidth(X.wireframeLinewidth*St()),tt.setMode(U.LINES)):tt.setMode(U.TRIANGLES);else if(N.isLine){let Re=X.linewidth;Re===void 0&&(Re=1),Ie.setLineWidth(Re*St()),N.isLineSegments?tt.setMode(U.LINES):N.isLineLoop?tt.setMode(U.LINE_LOOP):tt.setMode(U.LINE_STRIP)}else N.isPoints?tt.setMode(U.POINTS):N.isSprite&&tt.setMode(U.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)tt.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if(Ye.get("WEBGL_multi_draw"))tt.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{let Re=N._multiDrawStarts,Kn=N._multiDrawCounts,nt=N._multiDrawCount,Rn=Te?j.get(Te).bytesPerElement:1,Ss=Ce.get(X).currentProgram.getUniforms();for(let ln=0;ln<nt;ln++)Ss.setValue(U,"_gl_DrawID",ln),tt.render(Re[ln]/Rn,Kn[ln])}else if(N.isInstancedMesh)tt.renderInstances(Qe,pt,N.count);else if(G.isInstancedBufferGeometry){let Re=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,Kn=Math.min(G.instanceCount,Re);tt.renderInstances(Qe,pt,Kn)}else tt.render(Qe,pt)};function rt(w,D,G){w.transparent===!0&&w.side===tn&&w.forceSinglePass===!1?(w.side=Lt,w.needsUpdate=!0,ya(w,D,G),w.side=Mn,w.needsUpdate=!0,ya(w,D,G),w.side=tn):ya(w,D,G)}this.compile=function(w,D,G=null){G===null&&(G=w),p=je.get(G),p.init(D),_.push(p),G.traverseVisible(function(N){N.isLight&&N.layers.test(D.layers)&&(p.pushLight(N),N.castShadow&&p.pushShadow(N))}),w!==G&&w.traverseVisible(function(N){N.isLight&&N.layers.test(D.layers)&&(p.pushLight(N),N.castShadow&&p.pushShadow(N))}),p.setupLights();let X=new Set;return w.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;let se=N.material;if(se)if(Array.isArray(se))for(let me=0;me<se.length;me++){let we=se[me];rt(we,G,N),X.add(we)}else rt(se,G,N),X.add(se)}),_.pop(),p=null,X},this.compileAsync=function(w,D,G=null){let X=this.compile(w,D,G);return new Promise(N=>{function se(){if(X.forEach(function(me){Ce.get(me).currentProgram.isReady()&&X.delete(me)}),X.size===0){N(w);return}setTimeout(se,10)}Ye.get("KHR_parallel_shader_compile")!==null?se():setTimeout(se,10)})};let An=null;function Zn(w){An&&An(w)}function _u(){Qi.stop()}function vu(){Qi.start()}let Qi=new ff;Qi.setAnimationLoop(Zn),typeof self!="undefined"&&Qi.setContext(self),this.setAnimationLoop=function(w){An=w,Y.setAnimationLoop(w),w===null?Qi.stop():Qi.start()},Y.addEventListener("sessionstart",_u),Y.addEventListener("sessionend",vu),this.render=function(w,D){if(D!==void 0&&D.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),Y.enabled===!0&&Y.isPresenting===!0&&(Y.cameraAutoUpdate===!0&&Y.updateCamera(D),D=Y.getCamera()),w.isScene===!0&&w.onBeforeRender(y,w,D,C),p=je.get(w,_.length),p.init(D),_.push(p),ue.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),k.setFromProjectionMatrix(ue),ae=this.localClippingEnabled,O=ie.init(this.clippingPlanes,ae),m=ye.get(w,v.length),m.init(),v.push(m),Y.enabled===!0&&Y.isPresenting===!0){let se=y.xr.getDepthSensingMesh();se!==null&&cl(se,D,-1/0,y.sortObjects)}cl(w,D,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(le,ce),Je=Y.enabled===!1||Y.isPresenting===!1||Y.hasDepthSensing()===!1,Je&&Pe.addToRenderList(m,w),this.info.render.frame++,O===!0&&ie.beginShadows();let G=p.state.shadowsArray;_e.render(G,w,D),O===!0&&ie.endShadows(),this.info.autoReset===!0&&this.info.reset();let X=m.opaque,N=m.transmissive;if(p.setupLights(),D.isArrayCamera){let se=D.cameras;if(N.length>0)for(let me=0,we=se.length;me<we;me++){let Te=se[me];bu(X,N,w,Te)}Je&&Pe.render(w);for(let me=0,we=se.length;me<we;me++){let Te=se[me];Mu(m,w,Te,Te.viewport)}}else N.length>0&&bu(X,N,w,D),Je&&Pe.render(w),Mu(m,w,D);C!==null&&(A.updateMultisampleRenderTarget(C),A.updateRenderTargetMipmap(C)),w.isScene===!0&&w.onAfterRender(y,w,D),ct.resetDefaultState(),S=-1,M=null,_.pop(),_.length>0?(p=_[_.length-1],O===!0&&ie.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,v.pop(),v.length>0?m=v[v.length-1]:m=null};function cl(w,D,G,X){if(w.visible===!1)return;if(w.layers.test(D.layers)){if(w.isGroup)G=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(D);else if(w.isLight)p.pushLight(w),w.castShadow&&p.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||k.intersectsSprite(w)){X&&ke.setFromMatrixPosition(w.matrixWorld).applyMatrix4(ue);let me=K.update(w),we=w.material;we.visible&&m.push(w,me,we,G,ke.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||k.intersectsObject(w))){let me=K.update(w),we=w.material;if(X&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),ke.copy(w.boundingSphere.center)):(me.boundingSphere===null&&me.computeBoundingSphere(),ke.copy(me.boundingSphere.center)),ke.applyMatrix4(w.matrixWorld).applyMatrix4(ue)),Array.isArray(we)){let Te=me.groups;for(let Ue=0,ze=Te.length;Ue<ze;Ue++){let Ee=Te[Ue],Qe=we[Ee.materialIndex];Qe&&Qe.visible&&m.push(w,me,Qe,G,ke.z,Ee)}}else we.visible&&m.push(w,me,we,G,ke.z,null)}}let se=w.children;for(let me=0,we=se.length;me<we;me++)cl(se[me],D,G,X)}function Mu(w,D,G,X){let N=w.opaque,se=w.transmissive,me=w.transparent;p.setupLightsView(G),O===!0&&ie.setGlobalState(y.clippingPlanes,G),X&&Ie.viewport(I.copy(X)),N.length>0&&xa(N,D,G),se.length>0&&xa(se,D,G),me.length>0&&xa(me,D,G),Ie.buffers.depth.setTest(!0),Ie.buffers.depth.setMask(!0),Ie.buffers.color.setMask(!0),Ie.setPolygonOffset(!1)}function bu(w,D,G,X){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[X.id]===void 0&&(p.state.transmissionRenderTarget[X.id]=new Bt(1,1,{generateMipmaps:!0,type:Ye.has("EXT_color_buffer_half_float")||Ye.has("EXT_color_buffer_float")?pn:li,minFilter:zn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:We.workingColorSpace}));let se=p.state.transmissionRenderTarget[X.id],me=X.viewport||I;se.setSize(me.z,me.w);let we=y.getRenderTarget();y.setRenderTarget(se),y.getClearColor(V),Z=y.getClearAlpha(),Z<1&&y.setClearColor(16777215,.5),y.clear(),Je&&Pe.render(G);let Te=y.toneMapping;y.toneMapping=Di;let Ue=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),p.setupLightsView(X),O===!0&&ie.setGlobalState(y.clippingPlanes,X),xa(w,G,X),A.updateMultisampleRenderTarget(se),A.updateRenderTargetMipmap(se),Ye.has("WEBGL_multisampled_render_to_texture")===!1){let ze=!1;for(let Ee=0,Qe=D.length;Ee<Qe;Ee++){let ht=D[Ee],pt=ht.object,en=ht.geometry,tt=ht.material,Re=ht.group;if(tt.side===tn&&pt.layers.test(X.layers)){let Kn=tt.side;tt.side=Lt,tt.needsUpdate=!0,Su(pt,G,X,en,tt,Re),tt.side=Kn,tt.needsUpdate=!0,ze=!0}}ze===!0&&(A.updateMultisampleRenderTarget(se),A.updateRenderTargetMipmap(se))}y.setRenderTarget(we),y.setClearColor(V,Z),Ue!==void 0&&(X.viewport=Ue),y.toneMapping=Te}function xa(w,D,G){let X=D.isScene===!0?D.overrideMaterial:null;for(let N=0,se=w.length;N<se;N++){let me=w[N],we=me.object,Te=me.geometry,Ue=X===null?me.material:X,ze=me.group;we.layers.test(G.layers)&&Su(we,D,G,Te,Ue,ze)}}function Su(w,D,G,X,N,se){w.onBeforeRender(y,D,G,X,N,se),w.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),N.onBeforeRender(y,D,G,X,w,se),N.transparent===!0&&N.side===tn&&N.forceSinglePass===!1?(N.side=Lt,N.needsUpdate=!0,y.renderBufferDirect(G,D,X,N,w,se),N.side=Mn,N.needsUpdate=!0,y.renderBufferDirect(G,D,X,N,w,se),N.side=tn):y.renderBufferDirect(G,D,X,N,w,se),w.onAfterRender(y,D,G,X,N,se)}function ya(w,D,G){D.isScene!==!0&&(D=yt);let X=Ce.get(w),N=p.state.lights,se=p.state.shadowsArray,me=N.state.version,we=Ae.getParameters(w,N.state,se,D,G),Te=Ae.getProgramCacheKey(we),Ue=X.programs;X.environment=w.isMeshStandardMaterial?D.environment:null,X.fog=D.fog,X.envMap=(w.isMeshStandardMaterial?B:b).get(w.envMap||X.environment),X.envMapRotation=X.environment!==null&&w.envMap===null?D.environmentRotation:w.envMapRotation,Ue===void 0&&(w.addEventListener("dispose",Be),Ue=new Map,X.programs=Ue);let ze=Ue.get(Te);if(ze!==void 0){if(X.currentProgram===ze&&X.lightsStateVersion===me)return Tu(w,we),ze}else we.uniforms=Ae.getUniforms(w),w.onBeforeCompile(we,y),ze=Ae.acquireProgram(we,Te),Ue.set(Te,ze),X.uniforms=we.uniforms;let Ee=X.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Ee.clippingPlanes=ie.uniform),Tu(w,we),X.needsLights=ap(w),X.lightsStateVersion=me,X.needsLights&&(Ee.ambientLightColor.value=N.state.ambient,Ee.lightProbe.value=N.state.probe,Ee.directionalLights.value=N.state.directional,Ee.directionalLightShadows.value=N.state.directionalShadow,Ee.spotLights.value=N.state.spot,Ee.spotLightShadows.value=N.state.spotShadow,Ee.rectAreaLights.value=N.state.rectArea,Ee.ltc_1.value=N.state.rectAreaLTC1,Ee.ltc_2.value=N.state.rectAreaLTC2,Ee.pointLights.value=N.state.point,Ee.pointLightShadows.value=N.state.pointShadow,Ee.hemisphereLights.value=N.state.hemi,Ee.directionalShadowMap.value=N.state.directionalShadowMap,Ee.directionalShadowMatrix.value=N.state.directionalShadowMatrix,Ee.spotShadowMap.value=N.state.spotShadowMap,Ee.spotLightMatrix.value=N.state.spotLightMatrix,Ee.spotLightMap.value=N.state.spotLightMap,Ee.pointShadowMap.value=N.state.pointShadowMap,Ee.pointShadowMatrix.value=N.state.pointShadowMatrix),X.currentProgram=ze,X.uniformsList=null,ze}function wu(w){if(w.uniformsList===null){let D=w.currentProgram.getUniforms();w.uniformsList=$s.seqWithValue(D.seq,w.uniforms)}return w.uniformsList}function Tu(w,D){let G=Ce.get(w);G.outputColorSpace=D.outputColorSpace,G.batching=D.batching,G.batchingColor=D.batchingColor,G.instancing=D.instancing,G.instancingColor=D.instancingColor,G.instancingMorph=D.instancingMorph,G.skinning=D.skinning,G.morphTargets=D.morphTargets,G.morphNormals=D.morphNormals,G.morphColors=D.morphColors,G.morphTargetsCount=D.morphTargetsCount,G.numClippingPlanes=D.numClippingPlanes,G.numIntersection=D.numClipIntersection,G.vertexAlphas=D.vertexAlphas,G.vertexTangents=D.vertexTangents,G.toneMapping=D.toneMapping}function sp(w,D,G,X,N){D.isScene!==!0&&(D=yt),A.resetTextureUnits();let se=D.fog,me=X.isMeshStandardMaterial?D.environment:null,we=C===null?y.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Yt,Te=(X.isMeshStandardMaterial?B:b).get(X.envMap||me),Ue=X.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,ze=!!G.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Ee=!!G.morphAttributes.position,Qe=!!G.morphAttributes.normal,ht=!!G.morphAttributes.color,pt=Di;X.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(pt=y.toneMapping);let en=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,tt=en!==void 0?en.length:0,Re=Ce.get(X),Kn=p.state.lights;if(O===!0&&(ae===!0||w!==M)){let yn=w===M&&X.id===S;ie.setState(X,w,yn)}let nt=!1;X.version===Re.__version?(Re.needsLights&&Re.lightsStateVersion!==Kn.state.version||Re.outputColorSpace!==we||N.isBatchedMesh&&Re.batching===!1||!N.isBatchedMesh&&Re.batching===!0||N.isBatchedMesh&&Re.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&Re.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&Re.instancing===!1||!N.isInstancedMesh&&Re.instancing===!0||N.isSkinnedMesh&&Re.skinning===!1||!N.isSkinnedMesh&&Re.skinning===!0||N.isInstancedMesh&&Re.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&Re.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&Re.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&Re.instancingMorph===!1&&N.morphTexture!==null||Re.envMap!==Te||X.fog===!0&&Re.fog!==se||Re.numClippingPlanes!==void 0&&(Re.numClippingPlanes!==ie.numPlanes||Re.numIntersection!==ie.numIntersection)||Re.vertexAlphas!==Ue||Re.vertexTangents!==ze||Re.morphTargets!==Ee||Re.morphNormals!==Qe||Re.morphColors!==ht||Re.toneMapping!==pt||Re.morphTargetsCount!==tt)&&(nt=!0):(nt=!0,Re.__version=X.version);let Rn=Re.currentProgram;nt===!0&&(Rn=ya(X,D,N));let Ss=!1,ln=!1,Ir=!1,mt=Rn.getUniforms(),On=Re.uniforms;if(Ie.useProgram(Rn.program)&&(Ss=!0,ln=!0,Ir=!0),X.id!==S&&(S=X.id,ln=!0),Ss||M!==w){Ie.buffers.depth.getReversed()?(ne.copy(w.projectionMatrix),om(ne),lm(ne),mt.setValue(U,"projectionMatrix",ne)):mt.setValue(U,"projectionMatrix",w.projectionMatrix),mt.setValue(U,"viewMatrix",w.matrixWorldInverse);let Mi=mt.map.cameraPosition;Mi!==void 0&&Mi.setValue(U,be.setFromMatrixPosition(w.matrixWorld)),Ze.logarithmicDepthBuffer&&mt.setValue(U,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&mt.setValue(U,"isOrthographic",w.isOrthographicCamera===!0),M!==w&&(M=w,ln=!0,Ir=!0)}if(N.isSkinnedMesh){mt.setOptional(U,N,"bindMatrix"),mt.setOptional(U,N,"bindMatrixInverse");let yn=N.skeleton;yn&&(yn.boneTexture===null&&yn.computeBoneTexture(),mt.setValue(U,"boneTexture",yn.boneTexture,A))}N.isBatchedMesh&&(mt.setOptional(U,N,"batchingTexture"),mt.setValue(U,"batchingTexture",N._matricesTexture,A),mt.setOptional(U,N,"batchingIdTexture"),mt.setValue(U,"batchingIdTexture",N._indirectTexture,A),mt.setOptional(U,N,"batchingColorTexture"),N._colorsTexture!==null&&mt.setValue(U,"batchingColorTexture",N._colorsTexture,A));let Pr=G.morphAttributes;if((Pr.position!==void 0||Pr.normal!==void 0||Pr.color!==void 0)&&De.update(N,G,Rn),(ln||Re.receiveShadow!==N.receiveShadow)&&(Re.receiveShadow=N.receiveShadow,mt.setValue(U,"receiveShadow",N.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(On.envMap.value=Te,On.flipEnvMap.value=Te.isCubeTexture&&Te.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&D.environment!==null&&(On.envMapIntensity.value=D.environmentIntensity),ln&&(mt.setValue(U,"toneMappingExposure",y.toneMappingExposure),Re.needsLights&&rp(On,Ir),se&&X.fog===!0&&fe.refreshFogUniforms(On,se),fe.refreshMaterialUniforms(On,X,q,ee,p.state.transmissionRenderTarget[w.id]),$s.upload(U,wu(Re),On,A)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&($s.upload(U,wu(Re),On,A),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&mt.setValue(U,"center",N.center),mt.setValue(U,"modelViewMatrix",N.modelViewMatrix),mt.setValue(U,"normalMatrix",N.normalMatrix),mt.setValue(U,"modelMatrix",N.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){let yn=X.uniformsGroups;for(let Mi=0,bi=yn.length;Mi<bi;Mi++){let Eu=yn[Mi];L.update(Eu,Rn),L.bind(Eu,Rn)}}return Rn}function rp(w,D){w.ambientLightColor.needsUpdate=D,w.lightProbe.needsUpdate=D,w.directionalLights.needsUpdate=D,w.directionalLightShadows.needsUpdate=D,w.pointLights.needsUpdate=D,w.pointLightShadows.needsUpdate=D,w.spotLights.needsUpdate=D,w.spotLightShadows.needsUpdate=D,w.rectAreaLights.needsUpdate=D,w.hemisphereLights.needsUpdate=D}function ap(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(w,D,G){Ce.get(w.texture).__webglTexture=D,Ce.get(w.depthTexture).__webglTexture=G;let X=Ce.get(w);X.__hasExternalTextures=!0,X.__autoAllocateDepthBuffer=G===void 0,X.__autoAllocateDepthBuffer||Ye.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),X.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,D){let G=Ce.get(w);G.__webglFramebuffer=D,G.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(w,D=0,G=0){C=w,T=D,E=G;let X=!0,N=null,se=!1,me=!1;if(w){let Te=Ce.get(w);if(Te.__useDefaultFramebuffer!==void 0)Ie.bindFramebuffer(U.FRAMEBUFFER,null),X=!1;else if(Te.__webglFramebuffer===void 0)A.setupRenderTarget(w);else if(Te.__hasExternalTextures)A.rebindTextures(w,Ce.get(w.texture).__webglTexture,Ce.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Ee=w.depthTexture;if(Te.__boundDepthTexture!==Ee){if(Ee!==null&&Ce.has(Ee)&&(w.width!==Ee.image.width||w.height!==Ee.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");A.setupDepthRenderbuffer(w)}}let Ue=w.texture;(Ue.isData3DTexture||Ue.isDataArrayTexture||Ue.isCompressedArrayTexture)&&(me=!0);let ze=Ce.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(ze[D])?N=ze[D][G]:N=ze[D],se=!0):w.samples>0&&A.useMultisampledRTT(w)===!1?N=Ce.get(w).__webglMultisampledFramebuffer:Array.isArray(ze)?N=ze[G]:N=ze,I.copy(w.viewport),z.copy(w.scissor),F=w.scissorTest}else I.copy(J).multiplyScalar(q).floor(),z.copy($).multiplyScalar(q).floor(),F=W;if(Ie.bindFramebuffer(U.FRAMEBUFFER,N)&&X&&Ie.drawBuffers(w,N),Ie.viewport(I),Ie.scissor(z),Ie.setScissorTest(F),se){let Te=Ce.get(w.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+D,Te.__webglTexture,G)}else if(me){let Te=Ce.get(w.texture),Ue=D||0;U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,Te.__webglTexture,G||0,Ue)}S=-1},this.readRenderTargetPixels=function(w,D,G,X,N,se,me){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let we=Ce.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&me!==void 0&&(we=we[me]),we){Ie.bindFramebuffer(U.FRAMEBUFFER,we);try{let Te=w.texture,Ue=Te.format,ze=Te.type;if(!Ze.textureFormatReadable(Ue)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ze.textureTypeReadable(ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=w.width-X&&G>=0&&G<=w.height-N&&U.readPixels(D,G,X,N,Ve.convert(Ue),Ve.convert(ze),se)}finally{let Te=C!==null?Ce.get(C).__webglFramebuffer:null;Ie.bindFramebuffer(U.FRAMEBUFFER,Te)}}},this.readRenderTargetPixelsAsync=async function(w,D,G,X,N,se,me){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let we=Ce.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&me!==void 0&&(we=we[me]),we){let Te=w.texture,Ue=Te.format,ze=Te.type;if(!Ze.textureFormatReadable(Ue))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ze.textureTypeReadable(ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(D>=0&&D<=w.width-X&&G>=0&&G<=w.height-N){Ie.bindFramebuffer(U.FRAMEBUFFER,we);let Ee=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Ee),U.bufferData(U.PIXEL_PACK_BUFFER,se.byteLength,U.STREAM_READ),U.readPixels(D,G,X,N,Ve.convert(Ue),Ve.convert(ze),0);let Qe=C!==null?Ce.get(C).__webglFramebuffer:null;Ie.bindFramebuffer(U.FRAMEBUFFER,Qe);let ht=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await am(U,ht,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Ee),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,se),U.deleteBuffer(Ee),U.deleteSync(ht),se}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,D=null,G=0){w.isTexture!==!0&&(Gr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),D=arguments[0]||null,w=arguments[1]);let X=Math.pow(2,-G),N=Math.floor(w.image.width*X),se=Math.floor(w.image.height*X),me=D!==null?D.x:0,we=D!==null?D.y:0;A.setTexture2D(w,0),U.copyTexSubImage2D(U.TEXTURE_2D,G,0,0,me,we,N,se),Ie.unbindTexture()},this.copyTextureToTexture=function(w,D,G=null,X=null,N=0){w.isTexture!==!0&&(Gr("WebGLRenderer: copyTextureToTexture function signature has changed."),X=arguments[0]||null,w=arguments[1],D=arguments[2],N=arguments[3]||0,G=null);let se,me,we,Te,Ue,ze,Ee,Qe,ht,pt=w.isCompressedTexture?w.mipmaps[N]:w.image;G!==null?(se=G.max.x-G.min.x,me=G.max.y-G.min.y,we=G.isBox3?G.max.z-G.min.z:1,Te=G.min.x,Ue=G.min.y,ze=G.isBox3?G.min.z:0):(se=pt.width,me=pt.height,we=pt.depth||1,Te=0,Ue=0,ze=0),X!==null?(Ee=X.x,Qe=X.y,ht=X.z):(Ee=0,Qe=0,ht=0);let en=Ve.convert(D.format),tt=Ve.convert(D.type),Re;D.isData3DTexture?(A.setTexture3D(D,0),Re=U.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(A.setTexture2DArray(D,0),Re=U.TEXTURE_2D_ARRAY):(A.setTexture2D(D,0),Re=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,D.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,D.unpackAlignment);let Kn=U.getParameter(U.UNPACK_ROW_LENGTH),nt=U.getParameter(U.UNPACK_IMAGE_HEIGHT),Rn=U.getParameter(U.UNPACK_SKIP_PIXELS),Ss=U.getParameter(U.UNPACK_SKIP_ROWS),ln=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,pt.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,pt.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Te),U.pixelStorei(U.UNPACK_SKIP_ROWS,Ue),U.pixelStorei(U.UNPACK_SKIP_IMAGES,ze);let Ir=w.isDataArrayTexture||w.isData3DTexture,mt=D.isDataArrayTexture||D.isData3DTexture;if(w.isRenderTargetTexture||w.isDepthTexture){let On=Ce.get(w),Pr=Ce.get(D),yn=Ce.get(On.__renderTarget),Mi=Ce.get(Pr.__renderTarget);Ie.bindFramebuffer(U.READ_FRAMEBUFFER,yn.__webglFramebuffer),Ie.bindFramebuffer(U.DRAW_FRAMEBUFFER,Mi.__webglFramebuffer);for(let bi=0;bi<we;bi++)Ir&&U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ce.get(w).__webglTexture,N,ze+bi),w.isDepthTexture?(mt&&U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ce.get(D).__webglTexture,N,ht+bi),U.blitFramebuffer(Te,Ue,se,me,Ee,Qe,se,me,U.DEPTH_BUFFER_BIT,U.NEAREST)):mt?U.copyTexSubImage3D(Re,N,Ee,Qe,ht+bi,Te,Ue,se,me):U.copyTexSubImage2D(Re,N,Ee,Qe,ht+bi,Te,Ue,se,me);Ie.bindFramebuffer(U.READ_FRAMEBUFFER,null),Ie.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else mt?w.isDataTexture||w.isData3DTexture?U.texSubImage3D(Re,N,Ee,Qe,ht,se,me,we,en,tt,pt.data):D.isCompressedArrayTexture?U.compressedTexSubImage3D(Re,N,Ee,Qe,ht,se,me,we,en,pt.data):U.texSubImage3D(Re,N,Ee,Qe,ht,se,me,we,en,tt,pt):w.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,N,Ee,Qe,se,me,en,tt,pt.data):w.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,N,Ee,Qe,pt.width,pt.height,en,pt.data):U.texSubImage2D(U.TEXTURE_2D,N,Ee,Qe,se,me,en,tt,pt);U.pixelStorei(U.UNPACK_ROW_LENGTH,Kn),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,nt),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Rn),U.pixelStorei(U.UNPACK_SKIP_ROWS,Ss),U.pixelStorei(U.UNPACK_SKIP_IMAGES,ln),N===0&&D.generateMipmaps&&U.generateMipmap(Re),Ie.unbindTexture()},this.copyTextureToTexture3D=function(w,D,G=null,X=null,N=0){return w.isTexture!==!0&&(Gr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),G=arguments[0]||null,X=arguments[1]||null,w=arguments[2],D=arguments[3],N=arguments[4]||0),Gr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,D,G,X,N)},this.initRenderTarget=function(w){Ce.get(w).__webglFramebuffer===void 0&&A.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?A.setTextureCube(w,0):w.isData3DTexture?A.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?A.setTexture2DArray(w,0):A.setTexture2D(w,0),Ie.unbindTexture()},this.resetState=function(){T=0,E=0,C=null,Ie.reset(),ct.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ai}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=We._getDrawingBufferColorSpace(e),t.unpackColorSpace=We._getUnpackColorSpace()}};var sr=class s{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new oe(e),this.near=t,this.far=n}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Vn=class extends xt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new rn,this.environmentIntensity=1,this.environmentRotation=new rn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},rr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Ec,this.updateRanges=[],this.version=0,this.uuid=Nn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Nn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Nn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Zt=new P,hs=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.applyMatrix4(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.applyNormalMatrix(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.transformDirection(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Ln(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=at(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=at(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=at(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=at(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=at(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Ln(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Ln(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Ln(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Ln(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=at(t,this.array),n=at(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=at(t,this.array),n=at(n,this.array),i=at(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=at(t,this.array),n=at(n,this.array),i=at(i,this.array),r=at(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new st(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},ar=class extends Xt{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new oe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Os,kr=new P,Bs=new P,zs=new P,Hs=new xe,Fr=new xe,yf=new Le,Ba=new P,Or=new P,za=new P,Ad=new xe,Fl=new xe,Rd=new xe,Qr=class extends xt{constructor(e=new ar){if(super(),this.isSprite=!0,this.type="Sprite",Os===void 0){Os=new gt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new rr(t,5);Os.setIndex([0,1,2,0,2,3]),Os.setAttribute("position",new hs(n,3,0,!1)),Os.setAttribute("uv",new hs(n,2,3,!1))}this.geometry=Os,this.material=e,this.center=new xe(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Bs.setFromMatrixScale(this.matrixWorld),yf.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),zs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Bs.multiplyScalar(-zs.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let a=this.center;Ha(Ba.set(-.5,-.5,0),zs,a,Bs,i,r),Ha(Or.set(.5,-.5,0),zs,a,Bs,i,r),Ha(za.set(.5,.5,0),zs,a,Bs,i,r),Ad.set(0,0),Fl.set(1,0),Rd.set(1,1);let o=e.ray.intersectTriangle(Ba,Or,za,!1,kr);if(o===null&&(Ha(Or.set(-.5,.5,0),zs,a,Bs,i,r),Fl.set(0,1),o=e.ray.intersectTriangle(Ba,za,Or,!1,kr),o===null))return;let l=e.ray.origin.distanceTo(kr);l<e.near||l>e.far||t.push({distance:l,point:kr.clone(),uv:Ii.getInterpolation(kr,Ba,Or,za,Ad,Fl,Rd,new xe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Ha(s,e,t,n,i,r){Hs.subVectors(s,t).addScalar(.5).multiply(n),i!==void 0?(Fr.x=r*Hs.x-i*Hs.y,Fr.y=i*Hs.x+r*Hs.y):Fr.copy(Hs),s.copy(e),s.x+=Fr.x,s.y+=Fr.y,s.applyMatrix4(yf)}var Cd=new P,Id=new et,Pd=new et,t_=new P,Ld=new Le,Va=new P,Ol=new un,Dd=new Le,Bl=new nr,ho=class extends Me{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Iu,this.bindMatrix=new Le,this.bindMatrixInverse=new Le,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new sn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Va),this.boundingBox.expandByPoint(Va)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new un),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Va),this.boundingSphere.expandByPoint(Va)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ol.copy(this.boundingSphere),Ol.applyMatrix4(i),e.ray.intersectsSphere(Ol)!==!1&&(Dd.copy(i).invert(),Bl.copy(e.ray).applyMatrix4(Dd),!(this.boundingBox!==null&&Bl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Bl)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new et,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Iu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Pp?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;Id.fromBufferAttribute(i.attributes.skinIndex,e),Pd.fromBufferAttribute(i.attributes.skinWeight,e),Cd.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let a=Pd.getComponent(r);if(a!==0){let o=Id.getComponent(r);Ld.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(t_.copy(Cd).applyMatrix4(Ld),a)}}return t.applyMatrix4(this.bindMatrixInverse)}},ea=class extends xt{constructor(){super(),this.isBone=!0,this.type="Bone"}},uo=class extends Ft{constructor(e=null,t=1,n=1,i,r,a,o,l,c=Wt,h=Wt,u,d){super(null,a,o,l,c,h,i,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Nd=new Le,n_=new Le,fo=class s{constructor(e=[],t=[]){this.uuid=Nn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Le)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Le;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:n_;Nd.multiplyMatrices(o,t[r]),Nd.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new uo(t,e,e,vn,Dn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],a=t[r];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),a=new ea),this.bones.push(a),this.boneInverses.push(new Le().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let a=t[i];e.bones.push(a.uuid);let o=n[i];e.boneInverses.push(o.toArray())}return e}},us=class extends st{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Vs=new Le,Ud=new Le,Ga=[],kd=new sn,i_=new Le,Br=new Me,zr=new un,or=class extends Me{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new us(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,i_)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new sn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Vs),kd.copy(e.boundingBox).applyMatrix4(Vs),this.boundingBox.union(kd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new un),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Vs),zr.copy(e.boundingSphere).applyMatrix4(Vs),this.boundingSphere.union(zr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(Br.geometry=this.geometry,Br.material=this.material,Br.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),zr.copy(this.boundingSphere),zr.applyMatrix4(n),e.ray.intersectsSphere(zr)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Vs),Ud.multiplyMatrices(n,Vs),Br.matrixWorld=Ud,Br.raycast(e,Ga);for(let a=0,o=Ga.length;a<o;a++){let l=Ga[a];l.instanceId=r,l.object=this,t.push(l)}Ga.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new us(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new uo(new Float32Array(i*this.count),i,this.count,uh,Dn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=i*e;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var ta=class extends Xt{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new oe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},po=new P,mo=new P,Fd=new Le,Hr=new nr,Wa=new un,zl=new P,Od=new P,lr=class extends xt{constructor(e=new gt,t=new ta){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)po.fromBufferAttribute(t,i-1),mo.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=po.distanceTo(mo);e.setAttribute("lineDistance",new dt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Wa.copy(n.boundingSphere),Wa.applyMatrix4(i),Wa.radius+=r,e.ray.intersectsSphere(Wa)===!1)return;Fd.copy(i).invert(),Hr.copy(e.ray).applyMatrix4(Fd);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let x=f,m=g-1;x<m;x+=c){let p=h.getX(x),v=h.getX(x+1),_=Xa(this,e,Hr,l,p,v);_&&t.push(_)}if(this.isLineLoop){let x=h.getX(g-1),m=h.getX(f),p=Xa(this,e,Hr,l,x,m);p&&t.push(p)}}else{let f=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let x=f,m=g-1;x<m;x+=c){let p=Xa(this,e,Hr,l,x,x+1);p&&t.push(p)}if(this.isLineLoop){let x=Xa(this,e,Hr,l,g-1,f);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Xa(s,e,t,n,i,r){let a=s.geometry.attributes.position;if(po.fromBufferAttribute(a,i),mo.fromBufferAttribute(a,r),t.distanceSqToSegment(po,mo,zl,Od)>n)return;zl.applyMatrix4(s.matrixWorld);let l=e.ray.origin.distanceTo(zl);if(!(l<e.near||l>e.far))return{distance:l,point:Od.clone().applyMatrix4(s.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:s}}var Bd=new P,zd=new P,go=class extends lr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)Bd.fromBufferAttribute(t,i),zd.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Bd.distanceTo(zd);e.setAttribute("lineDistance",new dt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},xo=class extends lr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},na=class extends Xt{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new oe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Hd=new Le,Gc=new nr,qa=new un,$a=new P,cr=class extends xt{constructor(e=new gt,t=new na){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),qa.copy(n.boundingSphere),qa.applyMatrix4(i),qa.radius+=r,e.ray.intersectsSphere(qa)===!1)return;Hd.copy(i).invert(),Gc.copy(e.ray).applyMatrix4(Hd);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let g=d,x=f;g<x;g++){let m=c.getX(g);$a.fromBufferAttribute(u,m),Vd($a,m,l,i,e,t,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let g=d,x=f;g<x;g++)$a.fromBufferAttribute(u,g),Vd($a,g,l,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Vd(s,e,t,n,i,r,a){let o=Gc.distanceSqToPoint(s);if(o<t){let l=new P;Gc.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Jt=class extends Ft{constructor(e,t,n,i,r,a,o,l,c){super(e,t,n,i,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var yo=class s extends gt{constructor(e=[new xe(0,-.5),new xe(.5,0),new xe(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=Ot(i,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/t,u=new P,d=new xe,f=new P,g=new P,x=new P,m=0,p=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:m=e[v+1].x-e[v].x,p=e[v+1].y-e[v].y,f.x=p*1,f.y=-m,f.z=p*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:l.push(x.x,x.y,x.z);break;default:m=e[v+1].x-e[v].x,p=e[v+1].y-e[v].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(g)}for(let v=0;v<=t;v++){let _=n+v*h*i,y=Math.sin(_),R=Math.cos(_);for(let T=0;T<=e.length-1;T++){u.x=e[T].x*y,u.y=e[T].y,u.z=e[T].x*R,a.push(u.x,u.y,u.z),d.x=v/t,d.y=T/(e.length-1),o.push(d.x,d.y);let E=l[3*T+0]*y,C=l[3*T+1],S=l[3*T+0]*R;c.push(E,C,S)}}for(let v=0;v<t;v++)for(let _=0;_<e.length-1;_++){let y=_+v*e.length,R=y,T=y+e.length,E=y+e.length+1,C=y+1;r.push(R,T,C),r.push(E,C,T)}this.setIndex(r),this.setAttribute("position",new dt(a,3)),this.setAttribute("uv",new dt(o,2)),this.setAttribute("normal",new dt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.points,e.segments,e.phiStart,e.phiLength)}};var wn=class s extends gt{constructor(e=1,t=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],d=[],f=[],g=0,x=[],m=n/2,p=0;v(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new dt(u,3)),this.setAttribute("normal",new dt(d,3)),this.setAttribute("uv",new dt(f,2));function v(){let y=new P,R=new P,T=0,E=(t-e)/n;for(let C=0;C<=r;C++){let S=[],M=C/r,I=M*(t-e)+e;for(let z=0;z<=i;z++){let F=z/i,V=F*l+o,Z=Math.sin(V),H=Math.cos(V);R.x=I*Z,R.y=-M*n+m,R.z=I*H,u.push(R.x,R.y,R.z),y.set(Z,E,H).normalize(),d.push(y.x,y.y,y.z),f.push(F,1-M),S.push(g++)}x.push(S)}for(let C=0;C<i;C++)for(let S=0;S<r;S++){let M=x[S][C],I=x[S+1][C],z=x[S+1][C+1],F=x[S][C+1];(e>0||S!==0)&&(h.push(M,I,F),T+=3),(t>0||S!==r-1)&&(h.push(I,z,F),T+=3)}c.addGroup(p,T,0),p+=T}function _(y){let R=g,T=new xe,E=new P,C=0,S=y===!0?e:t,M=y===!0?1:-1;for(let z=1;z<=i;z++)u.push(0,m*M,0),d.push(0,M,0),f.push(.5,.5),g++;let I=g;for(let z=0;z<=i;z++){let V=z/i*l+o,Z=Math.cos(V),H=Math.sin(V);E.x=S*H,E.y=m*M,E.z=S*Z,u.push(E.x,E.y,E.z),d.push(0,M,0),T.x=Z*.5+.5,T.y=H*.5*M+.5,f.push(T.x,T.y),g++}for(let z=0;z<i;z++){let F=R+z,V=I+z;y===!0?h.push(V,V+1,F):h.push(V+1,V,F),C+=3}c.addGroup(p,C,y===!0?1:2),p+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},hr=class s extends wn{constructor(e=1,t=1,n=32,i=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,i,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new s(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Gn=class s extends gt{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new P,d=new P,f=[],g=[],x=[],m=[];for(let p=0;p<=n;p++){let v=[],_=p/n,y=0;p===0&&a===0?y=.5/t:p===n&&l===Math.PI&&(y=-.5/t);for(let R=0;R<=t;R++){let T=R/t;u.x=-e*Math.cos(i+T*r)*Math.sin(a+_*o),u.y=e*Math.cos(a+_*o),u.z=e*Math.sin(i+T*r)*Math.sin(a+_*o),g.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),m.push(T+y,1-_),v.push(c++)}h.push(v)}for(let p=0;p<n;p++)for(let v=0;v<t;v++){let _=h[p][v+1],y=h[p][v],R=h[p+1][v],T=h[p+1][v+1];(p!==0||a>0)&&f.push(_,y,T),(p!==n-1||l<Math.PI)&&f.push(y,R,T)}this.setIndex(f),this.setAttribute("position",new dt(g,3)),this.setAttribute("normal",new dt(x,3)),this.setAttribute("uv",new dt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var _o=class extends Tt{static get type(){return"RawShaderMaterial"}constructor(e){super(e),this.isRawShaderMaterial=!0}},$t=class extends Xt{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new oe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Co,this.normalScale=new xe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},fn=class extends $t{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new xe(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ot(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new oe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new oe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new oe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},ds=class extends Xt{static get type(){return"MeshPhongMaterial"}constructor(e){super(),this.isMeshPhongMaterial=!0,this.color=new oe(16777215),this.specular=new oe(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Co,this.normalScale=new xe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rn,this.combine=Eo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var ci=class extends Xt{static get type(){return"MeshLambertMaterial"}constructor(e){super(),this.isMeshLambertMaterial=!0,this.color=new oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Co,this.normalScale=new xe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rn,this.combine=Eo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function Ya(s,e,t){return!s||!t&&s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function s_(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function r_(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function Gd(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let l=0;l!==e;++l)i[a++]=s[o+l]}return i}function _f(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push.apply(t,a)),r=s[i++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=s[i++];while(r!==void 0)}var Fi=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=t[++n],e<i)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let a=0;a!==i;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Wc=class extends Fi{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Pu,endingEnd:Pu}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,a=e+1,o=i[r],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case Lu:r=e,o=2*t-n;break;case Du:r=i.length-2,o=t+i[r]-i[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Lu:a=e,l=2*n-t;break;case Du:a=1,l=n+i[1]-i[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-t)/(i-t),x=g*g,m=x*g,p=-d*m+2*d*x-d*g,v=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*g+1,_=(-1-f)*m+(1.5+f)*x+.5*g,y=f*m-f*x;for(let R=0;R!==o;++R)r[R]=p*a[h+R]+v*a[c+R]+_*a[l+R]+y*a[u+R];return r}},Xc=class extends Fi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(i-t),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},qc=class extends Fi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},Tn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ya(t,this.TimeBufferType),this.values=Ya(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ya(e.times,Array),values:Ya(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new qc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Xc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Wc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Qs:t=this.InterpolantFactoryMethodDiscrete;break;case er:t=this.InterpolantFactoryMethodLinear;break;case hl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Qs;case this.InterpolantFactoryMethodLinear:return er;case this.InterpolantFactoryMethodSmooth:return hl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(i!==void 0&&s_(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===hl,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(i)l=!0;else{let u=o*n,d=u-n,f=u+n;for(let g=0;g!==n;++g){let x=t[u+g];if(x!==t[d+g]||x!==t[f+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*n,d=a*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};Tn.prototype.TimeBufferType=Float32Array;Tn.prototype.ValueBufferType=Float32Array;Tn.prototype.DefaultInterpolation=er;var Oi=class extends Tn{constructor(e,t,n){super(e,t,n)}};Oi.prototype.ValueTypeName="bool";Oi.prototype.ValueBufferType=Array;Oi.prototype.DefaultInterpolation=Qs;Oi.prototype.InterpolantFactoryMethodLinear=void 0;Oi.prototype.InterpolantFactoryMethodSmooth=void 0;var vo=class extends Tn{};vo.prototype.ValueTypeName="color";var hi=class extends Tn{};hi.prototype.ValueTypeName="number";var $c=class extends Fi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(i-t),c=e*o;for(let h=c+o;c!==h;c+=4)It.slerpFlat(r,0,a,c-o,a,c,l);return r}},ui=class extends Tn{InterpolantFactoryMethodLinear(e){return new $c(this.times,this.values,this.getValueSize(),e)}};ui.prototype.ValueTypeName="quaternion";ui.prototype.InterpolantFactoryMethodSmooth=void 0;var Bi=class extends Tn{constructor(e,t,n){super(e,t,n)}};Bi.prototype.ValueTypeName="string";Bi.prototype.ValueBufferType=Array;Bi.prototype.DefaultInterpolation=Qs;Bi.prototype.InterpolantFactoryMethodLinear=void 0;Bi.prototype.InterpolantFactoryMethodSmooth=void 0;var di=class extends Tn{};di.prototype.ValueTypeName="vector";var Mo=class{constructor(e="",t=-1,n=[],i=Lp){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=Nn(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(o_(n[a]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,a=n.length;r!==a;++r)t.push(Tn.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);let h=r_(l);l=Gd(l,1,h),c=Gd(c,1,h),!i&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new hi(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],h=c.name.match(r);if(h&&h.length>1){let u=h[1],d=i[u];d||(i[u]=d=[]),d.push(c)}}let a=[];for(let o in i)a.push(this.CreateFromMorphTargetSequence(o,i[o],t,n));return a}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,d,f,g,x){if(f.length!==0){let m=[],p=[];_f(f,m,p,g),m.length!==0&&x.push(new u(d,m,p))}},i=[],r=e.name||"default",a=e.fps||30,o=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let u=0;u<c.length;u++){let d=c[u].keys;if(!(!d||d.length===0))if(d[0].morphTargets){let f={},g;for(g=0;g<d.length;g++)if(d[g].morphTargets)for(let x=0;x<d[g].morphTargets.length;x++)f[d[g].morphTargets[x]]=-1;for(let x in f){let m=[],p=[];for(let v=0;v!==d[g].morphTargets.length;++v){let _=d[g];m.push(_.time),p.push(_.morphTarget===x?1:0)}i.push(new hi(".morphTargetInfluence["+x+"]",m,p))}l=f.length*a}else{let f=".bones["+t[u].name+"]";n(di,f+".position",d,"pos",i),n(ui,f+".quaternion",d,"rot",i),n(di,f+".scale",d,"scl",i)}}return i.length===0?null:new this(r,l,i,o)}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function a_(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return hi;case"vector":case"vector2":case"vector3":case"vector4":return di;case"color":return vo;case"quaternion":return ui;case"bool":case"boolean":return Oi;case"string":return Bi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function o_(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=a_(s.type);if(s.times===void 0){let t=[],n=[];_f(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}var Pi={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}},Yc=class{constructor(e,t,n){let i=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){o++,r===!1&&i.onStart!==void 0&&i.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null}}},l_=new Yc,fi=class{constructor(e){this.manager=e!==void 0?e:l_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};fi.DEFAULT_MATERIAL_NAME="__DEFAULT";var ni={},Zc=class extends Error{constructor(e,t){super(e),this.response=t}},ia=class extends fi{constructor(e){super(e)}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Pi.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(ni[e]!==void 0){ni[e].push({onLoad:t,onProgress:n,onError:i});return}ni[e]=[],ni[e].push({onLoad:t,onProgress:n,onError:i});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream=="undefined"||c.body===void 0||c.body.getReader===void 0)return c;let h=ni[e],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,g=f!==0,x=0,m=new ReadableStream({start(p){v();function v(){u.read().then(({done:_,value:y})=>{if(_)p.close();else{x+=y.byteLength;let R=new ProgressEvent("progress",{lengthComputable:g,loaded:x,total:f});for(let T=0,E=h.length;T<E;T++){let C=h[T];C.onProgress&&C.onProgress(R)}p.enqueue(y),v()}},_=>{p.error(_)})}}});return new Response(m)}else throw new Zc(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o===void 0)return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(o),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(g=>f.decode(g))}}}).then(c=>{Pi.add(e,c);let h=ni[e];delete ni[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onLoad&&f.onLoad(c)}}).catch(c=>{let h=ni[e];if(h===void 0)throw this.manager.itemError(e),c;delete ni[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var Kc=class extends fi{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Pi.get(e);if(a!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a;let o=Jr("img");function l(){h(),Pi.add(e,this),t&&t(this),r.manager.itemEnd(e)}function c(u){h(),i&&i(u),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(e),o.src=e,o}};var bo=class extends fi{constructor(e){super(e)}load(e,t,n,i){let r=new Ft,a=new Kc(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},ur=class extends xt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new oe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},dr=class extends ur{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(xt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new oe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Hl=new Le,Wd=new P,Xd=new P,sa=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new xe(512,512),this.map=null,this.mapPass=null,this.matrix=new Le,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new jr,this._frameExtents=new xe(1,1),this._viewportCount=1,this._viewports=[new et(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Wd.setFromMatrixPosition(e.matrixWorld),t.position.copy(Wd),Xd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Xd),t.updateMatrixWorld(),Hl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Hl),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Hl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Jc=class extends sa{constructor(){super(new wt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=tr*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},So=class extends ur{constructor(e,t,n=0,i=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(xt.DEFAULT_UP),this.updateMatrix(),this.target=new xt,this.distance=n,this.angle=i,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Jc}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},qd=new Le,Vr=new P,Vl=new P,jc=class extends sa{constructor(){super(new wt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new xe(4,2),this._viewportCount=6,this._viewports=[new et(2,1,1,1),new et(0,1,1,1),new et(3,1,1,1),new et(1,1,1,1),new et(3,0,1,1),new et(1,0,1,1)],this._cubeDirections=[new P(1,0,0),new P(-1,0,0),new P(0,0,1),new P(0,0,-1),new P(0,1,0),new P(0,-1,0)],this._cubeUps=[new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,0,1),new P(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Vr.setFromMatrixPosition(e.matrixWorld),n.position.copy(Vr),Vl.copy(n.position),Vl.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Vl),n.updateMatrixWorld(),i.makeTranslation(-Vr.x,-Vr.y,-Vr.z),qd.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(qd)}},fr=class extends ur{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new jc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Qc=class extends sa{constructor(){super(new Ui(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},pi=class extends ur{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(xt.DEFAULT_UP),this.updateMatrix(),this.target=new xt,this.shadow=new Qc}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var zi=class{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder!="undefined")return new TextDecoder().decode(e);let t="";for(let n=0,i=e.length;n<i;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var wo=class extends fi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap=="undefined"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch=="undefined"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Pi.get(e);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(c=>{t&&t(c),r.manager.itemEnd(e)}).catch(c=>{i&&i(c)});return}return setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a}let o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader;let l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Pi.add(e,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){i&&i(c),Pi.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});Pi.add(e,l),r.manager.itemStart(e)}};var To=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=$d(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=$d();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function $d(){return performance.now()}var xh="\\[\\]\\.:\\/",c_=new RegExp("["+xh+"]","g"),yh="[^"+xh+"]",h_="[^"+xh.replace("\\.","")+"]",u_=/((?:WC+[\/:])*)/.source.replace("WC",yh),d_=/(WCOD+)?/.source.replace("WCOD",h_),f_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",yh),p_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",yh),m_=new RegExp("^"+u_+d_+f_+p_+"$"),g_=["material","materials","bones","map"],eh=class{constructor(e,t,n){let i=n||ut.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ut=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(c_,"")}static parseTrackName(e){let t=m_.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);g_.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[i];if(a===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ut.Composite=eh;ut.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ut.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ut.prototype.GetterByBindingType=[ut.prototype._getValue_direct,ut.prototype._getValue_array,ut.prototype._getValue_arrayElement,ut.prototype._getValue_toArray];ut.prototype.SetterByBindingTypeAndVersioning=[[ut.prototype._setValue_direct,ut.prototype._setValue_direct_setNeedsUpdate,ut.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ut.prototype._setValue_array,ut.prototype._setValue_array_setNeedsUpdate,ut.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ut.prototype._setValue_arrayElement,ut.prototype._setValue_arrayElement_setNeedsUpdate,ut.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ut.prototype._setValue_fromArray,ut.prototype._setValue_fromArray_setNeedsUpdate,ut.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var tv=new Float32Array(1);typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:th}}));typeof window!="undefined"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=th);var vf="SKY TALON",oa={1:1,2:3,3:6,4:10,5:14},fs=20;function gr(s){let e=0;for(let t=1;t<s;t++)e+=Math.round(500*Math.pow(t,1.45));return e}function Mf(s){let e=1;for(;e<fs&&s>=gr(e+1);)e++;return e}var Mt=(s,e,t,n,i,r)=>({name:s,rof:e,dmg:t,spread:n,heat:i,ammo:r}),Wn=[{id:"sparrow",name:"F-5 Tigercat",tier:1,role:"Light Fighter",price:0,desc:"A forgiving trainer turned frontline fighter. Light, cheap and honest.",stats:{maxSpeed:250,accel:16,turn:46,roll:150,hp:100},gun:Mt("20mm Single",22,7,.006,.022,420),hard:[2,2],flares:8,shape:{L:14.4,R:.78,wide:1.25,wing:{type:"swept",span:3.5,root:3.6,tip:1,sweep:2,z:.5},tails:1,tailH:2.7,stab:{span:2.1,root:2,tip:.8,sweep:1.2},engines:2,intakes:"side",lerx:!0}},{id:"kite",name:"M-III Mirador",tier:1,role:"Light Interceptor",price:9e3,desc:"Classic tailless delta dart. Fast in a straight line, bleeds speed in turns.",stats:{maxSpeed:285,accel:18,turn:39,roll:135,hp:90},gun:Mt("23mm Twin",28,6,.008,.02,380),hard:[2,2],flares:6,shape:{L:15,R:.85,wing:{type:"delta",span:3.7,root:7.4,tip:.35,sweep:6.9,z:.38},tails:1,tailH:3.1,stab:null,engines:1,intakes:"side"}},{id:"kestrel",name:"F-16 Falconet",tier:2,role:"Multirole",price:28e3,desc:"Nimble single-engine multirole. A dogfighter that also hauls ordnance.",stats:{maxSpeed:300,accel:20,turn:52,roll:170,hp:120},gun:Mt("20mm Rotary",50,5,.007,.014,510),hard:[4,2],flares:10,shape:{L:15,R:.92,wide:1.25,wing:{type:"swept",span:4.2,root:4.9,tip:1,sweep:3.7,z:.43},tails:1,tailH:3.2,stab:{span:2.6,root:2.5,tip:.9,sweep:1.7},engines:1,intakes:"chin",lerx:!0}},{id:"javelin",name:"MiG-21 Fishhook",tier:2,role:"Interceptor",price:32e3,desc:"Needle-nosed speed machine built to run down bombers.",stats:{maxSpeed:350,accel:24,turn:40,roll:140,hp:115},gun:Mt("30mm Single",16,13,.006,.035,220),hard:[4,2],flares:8,shape:{L:15.5,R:.82,wing:{type:"delta",span:3.2,root:5.6,tip:.4,sweep:5,z:.42},tails:1,tailH:3,stab:{span:1.9,root:2.3,tip:.5,sweep:2},engines:1,intakes:"none"}},{id:"bulldog",name:"A-10 Razorback",tier:2,role:"Attacker",price:3e4,desc:"Slow, armored and angry. Carries a huge gun and twice the ordnance.",stats:{maxSpeed:215,accel:13,turn:44,roll:110,hp:220},gun:Mt("30mm Heavy Rotary",40,11,.012,.016,900),hard:[2,6],flares:14,attacker:!0,shape:{L:16.3,R:1,wing:{type:"straight",span:8.2,root:3.3,tip:2,sweep:.4,z:.36,dihedral:.5},tails:2,tailH:2.6,tailCant:0,tailX:2.7,stab:{span:2.9,root:2.2,tip:2,sweep:.1},engines:2,intakes:"pods"}},{id:"tempest",name:"F-14 Tomkat",tier:3,role:"Heavy Fighter",price:85e3,desc:"Big twin-engine fleet defender. Long legs, long-range missiles.",stats:{maxSpeed:345,accel:23,turn:50,roll:150,hp:160},gun:Mt("20mm Rotary",55,5.5,.007,.013,640),hard:[6,2],flares:12,shape:{L:19.1,R:1,wide:2.2,flat:.8,wing:{type:"swept",span:7.4,root:4.6,tip:1.5,sweep:3.4,z:.46},tails:2,tailH:3.3,tailCant:5,tailX:1.9,stab:{span:3.3,root:3.2,tip:1.1,sweep:2.4},engines:2,intakes:"side"}},{id:"fulmar",name:"MiG-29 Pivot",tier:3,role:"Air Superiority",price:9e4,desc:"Agile twin-engine frontline fighter with a vicious 30mm cannon.",stats:{maxSpeed:330,accel:24,turn:58,roll:180,hp:140},gun:Mt("30mm Single",25,12,.006,.026,300),hard:[4,2],flares:12,shape:{L:17.3,R:.95,wide:1.9,flat:.75,wing:{type:"swept",span:4.7,root:5.4,tip:1.3,sweep:3.9,z:.42},tails:2,tailH:3.4,tailCant:6,tailX:1.6,stab:{span:2.8,root:2.9,tip:1,sweep:2.1},engines:2,intakes:"under",lerx:!0}},{id:"rapier",name:"JAS-39 Gryphon",tier:3,role:"Delta Dogfighter",price:95e3,desc:"Canard delta with a razor-sharp instantaneous turn.",stats:{maxSpeed:320,accel:22,turn:62,roll:200,hp:125},gun:Mt("27mm Revolver",28,10,.005,.024,320),hard:[4,2],flares:10,shape:{L:14.1,R:.88,wing:{type:"delta",span:3.6,root:5.6,tip:.6,sweep:4.6,z:.46},tails:1,tailH:3.2,stab:null,canard:{span:1.7,root:1.9,tip:.5,sweep:1.4,z:.33},engines:1,intakes:"side"}},{id:"stormbird",name:"F/A-18 Wasp",tier:4,role:"Strike Fighter",price:21e4,desc:"Carrier-bred all-rounder. Excellent at slow speed, carries everything.",stats:{maxSpeed:340,accel:25,turn:60,roll:190,hp:165},gun:Mt("20mm Rotary",60,5.5,.006,.012,720),hard:[6,4],flares:16,shape:{L:17.1,R:.95,wide:1.6,wing:{type:"swept",span:5.2,root:4.4,tip:1.7,sweep:2.2,z:.47},tails:2,tailH:3.3,tailCant:20,tailX:1.15,stab:{span:3,root:2.7,tip:1.1,sweep:2},engines:2,intakes:"side",lerx:!0}},{id:"cobra",name:"Su-35 Outflanker",tier:4,role:"Supermaneuverable",price:24e4,desc:"Thrust-vectoring brawler. Nothing its size turns tighter.",stats:{maxSpeed:350,accel:26,turn:68,roll:185,hp:170},gun:Mt("30mm Single",27,12.5,.005,.024,340),hard:[6,2],flares:14,shape:{L:21.9,R:1,wide:2.1,flat:.75,wing:{type:"swept",span:6.3,root:6.2,tip:1.6,sweep:4.8,z:.42},tails:2,tailH:3.8,tailCant:0,tailX:2,stab:{span:3.3,root:3.3,tip:1.2,sweep:2.5},engines:2,intakes:"under",lerx:!0}},{id:"cyclone",name:"EF-2000 Cyclone",tier:4,role:"Canard Delta",price:25e4,desc:"Twin-engine canard delta. Blistering climb and supersonic agility.",stats:{maxSpeed:365,accel:28,turn:64,roll:210,hp:150},gun:Mt("27mm Revolver",30,10.5,.005,.022,380),hard:[6,2],flares:14,shape:{L:16,R:.95,wide:1.5,wing:{type:"delta",span:4.6,root:7,tip:.8,sweep:5.8,z:.4},tails:1,tailH:3.7,stab:null,canard:{span:2,root:1.9,tip:.6,sweep:1.5,z:.22},engines:2,intakes:"chin"}},{id:"wraith",name:"F-22 Talon",tier:5,role:"Stealth Fighter",price:52e4,desc:"Low-observable hunter. Enemies need far longer to lock it.",stats:{maxSpeed:380,accel:30,turn:66,roll:200,hp:180},stealth:1.8,gun:Mt("20mm Rotary",62,6,.005,.012,480),hard:[6,2],flares:16,shape:{L:18.9,R:1,wide:2.1,flat:.68,wing:{type:"diamond",span:5.6,root:8.2,tip:1.5,sweep:5.4,z:.36},tails:2,tailH:3,tailCant:28,tailX:1.7,stab:{span:3.3,root:3.6,tip:1.2,sweep:2.6},engines:2,intakes:"side"}},{id:"spectre",name:"Su-57 Outlaw",tier:5,role:"Stealth Brawler",price:56e4,desc:"Huge, fast and absurdly agile. A knife-fighter in stealth clothing.",stats:{maxSpeed:375,accel:31,turn:72,roll:210,hp:185},stealth:1.4,gun:Mt("30mm Single",30,13,.005,.022,300),hard:[6,4],flares:16,shape:{L:20.1,R:1,wide:2.3,flat:.62,wing:{type:"diamond",span:5.9,root:8.6,tip:1.4,sweep:6,z:.36},tails:2,tailH:2.6,tailCant:26,tailX:2,stab:{span:2.9,root:3,tip:1,sweep:2.4},engines:2,intakes:"under",lerx:!0}},{id:"seraph",name:"J-20 Wyvern",tier:5,role:"Stealth Interceptor",price:75e4,desc:"Long-range stealth canard delta. The best there is.",stats:{maxSpeed:400,accel:33,turn:70,roll:220,hp:200},stealth:1.6,gun:Mt("25mm Gatling",65,7,.004,.011,600),hard:[6,4],flares:18,shape:{L:20.4,R:1,wide:2,flat:.68,wing:{type:"diamond",span:5.4,root:8,tip:1,sweep:6.2,z:.42},tails:2,tailH:2.6,tailCant:30,tailX:1.7,stab:null,canard:{span:2.4,root:2.6,tip:.6,sweep:2,z:.27},engines:2,intakes:"side"}},{id:"spook",name:"F-4 Spook",tier:2,role:"Heavy Fighter",price:34e3,desc:"Big, loud twin-engine brute. Not agile, but fast, tough and heavily armed.",stats:{maxSpeed:330,accel:22,turn:42,roll:130,hp:150},gun:Mt("20mm Rotary",50,5,.008,.014,640),hard:[4,4],flares:10,shape:{L:19.2,R:1,wide:1.5,wing:{type:"swept",span:5.2,root:6,tip:1.4,sweep:4.6,z:.42,dihedral:.5},tails:1,tailH:3.3,stab:{span:2.7,root:2.6,tip:.9,sweep:2},engines:2,intakes:"side"}},{id:"aquila",name:"F-15 Aquila",tier:3,role:"Air Superiority",price:98e3,desc:"Huge wing, huge thrust. Climbs like a rocket and carries a full missile load.",stats:{maxSpeed:355,accel:26,turn:55,roll:165,hp:155},gun:Mt("20mm Rotary",55,5.5,.006,.013,940),hard:[6,2],flares:12,shape:{L:19.4,R:1,wide:2,flat:.8,wing:{type:"swept",span:5.5,root:6.6,tip:1.6,sweep:4.4,z:.4},tails:2,tailH:3.7,tailCant:0,tailX:1.7,stab:{span:3.2,root:3.2,tip:1.1,sweep:2.4},engines:2,intakes:"side"}},{id:"oasis",name:"M-2000 Oasis",tier:3,role:"Delta Interceptor",price:88e3,desc:"Refined tailless delta. Superb instantaneous turn, quick off the mark.",stats:{maxSpeed:340,accel:24,turn:60,roll:195,hp:120},gun:Mt("30mm Twin",30,10,.006,.024,250),hard:[4,2],flares:10,shape:{L:14.4,R:.88,wing:{type:"delta",span:4.1,root:7.2,tip:.4,sweep:6.6,z:.36},tails:1,tailH:3.3,stab:null,engines:1,intakes:"side"}},{id:"squall",name:"Raf-M Squall",tier:4,role:"Omnirole",price:23e4,desc:"Twin-engine canard delta that does everything well and carries a lot.",stats:{maxSpeed:350,accel:26,turn:65,roll:205,hp:155},gun:Mt("30mm Revolver",40,9,.005,.02,125),hard:[6,4],flares:14,shape:{L:15.3,R:.92,wide:1.5,wing:{type:"delta",span:4.6,root:6.6,tip:.8,sweep:5.2,z:.42},tails:1,tailH:3.5,stab:null,canard:{span:1.8,root:1.9,tip:.6,sweep:1.4,z:.3},engines:2,intakes:"side"}},{id:"bolt",name:"F-35 Thunderclap",tier:4,role:"Stealth Multirole",price:26e4,desc:"Single-engine stealth strike fighter. Hard to lock, superb sensors.",stats:{maxSpeed:335,accel:25,turn:58,roll:180,hp:175},stealth:1.5,gun:Mt("25mm Gatling",55,6.5,.005,.014,180),hard:[4,4],flares:16,shape:{L:15.7,R:1.05,wide:1.9,flat:.8,wing:{type:"diamond",span:4.4,root:6,tip:1.2,sweep:3.8,z:.42},tails:2,tailH:2.7,tailCant:22,tailX:1.4,stab:{span:2.7,root:3,tip:1,sweep:2},engines:1,intakes:"side"}},{id:"gambit",name:"Su-75 Gambit",tier:4,role:"Light Stealth",price:245e3,desc:"Single-engine stealth fighter with a V-tail. Light, quick and sneaky.",stats:{maxSpeed:355,accel:27,turn:63,roll:200,hp:150},stealth:1.4,gun:Mt("30mm Single",27,12.5,.005,.024,150),hard:[6,2],flares:14,shape:{L:17.5,R:1,wide:1.8,flat:.72,wing:{type:"diamond",span:5,root:7.4,tip:1.2,sweep:5.4,z:.38},tails:2,tailH:3,tailCant:34,tailX:1.3,stab:null,engines:1,intakes:"chin"}},{id:"widow",name:"YF-23 Grey Widow",tier:5,role:"Stealth Prototype",price:64e4,desc:"The prototype that lost the contest but not the argument. Fastest stealth jet in the hangar.",stats:{maxSpeed:405,accel:32,turn:64,roll:195,hp:180},stealth:1.9,gun:Mt("20mm Rotary",62,6,.005,.012,500),hard:[6,2],flares:16,shape:{L:20.6,R:1,wide:2.2,flat:.6,wing:{type:"diamond",span:5.8,root:9.6,tip:.9,sweep:5.6,z:.34},tails:2,tailH:3.4,tailCant:48,tailX:1.9,stab:null,engines:2,intakes:"under"}},{id:"phantasm",name:"F-47 Phantasm",tier:5,role:"Sixth Generation",price:9e5,desc:"Tailless sixth-generation air-dominance fighter. Nearly invisible and unmatched.",stats:{maxSpeed:410,accel:34,turn:71,roll:225,hp:210},stealth:2.1,gun:Mt("25mm Gatling",66,7,.004,.011,600),hard:[6,4],flares:18,shape:{L:20,R:1,wide:2.4,flat:.58,wing:{type:"diamond",span:6.6,root:10,tip:.8,sweep:7.4,z:.32,dihedral:.3},tails:0,tailH:2,stab:null,canard:{span:2,root:2.2,tip:.5,sweep:1.8,z:.24},engines:2,intakes:"side"}}];Wn.sort((s,e)=>s.tier-e.tier);var jt=Object.fromEntries(Wn.map(s=>[s.id,s])),bf=[{id:"engine",name:"Engine",desc:"+4% top speed & acceleration per level"},{id:"airframe",name:"Airframe",desc:"+4% turn & roll rate per level"},{id:"armor",name:"Armor",desc:"+8% hit points per level"},{id:"avionics",name:"Avionics",desc:"Faster locks, longer lock range"},{id:"gun",name:"Gun",desc:"+6% gun damage, slower overheat"}],la=5;function Lo(s,e){return Math.round(1200*s.tier*s.tier*(e+1)*.9)}function Do(s,e={}){let t=e.engine||0,n=e.airframe||0,i=e.armor||0,r=e.avionics||0,a=e.gun||0,o=s.stats;return{maxSpeed:o.maxSpeed*(1+.04*t),accel:o.accel*(1+.04*t),turn:o.turn*(1+.04*n)*Math.PI/180,roll:o.roll*(1+.04*n)*Math.PI/180,hp:Math.round(o.hp*1.6*(1+.08*i)),corner:o.maxSpeed*.5,stall:Math.max(45,o.maxSpeed*.2),lockTime:1-.07*r,lockRange:1+.05*r,gunDmg:1+.06*a,gunHeat:1-.07*a,stealth:s.stealth||1}}function Sf(s,e){let t=Do(s,e);return{Speed:Math.min(1,(t.maxSpeed-180)/260),Agility:Math.min(1,(t.turn*180/Math.PI-30)/58),Firepower:Math.min(1,s.gun.rof*s.gun.dmg*t.gunDmg/520*.6+(s.hard[0]+s.hard[1])/10*.4),Armor:Math.min(1,t.hp/480)}}var mr=Math.PI/180,an={ir1:{id:"ir1",name:"AAM-9 Viper",kind:"ir",short:"IR",desc:"Short-range heat-seeker. Easily fooled by flares.",range:3200,lockTime:1.3,cone:22*mr,turn:1.5,speed:780,burn:4,dmg:75,flareRes:.35,price:0,level:1,per:1},ir2:{id:"ir2",name:"AAM-12 Adder",kind:"ir",short:"IR+",desc:"Improved seeker and motor. Harder to shake.",range:4200,lockTime:1.1,cone:28*mr,turn:1.9,speed:860,burn:5,dmg:85,flareRes:.55,price:18e3,level:4,per:1},ir3:{id:"ir3",name:"AAM-X Talon",kind:"ir",short:"IR-X",desc:"High off-boresight dogfight missile. Lock almost anything in view.",range:4800,lockTime:.8,cone:48*mr,turn:2.6,speed:900,burn:5,dmg:90,flareRes:.7,price:7e4,level:9,per:1},rd1:{id:"rd1",name:"RAM-7 Lance",kind:"radar",short:"RDR",desc:"Medium-range radar missile. Long reach, wide turns.",range:7e3,lockTime:2.4,cone:16*mr,turn:1.1,speed:950,burn:7,dmg:95,flareRes:.7,price:12e3,level:3,per:1},rd2:{id:"rd2",name:"RAM-120 Halberd",kind:"radar",short:"RDR+",desc:"Active radar missile. Longest reach in the armory.",range:1e4,lockTime:1.8,cone:20*mr,turn:1.5,speed:1050,burn:9,dmg:105,flareRes:.82,price:55e3,level:8,per:1},rk:{id:"rk",name:"RP-70 Rocket Pod",kind:"rocket",short:"RKT",desc:"Unguided rockets. Six per pylon, ripple-fired.",speed:700,dmg:60,blast:22,price:0,level:1,per:6},bomb:{id:"bomb",name:"GB-82 Bomb",kind:"bomb",short:"BOMB",desc:"Free-fall bomb with a wide blast. Watch the impact marker.",dmg:380,blast:70,price:8e3,level:2,per:1},agm:{id:"agm",name:"AGM-65 Mauler",kind:"agm",short:"AGM",desc:"Guided air-to-ground missile. Lock a ground target and fire.",range:6e3,lockTime:1.2,cone:25*mr,turn:1.6,speed:620,burn:8,dmg:420,blast:30,flareRes:1,price:26e3,level:5,per:1}},wf=["ir1","ir2","ir3","rd1","rd2"],Tf=["rk","bomb","agm","ir1","ir2","rd1","rd2"],_h={id:"sam",name:"SAM",kind:"radar",range:6500,turn:1.25,speed:900,burn:7,dmg:80,flareRes:.55},ps=[{id:"grey",name:"Service Grey",c:[9279395,7568778,2962752],price:0},{id:"navy",name:"Deep Navy",c:[3097187,2372688,14212582],price:2500},{id:"desert",name:"Desert Tan",c:[12757112,10125912,4864546],price:2500},{id:"forest",name:"Forest Green",c:[5073733,3756602,13218411],price:2500},{id:"arctic",name:"Arctic White",c:[15133680,12043216,3832009],price:4e3},{id:"aggressor",name:"Aggressor Blue",c:[4028868,9418470,1780292],price:6e3},{id:"crimson",name:"Crimson Ace",c:[10693162,3816772,15777856],price:9e3},{id:"night",name:"Night Stalker",c:[2369582,1448221,8029585],price:9e3},{id:"tiger",name:"Tiger Meet",c:[14849322,2301980,2301980],price:14e3},{id:"violet",name:"Violet Storm",c:[5914511,3351642,4841680],price:14e3},{id:"gold",name:"Golden Eagle",c:[13938487,9071898,1842204],price:4e4},{id:"chrome",name:"Bare Metal",c:[13620956,11187389,12729147],price:25e3},{id:"ghost",name:"Ghost Grey (USAF air superiority)",c:[10134445,8358550,6121330],price:5e3},{id:"haveglass",name:"Have Glass (radar-absorbent grey)",c:[5133143,4540749,3027252],price:12e3},{id:"navyhv",name:"Navy High-Vis (gull grey, black tail)",c:[12173250,14935523,1382170],price:8e3},{id:"sea",name:"Southeast Asia (green & tan)",c:[5991230,9402958,3095850],price:6e3},{id:"flanker",name:"Flanker Blue (sky-blue splinter)",c:[8366537,5209510,14674416],price:8e3},{id:"aggdesert",name:"Desert Aggressor (sand & brown)",c:[13216892,9069120,6178352],price:8e3},{id:"eurogrey",name:"Euro Grey (NATO low-vis)",c:[8226188,7107707,10134184],price:5e3},{id:"splinter",name:"Arctic Splinter (aggressor)",c:[15265007,6127523,1976888],price:1e4},{id:"jolly",name:"Black Tail Squadron (grey, black fins, gold)",c:[10397099,1710878,14725690],price:15e3},{id:"blueang",name:"Display Team Blue & Gold",c:[1916810,1916810,15909424],price:3e4},{id:"redarrow",name:"Display Team Red",c:[12852772,12852772,16053492],price:3e4}],ms=[{id:"white",name:"White",c:16777215,price:0},{id:"red",name:"Red",c:16732224,price:3e3},{id:"blue",name:"Blue",c:5284095,price:3e3},{id:"green",name:"Green",c:6348912,price:3e3},{id:"gold",name:"Gold",c:16762944,price:6e3},{id:"purple",name:"Purple",c:12611839,price:6e3}],No=[{id:"none",name:"None",price:0},{id:"star",name:"Star",price:1500},{id:"bolt",name:"Lightning",price:1500},{id:"chevron",name:"Chevrons",price:1500},{id:"talon",name:"Talon",price:5e3},{id:"skull",name:"Jolly Roger",price:8e3}],Ef={ALLJETS:{desc:"All aircraft unlocked",apply:s=>{s.cheats.allJets=!0}},ALLMISSIONS:{desc:"All campaign missions and special operations unlocked",apply:s=>{s.cheats.allMissions=!0}},INFINITECASH:{desc:"Infinite credits",apply:s=>{s.cheats.infinite=!0}},ARSENAL:{desc:"All weapons, paints, trails and emblems unlocked",apply:s=>{s.cheats.allGear=!0}},MAXHANGAR:{desc:`Hangar level raised to ${fs}`,apply:s=>{s.xp=Math.max(s.xp,gr(fs))}},IRONHIDE:{desc:"Invulnerability toggled",apply:s=>{s.cheats.god=!s.cheats.god},toggle:"god"},WINCHESTER:{desc:"Unlimited ammunition toggled",apply:s=>{s.cheats.ammo=!s.cheats.ammo},toggle:"ammo"},TALONMASTER:{desc:"Everything unlocked",apply:s=>{Object.assign(s.cheats,{allJets:!0,allMissions:!0,infinite:!0,allGear:!0}),s.xp=Math.max(s.xp,gr(fs))}},BONUS50K:{desc:"+50,000 credits (one time)",once:!0,apply:s=>{s.credits+=5e4}},NOCHEATS:{desc:"All cheats switched off",apply:s=>{s.cheats={}}}},Vi=[{id:"rookie",name:"Rookie",skill:.25,mult:.8},{id:"veteran",name:"Veteran",skill:.55,mult:1.2},{id:"ace",name:"Ace",skill:.85,mult:1.8}];function Af(s){return s=Math.max(1,Math.min(5,s)),Wn.filter(e=>e.tier===s&&!e.attacker).map(e=>e.id)}var Rf="skytalon_save_v1";function xr(){return{credits:6e3,xp:0,current:"sparrow",jets:{sparrow:ca()},weapons:{ir1:!0,rk:!0},paints:{grey:!0},trails:{white:!0},emblems:{none:!0},campaign:{},special:{},cheats:{},usedCodes:{},stats:{kills:0,ground:0,sorties:0,wins:0,bestWave:0},settings:{controls:"easy",speed:"boost",invertY:!1,mouse:!1,sound:!0,fps:"ontouchstart"in globalThis||globalThis.navigator&&navigator.maxTouchPoints>0?30:60,quality:"ontouchstart"in globalThis||globalThis.navigator&&navigator.maxTouchPoints>0?1:2,touch:"auto",sens:1,difficulty:"normal"}}}function ca(){return{up:{},paint:"grey",trail:"white",emblem:"none",a:"ir1",b:"rk"}}var re={s:xr(),load(){try{let s=localStorage.getItem(Rf);if(s){let e=JSON.parse(s),t=xr();this.s=Object.assign(t,e),this.s.settings=Object.assign(xr().settings,e.settings||{}),this.s.stats=Object.assign(xr().stats,e.stats||{}),this.s.cheats=e.cheats||{}}}catch{this.s=xr()}this.s.jets[this.s.current]||(this.s.current=Object.keys(this.s.jets)[0]||"sparrow"),this.s.jets.sparrow||(this.s.jets.sparrow=ca())},store(){try{localStorage.setItem(Rf,JSON.stringify(this.s))}catch{}},reset(){this.s=xr(),this.store()},get level(){return Mf(this.s.xp)},get credits(){return this.s.cheats.infinite?1/0:this.s.credits},creditsText(){return this.s.cheats.infinite?"\u221E":Math.floor(this.s.credits).toLocaleString("en-US")},canAfford(s){return this.s.cheats.infinite||this.s.credits>=s},spend(s){return this.canAfford(s)?(this.s.cheats.infinite||(this.s.credits-=s),this.store(),!0):!1},earn(s,e){let t=this.level;this.s.credits+=s,this.s.xp+=e;let n=this.level,i=0;for(let r=t+1;r<=n;r++)i+=2e3*r;return this.s.credits+=i,this.store(),{leveled:n>t,level:n,bonus:i}},ownsJet(s){return!!this.s.cheats.allJets||!!this.s.jets[s]},jetState(s){if(!this.s.jets[s])if(this.s.cheats.allJets)this.s.jets[s]=ca();else return ca();return this.s.jets[s]},jetLocked(s){return!this.s.cheats.allJets&&this.level<oa[jt[s].tier]},buyJet(s){let e=jt[s];return this.ownsJet(s)||this.jetLocked(s)||!this.spend(e.price)?!1:(this.s.jets[s]=ca(),this.store(),!0)},selectJet(s){this.ownsJet(s)&&(this.jetState(s),this.s.current=s,this.store())},currentJet(){return jt[this.s.current]||Wn[0]},upgrade(s,e){let t=this.jetState(s),n=t.up[e]||0;return n>=la||!this.spend(Lo(jt[s],n))?!1:(t.up[e]=n+1,this.store(),!0)},_owns(s,e){return!!this.s.cheats.allGear||!!this.s[s][e]},ownsWeapon(s){return this._owns("weapons",s)},ownsPaint(s){return this._owns("paints",s)},ownsTrail(s){return this._owns("trails",s)},ownsEmblem(s){return this._owns("emblems",s)},weaponLocked(s){return!this.s.cheats.allGear&&this.level<an[s].level},buy(s,e,t){return this._owns(s,e)?!0:this.spend(t)?(this.s[s][e]=!0,this.store(),!0):!1},stars(s){return this.s.campaign[s]||0},setStars(s,e){e>(this.s.campaign[s]||0)&&(this.s.campaign[s]=e),this.store()},redeem(s){let e=String(s||"").trim().toUpperCase().replace(/[\s-]/g,""),t=Ef[e];if(!t)return{ok:!1,msg:"Invalid code."};if(t.once&&this.s.usedCodes[e])return{ok:!1,msg:"Code already redeemed."};t.apply(this.s),this.s.usedCodes[e]=!0,this.store();let n=t.desc;return t.toggle&&(n+=this.s.cheats[t.toggle]?" \u2014 ON":" \u2014 OFF"),{ok:!0,msg:n}}};function vh(s,e=!1){let t=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},a={},o=s[0].morphTargetsRelative,l=new gt,c=0;for(let h=0;h<s.length;++h){let u=s[h],d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[f]===void 0&&(a[f]=[]),a[f].push(u.morphAttributes[f])}if(e){let f;if(t)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(t){let h=0,u=[];for(let d=0;d<s.length;++d){let f=s[d].index;for(let g=0;g<f.count;++g)u.push(f.getX(g)+h);h+=s[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Cf(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let x=0;x<a[h].length;++x)f.push(a[h][x][d]);let g=Cf(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function Cf(s){let e,t,n,i=-1,r=0;for(let c=0;c<s.length;++c){let h=s[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let a=new e(r),o=new st(a,t,n),l=0;for(let c=0;c<s.length;++c){let h=s[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let d=0,f=h.count;d<f;d++)for(let g=0;g<t;g++){let x=h.getComponent(d,g);o.setComponent(d+u,g,x)}}else a.set(h.array,l);l+=h.count*t}return i!==void 0&&(o.gpuType=i),o}function If(s,e=1e-4){e=Math.max(e,Number.EPSILON);let t={},n=s.getIndex(),i=s.getAttribute("position"),r=n?n.count:i.count,a=0,o=Object.keys(s.attributes),l={},c={},h=[],u=["getX","getY","getZ","getW"],d=["setX","setY","setZ","setW"];for(let v=0,_=o.length;v<_;v++){let y=o[v],R=s.attributes[y];l[y]=new R.constructor(new R.array.constructor(R.count*R.itemSize),R.itemSize,R.normalized);let T=s.morphAttributes[y];T&&(c[y]||(c[y]=[]),T.forEach((E,C)=>{let S=new E.array.constructor(E.count*E.itemSize);c[y][C]=new E.constructor(S,E.itemSize,E.normalized)}))}let f=e*.5,g=Math.log10(1/e),x=Math.pow(10,g),m=f*x;for(let v=0;v<r;v++){let _=n?n.getX(v):v,y="";for(let R=0,T=o.length;R<T;R++){let E=o[R],C=s.getAttribute(E),S=C.itemSize;for(let M=0;M<S;M++)y+=`${~~(C[u[M]](_)*x+m)},`}if(y in t)h.push(t[y]);else{for(let R=0,T=o.length;R<T;R++){let E=o[R],C=s.getAttribute(E),S=s.morphAttributes[E],M=C.itemSize,I=l[E],z=c[E];for(let F=0;F<M;F++){let V=u[F],Z=d[F];if(I[Z](a,C[V](_)),S)for(let H=0,ee=S.length;H<ee;H++)z[H][Z](a,S[H][V](_))}}t[y]=a,h.push(a),a++}}let p=s.clone();for(let v in s.attributes){let _=l[v];if(p.setAttribute(v,new _.constructor(_.array.slice(0,a*_.itemSize),_.itemSize,_.normalized)),v in c)for(let y=0;y<c[v].length;y++){let R=c[v][y];p.morphAttributes[v][y]=new R.constructor(R.array.slice(0,a*R.itemSize),R.itemSize,R.normalized)}}return p.setIndex(h),p}function Mh(s,e){if(e===af)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===aa||e===Ro){let t=s.getIndex();if(t===null){let a=[],o=s.getAttribute("position");if(o!==void 0){for(let l=0;l<o.count;l++)a.push(l);s.setIndex(a),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=t.count-2,i=[];if(e===aa)for(let a=1;a<=n;a++)i.push(t.getX(0)),i.push(t.getX(a)),i.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(i.push(t.getX(a)),i.push(t.getX(a+1)),i.push(t.getX(a+2))):(i.push(t.getX(a+2)),i.push(t.getX(a+1)),i.push(t.getX(a)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}var Uo=class extends fi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Rh(t)}),this.register(function(t){return new Ch(t)}),this.register(function(t){return new Oh(t)}),this.register(function(t){return new Bh(t)}),this.register(function(t){return new zh(t)}),this.register(function(t){return new Ph(t)}),this.register(function(t){return new Lh(t)}),this.register(function(t){return new Dh(t)}),this.register(function(t){return new Nh(t)}),this.register(function(t){return new Ah(t)}),this.register(function(t){return new Uh(t)}),this.register(function(t){return new Ih(t)}),this.register(function(t){return new Fh(t)}),this.register(function(t){return new kh(t)}),this.register(function(t){return new Th(t)}),this.register(function(t){return new Hh(t)}),this.register(function(t){return new Vh(t)})}load(e,t,n,i){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let c=zi.extractUrlBase(e);a=zi.resolveURL(c,this.path)}else a=zi.extractUrlBase(e);this.manager.itemStart(e);let o=function(c){i?i(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new ia(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,a,function(h){t(h),r.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r,a={},o={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Uf){try{a[qe.KHR_BINARY_GLTF]=new Gh(e)}catch(u){i&&i(u);return}r=JSON.parse(a[qe.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Kh(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(u){case qe.KHR_MATERIALS_UNLIT:a[u]=new Eh;break;case qe.KHR_DRACO_MESH_COMPRESSION:a[u]=new Wh(r,this.dracoLoader);break;case qe.KHR_TEXTURE_TRANSFORM:a[u]=new Xh;break;case qe.KHR_MESH_QUANTIZATION:a[u]=new qh;break;default:d.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}};function x_(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}var qe={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Th=class{constructor(e){this.parser=e,this.name=qe.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,h=new oe(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],Yt);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new pi(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new fr(h),c.distance=u;break;case"spot":c=new So(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),c.decay=2,gi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),i=Promise.resolve(c),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}},Eh=class{constructor(){this.name=qe.KHR_MATERIALS_UNLIT}getMaterialType(){return ot}extendParams(e,t,n){let i=[];e.color=new oe(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],Yt),e.opacity=a[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,Ct))}return Promise.all(i)}},Ah=class{constructor(e){this.parser=e,this.name=qe.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},Rh=class{constructor(e){this.parser=e,this.name=qe.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:fn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){let o=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new xe(o,o)}return Promise.all(r)}},Ch=class{constructor(e){this.parser=e,this.name=qe.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:fn}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},Ih=class{constructor(e){this.parser=e,this.name=qe.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:fn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(r)}},Ph=class{constructor(e){this.parser=e,this.name=qe.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:fn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new oe(0,0,0),t.sheenRoughness=0,t.sheen=1;let a=i.extensions[this.name];if(a.sheenColorFactor!==void 0){let o=a.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],Yt)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",a.sheenColorTexture,Ct)),a.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(r)}},Lh=class{constructor(e){this.parser=e,this.name=qe.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:fn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",a.transmissionTexture)),Promise.all(r)}},Dh=class{constructor(e){this.parser=e,this.name=qe.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:fn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];t.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;let o=a.attenuationColor||[1,1,1];return t.attenuationColor=new oe().setRGB(o[0],o[1],o[2],Yt),Promise.all(r)}},Nh=class{constructor(e){this.parser=e,this.name=qe.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:fn}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},Uh=class{constructor(e){this.parser=e,this.name=qe.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:fn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];t.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",a.specularTexture));let o=a.specularColorFactor||[1,1,1];return t.specularColor=new oe().setRGB(o[0],o[1],o[2],Yt),a.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",a.specularColorTexture,Ct)),Promise.all(r)}},kh=class{constructor(e){this.parser=e,this.name=qe.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:fn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];return t.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",a.bumpTexture)),Promise.all(r)}},Fh=class{constructor(e){this.parser=e,this.name=qe.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:fn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",a.anisotropyTexture)),Promise.all(r)}},Oh=class{constructor(e){this.parser=e,this.name=qe.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},Bh=class{constructor(e){this.parser=e,this.name=qe.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=i.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,a.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},zh=class{constructor(e){this.parser=e,this.name=qe.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=i.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,a.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Hh=class{constructor(e){this.name=qe.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let l=i.byteOffset||0,c=i.byteLength||0,h=i.count,u=i.byteStride,d=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,d,i.mode,i.filter).then(function(f){return f.buffer}):a.ready.then(function(){let f=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(f),h,u,d,i.mode,i.filter),f})})}else return null}},Vh=class{constructor(e){this.name=qe.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let c of i.primitives)if(c.mode!==En.TRIANGLES&&c.mode!==En.TRIANGLE_STRIP&&c.mode!==En.TRIANGLE_FAN&&c.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],l={};for(let c in a)o.push(this.parser.getDependency("accessor",a[c]).then(h=>(l[c]=h,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],d=c[0].count,f=[];for(let g of u){let x=new Le,m=new P,p=new It,v=new P(1,1,1),_=new or(g.geometry,g.material,d);for(let y=0;y<d;y++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,y),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,y),l.SCALE&&v.fromBufferAttribute(l.SCALE,y),_.setMatrixAt(y,x.compose(m,p,v));for(let y in l)if(y==="_COLOR_0"){let R=l[y];_.instanceColor=new us(R.array,R.itemSize,R.normalized)}else y!=="TRANSLATION"&&y!=="ROTATION"&&y!=="SCALE"&&g.geometry.setAttribute(y,l[y]);xt.prototype.copy.call(_,g),this.parser.assignFinalMaterial(_),f.push(_)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}},Uf="glTF",ha=12,Pf={JSON:1313821514,BIN:5130562},Gh=class{constructor(e){this.name=qe.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,ha),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Uf)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-ha,r=new DataView(e,ha),a=0;for(;a<i;){let o=r.getUint32(a,!0);a+=4;let l=r.getUint32(a,!0);if(a+=4,l===Pf.JSON){let c=new Uint8Array(e,ha+a,o);this.content=n.decode(c)}else if(l===Pf.BIN){let c=ha+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Wh=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=qe.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(let h in a){let u=Yh[h]||h.toLowerCase();o[u]=a[h]}for(let h in e.attributes){let u=Yh[h]||h.toLowerCase();if(a[h]!==void 0){let d=n.accessors[e.attributes[h]],f=yr[d.componentType];c[u]=f.name,l[u]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,d){i.decodeDracoFile(h,function(f){for(let g in f.attributes){let x=f.attributes[g],m=l[g];m!==void 0&&(x.normalized=m)}u(f)},o,c,Yt,d)})})}},Xh=class{constructor(){this.name=qe.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},qh=class{constructor(){this.name=qe.KHR_MESH_QUANTIZATION}},ko=class extends Fi{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let a=0;a!==i;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,h=i-t,u=(n-t)/h,d=u*u,f=d*u,g=e*c,x=g-c,m=-2*f+3*d,p=f-d,v=1-m,_=p-d+u;for(let y=0;y!==o;y++){let R=a[x+y+o],T=a[x+y+l]*h,E=a[g+y+o],C=a[g+y]*h;r[y]=v*R+_*T+m*E+p*C}return r}},y_=new It,$h=class extends ko{interpolate_(e,t,n,i){let r=super.interpolate_(e,t,n,i);return y_.fromArray(r).normalize().toArray(r),r}},En={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},yr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Lf={9728:Wt,9729:nn,9984:oh,9985:Xr,9986:Gs,9987:zn},Df={33071:ri,33648:Zr,10497:Sn},bh={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Yh={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Gi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},__={CUBICSPLINE:void 0,LINEAR:er,STEP:Qs},Sh={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function v_(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new $t({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Mn})),s.DefaultMaterial}function gs(s,e,t){for(let n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function gi(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function M_(s,e,t){let n=!1,i=!1,r=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let a=[],o=[],l=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(n){let d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):s.attributes.position;a.push(d)}if(i){let d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):s.attributes.normal;o.push(d)}if(r){let d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):s.attributes.color;l.push(d)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],d=c[2];return n&&(s.morphAttributes.position=h),i&&(s.morphAttributes.normal=u),r&&(s.morphAttributes.color=d),s.morphTargetsRelative=!0,s})}function b_(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function S_(s){let e,t=s.extensions&&s.extensions[qe.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+wh(t.attributes):e=s.indices+":"+wh(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+wh(s.targets[n]);return e}function wh(s){let e="",t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function Zh(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function w_(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var T_=new Le,Kh=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new x_,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,a=-1;if(typeof navigator!="undefined"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let l=o.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap=="undefined"||n&&i<17||r&&a<98?this.textureLoader=new bo(this.options.manager):this.textureLoader=new wo(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new ia(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][i.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:i.asset,parser:n,userData:{}};return gs(r,o,i),gi(o,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(let l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){let a=t[i].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let i=0,r=e.length;i<r;i++){let a=e[i];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),r=(a,o)=>{let l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(let[c,h]of a.children.entries())r(h,o.children[c])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[qe.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,a){n.load(zi.resolveURL(t.uri,i.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let a=bh[i.type],o=yr[i.componentType],l=i.normalized===!0,c=new o(i.count*a);return Promise.resolve(new st(c,a,l))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],l=bh[i.type],c=yr[i.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,d=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,g=i.normalized===!0,x,m;if(f&&f!==u){let p=Math.floor(d/f),v="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count,_=t.cache.get(v);_||(x=new c(o,p*f,i.count*f/h),_=new rr(x,f/h),t.cache.add(v,_)),m=new hs(_,l,d%f/h,g)}else o===null?x=new c(i.count*l):x=new c(o,d,i.count*l),m=new st(x,l,g);if(i.sparse!==void 0){let p=bh.SCALAR,v=yr[i.sparse.indices.componentType],_=i.sparse.indices.byteOffset||0,y=i.sparse.values.byteOffset||0,R=new v(a[1],_,i.sparse.count*p),T=new c(a[2],y,i.sparse.count*l);o!==null&&(m=new st(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let E=0,C=R.length;E<C;E++){let S=R[E];if(m.setX(S,T[E*l]),l>=2&&m.setY(S,T[E*l+1]),l>=3&&m.setZ(S,T[E*l+2]),l>=4&&m.setW(S,T[E*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let l=n.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){let i=this,r=this.json,a=r.textures[e],o=r.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let d=(r.samplers||{})[a.sampler]||{};return h.magFilter=Lf[d.magFilter]||nn,h.minFilter=Lf[d.minFilter]||zn,h.wrapS=Df[d.wrapS]||Sn,h.wrapT=Df[d.wrapT]||Sn,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Wt&&h.minFilter!==nn,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let a=i.images[e],o=self.URL||self.webkitURL,l=a.uri||"",c=!1;if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(u){c=!0;let d=new Blob([u],{type:a.mimeType});return l=o.createObjectURL(d),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(l).then(function(u){return new Promise(function(d,f){let g=d;t.isImageBitmapLoader===!0&&(g=function(x){let m=new Ft(x);m.needsUpdate=!0,d(m)}),t.load(zi.resolveURL(u,r.path),g,void 0,f)})}).then(function(u){return c===!0&&o.revokeObjectURL(l),gi(u,a),u.userData.mimeType=a.mimeType||w_(a.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[qe.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[qe.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let l=r.associations.get(a);a=r.extensions[qe.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,l)}}return i!==void 0&&(a.colorSpace=i),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new na,Xt.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new ta,Xt.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(i||r||a){let o="ClonedMaterial:"+n.uuid+":";i&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),r&&(l.vertexColors=!0),a&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return $t}loadMaterial(e){let t=this,n=this.json,i=this.extensions,r=n.materials[e],a,o={},l=r.extensions||{},c=[];if(l[qe.KHR_MATERIALS_UNLIT]){let u=i[qe.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),c.push(u.extendParams(o,r,t))}else{let u=r.pbrMetallicRoughness||{};if(o.color=new oe(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],Yt),o.opacity=d[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",u.baseColorTexture,Ct)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=tn);let h=r.alphaMode||Sh.OPAQUE;if(h===Sh.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===Sh.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==ot&&(c.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new xe(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;o.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&a!==ot&&(c.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==ot){let u=r.emissiveFactor;o.emissive=new oe().setRGB(u[0],u[1],u[2],Yt)}return r.emissiveTexture!==void 0&&a!==ot&&c.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,Ct)),Promise.all(c).then(function(){let u=new a(o);return r.name&&(u.name=r.name),gi(u,r),t.associations.set(u,{materials:e}),r.extensions&&gs(i,u,r),u})}createUniqueName(e){let t=ut.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function r(o){return n[qe.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return Nf(l,o,t)})}let a=[];for(let o=0,l=e.length;o<l;o++){let c=e[o],h=S_(c),u=i[h];if(u)a.push(u.promise);else{let d;c.extensions&&c.extensions[qe.KHR_DRACO_MESH_COMPRESSION]?d=r(c):d=Nf(new gt,c,t),i[h]={primitive:c,promise:d},a.push(d)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,i=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let l=0,c=a.length;l<c;l++){let h=a[l].material===void 0?v_(this.cache):this.getDependency("material",a[l].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let f=0,g=h.length;f<g;f++){let x=h[f],m=a[f],p,v=c[f];if(m.mode===En.TRIANGLES||m.mode===En.TRIANGLE_STRIP||m.mode===En.TRIANGLE_FAN||m.mode===void 0)p=r.isSkinnedMesh===!0?new ho(x,v):new Me(x,v),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===En.TRIANGLE_STRIP?p.geometry=Mh(p.geometry,Ro):m.mode===En.TRIANGLE_FAN&&(p.geometry=Mh(p.geometry,aa));else if(m.mode===En.LINES)p=new go(x,v);else if(m.mode===En.LINE_STRIP)p=new lr(x,v);else if(m.mode===En.LINE_LOOP)p=new xo(x,v);else if(m.mode===En.POINTS)p=new cr(x,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&b_(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),gi(p,r),m.extensions&&gs(i,p,m),t.assignFinalMaterial(p),u.push(p)}for(let f=0,g=u.length;f<g;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return r.extensions&&gs(i,u[0],r),u[0];let d=new Pt;r.extensions&&gs(i,d,r),t.associations.set(d,{meshes:e});for(let f=0,g=u.length;f<g;f++)d.add(u[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new wt(cf.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new Ui(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),gi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),a=i,o=[],l=[];for(let c=0,h=a.length;c<h;c++){let u=a[c];if(u){o.push(u);let d=new Le;r!==null&&d.fromArray(r.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new fo(o,l)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,a=[],o=[],l=[],c=[],h=[];for(let u=0,d=i.channels.length;u<d;u++){let f=i.channels[u],g=i.samplers[f.sampler],x=f.target,m=x.node,p=i.parameters!==void 0?i.parameters[g.input]:g.input,v=i.parameters!==void 0?i.parameters[g.output]:g.output;x.node!==void 0&&(a.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",v)),c.push(g),h.push(x))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let d=u[0],f=u[1],g=u[2],x=u[3],m=u[4],p=[];for(let v=0,_=d.length;v<_;v++){let y=d[v],R=f[v],T=g[v],E=x[v],C=m[v];if(y===void 0)continue;y.updateMatrix&&y.updateMatrix();let S=n._createAnimationTracks(y,R,T,E,C);if(S)for(let M=0;M<S.length;M++)p.push(S[M])}return new Mo(r,void 0,p)})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=i.weights.length;l<c;l++)o.morphTargetInfluences[l]=i.weights[l]}),a})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=i.children||[];for(let c=0,h=o.length;c<h;c++)a.push(n.getDependency("node",o[c]));let l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(a),l]).then(function(c){let h=c[0],u=c[1],d=c[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,T_)});for(let f=0,g=u.length;f<g;f++)h.add(u[f]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?i.createUniqueName(r.name):"",o=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),r.camera!==void 0&&o.push(i.getDependency("camera",r.camera).then(function(c){return i._getNodeRef(i.cameraCache,r.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let h;if(r.isBone===!0?h=new ea:c.length>1?h=new Pt:c.length===1?h=c[0]:h=new xt,h!==c[0])for(let u=0,d=c.length;u<d;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=a),gi(h,r),r.extensions&&gs(n,h,r),r.matrix!==void 0){let u=new Le;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);return i.associations.has(h)||i.associations.set(h,{}),i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,r=new Pt;n.name&&(r.name=i.createUniqueName(n.name)),gi(r,n),n.extensions&&gs(t,r,n);let a=n.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(i.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let h=0,u=l.length;h<u;h++)r.add(l[h]);let c=h=>{let u=new Map;for(let[d,f]of i.associations)(d instanceof Xt||d instanceof Ft)&&u.set(d,f);return h.traverse(d=>{let f=i.associations.get(d);f!=null&&u.set(d,f)}),u};return i.associations=c(r),r})}_createAnimationTracks(e,t,n,i,r){let a=[],o=e.name?e.name:e.uuid,l=[];Gi[r.path]===Gi.weights?e.traverse(function(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}):l.push(o);let c;switch(Gi[r.path]){case Gi.weights:c=hi;break;case Gi.rotation:c=ui;break;case Gi.position:case Gi.scale:c=di;break;default:switch(n.itemSize){case 1:c=hi;break;case 2:case 3:default:c=di;break}break}let h=i.interpolation!==void 0?__[i.interpolation]:er,u=this._getArrayFromAccessor(n);for(let d=0,f=l.length;d<f;d++){let g=new c(l[d]+"."+Gi[r.path],t.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),a.push(g)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Zh(t.constructor),i=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof ui?$h:ko;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function E_(s,e,t){let n=e.attributes,i=new sn;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(i.set(new P(l[0],l[1],l[2]),new P(c[0],c[1],c[2])),o.normalized){let h=Zh(yr[o.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new P,l=new P;for(let c=0,h=r.length;c<h;c++){let u=r[c];if(u.POSITION!==void 0){let d=t.json.accessors[u.POSITION],f=d.min,g=d.max;if(f!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),d.normalized){let x=Zh(yr[d.componentType]);l.multiplyScalar(x)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(o)}s.boundingBox=i;let a=new un;i.getCenter(a.center),a.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=a}function Nf(s,e,t){let n=e.attributes,i=[];function r(a,o){return t.getDependency("accessor",a).then(function(l){s.setAttribute(o,l)})}for(let a in n){let o=Yh[a]||a.toLowerCase();o in s.attributes||i.push(r(n[a],o))}if(e.indices!==void 0&&!s.index){let a=t.getDependency("accessor",e.indices).then(function(o){s.setIndex(o)});i.push(a)}return We.workingColorSpace!==Yt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${We.workingColorSpace}" not supported.`),gi(s,e),E_(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?M_(s,e.targets,t):s})}var Jh={};function A_(s){let e=atob(s),t=new Uint8Array(e.length);for(let n=0;n<e.length;n++)t[n]=e.charCodeAt(n);return t.buffer}function kf(s){let e=typeof window!="undefined"&&window.SKY_MODELS||{},t=new Uo,n=Object.entries(e).map(([i,r])=>new Promise(a=>{try{t.parse(A_(r.b64),"",l=>{let c=l.scene;r.rotY&&(c.rotation.y=r.rotY*Math.PI/180),r.rotX&&(c.rotation.x=r.rotX*Math.PI/180),c.updateMatrixWorld(!0);let h=new sn().setFromObject(c),u=h.getSize(new P),d=h.getCenter(new P),g=(s(i)||15)/Math.max(u.z,1e-6)*(r.scale||1),x=new Pt;c.position.sub(d),x.add(c),x.scale.setScalar(g),c.traverse(m=>{m.isMesh&&(m.frustumCulled=!0,m.material&&(m.material.side=Mn))}),Jh[i]={holder:x,half:u.z*g/2,width:u.x*g,tint:r.tint!==!1&&r.tint}},()=>a())}catch{}setTimeout(a,8e3);let o=setInterval(()=>{Jh[i]&&(clearInterval(o),a())},30)}));return Promise.all(n)}function Ff(s,e){let t=Jh[s];if(!t)return null;let n=t.holder.clone(!0);return t.tint&&e&&n.traverse(i=>{i.isMesh&&i.material&&!i.material.map&&(i.material=i.material.clone(),i.material.color.setHex(e[0]))}),{object:n,half:t.half,width:t.width}}var R_=(s,e,t)=>{let n=Math.min(1,Math.max(0,(t-s)/(e-s)));return n*n*(3-2*n)};function _r(s,e){for(let n of Object.keys(s.attributes))n!=="position"&&s.deleteAttribute(n);if(e){let n=If(s,.001);return n.computeVertexNormals(),n.toNonIndexed()}let t=s.index?s.toNonIndexed():s;return t.computeVertexNormals(),t}function ua(s,e,t,n,i=.22,r=.08,a=0,o=1){let l=o*s,c=[[0,i/2,0],[0,-i/2,0],[0,i/2,e],[0,-i/2,e],[l,a+r/2,n],[l,a-r/2,n],[l,a+r/2,n+t],[l,a-r/2,n+t]],h=[[0,2,6,4],[1,5,7,3],[0,4,5,1],[2,3,7,6],[4,6,7,5],[0,1,3,2]],u=[];for(let[f,g,x,m]of h)for(let p of[f,g,x,f,x,m])u.push(...c[p]);let d=new gt;return d.setAttribute("position",new dt(u,3)),d.computeVertexNormals(),d}function Of(s,e,t,n,i,r,a,o){let l=(h,u,d)=>h+(u-h)*d,c=ua(s*(r-i),l(e,t,i),l(e,t,r),n*(r-i),l(a,o,i),l(a,o,r));return c.translate(s*i,0,n*i),c}function Bf(s,e,t,n,i){let r=s*.3,a=s/2-r*.42,o=[],l=(u,d)=>o.push(new xe(Math.max(.01,u),d));i==="body"?(l(e*.62,-s/2),l(e*.86,-s/2+s*.1),l(e,-s/2+s*.28),l(e,s/2-r),l(e*.86,s/2-r*.72),l(e*.62,a)):(l(e*.62,a),l(e*.36,s/2-r*.2),l(e*.14,s/2-r*.05),l(.01,s/2));let c=new yo(o,18);c.rotateX(-Math.PI/2);let h=c.attributes.position;for(let u=0;u<h.count;u++){let d=h.getZ(u),f=1+(t-1)*R_(-s/2+s*.12,-s/2+s*.5,d);h.setX(u,h.getX(u)*f),h.setY(u,h.getY(u)*n)}return _r(c,!0)}var jh={};function C_(s){if(jh[s])return jh[s];let e=document.createElement("canvas");e.width=e.height=64;let t=e.getContext("2d");t.lineJoin="round",t.lineWidth=5,t.strokeStyle="#10141a",t.fillStyle="#f4d23c";let n=r=>{t.beginPath(),r.forEach(([a,o],l)=>l?t.lineTo(a,o):t.moveTo(a,o)),t.closePath(),t.stroke(),t.fill()};if(s==="star"){let r=[];for(let a=0;a<10;a++){let o=-Math.PI/2+a*Math.PI/5,l=a%2?11:27;r.push([32+Math.cos(o)*l,33+Math.sin(o)*l])}n(r)}else if(s==="bolt")n([[38,4],[14,36],[29,36],[22,60],[50,26],[34,26]]);else if(s==="chevron")for(let r of[12,30])n([[8,r+14],[32,r],[56,r+14],[56,r+24],[32,r+10],[8,r+24]]);else if(s==="talon"){t.fillStyle="#e8edf2";for(let r of[14,30,46])n([[r-6,6],[r+6,6],[r+4,40],[r-4,58]])}else if(s==="skull"){t.fillStyle="#eef0f2",t.beginPath(),t.arc(32,27,19,0,Math.PI*2),t.stroke(),t.fill(),t.beginPath(),t.rect(22,38,20,16),t.stroke(),t.fill(),t.fillStyle="#10141a",t.beginPath(),t.arc(24,27,5.5,0,Math.PI*2),t.arc(40,27,5.5,0,Math.PI*2),t.fill(),t.fillRect(30,34,4,6);for(let r of[27,32,37])t.fillRect(r-.8,44,1.6,10)}let i=new Jt(e);return jh[s]=i,i}var Qh={};function bt(s,e=30){let t=s+":"+e;if(!Qh[t]){let n=e<=5?.95:e>=50?.32:.5,i=e<=5?0:e>=50?.85:.45;Qh[t]=new $t({color:s,roughness:n,metalness:i,side:tn})}return Qh[t]}var I_=new $t({color:659478,roughness:.06,metalness:1}),zf=new ot({color:new oe(3.2,1.7,.7),transparent:!0,opacity:.85,blending:bn,depthWrite:!1,fog:!1});function P_(s){return(ps.find(e=>e.id===s)||ps[0]).c}function vr(s,e={}){let t=s.shape,[n,i,r]=e.colors||P_(e.paint),a=t.L,o=t.R,l=t.wide||1,c=t.flat||.85,h=[],u=[],d=[],f=[],g=[],x=new Pt,m=s.id?Ff(s.id,[n,i,r]):null;if(m){x.add(m.object);let J=[],$=t.engines===1?o*.72:o*.58,W=t.engines===1?[0]:[o*Math.max(.62,l*.42),-o*Math.max(.62,l*.42)];for(let k of W){let O=new Me(new hr($*.75,1,8,1,!0).rotateX(Math.PI/2).translate(0,0,.5),zf);O.position.set(k,0,m.half-.2),O.scale.z=.01,x.add(O),J.push(O)}return x.userData.flames=J,x.userData.length=a,x.userData.real=!0,x}h.push(Bf(a,o,l,c,"body")),d.push(Bf(a,o,l,c,"nose"));let p=t.wing,v=-a/2+p.z*a,_=-o*c*(p.high?-.5:.2);for(let J of[1,-1]){let $=ua(p.span,p.root,p.tip,p.sweep,.3,.08,p.dihedral||0,J);if($.translate(J*o*l*.45,_,v),u.push($),!t.pods)for(let W of[.42,.72,1]){let k=W===1,O=_r(new wn(k?.07:.11,k?.07:.11,k?2:2.3,8).rotateX(Math.PI/2),!0),ae=p.root+(p.tip-p.root)*W;O.translate(J*(o*l*.45+p.span*W),_+(p.dihedral||0)*W-(k?0:.3),v+p.sweep*W+ae*.55),g.push(O)}if(t.lerx){let W=ua(o*l*.9+.5,p.root*.9,.1,p.root*.85,.18,.05,0,J);W.translate(J*o*l*.3,_+.1,v-p.root*.8),h.push(W)}}if(t.stab){let J=t.stab;for(let $ of[1,-1]){let W=ua(J.span,J.root,J.tip,J.sweep,.18,.06,0,$);W.translate($*o*l*.55,0,a/2-J.root-.2),u.push(W)}}if(t.canard){let J=t.canard;for(let $ of[1,-1]){let W=ua(J.span,J.root,J.tip,J.sweep,.14,.05,.15,$);W.translate($*o*.7,o*c*.25,-a/2+J.z*a),d.push(W)}}let y=t.tailH,R=y*1.15,T=R*.38,E=y*.85,C=a/2-R-.5,S=o*c*.55,M=(t.tailCant||0)*Math.PI/180,I=t.tails===2?[t.tailX||1.4,-(t.tailX||1.4)]:t.tails===0?[]:[0],z=[];for(let J of I){let $=Math.PI/2-Math.sign(J)*M,W=Of(y,R,T,E,0,.68,.2,.08),k=Of(y,R,T,E,.68,1,.2,.08);for(let[O,ae]of[[W,u],[k,d]])O.rotateZ($),O.translate(J,S,C),ae.push(O);if(e.emblem&&e.emblem!=="none"){let O=R+(T-R)*.36;for(let ae of[1,-1]){if(t.tails===2&&ae!==-Math.sign(J))continue;let ne=new dn(O*.55,y*.42);ne.rotateX(-Math.PI/2),ne.rotateY(Math.PI/2),ae<0&&ne.rotateZ(Math.PI),ne.translate(y*.36,ae*.13,E*.36+O*.5),ne.rotateZ($),ne.translate(J,S,C),z.push(ne)}}}let F=(J,$,W,k,O,ae)=>{let ne=_r(new qt(J,$,W));return ne.translate(k,O,ae),ne};if(t.intakes==="side")for(let J of[1,-1])h.push(F(o*.7,o*c*1.1,a*.3,J*o*l*.8,-o*c*.1,-a*.08));else if(t.intakes==="chin")h.push(F(o*1.1*l,o*.7,a*.34,0,-o*c*.85,-a*.06));else if(t.intakes==="under")for(let J of[1,-1])h.push(F(o*.9,o*.75,a*.36,J*o*l*.5,-o*c*.9,a*0));let V=new Gn(1,14,10);V.scale(o*.6,o*.62,a*.13),V.translate(0,o*c*.62,-a/2+a*.27),x.add(new Me(V,I_));let Z=[],H=t.engines===1?o*.72:o*.58,ee=t.engines===1?[0]:[o*Math.max(.62,l*.42),-o*Math.max(.62,l*.42)],q=0,le=a/2-.2;if(t.intakes==="pods"){ee=[1.7,-1.7],q=o*.95,le=a*.34;for(let J of ee){let $=_r(new wn(H*1.15,H*1.05,a*.24,10).rotateX(Math.PI/2));$.translate(J,q,le-a*.12),h.push($)}}for(let J of ee){let $=_r(new wn(H*.8,H,1.2,16,1,!0).rotateX(-Math.PI/2),!0);$.translate(J,q,le+.5),f.push($);let W=new hr(H*.75,1,8,1,!0).rotateX(Math.PI/2).translate(0,0,.5),k=new Me(W,zf);k.position.set(J,q,le+.9),k.scale.z=.01,x.add(k),Z.push(k)}for(let J of t.pods||[]){let $=_r(new wn(J.r,J.r*.85,J.len,14).rotateX(Math.PI/2),!0);$.translate(J.x,J.y,J.z),f.push($)}if(t.stripe)for(let J of[1,-1])d.push(F(.12,o*.22,a*.7,J*o*l*1,0,0));let ce=(J,$)=>{J.length&&x.add(new Me(vh(J),$))};return ce(h,bt(n)),ce(u,bt(i)),ce(d,bt(r)),ce(f,bt(2764081,60)),ce(g,bt(11186616)),z.length&&x.add(new Me(vh(z),new ot({map:C_(e.emblem),transparent:!0,side:tn,polygonOffset:!0,polygonOffsetFactor:-2}))),x.userData.flames=Z,x.userData.length=a,x}var eu={bomber:{name:"B-52 Anvil",tier:3,shape:{L:36,R:2,flat:1,wing:{type:"swept",span:17,root:8,tip:2.6,sweep:7,z:.34,high:!0},tails:1,tailH:6.5,stab:{span:6.5,root:4.5,tip:2,sweep:3},engines:0,intakes:"none",pods:[{x:5.5,y:.2,z:-1,r:1,len:5},{x:-5.5,y:.2,z:-1,r:1,len:5},{x:10.5,y:.2,z:2.6,r:1,len:5},{x:-10.5,y:.2,z:2.6,r:1,len:5}]},colors:[6122072,4871751,2896683]},transport:{name:"VC-25 Sovereign",tier:3,shape:{L:46,R:2.7,flat:1,stripe:!0,wing:{type:"swept",span:20,root:9,tip:2.4,sweep:9,z:.36,dihedral:1.6},tails:1,tailH:8,stab:{span:7.5,root:5,tip:2,sweep:3.6},engines:0,intakes:"none",pods:[{x:7,y:-1.6,z:-2.5,r:1.3,len:5.5},{x:-7,y:-1.6,z:-2.5,r:1.3,len:5.5},{x:13,y:-.9,z:1.5,r:1.3,len:5.5},{x:-13,y:-.9,z:1.5,r:1.3,len:5.5}]},colors:[15659766,14673387,2774952]}};function Hf(s,e){let t=eu[s];return vr(t,{colors:e||t.colors})}function _t(s,e,t,n,i,r,a,o,l=0,c=0){let h=new Me(new qt(s,e,t),a);return h.position.set(n,i,r),h.rotation.set(c,l,0),o.add(h),h}function Xn(s,e,t,n,i,r,a,o,l=0,c=0){let h=new Me(new wn(s,e,t,10),a);return h.position.set(n,i,r),h.rotation.set(l,0,c),o.add(h),h}var Vf={truck:{hp:40,radius:9,name:"Truck"},tank:{hp:110,radius:10,name:"Tank"},aaa:{hp:70,radius:10,name:"AA Gun"},sam:{hp:90,radius:12,name:"SAM Site"},radar:{hp:120,radius:14,name:"Radar"},bunker:{hp:320,radius:18,name:"Bunker"},fuel:{hp:90,radius:16,name:"Fuel Depot"},hangar:{hp:260,radius:22,name:"Hangar"},core:{hp:700,radius:30,name:"Command Core"},ship:{hp:800,radius:45,name:"Warship"},cargo:{hp:420,radius:45,name:"Cargo Ship"}};function Gf(s,e){let t=new Pt,n=bt(e===1?7036998:4939627),i=bt(2895667,50),r=bt(10132114,5),a=bt(e===1?11549230:3043248);switch(s){case"truck":_t(5,3,5,0,2.2,-4,n,t),_t(5.4,4,9,0,2.8,3.4,bt(5595210),t);break;case"tank":_t(8,2.6,13,0,1.6,0,n,t),_t(5,2.2,6,0,3.8,.6,n,t),Xn(.45,.45,9,0,4,-6,i,t,Math.PI/2);break;case"aaa":_t(8,2,8,0,1,0,n,t),_t(3.4,2.4,3.4,0,3,0,i,t),Xn(.3,.3,9,.8,5.6,-2.4,i,t,Math.PI/3.2),Xn(.3,.3,9,-.8,5.6,-2.4,i,t,Math.PI/3.2);break;case"sam":_t(9,2.4,12,0,1.2,0,n,t);for(let o of[-2.4,-.8,.8,2.4])Xn(.6,.6,10,o,5.6,-1,bt(14212310),t,Math.PI/3.4);_t(2,2,2,0,2.6,5,a,t);break;case"radar":_t(8,5,8,0,2.5,0,n,t),Xn(.5,.5,9,0,9,0,i,t);{let o=new Me(new Gn(7,10,6,0,Math.PI*2,0,1),bt(13685968));o.position.set(0,13,3),o.rotation.x=-Math.PI/2.6,t.add(o)}break;case"bunker":_t(30,7,22,0,3.5,0,r,t),_t(22,3,16,0,8.5,0,r,t),_t(6,3,1,0,2,-11.2,i,t);break;case"fuel":for(let o of[-11,0,11])Xn(5,5,9,o,4.5,0,bt(13225939,60),t);_t(34,1,14,0,.5,0,r,t);break;case"hangar":{let o=new Me(new wn(15,15,38,12,1,!1,0,Math.PI),bt(8227471));o.rotation.set(Math.PI/2,0,Math.PI/2),o.position.y=0,t.add(o),_t(26,9,1,0,4.5,-19,i,t)}break;case"core":{let o=new Me(new Gn(26,14,8,0,Math.PI*2,0,Math.PI/2),r);t.add(o),_t(70,6,50,0,3,0,bt(7303017,5),t),Xn(3,4,36,30,18,18,bt(12105904),t),Xn(3,4,36,-30,18,18,bt(12105904),t),_t(10,10,10,0,28,0,a,t)}break;case"ship":case"cargo":{let o=bt(s==="ship"?6713980:8010544);_t(18,9,110,0,2,0,o,t);let l=new Me(new hr(9,26,4),o);if(l.rotation.set(-Math.PI/2,0,Math.PI/4),l.scale.set(1.4,1,.64),l.position.set(0,2,-67),t.add(l),s==="ship")_t(12,10,26,0,11,6,bt(8424598),t),_t(7,9,9,0,20,4,bt(8424598),t),Xn(.5,.5,14,0,30,4,i,t),_t(5,3,5,0,8,-34,i,t),Xn(.5,.5,10,0,9.5,-40,i,t,Math.PI/2.4),_t(5,3,5,0,8,40,i,t);else{_t(14,16,16,0,14,40,bt(14869210),t);for(let c=0;c<5;c++)_t(14,7,12,0,9.5,-42+c*14,bt([3829413,11883311,4885077,13214266,9080726][c]),t)}break}}return t}function qi(s,e,t){let n=Math.imul(s,374761393)+Math.imul(e,668265263)+Math.imul(t,1442695041);return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967295}function L_(s,e,t){let n=Math.floor(s),i=Math.floor(e),r=s-n,a=e-i,o=r*r*(3-2*r),l=a*a*(3-2*a),c=qi(n,i,t),h=qi(n+1,i,t),u=qi(n,i+1,t),d=qi(n+1,i+1,t);return c+(h-c)*o+(u-c)*l+(c-h-u+d)*o*l}function xi(s,e,t,n=5){let i=0,r=.5,a=1,o=0;for(let l=0;l<n;l++)i+=r*L_(s*a,e*a,t+l*17),o+=r,r*=.5,a*=2.03;return i/o}var yi=(s,e,t)=>{let n=Math.min(1,Math.max(0,(t-s)/(e-s)));return n*n*(3-2*n)},Xf=(s,e,t)=>s+(e-s)*t;function Et(s){return 1500*Math.sin(s/2700)+600*Math.sin(s/950+1.3)}var zo={islands:{name:"Coral Archipelago",sizeX:36e3,sizeZ:36e3,nx:280,nz:280,water:!0,base:-40,baseColor:1925002,height(s,e,t){let n=(xi(s/9e3,e/9e3,t,5)-.5)*3e3;return n+=(xi(s/1500,e/1500,t+99,3)-.5)*160,n>0&&(n=n*.75+Math.pow(n/600,2)*260),n<0?Math.max(-40,n*.3):n},color(s,e,t){s<2?t.setHex(1925002):s<22?t.setHex(14272656):e>.75||s>900?t.setHex(8157810):t.setHex(5212741).lerp(Fo.setHex(3105590),yi(100,600,s))}},desert:{name:"Red Mesa Desert",sizeX:36e3,sizeZ:36e3,nx:280,nz:280,water:!1,base:80,baseColor:13081182,height(s,e,t){let n=xi(s/8e3,e/8e3,t,5),i=80+n*380+(xi(s/900,e/900,t+5,2)-.5)*50,r=xi(s/5200,e/5200,t+31,3);return i+=yi(.56,.61,r)*(380+200*n),i},color(s,e,t){e>.9?t.setHex(9391920):t.setHex(13805413).lerp(Fo.setHex(11888442),yi(260,700,s)),s>760&&t.lerp(Fo.setHex(13208149),.6)}},mountains:{name:"Frostfang Range",sizeX:36e3,sizeZ:36e3,nx:280,nz:280,water:!1,base:150,baseColor:5005135,height(s,e,t){let n=xi(s/7e3,e/7e3,t,5),i=1-Math.abs(2*xi(s/5200,e/5200,t+7,4)-1);return 150+n*500+i*i*2100*yi(.25,.7,n)},color(s,e,t){s>1250&&e<1.3?t.setHex(15922680):e>.8||s>1e3?t.setHex(6251624):t.setHex(4153154).lerp(Fo.setHex(7174758),yi(300,1e3,s))}},canyon:{name:"Serpent Gorge",sizeX:24e3,sizeZ:38e3,nx:240,nz:380,water:!1,base:950,baseColor:11101244,height(s,e,t){let n=950+(xi(s/3e3,e/3e3,t,4)-.5)*320,i=Math.abs(s-Et(e)),r=yi(150,560,i+(xi(s/500,e/500,t+3,2)-.5)*160),a=60+yi(0,150,i)*40;return Xf(a,n,r)},color(s,e,t){if(s<75)t.setHex(4030351);else if(s<110)t.setHex(9083482);else{let n=Math.floor(s/70)%3;t.setHex(n===0?11887162:n===1?13140044:10243888),e<.25&&s>800&&t.setHex(13210461)}}}},Fo=new oe,Wf={day:{top:3108804,horizon:11128298,sun:16774365,amb:1,sunI:1.9,dir:[.4,.8,.3],fogFar:24e3},dawn:{top:3824282,horizon:15907210,sun:16761994,amb:.8,sunI:1.7,dir:[.8,.28,.4],fogFar:2e4},dusk:{top:2764646,horizon:15239002,sun:16751194,amb:.7,sunI:1.5,dir:[-.8,.22,-.3],fogFar:19e3},overcast:{top:7307151,horizon:11911111,sun:14673646,amb:1.15,sunI:.9,dir:[.2,.9,.2],fogFar:15e3}},Wi=null;function D_(){if(Wi)return Wi;let s=256,e=document.createElement("canvas");e.width=e.height=s;let t=e.getContext("2d"),n=t.createImageData(s,s);for(let i=0;i<s;i++)for(let r=0;r<s;r++){let a=0,o=.5,l=4;for(let u=0;u<4;u++){let d=r/s*l,f=i/s*l,g=Math.floor(d),x=Math.floor(f),m=d-g,p=f-x,v=(R,T)=>qi((R%l+l)%l,(T%l+l)%l,90+u),_=m*m*(3-2*m),y=p*p*(3-2*p);a+=o*(v(g,x)*(1-_)*(1-y)+v(g+1,x)*_*(1-y)+v(g,x+1)*(1-_)*y+v(g+1,x+1)*_*y),o*=.5,l*=2}let c=Math.round(150+a*110+(qi(r,i,5)-.5)*26),h=(i*s+r)*4;n.data[h]=n.data[h+1]=n.data[h+2]=Math.max(0,Math.min(255,c)),n.data[h+3]=255}return t.putImageData(n,0,0),Wi=new Jt(e),Wi.wrapS=Wi.wrapT=Sn,Wi.colorSpace=Ct,Wi.anisotropy=4,Wi}var Xi=null;function N_(){if(Xi)return Xi;let s=256,e=document.createElement("canvas");e.width=e.height=s;let t=e.getContext("2d"),n=t.createImageData(s,s),i=new Float32Array(s*s);for(let a=0;a<s;a++)for(let o=0;o<s;o++){let l=0,c=.5,h=6;for(let u=0;u<4;u++){let d=o/s*h,f=a/s*h,g=Math.floor(d),x=Math.floor(f),m=d-g,p=f-x,v=(R,T)=>qi((R%h+h)%h,(T%h+h)%h,40+u),_=m*m*(3-2*m),y=p*p*(3-2*p);l+=c*(v(g,x)*(1-_)*(1-y)+v(g+1,x)*_*(1-y)+v(g,x+1)*(1-_)*y+v(g+1,x+1)*_*y),c*=.5,h*=2}i[a*s+o]=l*9}let r=(a,o)=>i[(o%s+s)%s*s+(a%s+s)%s];for(let a=0;a<s;a++)for(let o=0;o<s;o++){let l=r(o+1,a)-r(o-1,a),c=r(o,a+1)-r(o,a-1),h=Math.hypot(l,c,1),u=(a*s+o)*4;n.data[u]=(-l/h*.5+.5)*255,n.data[u+1]=(-c/h*.5+.5)*255,n.data[u+2]=(1/h*.5+.5)*255,n.data[u+3]=255}return t.putImageData(n,0,0),Xi=new Jt(e),Xi.wrapS=Xi.wrapT=Sn,Xi.repeat.set(230,230),Xi.anisotropy=8,Xi}var Oo=null;function U_(){if(Oo)return Oo;let s=document.createElement("canvas");s.width=s.height=128;let e=s.getContext("2d");for(let t=0;t<16;t++){let n=28+Math.random()*72,i=44+Math.random()*40,r=14+Math.random()*22,a=e.createRadialGradient(n,i,0,n,i,r);a.addColorStop(0,"rgba(255,255,255,0.55)"),a.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=a,e.fillRect(0,0,128,128)}return Oo=new Jt(s),Oo}var Bo=null;function k_(){if(Bo)return Bo;let s=document.createElement("canvas");s.width=s.height=128;let e=s.getContext("2d"),t=e.createRadialGradient(64,64,0,64,64,64);return t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.15,"rgba(255,250,220,0.9)"),t.addColorStop(.4,"rgba(255,220,160,0.25)"),t.addColorStop(1,"rgba(255,200,120,0)"),e.fillStyle=t,e.fillRect(0,0,128,128),Bo=new Jt(s),Bo}var Ho=class{constructor(e,t="islands",n="day",i=7,r=1){this.scene=e,this.map=zo[t]||zo.islands,this.mapId=t,this.seed=i,this.group=new Pt,e.add(this.group),this.radius=Math.min(this.map.sizeX,this.map.sizeZ)/2-1500,this.buildTerrain(r),this.buildSky(Wf[n]||Wf.day,r)}buildTerrain(e){let t=this.map,n=e>=1?1:2,i=this.nx=Math.round(t.nx/n),r=this.nz=Math.round(t.nz/n),a=t.sizeX,o=t.sizeZ;this.cx=a/i,this.cz=o/r;let l=this.heights=new Float32Array((i+1)*(r+1)),c=new Float32Array((i+1)*(r+1)*3),h=new Float32Array((i+1)*(r+1)*3),u=new Float32Array((i+1)*(r+1)*2);for(let v=0;v<=r;v++)for(let _=0;_<=i;_++){let y=-a/2+_*this.cx,R=-o/2+v*this.cz,T=t.height(y,R,this.seed),E=Math.min(_,i-_)/i,C=Math.min(v,r-v)/r,S=yi(0,.07,Math.min(E,C));T=Xf(t.base,T,S);let M=v*(i+1)+_;l[M]=T,c[M*3]=y,c[M*3+1]=T,c[M*3+2]=R,u[M*2]=y/620,u[M*2+1]=R/620}let d=new oe;for(let v=0;v<=r;v++)for(let _=0;_<=i;_++){let y=v*(i+1)+_,R=l[v*(i+1)+Math.max(0,_-1)],T=l[v*(i+1)+Math.min(i,_+1)],E=l[Math.max(0,v-1)*(i+1)+_],C=l[Math.min(r,v+1)*(i+1)+_],S=Math.hypot((T-R)/(2*this.cx),(C-E)/(2*this.cz));t.color(l[y],S,d);let M=1.3+.14*qi(_,v,3);h[y*3]=d.r*M,h[y*3+1]=d.g*M,h[y*3+2]=d.b*M}let f=new Uint32Array(i*r*6),g=0;for(let v=0;v<r;v++)for(let _=0;_<i;_++){let y=v*(i+1)+_,R=y+1,T=y+i+1,E=T+1;f[g++]=y,f[g++]=T,f[g++]=R,f[g++]=R,f[g++]=T,f[g++]=E}let x=new gt;x.setAttribute("position",new st(c,3)),x.setAttribute("color",new st(h,3)),x.setAttribute("uv",new st(u,2)),x.setIndex(new st(f,1)),x.computeVertexNormals();let m=new ci({vertexColors:!0,map:D_()});this.terrain=new Me(x,m),this.terrain.frustumCulled=!1,this.group.add(this.terrain);let p=new Me(new dn(16e4,16e4).rotateX(-Math.PI/2),new ci({color:t.baseColor}));if(p.position.y=t.water?-45:t.base-3,this.group.add(p),t.water){let v=new Me(new dn(16e4,16e4).rotateX(-Math.PI/2),e>=1?new $t({color:1002088,roughness:.2,metalness:.55,normalMap:N_(),normalScale:new xe(.3,.3),transparent:!0,opacity:.93}):new ds({color:2060191,shininess:80,specular:9418441,transparent:!0,opacity:.88}));v.position.y=0,this.sea=v,this.group.add(v)}}buildSky(e,t){let n=new oe(e.top),i=new oe(e.horizon);this.scene.background=i.clone(),this.scene.fog=new sr(i.getHex(),2500,e.fogFar);let r=new Gn(38e3,24,12),a=new Float32Array(r.attributes.position.count*3),o=new oe;for(let h=0;h<r.attributes.position.count;h++){let u=r.attributes.position.getY(h)/38e3;o.copy(i).lerp(n,yi(0,.55,u)),a[h*3]=o.r,a[h*3+1]=o.g,a[h*3+2]=o.b}r.setAttribute("color",new st(a,3)),this.sky=new Me(r,new ot({vertexColors:!0,side:Lt,fog:!1,depthWrite:!1})),this.sky.renderOrder=-10,this.group.add(this.sky),this.sunDir=new P(...e.dir).normalize(),this.sun=new Qr(new ar({map:k_(),color:e.sun,fog:!1,depthWrite:!1,blending:bn})),this.sun.scale.setScalar(9e3),this.sun.renderOrder=-9,this.group.add(this.sun),this.hemi=new dr(i.clone().lerp(new oe(16777215),.4),new oe(this.map.baseColor).multiplyScalar(.5),e.amb*.9),this.tod=e,this.group.add(this.hemi),this.dirLight=new pi(e.sun,e.sunI*1.25),this.dirLight.position.copy(this.sunDir).multiplyScalar(1e3),this.group.add(this.dirLight);let l=t>=1?46:22,c=new ar({map:U_(),color:new oe(16777215).lerp(i,.25).multiplyScalar(.92),transparent:!0,opacity:.9,depthWrite:!1});this.clouds=[];for(let h=0;h<l;h++){let u=new Qr(c),d=1600+Math.random()*2600;u.scale.set(d,d*.55,1),u.position.set((Math.random()-.5)*44e3,2200+Math.random()*2600+(this.map.base>500?900:0),(Math.random()-.5)*44e3),this.group.add(u),this.clouds.push(u)}}heightAt(e,t){let n=this.map,i=(e+n.sizeX/2)/this.cx,r=(t+n.sizeZ/2)/this.cz;if(i<0||r<0||i>=this.nx||r>=this.nz)return n.water?-40:n.base;let a=Math.floor(i),o=Math.floor(r),l=i-a,c=r-o,h=this.heights,u=this.nx+1,d=h[o*u+a],f=h[o*u+a+1],g=h[(o+1)*u+a],x=h[(o+1)*u+a+1];return d+(f-d)*l+(g-d)*c+(d-f-g+x)*l*c}surfaceAt(e,t){let n=this.heightAt(e,t);return this.map.water?Math.max(0,n):n}findSite(e,t,n=!1){let i=null,r=1e9;for(let a=0;a<=6e3;a+=250){let o=a===0?1:16;for(let l=0;l<o;l++){let c=l/o*Math.PI*2,h=e+Math.cos(c)*a,u=t+Math.sin(c)*a,d=this.heightAt(h,u),f=Math.abs(this.heightAt(h+80,u)-d)+Math.abs(this.heightAt(h,u+80)-d),g;n?g=d<-8?a:1e9:g=this.map.water&&d<12?1e9:a+f*40,g<r&&(r=g,i={x:h,z:u,y:n?0:d})}if(i&&r<a+300)break}return i||{x:e,z:t,y:this.surfaceAt(e,t)}}los(e,t){for(let n=1;n<8;n++){let i=n/8,r=e.x+(t.x-e.x)*i,a=e.y+(t.y-e.y)*i,o=e.z+(t.z-e.z)*i;if(a<this.heightAt(r,o))return!1}return!0}outOfBounds(e,t=0){return Math.abs(e.x)>this.map.sizeX/2-1500-t||Math.abs(e.z)>this.map.sizeZ/2-1500-t}makeEnvironment(e){let t=new Vn;t.add(new Me(this.sky.geometry,this.sky.material));let n=new Me(new Gn(37e3,16,8,0,Math.PI*2,Math.PI/2,Math.PI/2),new ot({color:new oe(this.map.baseColor).multiplyScalar(.55),side:Lt,fog:!1}));t.add(n);let i=new Me(new Gn(2200,12,8),new ot({color:new oe(this.tod.sun).multiplyScalar(40),fog:!1}));i.position.copy(this.sunDir).multiplyScalar(3e4),t.add(i);let r=new ki(e);this.envRT=r.fromScene(t,0,10,6e4),r.dispose(),n.geometry.dispose(),i.geometry.dispose(),this.scene.environment=this.envRT.texture,this.scene.environmentIntensity=1.15}update(e,t=0){if(this.sea&&this.sea.material.normalMap){let n=this.sea.material.normalMap.offset;n.x+=t*.012,n.y+=t*.007}this.sky.position.copy(e),this.sun.position.copy(e).addScaledVector(this.sunDir,3e4)}dispose(){this.scene.remove(this.group),this.group.traverse(e=>{e.geometry&&e.geometry.dispose(),e.material&&e.material!==void 0&&!e.isSprite&&e.material.dispose()}),this.scene.fog=null,this.scene.environment=null,this.envRT&&this.envRT.dispose()}};var F_=`
attribute float size; attribute vec4 pcolor; varying vec4 vColor; uniform float scale;
void main(){ vColor = pcolor; vec4 mv = modelViewMatrix * vec4(position,1.0);
  gl_PointSize = min(512.0, size * scale / max(1.0,-mv.z)); gl_Position = projectionMatrix * mv; }`,O_=`
varying vec4 vColor; uniform sampler2D map; uniform float boost;
void main(){ vec4 t = texture2D(map, gl_PointCoord); if (t.a < 0.01) discard;
  gl_FragColor = vec4(pow(vColor.rgb, vec3(2.2)) * t.rgb * boost, vColor.a * t.a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,Vo=null;function B_(){if(Vo)return Vo;let s=document.createElement("canvas");s.width=s.height=128;let e=s.getContext("2d");for(let t=0;t<26;t++){let n=Math.random()*6.28,i=Math.random()*30,r=64+Math.cos(n)*i,a=64+Math.sin(n)*i,o=16+Math.random()*18,l=e.createRadialGradient(r,a,0,r,a,o),c=200+Math.round(Math.random()*55);l.addColorStop(0,`rgba(${c},${c},${c},0.5)`),l.addColorStop(1,`rgba(${c},${c},${c},0)`),e.fillStyle=l,e.fillRect(0,0,128,128)}return Vo=new Jt(s),Vo}var Go=class{constructor(e,t,n){this.max=t,this.n=0,this.head=0,this.pos=new Float32Array(t*3),this.vel=new Float32Array(t*3),this.col=new Float32Array(t*4),this.size=new Float32Array(t),this.life=new Float32Array(t),this.maxLife=new Float32Array(t),this.s0=new Float32Array(t),this.s1=new Float32Array(t),this.a0=new Float32Array(t),this.drag=new Float32Array(t),this.grav=new Float32Array(t);let i=new gt;i.setAttribute("position",new st(this.pos,3)),i.setAttribute("pcolor",new st(this.col,4)),i.setAttribute("size",new st(this.size,1)),this.mat=new Tt({vertexShader:F_,fragmentShader:O_,uniforms:{scale:{value:600},map:{value:B_()},boost:{value:n?2.6:1}},transparent:!0,depthWrite:!1,blending:n?bn:Li}),this.points=new cr(i,this.mat),this.points.frustumCulled=!1,this.points.renderOrder=n?6:5,e.add(this.points),this.scene=e}emit(e,t,n,i,r,a,o,l,c,h,u,d,f,g=0,x=0){let m=this.head;this.head=(this.head+1)%this.max,this.pos[m*3]=e,this.pos[m*3+1]=t,this.pos[m*3+2]=n,this.vel[m*3]=i,this.vel[m*3+1]=r,this.vel[m*3+2]=a,this.col[m*4]=h,this.col[m*4+1]=u,this.col[m*4+2]=d,this.col[m*4+3]=f,this.life[m]=o,this.maxLife[m]=o,this.s0[m]=l,this.s1[m]=c,this.a0[m]=f,this.drag[m]=g,this.grav[m]=x,this.size[m]=l}update(e){let{pos:t,vel:n,life:i,maxLife:r,col:a,size:o}=this;for(let c=0;c<this.max;c++){if(i[c]<=0)continue;if(i[c]-=e,i[c]<=0){o[c]=0,a[c*4+3]=0;continue}let h=1-i[c]/r[c],u=Math.max(0,1-this.drag[c]*e);n[c*3]*=u,n[c*3+1]=n[c*3+1]*u-this.grav[c]*e,n[c*3+2]*=u,t[c*3]+=n[c*3]*e,t[c*3+1]+=n[c*3+1]*e,t[c*3+2]+=n[c*3+2]*e,o[c]=this.s0[c]+(this.s1[c]-this.s0[c])*h,a[c*4+3]=this.a0[c]*(1-h*h)}let l=this.points.geometry;l.attributes.position.needsUpdate=!0,l.attributes.pcolor.needsUpdate=!0,l.attributes.size.needsUpdate=!0}clear(){this.life.fill(0),this.size.fill(0)}dispose(){this.scene.remove(this.points),this.points.geometry.dispose(),this.mat.dispose()}},Ne=(s=1)=>(Math.random()-.5)*2*s,Wo=class{constructor(e,t=1){this.q=t,this.smoke=new Go(e,t>=1?2200:1100,!1),this.fire=new Go(e,t>=1?1600:800,!0),this.scene=e,this.maxB=700;let n=new qt(.35,.35,1).translate(0,0,.5);this.tracers=new or(n,new ot({color:16777215,fog:!1,toneMapped:!1}),this.maxB),this.tracers.frustumCulled=!1,this.tracers.count=0,this.tracers.instanceMatrix.setUsage(lf),this.tracers.setColorAt(0,new oe(1,1,1)),e.add(this.tracers),this._m=new Le,this._q=new It,this._s=new P,this._d=new P,this._c=[new oe(2.6,2.2,1),new oe(2.8,.9,.5)]}setViewport(e,t){let n=e/(2*Math.tan(t*Math.PI/360));this.smoke.mat.uniforms.scale.value=n,this.fire.mat.uniforms.scale.value=n}update(e){this.smoke.update(e),this.fire.update(e)}drawBullets(e){let t=Math.min(e.n,this.maxB),n=new P(0,0,1);for(let i=0;i<t;i++)this._d.set(e.vx[i],e.vy[i],e.vz[i]).normalize(),this._q.setFromUnitVectors(n,this._d),this._s.set(1,1,22),this._m.compose(this._d.clone().multiplyScalar(-22).add(new P(e.x[i],e.y[i],e.z[i])),this._q,this._s),this.tracers.setMatrixAt(i,this._m),this.tracers.setColorAt(i,this._c[e.team[i]]);this.tracers.count=t,this.tracers.instanceMatrix.needsUpdate=!0,this.tracers.instanceColor&&(this.tracers.instanceColor.needsUpdate=!0)}explosion(e,t=1){let n=Math.round((this.q>=1?16:9)*Math.min(2,t));for(let i=0;i<n;i++){let r=22*t;this.fire.emit(e.x+Ne(3*t),e.y+Ne(3*t),e.z+Ne(3*t),Ne(r),Ne(r)+r*.3,Ne(r),.5+Math.random()*.6,14*t,46*t,1,.55+Math.random()*.3,.15,.9,2.5)}for(let i=0;i<n;i++){let r=16*t;this.smoke.emit(e.x+Ne(5*t),e.y+Ne(5*t),e.z+Ne(5*t),Ne(r),Ne(r)+6,Ne(r),2+Math.random()*2.5,20*t,80*t,.12,.12,.13,.75,1.2,-2)}this.fire.emit(e.x,e.y,e.z,0,0,0,.18,120*t,200*t,1,.95,.8,1);for(let i=0;i<8;i++)this.fire.emit(e.x,e.y,e.z,Ne(70*t),Ne(70*t)+20,Ne(70*t),.8+Math.random(),5,2,1,.8,.4,1,.8,30)}spark(e){for(let t=0;t<3;t++)this.fire.emit(e.x,e.y,e.z,Ne(30),Ne(30),Ne(30),.2+Math.random()*.2,5,1,1,.9,.5,1);this.smoke.emit(e.x,e.y,e.z,Ne(5),Ne(5),Ne(5),.5,4,12,.3,.3,.3,.5)}dust(e){for(let t=0;t<2;t++)this.smoke.emit(e.x,e.y+1,e.z,Ne(8),6+Math.random()*8,Ne(8),.9,6,22,.62,.55,.45,.6,1.5)}flak(e){this.fire.emit(e.x,e.y,e.z,0,0,0,.12,40,60,1,.8,.5,1);for(let t=0;t<4;t++)this.smoke.emit(e.x+Ne(6),e.y+Ne(6),e.z+Ne(6),Ne(6),Ne(6),Ne(6),2.5,22,50,.1,.1,.1,.7,1)}trail(e,t,n,i,r=5,a=1.6,o=.5){this.smoke.emit(e.x+Ne(.6),e.y+Ne(.6),e.z+Ne(.6),Ne(1.5),Ne(1.5),Ne(1.5),a,r,r*3.2,t,n,i,o,.5)}flame(e,t=6){this.fire.emit(e.x+Ne(1),e.y+Ne(1),e.z+Ne(1),Ne(3),Ne(3)+2,Ne(3),.35,t,t*2.2,1,.5+Math.random()*.3,.12,.9,1)}glow(e,t,n,i,r){this.fire.emit(e.x,e.y,e.z,0,0,0,.06,t,t,n,i,r,1)}splash(e){for(let t=0;t<6;t++)this.smoke.emit(e.x+Ne(4),1,e.z+Ne(4),Ne(10),18+Math.random()*20,Ne(10),1.2,8,26,.9,.95,1,.7,.5,30)}dispose(){this.smoke.dispose(),this.fire.dispose(),this.scene.remove(this.tracers),this.tracers.geometry.dispose(),this.tracers.material.dispose()}};var $e=null,_i=null,Xo=null,Un=null,qf=!0,tu={};function zt(){if($e||!qf)return!!$e;let s=window.AudioContext||window.webkitAudioContext;if(!s)return!1;try{$e=new s,_i=$e.createGain(),_i.gain.value=.55,_i.connect($e.destination),Xo=$e.createBuffer(1,$e.sampleRate*2,$e.sampleRate);let e=Xo.getChannelData(0);for(let t=0;t<e.length;t++)e[t]=Math.random()*2-1}catch{$e=null}return!!$e}function $i(s,e){let t=performance.now();return tu[s]&&t-tu[s]<e?!0:(tu[s]=t,!1)}function Mr(s,e,t,n,i="lowpass",r){let a=$e.createBufferSource();a.buffer=Xo,a.loop=!0;let o=$e.createBiquadFilter();o.type=i,o.frequency.value=e,o.Q.value=t,r&&o.frequency.exponentialRampToValueAtTime(r,$e.currentTime+s);let l=$e.createGain();l.gain.setValueAtTime(n,$e.currentTime),l.gain.exponentialRampToValueAtTime(.001,$e.currentTime+s),a.connect(o),o.connect(l),l.connect(_i),a.start(0,Math.random()),a.stop($e.currentTime+s+.05)}function on(s,e,t,n="square",i){let r=$e.createOscillator();r.type=n,r.frequency.value=s,i&&r.frequency.exponentialRampToValueAtTime(i,$e.currentTime+e);let a=$e.createGain();a.gain.setValueAtTime(t,$e.currentTime),a.gain.exponentialRampToValueAtTime(.001,$e.currentTime+e),r.connect(a),a.connect(_i),r.start(),r.stop($e.currentTime+e+.02)}var Se={setEnabled(s){qf=s,s||this.engineStop(),_i&&(_i.gain.value=s?.55:0)},unlock(){zt()&&$e.state==="suspended"&&$e.resume()},gun(){!zt()||$i("gun",55)||(Mr(.07,1800,.8,.28,"bandpass"),on(110,.05,.12,"square",60))},missile(){zt()&&Mr(1.1,500,.7,.5,"bandpass",2600)},rocket(){!zt()||$i("rk",70)||Mr(.4,900,.7,.3,"bandpass",2400)},flare(){zt()&&Mr(.25,3500,1,.2,"highpass")},explosion(s=1){!zt()||$i("ex",60)||(Mr(1.4,700,.5,.9*s,"lowpass",60),on(70,.5,.4*s,"sine",30))},hit(){!zt()||$i("hit",70)||(Mr(.09,2600,2,.3,"bandpass"),on(300,.06,.1,"triangle",120))},hitMarker(){!zt()||$i("hm",60)||on(1500,.04,.08,"square")},lockBeep(){!zt()||$i("lb",160)||on(1250,.06,.07,"square")},lockTone(){!zt()||$i("lt",110)||on(1900,.1,.08,"square")},warning(){!zt()||$i("warn",230)||(on(760,.1,.12,"sawtooth"),on(560,.1,.1,"sawtooth"))},click(){zt()&&on(880,.05,.08,"triangle")},buy(){zt()&&(on(660,.09,.1,"triangle"),setTimeout(()=>$e&&on(990,.14,.1,"triangle"),90))},deny(){zt()&&on(180,.18,.12,"sawtooth")},win(){zt()&&[523,659,784,1046].forEach((s,e)=>setTimeout(()=>$e&&on(s,.3,.12,"triangle"),e*140))},lose(){zt()&&[392,330,262].forEach((s,e)=>setTimeout(()=>$e&&on(s,.4,.12,"triangle"),e*200))},engineStart(){if(!zt()||Un)return;let s=$e.createBufferSource();s.buffer=Xo,s.loop=!0;let e=$e.createBiquadFilter();e.type="lowpass",e.frequency.value=400;let t=$e.createGain();t.gain.value=0;let n=$e.createOscillator();n.type="sawtooth",n.frequency.value=60;let i=$e.createGain();i.gain.value=0,s.connect(e),e.connect(t),t.connect(_i),n.connect(i),i.connect(_i),s.start(),n.start(),Un={s,f:e,g:t,o:n,og:i}},engineSet(s,e,t){if(!Un||!$e)return;let n=$e.currentTime;Un.f.frequency.setTargetAtTime(300+s*900+(e?1200:0)+t*500,n,.15),Un.g.gain.setTargetAtTime(.07+s*.1+(e?.12:0),n,.15),Un.o.frequency.setTargetAtTime(45+s*50+(e?15:0),n,.15),Un.og.gain.setTargetAtTime(.015+s*.02,n,.15)},engineStop(){if(Un){try{Un.s.stop(),Un.o.stop()}catch{}Un=null}}};var kn=P,$f=new kn(0,1,0),qn=new It,nu=new rn,Fe=new kn,Qt=new kn,da=new kn,Oe=(s,e,t)=>s<e?e:s>t?t:s,Sr=1050,br=class{constructor(e,t){this.g=e,this.isAircraft=!0,this.kind=t.kind||"fighter",this.team=t.team,this.isPlayer=!!t.isPlayer,this.name=t.name||"Bandit",this.jet=t.jet,this.stats=t.stats,this.pos=new kn(t.x,t.y,t.z),this.aim=this.pos,this.quat=new It().setFromAxisAngle($f,-(t.heading||0)),this.fwd=new kn,this.up=new kn,this.right=new kn,this.axes(),this.speed=t.speed||this.stats.maxSpeed*.62,this.vel=this.fwd.clone().multiplyScalar(this.speed),this.throttle=.8,this.ab=!1,this.hp=this.maxHp=Math.round(this.stats.hp*(t.hpMul||1)),this.parts={engine:1,wingL:1,wingR:1,tail:1},this.burn=0,this.input={pitch:0,roll:0,yaw:0,throttle:.8,ab:!1,brake:!1,gun:!1},this.cp=0,this.cr=0,this.cy=0,this.gload=1,this.stalled=!1,this.radius=t.radius||9;let n=t.gun===void 0?this.jet.gun:t.gun;this.gun=n?{def:n,heat:0,acc:1,ammo:n.ammo,over:!1}:null,this.slots=t.slots||[],this.slot=0,this.lockT=0,this.locked=!1,this.target=null,this.flares=t.flares===void 0?8:t.flares,this.maxFlares=this.flares,this.flareCd=0,this.incoming=0,this.threat=null,this.alive=!0,this.dying=0,this.removed=!1,this.mesh=t.mesh,this.mesh.position.copy(this.pos),this.mesh.quaternion.copy(this.quat),e.scene.add(this.mesh),this.trailColor=t.trailColor||null,this.role=t.role||"fighter",this.protect=t.protect||null,this.prefer=t.prefer||null,this.waypoints=t.waypoints||null,this.wp=0,this.arrived=!1,this.cruise=t.cruise||0,this.essential=!!t.essential,this.kills=0,this.lastHitBy=null,this.fxT=0,this.jinkT=0,this.turretCd=Math.random()*2,this.turretBurst=0,this.half=(this.jet.shape?this.jet.shape.L:14)/2,this.span=this.jet.shape?this.jet.shape.wing.span:5,this.ai=null}axes(){this.fwd.set(0,0,-1).applyQuaternion(this.quat),this.up.set(0,1,0).applyQuaternion(this.quat),this.right.set(1,0,0).applyQuaternion(this.quat)}update(e){if(!this.alive)return this.updateDying(e);let t=this.g,n=this.stats,i=this.input,r=t.fx,a=Math.min(1,e*(this.easy?6.5:7));this.cp+=(Oe(i.pitch,-1,1)-this.cp)*a,this.cr+=(Oe(i.roll,-1,1)-this.cr)*a,this.cy+=(Oe(i.yaw,-1,1)-this.cy)*a,this.throttle+=Oe(i.throttle-this.throttle,-e*1.2,e*1.2),this.ab=i.ab&&this.parts.engine>.3;let o=this.speed,l=.45+.55*this.parts.engine,c=.55+.45*Math.min(this.parts.wingL,this.parts.wingR),h=.5+.5*this.parts.tail,u=o<n.corner?Math.max(.2,o/n.corner):Math.pow(n.corner/o,.55);this.easy&&(u=Math.max(u,.8)),this.stalled=o<n.stall;let d;if(this.easy){let _=n.turn*u*c*h*(this.stalled?.35:1),y=this.cr,R=this.cp,T=Math.hypot(y,R);T>1&&(y/=T,R/=T);let E=i.gun?.42:1,C=(y*_*1.2+this.cy*.3*u)*E,S=R*_*1.1*E,M=Math.asin(Oe(this.fwd.y,-1,1)),I=this.up.y<.25||Math.abs(this.fwd.y)>.85;!I&&Math.abs(R)<.06&&Math.abs(M)<.22&&(S=Oe(-M*1.2,-.25,.25)),this.tracking=!1;let z=this.target;if(i.gun&&z&&z.alive&&z.isAircraft){t.leadPoint(this,z,Qt),Qt.sub(this.pos);let F=Qt.length();Qt.normalize();let V=Qt.angleTo(this.fwd);if(F<1700&&V<.5){let Z=Qt.dot(this.right),H=Qt.dot(this.up),ee=Math.cos(I?0:Math.atan2(-this.right.y,this.up.y)),q=Math.sin(I?0:Math.atan2(-this.right.y,this.up.y)),le=V<t.aimCone?3:1.7;C+=Oe((Z*ee+H*q)*le,-_*.9,_*.9),S+=Oe((H*ee-Z*q)*le,-_*.9,_*.9),this.tracking=!0}}if(I)this.quat.multiply(qn.setFromEuler(nu.set(S*e,-C*e,0,"XYZ")));else{this.quat.premultiply(qn.setFromAxisAngle($f,-C*e)),Fe.set(-this.fwd.z,0,this.fwd.x),Fe.lengthSq()>1e-6&&this.quat.premultiply(qn.setFromAxisAngle(Fe.normalize(),S*e)),this.axes();let F=Math.atan2(-this.right.y,this.up.y),V=Oe(y*1.05,-1.05,1.05)+(this.parts.wingR-this.parts.wingL)*.25,Z=Oe((V-F)*4.6,-n.roll,n.roll);this.quat.multiply(qn.setFromAxisAngle(Fe.set(0,0,1),-Z*e))}d=Math.hypot(C,S)}else{d=this.cp*n.turn*u*c*h*(this.stalled?.35:1),d<0&&(d*=.5);let _=this.cr*n.roll*Oe(o/(n.corner*.7),.3,1)*(.6+.4*c)+(this.parts.wingL-this.parts.wingR)*.3,y=this.cy*Math.min(.35,n.turn*.6)*u;qn.setFromEuler(nu.set(d*e,-y*e,-_*e,"XYZ")),this.quat.multiply(qn)}this.stalled&&(Fe.set(0,-1,0).cross(this.fwd).negate(),Fe.lengthSq()>1e-4&&this.quat.premultiply(qn.setFromAxisAngle(Fe.normalize(),e*(.35+.8*(1-o/n.stall))))),this.quat.normalize(),this.axes();let f=n.accel*l*(this.ab?this.boostMode?1.4:1:.1+.6*this.throttle);this.easy&&o<n.stall*1.7&&(f=Math.max(f,n.accel*l*1.2)),f*=Oe((15e3-this.pos.y)/4e3,.15,1);let g=n.accel*(o/n.maxSpeed)*(o/n.maxSpeed)*(i.brake?2.8:1),x=d/n.turn,m=n.accel*(this.easy?.85:1.5)*x*x;this.speed=Oe(o+(f-g-m-9.81*this.fwd.y*(this.easy?.7:1))*e,this.easy?n.stall*1.15:25,n.maxSpeed*1.25),this.vel.copy(this.fwd).multiplyScalar(this.speed),this.stalled&&(this.vel.y-=(n.stall-o)*1.2+8),this.pos.addScaledVector(this.vel,e),this.gload=d*o/9.81+(this.easy?1:this.up.y);let p=t.world.surfaceAt(this.pos.x,this.pos.z);if(this.pos.y<p+3)if(this.isPlayer&&t.cheats.god)this.pos.y=p+3,this.fwd.y<.05&&this.quat.premultiply(qn.setFromAxisAngle(this.right,.25));else{this.pos.y=p+2,this.crashed=!0,this.hp=0,this.kill(this.lastHitBy,!0);return}if(this.gun){let _=this.gun;i.gun&&!_.over&&_.ammo>0?this.fireGun(e):(_.acc=Math.min(1,_.acc+e*_.def.rof),_.heat=Math.max(0,_.heat-e*.3)),_.over&&_.heat<.35&&(_.over=!1)}for(let _ of this.slots)_.cd>0&&(_.cd-=e);this.flareCd>0&&(this.flareCd-=e),this.updateLock(e),this.kind==="bomber"&&this.updateTurret(e),this.jinkT>0&&(this.jinkT-=e),this.mesh.position.copy(this.pos),this.mesh.quaternion.copy(this.quat);let v=this.mesh.userData.flames;if(v&&v.length){let _=this.ab?6.5+Math.random()*1.5:.3+this.throttle*1.2,y=this.ab?1:.5;for(let R of v)R.scale.set(y,y,_)}if(this.fxT-=e,this.fxT<=0){this.fxT=this.isPlayer?.03:.07;let _=this.hp/this.maxHp;if(this.burn>0?(Fe.copy(this.pos).addScaledVector(this.fwd,-this.half),r.flame(Fe,7),r.trail(Fe,.08,.08,.08,7,2.2,.7)):_<.5&&(Fe.copy(this.pos).addScaledVector(this.fwd,-this.half),r.trail(Fe,.16,.16,.17,5,1.8,_<.25?.7:.4)),this.trailColor&&(this.isPlayer||Math.abs(this.gload)>5)){let y=Oe((Math.abs(this.gload)-2.5)/6,.08,.6),R=this.trailColor;for(let T of[1,-1])Fe.copy(this.pos).addScaledVector(this.right,T*(this.span+.5)).addScaledVector(this.fwd,-this.half*.3),r.trail(Fe,R.r,R.g,R.b,1.6,1.3,y)}}this.burn>0&&(this.burn-=e,this.hp-=this.maxHp*.025*e,this.hp<=0&&this.kill(this.lastHitBy))}updateDying(e){if(this.removed)return;let t=this.g;this.dying-=e,this.vel.y-=14*e,this.vel.multiplyScalar(1-.15*e),this.pos.addScaledVector(this.vel,e),this.quat.multiply(qn.setFromEuler(nu.set(-.5*e,0,-3.2*e*(this.spin||1)))),this.axes(),this.mesh.position.copy(this.pos),this.mesh.quaternion.copy(this.quat),this.fxT-=e,this.fxT<=0&&(this.fxT=.04,t.fx.flame(this.pos,9),t.fx.trail(this.pos,.07,.07,.07,9,2.6,.8)),(this.pos.y<t.world.surfaceAt(this.pos.x,this.pos.z)+2||this.dying<=0)&&(t.boom(this.pos,1.6),this.remove())}remove(){this.removed||(this.removed=!0,this.g.scene.remove(this.mesh))}damage(e,t,n){if(!this.alive)return;if(this.isPlayer){if(this.g.cheats.god)return;e*=this.g.dmgMul}else this.kind!=="fighter"&&!(t&&t.isPlayer)&&(e*=.3);this.hp-=e,t&&(this.lastHitBy=t),this.jinkT=1.6;let i;n?(da.copy(n).sub(this.pos).applyQuaternion(qn.copy(this.quat).invert()),i=da.x>2?"wingR":da.x<-2?"wingL":da.z>1.5?Math.random()<.5?"engine":"tail":null):i=["engine","wingL","wingR","tail"][Math.random()*4|0],i&&(this.parts[i]=Math.max(0,this.parts[i]-e/(this.maxHp*.55)),i==="engine"&&this.parts.engine<.45&&Math.random()<.3&&(this.burn=6)),this.isPlayer?this.g.onPlayerHit(e):this.ai&&this.kind==="fighter"&&t&&t.isAircraft&&t.team!==this.team&&t.alive&&Math.random()<.35&&(this.ai.target=t,this.ai.think=4),this.hp<=0&&this.kill(t)}kill(e,t){this.alive&&(this.alive=!1,this.hp=0,this.dying=t?0:this.kind==="fighter"?4.5:7,this.spin=Math.random()<.5?1:-1,this.g.boom(this.pos,this.kind==="fighter"?1.3:2.4),t&&this.remove(),this.g.onKill(this,e||this.lastHitBy,t))}fireGun(e){let t=this.gun,n=this.g,i=t.def;t.acc+=e*i.rof;let r=Math.floor(t.acc);if(r<=0)return;t.acc-=r;let a=this.fwd;if(this.isPlayer&&n.assist&&this.target&&this.target.alive){n.leadPoint(this,this.target,Qt),Qt.sub(this.pos);let l=Qt.length();Qt.normalize(),n.inCircle=l<1700&&Qt.angleTo(this.fwd)<n.aimCone,n.inCircle&&(a=da.copy(this.fwd).lerp(Qt,this.easy?1:.75).normalize())}let o=!0;for(;r-- >0&&t.ammo>0;){Fe.copy(this.pos).addScaledVector(this.fwd,this.half+1).addScaledVector(this.up,-.4);let l=i.spread,c=a.x+(Math.random()-.5)*2*l,h=a.y+(Math.random()-.5)*2*l,u=a.z+(Math.random()-.5)*2*l,d=Sr+this.speed;n.bullets.add(Fe.x,Fe.y,Fe.z,c*d,h*d,u*d,1.5,i.dmg*this.stats.gunDmg*(this.isPlayer&&this.easy?.5:.3),this.team,this),o||t.ammo--,t.heat+=i.heat*this.stats.gunHeat*.5}t.heat>=1&&(t.heat=1,t.over=!0),this.isPlayer?(Se.gun(),n.shake=Math.max(n.shake,this.easy?.06:.25)):n.distToPlayer(this.pos)<900&&Se.gun(),n.fx.glow(Fe,9,1,.8,.4)}updateTurret(e){let t=this.g;if(this.turretCd-=e,this.turretCd>0)return;let n=t.nearestEnemy(this,1100,!0);if(!n){this.turretCd=.6;return}this.turretBurst<=0&&(this.turretBurst=10),this.turretBurst--,this.turretCd=this.turretBurst<=0?1.6+Math.random()*1.4:.09,Fe.subVectors(n.pos,this.pos);let i=Fe.length();Fe.addScaledVector(n.vel,i/900).addScaledVector(this.vel,-i/900);let r=i*.035;Fe.x+=(Math.random()-.5)*r,Fe.y+=(Math.random()-.5)*r,Fe.z+=(Math.random()-.5)*r,Fe.normalize().multiplyScalar(900).add(this.vel),t.bullets.add(this.pos.x,this.pos.y+3,this.pos.z,Fe.x,Fe.y,Fe.z,1.4,3,this.team,this)}curSlot(){return this.slots[this.slot]}updateLock(e){let t=this.slots[this.slot],n=this.target,i=!1,r=1;t&&t.count>0&&n&&n.alive&&(t.def.kind==="ir"||t.def.kind==="radar"||t.def.kind==="agm")&&t.def.kind==="agm"==!n.isAircraft&&(Fe.subVectors(n.pos,this.pos),Fe.length()<t.def.range*this.stats.lockRange&&this.fwd.angleTo(Fe)<t.def.cone*(this.isPlayer&&this.easy?1.5:1)&&this.g.world.los(this.pos,n.pos)&&(i=!0,r=n.stats&&n.stats.stealth||1)),i?this.lockT=Math.min(1,this.lockT+e/(t.def.lockTime*this.stats.lockTime*r*(this.isPlayer&&this.easy?.55:1))):this.lockT=Math.max(0,this.lockT-e*1.5),this.locked=i&&this.lockT>=1}fireSlot(){let e=this.slots[this.slot];if(!e||e.count<=0||e.cd>0)return!1;let t=e.def;if(t.kind==="ir"||t.kind==="radar"||t.kind==="agm"){if(!this.locked||!this.target||!this.target.alive)return!1;this.g.spawnMissile(this,t,this.target),e.cd=.7}else t.kind==="rocket"?(this.g.spawnMissile(this,t,null),e.cd=.12):t.kind==="bomb"&&(this.g.spawnBomb(this,t),e.cd=.28);return this.isPlayer&&this.g.cheats.ammo||e.count--,!0}dropFlare(){return this.flares<=0||this.flareCd>0||!this.alive?!1:(this.isPlayer&&this.g.cheats.ammo||this.flares--,this.flareCd=.55,this.g.spawnFlare(this),!0)}};function Yf(s,e,t){let n=[],i=(r,a,o)=>{let l=an[r];if(!l||!a)return;let c=a*l.per*(l.kind==="bomb"&&o?2:1);n.push({def:l,count:c,max:c,cd:0})};return i(e,s.hard[0]),i(t,s.hard[1],s.attacker),n}var qo=class{constructor(e,t,n,i,r,a={}){this.g=e,this.isAircraft=!1,this.kind=t,this.team=n;let o=Vf[t],l=t==="ship"||t==="cargo",c=a.exact?{x:i,z:r,y:l?0:e.world.surfaceAt(i,r)}:e.world.findSite(i,r,l);this.pos=new kn(c.x,c.y,c.z),this.vel=new kn,this.hp=this.maxHp=Math.round(o.hp*(a.hpMul||1)),this.radius=o.radius,this.name=a.name||o.name,this.alive=!0,this.essential=!!a.essential,this.cd=3+Math.random()*6,this.burst=0,this.bcd=0,this.skill=a.skill===void 0?.5:a.skill,this.armed=t==="sam"||t==="aaa"||t==="ship",this.mesh=Gf(t,n),this.mesh.position.copy(this.pos),this.mesh.rotation.y=a.rot===void 0?Math.random()*6.28:a.rot,this.aim=new kn(this.pos.x,this.pos.y+o.radius*.5,this.pos.z),e.scene.add(this.mesh)}update(e){if(!this.alive||!this.armed)return;let t=this.g;if((this.kind==="sam"||this.kind==="ship")&&(this.cd-=e,this.cd<=0)){let n=t.nearestEnemy(this,_h.range,!0,t.samCeiling);n&&t.world.los(this.aim,n.pos)?(t.spawnMissile(this,_h,n),this.cd=(this.kind==="ship"?15:11)-this.skill*4+Math.random()*4):this.cd=1.2}if((this.kind==="aaa"||this.kind==="ship")&&(this.bcd-=e,this.bcd<=0)){let n=t.nearestEnemy(this,2600,!0,t.samCeiling);if(!n){this.bcd=.8;return}this.burst<=0&&(this.burst=9),this.burst--,this.bcd=this.burst<=0?2.6-this.skill+Math.random():.1,Fe.subVectors(n.pos,this.aim);let i=Fe.length(),r=i/850;Fe.addScaledVector(n.vel,r);let a=i*(.07-.04*this.skill);Fe.x+=(Math.random()-.5)*a,Fe.y+=(Math.random()-.5)*a,Fe.z+=(Math.random()-.5)*a,Math.random()<.25&&(Qt.copy(this.aim).add(Fe),t.fx.flak(Qt)),Fe.normalize().multiplyScalar(850),t.bullets.add(this.aim.x,this.aim.y+4,this.aim.z,Fe.x,Fe.y,Fe.z,3,5,this.team,this)}}damage(e,t){this.alive&&(this.hp-=e,this.hp<=0&&this.kill(t))}kill(e){if(!this.alive)return;this.alive=!1,this.hp=0;let t=this.g;t.boom(this.aim,this.radius>20?3:1.8),this.mesh.scale.y=.35,this.mesh.traverse(n=>{n.material&&(n.material=z_)}),t.smokers.push({pos:this.aim.clone(),t:30,size:this.radius>20?30:16}),t.onKill(this,e,!1)}},z_=new ci({color:1841946});var wr=P,Yi=new wr,Xe=new wr,H_=new wr,V_=s=>{for(;s>Math.PI;)s-=Math.PI*2;for(;s<-Math.PI;)s+=Math.PI*2;return s},xs=class{constructor(e,t=.5){this.ac=e,this.skill=t,this.think=Math.random(),this.target=null,this.msCd=5+Math.random()*8,this.err=new wr,this.maxIn=.72+.28*t,this.offset=new wr((Math.random()-.5)*700,80+Math.random()*160,250+Math.random()*300),this.jink=new wr,this.jinkSet=0,this.orbit=Math.random()*6.28,this.extend=0,this.burst=0}update(e,t){let n=this.ac,i=n.input;if(i.gun=!1,i.brake=!1,i.ab=!1,i.yaw=0,n.kind!=="fighter")return this.route(e,t);let r=t.world,a=t.aiMinAlt,o=n.pos.y-r.surfaceAt(n.pos.x,n.pos.z),l=n.pos.y+n.vel.y*2.2-r.surfaceAt(n.pos.x+n.vel.x*2.2,n.pos.z+n.vel.z*2.2),c=n.pos.y+n.vel.y*4.5-r.surfaceAt(n.pos.x+n.vel.x*4.5,n.pos.z+n.vel.z*4.5);if(Math.min(o,l,c)<a){i.roll=n.up.y<0?Math.sign(n.right.y||1):Oe(n.right.y*4,-1,1),i.pitch=n.up.y>.4?1:.1,i.throttle=1,i.ab=!0;return}if(n.pos.y>9e3){Xe.copy(n.pos).addScaledVector(n.fwd,2e3),Xe.y=6e3,this.steerTo(Xe),i.throttle=.8;return}if(r.outOfBounds(n.pos,2200)){Xe.set(0,Math.max(n.pos.y,r.map.base+1500),0),this.autopilot(Xe,1,n.stats.maxSpeed*.75);return}if(this.think-=e,this.think<=0&&(this.think=.5+Math.random()*.7,this.pickTarget(t),this.err.set(Math.random()-.5,Math.random()-.5,Math.random()-.5).multiplyScalar(2)),n.incoming>0&&n.threat&&n.threat.pos.distanceTo(n.pos)<2600){n.flares>0&&n.flareCd<=0&&Math.random()<(.5+1.5*this.skill)*e&&n.dropFlare(),Xe.copy(n.threat.dir).cross(H_.set(0,1,0)),Xe.dot(n.fwd)<0&&Xe.negate(),Xe.multiplyScalar(1500).add(n.pos),Xe.y=n.pos.y-200,this.steerTo(Xe),i.throttle=1,i.ab=!0;return}if(n.jinkT>0&&this.skill>.55){this.jinkSet<=0&&(this.jink.set(Math.random()-.5,Math.random()-.3,Math.random()-.5).normalize(),this.jinkSet=1.2),this.jinkSet-=e,Xe.copy(n.pos).addScaledVector(n.fwd,500).addScaledVector(this.jink,900),this.steerTo(Xe),i.throttle=1,i.ab=!0;return}let h=this.target;if(!h||!h.alive)return n.target=null,this.cruise(e,t);n.target=h,Yi.subVectors(h.pos,n.pos);let u=Yi.length();if(!h.isAircraft)return this.strike(e,t,h,u);if(this.extend>0){this.extend-=e,Xe.copy(n.pos).addScaledVector(n.fwd,1500),Xe.y=n.pos.y+100,this.steerTo(Xe),i.throttle=1,i.ab=!0;return}if(u<1600){let g=u/Sr;Xe.copy(h.pos).addScaledVector(h.vel,g).addScaledVector(n.vel,-g)}else Xe.copy(h.pos);Xe.addScaledVector(this.err,u*.09*(1-this.skill)*(1-this.skill));let d=u<1300&&h.fwd.dot(Yi)<-.8*u&&n.fwd.dot(Yi)>.8*u;d&&this.skill<.7&&Xe.addScaledVector(n.right,this.offset.x>0?260:-260).addScaledVector(n.up,120);let f=this.steerTo(Xe);this.burst-=e,this.burst<-.5-(1-this.skill)&&(this.burst=.5+this.skill),u<950&&f<.045+.04*(1-this.skill)&&this.burst>0&&!(d&&this.skill<.7)&&(i.gun=!n.gun.over),this.msCd-=e,n.locked&&this.msCd<=0&&u>450&&(h.incoming<1||this.skill>.85)&&n.fireSlot()&&(this.msCd=16-9*this.skill+Math.random()*5),i.throttle=1,i.ab=u>1400||n.speed<n.stats.corner*.9,u<420&&f<.5&&n.speed>h.speed+10&&(i.throttle=.15,i.ab=!1,i.brake=!0),u<130&&(this.extend=1.5+Math.random())}strike(e,t,n,i){let r=this.ac,a=r.input;if(this.extend>0){this.extend-=e,Xe.copy(r.pos).addScaledVector(r.fwd,2500),Xe.y=n.pos.y+900,this.autopilot(Xe,1,r.stats.maxSpeed*.7);return}Xe.copy(n.pos),Xe.y+=i>2500?500:10;let o=this.steerTo(Xe);a.throttle=.8,i<1100&&o<.05&&(a.gun=!r.gun.over),this.msCd-=e,r.locked&&this.msCd<=0&&r.fireSlot()&&(this.msCd=5+Math.random()*3),i<500&&(this.extend=7)}cruise(e,t){let n=this.ac,i=n.protect&&n.protect.alive?n.protect:null;if(i){Xe.copy(i.pos).addScaledVector(i.right,this.offset.x).addScaledVector(i.fwd,-this.offset.z+600),Xe.y+=this.offset.y;let r=Xe.distanceTo(n.pos);this.autopilot(Xe,1,Oe(i.speed+(r-300)*.15,i.speed*.8,n.stats.maxSpeed))}else{this.orbit+=e*.05;let r=t.focus;Xe.set(r.x+Math.cos(this.orbit)*2500,Math.max(r.y,t.world.map.base+1200),r.z+Math.sin(this.orbit)*2500),this.autopilot(Xe,1,n.stats.maxSpeed*.6)}}route(e,t){let n=this.ac;n.incoming>0&&n.flares>0&&n.flareCd<=0&&Math.random()<e*1.2&&n.dropFlare();let i=n.waypoints;if(!i||!i.length){Xe.copy(n.pos).addScaledVector(n.fwd,3e3),this.autopilot(Xe,.5,n.cruise);return}let r=i[Math.min(n.wp,i.length-1)],a=r.x-n.pos.x,o=r.z-n.pos.z;if(a*a+o*o<700*700&&(n.wp<i.length-1?n.wp++:n.arrived||(n.arrived=!0,t.onArrive(n))),n.arrived){Xe.copy(n.pos).addScaledVector(n.fwd,3e3),Xe.y=r.y,this.autopilot(Xe,.5,n.cruise);return}this.autopilot(r,.55,n.cruise);let l=t.world.surfaceAt(n.pos.x+n.vel.x*6,n.pos.z+n.vel.z*6);n.pos.y-l<350&&(n.input.pitch=.8)}pickTarget(e){let t=this.ac,n=null,i=1e12,r=t.role==="escort"&&t.protect&&t.protect.alive?t.protect:null,a=t.role==="striker"?e.grounds:e.aircraft;for(let o of a){if(!o.alive||o.team===t.team)continue;let l=o.pos.distanceTo(t.pos);if(!(r&&o.pos.distanceTo(r.pos)>4500&&l>2500)){if(t.prefer&&t.prefer.includes(o.kind)&&(l*=.3),o.isPlayer&&(l*=e.playerThreat),o===this.target)l*=.8;else if(o.isAircraft){let c=0;for(let h of e.aircraft)h.alive&&h.ai&&h!==t&&h.team===t.team&&h.ai.target===o&&c++;l*=1+.7*c,o.isPlayer&&c>=2&&(l*=6)}l<i&&(i=l,n=o)}}if(!n&&t.role==="striker")for(let o of e.aircraft){if(!o.alive||o.team===t.team)continue;let l=o.pos.distanceTo(t.pos);l<i&&(i=l,n=o)}if(n!==this.target&&(t.lockT=0),this.target=n,n&&t.slots.length>1){let o=n.isAircraft?["ir","radar"]:["agm"],l=t.slots.findIndex(c=>c.count>0&&o.includes(c.def.kind));l>=0&&(t.slot=l)}}steerTo(e){let t=this.ac,n=t.input;Yi.subVectors(e,t.pos).normalize();let i=Yi.dot(t.right),r=Yi.dot(t.up),a=Yi.dot(t.fwd),o=Math.acos(Oe(a,-1,1)),l=this.maxIn;if(o<.12)n.pitch=Oe(r*10,-1,1)*l,n.yaw=Oe(i*10,-1,1),n.roll=Oe(i*4,-.5,.5);else{let c=Math.atan2(i,r);n.roll=Oe(c*2.2,-1,1);let h=Math.abs(c);n.pitch=h<.9?Oe(o*2.5,.2,1)*l:h<1.6?.25:0,n.yaw=Oe(i*2,-.6,.6)}return o}autopilot(e,t,n){let i=this.ac,r=i.input,a=e.x-i.pos.x,o=e.z-i.pos.z,l=V_(Math.atan2(a,-o)-Math.atan2(i.fwd.x,-i.fwd.z)),c=Oe(l*1.5,-t,t),h=Math.atan2(-i.right.y,i.up.y);r.roll=Oe((c-h)*2.5,-1,1),r.yaw=Oe(l*2.5,-1,1);let u=Math.hypot(a,o),d=Oe((e.y-i.pos.y)/Math.max(900,u*.6),-.3,.3);r.pitch=Oe((d-i.fwd.y)*5+Math.abs(Math.sin(h))*Math.min(1,Math.abs(l))*.9,-1,1),r.throttle=Oe(.6+(n-i.speed)*.03,.05,1),r.ab=i.speed<n-50,r.brake=i.speed>n+40}};var ys=P,lt=new ys,mn=new ys,fa=new ys,iu=new It,su=new It,Zf=new Le,ru=new ys(0,0,-1),Kf=[[8010548,5910314,1842204],[7040850,5067324,11549230],[4869976,3356478,12729147],[9075290,6247232,8003359]],G_=[9279395,7568778,2774952],au=new wn(.28,.28,3.6,6).rotateX(Math.PI/2),W_=new $t({color:15263976,roughness:.4,metalness:.3}),X_=new ci({color:3950136}),ou=class{constructor(e){this.max=e,this.n=0;for(let t of["x","y","z","vx","vy","vz","life","dmg"])this[t]=new Float32Array(e);this.team=new Uint8Array(e),this.owner=new Array(e)}add(e,t,n,i,r,a,o,l,c,h){if(this.n>=this.max)return;let u=this.n++;this.x[u]=e,this.y[u]=t,this.z[u]=n,this.vx[u]=i,this.vy[u]=r,this.vz[u]=a,this.life[u]=o,this.dmg[u]=l,this.team[u]=c,this.owner[u]=h}kill(e){let t=--this.n;if(e!==t)for(let n of["x","y","z","vx","vy","vz","life","dmg","team","owner"])this[n][e]=this[n][t];this.owner[t]=null}update(e,t){for(let n=this.n-1;n>=0;n--){let i=this.x[n],r=this.y[n],a=this.z[n],o=this.vx[n]*e,l=this.vy[n]*e,c=this.vz[n]*e;this.vy[n]-=6*e,this.life[n]-=e;let h=this.life[n]<=0;if(!h){let u=o*o+l*l+c*c,d=t.targetsFor[this.team[n]];for(let g=0;g<d.length;g++){let x=d[g],m=x.aim,p=m.x-i,v=m.y-r,_=m.z-a,y=x.radius+70;if(p*p+v*v+_*_>y*y)continue;let R=Oe((p*o+v*l+_*c)/u,0,1),T=i+o*R,E=r+l*R,C=a+c*R,S=T-m.x,M=E-m.y,I=C-m.z;if(S*S+M*M+I*I<x.radius*x.radius){lt.set(T,E,C);let z=this.owner[n];x.damage(this.dmg[n],z,lt),t.fx.spark(lt),z===t.player&&(t.hitMarker=.12,Se.hitMarker()),h=!0;break}}let f=r+l;if(!h&&f<3200){let g=i+o,x=a+c,m=t.world.heightAt(g,x);f<m?(lt.set(g,m,x),t.fx.dust(lt),h=!0):t.world.map.water&&f<0&&(lt.set(g,0,x),Math.random()<.4&&t.fx.splash(lt),h=!0)}}h?this.kill(n):(this.x[n]=i+o,this.y[n]=r+l,this.z[n]=a+c)}}},$o=class{constructor(e,t,n,i){this.mission=e,this.save=t,this.onEnd=n,this.settings=t.s.settings,this.cheats=t.s.cheats,this.scene=new Vn,this.camera=new wt(62,window.innerWidth/window.innerHeight,2,6e4),this.world=new Ho(this.scene,e.map,e.tod,e.seed||7,this.settings.quality),i&&this.world.makeEnvironment(i),this.fx=new Wo(this.scene,this.settings.quality),this.aircraft=[],this.grounds=[],this.missiles=[],this.bombs=[],this.flares=[],this.smokers=[],this.bullets=new ou(700),this.targetsFor=[[],[]],this.time=0,this.phaseIdx=-1,this.phase=null,this.phaseTime=0,this.objective="",this.ended=!1,this.finished=!1,this.result=null,this.endTimer=0,this.feed=[],this.radioMsg=null,this.shake=0,this.hitMarker=0,this.flash=0,this.kills=0,this.groundKills=0,this.dmgTaken=0,this.wave=0,this.samCeiling=null,this.aiMinAlt=230,this.playerThreat=1,this.ctlMode=this.settings.controls||"easy",this.assist=this.ctlMode!=="manual",this.aimCone=this.ctlMode==="easy"?.13:.06,this.inCircle=!1,this.boostMode=(this.settings.speed||"boost")==="boost",this.retarget=0,this.zoom=0,this.boost=1,this.boostLock=!1;let r=e.campaign&&this.settings.difficulty||"normal";this.skillMul=r==="easy"?.6:r==="hard"?1.3:1,this.dmgMul=r==="easy"?.6:r==="hard"?1.35:e.mult?e.mult<1?.7:e.mult>1.5?1.3:1:1,this.focus=new ys(0,this.world.map.base+1800,0),this.navPoint=null,this.navLabel="",this.warn="",this.timer=null,this.oob=0,this.msSide=1,this.camMode=0,this.allyN=1,this.vars={},this.camQ=new It;let a=e.start||{x:0,y:2e3,z:6e3,heading:0};this.addPlayer(a),e.setup&&e.setup(this),this.nextPhase(),Se.engineStart()}addPlayer(e){let t=this.save.currentJet(),n=this.save.jetState(t.id),i=ms.find(o=>o.id===n.trail)||ms[0],r=e.agl?this.world.surfaceAt(e.x,e.z)+e.agl:e.y,a=new br(this,{isPlayer:!0,team:0,name:"You",jet:t,stats:Do(t,n.up),x:e.x,y:r,z:e.z,heading:e.heading||0,mesh:vr(t,{paint:n.paint,emblem:n.emblem}),slots:Yf(t,n.a,n.b),flares:t.flares,trailColor:new oe(i.c),speed:e.speed});return this.player=a,this.aircraft.push(a),this.camQ.copy(a.quat),a}addFighter(e,t,n,i,r,a,o,l={}){let c=jt[t]||jt.sparrow;e===1&&(o=Oe(o*this.skillMul,.03,.98));let h=Math.round(o*3),u=Do(c,{engine:h,airframe:h,armor:h,avionics:h,gun:h}),d=e===1?Kf[l.ace?0:Math.random()*Kf.length|0]:G_,f=c.tier>=4?"ir3":c.tier>=3?"ir2":"ir1",g=[{def:an[f],count:c.tier>=3?4:2,max:4,cd:0}];l.role==="striker"&&g.push({def:an.agm,count:4,max:4,cd:0});let x=new br(this,{team:e,jet:c,stats:u,x:n,y:i,z:r,heading:a,name:l.name||(e===1?c.name:++this.allyN===2?"Echo":"Falcon "+this.allyN),mesh:vr(c,{colors:d,emblem:l.ace?"skull":"none"}),slots:g,flares:Math.round(3+o*8),role:l.role,protect:l.protect,prefer:l.prefer,hpMul:l.hpMul,trailColor:l.ace?new oe(16732224):new oe(16777215)});return x.ai=new xs(x,o),x.ace=!!l.ace,this.aircraft.push(x),x}addWing(e,t,n,i,r,a,o,l,c={}){let h=c.jets||Af(n),u=[],d=Math.cos(o),f=Math.sin(o);for(let g=0;g<t;g++){let x=g-(t-1)/2,m=c.gap||(e===1?750:240),p=Math.abs(x)*m*.6+(e===1?Math.random()*500:0),v=i+d*x*m-Math.sin(o)*p,_=a+f*x*m+Math.cos(o)*p,y=this.world.surfaceAt(v,_);u.push(this.addFighter(e,h[Math.random()*h.length|0],v,Math.max(r+(e===1?(Math.random()-.5)*500:g%2*60),y+400),_,o,Oe(l+(Math.random()-.5)*.15,.05,1),c))}return u}addBig(e,t,n,i,r,a,o={}){let l=eu[e],c=Math.PI/180,h={maxSpeed:250,accel:9,turn:12*c,roll:30*c,hp:o.hp||700,corner:140,stall:60,lockTime:1,lockRange:1,gunDmg:1,gunHeat:1,stealth:1},u=o.colors||(t===1?e==="bomber"?[5523775,4208687,9054754]:[15328476,14077892,11022890]:l.colors),d=new br(this,{kind:e,team:t,jet:l,stats:h,x:n,y:i,z:r,heading:a,name:o.name||l.name,mesh:Hf(e,u),gun:null,flares:10,radius:e==="bomber"?24:28,speed:o.speed||185,waypoints:o.waypoints,cruise:o.speed||185,essential:o.essential});return d.ai=new xs(d,.5),this.aircraft.push(d),d}addGround(e,t,n,i,r={}){let a=new qo(this,e,t,n,i,r);return this.grounds.push(a),a}count(e,t){let n=0;for(let i of this.aircraft)i.alive&&i.team===e&&(!t||i.kind===t)&&n++;return n}countGround(e,t){let n=0;for(let i of this.grounds)i.alive&&i.team===e&&(!t||i.objective)&&n++;return n}distToPlayer(e){return this.camera.position.distanceTo(e)}nearestEnemy(e,t,n,i){let r=null,a=t*t;for(let o of this.aircraft){if(!o.alive||o.team===e.team||i!=null&&o.pos.y<i)continue;let l=o.pos.distanceToSquared(e.pos);l<a&&(a=l,r=o)}return r}leadPoint(e,t,n){let i=t.aim,r=i.distanceTo(e.pos)/Sr;for(let a=0;a<2;a++)n.copy(i).addScaledVector(t.vel,r).addScaledVector(e.vel,-r),r=n.distanceTo(e.pos)/Sr;return n}bombImpact(e){let t=this.player;e.copy(t.pos).addScaledVector(t.up,-2),mn.copy(t.vel);for(let n=0;n<240;n++){mn.y-=9.81*.15,e.addScaledVector(mn,.15);let i=this.world.surfaceAt(e.x,e.z);if(e.y<=i)return e.y=i,!0}return!1}say(e,t=""){this.feed.push({text:e,cls:t,t:5}),this.feed.length>5&&this.feed.shift()}radio(e,t="COMMAND"){this.radioMsg={text:e,who:t,t:5.5}}boom(e,t){this.fx.explosion(e,t);let n=this.distToPlayer(e);Se.explosion(Oe(1-n/5e3,.06,1)),n<400&&(this.shake=Math.max(this.shake,1.2*(1-n/400)))}onPlayerHit(e){this.dmgTaken+=e,this.flash=.35,this.shake=Math.max(this.shake,.7),Se.hit()}onKill(e,t,n){let i=t===this.player;e.team===1?i?(e.isAircraft?this.kills++:this.groundKills++,this.say(`Destroyed ${e.name}`,"good")):t&&t.name?(this.say(`${t.name} destroyed ${e.name}`),t.isAircraft&&t.team===0&&Math.random()<.5&&this.radio(["Splash one!","Bandit down.","Good kill, good kill.","Scratch one."][Math.random()*4|0],t.name.toUpperCase())):n&&this.say(`${e.name} crashed`):e.isPlayer||this.say(`${e.name} was lost`,"bad"),this.mission.onKill&&this.mission.onKill(this,e,t)}onArrive(e){this.mission.onArrive&&this.mission.onArrive(this,e)}spawnMissile(e,t,n){let i={def:t,target:n,team:e.team,owner:e,life:0,pos:e.pos.clone(),dir:new ys,speed:0,fxT:0,prev:new ys};return e.isAircraft?(this.msSide=-this.msSide,i.dir.copy(e.fwd),i.pos.addScaledVector(e.up,-1.6).addScaledVector(e.right,this.msSide*3.2),i.speed=e.speed+40,t.kind==="rocket"&&(i.dir.x+=(Math.random()-.5)*.012,i.dir.y+=(Math.random()-.5)*.012,i.dir.normalize(),i.speed=e.speed+250)):(i.pos.copy(e.aim),i.pos.y+=6,i.dir.subVectors(n.pos,i.pos).normalize(),i.dir.y+=.7,i.dir.normalize(),i.speed=140),i.mesh=new Me(au,W_),t.kind==="rocket"&&i.mesh.scale.setScalar(.6),this.scene.add(i.mesh),this.missiles.push(i),e===this.player?t.kind==="rocket"?Se.rocket():Se.missile():this.distToPlayer(i.pos)<1500&&Se.rocket(),n===this.player&&this.radio("Missile launch! Break, break!","RWR"),i}spawnBomb(e,t){let n={def:t,owner:e,team:e.team,pos:e.pos.clone().addScaledVector(e.up,-2),vel:e.vel.clone()};n.mesh=new Me(au,X_),n.mesh.scale.set(1.8,1.8,.8),this.scene.add(n.mesh),this.bombs.push(n)}spawnFlare(e){this.msSide=-this.msSide;let t={isFlare:!0,alive:!0,life:3.5,radius:5,pos:e.pos.clone().addScaledVector(e.up,-2),aim:null,vel:e.vel.clone().multiplyScalar(.55).addScaledVector(e.up,-35).addScaledVector(e.right,this.msSide*25)};t.aim=t.pos,this.flares.push(t);for(let n of this.missiles)n.target===e&&n.def.flareRes<1&&Math.random()>n.def.flareRes+(n.owner===this.player&&this.ctlMode==="easy"?.3:0)&&(n.target=t)}blast(e,t,n,i,r){let a=t.blast||0;if(a){for(let o of this.grounds){if(!o.alive||o.team===i||o===r)continue;let l=o.aim.distanceTo(e)-o.radius;l<a&&o.damage(t.dmg*Oe(1-l/a,.15,1),n)}for(let o of this.aircraft){if(!o.alive||o.team===i||o===r)continue;let l=o.pos.distanceTo(e);l<a&&o.damage(t.dmg*.4*(1-l/a),n,e)}}}detonate(e,t){let n=e.def;this.boom(e.pos,n.blast?1+n.blast/40:.9),t&&t.alive&&t.damage&&(t.damage(n.dmg*(.75+Math.random()*.5),e.owner,e.pos),e.owner===this.player&&(this.hitMarker=.3,Se.hitMarker())),this.blast(e.pos,n,e.owner,e.team,t),e.dead=!0}updateMissiles(e){let t=this.fx;for(let n of this.missiles){let i=n.def;n.life+=e,n.life<(i.burn||1.5)?n.speed=Math.min(i.speed,n.speed+420*e):n.speed-=45*e;let r=n.target;if(r&&!r.alive&&(r=n.target=null),n.prev.copy(n.pos),r){lt.subVectors(r.aim,n.pos);let o=lt.length();lt.addScaledVector(r.vel,o/Math.max(200,n.speed)*.85).normalize();let l=n.dir.angleTo(lt);if(l>1.25&&n.life>1)n.target=r=null;else{let c=i.turn*e*Oe(n.speed/i.speed,.3,1)*(n.life<.35?n.owner===this.player?.7:.15:1);l<=c?n.dir.copy(lt):(mn.crossVectors(n.dir,lt),mn.lengthSq()>1e-10&&n.dir.applyAxisAngle(mn.normalize(),c))}}else i.kind==="rocket"&&(n.dir.y-=.03*e,n.dir.normalize());n.pos.addScaledVector(n.dir,n.speed*e);let a=7;if(r)Jf(n.prev,n.pos,r.aim)<r.radius+a&&(n.pos.copy(fa),this.detonate(n,r));else if(i.kind==="rocket"){for(let o of this.targetsFor[n.team])if(Jf(n.prev,n.pos,o.aim)<o.radius+2){n.pos.copy(fa),this.detonate(n,o);break}}if(!n.dead){let o=this.world.surfaceAt(n.pos.x,n.pos.z);n.pos.y<o?(n.pos.y=o+1,this.detonate(n,null)):(n.life>16||n.speed<170)&&(t.flak(n.pos),n.dead=!0)}n.mesh.position.copy(n.pos),n.mesh.quaternion.setFromUnitVectors(ru,n.dir),n.fxT-=e,n.fxT<=0&&!n.dead&&(n.fxT=.022,lt.copy(n.pos).addScaledVector(n.dir,-2.5),n.life<(i.burn||1.5)&&(t.trail(lt,.92,.92,.92,i.kind==="rocket"?2.5:4,1.5,.55),t.glow(lt,12,1,.75,.4))),n.dead&&this.scene.remove(n.mesh)}this.missiles.some(n=>n.dead)&&(this.missiles=this.missiles.filter(n=>!n.dead))}updateBombs(e){for(let t of this.bombs){t.vel.y-=9.81*e,t.pos.addScaledVector(t.vel,e),t.mesh.position.copy(t.pos),lt.copy(t.vel).normalize(),t.mesh.quaternion.setFromUnitVectors(ru,lt);let n=null;for(let r of this.grounds)if(r.alive&&r.team!==t.team&&r.aim.distanceTo(t.pos)<r.radius+3){n=r;break}let i=this.world.surfaceAt(t.pos.x,t.pos.z);(n||t.pos.y<=i)&&(t.pos.y<i&&(t.pos.y=i+1),this.boom(t.pos,2.4),n&&(n.damage(t.def.dmg,t.owner),t.owner===this.player&&(this.hitMarker=.3,Se.hitMarker())),this.blast(t.pos,t.def,t.owner,t.team,n),t.dead=!0,this.scene.remove(t.mesh))}this.bombs.some(t=>t.dead)&&(this.bombs=this.bombs.filter(t=>!t.dead))}updateFlares(e){for(let t of this.flares)t.life-=e,t.vel.y-=22*e,t.vel.multiplyScalar(1-.9*e),t.pos.addScaledVector(t.vel,e),this.fx.glow(t.pos,34,1,.92,.7),Math.random()<.5&&this.fx.trail(t.pos,.95,.95,.95,2.5,1.2,.4),t.life<=0&&(t.alive=!1);this.flares.some(t=>!t.alive)&&(this.flares=this.flares.filter(t=>t.alive))}candidates(){let e=this.player,t=e.curSlot(),n=t?t.def.kind:null,i=this.targetsFor[0];if(n==="agm"||n==="bomb"||n==="rocket"){let r=i.filter(a=>!a.isAircraft);r.length&&(i=r)}else{let r=i.filter(a=>a.isAircraft);r.length&&(i=r)}return i.map(r=>{lt.subVectors(r.aim,e.pos);let a=lt.length();return{t:r,s:e.fwd.angleTo(lt)*2500+a}}).sort((r,a)=>r.s-a.s).map(r=>r.t)}autoTarget(e){let t=this.player;if(!e&&t.target&&t.target.alive)return;let n=this.candidates();n[0]!==t.target&&(t.lockT=0),t.target=n[0]||null}cycleTarget(){let e=this.player,t=this.candidates();if(!t.length){e.target=null;return}let n=t.indexOf(e.target);e.target=t[(n+1)%t.length],e.lockT=0}applyInput(e){let t=this.player;if(!t.alive||this.ended&&!this.result.win)return;let n=t.input,i=this.ctlMode==="assist";if(t.easy=this.ctlMode==="easy",n.pitch=e.pitch,n.roll=e.roll,n.yaw=t.easy?e.yaw:Oe(e.yaw+(i?e.roll*.45:0),-1,1),i&&Math.abs(e.roll)<.08&&Math.abs(e.pitch)<.3&&t.up.y>0&&(n.roll=Oe(-Math.atan2(-t.right.y,t.up.y)*1.3,-.45,.45)),t.easy&&(this.retarget-=1/60,this.retarget<=0)){this.retarget=.5;let a=this.candidates()[0],o=t.target;if(a&&a!==o&&o&&o.alive){let l=t.fwd.angleTo(lt.subVectors(o.aim,t.pos)),c=t.fwd.angleTo(lt.subVectors(a.aim,t.pos));l>.6&&c<.35&&(t.target=a,t.lockT=0)}}if(n.throttle=e.throttle,n.ab=e.ab,n.brake=e.brake,n.gun=e.gun,t.boostMode=this.boostMode,this.boostMode){let a=.016666666666666666;this.boost<=.01?this.boostLock=!0:this.boost>.25&&(this.boostLock=!1);let o=e.boost&&!this.boostLock&&!e.brake;this.boost=Oe(this.boost+(o?-a/7:a/11),0,1),this.cheats.ammo&&(this.boost=1),n.throttle=.72,n.ab=o}e.nextWeapon&&t.slots.length&&(t.slot=(t.slot+1)%t.slots.length,t.lockT=0,this.autoTarget(!0),Se.click()),e.nextTarget&&(this.cycleTarget(),Se.click()),this.autoTarget();let r=t.curSlot();r&&(r.def.kind==="rocket"?e.fireHeld:e.firePressed)&&!t.fireSlot()&&e.firePressed&&Se.deny(),e.flare&&t.dropFlare()&&Se.flare(),e.cam&&(this.camMode=(this.camMode+1)%2)}nextPhase(){this.phaseIdx++;let e=this.mission.phases[this.phaseIdx];if(!e)return this.end(!0);this.phase=e,this.phaseTime=0,e.start&&e.start(this),this.objective=typeof e.obj=="function"?e.obj(this):e.obj,this.objFlash=3}end(e,t){if(this.ended)return;this.ended=!0;let n=this.player,i=Oe(n.hp/n.maxHp,0,1);this.result={win:e,reason:t||"",time:this.time,kills:this.kills,ground:this.groundKills,hp:i,wave:this.wave,stars:e?i>.6?3:i>.3?2:1:0},this.endTimer=e?3.2:3.6,this.navPoint=null,this.warn="",e?this.radio("Mission accomplished. Outstanding flying \u2014 return to base."):n.alive&&this.radio("Mission failed. "+(t||""))}updateMission(e){if(this.ended){this.endTimer-=e,this.endTimer<=0&&!this.finished&&(this.finished=!0,this.onEnd(this.result));return}this.phaseTime+=e;let t=this.player;if(!t.alive)return this.end(!1,t.crashed?"You crashed.":"You were shot down.");for(let i of this.aircraft)if(i.essential&&!i.alive)return this.end(!1,`${i.name} was destroyed.`);for(let i of this.grounds)if(i.essential&&!i.alive)return this.end(!1,`${i.name} was destroyed.`);if(this.world.outOfBounds(t.pos,0)){if(this.oob+=e,this.warn=`LEAVING COMBAT ZONE \u2014 TURN BACK ${Math.ceil(12-this.oob)}`,this.oob>12)return this.end(!1,"You left the combat zone.")}else this.oob>0&&(this.warn=""),this.oob=0;let n=this.phase.check?this.phase.check(this,e):null;typeof this.phase.obj=="function"&&(this.objective=this.phase.obj(this)),n===!0?this.nextPhase():typeof n=="string"&&this.end(!1,n)}update(e,t){this.time+=e,this.applyInput(t);for(let a of this.aircraft)a.incoming=0,a.threat=null;for(let a of this.missiles){let o=a.target;o&&o.isAircraft&&(o.incoming++,(!o.threat||a.pos.distanceToSquared(o.pos)<o.threat.pos.distanceToSquared(o.pos))&&(o.threat=a))}let n=this.targetsFor[0],i=this.targetsFor[1];n.length=0,i.length=0;for(let a of this.aircraft)a.alive&&(a.team===1?n:i).push(a);for(let a of this.grounds)a.alive&&(a.team===1?n:i).push(a);for(let a of this.aircraft)a.alive&&a.ai&&a.ai.update(e,this),a.update(e);for(let a of this.grounds)a.update(e);this.bullets.update(e,this),this.updateMissiles(e),this.updateBombs(e),this.updateFlares(e);for(let a of this.smokers)a.t-=e,a.e=(a.e||0)-e,a.e<=0&&(a.e=.14,this.fx.smoke.emit(a.pos.x,a.pos.y,a.pos.z,(Math.random()-.5)*6,14+Math.random()*8,(Math.random()-.5)*6,5,a.size,a.size*4,.1,.1,.1,.6,.2));this.smokers.length&&this.smokers[0].t<=0&&this.smokers.shift(),this.aircraft.some(a=>a.removed&&!a.isPlayer)&&(this.aircraft=this.aircraft.filter(a=>!a.removed||a.isPlayer)),this.fx.update(e),this.updateMission(e),this.updateCamera(e),this.world.update(this.camera.position,e),this.fx.drawBullets(this.bullets);for(let a of this.feed)a.t-=e;this.feed.length&&this.feed[0].t<=0&&this.feed.shift(),this.radioMsg&&(this.radioMsg.t-=e)<=0&&(this.radioMsg=null),this.shake=Math.max(0,this.shake-e*2.5),this.hitMarker=Math.max(0,this.hitMarker-e),this.flash=Math.max(0,this.flash-e),this.objFlash>0&&(this.objFlash-=e);let r=this.player;r.alive?Se.engineSet(r.throttle,r.ab,r.speed/r.stats.maxSpeed):Se.engineSet(0,!1,0)}updateCamera(e){let t=this.player,n=this.camera;if(t.alive&&(t.easy&&this.camMode===0&&t.up.y>.25&&Math.abs(t.fwd.y)<.85?(Zf.lookAt(fa.set(0,0,0),t.fwd,mn.set(0,1,0)),su.setFromRotationMatrix(Zf),su.multiply(iu.setFromAxisAngle(lt.set(0,0,1),-Math.atan2(-t.right.y,t.up.y)*.3)),this.camQ.slerp(su,1-Math.exp(-e*4))):this.camQ.slerp(t.quat,this.camMode===1?1:1-Math.exp(-e*6))),this.camMode===1&&t.alive)n.position.copy(t.pos).addScaledVector(t.up,1.3).addScaledVector(t.fwd,-t.half*.45+2),t.mesh.visible=!1;else{t.mesh.visible=!t.removed;let l=t.half/7,c=this.zoom;lt.set(0,(4.2+1.8*c)*l,(19-2*c)*l+(t.ab?2:0)).applyQuaternion(this.camQ),n.position.copy(t.pos).add(lt)}n.quaternion.copy(this.camQ),this.shake>0&&(n.position.x+=(Math.random()-.5)*this.shake,n.position.y+=(Math.random()-.5)*this.shake,iu.setFromAxisAngle(ru,(Math.random()-.5)*.01*this.shake),n.quaternion.multiply(iu));let i=this.world.surfaceAt(n.position.x,n.position.z)+2.5;n.position.y<i&&(n.position.y=i);let r=0,a=t.target;t.alive&&this.assist&&t.input.gun?r=1:t.alive&&this.assist&&a&&a.alive&&a.isAircraft&&mn.subVectors(a.aim,t.pos).length()<1700&&t.fwd.angleTo(mn)<.5&&(r=.35),this.zoom+=(r-this.zoom)*Math.min(1,e*(r>this.zoom?5:2.5));let o=(62+12*Oe((t.speed-150)/250,0,1)+(t.ab?5:0))*(1-.36*this.zoom);Math.abs(o-n.fov)>.05&&(n.fov+=(o-n.fov)*Math.min(1,e*5),n.updateProjectionMatrix(),this.fx.setViewport(window.innerHeight,n.fov))}resize(e,t){this.camera.aspect=e/t,this.camera.updateProjectionMatrix(),this.fx.setViewport(t,this.camera.fov)}dispose(){Se.engineStop(),this.scene.traverse(e=>{e.geometry&&e.geometry!==au&&e.geometry.dispose()}),this.world.dispose(),this.fx.dispose()}};function Jf(s,e,t){mn.subVectors(e,s);let n=mn.lengthSq(),i=n>0?Oe(lt.subVectors(t,s).dot(mn)/n,0,1):0;return fa.copy(s).addScaledVector(mn,i),fa.distanceTo(t)}var pa=new P,Zi=new P,Tr=(s,e,t)=>s<e?e:s>t?t:s,At="#ff5a4a",lu="#7dffb0",cu="#6fc3ff",Ut="#ffd24a",_s="#9dffc8",Yo=class{constructor(e){this.cv=e,this.ctx=e.getContext("2d"),this.W=1,this.H=1,this.dpr=1,this.gfx=0,this.t=0}resize(e,t){this.dpr=Math.min(window.devicePixelRatio||1,1.5),this.W=e,this.H=t,this.cv.width=Math.round(e*this.dpr),this.cv.height=Math.round(t*this.dpr)}clear(){this.ctx.setTransform(1,0,0,1,0,0),this.ctx.clearRect(0,0,this.cv.width,this.cv.height)}proj(e,t){pa.copy(t).applyMatrix4(e.matrixWorldInverse);let n=pa.z>-.5;pa.applyMatrix4(e.projectionMatrix);let i=pa.x,r=pa.y;return n&&(i=-i,r=-r),{x:(i*.5+.5)*this.W,y:(-r*.5+.5)*this.H,behind:n,on:!n&&Math.abs(i)<1&&Math.abs(r)<1}}draw(e,t,n){let i=this.ctx,r=this.W,a=this.H;this.t+=t,i.setTransform(this.dpr,0,0,this.dpr,0,0),i.clearRect(0,0,r,a);let o=Tr(Math.min(r/1100,a/620),.62,1.5),l=e.player,c=e.camera;c.updateMatrixWorld();let h=a/2/Math.tan(c.fov*Math.PI/360),u=(y,R)=>{i.font=`${R?"700 ":"500 "}${Math.round(y*o)}px "Segoe UI", Roboto, Arial, sans-serif`},d=Math.floor(this.t*5)%2===0;i.lineJoin="round",i.textBaseline="middle";let f=l.hp/l.maxHp;if(l.alive){let y=l.easy?12:7.5;Math.abs(l.gload)>y?this.gfx=Math.min(1,this.gfx+t*(Math.abs(l.gload)-y)*.22):this.gfx=Math.max(0,this.gfx-t*.7)}else this.gfx=0;let g=(y,R)=>{if(R<=.01)return;let T=i.createRadialGradient(r/2,a/2,Math.min(r,a)*.28,r/2,a/2,Math.max(r,a)*.72);T.addColorStop(0,`rgba(${y},0)`),T.addColorStop(1,`rgba(${y},${R})`),i.fillStyle=T,i.fillRect(0,0,r,a)};if(g("0,0,0",this.gfx*.92),g("255,40,20",Math.max(e.flash*1.6,f<.3&&l.alive?.22+.1*Math.sin(this.t*6):0)),l.alive&&!e.finished){let y=l.curSlot(),R=y?y.def.kind:null,T=R==="ir"||R==="radar"||R==="agm",E=l.target&&l.target.alive?l.target:null;i.lineWidth=1.6*o;for(let $ of[e.aircraft,e.grounds])for(let W of $){if(!W.alive||W===l)continue;let k=W.aim.distanceTo(l.pos),O=this.proj(c,W.aim),ae=W.team===1,ne=W===E;if(!O.on||!ae&&!W.isAircraft)continue;let ue=Tr(W.radius*1.5*h/k,13*o,70*o);if(ae)if(i.strokeStyle=ne?At:W.objective?Ut:"rgba(255,90,74,0.75)",i.lineWidth=(ne?2.4:1.5)*o,W.isAircraft?this.bracket(i,O.x,O.y,ue):(i.strokeRect(O.x-ue,O.y-ue,ue*2,ue*2),W.objective&&(i.beginPath(),i.moveTo(O.x-ue,O.y-ue),i.lineTo(O.x+ue,O.y+ue),i.moveTo(O.x+ue,O.y-ue),i.lineTo(O.x-ue,O.y+ue),i.globalAlpha=.5,i.stroke(),i.globalAlpha=1)),u(11),i.fillStyle=i.strokeStyle,i.textAlign="center",ne){u(12,!0),i.fillText(`${W.name}${W.ace?" \u2605":""}`,O.x,O.y-ue-20*o),i.fillText(`${(k/1e3).toFixed(1)} km`,O.x,O.y+ue+11*o);let be=54*o;i.fillStyle="rgba(0,0,0,0.5)",i.fillRect(O.x-be/2,O.y-ue-11*o,be,4*o),i.fillStyle=At,i.fillRect(O.x-be/2,O.y-ue-11*o,be*Tr(W.hp/W.maxHp,0,1),4*o)}else k<9e3&&i.fillText(`${(k/1e3).toFixed(1)}`,O.x,O.y+ue+9*o);else{i.strokeStyle=W.kind!=="fighter"?"#8fe8ff":cu,i.lineWidth=1.5*o;let be=Math.max(6*o,ue*.6);i.beginPath(),i.moveTo(O.x-be,O.y+be*.7),i.lineTo(O.x,O.y-be),i.lineTo(O.x+be,O.y+be*.7),i.stroke(),(W.kind!=="fighter"||k<1500)&&(u(11,W.kind!=="fighter"),i.fillStyle=i.strokeStyle,i.textAlign="center",i.fillText(W.kind!=="fighter"?`${W.name}  ${Math.round(W.hp/W.maxHp*100)}%`:W.name,O.x,O.y-be-9*o))}}for(let $ of e.grounds){if(!$.alive||$.team!==0||!$.essential)continue;let W=this.proj(c,$.aim);W.on&&(i.strokeStyle="#8fe8ff",i.lineWidth=2*o,i.strokeRect(W.x-12*o,W.y-12*o,24*o,24*o),u(11,!0),i.fillStyle="#8fe8ff",i.textAlign="center",i.fillText(`${$.name} ${Math.round($.hp/$.maxHp*100)}%`,W.x,W.y-22*o))}for(let $ of e.missiles){if($.target!==l)continue;let W=this.proj(c,$.pos);W.on&&d?(i.strokeStyle=Ut,i.lineWidth=2*o,i.beginPath(),i.moveTo(W.x,W.y-9*o),i.lineTo(W.x+8*o,W.y+7*o),i.lineTo(W.x-8*o,W.y+7*o),i.closePath(),i.stroke()):W.on||this.edgeArrow(i,W,Ut,o,"MSL")}if(e.navPoint){let $=this.proj(c,e.navPoint),W=Math.hypot(e.navPoint.x-l.pos.x,e.navPoint.y-l.pos.y,e.navPoint.z-l.pos.z);if($.on){i.strokeStyle=Ut,i.lineWidth=2*o;let k=13*o;i.beginPath(),i.moveTo($.x,$.y-k),i.lineTo($.x+k,$.y),i.lineTo($.x,$.y+k),i.lineTo($.x-k,$.y),i.closePath(),i.stroke(),u(11,!0),i.fillStyle=Ut,i.textAlign="center",i.fillText(`${e.navLabel||"NAV"} ${(W/1e3).toFixed(1)} km`,$.x,$.y-k-9*o)}else this.edgeArrow(i,$,Ut,o,e.navLabel||"NAV")}if(e.zoom>.05&&e.assist){Zi.copy(l.pos).addScaledVector(l.fwd,1200);let $=this.proj(c,Zi),W=Math.tan(e.aimCone)*h,k=l.input.gun&&e.inCircle;i.globalAlpha=Math.min(1,e.zoom*1.4),i.strokeStyle=k?At:_s,i.lineWidth=(k?3:2)*o,i.beginPath(),i.arc($.x,$.y,W,0,Math.PI*2),i.stroke(),i.beginPath();for(let O=0;O<4;O++){let ae=O*Math.PI/2;i.moveTo($.x+Math.cos(ae)*W,$.y+Math.sin(ae)*W),i.lineTo($.x+Math.cos(ae)*(W+12*o),$.y+Math.sin(ae)*(W+12*o))}i.stroke(),i.globalAlpha=1,l.input.gun||(e.inCircle=!1)}Zi.copy(l.pos).addScaledVector(l.fwd,1200);let C=this.proj(c,Zi);i.strokeStyle=e.hitMarker>0?"#ffffff":_s,i.lineWidth=1.8*o;let S=9*o;if(i.beginPath(),i.arc(C.x,C.y,S,0,Math.PI*2),i.moveTo(C.x-S*2.4,C.y),i.lineTo(C.x-S,C.y),i.moveTo(C.x+S,C.y),i.lineTo(C.x+S*2.4,C.y),i.moveTo(C.x,C.y-S),i.lineTo(C.x,C.y-S*2),i.stroke(),i.fillStyle=i.strokeStyle,i.fillRect(C.x-1,C.y-1,2,2),e.hitMarker>0){i.strokeStyle=At,i.lineWidth=2.5*o;let $=15*o,W=7*o;i.beginPath();for(let[k,O]of[[1,1],[1,-1],[-1,1],[-1,-1]])i.moveTo(C.x+k*W,C.y+O*W),i.lineTo(C.x+k*$,C.y+O*$);i.stroke()}if(E){let $=E.aim.distanceTo(l.pos),W=this.proj(c,E.aim);if(W.on||this.edgeArrow(i,W,At,o,`${($/1e3).toFixed(1)}`),E.isAircraft&&$<1500){e.leadPoint(l,E,Zi);let k=this.proj(c,Zi);k.behind||(i.strokeStyle=Ut,i.lineWidth=2*o,i.beginPath(),i.arc(k.x,k.y,8*o,0,Math.PI*2),i.stroke(),W.on&&(i.globalAlpha=.45,i.beginPath(),i.moveTo(W.x,W.y),i.lineTo(k.x,k.y),i.stroke(),i.globalAlpha=1))}if(T&&y.count>0&&R==="agm"==!E.isAircraft){let k=Math.min(Math.tan(y.def.cone)*h,a*.46);if(i.strokeStyle="rgba(157,255,200,0.28)",i.lineWidth=1.2*o,i.setLineDash([6*o,8*o]),i.beginPath(),i.arc(C.x,C.y,k,0,Math.PI*2),i.stroke(),i.setLineDash([]),W.on&&l.lockT>0){let O=26*o+(1-l.lockT)*30*o;i.strokeStyle=l.locked?At:Ut,i.lineWidth=(l.locked?3:2)*o,i.beginPath(),l.locked?(i.moveTo(W.x,W.y-O),i.lineTo(W.x+O,W.y),i.lineTo(W.x,W.y+O),i.lineTo(W.x-O,W.y),i.closePath()):i.arc(W.x,W.y,O,-Math.PI/2,-Math.PI/2+l.lockT*Math.PI*2),i.stroke(),l.locked?(u(13,!0),i.fillStyle=At,i.textAlign="center",d&&i.fillText("LOCK \u2014 FIRE",W.x,W.y+O+26*o),Se.lockTone()):Se.lockBeep()}}}if(R==="bomb"&&y.count>0&&e.bombImpact(Zi)){let $=this.proj(c,Zi);if($.on){i.strokeStyle=Ut,i.lineWidth=2*o;let W=14*o;i.beginPath(),i.arc($.x,$.y,W,0,Math.PI*2),i.moveTo($.x-W*1.6,$.y),i.lineTo($.x+W*1.6,$.y),i.moveTo($.x,$.y-W*1.6),i.lineTo($.x,$.y+W*1.6),i.stroke(),u(10,!0),i.fillStyle=Ut,i.textAlign="center",i.fillText("IMPACT",$.x,$.y+W+14*o)}}let M=l.pos.y-e.world.surfaceAt(l.pos.x,l.pos.z),I=($,W,k,O,ae)=>{i.fillStyle="rgba(6,14,20,0.45)",i.strokeStyle="rgba(157,255,200,0.55)",i.lineWidth=1.2*o;let ne=104*o,ue=50*o,be=a*.44,ke=ae<0?$-ne:$;i.fillRect(ke,be-ue/2,ne,ue),i.strokeRect(ke,be-ue/2,ne,ue),i.textAlign="center",i.fillStyle="rgba(157,255,200,0.75)",u(10),i.fillText(W,ke+ne/2,be-ue/2+9*o),i.fillStyle=_s,u(21,!0),i.fillText(k,ke+ne/2,be+2*o),u(10),i.fillStyle="rgba(157,255,200,0.75)",i.fillText(O,ke+ne/2,be+ue/2-8*o)},z=Math.min(r*.27,330*o);I(r/2-z,"SPEED km/h",Math.round(l.speed*3.6),`THR ${l.ab?"A/B":Math.round(l.throttle*100)+"%"}  \xB7  ${l.gload.toFixed(1)}G`,-1),I(r/2+z,"ALTITUDE m",Math.round(l.pos.y),`AGL ${Math.round(M)}`,1);let F=(Math.atan2(l.fwd.x,-l.fwd.z)*180/Math.PI+360)%360;u(12,!0),i.fillStyle=_s,i.textAlign="center",i.fillText(`HDG ${String(Math.round(F)%360).padStart(3,"0")}\xB0`,r-86*o,184*o);let V=[];l.incoming>0&&(V.push(["MISSILE \u2014 FLARES!",At]),Se.warning()),l.stalled?V.push(["STALL \u2014 THROTTLE UP",Ut]):M+l.vel.y*3<60&&M<900&&V.push(["PULL UP",At]),e.warn&&V.push([e.warn,Ut]),l.gun.over&&V.push(["GUN OVERHEAT",Ut]),u(17,!0),i.textAlign="center",V.forEach(([$,W],k)=>{if(!d&&W===At)return;let O=a*.24+k*26*o,ae=i.measureText($).width+26*o;i.fillStyle="rgba(0,0,0,0.5)",i.fillRect(r/2-ae/2,O-12*o,ae,24*o),i.fillStyle=W,i.fillText($,r/2,O)});let Z=Math.min(380*o,r*(n?.3:.4)),H=(n?r*.42:r/2)-Z/2,ee=a-74*o;i.fillStyle="rgba(6,14,20,0.55)",i.fillRect(H-10*o,ee-10*o,Z+20*o,78*o),i.fillStyle="rgba(255,255,255,0.12)",i.fillRect(H,ee,Z,9*o),i.fillStyle=f>.5?lu:f>.25?Ut:At,i.fillRect(H,ee,Z*Tr(f,0,1),9*o),u(10,!0),i.textAlign="left";let q=[["ENG",l.parts.engine],["L-WING",l.parts.wingL],["R-WING",l.parts.wingR],["TAIL",l.parts.tail]],le=H;for(let[$,W]of q)i.fillStyle=W>.7?"rgba(125,255,176,0.8)":W>.35?Ut:At,i.fillText($,le,ee+20*o),le+=i.measureText($).width+10*o;l.burn>0&&d&&(i.fillStyle=At,i.fillText("FIRE",le,ee+20*o)),i.textAlign="right",i.fillStyle="#cfe",i.fillText(`HULL ${Math.max(0,Math.round(f*100))}%`,H+Z,ee+20*o);let ce=ee+36*o;i.textAlign="left",u(12,!0),i.fillStyle=l.gun.over?At:"#e8fff2",i.fillText(l.gun.over?"GUN HOT":"GUN \u221E",H,ce),i.fillStyle="rgba(255,255,255,0.12)",i.fillRect(H,ce+10*o,Z*.28,5*o),i.fillStyle=l.gun.over?At:l.gun.heat>.7?Ut:"#e8fff2",i.fillRect(H,ce+10*o,Z*.28*l.gun.heat,5*o);let J=H+Z*.34;if(l.slots.forEach(($,W)=>{let k=W===l.slot,O=`${$.def.short} \xD7${e.cheats.ammo?"\u221E":$.count}`;u(k?14:12,!0);let ae=i.measureText(O).width+14*o;k&&(i.fillStyle="rgba(157,255,200,0.16)",i.fillRect(J,ce-11*o,ae,30*o),i.strokeStyle=_s,i.lineWidth=1.2*o,i.strokeRect(J,ce-11*o,ae,30*o)),i.fillStyle=$.count>0?k?_s:"rgba(220,240,230,0.6)":"rgba(255,90,74,0.8)",i.textAlign="left",i.fillText(O,J+7*o,ce+4*o),J+=ae+8*o}),u(12,!0),i.textAlign="right",i.fillStyle=l.flares>0?"#e8fff2":At,i.fillText(`FLR ${e.cheats.ammo?"\u221E":l.flares}`,H+Z,ce+4*o),e.boostMode){let $=H,W=ee-22*o;u(10,!0),i.textAlign="left",i.fillStyle=e.boostLock?At:"#ffb229",i.fillText(e.boostLock?"BOOST RECHARGING":"BOOST",$,W-7*o),i.fillStyle="rgba(255,255,255,0.14)",i.fillRect($,W,Z,6*o),i.fillStyle=e.boostLock?At:"#ffb229",i.fillRect($,W,Z*e.boost,6*o)}this.radar(i,e,r-86*o-0,96*o,68*o,o,E)}let x=14*o,m=14*o,p=Math.min(r*.4,430*o);u(13,!0);let v=this.wrap(i,e.objective||"",p-20*o);i.fillStyle=e.objFlash>0&&d?"rgba(255,210,74,0.3)":"rgba(6,14,20,0.55)",i.fillRect(x,m,p,(v.length*17+24)*o),i.fillStyle=Ut,i.fillRect(x,m,3*o,(v.length*17+24)*o),i.textAlign="left",u(9,!0),i.fillStyle="rgba(255,210,74,0.9)",i.fillText("OBJECTIVE",x+11*o,m+10*o),u(13,!0),i.fillStyle="#f2f6f8",v.forEach((y,R)=>i.fillText(y,x+11*o,m+(27+R*17)*o));let _=m+(v.length*17+38)*o;u(12);for(let y of e.feed)i.globalAlpha=Tr(y.t,0,1),i.fillStyle=y.cls==="good"?lu:y.cls==="bad"?At:"#d8e2e8",i.fillText(y.text,x+4*o,_),_+=17*o;if(i.globalAlpha=1,e.radioMsg){u(13,!0);let y=e.radioMsg.text,R=e.radioMsg.who+":",T=this.wrap(i,y,Math.min(r*.5,520*o)),E=Math.max(...T.map(S=>i.measureText(S).width))+30*o,C=a*.13;i.globalAlpha=Tr(e.radioMsg.t,0,1),i.fillStyle="rgba(6,14,20,0.6)",i.fillRect(r/2-E/2,C-22*o,E,(T.length*17+26)*o),i.textAlign="center",u(9,!0),i.fillStyle=cu,i.fillText(R,r/2,C-12*o),u(13,!0),i.fillStyle="#f2f6f8",T.forEach((S,M)=>i.fillText(S,r/2,C+(5+M*17)*o)),i.globalAlpha=1}if(e.ended){let y=e.result.win;i.fillStyle="rgba(0,0,0,0.35)",i.fillRect(0,a*.36,r,a*.2),i.textAlign="center",u(40,!0),i.fillStyle=y?lu:At,i.fillText(e.mission.survival?"SHOT DOWN":y?"MISSION ACCOMPLISHED":"MISSION FAILED",r/2,a*.44),u(15),i.fillStyle="#e8eef2",i.fillText(e.mission.survival?`You reached wave ${e.wave}`:e.result.reason||"",r/2,a*.51)}}bracket(e,t,n,i){let r=i*.45;e.beginPath();for(let[a,o]of[[1,1],[1,-1],[-1,1],[-1,-1]])e.moveTo(t+a*i,n+o*(i-r)),e.lineTo(t+a*i,n+o*i),e.lineTo(t+a*(i-r),n+o*i);e.stroke()}edgeArrow(e,t,n,i,r){let a=this.W,o=this.H,l=a/2,c=o/2,h=t.x-l,u=t.y-c,d=Math.hypot(h,u)||1;h/=d,u/=d;let f=a/2-60*i,g=o/2-60*i,x=Math.min(f/Math.abs(h||1e-6),g/Math.abs(u||1e-6)),m=l+h*x,p=c+u*x,v=Math.atan2(u,h);e.save(),e.translate(m,p),e.rotate(v),e.fillStyle=n,e.beginPath(),e.moveTo(16*i,0),e.lineTo(-8*i,-10*i),e.lineTo(-3*i,0),e.lineTo(-8*i,10*i),e.closePath(),e.fill(),e.restore(),r&&(e.font=`700 ${Math.round(11*i)}px "Segoe UI", Roboto, Arial, sans-serif`,e.textAlign="center",e.fillStyle=n,e.fillText(r,m-h*26*i,p-u*26*i))}radar(e,t,n,i,r,a,o){let l=t.player,c=7e3;e.fillStyle="rgba(6,20,16,0.6)",e.strokeStyle="rgba(157,255,200,0.6)",e.lineWidth=1.3*a,e.beginPath(),e.arc(n,i,r,0,Math.PI*2),e.fill(),e.stroke(),e.strokeStyle="rgba(157,255,200,0.2)",e.beginPath(),e.arc(n,i,r/2,0,Math.PI*2),e.moveTo(n-r,i),e.lineTo(n+r,i),e.moveTo(n,i-r),e.lineTo(n,i+r),e.stroke();let h=Math.atan2(l.fwd.x,-l.fwd.z),u=Math.cos(h),d=Math.sin(h),f=(m,p,v,_)=>{let y=m.x-l.pos.x,R=m.z-l.pos.z,T=y*u+R*d,E=-y*d+R*u,C=Math.hypot(T,E)/c;C>1&&(T/=C,E/=C,C=1);let S=n+T/c*r,M=i+E/c*r;e.fillStyle=p;let I=(_?3.4:2.4)*a;return v?e.fillRect(S-I,M-I,I*2,I*2):(e.beginPath(),e.arc(S,M,I,0,Math.PI*2),e.fill()),[S,M]};for(let m of t.grounds)m.alive&&f(m.pos,m.team===1?m.objective?Ut:"rgba(255,90,74,0.8)":"#8fe8ff",!0);for(let m of t.aircraft){if(!m.alive||m===l)continue;let[p,v]=f(m.pos,m.team===1?At:cu,!1,m.kind!=="fighter");m===o&&(e.strokeStyle="#fff",e.lineWidth=1.2*a,e.beginPath(),e.arc(p,v,5.5*a,0,Math.PI*2),e.stroke())}for(let m of t.missiles)m.target===l&&f(m.pos,"#fff",!1);t.navPoint&&f(t.navPoint,Ut,!0,!0),e.fillStyle=_s,e.beginPath(),e.moveTo(n,i-6*a),e.lineTo(n+4.5*a,i+5*a),e.lineTo(n-4.5*a,i+5*a),e.closePath(),e.fill();let g=n+Math.sin(-h)*(r+8*a),x=i-Math.cos(-h)*(r+8*a);e.font=`700 ${Math.round(10*a)}px Arial`,e.textAlign="center",e.fillStyle="rgba(157,255,200,0.8)",e.fillText("N",g,x)}wrap(e,t,n){let i=String(t).split(" "),r=[],a="";for(let o of i){let l=a?a+" "+o:o;e.measureText(l).width>n&&a?(r.push(a),a=o):a=l}return a&&r.push(a),r.length?r:[""]}};var vs=(s,e,t)=>s<e?e:s>t?t:s,Zo=s=>Math.sign(s)*Math.pow(Math.abs(s),1.15),Ko=class{constructor(){this.keys={},this.edge={},this.throttle=.8,this.ab=!1,this.stick={x:0,y:0,id:null,ox:0,oy:0},this.mouse={x:0,y:0,l:!1,r:!1,rEdge:!1},this.held={},this.tap={},this.thrId=null,this.isTouch="ontouchstart"in window||navigator.maxTouchPoints>0,this.active=!1,window.addEventListener("keydown",e=>{e.target&&e.target.tagName==="INPUT"||(this.active&&["Tab","Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(e.code)&&e.preventDefault(),this.keys[e.code]||(this.edge[e.code]=!0),this.keys[e.code]=!0)}),window.addEventListener("keyup",e=>{this.keys[e.code]=!1}),window.addEventListener("blur",()=>{this.keys={},this.held={},this.mouse.l=this.mouse.r=!1})}bind(e,t){e.addEventListener("pointermove",d=>{d.pointerType==="mouse"&&(this.mouse.x=d.clientX,this.mouse.y=d.clientY)}),e.addEventListener("pointerdown",d=>{d.pointerType==="mouse"&&(d.button===0&&(this.mouse.l=!0),d.button===2&&(this.mouse.r=!0,this.mouse.rEdge=!0))}),window.addEventListener("pointerup",d=>{d.pointerType==="mouse"&&(d.button===0&&(this.mouse.l=!1),d.button===2&&(this.mouse.r=!1))}),window.addEventListener("contextmenu",d=>d.preventDefault());let n=t.querySelector("#stickZone"),i=t.querySelector("#stickBase"),r=t.querySelector("#stickKnob"),a=()=>Math.max(46,Math.min(window.innerHeight*.17,90)),o=()=>{let d=a();i.style.width=i.style.height=d*2+"px",i.style.left=this.stick.ox-d+"px",i.style.top=this.stick.oy-d+"px",r.style.left=this.stick.ox+this.stick.x*d-26+"px",r.style.top=this.stick.oy+this.stick.y*d-26+"px"};n.addEventListener("pointerdown",d=>{this.stick.id===null&&(this.stick.id=d.pointerId,this.stick.ox=d.clientX,this.stick.oy=d.clientY,this.stick.x=this.stick.y=0,n.setPointerCapture(d.pointerId),i.style.display=r.style.display="block",o(),d.preventDefault())}),n.addEventListener("pointermove",d=>{if(d.pointerId!==this.stick.id)return;let f=a(),g=(d.clientX-this.stick.ox)/f,x=(d.clientY-this.stick.oy)/f,m=Math.hypot(g,x);m>1&&(g/=m,x/=m),this.stick.x=g,this.stick.y=x,o()});let l=d=>{d.pointerId===this.stick.id&&(this.stick.id=null,this.stick.x=this.stick.y=0,i.style.display=r.style.display="none")};n.addEventListener("pointerup",l),n.addEventListener("pointercancel",l),t.querySelectorAll("[data-btn]").forEach(d=>{let f=d.dataset.btn;d.addEventListener("pointerdown",x=>{this.held[f]=!0,this.tap[f]=!0,d.classList.add("on");try{d.setPointerCapture(x.pointerId)}catch{}x.preventDefault()});let g=()=>{this.held[f]=!1,d.classList.remove("on")};d.addEventListener("pointerup",g),d.addEventListener("pointercancel",g)});let c=t.querySelector("#thr");this.thrFill=t.querySelector("#thrFill");let h=d=>{let f=c.getBoundingClientRect(),g=vs(1-(d.clientY-f.top)/f.height,0,1);this.ab=g>.9,this.throttle=vs(g/.9,0,1)};c.addEventListener("pointerdown",d=>{this.thrId=d.pointerId,c.setPointerCapture(d.pointerId),h(d),d.preventDefault()}),c.addEventListener("pointermove",d=>{d.pointerId===this.thrId&&h(d)});let u=d=>{d.pointerId===this.thrId&&(this.thrId=null)};c.addEventListener("pointerup",u),c.addEventListener("pointercancel",u)}reset(){this.throttle=.8,this.ab=!1,this.edge={},this.tap={},this.held={},this.mouse.l=this.mouse.r=!1}read(e,t){let n=this.keys,i=this.edge,r=this.tap,a=this.held,o=0,l=0,c=0;(n.KeyS||n.ArrowDown)&&(o+=1),(n.KeyW||n.ArrowUp)&&(o-=1),(n.KeyD||n.ArrowRight)&&(l+=1),(n.KeyA||n.ArrowLeft)&&(l-=1),n.KeyE&&(c+=1),n.KeyQ&&(c-=1);let h=t.sens||1;if(this.stick.id!==null)l+=Zo(this.stick.x)*h,o+=Zo(this.stick.y)*h;else if(t.mouse&&!this.isTouch){let C=Math.min(window.innerWidth,window.innerHeight)*.36;l+=Zo(vs((this.mouse.x-window.innerWidth/2)/C,-1,1))*h,o+=Zo(vs((this.mouse.y-window.innerHeight/2)/C,-1,1))*h}let u=n.Space||this.mouse.l||a.gun,d=n.KeyF||this.mouse.r||a.fire,f=i.KeyF||this.mouse.rEdge||r.fire,g=i.KeyG||r.flare,x=i.Tab||i.KeyT||r.tgt,m=i.KeyR||r.wpn,p=i.KeyC||r.cam,v=n.KeyB||a.brake,_=i.Escape||i.KeyP||r.pause,y=n.ShiftLeft||n.ShiftRight,R=n.ControlLeft||n.ControlRight||n.KeyZ;y?(this.throttle>=1&&(this.ab=!0),this.throttle=Math.min(1,this.throttle+e*.9)):this.thrId===null&&!this.isTouchAB&&this.kbAB&&(this.ab=!1),this.kbAB=!!y,R&&(this.throttle=Math.max(0,this.throttle-e*.9),this.ab=!1);let T=navigator.getGamepads?navigator.getGamepads():[],E=T&&T[0];if(E&&E.connected){let C=I=>Math.abs(I)<.12?0:I;l+=C(E.axes[0]||0),o+=C(E.axes[1]||0),c+=C(E.axes[2]||0);let S=I=>E.buttons[I]&&E.buttons[I].pressed,M=(I,z)=>{let F=S(I),V=this["gp"+z];return this["gp"+z]=F,F&&!V};u=u||S(7),d=d||S(0),f=M(0,"f")||f,g=M(1,"c")||g,x=M(2,"t")||x,m=M(3,"w")||m,_=M(9,"p")||_,v=v||S(4),S(6)&&(this.throttle=Math.max(0,this.throttle-e*.9),this.ab=!1),S(5)&&(this.throttle>=1&&(this.ab=!0),this.throttle=Math.min(1,this.throttle+e*.9))}return t.invertY&&(o=-o),this.thrFill&&(this.thrFill.style.height=(this.ab?100:this.throttle*90)+"%",this.thrFill.classList.toggle("ab",this.ab)),this.edge={},this.tap={},this.mouse.rEdge=!1,{pitch:vs(o,-1,1),roll:vs(l,-1,1),yaw:vs(c,-1,1),throttle:this.throttle,ab:this.ab,boost:!!(y||a.boost||E&&E.connected&&E.buttons[5]&&E.buttons[5].pressed),brake:!!v,gun:!!u,fireHeld:!!d,firePressed:!!f,flare:!!g,nextTarget:!!x,nextWeapon:!!m,cam:!!p,pause:!!_}}};var Ji={islands:1800,desert:1900,mountains:3600,canyon:2600},vi=(s,e,t,n)=>Math.atan2(t-s,-(n-e)),Ar=s=>(s/1e3).toFixed(1),bs=(s,e,t)=>Math.max(e,Math.min(t,s));function Ms(s,e,t,n,i={}){let r=s.player.pos,a=s.world.map,o=Math.hypot(r.x,r.z)>3e3?Math.atan2(-r.x,r.z):Math.random()*6.28;o+=(Math.random()-.5)*1.2;let l=i.dist||7e3,c=bs(r.x+Math.sin(o)*l,-a.sizeX/2+4e3,a.sizeX/2-4e3),h=bs(r.z-Math.cos(o)*l,-a.sizeZ/2+4e3,a.sizeZ/2-4e3),u=Math.max(r.y+(Math.random()-.3)*700,a.base+900);return s.addWing(1,e,t,c,u,h,vi(c,h,r.x,r.z),n,i)}function jf(s,e={}){return s.map((t,n)=>({obj:i=>`${t.label||(s.length>1?`Wave ${n+1}/${s.length}: `:"")+"Destroy all hostile fighters"}  \xB7  ${i.count(1,"fighter")} left`,start(i){if(i.wave=n+1,t.ace){let r=Ms(i,1,t.tier,t.skill,{ace:!0,name:t.ace,hpMul:t.hpMul||2,jets:t.jets});i.radio(`Enemy ace "${t.ace}" has entered the airspace. Watch yourself.`),t.n&&Ms(i,t.n,Math.max(1,t.tier-1),t.skill*.7,{role:"escort",protect:r[0]})}else Ms(i,t.n,t.tier,t.skill),i.radio(n===0?e.intro||"Bandits on radar. You are cleared hot.":"New contacts inbound. Stay sharp.")},check:i=>i.count(1,"fighter")===0}))}function $n(s){let e=Ji[s.map];return{...s,type:"Air Superiority",start:{x:0,y:e,z:7e3,heading:0},setup(t){s.allies&&t.addWing(0,s.allies,s.allyTier||s.waves[0].tier,350,e+60,7400,0,s.allySkill||.45)},phases:jf(s.waves,s)}}function Ki(s){let e=Ji[s.map],t=s.target||{x:1500,z:-6e3};return{...s,type:"Ground Strike",start:{x:t.x-1500,y:e,z:t.z+12500,heading:vi(t.x-1500,t.z+12500,t.x,t.z)},setup(n){let i=s.naval,r=n.world.findSite(t.x,t.z,!!i);n.vars.site=r;for(let[a,o,l,c]of s.targets){let h=n.addGround(a,1,r.x+o,r.z+l,{skill:s.skill});h.objective=c!==!1}s.allies&&n.addWing(0,s.allies,s.tier,t.x-1200,e+60,t.z+12900,0,.45),n.focus.set(r.x,e,r.z)},phases:[{obj:n=>`Destroy the marked ground targets  \xB7  ${n.countGround(1,!0)} left`,start(n){n.radio(s.intro||"Targets are marked on your HUD. Switch to ground ordnance and take them out."),s.cap&&n.addWing(1,s.cap,s.tier,n.vars.site.x,e+300,n.vars.site.z-2e3,Math.PI,s.skill)},check:n=>n.countGround(1,!0)===0},...s.after?jf([{n:s.after,tier:s.tier,skill:s.skill,label:"Enemy fighters scrambled \u2014 clear the skies"}]):[]]}}function ma(s){let e=Ji[s.map]-300,t={x:-2500,z:13e3},n={x:1500,z:-12500},i=vi(t.x,t.z,n.x,n.z),r=s.kind==="transport";return{...s,type:r?"VIP Escort":"Bomber Escort",start:{x:t.x+350,y:e+150,z:t.z+500,heading:i},setup(a){let o=a.vars;o.bigs=[];for(let l=0;l<s.n;l++){let c=l-(s.n-1)/2;o.bigs.push(a.addBig(s.kind,0,t.x+c*340,e,t.z+Math.abs(c)*280,i,{waypoints:[{x:n.x,y:e,z:n.z}],essential:r,hp:s.hp||(r?3e3:1300),speed:180,name:r?s.vipName||"Sovereign One":"Anvil "+(l+1)}))}if(s.allies&&a.addWing(0,s.allies,s.tier,t.x-400,e+100,t.z+700,i,.5,{role:"escort",protect:o.bigs[0]}),!r){let l=a.world.findSite(n.x+Math.sin(i)*2600,n.z-Math.cos(i)*2600);o.tg=[["bunker",0,0],["fuel",90,60],["hangar",-90,40],["hangar",-40,-110],["aaa",160,-120]].map(([c,h,u])=>a.addGround(c,1,l.x+h,l.z+u,{skill:.2}))}o.next=0},phases:[{obj:a=>{let o=a.vars,l=o.bigs.filter(h=>h.alive),c=l.length?Math.hypot(l[0].pos.x-n.x,l[0].pos.z-n.z):0;return r?`Escort ${o.bigs[0].name} to safe airspace  \xB7  ${Ar(c)} km  \xB7  hull ${Math.round(o.bigs[0].hp/o.bigs[0].maxHp*100)}%`:`Escort the bombers to the target  \xB7  ${l.length}/${s.n} flying (need ${s.need})  \xB7  ${Ar(c)} km`},start(a){a.radio(r?`${a.vars.bigs[0].name} is airborne. Nothing gets through, understood?`:"Bomber stream is on course. Keep the fighters off them.")},check(a){let o=a.vars,l=o.bigs.find(u=>u.alive);if(!l)return r?`${o.bigs[0].name} was destroyed.`:"All bombers were lost.";a.focus.copy(l.pos);let c=o.bigs.filter(u=>u.alive);if(!r&&c.length<s.need)return"Too many bombers were lost.";let h=s.waves[o.next];if(h&&a.phaseTime>h.t){o.next++;let u=o.next%2?1:-1,d=l.pos.x+l.fwd.x*6500+l.right.x*u*2600,f=l.pos.z+l.fwd.z*6500+l.right.z*u*2600;a.addWing(1,h.n,h.tier,d,l.pos.y+300,f,vi(d,f,l.pos.x,l.pos.z),h.skill,{prefer:["bomber","transport"]}),a.radio(["Interceptors inbound! Protect the heavies!","More bandits \u2014 they are going for the formation!","Hostiles closing fast. Get on them!"][(o.next-1)%3])}return c.every(u=>u.arrived)}},{obj:r?"Sovereign is clear. Hold formation.":"Bombs away! Cover the withdrawal.",start(a){let o=a.vars;if(r)a.radio("We are in safe airspace. Thank you for the escort.","SOVEREIGN");else{a.radio("Bombs away! Target is burning.","ANVIL LEAD");for(let l of o.bigs)if(l.alive)for(let c=0;c<4;c++)a.spawnBomb(l,an.bomb)}},check(a){let o=a.vars;if(!r&&a.phaseTime>4&&o.tg&&Math.random()<.06){let l=o.tg.find(c=>c.alive);l&&l.kill(null)}return a.phaseTime>(r?5:10)}}]}}function Er(s){let e=Ji[s.map]-200,t={x:1800,z:-13e3},n={x:-1200,z:11500},i=vi(t.x,t.z,n.x,n.z),r=s.kind==="transport";return{...s,type:r?"VIP Intercept":"Bomber Intercept",start:{x:n.x,y:e+200,z:n.z-1500,heading:vi(n.x,n.z,t.x,t.z)},setup(a){let o=a.vars;o.bigs=[];for(let c=0;c<s.n;c++){let h=c-(s.n-1)/2,u=a.addBig(s.kind,1,t.x+h*380,e,t.z-Math.abs(h)*300,i,{waypoints:[{x:n.x,y:e,z:n.z}],hp:s.hp||(r?1500:520),speed:s.speed||165,name:r?s.vipName||"Command Transport":"Bomber "+(c+1)});o.bigs.push(u)}s.escorts&&a.addWing(1,s.escorts,s.tier,t.x+300,e+250,t.z+600,i,s.skill,{role:"escort",protect:o.bigs[0]}),s.allies&&a.addWing(0,s.allies,s.tier,n.x+400,e+250,n.z-1200,vi(n.x,n.z,t.x,t.z),.45);let l=a.world.findSite(n.x,n.z);for(let[c,h,u]of[["hangar",0,0],["hangar",70,10],["fuel",-90,60],["radar",30,-120]])a.addGround(c,0,l.x+h,l.z+u)},phases:[{obj:a=>{let o=a.vars.bigs.filter(c=>c.alive),l=o.length?Math.min(...o.map(c=>Math.hypot(c.pos.x-n.x,c.pos.z-n.z))):0;return r?`Destroy the ${a.vars.bigs[0].name} before it escapes  \xB7  ${Ar(l)} km to safety`:`Destroy the bombers before they reach the base  \xB7  ${o.length} left  \xB7  ${Ar(l)} km out`},start(a){a.radio(r?"Target aircraft is heavily escorted. Punch through and bring it down.":"Raid inbound! Kill the bombers \u2014 ignore the escorts if you have to.")},check(a){let o=a.vars.bigs.filter(l=>l.alive);return o[0]&&a.focus.copy(o[0].pos),o.some(l=>l.arrived)?r?"The target aircraft escaped.":"The bombers reached the base.":o.length===0}}]}}function uu(s){let i=r=>(Et(r-50)-Et(r+50))/100;return{...s,map:"canyon",type:"Low-Level Strike",start:{x:Et(15500),y:420,z:15500,heading:Math.atan2(i(15500),1),speed:190},setup(r){let a=r.vars;a.core=r.addGround("core",1,Et(-13e3),-13e3,{exact:!0,hpMul:s.coreHp||1}),a.core.objective=!0;for(let o=11e3;o>-14500;o-=3600)for(let l of[1,-1])r.addGround("sam",1,Et(o)+l*1500,o,{exact:!0,skill:s.skill});r.addGround("aaa",1,Et(-13e3)+900,-12700,{exact:!0,skill:s.skill}),r.addGround("aaa",1,Et(-13e3)-900,-13300,{exact:!0,skill:s.skill}),r.samCeiling=820,r.focus.set(Et(-13e3),2400,-13e3),a.exposed=0},phases:[{obj:r=>`Fly the gorge below 820 m to stay under radar  \xB7  ${Ar(Math.max(0,r.player.pos.z- -13e3))} km to target`,start(r){r.radio("Radar coverage starts at the rim. Stay in the gorge, stay low, stay fast."),r.navLabel="GORGE"},check(r,a){let o=r.player.pos,l=o.z-1600;return r.navPoint={x:Et(l),y:380,z:l},o.y>820?(r.vars.exposed+=a,r.warn="RADAR EXPOSURE \u2014 DESCEND INTO THE GORGE"):r.warn.startsWith("RADAR")&&(r.warn=""),o.z<-9200}},{obj:r=>`Destroy the Command Core  \xB7  ${Math.round(r.vars.core.hp/r.vars.core.maxHp*100)}%`,start(r){r.radio("Target ahead at the gorge floor. One pass \u2014 make it count."),r.navPoint=null,r.player.target=r.vars.core},check(r){return r.player.pos.y>820?r.warn="RADAR EXPOSURE \u2014 SAMS ACTIVE":r.warn.startsWith("RADAR")&&(r.warn=""),!r.vars.core.alive}},{obj:r=>`Target destroyed! Climb out and defeat the interceptors  \xB7  ${r.count(1,"fighter")} left`,start(r){r.warn="",r.samCeiling=null,r.radio("Direct hit! Bandits scrambling from the north \u2014 fight your way out.");let a=r.player.pos;r.addWing(1,s.fighters,s.tier,Et(-13e3)+1500,2600,bs(a.z+5e3,-15e3,15e3),Math.PI,s.skill)},check:r=>r.count(1,"fighter")===0}]}}function q_(s){return{...s,map:"canyon",type:"Point Defence",start:{x:Et(-13e3)+600,y:2400,z:-10500,heading:Math.PI},setup(t){let n=t.vars;n.core=t.addGround("core",0,Et(-13e3),-13e3,{exact:!0,hpMul:3,essential:!0});for(let i of[1,-1])t.addGround("sam",0,Et(-13e3)+i*1500,-12200,{exact:!0,skill:.3});s.allies&&t.addWing(0,s.allies,s.tier,Et(-13e3)-400,2500,-10200,Math.PI,.45),t.focus.set(Et(-13e3),2400,-13e3),n.w=0},phases:s.waves.map((t,n)=>({obj:i=>`Defend the Command Core  \xB7  wave ${n+1}/${s.waves.length}  \xB7  ${i.count(1)} hostile  \xB7  core ${Math.round(i.vars.core.hp/i.vars.core.maxHp*100)}%`,start(i){let r=2e3+Math.random()*3e3,a=Et(r)+(Math.random()-.5)*3e3,o=vi(a,r,Et(-13e3),-13e3);i.addWing(1,t.strikers,t.tier,a,1900,r,o,t.skill,{role:"striker",name:"Strike Jet"}),t.escorts&&i.addWing(1,t.escorts,t.tier,a+500,2500,r+600,o,t.skill),i.radio(n===0?"Strike package inbound from the south. Kill the attackers before they reach the core!":"Another strike wave on radar!")},check:i=>i.count(1)===0}))}}function $_(s){return{...s,type:"Survival",survival:!0,start:{x:0,y:Ji[s.map],z:5e3,heading:0},phases:[{obj:e=>`Survive  \xB7  wave ${e.wave}  \xB7  ${e.count(1)} hostile`,check(e){if(e.count(1)===0){e.wave++;let t=e.wave,n=e.player;if(t>1){n.hp=Math.min(n.maxHp,n.hp+n.maxHp*.35);for(let r in n.parts)n.parts[r]=Math.min(1,n.parts[r]+.5);for(let r of n.slots)r.count=r.max;n.flares=n.maxFlares,n.gun.ammo=n.gun.def.ammo,e.radio(`Wave ${t-1} cleared. Rearmed and patched up.`)}let i=bs(s.tier+Math.floor((t-1)/3),1,5);Ms(e,Math.min(8,1+Math.ceil(t/2)),i,bs(s.skill+t*.04,0,.95)),t%5===0&&Ms(e,1,i,.95,{ace:"Reaper "+t/5,hpMul:2.2})}return null}}]}}function Y_(s){return{...s,type:"Free Flight",free:!0,start:{x:0,y:Ji[s.map],z:6e3,heading:0},setup(e){let t=e.world.findSite(1500,-3e3);for(let[n,i,r]of[["truck",0,0],["truck",40,30],["tank",-50,20],["bunker",100,-80],["fuel",-120,-60],["hangar",30,140]])e.addGround(n,1,t.x+i,t.z+r)},phases:[{obj:"Free flight \u2014 practice range marked on HUD. Pause to return to base.",check:()=>null}]}}function Jo(s){let e=Ji[s.map],t={x:-1e3,z:2e3};return{...s,type:"Base Defence",start:{x:t.x+600,y:e,z:t.z+2500,heading:0},setup(n){let i=n.vars,r=n.world.findSite(t.x,t.z,!!s.naval);i.site=r,i.core=n.addGround(s.naval?"ship":"bunker",0,r.x,r.z,{hpMul:s.naval?4.5:9,essential:!0,name:s.hqName||"Headquarters"});for(let[a,o,l]of s.naval?[["cargo",380,220],["cargo",-360,-260]]:[["hangar",110,60],["fuel",-120,40],["radar",60,-130],["sam",300,200],["sam",-300,-180]])n.addGround(a,0,r.x+o,r.z+l,{skill:.3,hpMul:3});s.allies&&n.addWing(0,s.allies,s.tier,t.x+300,e+80,t.z+2800,0,.5),n.focus.set(r.x,e,r.z)},phases:s.waves.map((n,i)=>({obj:r=>`Defend ${r.vars.core.name}  \xB7  wave ${i+1}/${s.waves.length}  \xB7  ${r.count(1)} hostile  \xB7  ${Math.round(r.vars.core.hp/r.vars.core.maxHp*100)}%`,start(r){let a=Math.random()*6.28,o=r.vars.site,l=bs(o.x+Math.sin(a)*9e3,-13e3,13e3),c=bs(o.z-Math.cos(a)*9e3,-13e3,13e3),h=vi(l,c,o.x,o.z);r.addWing(1,n.strikers,n.tier,l,e-300,c,h,n.skill,{role:"striker",name:"Strike Jet"}),n.escorts&&r.addWing(1,n.escorts,n.tier,l+600,e+300,c+600,h,n.skill),r.radio(i===0?"Strike aircraft inbound! Kill the attackers before they release.":"Another wave on radar. Stay on the strikers!")},check:r=>r.count(1)===0}))}}function Qf(s){let e=Ji[s.map],t=[[-4e3,2500],[-5500,-3500],[500,-7e3],[5500,-2500]];return{...s,type:"Reconnaissance",start:{x:0,y:e,z:8e3,heading:-.5},setup(n){n.vars.wp=t.map(([i,r])=>{let a=n.world.findSite(i,r);return{x:a.x,y:Math.max(a.y+500,n.world.map.base+500),z:a.z,s:a}});for(let i of n.vars.wp)n.addGround("radar",1,i.s.x,i.s.z,{skill:s.skill}),n.addGround("aaa",1,i.s.x+180,i.s.z+120,{skill:s.skill});s.allies&&n.addWing(0,s.allies,s.tier,300,e+60,8400,0,.5)},phases:[...t.map((n,i)=>({obj:r=>`Photograph site ${i+1}/${t.length} \u2014 fly within 700 m of the marker  \xB7  ${Ar(Math.hypot(r.player.pos.x-r.vars.wp[i].x,r.player.pos.z-r.vars.wp[i].z))} km`,start(r){r.navPoint=r.vars.wp[i],r.navLabel="SITE "+(i+1),i===0&&r.radio("Camera pod is live. Get low over each site, then get out."),i===2&&(Ms(r,s.ambush,s.tier,s.skill),r.radio("They have scrambled fighters. Finish the run!"))},check:r=>r.player.pos.distanceTo(r.navPoint)<700})),{obj:n=>`Film is in the can. Shoot your way home  \xB7  ${n.count(1,"fighter")} left`,start(n){n.navPoint=null,Ms(n,s.chase,s.tier,s.skill+.05),n.radio("Photos received. Bandits are cutting you off \u2014 clear a path.")},check:n=>n.count(1,"fighter")===0}]}}var Z_=s=>({credits:4e3+2500*s,xp:400+160*s}),ep=["I \xB7 First Sorties","II \xB7 Scorched Sands","III \xB7 Frozen Front","IV \xB7 Final Thunder","V \xB7 Embers","VI \xB7 The Long Shadow"],Fn=[$n({id:"c1",name:"Wings of Dawn",map:"islands",tod:"dawn",seed:7,tier:1,brief:"Your first combat sortie. Two inexperienced raiders are probing the archipelago. Get on their tails and bring them down.",waves:[{n:2,tier:1,skill:.08}],intro:"Two bandits ahead. Get a lock with your missiles, or close in for guns."}),$n({id:"c2",name:"Coastal Patrol",map:"islands",seed:11,tier:1,brief:"A full enemy flight is hunting our patrol boats. You and your wingman will sweep them from the sky.",allies:1,waves:[{n:4,tier:1,skill:.18}]}),Ki({id:"c3",name:"Hammer Down",map:"islands",seed:7,tier:1,skill:.15,brief:"An island supply depot feeds the enemy advance. Destroy the trucks and fuel. Expect light flak.",targets:[["truck",0,0],["truck",45,35],["truck",-50,30],["fuel",90,-70],["aaa",-130,-90,!1],["aaa",150,110,!1]]}),ma({id:"c4",name:"Heavy Company",map:"islands",seed:21,tod:"dusk",tier:1,kind:"bomber",n:2,need:1,brief:"Two Anvil bombers will level the enemy airstrip. They cannot defend themselves against fighters \u2014 you can.",waves:[{t:10,n:2,tier:1,skill:.2},{t:60,n:3,tier:1,skill:.25}]}),$n({id:"c5",name:"Sand Vipers",map:"desert",seed:5,tier:2,brief:"The desert front has opened. Enemy squadrons are flying faster jets here \u2014 fight smart and manage your energy.",allies:1,waves:[{n:3,tier:2,skill:.3},{n:4,tier:2,skill:.35}]}),Ki({id:"c6",name:"Blind the Eye",map:"desert",seed:9,tier:2,skill:.4,brief:"A radar station directs every enemy missile in the sector. Knock out the radar and its SAM batteries. Fly low to break their line of sight.",targets:[["radar",0,0],["sam",220,160],["sam",-240,120],["bunker",60,-170],["aaa",-80,-260,!1]],after:3}),Er({id:"c7",name:"Stop the Raid",map:"desert",seed:14,tod:"dawn",tier:2,skill:.4,kind:"bomber",n:3,escorts:3,allies:1,brief:"Enemy bombers are inbound to our forward base. Their escort is strong. Every bomber that gets through is a disaster."}),$n({id:"c8",name:"Duel: Scorpion",map:"desert",seed:30,tod:"dusk",tier:2,brief:'The enemy desert ace known as "Scorpion" has challenged our squadron. Command wants that aircraft out of the sky.',waves:[{n:2,tier:2,skill:.4,label:"Clear the escort"},{ace:"Scorpion",tier:2,skill:.8,hpMul:2.2,jets:["javelin"],label:'Shoot down the ace "Scorpion"'}]}),$n({id:"c9",name:"Whiteout",map:"mountains",seed:3,tod:"overcast",tier:3,brief:"A large fighter sweep is crossing the mountain front. You lead a four-ship into the furball.",allies:3,waves:[{n:5,tier:3,skill:.45},{n:5,tier:3,skill:.5}]}),ma({id:"c10",name:"Guardian Angel",map:"mountains",seed:17,tier:3,kind:"transport",n:1,allies:1,brief:"The President is flying to the peace summit aboard Sovereign One. Enemy hardliners will try anything to stop that aircraft arriving. Do not let them.",waves:[{t:12,n:3,tier:3,skill:.45},{t:55,n:3,tier:3,skill:.5},{t:95,n:2,tier:3,skill:.6}]}),Ki({id:"c11",name:"Iron Rain",map:"mountains",seed:8,tier:3,skill:.55,brief:"A fortified mountain base shelters the enemy armor reserve. Bunkers are tough \u2014 bring bombs or guided missiles.",targets:[["bunker",0,0],["bunker",120,90],["tank",-80,60],["tank",-110,20],["tank",-60,-40],["sam",260,-150],["sam",-280,-120],["aaa",40,220,!1]],cap:2,after:3,allies:1}),$n({id:"c12",name:"Duel: Frostbite",map:"mountains",seed:40,tod:"dusk",tier:3,brief:'"Frostbite" flies an agile delta and has never been beaten above these peaks. Until today.',waves:[{ace:"Frostbite",n:2,tier:3,skill:.88,hpMul:2.4,jets:["rapier"],label:'Shoot down the ace "Frostbite" and escorts'}]}),Er({id:"c13",name:"Decapitation",map:"islands",seed:26,tod:"dawn",tier:4,skill:.65,kind:"transport",n:1,escorts:5,allies:2,vipName:"Warlord Transport",brief:"Intelligence has the enemy field marshal aboard a transport heading for the fleet. Bring it down before it reaches safety."}),Ki({id:"c14",name:"Fleet Killer",map:"islands",seed:33,tier:4,skill:.65,naval:!0,target:{x:2500,z:-5e3},brief:"The enemy invasion fleet is at anchor. Warships carry SAMs and flak; the cargo ships carry the invasion. Sink them all.",targets:[["ship",0,0],["ship",420,260],["cargo",-380,200],["cargo",-150,-420],["cargo",300,-380]],cap:3,allies:2}),uu({id:"c15",name:"Operation Needle",tod:"dawn",seed:12,tier:4,skill:.7,fighters:4,brief:"The enemy Command Core sits at the bottom of Serpent Gorge, ringed by SAMs that own the sky above the rim. The only way in is through the gorge itself: below the rim, at speed. Hit the core, then fight your way out."}),$n({id:"c16",name:"Last Light",map:"islands",seed:50,tod:"dusk",tier:5,brief:'Everything they have left is in the air. Break their last squadrons and their top ace, "Eclipse", and the war is over.',allies:3,waves:[{n:6,tier:4,skill:.65},{n:5,tier:5,skill:.7},{ace:"Eclipse",n:3,tier:5,skill:.95,hpMul:2.6,jets:["spectre"],label:'Shoot down the ace "Eclipse"'}]}),Qf({id:"c17",name:"Ghost Trail",map:"desert",seed:44,tod:"dawn",tier:4,skill:.6,ambush:3,chase:4,allies:1,brief:"The war is over on paper, but someone is rebuilding in the desert. Photograph four hidden sites and bring the film home."}),Jo({id:"c18",name:"Hold the Line",map:"mountains",seed:23,tod:"overcast",tier:4,allies:2,hqName:"Northwatch Base",brief:"The photos made them angry. A strike package is heading for Northwatch \u2014 your home field. If the headquarters falls, the squadron dies with it.",waves:[{strikers:2,escorts:2,tier:4,skill:.6},{strikers:3,escorts:2,tier:4,skill:.65},{strikers:4,escorts:3,tier:4,skill:.7}]}),Ki({id:"c19",name:"Supply and Demand",map:"desert",seed:52,tier:4,skill:.7,brief:"Varga's new army runs on one fuel convoy. Catch it in the open before it reaches the mesas.",targets:[["truck",0,0],["truck",50,70],["truck",100,140],["truck",150,210],["tank",-40,40],["tank",190,250],["fuel",60,-90],["aaa",-120,120,!1],["sam",300,-100,!1]],cap:3,after:4,allies:1}),Er({id:"c20",name:"Night of Knives",map:"islands",seed:71,tod:"dusk",tier:5,skill:.7,kind:"bomber",n:5,escorts:5,allies:3,brief:"Five bombers, low over the sea at dusk, headed for the peace conference. Every one of them must fall."}),Jo({id:"c21",name:"Iron Tide",map:"islands",seed:80,tier:5,naval:!0,allies:2,hqName:"Carrier Resolute",brief:"The fleet carrying the peacekeepers is under air attack. Protect the carrier Resolute at all costs.",waves:[{strikers:3,escorts:2,tier:5,skill:.65},{strikers:4,escorts:3,tier:5,skill:.7},{strikers:4,escorts:4,tier:5,skill:.75}]}),ma({id:"c22",name:"Turncoat",map:"mountains",seed:91,tod:"dawn",tier:5,kind:"transport",n:1,allies:2,vipName:"Defector Flight",brief:"Scorpion \u2014 the ace you shot down over the desert \u2014 is defecting with Varga's war plans. Get that transport across the mountains alive.",waves:[{t:10,n:4,tier:5,skill:.65},{t:50,n:4,tier:5,skill:.7},{t:92,n:4,tier:5,skill:.75}]}),uu({id:"c23",name:"Operation Lantern",tod:"dusk",seed:12,tier:5,skill:.8,fighters:6,coreHp:1.8,brief:"The war plans point to one place: a rebuilt Command Core at the far end of Serpent Gorge, harder than the first. You know the way."}),$n({id:"c24",name:"The Long Shadow",map:"mountains",seed:99,tod:"dusk",tier:5,brief:"General Varga is flying the last prototype himself, with his personal guard. End it.",allies:3,waves:[{n:6,tier:5,skill:.75},{ace:"General Varga",n:4,tier:5,skill:.97,hpMul:3,jets:["phantasm"],label:"Shoot down General Varga"}]})],K_={c1:"\u201CWelcome to Talon Squadron, rookie. I am Commander Hawthorne. Lieutenant Santos \u2014 call sign Echo \u2014 will be watching your six. Do not make her regret it.\u201D",c2:"Echo: \u201CFirst kills and you did not even scratch the paint. Stay on my wing today \u2014 there are four of them.\u201D",c3:"Hawthorne: \u201CIntelligence says the raiders answer to a General Varga. Burn his fuel and we learn how badly he wants this war.\u201D",c4:"Echo: \u201CBombers. Slow, fat and counting on us. No pressure, rookie.\u201D",c5:"Hawthorne: \u201CVarga has moved his best squadrons to the desert. One of them is led by an ace they call Scorpion.\u201D",c6:"Echo: \u201CThat radar is why Scorpion always finds us first. Let us poke its eye out.\u201D",c7:"Hawthorne: \u201CHe is answering our strike with one of his own. Talon Squadron is all that stands between those bombers and the base.\u201D",c8:"Scorpion, on an open channel: \u201CI have watched you fly, Talon. Come up and let us settle who owns this sky.\u201D",c9:"Echo: \u201CScorpion bailed out, you know. Somebody will pay for that. Looks like it is today, in the snow.\u201D",c10:"Hawthorne: \u201CThe President will fly to the summit in person. If Sovereign One lands, the war ends. Varga knows it.\u201D",c11:"Echo: \u201CHe is hiding armour under a mountain. I brought bombs. Did you bring bombs?\u201D",c12:"Hawthorne: \u201CVarga's northern ace, Frostbite, has never lost. Change that.\u201D",c13:"Hawthorne: \u201CVarga himself is aboard that transport. Bring it down and this is over.\u201D",c14:"Echo: \u201CHe was not aboard. He never is. But his invasion fleet is real enough \u2014 sink it.\u201D",c15:"Hawthorne: \u201CEverything he has left is run from one bunker at the bottom of Serpent Gorge. Nobody has flown it and lived. Volunteers?\u201D",c16:"Echo: \u201CLast squadrons, last ace. Eclipse flies Varga's personal guard. After today we go home.\u201D",c17:"Six months later. Hawthorne: \u201CPeace was signed. Varga was never found. And now the desert is glowing on infrared again.\u201D",c18:"Echo: \u201CThey followed your contrail home. Scramble, scramble, scramble!\u201D",c19:"Hawthorne: \u201CAn army needs fuel. So we do to him what we did on day three.\u201D",c20:"Echo: \u201CHe is going for the peace conference. Five bombers. I count five. We get all five.\u201D",c21:"Hawthorne: \u201CThe peacekeepers sail on the Resolute. If she sinks, so does the treaty.\u201D",c22:"Scorpion: \u201CYou beat me fairly. Varga will burn the world out of spite. I am bringing you his plans \u2014 if you can keep me alive.\u201D",c23:"Echo: \u201CSame gorge. Bigger bunker. I hate sequels.\u201D",c24:"Varga, on an open channel: \u201CYou have taken everything, Talon. Come and take the last of it.\u201D"};Fn.forEach((s,e)=>{s.reward=Z_(e+1),s.chapter=Math.floor(e/4),s.index=e,s.campaign=!0,s.story=K_[s.id]});var du=[{id:"guardian",name:"Operation Guardian",sub:"Presidential Escort",unlock:"c4",sides:[{label:"Escort the President",make:s=>ma({id:"s_guard_a",name:"Operation Guardian \u2014 Escort",map:"mountains",seed:61,tier:s.tier,kind:"transport",n:1,allies:2,brief:"Sovereign One must cross contested mountains to reach the summit. You command the escort.",waves:[{t:10,n:3,tier:s.tier,skill:s.skill},{t:50,n:4,tier:s.tier,skill:s.skill},{t:92,n:3,tier:s.tier,skill:s.skill+.1}]})},{label:"Intercept the President",make:s=>Er({id:"s_guard_b",name:"Operation Guardian \u2014 Intercept",map:"mountains",seed:61,tier:s.tier,skill:s.skill,kind:"transport",n:1,escorts:5,allies:2,vipName:"Presidential Transport",hp:1700,brief:"You fly for the other side. The presidential transport is crossing the mountains under heavy escort. Stop it reaching the summit."})}]},{id:"anvil",name:"Operation Anvil",sub:"Bomber Raid",unlock:"c4",sides:[{label:"Escort the bombers",make:s=>ma({id:"s_anvil_a",name:"Operation Anvil \u2014 Escort",map:"desert",seed:62,tod:"dawn",tier:s.tier,kind:"bomber",n:4,need:2,allies:2,brief:"Four heavy bombers, one refinery. Get at least two of them to the target.",waves:[{t:8,n:3,tier:s.tier,skill:s.skill},{t:45,n:4,tier:s.tier,skill:s.skill},{t:85,n:4,tier:s.tier,skill:s.skill+.1}]})},{label:"Intercept the bombers",make:s=>Er({id:"s_anvil_b",name:"Operation Anvil \u2014 Intercept",map:"desert",seed:62,tod:"dawn",tier:s.tier,skill:s.skill,kind:"bomber",n:4,escorts:4,allies:2,brief:"You fly for the defenders. Four bombers and their escort are coming for the refinery. None may arrive."})}]},{id:"needle",name:"Operation Needle",sub:"Gorge Run",unlock:"c8",sides:[{label:"Fly the strike",make:s=>uu({id:"s_needle_a",name:"Operation Needle \u2014 Strike",seed:12,tod:"dusk",tier:s.tier,skill:s.skill,fighters:4,coreHp:1.4,brief:"Thread Serpent Gorge beneath the radar, destroy the Command Core and escape."})},{label:"Defend the core",make:s=>q_({id:"s_needle_b",name:"Operation Needle \u2014 Defence",seed:12,tod:"dusk",tier:s.tier,allies:1,brief:"You fly for the defenders. Strike jets are coming up the gorge for the Command Core. Shoot them down before they launch.",waves:[{strikers:2,escorts:1,tier:s.tier,skill:s.skill},{strikers:3,escorts:2,tier:s.tier,skill:s.skill},{strikers:4,escorts:2,tier:s.tier,skill:s.skill+.1}]})}]},{id:"bulwark",name:"Operation Bulwark",sub:"Airbase Raid",unlock:"c7",sides:[{label:"Defend the airbase",make:s=>Jo({id:"s_bul_a",name:"Operation Bulwark \u2014 Defence",map:"desert",seed:63,tier:s.tier,allies:2,hqName:"Airbase HQ",brief:"Three waves of strike aircraft are coming for the airbase. Keep the headquarters standing.",waves:[{strikers:2,escorts:2,tier:s.tier,skill:s.skill},{strikers:3,escorts:2,tier:s.tier,skill:s.skill},{strikers:4,escorts:3,tier:s.tier,skill:s.skill+.1}]})},{label:"Raid the airbase",make:s=>Ki({id:"s_bul_b",name:"Operation Bulwark \u2014 Raid",map:"desert",seed:63,tier:s.tier,skill:s.skill,allies:2,brief:"You fly for the attackers. Flatten the airbase: hangars, fuel, radar and the headquarters bunker.",targets:[["bunker",0,0],["hangar",110,60],["hangar",180,70],["fuel",-120,40],["radar",60,-130],["sam",300,200,!1],["sam",-300,-180,!1],["aaa",40,230,!1]],cap:3,after:3})}]},{id:"trident",name:"Operation Trident",sub:"Fleet Action",unlock:"c14",sides:[{label:"Sink the fleet",make:s=>Ki({id:"s_tri_a",name:"Operation Trident \u2014 Strike",map:"islands",seed:64,tier:s.tier,skill:s.skill,naval:!0,allies:2,target:{x:2e3,z:-5e3},brief:"An enemy task force is at anchor. Warships shoot back; the cargo ships are the prize.",targets:[["ship",0,0],["ship",420,260],["ship",-400,-300],["cargo",-380,200],["cargo",300,-380]],cap:4})},{label:"Defend the fleet",make:s=>Jo({id:"s_tri_b",name:"Operation Trident \u2014 Fleet Defence",map:"islands",seed:64,tier:s.tier,naval:!0,allies:2,hqName:"Flagship",brief:"You fly for the fleet. Strike jets are coming in low over the water for the flagship.",waves:[{strikers:3,escorts:2,tier:s.tier,skill:s.skill},{strikers:4,escorts:2,tier:s.tier,skill:s.skill},{strikers:4,escorts:3,tier:s.tier,skill:s.skill+.1}]})}]},{id:"ghost",name:"Operation Ghost Trail",sub:"Reconnaissance",unlock:"c11",sides:[{label:"Fly the recon run",make:s=>Qf({id:"s_gho_a",name:"Operation Ghost Trail \u2014 Recon",map:"mountains",seed:65,tier:s.tier,skill:s.skill,ambush:3,chase:4,brief:"Four sites, one camera pod, a lot of angry radar operators."})},{label:"Hunt the recon flight",make:s=>Er({id:"s_gho_b",name:"Operation Ghost Trail \u2014 Hunt",map:"mountains",seed:65,tier:s.tier,skill:s.skill,kind:"transport",n:1,escorts:4,allies:1,vipName:"Recon Aircraft",hp:1200,speed:190,brief:"You fly for the defenders. A reconnaissance aircraft has your secrets on film. It must not get home."})}]}],fu=[{id:"team",name:"Team Dogfight",desc:"Squadron versus squadron. Last team flying wins."},{id:"duel",name:"Ace Duel",desc:"One on one against an enemy ace."},{id:"survival",name:"Survival",desc:"Endless waves. You are rearmed between waves. How long can you last?"},{id:"assault",name:"Ground Assault",desc:"Destroy a defended enemy base."},{id:"free",name:"Free Flight",desc:"No enemies. Learn the controls and try your weapons on a practice range."}],J_=["islands","desert","mountains"],j_=["day","day","dawn","dusk","overcast"],hu=s=>s[Math.random()*s.length|0];function jo(s,e,t){let n=Vi.find(c=>c.id===e)||Vi[1],i=hu(J_),r=hu(j_),a=1+(Math.random()*90|0),o={id:"mode_"+s,map:i,tod:r,seed:a,tier:t,quick:!0,mult:n.mult},l=c=>({credits:Math.round(c*n.mult*(.7+t*.3)),xp:Math.round(c*.12*n.mult)});switch(s){case"team":return $n({...o,name:"Team Dogfight",brief:"",allies:3,allySkill:.5,waves:[{n:4+(n.skill>.5?1:0),tier:t,skill:n.skill}],reward:l(5e3)});case"duel":return $n({...o,name:"Ace Duel",brief:"",waves:[{ace:hu(["Viper King","Banshee","Hawkeye","Nightshade","Razor"]),tier:t,skill:Math.min(.97,n.skill+.25),hpMul:1.8,label:"Shoot down the enemy ace"}],reward:l(4500)});case"survival":return $_({...o,name:"Survival",brief:"",skill:n.skill*.6,reward:l(0)});case"assault":return Ki({...o,name:"Ground Assault",brief:"",skill:n.skill,targets:[["bunker",0,0],["hangar",110,40],["fuel",-120,50],["tank",40,-90],["truck",-30,-120],["radar",170,-130],["sam",280,160],["sam",-290,-140],["aaa",20,240,!1],["aaa",-200,200,!1]],cap:n.skill>.5?3:2,reward:l(6e3)});default:return Y_({...o,name:"Free Flight",brief:"",tod:"day",reward:{credits:0,xp:0}})}}function Qo(s,e,t,n){let i=Vi.find(o=>o.id===t)||Vi[1],a=du.find(o=>o.id===s).sides[e].make({tier:n,skill:i.skill});return a.special=s,a.mult=i.mult,a.reward={credits:Math.round(9e3*i.mult*(.7+n*.3)),xp:Math.round(1100*i.mult)},a}var pu=s=>document.querySelector(s),Yn=s=>Math.round(s).toLocaleString("en-US"),el=s=>"#"+s.toString(16).padStart(6,"0"),mu=["","I","II","III","IV","V"],tp=s=>`<span class="stars">${"\u2605".repeat(s)}<i>${"\u2605".repeat(3-s)}</i></span>`,tl=class{constructor(e){this.app=e,this.root=pu("#ui"),this.toastEl=pu("#toast"),this.screen="main",this.jet=re.s.current,this.tab="overview",this.diff="veteran",this.pending=null,this.promoMsg=null,this.root.addEventListener("click",t=>{let n=t.target.closest("[data-act]");if(!n||n.classList.contains("disabled"))return;Se.unlock();let[i,...r]=n.dataset.act.split(":");this[`on_${i}`]&&this[`on_${i}`](...r)}),this.root.addEventListener("keydown",t=>{t.key==="Enter"&&t.target.id==="promoIn"&&this.on_redeem()})}toast(e,t){let n=this.toastEl;n.textContent=e,n.className="show"+(t?" bad":""),clearTimeout(this._tt),this._tt=setTimeout(()=>n.className="",2600)}hide(){this.root.innerHTML="",this.root.className=""}go(e){this.screen=e,this.render()}back(){return this.screen==="main"?!1:(this.go(this.screen==="brief"&&this.briefFrom||"main"),!0)}topbar(e){let t=re.level,n=gr(t),i=t>=fs?n:gr(t+1),r=t>=fs?1:(re.s.xp-n)/(i-n);return`<div class="topbar">
      ${e?`<button class="btn ghost" data-act="back">\u2039 BACK</button><div class="ttl">${e}</div>`:"<div></div>"}
      <div class="sp"></div>
      <div class="lvl"><b>HANGAR LV ${t}</b><div class="xp"><i style="width:${Math.round(r*100)}%"></i></div></div>
      <div class="cr">\u25C8 ${re.creditsText()}</div>
    </div>`}loadout(){let e=re.currentJet(),t=re.jetState(e.id),n=an[t.a],i=an[t.b];return`<div class="load"><b>${e.name}</b> <span class="tier t${e.tier}">TIER ${mu[e.tier]}</span><br>
      <span>${n?`${n.name} \xD7${e.hard[0]*n.per}`:""}${i?` \xB7 ${i.name} \xD7${e.hard[1]*i.per*(i.kind==="bomb"&&e.attacker?2:1)}`:""}</span></div>`}diffChips(){return`<div class="chips">${Vi.map(e=>`<button class="chip ${e.id===this.diff?"sel":""}" data-act="diff:${e.id}">${e.name}</button>`).join("")}</div>`}render(){let e=this.app;this.root.className="menu s-"+this.screen;let t="";switch(this.screen){case"main":t=this.vMain(),e.showJet(re.s.current,.2);break;case"campaign":t=this.vCampaign(),e.showJet(re.s.current,.36);break;case"modes":t=this.vModes(),e.showJet(re.s.current,.36);break;case"special":t=this.vSpecial(),e.showJet(re.s.current,.36);break;case"brief":t=this.vBrief(),e.showJet(re.s.current,.24);break;case"hangar":t=this.vHangar(),e.showJet(this.jet,-.06);break;case"promo":t=this.vPromo(),e.showJet(re.s.current,.26);break;case"settings":t=this.vSettings(),e.showJet(re.s.current,.3);break}let n=this.root.querySelector(".scroll"),i=n&&this._lastScreen===this.screen?n.scrollTop:0,r=this.root.querySelector(".jets"),a=r?r.scrollTop:0;this.root.innerHTML=t,this._lastScreen=this.screen;let o=this.root.querySelector(".scroll");o&&(o.scrollTop=i);let l=this.root.querySelector(".jets");l&&(l.scrollTop=a)}vMain(){let[e,t]=vf.split(" "),n=Fn.filter(i=>re.stars(i.id)).length;return`${this.topbar("")}
    <div class="main">
      <div class="logo"><span>${e}</span><b>${t||""}</b><em>OFFLINE JET COMBAT</em></div>
      <div class="grid2">
        <button class="btn big pri" data-act="go:campaign">CAMPAIGN<small>${n}/${Fn.length} missions complete</small></button>
        <button class="btn big" data-act="go:special">SPECIAL OPS<small>Six operations, both sides</small></button>
        <button class="btn big" data-act="go:modes">BATTLE MODES<small>Dogfight \xB7 duel \xB7 survival</small></button>
        <button class="btn big" data-act="go:hangar">HANGAR<small>Aircraft \xB7 upgrades \xB7 armory</small></button>
        <button class="btn big" data-act="go:promo">PROMO CODE<small>Redeem a code</small></button>
        <button class="btn big" data-act="go:settings">SETTINGS<small>Controls \xB7 graphics \xB7 sound</small></button>
      </div>
      ${this.loadout()}
    </div>`}vCampaign(){let e=re.s.cheats.allMissions,t=`${this.topbar("CAMPAIGN")}<div class="panel wide scroll">`;return ep.forEach((n,i)=>{t+=`<h3>CHAPTER ${n}</h3><div class="cards">`,Fn.filter(r=>r.chapter===i).forEach(r=>{let a=e||r.index===0||re.stars(Fn[r.index-1].id)>0,o=re.stars(r.id);t+=`<button class="card ${a?"":"locked disabled"} ${o?"done":""}" data-act="mission:${r.id}">
          <div class="n">${String(r.index+1).padStart(2,"0")}</div><b>${r.name}</b><span>${r.type}</span>
          <div class="ft">${a?tp(o):"\u{1F512} LOCKED"}</div></button>`}),t+="</div>"}),t+"</div>"}vModes(){return`${this.topbar("BATTLE MODES")}<div class="panel wide scroll">
      <div class="row"><span class="lbl">DIFFICULTY</span>${this.diffChips()}</div>
      <div class="cards">${fu.map(e=>`<button class="card tall" data-act="mode:${e.id}"><b>${e.name}</b><span>${e.desc}</span></button>`).join("")}</div>
      <p class="hint">Opponents match the tier of your selected aircraft. Best survival wave: ${re.s.stats.bestWave}</p>
    </div>`}vSpecial(){let e=re.s.cheats.allMissions,t=`${this.topbar("SPECIAL OPERATIONS")}<div class="panel wide scroll">
      <div class="row"><span class="lbl">DIFFICULTY</span>${this.diffChips()}</div>`;for(let n of du){let i=Fn.find(a=>a.id===n.unlock),r=e||re.stars(n.unlock)>0;t+=`<div class="op ${r?"":"locked"}"><div class="oph"><b>${n.name}</b><span>${n.sub}</span>${re.s.special[n.id]?`<em>completed \xD7${re.s.special[n.id]}</em>`:""}</div>
        ${r?`<div class="sides">${n.sides.map((a,o)=>`<button class="btn ${o?"red":"pri"}" data-act="special:${n.id}:${o}">${o?"SIDE B":"SIDE A"}<small>${a.label}</small></button>`).join("")}</div>`:`<div class="lockmsg">\u{1F512} Complete campaign mission ${i.index+1} \u201C${i.name}\u201D to unlock</div>`}</div>`}return t+'<p class="hint">Every operation can be flown from either side.</p></div>'}vBrief(){var r;let e=this.pending,t=e.reward||{credits:0,xp:0},n=e.campaign&&!re.stars(e.id),i=e.campaign&&!n?.5:1;return`${this.topbar("BRIEFING")}<div class="panel brief">
      <div class="tag">${e.type.toUpperCase()}</div><h2>${e.name}</h2>
      <div class="meta">${zo[e.map].name} \xB7 ${{day:"Midday",dawn:"Dawn",dusk:"Dusk",overcast:"Overcast"}[e.tod||"day"]}${e.campaign?"":` \xB7 ${Vi.find(a=>a.id===this.diff).name}`}</div>
      ${e.story?`<p class="story">${e.story}</p>`:""}<p>${e.brief||((r=fu.find(a=>"mode_"+a.id===e.id))==null?void 0:r.desc)||""}</p>
      ${t.credits?`<div class="rw">REWARD <b>\u25C8 ${Yn(t.credits*i)}</b> \xB7 <b>${Yn(t.xp*i)} XP</b>${e.campaign&&!n?" <i>(replay)</i>":""} + kill bonuses</div>`:e.survival?'<div class="rw">REWARD scales with waves survived</div>':""}
      ${this.loadout()}
      <div class="btns"><button class="btn pri big" data-act="launch">LAUNCH</button><button class="btn" data-act="go:hangar">HANGAR</button></div>
    </div>`}vHangar(){let e=jt[this.jet]||Wn[0],t=re.ownsJet(e.id),n=re.jetLocked(e.id),i=re.jetState(e.id),r="";for(let c of Wn){let h=re.ownsJet(c.id),u=re.jetLocked(c.id);r+=`<button class="jet ${c.id===e.id?"sel":""} ${h?"own":""}" data-act="jet:${c.id}">
        <span class="tier t${c.tier}">${mu[c.tier]}</span><b>${c.name}</b>
        <i>${c.id===re.s.current?"IN USE":h?c.role:u?`\u{1F512} Lv ${oa[c.tier]}`:"\u25C8 "+Yn(c.price)}</i></button>`}let a=[["overview","OVERVIEW"],["upgrades","UPGRADES"],["armory","ARMORY"],["paint","CUSTOMIZE"]],o="";if(this.tab==="overview"){let c=Sf(e,i.up);o=`<p class="desc">${e.desc}</p>${Object.entries(c).map(([h,u])=>`<div class="stat"><span>${h}</span><div class="bar"><i style="width:${Math.round(u*100)}%"></i></div></div>`).join("")}
        <div class="kv"><span>Gun</span><b>${e.gun.name}</b></div><div class="kv"><span>Pylons</span><b>${e.hard[0]} primary \xB7 ${e.hard[1]} secondary</b></div>
        <div class="kv"><span>Countermeasures</span><b>${e.flares} flares</b></div>${e.stealth?'<div class="kv"><span>Special</span><b>Stealth \u2014 slow to lock</b></div>':""}`}else if(!t)o='<p class="desc">Purchase this aircraft to upgrade, arm and customize it.</p>';else if(this.tab==="upgrades")o=bf.map(c=>{let h=i.up[c.id]||0,u=Lo(e,h);return`<div class="up"><div><b>${c.name}</b><span>${c.desc}</span><div class="pips">${Array.from({length:la},(d,f)=>`<i class="${f<h?"on":""}"></i>`).join("")}</div></div>
          ${h>=la?"<em>MAX</em>":`<button class="btn sm ${re.canAfford(u)?"pri":"disabled"}" data-act="upgrade:${c.id}">\u25C8 ${Yn(u)}</button>`}</div>`}).join("");else if(this.tab==="armory"){let c=(h,u,d,f)=>`<h4>${d} <span>${f} pylons</span></h4>`+u.map(g=>{let x=an[g],m=i[h]===g,p=re.ownsWeapon(g),v=re.weaponLocked(g),_=m?"<em>EQUIPPED</em>":p?`<button class="btn sm" data-act="equip:${h}:${g}">EQUIP</button>`:v?`<em class="lk">\u{1F512} Lv ${x.level}</em>`:`<button class="btn sm ${re.canAfford(x.price)?"pri":"disabled"}" data-act="buyw:${h}:${g}">\u25C8 ${Yn(x.price)}</button>`;return`<div class="wp ${m?"eq":""}"><div><b>${x.name}</b><span>${x.desc}</span></div>${_}</div>`}).join("");o=c("a",wf,"PRIMARY \u2014 AIR-TO-AIR",e.hard[0])+c("b",Tf,"SECONDARY \u2014 ORDNANCE",e.hard[1])}else{let c={none:"\u2014",star:"\u2605",bolt:"\u26A1",chevron:"\xBB",talon:"///",skull:"\u2620"},h=(u,d,f,g,x)=>`<div class="swatches">${d.map(m=>{let p=g(m.id);return`<button class="sw ${f===m.id?"sel":""}" data-act="look:${u}:${m.id}" title="${m.name}"><i style="${x(m)}">${u==="emblem"?c[m.id]:""}</i><span>${p?m.name:"\u25C8 "+Yn(m.price)}</span></button>`}).join("")}</div>`;o=`<h4>PAINT SCHEME</h4>${h("paint",ps,i.paint,u=>re.ownsPaint(u),u=>`background:linear-gradient(135deg,${el(u.c[0])} 0 55%,${el(u.c[1])} 55% 80%,${el(u.c[2])} 80%)`)}
        <h4>WINGTIP TRAILS</h4>${h("trail",ms,i.trail,u=>re.ownsTrail(u),u=>`background:${el(u.c)}`)}
        <h4>TAIL EMBLEM</h4>${h("emblem",No,i.emblem,u=>re.ownsEmblem(u),u=>"background:#1b2530;")}`}let l;return t?l=e.id===re.s.current?'<button class="btn big disabled">SELECTED</button>':`<button class="btn big pri" data-act="select:${e.id}">SELECT AIRCRAFT</button>`:n?l=`<button class="btn big disabled">\u{1F512} REQUIRES HANGAR LEVEL ${oa[e.tier]}</button>`:l=`<button class="btn big ${re.canAfford(e.price)?"pri":"disabled"}" data-act="buyjet:${e.id}">BUY \xB7 \u25C8 ${Yn(e.price)}</button>`,`${this.topbar("HANGAR")}
      <div class="jets">${r}</div>
      <div class="panel side">
        <div class="jh"><b>${e.name}</b><span class="tier t${e.tier}">TIER ${mu[e.tier]}</span><i>${e.role}</i></div>
        <div class="tabs">${a.map(([c,h])=>`<button class="${this.tab===c?"sel":""}" data-act="tab:${c}">${h}</button>`).join("")}</div>
        <div class="scroll body">${o}</div>
        ${l}
      </div>`}vPromo(){let e=re.s.cheats,t=[e.allJets&&"All aircraft",e.allMissions&&"All missions",e.infinite&&"Infinite credits",e.allGear&&"Full arsenal",e.god&&"Invulnerable",e.ammo&&"Unlimited ammo"].filter(Boolean);return`${this.topbar("PROMO CODE")}<div class="panel brief">
      <h2>Redeem a code</h2><p>Enter a promo code to unlock rewards.</p>
      <div class="promo"><input id="promoIn" type="text" maxlength="24" placeholder="ENTER CODE" autocomplete="off" autocapitalize="characters" spellcheck="false"><button class="btn pri" data-act="redeem">REDEEM</button></div>
      ${this.promoMsg?`<div class="pmsg ${this.promoMsg.ok?"ok":"bad"}">${this.promoMsg.ok?"\u2714":"\u2716"} ${this.promoMsg.msg}</div>`:""}
      <div class="active"><span class="lbl">ACTIVE</span> ${t.length?t.map(n=>`<em>${n}</em>`).join(""):"<i>none</i>"}</div>
    </div>`}vSettings(){let e=re.s.settings,t=(i,r,a)=>`<div class="set"><div><b>${r}</b><span>${a}</span></div><button class="tog ${e[i]?"on":""}" data-act="toggle:${i}">${e[i]?"ON":"OFF"}</button></div>`,n=(i,r,a,o)=>`<div class="set"><div><b>${r}</b><span>${a}</span></div><div class="chips">${o.map(([l,c])=>`<button class="chip ${String(e[i])===String(l)?"sel":""}" data-act="setv:${i}:${l}">${c}</button>`).join("")}</div></div>`;return`${this.topbar("SETTINGS")}<div class="panel brief scroll">
      ${n("difficulty","Campaign difficulty","Enemy pilot skill and damage you take in campaign missions.",[["easy","Easy"],["normal","Normal"],["hard","Hard"]])}
      ${n("speed","Speed control","Boost & brake: the jet cruises by itself, BOOST burns a recharging afterburner bar, BRAKE slows down. Throttle: you set engine power yourself with the slider (Shift/Ctrl on PC).",[["boost","Boost & brake"],["throttle","Manual throttle"]])}
      ${n("controls","Flight controls","Easy: the stick points the nose \u2014 left/right turns, the jet banks itself, the camera stays level, the nose tracks your target while you fire, loops allowed. Assisted: you roll and pull, with auto-level. Manual: full simulator control.",[["easy","Easy"],["assist","Assisted"],["manual","Manual"]])}
      ${t("invertY","Invert pitch","Default: stick/S key back = nose up.")}
      ${t("mouse","Mouse steering","PC: steer with the mouse position instead of keys.")}
      ${n("sens","Stick sensitivity","Touch stick and mouse response.",[[.7,"Low"],[1,"Normal"],[1.3,"High"]])}
      ${n("touch","Touch controls","On-screen stick and buttons.",[["auto","Auto"],["on","On"],["off","Off"]])}
      ${n("fps","Frame rate","30 keeps the device cool and saves battery. 60 is smoother but runs hotter.",[[30,"30 fps"],[45,"45 fps"],[60,"60 fps"]])}
      ${n("quality","Graphics","High adds bloom and anti-aliased post-processing. Low is the coolest-running option on phones.",[[2,"High"],[1,"Medium"],[0,"Low"]])}
      ${t("sound","Sound","Engine, weapons and warnings.")}
      <div class="set"><div><b>Controls (PC)</b><span>W/S pitch \xB7 A/D turn (roll in Assisted/Manual) \xB7 Q/E rudder \xB7 Shift/Ctrl throttle (hold Shift at 100% = afterburner) \xB7 Space gun \xB7 F fire weapon \xB7 R switch weapon \xB7 T target \xB7 G flares \xB7 B airbrake \xB7 C camera \xB7 Esc pause</span></div></div>
      <div class="set"><div><b>Reset progress</b><span>Erase all progress and purchases.</span></div><button class="btn sm red" data-act="reset">RESET</button></div>
    </div>`}showPause(){this.root.className="overlay",this.root.innerHTML=`<div class="panel modal"><h2>PAUSED</h2>
      <button class="btn big pri" data-act="resume">RESUME</button>
      <button class="btn big" data-act="restart">RESTART MISSION</button>
      <button class="btn big" data-act="quit">RETURN TO BASE</button>
      <p class="hint">W/S pitch \xB7 A/D turn \xB7 Q/E rudder \xB7 Shift/Ctrl throttle \xB7 Space gun \xB7 F weapon \xB7 R switch \xB7 T target \xB7 G flares \xB7 B brake \xB7 C camera</p></div>`}showResult(e){let t=e.mission,n=t.campaign&&e.win?Fn[t.index+1]:null,i=t.survival?`SURVIVED ${Math.max(0,e.wave-1)} WAVE${e.wave-1===1?"":"S"}`:t.free?"FLIGHT COMPLETE":e.win?"MISSION ACCOMPLISHED":"MISSION FAILED",r=Math.floor(e.time/60),a=String(Math.floor(e.time%60)).padStart(2,"0");this.root.className="overlay",this.root.innerHTML=`<div class="panel modal result ${e.win?"win":"lose"}">
      <div class="tag">${t.name}</div><h2>${i}</h2>
      ${t.campaign&&e.win?`<div class="bigstars">${tp(e.stars)}</div>`:""}${!e.win&&e.reason&&!t.survival?`<p>${e.reason}</p>`:""}
      <div class="rs"><div><span>Time</span><b>${r}:${a}</b></div><div><span>Air kills</span><b>${e.kills}</b></div><div><span>Ground kills</span><b>${e.ground}</b></div><div><span>Hull</span><b>${Math.round(e.hp*100)}%</b></div></div>
      <div class="rw">EARNED <b>\u25C8 ${Yn(e.credits)}</b> \xB7 <b>${Yn(e.xp)} XP</b></div>
      ${e.leveled?`<div class="lvup">HANGAR LEVEL ${e.level}! Bonus \u25C8 ${Yn(e.bonus)} \u2014 new gear may be available.</div>`:""}
      <div class="btns">${n?`<button class="btn pri big" data-act="mission:${n.id}">NEXT MISSION</button>`:""}
        <button class="btn ${n?"":"pri"} big" data-act="restart">${e.win?"FLY AGAIN":"RETRY"}</button>
        <button class="btn big" data-act="quit">HANGAR</button></div></div>`}on_go(e){Se.click(),e==="hangar"&&(this.jet=re.s.current,this.tab="overview"),this.go(e)}on_back(){Se.click(),this.back()}on_diff(e){Se.click(),this.diff=e,this.render()}on_mission(e){Se.click(),this.pending=Fn.find(t=>t.id===e),this.briefFrom="campaign",this.app.leaveBattle(),this.go("brief")}on_mode(e){Se.click(),this.pending=jo(e,this.diff,re.currentJet().tier),this.briefFrom="modes",this.go("brief")}on_special(e,t){Se.click(),this.pending=Qo(e,+t,this.diff,re.currentJet().tier),this.briefFrom="special",this.go("brief")}on_launch(){Se.click(),this.app.startMission(this.pending)}on_resume(){Se.click(),this.app.resume()}on_restart(){Se.click(),this.app.startMission(this.app.lastMission)}on_quit(){Se.click(),this.app.leaveBattle(),this.go("main")}on_jet(e){Se.click(),this.jet=e,this.render()}on_tab(e){Se.click(),this.tab=e,this.render()}on_select(e){Se.buy(),re.selectJet(e),this.render()}on_buyjet(e){re.buyJet(e)?(Se.buy(),re.selectJet(e),this.toast(`${jt[e].name} added to your hangar`)):(Se.deny(),this.toast("Not enough credits",!0)),this.render()}on_upgrade(e){re.upgrade(this.jet,e)?Se.buy():(Se.deny(),this.toast("Not enough credits",!0)),this.render()}on_equip(e,t){Se.click(),re.jetState(this.jet)[e]=t,re.store(),this.render()}on_buyw(e,t){re.buy("weapons",t,an[t].price)?(Se.buy(),re.jetState(this.jet)[e]=t,re.store()):(Se.deny(),this.toast("Not enough credits",!0)),this.render()}on_look(e,t){let i={paint:ps,trail:ms,emblem:No}[e].find(r=>r.id===t);re.buy(e+"s",t,i.price)?(Se.click(),re.jetState(this.jet)[e]=t,re.store()):(Se.deny(),this.toast("Not enough credits",!0)),this.render()}on_redeem(){let e=pu("#promoIn");this.promoMsg=re.redeem(e?e.value:""),this.promoMsg.ok?Se.buy():Se.deny(),this.render()}on_toggle(e){Se.click(),re.s.settings[e]=!re.s.settings[e],re.store(),this.app.applySettings(),this.render()}on_setv(e,t){Se.click(),re.s.settings[e]=isNaN(+t)?t:+t,re.store(),this.app.applySettings(),this.render()}on_reset(){this._confirm?(re.reset(),this._confirm=!1,this.jet=re.s.current,this.app.applySettings(),this.toast("Progress reset"),this.go("main")):(this._confirm=!0,this.toast("Tap RESET again to confirm",!0),setTimeout(()=>this._confirm=!1,3e3))}};var nl={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var gn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Q_=new Ui(-1,1,1,-1,0,1),gu=class extends gt{constructor(){super(),this.setAttribute("position",new dt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new dt([0,2,0,0,2,0],2))}},ev=new gu,ji=class{constructor(e){this._mesh=new Me(ev,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Q_)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var il=class extends gn{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof Tt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Hi.clone(e.uniforms),this.material=new Tt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new ji(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var ga=class extends gn{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let i=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),r.buffers.stencil.setFunc(i.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(i.EQUAL,1,4294967295),r.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),r.buffers.stencil.setLocked(!0)}},sl=class extends gn{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var rl=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new xe);this._width=n.width,this._height=n.height,t=new Bt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:pn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new il(nl),this.copyPass.material.blending=Hn,this.clock=new To}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let i=0,r=this.passes.length;i<r;i++){let a=this.passes[i];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}ga!==void 0&&(a instanceof ga?n=!0:a instanceof sl&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new xe);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,i)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var al=class extends gn{constructor(e,t,n=null,i=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new oe}render(e,t,n){let i=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=i}};var np={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new oe(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Rr=class s extends gn{constructor(e,t,n,i){super(),this.strength=t!==void 0?t:1,this.radius=n,this.threshold=i,this.resolution=e!==void 0?new xe(e.x,e.y):new xe(256,256),this.clearColor=new oe(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Bt(r,a,{type:pn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let d=new Bt(r,a,{type:pn});d.texture.name="UnrealBloomPass.h"+u,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let f=new Bt(r,a,{type:pn});f.texture.name="UnrealBloomPass.v"+u,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),a=Math.round(a/2)}let o=np;this.highPassUniforms=Hi.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Tt({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new xe(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new P(1,1,1),new P(1,1,1),new P(1,1,1),new P(1,1,1),new P(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=nl;this.copyUniforms=Hi.clone(h.uniforms),this.blendMaterial=new Tt({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:bn,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new oe,this.oldClearAlpha=1,this.basic=new ot,this.fsQuad=new ji(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),i=Math.round(t/2);this.renderTargetBright.setSize(n,i);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,i),this.renderTargetsVertical[r].setSize(n,i),this.separableBlurMaterials[r].uniforms.invSize.value=new xe(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(e,t,n,i,r){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),o=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=a}getSeperableBlurMaterial(e){let t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new Tt({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new xe(.5,.5)},direction:{value:new xe(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(e){return new Tt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};Rr.BlurDirectionX=new xe(1,0);Rr.BlurDirectionY=new xe(0,1);var ip={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var ol=class extends gn{constructor(){super();let e=ip;this.uniforms=Hi.clone(e.uniforms),this.material=new _o({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new ji(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},We.getTransfer(this._outputColorSpace)===it&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===nh?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===ih?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===sh?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===ra?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===rh?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===ah&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var ll=class extends Vn{constructor(){super();let e=new qt;e.deleteAttribute("uv");let t=new $t({side:Lt}),n=new $t,i=new fr(16777215,900,28,2);i.position.set(.418,16.199,.3),this.add(i);let r=new Me(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new Me(e,n);a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),this.add(a);let o=new Me(e,n);o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),this.add(o);let l=new Me(e,n);l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),this.add(l);let c=new Me(e,n);c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),this.add(c);let h=new Me(e,n);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);let u=new Me(e,n);u.position.set(-2.193,-.369,-5.547),u.rotation.set(0,.516,0),u.scale.set(3.875,3.487,2.986),this.add(u);let d=new Me(e,Cr(50));d.position.set(-16.116,14.37,8.208),d.scale.set(.1,2.428,2.739),this.add(d);let f=new Me(e,Cr(50));f.position.set(-16.109,18.021,-8.207),f.scale.set(.1,2.425,2.751),this.add(f);let g=new Me(e,Cr(17));g.position.set(14.904,12.198,-1.832),g.scale.set(.15,4.265,6.331),this.add(g);let x=new Me(e,Cr(43));x.position.set(-.462,8.89,14.52),x.scale.set(4.38,5.441,.088),this.add(x);let m=new Me(e,Cr(20));m.position.set(3.235,11.486,-12.541),m.scale.set(2.5,2,.1),this.add(m);let p=new Me(e,Cr(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Cr(s){let e=new ot;return e.color.setScalar(s),e}var xu=class{constructor(e){let t=this.scene=new Vn,n=new ki(e);t.environment=n.fromScene(new ll,.04).texture,t.environmentIntensity=.7,n.dispose(),t.background=new oe(659479),t.fog=new sr(659479,45,150),this.camera=new wt(38,1,.5,400);let i=document.createElement("canvas");i.width=i.height=256;let r=i.getContext("2d");r.fillStyle="#1a222b",r.fillRect(0,0,256,256),r.strokeStyle="#263240",r.lineWidth=3,r.strokeRect(0,0,256,256),r.strokeStyle="#3a4a2a",r.lineWidth=6,r.beginPath(),r.moveTo(128,0),r.lineTo(128,60),r.moveTo(128,196),r.lineTo(128,256),r.stroke();let a=new Jt(i);a.wrapS=a.wrapT=Sn,a.repeat.set(24,24);let o=new Me(new dn(360,360).rotateX(-Math.PI/2),new ds({map:a,shininess:50,specular:3359829}));t.add(o);let l=document.createElement("canvas");l.width=l.height=128;let c=l.getContext("2d"),h=c.createRadialGradient(64,64,0,64,64,64);h.addColorStop(0,"rgba(120,170,220,0.55)"),h.addColorStop(1,"rgba(120,170,220,0)"),c.fillStyle=h,c.fillRect(0,0,128,128);let u=new Me(new dn(60,60).rotateX(-Math.PI/2),new ot({map:new Jt(l),transparent:!0,depthWrite:!1,blending:bn}));u.position.y=.05,t.add(u);let d=document.createElement("canvas");d.width=d.height=128;let f=d.getContext("2d"),g=f.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,"rgba(0,0,0,0.6)"),g.addColorStop(.6,"rgba(0,0,0,0.3)"),g.addColorStop(1,"rgba(0,0,0,0)"),f.fillStyle=g,f.fillRect(0,0,128,128),this.shadow=new Me(new dn(1,1).rotateX(-Math.PI/2),new ot({map:new Jt(d),transparent:!0,depthWrite:!1})),this.shadow.position.y=.08;let x=new ds({color:1317925,flatShading:!0}),m=new Me(new qt(260,60,2),x);m.position.set(0,30,-70),t.add(m);for(let _=-5;_<=5;_++){let y=new Me(new qt(2.5,60,4),x);y.position.set(_*24,30,-68),t.add(y);let R=new Me(new qt(10,.8,1),new ot({color:12575743}));R.position.set(_*24+12,36,-68.5),t.add(R)}t.add(new dr(13624575,1712684,.75));let p=new pi(16777215,1.7);p.position.set(10,16,14),t.add(p);let v=new pi(16756848,.9);v.position.set(-14,6,-10),t.add(v),this.pivot=new Pt,t.add(this.pivot),this.pivot.add(this.shadow),this.rot=-.7,this.drag=!1,this.shift=0,this.shiftT=0,this.key="",this.W=1,this.H=1}setJet(e,t){let n=e.id+JSON.stringify(t);if(n!==this.key){this.key=n,this.mesh&&(this.pivot.remove(this.mesh),this.mesh.userData.real||this.mesh.traverse(i=>i.geometry&&i.geometry.dispose())),this.mesh=vr(e,t),this.mesh.position.y=2.6+e.shape.R,this.shadow.scale.set(e.shape.wing.span*2.6,1,e.shape.L*1.25);for(let i of this.mesh.userData.flames)i.scale.set(.45,.45,.6);this.pivot.add(this.mesh),this.L=e.shape.L}}update(e){this.drag||(this.rot+=e*.22),this.pivot.rotation.y=this.rot,this.shift+=(this.shiftT-this.shift)*Math.min(1,e*5);let t=(this.L||15)*1.55+9;this.camera.position.set(0,t*.26,t),this.camera.lookAt(0,2.8,0),this.camera.setViewOffset(this.W,this.H,-this.shift*this.W,-this.H*.03,this.W,this.H)}resize(e,t){this.W=e,this.H=t,this.camera.aspect=e/t,this.camera.fov=e/t<1.5?46:38,this.camera.updateProjectionMatrix()}},yu=class{constructor(){re.load(),this.canvas=document.getElementById("gl"),this.renderer=new co({canvas:this.canvas,antialias:!0,powerPreference:"ontouchstart"in window?"default":"high-performance"}),this.renderer.toneMapping=ra,this.renderer.toneMappingExposure=1.08,this.composer=null,this.hud=new Yo(document.getElementById("hud")),this.input=new Ko,this.input.bind(this.canvas,document.body),this.hangar=new xu(this.renderer),this.ui=new tl(this),this.state="menu",this.game=null,this.lastMission=null,this.touchEl=document.getElementById("touch"),this.pauseBtn=document.getElementById("pauseBtn");let e=0;this.canvas.addEventListener("pointerdown",n=>{this.state==="menu"&&(this.hangar.drag=!0,e=n.clientX)}),window.addEventListener("pointermove",n=>{this.hangar.drag&&(this.hangar.rot+=(n.clientX-e)*.01,e=n.clientX)}),window.addEventListener("pointerup",()=>{this.hangar.drag=!1}),window.addEventListener("pointerdown",()=>Se.unlock(),{passive:!0}),window.addEventListener("keydown",()=>Se.unlock()),window.addEventListener("resize",()=>this.resize()),document.addEventListener("visibilitychange",()=>{document.hidden&&this.state==="play"&&this.pause()}),window.onAndroidBack=()=>this.state==="play"?(this.pause(),"handled"):this.state==="pause"?(this.resume(),"handled"):this.state==="result"?(this.ui.on_quit(),"handled"):this.ui.back()?"handled":"exit",this.applySettings(),this.resize(),this.ui.go("main"),this.last=performance.now(),this.fpsT=0,this.frames=0,this.fps=60;let t=n=>{requestAnimationFrame(t),this.frame(n)};requestAnimationFrame(t)}applySettings(){let e=re.s.settings;Se.setEnabled(e.sound);let t=this.input.isTouch?e.quality>=2?1.75:e.quality>=1?1.3:1:e.quality>=1?2:1.25;if(this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,t)),this.frameGap=1e3/(e.fps||30)-2,e.quality>=2&&!this.composer)try{let n=this.renderer.getDrawingBufferSize(new xe),i=new Bt(n.x,n.y,{type:pn,samples:4});this.composer=new rl(this.renderer,i),this.renderPass=new al(this.hangar.scene,this.hangar.camera),this.composer.addPass(this.renderPass),this.bloom=new Rr(new xe(n.x/2,n.y/2),.28,.45,1.15),this.composer.addPass(this.bloom),this.composer.addPass(new ol)}catch{this.composer=null}else e.quality<2&&this.composer&&(this.composer.dispose(),this.composer=null);this.resize(),this.updateControlsVisibility()}updateControlsVisibility(){document.body.classList.toggle("easy",(re.s.settings.speed||"boost")==="boost");let e=re.s.settings,t=this.state==="play",n=e.touch==="on"||e.touch==="auto"&&this.input.isTouch;this.touchOn=n,this.touchEl.style.display=t&&n?"block":"none",this.pauseBtn.style.display=t?"block":"none",this.input.active=t}resize(){let e=window.innerWidth,t=window.innerHeight;this.renderer.setSize(e,t,!1),this.composer&&(this.composer.setPixelRatio(this.renderer.getPixelRatio()),this.composer.setSize(e,t)),this.hud.resize(e,t),this.hangar.resize(e,t),this.game&&this.game.resize(e,t)}showJet(e,t){let n=jt[e]||Wn[0],i=re.jetState(e);this.hangar.setJet(n,{paint:i.paint,emblem:i.emblem}),this.hangar.shiftT=t}startMission(e){e&&(this.leaveBattle(),this.lastMission=e,this.ui.hide(),this.input.reset(),re.s.stats.sorties++,re.store(),this.game=new $o(e,re,t=>this.finish(t),this.renderer),this.game.resize(window.innerWidth,window.innerHeight),this.state="play",this.updateControlsVisibility())}leaveBattle(){this.game&&(this.game.dispose(),this.game=null),this.state="menu",this.hud.clear(),this.updateControlsVisibility()}pause(){this.state!=="play"||this.game.ended||(this.state="pause",Se.engineSet(0,!1,0),this.updateControlsVisibility(),this.ui.showPause())}resume(){this.state==="pause"&&(this.state="play",this.ui.hide(),this.input.reset(),this.input.throttle=this.game.player.throttle,this.updateControlsVisibility())}finish(e){let t=this.game.mission,n=t.tier||1,i=t.mult||1,r=(e.kills*350+e.ground*180)*n,a=e.kills*60+e.ground*30,o=0,l=0;if(t.free)o=r*.2,l=a*.2,e.win=!0;else if(t.survival){let h=Math.max(0,e.wave-1);o=h*1400*i*(.7+.3*n)+r,l=h*140*i+a,e.win=h>0,h>re.s.stats.bestWave&&(re.s.stats.bestWave=h)}else if(e.win){let h=t.campaign&&re.stars(t.id)?.5:1;o=t.reward.credits*h+r,l=t.reward.xp*h+a,t.campaign&&re.setStars(t.id,e.stars),t.special&&(re.s.special[t.special]=(re.s.special[t.special]||0)+1),re.s.stats.wins++}else o=r*.4,l=a*.4;re.s.stats.kills+=e.kills,re.s.stats.ground+=e.ground,o=Math.round(o),l=Math.round(l);let c=re.earn(o,l);Object.assign(e,{mission:t,credits:o,xp:l},c),this.state="result",this.updateControlsVisibility(),Se.engineStop(),e.win?Se.win():Se.lose(),this.ui.showResult(e)}draw(e,t){this.composer?(this.renderPass.scene=e,this.renderPass.camera=t,this.composer.render()):this.renderer.render(e,t)}frame(e){if(e-this.last<this.frameGap)return;let t=Math.min(.06,(e-this.last)/1e3)||.016;if(this.last=e,this.frames++,this.fpsT+=t,this.fpsT>=1&&(this.fps=this.frames/this.fpsT,this.frames=0,this.fpsT=0),this.state==="menu"){this.hangar.update(t),this.draw(this.hangar.scene,this.hangar.camera);return}let n=this.game;if(this.state==="play"){let i=this.input.read(t,re.s.settings);i.pause?this.pause():n.update(t,i)}this.draw(n.scene,n.camera),this.state==="result"?this.hud.clear():this.hud.draw(n,this.state==="play"?t:0,this.touchOn)}};window.addEventListener("DOMContentLoaded",async()=>{try{await kf(s=>jt[s]?jt[s].shape.L:0)}catch{}try{window.app=new yu,window.__dbg={AIPilot:xs,CAMPAIGN:Fn,buildMode:jo,buildSpecial:Qo,save:re,canyonCenter:Et}}catch(s){throw document.body.insertAdjacentHTML("beforeend",`<div style="position:fixed;inset:0;display:flex;align-items:center;justify-content:center;color:#fff;font:16px sans-serif;padding:24px;text-align:center;background:#0a1017">This device could not start the 3D renderer (WebGL).<br>${String(s&&s.message||s)}</div>`),s}});})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
