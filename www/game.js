(()=>{var Ih="170";var op=0,fd=1,lp=2;var Lf=1,Ph=2,Mi=3,Rn=0,Bt=1,At=2,ji=0,Zi=1,Jn=2,pd=3,md=4,cp=5,Ss=100,hp=101,up=102,dp=103,fp=104,pp=200,mp=201,gp=202,xp=203,vc=204,yc=205,vp=206,yp=207,_p=208,bp=209,Mp=210,Sp=211,wp=212,Tp=213,Ep=214,_c=0,bc=1,Mc=2,ur=3,Sc=4,wc=5,Tc=6,Ec=7,qo=0,Ap=1,Rp=2,Ki=0,Cp=1,Ip=2,Pp=3,Lp=4,Lh=5,kp=6,Dp=7,gd="attached",Np="detached",kf=300,dr=301,fr=302,Ac=303,Rc=304,Yo=306,hn=1e3,wi=1001,ha=1002,sn=1003,kh=1004;var ar=1005;var Tt=1006,aa=1007;var cn=1008;var Wn=1009,Df=1010,Nf=1011,ua=1012,Dh=1013,Es=1014,Vn=1015,$t=1016,Nh=1017,Uh=1018,pr=1020,Uf=35902,Ff=1021,Of=1022,nn=1023,Bf=1024,zf=1025,lr=1026,mr=1027,Rs=1028,Fh=1029,Hf=1030,Oh=1031;var Bh=1033,yo=33776,_o=33777,bo=33778,Mo=33779,Cc=35840,Ic=35841,Pc=35842,Lc=35843,kc=36196,Dc=37492,Nc=37496,Uc=37808,Fc=37809,Oc=37810,Bc=37811,zc=37812,Hc=37813,Vc=37814,Gc=37815,Wc=37816,Xc=37817,$c=37818,qc=37819,Yc=37820,jc=37821,So=36492,Zc=36494,Kc=36495,Vf=36283,Jc=36284,Qc=36285,eh=36286;var gr=2300,xr=2301,zl=2302,xd=2400,vd=2401,yd=2402,Up=2500;var Gf=0,jo=1,Sa=2,Fp=3200,Op=3201;var Zo=0,Bp=1,qi="",Pt="srgb",rn="srgb-linear",Ko="linear",pt="srgb";var Xs=7680;var _d=519,zp=512,Hp=513,Vp=514,Wf=515,Gp=516,Wp=517,Xp=518,$p=519,th=35044,Rr=35048;var bd="300 es",Ti=2e3,wo=2001,Ji=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let i=this._listeners[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,e);e.target=null}}},en=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Md=1234567,oa=Math.PI/180,vr=180/Math.PI;function Gn(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(en[s&255]+en[s>>8&255]+en[s>>16&255]+en[s>>24&255]+"-"+en[e&255]+en[e>>8&255]+"-"+en[e>>16&15|64]+en[e>>24&255]+"-"+en[t&63|128]+en[t>>8&255]+"-"+en[t>>16&255]+en[t>>24&255]+en[n&255]+en[n>>8&255]+en[n>>16&255]+en[n>>24&255]).toLowerCase()}function Wt(s,e,t){return Math.max(e,Math.min(t,s))}function zh(s,e){return(s%e+e)%e}function qp(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function Yp(s,e,t){return s!==e?(t-s)/(e-s):0}function la(s,e,t){return(1-t)*s+t*e}function jp(s,e,t,n){return la(s,e,1-Math.exp(-t*n))}function Zp(s,e=1){return e-Math.abs(zh(s,e*2)-e)}function Kp(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function Jp(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function Qp(s,e){return s+Math.floor(Math.random()*(e-s+1))}function em(s,e){return s+Math.random()*(e-s)}function tm(s){return s*(.5-Math.random())}function nm(s){s!==void 0&&(Md=s);let e=Md+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function im(s){return s*oa}function sm(s){return s*vr}function rm(s){return(s&s-1)===0&&s!==0}function am(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function om(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function lm(s,e,t,n,i){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),d=a((e-n)/2),f=r((n-e)/2),m=a((n-e)/2);switch(i){case"XYX":s.set(o*h,l*u,l*d,o*c);break;case"YZY":s.set(l*d,o*h,l*u,o*c);break;case"ZXZ":s.set(l*u,l*d,o*h,o*c);break;case"XZX":s.set(o*h,l*m,l*f,o*c);break;case"YXY":s.set(l*f,o*h,l*m,o*c);break;case"ZYZ":s.set(l*m,l*f,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Hn(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function ft(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var Xf={DEG2RAD:oa,RAD2DEG:vr,generateUUID:Gn,clamp:Wt,euclideanModulo:zh,mapLinear:qp,inverseLerp:Yp,lerp:la,damp:jp,pingpong:Zp,smoothstep:Kp,smootherstep:Jp,randInt:Qp,randFloat:em,randFloatSpread:tm,seededRandom:nm,degToRad:im,radToDeg:sm,isPowerOfTwo:rm,ceilPowerOfTwo:am,floorPowerOfTwo:om,setQuaternionFromProperEuler:lm,normalize:ft,denormalize:Hn},Se=class s{constructor(e=0,t=0){s.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Wt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*i+e.x,this.y=r*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},je=class s{constructor(e,t,n,i,r,a,o,l,c){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,l,c)}set(e,t,n,i,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=i,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],m=n[8],x=i[0],p=i[3],g=i[6],y=i[1],b=i[4],v=i[7],C=i[2],R=i[5],w=i[8];return r[0]=a*x+o*y+l*C,r[3]=a*p+o*b+l*R,r[6]=a*g+o*v+l*w,r[1]=c*x+h*y+u*C,r[4]=c*p+h*b+u*R,r[7]=c*g+h*v+u*w,r[2]=d*x+f*y+m*C,r[5]=d*p+f*b+m*R,r[8]=d*g+f*v+m*w,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+i*r*c-i*a*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,m=t*u+n*d+i*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return e[0]=u*x,e[1]=(i*c-h*n)*x,e[2]=(o*n-i*a)*x,e[3]=d*x,e[4]=(h*t-i*l)*x,e[5]=(i*r-o*t)*x,e[6]=f*x,e[7]=(n*l-c*t)*x,e[8]=(a*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-i*c,i*l,-i*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Hl.makeScale(e,t)),this}rotate(e){return this.premultiply(Hl.makeRotation(-e)),this}translate(e,t){return this.premultiply(Hl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Hl=new je;function $f(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function da(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function cm(){let s=da("canvas");return s.style.display="block",s}var Sd={};function sa(s){s in Sd||(Sd[s]=!0,console.warn(s))}function hm(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function um(s){let e=s.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function dm(s){let e=s.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var et={enabled:!0,workingColorSpace:rn,spaces:{},convert:function(s,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===pt&&(s.r=Ei(s.r),s.g=Ei(s.g),s.b=Ei(s.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(s.applyMatrix3(this.spaces[e].toXYZ),s.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===pt&&(s.r=cr(s.r),s.g=cr(s.g),s.b=cr(s.b))),s},fromWorkingColorSpace:function(s,e){return this.convert(s,this.workingColorSpace,e)},toWorkingColorSpace:function(s,e){return this.convert(s,e,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===qi?Ko:this.spaces[s].transfer},getLuminanceCoefficients:function(s,e=this.workingColorSpace){return s.fromArray(this.spaces[e].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,e,t){return s.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function Ei(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function cr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var wd=[.64,.33,.3,.6,.15,.06],Td=[.2126,.7152,.0722],Ed=[.3127,.329],Ad=new je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Rd=new je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);et.define({[rn]:{primaries:wd,whitePoint:Ed,transfer:Ko,toXYZ:Ad,fromXYZ:Rd,luminanceCoefficients:Td,workingColorSpaceConfig:{unpackColorSpace:Pt},outputColorSpaceConfig:{drawingBufferColorSpace:Pt}},[Pt]:{primaries:wd,whitePoint:Ed,transfer:pt,toXYZ:Ad,fromXYZ:Rd,luminanceCoefficients:Td,outputColorSpaceConfig:{drawingBufferColorSpace:Pt}}});var $s,nh=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement=="undefined")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{$s===void 0&&($s=da("canvas")),$s.width=e.width,$s.height=e.height;let n=$s.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=$s}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement!="undefined"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&e instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&e instanceof ImageBitmap){let t=da("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=Ei(r[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ei(t[n]/255)*255):t[n]=Ei(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},fm=0,To=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:fm++}),this.uuid=Gn(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(Vl(i[a].image)):r.push(Vl(i[a]))}else r=Vl(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function Vl(s){return typeof HTMLImageElement!="undefined"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&s instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&s instanceof ImageBitmap?nh.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var pm=0,Xt=class s extends Ji{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=wi,i=wi,r=Tt,a=cn,o=nn,l=Wn,c=s.DEFAULT_ANISOTROPY,h=qi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:pm++}),this.uuid=Gn(),this.name="",this.source=new To(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Se(0,0),this.repeat=new Se(1,1),this.center=new Se(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new je,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==kf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case hn:e.x=e.x-Math.floor(e.x);break;case wi:e.x=e.x<0?0:1;break;case ha:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case hn:e.y=e.y-Math.floor(e.y);break;case wi:e.y=e.y<0?0:1;break;case ha:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Xt.DEFAULT_IMAGE=null;Xt.DEFAULT_MAPPING=kf;Xt.DEFAULT_ANISOTROPY=1;var Ve=class s{constructor(e=0,t=0,n=0,i=1){s.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],m=l[9],x=l[2],p=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(m-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(m+p)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(c+1)/2,v=(f+1)/2,C=(g+1)/2,R=(h+d)/4,w=(u+x)/4,T=(m+p)/4;return b>v&&b>C?b<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(b),i=R/n,r=w/n):v>C?v<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(v),n=R/i,r=T/i):C<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(C),n=w/r,i=T/r),this.set(n,i,r,t),this}let y=Math.sqrt((p-m)*(p-m)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(p-m)/y,this.y=(u-x)/y,this.z=(d-h)/y,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ih=class extends Ji{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Ve(0,0,e,t),this.scissorTest=!1,this.viewport=new Ve(0,0,e,t);let i={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Tt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Xt(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new To(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},St=class extends ih{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Eo=class extends Xt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=sn,this.minFilter=sn,this.wrapR=wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var fa=class extends Xt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=sn,this.minFilter=sn,this.wrapR=wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Lt=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],d=r[a+0],f=r[a+1],m=r[a+2],x=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(o===1){e[t+0]=d,e[t+1]=f,e[t+2]=m,e[t+3]=x;return}if(u!==x||l!==d||c!==f||h!==m){let p=1-o,g=l*d+c*f+h*m+u*x,y=g>=0?1:-1,b=1-g*g;if(b>Number.EPSILON){let C=Math.sqrt(b),R=Math.atan2(C,g*y);p=Math.sin(p*R)/C,o=Math.sin(o*R)/C}let v=o*y;if(l=l*p+d*v,c=c*p+f*v,h=h*p+m*v,u=u*p+x*v,p===1-o){let C=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=C,c*=C,h*=C,u*=C}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,r,a){let o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[a],d=r[a+1],f=r[a+2],m=r[a+3];return e[t]=o*m+h*u+l*f-c*d,e[t+1]=l*m+h*d+c*u-o*f,e[t+2]=c*m+h*f+o*d-l*u,e[t+3]=h*m-o*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),u=o(r/2),d=l(n/2),f=l(i/2),m=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"YXZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"ZXY":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"ZYX":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"YZX":this._x=d*h*u+c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u-d*f*m;break;case"XZY":this._x=d*h*u-c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u+d*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-i)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(i+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-c)/f,this._x=(i+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-i)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Wt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+i*c-r*l,this._y=i*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,r=this._z,a=this._w,o=a*e._w+n*e._x+i*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=i,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let f=1-t;return this._w=f*a+t*this._w,this._x=f*n+t*this._x,this._y=f*i+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class s{constructor(e=0,t=0,n=0){s.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Cd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Cd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*i-o*n),h=2*(o*t-r*i),u=2*(r*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=i+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Gl.copy(this).projectOnVector(e),this.sub(Gl)}reflect(e){return this.sub(Gl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Wt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Gl=new D,Cd=new Lt,pn=class{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Fn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Fn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Fn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Fn):Fn.fromBufferAttribute(r,a),Fn.applyMatrix4(e.matrixWorld),this.expandByPoint(Fn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Xa.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Xa.copy(n.boundingBox)),Xa.applyMatrix4(e.matrixWorld),this.union(Xa)}let i=e.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Fn),Fn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Zr),$a.subVectors(this.max,Zr),qs.subVectors(e.a,Zr),Ys.subVectors(e.b,Zr),js.subVectors(e.c,Zr),Hi.subVectors(Ys,qs),Vi.subVectors(js,Ys),gs.subVectors(qs,js);let t=[0,-Hi.z,Hi.y,0,-Vi.z,Vi.y,0,-gs.z,gs.y,Hi.z,0,-Hi.x,Vi.z,0,-Vi.x,gs.z,0,-gs.x,-Hi.y,Hi.x,0,-Vi.y,Vi.x,0,-gs.y,gs.x,0];return!Wl(t,qs,Ys,js,$a)||(t=[1,0,0,0,1,0,0,0,1],!Wl(t,qs,Ys,js,$a))?!1:(qa.crossVectors(Hi,Vi),t=[qa.x,qa.y,qa.z],Wl(t,qs,Ys,js,$a))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Fn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Fn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(gi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),gi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),gi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),gi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),gi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),gi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),gi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),gi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(gi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},gi=[new D,new D,new D,new D,new D,new D,new D,new D],Fn=new D,Xa=new pn,qs=new D,Ys=new D,js=new D,Hi=new D,Vi=new D,gs=new D,Zr=new D,$a=new D,qa=new D,xs=new D;function Wl(s,e,t,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){xs.fromArray(s,r);let o=i.x*Math.abs(xs.x)+i.y*Math.abs(xs.y)+i.z*Math.abs(xs.z),l=e.dot(xs),c=t.dot(xs),h=n.dot(xs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var mm=new pn,Kr=new D,Xl=new D,Sn=class{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):mm.setFromPoints(e).getCenter(n);let i=0;for(let r=0,a=e.length;r<a;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Kr.subVectors(e,this.center);let t=Kr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Kr,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Xl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Kr.copy(e.center).add(Xl)),this.expandByPoint(Kr.copy(e.center).sub(Xl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},xi=new D,$l=new D,Ya=new D,Gi=new D,ql=new D,ja=new D,Yl=new D,yr=class{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,xi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=xi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(xi.copy(this.origin).addScaledVector(this.direction,t),xi.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){$l.copy(e).add(t).multiplyScalar(.5),Ya.copy(t).sub(e).normalize(),Gi.copy(this.origin).sub($l);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Ya),o=Gi.dot(this.direction),l=-Gi.dot(Ya),c=Gi.lengthSq(),h=Math.abs(1-a*a),u,d,f,m;if(h>0)if(u=a*l-o,d=a*o-l,m=r*h,u>=0)if(d>=-m)if(d<=m){let x=1/h;u*=x,d*=x,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-m?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=m?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy($l).addScaledVector(Ya,d),f}intersectSphere(e,t){xi.subVectors(e.center,this.origin);let n=xi.dot(this.direction),i=xi.dot(xi)-n*n,r=e.radius*e.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,i=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,i=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,xi)!==null}intersectTriangle(e,t,n,i,r){ql.subVectors(t,e),ja.subVectors(n,e),Yl.crossVectors(ql,ja);let a=this.direction.dot(Yl),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Gi.subVectors(this.origin,e);let l=o*this.direction.dot(ja.crossVectors(Gi,ja));if(l<0)return null;let c=o*this.direction.dot(ql.cross(Gi));if(c<0||l+c>a)return null;let h=-o*Gi.dot(Yl);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Le=class s{constructor(e,t,n,i,r,a,o,l,c,h,u,d,f,m,x,p){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,l,c,h,u,d,f,m,x,p)}set(e,t,n,i,r,a,o,l,c,h,u,d,f,m,x,p){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=i,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=d,g[3]=f,g[7]=m,g[11]=x,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/Zs.setFromMatrixColumn(e,0).length(),r=1/Zs.setFromMatrixColumn(e,1).length(),a=1/Zs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*h,f=a*u,m=o*h,x=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+m*c,t[5]=d-x*c,t[9]=-o*l,t[2]=x-d*c,t[6]=m+f*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,m=c*h,x=c*u;t[0]=d+x*o,t[4]=m*o-f,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=f*o-m,t[6]=x+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,m=c*h,x=c*u;t[0]=d-x*o,t[4]=-a*u,t[8]=m+f*o,t[1]=f+m*o,t[5]=a*h,t[9]=x-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,f=a*u,m=o*h,x=o*u;t[0]=l*h,t[4]=m*c-f,t[8]=d*c+x,t[1]=l*u,t[5]=x*c+d,t[9]=f*c-m,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,f=a*c,m=o*l,x=o*c;t[0]=l*h,t[4]=x-d*u,t[8]=m*u+f,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*u+m,t[10]=d-x*u}else if(e.order==="XZY"){let d=a*l,f=a*c,m=o*l,x=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+x,t[5]=a*h,t[9]=f*u-m,t[2]=m*u-f,t[6]=o*h,t[10]=x*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(gm,e,xm)}lookAt(e,t,n){let i=this.elements;return bn.subVectors(e,t),bn.lengthSq()===0&&(bn.z=1),bn.normalize(),Wi.crossVectors(n,bn),Wi.lengthSq()===0&&(Math.abs(n.z)===1?bn.x+=1e-4:bn.z+=1e-4,bn.normalize(),Wi.crossVectors(n,bn)),Wi.normalize(),Za.crossVectors(bn,Wi),i[0]=Wi.x,i[4]=Za.x,i[8]=bn.x,i[1]=Wi.y,i[5]=Za.y,i[9]=bn.y,i[2]=Wi.z,i[6]=Za.z,i[10]=bn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],m=n[2],x=n[6],p=n[10],g=n[14],y=n[3],b=n[7],v=n[11],C=n[15],R=i[0],w=i[4],T=i[8],M=i[12],_=i[1],P=i[5],V=i[9],z=i[13],L=i[2],$=i[6],E=i[10],q=i[14],F=i[3],Z=i[7],H=i[11],U=i[15];return r[0]=a*R+o*_+l*L+c*F,r[4]=a*w+o*P+l*$+c*Z,r[8]=a*T+o*V+l*E+c*H,r[12]=a*M+o*z+l*q+c*U,r[1]=h*R+u*_+d*L+f*F,r[5]=h*w+u*P+d*$+f*Z,r[9]=h*T+u*V+d*E+f*H,r[13]=h*M+u*z+d*q+f*U,r[2]=m*R+x*_+p*L+g*F,r[6]=m*w+x*P+p*$+g*Z,r[10]=m*T+x*V+p*E+g*H,r[14]=m*M+x*z+p*q+g*U,r[3]=y*R+b*_+v*L+C*F,r[7]=y*w+b*P+v*$+C*Z,r[11]=y*T+b*V+v*E+C*H,r[15]=y*M+b*z+v*q+C*U,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],m=e[3],x=e[7],p=e[11],g=e[15];return m*(+r*l*u-i*c*u-r*o*d+n*c*d+i*o*f-n*l*f)+x*(+t*l*f-t*c*d+r*a*d-i*a*f+i*c*h-r*l*h)+p*(+t*c*u-t*o*f-r*a*u+n*a*f+r*o*h-n*c*h)+g*(-i*o*h-t*l*u+t*o*d+i*a*u-n*a*d+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],m=e[12],x=e[13],p=e[14],g=e[15],y=u*p*c-x*d*c+x*l*f-o*p*f-u*l*g+o*d*g,b=m*d*c-h*p*c-m*l*f+a*p*f+h*l*g-a*d*g,v=h*x*c-m*u*c+m*o*f-a*x*f-h*o*g+a*u*g,C=m*u*l-h*x*l-m*o*d+a*x*d+h*o*p-a*u*p,R=t*y+n*b+i*v+r*C;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/R;return e[0]=y*w,e[1]=(x*d*r-u*p*r-x*i*f+n*p*f+u*i*g-n*d*g)*w,e[2]=(o*p*r-x*l*r+x*i*c-n*p*c-o*i*g+n*l*g)*w,e[3]=(u*l*r-o*d*r-u*i*c+n*d*c+o*i*f-n*l*f)*w,e[4]=b*w,e[5]=(h*p*r-m*d*r+m*i*f-t*p*f-h*i*g+t*d*g)*w,e[6]=(m*l*r-a*p*r-m*i*c+t*p*c+a*i*g-t*l*g)*w,e[7]=(a*d*r-h*l*r+h*i*c-t*d*c-a*i*f+t*l*f)*w,e[8]=v*w,e[9]=(m*u*r-h*x*r-m*n*f+t*x*f+h*n*g-t*u*g)*w,e[10]=(a*x*r-m*o*r+m*n*c-t*x*c-a*n*g+t*o*g)*w,e[11]=(h*o*r-a*u*r-h*n*c+t*u*c+a*n*f-t*o*f)*w,e[12]=C*w,e[13]=(h*x*i-m*u*i+m*n*d-t*x*d-h*n*p+t*u*p)*w,e[14]=(m*o*i-a*x*i-m*n*l+t*x*l+a*n*p-t*o*p)*w,e[15]=(a*u*i-h*o*i+h*n*l-t*u*l-a*n*d+t*o*d)*w,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,a){return this.set(1,n,r,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,m=r*u,x=a*h,p=a*u,g=o*u,y=l*c,b=l*h,v=l*u,C=n.x,R=n.y,w=n.z;return i[0]=(1-(x+g))*C,i[1]=(f+v)*C,i[2]=(m-b)*C,i[3]=0,i[4]=(f-v)*R,i[5]=(1-(d+g))*R,i[6]=(p+y)*R,i[7]=0,i[8]=(m+b)*w,i[9]=(p-y)*w,i[10]=(1-(d+x))*w,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,r=Zs.set(i[0],i[1],i[2]).length(),a=Zs.set(i[4],i[5],i[6]).length(),o=Zs.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],On.copy(this);let c=1/r,h=1/a,u=1/o;return On.elements[0]*=c,On.elements[1]*=c,On.elements[2]*=c,On.elements[4]*=h,On.elements[5]*=h,On.elements[6]*=h,On.elements[8]*=u,On.elements[9]*=u,On.elements[10]*=u,t.setFromRotationMatrix(On),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,i,r,a,o=Ti){let l=this.elements,c=2*r/(t-e),h=2*r/(n-i),u=(t+e)/(t-e),d=(n+i)/(n-i),f,m;if(o===Ti)f=-(a+r)/(a-r),m=-2*a*r/(a-r);else if(o===wo)f=-a/(a-r),m=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,r,a,o=Ti){let l=this.elements,c=1/(t-e),h=1/(n-i),u=1/(a-r),d=(t+e)*c,f=(n+i)*h,m,x;if(o===Ti)m=(a+r)*u,x=-2*u;else if(o===wo)m=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=x,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Zs=new D,On=new Le,gm=new D(0,0,0),xm=new D(1,1,1),Wi=new D,Za=new D,bn=new D,Id=new Le,Pd=new Lt,mn=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(Wt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Wt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Wt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Wt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Wt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Wt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Id.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Id,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Pd.setFromEuler(this),this.setFromQuaternion(Pd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};mn.DEFAULT_ORDER="XYZ";var Ao=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},vm=0,Ld=new D,Ks=new Lt,vi=new Le,Ka=new D,Jr=new D,ym=new D,_m=new Lt,kd=new D(1,0,0),Dd=new D(0,1,0),Nd=new D(0,0,1),Ud={type:"added"},bm={type:"removed"},Js={type:"childadded",child:null},jl={type:"childremoved",child:null},Rt=class s extends Ji{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:vm++}),this.uuid=Gn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new D,t=new mn,n=new Lt,i=new D(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Le},normalMatrix:{value:new je}}),this.matrix=new Le,this.matrixWorld=new Le,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ao,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ks.setFromAxisAngle(e,t),this.quaternion.multiply(Ks),this}rotateOnWorldAxis(e,t){return Ks.setFromAxisAngle(e,t),this.quaternion.premultiply(Ks),this}rotateX(e){return this.rotateOnAxis(kd,e)}rotateY(e){return this.rotateOnAxis(Dd,e)}rotateZ(e){return this.rotateOnAxis(Nd,e)}translateOnAxis(e,t){return Ld.copy(e).applyQuaternion(this.quaternion),this.position.add(Ld.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(kd,e)}translateY(e){return this.translateOnAxis(Dd,e)}translateZ(e){return this.translateOnAxis(Nd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(vi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ka.copy(e):Ka.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Jr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?vi.lookAt(Jr,Ka,this.up):vi.lookAt(Ka,Jr,this.up),this.quaternion.setFromRotationMatrix(vi),i&&(vi.extractRotation(i.matrixWorld),Ks.setFromRotationMatrix(vi),this.quaternion.premultiply(Ks.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ud),Js.child=e,this.dispatchEvent(Js),Js.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(bm),jl.child=e,this.dispatchEvent(jl),jl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),vi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),vi.multiply(e.parent.matrixWorld)),e.applyMatrix4(vi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ud),Js.child=e,this.dispatchEvent(Js),Js.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Jr,e,ym),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Jr,_m,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));i.material=o}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),m=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=i,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};Rt.DEFAULT_UP=new D(0,1,0);Rt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Rt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Bn=new D,yi=new D,Zl=new D,_i=new D,Qs=new D,er=new D,Fd=new D,Kl=new D,Jl=new D,Ql=new D,ec=new Ve,tc=new Ve,nc=new Ve,ws=class s{constructor(e=new D,t=new D,n=new D){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Bn.subVectors(e,t),i.cross(Bn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){Bn.subVectors(i,t),yi.subVectors(n,t),Zl.subVectors(e,t);let a=Bn.dot(Bn),o=Bn.dot(yi),l=Bn.dot(Zl),c=yi.dot(yi),h=yi.dot(Zl),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,m=(a*h-o*l)*d;return r.set(1-f-m,m,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,_i)===null?!1:_i.x>=0&&_i.y>=0&&_i.x+_i.y<=1}static getInterpolation(e,t,n,i,r,a,o,l){return this.getBarycoord(e,t,n,i,_i)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,_i.x),l.addScaledVector(a,_i.y),l.addScaledVector(o,_i.z),l)}static getInterpolatedAttribute(e,t,n,i,r,a){return ec.setScalar(0),tc.setScalar(0),nc.setScalar(0),ec.fromBufferAttribute(e,t),tc.fromBufferAttribute(e,n),nc.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(ec,r.x),a.addScaledVector(tc,r.y),a.addScaledVector(nc,r.z),a}static isFrontFacing(e,t,n,i){return Bn.subVectors(n,t),yi.subVectors(e,t),Bn.cross(yi).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Bn.subVectors(this.c,this.b),yi.subVectors(this.a,this.b),Bn.cross(yi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,a,o;Qs.subVectors(i,n),er.subVectors(r,n),Kl.subVectors(e,n);let l=Qs.dot(Kl),c=er.dot(Kl);if(l<=0&&c<=0)return t.copy(n);Jl.subVectors(e,i);let h=Qs.dot(Jl),u=er.dot(Jl);if(h>=0&&u<=h)return t.copy(i);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector(Qs,a);Ql.subVectors(e,r);let f=Qs.dot(Ql),m=er.dot(Ql);if(m>=0&&f<=m)return t.copy(r);let x=f*c-l*m;if(x<=0&&c>=0&&m<=0)return o=c/(c-m),t.copy(n).addScaledVector(er,o);let p=h*m-f*u;if(p<=0&&u-h>=0&&f-m>=0)return Fd.subVectors(r,i),o=(u-h)/(u-h+(f-m)),t.copy(i).addScaledVector(Fd,o);let g=1/(p+x+d);return a=x*g,o=d*g,t.copy(n).addScaledVector(Qs,a).addScaledVector(er,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},qf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Xi={h:0,s:0,l:0},Ja={h:0,s:0,l:0};function ic(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var fe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Pt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,et.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=et.workingColorSpace){return this.r=e,this.g=t,this.b=n,et.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=et.workingColorSpace){if(e=zh(e,1),t=Wt(t,0,1),n=Wt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=ic(a,r,e+1/3),this.g=ic(a,r,e),this.b=ic(a,r,e-1/3)}return et.toWorkingColorSpace(this,i),this}setStyle(e,t=Pt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Pt){let n=qf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ei(e.r),this.g=Ei(e.g),this.b=Ei(e.b),this}copyLinearToSRGB(e){return this.r=cr(e.r),this.g=cr(e.g),this.b=cr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Pt){return et.fromWorkingColorSpace(tn.copy(this),e),Math.round(Wt(tn.r*255,0,255))*65536+Math.round(Wt(tn.g*255,0,255))*256+Math.round(Wt(tn.b*255,0,255))}getHexString(e=Pt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=et.workingColorSpace){et.fromWorkingColorSpace(tn.copy(this),t);let n=tn.r,i=tn.g,r=tn.b,a=Math.max(n,i,r),o=Math.min(n,i,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=et.workingColorSpace){return et.fromWorkingColorSpace(tn.copy(this),t),e.r=tn.r,e.g=tn.g,e.b=tn.b,e}getStyle(e=Pt){et.fromWorkingColorSpace(tn.copy(this),e);let t=tn.r,n=tn.g,i=tn.b;return e!==Pt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Xi),this.setHSL(Xi.h+e,Xi.s+t,Xi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Xi),e.getHSL(Ja);let n=la(Xi.h,Ja.h,t),i=la(Xi.s,Ja.s,t),r=la(Xi.l,Ja.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},tn=new fe;fe.NAMES=qf;var Mm=0,un=class extends Ji{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Mm++}),this.uuid=Gn(),this.name="",this.blending=Zi,this.side=Rn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=vc,this.blendDst=yc,this.blendEquation=Ss,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new fe(0,0,0),this.blendAlpha=0,this.depthFunc=ur,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=_d,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Xs,this.stencilZFail=Xs,this.stencilZPass=Xs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Zi&&(n.blending=this.blending),this.side!==Rn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==vc&&(n.blendSrc=this.blendSrc),this.blendDst!==yc&&(n.blendDst=this.blendDst),this.blendEquation!==Ss&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ur&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==_d&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Xs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Xs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Xs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=i(e.textures),a=i(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},yt=class extends un{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new fe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.combine=qo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Si=Sm();function Sm(){let s=new ArrayBuffer(4),e=new Float32Array(s),t=new Uint32Array(s),n=new Uint32Array(512),i=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,i[l]=24,i[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,i[l]=-c-1,i[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,i[l]=13,i[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,i[l]=24,i[l|256]=24):(n[l]=31744,n[l|256]=64512,i[l]=13,i[l|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;!(c&8388608);)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:i,mantissaTable:r,exponentTable:a,offsetTable:o}}function wm(s){Math.abs(s)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),s=Wt(s,-65504,65504),Si.floatView[0]=s;let e=Si.uint32View[0],t=e>>23&511;return Si.baseTable[t]+((e&8388607)>>Si.shiftTable[t])}function Tm(s){let e=s>>10;return Si.uint32View[0]=Si.mantissaTable[Si.offsetTable[e]+(s&1023)]+Si.exponentTable[e],Si.floatView[0]}var Yf={toHalfFloat:wm,fromHalfFloat:Tm},Ut=new D,Qa=new Se,Ze=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=th,this.updateRanges=[],this.gpuType=Vn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Qa.fromBufferAttribute(this,t),Qa.applyMatrix3(e),this.setXY(t,Qa.x,Qa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix3(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix4(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.applyNormalMatrix(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.transformDirection(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Hn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ft(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Hn(t,this.array)),t}setX(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Hn(t,this.array)),t}setY(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Hn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Hn(t,this.array)),t}setW(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array),i=ft(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array),i=ft(i,this.array),r=ft(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==th&&(e.usage=this.usage),e}};var Ro=class extends Ze{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Co=class extends Ze{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var at=class extends Ze{constructor(e,t,n){super(new Float32Array(e),t,n)}},Em=0,An=new Le,sc=new Rt,tr=new D,Mn=new pn,Qr=new pn,Gt=new D,ht=class s extends Ji{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Em++}),this.uuid=Gn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new($f(e)?Co:Ro)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new je().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return An.makeRotationFromQuaternion(e),this.applyMatrix4(An),this}rotateX(e){return An.makeRotationX(e),this.applyMatrix4(An),this}rotateY(e){return An.makeRotationY(e),this.applyMatrix4(An),this}rotateZ(e){return An.makeRotationZ(e),this.applyMatrix4(An),this}translate(e,t,n){return An.makeTranslation(e,t,n),this.applyMatrix4(An),this}scale(e,t,n){return An.makeScale(e,t,n),this.applyMatrix4(An),this}lookAt(e){return sc.lookAt(e),sc.updateMatrix(),this.applyMatrix4(sc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(tr).negate(),this.translate(tr.x,tr.y,tr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new at(n,3))}else{for(let n=0,i=t.count;n<i;n++){let r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new pn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];Mn.setFromBufferAttribute(r),this.morphTargetsRelative?(Gt.addVectors(this.boundingBox.min,Mn.min),this.boundingBox.expandByPoint(Gt),Gt.addVectors(this.boundingBox.max,Mn.max),this.boundingBox.expandByPoint(Gt)):(this.boundingBox.expandByPoint(Mn.min),this.boundingBox.expandByPoint(Mn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Sn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){let n=this.boundingSphere.center;if(Mn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Qr.setFromBufferAttribute(o),this.morphTargetsRelative?(Gt.addVectors(Mn.min,Qr.min),Mn.expandByPoint(Gt),Gt.addVectors(Mn.max,Qr.max),Mn.expandByPoint(Gt)):(Mn.expandByPoint(Qr.min),Mn.expandByPoint(Qr.max))}Mn.getCenter(n);let i=0;for(let r=0,a=e.count;r<a;r++)Gt.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(Gt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Gt.fromBufferAttribute(o,c),l&&(tr.fromBufferAttribute(e,c),Gt.add(tr)),i=Math.max(i,n.distanceToSquared(Gt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ze(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let T=0;T<n.count;T++)o[T]=new D,l[T]=new D;let c=new D,h=new D,u=new D,d=new Se,f=new Se,m=new Se,x=new D,p=new D;function g(T,M,_){c.fromBufferAttribute(n,T),h.fromBufferAttribute(n,M),u.fromBufferAttribute(n,_),d.fromBufferAttribute(r,T),f.fromBufferAttribute(r,M),m.fromBufferAttribute(r,_),h.sub(c),u.sub(c),f.sub(d),m.sub(d);let P=1/(f.x*m.y-m.x*f.y);isFinite(P)&&(x.copy(h).multiplyScalar(m.y).addScaledVector(u,-f.y).multiplyScalar(P),p.copy(u).multiplyScalar(f.x).addScaledVector(h,-m.x).multiplyScalar(P),o[T].add(x),o[M].add(x),o[_].add(x),l[T].add(p),l[M].add(p),l[_].add(p))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let T=0,M=y.length;T<M;++T){let _=y[T],P=_.start,V=_.count;for(let z=P,L=P+V;z<L;z+=3)g(e.getX(z+0),e.getX(z+1),e.getX(z+2))}let b=new D,v=new D,C=new D,R=new D;function w(T){C.fromBufferAttribute(i,T),R.copy(C);let M=o[T];b.copy(M),b.sub(C.multiplyScalar(C.dot(M))).normalize(),v.crossVectors(R,M);let P=v.dot(l[T])<0?-1:1;a.setXYZW(T,b.x,b.y,b.z,P)}for(let T=0,M=y.length;T<M;++T){let _=y[T],P=_.start,V=_.count;for(let z=P,L=P+V;z<L;z+=3)w(e.getX(z+0)),w(e.getX(z+1)),w(e.getX(z+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ze(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let i=new D,r=new D,a=new D,o=new D,l=new D,c=new D,h=new D,u=new D;if(e)for(let d=0,f=e.count;d<f;d+=3){let m=e.getX(d+0),x=e.getX(d+1),p=e.getX(d+2);i.fromBufferAttribute(t,m),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,p),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,p),o.add(h),l.add(h),c.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)i.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Gt.fromBufferAttribute(e,t),Gt.normalize(),e.setXYZ(t,Gt.x,Gt.y,Gt.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,m=0;for(let x=0,p=l.length;x<p;x++){o.isInterleavedBufferAttribute?f=l[x]*o.data.stride+o.offset:f=l[x]*h;for(let g=0;g<h;g++)d[m++]=c[f++]}return new Ze(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=e(d,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(i[l]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let i=e.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Od=new Le,vs=new yr,eo=new Sn,Bd=new D,to=new D,no=new D,io=new D,rc=new D,so=new D,zd=new D,ro=new D,Ae=class extends Rt{constructor(e=new ht,t=new yt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let o=this.morphTargetInfluences;if(r&&o){so.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(rc.fromBufferAttribute(u,e),a?so.addScaledVector(rc,h):so.addScaledVector(rc.sub(t),h))}t.add(so)}return t}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),eo.copy(n.boundingSphere),eo.applyMatrix4(r),vs.copy(e.ray).recast(e.near),!(eo.containsPoint(vs.origin)===!1&&(vs.intersectSphere(eo,Bd)===null||vs.origin.distanceToSquared(Bd)>(e.far-e.near)**2))&&(Od.copy(r).invert(),vs.copy(e.ray).applyMatrix4(Od),!(n.boundingBox!==null&&vs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,vs)))}_computeIntersections(e,t,n){let i,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,x=d.length;m<x;m++){let p=d[m],g=a[p.materialIndex],y=Math.max(p.start,f.start),b=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let v=y,C=b;v<C;v+=3){let R=o.getX(v),w=o.getX(v+1),T=o.getX(v+2);i=ao(this,g,e,n,c,h,u,R,w,T),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=p.materialIndex,t.push(i))}}else{let m=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let p=m,g=x;p<g;p+=3){let y=o.getX(p),b=o.getX(p+1),v=o.getX(p+2);i=ao(this,a,e,n,c,h,u,y,b,v),i&&(i.faceIndex=Math.floor(p/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,x=d.length;m<x;m++){let p=d[m],g=a[p.materialIndex],y=Math.max(p.start,f.start),b=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let v=y,C=b;v<C;v+=3){let R=v,w=v+1,T=v+2;i=ao(this,g,e,n,c,h,u,R,w,T),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=p.materialIndex,t.push(i))}}else{let m=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let p=m,g=x;p<g;p+=3){let y=p,b=p+1,v=p+2;i=ao(this,a,e,n,c,h,u,y,b,v),i&&(i.faceIndex=Math.floor(p/3),t.push(i))}}}};function Am(s,e,t,n,i,r,a,o){let l;if(e.side===Bt?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,e.side===Rn,o),l===null)return null;ro.copy(o),ro.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(ro);return c<t.near||c>t.far?null:{distance:c,point:ro.clone(),object:s}}function ao(s,e,t,n,i,r,a,o,l,c){s.getVertexPosition(o,to),s.getVertexPosition(l,no),s.getVertexPosition(c,io);let h=Am(s,e,t,n,to,no,io,zd);if(h){let u=new D;ws.getBarycoord(zd,to,no,io,u),i&&(h.uv=ws.getInterpolatedAttribute(i,o,l,c,u,new Se)),r&&(h.uv1=ws.getInterpolatedAttribute(r,o,l,c,u,new Se)),a&&(h.normal=ws.getInterpolatedAttribute(a,o,l,c,u,new D),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new D,materialIndex:0};ws.getNormal(to,no,io,d.normal),h.face=d,h.barycoord=u}return h}var Yt=class s extends ht{constructor(e=1,t=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;m("z","y","x",-1,-1,n,t,e,a,r,0),m("z","y","x",1,-1,n,t,-e,a,r,1),m("x","z","y",1,1,e,n,t,i,a,2),m("x","z","y",1,-1,e,n,-t,i,a,3),m("x","y","z",1,-1,e,t,n,i,r,4),m("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new at(c,3)),this.setAttribute("normal",new at(h,3)),this.setAttribute("uv",new at(u,2));function m(x,p,g,y,b,v,C,R,w,T,M){let _=v/w,P=C/T,V=v/2,z=C/2,L=R/2,$=w+1,E=T+1,q=0,F=0,Z=new D;for(let H=0;H<E;H++){let U=H*P-z;for(let ie=0;ie<$;ie++){let I=ie*_-V;Z[x]=I*y,Z[p]=U*b,Z[g]=L,c.push(Z.x,Z.y,Z.z),Z[x]=0,Z[p]=0,Z[g]=R>0?1:-1,h.push(Z.x,Z.y,Z.z),u.push(ie/w),u.push(1-H/T),q+=1}}for(let H=0;H<T;H++)for(let U=0;U<w;U++){let ie=d+U+$*H,I=d+U+$*(H+1),N=d+(U+1)+$*(H+1),B=d+(U+1)+$*H;l.push(ie,I,B),l.push(I,N,B),F+=6}o.addGroup(f,F,M),f+=F,d+=q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function _r(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function ln(s){let e={};for(let t=0;t<s.length;t++){let n=_r(s[t]);for(let i in n)e[i]=n[i]}return e}function Rm(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function jf(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:et.workingColorSpace}var Jo={clone:_r,merge:ln},Cm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Im=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,wt=class extends un{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Cm,this.fragmentShader=Im,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=_r(e.uniforms),this.uniformsGroups=Rm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Io=class extends Rt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Le,this.projectionMatrix=new Le,this.projectionMatrixInverse=new Le,this.coordinateSystem=Ti}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},$i=new D,Hd=new Se,Vd=new Se,Et=class extends Io{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=vr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(oa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return vr*2*Math.atan(Math.tan(oa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){$i.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set($i.x,$i.y).multiplyScalar(-e/$i.z),$i.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set($i.x,$i.y).multiplyScalar(-e/$i.z)}getViewSize(e,t){return this.getViewBounds(e,Hd,Vd),t.subVectors(Vd,Hd)}setViewOffset(e,t,n,i,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(oa*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,t-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},nr=-90,ir=1,sh=class extends Rt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Et(nr,ir,e,t);i.layers=this.layers,this.add(i);let r=new Et(nr,ir,e,t);r.layers=this.layers,this.add(r);let a=new Et(nr,ir,e,t);a.layers=this.layers,this.add(a);let o=new Et(nr,ir,e,t);o.layers=this.layers,this.add(o);let l=new Et(nr,ir,e,t);l.layers=this.layers,this.add(l);let c=new Et(nr,ir,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Ti)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===wo)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,a),e.setRenderTarget(n,2,i),e.render(t,o),e.setRenderTarget(n,3,i),e.render(t,l),e.setRenderTarget(n,4,i),e.render(t,c),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Po=class extends Xt{constructor(e,t,n,i,r,a,o,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:dr,super(e,t,n,i,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},rh=class extends St{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Po(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Tt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Yt(5,5,5),r=new wt({name:"CubemapFromEquirect",uniforms:_r(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Bt,blending:ji});r.uniforms.tEquirect.value=t;let a=new Ae(i,r),o=t.minFilter;return t.minFilter===cn&&(t.minFilter=Tt),new sh(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,i){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(r)}},ac=new D,Pm=new D,Lm=new je,zn=class{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=ac.subVectors(n,t).cross(Pm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(ac),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Lm.getNormalMatrix(e),i=this.coplanarPoint(ac).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ys=new Sn,oo=new D,pa=class{constructor(e=new zn,t=new zn,n=new zn,i=new zn,r=new zn,a=new zn){this.planes=[e,t,n,i,r,a]}set(e,t,n,i,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ti){let n=this.planes,i=e.elements,r=i[0],a=i[1],o=i[2],l=i[3],c=i[4],h=i[5],u=i[6],d=i[7],f=i[8],m=i[9],x=i[10],p=i[11],g=i[12],y=i[13],b=i[14],v=i[15];if(n[0].setComponents(l-r,d-c,p-f,v-g).normalize(),n[1].setComponents(l+r,d+c,p+f,v+g).normalize(),n[2].setComponents(l+a,d+h,p+m,v+y).normalize(),n[3].setComponents(l-a,d-h,p-m,v-y).normalize(),n[4].setComponents(l-o,d-u,p-x,v-b).normalize(),t===Ti)n[5].setComponents(l+o,d+u,p+x,v+b).normalize();else if(t===wo)n[5].setComponents(o,u,x,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ys.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ys.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ys)}intersectsSprite(e){return ys.center.set(0,0,0),ys.radius=.7071067811865476,ys.applyMatrix4(e.matrixWorld),this.intersectsSphere(ys)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(oo.x=i.normal.x>0?e.max.x:e.min.x,oo.y=i.normal.y>0?e.max.y:e.min.y,oo.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(oo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Zf(){let s=null,e=!1,t=null,n=null;function i(r,a){t(r,a),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function km(s){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,u=c.byteLength,d=s.createBuffer();s.bindBuffer(l,d),s.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=s.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=s.SHORT;else if(c instanceof Uint32Array)f=s.UNSIGNED_INT;else if(c instanceof Int32Array)f=s.INT;else if(c instanceof Int8Array)f=s.BYTE;else if(c instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){let h=l.array,u=l.updateRanges;if(s.bindBuffer(c,o),u.length===0)s.bufferSubData(c,0,h);else{u.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<u.length;f++){let m=u[d],x=u[f];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,m=u.length;f<m;f++){let x=u[f];s.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(s.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:i,remove:r,update:a}}var gn=class s extends ht{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,u=e/o,d=t/l,f=[],m=[],x=[],p=[];for(let g=0;g<h;g++){let y=g*d-a;for(let b=0;b<c;b++){let v=b*u-r;m.push(v,-y,0),x.push(0,0,1),p.push(b/o),p.push(1-g/l)}}for(let g=0;g<l;g++)for(let y=0;y<o;y++){let b=y+c*g,v=y+c*(g+1),C=y+1+c*(g+1),R=y+1+c*g;f.push(b,v,R),f.push(v,C,R)}this.setIndex(f),this.setAttribute("position",new at(m,3)),this.setAttribute("normal",new at(x,3)),this.setAttribute("uv",new at(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}},Dm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Nm=`#ifdef USE_ALPHAHASH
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
#endif`,Um=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Fm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Om=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Bm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,zm=`#ifdef USE_AOMAP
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
#endif`,Hm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Vm=`#ifdef USE_BATCHING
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
#endif`,Gm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Wm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Xm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,$m=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,qm=`#ifdef USE_IRIDESCENCE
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
#endif`,Ym=`#ifdef USE_BUMPMAP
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
#endif`,jm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Zm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Km=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Jm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Qm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,eg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,tg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,ng=`#if defined( USE_COLOR_ALPHA )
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
#endif`,ig=`#define PI 3.141592653589793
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
} // validated`,sg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,rg=`vec3 transformedNormal = objectNormal;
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
#endif`,ag=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,og=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,lg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,cg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,hg="gl_FragColor = linearToOutputTexel( gl_FragColor );",ug=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,dg=`#ifdef USE_ENVMAP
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
#endif`,fg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,pg=`#ifdef USE_ENVMAP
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
#endif`,mg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,gg=`#ifdef USE_ENVMAP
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
#endif`,xg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,vg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,yg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,_g=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,bg=`#ifdef USE_GRADIENTMAP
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
}`,Mg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Sg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,wg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Tg=`uniform bool receiveShadow;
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
#endif`,Eg=`#ifdef USE_ENVMAP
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
#endif`,Ag=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Rg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Cg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ig=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Pg=`PhysicalMaterial material;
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
#endif`,Lg=`struct PhysicalMaterial {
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
}`,kg=`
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
#endif`,Dg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ng=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ug=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Fg=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Og=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Bg=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,zg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Hg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Vg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Gg=`#if defined( USE_POINTS_UV )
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
#endif`,Wg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Xg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,$g=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,qg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Yg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jg=`#ifdef USE_MORPHTARGETS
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
#endif`,Zg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Kg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Jg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Qg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,e1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,t1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,n1=`#ifdef USE_NORMALMAP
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
#endif`,i1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,s1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,r1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,a1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,o1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,l1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,c1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,h1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,u1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,d1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,f1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,p1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,m1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,g1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,x1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,v1=`float getShadowMask() {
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
}`,y1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,_1=`#ifdef USE_SKINNING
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
#endif`,b1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,M1=`#ifdef USE_SKINNING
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
#endif`,S1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,w1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,T1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,E1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,A1=`#ifdef USE_TRANSMISSION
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
#endif`,R1=`#ifdef USE_TRANSMISSION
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
#endif`,C1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,I1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,P1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,L1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,k1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,D1=`uniform sampler2D t2D;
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
}`,N1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,U1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,F1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,O1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,B1=`#include <common>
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
}`,z1=`#if DEPTH_PACKING == 3200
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
}`,H1=`#define DISTANCE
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
}`,V1=`#define DISTANCE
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
}`,G1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,W1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,X1=`uniform float scale;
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
}`,$1=`uniform vec3 diffuse;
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
}`,q1=`#include <common>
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
}`,Y1=`uniform vec3 diffuse;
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
}`,j1=`#define LAMBERT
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
}`,Z1=`#define LAMBERT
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
}`,K1=`#define MATCAP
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
}`,J1=`#define MATCAP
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
}`,Q1=`#define NORMAL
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
}`,ex=`#define NORMAL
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
}`,tx=`#define PHONG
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
}`,nx=`#define PHONG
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
}`,ix=`#define STANDARD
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
}`,sx=`#define STANDARD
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
}`,rx=`#define TOON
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
}`,ax=`#define TOON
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
}`,ox=`uniform float size;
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
}`,lx=`uniform vec3 diffuse;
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
}`,cx=`#include <common>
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
}`,hx=`uniform vec3 color;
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
}`,ux=`uniform float rotation;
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
}`,dx=`uniform vec3 diffuse;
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
}`,$e={alphahash_fragment:Dm,alphahash_pars_fragment:Nm,alphamap_fragment:Um,alphamap_pars_fragment:Fm,alphatest_fragment:Om,alphatest_pars_fragment:Bm,aomap_fragment:zm,aomap_pars_fragment:Hm,batching_pars_vertex:Vm,batching_vertex:Gm,begin_vertex:Wm,beginnormal_vertex:Xm,bsdfs:$m,iridescence_fragment:qm,bumpmap_pars_fragment:Ym,clipping_planes_fragment:jm,clipping_planes_pars_fragment:Zm,clipping_planes_pars_vertex:Km,clipping_planes_vertex:Jm,color_fragment:Qm,color_pars_fragment:eg,color_pars_vertex:tg,color_vertex:ng,common:ig,cube_uv_reflection_fragment:sg,defaultnormal_vertex:rg,displacementmap_pars_vertex:ag,displacementmap_vertex:og,emissivemap_fragment:lg,emissivemap_pars_fragment:cg,colorspace_fragment:hg,colorspace_pars_fragment:ug,envmap_fragment:dg,envmap_common_pars_fragment:fg,envmap_pars_fragment:pg,envmap_pars_vertex:mg,envmap_physical_pars_fragment:Eg,envmap_vertex:gg,fog_vertex:xg,fog_pars_vertex:vg,fog_fragment:yg,fog_pars_fragment:_g,gradientmap_pars_fragment:bg,lightmap_pars_fragment:Mg,lights_lambert_fragment:Sg,lights_lambert_pars_fragment:wg,lights_pars_begin:Tg,lights_toon_fragment:Ag,lights_toon_pars_fragment:Rg,lights_phong_fragment:Cg,lights_phong_pars_fragment:Ig,lights_physical_fragment:Pg,lights_physical_pars_fragment:Lg,lights_fragment_begin:kg,lights_fragment_maps:Dg,lights_fragment_end:Ng,logdepthbuf_fragment:Ug,logdepthbuf_pars_fragment:Fg,logdepthbuf_pars_vertex:Og,logdepthbuf_vertex:Bg,map_fragment:zg,map_pars_fragment:Hg,map_particle_fragment:Vg,map_particle_pars_fragment:Gg,metalnessmap_fragment:Wg,metalnessmap_pars_fragment:Xg,morphinstance_vertex:$g,morphcolor_vertex:qg,morphnormal_vertex:Yg,morphtarget_pars_vertex:jg,morphtarget_vertex:Zg,normal_fragment_begin:Kg,normal_fragment_maps:Jg,normal_pars_fragment:Qg,normal_pars_vertex:e1,normal_vertex:t1,normalmap_pars_fragment:n1,clearcoat_normal_fragment_begin:i1,clearcoat_normal_fragment_maps:s1,clearcoat_pars_fragment:r1,iridescence_pars_fragment:a1,opaque_fragment:o1,packing:l1,premultiplied_alpha_fragment:c1,project_vertex:h1,dithering_fragment:u1,dithering_pars_fragment:d1,roughnessmap_fragment:f1,roughnessmap_pars_fragment:p1,shadowmap_pars_fragment:m1,shadowmap_pars_vertex:g1,shadowmap_vertex:x1,shadowmask_pars_fragment:v1,skinbase_vertex:y1,skinning_pars_vertex:_1,skinning_vertex:b1,skinnormal_vertex:M1,specularmap_fragment:S1,specularmap_pars_fragment:w1,tonemapping_fragment:T1,tonemapping_pars_fragment:E1,transmission_fragment:A1,transmission_pars_fragment:R1,uv_pars_fragment:C1,uv_pars_vertex:I1,uv_vertex:P1,worldpos_vertex:L1,background_vert:k1,background_frag:D1,backgroundCube_vert:N1,backgroundCube_frag:U1,cube_vert:F1,cube_frag:O1,depth_vert:B1,depth_frag:z1,distanceRGBA_vert:H1,distanceRGBA_frag:V1,equirect_vert:G1,equirect_frag:W1,linedashed_vert:X1,linedashed_frag:$1,meshbasic_vert:q1,meshbasic_frag:Y1,meshlambert_vert:j1,meshlambert_frag:Z1,meshmatcap_vert:K1,meshmatcap_frag:J1,meshnormal_vert:Q1,meshnormal_frag:ex,meshphong_vert:tx,meshphong_frag:nx,meshphysical_vert:ix,meshphysical_frag:sx,meshtoon_vert:rx,meshtoon_frag:ax,points_vert:ox,points_frag:lx,shadow_vert:cx,shadow_frag:hx,sprite_vert:ux,sprite_frag:dx},me={common:{diffuse:{value:new fe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new je}},envmap:{envMap:{value:null},envMapRotation:{value:new je},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new je},normalScale:{value:new Se(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new fe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new fe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0},uvTransform:{value:new je}},sprite:{diffuse:{value:new fe(16777215)},opacity:{value:1},center:{value:new Se(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}}},Kn={basic:{uniforms:ln([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.fog]),vertexShader:$e.meshbasic_vert,fragmentShader:$e.meshbasic_frag},lambert:{uniforms:ln([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new fe(0)}}]),vertexShader:$e.meshlambert_vert,fragmentShader:$e.meshlambert_frag},phong:{uniforms:ln([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new fe(0)},specular:{value:new fe(1118481)},shininess:{value:30}}]),vertexShader:$e.meshphong_vert,fragmentShader:$e.meshphong_frag},standard:{uniforms:ln([me.common,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.roughnessmap,me.metalnessmap,me.fog,me.lights,{emissive:{value:new fe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag},toon:{uniforms:ln([me.common,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.gradientmap,me.fog,me.lights,{emissive:{value:new fe(0)}}]),vertexShader:$e.meshtoon_vert,fragmentShader:$e.meshtoon_frag},matcap:{uniforms:ln([me.common,me.bumpmap,me.normalmap,me.displacementmap,me.fog,{matcap:{value:null}}]),vertexShader:$e.meshmatcap_vert,fragmentShader:$e.meshmatcap_frag},points:{uniforms:ln([me.points,me.fog]),vertexShader:$e.points_vert,fragmentShader:$e.points_frag},dashed:{uniforms:ln([me.common,me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$e.linedashed_vert,fragmentShader:$e.linedashed_frag},depth:{uniforms:ln([me.common,me.displacementmap]),vertexShader:$e.depth_vert,fragmentShader:$e.depth_frag},normal:{uniforms:ln([me.common,me.bumpmap,me.normalmap,me.displacementmap,{opacity:{value:1}}]),vertexShader:$e.meshnormal_vert,fragmentShader:$e.meshnormal_frag},sprite:{uniforms:ln([me.sprite,me.fog]),vertexShader:$e.sprite_vert,fragmentShader:$e.sprite_frag},background:{uniforms:{uvTransform:{value:new je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$e.background_vert,fragmentShader:$e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new je}},vertexShader:$e.backgroundCube_vert,fragmentShader:$e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$e.cube_vert,fragmentShader:$e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$e.equirect_vert,fragmentShader:$e.equirect_frag},distanceRGBA:{uniforms:ln([me.common,me.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$e.distanceRGBA_vert,fragmentShader:$e.distanceRGBA_frag},shadow:{uniforms:ln([me.lights,me.fog,{color:{value:new fe(0)},opacity:{value:1}}]),vertexShader:$e.shadow_vert,fragmentShader:$e.shadow_frag}};Kn.physical={uniforms:ln([Kn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new je},clearcoatNormalScale:{value:new Se(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new je},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new je},sheen:{value:0},sheenColor:{value:new fe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new je},transmissionSamplerSize:{value:new Se},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new je},attenuationDistance:{value:0},attenuationColor:{value:new fe(0)},specularColor:{value:new fe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new je},anisotropyVector:{value:new Se},anisotropyMap:{value:null},anisotropyMapTransform:{value:new je}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag};var lo={r:0,b:0,g:0},_s=new mn,fx=new Le;function px(s,e,t,n,i,r,a){let o=new fe(0),l=r===!0?0:1,c,h,u=null,d=0,f=null;function m(y){let b=y.isScene===!0?y.background:null;return b&&b.isTexture&&(b=(y.backgroundBlurriness>0?t:e).get(b)),b}function x(y){let b=!1,v=m(y);v===null?g(o,l):v&&v.isColor&&(g(v,1),b=!0);let C=s.xr.getEnvironmentBlendMode();C==="additive"?n.buffers.color.setClear(0,0,0,1,a):C==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(s.autoClear||b)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function p(y,b){let v=m(b);v&&(v.isCubeTexture||v.mapping===Yo)?(h===void 0&&(h=new Ae(new Yt(1,1,1),new wt({name:"BackgroundCubeMaterial",uniforms:_r(Kn.backgroundCube.uniforms),vertexShader:Kn.backgroundCube.vertexShader,fragmentShader:Kn.backgroundCube.fragmentShader,side:Bt,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(C,R,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),_s.copy(b.backgroundRotation),_s.x*=-1,_s.y*=-1,_s.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(_s.y*=-1,_s.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(fx.makeRotationFromEuler(_s)),h.material.toneMapped=et.getTransfer(v.colorSpace)!==pt,(u!==v||d!==v.version||f!==s.toneMapping)&&(h.material.needsUpdate=!0,u=v,d=v.version,f=s.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new Ae(new gn(2,2),new wt({name:"BackgroundMaterial",uniforms:_r(Kn.background.uniforms),vertexShader:Kn.background.vertexShader,fragmentShader:Kn.background.fragmentShader,side:Rn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=et.getTransfer(v.colorSpace)!==pt,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||d!==v.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,u=v,d=v.version,f=s.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function g(y,b){y.getRGB(lo,jf(s)),n.buffers.color.setClear(lo.r,lo.g,lo.b,b,a)}return{getClearColor:function(){return o},setClearColor:function(y,b=1){o.set(y),l=b,g(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,g(o,l)},render:x,addToRenderList:p}}function mx(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null),r=i,a=!1;function o(_,P,V,z,L){let $=!1,E=u(z,V,P);r!==E&&(r=E,c(r.object)),$=f(_,z,V,L),$&&m(_,z,V,L),L!==null&&e.update(L,s.ELEMENT_ARRAY_BUFFER),($||a)&&(a=!1,v(_,P,V,z),L!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(L).buffer))}function l(){return s.createVertexArray()}function c(_){return s.bindVertexArray(_)}function h(_){return s.deleteVertexArray(_)}function u(_,P,V){let z=V.wireframe===!0,L=n[_.id];L===void 0&&(L={},n[_.id]=L);let $=L[P.id];$===void 0&&($={},L[P.id]=$);let E=$[z];return E===void 0&&(E=d(l()),$[z]=E),E}function d(_){let P=[],V=[],z=[];for(let L=0;L<t;L++)P[L]=0,V[L]=0,z[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:V,attributeDivisors:z,object:_,attributes:{},index:null}}function f(_,P,V,z){let L=r.attributes,$=P.attributes,E=0,q=V.getAttributes();for(let F in q)if(q[F].location>=0){let H=L[F],U=$[F];if(U===void 0&&(F==="instanceMatrix"&&_.instanceMatrix&&(U=_.instanceMatrix),F==="instanceColor"&&_.instanceColor&&(U=_.instanceColor)),H===void 0||H.attribute!==U||U&&H.data!==U.data)return!0;E++}return r.attributesNum!==E||r.index!==z}function m(_,P,V,z){let L={},$=P.attributes,E=0,q=V.getAttributes();for(let F in q)if(q[F].location>=0){let H=$[F];H===void 0&&(F==="instanceMatrix"&&_.instanceMatrix&&(H=_.instanceMatrix),F==="instanceColor"&&_.instanceColor&&(H=_.instanceColor));let U={};U.attribute=H,H&&H.data&&(U.data=H.data),L[F]=U,E++}r.attributes=L,r.attributesNum=E,r.index=z}function x(){let _=r.newAttributes;for(let P=0,V=_.length;P<V;P++)_[P]=0}function p(_){g(_,0)}function g(_,P){let V=r.newAttributes,z=r.enabledAttributes,L=r.attributeDivisors;V[_]=1,z[_]===0&&(s.enableVertexAttribArray(_),z[_]=1),L[_]!==P&&(s.vertexAttribDivisor(_,P),L[_]=P)}function y(){let _=r.newAttributes,P=r.enabledAttributes;for(let V=0,z=P.length;V<z;V++)P[V]!==_[V]&&(s.disableVertexAttribArray(V),P[V]=0)}function b(_,P,V,z,L,$,E){E===!0?s.vertexAttribIPointer(_,P,V,L,$):s.vertexAttribPointer(_,P,V,z,L,$)}function v(_,P,V,z){x();let L=z.attributes,$=V.getAttributes(),E=P.defaultAttributeValues;for(let q in $){let F=$[q];if(F.location>=0){let Z=L[q];if(Z===void 0&&(q==="instanceMatrix"&&_.instanceMatrix&&(Z=_.instanceMatrix),q==="instanceColor"&&_.instanceColor&&(Z=_.instanceColor)),Z!==void 0){let H=Z.normalized,U=Z.itemSize,ie=e.get(Z);if(ie===void 0)continue;let I=ie.buffer,N=ie.type,B=ie.bytesPerElement,Y=N===s.INT||N===s.UNSIGNED_INT||Z.gpuType===Dh;if(Z.isInterleavedBufferAttribute){let j=Z.data,ee=j.stride,ne=Z.offset;if(j.isInstancedInterleavedBuffer){for(let se=0;se<F.locationSize;se++)g(F.location+se,j.meshPerAttribute);_.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let se=0;se<F.locationSize;se++)p(F.location+se);s.bindBuffer(s.ARRAY_BUFFER,I);for(let se=0;se<F.locationSize;se++)b(F.location+se,U/F.locationSize,N,H,ee*B,(ne+U/F.locationSize*se)*B,Y)}else{if(Z.isInstancedBufferAttribute){for(let j=0;j<F.locationSize;j++)g(F.location+j,Z.meshPerAttribute);_.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let j=0;j<F.locationSize;j++)p(F.location+j);s.bindBuffer(s.ARRAY_BUFFER,I);for(let j=0;j<F.locationSize;j++)b(F.location+j,U/F.locationSize,N,H,U*B,U/F.locationSize*j*B,Y)}}else if(E!==void 0){let H=E[q];if(H!==void 0)switch(H.length){case 2:s.vertexAttrib2fv(F.location,H);break;case 3:s.vertexAttrib3fv(F.location,H);break;case 4:s.vertexAttrib4fv(F.location,H);break;default:s.vertexAttrib1fv(F.location,H)}}}}y()}function C(){T();for(let _ in n){let P=n[_];for(let V in P){let z=P[V];for(let L in z)h(z[L].object),delete z[L];delete P[V]}delete n[_]}}function R(_){if(n[_.id]===void 0)return;let P=n[_.id];for(let V in P){let z=P[V];for(let L in z)h(z[L].object),delete z[L];delete P[V]}delete n[_.id]}function w(_){for(let P in n){let V=n[P];if(V[_.id]===void 0)continue;let z=V[_.id];for(let L in z)h(z[L].object),delete z[L];delete V[_.id]}}function T(){M(),a=!0,r!==i&&(r=i,c(r.object))}function M(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:T,resetDefaultState:M,dispose:C,releaseStatesOfGeometry:R,releaseStatesOfProgram:w,initAttributes:x,enableAttribute:p,disableUnusedAttributes:y}}function gx(s,e,t){let n;function i(c){n=c}function r(c,h){s.drawArrays(n,c,h),t.update(h,n,1)}function a(c,h,u){u!==0&&(s.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function o(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let m=0;m<u;m++)f+=h[m];t.update(f,n,1)}function l(c,h,u,d){if(u===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<c.length;m++)a(c[m],h[m],d[m]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let m=0;for(let x=0;x<u;x++)m+=h[x]*d[x];t.update(m,n,1)}}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function xx(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let w=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(w){return!(w!==nn&&n.convert(w)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(w){let T=w===$t&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(w!==Wn&&n.convert(w)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==Vn&&!T)}function l(w){if(w==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),p=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),y=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),b=s.getParameter(s.MAX_VARYING_VECTORS),v=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),C=m>0,R=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:y,maxVaryings:b,maxFragmentUniforms:v,vertexTextures:C,maxSamples:R}}function vx(s){let e=this,t=null,n=0,i=!1,r=!1,a=new zn,o=new je,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let m=u.clippingPlanes,x=u.clipIntersection,p=u.clipShadows,g=s.get(u);if(!i||m===null||m.length===0||r&&!p)r?h(null):c();else{let y=r?0:n,b=y*4,v=g.clippingState||null;l.value=v,v=h(m,d,b,f);for(let C=0;C!==b;++C)v[C]=t[C];g.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,m){let x=u!==null?u.length:0,p=null;if(x!==0){if(p=l.value,m!==!0||p===null){let g=f+x*4,y=d.matrixWorldInverse;o.getNormalMatrix(y),(p===null||p.length<g)&&(p=new Float32Array(g));for(let b=0,v=f;b!==x;++b,v+=4)a.copy(u[b]).applyMatrix4(y,o),a.normal.toArray(p,v),p[v+3]=a.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,p}}function yx(s){let e=new WeakMap;function t(a,o){return o===Ac?a.mapping=dr:o===Rc&&(a.mapping=fr),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Ac||o===Rc)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new rh(l.height);return c.fromEquirectangularTexture(s,a),e.set(a,c),a.addEventListener("dispose",i),t(c.texture,a.mapping)}else return null}}return a}function i(a){let o=a.target;o.removeEventListener("dispose",i);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Qn=class extends Io{constructor(e=-1,t=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,a=n+e,o=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},or=4,Gd=[.125,.215,.35,.446,.526,.582],Ts=20,oc=new Qn,Wd=new fe,lc=null,cc=0,hc=0,uc=!1,Ms=(1+Math.sqrt(5))/2,sr=1/Ms,Xd=[new D(-Ms,sr,0),new D(Ms,sr,0),new D(-sr,0,Ms),new D(sr,0,Ms),new D(0,Ms,-sr),new D(0,Ms,sr),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],Qi=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){lc=this._renderer.getRenderTarget(),cc=this._renderer.getActiveCubeFace(),hc=this._renderer.getActiveMipmapLevel(),uc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,i,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Yd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=qd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(lc,cc,hc),this._renderer.xr.enabled=uc,e.scissorTest=!1,co(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===dr||e.mapping===fr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),lc=this._renderer.getRenderTarget(),cc=this._renderer.getActiveCubeFace(),hc=this._renderer.getActiveMipmapLevel(),uc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Tt,minFilter:Tt,generateMipmaps:!1,type:$t,format:nn,colorSpace:rn,depthBuffer:!1},i=$d(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=$d(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=_x(r)),this._blurMaterial=bx(r,e,t)}return i}_compileMaterial(e){let t=new Ae(this._lodPlanes[0],e);this._renderer.compile(t,oc)}_sceneToCubeUV(e,t,n,i){let o=new Et(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Wd),h.toneMapping=Ki,h.autoClear=!1;let f=new yt({name:"PMREM.Background",side:Bt,depthWrite:!1,depthTest:!1}),m=new Ae(new Yt,f),x=!1,p=e.background;p?p.isColor&&(f.color.copy(p),e.background=null,x=!0):(f.color.copy(Wd),x=!0);for(let g=0;g<6;g++){let y=g%3;y===0?(o.up.set(0,l[g],0),o.lookAt(c[g],0,0)):y===1?(o.up.set(0,0,l[g]),o.lookAt(0,c[g],0)):(o.up.set(0,l[g],0),o.lookAt(0,0,c[g]));let b=this._cubeSize;co(i,y*b,g>2?b:0,b,b),h.setRenderTarget(i),x&&h.render(m,o),h.render(e,o)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=d,h.autoClear=u,e.background=p}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===dr||e.mapping===fr;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Yd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=qd());let r=i?this._cubemapMaterial:this._equirectMaterial,a=new Ae(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;co(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,oc)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let r=1;r<i;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Xd[(i-r-1)%Xd.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,i,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,i,"latitudinal",r),this._halfBlur(a,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Ae(this._lodPlanes[i],c),d=c.uniforms,f=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Ts-1),x=r/m,p=isFinite(r)?1+Math.floor(h*x):Ts;p>Ts&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Ts}`);let g=[],y=0;for(let w=0;w<Ts;++w){let T=w/x,M=Math.exp(-T*T/2);g.push(M),w===0?y+=M:w<p&&(y+=2*M)}for(let w=0;w<g.length;w++)g[w]=g[w]/y;d.envMap.value=e.texture,d.samples.value=p,d.weights.value=g,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:b}=this;d.dTheta.value=m,d.mipInt.value=b-n;let v=this._sizeLods[i],C=3*v*(i>b-or?i-b+or:0),R=4*(this._cubeSize-v);co(t,C,R,3*v,2*v),l.setRenderTarget(t),l.render(u,oc)}};function _x(s){let e=[],t=[],n=[],i=s,r=s-or+1+Gd.length;for(let a=0;a<r;a++){let o=Math.pow(2,i);t.push(o);let l=1/o;a>s-or?l=Gd[a-s+or-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,m=6,x=3,p=2,g=1,y=new Float32Array(x*m*f),b=new Float32Array(p*m*f),v=new Float32Array(g*m*f);for(let R=0;R<f;R++){let w=R%3*2/3-1,T=R>2?0:-1,M=[w,T,0,w+2/3,T,0,w+2/3,T+1,0,w,T,0,w+2/3,T+1,0,w,T+1,0];y.set(M,x*m*R),b.set(d,p*m*R);let _=[R,R,R,R,R,R];v.set(_,g*m*R)}let C=new ht;C.setAttribute("position",new Ze(y,x)),C.setAttribute("uv",new Ze(b,p)),C.setAttribute("faceIndex",new Ze(v,g)),e.push(C),i>or&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function $d(s,e,t){let n=new St(s,e,t);return n.texture.mapping=Yo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function co(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function bx(s,e,t){let n=new Float32Array(Ts),i=new D(0,1,0);return new wt({name:"SphericalGaussianBlur",defines:{n:Ts,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Hh(),fragmentShader:`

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
		`,blending:ji,depthTest:!1,depthWrite:!1})}function qd(){return new wt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Hh(),fragmentShader:`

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
		`,blending:ji,depthTest:!1,depthWrite:!1})}function Yd(){return new wt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Hh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ji,depthTest:!1,depthWrite:!1})}function Hh(){return`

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
	`}function Mx(s){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===Ac||l===Rc,h=l===dr||l===fr;if(c||h){let u=e.get(o),d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return t===null&&(t=new Qi(s)),u=c?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{let f=o.image;return c&&f&&f.height>0||h&&f&&i(f)?(t===null&&(t=new Qi(s)),u=c?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function i(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function Sx(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&sa("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function wx(s,e,t,n){let i={},r=new WeakMap;function a(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let m in d.attributes)e.remove(d.attributes[m]);for(let m in d.morphAttributes){let x=d.morphAttributes[m];for(let p=0,g=x.length;p<g;p++)e.remove(x[p])}d.removeEventListener("dispose",a),delete i[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(u,d){return i[d.id]===!0||(d.addEventListener("dispose",a),i[d.id]=!0,t.memory.geometries++),d}function l(u){let d=u.attributes;for(let m in d)e.update(d[m],s.ARRAY_BUFFER);let f=u.morphAttributes;for(let m in f){let x=f[m];for(let p=0,g=x.length;p<g;p++)e.update(x[p],s.ARRAY_BUFFER)}}function c(u){let d=[],f=u.index,m=u.attributes.position,x=0;if(f!==null){let y=f.array;x=f.version;for(let b=0,v=y.length;b<v;b+=3){let C=y[b+0],R=y[b+1],w=y[b+2];d.push(C,R,R,w,w,C)}}else if(m!==void 0){let y=m.array;x=m.version;for(let b=0,v=y.length/3-1;b<v;b+=3){let C=b+0,R=b+1,w=b+2;d.push(C,R,R,w,w,C)}}else return;let p=new($f(d)?Co:Ro)(d,1);p.version=x;let g=r.get(u);g&&e.remove(g),r.set(u,p)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function Tx(s,e,t){let n;function i(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,f){s.drawElements(n,f,r,d*a),t.update(f,n,1)}function c(d,f,m){m!==0&&(s.drawElementsInstanced(n,f,r,d*a,m),t.update(f,n,m))}function h(d,f,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,m);let p=0;for(let g=0;g<m;g++)p+=f[g];t.update(p,n,1)}function u(d,f,m,x){if(m===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<d.length;g++)c(d[g]/a,f[g],x[g]);else{p.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,x,0,m);let g=0;for(let y=0;y<m;y++)g+=f[y]*x[y];t.update(g,n,1)}}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Ex(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case s.TRIANGLES:t.triangles+=o*(r/3);break;case s.LINES:t.lines+=o*(r/2);break;case s.LINE_STRIP:t.lines+=o*(r-1);break;case s.LINE_LOOP:t.lines+=o*r;break;case s.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function Ax(s,e,t){let n=new WeakMap,i=new Ve;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let M=function(){w.dispose(),n.delete(o),o.removeEventListener("dispose",M)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],b=0;f===!0&&(b=1),m===!0&&(b=2),x===!0&&(b=3);let v=o.attributes.position.count*b,C=1;v>e.maxTextureSize&&(C=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let R=new Float32Array(v*C*4*u),w=new Eo(R,v,C,u);w.type=Vn,w.needsUpdate=!0;let T=b*4;for(let _=0;_<u;_++){let P=p[_],V=g[_],z=y[_],L=v*C*4*_;for(let $=0;$<P.count;$++){let E=$*T;f===!0&&(i.fromBufferAttribute(P,$),R[L+E+0]=i.x,R[L+E+1]=i.y,R[L+E+2]=i.z,R[L+E+3]=0),m===!0&&(i.fromBufferAttribute(V,$),R[L+E+4]=i.x,R[L+E+5]=i.y,R[L+E+6]=i.z,R[L+E+7]=0),x===!0&&(i.fromBufferAttribute(z,$),R[L+E+8]=i.x,R[L+E+9]=i.y,R[L+E+10]=i.z,R[L+E+11]=z.itemSize===4?i.w:1)}}d={count:u,texture:w,size:new Se(v,C)},n.set(o,d),o.addEventListener("dispose",M)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,t);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let m=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",m),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function Rx(s,e,t,n){let i=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=e.get(l,h);if(i.get(u)!==c&&(e.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),i.get(l)!==c&&(t.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;i.get(d)!==c&&(d.update(),i.set(d,c))}return u}function a(){i=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}var br=class extends Xt{constructor(e,t,n,i,r,a,o,l,c,h=lr){if(h!==lr&&h!==mr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===lr&&(n=Es),n===void 0&&h===mr&&(n=pr),super(null,i,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:sn,this.minFilter=l!==void 0?l:sn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Kf=new Xt,jd=new br(1,1),Jf=new Eo,Qf=new fa,e0=new Po,Zd=[],Kd=[],Jd=new Float32Array(16),Qd=new Float32Array(9),ef=new Float32Array(4);function Cr(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=Zd[i];if(r===void 0&&(r=new Float32Array(i),Zd[i]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,s[a].toArray(r,o)}return r}function zt(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Ht(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function Qo(s,e){let t=Kd[e];t===void 0&&(t=new Int32Array(e),Kd[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function Cx(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function Ix(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;s.uniform2fv(this.addr,e),Ht(t,e)}}function Px(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(zt(t,e))return;s.uniform3fv(this.addr,e),Ht(t,e)}}function Lx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;s.uniform4fv(this.addr,e),Ht(t,e)}}function kx(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(zt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Ht(t,e)}else{if(zt(t,n))return;ef.set(n),s.uniformMatrix2fv(this.addr,!1,ef),Ht(t,n)}}function Dx(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(zt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Ht(t,e)}else{if(zt(t,n))return;Qd.set(n),s.uniformMatrix3fv(this.addr,!1,Qd),Ht(t,n)}}function Nx(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(zt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Ht(t,e)}else{if(zt(t,n))return;Jd.set(n),s.uniformMatrix4fv(this.addr,!1,Jd),Ht(t,n)}}function Ux(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function Fx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;s.uniform2iv(this.addr,e),Ht(t,e)}}function Ox(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(zt(t,e))return;s.uniform3iv(this.addr,e),Ht(t,e)}}function Bx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;s.uniform4iv(this.addr,e),Ht(t,e)}}function zx(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function Hx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;s.uniform2uiv(this.addr,e),Ht(t,e)}}function Vx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(zt(t,e))return;s.uniform3uiv(this.addr,e),Ht(t,e)}}function Gx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;s.uniform4uiv(this.addr,e),Ht(t,e)}}function Wx(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(jd.compareFunction=Wf,r=jd):r=Kf,t.setTexture2D(e||r,i)}function Xx(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Qf,i)}function $x(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||e0,i)}function qx(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Jf,i)}function Yx(s){switch(s){case 5126:return Cx;case 35664:return Ix;case 35665:return Px;case 35666:return Lx;case 35674:return kx;case 35675:return Dx;case 35676:return Nx;case 5124:case 35670:return Ux;case 35667:case 35671:return Fx;case 35668:case 35672:return Ox;case 35669:case 35673:return Bx;case 5125:return zx;case 36294:return Hx;case 36295:return Vx;case 36296:return Gx;case 35678:case 36198:case 36298:case 36306:case 35682:return Wx;case 35679:case 36299:case 36307:return Xx;case 35680:case 36300:case 36308:case 36293:return $x;case 36289:case 36303:case 36311:case 36292:return qx}}function jx(s,e){s.uniform1fv(this.addr,e)}function Zx(s,e){let t=Cr(e,this.size,2);s.uniform2fv(this.addr,t)}function Kx(s,e){let t=Cr(e,this.size,3);s.uniform3fv(this.addr,t)}function Jx(s,e){let t=Cr(e,this.size,4);s.uniform4fv(this.addr,t)}function Qx(s,e){let t=Cr(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function ev(s,e){let t=Cr(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function tv(s,e){let t=Cr(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function nv(s,e){s.uniform1iv(this.addr,e)}function iv(s,e){s.uniform2iv(this.addr,e)}function sv(s,e){s.uniform3iv(this.addr,e)}function rv(s,e){s.uniform4iv(this.addr,e)}function av(s,e){s.uniform1uiv(this.addr,e)}function ov(s,e){s.uniform2uiv(this.addr,e)}function lv(s,e){s.uniform3uiv(this.addr,e)}function cv(s,e){s.uniform4uiv(this.addr,e)}function hv(s,e,t){let n=this.cache,i=e.length,r=Qo(t,i);zt(n,r)||(s.uniform1iv(this.addr,r),Ht(n,r));for(let a=0;a!==i;++a)t.setTexture2D(e[a]||Kf,r[a])}function uv(s,e,t){let n=this.cache,i=e.length,r=Qo(t,i);zt(n,r)||(s.uniform1iv(this.addr,r),Ht(n,r));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||Qf,r[a])}function dv(s,e,t){let n=this.cache,i=e.length,r=Qo(t,i);zt(n,r)||(s.uniform1iv(this.addr,r),Ht(n,r));for(let a=0;a!==i;++a)t.setTextureCube(e[a]||e0,r[a])}function fv(s,e,t){let n=this.cache,i=e.length,r=Qo(t,i);zt(n,r)||(s.uniform1iv(this.addr,r),Ht(n,r));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||Jf,r[a])}function pv(s){switch(s){case 5126:return jx;case 35664:return Zx;case 35665:return Kx;case 35666:return Jx;case 35674:return Qx;case 35675:return ev;case 35676:return tv;case 5124:case 35670:return nv;case 35667:case 35671:return iv;case 35668:case 35672:return sv;case 35669:case 35673:return rv;case 5125:return av;case 36294:return ov;case 36295:return lv;case 36296:return cv;case 35678:case 36198:case 36298:case 36306:case 35682:return hv;case 35679:case 36299:case 36307:return uv;case 35680:case 36300:case 36308:case 36293:return dv;case 36289:case 36303:case 36311:case 36292:return fv}}var ah=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Yx(t.type)}},oh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=pv(t.type)}},lh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(e,t[o.id],n)}}},dc=/(\w+)(\])?(\[|\.)?/g;function tf(s,e){s.seq.push(e),s.map[e.id]=e}function mv(s,e,t){let n=s.name,i=n.length;for(dc.lastIndex=0;;){let r=dc.exec(n),a=dc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){tf(t,c===void 0?new ah(o,s,e):new oh(o,s,e));break}else{let u=t.map[o];u===void 0&&(u=new lh(o),tf(t,u)),t=u}}}var hr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=e.getActiveUniform(t,i),a=e.getUniformLocation(t,r.name);mv(r,a,this)}}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let a=e[i];a.id in t&&n.push(a)}return n}};function nf(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var gv=37297,xv=0;function vv(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var sf=new je;function yv(s){et._getMatrix(sf,et.workingColorSpace,s);let e=`mat3( ${sf.elements.map(t=>t.toFixed(4))} )`;switch(et.getTransfer(s)){case Ko:return[e,"LinearTransferOETF"];case pt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function rf(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),i=s.getShaderInfoLog(e).trim();if(n&&i==="")return"";let r=/ERROR: 0:(\d+)/.exec(i);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+i+`

`+vv(s.getShaderSource(e),a)}else return i}function _v(s,e){let t=yv(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function bv(s,e){let t;switch(e){case Cp:t="Linear";break;case Ip:t="Reinhard";break;case Pp:t="Cineon";break;case Lp:t="ACESFilmic";break;case kp:t="AgX";break;case Dp:t="Neutral";break;case Lh:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ho=new D;function Mv(){et.getLuminanceCoefficients(ho);let s=ho.x.toFixed(4),e=ho.y.toFixed(4),t=ho.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Sv(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ra).join(`
`)}function wv(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Tv(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:s.getAttribLocation(e,a),locationSize:o}}return t}function ra(s){return s!==""}function af(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function of(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Ev=/^[ \t]*#include +<([\w\d./]+)>/gm;function ch(s){return s.replace(Ev,Rv)}var Av=new Map;function Rv(s,e){let t=$e[e];if(t===void 0){let n=Av.get(e);if(n!==void 0)t=$e[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return ch(t)}var Cv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function lf(s){return s.replace(Cv,Iv)}function Iv(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function cf(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}function Pv(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Lf?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===Ph?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Mi&&(e="SHADOWMAP_TYPE_VSM"),e}function Lv(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case dr:case fr:e="ENVMAP_TYPE_CUBE";break;case Yo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function kv(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case fr:e="ENVMAP_MODE_REFRACTION";break}return e}function Dv(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case qo:e="ENVMAP_BLENDING_MULTIPLY";break;case Ap:e="ENVMAP_BLENDING_MIX";break;case Rp:e="ENVMAP_BLENDING_ADD";break}return e}function Nv(s){let e=s.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function Uv(s,e,t,n){let i=s.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=Pv(t),c=Lv(t),h=kv(t),u=Dv(t),d=Nv(t),f=Sv(t),m=wv(r),x=i.createProgram(),p,g,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(ra).join(`
`),p.length>0&&(p+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(ra).join(`
`),g.length>0&&(g+=`
`)):(p=[cf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ra).join(`
`),g=[cf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ki?"#define TONE_MAPPING":"",t.toneMapping!==Ki?$e.tonemapping_pars_fragment:"",t.toneMapping!==Ki?bv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",$e.colorspace_pars_fragment,_v("linearToOutputTexel",t.outputColorSpace),Mv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ra).join(`
`)),a=ch(a),a=af(a,t),a=of(a,t),o=ch(o),o=af(o,t),o=of(o,t),a=lf(a),o=lf(o),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,p=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,g=["#define varying in",t.glslVersion===bd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===bd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let b=y+p+a,v=y+g+o,C=nf(i,i.VERTEX_SHADER,b),R=nf(i,i.FRAGMENT_SHADER,v);i.attachShader(x,C),i.attachShader(x,R),t.index0AttributeName!==void 0?i.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function w(P){if(s.debug.checkShaderErrors){let V=i.getProgramInfoLog(x).trim(),z=i.getShaderInfoLog(C).trim(),L=i.getShaderInfoLog(R).trim(),$=!0,E=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if($=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,x,C,R);else{let q=rf(i,C,"vertex"),F=rf(i,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+V+`
`+q+`
`+F)}else V!==""?console.warn("THREE.WebGLProgram: Program Info Log:",V):(z===""||L==="")&&(E=!1);E&&(P.diagnostics={runnable:$,programLog:V,vertexShader:{log:z,prefix:p},fragmentShader:{log:L,prefix:g}})}i.deleteShader(C),i.deleteShader(R),T=new hr(i,x),M=Tv(i,x)}let T;this.getUniforms=function(){return T===void 0&&w(this),T};let M;this.getAttributes=function(){return M===void 0&&w(this),M};let _=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=i.getProgramParameter(x,gv)),_},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=xv++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=C,this.fragmentShader=R,this}var Fv=0,hh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new uh(e),t.set(e,n)),n}},uh=class{constructor(e){this.id=Fv++,this.code=e,this.usedTimes=0}};function Ov(s,e,t,n,i,r,a){let o=new Ao,l=new hh,c=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures,f=i.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(M){return c.add(M),M===0?"uv":`uv${M}`}function p(M,_,P,V,z){let L=V.fog,$=z.geometry,E=M.isMeshStandardMaterial?V.environment:null,q=(M.isMeshStandardMaterial?t:e).get(M.envMap||E),F=q&&q.mapping===Yo?q.image.height:null,Z=m[M.type];M.precision!==null&&(f=i.getMaxPrecision(M.precision),f!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",f,"instead."));let H=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,U=H!==void 0?H.length:0,ie=0;$.morphAttributes.position!==void 0&&(ie=1),$.morphAttributes.normal!==void 0&&(ie=2),$.morphAttributes.color!==void 0&&(ie=3);let I,N,B,Y;if(Z){let dt=Kn[Z];I=dt.vertexShader,N=dt.fragmentShader}else I=M.vertexShader,N=M.fragmentShader,l.update(M),B=l.getVertexShaderID(M),Y=l.getFragmentShaderID(M);let j=s.getRenderTarget(),ee=s.state.buffers.depth.getReversed(),ne=z.isInstancedMesh===!0,se=z.isBatchedMesh===!0,pe=!!M.map,he=!!M.matcap,xe=!!q,O=!!M.aoMap,ze=!!M.lightMap,Fe=!!M.bumpMap,We=!!M.normalMap,De=!!M.displacementMap,it=!!M.emissiveMap,ke=!!M.metalnessMap,k=!!M.roughnessMap,S=M.anisotropy>0,K=M.clearcoat>0,ae=M.dispersion>0,le=M.iridescence>0,re=M.sheen>0,Ne=M.transmission>0,ve=S&&!!M.anisotropyMap,Me=K&&!!M.clearcoatMap,rt=K&&!!M.clearcoatNormalMap,ue=K&&!!M.clearcoatRoughnessMap,we=le&&!!M.iridescenceMap,He=le&&!!M.iridescenceThicknessMap,Ge=re&&!!M.sheenColorMap,Te=re&&!!M.sheenRoughnessMap,st=!!M.specularMap,Ke=!!M.specularColorMap,gt=!!M.specularIntensityMap,G=Ne&&!!M.transmissionMap,ge=Ne&&!!M.thicknessMap,te=!!M.gradientMap,oe=!!M.alphaMap,be=M.alphaTest>0,ye=!!M.alphaHash,qe=!!M.extensions,It=Ki;M.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(It=s.toneMapping);let Qt={shaderID:Z,shaderType:M.type,shaderName:M.name,vertexShader:I,fragmentShader:N,defines:M.defines,customVertexShaderID:B,customFragmentShaderID:Y,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:f,batching:se,batchingColor:se&&z._colorsTexture!==null,instancing:ne,instancingColor:ne&&z.instanceColor!==null,instancingMorph:ne&&z.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:j===null?s.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:rn,alphaToCoverage:!!M.alphaToCoverage,map:pe,matcap:he,envMap:xe,envMapMode:xe&&q.mapping,envMapCubeUVHeight:F,aoMap:O,lightMap:ze,bumpMap:Fe,normalMap:We,displacementMap:d&&De,emissiveMap:it,normalMapObjectSpace:We&&M.normalMapType===Bp,normalMapTangentSpace:We&&M.normalMapType===Zo,metalnessMap:ke,roughnessMap:k,anisotropy:S,anisotropyMap:ve,clearcoat:K,clearcoatMap:Me,clearcoatNormalMap:rt,clearcoatRoughnessMap:ue,dispersion:ae,iridescence:le,iridescenceMap:we,iridescenceThicknessMap:He,sheen:re,sheenColorMap:Ge,sheenRoughnessMap:Te,specularMap:st,specularColorMap:Ke,specularIntensityMap:gt,transmission:Ne,transmissionMap:G,thicknessMap:ge,gradientMap:te,opaque:M.transparent===!1&&M.blending===Zi&&M.alphaToCoverage===!1,alphaMap:oe,alphaTest:be,alphaHash:ye,combine:M.combine,mapUv:pe&&x(M.map.channel),aoMapUv:O&&x(M.aoMap.channel),lightMapUv:ze&&x(M.lightMap.channel),bumpMapUv:Fe&&x(M.bumpMap.channel),normalMapUv:We&&x(M.normalMap.channel),displacementMapUv:De&&x(M.displacementMap.channel),emissiveMapUv:it&&x(M.emissiveMap.channel),metalnessMapUv:ke&&x(M.metalnessMap.channel),roughnessMapUv:k&&x(M.roughnessMap.channel),anisotropyMapUv:ve&&x(M.anisotropyMap.channel),clearcoatMapUv:Me&&x(M.clearcoatMap.channel),clearcoatNormalMapUv:rt&&x(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ue&&x(M.clearcoatRoughnessMap.channel),iridescenceMapUv:we&&x(M.iridescenceMap.channel),iridescenceThicknessMapUv:He&&x(M.iridescenceThicknessMap.channel),sheenColorMapUv:Ge&&x(M.sheenColorMap.channel),sheenRoughnessMapUv:Te&&x(M.sheenRoughnessMap.channel),specularMapUv:st&&x(M.specularMap.channel),specularColorMapUv:Ke&&x(M.specularColorMap.channel),specularIntensityMapUv:gt&&x(M.specularIntensityMap.channel),transmissionMapUv:G&&x(M.transmissionMap.channel),thicknessMapUv:ge&&x(M.thicknessMap.channel),alphaMapUv:oe&&x(M.alphaMap.channel),vertexTangents:!!$.attributes.tangent&&(We||S),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!$.attributes.uv&&(pe||oe),fog:!!L,useFog:M.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:ee,skinning:z.isSkinnedMesh===!0,morphTargets:$.morphAttributes.position!==void 0,morphNormals:$.morphAttributes.normal!==void 0,morphColors:$.morphAttributes.color!==void 0,morphTargetsCount:U,morphTextureStride:ie,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:M.dithering,shadowMapEnabled:s.shadowMap.enabled&&P.length>0,shadowMapType:s.shadowMap.type,toneMapping:It,decodeVideoTexture:pe&&M.map.isVideoTexture===!0&&et.getTransfer(M.map.colorSpace)===pt,decodeVideoTextureEmissive:it&&M.emissiveMap.isVideoTexture===!0&&et.getTransfer(M.emissiveMap.colorSpace)===pt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===At,flipSided:M.side===Bt,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:qe&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(qe&&M.extensions.multiDraw===!0||se)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Qt.vertexUv1s=c.has(1),Qt.vertexUv2s=c.has(2),Qt.vertexUv3s=c.has(3),c.clear(),Qt}function g(M){let _=[];if(M.shaderID?_.push(M.shaderID):(_.push(M.customVertexShaderID),_.push(M.customFragmentShaderID)),M.defines!==void 0)for(let P in M.defines)_.push(P),_.push(M.defines[P]);return M.isRawShaderMaterial===!1&&(y(_,M),b(_,M),_.push(s.outputColorSpace)),_.push(M.customProgramCacheKey),_.join()}function y(M,_){M.push(_.precision),M.push(_.outputColorSpace),M.push(_.envMapMode),M.push(_.envMapCubeUVHeight),M.push(_.mapUv),M.push(_.alphaMapUv),M.push(_.lightMapUv),M.push(_.aoMapUv),M.push(_.bumpMapUv),M.push(_.normalMapUv),M.push(_.displacementMapUv),M.push(_.emissiveMapUv),M.push(_.metalnessMapUv),M.push(_.roughnessMapUv),M.push(_.anisotropyMapUv),M.push(_.clearcoatMapUv),M.push(_.clearcoatNormalMapUv),M.push(_.clearcoatRoughnessMapUv),M.push(_.iridescenceMapUv),M.push(_.iridescenceThicknessMapUv),M.push(_.sheenColorMapUv),M.push(_.sheenRoughnessMapUv),M.push(_.specularMapUv),M.push(_.specularColorMapUv),M.push(_.specularIntensityMapUv),M.push(_.transmissionMapUv),M.push(_.thicknessMapUv),M.push(_.combine),M.push(_.fogExp2),M.push(_.sizeAttenuation),M.push(_.morphTargetsCount),M.push(_.morphAttributeCount),M.push(_.numDirLights),M.push(_.numPointLights),M.push(_.numSpotLights),M.push(_.numSpotLightMaps),M.push(_.numHemiLights),M.push(_.numRectAreaLights),M.push(_.numDirLightShadows),M.push(_.numPointLightShadows),M.push(_.numSpotLightShadows),M.push(_.numSpotLightShadowsWithMaps),M.push(_.numLightProbes),M.push(_.shadowMapType),M.push(_.toneMapping),M.push(_.numClippingPlanes),M.push(_.numClipIntersection),M.push(_.depthPacking)}function b(M,_){o.disableAll(),_.supportsVertexTextures&&o.enable(0),_.instancing&&o.enable(1),_.instancingColor&&o.enable(2),_.instancingMorph&&o.enable(3),_.matcap&&o.enable(4),_.envMap&&o.enable(5),_.normalMapObjectSpace&&o.enable(6),_.normalMapTangentSpace&&o.enable(7),_.clearcoat&&o.enable(8),_.iridescence&&o.enable(9),_.alphaTest&&o.enable(10),_.vertexColors&&o.enable(11),_.vertexAlphas&&o.enable(12),_.vertexUv1s&&o.enable(13),_.vertexUv2s&&o.enable(14),_.vertexUv3s&&o.enable(15),_.vertexTangents&&o.enable(16),_.anisotropy&&o.enable(17),_.alphaHash&&o.enable(18),_.batching&&o.enable(19),_.dispersion&&o.enable(20),_.batchingColor&&o.enable(21),M.push(o.mask),o.disableAll(),_.fog&&o.enable(0),_.useFog&&o.enable(1),_.flatShading&&o.enable(2),_.logarithmicDepthBuffer&&o.enable(3),_.reverseDepthBuffer&&o.enable(4),_.skinning&&o.enable(5),_.morphTargets&&o.enable(6),_.morphNormals&&o.enable(7),_.morphColors&&o.enable(8),_.premultipliedAlpha&&o.enable(9),_.shadowMapEnabled&&o.enable(10),_.doubleSided&&o.enable(11),_.flipSided&&o.enable(12),_.useDepthPacking&&o.enable(13),_.dithering&&o.enable(14),_.transmission&&o.enable(15),_.sheen&&o.enable(16),_.opaque&&o.enable(17),_.pointsUvs&&o.enable(18),_.decodeVideoTexture&&o.enable(19),_.decodeVideoTextureEmissive&&o.enable(20),_.alphaToCoverage&&o.enable(21),M.push(o.mask)}function v(M){let _=m[M.type],P;if(_){let V=Kn[_];P=Jo.clone(V.uniforms)}else P=M.uniforms;return P}function C(M,_){let P;for(let V=0,z=h.length;V<z;V++){let L=h[V];if(L.cacheKey===_){P=L,++P.usedTimes;break}}return P===void 0&&(P=new Uv(s,_,M,r),h.push(P)),P}function R(M){if(--M.usedTimes===0){let _=h.indexOf(M);h[_]=h[h.length-1],h.pop(),M.destroy()}}function w(M){l.remove(M)}function T(){l.dispose()}return{getParameters:p,getProgramCacheKey:g,getUniforms:v,acquireProgram:C,releaseProgram:R,releaseShaderCache:w,programs:h,dispose:T}}function Bv(){let s=new WeakMap;function e(a){return s.has(a)}function t(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function zv(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function hf(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function uf(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function a(u,d,f,m,x,p){let g=s[e];return g===void 0?(g={id:u.id,object:u,geometry:d,material:f,groupOrder:m,renderOrder:u.renderOrder,z:x,group:p},s[e]=g):(g.id=u.id,g.object=u,g.geometry=d,g.material=f,g.groupOrder=m,g.renderOrder=u.renderOrder,g.z=x,g.group=p),e++,g}function o(u,d,f,m,x,p){let g=a(u,d,f,m,x,p);f.transmission>0?n.push(g):f.transparent===!0?i.push(g):t.push(g)}function l(u,d,f,m,x,p){let g=a(u,d,f,m,x,p);f.transmission>0?n.unshift(g):f.transparent===!0?i.unshift(g):t.unshift(g)}function c(u,d){t.length>1&&t.sort(u||zv),n.length>1&&n.sort(d||hf),i.length>1&&i.sort(d||hf)}function h(){for(let u=e,d=s.length;u<d;u++){let f=s[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:o,unshift:l,finish:h,sort:c}}function Hv(){let s=new WeakMap;function e(n,i){let r=s.get(n),a;return r===void 0?(a=new uf,s.set(n,[a])):i>=r.length?(a=new uf,r.push(a)):a=r[i],a}function t(){s=new WeakMap}return{get:e,dispose:t}}function Vv(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new D,color:new fe};break;case"SpotLight":t={position:new D,direction:new D,color:new fe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new fe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new fe,groundColor:new fe};break;case"RectAreaLight":t={color:new fe,position:new D,halfWidth:new D,halfHeight:new D};break}return s[e.id]=t,t}}}function Gv(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var Wv=0;function Xv(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function $v(s){let e=new Vv,t=Gv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new D);let i=new D,r=new Le,a=new Le;function o(c){let h=0,u=0,d=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let f=0,m=0,x=0,p=0,g=0,y=0,b=0,v=0,C=0,R=0,w=0;c.sort(Xv);for(let M=0,_=c.length;M<_;M++){let P=c[M],V=P.color,z=P.intensity,L=P.distance,$=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=V.r*z,u+=V.g*z,d+=V.b*z;else if(P.isLightProbe){for(let E=0;E<9;E++)n.probe[E].addScaledVector(P.sh.coefficients[E],z);w++}else if(P.isDirectionalLight){let E=e.get(P);if(E.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let q=P.shadow,F=t.get(P);F.shadowIntensity=q.intensity,F.shadowBias=q.bias,F.shadowNormalBias=q.normalBias,F.shadowRadius=q.radius,F.shadowMapSize=q.mapSize,n.directionalShadow[f]=F,n.directionalShadowMap[f]=$,n.directionalShadowMatrix[f]=P.shadow.matrix,y++}n.directional[f]=E,f++}else if(P.isSpotLight){let E=e.get(P);E.position.setFromMatrixPosition(P.matrixWorld),E.color.copy(V).multiplyScalar(z),E.distance=L,E.coneCos=Math.cos(P.angle),E.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),E.decay=P.decay,n.spot[x]=E;let q=P.shadow;if(P.map&&(n.spotLightMap[C]=P.map,C++,q.updateMatrices(P),P.castShadow&&R++),n.spotLightMatrix[x]=q.matrix,P.castShadow){let F=t.get(P);F.shadowIntensity=q.intensity,F.shadowBias=q.bias,F.shadowNormalBias=q.normalBias,F.shadowRadius=q.radius,F.shadowMapSize=q.mapSize,n.spotShadow[x]=F,n.spotShadowMap[x]=$,v++}x++}else if(P.isRectAreaLight){let E=e.get(P);E.color.copy(V).multiplyScalar(z),E.halfWidth.set(P.width*.5,0,0),E.halfHeight.set(0,P.height*.5,0),n.rectArea[p]=E,p++}else if(P.isPointLight){let E=e.get(P);if(E.color.copy(P.color).multiplyScalar(P.intensity),E.distance=P.distance,E.decay=P.decay,P.castShadow){let q=P.shadow,F=t.get(P);F.shadowIntensity=q.intensity,F.shadowBias=q.bias,F.shadowNormalBias=q.normalBias,F.shadowRadius=q.radius,F.shadowMapSize=q.mapSize,F.shadowCameraNear=q.camera.near,F.shadowCameraFar=q.camera.far,n.pointShadow[m]=F,n.pointShadowMap[m]=$,n.pointShadowMatrix[m]=P.shadow.matrix,b++}n.point[m]=E,m++}else if(P.isHemisphereLight){let E=e.get(P);E.skyColor.copy(P.color).multiplyScalar(z),E.groundColor.copy(P.groundColor).multiplyScalar(z),n.hemi[g]=E,g++}}p>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=me.LTC_FLOAT_1,n.rectAreaLTC2=me.LTC_FLOAT_2):(n.rectAreaLTC1=me.LTC_HALF_1,n.rectAreaLTC2=me.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let T=n.hash;(T.directionalLength!==f||T.pointLength!==m||T.spotLength!==x||T.rectAreaLength!==p||T.hemiLength!==g||T.numDirectionalShadows!==y||T.numPointShadows!==b||T.numSpotShadows!==v||T.numSpotMaps!==C||T.numLightProbes!==w)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=p,n.point.length=m,n.hemi.length=g,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=v+C-R,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=w,T.directionalLength=f,T.pointLength=m,T.spotLength=x,T.rectAreaLength=p,T.hemiLength=g,T.numDirectionalShadows=y,T.numPointShadows=b,T.numSpotShadows=v,T.numSpotMaps=C,T.numLightProbes=w,n.version=Wv++)}function l(c,h){let u=0,d=0,f=0,m=0,x=0,p=h.matrixWorldInverse;for(let g=0,y=c.length;g<y;g++){let b=c[g];if(b.isDirectionalLight){let v=n.directional[u];v.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(p),u++}else if(b.isSpotLight){let v=n.spot[f];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(p),v.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(p),f++}else if(b.isRectAreaLight){let v=n.rectArea[m];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(p),a.identity(),r.copy(b.matrixWorld),r.premultiply(p),a.extractRotation(r),v.halfWidth.set(b.width*.5,0,0),v.halfHeight.set(0,b.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),m++}else if(b.isPointLight){let v=n.point[d];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(p),d++}else if(b.isHemisphereLight){let v=n.hemi[x];v.direction.setFromMatrixPosition(b.matrixWorld),v.direction.transformDirection(p),x++}}}return{setup:o,setupView:l,state:n}}function df(s){let e=new $v(s),t=[],n=[];function i(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function qv(s){let e=new WeakMap;function t(i,r=0){let a=e.get(i),o;return a===void 0?(o=new df(s),e.set(i,[o])):r>=a.length?(o=new df(s),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var dh=class extends un{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Fp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},fh=class extends un{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},Yv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,jv=`uniform sampler2D shadow_pass;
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
}`;function Zv(s,e,t){let n=new pa,i=new Se,r=new Se,a=new Ve,o=new dh({depthPacking:Op}),l=new fh,c={},h=t.maxTextureSize,u={[Rn]:Bt,[Bt]:Rn,[At]:At},d=new wt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Se},radius:{value:4}},vertexShader:Yv,fragmentShader:jv}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let m=new ht;m.setAttribute("position",new Ze(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Ae(m,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Lf;let g=this.type;this.render=function(R,w,T){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||R.length===0)return;let M=s.getRenderTarget(),_=s.getActiveCubeFace(),P=s.getActiveMipmapLevel(),V=s.state;V.setBlending(ji),V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);let z=g!==Mi&&this.type===Mi,L=g===Mi&&this.type!==Mi;for(let $=0,E=R.length;$<E;$++){let q=R[$],F=q.shadow;if(F===void 0){console.warn("THREE.WebGLShadowMap:",q,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;i.copy(F.mapSize);let Z=F.getFrameExtents();if(i.multiply(Z),r.copy(F.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/Z.x),i.x=r.x*Z.x,F.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/Z.y),i.y=r.y*Z.y,F.mapSize.y=r.y)),F.map===null||z===!0||L===!0){let U=this.type!==Mi?{minFilter:sn,magFilter:sn}:{};F.map!==null&&F.map.dispose(),F.map=new St(i.x,i.y,U),F.map.texture.name=q.name+".shadowMap",F.camera.updateProjectionMatrix()}s.setRenderTarget(F.map),s.clear();let H=F.getViewportCount();for(let U=0;U<H;U++){let ie=F.getViewport(U);a.set(r.x*ie.x,r.y*ie.y,r.x*ie.z,r.y*ie.w),V.viewport(a),F.updateMatrices(q,U),n=F.getFrustum(),v(w,T,F.camera,q,this.type)}F.isPointLightShadow!==!0&&this.type===Mi&&y(F,T),F.needsUpdate=!1}g=this.type,p.needsUpdate=!1,s.setRenderTarget(M,_,P)};function y(R,w){let T=e.update(x);d.defines.VSM_SAMPLES!==R.blurSamples&&(d.defines.VSM_SAMPLES=R.blurSamples,f.defines.VSM_SAMPLES=R.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new St(i.x,i.y)),d.uniforms.shadow_pass.value=R.map.texture,d.uniforms.resolution.value=R.mapSize,d.uniforms.radius.value=R.radius,s.setRenderTarget(R.mapPass),s.clear(),s.renderBufferDirect(w,null,T,d,x,null),f.uniforms.shadow_pass.value=R.mapPass.texture,f.uniforms.resolution.value=R.mapSize,f.uniforms.radius.value=R.radius,s.setRenderTarget(R.map),s.clear(),s.renderBufferDirect(w,null,T,f,x,null)}function b(R,w,T,M){let _=null,P=T.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(P!==void 0)_=P;else if(_=T.isPointLight===!0?l:o,s.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){let V=_.uuid,z=w.uuid,L=c[V];L===void 0&&(L={},c[V]=L);let $=L[z];$===void 0&&($=_.clone(),L[z]=$,w.addEventListener("dispose",C)),_=$}if(_.visible=w.visible,_.wireframe=w.wireframe,M===Mi?_.side=w.shadowSide!==null?w.shadowSide:w.side:_.side=w.shadowSide!==null?w.shadowSide:u[w.side],_.alphaMap=w.alphaMap,_.alphaTest=w.alphaTest,_.map=w.map,_.clipShadows=w.clipShadows,_.clippingPlanes=w.clippingPlanes,_.clipIntersection=w.clipIntersection,_.displacementMap=w.displacementMap,_.displacementScale=w.displacementScale,_.displacementBias=w.displacementBias,_.wireframeLinewidth=w.wireframeLinewidth,_.linewidth=w.linewidth,T.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let V=s.properties.get(_);V.light=T}return _}function v(R,w,T,M,_){if(R.visible===!1)return;if(R.layers.test(w.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&_===Mi)&&(!R.frustumCulled||n.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,R.matrixWorld);let z=e.update(R),L=R.material;if(Array.isArray(L)){let $=z.groups;for(let E=0,q=$.length;E<q;E++){let F=$[E],Z=L[F.materialIndex];if(Z&&Z.visible){let H=b(R,Z,M,_);R.onBeforeShadow(s,R,w,T,z,H,F),s.renderBufferDirect(T,null,z,H,R,F),R.onAfterShadow(s,R,w,T,z,H,F)}}}else if(L.visible){let $=b(R,L,M,_);R.onBeforeShadow(s,R,w,T,z,$,null),s.renderBufferDirect(T,null,z,$,R,null),R.onAfterShadow(s,R,w,T,z,$,null)}}let V=R.children;for(let z=0,L=V.length;z<L;z++)v(V[z],w,T,M,_)}function C(R){R.target.removeEventListener("dispose",C);for(let T in c){let M=c[T],_=R.target.uuid;_ in M&&(M[_].dispose(),delete M[_])}}}var Kv={[_c]:bc,[Mc]:Tc,[Sc]:Ec,[ur]:wc,[bc]:_c,[Tc]:Mc,[Ec]:Sc,[wc]:ur};function Jv(s,e){function t(){let G=!1,ge=new Ve,te=null,oe=new Ve(0,0,0,0);return{setMask:function(be){te!==be&&!G&&(s.colorMask(be,be,be,be),te=be)},setLocked:function(be){G=be},setClear:function(be,ye,qe,It,Qt){Qt===!0&&(be*=It,ye*=It,qe*=It),ge.set(be,ye,qe,It),oe.equals(ge)===!1&&(s.clearColor(be,ye,qe,It),oe.copy(ge))},reset:function(){G=!1,te=null,oe.set(-1,0,0,0)}}}function n(){let G=!1,ge=!1,te=null,oe=null,be=null;return{setReversed:function(ye){if(ge!==ye){let qe=e.get("EXT_clip_control");ge?qe.clipControlEXT(qe.LOWER_LEFT_EXT,qe.ZERO_TO_ONE_EXT):qe.clipControlEXT(qe.LOWER_LEFT_EXT,qe.NEGATIVE_ONE_TO_ONE_EXT);let It=be;be=null,this.setClear(It)}ge=ye},getReversed:function(){return ge},setTest:function(ye){ye?j(s.DEPTH_TEST):ee(s.DEPTH_TEST)},setMask:function(ye){te!==ye&&!G&&(s.depthMask(ye),te=ye)},setFunc:function(ye){if(ge&&(ye=Kv[ye]),oe!==ye){switch(ye){case _c:s.depthFunc(s.NEVER);break;case bc:s.depthFunc(s.ALWAYS);break;case Mc:s.depthFunc(s.LESS);break;case ur:s.depthFunc(s.LEQUAL);break;case Sc:s.depthFunc(s.EQUAL);break;case wc:s.depthFunc(s.GEQUAL);break;case Tc:s.depthFunc(s.GREATER);break;case Ec:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}oe=ye}},setLocked:function(ye){G=ye},setClear:function(ye){be!==ye&&(ge&&(ye=1-ye),s.clearDepth(ye),be=ye)},reset:function(){G=!1,te=null,oe=null,be=null,ge=!1}}}function i(){let G=!1,ge=null,te=null,oe=null,be=null,ye=null,qe=null,It=null,Qt=null;return{setTest:function(dt){G||(dt?j(s.STENCIL_TEST):ee(s.STENCIL_TEST))},setMask:function(dt){ge!==dt&&!G&&(s.stencilMask(dt),ge=dt)},setFunc:function(dt,Nn,pi){(te!==dt||oe!==Nn||be!==pi)&&(s.stencilFunc(dt,Nn,pi),te=dt,oe=Nn,be=pi)},setOp:function(dt,Nn,pi){(ye!==dt||qe!==Nn||It!==pi)&&(s.stencilOp(dt,Nn,pi),ye=dt,qe=Nn,It=pi)},setLocked:function(dt){G=dt},setClear:function(dt){Qt!==dt&&(s.clearStencil(dt),Qt=dt)},reset:function(){G=!1,ge=null,te=null,oe=null,be=null,ye=null,qe=null,It=null,Qt=null}}}let r=new t,a=new n,o=new i,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,f=[],m=null,x=!1,p=null,g=null,y=null,b=null,v=null,C=null,R=null,w=new fe(0,0,0),T=0,M=!1,_=null,P=null,V=null,z=null,L=null,$=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),E=!1,q=0,F=s.getParameter(s.VERSION);F.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(F)[1]),E=q>=1):F.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),E=q>=2);let Z=null,H={},U=s.getParameter(s.SCISSOR_BOX),ie=s.getParameter(s.VIEWPORT),I=new Ve().fromArray(U),N=new Ve().fromArray(ie);function B(G,ge,te,oe){let be=new Uint8Array(4),ye=s.createTexture();s.bindTexture(G,ye),s.texParameteri(G,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(G,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let qe=0;qe<te;qe++)G===s.TEXTURE_3D||G===s.TEXTURE_2D_ARRAY?s.texImage3D(ge,0,s.RGBA,1,1,oe,0,s.RGBA,s.UNSIGNED_BYTE,be):s.texImage2D(ge+qe,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,be);return ye}let Y={};Y[s.TEXTURE_2D]=B(s.TEXTURE_2D,s.TEXTURE_2D,1),Y[s.TEXTURE_CUBE_MAP]=B(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[s.TEXTURE_2D_ARRAY]=B(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Y[s.TEXTURE_3D]=B(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),j(s.DEPTH_TEST),a.setFunc(ur),Fe(!1),We(fd),j(s.CULL_FACE),O(ji);function j(G){h[G]!==!0&&(s.enable(G),h[G]=!0)}function ee(G){h[G]!==!1&&(s.disable(G),h[G]=!1)}function ne(G,ge){return u[G]!==ge?(s.bindFramebuffer(G,ge),u[G]=ge,G===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=ge),G===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=ge),!0):!1}function se(G,ge){let te=f,oe=!1;if(G){te=d.get(ge),te===void 0&&(te=[],d.set(ge,te));let be=G.textures;if(te.length!==be.length||te[0]!==s.COLOR_ATTACHMENT0){for(let ye=0,qe=be.length;ye<qe;ye++)te[ye]=s.COLOR_ATTACHMENT0+ye;te.length=be.length,oe=!0}}else te[0]!==s.BACK&&(te[0]=s.BACK,oe=!0);oe&&s.drawBuffers(te)}function pe(G){return m!==G?(s.useProgram(G),m=G,!0):!1}let he={[Ss]:s.FUNC_ADD,[hp]:s.FUNC_SUBTRACT,[up]:s.FUNC_REVERSE_SUBTRACT};he[dp]=s.MIN,he[fp]=s.MAX;let xe={[pp]:s.ZERO,[mp]:s.ONE,[gp]:s.SRC_COLOR,[vc]:s.SRC_ALPHA,[Mp]:s.SRC_ALPHA_SATURATE,[_p]:s.DST_COLOR,[vp]:s.DST_ALPHA,[xp]:s.ONE_MINUS_SRC_COLOR,[yc]:s.ONE_MINUS_SRC_ALPHA,[bp]:s.ONE_MINUS_DST_COLOR,[yp]:s.ONE_MINUS_DST_ALPHA,[Sp]:s.CONSTANT_COLOR,[wp]:s.ONE_MINUS_CONSTANT_COLOR,[Tp]:s.CONSTANT_ALPHA,[Ep]:s.ONE_MINUS_CONSTANT_ALPHA};function O(G,ge,te,oe,be,ye,qe,It,Qt,dt){if(G===ji){x===!0&&(ee(s.BLEND),x=!1);return}if(x===!1&&(j(s.BLEND),x=!0),G!==cp){if(G!==p||dt!==M){if((g!==Ss||v!==Ss)&&(s.blendEquation(s.FUNC_ADD),g=Ss,v=Ss),dt)switch(G){case Zi:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Jn:s.blendFunc(s.ONE,s.ONE);break;case pd:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case md:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}else switch(G){case Zi:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Jn:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case pd:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case md:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}y=null,b=null,C=null,R=null,w.set(0,0,0),T=0,p=G,M=dt}return}be=be||ge,ye=ye||te,qe=qe||oe,(ge!==g||be!==v)&&(s.blendEquationSeparate(he[ge],he[be]),g=ge,v=be),(te!==y||oe!==b||ye!==C||qe!==R)&&(s.blendFuncSeparate(xe[te],xe[oe],xe[ye],xe[qe]),y=te,b=oe,C=ye,R=qe),(It.equals(w)===!1||Qt!==T)&&(s.blendColor(It.r,It.g,It.b,Qt),w.copy(It),T=Qt),p=G,M=!1}function ze(G,ge){G.side===At?ee(s.CULL_FACE):j(s.CULL_FACE);let te=G.side===Bt;ge&&(te=!te),Fe(te),G.blending===Zi&&G.transparent===!1?O(ji):O(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),a.setFunc(G.depthFunc),a.setTest(G.depthTest),a.setMask(G.depthWrite),r.setMask(G.colorWrite);let oe=G.stencilWrite;o.setTest(oe),oe&&(o.setMask(G.stencilWriteMask),o.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),o.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),it(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?j(s.SAMPLE_ALPHA_TO_COVERAGE):ee(s.SAMPLE_ALPHA_TO_COVERAGE)}function Fe(G){_!==G&&(G?s.frontFace(s.CW):s.frontFace(s.CCW),_=G)}function We(G){G!==op?(j(s.CULL_FACE),G!==P&&(G===fd?s.cullFace(s.BACK):G===lp?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):ee(s.CULL_FACE),P=G}function De(G){G!==V&&(E&&s.lineWidth(G),V=G)}function it(G,ge,te){G?(j(s.POLYGON_OFFSET_FILL),(z!==ge||L!==te)&&(s.polygonOffset(ge,te),z=ge,L=te)):ee(s.POLYGON_OFFSET_FILL)}function ke(G){G?j(s.SCISSOR_TEST):ee(s.SCISSOR_TEST)}function k(G){G===void 0&&(G=s.TEXTURE0+$-1),Z!==G&&(s.activeTexture(G),Z=G)}function S(G,ge,te){te===void 0&&(Z===null?te=s.TEXTURE0+$-1:te=Z);let oe=H[te];oe===void 0&&(oe={type:void 0,texture:void 0},H[te]=oe),(oe.type!==G||oe.texture!==ge)&&(Z!==te&&(s.activeTexture(te),Z=te),s.bindTexture(G,ge||Y[G]),oe.type=G,oe.texture=ge)}function K(){let G=H[Z];G!==void 0&&G.type!==void 0&&(s.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function ae(){try{s.compressedTexImage2D.apply(s,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function le(){try{s.compressedTexImage3D.apply(s,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function re(){try{s.texSubImage2D.apply(s,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ne(){try{s.texSubImage3D.apply(s,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ve(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Me(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function rt(){try{s.texStorage2D.apply(s,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ue(){try{s.texStorage3D.apply(s,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function we(){try{s.texImage2D.apply(s,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function He(){try{s.texImage3D.apply(s,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ge(G){I.equals(G)===!1&&(s.scissor(G.x,G.y,G.z,G.w),I.copy(G))}function Te(G){N.equals(G)===!1&&(s.viewport(G.x,G.y,G.z,G.w),N.copy(G))}function st(G,ge){let te=c.get(ge);te===void 0&&(te=new WeakMap,c.set(ge,te));let oe=te.get(G);oe===void 0&&(oe=s.getUniformBlockIndex(ge,G.name),te.set(G,oe))}function Ke(G,ge){let oe=c.get(ge).get(G);l.get(ge)!==oe&&(s.uniformBlockBinding(ge,oe,G.__bindingPointIndex),l.set(ge,oe))}function gt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},Z=null,H={},u={},d=new WeakMap,f=[],m=null,x=!1,p=null,g=null,y=null,b=null,v=null,C=null,R=null,w=new fe(0,0,0),T=0,M=!1,_=null,P=null,V=null,z=null,L=null,I.set(0,0,s.canvas.width,s.canvas.height),N.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:j,disable:ee,bindFramebuffer:ne,drawBuffers:se,useProgram:pe,setBlending:O,setMaterial:ze,setFlipSided:Fe,setCullFace:We,setLineWidth:De,setPolygonOffset:it,setScissorTest:ke,activeTexture:k,bindTexture:S,unbindTexture:K,compressedTexImage2D:ae,compressedTexImage3D:le,texImage2D:we,texImage3D:He,updateUBOMapping:st,uniformBlockBinding:Ke,texStorage2D:rt,texStorage3D:ue,texSubImage2D:re,texSubImage3D:Ne,compressedTexSubImage2D:ve,compressedTexSubImage3D:Me,scissor:Ge,viewport:Te,reset:gt}}function ff(s,e,t,n){let i=Qv(n);switch(t){case Ff:return s*e;case Bf:return s*e;case zf:return s*e*2;case Rs:return s*e/i.components*i.byteLength;case Fh:return s*e/i.components*i.byteLength;case Hf:return s*e*2/i.components*i.byteLength;case Oh:return s*e*2/i.components*i.byteLength;case Of:return s*e*3/i.components*i.byteLength;case nn:return s*e*4/i.components*i.byteLength;case Bh:return s*e*4/i.components*i.byteLength;case yo:case _o:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case bo:case Mo:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Ic:case Lc:return Math.max(s,16)*Math.max(e,8)/4;case Cc:case Pc:return Math.max(s,8)*Math.max(e,8)/2;case kc:case Dc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Nc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Uc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Fc:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Oc:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Bc:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case zc:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Hc:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Vc:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Gc:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Wc:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Xc:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case $c:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case qc:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Yc:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case jc:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case So:case Zc:case Kc:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Vf:case Jc:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Qc:case eh:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Qv(s){switch(s){case Wn:case Df:return{byteLength:1,components:1};case ua:case Nf:case $t:return{byteLength:2,components:1};case Nh:case Uh:return{byteLength:2,components:4};case Es:case Dh:case Vn:return{byteLength:4,components:1};case Uf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function ey(s,e,t,n,i,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Se,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(k,S){return f?new OffscreenCanvas(k,S):da("canvas")}function x(k,S,K){let ae=1,le=ke(k);if((le.width>K||le.height>K)&&(ae=K/Math.max(le.width,le.height)),ae<1)if(typeof HTMLImageElement!="undefined"&&k instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&k instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&k instanceof ImageBitmap||typeof VideoFrame!="undefined"&&k instanceof VideoFrame){let re=Math.floor(ae*le.width),Ne=Math.floor(ae*le.height);u===void 0&&(u=m(re,Ne));let ve=S?m(re,Ne):u;return ve.width=re,ve.height=Ne,ve.getContext("2d").drawImage(k,0,0,re,Ne),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+le.width+"x"+le.height+") to ("+re+"x"+Ne+")."),ve}else return"data"in k&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+le.width+"x"+le.height+")."),k;return k}function p(k){return k.generateMipmaps}function g(k){s.generateMipmap(k)}function y(k){return k.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:k.isWebGL3DRenderTarget?s.TEXTURE_3D:k.isWebGLArrayRenderTarget||k.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function b(k,S,K,ae,le=!1){if(k!==null){if(s[k]!==void 0)return s[k];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+k+"'")}let re=S;if(S===s.RED&&(K===s.FLOAT&&(re=s.R32F),K===s.HALF_FLOAT&&(re=s.R16F),K===s.UNSIGNED_BYTE&&(re=s.R8)),S===s.RED_INTEGER&&(K===s.UNSIGNED_BYTE&&(re=s.R8UI),K===s.UNSIGNED_SHORT&&(re=s.R16UI),K===s.UNSIGNED_INT&&(re=s.R32UI),K===s.BYTE&&(re=s.R8I),K===s.SHORT&&(re=s.R16I),K===s.INT&&(re=s.R32I)),S===s.RG&&(K===s.FLOAT&&(re=s.RG32F),K===s.HALF_FLOAT&&(re=s.RG16F),K===s.UNSIGNED_BYTE&&(re=s.RG8)),S===s.RG_INTEGER&&(K===s.UNSIGNED_BYTE&&(re=s.RG8UI),K===s.UNSIGNED_SHORT&&(re=s.RG16UI),K===s.UNSIGNED_INT&&(re=s.RG32UI),K===s.BYTE&&(re=s.RG8I),K===s.SHORT&&(re=s.RG16I),K===s.INT&&(re=s.RG32I)),S===s.RGB_INTEGER&&(K===s.UNSIGNED_BYTE&&(re=s.RGB8UI),K===s.UNSIGNED_SHORT&&(re=s.RGB16UI),K===s.UNSIGNED_INT&&(re=s.RGB32UI),K===s.BYTE&&(re=s.RGB8I),K===s.SHORT&&(re=s.RGB16I),K===s.INT&&(re=s.RGB32I)),S===s.RGBA_INTEGER&&(K===s.UNSIGNED_BYTE&&(re=s.RGBA8UI),K===s.UNSIGNED_SHORT&&(re=s.RGBA16UI),K===s.UNSIGNED_INT&&(re=s.RGBA32UI),K===s.BYTE&&(re=s.RGBA8I),K===s.SHORT&&(re=s.RGBA16I),K===s.INT&&(re=s.RGBA32I)),S===s.RGB&&K===s.UNSIGNED_INT_5_9_9_9_REV&&(re=s.RGB9_E5),S===s.RGBA){let Ne=le?Ko:et.getTransfer(ae);K===s.FLOAT&&(re=s.RGBA32F),K===s.HALF_FLOAT&&(re=s.RGBA16F),K===s.UNSIGNED_BYTE&&(re=Ne===pt?s.SRGB8_ALPHA8:s.RGBA8),K===s.UNSIGNED_SHORT_4_4_4_4&&(re=s.RGBA4),K===s.UNSIGNED_SHORT_5_5_5_1&&(re=s.RGB5_A1)}return(re===s.R16F||re===s.R32F||re===s.RG16F||re===s.RG32F||re===s.RGBA16F||re===s.RGBA32F)&&e.get("EXT_color_buffer_float"),re}function v(k,S){let K;return k?S===null||S===Es||S===pr?K=s.DEPTH24_STENCIL8:S===Vn?K=s.DEPTH32F_STENCIL8:S===ua&&(K=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Es||S===pr?K=s.DEPTH_COMPONENT24:S===Vn?K=s.DEPTH_COMPONENT32F:S===ua&&(K=s.DEPTH_COMPONENT16),K}function C(k,S){return p(k)===!0||k.isFramebufferTexture&&k.minFilter!==sn&&k.minFilter!==Tt?Math.log2(Math.max(S.width,S.height))+1:k.mipmaps!==void 0&&k.mipmaps.length>0?k.mipmaps.length:k.isCompressedTexture&&Array.isArray(k.image)?S.mipmaps.length:1}function R(k){let S=k.target;S.removeEventListener("dispose",R),T(S),S.isVideoTexture&&h.delete(S)}function w(k){let S=k.target;S.removeEventListener("dispose",w),_(S)}function T(k){let S=n.get(k);if(S.__webglInit===void 0)return;let K=k.source,ae=d.get(K);if(ae){let le=ae[S.__cacheKey];le.usedTimes--,le.usedTimes===0&&M(k),Object.keys(ae).length===0&&d.delete(K)}n.remove(k)}function M(k){let S=n.get(k);s.deleteTexture(S.__webglTexture);let K=k.source,ae=d.get(K);delete ae[S.__cacheKey],a.memory.textures--}function _(k){let S=n.get(k);if(k.depthTexture&&(k.depthTexture.dispose(),n.remove(k.depthTexture)),k.isWebGLCubeRenderTarget)for(let ae=0;ae<6;ae++){if(Array.isArray(S.__webglFramebuffer[ae]))for(let le=0;le<S.__webglFramebuffer[ae].length;le++)s.deleteFramebuffer(S.__webglFramebuffer[ae][le]);else s.deleteFramebuffer(S.__webglFramebuffer[ae]);S.__webglDepthbuffer&&s.deleteRenderbuffer(S.__webglDepthbuffer[ae])}else{if(Array.isArray(S.__webglFramebuffer))for(let ae=0;ae<S.__webglFramebuffer.length;ae++)s.deleteFramebuffer(S.__webglFramebuffer[ae]);else s.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&s.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&s.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let ae=0;ae<S.__webglColorRenderbuffer.length;ae++)S.__webglColorRenderbuffer[ae]&&s.deleteRenderbuffer(S.__webglColorRenderbuffer[ae]);S.__webglDepthRenderbuffer&&s.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let K=k.textures;for(let ae=0,le=K.length;ae<le;ae++){let re=n.get(K[ae]);re.__webglTexture&&(s.deleteTexture(re.__webglTexture),a.memory.textures--),n.remove(K[ae])}n.remove(k)}let P=0;function V(){P=0}function z(){let k=P;return k>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+k+" texture units while this GPU supports only "+i.maxTextures),P+=1,k}function L(k){let S=[];return S.push(k.wrapS),S.push(k.wrapT),S.push(k.wrapR||0),S.push(k.magFilter),S.push(k.minFilter),S.push(k.anisotropy),S.push(k.internalFormat),S.push(k.format),S.push(k.type),S.push(k.generateMipmaps),S.push(k.premultiplyAlpha),S.push(k.flipY),S.push(k.unpackAlignment),S.push(k.colorSpace),S.join()}function $(k,S){let K=n.get(k);if(k.isVideoTexture&&De(k),k.isRenderTargetTexture===!1&&k.version>0&&K.__version!==k.version){let ae=k.image;if(ae===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ae.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{N(K,k,S);return}}t.bindTexture(s.TEXTURE_2D,K.__webglTexture,s.TEXTURE0+S)}function E(k,S){let K=n.get(k);if(k.version>0&&K.__version!==k.version){N(K,k,S);return}t.bindTexture(s.TEXTURE_2D_ARRAY,K.__webglTexture,s.TEXTURE0+S)}function q(k,S){let K=n.get(k);if(k.version>0&&K.__version!==k.version){N(K,k,S);return}t.bindTexture(s.TEXTURE_3D,K.__webglTexture,s.TEXTURE0+S)}function F(k,S){let K=n.get(k);if(k.version>0&&K.__version!==k.version){B(K,k,S);return}t.bindTexture(s.TEXTURE_CUBE_MAP,K.__webglTexture,s.TEXTURE0+S)}let Z={[hn]:s.REPEAT,[wi]:s.CLAMP_TO_EDGE,[ha]:s.MIRRORED_REPEAT},H={[sn]:s.NEAREST,[kh]:s.NEAREST_MIPMAP_NEAREST,[ar]:s.NEAREST_MIPMAP_LINEAR,[Tt]:s.LINEAR,[aa]:s.LINEAR_MIPMAP_NEAREST,[cn]:s.LINEAR_MIPMAP_LINEAR},U={[zp]:s.NEVER,[$p]:s.ALWAYS,[Hp]:s.LESS,[Wf]:s.LEQUAL,[Vp]:s.EQUAL,[Xp]:s.GEQUAL,[Gp]:s.GREATER,[Wp]:s.NOTEQUAL};function ie(k,S){if(S.type===Vn&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===Tt||S.magFilter===aa||S.magFilter===ar||S.magFilter===cn||S.minFilter===Tt||S.minFilter===aa||S.minFilter===ar||S.minFilter===cn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(k,s.TEXTURE_WRAP_S,Z[S.wrapS]),s.texParameteri(k,s.TEXTURE_WRAP_T,Z[S.wrapT]),(k===s.TEXTURE_3D||k===s.TEXTURE_2D_ARRAY)&&s.texParameteri(k,s.TEXTURE_WRAP_R,Z[S.wrapR]),s.texParameteri(k,s.TEXTURE_MAG_FILTER,H[S.magFilter]),s.texParameteri(k,s.TEXTURE_MIN_FILTER,H[S.minFilter]),S.compareFunction&&(s.texParameteri(k,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(k,s.TEXTURE_COMPARE_FUNC,U[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===sn||S.minFilter!==ar&&S.minFilter!==cn||S.type===Vn&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let K=e.get("EXT_texture_filter_anisotropic");s.texParameterf(k,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,i.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function I(k,S){let K=!1;k.__webglInit===void 0&&(k.__webglInit=!0,S.addEventListener("dispose",R));let ae=S.source,le=d.get(ae);le===void 0&&(le={},d.set(ae,le));let re=L(S);if(re!==k.__cacheKey){le[re]===void 0&&(le[re]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,K=!0),le[re].usedTimes++;let Ne=le[k.__cacheKey];Ne!==void 0&&(le[k.__cacheKey].usedTimes--,Ne.usedTimes===0&&M(S)),k.__cacheKey=re,k.__webglTexture=le[re].texture}return K}function N(k,S,K){let ae=s.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(ae=s.TEXTURE_2D_ARRAY),S.isData3DTexture&&(ae=s.TEXTURE_3D);let le=I(k,S),re=S.source;t.bindTexture(ae,k.__webglTexture,s.TEXTURE0+K);let Ne=n.get(re);if(re.version!==Ne.__version||le===!0){t.activeTexture(s.TEXTURE0+K);let ve=et.getPrimaries(et.workingColorSpace),Me=S.colorSpace===qi?null:et.getPrimaries(S.colorSpace),rt=S.colorSpace===qi||ve===Me?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,rt);let ue=x(S.image,!1,i.maxTextureSize);ue=it(S,ue);let we=r.convert(S.format,S.colorSpace),He=r.convert(S.type),Ge=b(S.internalFormat,we,He,S.colorSpace,S.isVideoTexture);ie(ae,S);let Te,st=S.mipmaps,Ke=S.isVideoTexture!==!0,gt=Ne.__version===void 0||le===!0,G=re.dataReady,ge=C(S,ue);if(S.isDepthTexture)Ge=v(S.format===mr,S.type),gt&&(Ke?t.texStorage2D(s.TEXTURE_2D,1,Ge,ue.width,ue.height):t.texImage2D(s.TEXTURE_2D,0,Ge,ue.width,ue.height,0,we,He,null));else if(S.isDataTexture)if(st.length>0){Ke&&gt&&t.texStorage2D(s.TEXTURE_2D,ge,Ge,st[0].width,st[0].height);for(let te=0,oe=st.length;te<oe;te++)Te=st[te],Ke?G&&t.texSubImage2D(s.TEXTURE_2D,te,0,0,Te.width,Te.height,we,He,Te.data):t.texImage2D(s.TEXTURE_2D,te,Ge,Te.width,Te.height,0,we,He,Te.data);S.generateMipmaps=!1}else Ke?(gt&&t.texStorage2D(s.TEXTURE_2D,ge,Ge,ue.width,ue.height),G&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,ue.width,ue.height,we,He,ue.data)):t.texImage2D(s.TEXTURE_2D,0,Ge,ue.width,ue.height,0,we,He,ue.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Ke&&gt&&t.texStorage3D(s.TEXTURE_2D_ARRAY,ge,Ge,st[0].width,st[0].height,ue.depth);for(let te=0,oe=st.length;te<oe;te++)if(Te=st[te],S.format!==nn)if(we!==null)if(Ke){if(G)if(S.layerUpdates.size>0){let be=ff(Te.width,Te.height,S.format,S.type);for(let ye of S.layerUpdates){let qe=Te.data.subarray(ye*be/Te.data.BYTES_PER_ELEMENT,(ye+1)*be/Te.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,te,0,0,ye,Te.width,Te.height,1,we,qe)}S.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,te,0,0,0,Te.width,Te.height,ue.depth,we,Te.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,te,Ge,Te.width,Te.height,ue.depth,0,Te.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ke?G&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,te,0,0,0,Te.width,Te.height,ue.depth,we,He,Te.data):t.texImage3D(s.TEXTURE_2D_ARRAY,te,Ge,Te.width,Te.height,ue.depth,0,we,He,Te.data)}else{Ke&&gt&&t.texStorage2D(s.TEXTURE_2D,ge,Ge,st[0].width,st[0].height);for(let te=0,oe=st.length;te<oe;te++)Te=st[te],S.format!==nn?we!==null?Ke?G&&t.compressedTexSubImage2D(s.TEXTURE_2D,te,0,0,Te.width,Te.height,we,Te.data):t.compressedTexImage2D(s.TEXTURE_2D,te,Ge,Te.width,Te.height,0,Te.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ke?G&&t.texSubImage2D(s.TEXTURE_2D,te,0,0,Te.width,Te.height,we,He,Te.data):t.texImage2D(s.TEXTURE_2D,te,Ge,Te.width,Te.height,0,we,He,Te.data)}else if(S.isDataArrayTexture)if(Ke){if(gt&&t.texStorage3D(s.TEXTURE_2D_ARRAY,ge,Ge,ue.width,ue.height,ue.depth),G)if(S.layerUpdates.size>0){let te=ff(ue.width,ue.height,S.format,S.type);for(let oe of S.layerUpdates){let be=ue.data.subarray(oe*te/ue.data.BYTES_PER_ELEMENT,(oe+1)*te/ue.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,oe,ue.width,ue.height,1,we,He,be)}S.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ue.width,ue.height,ue.depth,we,He,ue.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,Ge,ue.width,ue.height,ue.depth,0,we,He,ue.data);else if(S.isData3DTexture)Ke?(gt&&t.texStorage3D(s.TEXTURE_3D,ge,Ge,ue.width,ue.height,ue.depth),G&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ue.width,ue.height,ue.depth,we,He,ue.data)):t.texImage3D(s.TEXTURE_3D,0,Ge,ue.width,ue.height,ue.depth,0,we,He,ue.data);else if(S.isFramebufferTexture){if(gt)if(Ke)t.texStorage2D(s.TEXTURE_2D,ge,Ge,ue.width,ue.height);else{let te=ue.width,oe=ue.height;for(let be=0;be<ge;be++)t.texImage2D(s.TEXTURE_2D,be,Ge,te,oe,0,we,He,null),te>>=1,oe>>=1}}else if(st.length>0){if(Ke&&gt){let te=ke(st[0]);t.texStorage2D(s.TEXTURE_2D,ge,Ge,te.width,te.height)}for(let te=0,oe=st.length;te<oe;te++)Te=st[te],Ke?G&&t.texSubImage2D(s.TEXTURE_2D,te,0,0,we,He,Te):t.texImage2D(s.TEXTURE_2D,te,Ge,we,He,Te);S.generateMipmaps=!1}else if(Ke){if(gt){let te=ke(ue);t.texStorage2D(s.TEXTURE_2D,ge,Ge,te.width,te.height)}G&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,we,He,ue)}else t.texImage2D(s.TEXTURE_2D,0,Ge,we,He,ue);p(S)&&g(ae),Ne.__version=re.version,S.onUpdate&&S.onUpdate(S)}k.__version=S.version}function B(k,S,K){if(S.image.length!==6)return;let ae=I(k,S),le=S.source;t.bindTexture(s.TEXTURE_CUBE_MAP,k.__webglTexture,s.TEXTURE0+K);let re=n.get(le);if(le.version!==re.__version||ae===!0){t.activeTexture(s.TEXTURE0+K);let Ne=et.getPrimaries(et.workingColorSpace),ve=S.colorSpace===qi?null:et.getPrimaries(S.colorSpace),Me=S.colorSpace===qi||Ne===ve?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Me);let rt=S.isCompressedTexture||S.image[0].isCompressedTexture,ue=S.image[0]&&S.image[0].isDataTexture,we=[];for(let oe=0;oe<6;oe++)!rt&&!ue?we[oe]=x(S.image[oe],!0,i.maxCubemapSize):we[oe]=ue?S.image[oe].image:S.image[oe],we[oe]=it(S,we[oe]);let He=we[0],Ge=r.convert(S.format,S.colorSpace),Te=r.convert(S.type),st=b(S.internalFormat,Ge,Te,S.colorSpace),Ke=S.isVideoTexture!==!0,gt=re.__version===void 0||ae===!0,G=le.dataReady,ge=C(S,He);ie(s.TEXTURE_CUBE_MAP,S);let te;if(rt){Ke&&gt&&t.texStorage2D(s.TEXTURE_CUBE_MAP,ge,st,He.width,He.height);for(let oe=0;oe<6;oe++){te=we[oe].mipmaps;for(let be=0;be<te.length;be++){let ye=te[be];S.format!==nn?Ge!==null?Ke?G&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+oe,be,0,0,ye.width,ye.height,Ge,ye.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+oe,be,st,ye.width,ye.height,0,ye.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ke?G&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+oe,be,0,0,ye.width,ye.height,Ge,Te,ye.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+oe,be,st,ye.width,ye.height,0,Ge,Te,ye.data)}}}else{if(te=S.mipmaps,Ke&&gt){te.length>0&&ge++;let oe=ke(we[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,ge,st,oe.width,oe.height)}for(let oe=0;oe<6;oe++)if(ue){Ke?G&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,0,0,we[oe].width,we[oe].height,Ge,Te,we[oe].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,st,we[oe].width,we[oe].height,0,Ge,Te,we[oe].data);for(let be=0;be<te.length;be++){let qe=te[be].image[oe].image;Ke?G&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+oe,be+1,0,0,qe.width,qe.height,Ge,Te,qe.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+oe,be+1,st,qe.width,qe.height,0,Ge,Te,qe.data)}}else{Ke?G&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,0,0,Ge,Te,we[oe]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,st,Ge,Te,we[oe]);for(let be=0;be<te.length;be++){let ye=te[be];Ke?G&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+oe,be+1,0,0,Ge,Te,ye.image[oe]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+oe,be+1,st,Ge,Te,ye.image[oe])}}}p(S)&&g(s.TEXTURE_CUBE_MAP),re.__version=le.version,S.onUpdate&&S.onUpdate(S)}k.__version=S.version}function Y(k,S,K,ae,le,re){let Ne=r.convert(K.format,K.colorSpace),ve=r.convert(K.type),Me=b(K.internalFormat,Ne,ve,K.colorSpace),rt=n.get(S),ue=n.get(K);if(ue.__renderTarget=S,!rt.__hasExternalTextures){let we=Math.max(1,S.width>>re),He=Math.max(1,S.height>>re);le===s.TEXTURE_3D||le===s.TEXTURE_2D_ARRAY?t.texImage3D(le,re,Me,we,He,S.depth,0,Ne,ve,null):t.texImage2D(le,re,Me,we,He,0,Ne,ve,null)}t.bindFramebuffer(s.FRAMEBUFFER,k),We(S)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ae,le,ue.__webglTexture,0,Fe(S)):(le===s.TEXTURE_2D||le>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&le<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ae,le,ue.__webglTexture,re),t.bindFramebuffer(s.FRAMEBUFFER,null)}function j(k,S,K){if(s.bindRenderbuffer(s.RENDERBUFFER,k),S.depthBuffer){let ae=S.depthTexture,le=ae&&ae.isDepthTexture?ae.type:null,re=v(S.stencilBuffer,le),Ne=S.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ve=Fe(S);We(S)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ve,re,S.width,S.height):K?s.renderbufferStorageMultisample(s.RENDERBUFFER,ve,re,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,re,S.width,S.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Ne,s.RENDERBUFFER,k)}else{let ae=S.textures;for(let le=0;le<ae.length;le++){let re=ae[le],Ne=r.convert(re.format,re.colorSpace),ve=r.convert(re.type),Me=b(re.internalFormat,Ne,ve,re.colorSpace),rt=Fe(S);K&&We(S)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,rt,Me,S.width,S.height):We(S)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,rt,Me,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,Me,S.width,S.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function ee(k,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,k),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ae=n.get(S.depthTexture);ae.__renderTarget=S,(!ae.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),$(S.depthTexture,0);let le=ae.__webglTexture,re=Fe(S);if(S.depthTexture.format===lr)We(S)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,le,0,re):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,le,0);else if(S.depthTexture.format===mr)We(S)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,le,0,re):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,le,0);else throw new Error("Unknown depthTexture format")}function ne(k){let S=n.get(k),K=k.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==k.depthTexture){let ae=k.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),ae){let le=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,ae.removeEventListener("dispose",le)};ae.addEventListener("dispose",le),S.__depthDisposeCallback=le}S.__boundDepthTexture=ae}if(k.depthTexture&&!S.__autoAllocateDepthBuffer){if(K)throw new Error("target.depthTexture not supported in Cube render targets");ee(S.__webglFramebuffer,k)}else if(K){S.__webglDepthbuffer=[];for(let ae=0;ae<6;ae++)if(t.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer[ae]),S.__webglDepthbuffer[ae]===void 0)S.__webglDepthbuffer[ae]=s.createRenderbuffer(),j(S.__webglDepthbuffer[ae],k,!1);else{let le=k.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,re=S.__webglDepthbuffer[ae];s.bindRenderbuffer(s.RENDERBUFFER,re),s.framebufferRenderbuffer(s.FRAMEBUFFER,le,s.RENDERBUFFER,re)}}else if(t.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=s.createRenderbuffer(),j(S.__webglDepthbuffer,k,!1);else{let ae=k.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,le=S.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,le),s.framebufferRenderbuffer(s.FRAMEBUFFER,ae,s.RENDERBUFFER,le)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function se(k,S,K){let ae=n.get(k);S!==void 0&&Y(ae.__webglFramebuffer,k,k.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),K!==void 0&&ne(k)}function pe(k){let S=k.texture,K=n.get(k),ae=n.get(S);k.addEventListener("dispose",w);let le=k.textures,re=k.isWebGLCubeRenderTarget===!0,Ne=le.length>1;if(Ne||(ae.__webglTexture===void 0&&(ae.__webglTexture=s.createTexture()),ae.__version=S.version,a.memory.textures++),re){K.__webglFramebuffer=[];for(let ve=0;ve<6;ve++)if(S.mipmaps&&S.mipmaps.length>0){K.__webglFramebuffer[ve]=[];for(let Me=0;Me<S.mipmaps.length;Me++)K.__webglFramebuffer[ve][Me]=s.createFramebuffer()}else K.__webglFramebuffer[ve]=s.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){K.__webglFramebuffer=[];for(let ve=0;ve<S.mipmaps.length;ve++)K.__webglFramebuffer[ve]=s.createFramebuffer()}else K.__webglFramebuffer=s.createFramebuffer();if(Ne)for(let ve=0,Me=le.length;ve<Me;ve++){let rt=n.get(le[ve]);rt.__webglTexture===void 0&&(rt.__webglTexture=s.createTexture(),a.memory.textures++)}if(k.samples>0&&We(k)===!1){K.__webglMultisampledFramebuffer=s.createFramebuffer(),K.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let ve=0;ve<le.length;ve++){let Me=le[ve];K.__webglColorRenderbuffer[ve]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,K.__webglColorRenderbuffer[ve]);let rt=r.convert(Me.format,Me.colorSpace),ue=r.convert(Me.type),we=b(Me.internalFormat,rt,ue,Me.colorSpace,k.isXRRenderTarget===!0),He=Fe(k);s.renderbufferStorageMultisample(s.RENDERBUFFER,He,we,k.width,k.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ve,s.RENDERBUFFER,K.__webglColorRenderbuffer[ve])}s.bindRenderbuffer(s.RENDERBUFFER,null),k.depthBuffer&&(K.__webglDepthRenderbuffer=s.createRenderbuffer(),j(K.__webglDepthRenderbuffer,k,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(re){t.bindTexture(s.TEXTURE_CUBE_MAP,ae.__webglTexture),ie(s.TEXTURE_CUBE_MAP,S);for(let ve=0;ve<6;ve++)if(S.mipmaps&&S.mipmaps.length>0)for(let Me=0;Me<S.mipmaps.length;Me++)Y(K.__webglFramebuffer[ve][Me],k,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Me);else Y(K.__webglFramebuffer[ve],k,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0);p(S)&&g(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ne){for(let ve=0,Me=le.length;ve<Me;ve++){let rt=le[ve],ue=n.get(rt);t.bindTexture(s.TEXTURE_2D,ue.__webglTexture),ie(s.TEXTURE_2D,rt),Y(K.__webglFramebuffer,k,rt,s.COLOR_ATTACHMENT0+ve,s.TEXTURE_2D,0),p(rt)&&g(s.TEXTURE_2D)}t.unbindTexture()}else{let ve=s.TEXTURE_2D;if((k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)&&(ve=k.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(ve,ae.__webglTexture),ie(ve,S),S.mipmaps&&S.mipmaps.length>0)for(let Me=0;Me<S.mipmaps.length;Me++)Y(K.__webglFramebuffer[Me],k,S,s.COLOR_ATTACHMENT0,ve,Me);else Y(K.__webglFramebuffer,k,S,s.COLOR_ATTACHMENT0,ve,0);p(S)&&g(ve),t.unbindTexture()}k.depthBuffer&&ne(k)}function he(k){let S=k.textures;for(let K=0,ae=S.length;K<ae;K++){let le=S[K];if(p(le)){let re=y(k),Ne=n.get(le).__webglTexture;t.bindTexture(re,Ne),g(re),t.unbindTexture()}}}let xe=[],O=[];function ze(k){if(k.samples>0){if(We(k)===!1){let S=k.textures,K=k.width,ae=k.height,le=s.COLOR_BUFFER_BIT,re=k.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ne=n.get(k),ve=S.length>1;if(ve)for(let Me=0;Me<S.length;Me++)t.bindFramebuffer(s.FRAMEBUFFER,Ne.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Me,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Ne.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Me,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Ne.__webglMultisampledFramebuffer),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ne.__webglFramebuffer);for(let Me=0;Me<S.length;Me++){if(k.resolveDepthBuffer&&(k.depthBuffer&&(le|=s.DEPTH_BUFFER_BIT),k.stencilBuffer&&k.resolveStencilBuffer&&(le|=s.STENCIL_BUFFER_BIT)),ve){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Ne.__webglColorRenderbuffer[Me]);let rt=n.get(S[Me]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,rt,0)}s.blitFramebuffer(0,0,K,ae,0,0,K,ae,le,s.NEAREST),l===!0&&(xe.length=0,O.length=0,xe.push(s.COLOR_ATTACHMENT0+Me),k.depthBuffer&&k.resolveDepthBuffer===!1&&(xe.push(re),O.push(re),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,O)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,xe))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ve)for(let Me=0;Me<S.length;Me++){t.bindFramebuffer(s.FRAMEBUFFER,Ne.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Me,s.RENDERBUFFER,Ne.__webglColorRenderbuffer[Me]);let rt=n.get(S[Me]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Ne.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Me,s.TEXTURE_2D,rt,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ne.__webglMultisampledFramebuffer)}else if(k.depthBuffer&&k.resolveDepthBuffer===!1&&l){let S=k.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[S])}}}function Fe(k){return Math.min(i.maxSamples,k.samples)}function We(k){let S=n.get(k);return k.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function De(k){let S=a.render.frame;h.get(k)!==S&&(h.set(k,S),k.update())}function it(k,S){let K=k.colorSpace,ae=k.format,le=k.type;return k.isCompressedTexture===!0||k.isVideoTexture===!0||K!==rn&&K!==qi&&(et.getTransfer(K)===pt?(ae!==nn||le!==Wn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",K)),S}function ke(k){return typeof HTMLImageElement!="undefined"&&k instanceof HTMLImageElement?(c.width=k.naturalWidth||k.width,c.height=k.naturalHeight||k.height):typeof VideoFrame!="undefined"&&k instanceof VideoFrame?(c.width=k.displayWidth,c.height=k.displayHeight):(c.width=k.width,c.height=k.height),c}this.allocateTextureUnit=z,this.resetTextureUnits=V,this.setTexture2D=$,this.setTexture2DArray=E,this.setTexture3D=q,this.setTextureCube=F,this.rebindTextures=se,this.setupRenderTarget=pe,this.updateRenderTargetMipmap=he,this.updateMultisampleRenderTarget=ze,this.setupDepthRenderbuffer=ne,this.setupFrameBufferTexture=Y,this.useMultisampledRTT=We}function ty(s,e){function t(n,i=qi){let r,a=et.getTransfer(i);if(n===Wn)return s.UNSIGNED_BYTE;if(n===Nh)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Uh)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Uf)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Df)return s.BYTE;if(n===Nf)return s.SHORT;if(n===ua)return s.UNSIGNED_SHORT;if(n===Dh)return s.INT;if(n===Es)return s.UNSIGNED_INT;if(n===Vn)return s.FLOAT;if(n===$t)return s.HALF_FLOAT;if(n===Ff)return s.ALPHA;if(n===Of)return s.RGB;if(n===nn)return s.RGBA;if(n===Bf)return s.LUMINANCE;if(n===zf)return s.LUMINANCE_ALPHA;if(n===lr)return s.DEPTH_COMPONENT;if(n===mr)return s.DEPTH_STENCIL;if(n===Rs)return s.RED;if(n===Fh)return s.RED_INTEGER;if(n===Hf)return s.RG;if(n===Oh)return s.RG_INTEGER;if(n===Bh)return s.RGBA_INTEGER;if(n===yo||n===_o||n===bo||n===Mo)if(a===pt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===yo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===_o)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===bo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Mo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===yo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===_o)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===bo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Mo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Cc||n===Ic||n===Pc||n===Lc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Cc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ic)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Pc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Lc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===kc||n===Dc||n===Nc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===kc||n===Dc)return a===pt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Nc)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Uc||n===Fc||n===Oc||n===Bc||n===zc||n===Hc||n===Vc||n===Gc||n===Wc||n===Xc||n===$c||n===qc||n===Yc||n===jc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Uc)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Fc)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Oc)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Bc)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===zc)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Hc)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Vc)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Gc)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Wc)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Xc)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===$c)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===qc)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Yc)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===jc)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===So||n===Zc||n===Kc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===So)return a===pt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Zc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Kc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Vf||n===Jc||n===Qc||n===eh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===So)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Jc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Qc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===eh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===pr?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var ph=class extends Et{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Ft=class extends Rt{constructor(){super(),this.isGroup=!0,this.type="Group"}},ny={type:"move"},ca=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ft,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ft,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ft,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let x of e.hand.values()){let p=t.getJointPose(x,n),g=this._getHandJoint(c,x);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,m=.005;c.inputState.pinching&&d>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ny)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ft;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},iy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,sy=`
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

}`,mh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let i=new Xt,r=e.properties.get(i);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new wt({vertexShader:iy,fragmentShader:sy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ae(new gn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},gh=class extends Ji{constructor(e,t){super();let n=this,i=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,m=null,x=new mh,p=t.getContextAttributes(),g=null,y=null,b=[],v=[],C=new Se,R=null,w=new Et;w.viewport=new Ve;let T=new Et;T.viewport=new Ve;let M=[w,T],_=new ph,P=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(N){let B=b[N];return B===void 0&&(B=new ca,b[N]=B),B.getTargetRaySpace()},this.getControllerGrip=function(N){let B=b[N];return B===void 0&&(B=new ca,b[N]=B),B.getGripSpace()},this.getHand=function(N){let B=b[N];return B===void 0&&(B=new ca,b[N]=B),B.getHandSpace()};function z(N){let B=v.indexOf(N.inputSource);if(B===-1)return;let Y=b[B];Y!==void 0&&(Y.update(N.inputSource,N.frame,c||a),Y.dispatchEvent({type:N.type,data:N.inputSource}))}function L(){i.removeEventListener("select",z),i.removeEventListener("selectstart",z),i.removeEventListener("selectend",z),i.removeEventListener("squeeze",z),i.removeEventListener("squeezestart",z),i.removeEventListener("squeezeend",z),i.removeEventListener("end",L),i.removeEventListener("inputsourceschange",$);for(let N=0;N<b.length;N++){let B=v[N];B!==null&&(v[N]=null,b[N].disconnect(B))}P=null,V=null,x.reset(),e.setRenderTarget(g),f=null,d=null,u=null,i=null,y=null,I.stop(),n.isPresenting=!1,e.setPixelRatio(R),e.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(N){r=N,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(N){o=N,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(N){c=N},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(N){if(i=N,i!==null){if(g=e.getRenderTarget(),i.addEventListener("select",z),i.addEventListener("selectstart",z),i.addEventListener("selectend",z),i.addEventListener("squeeze",z),i.addEventListener("squeezestart",z),i.addEventListener("squeezeend",z),i.addEventListener("end",L),i.addEventListener("inputsourceschange",$),p.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(C),i.renderState.layers===void 0){let B={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,t,B),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new St(f.framebufferWidth,f.framebufferHeight,{format:nn,type:Wn,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil})}else{let B=null,Y=null,j=null;p.depth&&(j=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,B=p.stencil?mr:lr,Y=p.stencil?pr:Es);let ee={colorFormat:t.RGBA8,depthFormat:j,scaleFactor:r};u=new XRWebGLBinding(i,t),d=u.createProjectionLayer(ee),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new St(d.textureWidth,d.textureHeight,{format:nn,type:Wn,depthTexture:new br(d.textureWidth,d.textureHeight,Y,void 0,void 0,void 0,void 0,void 0,void 0,B),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),I.setContext(i),I.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function $(N){for(let B=0;B<N.removed.length;B++){let Y=N.removed[B],j=v.indexOf(Y);j>=0&&(v[j]=null,b[j].disconnect(Y))}for(let B=0;B<N.added.length;B++){let Y=N.added[B],j=v.indexOf(Y);if(j===-1){for(let ne=0;ne<b.length;ne++)if(ne>=v.length){v.push(Y),j=ne;break}else if(v[ne]===null){v[ne]=Y,j=ne;break}if(j===-1)break}let ee=b[j];ee&&ee.connect(Y)}}let E=new D,q=new D;function F(N,B,Y){E.setFromMatrixPosition(B.matrixWorld),q.setFromMatrixPosition(Y.matrixWorld);let j=E.distanceTo(q),ee=B.projectionMatrix.elements,ne=Y.projectionMatrix.elements,se=ee[14]/(ee[10]-1),pe=ee[14]/(ee[10]+1),he=(ee[9]+1)/ee[5],xe=(ee[9]-1)/ee[5],O=(ee[8]-1)/ee[0],ze=(ne[8]+1)/ne[0],Fe=se*O,We=se*ze,De=j/(-O+ze),it=De*-O;if(B.matrixWorld.decompose(N.position,N.quaternion,N.scale),N.translateX(it),N.translateZ(De),N.matrixWorld.compose(N.position,N.quaternion,N.scale),N.matrixWorldInverse.copy(N.matrixWorld).invert(),ee[10]===-1)N.projectionMatrix.copy(B.projectionMatrix),N.projectionMatrixInverse.copy(B.projectionMatrixInverse);else{let ke=se+De,k=pe+De,S=Fe-it,K=We+(j-it),ae=he*pe/k*ke,le=xe*pe/k*ke;N.projectionMatrix.makePerspective(S,K,ae,le,ke,k),N.projectionMatrixInverse.copy(N.projectionMatrix).invert()}}function Z(N,B){B===null?N.matrixWorld.copy(N.matrix):N.matrixWorld.multiplyMatrices(B.matrixWorld,N.matrix),N.matrixWorldInverse.copy(N.matrixWorld).invert()}this.updateCamera=function(N){if(i===null)return;let B=N.near,Y=N.far;x.texture!==null&&(x.depthNear>0&&(B=x.depthNear),x.depthFar>0&&(Y=x.depthFar)),_.near=T.near=w.near=B,_.far=T.far=w.far=Y,(P!==_.near||V!==_.far)&&(i.updateRenderState({depthNear:_.near,depthFar:_.far}),P=_.near,V=_.far),w.layers.mask=N.layers.mask|2,T.layers.mask=N.layers.mask|4,_.layers.mask=w.layers.mask|T.layers.mask;let j=N.parent,ee=_.cameras;Z(_,j);for(let ne=0;ne<ee.length;ne++)Z(ee[ne],j);ee.length===2?F(_,w,T):_.projectionMatrix.copy(w.projectionMatrix),H(N,_,j)};function H(N,B,Y){Y===null?N.matrix.copy(B.matrixWorld):(N.matrix.copy(Y.matrixWorld),N.matrix.invert(),N.matrix.multiply(B.matrixWorld)),N.matrix.decompose(N.position,N.quaternion,N.scale),N.updateMatrixWorld(!0),N.projectionMatrix.copy(B.projectionMatrix),N.projectionMatrixInverse.copy(B.projectionMatrixInverse),N.isPerspectiveCamera&&(N.fov=vr*2*Math.atan(1/N.projectionMatrix.elements[5]),N.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(N){l=N,d!==null&&(d.fixedFoveation=N),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=N)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(_)};let U=null;function ie(N,B){if(h=B.getViewerPose(c||a),m=B,h!==null){let Y=h.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let j=!1;Y.length!==_.cameras.length&&(_.cameras.length=0,j=!0);for(let ne=0;ne<Y.length;ne++){let se=Y[ne],pe=null;if(f!==null)pe=f.getViewport(se);else{let xe=u.getViewSubImage(d,se);pe=xe.viewport,ne===0&&(e.setRenderTargetTextures(y,xe.colorTexture,d.ignoreDepthValues?void 0:xe.depthStencilTexture),e.setRenderTarget(y))}let he=M[ne];he===void 0&&(he=new Et,he.layers.enable(ne),he.viewport=new Ve,M[ne]=he),he.matrix.fromArray(se.transform.matrix),he.matrix.decompose(he.position,he.quaternion,he.scale),he.projectionMatrix.fromArray(se.projectionMatrix),he.projectionMatrixInverse.copy(he.projectionMatrix).invert(),he.viewport.set(pe.x,pe.y,pe.width,pe.height),ne===0&&(_.matrix.copy(he.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),j===!0&&_.cameras.push(he)}let ee=i.enabledFeatures;if(ee&&ee.includes("depth-sensing")){let ne=u.getDepthInformation(Y[0]);ne&&ne.isValid&&ne.texture&&x.init(e,ne,i.renderState)}}for(let Y=0;Y<b.length;Y++){let j=v[Y],ee=b[Y];j!==null&&ee!==void 0&&ee.update(j,B,c||a)}U&&U(N,B),B.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:B}),m=null}let I=new Zf;I.setAnimationLoop(ie),this.setAnimationLoop=function(N){U=N},this.dispose=function(){}}},bs=new mn,ry=new Le;function ay(s,e){function t(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function n(p,g){g.color.getRGB(p.fogColor.value,jf(s)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function i(p,g,y,b,v){g.isMeshBasicMaterial||g.isMeshLambertMaterial?r(p,g):g.isMeshToonMaterial?(r(p,g),u(p,g)):g.isMeshPhongMaterial?(r(p,g),h(p,g)):g.isMeshStandardMaterial?(r(p,g),d(p,g),g.isMeshPhysicalMaterial&&f(p,g,v)):g.isMeshMatcapMaterial?(r(p,g),m(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),x(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(a(p,g),g.isLineDashedMaterial&&o(p,g)):g.isPointsMaterial?l(p,g,y,b):g.isSpriteMaterial?c(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,t(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===Bt&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,t(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===Bt&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,t(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,t(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let y=e.get(g),b=y.envMap,v=y.envMapRotation;b&&(p.envMap.value=b,bs.copy(v),bs.x*=-1,bs.y*=-1,bs.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(bs.y*=-1,bs.z*=-1),p.envMapRotation.value.setFromMatrix4(ry.makeRotationFromEuler(bs)),p.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,p.aoMapTransform))}function a(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform))}function o(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,y,b){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*y,p.scale.value=b*.5,g.map&&(p.map.value=g.map,t(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function h(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function u(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function d(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function f(p,g,y){p.ior.value=g.ior,g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Bt&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,g){g.matcap&&(p.matcap.value=g.matcap)}function x(p,g){let y=e.get(g).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function oy(s,e,t,n){let i={},r={},a=[],o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,b){let v=b.program;n.uniformBlockBinding(y,v)}function c(y,b){let v=i[y.id];v===void 0&&(m(y),v=h(y),i[y.id]=v,y.addEventListener("dispose",p));let C=b.program;n.updateUBOMapping(y,C);let R=e.render.frame;r[y.id]!==R&&(d(y),r[y.id]=R)}function h(y){let b=u();y.__bindingPointIndex=b;let v=s.createBuffer(),C=y.__size,R=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,v),s.bufferData(s.UNIFORM_BUFFER,C,R),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,b,v),v}function u(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){let b=i[y.id],v=y.uniforms,C=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,b);for(let R=0,w=v.length;R<w;R++){let T=Array.isArray(v[R])?v[R]:[v[R]];for(let M=0,_=T.length;M<_;M++){let P=T[M];if(f(P,R,M,C)===!0){let V=P.__offset,z=Array.isArray(P.value)?P.value:[P.value],L=0;for(let $=0;$<z.length;$++){let E=z[$],q=x(E);typeof E=="number"||typeof E=="boolean"?(P.__data[0]=E,s.bufferSubData(s.UNIFORM_BUFFER,V+L,P.__data)):E.isMatrix3?(P.__data[0]=E.elements[0],P.__data[1]=E.elements[1],P.__data[2]=E.elements[2],P.__data[3]=0,P.__data[4]=E.elements[3],P.__data[5]=E.elements[4],P.__data[6]=E.elements[5],P.__data[7]=0,P.__data[8]=E.elements[6],P.__data[9]=E.elements[7],P.__data[10]=E.elements[8],P.__data[11]=0):(E.toArray(P.__data,L),L+=q.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,V,P.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(y,b,v,C){let R=y.value,w=b+"_"+v;if(C[w]===void 0)return typeof R=="number"||typeof R=="boolean"?C[w]=R:C[w]=R.clone(),!0;{let T=C[w];if(typeof R=="number"||typeof R=="boolean"){if(T!==R)return C[w]=R,!0}else if(T.equals(R)===!1)return T.copy(R),!0}return!1}function m(y){let b=y.uniforms,v=0,C=16;for(let w=0,T=b.length;w<T;w++){let M=Array.isArray(b[w])?b[w]:[b[w]];for(let _=0,P=M.length;_<P;_++){let V=M[_],z=Array.isArray(V.value)?V.value:[V.value];for(let L=0,$=z.length;L<$;L++){let E=z[L],q=x(E),F=v%C,Z=F%q.boundary,H=F+Z;v+=Z,H!==0&&C-H<q.storage&&(v+=C-H),V.__data=new Float32Array(q.storage/Float32Array.BYTES_PER_ELEMENT),V.__offset=v,v+=q.storage}}}let R=v%C;return R>0&&(v+=C-R),y.__size=v,y.__cache={},this}function x(y){let b={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(b.boundary=4,b.storage=4):y.isVector2?(b.boundary=8,b.storage=8):y.isVector3||y.isColor?(b.boundary=16,b.storage=12):y.isVector4?(b.boundary=16,b.storage=16):y.isMatrix3?(b.boundary=48,b.storage=48):y.isMatrix4?(b.boundary=64,b.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),b}function p(y){let b=y.target;b.removeEventListener("dispose",p);let v=a.indexOf(b.__bindingPointIndex);a.splice(v,1),s.deleteBuffer(i[b.id]),delete i[b.id],delete r[b.id]}function g(){for(let y in i)s.deleteBuffer(i[y]);a=[],i={},r={}}return{bind:l,update:c,dispose:g}}var Lo=class{constructor(e={}){let{canvas:t=cm(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext!="undefined"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;let m=new Uint32Array(4),x=new Int32Array(4),p=null,g=null,y=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Pt,this.toneMapping=Ki,this.toneMappingExposure=1;let v=this,C=!1,R=0,w=0,T=null,M=-1,_=null,P=new Ve,V=new Ve,z=null,L=new fe(0),$=0,E=t.width,q=t.height,F=1,Z=null,H=null,U=new Ve(0,0,E,q),ie=new Ve(0,0,E,q),I=!1,N=new pa,B=!1,Y=!1,j=new Le,ee=new Le,ne=new D,se=new Ve,pe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},he=!1;function xe(){return T===null?F:1}let O=n;function ze(A,W){return t.getContext(A,W)}try{let A={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Ih}`),t.addEventListener("webglcontextlost",oe,!1),t.addEventListener("webglcontextrestored",be,!1),t.addEventListener("webglcontextcreationerror",ye,!1),O===null){let W="webgl2";if(O=ze(W,A),O===null)throw ze(W)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let Fe,We,De,it,ke,k,S,K,ae,le,re,Ne,ve,Me,rt,ue,we,He,Ge,Te,st,Ke,gt,G;function ge(){Fe=new Sx(O),Fe.init(),Ke=new ty(O,Fe),We=new xx(O,Fe,e,Ke),De=new Jv(O,Fe),We.reverseDepthBuffer&&d&&De.buffers.depth.setReversed(!0),it=new Ex(O),ke=new Bv,k=new ey(O,Fe,De,ke,We,Ke,it),S=new yx(v),K=new Mx(v),ae=new km(O),gt=new mx(O,ae),le=new wx(O,ae,it,gt),re=new Rx(O,le,ae,it),Ge=new Ax(O,We,k),ue=new vx(ke),Ne=new Ov(v,S,K,Fe,We,gt,ue),ve=new ay(v,ke),Me=new Hv,rt=new qv(Fe),He=new px(v,S,K,De,re,f,l),we=new Zv(v,re,We),G=new oy(O,it,We,De),Te=new gx(O,Fe,it),st=new Tx(O,Fe,it),it.programs=Ne.programs,v.capabilities=We,v.extensions=Fe,v.properties=ke,v.renderLists=Me,v.shadowMap=we,v.state=De,v.info=it}ge();let te=new gh(v,O);this.xr=te,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let A=Fe.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=Fe.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return F},this.setPixelRatio=function(A){A!==void 0&&(F=A,this.setSize(E,q,!1))},this.getSize=function(A){return A.set(E,q)},this.setSize=function(A,W,J=!0){if(te.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}E=A,q=W,t.width=Math.floor(A*F),t.height=Math.floor(W*F),J===!0&&(t.style.width=A+"px",t.style.height=W+"px"),this.setViewport(0,0,A,W)},this.getDrawingBufferSize=function(A){return A.set(E*F,q*F).floor()},this.setDrawingBufferSize=function(A,W,J){E=A,q=W,F=J,t.width=Math.floor(A*J),t.height=Math.floor(W*J),this.setViewport(0,0,A,W)},this.getCurrentViewport=function(A){return A.copy(P)},this.getViewport=function(A){return A.copy(U)},this.setViewport=function(A,W,J,Q){A.isVector4?U.set(A.x,A.y,A.z,A.w):U.set(A,W,J,Q),De.viewport(P.copy(U).multiplyScalar(F).round())},this.getScissor=function(A){return A.copy(ie)},this.setScissor=function(A,W,J,Q){A.isVector4?ie.set(A.x,A.y,A.z,A.w):ie.set(A,W,J,Q),De.scissor(V.copy(ie).multiplyScalar(F).round())},this.getScissorTest=function(){return I},this.setScissorTest=function(A){De.setScissorTest(I=A)},this.setOpaqueSort=function(A){Z=A},this.setTransparentSort=function(A){H=A},this.getClearColor=function(A){return A.copy(He.getClearColor())},this.setClearColor=function(){He.setClearColor.apply(He,arguments)},this.getClearAlpha=function(){return He.getClearAlpha()},this.setClearAlpha=function(){He.setClearAlpha.apply(He,arguments)},this.clear=function(A=!0,W=!0,J=!0){let Q=0;if(A){let X=!1;if(T!==null){let de=T.texture.format;X=de===Bh||de===Oh||de===Fh}if(X){let de=T.texture.type,_e=de===Wn||de===Es||de===ua||de===pr||de===Nh||de===Uh,Ce=He.getClearColor(),Ie=He.getClearAlpha(),Xe=Ce.r,Ye=Ce.g,Pe=Ce.b;_e?(m[0]=Xe,m[1]=Ye,m[2]=Pe,m[3]=Ie,O.clearBufferuiv(O.COLOR,0,m)):(x[0]=Xe,x[1]=Ye,x[2]=Pe,x[3]=Ie,O.clearBufferiv(O.COLOR,0,x))}else Q|=O.COLOR_BUFFER_BIT}W&&(Q|=O.DEPTH_BUFFER_BIT),J&&(Q|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",oe,!1),t.removeEventListener("webglcontextrestored",be,!1),t.removeEventListener("webglcontextcreationerror",ye,!1),Me.dispose(),rt.dispose(),ke.dispose(),S.dispose(),K.dispose(),re.dispose(),gt.dispose(),G.dispose(),Ne.dispose(),te.dispose(),te.removeEventListener("sessionstart",rd),te.removeEventListener("sessionend",ad),ms.stop()};function oe(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function be(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;let A=it.autoReset,W=we.enabled,J=we.autoUpdate,Q=we.needsUpdate,X=we.type;ge(),it.autoReset=A,we.enabled=W,we.autoUpdate=J,we.needsUpdate=Q,we.type=X}function ye(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function qe(A){let W=A.target;W.removeEventListener("dispose",qe),It(W)}function It(A){Qt(A),ke.remove(A)}function Qt(A){let W=ke.get(A).programs;W!==void 0&&(W.forEach(function(J){Ne.releaseProgram(J)}),A.isShaderMaterial&&Ne.releaseShaderCache(A))}this.renderBufferDirect=function(A,W,J,Q,X,de){W===null&&(W=pe);let _e=X.isMesh&&X.matrixWorld.determinant()<0,Ce=sp(A,W,J,Q,X);De.setMaterial(Q,_e);let Ie=J.index,Xe=1;if(Q.wireframe===!0){if(Ie=le.getWireframeAttribute(J),Ie===void 0)return;Xe=2}let Ye=J.drawRange,Pe=J.attributes.position,ot=Ye.start*Xe,xt=(Ye.start+Ye.count)*Xe;de!==null&&(ot=Math.max(ot,de.start*Xe),xt=Math.min(xt,(de.start+de.count)*Xe)),Ie!==null?(ot=Math.max(ot,0),xt=Math.min(xt,Ie.count)):Pe!=null&&(ot=Math.max(ot,0),xt=Math.min(xt,Pe.count));let bt=xt-ot;if(bt<0||bt===1/0)return;gt.setup(X,Q,Ce,J,Ie);let fn,lt=Te;if(Ie!==null&&(fn=ae.get(Ie),lt=st,lt.setIndex(fn)),X.isMesh)Q.wireframe===!0?(De.setLineWidth(Q.wireframeLinewidth*xe()),lt.setMode(O.LINES)):lt.setMode(O.TRIANGLES);else if(X.isLine){let Ue=Q.linewidth;Ue===void 0&&(Ue=1),De.setLineWidth(Ue*xe()),X.isLineSegments?lt.setMode(O.LINES):X.isLineLoop?lt.setMode(O.LINE_LOOP):lt.setMode(O.LINE_STRIP)}else X.isPoints?lt.setMode(O.POINTS):X.isSprite&&lt.setMode(O.TRIANGLES);if(X.isBatchedMesh)if(X._multiDrawInstances!==null)lt.renderMultiDrawInstances(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount,X._multiDrawInstances);else if(Fe.get("WEBGL_multi_draw"))lt.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let Ue=X._multiDrawStarts,mi=X._multiDrawCounts,ct=X._multiDrawCount,Un=Ie?ae.get(Ie).bytesPerElement:1,Ws=ke.get(Q).currentProgram.getUniforms();for(let _n=0;_n<ct;_n++)Ws.setValue(O,"_gl_DrawID",_n),lt.render(Ue[_n]/Un,mi[_n])}else if(X.isInstancedMesh)lt.renderInstances(ot,bt,X.count);else if(J.isInstancedBufferGeometry){let Ue=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,mi=Math.min(J.instanceCount,Ue);lt.renderInstances(ot,bt,mi)}else lt.render(ot,bt)};function dt(A,W,J){A.transparent===!0&&A.side===At&&A.forceSinglePass===!1?(A.side=Bt,A.needsUpdate=!0,Wa(A,W,J),A.side=Rn,A.needsUpdate=!0,Wa(A,W,J),A.side=At):Wa(A,W,J)}this.compile=function(A,W,J=null){J===null&&(J=A),g=rt.get(J),g.init(W),b.push(g),J.traverseVisible(function(X){X.isLight&&X.layers.test(W.layers)&&(g.pushLight(X),X.castShadow&&g.pushShadow(X))}),A!==J&&A.traverseVisible(function(X){X.isLight&&X.layers.test(W.layers)&&(g.pushLight(X),X.castShadow&&g.pushShadow(X))}),g.setupLights();let Q=new Set;return A.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let de=X.material;if(de)if(Array.isArray(de))for(let _e=0;_e<de.length;_e++){let Ce=de[_e];dt(Ce,J,X),Q.add(Ce)}else dt(de,J,X),Q.add(de)}),b.pop(),g=null,Q},this.compileAsync=function(A,W,J=null){let Q=this.compile(A,W,J);return new Promise(X=>{function de(){if(Q.forEach(function(_e){ke.get(_e).currentProgram.isReady()&&Q.delete(_e)}),Q.size===0){X(A);return}setTimeout(de,10)}Fe.get("KHR_parallel_shader_compile")!==null?de():setTimeout(de,10)})};let Nn=null;function pi(A){Nn&&Nn(A)}function rd(){ms.stop()}function ad(){ms.start()}let ms=new Zf;ms.setAnimationLoop(pi),typeof self!="undefined"&&ms.setContext(self),this.setAnimationLoop=function(A){Nn=A,te.setAnimationLoop(A),A===null?ms.stop():ms.start()},te.addEventListener("sessionstart",rd),te.addEventListener("sessionend",ad),this.render=function(A,W){if(W!==void 0&&W.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),te.enabled===!0&&te.isPresenting===!0&&(te.cameraAutoUpdate===!0&&te.updateCamera(W),W=te.getCamera()),A.isScene===!0&&A.onBeforeRender(v,A,W,T),g=rt.get(A,b.length),g.init(W),b.push(g),ee.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),N.setFromProjectionMatrix(ee),Y=this.localClippingEnabled,B=ue.init(this.clippingPlanes,Y),p=Me.get(A,y.length),p.init(),y.push(p),te.enabled===!0&&te.isPresenting===!0){let de=v.xr.getDepthSensingMesh();de!==null&&Bl(de,W,-1/0,v.sortObjects)}Bl(A,W,0,v.sortObjects),p.finish(),v.sortObjects===!0&&p.sort(Z,H),he=te.enabled===!1||te.isPresenting===!1||te.hasDepthSensing()===!1,he&&He.addToRenderList(p,A),this.info.render.frame++,B===!0&&ue.beginShadows();let J=g.state.shadowsArray;we.render(J,A,W),B===!0&&ue.endShadows(),this.info.autoReset===!0&&this.info.reset();let Q=p.opaque,X=p.transmissive;if(g.setupLights(),W.isArrayCamera){let de=W.cameras;if(X.length>0)for(let _e=0,Ce=de.length;_e<Ce;_e++){let Ie=de[_e];ld(Q,X,A,Ie)}he&&He.render(A);for(let _e=0,Ce=de.length;_e<Ce;_e++){let Ie=de[_e];od(p,A,Ie,Ie.viewport)}}else X.length>0&&ld(Q,X,A,W),he&&He.render(A),od(p,A,W);T!==null&&(k.updateMultisampleRenderTarget(T),k.updateRenderTargetMipmap(T)),A.isScene===!0&&A.onAfterRender(v,A,W),gt.resetDefaultState(),M=-1,_=null,b.pop(),b.length>0?(g=b[b.length-1],B===!0&&ue.setGlobalState(v.clippingPlanes,g.state.camera)):g=null,y.pop(),y.length>0?p=y[y.length-1]:p=null};function Bl(A,W,J,Q){if(A.visible===!1)return;if(A.layers.test(W.layers)){if(A.isGroup)J=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(W);else if(A.isLight)g.pushLight(A),A.castShadow&&g.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||N.intersectsSprite(A)){Q&&se.setFromMatrixPosition(A.matrixWorld).applyMatrix4(ee);let _e=re.update(A),Ce=A.material;Ce.visible&&p.push(A,_e,Ce,J,se.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||N.intersectsObject(A))){let _e=re.update(A),Ce=A.material;if(Q&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),se.copy(A.boundingSphere.center)):(_e.boundingSphere===null&&_e.computeBoundingSphere(),se.copy(_e.boundingSphere.center)),se.applyMatrix4(A.matrixWorld).applyMatrix4(ee)),Array.isArray(Ce)){let Ie=_e.groups;for(let Xe=0,Ye=Ie.length;Xe<Ye;Xe++){let Pe=Ie[Xe],ot=Ce[Pe.materialIndex];ot&&ot.visible&&p.push(A,_e,ot,J,se.z,Pe)}}else Ce.visible&&p.push(A,_e,Ce,J,se.z,null)}}let de=A.children;for(let _e=0,Ce=de.length;_e<Ce;_e++)Bl(de[_e],W,J,Q)}function od(A,W,J,Q){let X=A.opaque,de=A.transmissive,_e=A.transparent;g.setupLightsView(J),B===!0&&ue.setGlobalState(v.clippingPlanes,J),Q&&De.viewport(P.copy(Q)),X.length>0&&Ga(X,W,J),de.length>0&&Ga(de,W,J),_e.length>0&&Ga(_e,W,J),De.buffers.depth.setTest(!0),De.buffers.depth.setMask(!0),De.buffers.color.setMask(!0),De.setPolygonOffset(!1)}function ld(A,W,J,Q){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[Q.id]===void 0&&(g.state.transmissionRenderTarget[Q.id]=new St(1,1,{generateMipmaps:!0,type:Fe.has("EXT_color_buffer_half_float")||Fe.has("EXT_color_buffer_float")?$t:Wn,minFilter:cn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:et.workingColorSpace}));let de=g.state.transmissionRenderTarget[Q.id],_e=Q.viewport||P;de.setSize(_e.z,_e.w);let Ce=v.getRenderTarget();v.setRenderTarget(de),v.getClearColor(L),$=v.getClearAlpha(),$<1&&v.setClearColor(16777215,.5),v.clear(),he&&He.render(J);let Ie=v.toneMapping;v.toneMapping=Ki;let Xe=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),g.setupLightsView(Q),B===!0&&ue.setGlobalState(v.clippingPlanes,Q),Ga(A,J,Q),k.updateMultisampleRenderTarget(de),k.updateRenderTargetMipmap(de),Fe.has("WEBGL_multisampled_render_to_texture")===!1){let Ye=!1;for(let Pe=0,ot=W.length;Pe<ot;Pe++){let xt=W[Pe],bt=xt.object,fn=xt.geometry,lt=xt.material,Ue=xt.group;if(lt.side===At&&bt.layers.test(Q.layers)){let mi=lt.side;lt.side=Bt,lt.needsUpdate=!0,cd(bt,J,Q,fn,lt,Ue),lt.side=mi,lt.needsUpdate=!0,Ye=!0}}Ye===!0&&(k.updateMultisampleRenderTarget(de),k.updateRenderTargetMipmap(de))}v.setRenderTarget(Ce),v.setClearColor(L,$),Xe!==void 0&&(Q.viewport=Xe),v.toneMapping=Ie}function Ga(A,W,J){let Q=W.isScene===!0?W.overrideMaterial:null;for(let X=0,de=A.length;X<de;X++){let _e=A[X],Ce=_e.object,Ie=_e.geometry,Xe=Q===null?_e.material:Q,Ye=_e.group;Ce.layers.test(J.layers)&&cd(Ce,W,J,Ie,Xe,Ye)}}function cd(A,W,J,Q,X,de){A.onBeforeRender(v,W,J,Q,X,de),A.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),X.onBeforeRender(v,W,J,Q,A,de),X.transparent===!0&&X.side===At&&X.forceSinglePass===!1?(X.side=Bt,X.needsUpdate=!0,v.renderBufferDirect(J,W,Q,X,A,de),X.side=Rn,X.needsUpdate=!0,v.renderBufferDirect(J,W,Q,X,A,de),X.side=At):v.renderBufferDirect(J,W,Q,X,A,de),A.onAfterRender(v,W,J,Q,X,de)}function Wa(A,W,J){W.isScene!==!0&&(W=pe);let Q=ke.get(A),X=g.state.lights,de=g.state.shadowsArray,_e=X.state.version,Ce=Ne.getParameters(A,X.state,de,W,J),Ie=Ne.getProgramCacheKey(Ce),Xe=Q.programs;Q.environment=A.isMeshStandardMaterial?W.environment:null,Q.fog=W.fog,Q.envMap=(A.isMeshStandardMaterial?K:S).get(A.envMap||Q.environment),Q.envMapRotation=Q.environment!==null&&A.envMap===null?W.environmentRotation:A.envMapRotation,Xe===void 0&&(A.addEventListener("dispose",qe),Xe=new Map,Q.programs=Xe);let Ye=Xe.get(Ie);if(Ye!==void 0){if(Q.currentProgram===Ye&&Q.lightsStateVersion===_e)return ud(A,Ce),Ye}else Ce.uniforms=Ne.getUniforms(A),A.onBeforeCompile(Ce,v),Ye=Ne.acquireProgram(Ce,Ie),Xe.set(Ie,Ye),Q.uniforms=Ce.uniforms;let Pe=Q.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Pe.clippingPlanes=ue.uniform),ud(A,Ce),Q.needsLights=ap(A),Q.lightsStateVersion=_e,Q.needsLights&&(Pe.ambientLightColor.value=X.state.ambient,Pe.lightProbe.value=X.state.probe,Pe.directionalLights.value=X.state.directional,Pe.directionalLightShadows.value=X.state.directionalShadow,Pe.spotLights.value=X.state.spot,Pe.spotLightShadows.value=X.state.spotShadow,Pe.rectAreaLights.value=X.state.rectArea,Pe.ltc_1.value=X.state.rectAreaLTC1,Pe.ltc_2.value=X.state.rectAreaLTC2,Pe.pointLights.value=X.state.point,Pe.pointLightShadows.value=X.state.pointShadow,Pe.hemisphereLights.value=X.state.hemi,Pe.directionalShadowMap.value=X.state.directionalShadowMap,Pe.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Pe.spotShadowMap.value=X.state.spotShadowMap,Pe.spotLightMatrix.value=X.state.spotLightMatrix,Pe.spotLightMap.value=X.state.spotLightMap,Pe.pointShadowMap.value=X.state.pointShadowMap,Pe.pointShadowMatrix.value=X.state.pointShadowMatrix),Q.currentProgram=Ye,Q.uniformsList=null,Ye}function hd(A){if(A.uniformsList===null){let W=A.currentProgram.getUniforms();A.uniformsList=hr.seqWithValue(W.seq,A.uniforms)}return A.uniformsList}function ud(A,W){let J=ke.get(A);J.outputColorSpace=W.outputColorSpace,J.batching=W.batching,J.batchingColor=W.batchingColor,J.instancing=W.instancing,J.instancingColor=W.instancingColor,J.instancingMorph=W.instancingMorph,J.skinning=W.skinning,J.morphTargets=W.morphTargets,J.morphNormals=W.morphNormals,J.morphColors=W.morphColors,J.morphTargetsCount=W.morphTargetsCount,J.numClippingPlanes=W.numClippingPlanes,J.numIntersection=W.numClipIntersection,J.vertexAlphas=W.vertexAlphas,J.vertexTangents=W.vertexTangents,J.toneMapping=W.toneMapping}function sp(A,W,J,Q,X){W.isScene!==!0&&(W=pe),k.resetTextureUnits();let de=W.fog,_e=Q.isMeshStandardMaterial?W.environment:null,Ce=T===null?v.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:rn,Ie=(Q.isMeshStandardMaterial?K:S).get(Q.envMap||_e),Xe=Q.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,Ye=!!J.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),Pe=!!J.morphAttributes.position,ot=!!J.morphAttributes.normal,xt=!!J.morphAttributes.color,bt=Ki;Q.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(bt=v.toneMapping);let fn=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,lt=fn!==void 0?fn.length:0,Ue=ke.get(Q),mi=g.state.lights;if(B===!0&&(Y===!0||A!==_)){let En=A===_&&Q.id===M;ue.setState(Q,A,En)}let ct=!1;Q.version===Ue.__version?(Ue.needsLights&&Ue.lightsStateVersion!==mi.state.version||Ue.outputColorSpace!==Ce||X.isBatchedMesh&&Ue.batching===!1||!X.isBatchedMesh&&Ue.batching===!0||X.isBatchedMesh&&Ue.batchingColor===!0&&X.colorTexture===null||X.isBatchedMesh&&Ue.batchingColor===!1&&X.colorTexture!==null||X.isInstancedMesh&&Ue.instancing===!1||!X.isInstancedMesh&&Ue.instancing===!0||X.isSkinnedMesh&&Ue.skinning===!1||!X.isSkinnedMesh&&Ue.skinning===!0||X.isInstancedMesh&&Ue.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Ue.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Ue.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Ue.instancingMorph===!1&&X.morphTexture!==null||Ue.envMap!==Ie||Q.fog===!0&&Ue.fog!==de||Ue.numClippingPlanes!==void 0&&(Ue.numClippingPlanes!==ue.numPlanes||Ue.numIntersection!==ue.numIntersection)||Ue.vertexAlphas!==Xe||Ue.vertexTangents!==Ye||Ue.morphTargets!==Pe||Ue.morphNormals!==ot||Ue.morphColors!==xt||Ue.toneMapping!==bt||Ue.morphTargetsCount!==lt)&&(ct=!0):(ct=!0,Ue.__version=Q.version);let Un=Ue.currentProgram;ct===!0&&(Un=Wa(Q,W,X));let Ws=!1,_n=!1,Yr=!1,Mt=Un.getUniforms(),Zn=Ue.uniforms;if(De.useProgram(Un.program)&&(Ws=!0,_n=!0,Yr=!0),Q.id!==M&&(M=Q.id,_n=!0),Ws||_!==A){De.buffers.depth.getReversed()?(j.copy(A.projectionMatrix),um(j),dm(j),Mt.setValue(O,"projectionMatrix",j)):Mt.setValue(O,"projectionMatrix",A.projectionMatrix),Mt.setValue(O,"viewMatrix",A.matrixWorldInverse);let Bi=Mt.map.cameraPosition;Bi!==void 0&&Bi.setValue(O,ne.setFromMatrixPosition(A.matrixWorld)),We.logarithmicDepthBuffer&&Mt.setValue(O,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&Mt.setValue(O,"isOrthographic",A.isOrthographicCamera===!0),_!==A&&(_=A,_n=!0,Yr=!0)}if(X.isSkinnedMesh){Mt.setOptional(O,X,"bindMatrix"),Mt.setOptional(O,X,"bindMatrixInverse");let En=X.skeleton;En&&(En.boneTexture===null&&En.computeBoneTexture(),Mt.setValue(O,"boneTexture",En.boneTexture,k))}X.isBatchedMesh&&(Mt.setOptional(O,X,"batchingTexture"),Mt.setValue(O,"batchingTexture",X._matricesTexture,k),Mt.setOptional(O,X,"batchingIdTexture"),Mt.setValue(O,"batchingIdTexture",X._indirectTexture,k),Mt.setOptional(O,X,"batchingColorTexture"),X._colorsTexture!==null&&Mt.setValue(O,"batchingColorTexture",X._colorsTexture,k));let jr=J.morphAttributes;if((jr.position!==void 0||jr.normal!==void 0||jr.color!==void 0)&&Ge.update(X,J,Un),(_n||Ue.receiveShadow!==X.receiveShadow)&&(Ue.receiveShadow=X.receiveShadow,Mt.setValue(O,"receiveShadow",X.receiveShadow)),Q.isMeshGouraudMaterial&&Q.envMap!==null&&(Zn.envMap.value=Ie,Zn.flipEnvMap.value=Ie.isCubeTexture&&Ie.isRenderTargetTexture===!1?-1:1),Q.isMeshStandardMaterial&&Q.envMap===null&&W.environment!==null&&(Zn.envMapIntensity.value=W.environmentIntensity),_n&&(Mt.setValue(O,"toneMappingExposure",v.toneMappingExposure),Ue.needsLights&&rp(Zn,Yr),de&&Q.fog===!0&&ve.refreshFogUniforms(Zn,de),ve.refreshMaterialUniforms(Zn,Q,F,q,g.state.transmissionRenderTarget[A.id]),hr.upload(O,hd(Ue),Zn,k)),Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(hr.upload(O,hd(Ue),Zn,k),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&Mt.setValue(O,"center",X.center),Mt.setValue(O,"modelViewMatrix",X.modelViewMatrix),Mt.setValue(O,"normalMatrix",X.normalMatrix),Mt.setValue(O,"modelMatrix",X.matrixWorld),Q.isShaderMaterial||Q.isRawShaderMaterial){let En=Q.uniformsGroups;for(let Bi=0,zi=En.length;Bi<zi;Bi++){let dd=En[Bi];G.update(dd,Un),G.bind(dd,Un)}}return Un}function rp(A,W){A.ambientLightColor.needsUpdate=W,A.lightProbe.needsUpdate=W,A.directionalLights.needsUpdate=W,A.directionalLightShadows.needsUpdate=W,A.pointLights.needsUpdate=W,A.pointLightShadows.needsUpdate=W,A.spotLights.needsUpdate=W,A.spotLightShadows.needsUpdate=W,A.rectAreaLights.needsUpdate=W,A.hemisphereLights.needsUpdate=W}function ap(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(A,W,J){ke.get(A.texture).__webglTexture=W,ke.get(A.depthTexture).__webglTexture=J;let Q=ke.get(A);Q.__hasExternalTextures=!0,Q.__autoAllocateDepthBuffer=J===void 0,Q.__autoAllocateDepthBuffer||Fe.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Q.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(A,W){let J=ke.get(A);J.__webglFramebuffer=W,J.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(A,W=0,J=0){T=A,R=W,w=J;let Q=!0,X=null,de=!1,_e=!1;if(A){let Ie=ke.get(A);if(Ie.__useDefaultFramebuffer!==void 0)De.bindFramebuffer(O.FRAMEBUFFER,null),Q=!1;else if(Ie.__webglFramebuffer===void 0)k.setupRenderTarget(A);else if(Ie.__hasExternalTextures)k.rebindTextures(A,ke.get(A.texture).__webglTexture,ke.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Pe=A.depthTexture;if(Ie.__boundDepthTexture!==Pe){if(Pe!==null&&ke.has(Pe)&&(A.width!==Pe.image.width||A.height!==Pe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");k.setupDepthRenderbuffer(A)}}let Xe=A.texture;(Xe.isData3DTexture||Xe.isDataArrayTexture||Xe.isCompressedArrayTexture)&&(_e=!0);let Ye=ke.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Ye[W])?X=Ye[W][J]:X=Ye[W],de=!0):A.samples>0&&k.useMultisampledRTT(A)===!1?X=ke.get(A).__webglMultisampledFramebuffer:Array.isArray(Ye)?X=Ye[J]:X=Ye,P.copy(A.viewport),V.copy(A.scissor),z=A.scissorTest}else P.copy(U).multiplyScalar(F).floor(),V.copy(ie).multiplyScalar(F).floor(),z=I;if(De.bindFramebuffer(O.FRAMEBUFFER,X)&&Q&&De.drawBuffers(A,X),De.viewport(P),De.scissor(V),De.setScissorTest(z),de){let Ie=ke.get(A.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+W,Ie.__webglTexture,J)}else if(_e){let Ie=ke.get(A.texture),Xe=W||0;O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ie.__webglTexture,J||0,Xe)}M=-1},this.readRenderTargetPixels=function(A,W,J,Q,X,de,_e){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ce=ke.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&_e!==void 0&&(Ce=Ce[_e]),Ce){De.bindFramebuffer(O.FRAMEBUFFER,Ce);try{let Ie=A.texture,Xe=Ie.format,Ye=Ie.type;if(!We.textureFormatReadable(Xe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!We.textureTypeReadable(Ye)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=A.width-Q&&J>=0&&J<=A.height-X&&O.readPixels(W,J,Q,X,Ke.convert(Xe),Ke.convert(Ye),de)}finally{let Ie=T!==null?ke.get(T).__webglFramebuffer:null;De.bindFramebuffer(O.FRAMEBUFFER,Ie)}}},this.readRenderTargetPixelsAsync=async function(A,W,J,Q,X,de,_e){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ce=ke.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&_e!==void 0&&(Ce=Ce[_e]),Ce){let Ie=A.texture,Xe=Ie.format,Ye=Ie.type;if(!We.textureFormatReadable(Xe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!We.textureTypeReadable(Ye))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(W>=0&&W<=A.width-Q&&J>=0&&J<=A.height-X){De.bindFramebuffer(O.FRAMEBUFFER,Ce);let Pe=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,Pe),O.bufferData(O.PIXEL_PACK_BUFFER,de.byteLength,O.STREAM_READ),O.readPixels(W,J,Q,X,Ke.convert(Xe),Ke.convert(Ye),0);let ot=T!==null?ke.get(T).__webglFramebuffer:null;De.bindFramebuffer(O.FRAMEBUFFER,ot);let xt=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await hm(O,xt,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,Pe),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,de),O.deleteBuffer(Pe),O.deleteSync(xt),de}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(A,W=null,J=0){A.isTexture!==!0&&(sa("WebGLRenderer: copyFramebufferToTexture function signature has changed."),W=arguments[0]||null,A=arguments[1]);let Q=Math.pow(2,-J),X=Math.floor(A.image.width*Q),de=Math.floor(A.image.height*Q),_e=W!==null?W.x:0,Ce=W!==null?W.y:0;k.setTexture2D(A,0),O.copyTexSubImage2D(O.TEXTURE_2D,J,0,0,_e,Ce,X,de),De.unbindTexture()},this.copyTextureToTexture=function(A,W,J=null,Q=null,X=0){A.isTexture!==!0&&(sa("WebGLRenderer: copyTextureToTexture function signature has changed."),Q=arguments[0]||null,A=arguments[1],W=arguments[2],X=arguments[3]||0,J=null);let de,_e,Ce,Ie,Xe,Ye,Pe,ot,xt,bt=A.isCompressedTexture?A.mipmaps[X]:A.image;J!==null?(de=J.max.x-J.min.x,_e=J.max.y-J.min.y,Ce=J.isBox3?J.max.z-J.min.z:1,Ie=J.min.x,Xe=J.min.y,Ye=J.isBox3?J.min.z:0):(de=bt.width,_e=bt.height,Ce=bt.depth||1,Ie=0,Xe=0,Ye=0),Q!==null?(Pe=Q.x,ot=Q.y,xt=Q.z):(Pe=0,ot=0,xt=0);let fn=Ke.convert(W.format),lt=Ke.convert(W.type),Ue;W.isData3DTexture?(k.setTexture3D(W,0),Ue=O.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(k.setTexture2DArray(W,0),Ue=O.TEXTURE_2D_ARRAY):(k.setTexture2D(W,0),Ue=O.TEXTURE_2D),O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,W.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,W.unpackAlignment);let mi=O.getParameter(O.UNPACK_ROW_LENGTH),ct=O.getParameter(O.UNPACK_IMAGE_HEIGHT),Un=O.getParameter(O.UNPACK_SKIP_PIXELS),Ws=O.getParameter(O.UNPACK_SKIP_ROWS),_n=O.getParameter(O.UNPACK_SKIP_IMAGES);O.pixelStorei(O.UNPACK_ROW_LENGTH,bt.width),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,bt.height),O.pixelStorei(O.UNPACK_SKIP_PIXELS,Ie),O.pixelStorei(O.UNPACK_SKIP_ROWS,Xe),O.pixelStorei(O.UNPACK_SKIP_IMAGES,Ye);let Yr=A.isDataArrayTexture||A.isData3DTexture,Mt=W.isDataArrayTexture||W.isData3DTexture;if(A.isRenderTargetTexture||A.isDepthTexture){let Zn=ke.get(A),jr=ke.get(W),En=ke.get(Zn.__renderTarget),Bi=ke.get(jr.__renderTarget);De.bindFramebuffer(O.READ_FRAMEBUFFER,En.__webglFramebuffer),De.bindFramebuffer(O.DRAW_FRAMEBUFFER,Bi.__webglFramebuffer);for(let zi=0;zi<Ce;zi++)Yr&&O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,ke.get(A).__webglTexture,X,Ye+zi),A.isDepthTexture?(Mt&&O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,ke.get(W).__webglTexture,X,xt+zi),O.blitFramebuffer(Ie,Xe,de,_e,Pe,ot,de,_e,O.DEPTH_BUFFER_BIT,O.NEAREST)):Mt?O.copyTexSubImage3D(Ue,X,Pe,ot,xt+zi,Ie,Xe,de,_e):O.copyTexSubImage2D(Ue,X,Pe,ot,xt+zi,Ie,Xe,de,_e);De.bindFramebuffer(O.READ_FRAMEBUFFER,null),De.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Mt?A.isDataTexture||A.isData3DTexture?O.texSubImage3D(Ue,X,Pe,ot,xt,de,_e,Ce,fn,lt,bt.data):W.isCompressedArrayTexture?O.compressedTexSubImage3D(Ue,X,Pe,ot,xt,de,_e,Ce,fn,bt.data):O.texSubImage3D(Ue,X,Pe,ot,xt,de,_e,Ce,fn,lt,bt):A.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,X,Pe,ot,de,_e,fn,lt,bt.data):A.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,X,Pe,ot,bt.width,bt.height,fn,bt.data):O.texSubImage2D(O.TEXTURE_2D,X,Pe,ot,de,_e,fn,lt,bt);O.pixelStorei(O.UNPACK_ROW_LENGTH,mi),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,ct),O.pixelStorei(O.UNPACK_SKIP_PIXELS,Un),O.pixelStorei(O.UNPACK_SKIP_ROWS,Ws),O.pixelStorei(O.UNPACK_SKIP_IMAGES,_n),X===0&&W.generateMipmaps&&O.generateMipmap(Ue),De.unbindTexture()},this.copyTextureToTexture3D=function(A,W,J=null,Q=null,X=0){return A.isTexture!==!0&&(sa("WebGLRenderer: copyTextureToTexture3D function signature has changed."),J=arguments[0]||null,Q=arguments[1]||null,A=arguments[2],W=arguments[3],X=arguments[4]||0),sa('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(A,W,J,Q,X)},this.initRenderTarget=function(A){ke.get(A).__webglFramebuffer===void 0&&k.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?k.setTextureCube(A,0):A.isData3DTexture?k.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?k.setTexture2DArray(A,0):k.setTexture2D(A,0),De.unbindTexture()},this.resetState=function(){R=0,w=0,T=null,De.reset(),gt.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ti}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=et._getDrawingBufferColorSpace(e),t.unpackColorSpace=et._getUnpackColorSpace()}};var ko=class s{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new fe(e),this.near=t,this.far=n}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Cn=class extends Rt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new mn,this.environmentIntensity=1,this.environmentRotation=new mn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},ma=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=th,this.updateRanges=[],this.version=0,this.uuid=Gn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Gn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Gn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},on=new D,ga=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)on.fromBufferAttribute(this,t),on.applyMatrix4(e),this.setXYZ(t,on.x,on.y,on.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.applyNormalMatrix(e),this.setXYZ(t,on.x,on.y,on.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.transformDirection(e),this.setXYZ(t,on.x,on.y,on.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Hn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ft(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=ft(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=ft(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=ft(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=ft(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Hn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Hn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Hn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Hn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array),i=ft(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array),i=ft(i,this.array),r=ft(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new Ze(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var pf=new D,mf=new Ve,gf=new Ve,ly=new D,xf=new Le,uo=new D,fc=new Sn,vf=new Le,pc=new yr,Do=class extends Ae{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=gd,this.bindMatrix=new Le,this.bindMatrixInverse=new Le,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new pn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,uo),this.boundingBox.expandByPoint(uo)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Sn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,uo),this.boundingSphere.expandByPoint(uo)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),fc.copy(this.boundingSphere),fc.applyMatrix4(i),e.ray.intersectsSphere(fc)!==!1&&(vf.copy(i).invert(),pc.copy(e.ray).applyMatrix4(vf),!(this.boundingBox!==null&&pc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,pc)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Ve,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===gd?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Np?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;mf.fromBufferAttribute(i.attributes.skinIndex,e),gf.fromBufferAttribute(i.attributes.skinWeight,e),pf.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let a=gf.getComponent(r);if(a!==0){let o=mf.getComponent(r);xf.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(ly.copy(pf).applyMatrix4(xf),a)}}return t.applyMatrix4(this.bindMatrixInverse)}},xa=class extends Rt{constructor(){super(),this.isBone=!0,this.type="Bone"}},ei=class extends Xt{constructor(e=null,t=1,n=1,i,r,a,o,l,c=sn,h=sn,u,d){super(null,a,o,l,c,h,i,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},yf=new Le,cy=new Le,No=class s{constructor(e=[],t=[]){this.uuid=Gn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Le)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Le;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:cy;yf.multiplyMatrices(o,t[r]),yf.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new ei(t,e,e,nn,Vn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],a=t[r];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),a=new xa),this.bones.push(a),this.boneInverses.push(new Le().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let a=t[i];e.bones.push(a.uuid);let o=n[i];e.boneInverses.push(o.toArray())}return e}},ti=class extends Ze{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},rr=new Le,_f=new Le,fo=[],bf=new pn,hy=new Le,ea=new Ae,ta=new Sn,es=class extends Ae{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ti(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,hy)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new pn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,rr),bf.copy(e.boundingBox).applyMatrix4(rr),this.boundingBox.union(bf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Sn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,rr),ta.copy(e.boundingSphere).applyMatrix4(rr),this.boundingSphere.union(ta)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(ea.geometry=this.geometry,ea.material=this.material,ea.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ta.copy(this.boundingSphere),ta.applyMatrix4(n),e.ray.intersectsSphere(ta)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,rr),_f.multiplyMatrices(n,rr),ea.matrixWorld=_f,ea.raycast(e,fo);for(let a=0,o=fo.length;a<o;a++){let l=fo[a];l.instanceId=r,l.object=this,t.push(l)}fo.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new ti(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new ei(new Float32Array(i*this.count),i,this.count,Rs,Vn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=i*e;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var va=class extends un{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new fe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Uo=new D,Fo=new D,Mf=new Le,na=new yr,po=new Sn,mc=new D,Sf=new D,Mr=class extends Rt{constructor(e=new ht,t=new va){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)Uo.fromBufferAttribute(t,i-1),Fo.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Uo.distanceTo(Fo);e.setAttribute("lineDistance",new at(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),po.copy(n.boundingSphere),po.applyMatrix4(i),po.radius+=r,e.ray.intersectsSphere(po)===!1)return;Mf.copy(i).invert(),na.copy(e.ray).applyMatrix4(Mf);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let x=f,p=m-1;x<p;x+=c){let g=h.getX(x),y=h.getX(x+1),b=mo(this,e,na,l,g,y);b&&t.push(b)}if(this.isLineLoop){let x=h.getX(m-1),p=h.getX(f),g=mo(this,e,na,l,x,p);g&&t.push(g)}}else{let f=Math.max(0,a.start),m=Math.min(d.count,a.start+a.count);for(let x=f,p=m-1;x<p;x+=c){let g=mo(this,e,na,l,x,x+1);g&&t.push(g)}if(this.isLineLoop){let x=mo(this,e,na,l,m-1,f);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function mo(s,e,t,n,i,r){let a=s.geometry.attributes.position;if(Uo.fromBufferAttribute(a,i),Fo.fromBufferAttribute(a,r),t.distanceSqToSegment(Uo,Fo,mc,Sf)>n)return;mc.applyMatrix4(s.matrixWorld);let l=e.ray.origin.distanceTo(mc);if(!(l<e.near||l>e.far))return{distance:l,point:Sf.clone().applyMatrix4(s.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:s}}var wf=new D,Tf=new D,Oo=class extends Mr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)wf.fromBufferAttribute(t,i),Tf.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+wf.distanceTo(Tf);e.setAttribute("lineDistance",new at(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Bo=class extends Mr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},ya=class extends un{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new fe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ef=new Le,xh=new yr,go=new Sn,xo=new D,Sr=class extends Rt{constructor(e=new ht,t=new ya){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),go.copy(n.boundingSphere),go.applyMatrix4(i),go.radius+=r,e.ray.intersectsSphere(go)===!1)return;Ef.copy(i).invert(),xh.copy(e.ray).applyMatrix4(Ef);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let m=d,x=f;m<x;m++){let p=c.getX(m);xo.fromBufferAttribute(u,p),Af(xo,p,l,i,e,t,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let m=d,x=f;m<x;m++)xo.fromBufferAttribute(u,m),Af(xo,m,l,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Af(s,e,t,n,i,r,a){let o=xh.distanceSqToPoint(s);if(o<t){let l=new D;xh.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var ni=class extends Xt{constructor(e,t,n,i,r,a,o,l,c){super(e,t,n,i,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var zo=class s extends ht{constructor(e=[new Se(0,-.5),new Se(.5,0),new Se(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=Wt(i,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/t,u=new D,d=new Se,f=new D,m=new D,x=new D,p=0,g=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:p=e[y+1].x-e[y].x,g=e[y+1].y-e[y].y,f.x=g*1,f.y=-p,f.z=g*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:l.push(x.x,x.y,x.z);break;default:p=e[y+1].x-e[y].x,g=e[y+1].y-e[y].y,f.x=g*1,f.y=-p,f.z=g*0,m.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(m)}for(let y=0;y<=t;y++){let b=n+y*h*i,v=Math.sin(b),C=Math.cos(b);for(let R=0;R<=e.length-1;R++){u.x=e[R].x*v,u.y=e[R].y,u.z=e[R].x*C,a.push(u.x,u.y,u.z),d.x=y/t,d.y=R/(e.length-1),o.push(d.x,d.y);let w=l[3*R+0]*v,T=l[3*R+1],M=l[3*R+0]*C;c.push(w,T,M)}}for(let y=0;y<t;y++)for(let b=0;b<e.length-1;b++){let v=b+y*e.length,C=v,R=v+e.length,w=v+e.length+1,T=v+1;r.push(C,R,T),r.push(w,T,R)}this.setIndex(r),this.setAttribute("position",new at(a,3)),this.setAttribute("uv",new at(o,2)),this.setAttribute("normal",new at(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.points,e.segments,e.phiStart,e.phiLength)}};var ts=class s extends ht{constructor(e=1,t=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],d=[],f=[],m=0,x=[],p=n/2,g=0;y(),a===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new at(u,3)),this.setAttribute("normal",new at(d,3)),this.setAttribute("uv",new at(f,2));function y(){let v=new D,C=new D,R=0,w=(t-e)/n;for(let T=0;T<=r;T++){let M=[],_=T/r,P=_*(t-e)+e;for(let V=0;V<=i;V++){let z=V/i,L=z*l+o,$=Math.sin(L),E=Math.cos(L);C.x=P*$,C.y=-_*n+p,C.z=P*E,u.push(C.x,C.y,C.z),v.set($,w,E).normalize(),d.push(v.x,v.y,v.z),f.push(z,1-_),M.push(m++)}x.push(M)}for(let T=0;T<i;T++)for(let M=0;M<r;M++){let _=x[M][T],P=x[M+1][T],V=x[M+1][T+1],z=x[M][T+1];(e>0||M!==0)&&(h.push(_,P,z),R+=3),(t>0||M!==r-1)&&(h.push(P,V,z),R+=3)}c.addGroup(g,R,0),g+=R}function b(v){let C=m,R=new Se,w=new D,T=0,M=v===!0?e:t,_=v===!0?1:-1;for(let V=1;V<=i;V++)u.push(0,p*_,0),d.push(0,_,0),f.push(.5,.5),m++;let P=m;for(let V=0;V<=i;V++){let L=V/i*l+o,$=Math.cos(L),E=Math.sin(L);w.x=M*E,w.y=p*_,w.z=M*$,u.push(w.x,w.y,w.z),d.push(0,_,0),R.x=$*.5+.5,R.y=E*.5*_+.5,f.push(R.x,R.y),m++}for(let V=0;V<i;V++){let z=C+V,L=P+V;v===!0?h.push(L,L+1,z):h.push(L+1,L,z),T+=3}c.addGroup(g,T,v===!0?1:2),g+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},As=class s extends ts{constructor(e=1,t=1,n=32,i=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,i,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new s(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},vh=class s extends ht{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let r=[],a=[];o(i),c(n),h(),this.setAttribute("position",new at(r,3)),this.setAttribute("normal",new at(r.slice(),3)),this.setAttribute("uv",new at(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let b=new D,v=new D,C=new D;for(let R=0;R<t.length;R+=3)f(t[R+0],b),f(t[R+1],v),f(t[R+2],C),l(b,v,C,y)}function l(y,b,v,C){let R=C+1,w=[];for(let T=0;T<=R;T++){w[T]=[];let M=y.clone().lerp(v,T/R),_=b.clone().lerp(v,T/R),P=R-T;for(let V=0;V<=P;V++)V===0&&T===R?w[T][V]=M:w[T][V]=M.clone().lerp(_,V/P)}for(let T=0;T<R;T++)for(let M=0;M<2*(R-T)-1;M++){let _=Math.floor(M/2);M%2===0?(d(w[T][_+1]),d(w[T+1][_]),d(w[T][_])):(d(w[T][_+1]),d(w[T+1][_+1]),d(w[T+1][_]))}}function c(y){let b=new D;for(let v=0;v<r.length;v+=3)b.x=r[v+0],b.y=r[v+1],b.z=r[v+2],b.normalize().multiplyScalar(y),r[v+0]=b.x,r[v+1]=b.y,r[v+2]=b.z}function h(){let y=new D;for(let b=0;b<r.length;b+=3){y.x=r[b+0],y.y=r[b+1],y.z=r[b+2];let v=p(y)/2/Math.PI+.5,C=g(y)/Math.PI+.5;a.push(v,1-C)}m(),u()}function u(){for(let y=0;y<a.length;y+=6){let b=a[y+0],v=a[y+2],C=a[y+4],R=Math.max(b,v,C),w=Math.min(b,v,C);R>.9&&w<.1&&(b<.2&&(a[y+0]+=1),v<.2&&(a[y+2]+=1),C<.2&&(a[y+4]+=1))}}function d(y){r.push(y.x,y.y,y.z)}function f(y,b){let v=y*3;b.x=e[v+0],b.y=e[v+1],b.z=e[v+2]}function m(){let y=new D,b=new D,v=new D,C=new D,R=new Se,w=new Se,T=new Se;for(let M=0,_=0;M<r.length;M+=9,_+=6){y.set(r[M+0],r[M+1],r[M+2]),b.set(r[M+3],r[M+4],r[M+5]),v.set(r[M+6],r[M+7],r[M+8]),R.set(a[_+0],a[_+1]),w.set(a[_+2],a[_+3]),T.set(a[_+4],a[_+5]),C.copy(y).add(b).add(v).divideScalar(3);let P=p(C);x(R,_+0,y,P),x(w,_+2,b,P),x(T,_+4,v,P)}}function x(y,b,v,C){C<0&&y.x===1&&(a[b]=y.x-1),v.x===0&&v.z===0&&(a[b]=C/2/Math.PI+.5)}function p(y){return Math.atan2(y.z,-y.x)}function g(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.vertices,e.indices,e.radius,e.details)}};var _a=class s extends vh{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}};var Ai=class s extends ht{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new D,d=new D,f=[],m=[],x=[],p=[];for(let g=0;g<=n;g++){let y=[],b=g/n,v=0;g===0&&a===0?v=.5/t:g===n&&l===Math.PI&&(v=-.5/t);for(let C=0;C<=t;C++){let R=C/t;u.x=-e*Math.cos(i+R*r)*Math.sin(a+b*o),u.y=e*Math.cos(a+b*o),u.z=e*Math.sin(i+R*r)*Math.sin(a+b*o),m.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),p.push(R+v,1-b),y.push(c++)}h.push(y)}for(let g=0;g<n;g++)for(let y=0;y<t;y++){let b=h[g][y+1],v=h[g][y],C=h[g+1][y],R=h[g+1][y+1];(g!==0||a>0)&&f.push(b,v,R),(g!==n-1||l<Math.PI)&&f.push(v,C,R)}this.setIndex(f),this.setAttribute("position",new at(m,3)),this.setAttribute("normal",new at(x,3)),this.setAttribute("uv",new at(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var mt=class extends un{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new fe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new fe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Zo,this.normalScale=new Se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},dn=class extends mt{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Se(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Wt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new fe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new fe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new fe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},wr=class extends un{static get type(){return"MeshPhongMaterial"}constructor(e){super(),this.isMeshPhongMaterial=!0,this.color=new fe(16777215),this.specular=new fe(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new fe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Zo,this.normalScale=new Se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.combine=qo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var ii=class extends un{static get type(){return"MeshLambertMaterial"}constructor(e){super(),this.isMeshLambertMaterial=!0,this.color=new fe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new fe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Zo,this.normalScale=new Se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.combine=qo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function vo(s,e,t){return!s||!t&&s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function uy(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function dy(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function Rf(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let l=0;l!==e;++l)i[a++]=s[o+l]}return i}function t0(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push.apply(t,a)),r=s[i++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=s[i++];while(r!==void 0)}var ns=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=t[++n],e<i)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let a=0;a!==i;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},yh=class extends ns{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:xd,endingEnd:xd}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,a=e+1,o=i[r],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case vd:r=e,o=2*t-n;break;case yd:r=i.length-2,o=t+i[r]-i[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case vd:a=e,l=2*n-t;break;case yd:a=1,l=n+i[1]-i[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(n-t)/(i-t),x=m*m,p=x*m,g=-d*p+2*d*x-d*m,y=(1+d)*p+(-1.5-2*d)*x+(-.5+d)*m+1,b=(-1-f)*p+(1.5+f)*x+.5*m,v=f*p-f*x;for(let C=0;C!==o;++C)r[C]=g*a[h+C]+y*a[c+C]+b*a[l+C]+v*a[u+C];return r}},_h=class extends ns{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(i-t),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},bh=class extends ns{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},In=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=vo(t,this.TimeBufferType),this.values=vo(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:vo(e.times,Array),values:vo(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new bh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new _h(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new yh(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case gr:t=this.InterpolantFactoryMethodDiscrete;break;case xr:t=this.InterpolantFactoryMethodLinear;break;case zl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return gr;case this.InterpolantFactoryMethodLinear:return xr;case this.InterpolantFactoryMethodSmooth:return zl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(i!==void 0&&uy(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===zl,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(i)l=!0;else{let u=o*n,d=u-n,f=u+n;for(let m=0;m!==n;++m){let x=t[u+m];if(x!==t[d+m]||x!==t[f+m]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*n,d=a*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};In.prototype.TimeBufferType=Float32Array;In.prototype.ValueBufferType=Float32Array;In.prototype.DefaultInterpolation=xr;var is=class extends In{constructor(e,t,n){super(e,t,n)}};is.prototype.ValueTypeName="bool";is.prototype.ValueBufferType=Array;is.prototype.DefaultInterpolation=gr;is.prototype.InterpolantFactoryMethodLinear=void 0;is.prototype.InterpolantFactoryMethodSmooth=void 0;var Ho=class extends In{};Ho.prototype.ValueTypeName="color";var Ri=class extends In{};Ri.prototype.ValueTypeName="number";var Mh=class extends ns{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(i-t),c=e*o;for(let h=c+o;c!==h;c+=4)Lt.slerpFlat(r,0,a,c-o,a,c,l);return r}},Ci=class extends In{InterpolantFactoryMethodLinear(e){return new Mh(this.times,this.values,this.getValueSize(),e)}};Ci.prototype.ValueTypeName="quaternion";Ci.prototype.InterpolantFactoryMethodSmooth=void 0;var ss=class extends In{constructor(e,t,n){super(e,t,n)}};ss.prototype.ValueTypeName="string";ss.prototype.ValueBufferType=Array;ss.prototype.DefaultInterpolation=gr;ss.prototype.InterpolantFactoryMethodLinear=void 0;ss.prototype.InterpolantFactoryMethodSmooth=void 0;var Ii=class extends In{};Ii.prototype.ValueTypeName="vector";var Vo=class{constructor(e="",t=-1,n=[],i=Up){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=Gn(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(py(n[a]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,a=n.length;r!==a;++r)t.push(In.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);let h=dy(l);l=Rf(l,1,h),c=Rf(c,1,h),!i&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new Ri(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],h=c.name.match(r);if(h&&h.length>1){let u=h[1],d=i[u];d||(i[u]=d=[]),d.push(c)}}let a=[];for(let o in i)a.push(this.CreateFromMorphTargetSequence(o,i[o],t,n));return a}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,d,f,m,x){if(f.length!==0){let p=[],g=[];t0(f,p,g,m),p.length!==0&&x.push(new u(d,p,g))}},i=[],r=e.name||"default",a=e.fps||30,o=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let u=0;u<c.length;u++){let d=c[u].keys;if(!(!d||d.length===0))if(d[0].morphTargets){let f={},m;for(m=0;m<d.length;m++)if(d[m].morphTargets)for(let x=0;x<d[m].morphTargets.length;x++)f[d[m].morphTargets[x]]=-1;for(let x in f){let p=[],g=[];for(let y=0;y!==d[m].morphTargets.length;++y){let b=d[m];p.push(b.time),g.push(b.morphTarget===x?1:0)}i.push(new Ri(".morphTargetInfluence["+x+"]",p,g))}l=f.length*a}else{let f=".bones["+t[u].name+"]";n(Ii,f+".position",d,"pos",i),n(Ci,f+".quaternion",d,"rot",i),n(Ii,f+".scale",d,"scl",i)}}return i.length===0?null:new this(r,l,i,o)}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function fy(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Ri;case"vector":case"vector2":case"vector3":case"vector4":return Ii;case"color":return Ho;case"quaternion":return Ci;case"bool":case"boolean":return is;case"string":return ss}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function py(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=fy(s.type);if(s.times===void 0){let t=[],n=[];t0(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}var Yi={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}},Sh=class{constructor(e,t,n){let i=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){o++,r===!1&&i.onStart!==void 0&&i.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],m=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null}}},my=new Sh,Pi=class{constructor(e){this.manager=e!==void 0?e:my,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Pi.DEFAULT_MATERIAL_NAME="__DEFAULT";var bi={},wh=class extends Error{constructor(e,t){super(e),this.response=t}},ba=class extends Pi{constructor(e){super(e)}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Yi.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(bi[e]!==void 0){bi[e].push({onLoad:t,onProgress:n,onError:i});return}bi[e]=[],bi[e].push({onLoad:t,onProgress:n,onError:i});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream=="undefined"||c.body===void 0||c.body.getReader===void 0)return c;let h=bi[e],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,m=f!==0,x=0,p=new ReadableStream({start(g){y();function y(){u.read().then(({done:b,value:v})=>{if(b)g.close();else{x+=v.byteLength;let C=new ProgressEvent("progress",{lengthComputable:m,loaded:x,total:f});for(let R=0,w=h.length;R<w;R++){let T=h[R];T.onProgress&&T.onProgress(C)}g.enqueue(v),y()}},b=>{g.error(b)})}}});return new Response(p)}else throw new wh(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o===void 0)return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(o),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(m=>f.decode(m))}}}).then(c=>{Yi.add(e,c);let h=bi[e];delete bi[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onLoad&&f.onLoad(c)}}).catch(c=>{let h=bi[e];if(h===void 0)throw this.manager.itemError(e),c;delete bi[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var Th=class extends Pi{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Yi.get(e);if(a!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a;let o=da("img");function l(){h(),Yi.add(e,this),t&&t(this),r.manager.itemEnd(e)}function c(u){h(),i&&i(u),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(e),o.src=e,o}};var Go=class extends Pi{constructor(e){super(e)}load(e,t,n,i){let r=new Xt,a=new Th(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},Tr=class extends Rt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new fe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Er=class extends Tr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Rt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new fe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},gc=new Le,Cf=new D,If=new D,Ma=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Se(512,512),this.map=null,this.mapPass=null,this.matrix=new Le,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new pa,this._frameExtents=new Se(1,1),this._viewportCount=1,this._viewports=[new Ve(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Cf.setFromMatrixPosition(e.matrixWorld),t.position.copy(Cf),If.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(If),t.updateMatrixWorld(),gc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(gc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(gc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Eh=class extends Ma{constructor(){super(new Et(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=vr*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Wo=class extends Tr{constructor(e,t,n=0,i=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Rt.DEFAULT_UP),this.updateMatrix(),this.target=new Rt,this.distance=n,this.angle=i,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Eh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Pf=new Le,ia=new D,xc=new D,Ah=class extends Ma{constructor(){super(new Et(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Se(4,2),this._viewportCount=6,this._viewports=[new Ve(2,1,1,1),new Ve(0,1,1,1),new Ve(3,1,1,1),new Ve(1,1,1,1),new Ve(3,0,1,1),new Ve(1,0,1,1)],this._cubeDirections=[new D(1,0,0),new D(-1,0,0),new D(0,0,1),new D(0,0,-1),new D(0,1,0),new D(0,-1,0)],this._cubeUps=[new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,0,1),new D(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),ia.setFromMatrixPosition(e.matrixWorld),n.position.copy(ia),xc.copy(n.position),xc.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(xc),n.updateMatrixWorld(),i.makeTranslation(-ia.x,-ia.y,-ia.z),Pf.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Pf)}},Ar=class extends Tr{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Ah}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Rh=class extends Ma{constructor(){super(new Qn(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Li=class extends Tr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Rt.DEFAULT_UP),this.updateMatrix(),this.target=new Rt,this.shadow=new Rh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var rs=class{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder!="undefined")return new TextDecoder().decode(e);let t="";for(let n=0,i=e.length;n<i;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},Xo=class extends ht{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var $o=class extends Pi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap=="undefined"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch=="undefined"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Yi.get(e);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(c=>{t&&t(c),r.manager.itemEnd(e)}).catch(c=>{i&&i(c)});return}return setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a}let o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader;let l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Yi.add(e,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){i&&i(c),Yi.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});Yi.add(e,l),r.manager.itemStart(e)}};var Vh="\\[\\]\\.:\\/",gy=new RegExp("["+Vh+"]","g"),Gh="[^"+Vh+"]",xy="[^"+Vh.replace("\\.","")+"]",vy=/((?:WC+[\/:])*)/.source.replace("WC",Gh),yy=/(WCOD+)?/.source.replace("WCOD",xy),_y=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Gh),by=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Gh),My=new RegExp("^"+vy+yy+_y+by+"$"),Sy=["material","materials","bones","map"],Ch=class{constructor(e,t,n){let i=n||vt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},vt=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(gy,"")}static parseTrackName(e){let t=My.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);Sy.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[i];if(a===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};vt.Composite=Ch;vt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};vt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};vt.prototype.GetterByBindingType=[vt.prototype._getValue_direct,vt.prototype._getValue_array,vt.prototype._getValue_arrayElement,vt.prototype._getValue_toArray];vt.prototype.SetterByBindingTypeAndVersioning=[[vt.prototype._setValue_direct,vt.prototype._setValue_direct_setNeedsUpdate,vt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_array,vt.prototype._setValue_array_setNeedsUpdate,vt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_arrayElement,vt.prototype._setValue_arrayElement_setNeedsUpdate,vt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_fromArray,vt.prototype._setValue_fromArray_setNeedsUpdate,vt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var $_=new Float32Array(1);typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ih}}));typeof window!="undefined"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ih);var Cs={sparrow:{L:14.45,radome:1.5,body:[[0,-.12,.02,.02,.02],[.6,-.1,.16,.14,.14],[1.5,-.06,.3,.27,.26],[2.6,0,.4,.36,.38],[3.6,.02,.45,.44,.46],[4.8,.03,.48,.52,.5,2.2,2.6],[6,.04,.54,.6,.52,2.2,3],[7.4,.05,.62,.6,.52,2.4,3],[8.8,.05,.58,.57,.5,2.4,3],[10.2,.05,.58,.54,.46,2.4,2.8],[11.6,.05,.66,.48,.44,2.6,2.8],[12.9,.05,.66,.4,.4,2.8,2.8],[13.7,.05,.62,.33,.35,3,3]],nac:[{x:.6,open:1,rake:.1,sec:[[5.4,0,0,.15,.33,.33,3,3],[6.3,.03,0,.19,.38,.36,3,3],[8,-.03,0,.17,.34,.34],[9.6,-.16,0,.1,.25,.25]]}],wing:[[.45,4.9,10.35,-.18,.24],[.95,6.6,10.3,-.18,.2],[1.06,6.98,10.25,-.18,.17],[3.95,8.82,9.78,-.18,.06]],stab:[[.5,11.55,13.8,-.12,.11],[2.15,12.75,13.65,-.28,.05]],fins:[{x:0,y:.42,cant:0,st:[[0,9.6,13.95,.2],[.4,11,13.95,.14],[2.05,12.35,13.75,.06]]}],canopy:[[3.25,.36,.03,.02],[3.8,.36,.29,.32],[4.4,.38,.34,.5],[5.1,.43,.31,.42],[6,.52,.18,.15],[6.7,.58,.04,.02]],bows:[3.95],noz:[{x:.32,y:.04,s0:13.55,s1:14.4,r0:.31,r1:.24}],pitot:.9,stores:[[0,0,"tip"],[2.2,8.7,"bomb"]]},kite:{L:15.03,radome:1.9,body:[[0,0,.02,.02,.02],[1,.02,.2,.2,.2],[2.2,.05,.38,.36,.38],[3.4,.06,.48,.46,.5],[4.8,.06,.55,.6,.55],[6,.06,.6,.64,.58],[8,.05,.6,.63,.6],[10,.03,.63,.6,.6],[12,0,.62,.58,.58],[13.6,0,.56,.54,.54],[14.3,0,.5,.5,.5]],nac:[{x:.62,open:1,cone:.24,sec:[[4.5,0,0,.26,.47,.47],[5.5,.04,0,.32,.51,.51],[7.5,0,0,.3,.48,.48],[10,-.17,0,.22,.4,.4]]}],wing:[[.35,4.9,13.35,-.36,.36],[.72,5.6,13.25,-.37,.3],[4.11,11.95,12.8,-.34,.05]],fins:[{x:0,y:.48,cant:0,st:[[0,7.6,13.95,.22],[.5,9.6,13.95,.16],[2.6,12.35,13.75,.06]]}],canopy:[[2.65,.36,.03,.02],[3.25,.35,.29,.3],[3.9,.37,.34,.46],[4.7,.45,.29,.34],[5.5,.56,.14,.12],[6,.63,.03,.02]],bows:[3.4,4.6],noz:[{x:0,y:0,s0:14.1,s1:15.03,r0:.5,r1:.42}],pitot:.8,stores:[[2.4,11.2,"aam"],[1.5,9.6,"tank"]]},kestrel:{L:15.03,radome:1.75,gold:1,body:[[0,-.14,.02,.02,.02],[.8,-.1,.2,.19,.19],[1.8,-.02,.36,.34,.34],[2.8,.04,.46,.42,.44],[4,.1,.54,.42,.46],[5.2,.12,.62,.54,.5,2,2.4],[6.4,.12,.74,.66,.52,1.8,2.6],[8,.1,.84,.66,.54,1.8,2.6],[10,.06,.82,.62,.6,1.9,2.4],[11.6,.04,.74,.6,.62],[13,.02,.66,.6,.61],[13.9,0,.58,.57,.57]],nac:[{x:0,open:1,rake:.3,sec:[[4.25,0,-.8,.6,.28,.36,3,2.3],[5.2,0,-.78,.66,.36,.42,3,2.3],[6.8,0,-.66,.66,.42,.5,2.6,2.2],[9,0,-.48,.62,.4,.5],[11.8,0,-.18,.5,.3,.42]]}],wing:[[.45,3.2,14,.07,.46],[.74,4.1,13.95,.07,.36],[.98,5.3,13.9,.07,.26],[1.14,6.3,13.1,.07,.23],[1.3,6.62,10.75,.07,.21],[4.72,9.5,10.55,.06,.06]],stab:[[.95,11.65,14.3,.02,.15],[2.8,13.2,14.2,-.28,.05]],fins:[{x:0,y:.55,cant:0,st:[[0,8.2,14.2,.32],[.36,9.5,14.2,.26],[.5,10.1,13.75,.17],[3.05,12.95,14.05,.06]]}],vent:[{x:.5,y:-.5,cant:15,st:[[0,11.1,13.05,.06],[.6,11.75,12.95,.04]]}],canopy:[[1.9,.3,.03,.02],[2.5,.36,.28,.26],[3.2,.42,.38,.5],[3.9,.46,.41,.6],[4.7,.55,.37,.48],[5.5,.65,.23,.22],[6.2,.75,.04,.02]],bows:[4.72],noz:[{x:0,y:0,s0:13.8,s1:14.95,r0:.57,r1:.45}],pitot:.6,stores:[[0,0,"tip"],[3.7,9.4,"aam"],[2.7,9,"bvr"],[1.75,8.6,"tank"]]},javelin:{L:14.6,radome:.55,openNose:1,spike:.27,body:[[0,0,.43,.43,.43],[1,0,.53,.53,.53],[2.5,.02,.6,.6,.6],[4,.03,.62,.66,.62,1.9,2],[5.4,.03,.62,.8,.62,1.55,2],[7,.03,.63,.82,.62,1.5,2],[9,.03,.64,.76,.62,1.55,2],[11,.01,.63,.66,.61,1.8,2],[12.6,0,.6,.6,.59],[13.9,0,.53,.52,.52]],wing:[[.45,5.4,11.05,-.1,.28],[.65,5.8,11,-.1,.24],[3.58,10.35,10.85,-.2,.05]],stab:[[.5,11.4,14,-.08,.12],[1.87,13.45,14.35,-.08,.05]],fins:[{x:0,y:.48,cant:0,st:[[0,8.6,14.3,.28],[.6,10.7,14.35,.18],[2.4,13.25,14.6,.06]]}],vent:[{x:0,y:-.5,cant:0,st:[[0,10.8,13.5,.07],[.55,11.6,13.4,.04]]}],canopy:[[2.55,.5,.03,.02],[3.1,.5,.29,.2],[3.65,.52,.34,.36],[4.35,.58,.31,.34],[5.2,.7,.2,.18],[5.8,.78,.08,.04]],bows:[3.25,4.35],noz:[{x:0,y:0,s0:13.8,s1:14.6,r0:.5,r1:.43}],pitot:1.3,pitotY:.42,stores:[[1.9,9.7,"aam"],[2.7,10.2,"aam"]]},bulldog:{L:16.26,radome:.4,gun:1,body:[[0,-.18,.22,.22,.22],[.4,-.14,.42,.42,.42],[1.4,-.05,.57,.62,.62,2.2,2.4],[2.6,0,.64,.74,.72,2.4,2.8],[4,.02,.66,.8,.74,2.4,3],[6.5,.02,.66,.82,.74,2.4,3],[9.2,.05,.64,.78,.7,2.4,3],[12,.2,.5,.62,.52,2.2,2.6],[14.4,.38,.32,.38,.3],[16.26,.48,.1,.12,.12]],nac:[{x:1.34,open:1,fan:1,sec:[[8.35,0,1.18,.66,.66,.66],[9,0,1.18,.74,.74,.74],[10.4,0,1.2,.73,.73,.73],[11.6,0,1.24,.6,.6,.6],[12.2,0,1.26,.5,.5,.5]]}],pods:[{x:2.75,y:-.78,r:.27,s0:4.6,s1:9.7}],wing:[[.4,5.85,9.25,-.52,.56],[2.9,5.95,9.2,-.52,.5],[3.3,6,9.15,-.49,.48],[8.2,6.75,8.75,.16,.3],[8.62,7,8.65,.1,.24],[8.77,7.4,8.5,-.12,.12]],stab:[[.1,13.55,15.55,.36,.24],[2.87,13.75,15.45,.36,.17]],fins:[{x:2.87,y:-.05,cant:0,st:[[0,13.7,15.6,.1],[.35,13.35,15.8,.16],[1.6,13.7,15.75,.14],[2.45,14.1,15.5,.08]]}],link:[{x0:.4,x1:.95,y0:.62,y1:1.05,le:9.1,te:11.6,t:.3}],canopy:[[1.45,.42,.04,.02],[2,.48,.38,.34],[2.7,.56,.45,.62],[3.4,.62,.45,.6],[4.15,.7,.34,.36],[4.8,.78,.08,.05]],bows:[2.3],noz:[{x:1.34,y:1.26,s0:12.05,s1:12.45,r0:.5,r1:.42,kind:"fan"}],stores:[[6.6,7.6,"aam"],[5.6,7.5,"agm"],[4.6,7.4,"agm"],[3.8,7.3,"bomb"],[1.7,7.3,"bomb"]]},spook:{L:19.2,radome:2.3,body:[[0,-.36,.02,.02,.02],[1,-.3,.32,.3,.32],[2.2,-.2,.5,.5,.54],[3.6,-.06,.62,.62,.72],[5.4,.06,.72,.8,.8],[7.4,.1,.85,.88,.7,2,3],[10,.1,1.12,.78,.7,2.1,3.4],[12.6,.08,1.08,.68,.68,2.3,3],[14.2,.1,.85,.62,.5,2.2,2.6],[15.4,.16,.6,.56,.24],[17,.24,.38,.44,.22],[18.5,.3,.2,.28,.18],[19.2,.3,.08,.12,.1]],nac:[{x:1.02,open:1,rake:.1,split:.95,sec:[[6.1,0,.02,.27,.53,.57,4,4],[7.4,.04,0,.37,.57,.61,4,4],[9.5,.02,-.02,.38,.56,.6,3.4,3.4],[12,-.2,-.1,.42,.5,.5,2.6,2.6],[14.2,-.46,-.28,.5,.5,.5]]}],wing:[[.6,6.9,13.45,-.46,.46],[1.35,7.95,13.4,-.46,.38],[4.05,10.75,13.15,-.43,.18],[4.07,10.45,13.15,-.43,.18],[5.87,12.05,13.15,-.03,.07]],stab:[[.3,16,18.4,.25,.18],[2.7,17.9,18.95,-.74,.05]],fins:[{x:0,y:.6,cant:0,st:[[0,11.8,18.5,.3],[.5,14.3,18.55,.24],[2.05,16.95,18.75,.08]]}],canopy:[[2.85,.4,.03,.02],[3.6,.46,.38,.32],[4.4,.54,.45,.5],[5.6,.64,.45,.52],[6.7,.74,.4,.42],[7.8,.88,.22,.18],[8.6,.95,.04,.02]],bows:[3.8,5.05,5.4,6.75],noz:[{x:.52,y:-.3,s0:14,s1:15.35,r0:.52,r1:.42}],pitot:.5,stores:[[2.2,10.9,"bvr"],[3.9,11.7,"tank"]]},tempest:{L:19.1,radome:2.1,body:[[0,-.28,.02,.02,.02],[1,-.22,.26,.25,.24],[2.2,-.1,.44,.42,.4],[3.6,0,.55,.52,.54],[5,.08,.62,.62,.66],[6.6,.12,.66,.74,.62],[8.5,.12,.74,.76,.42,1.9,2.6],[10.5,.1,.9,.58,.28,1.9,3],[13,.08,.95,.4,.24,2.2,3],[15.5,.05,.9,.26,.22,2.6,3.4],[17.2,0,.78,.15,.17,3.4,3.4],[18.6,-.02,.6,.06,.06,4,4]],nac:[{x:1.5,open:1,rake:.95,sec:[[6.95,0,-.06,.45,.58,.72,7,7],[8.2,0,-.06,.49,.6,.76,6,6],[10,-.02,-.08,.55,.6,.76,4.4,4.4],[12.5,-.04,-.1,.62,.62,.72,3,3],[15,-.06,-.08,.64,.62,.64,2.2,2.2],[16.9,-.08,-.05,.6,.6,.6]]}],wing:[[.45,5.3,14.7,.13,.5],[1.1,6.5,14.7,.15,.46],[2,8.4,14.6,.17,.42],[2.95,10.3,13.9,.17,.32]],swing:{px:2.75,ps:11.3,st:[[2.15,9.75,13.35,.17,.26],[3.2,10.1,13.4,.17,.24],[9.45,12.35,13.5,.1,.09],[9.77,12.65,13.5,.1,.05]]},stab:[[2,14.7,17.5,-.04,.18],[2.6,15.2,18,-.05,.16],[4.98,17.9,18.95,-.12,.05]],fins:[{x:1.6,y:.42,cant:5,st:[[0,12.8,17.2,.24],[.4,13.6,17.2,.18],[2.72,16.1,17.55,.06]]}],vent:[{x:1.72,y:-.62,cant:12,st:[[0,14.3,16.4,.06],[.52,14.9,16.3,.04]]}],canopy:[[2.95,.34,.03,.02],[3.6,.38,.34,.32],[4.4,.44,.44,.56],[5.4,.5,.47,.65],[6.4,.56,.43,.58],[7.4,.68,.27,.28],[8.2,.8,.05,.03]],bows:[3.85,5.55],seats:2,noz:[{x:1.42,y:-.05,s0:16.8,s1:18,r0:.63,r1:.5}],pitot:.5,stores:[[2.45,11,"bvr"]]},fulmar:{L:16.9,radome:2,irst:1,body:[[0,-.32,.02,.02,.02],[.9,-.26,.24,.23,.23],[2,-.12,.42,.4,.4],[3.2,0,.52,.5,.5],[4.6,.1,.58,.6,.56],[6,.16,.62,.68,.5],[8,.18,.7,.68,.35,1.9,2.6],[10,.16,.8,.52,.28,2,3],[12,.12,.8,.38,.24,2.2,3],[14,.06,.62,.24,.2,3,3],[15.5,.02,.46,.08,.08,4,4]],nac:[{x:1.02,open:1,rake:.8,sec:[[6.2,0,-.55,.4,.42,.42,7,7],[7.4,0,-.52,.46,.48,.48,6,6],[9.5,0,-.4,.52,.52,.52,4.4,4.4],[12,-.02,-.22,.56,.54,.54,2.6,2.6],[14.6,-.06,-.08,.53,.52,.52]]}],wing:[[.45,4.1,15.2,.09,.36],[.85,4.9,15.2,.09,.34],[1.3,6.3,15.1,.09,.32],[1.68,7.8,14.6,.09,.3],[2.02,8.35,12.95,.08,.24],[5.68,11.65,12.9,0,.06]],stab:[[1.45,13,15.9,-.02,.17],[3.89,15.65,16.75,-.1,.05]],fins:[{x:1.52,y:.12,cant:6,st:[[0,9.6,15.25,.22],[.5,11.8,15.25,.17],[2.65,14.35,15.55,.05]]}],canopy:[[2.45,.26,.03,.02],[3.1,.34,.31,.32],[3.8,.42,.38,.5],[4.6,.52,.36,.44],[5.5,.66,.22,.22],[6.3,.78,.04,.02]],bows:[3.35,4.7],noz:[{x:.96,y:-.08,s0:14.5,s1:15.65,r0:.53,r1:.43}],pitot:.7,stores:[[2.75,10.6,"bvr"],[3.75,11.2,"aam"],[4.75,11.7,"aam"]]},rapier:{L:14.1,radome:1.7,body:[[0,-.05,.02,.02,.02],[.8,-.02,.2,.19,.19],[1.9,.04,.36,.35,.36],[3,.08,.45,.44,.5],[4.4,.1,.5,.58,.58,2,2.6],[6,.1,.62,.68,.6,1.9,3],[8,.08,.72,.66,.6,2,3],[10,.05,.72,.62,.6,2.1,2.6],[12,0,.63,.57,.56],[13.1,0,.54,.52,.52]],nac:[{x:.72,open:1,rake:.12,sec:[[4.5,0,-.04,.23,.44,.44,6,6],[5.4,.03,-.04,.29,.47,.49,6,6],[7,0,-.03,.29,.46,.5,4.4,4.4],[9.2,-.16,0,.24,.4,.46,3,3]]}],can:[[.7,4.85,7.1,.34,.17],[2.05,6.6,7.35,.4,.05]],wing:[[.55,6.5,12.75,0,.34],[.95,7.3,12.65,0,.28],[2.7,9.8,12.52,-.03,.16],[2.72,9.55,12.52,-.03,.16],[4,11.25,12.42,-.06,.05]],fins:[{x:0,y:.5,cant:0,st:[[0,8.2,13.05,.26],[.45,9.7,13.05,.19],[2.8,12.05,13.45,.06]]}],canopy:[[2.15,.34,.03,.02],[2.8,.38,.3,.32],[3.5,.43,.36,.5],[4.3,.52,.34,.42],[5.2,.63,.2,.18],[5.9,.72,.04,.02]],bows:[3],noz:[{x:0,y:0,s0:13,s1:14.1,r0:.53,r1:.42}],pitot:.6,stores:[[0,0,"tip"],[2.9,10.9,"bvr"],[1.9,10.2,"tank"]]},aquila:{L:19.43,radome:2.2,gold:0,body:[[0,-.15,.02,.02,.02],[1,-.12,.3,.28,.28],[2.4,-.02,.52,.5,.5],[4,.06,.64,.64,.64],[5.8,.1,.7,.78,.68],[7.6,.12,.78,.84,.62],[10,.12,1,.72,.5,2,4],[13,.1,1.05,.56,.5,2.4,5],[15.6,.06,.95,.44,.42,3,5],[17.3,.04,.6,.28,.28,4,4]],nac:[{x:1.27,open:1,rake:1.15,sec:[[6.3,0,0,.4,.62,.66,8,8],[7.8,0,0,.46,.66,.7,7,7],[10,0,-.02,.54,.6,.7,6,6],[13,-.12,-.04,.64,.57,.64,4,4],[15.6,-.42,-.02,.66,.58,.6,2.4,2.4],[17,-.52,0,.61,.6,.6]]}],pods:[{x:1.78,y:.05,r:.2,s0:12.9,s1:18.8,flat:1.4}],wing:[[1,7.9,15,.33,.46],[1.65,8.5,14.85,.33,.38],[5.65,12.35,14.35,.24,.11],[6.52,13.65,14.35,.22,.05]],stab:[[1.75,15.2,18.3,.05,.17],[2.95,16.65,18.9,.05,.12],[2.97,16.35,18.9,.05,.12],[4.3,17.85,19.43,.05,.05]],fins:[{x:1.74,y:.18,cant:0,st:[[0,13,17.6,.22],[.4,13.9,17.6,.18],[3.2,16.55,17.95,.06]]}],canopy:[[2.95,.38,.03,.02],[3.7,.46,.4,.4],[4.6,.54,.49,.67],[5.5,.62,.47,.6],[6.6,.78,.31,.32],[7.6,.94,.05,.03]],bows:[4,5.95],noz:[{x:.75,y:0,s0:16.9,s1:18.15,r0:.61,r1:.48}],pitot:.4,stores:[[2.95,11.2,"tank"],[2.55,11,"aam"],[3.4,11.4,"aam"]]},oasis:{L:14.36,radome:1.8,probe:1,body:[[0,0,.02,.02,.02],[.9,.02,.22,.22,.22],[2,.06,.4,.38,.4],[3.2,.08,.48,.48,.52],[4.6,.08,.54,.64,.58],[6,.08,.6,.68,.6],[8,.06,.65,.66,.62],[10,.04,.67,.61,.6],[12,0,.62,.56,.56],[13.3,0,.54,.52,.52]],nac:[{x:.64,open:1,cone:.24,sec:[[4.5,0,0,.26,.47,.49],[5.6,.05,0,.32,.51,.53],[7.5,.02,0,.31,.48,.5],[10,-.18,0,.22,.4,.4]]}],can:[[.85,4.95,5.85,.36,.05],[1.22,5.6,5.9,.43,.03]],wing:[[.45,5.1,12.8,-.3,.36],[.82,5.85,12.7,-.31,.3],[4.56,11.7,12.35,-.28,.05]],fins:[{x:0,y:.5,cant:0,st:[[0,7,13.25,.26],[.55,9.3,13.25,.18],[2.95,12.05,13.55,.06]]}],canopy:[[2.25,.36,.03,.02],[2.9,.4,.31,.32],[3.6,.45,.36,.5],[4.4,.54,.33,.4],[5.3,.66,.18,.16],[6,.74,.04,.02]],bows:[3.05,4.3],noz:[{x:0,y:0,s0:13.2,s1:14.3,r0:.53,r1:.42}],pitot:.7,stores:[[3.3,11.3,"aam"],[2.2,10.4,"tank"]]},stormbird:{L:17.07,radome:1.9,body:[[0,-.24,.02,.02,.02],[.9,-.2,.24,.23,.23],[2,-.08,.42,.4,.4],[3.2,0,.52,.52,.52],[4.8,.06,.58,.64,.6],[6.5,.08,.62,.74,.56],[8.5,.08,.76,.74,.5,1.9,3],[10.5,.06,.95,.62,.55,2.1,3],[12.5,.04,.98,.57,.55,2.4,2.8],[14.5,.02,.9,.48,.5,2.6,2.6],[15.8,0,.84,.43,.43,2.8,2.8]],nac:[{x:1,open:1,rake:.38,sec:[[7.5,0,-.28,.37,.4,.42,2.8,2.8],[8.8,.02,-.26,.43,.44,.46,2.8,2.8],[10.5,-.06,-.22,.46,.44,.46,2.6,2.6],[13.2,-.34,-.1,.44,.42,.42]]}],wing:[[.4,4,13.05,.22,.34],[.72,4.7,13.05,.22,.32],[1.02,5.7,13.05,.22,.3],[1.28,7.2,13,.21,.28],[1.46,8.5,12.95,.2,.26],[1.66,8.95,12.9,.2,.23],[4.1,10.2,12.8,.12,.14],[4.12,9.98,12.8,.12,.14],[5.72,10.85,12.6,.05,.06]],stab:[[.85,13.5,16.05,-.05,.17],[3.5,15.9,17.05,-.16,.05]],fins:[{x:.86,y:.42,cant:20,st:[[0,9.9,14.2,.24],[.4,10.8,14.1,.18],[2.85,13,14.7,.06]]}],canopy:[[2.65,.32,.03,.02],[3.3,.38,.34,.34],[4.1,.45,.42,.56],[5,.54,.4,.5],[6,.68,.24,.24],[6.9,.8,.04,.02]],bows:[3.55],noz:[{x:.46,y:0,s0:15.6,s1:16.85,r0:.45,r1:.35}],pitot:.4,stores:[[0,0,"tip"],[3.4,11.2,"bvr"],[2.3,10.8,"tank"]]},cobra:{L:21.9,radome:2.7,irst:1,body:[[0,-.8,.02,.02,.02],[1.2,-.66,.3,.28,.28],[2.6,-.42,.5,.48,.48],[4,-.17,.6,.6,.6],[5.6,.02,.68,.72,.68],[7.4,.14,.74,.86,.62],[9.5,.18,.86,.84,.42,1.9,2.6],[12,.16,1.1,.62,.34,1.9,3],[14.5,.12,1.1,.46,.3,2.2,3],[17,.08,.85,.36,.3,2.6,3],[19.2,.05,.4,.28,.28],[21,.05,.22,.2,.2],[21.9,.05,.13,.13,.13]],nac:[{x:1.3,open:1,rake:1,sec:[[9,0,-.74,.5,.46,.54,7,7],[10.6,0,-.68,.58,.54,.6,6,6],[13,0,-.5,.66,.6,.64,4,4],[16,0,-.3,.68,.62,.62,2.4,2.4],[18.4,-.03,-.14,.62,.6,.6]]}],wing:[[.55,5.4,19.2,.13,.54],[1,6.5,19.2,.13,.5],[1.5,8.1,19.1,.13,.46],[2.1,9.95,18.8,.11,.42],[2.75,10.95,16.5,.1,.32],[7.1,14.95,16.75,0,.09],[7.35,15.3,16.75,0,.05]],stab:[[2.05,16.3,19.8,0,.22],[2.6,16.9,20.1,0,.18],[4.94,19.2,20.7,0,.06]],fins:[{x:2.2,y:.12,cant:0,st:[[0,12.9,19.2,.28],[.5,14.8,19.2,.2],[3.2,17.85,19.65,.06]]}],canopy:[[3.5,.12,.03,.02],[4.3,.25,.36,.34],[5.1,.37,.43,.54],[6,.5,.41,.5],[7.1,.7,.26,.28],[8.1,.9,.04,.02]],bows:[4.6],noz:[{x:1.27,y:-.14,s0:18.2,s1:19.55,r0:.61,r1:.5}],pitot:.7,stores:[[0,0,"tip"],[5.9,14.7,"aam"],[4.8,14,"bvr"],[3.6,13.3,"bvr"]]},cyclone:{L:15.96,radome:1.9,irst:1,body:[[0,.05,.02,.02,.02],[1,.06,.25,.23,.25],[2.2,.08,.42,.4,.44],[3.4,.1,.5,.5,.54],[5,.12,.58,.68,.48,2,3],[7,.12,.76,.74,.62,1.9,3.4],[9.5,.1,.92,.7,.68,2.2,3.6],[12,.06,.92,.61,.62,2.6,3.2],[14,.02,.88,.5,.5,3,3],[14.9,0,.84,.46,.46,3.2,3.2]],nac:[{x:0,open:1,rake:.4,smile:.2,duct2:1,sec:[[4.85,0,-.76,.94,.24,.3,8,5],[6,0,-.74,.97,.32,.34,7,5],[8,0,-.62,.95,.4,.42,6,5],[10.8,0,-.4,.84,.4,.42,4,4]]}],can:[[.38,2.95,4.6,.02,.13],[2,4.65,5.2,-.26,.04]],wing:[[.65,5.9,14.05,-.14,.38],[1.05,6.95,13.98,-.15,.32],[5.1,12.3,13.52,-.2,.07]],pods:[{x:5.25,y:-.2,r:.14,s0:10.6,s1:14.3}],fins:[{x:0,y:.6,cant:0,st:[[0,8.4,14.45,.34],[.55,9.8,14.45,.24],[2.95,13.05,14.65,.07]]}],canopy:[[2.25,.4,.03,.02],[2.9,.44,.34,.34],[3.7,.49,.42,.55],[4.6,.58,.4,.48],[5.6,.72,.24,.22],[6.4,.82,.04,.02]],bows:[3.15],noz:[{x:.47,y:0,s0:14.7,s1:15.9,r0:.45,r1:.36}],pitot:.3,stores:[[4.3,12.6,"aam"],[3.3,12,"bvr"],[2.2,11.3,"tank"]]},squall:{L:15.27,radome:1.5,probe:1,irst:1,body:[[0,-.1,.02,.02,.02],[.9,-.06,.24,.22,.23],[2,.02,.42,.38,.42],[3.2,.08,.52,.48,.54],[4.8,.1,.62,.66,.56,1.9,2.6],[6.5,.1,.78,.72,.6,1.8,3],[8.5,.08,.94,.68,.66,2,3],[11,.05,.94,.6,.62,2.4,3],[13.2,.02,.88,.5,.5,3,3],[14.2,0,.82,.46,.46,3.2,3.2]],nac:[{x:.78,open:1,rake:-.12,sec:[[5,0,-.42,.37,.38,.38,2.8,2.4],[6.2,.05,-.4,.43,.42,.42,2.8,2.4],[8,.02,-.34,.43,.42,.42,2.6,2.6],[10.8,-.16,-.2,.38,.36,.36]]}],can:[[.65,4.75,7,.42,.2],[1.05,5.1,7.15,.45,.17],[2.65,6.95,7.6,.53,.05]],wing:[[.65,6,13.25,.03,.4],[1.1,7.2,13.15,.02,.33],[5.2,11.95,12.85,-.06,.06]],fins:[{x:0,y:.52,cant:0,st:[[0,8.3,13.75,.3],[.5,9.8,13.75,.2],[2.8,12.65,14.15,.06]]}],canopy:[[2.15,.34,.03,.02],[2.9,.42,.34,.34],[3.7,.49,.4,.53],[4.6,.6,.36,.44],[5.6,.73,.2,.18],[6.3,.81,.04,.02]],bows:[3.2],noz:[{x:.45,y:0,s0:14,s1:15.2,r0:.44,r1:.35}],stores:[[0,0,"tip"],[3.6,11.7,"bvr"],[2.3,10.9,"tank"]]},bolt:{L:15.7,radome:1.6,gold:1,stealth:1,body:[[0,-.05,.02,.02,.02],[.9,-.03,.36,.26,.28,1.5,1.5],[2,.02,.62,.46,.5,1.5,1.6],[3.2,.06,.8,.64,.66,1.55,1.9],[4.8,.08,1.05,.82,.78,1.7,3.4],[6.5,.08,1.42,.86,.86,1.8,5],[8.5,.06,1.55,.82,.9,2,6],[10.5,.04,1.45,.74,.82,2.2,5],[12.5,.02,1.15,.65,.66,2.4,3],[14,0,.72,.6,.6,2.2,2.2]],nac:[{x:1.08,open:1,rake:.4,lean:.12,sec:[[4.5,0,.02,.37,.46,.56,4.4,4.4],[5.6,.16,0,.5,.52,.66,5,5],[7.5,.18,0,.52,.5,.68,5,5],[9.8,.02,0,.44,.44,.56,5,5]]}],wing:[[1.1,5.7,13.1,.13,.56],[1.7,6.75,12.6,.13,.46],[4.9,9.05,11.45,.03,.13],[5.35,9.95,11.3,.02,.06]],stab:[[1,11.8,14.7,.03,.2],[1.6,12.2,15.15,.02,.17],[3.15,13.4,15.05,0,.07],[3.45,14.05,14.85,0,.04]],fins:[{x:1.22,y:.42,cant:22,st:[[0,9.6,13.35,.28],[.3,10.1,13.3,.22],[2.4,12,13.6,.07]]}],canopy:[[2.1,.34,.04,.02],[2.9,.43,.42,.38],[3.7,.53,.5,.58],[4.5,.66,.42,.42],[5.4,.8,.18,.14],[6,.88,.04,.02]],bows:[3.05],noz:[{x:0,y:0,s0:13.8,s1:15.3,r0:.64,r1:.5,kind:"serr"}],stores:[]},gambit:{L:17.5,radome:1.8,stealth:1,irst:1,body:[[0,-.05,.02,.02,.02],[1,-.02,.36,.25,.26,1.5,1.5],[2.4,.04,.64,.46,.44,1.5,1.5],[4,.08,.84,.64,.46,1.5,1.8],[6,.1,1.1,.8,.6,1.7,3],[8.5,.1,1.4,.78,.74,1.8,4],[11,.08,1.4,.67,.72,2,4],[13.5,.05,1.1,.57,.6,2.4,3],[15.6,.02,.68,.54,.54]],nac:[{x:0,open:1,rake:.7,smile:-.5,sec:[[4.6,0,-.52,.98,.3,.44,5,2.2],[6,0,-.52,1.04,.38,.5,5,2.6],[8.5,0,-.42,1.04,.42,.5,5,3.4],[11.2,0,-.28,.84,.4,.45,4,3.4]]}],wing:[[1,5.9,15.2,.11,.52],[1.65,7.3,14.9,.11,.42],[5.5,12.1,14,.02,.12],[5.95,13,13.85,0,.05]],fins:[{x:1,y:.3,cant:42,st:[[0,12,16.3,.28],[.4,12.9,16.35,.22],[3.2,15.75,17.25,.07]]}],canopy:[[2.6,.36,.04,.02],[3.4,.44,.4,.36],[4.3,.53,.46,.54],[5.2,.65,.4,.42],[6.3,.8,.18,.16],[7,.88,.04,.02]],bows:[3.7],noz:[{x:0,y:0,s0:15.4,s1:17,r0:.6,r1:.48,kind:"serr"}],pitot:.4,stores:[]},wraith:{L:18.92,radome:2,gold:1,stealth:1,body:[[0,-.1,.02,.02,.02],[1,-.08,.34,.24,.26,1.45,1.45],[2.4,-.02,.6,.44,.44,1.4,1.45],[4,.04,.8,.62,.6,1.45,1.6],[5.8,.06,1,.78,.66,1.55,2.6],[8,.06,1.5,.8,.72,1.7,4],[10.5,.05,1.8,.7,.74,1.9,6],[13,.04,1.75,.58,.66,2.3,6],[15.5,.02,1.5,.46,.46,3,5],[17.2,0,1.24,.34,.34,4,5]],nac:[{x:1.26,open:1,rake:.8,lean:.16,sec:[[5.85,0,-.02,.42,.42,.55,7,7],[7.2,.12,0,.55,.48,.62,6,6],[9,.16,.02,.6,.5,.62,5,6],[11.4,.04,.05,.5,.45,.55,5,6]]}],wing:[[1.1,6.2,16.3,.11,.58],[1.85,7.65,15.75,.11,.46],[6.3,11.65,14.3,.01,.12],[6.78,12.75,14.1,0,.05]],stab:[[1.4,14.5,17.6,0,.2],[2.4,15.4,18.5,0,.16],[4.1,16.95,18.4,0,.07],[4.42,17.55,18.15,0,.04]],fins:[{x:1.62,y:.36,cant:28,st:[[0,11.5,16.5,.34],[.3,12,16.35,.28],[2.95,13.35,15.2,.08]]}],canopy:[[2.8,.36,.04,.02],[3.7,.43,.42,.38],[4.7,.52,.51,.6],[5.7,.63,.45,.48],[6.9,.78,.22,.18],[7.8,.86,.04,.02]],bows:[],noz:[{x:.62,y:0,s0:16.8,s1:18.15,r0:.54,r1:.5,h0:.36,h1:.2,kind:"2d"}],stores:[]},spectre:{L:20.1,radome:2.1,irst:1,stealth:1,body:[[0,-.22,.02,.02,.02],[1.1,-.17,.34,.25,.26,1.6,1.6],[2.6,-.06,.6,.46,.46,1.6,1.7],[4.2,.02,.76,.64,.6,1.65,1.8],[6,.08,.88,.78,.56,1.7,2.2],[8,.1,1.05,.78,.42,1.8,3],[10.5,.1,1.3,.6,.34,1.9,4],[13.5,.08,1.25,.46,.32,2.2,4],[16.5,.05,.9,.34,.3,3,4],[18.6,.02,.45,.22,.2],[20.1,0,.08,.07,.07]],nac:[{x:1.74,open:1,rake:.85,lean:.1,sec:[[7.2,0,-.5,.52,.42,.5,6,6],[9,0,-.46,.6,.5,.56,6,6],[12,0,-.34,.66,.56,.58,4,4],[15,-.01,-.2,.64,.56,.56,2.6,2.6],[17.4,-.03,-.1,.58,.56,.56]]}],wing:[[.7,5.6,18,.09,.46],[1.5,6.8,18,.09,.44],[2.4,8.2,17.7,.08,.42],[2.95,9.15,16.9,.07,.32],[6.9,13.7,15.4,0,.09],[7.05,14.1,15.3,0,.05]],stab:[[2.25,15.4,18.3,0,.18],[3,16.1,18.8,0,.15],[5.3,18.3,19.5,0,.05]],fins:[{x:2.45,y:.2,cant:26,st:[[0,13.4,17.4,.24],[.4,14.2,17.35,.18],[2.35,15.95,17.5,.06]]}],canopy:[[2.9,.34,.03,.02],[3.7,.41,.38,.34],[4.6,.5,.44,.54],[5.5,.6,.41,.46],[6.7,.78,.22,.2],[7.6,.87,.04,.02]],bows:[3.95,5.3],noz:[{x:1.71,y:-.1,s0:17.2,s1:18.65,r0:.58,r1:.47,kind:"serr"}],pitot:.4,stores:[]},widow:{L:20.6,radome:2.2,gold:1,stealth:1,body:[[0,0,.02,.02,.02],[1.2,0,.34,.24,.24,1.4,1.4],[3,.04,.62,.46,.42,1.4,1.4],[5,.08,.78,.64,.52,1.45,1.5],[7,.1,.9,.76,.5,1.5,1.8],[9,.1,1.05,.74,.42,1.6,3],[12,.08,1.1,.5,.36,1.8,4],[15,.05,1.1,.32,.3,2,4],[18,0,1,.18,.18,3,4],[19.8,0,.7,.04,.04,4,4]],nac:[{x:1.62,open:1,rake:.6,lean:.12,sec:[[8.3,0,-.28,.62,.3,.46,6,6],[10,0,-.18,.67,.5,.5,4,5],[13,0,-.04,.68,.64,.42,2.2,4],[15.6,0,.02,.64,.56,.3,2,4],[17.6,0,.02,.58,.32,.22,2.2,4],[19.4,0,0,.5,.05,.12,3,4]]}],wing:[[.7,6.3,19.2,.05,.56],[1.5,7.9,18.7,.05,.5],[2.4,9.1,17.75,.05,.42],[6.3,12.4,14.4,0,.11],[6.65,13.25,14,0,.05]],fins:[{x:1.75,y:.1,cant:50,st:[[0,14.8,19.5,.36],[.5,15.7,19.8,.28],[3.7,18.55,20.35,.08],[3.95,19.1,20.15,.05]]}],canopy:[[3.2,.36,.04,.02],[4.1,.43,.4,.38],[5.1,.52,.47,.6],[6.2,.64,.4,.44],[7.5,.8,.18,.14],[8.4,.86,.04,.02]],bows:[4.25],noz:[{x:1.62,y:.12,s0:17,s1:18.4,r0:.5,r1:.52,h0:.24,h1:.12,kind:"2d"}],stores:[]},seraph:{L:20.4,radome:2.2,gold:1,stealth:1,body:[[0,-.08,.02,.02,.02],[1.1,-.05,.36,.25,.27,1.45,1.45],[2.6,0,.62,.46,.46,1.45,1.5],[4.4,.05,.82,.62,.62,1.5,1.8],[6.4,.06,1.05,.76,.7,1.6,3],[8.5,.06,1.55,.76,.76,1.8,5],[11,.05,1.62,.67,.78,2.1,6],[14,.04,1.55,.58,.7,2.4,5],[17,.02,1.36,.5,.52,3,4],[18.8,0,1.2,.44,.44,3.4,3.4]],nac:[{x:1.26,open:1,rake:.55,lean:.14,sec:[[6.2,0,-.04,.42,.46,.56,5,5],[7.6,.14,0,.55,.5,.64,6,6],[9.5,.16,.02,.6,.5,.65,6,6],[12,.02,.04,.5,.46,.6,5,5]]}],can:[[1.2,6.9,9.7,.28,.22],[1.7,7.35,9.9,.33,.18],[3.9,9.65,10.45,.64,.05]],wing:[[1.1,8.6,18.2,.12,.46],[2,10.2,18,.12,.38],[6.1,15,17,.02,.11],[6.5,15.9,16.85,0,.05]],fins:[{x:1.6,y:.32,cant:25,st:[[0,15.2,18.7,.26],[.3,15.7,18.75,.2],[2.15,17.5,19.05,.06]]}],vent:[{x:1.42,y:-.5,cant:22,st:[[0,15.6,18.1,.08],[.85,16.7,18,.04]]}],canopy:[[2.9,.36,.04,.02],[3.8,.43,.42,.38],[4.8,.53,.5,.58],[5.9,.65,.42,.46],[7.1,.8,.2,.17],[8,.87,.04,.02]],bows:[4],noz:[{x:.66,y:0,s0:18.5,s1:19.9,r0:.58,r1:.47,kind:"serr"}],stores:[]},phantasm:{L:18.6,radome:1.9,gold:1,stealth:1,body:[[0,0,.06,.02,.02],[1,.02,.55,.22,.2,1.4,1.4],[2.6,.05,.9,.44,.36,1.4,1.5],[4.4,.08,1.08,.64,.5,1.45,1.7],[6.5,.1,1.35,.8,.58,1.5,3],[9,.1,1.8,.78,.6,1.6,5],[12,.08,1.95,.62,.52,1.8,6],[15,.04,1.75,.42,.4,2.2,6],[17.3,0,1.3,.22,.22,3,5]],nac:[{x:1.15,open:1,rake:.6,lean:.2,sec:[[6.4,0,-.26,.55,.26,.36,6,5],[8,.08,-.24,.62,.32,.42,6,5],[11,0,-.16,.6,.3,.4,5,5]]}],can:[[1,5.2,7.6,.16,.2],[3,7.45,8.3,.44,.05]],wing:[[1.3,7,17.4,.09,.56],[2.4,8.8,16.5,.12,.42],[6.2,13.3,15.7,.42,.13],[6.7,14.4,15.45,.48,.05]],canopy:[[2.4,.36,.04,.02],[3.2,.43,.42,.36],[4.1,.54,.5,.56],[5.1,.67,.42,.42],[6.2,.82,.18,.14],[7,.89,.04,.02]],bows:[],noz:[{x:.62,y:.02,s0:16.9,s1:18.3,r0:.58,r1:.55,h0:.24,h1:.12,kind:"2d"}],stores:[]},bomber:{L:36,radome:1.6,big:1,body:[[0,-.35,.05,.05,.05],[.7,-.25,.75,.78,.8],[2,0,1.12,1.3,1.35,2.2,2.6],[4,.05,1.18,1.6,1.42,2.6,3],[12,.05,1.18,1.62,1.42,2.6,3],[25,.05,1.18,1.58,1.42,2.6,3],[30,.35,.82,1.2,.95,2.4,2.6],[34,.62,.42,.66,.42],[36,.75,.16,.26,.22]],nac:[7.35,8.65,13.4,14.7].map(s=>{let e=9.6+s*.7-3.1,t=.05-s*.02;return{x:s,open:1,fan:1,sec:[[e,0,t,.52,.52,.52],[e+.8,0,t,.6,.6,.6],[e+2.6,0,t,.52,.52,.52],[e+4.2,0,t,.34,.34,.34]]}}),link:[8,14.05].map(s=>({x0:s-.12,x1:s+.12,y0:.35,y1:.95,le:9.6+s*.7-2.3,te:9.6+s*.7+2.6,t:.5,up:1})),wing:[[.6,9.5,16.4,1.15,1.2],[6,13.8,19,1,.85],[20.2,23.8,26.1,.55,.3],[20.9,24.5,26.2,.52,.18]],pods:[{x:18,y:-.1,r:.42,s0:20.4,s1:26}],stab:[[.3,29.2,33.6,.5,.5],[5.9,32.7,34.8,.5,.14]],fins:[{x:0,y:1.2,cant:0,st:[[0,26.5,34.4,.6],[.7,28.9,34.4,.46],[5.2,32,34.5,.16]]}],canopy:[[1.2,.72,.5,.06],[1.8,.95,.82,.4],[2.5,1.18,.86,.42],[3.3,1.52,.55,.12]],bows:[1.7,2.1,2.6],noz:[],stores:[]},transport:{L:46,radome:1.4,big:1,windows:1,body:[[0,-.55,.05,.05,.05],[.8,-.45,1.05,1,.95],[2.4,-.2,1.88,2.2,1.75],[4.6,0,2.1,3.25,2,1.8,2],[8,0,2.12,3.5,2.05,1.75,2],[12.5,0,2.12,3.2,2.05,1.8,2],[16.5,0,2.12,2.35,2.05],[30,0,2.12,2.25,2.05],[36,.35,1.7,1.9,1.45],[42.5,.95,.8,1.05,.7],[46,1.3,.16,.26,.2]],nac:[[7.7,15.8,-1.75],[13.6,20.6,-.85]].map(([s,e,t])=>({x:s,open:1,fan:1,sec:[[e,0,t,.82,.82,.82],[e+.8,0,t,.95,.95,.95],[e+2.2,0,t,.86,.86,.86],[e+4.2,0,t,.45,.45,.45]]})),link:[[7.7,17.2,-1.1,-.55],[13.6,22,-.2,.35]].map(([s,e,t,n])=>({x0:s-.1,x1:s+.1,y0:t,y1:n,le:e,te:e+4.4,t:.4,up:1})),wing:[[1.2,12.9,24.6,-1.15,1.7],[6.8,17.2,24.7,-.65,1],[20,28.4,31,.75,.35],[20.9,29.6,31.3,1.7,.12]],stab:[[.4,37.8,43.2,1.05,.6],[7.2,42.6,45,1.45,.16]],fins:[{x:0,y:1.7,cant:0,st:[[0,34.5,43.8,.7],[.8,36.6,43.9,.55],[6.8,41.9,45,.2]]}],canopy:[[2.7,1.95,.6,.05],[3.2,2.25,.95,.34],[3.8,2.6,1,.32],[4.5,3,.6,.08]],bows:[3.1,3.6],noz:[],stores:[]}},wy=[[.03,.46,.76,"flap"],[.5,.9,.78,"ail"]],wa=[[.03,.46,.85,"elevin"],[.49,.93,.85,"elevout"]],el={sparrow:{flaps:[[.04,.42,.74,"flap"],[.46,.76,.74,"ail"]]},kite:{flaps:wa},kestrel:{flaps:[[.02,.72,.77,"flaperon"]]},javelin:{flaps:[[.04,.52,.78,"flap"],[.56,.9,.78,"ail"]]},bulldog:{x0:.75,flaps:[[0,.2,.78,"flap"],[.3,.57,.78,"flap"],[.6,.92,.76,"ail"]]},spook:{flaps:[[.03,.34,.78,"flap"],[.37,.58,.78,"ail"]]},tempest:{x0:3.3,flaps:[[0,.6,.74,"flap"],[.63,.92,.74,"flap"]]},fulmar:{flaps:[[.03,.5,.74,"flap"],[.54,.86,.75,"ail"]]},rapier:{flaps:wa},aquila:{x0:1.95,flaps:[[0,.36,.77,"flap"],[.42,.78,.77,"ail"]]},oasis:{flaps:wa,fixedCan:1},stormbird:{x0:1.66,flaps:[[0,.46,.72,"flap"],[.5,.86,.73,"ail"]]},cobra:{flaps:[[.02,.66,.76,"flaperon"]],tvc:"3d"},cyclone:{flaps:[[.03,.48,.85,"elevin"],[.51,.9,.85,"elevout"]]},squall:{flaps:wa},bolt:{flaps:[[.03,.8,.78,"flaperon"]]},gambit:{flaps:[[.04,.5,.82,"flap"],[.53,.88,.82,"ail"]],fin:"all",tvc:"3d"},wraith:{flaps:[[.04,.5,.8,"flaperon"],[.53,.86,.8,"ail"]],tvc:"pitch"},spectre:{flaps:[[.03,.5,.8,"flaperon"],[.53,.84,.8,"ail"]],fin:"all",tvc:"3d"},widow:{x0:2.45,flaps:[[.03,.46,.84,"flap"],[.5,.88,.84,"ail"]],fin:"all"},seraph:{flaps:[[.03,.5,.84,"elevin"],[.53,.88,.84,"elevout"]],fin:"all"},phantasm:{x0:2.45,flaps:[[.03,.45,.85,"elevin"],[.48,.88,.85,"elevout"]],tvc:"pitch"}};function tl(s){let e=Cs[s],t=el[s]||{},n=(e.swing||{}).st||e.wing,i=n[n.length-1][0],r=n[Math.min(1,n.length-1)][0];for(let a=1;a<n.length;a++)(n[a-1][2]-n[a][2])/(n[a][0]-n[a-1][0])>1.2&&(r=n[a][0]);return r=t.x0||Math.max(r,Math.max(...e.body.map(a=>a[2]))*.9),{x0:r,x1:i,list:(t.flaps||(e.stab?wy:wa)).map(([a,o,l,c])=>({a:r+(i-r)*a,b:r+(i-r)*o,f:l,job:c}))}}function nl(s){let e=Cs[s],t=el[s]||{};if(!e.fins||t.fin==="all")return null;let n=e.fins[0].st[e.fins[0].st.length-1][0];return{a:n*(e.big?.1:.16),b:n*.82,f:.72}}function Ta(s){let e=Cs[s],t=(e.swing||{}).st||e.wing,n=t[t.length-1];return{L:e.L,R:Math.max(...e.body.map(i=>i[4])),wide:1,engines:Math.max(1,e.noz.length*(e.noz[0]&&e.noz[0].x?2:1)),wing:{span:n[0]-.5},tip:[n[0],n[3],n[2]-.2]}}var Ty=(s,e,t)=>s<e?e:s>t?t:s;var Is=s=>Math.sqrt(401.87*Math.max(216.65,288.15-.0065*s)),Wh=s=>Ty(s/11e3,0,1),Ir=(s,e)=>s.mach[0]+(s.mach[1]-s.mach[0])*Wh(e),Ey=(s,e)=>Ir(s,e)*Is(e),Ay=(s,e)=>s.sc?1.05+(s.sc-1.05)*Wh(e):0;function Ry(s,e,t,n=.72){let i=Is(e);if(s.sc&&t>1.02*i&&n>=.7)return Ay(s,e)*i;let r=Math.max(s.cruise,Math.min(.96,Ir(s,e)*.94));return(n<=.72?s.cruise*(.42+.58*n/.72):s.cruise+(r-s.cruise)*(n-.72)/(1-.72))*i}function Ea(s,e){let t=e/s.corner;return s.turn*(t<1?Math.max(.35,t):Math.pow(t,-.7))}function Xh(s,e,t,{ab:n,throttle:i,brake:r,pull:a,climb:o}){let l=n?Ey(s,e):Ry(s,e,t,i),c=a*a,h=s.corner*(n?1.08:.72),u=t/(l>h?l+(h-l)*c:l),d=n?(1+.8*Wh(e))*(1-Math.pow(u,4)):.55*(1-u*u),f=s.accel*Math.max(d,-.62);return r&&(f-=12+10*Math.min(1.5,t/250)),f-9.81*o}function n0(s,e=2e3){let n={ab:!0,throttle:1,brake:!1,pull:1,climb:0},i=s.cruise*Is(e),r=0,a=0;for(;r<2*Math.PI&&a<90;)r+=Ea(s,i)*.05,i+=Xh(s,e,i,n)*.05,a+=.05;return a}var i0="Pulling Gs",Aa={1:1,2:3,3:6,4:10,5:14},Ps=20;function Lr(s){let e=0;for(let t=1;t<s;t++)e+=Math.round(500*Math.pow(t,1.45));return e}function s0(s){let e=1;for(;e<Ps&&s>=Lr(e+1);)e++;return e}var kt=(s,e,t,n,i,r)=>({name:s,rof:e,dmg:t,spread:n,heat:i,ammo:r}),Xn=[{id:"sparrow",name:"F-5 Tigercat",tier:1,role:"Light Fighter",price:0,desc:"A forgiving trainer turned frontline fighter. Light, cheap and honest.",stats:{mach:[1.02,1.64],sc:0,cruise:.72,g:7.3,turn:27.5,roll:280,accel:17.5,hp:100},gun:kt("20mm Single",22,7,.006,.022,420),hard:[2,2],flares:8},{id:"kite",name:"M-III Mirador",tier:1,role:"Light Interceptor",price:9e3,desc:"Classic tailless delta dart. Fast in a straight line, bleeds speed in turns.",stats:{mach:[1.13,2.2],sc:0,cruise:.76,g:7.3,turn:22.5,roll:240,accel:20,hp:90},gun:kt("23mm Twin",28,6,.008,.02,380),hard:[2,2],flares:6},{id:"kestrel",name:"F-16 Falconet",tier:2,role:"Multirole",price:28e3,desc:"Nimble single-engine multirole. A dogfighter that also hauls ordnance.",stats:{mach:[1.2,2.05],sc:0,cruise:.78,g:9,turn:28.5,roll:270,accel:28,hp:120},gun:kt("20mm Rotary",50,5,.007,.014,510),hard:[4,2],flares:10},{id:"javelin",name:"MiG-21 Fishhook",tier:2,role:"Interceptor",price:32e3,desc:"Needle-nosed speed machine built to run down bombers.",stats:{mach:[1.06,2.05],sc:0,cruise:.78,g:8.5,turn:22.5,roll:200,accel:23,hp:115},gun:kt("30mm Single",16,13,.006,.035,220),hard:[4,2],flares:8},{id:"bulldog",name:"A-10 Razorback",tier:2,role:"Attacker",price:3e4,desc:"Slow, armored and angry. Carries a huge gun and twice the ordnance.",stats:{mach:[.6,.67],sc:0,cruise:.5,g:6,turn:24,roll:130,accel:13,hp:220},gun:kt("30mm Heavy Rotary",40,11,.012,.016,900),hard:[2,6],flares:14,attacker:!0},{id:"tempest",name:"F-14 Tomkat",tier:3,role:"Heavy Fighter",price:85e3,desc:"Big twin-engine fleet defender. Long legs, long-range missiles.",stats:{mach:[1.2,2.34],sc:0,cruise:.8,g:7.5,turn:23.5,roll:160,accel:24,hp:160},gun:kt("20mm Rotary",55,5.5,.007,.013,640),hard:[6,2],flares:12},{id:"fulmar",name:"MiG-29 Pivot",tier:3,role:"Air Superiority",price:9e4,desc:"Agile twin-engine frontline fighter with a vicious 30mm cannon.",stats:{mach:[1.22,2.25],sc:0,cruise:.8,g:9,turn:31,roll:240,accel:28,hp:140},gun:kt("30mm Single",25,12,.006,.026,300),hard:[4,2],flares:12},{id:"rapier",name:"JAS-39 Gryphon",tier:3,role:"Delta Dogfighter",price:95e3,desc:"Canard delta with a razor-sharp instantaneous turn.",stats:{mach:[1.15,2],sc:1.2,cruise:.8,g:9,turn:33,roll:280,accel:25,hp:125},gun:kt("27mm Revolver",28,10,.005,.024,320),hard:[4,2],flares:10},{id:"stormbird",name:"F/A-18 Wasp",tier:4,role:"Strike Fighter",price:21e4,desc:"Carrier-bred all-rounder. Excellent at slow speed, carries everything.",stats:{mach:[1.06,1.8],sc:0,cruise:.8,g:7.5,turn:28.5,roll:220,accel:25.5,hp:165},gun:kt("20mm Rotary",60,5.5,.006,.012,720),hard:[6,4],flares:16},{id:"cobra",name:"Su-35 Outflanker",tier:4,role:"Supermaneuverable",price:24e4,desc:"Thrust-vectoring brawler. Nothing its size turns tighter.",stats:{mach:[1.13,2.25],sc:1.1,cruise:.82,g:9,turn:34,roll:240,accel:29.5,hp:170},gun:kt("30mm Single",27,12.5,.005,.024,340),hard:[6,2],flares:14},{id:"cyclone",name:"EF-2000 Cyclone",tier:4,role:"Canard Delta",price:25e4,desc:"Twin-engine canard delta. Blistering climb and supersonic agility.",stats:{mach:[1.25,2.35],sc:1.5,cruise:.83,g:9,turn:33,roll:250,accel:30,hp:150},gun:kt("27mm Revolver",30,10.5,.005,.022,380),hard:[6,2],flares:14},{id:"wraith",name:"F-22 Talon",tier:5,role:"Stealth Fighter",price:52e4,desc:"Low-observable hunter that cruises faster than sound. Enemies need far longer to lock it.",stats:{mach:[1.21,2.25],sc:1.82,cruise:.86,g:9,turn:33,roll:240,accel:32,hp:180},stealth:1.8,gun:kt("20mm Rotary",62,6,.005,.012,480),hard:[6,2],flares:16},{id:"spectre",name:"Su-57 Outlaw",tier:5,role:"Stealth Brawler",price:56e4,desc:"Huge, fast and absurdly agile. A knife-fighter in stealth clothing.",stats:{mach:[1.13,2],sc:1.3,cruise:.84,g:9,turn:35,roll:240,accel:31,hp:185},stealth:1.4,gun:kt("30mm Single",30,13,.005,.022,300),hard:[6,4],flares:16},{id:"seraph",name:"J-20 Wyvern",tier:5,role:"Stealth Interceptor",price:75e4,desc:"Long-range stealth canard delta. The best there is.",stats:{mach:[1.15,2],sc:1.3,cruise:.84,g:9,turn:31.5,roll:220,accel:29.5,hp:200},stealth:1.6,gun:kt("25mm Gatling",65,7,.004,.011,600),hard:[6,4],flares:18},{id:"spook",name:"F-4 Spook",tier:2,role:"Heavy Fighter",price:34e3,desc:"Big, loud twin-engine brute. Not agile, but fast, tough and heavily armed.",stats:{mach:[1.19,2.23],sc:0,cruise:.78,g:8,turn:22,roll:170,accel:22.5,hp:150},gun:kt("20mm Rotary",50,5,.008,.014,640),hard:[4,4],flares:10},{id:"aquila",name:"F-15 Aquila",tier:3,role:"Air Superiority",price:98e3,desc:"Huge wing, huge thrust, and the fastest jet in the hangar. Carries a full missile load.",stats:{mach:[1.2,2.5],sc:0,cruise:.8,g:9,turn:25.5,roll:200,accel:28,hp:155},gun:kt("20mm Rotary",55,5.5,.006,.013,940),hard:[6,2],flares:12},{id:"oasis",name:"M-2000 Oasis",tier:3,role:"Delta Interceptor",price:88e3,desc:"Refined tailless delta. Superb instantaneous turn, quick off the mark.",stats:{mach:[1.2,2.2],sc:0,cruise:.8,g:9,turn:32,roll:280,accel:24,hp:120},gun:kt("30mm Twin",30,10,.006,.024,250),hard:[4,2],flares:10},{id:"squall",name:"Raf-M Squall",tier:4,role:"Omnirole",price:23e4,desc:"Twin-engine canard delta that does everything well and carries a lot.",stats:{mach:[1.13,1.8],sc:1.4,cruise:.82,g:9,turn:34,roll:280,accel:28.5,hp:155},gun:kt("30mm Revolver",40,9,.005,.02,125),hard:[6,4],flares:14},{id:"bolt",name:"F-35 Thunderclap",tier:4,role:"Stealth Multirole",price:26e4,desc:"Single-engine stealth strike fighter. Hard to lock, superb sensors.",stats:{mach:[1.06,1.6],sc:0,cruise:.81,g:9,turn:28.5,roll:220,accel:26,hp:175},stealth:1.5,gun:kt("25mm Gatling",55,6.5,.005,.014,180),hard:[4,4],flares:16},{id:"gambit",name:"Su-75 Gambit",tier:4,role:"Light Stealth",price:245e3,desc:"Single-engine stealth fighter with a V-tail. Light, quick and sneaky.",stats:{mach:[1.1,1.8],sc:0,cruise:.82,g:8,turn:29.5,roll:240,accel:27,hp:150},stealth:1.4,gun:kt("30mm Single",27,12.5,.005,.024,150),hard:[6,2],flares:14},{id:"widow",name:"YF-23 Grey Widow",tier:5,role:"Stealth Prototype",price:64e4,desc:"The prototype that lost the contest but not the argument. Harder to lock than its rival.",stats:{mach:[1.2,2.2],sc:1.6,cruise:.86,g:9,turn:30.5,roll:220,accel:32,hp:180},stealth:1.9,gun:kt("20mm Rotary",62,6,.005,.012,500),hard:[6,2],flares:16},{id:"phantasm",name:"F-47 Phantasm",tier:5,role:"Sixth Generation",price:9e5,desc:"Tailless sixth-generation air-dominance fighter. Nearly invisible and unmatched.",stats:{mach:[1.2,2.3],sc:1.7,cruise:.88,g:9.5,turn:33,roll:230,accel:34,hp:210},stealth:2.1,gun:kt("25mm Gatling",66,7,.004,.011,600),hard:[6,4],flares:18}];for(let s of Xn)s.shape=Ta(s.id);Xn.sort((s,e)=>s.tier-e.tier);var jt=Object.fromEntries(Xn.map(s=>[s.id,s])),r0=[{id:"engine",name:"Engine",desc:"More speed, thrust and afterburner time."},{id:"airframe",name:"Airframe",desc:"Tighter turns and faster rolls, +4% per level."},{id:"armor",name:"Armor",desc:"+8% hit points per level"},{id:"avionics",name:"Avionics",desc:"Faster locks, longer lock range"},{id:"gun",name:"Gun",desc:"+6% gun damage, slower overheat"}],ki=5;function a0(s,e){if(s.id!=="engine")return s.desc;let{mach:t,sc:n}=e.stats;return`${s.desc} Level ${ki}: Mach ${t[1]}${n?` and supercruise at Mach ${n}`:""}.`}function il(s,e){return Math.round(1200*s.tier*s.tier*(e+1)*.9)}function Cy(s,e,t){let n=(1+.04*e)/1.2,i=(1+.04*t)/1.2,r=s.turn*Math.PI/180,a=[s.mach[0]*n,s.mach[1]*n],o=s.g*10.8/r;return{mach:a,sc:e>=5?s.sc:0,cruise:Math.min(s.cruise,a[0]*.92),accel:s.accel*n,turn:r*i,roll:s.roll*i*Math.PI/180,gmax:s.g*i,corner:o,stall:o*.4,fuel:9+2.2*e,maxSpeed:a[0]*340.3}}function kr(s,e={}){let t=e.engine||0,n=e.airframe||0,i=e.armor||0,r=e.avionics||0,a=e.gun||0,o=s.stats;return{...Cy(o,t,n),hp:Math.round(o.hp*1.6*(1+.08*i)),lockTime:1-.07*r,lockRange:1+.05*r,gunDmg:1+.06*a,gunHeat:1-.07*a,stealth:s.stealth||1}}function o0(s,e){let t=kr(s,e);return{Speed:Math.max(.04,Math.min(1,(Ir(t,11e3)-.4)/2.1)),Agility:Math.max(.04,Math.min(1,(t.turn*180/Math.PI-12)/20)),Firepower:Math.min(1,s.gun.rof*s.gun.dmg*t.gunDmg/520*.6+(s.hard[0]+s.hard[1])/10*.4),Armor:Math.min(1,t.hp/480)}}var Pr=Math.PI/180,xn={ir1:{id:"ir1",name:"AAM-9 Viper",kind:"ir",short:"IR",desc:"Short-range heat-seeker. Easily fooled by flares.",range:3200,lockTime:1.3,cone:22*Pr,turn:1.5,speed:780,burn:4,dmg:75,flareRes:.35,price:0,level:1,per:1},ir2:{id:"ir2",name:"AAM-12 Adder",kind:"ir",short:"IR+",desc:"Improved seeker and motor. Harder to shake.",range:4200,lockTime:1.1,cone:28*Pr,turn:1.9,speed:860,burn:5,dmg:85,flareRes:.55,price:18e3,level:4,per:1},ir3:{id:"ir3",name:"AAM-X Talon",kind:"ir",short:"IR-X",desc:"High off-boresight dogfight missile. Lock almost anything in view.",range:4800,lockTime:.8,cone:48*Pr,turn:2.6,speed:900,burn:5,dmg:90,flareRes:.7,price:7e4,level:9,per:1},rd1:{id:"rd1",name:"RAM-7 Lance",kind:"radar",short:"RDR",desc:"Medium-range radar missile. Long reach, wide turns.",range:7e3,lockTime:2.4,cone:16*Pr,turn:1.2,speed:950,burn:7,dmg:95,flareRes:.7,price:12e3,level:3,per:1},rd2:{id:"rd2",name:"RAM-120 Halberd",kind:"radar",short:"RDR+",desc:"Active radar missile. Longest reach in the armory.",range:1e4,lockTime:1.8,cone:20*Pr,turn:1.5,speed:1050,burn:9,dmg:105,flareRes:.82,price:55e3,level:8,per:1},rk:{id:"rk",name:"RP-70 Rocket Pod",kind:"rocket",short:"RKT",desc:"Unguided rockets. Six per pylon, ripple-fired.",speed:700,dmg:60,blast:22,price:0,level:1,per:6},bomb:{id:"bomb",name:"GB-82 Bomb",kind:"bomb",short:"BOMB",desc:"Free-fall bomb with a wide blast. Watch the impact marker.",dmg:380,blast:70,price:8e3,level:2,per:1},agm:{id:"agm",name:"AGM-65 Mauler",kind:"agm",short:"AGM",desc:"Guided air-to-ground missile. Lock a ground target and fire.",range:6e3,lockTime:1.2,cone:25*Pr,turn:1.6,speed:620,burn:8,dmg:420,blast:30,flareRes:1,price:26e3,level:5,per:1}},l0=["ir1","ir2","ir3","rd1","rd2"],c0=["rk","bomb","agm","ir1","ir2","rd1","rd2"],$h={id:"sam",name:"SAM",kind:"radar",range:6e3,turn:.9,speed:820,burn:7,dmg:38,flareRes:.25},Ls=[{id:"grey",name:"Service Grey",c:[9279395,7568778,2962752],price:0},{id:"navy",name:"Deep Navy",c:[3097187,2372688,14212582],price:2500},{id:"desert",name:"Desert Tan",c:[12757112,10125912,4864546],price:2500},{id:"forest",name:"Forest Green",c:[5073733,3756602,13218411],price:2500},{id:"arctic",name:"Arctic White",c:[15133680,12043216,3832009],price:4e3},{id:"aggressor",name:"Aggressor Blue",c:[4028868,9418470,1780292],price:6e3},{id:"crimson",name:"Crimson Ace",c:[10693162,3816772,15777856],price:9e3},{id:"night",name:"Night Stalker",c:[2369582,1448221,8029585],price:9e3},{id:"tiger",name:"Tiger Meet",c:[14849322,2301980,2301980],price:14e3},{id:"violet",name:"Violet Storm",c:[5914511,3351642,4841680],price:14e3},{id:"gold",name:"Golden Eagle",c:[13938487,9071898,1842204],price:4e4},{id:"chrome",name:"Bare Metal",c:[13620956,11187389,12729147],price:25e3},{id:"ghost",name:"Ghost Grey (USAF air superiority)",c:[10134445,8358550,6121330],price:5e3},{id:"haveglass",name:"Have Glass (radar-absorbent grey)",c:[5133143,4540749,3027252],price:12e3},{id:"navyhv",name:"Navy High-Vis (gull grey, black tail)",c:[12173250,1382170,14935523],price:8e3},{id:"sea",name:"Southeast Asia (green & tan)",c:[5991230,9402958,3095850],price:6e3},{id:"flanker",name:"Flanker Blue (sky-blue splinter)",c:[8366537,5209510,14674416],price:8e3},{id:"aggdesert",name:"Desert Aggressor (sand & brown)",c:[13216892,9069120,6178352],price:8e3},{id:"eurogrey",name:"Euro Grey (NATO low-vis)",c:[8226188,7107707,10134184],price:5e3},{id:"splinter",name:"Arctic Splinter (aggressor)",c:[15265007,6127523,1976888],price:1e4},{id:"jolly",name:"Black Tail Squadron (grey, black fins, gold)",c:[10397099,1710878,14725690],price:15e3},{id:"blueang",name:"Display Team Blue & Gold",c:[1916810,1916810,15909424],price:3e4},{id:"redarrow",name:"Display Team Red",c:[12852772,12852772,16053492],price:3e4}],ks=[{id:"white",name:"White",c:16777215,price:0},{id:"red",name:"Red",c:16732224,price:3e3},{id:"blue",name:"Blue",c:5284095,price:3e3},{id:"green",name:"Green",c:6348912,price:3e3},{id:"gold",name:"Gold",c:16762944,price:6e3},{id:"purple",name:"Purple",c:12611839,price:6e3}],sl=[{id:"none",name:"None",price:0},{id:"star",name:"Star",price:1500},{id:"bolt",name:"Lightning",price:1500},{id:"chevron",name:"Chevrons",price:1500},{id:"talon",name:"Talon",price:5e3},{id:"skull",name:"Jolly Roger",price:8e3}],h0={ALLJETS:{desc:"All aircraft unlocked",apply:s=>{s.cheats.allJets=!0}},ALLMISSIONS:{desc:"All campaign missions and special operations unlocked",apply:s=>{s.cheats.allMissions=!0}},INFINITECASH:{desc:"Infinite credits",apply:s=>{s.cheats.infinite=!0}},ARSENAL:{desc:"All weapons, paints, trails and emblems unlocked",apply:s=>{s.cheats.allGear=!0}},MAXHANGAR:{desc:`Hangar level raised to ${Ps}`,apply:s=>{s.xp=Math.max(s.xp,Lr(Ps))}},IRONHIDE:{desc:"Invulnerability toggled",apply:s=>{s.cheats.god=!s.cheats.god},toggle:"god"},WINCHESTER:{desc:"Unlimited ammunition toggled",apply:s=>{s.cheats.ammo=!s.cheats.ammo},toggle:"ammo"},TALONMASTER:{desc:"Everything unlocked",apply:s=>{Object.assign(s.cheats,{allJets:!0,allMissions:!0,infinite:!0,allGear:!0}),s.xp=Math.max(s.xp,Lr(Ps))}},BONUS50K:{desc:"+50,000 credits (one time)",once:!0,apply:s=>{s.credits+=5e4}},NOCHEATS:{desc:"All cheats switched off",apply:s=>{s.cheats={}}}},as=[{id:"rookie",name:"Rookie",skill:.25,mult:.8},{id:"veteran",name:"Veteran",skill:.55,mult:1.2},{id:"ace",name:"Ace",skill:.85,mult:1.8}];function qh(s){return s=Math.max(1,Math.min(5,s)),Xn.filter(e=>e.tier===s&&!e.attacker).map(e=>e.id)}var u0="skytalon_save_v1";function Dr(){return{credits:6e3,xp:0,current:"sparrow",jets:{sparrow:Ra()},weapons:{ir1:!0,rk:!0},paints:{grey:!0},trails:{white:!0},emblems:{none:!0},campaign:{},special:{},cheats:{},usedCodes:{},stats:{kills:0,ground:0,sorties:0,wins:0,bestWave:0},settings:{speed:"boost",invertY:!1,mouse:!1,sound:!0,fps:"ontouchstart"in globalThis||globalThis.navigator&&navigator.maxTouchPoints>0?30:60,quality:"ontouchstart"in globalThis||globalThis.navigator&&navigator.maxTouchPoints>0?1:2,touch:"auto",sens:1,difficulty:"normal"}}}function Ra(){return{up:{},paint:"grey",trail:"white",emblem:"none",a:"ir1",b:"rk"}}var ce={s:Dr(),load(){try{let s=localStorage.getItem(u0);if(s){let e=JSON.parse(s),t=Dr();this.s=Object.assign(t,e),this.s.settings=Object.assign(Dr().settings,e.settings||{}),this.s.stats=Object.assign(Dr().stats,e.stats||{}),this.s.cheats=e.cheats||{}}}catch{this.s=Dr()}this.s.jets[this.s.current]||(this.s.current=Object.keys(this.s.jets)[0]||"sparrow"),this.s.jets.sparrow||(this.s.jets.sparrow=Ra())},store(){try{localStorage.setItem(u0,JSON.stringify(this.s))}catch{}},reset(){this.s=Dr(),this.store()},get level(){return s0(this.s.xp)},get credits(){return this.s.cheats.infinite?1/0:this.s.credits},creditsText(){return this.s.cheats.infinite?"\u221E":Math.floor(this.s.credits).toLocaleString("en-US")},canAfford(s){return this.s.cheats.infinite||this.s.credits>=s},spend(s){return this.canAfford(s)?(this.s.cheats.infinite||(this.s.credits-=s),this.store(),!0):!1},earn(s,e){let t=this.level;this.s.credits+=s,this.s.xp+=e;let n=this.level,i=0;for(let r=t+1;r<=n;r++)i+=2e3*r;return this.s.credits+=i,this.store(),{leveled:n>t,level:n,bonus:i}},ownsJet(s){return!!this.s.cheats.allJets||!!this.s.jets[s]},jetState(s){if(!this.s.jets[s])if(this.s.cheats.allJets)this.s.jets[s]=Ra();else return Ra();return this.s.jets[s]},jetLocked(s){return!this.s.cheats.allJets&&this.level<Aa[jt[s].tier]},buyJet(s){let e=jt[s];return this.ownsJet(s)||this.jetLocked(s)||!this.spend(e.price)?!1:(this.s.jets[s]=Ra(),this.store(),!0)},selectJet(s){this.ownsJet(s)&&(this.jetState(s),this.s.current=s,this.store())},currentJet(){return jt[this.s.current]||Xn[0]},upgrade(s,e){let t=this.jetState(s),n=t.up[e]||0;return n>=ki||!this.spend(il(jt[s],n))?!1:(t.up[e]=n+1,this.store(),!0)},_owns(s,e){return!!this.s.cheats.allGear||!!this.s[s][e]},ownsWeapon(s){return this._owns("weapons",s)},ownsPaint(s){return this._owns("paints",s)},ownsTrail(s){return this._owns("trails",s)},ownsEmblem(s){return this._owns("emblems",s)},weaponLocked(s){return!this.s.cheats.allGear&&this.level<xn[s].level},buy(s,e,t){return this._owns(s,e)?!0:this.spend(t)?(this.s[s][e]=!0,this.store(),!0):!1},stars(s){return this.s.campaign[s]||0},setStars(s,e){e>(this.s.campaign[s]||0)&&(this.s.campaign[s]=e),this.store()},redeem(s){let e=String(s||"").trim().toUpperCase().replace(/[\s-]/g,""),t=h0[e];if(!t)return{ok:!1,msg:"Invalid code."};if(t.once&&this.s.usedCodes[e])return{ok:!1,msg:"Code already redeemed."};t.apply(this.s),this.s.usedCodes[e]=!0,this.store();let n=t.desc;return t.toggle&&(n+=this.s.cheats[t.toggle]?" \u2014 ON":" \u2014 OFF"),{ok:!0,msg:n}}};function Yh(s,e=!1){let t=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},a={},o=s[0].morphTargetsRelative,l=new ht,c=0;for(let h=0;h<s.length;++h){let u=s[h],d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[f]===void 0&&(a[f]=[]),a[f].push(u.morphAttributes[f])}if(e){let f;if(t)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(t){let h=0,u=[];for(let d=0;d<s.length;++d){let f=s[d].index;for(let m=0;m<f.count;++m)u.push(f.getX(m)+h);h+=s[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=d0(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let x=0;x<a[h].length;++x)f.push(a[h][x][d]);let m=d0(f);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}return l}function d0(s){let e,t,n,i=-1,r=0;for(let c=0;c<s.length;++c){let h=s[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let a=new e(r),o=new Ze(a,t,n),l=0;for(let c=0;c<s.length;++c){let h=s[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let d=0,f=h.count;d<f;d++)for(let m=0;m<t;m++){let x=h.getComponent(d,m);o.setComponent(d+u,m,x)}}else a.set(h.array,l);l+=h.count*t}return i!==void 0&&(o.gpuType=i),o}function jh(s,e){if(e===Gf)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===Sa||e===jo){let t=s.getIndex();if(t===null){let a=[],o=s.getAttribute("position");if(o!==void 0){for(let l=0;l<o.count;l++)a.push(l);s.setIndex(a),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=t.count-2,i=[];if(e===Sa)for(let a=1;a<=n;a++)i.push(t.getX(0)),i.push(t.getX(a)),i.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(i.push(t.getX(a)),i.push(t.getX(a+1)),i.push(t.getX(a+2))):(i.push(t.getX(a+2)),i.push(t.getX(a+1)),i.push(t.getX(a)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}function f0(s,e=Math.PI/3){let t=Math.cos(e),n=(1+1e-10)*100,i=[new D,new D,new D],r=new D,a=new D,o=new D,l=new D;function c(x){let p=~~(x.x*n),g=~~(x.y*n),y=~~(x.z*n);return`${p},${g},${y}`}let h=s.index?s.toNonIndexed():s,u=h.attributes.position,d={};for(let x=0,p=u.count/3;x<p;x++){let g=3*x,y=i[0].fromBufferAttribute(u,g+0),b=i[1].fromBufferAttribute(u,g+1),v=i[2].fromBufferAttribute(u,g+2);r.subVectors(v,b),a.subVectors(y,b);let C=new D().crossVectors(r,a).normalize();for(let R=0;R<3;R++){let w=i[R],T=c(w);T in d||(d[T]=[]),d[T].push(C)}}let f=new Float32Array(u.count*3),m=new Ze(f,3,!1);for(let x=0,p=u.count/3;x<p;x++){let g=3*x,y=i[0].fromBufferAttribute(u,g+0),b=i[1].fromBufferAttribute(u,g+1),v=i[2].fromBufferAttribute(u,g+2);r.subVectors(v,b),a.subVectors(y,b),o.crossVectors(r,a).normalize();for(let C=0;C<3;C++){let R=i[C],w=c(R),T=d[w];l.set(0,0,0);for(let M=0,_=T.length;M<_;M++){let P=T[M];o.dot(P)>t&&l.add(P)}l.normalize(),m.setXYZ(g+C,l.x,l.y,l.z)}}return h.setAttribute("normal",m),h}var Vt={wing:[0,.4],body:[.4,.66],nac:[.66,.78],fin:[.78,1]},_t=(s,e,t)=>s+(e-s)*t;function Iy(s,e){let t=s.length,n=[],i=[];for(let r=0;r<t-1;r++)n.push((e[r+1]-e[r])/(s[r+1]-s[r]||1e-6));i.push(n[0]);for(let r=1;r<t-1;r++)i.push(n[r-1]*n[r]<=0?0:2*n[r-1]*n[r]/(n[r-1]+n[r]));return i.push(n[t-2]),r=>{let a=0;for(;a<t-2&&r>s[a+1];)a++;let o=s[a+1]-s[a]||1e-6,l=Math.min(1,Math.max(0,(r-s[a])/o)),c=l*l,h=c*l;return(2*h-3*c+1)*e[a]+(h-2*c+l)*o*i[a]+(-2*h+3*c)*e[a+1]+(h-c)*o*i[a+1]}}function rl(s){let e=s.map(n=>n[0]),t=[];for(let n=1;n<8;n++)t.push(Iy(e,s.map(i=>i[n])));return n=>t.map(i=>i(n))}var p0=s=>s.map(e=>[e[0],0,e[1],e[2],e[3],e[4],e[5]||2,e[6]||2]),Py=s=>s.sec.map(e=>[e[0],s.x+e[1],e[2],e[3],e[4],e[5],e[6]||2,e[7]||2]),m0=(s,e)=>Math.sign(s)*Math.pow(Math.abs(s),e);function si(s,e){let t=Math.sin(e),n=Math.cos(e),i=n>=0,r=i?s[5]:s[6];return[s[0]+s[2]*m0(t,2/r),s[1]+(i?s[3]:s[4])*m0(n,2/r)]}function $n(s,e){let t=0;for(;t<s.length-2&&e>s[t+1][0];)t++;let n=s[t],i=s[t+1],r=Math.min(1,Math.max(0,(e-n[0])/(i[0]-n[0]||1e-6)));return n.map((a,o)=>_t(a,i[o],r))}var Zh=s=>5*(.2969*Math.sqrt(s)-.126*s-.3516*s*s+.2843*s*s*s-.1036*s*s*s*s),al=class{constructor(e){this.L=e,this.g={},this.log=[],this.replay=null}add(e,t,n,i,r,a){let o=0;for(let m=0;m<n.length;m+=3){let x=n[m]*3,p=n[m+1]*3,g=n[m+2]*3;o+=t[x]*(t[p+1]*t[g+2]-t[p+2]*t[g+1])+t[x+1]*(t[p+2]*t[g]-t[p]*t[g+2])+t[x+2]*(t[p]*t[g+1]-t[p+1]*t[g])}a===void 0&&(a=this.replay?this.replay.shift():o<0),this.log.push(a);let l=n.length,c=new Float32Array(l*3),h=new Float32Array(l*2),u=new Float32Array(l*3).fill(1),d=this.L/2;for(let m=0;m<l;m++){let x=n[a?m-m%3+[0,2,1][m%3]:m];c[m*3]=t[x*3],c[m*3+1]=t[x*3+1],c[m*3+2]=t[x*3+2]-d,i&&(h[m*2]=i[x*2],h[m*2+1]=1-i[x*2+1]),r&&(u[m*3]=r[x*3],u[m*3+1]=r[x*3+1],u[m*3+2]=r[x*3+2])}let f=new ht;f.setAttribute("position",new Ze(c,3)),f.setAttribute("uv",new Ze(h,2)),f.setAttribute("color",new Ze(u,3)),(this.g[e]=this.g[e]||[]).push(f)}grid(e,t,n,i,r,a){let o=[],l=[],c=[],h=[];for(let u=0;u<=t;u++)for(let d=0;d<=n;d++){let f=i(u,d);o.push(f[0],f[1],f[2]),r&&l.push(...r(u,d)),a&&c.push(...a(u,d))}for(let u=0;u<t;u++)for(let d=0;d<n;d++){let f=u*(n+1)+d,m=f+1,x=f+n+1,p=x+1;h.push(f,x,m,m,x,p)}this.add(e,o,h,r&&l,a&&c)}loft(e,t,n){let i=rl(t),r=[],a=t[0][0],o=t[t.length-1][0];for(let f=0;f<=n.rings;f++)r.push(a+(o-a)*(f/n.rings));for(let f of t)r.some(m=>Math.abs(m-f[0])<.04)||r.push(f[0]);r.sort((f,m)=>f-m);let l=r.map(i),c=n.mirror?-1:1,h=n.seg,u=n.u0===void 0?a:n.u0,d=n.u1===void 0?o:n.u1;this.grid(e,r.length-1,h,(f,m)=>{let x=m/h*Math.PI*2,p=si(l[f],x);return[c*p[0],p[1],r[f]+(n.shift?n.shift(x,l[f],r[f]):0)]},n.reg&&((f,m)=>{let x=m/h,p=x<=.5?x*2:2-x*2;return[(r[f]-u)/(d-u),_t(n.reg[0],n.reg[1],.01+p*.98)]}),n.col&&(f=>n.col(r[f])))}cap(e,t,n,i,r=1,a){let o=[r*t[0],t[1],n],l=[],c=[.5,.5];for(let h=0;h<i;h++){let u=h/i*Math.PI*2,d=si(t,u);o.push(r*d[0],d[1],n+(a?a(u,t,n):0)),c.push(.5,.5),l.push(0,1+h,1+(h+1)%i)}this.add(e,o,l,c)}foil(e,t,n,i,r){let a=n*2,o=[];for(let d=0;d<=n;d++)o.push(.5-.5*Math.cos(Math.PI*d/n));this.grid(e,t.length-1,a,(d,f)=>{let m=t[d],x=f<=n,p=x?o[n-f]:o[f-n];return i(m,(x?1:-1)*Zh(p)*m[m.length-1],_t(m[1],m[2],p))},r&&((d,f)=>{let m=f<=n,x=m?o[n-f]:o[f-n];return r(t[d],_t(t[d][1],t[d][2],x),m)}));let l=t[t.length-1],c=[],h=[],u=[];for(let d=0;d<=n;d++)for(let f of[1,-1])c.push(...i(l,f*Zh(o[d])*l[l.length-1],_t(l[1],l[2],o[d]))),u.push(...r?r(l,_t(l[1],l[2],o[d]),!0):[0,0]);for(let d=0;d<n;d++)h.push(d*2,d*2+1,d*2+2,d*2+1,d*2+3,d*2+2);this.add(e,c,h,u)}slice(e,t,n,i,r,a={}){let o=n.length-1,l=_=>{let P=L=>Zh(L)*_[_.length-1],V=L=>_t(_[1],_[2],L),z=[];for(let L=o;L>=0;L--)z.push([P(n[L]),V(n[L])]);if(a.nose){let L=P(n[0]),$=V(n[0]);for(let E=1;E<6;E++)z.push([L*Math.cos(Math.PI*E/6),$-L*Math.sin(Math.PI*E/6)])}for(let L=n[0]===0?1:0;L<=o;L++)z.push([-P(n[L]),V(n[L])]);return z},c=t.map(l),h=c[0].length,u=[],d=[],f=[],m=n[o]<1;t.forEach((_,P)=>c[P].forEach(([V,z],L)=>{u.push(...i(_,V,z)),d.push(...r(_,z,L<=o))}));let x=h-1+(m?1:0);for(let _=0;_<t.length-1;_++)for(let P=0;P<x;P++){let V=_*h+P,z=_*h+(P+1)%h,L=V+h,$=z+h;f.push(V,L,z,z,L,$)}let p=_=>[u[_*3],u[_*3+1],u[_*3+2]],g=p(1),y=p(1+h),b=p(2),v=y.map((_,P)=>_-g[P]),C=b.map((_,P)=>_-g[P]),R=[v[1]*C[2]-v[2]*C[1],v[2]*C[0]-v[0]*C[2],v[0]*C[1]-v[1]*C[0]],w=i(t[0],1,c[0][1][1]),T=i(t[0],-1,c[0][1][1]),M=R[0]*(w[0]-T[0])+R[1]*(w[1]-T[1])+R[2]*(w[2]-T[2])<0;this.add(e,u,f,d,null,M);for(let[_,P]of[[a.ribA,0],[a.ribB,t.length-1]])if(_){let V=[],z=[],L=[];c[P].forEach(([$,E])=>{V.push(...i(t[P],$,E)),z.push(...r(t[P],E,!0))});for(let $=0;$<Math.floor(h/2);$++)L.push($,$+1,h-1-$,$+1,h-2-$,h-1-$);this.add(e,V,L,z,null,!1)}}cut(e,t,n,i,r,a){let o=[];for(let m=0;m<=i;m++)o.push(.5-.5*Math.cos(Math.PI*m/i));let l=[...o.filter(m=>m===0||m===1||!n.some(x=>Math.abs(x.f-m)<.03)),...new Set(n.map(m=>m.f))].sort((m,x)=>m-x),c=(m,x)=>[$n(t,m),...t.filter(p=>p[0]>m+.001&&p[0]<x-.001),$n(t,x)],h=t[0][0],u=t[t.length-1][0],d=[],f=h;for(let m of n){m.a>f+.001&&this.slice(e,c(f,m.a),l,r,a,{ribA:f>h,ribB:1}),this.slice(e,c(m.a,m.b),l.filter(p=>p<=m.f),r,a),this.slice("skin@"+m.name,c(m.a,m.b),l.filter(p=>p>=m.f),r,a,{nose:1,ribA:1,ribB:1});let x=p=>{let g=$n(t,p);return r(g,0,_t(g[1],g[2],m.f))};d.push({...m,p0:x(m.a),p1:x(m.b)}),f=m.b}return this.slice(e,c(f,u),l,r,a,{ribA:f>h,ribB:1}),d}box(e,t,n,i,r,a,o,l){let c=new Yt(n-t,r-i,o-a).toNonIndexed(),h=c.attributes.position,u=[],d=[],f=[];for(let m=0;m<h.count;m++)u.push(h.getX(m)+(t+n)/2,h.getY(m)+(i+r)/2,h.getZ(m)+(a+o)/2),d.push(m),l&&f.push(...l);this.add(e,u,d,null,l&&f)}tube(e,t,n,i,r,a,o=1,l=1){this.grid(e,t.length-1,r,(c,h)=>{let u=h/r*Math.PI*2;return[n+Math.sin(u)*t[c][1]*o,i+Math.cos(u)*t[c][1]*l,t[c][0]]},null,a&&(c=>typeof a=="function"?a(c):a))}done(){let e={};for(let[t,n]of Object.entries(this.g)){let i=Yh(n),r=t.split("@")[0];e[t]=r==="dark"||r==="glow"?(i.computeVertexNormals(),i):f0(i,.62)}return e}};function g0(s,e,t,n,i,r,a,o){let l=x=>n?`${x}@${n}`:x,c=e.s1-e.s0;if(e.kind==="2d"){let x=e.r0*.96,p=e.h0,g=e.h1*i;s.loft(l("metal"),[[e.s0-.35,t,e.y,x*1.05,p*1.08,p*1.08,9,9],[e.s0+c*.45,t,e.y,x,p*.8,p*.8,10,10],[e.s1,t,e.y,e.r1*.96,g,g,12,12]],{seg:24,rings:6,col:y=>{let b=(y-e.s0)/c;return[.42-b*.12,.42-b*.13,.44-b*.12]}}),s.loft(l("dark"),[[e.s0-.2,t,e.y,x*.9,p*.7,p*.7,9,9],[e.s1+.005,t,e.y,e.r1*.9,g*.84,g*.84,12,12]],{seg:24,rings:1,col:()=>[.07,.06,.06]}),s.cap(l("glow"),[t,e.y,x*.8,e.h1*.7,e.h1*.7,9,9],e.s0+c*.35,16);return}let h=e.kind==="serr"?15:18,u=r?3:1,d=x=>[.4-x*.2,.36-x*.19,.35-x*.15],f=Math.min(e.r0*.98,e.r1*i),m=e.kind==="serr"?.14:0;if(o){let x=[];for(let p=0;p<=6;p++){let g=_t(-1.05,.05,p/6);x.push([e.s0+e.r0*.985*Math.sin(g),e.r0*.985*Math.cos(g)])}s.tube(l("metal"),x,t,e.y,a,p=>[.36-p*.012,.33-p*.012,.32-p*.01])}for(let x=0;x<h;x++){let p=(x+.05)/h*6.28319,g=(x+.95)/h*6.28319;s.grid(l("metal"),4,u*2,(y,b)=>{let v=y/4,C=_t(p,g,b/(u*2)),R=_t(e.r0*.985,f,Math.pow(v,1.35))+(x%2?.012:0),w=1-Math.abs(b/(u*2)*2-1);return[t+Math.sin(C)*R,e.y+Math.cos(C)*R,e.s0+v*c+(y===4?m*(w-.5):0)]},null,(y,b)=>{let v=d(y/4),C=b===0||b===u*2?.55:1;return[v[0]*C,v[1]*C,v[2]*C]})}s.tube(l("dark"),[[e.s1-.01,f*.965],[e.s1-c*.45,_t(e.r0*.86,f,.45)*.93],[e.s0-.25,e.r0*.86]],t,e.y,a,x=>[[.16,.13,.12],[.08,.06,.055],[.03,.025,.025]][x]),s.cap(l("dark"),[t,e.y,e.r0*.86,e.r0*.86,e.r0*.86,2,2],e.s0-.24,a),s.grid(l("glow"),1,a,(x,p)=>{let g=p/a*6.28319,y=e.r0*(x?.74:.42);return[t+Math.sin(g)*y,e.y+Math.cos(g)*y,e.s0-.2]})}function x0(s,e,t,n,i,r){let a={aam:[2.9,.075],bvr:[3.6,.1],agm:[2.4,.15],bomb:[2.1,.19],tank:[4.8,.32],tip:[2.9,.075]}[e],[o,l]=a,c=r?10:6,h=e==="tip",u=h?n:n-(e==="tank"?.62:.34)-l*.4,d=i-o*.5,f=e==="tank"?[[0,.01],[.12,.45],[.3,.92],[.42,1],[.66,1],[.88,.55],[1,.04]]:e==="bomb"?[[0,.02],[.06,.45],[.2,.95],[.5,1],[.78,.62],[1,.3]]:[[0,.05],[.03,.5],[.09,.9],[.15,1],[.99,1],[1,.7]];s.tube("store",f.map(([x,p])=>[d+x*o,l*p]),t,u,c,e==="bomb"?[.32,.36,.28]:e==="agm"?[.62,.64,.6]:[.86,.88,.9]);let m=(x,p,g)=>{for(let y=0;y<4;y++){let b=Math.PI/4+y*Math.PI/2,v=Math.cos(b),C=Math.sin(b);s.add("store",[t+v*l*.8,u+C*l*.8,d+x*o,t+v*(l+g),u+C*(l+g),d+_t(x,p,.72)*o,t+v*(l+g),u+C*(l+g),d+p*o,t+v*l*.8,u+C*l*.8,d+p*o],[0,1,2,0,2,3],null,new Array(4).fill(e==="bomb"?[.3,.33,.27]:[.75,.77,.8]).flat())}};e==="aam"||e==="tip"?(m(.13,.22,.17),m(.86,1,.24)):e==="bvr"?(m(.45,.58,.2),m(.88,.99,.2)):e==="agm"?m(.55,.98,.22):m(.84,1,e==="tank"?.26:.16),h||s.box("store",t-.05,t+.05,u+l*.8,n+.06,i-(e==="tank"?1.1:.7),i+(e==="tank"?1.2:.8),[.6,.63,.66])}var Kh={};function v0(s,e){let t=s+(e?"H":"L");if(Kh[t])return Kh[t];let n=Cs[s],i=n.L,r=new al(i),a=e?32:18,o=n.big?1:0,l=e?9:5,c=i/2,h=rl(p0(n.body)),u=Math.max(...n.wing.map(E=>E[0]),...n.swing?n.swing.st.map(E=>E[0]):[0]);if(r.loft("skin",p0(n.body),{seg:a,rings:e?46:22,reg:Vt.body,u0:0,u1:i}),n.openNose){let E=h(0),q=E.slice();q[2]*=.9,q[3]*=.9,q[4]*=.9,r.loft("dark",[[0,...q],[1.1,...q.map((F,Z)=>Z>1&&Z<5?F*.8:F)]],{seg:a,rings:2}),r.grid("skin",1,a,(F,Z)=>{let H=si(F?q:E,Z/a*Math.PI*2);return[H[0],H[1],0]},()=>[.002,Vt.body[0]+.02]),r.cap("dark",h(1),1,a),r.tube("metal",[[-.5,.01],[-.1,n.spike*.62],[.35,n.spike],[1,n.spike]],0,0,a,[.45,.48,.45])}let d=n.nac||[],f=[Math.min(...d.map(E=>E.sec[0][0]),99),Math.max(...d.map(E=>E.sec[E.sec.length-1][0]),0)];for(let E of d)for(let q of E.x?[0,1]:[0]){let F=Py(E),Z=F[0][0],H=F[1][0]-Z+.6,U=rl(F),ie=q?-1:1,I=(ee,ne,se)=>{let pe=Math.max(0,1-(se-Z)/H),he=si(ne,ee),xe=(he[1]-ne[1])/(ne[3]+ne[4]),O=(he[0]-ne[0])/ne[2];return pe*pe*(-(E.rake||0)*(xe+.1)+(E.lean||0)*O*1.6+(E.smile||0)*(E.x?0:O*O))};r.loft("skin",F,{seg:a,rings:e?20:9,mirror:q,reg:Vt.nac,u0:f[0],u1:f[1],shift:I});let N=U(Z),B=N.slice(),Y=Math.min(.06,N[2]*.1);B[2]-=Y,B[3]-=Y,B[4]-=Y,r.grid("skin",1,a,(ee,ne)=>{let se=ne/a*Math.PI*2,pe=si(ee?B:N,se);return[ie*pe[0],pe[1],Z+I(se,N,Z)+(ee?.03:0)]},(ee,ne)=>[.004,_t(Vt.nac[0],Vt.nac[1],.1+.8*(ne/a))]);let j=E.fan?.35:1.7;if(r.grid("dark",3,a,(ee,ne)=>{let se=ne/a*Math.PI*2,pe=1-ee*.05,he=si([B[0],B[1],B[2]*pe,B[3]*pe,B[4]*pe,B[5],B[6]],se);return[ie*he[0],he[1],Z+I(se,N,Z)*(1-ee/3)+.03+ee/3*j]},null,ee=>{let ne=.13*(1-ee/3)+.008;return[ne,ne,ne]}),r.cap("dark",[B[0],B[1],B[2]*.86,B[3]*.86,B[4]*.86,B[5],B[6]],Z+j,a,ie),E.fan){for(let ee=0;ee<(e?22:12);ee++){let ne=ee/(e?22:12)*6.2832,se=B[2]*.95,pe=Math.cos(ne),he=Math.sin(ne);r.add("metal",[ie*N[0]+pe*.1,N[1]+he*.1,Z+.28,ie*N[0]+pe*se-he*.06,N[1]+he*se+pe*.06,Z+.24,ie*N[0]+pe*se+he*.06,N[1]+he*se-pe*.06,Z+.34],[0,1,2],null,[.3,.32,.34,.5,.52,.55,.3,.32,.34])}r.tube("metal",[[Z+.02,.01],[Z+.14,B[2]*.2],[Z+.3,B[2]*.3]],ie*N[0],N[1],10,[.55,.57,.6])}E.cone&&r.grid("metal",5,10,(ee,ne)=>{let se=ne/10*Math.PI,pe=E.cone*Math.min(1,.02+ee/4);return[ie*(N[0]-N[2]*.75+Math.sin(se)*pe*1.1),N[1]+Math.cos(se)*pe*1.35,Z-.42+ee*.2]},null,()=>[.5,.53,.55]),E.duct2&&r.box("metal",-.03,.03,N[1]-N[4],N[1]+N[3],Z+.05,Z+1.2,[.4,.42,.45]),E.split&&r.foil("skin",[[-.62,Z-.75,Z+.5,.05],[0,Z-E.split,Z+.5,.05],[.6,Z-.7,Z+.5,.05]],3,(ee,ne,se)=>[ie*(N[0]-N[2]-.04+ne),N[1]+ee[0],se],()=>[.3,Vt.nac[0]+.05])}for(let E of n.pods||[])for(let q of[1,-1]){let F=E.s1-E.s0,Z=E.flat||1;r.tube("skin",[[0,.02],[.08,.6],[.2,.95],[.4,1],[.7,.95],[.92,.55],[1,.05]].map(([H,U])=>[E.s0+H*F,E.r*U]),q*E.x,E.y,e?14:8,null,1,Z)}let m=el[s]||{},x=e&&!o,p=[],g=E=>p.push(E),y=(n.swing||{}).st||n.wing,b=(E,q)=>[q/i,_t(Vt.wing[0],Vt.wing[1],.015+.97*(E[0]/u))],v=n.swing&&[];for(let E of[1,-1]){let q=E>0?"R":"L",F=(U,ie,I)=>[E*U[0],U[3]+ie,I],Z=(U,ie,I)=>{if(!x)return r.foil(U,ie,l,F,b);for(let N of r.cut(U,ie,tl(s).list.map((B,Y)=>({...B,name:`f${Y}${q}`})),l,F,b))g({...N,side:E,parent:I})};n.swing?(r.foil("skin",n.wing,l,F,b),Z("skin@sw"+q,n.swing.st,"sw"+q)):Z("skin",n.wing);let H=(U,ie,I)=>{let N=Math.min(...U.map(pe=>pe[1])),B=Math.max(...U.map(pe=>pe[2])),Y=U[0][0],j=U[U.length-1][0],ee=Vt.fin,ne=(pe,he)=>[.5+ie*.25+.005+.24*((he-N)/(B-N)),_t(ee[0],ee[1],.02+.95*(pe[0]/j))],se=I+q;if(r.foil(I&&x?"skin@"+se:"skin",U,l,F,ne),I&&x){let pe=$n(U,Y+(j-Y)*.35),he=_t(pe[1],pe[2],.5),xe=F(U[0],0,he),O=U[U.length-1];g({name:se,job:I,side:E,p0:xe,p1:[E*j,_t(U[0][3],O[3],1),he]})}};n.stab&&H(n.stab,0,"stab"),n.can&&H(n.can,1,m.fixedCan?"":"can");for(let U of n.link||[])if(U.up)for(let ie of[1])r.foil("skin",[[U.y0,U.le+.5*ie,U.te,U.t],[U.y1,U.le,U.te+.6,U.t]],4,(I,N,B)=>[E*(U.x0+U.x1)/2+N,I[0],B],()=>[.3,Vt.nac[0]+.05]);else r.foil("skin",[[U.x0,U.le,U.te,U.y0,U.t],[U.x1,U.le,U.te,U.y1,U.t]],4,(ie,I,N)=>[E*ie[0],ie[3]+I,N],()=>[.6,Vt.body[0]+.05])}let C=(E,q)=>{for(let F of E||[])for(let Z of F.x?[1,-1]:[1]){let H=F.cant*Math.PI/180,U=Math.cos(H),ie=Math.sin(H),I=q?-1:1,N=F.st,B=Math.min(...N.map(O=>O[1])),Y=Math.max(...N.map(O=>O[2])),j=N[N.length-1][0],ee=Vt.fin,ne=F.x?Z:0,se=Z>0?"R":"L",pe=(O,ze,Fe)=>[Z*(F.x+ie*O[0]+U*ze),F.y+I*(U*O[0])-I*ie*ze,Fe],he=(O,ze)=>q?[.02+.1*((ze-B)/(Y-B)),_t(ee[0],ee[1],.2)]:[.005+.49*((ze-B)/(Y-B)),_t(ee[0],ee[1],.98-.96*(O[0]/j))],xe=x&&!q&&nl(s);if(xe)for(let O of r.cut("skin",N,[{...xe,name:"rud"+se}],l,pe,he))g({...O,job:"rud",side:ne});else if(x&&!q){let O=$n(N,j*.4),ze=_t(O[1],O[2],.5);r.foil("skin@fin"+se,N,l,pe,he),g({name:"fin"+se,job:"fin",side:ne,vtail:F.cant>35,p0:pe(N[0],0,ze),p1:pe(N[N.length-1],0,ze)})}else r.foil("skin",N,l,pe,he)}};C(n.fins,!1),C(n.vent,!0);let R=[],w=x?new al(i):null;n.noz.forEach((E,q)=>{for(let F of E.x?[1,-1]:[1]){let Z=F*E.x,H=E.kind==="fan",U=E.kind==="2d",ie=x&&!H?`noz${q}${F>0?"R":"L"}`:"",I=m.tvc;H?(r.tube("dark",[[E.s0-.1,E.r1*.96],[E.s1-.4,E.r1*.3]],Z,E.y,a,[.05,.05,.05]),r.tube("metal",[[E.s0-.2,E.r1*.45],[E.s1,E.r1*.36],[E.s1+.5,.03]],Z,E.y,a,[.35,.33,.32])):(U||r.tube("metal",[[E.s0-.45,E.r0*1],[E.s0+(I?-.04:.02),E.r0*1.015],[E.s0+(I?-.01:.05),E.r0*(I?.985:.96)]],Z,E.y,a,N=>N<2?[.5,.47,.46]:[.2,.19,.19]),r.log=[],g0(r,E,Z,ie,ie?U?.8:.92:1,e,a,ie&&I&&!U),w&&(w.replay=r.log.slice(),g0(w,E,Z,ie,U?1.35:1.2,e,a,I&&!U),g({name:ie,job:"noz",side:E.x?F:0,tvc:I||null,p0:[Z,E.y,E.s0-(U?.1:0)],p1:[Z+1,E.y,E.s0-(U?.1:0)]}))),R.push({tag:ie,x:Z,y:E.y,z:E.s1-c-(H?0:.12),rx:E.r1*.88,ry:U?E.h1*.9:E.r1*.88,fan:H})}});let T=n.canopy.map(E=>[E[0],0,E[1],E[2],E[3],.16,2,2]),M=rl(T),_=T[0][0],P=T[T.length-1][0];r.grid("glass",e?22:9,e?16:8,(E,q)=>{let F=_t(_,P,E/(e?22:9)),Z=M(F),H=_t(-Math.PI/2,Math.PI/2,q/(e?16:8)),U=si(Z,H);return[U[0],U[1],F]});for(let E of n.bows||[])r.grid("metal",1,14,(q,F)=>{let Z=E+q*(o?.12:.075),H=M(Z),U=_t(-Math.PI/2,Math.PI/2,F/14),ie=si([H[0],H[1],H[2]*1.02,H[3]*1.02,H[4],2,2],U);return[ie[0],ie[1],Z-(o?0:.1)*Math.sin(Math.abs(U))]},null,()=>[.17,.18,.2]);if(!o)for(let E of[1,-1])r.grid("metal",14,1,(q,F)=>{let Z=_t(_+.08,P-.25,q/14),H=M(Z);return[E*(H[2]*(1.03-F*.03)),H[1]+(F?.055:-.05),Z]},null,()=>[.2,.21,.23]);if(!o&&(r.grid("dark",12,4,(E,q)=>{let F=_t(_+.15,P-.3,E/12),Z=M(F);return[(q/2-1)*Z[2]*.94,Z[1]+.03+.02*Z[3],F]},null,()=>[.03,.032,.035]),e))for(let E=0;E<(n.seats||(s==="spook"?2:1));E++){let q=P-_,F=_+(s==="tempest"||s==="spook"?1.35+E*1.45:q*.42),Z=M(F),H=Z[1],U=Z[3];r.box("cock",-.2,.2,H-.1,H+U*.62,F+.2,F+.36,[.1,.11,.1]),r.box("cock",-.13,.13,H+U*.5,H+U*.82,F+.14,F+.32,[.16,.16,.12]),r.tube("cock",[[F-.2,.02],[F-.16,.09],[F-.08,.13],[F,.14],[F+.09,.11],[F+.13,.02]],0,H+U*.58,12,ie=>ie<3?[.03,.03,.04]:[.82,.83,.8],1,1.12),r.box("cock",-.21,.21,H-.12,H+U*.34,F-.08,F+.2,[.24,.27,.17]),r.box("cock",-Z[2]*.72,Z[2]*.72,H-.05,H+U*.3,F-.86,F-.5,[.05,.05,.055])}let V=h(0);if(n.pitot&&r.tube("metal",[[-n.pitot,.012],[-n.pitot*.5,.02],[.12,.045]],0,n.pitotY||V[1],6,[.5,.52,.55]),n.probe){let E=h(_+.2);r.tube("metal",[[_-1.25,.03],[_-.95,.055],[_-.9,.035],[_+.5,.05]],.2,E[1]+E[3]+.16,8,[.55,.57,.6])}if(n.irst){let E=h(_-.15);r.tube("glassb",[[-.13,.02],[-.08,.1],[0,.13],[.08,.1],[.12,.02]].map(([q,F])=>[_-.15+q,F]),.1,E[1]+E[3]+.02,10,[.1,.12,.16])}if(n.gun)for(let E=0;E<7;E++){let q=E/7*6.2832;r.tube("metal",[[-.35,.025],[.9,.025]],Math.cos(q)*.09,-.42+Math.sin(q)*.09,6,[.16,.16,.17])}if(!o&&e){let E=i*.42,q=h(E);r.foil("skin",[[0,E,E+.5,.04],[.26,E+.2,E+.48,.02]],3,(Z,H,U)=>[H,q[1]+q[3]-.03+Z[0],U],()=>[.45,Vt.body[0]+.03]);let F=h(E*.8);r.foil("skin",[[0,E*.8,E*.8+.4,.04],[.22,E*.8+.16,E*.8+.38,.02]],3,(Z,H,U)=>[H,F[1]-F[4]+.03-Z[0],U],()=>[.4,Vt.body[1]-.03])}let z=y[y.length-1];for(let E of n.stores||[])for(let q of[1,-1])if(E[2]==="tip")x0(r,"tip",q*(z[0]+.05),z[3],(z[1]+z[2])/2-.35,e);else{let F=$n(n.wing,E[0]);x0(r,E[2],q*E[0],F[3]-F[4]*.4,E[1],e)}let L=[[z[0],z[3],(z[1]+z[2])/2,0],[-z[0],z[3],(z[1]+z[2])/2,1]],$=r.done();if(w)for(let[E,q]of Object.entries(w.g))E.startsWith("glow")||($[E].morphAttributes.position=[Yh(q).attributes.position]);v&&v.push($["skin@swR"],$["skin@swL"]);for(let E of p){let q=E.p1.map((H,U)=>H-E.p0[U]),F=Math.hypot(...q),Z=(E.job==="rud"||E.job==="fin"?q[1]:q[0])<0?-1:1;E.axis=q.map(H=>H*Z/F),E.at=[E.p0[0],E.p0[1],E.p0[2]-c],E.geo=["skin","metal","dark","glow"].filter(H=>$[`${H}@${E.name}`]).map(H=>[H,$[`${H}@${E.name}`]])}return Kh[t]={id:s,a:n,geo:$,parts:p,swing:v,exits:R,lights:L,hs:u,uvN:f,bf:h,cf:M}}var Tn=(s,e=1)=>`rgba(${s>>16&255},${s>>8&255},${s&255},${e})`,Ca=(s,e,t)=>{let n=i=>Math.round((s>>i&255)*(1-t)+(e>>i&255)*t);return n(16)<<16|n(8)<<8|n(0)},y0=s=>(.3*(s>>16&255)+.59*(s>>8&255)+.11*(s&255))/255,os=new Map;function _0(s,[e,t,n],i,r){let a=[s,e,t,n,i,r].join();if(os.has(a)){let I=os.get(a);return os.delete(a),os.set(a,I),I}let o=Cs[s],l=o.L,c=r,h=11+s.length*7+s.charCodeAt(1),u=()=>(h=h*16807%2147483647)/2147483647,d=(I,N)=>I+u()*(N-I),f=()=>{let I=document.createElement("canvas");return I.width=I.height=c,I.getContext("2d",{willReadFrequently:!0})},m=f(),x=f();x.fillStyle="#c8c8c8",x.fillRect(0,0,c,c);let p=(o.swing||{}).st||o.wing,g=Math.max(...o.wing.map(I=>I[0]),...p.map(I=>I[0])),y=o.big,b=c/1024,v=i==="display"?e:Ca(e,11186874,.55),C=(I,N,B,Y,j,ee)=>({x:N*c,y:I[0]*c,w:B*c,h:(I[1]-I[0])*c,kx:B*c/(j-Y),ky:(I[1]-I[0])*c/ee,s0:Y,len:j-Y,hgt:ee}),R=(I,N)=>{for(let B of[m,x])B.save(),B.beginPath(),B.rect(I.x,I.y,I.w,I.h),B.clip(),B.translate(I.x-I.s0*I.kx,I.y);N(),m.restore(),x.restore()},w=(I,N,B=1.3,Y=.5,j=60)=>{for(let ee of[m,x])ee.beginPath(),N.forEach(([ne,se],pe)=>pe?ee.lineTo(ne*I.kx,se*I.ky):ee.moveTo(ne*I.kx,se*I.ky));m.strokeStyle=`rgba(18,20,24,${Y})`,m.lineWidth=B*b,m.stroke(),x.strokeStyle=`rgb(${j},${j},${j})`,x.lineWidth=(B+.5)*b,x.stroke()},T=(I,N,B,Y,j)=>{let ee=Math.hypot((Y-N)*I.kx,(j-B)*I.ky),ne=Math.floor(ee/(7*b));m.fillStyle="rgba(20,22,26,0.22)",x.fillStyle="#e6e6e6";for(let se=1;se<ne;se++){let pe=(N+(Y-N)*se/ne)*I.kx,he=(B+(j-B)*se/ne)*I.ky;m.fillRect(pe,he,1.1*b,1.1*b),x.fillRect(pe-.4,he-.4,1.8*b,1.8*b)}},M=(I,N,B,Y,j)=>{w(I,[[N,B],[N+Y,B],[N+Y,B+j],[N,B+j],[N,B]],1,.42,95),m.fillStyle=`rgba(${u()<.5?"255,255,255":"0,0,0"},${d(.03,.09)})`,m.fillRect(N*I.kx,B*I.ky,Y*I.kx,j*I.ky)},_=(I,N,B)=>{let Y=I.s0*I.kx,j=I.w;m.fillStyle=Tn(B?i==="lowvis"?e:t:e),m.fillRect(Y,0,j,I.h);let ee=(ne,se,pe,he,xe)=>{m.fillStyle=Tn(ne),m.beginPath();let O=11;for(let ze=0;ze<=O;ze++){let Fe=ze/O*6.283,We=he*(.62+.38*Math.sin(Fe*2+se*1.7)+.22*Math.sin(Fe*3+pe*2.3)),De=(se+Math.cos(Fe)*We*xe)*I.kx,it=(pe+Math.sin(Fe)*We)*I.ky;ze?m.lineTo(De,it):m.moveTo(De,it)}m.fill()};if(i==="lowvis"){if(m.fillStyle=Tn(t,.85),N){m.beginPath();let ne=I.hgt;m.moveTo((I.s0+l*.3)*I.kx,0),m.bezierCurveTo(l*.42*I.kx,ne*.62*I.ky,l*.55*I.kx,ne*.42*I.ky,l*.66*I.kx,ne*.6*I.ky),m.bezierCurveTo(l*.74*I.kx,ne*.5*I.ky,l*.8*I.kx,ne*.2*I.ky,l*.92*I.kx,0),m.fill()}}else if(i==="camo")for(let ne=0;ne<26;ne++)ee(ne%3===2?Ca(e,n,.6):t,I.s0+u()*I.len,u()*I.hgt,d(.5,1.25)*(y?2.4:1),1.7);else if(i==="splinter")for(let ne=0;ne<24;ne++){let se=I.s0+u()*I.len,pe=u()*I.hgt,he=d(.8,2.2)*(y?2.2:1);m.fillStyle=Tn(ne%3===0?Ca(e,n,.55):t),m.beginPath();for(let xe=0;xe<4;xe++)m.lineTo((se+d(-he,he))*I.kx,(pe+d(-he,he)*.7)*I.ky);m.fill()}else if(i==="tiger")for(let ne=0;ne<26;ne++){let se=I.s0+ne/26*I.len+d(-.2,.2),pe=d(.12,.34),he=d(.45,1)*I.hgt;m.fillStyle=Tn(t),m.beginPath(),m.moveTo(se*I.kx,0),m.quadraticCurveTo((se+.7)*I.kx,he*.5*I.ky,(se+.35)*I.kx,he*I.ky),m.quadraticCurveTo((se+.75)*I.kx,he*.4*I.ky,(se+pe)*I.kx,0),m.fill()}else if(i==="display"&&(m.fillStyle=Tn(n),N))for(let[ne,se]of[[.62,.34],[.72,.12]])m.beginPath(),m.moveTo((I.s0+I.len*.22)*I.kx,I.hgt*ne*.2*I.ky),m.lineTo((I.s0+I.len)*I.kx,I.hgt*ne*I.ky),m.lineTo((I.s0+I.len)*I.kx,I.hgt*(ne+se*.35)*I.ky),m.fill()},P=(I,N,B)=>{for(let Y=0;Y<N;Y++){let j=I.s0+u()*I.len,ee=u()*I.hgt,ne=d(.3,2.2),se=u()<.62,pe=m.createLinearGradient(j*I.kx,0,(j+ne)*I.kx,0),he=se?"14,15,18":"255,255,255",xe=d(.05,se?.17:.13);pe.addColorStop(0,`rgba(${he},${xe})`),pe.addColorStop(1,`rgba(${he},0)`),m.fillStyle=pe,m.fillRect(j*I.kx,ee*I.ky,ne*I.kx,d(.7,4.5)*b)}for(let Y=0;Y<N*.45;Y++){let j=I.s0+u()*I.len,ee=u()*I.hgt;m.strokeStyle=`rgba(228,232,236,${d(.12,.4)})`,m.lineWidth=d(.5,1.1)*b,m.beginPath(),m.moveTo(j*I.kx,ee*I.ky),m.lineTo((j+d(-.22,.22))*I.kx,(ee+d(-.1,.1))*I.ky),m.stroke()}},V=(I,N,B)=>{let Y=xe=>{let O=0;for(;O<N.length-2&&xe>N[O+1][0];)O++;let ze=N[O],Fe=N[O+1],We=Math.min(1,Math.max(0,(xe-ze[0])/(Fe[0]-ze[0]||1e-6)));return[ze[1]+(Fe[1]-ze[1])*We,ze[2]+(Fe[2]-ze[2])*We]},j=(xe,O)=>{let[ze,Fe]=Y(xe);return[ze+(Fe-ze)*O,B.y?B.y(xe):xe]},ee=B.x0,ne=N[N.length-1][0],se=ne-ee,pe=(xe,O,ze,Fe,We,De)=>{let it=[];for(let ke=0;ke<=12;ke++)it.push(j(ee+se*(O+(ze-O)*ke/12),xe));return w(I,it,Fe,We,De),it};for(let xe of B.spars||[.3,.5]){let O=pe(xe,.02,.96,1,.3,120);T(I,O[0][0],O[0][1],O[12][0],O[12][1])}let he=Math.max(3,Math.round(se/(y?2.4:.85)));for(let xe=1;xe<he;xe++){let O=ee+se*xe/he,ze=j(O,.1),Fe=j(O,B.hinge||.75);w(I,[ze,Fe],.9,.26,130)}if(B.slat){pe(.1,.04,.95,1.5,.5,50);for(let xe of[.35,.65])w(I,[j(ee+se*xe,0),j(ee+se*xe,.1)],1.2,.45,70)}for(let[xe,O,ze]of B.flaps||[])pe(ze,xe,O,2,.72,10),w(I,[j(ee+se*xe,ze),j(ee+se*xe,1)],2,.72,10),w(I,[j(ee+se*O,ze),j(ee+se*O,1)],2,.72,10);for(let xe=0;xe<se*(y?.6:1.3);xe++){let O=ee+se*d(.05,.85),ze=j(O,d(.15,.6));M(I,ze[0],ze[1],d(.12,.45)*(y?2:1),d(.08,.22)*(I.ky>0?1:-1))}for(let xe=0;xe<se*14;xe++){let O=j(ee+se*u(),d(-.005,.035));m.fillStyle=`rgba(206,210,214,${d(.15,.6)})`,m.fillRect(O[0]*I.kx,O[1]*I.ky,d(1,5)*b,d(.6,1.6)*b)}return j},z=C(Vt.wing,0,1,0,l,g/.97);R(z,()=>{_(z,!0);let I=p.map(ee=>[ee[0],ee[1],ee[2]]),N=!o.stab,B=tl(s),Y=B.x0,j=V(z,I,{x0:Y,slat:1,spars:[.28,.42,.58],hinge:N?.82:.74,flaps:B.list.map(ee=>[(ee.a-Y)/(B.x1-Y),(ee.b-Y)/(B.x1-Y),ee.f])});if(i!=="display"){let ee=I[I.length-1][0];m.fillStyle=Tn(n,i==="lowvis"?.55:.9),m.beginPath();for(let[ne,se]of[[ee*.9,0],[ee*.95,0],[ee*.95,1],[ee*.9,1]]){let pe=j(ne,se);m.lineTo(pe[0]*z.kx,pe[1]*z.ky)}m.fill()}w(z,[[o.wing[0][1],o.wing[0][0]],...o.wing.slice(1,3).map(ee=>[(ee[1]+ee[2])/2,ee[0]+.12])],1,.2,130),P(z,230)});let L=C(Vt.body,0,1,0,l,1),$=o.noz[0];if(R(L,()=>{if(_(L,!1),i!=="display"){m.fillStyle=Tn(v),m.beginPath(),m.moveTo(0,2*L.ky);for(let B=0;B<=40;B++)m.lineTo(l*B/40*L.kx,(.6+.035*Math.sin(B*.8)+(B<6?(6-B)*.015:0))*L.ky);m.lineTo(l*L.kx,2*L.ky),m.fill()}i==="lowvis"&&(m.fillStyle=Tn(t,.75),m.beginPath(),m.moveTo(l*.34*L.kx,0),m.quadraticCurveTo(l*.42*L.kx,.4*L.ky,l*.6*L.kx,.36*L.ky),m.quadraticCurveTo(l*.8*L.kx,.44*L.ky,l*.95*L.kx,0),m.fill()),m.fillStyle=Tn(y?Ca(e,2764339,.75):Ca(e,n,i==="display"?1:.42)),m.fillRect(0,0,o.radome*L.kx,L.h),w(L,[[o.radome,0],[o.radome,1]],2,.6,40);let I=o.canopy[0][0];y||(m.fillStyle="rgba(22,24,27,0.86)",m.beginPath(),m.moveTo(Math.max(.5,o.radome*.75)*L.kx,0),m.lineTo(I*L.kx,.2*L.ky),m.lineTo((I+.9)*L.kx,.2*L.ky),m.lineTo((I+.9)*L.kx,0),m.fill());let N=o.radome;for(;N<l*.93;){N+=d(.55,1.15)*(y?2.2:1);let B=0;for(;B<1;){let Y=B+d(.12,.5);u()<.86&&(w(L,[[N,B],[N,Math.min(1,Y)]],1.2,.42,85),T(L,N+.05,B,N+.05,Math.min(1,Y))),B=Y}}for(let B of[.09,.2,.33,.47,.62,.76,.9]){let Y=o.radome;for(;Y<l*.93;){let j=Y+d(.8,3.2);u()<.72&&w(L,[[Y,B],[Math.min(l*.93,j),B]],1.1,.38,95),Y=j}}for(let B=0;B<(y?40:34);B++)M(L,d(o.radome+.2,l*.85),d(.04,.92),d(.15,.6),d(.03,.09));for(let[B,Y]of[[l*.48,.13],[l*.62,.1],[l*.7,.16]])if(!y)for(let j=0;j<6;j++)m.fillStyle="rgba(8,9,11,0.8)",m.fillRect((B+j*.075)*L.kx,Y*L.ky,.04*L.kx,.05*L.ky),x.fillStyle="#303030",x.fillRect((B+j*.075)*L.kx,Y*L.ky,.04*L.kx,.05*L.ky);if(!y&&!o.stealth){m.fillStyle="rgba(10,10,12,0.9)",m.beginPath(),m.ellipse(I*1.25*L.kx,.34*L.ky,.22*L.kx,.022*L.ky,0,0,7),m.fill();let B=m.createLinearGradient(I*1.25*L.kx,0,(I*1.25+1.6)*L.kx,0);B.addColorStop(0,"rgba(20,20,22,0.4)"),B.addColorStop(1,"rgba(20,20,22,0)"),m.fillStyle=B,m.fillRect(I*1.25*L.kx,.31*L.ky,1.6*L.kx,.07*L.ky)}if(o.windows){m.fillStyle=Tn(n),m.fillRect(3.5*L.kx,.5*L.ky,l*L.kx,.035*L.ky),m.fillStyle="#1b2026";for(let B=5;B<l*.8;B+=.62)m.fillRect(B*L.kx,.435*L.ky,.24*L.kx,.028*L.ky);for(let B=6;B<14;B+=.62)m.fillRect(B*L.kx,.25*L.ky,.24*L.kx,.024*L.ky)}if($&&$.kind!=="fan"){let B=$.s0-1.9,Y=m.createLinearGradient(B*L.kx,0,$.s0*L.kx,0);Y.addColorStop(0,"rgba(52,44,40,0)"),Y.addColorStop(1,"rgba(46,38,35,0.72)"),m.fillStyle=Y,m.fillRect(B*L.kx,0,4*L.kx,L.h)}P(L,260)}),o.nac&&o.nac.length){let I=Math.min(...o.nac.map(Y=>Y.sec[0][0])),N=Math.max(...o.nac.map(Y=>Y.sec[Y.sec.length-1][0])),B=C(Vt.nac,0,1,I,N,1);R(B,()=>{_(B,!1),m.fillStyle=Tn(i==="display"?e:v,.95),m.fillRect(I*B.kx,.56*B.ky,B.w,B.h);let Y=I;for(w(B,[[I+.16,0],[I+.16,1]],1.6,.5,60);Y<N;)Y+=d(.6,1.2)*(y?2:1),w(B,[[Y,0],[Y,1]],1.2,.42,85),T(B,Y+.05,0,Y+.05,1);for(let j of[.16,.4,.62,.84])w(B,[[I+.2,j],[N,j]],1,.34,100);for(let j=0;j<16;j++)M(B,d(I+.3,N-.8),d(.05,.9),d(.2,.6),d(.05,.13));if($&&$.kind!=="fan"&&o.nac[0].x&&N>$.s0-1){let j=m.createLinearGradient((N-2.6)*B.kx,0,N*B.kx,0);j.addColorStop(0,"rgba(70,62,60,0)"),j.addColorStop(.55,"rgba(92,84,86,0.5)"),j.addColorStop(1,"rgba(58,48,46,0.88)"),m.fillStyle=j,m.fillRect((N-2.6)*B.kx,0,2.7*B.kx,B.h)}P(B,120)})}let E=(I,N,B,Y)=>{if(!I)return;let j=Math.min(...I.map(he=>he[1])),ee=Math.max(...I.map(he=>he[2])),ne=I[I.length-1][0],se=C(Vt.fin,N,B,j,ee,ne/.96),pe=Y.flip?he=>ne*1.02-he:he=>he+ne*.02;R(se,()=>{_(se,!0,Y.flip&&i!=="display");let he=V(se,I.map(xe=>[xe[0],xe[1],xe[2]]),{x0:I[0][0],y:pe,spars:Y.flip?[.3,.5]:[.45],hinge:.7,flaps:Y.hinge?[[Y.hinge.a/ne,Y.hinge.b/ne,Y.hinge.f]]:[]});if(Y.flip){let xe=(O,ze,Fe,We)=>{m.fillStyle=Tn(Fe,We),m.beginPath();for(let[De,it]of[[O,0],[ze,0],[ze,1],[O,1]]){let ke=he(ne*De,it);m.lineTo(ke[0]*se.kx,ke[1]*se.ky)}m.fill()};xe(.84,1.02,n,.95),i!=="lowvis"&&xe(.77,.8,n,.9),w(se,[he(ne*.84,0),he(ne*.84,1)],1.4,.5,60),o.windows&&xe(0,1.02,n,.9)}P(se,60)})};o.fins&&E(o.fins[0].st,0,.5,{flip:1,hinge:nl(s)}),E(o.stab,.5,.25,{}),E(o.can,.75,.25,{});let q=m.getImageData(0,0,c,c),F=x.getImageData(0,0,c,c).data,Z=q.data;for(let I=3;I<Z.length;I+=4)Z[I]=F[I-3];let H=new Uint8Array(Z.length),U=c*4;for(let I=0;I<c;I++)H.set(Z.subarray((c-1-I)*U,(c-I)*U),I*U);let ie=new ei(H,c,c,nn);for(ie.colorSpace=Pt,ie.minFilter=cn,ie.magFilter=Tt,ie.generateMipmaps=!0,ie.anisotropy=4,ie.needsUpdate=!0,os.set(a,ie);os.size>12;){let[I,N]=os.entries().next().value;N.dispose(),os.delete(I)}return ie}var ol=class extends Pi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new su(t)}),this.register(function(t){return new ru(t)}),this.register(function(t){return new pu(t)}),this.register(function(t){return new mu(t)}),this.register(function(t){return new gu(t)}),this.register(function(t){return new ou(t)}),this.register(function(t){return new lu(t)}),this.register(function(t){return new cu(t)}),this.register(function(t){return new hu(t)}),this.register(function(t){return new iu(t)}),this.register(function(t){return new uu(t)}),this.register(function(t){return new au(t)}),this.register(function(t){return new fu(t)}),this.register(function(t){return new du(t)}),this.register(function(t){return new tu(t)}),this.register(function(t){return new xu(t)}),this.register(function(t){return new vu(t)})}load(e,t,n,i){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let c=rs.extractUrlBase(e);a=rs.resolveURL(c,this.path)}else a=rs.extractUrlBase(e);this.manager.itemStart(e);let o=function(c){i?i(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new ba(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,a,function(h){t(h),r.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r,a={},o={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===T0){try{a[Qe.KHR_BINARY_GLTF]=new yu(e)}catch(u){i&&i(u);return}r=JSON.parse(a[Qe.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Eu(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(u){case Qe.KHR_MATERIALS_UNLIT:a[u]=new nu;break;case Qe.KHR_DRACO_MESH_COMPRESSION:a[u]=new _u(r,this.dracoLoader);break;case Qe.KHR_TEXTURE_TRANSFORM:a[u]=new bu;break;case Qe.KHR_MESH_QUANTIZATION:a[u]=new Mu;break;default:d.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}};function Ly(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}var Qe={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},tu=class{constructor(e){this.parser=e,this.name=Qe.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,h=new fe(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],rn);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Li(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Ar(h),c.distance=u;break;case"spot":c=new Wo(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),c.decay=2,Di(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),i=Promise.resolve(c),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}},nu=class{constructor(){this.name=Qe.KHR_MATERIALS_UNLIT}getMaterialType(){return yt}extendParams(e,t,n){let i=[];e.color=new fe(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],rn),e.opacity=a[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,Pt))}return Promise.all(i)}},iu=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},su=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:dn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){let o=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Se(o,o)}return Promise.all(r)}},ru=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:dn}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},au=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:dn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(r)}},ou=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:dn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new fe(0,0,0),t.sheenRoughness=0,t.sheen=1;let a=i.extensions[this.name];if(a.sheenColorFactor!==void 0){let o=a.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],rn)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",a.sheenColorTexture,Pt)),a.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(r)}},lu=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:dn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",a.transmissionTexture)),Promise.all(r)}},cu=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:dn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];t.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;let o=a.attenuationColor||[1,1,1];return t.attenuationColor=new fe().setRGB(o[0],o[1],o[2],rn),Promise.all(r)}},hu=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:dn}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},uu=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:dn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];t.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",a.specularTexture));let o=a.specularColorFactor||[1,1,1];return t.specularColor=new fe().setRGB(o[0],o[1],o[2],rn),a.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",a.specularColorTexture,Pt)),Promise.all(r)}},du=class{constructor(e){this.parser=e,this.name=Qe.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:dn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];return t.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",a.bumpTexture)),Promise.all(r)}},fu=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:dn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",a.anisotropyTexture)),Promise.all(r)}},pu=class{constructor(e){this.parser=e,this.name=Qe.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},mu=class{constructor(e){this.parser=e,this.name=Qe.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=i.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,a.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},gu=class{constructor(e){this.parser=e,this.name=Qe.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=i.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,a.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},xu=class{constructor(e){this.name=Qe.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let l=i.byteOffset||0,c=i.byteLength||0,h=i.count,u=i.byteStride,d=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,d,i.mode,i.filter).then(function(f){return f.buffer}):a.ready.then(function(){let f=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(f),h,u,d,i.mode,i.filter),f})})}else return null}},vu=class{constructor(e){this.name=Qe.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let c of i.primitives)if(c.mode!==Pn.TRIANGLES&&c.mode!==Pn.TRIANGLE_STRIP&&c.mode!==Pn.TRIANGLE_FAN&&c.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],l={};for(let c in a)o.push(this.parser.getDependency("accessor",a[c]).then(h=>(l[c]=h,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],d=c[0].count,f=[];for(let m of u){let x=new Le,p=new D,g=new Lt,y=new D(1,1,1),b=new es(m.geometry,m.material,d);for(let v=0;v<d;v++)l.TRANSLATION&&p.fromBufferAttribute(l.TRANSLATION,v),l.ROTATION&&g.fromBufferAttribute(l.ROTATION,v),l.SCALE&&y.fromBufferAttribute(l.SCALE,v),b.setMatrixAt(v,x.compose(p,g,y));for(let v in l)if(v==="_COLOR_0"){let C=l[v];b.instanceColor=new ti(C.array,C.itemSize,C.normalized)}else v!=="TRANSLATION"&&v!=="ROTATION"&&v!=="SCALE"&&m.geometry.setAttribute(v,l[v]);Rt.prototype.copy.call(b,m),this.parser.assignFinalMaterial(b),f.push(b)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}},T0="glTF",Ia=12,b0={JSON:1313821514,BIN:5130562},yu=class{constructor(e){this.name=Qe.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Ia),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==T0)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-Ia,r=new DataView(e,Ia),a=0;for(;a<i;){let o=r.getUint32(a,!0);a+=4;let l=r.getUint32(a,!0);if(a+=4,l===b0.JSON){let c=new Uint8Array(e,Ia+a,o);this.content=n.decode(c)}else if(l===b0.BIN){let c=Ia+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},_u=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Qe.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(let h in a){let u=wu[h]||h.toLowerCase();o[u]=a[h]}for(let h in e.attributes){let u=wu[h]||h.toLowerCase();if(a[h]!==void 0){let d=n.accessors[e.attributes[h]],f=Nr[d.componentType];c[u]=f.name,l[u]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,d){i.decodeDracoFile(h,function(f){for(let m in f.attributes){let x=f.attributes[m],p=l[m];p!==void 0&&(x.normalized=p)}u(f)},o,c,rn,d)})})}},bu=class{constructor(){this.name=Qe.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Mu=class{constructor(){this.name=Qe.KHR_MESH_QUANTIZATION}},ll=class extends ns{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let a=0;a!==i;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,h=i-t,u=(n-t)/h,d=u*u,f=d*u,m=e*c,x=m-c,p=-2*f+3*d,g=f-d,y=1-p,b=g-d+u;for(let v=0;v!==o;v++){let C=a[x+v+o],R=a[x+v+l]*h,w=a[m+v+o],T=a[m+v]*h;r[v]=y*C+b*R+p*w+g*T}return r}},ky=new Lt,Su=class extends ll{interpolate_(e,t,n,i){let r=super.interpolate_(e,t,n,i);return ky.fromArray(r).normalize().toArray(r),r}},Pn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Nr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},M0={9728:sn,9729:Tt,9984:kh,9985:aa,9986:ar,9987:cn},S0={33071:wi,33648:ha,10497:hn},Jh={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},wu={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ls={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Dy={CUBICSPLINE:void 0,LINEAR:xr,STEP:gr},Qh={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Ny(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new mt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Rn})),s.DefaultMaterial}function Ds(s,e,t){for(let n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Di(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Uy(s,e,t){let n=!1,i=!1,r=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let a=[],o=[],l=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(n){let d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):s.attributes.position;a.push(d)}if(i){let d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):s.attributes.normal;o.push(d)}if(r){let d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):s.attributes.color;l.push(d)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],d=c[2];return n&&(s.morphAttributes.position=h),i&&(s.morphAttributes.normal=u),r&&(s.morphAttributes.color=d),s.morphTargetsRelative=!0,s})}function Fy(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Oy(s){let e,t=s.extensions&&s.extensions[Qe.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+eu(t.attributes):e=s.indices+":"+eu(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+eu(s.targets[n]);return e}function eu(s){let e="",t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function Tu(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function By(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var zy=new Le,Eu=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Ly,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,a=-1;if(typeof navigator!="undefined"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let l=o.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap=="undefined"||n&&i<17||r&&a<98?this.textureLoader=new Go(this.options.manager):this.textureLoader=new $o(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new ba(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][i.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:i.asset,parser:n,userData:{}};return Ds(r,o,i),Di(o,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(let l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){let a=t[i].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let i=0,r=e.length;i<r;i++){let a=e[i];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),r=(a,o)=>{let l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(let[c,h]of a.children.entries())r(h,o.children[c])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Qe.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,a){n.load(rs.resolveURL(t.uri,i.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let a=Jh[i.type],o=Nr[i.componentType],l=i.normalized===!0,c=new o(i.count*a);return Promise.resolve(new Ze(c,a,l))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],l=Jh[i.type],c=Nr[i.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,d=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,m=i.normalized===!0,x,p;if(f&&f!==u){let g=Math.floor(d/f),y="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+g+":"+i.count,b=t.cache.get(y);b||(x=new c(o,g*f,i.count*f/h),b=new ma(x,f/h),t.cache.add(y,b)),p=new ga(b,l,d%f/h,m)}else o===null?x=new c(i.count*l):x=new c(o,d,i.count*l),p=new Ze(x,l,m);if(i.sparse!==void 0){let g=Jh.SCALAR,y=Nr[i.sparse.indices.componentType],b=i.sparse.indices.byteOffset||0,v=i.sparse.values.byteOffset||0,C=new y(a[1],b,i.sparse.count*g),R=new c(a[2],v,i.sparse.count*l);o!==null&&(p=new Ze(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let w=0,T=C.length;w<T;w++){let M=C[w];if(p.setX(M,R[w*l]),l>=2&&p.setY(M,R[w*l+1]),l>=3&&p.setZ(M,R[w*l+2]),l>=4&&p.setW(M,R[w*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}p.normalized=m}return p})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let l=n.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){let i=this,r=this.json,a=r.textures[e],o=r.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let d=(r.samplers||{})[a.sampler]||{};return h.magFilter=M0[d.magFilter]||Tt,h.minFilter=M0[d.minFilter]||cn,h.wrapS=S0[d.wrapS]||hn,h.wrapT=S0[d.wrapT]||hn,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==sn&&h.minFilter!==Tt,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let a=i.images[e],o=self.URL||self.webkitURL,l=a.uri||"",c=!1;if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(u){c=!0;let d=new Blob([u],{type:a.mimeType});return l=o.createObjectURL(d),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(l).then(function(u){return new Promise(function(d,f){let m=d;t.isImageBitmapLoader===!0&&(m=function(x){let p=new Xt(x);p.needsUpdate=!0,d(p)}),t.load(rs.resolveURL(u,r.path),m,void 0,f)})}).then(function(u){return c===!0&&o.revokeObjectURL(l),Di(u,a),u.userData.mimeType=a.mimeType||By(a.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[Qe.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[Qe.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let l=r.associations.get(a);a=r.extensions[Qe.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,l)}}return i!==void 0&&(a.colorSpace=i),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new ya,un.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new va,un.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(i||r||a){let o="ClonedMaterial:"+n.uuid+":";i&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),r&&(l.vertexColors=!0),a&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return mt}loadMaterial(e){let t=this,n=this.json,i=this.extensions,r=n.materials[e],a,o={},l=r.extensions||{},c=[];if(l[Qe.KHR_MATERIALS_UNLIT]){let u=i[Qe.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),c.push(u.extendParams(o,r,t))}else{let u=r.pbrMetallicRoughness||{};if(o.color=new fe(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],rn),o.opacity=d[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",u.baseColorTexture,Pt)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=At);let h=r.alphaMode||Qh.OPAQUE;if(h===Qh.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===Qh.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==yt&&(c.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new Se(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;o.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&a!==yt&&(c.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==yt){let u=r.emissiveFactor;o.emissive=new fe().setRGB(u[0],u[1],u[2],rn)}return r.emissiveTexture!==void 0&&a!==yt&&c.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,Pt)),Promise.all(c).then(function(){let u=new a(o);return r.name&&(u.name=r.name),Di(u,r),t.associations.set(u,{materials:e}),r.extensions&&Ds(i,u,r),u})}createUniqueName(e){let t=vt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function r(o){return n[Qe.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return w0(l,o,t)})}let a=[];for(let o=0,l=e.length;o<l;o++){let c=e[o],h=Oy(c),u=i[h];if(u)a.push(u.promise);else{let d;c.extensions&&c.extensions[Qe.KHR_DRACO_MESH_COMPRESSION]?d=r(c):d=w0(new ht,c,t),i[h]={primitive:c,promise:d},a.push(d)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,i=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let l=0,c=a.length;l<c;l++){let h=a[l].material===void 0?Ny(this.cache):this.getDependency("material",a[l].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let f=0,m=h.length;f<m;f++){let x=h[f],p=a[f],g,y=c[f];if(p.mode===Pn.TRIANGLES||p.mode===Pn.TRIANGLE_STRIP||p.mode===Pn.TRIANGLE_FAN||p.mode===void 0)g=r.isSkinnedMesh===!0?new Do(x,y):new Ae(x,y),g.isSkinnedMesh===!0&&g.normalizeSkinWeights(),p.mode===Pn.TRIANGLE_STRIP?g.geometry=jh(g.geometry,jo):p.mode===Pn.TRIANGLE_FAN&&(g.geometry=jh(g.geometry,Sa));else if(p.mode===Pn.LINES)g=new Oo(x,y);else if(p.mode===Pn.LINE_STRIP)g=new Mr(x,y);else if(p.mode===Pn.LINE_LOOP)g=new Bo(x,y);else if(p.mode===Pn.POINTS)g=new Sr(x,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+p.mode);Object.keys(g.geometry.morphAttributes).length>0&&Fy(g,r),g.name=t.createUniqueName(r.name||"mesh_"+e),Di(g,r),p.extensions&&Ds(i,g,p),t.assignFinalMaterial(g),u.push(g)}for(let f=0,m=u.length;f<m;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return r.extensions&&Ds(i,u[0],r),u[0];let d=new Ft;r.extensions&&Ds(i,d,r),t.associations.set(d,{meshes:e});for(let f=0,m=u.length;f<m;f++)d.add(u[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Et(Xf.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new Qn(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Di(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),a=i,o=[],l=[];for(let c=0,h=a.length;c<h;c++){let u=a[c];if(u){o.push(u);let d=new Le;r!==null&&d.fromArray(r.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new No(o,l)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,a=[],o=[],l=[],c=[],h=[];for(let u=0,d=i.channels.length;u<d;u++){let f=i.channels[u],m=i.samplers[f.sampler],x=f.target,p=x.node,g=i.parameters!==void 0?i.parameters[m.input]:m.input,y=i.parameters!==void 0?i.parameters[m.output]:m.output;x.node!==void 0&&(a.push(this.getDependency("node",p)),o.push(this.getDependency("accessor",g)),l.push(this.getDependency("accessor",y)),c.push(m),h.push(x))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let d=u[0],f=u[1],m=u[2],x=u[3],p=u[4],g=[];for(let y=0,b=d.length;y<b;y++){let v=d[y],C=f[y],R=m[y],w=x[y],T=p[y];if(v===void 0)continue;v.updateMatrix&&v.updateMatrix();let M=n._createAnimationTracks(v,C,R,w,T);if(M)for(let _=0;_<M.length;_++)g.push(M[_])}return new Vo(r,void 0,g)})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=i.weights.length;l<c;l++)o.morphTargetInfluences[l]=i.weights[l]}),a})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=i.children||[];for(let c=0,h=o.length;c<h;c++)a.push(n.getDependency("node",o[c]));let l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(a),l]).then(function(c){let h=c[0],u=c[1],d=c[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,zy)});for(let f=0,m=u.length;f<m;f++)h.add(u[f]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?i.createUniqueName(r.name):"",o=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),r.camera!==void 0&&o.push(i.getDependency("camera",r.camera).then(function(c){return i._getNodeRef(i.cameraCache,r.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let h;if(r.isBone===!0?h=new xa:c.length>1?h=new Ft:c.length===1?h=c[0]:h=new Rt,h!==c[0])for(let u=0,d=c.length;u<d;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=a),Di(h,r),r.extensions&&Ds(n,h,r),r.matrix!==void 0){let u=new Le;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);return i.associations.has(h)||i.associations.set(h,{}),i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,r=new Ft;n.name&&(r.name=i.createUniqueName(n.name)),Di(r,n),n.extensions&&Ds(t,r,n);let a=n.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(i.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let h=0,u=l.length;h<u;h++)r.add(l[h]);let c=h=>{let u=new Map;for(let[d,f]of i.associations)(d instanceof un||d instanceof Xt)&&u.set(d,f);return h.traverse(d=>{let f=i.associations.get(d);f!=null&&u.set(d,f)}),u};return i.associations=c(r),r})}_createAnimationTracks(e,t,n,i,r){let a=[],o=e.name?e.name:e.uuid,l=[];ls[r.path]===ls.weights?e.traverse(function(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}):l.push(o);let c;switch(ls[r.path]){case ls.weights:c=Ri;break;case ls.rotation:c=Ci;break;case ls.position:case ls.scale:c=Ii;break;default:switch(n.itemSize){case 1:c=Ri;break;case 2:case 3:default:c=Ii;break}break}let h=i.interpolation!==void 0?Dy[i.interpolation]:xr,u=this._getArrayFromAccessor(n);for(let d=0,f=l.length;d<f;d++){let m=new c(l[d]+"."+ls[r.path],t.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(m),a.push(m)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Tu(t.constructor),i=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof Ci?Su:ll;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Hy(s,e,t){let n=e.attributes,i=new pn;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(i.set(new D(l[0],l[1],l[2]),new D(c[0],c[1],c[2])),o.normalized){let h=Tu(Nr[o.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new D,l=new D;for(let c=0,h=r.length;c<h;c++){let u=r[c];if(u.POSITION!==void 0){let d=t.json.accessors[u.POSITION],f=d.min,m=d.max;if(f!==void 0&&m!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(m[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(m[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(m[2]))),d.normalized){let x=Tu(Nr[d.componentType]);l.multiplyScalar(x)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(o)}s.boundingBox=i;let a=new Sn;i.getCenter(a.center),a.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=a}function w0(s,e,t){let n=e.attributes,i=[];function r(a,o){return t.getDependency("accessor",a).then(function(l){s.setAttribute(o,l)})}for(let a in n){let o=wu[a]||a.toLowerCase();o in s.attributes||i.push(r(n[a],o))}if(e.indices!==void 0&&!s.index){let a=t.getDependency("accessor",e.indices).then(function(o){s.setIndex(o)});i.push(a)}return et.workingColorSpace!==rn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${et.workingColorSpace}" not supported.`),Di(s,e),Hy(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?Uy(s,e.targets,t):s})}var Au={};function Vy(s){let e=atob(s),t=new Uint8Array(e.length);for(let n=0;n<e.length;n++)t[n]=e.charCodeAt(n);return t.buffer}function E0(s){let e=typeof window!="undefined"&&window.SKY_MODELS||{},t=new ol,n=Object.entries(e).map(([i,r])=>new Promise(a=>{try{t.parse(Vy(r.b64),"",l=>{let c=l.scene;r.rotY&&(c.rotation.y=r.rotY*Math.PI/180),r.rotX&&(c.rotation.x=r.rotX*Math.PI/180),c.updateMatrixWorld(!0);let h=new pn().setFromObject(c),u=h.getSize(new D),d=h.getCenter(new D),m=(s(i)||15)/Math.max(u.z,1e-6)*(r.scale||1),x=new Ft;c.position.sub(d),x.add(c),x.scale.setScalar(m),c.traverse(p=>{p.isMesh&&(p.frustumCulled=!0,p.material&&(p.material.side=Rn))}),Au[i]={holder:x,half:u.z*m/2,width:u.x*m,tint:r.tint!==!1&&r.tint}},()=>a())}catch{}setTimeout(a,8e3);let o=setInterval(()=>{Au[i]&&(clearInterval(o),a())},30)}));return Promise.all(n)}function A0(s,e){let t=Au[s];if(!t)return null;let n=t.holder.clone(!0);return t.tint&&e&&n.traverse(i=>{i.isMesh&&i.material&&!i.material.map&&(i.material=i.material.clone(),i.material.color.setHex(e[0]))}),{object:n,half:t.half,width:t.width}}var ul=[{id:"noise",name:"Procedural noise",min:1,desc:"Ground colours blended by layered noise instead of flat paint."},{id:"maps",name:"Normal & roughness maps",min:1,desc:"Rock cracks, soil grain, panel lines and rivets."},{id:"parallax",name:"Parallax occlusion",min:2,desc:"Real depth in the ground when you fly low."},{id:"paint",name:"Clearcoat flake paint",min:1,desc:"Metal flake under lacquer on the jets."},{id:"reflect",name:"Planar reflections",min:2,desc:"The sea mirrors the islands and your jet."},{id:"shadow",name:"Soft shadows",min:1,desc:"Jet shadows, mountain shadows and drifting cloud shadows."},{id:"ao",name:"Ambient occlusion",min:1,desc:"Darker valleys and creases. High adds a screen-space pass."},{id:"leaf",name:"Leaf translucency",min:1,desc:"Trees and scrub that glow when the sun is behind them."},{id:"ripple",name:"Ripple simulation",min:2,desc:"Low passes, bullets and bombs push real waves across the sea."},{id:"smoke",name:"Volumetric smoke",min:1,desc:"Smoke and explosions lit by the sun."},{id:"clouds",name:"Volumetric clouds",min:2,desc:"Ray-marched clouds you can fly through."},{id:"rays",name:"God rays",min:2,desc:"Shafts of light around the sun."},{id:"haze",name:"Heat haze",min:2,desc:"Hot exhaust bends the view behind the engines."},{id:"mblur",name:"Per-object motion blur",min:2,desc:"The world streaks past while your jet stays sharp."},{id:"bloom",name:"Bloom",min:2,desc:"Glow on afterburners, tracers and the sun."},{id:"grade",name:"Colour grade",min:0,desc:"A different film look for each time of day."}];function dl(s){let e=s.quality,t=s.fx||{},n={q:e};for(let i of ul)n[i.id]=t[i.id]===void 0?e>=i.min:!!t[i.id];return n.post=n.clouds||n.rays||n.haze||n.mblur||n.bloom,n}var Ee={q:1,post:!1};function Iu(s){for(let e of Object.keys(Ee))delete Ee[e];return Object.assign(Ee,dl(s)),Ee}var Pu=`
vec3 filmTone(vec3 c){ // ACES fit (Narkowicz)
  c *= 0.72; return clamp((c*(2.51*c+0.03))/(c*(2.43*c+0.59)+0.14), 0.0, 1.0);
}
vec3 filmGrade(vec3 c, vec3 lift, vec3 gain, float sat, float con){
  c = c*gain + lift*(1.0-c)*(1.0-c);
  float l = dot(c, vec3(0.2126,0.7152,0.0722));
  c = mix(vec3(l), c, sat);
  return clamp(mix(c, c*c*(3.0-2.0*c), con), 0.0, 1.0);
}`;$e.tonemapping_pars_fragment=$e.tonemapping_pars_fragment.replace(/vec3 CustomToneMapping\( vec3 color \) \{[^}]*\}/,`${Pu}
vec3 CustomToneMapping( vec3 color ) { float k=floor(toneMappingExposure/10.0); vec3 c=filmTone(color*(toneMappingExposure-k*10.0)); if(k<0.5) return c;
    if(k<1.5) return filmGrade(c,vec3(0.004,0.008,0.016),vec3(1.02,1.0,0.98),1.1,0.22); if(k<2.5) return filmGrade(c,vec3(0.0,0.004,0.012),vec3(1.02,1.0,0.98),1.12,0.25);
    if(k<3.5) return filmGrade(c,vec3(0.010,0.006,0.020),vec3(1.05,1.0,0.95),1.12,0.22); if(k<4.5) return filmGrade(c,vec3(0.012,0.004,0.026),vec3(1.06,0.98,0.95),1.15,0.25);
    return filmGrade(c,vec3(0.004,0.008,0.014),vec3(0.98,1.0,1.03),0.95,0.2); }`);var Gy=["","day","dawn","dusk","overcast"];function I0(s){let e=s?Ur[s].exp:1;return Ee.grade?(s?Gy.indexOf(s)+1:1)*10+e:e}var Pa=Math.PI/180,cl=(s,e,t)=>({dir:[Math.cos(e*Pa)*Math.cos(s*Pa),Math.sin(e*Pa),Math.cos(e*Pa)*Math.sin(s*Pa)],...t}),Ur={day:cl(37,52,{gain:8.5,sun:3.3,haze:1,mie:1,grey:0,cover:.44,exp:1.18,lift:[0,.004,.012],gainC:[1.02,1,.98],sat:1.12,con:.25}),dawn:cl(27,13,{gain:9.5,sun:4,haze:1.2,mie:1.4,grey:0,cover:.46,exp:1.05,lift:[.01,.006,.02],gainC:[1.05,1,.95],sat:1.12,con:.22}),dusk:cl(200,8,{gain:8.5,sun:4.6,haze:1.3,mie:1.5,grey:0,cover:.44,exp:1.08,lift:[.012,.004,.026],gainC:[1.06,.98,.95],sat:1.15,con:.25}),overcast:cl(45,48,{gain:9,sun:1.5,haze:1.9,mie:3,grey:.82,cover:.62,exp:1.02,lift:[.004,.008,.014],gainC:[.98,1,1.03],sat:.95,con:.2})},Wy=[58e-7,135e-7,331e-7],Xy=[65e-8,188e-8,85e-9],$y=4e-6,R0=6371e3,C0=6451e3,Dt={uSky:{value:null},uSunDir:{value:new D(0,1,0)},uSunCol:{value:new fe(1,1,1)},uSunAz:{value:0},uHaze:{value:new D(1/15e3,1/1900,0)},uTime:{value:0}};function qy(s,e){let t=[0,R0+1e3,0],n=t[1]*s[1],i=-n+Math.sqrt(n*n-(t[1]*t[1]-C0*C0)),r=0,a=0,o=0,l=40,c=i/l;for(let h=0;h<l;h++){let u=(h+.5)*c,d=s[0]*u,f=t[1]+s[1]*u,m=s[2]*u,x=Math.hypot(d,f,m)-R0;r+=Math.exp(-x/8e3)*c,a+=Math.exp(-x/1200)*c,o+=Math.max(0,1-Math.abs(x-25e3)/15e3)*c}return Wy.map((h,u)=>Math.exp(-(h*r+$y*e*1.1*a+Xy[u]*o)))}var Yy="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",Ns={scene:new Cn,cam:new Qn(-1,1,1,-1,0,1),mesh:null};Ns.mesh=new Ae(new gn(2,2));Ns.mesh.frustumCulled=!1;Ns.scene.add(Ns.mesh);function ai(s,e,t={}){return new wt({vertexShader:Yy,fragmentShader:s,uniforms:e,depthTest:!1,depthWrite:!1,toneMapped:!1,...t})}function oi(s,e,t){let n=s.getRenderTarget(),i=s.autoClear;Ns.mesh.material=e,s.autoClear=!1,s.setRenderTarget(t),s.render(Ns.scene,Ns.cam),s.setRenderTarget(n),s.autoClear=i}var jy=`
varying vec2 vUv; uniform float uEl, uMie, uGain, uGrey; uniform vec3 uGround;
const float RE=6371000.0, RT=6451000.0; const vec3 BR=vec3(5.8e-6,13.5e-6,33.1e-6), BO=vec3(0.65e-6,1.88e-6,0.085e-6); const float BM=4e-6;
vec2 sph(vec3 o, vec3 d, float r){ float b=dot(o,d), c=dot(o,o)-r*r, h=b*b-c; if(h<0.0) return vec2(1e9,-1e9); h=sqrt(h); return vec2(-b-h,-b+h); }
vec3 dens(vec3 p){ float h=length(p)-RE; return vec3(exp(-h/8000.0), exp(-h/1200.0), max(0.0,1.0-abs(h-25000.0)/15000.0)); }
vec3 ext(vec3 od){ return exp(-(BR*od.x + BM*uMie*1.1*od.y + BO*od.z)); }
void main(){
  float az=vUv.x*6.2831853, e=vUv.y*2.0-1.0, el=sign(e)*e*e*1.5707963;
  vec3 d=vec3(cos(el)*cos(az),sin(el),cos(el)*sin(az)), S=vec3(cos(uEl),sin(uEl),0.0), o=vec3(0.0,RE+1500.0,0.0);
  float t1=sph(o,d,RT).y; vec2 g=sph(o,d,RE); bool hit=g.x>0.0&&g.x<1e8; if(hit) t1=g.x;
  float mu=dot(d,S), pr=0.0596831*(1.0+mu*mu), gg=0.76;
  float pm=0.1193662*((1.0-gg*gg)*(1.0+mu*mu))/((2.0+gg*gg)*pow(1.0+gg*gg-2.0*gg*mu,1.5));
  vec3 od=vec3(0.0), sr=vec3(0.0), sm=vec3(0.0); float t=0.0;
  for(int i=0;i<24;i++){
    float a=(float(i)+1.0)/24.0, nt=t1*a*a, ds=nt-t; vec3 p=o+d*(t+ds*0.5); t=nt;
    vec3 dn=dens(p)*ds; od+=dn; float ls=sph(p,S,RT).y/8.0; vec3 lo=vec3(0.0);
    for(int j=0;j<8;j++) lo+=dens(p+S*ls*(float(j)+0.5))*ls;
    vec3 T=ext(od+lo); sr+=T*dn.x; sm+=T*dn.y;
    vec3 ms=ext(od+lo*0.35)*0.055; sr+=ms*dn.x; sm+=ms*dn.y*0.5; // cheap multiple-scattering fill
  }
  vec3 c=(sr*BR*pr + sm*BM*uMie*pm)*uGain;
  if(hit) c+=ext(od)*uGround*uGain*0.05*max(sin(uEl),0.12);
  c*=mix(vec3(1.0),vec3(1.06,0.93,1.07),smoothstep(0.5,0.0,abs(d.y))); // multiple scattering takes the green out of the horizon
  float l=dot(c,vec3(0.2126,0.7152,0.0722)); c=mix(c, vec3(0.93,0.98,1.05)*(0.35*l+0.42)*(0.75+0.25*d.y), uGrey);
  gl_FragColor=vec4(c,1.0);
}`,hl=null;function P0(s,e,t){hl||(hl=new St(256,160,{type:$t,wrapS:hn,minFilter:Tt,depthBuffer:!1,generateMipmaps:!1}));let n=Math.asin(e.dir[1]),i=ai(jy,{uEl:{value:n},uMie:{value:e.mie},uGain:{value:e.gain},uGrey:{value:e.grey},uGround:{value:new fe(t)}});oi(s,i,hl),i.dispose();let r=qy(e.dir,e.mie),a=Math.max(...r);Dt.uSky.value=hl.texture,Dt.uSunDir.value.set(...e.dir),Dt.uSunAz.value=Math.atan2(e.dir[2],e.dir[0]),Dt.uSunCol.value.setRGB(...r.map(o=>Math.pow(o/a,.62))).lerp(new fe(.95,.98,1),e.grey),Dt.uHaze.value.set(e.haze/21e3,1/2100,e.grey)}var ri=`
#ifndef ATMOS_FN
#define ATMOS_FN
uniform sampler2D uSky; uniform vec3 uSunDir; uniform vec3 uSunCol, uHaze; uniform float uSunAz, uTime;
vec3 skyLut(vec3 d){ float el=asin(clamp(d.y,-1.0,1.0))/1.5707963; return texture2D(uSky, vec2((atan(d.z,d.x)-uSunAz)/6.2831853, 0.5+0.5*sign(el)*sqrt(abs(el)))).rgb; }
vec4 aerial(vec3 P, vec3 cam){ // rgb = light scattered in, a = how much of the surface survives
  vec3 v=P-cam; float d=length(v); vec3 n=v/max(d,1e-3);
  float a=clamp(cam.y*uHaze.y,-1.0,8.0), k=v.y*uHaze.y; k=abs(k)<1e-3?1e-3:k;
  float od=uHaze.x*d*exp(-a)*(1.0-exp(-clamp(k,-8.0,20.0)))/k;
  float T=exp(-od); return vec4(skyLut(normalize(vec3(n.x,max(n.y,0.012),n.z)))*(1.0-T), T);
}
#endif`;function li(s,e="",t=!1){let n=s.onBeforeCompile;return s.fog=!1,s.onBeforeCompile=(i,r)=>{n&&n(i,r),Object.assign(i.uniforms,Dt),/varying vec3 vWPos;/.test(i.vertexShader)||(i.vertexShader=`varying vec3 vWPos;
`+i.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
        { vec4 wp_ = vec4(transformed,1.0);
        #ifdef USE_INSTANCING
          wp_ = instanceMatrix*wp_;
        #endif
        vWPos = (modelMatrix*wp_).xyz; }`),i.fragmentShader=`varying vec3 vWPos;
`+i.fragmentShader),t&&(i.vertexShader=`varying vec4 vAe;
`+i.vertexShader.replace("#include <common>",`#include <common>
`+ri).replace(/(vWPos = \(modelMatrix\*wp_\)\.xyz; \})/,`$1
vAe = aerial(vWPos,cameraPosition);`),i.fragmentShader=`varying vec4 vAe;
`+i.fragmentShader),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
`+ri).replace("#include <opaque_fragment>",`#include <opaque_fragment>
{ vec4 ae_=`+(t?"vAe":"aerial(vWPos,cameraPosition)")+"; gl_FragColor.rgb=gl_FragColor.rgb*ae_.a+ae_.rgb*gl_FragColor.a; }")},s.customProgramCacheKey=()=>"atmos"+e,s}var La=`
varying vec2 vUv; uniform float uSeed;
float h1(vec2 p){ vec3 q=fract(vec3(p.xyx)*0.1031+uSeed*0.017); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
vec2 h2(vec2 p){ return vec2(h1(p),h1(p+71.7)); }
float vn(vec2 p,float f){ vec2 i=floor(p),u=fract(p); u=u*u*(3.0-2.0*u);
  return mix(mix(h1(mod(i,f)),h1(mod(i+vec2(1,0),f)),u.x),mix(h1(mod(i+vec2(0,1),f)),h1(mod(i+vec2(1,1),f)),u.x),u.y); }
float fbm(vec2 uv,float f){ float s=0.0,a=0.5; for(int i=0;i<6;i++){ s+=a*vn(uv*f,f); f*=2.0; a*=0.5; } return s; }
vec2 cell(vec2 uv,float f){ vec2 p=uv*f,i=floor(p); float a=9.0,b=9.0; for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){ vec2 c=vec2(x,y); float d=length(c+h2(mod(i+c,f))-fract(p)); if(d<a){b=a;a=d;}else b=min(b,d);} return vec2(a,b); }
`,Ru=s=>`void main(){ float e=1.0/512.0; float c=H(vUv), x=H(vUv+vec2(e,0.0))-c, y=H(vUv+vec2(0.0,e))-c;
  vec2 n=clamp(-vec2(x,y)*${s.toFixed(1)},-1.0,1.0); gl_FragColor=vec4(n*0.5+0.5, clamp(c,0.0,1.0), R(vUv,c)); }`,Zy={ground:La+"float H(vec2 u){ float a=fbm(u,6.0), b=1.0-smoothstep(0.0,0.5,cell(u+a*0.05,22.0).x); return a*0.75+b*0.18+fbm(u+0.3,40.0)*0.16; } float R(vec2 u,float c){ return 0.7+0.3*fbm(u,18.0); }"+Ru(14),rock:La+"float H(vec2 u){ vec2 w=u+vec2(fbm(u,5.0),fbm(u+0.5,5.0))*0.10; vec2 c=cell(w,7.0), d=cell(w+0.2,19.0); float k=smoothstep(0.0,0.10,c.y-c.x)*0.35+smoothstep(0.0,0.14,d.y-d.x)*0.16; return k+fbm(u,9.0)*0.5; } float R(vec2 u,float c){ return smoothstep(0.2,0.75,c); }"+Ru(11),water:La+"float H(vec2 u){ float a=1.0-abs(2.0*fbm(u,5.0)-1.0), b=1.0-abs(2.0*fbm(u+0.37,9.0)-1.0); return a*a*0.55+b*b*0.35; } float R(vec2 u,float c){ return c; }"+Ru(9),noise:La+"void main(){ vec2 u=vUv; float a=fbm(u,4.0),b=fbm(u+0.31,8.0),c=fbm(u+0.67,16.0); vec2 w=cell(u+a*0.08,9.0); gl_FragColor=vec4(a,b,c,1.0-w.x); }",cloud:La+`float dn(vec2 u,float s){ vec2 c=(u-0.5)*vec2(1.0,1.75)+vec2(0.0,0.16); float n=fbm(u*0.5+s,7.0), b=0.0;
      for(int i=0;i<7;i++){ vec2 q=vec2((float(i)-3.0)*0.115,-0.02+0.07*h1(vec2(float(i),s*9.0))); b=max(b,1.0-length((u-0.5)-q)/(0.10+0.13*h1(vec2(s*7.0,float(i))))*1.0); }
      return smoothstep(0.02,0.42,b*1.15+(n-0.5)*1.15-0.12)*smoothstep(0.5,0.40,length(u-0.5))*smoothstep(0.16,0.34,u.y+(n-0.5)*0.12); }
    void main(){ vec2 t=vUv*2.0; float s=floor(t.x)+floor(t.y)*2.0+1.0; vec2 u=fract(t); float d=dn(u,s), o=0.0; for(int i=1;i<9;i++) o+=dn(u+vec2(0.0,0.03*float(i)),s); gl_FragColor=vec4(d,exp(-o*0.30),fbm(u,12.0),1.0); }`},Cu={};function Fr(s,e){if(Cu[e])return Cu[e].texture;let t=e==="noise"?256:512,n=Cu[e]=new St(t,t,{depthBuffer:!1,generateMipmaps:!0,minFilter:cn,magFilter:Tt});e!=="cloud"&&(n.texture.wrapS=n.texture.wrapT=hn),n.texture.anisotropy=Ee.q>=2?4:1;let i=ai(`precision highp float;
`+Zy[e],{uSeed:{value:e.length}});return oi(s,i,n),i.dispose(),n.texture}var qn=null;function L0(){if(qn)return qn;let s=512,e=new Float32Array(s*s).fill(1),t=document.createElement("canvas");t.width=t.height=s;let n=t.getContext("2d"),i=7,r=()=>(i=i*16807%2147483647)/2147483647;n.fillStyle="#fff",n.fillRect(0,0,s,s);let a=[],o=(d,f,m,x,p)=>{if(p===0||m<90&&x<90){a.push([d,f,m,x]);return}if(m>x?r()<.8:r()<.2){let g=Math.round(m*(.35+r()*.3));o(d,f,g,x,p-1),o(d+g,f,m-g,x,p-1)}else{let g=Math.round(x*(.35+r()*.3));o(d,f,m,g,p-1),o(d,f+g,m,x-g,p-1)}};o(0,0,s,s,5);let l=new Float32Array(s*s);for(let[d,f,m,x]of a){let p=r();for(let g=f;g<f+x;g++)for(let y=d;y<d+m;y++)l[g*s+y]=p;n.strokeStyle="#555",n.lineWidth=2.4,n.strokeRect(d+.5,f+.5,m,x),n.fillStyle="#9a9a9a";for(let g=d+8;g<d+m-4;g+=11)n.fillRect(g,f+6,2,2),n.fillRect(g,f+x-7,2,2);for(let g=f+8;g<f+x-4;g+=11)n.fillRect(d+6,g,2,2),n.fillRect(d+m-7,g,2,2);r()<.35&&m>60&&x>40&&(n.strokeStyle="#777",n.lineWidth=1.6,n.strokeRect(d+m*.3,f+x*.3,m*.35,x*.35))}let c=n.getImageData(0,0,s,s).data;for(let d=0;d<s*s;d++)e[d]=c[d*4]/255;let h=new Uint8Array(s*s*4),u=(d,f)=>e[(f+s)%s*s+(d+s)%s];for(let d=0;d<s;d++)for(let f=0;f<s;f++){let m=d*s+f,x=(u(f+1,d)-u(f-1,d))*.9,p=(u(f,d+1)-u(f,d-1))*.9,g=r();h[m*4]=127-x*110,h[m*4+1]=127-p*110,h[m*4+2]=Math.min(255,(.35+.65*e[m])*(205+l[m]*38+g*10)),h[m*4+3]=110+l[m]*80+g*26}return qn=new ei(h,s,s,nn),qn.wrapS=qn.wrapT=hn,qn.minFilter=cn,qn.magFilter=Tt,qn.generateMipmaps=!0,qn.anisotropy=4,qn.needsUpdate=!0,qn}function Ky(s,e){s.lineJoin="round",s.lineWidth=5,s.strokeStyle="#10141a",s.fillStyle="#f4d23c";let t=n=>{s.beginPath(),n.forEach(([i,r],a)=>a?s.lineTo(i,r):s.moveTo(i,r)),s.closePath(),s.stroke(),s.fill()};if(e==="star"){let n=[];for(let i=0;i<10;i++){let r=-Math.PI/2+i*Math.PI/5,a=i%2?11:27;n.push([32+Math.cos(r)*a,33+Math.sin(r)*a])}t(n)}else if(e==="bolt")t([[38,4],[14,36],[29,36],[22,60],[50,26],[34,26]]);else if(e==="chevron")for(let n of[12,30])t([[8,n+14],[32,n],[56,n+14],[56,n+24],[32,n+10],[8,n+24]]);else if(e==="talon"){s.fillStyle="#e8edf2";for(let n of[14,30,46])t([[n-6,6],[n+6,6],[n+4,40],[n-4,58]])}else if(e==="skull"){s.fillStyle="#eef0f2",s.beginPath(),s.arc(32,27,19,0,Math.PI*2),s.stroke(),s.fill(),s.beginPath(),s.rect(22,38,20,16),s.stroke(),s.fill(),s.fillStyle="#10141a",s.beginPath(),s.arc(24,27,5.5,0,Math.PI*2),s.arc(40,27,5.5,0,Math.PI*2),s.fill(),s.fillRect(30,34,4,6);for(let n of[27,32,37])s.fillRect(n-.8,44,1.6,10)}}var Lu={};function Zt(s,e=30){let t=s+":"+e;if(!Lu[t]){let n=e<=5?.95:e>=50?.32:.5,i=e<=5?0:e>=50?.85:.45;Lu[t]=li(new mt({color:s,roughness:n,metalness:i,side:At}))}return Lu[t]}var Jy={sea:"camo",forest:"camo",desert:"camo",aggdesert:"camo",aggressor:"camo",flanker:"splinter",splinter:"splinter",arctic:"splinter",tiger:"tiger",blueang:"display",redarrow:"display",navyhv:"squad",jolly:"squad",crimson:"squad",chrome:"squad",violet:"squad",gold:"squad",navy:"squad"},Qy=new Set(["display","tiger"]),e_=new Set([13938487,13620956,10693162,5914511]),ku=new Map;function t_(s,e,t,n){let i=n?Ee.q>=2?1536:1024:512,r=(Ee.maps?"m":"")+(Ee.paint?"p":"")+(Ee.q>=2&&n?"h":""),a=[s,e,t,i,r].join(),o=_0(s,e,t,i);if(ku.has(a)){let d=ku.get(a);return d.map=o,d}let l=e_.has(e[0]),c=Qy.has(t)||l,h=Ee.paint&&Ee.q>=2&&n,u=new(h?dn:mt)({map:o,roughness:c?.36:.6,metalness:l?.8:c?.35:.25,side:At});return h&&(u.clearcoat=c?1:.22,u.clearcoatRoughness=c?.06:.38),u.defines={...u.defines,...Ee.maps?{RELIEF:""}:{},...Ee.paint?{FLAKE:c?"0.16":"0.045"}:{}},u.onBeforeCompile=d=>{d.uniforms.uSkin={value:L0()},d.vertexShader=`varying vec3 vOP;
`+d.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vOP=position;`),d.fragmentShader=`varying vec3 vOP; uniform sampler2D uSkin; float hgt_, rv_;
float fh_(vec3 p){ p=fract(p*0.3183+0.1); p*=17.0; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }
`+d.fragmentShader.replace("#include <map_fragment>","vec4 sk_=texture2D(map,vMapUv); hgt_=sk_.a; rv_=texture2D(uSkin,vMapUv*vec2(5.0,7.0)).a; diffuseColor.rgb*=sk_.rgb*(0.62+0.485*smoothstep(0.1,0.75,hgt_))*(0.93+0.14*rv_);").replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=clamp(roughnessFactor*(0.78+0.5*rv_)+(0.7-hgt_)*0.25,0.05,1.0);`).replace("#include <normal_fragment_maps>",`
        #ifdef RELIEF // panel gaps and rivets are pressed into the surface from the height stored beside the paint
          { float df_=1.0-smoothstep(45.0,170.0,length(vViewPosition)); if(df_>0.0){ vec2 dh_=vec2(texture2D(map,vMapUv+dFdx(vMapUv)).a-hgt_,texture2D(map,vMapUv+dFdy(vMapUv)).a-hgt_)*0.035*df_;
            vec3 sx_=dFdx(-vViewPosition), sy_=dFdy(-vViewPosition), r1_=cross(sy_,normal), r2_=cross(normal,sx_); float dt_=dot(sx_,r1_)*faceDirection; vec3 gr_=sign(dt_)*(dh_.x*r1_+dh_.y*r2_); normal=normalize(abs(dt_)*normal-gr_); } }
        #endif
        #ifdef FLAKE
          { vec3 f_=floor(vOP*160.0); float df_=1.0-smoothstep(12.0,40.0,length(vViewPosition)); normal=normalize(normal+(vec3(fh_(f_),fh_(f_+7.1),fh_(f_+3.7))-0.5)*FLAKE*df_); }
        #endif`)},li(u,"skin2"+r+h+c),ku.set(a,u),u}var k0={},fl=(s,e)=>k0[s]||(k0[s]=e()),D0=s=>fl("p"+s,()=>li({metal:()=>new mt({vertexColors:!0,roughness:.42,metalness:.75,side:At}),dark:()=>new mt({vertexColors:!0,roughness:.9,metalness:.1,side:At,envMapIntensity:.35}),store:()=>new mt({vertexColors:!0,roughness:.5,metalness:.15,side:At}),cock:()=>new mt({vertexColors:!0,roughness:.75,metalness:.05,side:At}),glassb:()=>new mt({color:1054236,roughness:.05,metalness:.9}),glassGold:()=>new mt({color:9069600,roughness:.04,metalness:.95,envMapIntensity:1.5,transparent:!0,opacity:.6,depthWrite:!1}),glass:()=>new mt({color:4806239,roughness:.04,metalness:.95,envMapIntensity:1.5,transparent:!0,opacity:.5,depthWrite:!1}),glassFar:()=>new mt({color:1844267,roughness:.07,metalness:.9,envMapIntensity:1.2})}[s](),s)),n_=new yt({color:new fe(1.9,.62,.2),side:At,fog:!1}),i_=new yt({vertexColors:!0,fog:!1}),s_=new wt({uniforms:{uTime:Dt.uTime},transparent:!0,depthWrite:!1,side:At,blending:Jn,fog:!1,vertexShader:"varying float vZ, vL, vF; varying vec2 vA; void main(){ vZ=position.z; vL=length(modelMatrix[2].xyz); vA=position.xy; vec4 mv=modelViewMatrix*vec4(position,1.0); vec3 n=normalize(normalMatrix*normal); vF=abs(dot(n,normalize(mv.xyz))); gl_Position=projectionMatrix*mv; }",fragmentShader:`varying float vZ, vL, vF; varying vec2 vA; uniform float uTime;
    void main(){ float ab=smoothstep(2.0,5.0,vL), z=vZ*vL, t=uTime*38.0, fl=0.86+0.14*sin(t+z*2.3)*sin(t*0.61-z*1.7+atan(vA.y,vA.x)*2.0), d=pow(0.5+0.5*cos(z*3.1-0.5),7.0)*exp(-z*0.24);
      float body=pow(max(1.0-vZ,0.0),1.25), core=pow(vF,2.2)*pow(max(1.0-vZ*1.25,0.0),0.8);
      vec3 c=vec3(1.9,0.72,0.20)*body*pow(vF,1.1)*fl+mix(vec3(0.6,0.35,0.2),vec3(3.6,2.5,1.5),ab)*core*fl+vec3(2.6,2.1,1.6)*d*ab*vF*vF+vec3(0.2,0.45,1.5)*exp(-z*1.4)*vF*0.6*ab;
      gl_FragColor=vec4(c,1.0);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`}),r_=(s,e)=>fl(`f${s.toFixed(2)}_${e.toFixed(2)}`,()=>{let t=[];for(let i=0;i<=12;i++){let r=i/12;t.push(new Se(Math.max(.001,r<.12?.94+r*1.2:1.084*(1-Math.pow((r-.12)/.88,1.6))),r))}let n=new zo(t,16);return n.rotateX(Math.PI/2),n.scale(s,e,1),n.computeVertexNormals(),n}),Du=new Map;function a_(s,e,t,n,i){let r=[s,e,t,n,i].join(),a=i?512:256;if(Du.has(r))return Du.get(r);let o=document.createElement("canvas");o.width=o.height=a;let l=o.getContext("2d");l.scale(a/512,a/512);let c=e?"rgba(236,240,243,0.86)":"rgba(26,29,34,0.84)";if(l.lineWidth=12,l.strokeStyle=l.fillStyle=t?"rgba(176,34,28,0.92)":c,t)l.beginPath(),l.moveTo(128,18),l.lineTo(238,128),l.lineTo(128,238),l.lineTo(18,128),l.closePath(),l.fill(),l.fillStyle="rgba(240,226,190,0.95)",l.beginPath(),l.moveTo(128,74),l.lineTo(182,128),l.lineTo(128,182),l.lineTo(74,128),l.closePath(),l.fill();else{l.beginPath(),l.arc(128,128,104,0,7),l.stroke();for(let d of[84,128,172])l.beginPath(),l.moveTo(d-17,58+Math.abs(d-128)*.35),l.lineTo(d+17,58+Math.abs(d-128)*.35),l.lineTo(d+6,196-Math.abs(d-128)*.5),l.closePath(),l.fill()}n&&n!=="none"&&(l.save(),l.translate(256,0),l.scale(4,4),Ky(l,n),l.restore()),l.fillStyle=c,l.font='700 236px "Arial Narrow", "Roboto Condensed", Arial, sans-serif',l.textAlign="center",l.textBaseline="middle",l.fillText(s,256,394,480),l.globalCompositeOperation="destination-out";for(let d=0;d<260;d++)l.fillStyle=`rgba(0,0,0,${Math.random()*.5})`,l.fillRect(Math.random()*512,Math.random()*512,Math.random()*16,1.5);let h=new ni(o);h.colorSpace=Pt,h.anisotropy=4;let u=li(new mt({map:h,transparent:!0,roughness:.6,metalness:.1,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2}),"mark");return Du.set(r,u),u}var o_={ins:[0,.5,.5,1],emb:[.5,.5,1,1],num:[0,0,1,.5]},N0=(s,e)=>{let t=Math.min(1,Math.max(.001,(e-s[1])/(s[2]-s[1])));return 5*(.2969*Math.sqrt(t)-.126*t-.3516*t*t+.2843*t*t*t-.1036*t*t*t*t)*s[s.length-1]};function l_(s,e){return fl("m"+s.a.L+s.a.wing[0][1]+(e?"e":""),()=>{let t={body:[[],[],[]],wingR:[[],[],[]],wingL:[[],[],[]],finR:[[],[],[]],finL:[[],[],[]]},n=s.a.L/2,i=(m,x,p,g,y,b)=>{let[v,C,R]=t[m],w=v.length/3,T=o_[x],M=g(-.5,0),_=g(.5,0),P=g(0,-.5),V=g(0,.5),z=[0,1,2].map(E=>_[E]-M[E]),L=[0,1,2].map(E=>V[E]-P[E]),$=(z[1]*L[2]-z[2]*L[1])*y+(z[2]*L[0]-z[0]*L[2])*b>0;for(let E=0;E<=p;E++)for(let q=0;q<=p;q++){let F=g(E/p-.5,q/p-.5);v.push(F[0],F[1],F[2]-n),C.push(T[0]+(T[2]-T[0])*(E/p),T[1]+(T[3]-T[1])*(q/p))}for(let E=0;E<p;E++)for(let q=0;q<p;q++){let F=w+E*(p+1)+q;$?R.push(F,F+p+1,F+1,F+1,F+p+1,F+p+2):R.push(F,F+1,F+p+1,F+1,F+p+2,F+p+1)}},r=(s.a.swing||{}).st||s.a.wing,a=r[r.length-1][0],o=s.a.big?2:1,l=a*(s.a.swing?.66:.62),c=$n(r,l),h=c[2]-c[1],u=Math.min(1.5*o,h*.44,a*.2),d=c[1]+h*.45;for(let[m,x,p]of[[1,1,"num"],[-1,1,"ins"],[1,-1,"ins"],[-1,-1,"num"]])i(m>0?"wingR":"wingL",p,6,(g,y)=>{let b=p==="num"?u*1.5:u,v=m*l+g*b*(x>0?1:-1),C=d-y*(p==="num"?u*.75:u),R=$n(r,Math.abs(v));return[v,R[3]+x*(N0(R,C)+.012),C]},0,x);for(let m of(s.a.fins||[]).slice(0,1))for(let x of[1,-1])for(let[p,g,y]of e?[["num",.3,.2],["emb",.6,.27]]:[["num",.42,.24]]){let b=m.st[m.st.length-1][0],v=m.cant*Math.PI/180,C=Math.min(b*y*(o>1?.8:1),1.6),R=$n(m.st,b*g),w=p==="num"?C:C/2,T=Math.min((R[1]+R[2])/2-(R[2]-R[1])*.04,R[1]+(R[2]-R[1])*.7-w);i(m.x?x>0?"finR":"finL":"body",p,4,(M,_)=>{let P=p==="num"?C*2:C,V=b*g+_*C,z=T-x*M*P,L=$n(m.st,V),$=N0(L,z)+.014;return[x*(m.x+Math.sin(v)*V+Math.cos(v)*$),m.y+Math.cos(v)*V-Math.sin(v)*$,z]},x*Math.cos(v),-Math.sin(v))}if(!s.a.big){let m=s.a.canopy[0][0]*1.05+.5;for(let x of[1,-1])i("body","num",4,(p,g)=>{let y=m-x*p*.72,b=s.bf(y),v=si(b,1.62-g*.36/Math.max(.3,b[3]));return[x*(v[0]+.012),v[1],y]},x,0)}let f=([m,x,p])=>{let g=new ht;return g.setAttribute("position",new at(m,3)),g.setAttribute("uv",new at(x,2)),g.setIndex(p),g.computeVertexNormals(),g};return Object.fromEntries(Object.entries(t).filter(([,m])=>m[0].length).map(([m,x])=>[m,f(x)]))})}function c_(s){return(Ls.find(e=>e.id===s)||Ls[0]).c}var Nu=Math.PI/180,h_=new D(0,1,0),u_=new Lt,U0=new yt({color:new fe(1.9,.62,.2),side:At,fog:!1});function ka(s,e){let t=s.rig&&s.rig.swing;if(t){let n=e*Nu;t[0].rotation.y=-n,t[1].rotation.y=n,s.rig.sweep=e}}function Da(s,e,t){let n=s.rig;if(!n||!n.parts.length)return;let i=Math.min(1,t*12),{p:r,r:a,y:o}=e,l=e.flap*(1-Math.min(1,(n.sweep||0)/30)),c=e.brake;for(let h of n.parts){let u=h.side,d=0,f=0;switch(h.job){case"flap":d=27*l+24*c-u*a*5;break;case"flaperon":d=20*l+15*c-u*a*20;break;case"ail":d=5*l-u*a*24-19*c;break;case"elevin":d=-r*16-u*a*11+20*c;break;case"elevout":d=-r*18-u*a*20-20*c;break;case"stab":d=-r*21-u*a*10;break;case"can":d=r*22-u*a*6-10*c;break;case"rud":d=o*22+a*5+u*c*26;break;case"fin":d=o*12+a*4+u*c*12-(h.vtail?u*r*15:0);break;case"noz":h.tvc&&(d=-r*(h.tvc==="pitch"?20:16)-u*a*8,h.tvc==="3d"&&(f=o*12+a*3));break}h.d+=(d-h.d)*i,h.e+=(f-h.e)*i,h.o.quaternion.setFromAxisAngle(h.axis,h.d*Nu),h.e&&h.o.quaternion.premultiply(u_.setFromAxisAngle(h_,h.e*Nu))}n.open+=(e.open-n.open)*Math.min(1,t*3.5);for(let h of n.parts)for(let u of h.morph)u.morphTargetInfluences[0]=n.open}function Na(s,e,t,n=0){let i=s.rig,r=i.parts.length?i.open:.6;for(let a of i.flames)a.scale.set(...a.flat?t?[1,1.05+.6*r]:[.7,.7]:t?[.92+.36*r,.92+.36*r]:[.62,.62],t?7.5+n*1.2:.3+e*1.3);if(i.parts.length){let a=t?3.4:.35+e*1.1;U0.color.setRGB(a,a*.36,a*.11)}}function F0(s,e){let t=[],n=[];s.traverse(o=>t.push(o)),e.traverse(o=>n.push(o));let i=s.rig.parts.map(o=>[o.o,n[t.indexOf(o.o)],o.morph.map(l=>[l,n[t.indexOf(l)]])]),r=(s.rig.swing||[]).map(o=>[o,n[t.indexOf(o)]]),a=s.rig.flames.map(o=>[o,n[t.indexOf(o)]]);return()=>{for(let[o,l,c]of i){l.quaternion.copy(o.quaternion);for(let[h,u]of c)u.morphTargetInfluences[0]=h.morphTargetInfluences[0]}for(let[o,l]of r)l.quaternion.copy(o.quaternion);for(let[o,l]of a)l.scale.copy(o.scale)}}function Us(s,e={}){let t=e.colors||c_(e.paint),n=s.id,i=s.shape,r=!!e.hi,a=new Ft,o=e.pat||Jy[e.paint]||"lowvis",l=A0(n,t),c=v0(n,r),h=c.geo,u=c.a.L/2,d=a.rig={flames:[],parts:[],swing:null,sweep:0,open:.4},f={"":{o:a,at:[0,0,0]}},m=(p,g,y="")=>{let b=f[y],v=new Ft;return v.position.set(g[0]-b.at[0],g[1]-b.at[1],g[2]-b.at[2]),b.o.add(v),(f[p]={o:v,at:g}).o},x=(p,g,y="")=>{let b=f[y],v=new Ae(p,g);return v.position.set(-b.at[0],-b.at[1],-b.at[2]),b.o.add(v),v};if(l)a.add(l.object),a.userData.real=!0;else{let p=t_(n,t,o,r),g=w=>w==="skin"?p:w==="glow"?r?U0:n_:D0(w);for(let w of["skin","metal","dark","store","cock","glassb","glow"])h[w]&&x(h[w],g(w));if(h.glass){let w=x(h.glass,D0(r&&!c.a.big?c.a.gold?"glassGold":"glass":"glassFar"));r&&!c.a.big&&(w.renderOrder=1)}if(c.swing){let{px:w,ps:T}=c.a.swing;d.swing=[["swR",1],["swL",-1]].map(([M,_],P)=>{let V=m(M,[_*w,0,T-u]);return x(c.swing[P],p,M),V})}for(let w of c.parts){let T=m(w.name,w.at,w.parent||""),M=w.geo.map(([_,P])=>x(P,g(_),w.name));w.tvc&&(d.tvc=w.tvc),d.parts.push({o:T,axis:new D(...w.axis),job:w.job,side:w.side,tvc:w.tvc,vtail:w.vtail,d:0,e:0,morph:M.filter(_=>_.morphTargetInfluences)})}let y=!!e.enemy,b=e.num||String(10+(n.charCodeAt(0)*7+n.length*13)%89),v=e.emblem&&e.emblem!=="none"?e.emblem:null,C=l_(c,v),R=a_(b,y0(t[0])<.36,y,v,r);for(let[w,T]of Object.entries(C))x(T,R,w==="wingR"&&f.swR?"swR":w==="wingL"&&f.swL?"swL":f[w]?w:"");if(r)for(let[w,T,M,_]of c.lights){let P=fl("lamp"+_,()=>{let z=new Ai(.055,8,6),L=z.attributes.position.count,$=new Float32Array(L*3);for(let E=0;E<L;E++)$.set(_?[3,.15,.1]:[.1,2.6,.7],E*3);return z.setAttribute("color",new Ze($,3)),z}),V=x(P,i_,f.swR?_?"swL":"swR":"");V.position.x+=w,V.position.y+=T,V.position.z+=M-u}}for(let p of c.exits){let g=f[p.tag]?p.tag:"",y=x(r_(p.rx*(p.fan?.7:1),p.ry*(p.fan?.7:1)),s_,g);y.position.x+=p.x,y.position.y+=p.y,y.position.z+=p.z,y.scale.z=.01,y.flat=p.rx>p.ry*1.5,d.flames.push(y)}return Ee.shadow&&a.traverse(p=>{p.isMesh&&!d.flames.includes(p)&&!p.material.transparent&&(p.castShadow=!0,p.receiveShadow=!0)}),a.userData.length=i.L,ka(a,12),a}var Uu={bomber:{id:"bomber",name:"B-52 Anvil",tier:3,shape:Ta("bomber"),colors:[6122072,4871751,2896683],pat:"camo"},transport:{id:"transport",name:"VC-25 Sovereign",tier:3,shape:Ta("transport"),colors:[15659766,14673387,2774952],pat:"squad"}};function pl(s,e,t){let n=Uu[s];return Us(n,{colors:e||n.colors,pat:n.pat,enemy:t})}function Ct(s,e,t,n,i,r,a,o,l=0,c=0){let h=new Ae(new Yt(s,e,t),a);return h.position.set(n,i,r),h.rotation.set(c,l,0),o.add(h),h}function ci(s,e,t,n,i,r,a,o,l=0,c=0){let h=new Ae(new ts(s,e,t,10),a);return h.position.set(n,i,r),h.rotation.set(l,0,c),o.add(h),h}var O0={truck:{hp:40,radius:9,name:"Truck"},tank:{hp:110,radius:10,name:"Tank"},aaa:{hp:70,radius:10,name:"AA Gun"},sam:{hp:90,radius:12,name:"SAM Site"},radar:{hp:120,radius:14,name:"Radar"},bunker:{hp:320,radius:18,name:"Bunker"},fuel:{hp:90,radius:16,name:"Fuel Depot"},hangar:{hp:260,radius:22,name:"Hangar"},core:{hp:700,radius:30,name:"Command Core"},ship:{hp:800,radius:45,name:"Warship"},cargo:{hp:420,radius:45,name:"Cargo Ship"}};function B0(s,e){let t=new Ft,n=Zt(e===1?7036998:4939627),i=Zt(2895667,50),r=Zt(10132114,5),a=Zt(e===1?11549230:3043248);switch(s){case"truck":Ct(5,3,5,0,2.2,-4,n,t),Ct(5.4,4,9,0,2.8,3.4,Zt(5595210),t);break;case"tank":Ct(8,2.6,13,0,1.6,0,n,t),Ct(5,2.2,6,0,3.8,.6,n,t),ci(.45,.45,9,0,4,-6,i,t,Math.PI/2);break;case"aaa":Ct(8,2,8,0,1,0,n,t),Ct(3.4,2.4,3.4,0,3,0,i,t),ci(.3,.3,9,.8,5.6,-2.4,i,t,Math.PI/3.2),ci(.3,.3,9,-.8,5.6,-2.4,i,t,Math.PI/3.2);break;case"sam":Ct(9,2.4,12,0,1.2,0,n,t);for(let o of[-2.4,-.8,.8,2.4])ci(.6,.6,10,o,5.6,-1,Zt(14212310),t,Math.PI/3.4);Ct(2,2,2,0,2.6,5,a,t);break;case"radar":Ct(8,5,8,0,2.5,0,n,t),ci(.5,.5,9,0,9,0,i,t);{let o=new Ae(new Ai(7,10,6,0,Math.PI*2,0,1),Zt(13685968));o.position.set(0,13,3),o.rotation.x=-Math.PI/2.6,t.add(o)}break;case"bunker":Ct(30,7,22,0,3.5,0,r,t),Ct(22,3,16,0,8.5,0,r,t),Ct(6,3,1,0,2,-11.2,i,t);break;case"fuel":for(let o of[-11,0,11])ci(5,5,9,o,4.5,0,Zt(13225939,60),t);Ct(34,1,14,0,.5,0,r,t);break;case"hangar":{let o=new Ae(new ts(15,15,38,12,1,!1,0,Math.PI),Zt(8227471));o.rotation.set(Math.PI/2,0,Math.PI/2),o.position.y=0,t.add(o),Ct(26,9,1,0,4.5,-19,i,t)}break;case"core":{let o=new Ae(new Ai(26,14,8,0,Math.PI*2,0,Math.PI/2),r);t.add(o),Ct(70,6,50,0,3,0,Zt(7303017,5),t),ci(3,4,36,30,18,18,Zt(12105904),t),ci(3,4,36,-30,18,18,Zt(12105904),t),Ct(10,10,10,0,28,0,a,t)}break;case"ship":case"cargo":{let o=Zt(s==="ship"?6713980:8010544);Ct(18,9,110,0,2,0,o,t);let l=new Ae(new As(9,26,4),o);if(l.rotation.set(-Math.PI/2,0,Math.PI/4),l.scale.set(1.4,1,.64),l.position.set(0,2,-67),t.add(l),s==="ship")Ct(12,10,26,0,11,6,Zt(8424598),t),Ct(7,9,9,0,20,4,Zt(8424598),t),ci(.5,.5,14,0,30,4,i,t),Ct(5,3,5,0,8,-34,i,t),ci(.5,.5,10,0,9.5,-40,i,t,Math.PI/2.4),Ct(5,3,5,0,8,40,i,t);else{Ct(14,16,16,0,14,40,Zt(14869210),t);for(let c=0;c<5;c++)Ct(14,7,12,0,9.5,-42+c*14,Zt([3829413,11883311,4885077,13214266,9080726][c]),t)}break}}return t}function qt(s,e,t){let n=Math.imul(s,374761393)+Math.imul(e,668265263)+Math.imul(t,1442695041);return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967295}function z0(s,e,t){let n=Math.floor(s),i=Math.floor(e),r=s-n,a=e-i,o=r*r*(3-2*r),l=a*a*(3-2*a),c=qt(n,i,t),h=qt(n+1,i,t),u=qt(n,i+1,t),d=qt(n+1,i+1,t);return c+(h-c)*o+(u-c)*l+(c-h-u+d)*o*l}function Ni(s,e,t,n=5){let i=0,r=.5,a=1,o=0;for(let l=0;l<n;l++)i+=r*z0(s*a,e*a,t+l*17),o+=r,r*=.5,a*=2.03;return i/o}var Ui=(s,e,t)=>{let n=Math.min(1,Math.max(0,(t-s)/(e-s)));return n*n*(3-2*n)},H0=(s,e,t)=>s+(e-s)*t;function Nt(s){return 1500*Math.sin(s/2700)+600*Math.sin(s/950+1.3)}var Ua={islands:{name:"Coral Archipelago",sizeX:36e3,sizeZ:36e3,nx:280,nz:280,water:!0,base:-40,baseColor:1925002,height(s,e,t){let n=(Ni(s/9e3,e/9e3,t,5)-.5)*3e3;return n+=(Ni(s/1500,e/1500,t+99,3)-.5)*160,n>0&&(n=n*.75+Math.pow(n/600,2)*260),n<0?Math.max(-40,n*.3):n},color(s,e,t){s<2?t.setHex(1925002):s<22?t.setHex(14272656):e>.75||s>900?t.setHex(8157810):t.setHex(5212741).lerp(ml.setHex(3105590),Ui(100,600,s))}},desert:{name:"Red Mesa Desert",sizeX:36e3,sizeZ:36e3,nx:280,nz:280,water:!1,base:80,baseColor:13081182,height(s,e,t){let n=Ni(s/8e3,e/8e3,t,5),i=80+n*380+(Ni(s/900,e/900,t+5,2)-.5)*50,r=Ni(s/5200,e/5200,t+31,3);return i+=Ui(.56,.61,r)*(380+200*n),i},color(s,e,t){e>.9?t.setHex(9391920):t.setHex(13805413).lerp(ml.setHex(11888442),Ui(260,700,s)),s>760&&t.lerp(ml.setHex(13208149),.6)}},mountains:{name:"Frostfang Range",sizeX:36e3,sizeZ:36e3,nx:280,nz:280,water:!1,base:150,baseColor:5005135,height(s,e,t){let n=Ni(s/7e3,e/7e3,t,5),i=1-Math.abs(2*Ni(s/5200,e/5200,t+7,4)-1);return 150+n*500+i*i*2100*Ui(.25,.7,n)},color(s,e,t){s>1250&&e<1.3?t.setHex(15922680):e>.8||s>1e3?t.setHex(6251624):t.setHex(4153154).lerp(ml.setHex(7174758),Ui(300,1e3,s))}},canyon:{name:"Serpent Gorge",sizeX:24e3,sizeZ:38e3,nx:240,nz:380,water:!1,base:950,baseColor:11101244,height(s,e,t){let n=950+(Ni(s/3e3,e/3e3,t,4)-.5)*320,i=Math.abs(s-Nt(e)),r=Ui(150,560,i+(Ni(s/500,e/500,t+3,2)-.5)*160),a=60+Ui(0,150,i)*40;return H0(a,n,r)},color(s,e,t){if(s<75)t.setHex(4030351);else if(s<110)t.setHex(9083482);else{let n=Math.floor(s/70)%3;t.setHex(n===0?11887162:n===1?13140044:10243888),e<.25&&s>800&&t.setHex(13210461)}}}},ml=new fe,d_=new Le,f_=new fe;var p_={day:[12768490,1.3],dawn:[13024716,1.15],dusk:[12431044,1.1],overcast:[13029594,2.1]},Fu={islands:{c:[13811600,7766863,3099183,8091244,5722696,9275774],h:[13,9,900,200],s:[.1,.26,.15,90],tree:"broad"},desert:{c:[14466178,13672550,11366980,10705466,12614740,13208924],h:[150,60,900,200],s:[.1,.24,.85,62],tree:"scrub"},mountains:{c:[6976334,5925958,2441262,6711918,4474700,15660025],h:[190,70,1120,170],s:[.16,.36,.25,120],tree:"pine"},canyon:{c:[8358997,12881758,10839359,11033658,12878938,12751455],h:[104,14,2400,100],s:[.08,.22,.72,74],tree:"scrub"}},hi={uNoise:{value:null},uCover:{value:.5},uWind:{value:new Se},uCloudY:{value:new Se(2300,3500)}};var Fa=`
uniform sampler2D uNoise; uniform float uCover; uniform vec2 uWind, uCloudY;
float cloudCov(vec2 p){ p=mat2(0.83,0.56,-0.56,0.83)*p; float a=texture2D(uNoise,p/34000.0+uWind).r, b=texture2D(uNoise,p.yx/9100.0-uWind*1.7).g; return smoothstep(uCover,uCover+0.21,a*0.58+b*0.42); }`,m_=`
uniform sampler2D uGround, uRock; uniform vec3 uC[6]; uniform vec4 uHgt, uSlp;
varying vec3 vWN, vN1; varying vec3 vOcc;
vec3 tN; float tRough, tSun;
vec3 terrain(){
  vec3 P=vWPos, N=normalize(vWN); float dist=length(P-cameraPosition), near=1.0-smoothstep(120.0,900.0,dist), mid=1.0-smoothstep(1800.0,7000.0,dist);
  vec3 n1=vN1; vec4 n2=texture2D(uNoise,P.xz/760.0+0.37);
  vec2 q=P.xz;
#ifdef POM
  if(dist<260.0){ // parallax occlusion: step through the height map along the view ray
    vec3 V=normalize(cameraPosition-P); vec2 st=V.xz/max(V.y,0.25)*0.55*(1.0-smoothstep(140.0,260.0,dist)); float lay=0.0, hh=1.0-texture2D(uGround,q/13.0).b;
    for(int i=0;i<10;i++){ if(lay>=hh) break; lay+=0.1; q-=st*0.1; hh=1.0-textureLod(uGround,q/13.0,0.0).b; }
  }
#endif
  float slope=1.0-N.y, m=clamp((n1.r-0.5)*2.6+(n2.g-0.5)*1.6+0.5,0.0,1.0);
#ifdef MAPS
  vec4 g2=texture2D(uGround,mat2(0.80,0.60,-0.60,0.80)*P.xz/171.0+n2.rg*0.35);
  vec2 side=mix(abs(N.x)>abs(N.z)?P.zy:P.xy,P.xz,step(slope,0.32)); vec4 r2=texture2D(uRock,side/420.0);
  #ifdef FINE // close-range layers
  vec4 g1=texture2D(uGround,q/13.0), r1=texture2D(uRock,side/64.0);
  #else
  vec4 g1=g2, r1=r2; near=0.0;
  #endif
#else
  vec4 g1=vec4(0.5), g2=vec4(0.5), r1=vec4(0.5), r2=vec4(0.5);
#endif
  float hN=P.y+(n2.b-0.5)*uHgt.y*3.0+(n1.g-0.5)*uHgt.w*1.6;
  float rock=smoothstep(uSlp.x,uSlp.y,slope+(n2.r-0.5)*0.16+(r2.b-0.5)*0.10);
  float low=1.0-smoothstep(uHgt.x-uHgt.y,uHgt.x+uHgt.y,P.y+(n2.b-0.5)*uHgt.y*2.0), high=smoothstep(uHgt.z,uHgt.z+uHgt.w,hN)*(1.0-smoothstep(uSlp.y,uSlp.y+0.24,slope+(r2.b-0.5)*0.2));
  float by=(P.y+(n2.r-0.5)*34.0+(n1.b-0.5)*60.0)/uSlp.w*6.2831853, band=smoothstep(0.1,0.9,0.5+0.27*sin(by)+0.15*sin(by*2.7+1.3)+0.12*sin(by*5.3+n2.g*4.0)); // uneven sediment layers
  vec3 gc=mix(uC[1],uC[2],smoothstep(0.35,0.7,m)); gc*=0.72+0.56*mix(g2.b,g1.b,near*0.6); gc=mix(gc,uC[0]*(0.86+0.26*g1.b),low);
  vec3 rc=mix(uC[3],uC[4],mix(n2.b,band,uSlp.z)); rc*=0.55+0.85*mix(r2.b,r1.b,0.5*mid);
  vec3 c=mix(gc,rc,rock); c=mix(c,uC[5]*(0.93+0.1*g2.b),high);
  c*=0.88+0.26*n1.g;
#ifdef MAPS
  vec2 gn=(g1.rg-0.5)*1.5*near+(g2.rg-0.5)*0.75*mid, rn=((r1.rg-0.5)*0.95*mid+(r2.rg-0.5)*1.35)*(1.0-high*0.7);
  vec2 bn=mix(gn*(1.0-high*0.6),rn,rock);
  vec3 up=abs(N.y)>0.68?vec3(bn.x,0.0,bn.y):(abs(N.x)>abs(N.z)?vec3(0.0,bn.y,bn.x):vec3(bn.x,bn.y,0.0));
  tN=normalize(N+up);
#else
  tN=N;
#endif
  tRough=mix(mix(0.95,0.8,rock),0.55,high);
  return c;
}`,g_=`
uniform sampler2D uWave, uHm, uRefl, uRip; uniform vec4 uHmS; uniform mat4 uReflM; uniform float uReflOn, uRipOn; uniform vec3 uRipC; uniform vec3 uDeep, uShallow;
vec3 wN; float wFoam, wSpark;
vec3 water(){
  vec3 P=vWPos; float dist=length(P-cameraPosition); vec2 q=P.xz;
  vec3 w2=texture2D(uWave,q/163.0-uTime*vec2(0.009,0.012)).rgb; vec2 a=texture2D(uWave,q/47.0+uTime*vec2(0.021,0.013)).rg-0.5, b=w2.rg-0.5, c=texture2D(uWave,q/980.0+uTime*vec2(0.0018,-0.0024)).rg-0.5;
  float f1=1.0-smoothstep(150.0,1500.0,dist), f2=1.0-smoothstep(1200.0,7000.0,dist);
  vec2 n=a*0.55*f1+b*0.6*f2+c*0.42;
#ifdef RIPPLE
  vec2 ru=(q-uRipC.xy)/uRipC.z+0.5; vec2 rb=abs(ru-0.5);
  if(uRipOn>0.0&&max(rb.x,rb.y)<0.49){ float e=1.0/256.0, fd=smoothstep(0.49,0.40,max(rb.x,rb.y))*uRipOn; float h0=texture2D(uRip,ru).r;
    vec2 g=vec2(texture2D(uRip,ru+vec2(e,0.0)).r-h0,texture2D(uRip,ru+vec2(0.0,e)).r-h0); n-=g*2.4*fd; wFoam+=smoothstep(0.16,0.5,abs(h0))*fd; }
#endif
  wN=normalize(vec3(n.x,1.0,n.y));
  float d=-texture2D(uHm,(q+uHmS.xy)*uHmS.zw).r;                // water depth from the terrain height map
  float fn=texture2D(uNoise,q/210.0+uTime*0.006).b;
  float shore=smoothstep(7.5,0.5,d+sin(uTime*0.8+q.x*0.012+q.y*0.009)*1.2)*smoothstep(0.40,0.62,fn+0.12);
  wFoam=clamp(wFoam+shore*0.8*float(uDeep.b>uDeep.r)+smoothstep(0.80,0.95,w2.b)*0.10*f2,0.0,1.0);
  vec3 col=mix(uDeep,uShallow,exp(-max(d,0.0)*0.075));
  // light passing through the thin wave crests (subsurface scattering)
  vec3 V=normalize(cameraPosition-P); float back=pow(max(dot(-V,normalize(uSunDir+wN*0.6)),0.0),3.0);
  col+=uShallow*uSunCol*back*0.55*smoothstep(0.45,0.8,w2.b)*f2;
  return mix(col,vec3(0.86,0.9,0.92),wFoam);
}`;function x_(s,e){let t=[],n=[],i=[],r=(l,c,h)=>{let u=l.index?l.toNonIndexed():l,d=u.attributes.position;for(let f=0;f<d.count;f++){n.push(d.getX(f),d.getY(f),d.getZ(f));let m=h+(1-h)*Math.min(1,Math.max(0,d.getY(f)/16));i.push(c[0]*m,c[1]*m,c[2]*m)}},a=(l,c,h,u)=>new As(l,c,u,1,!0).translate(0,h+c/2,0);if(s==="pine")r(a(4.6,10,1.5,6),[.075,.17,.09],.35),r(a(3.3,10,7.5,6),[.09,.2,.1],.35);else if(s==="broad"){for(let[l,c,h,u,d]of[[0,9.5,0,4.6,1],[3.1,7,1.4,3.4,.86],[-2.4,7.4,-1.2,3.6,.78]]){let f=new _a(u,e?1:0),m=f.attributes.position;for(let x=0;x<m.count;x++){let p=.78+.44*qt(Math.round(m.getX(x)*40),Math.round(m.getY(x)*40+m.getZ(x)*900),3);m.setXYZ(x,m.getX(x)*p,m.getY(x)*p*.85,m.getZ(x)*p)}r(f.translate(l,c,h),[.075*d,.135*d,.045*d],.22)}r(new As(.9,7,4,1,!0).translate(0,3.2,0),[.12,.08,.05],.7)}else{let l=new _a(2.6,0);l.scale(1.2,.8,1),l.translate(0,1.6,0),r(l,[.24,.23,.09],.5)}let o=new ht;return o.setAttribute("position",new at(n,3)),o.setAttribute("color",new at(i,3)),o.computeVertexNormals(),o}var gl=class{constructor(e,t="islands",n="day",i=7,r=1,a=null){this.scene=e,this.renderer=a,this.map=Ua[t]||Ua.islands,this.mapId=Ua[t]?t:"islands",this.seed=i,this.todId=Ur[n]?n:"day",this.tod=Ur[this.todId],this.group=new Ft,e.add(this.group),this.radius=Math.min(this.map.sizeX,this.map.sizeZ)/2-1500,P0(a,this.tod,this.map.baseColor),hi.uNoise.value=Fr(a,"noise"),hi.uCover.value=.655-.27*this.tod.cover,hi.uCloudY.value.set(this.map.base>500?3e3:2400,this.map.base>500?4200:3700),this.sunDir=new D(...this.tod.dir),this.buildTerrain(r),this.buildSky(r),Ee.leaf&&this.buildTrees(r)}buildTerrain(e){let t=this.map,n=e>=1?1:2,i=this.nx=Math.round(t.nx/n),r=this.nz=Math.round(t.nz/n),a=t.sizeX,o=t.sizeZ;this.cx=a/i,this.cz=o/r;let l=i+1,c=l*(r+1),h=this.heights=new Float32Array(c),u=new Float32Array(c*3),d=new Float32Array(c*3),f=new Float32Array(c*2);for(let T=0;T<=r;T++)for(let M=0;M<=i;M++){let _=-a/2+M*this.cx,P=-o/2+T*this.cz,V=t.height(_,P,this.seed),z=Math.min(M,i-M)/i,L=Math.min(T,r-T)/r;V=H0(t.base,V,Ui(0,.07,Math.min(z,L)));let $=T*l+M;h[$]=V,u[$*3]=_,u[$*3+1]=V,u[$*3+2]=P}let m=this.sunDir,x=Math.hypot(m.x,m.z)||.001,p=m.x/x,g=m.z/x,y=m.y/x,b=[];for(let T=0;T<8;T++)b.push([Math.cos(T*Math.PI/4),Math.sin(T*Math.PI/4)]);let v=new fe;for(let T=0;T<=r;T++)for(let M=0;M<=i;M++){let _=T*l+M,P=u[_*3],V=u[_*3+2],z=h[_],L=1,$=1;if(Ee.shadow)for(let U=this.cx*1.2;U<9e3&&L>0;U*=1.2){let ie=z+3+y*U;if(ie>3e3)break;L=Math.min(L,.5+(ie-this.heightAt(P+p*U,V+g*U))/(U*.07+12))}if(Ee.ao){let U=0;for(let[ie,I]of b){let N=0;for(let B of[140,330,720,1500]){let Y=(this.heightAt(P+ie*B,V+I*B)-z)/B;Y>N&&(N=Y)}U+=N/Math.sqrt(1+N*N)}$=Math.pow(1-U/8,1.5)}f[_*2]=Math.max(0,Math.min(1,L)),f[_*2+1]=$;let E=h[T*l+Math.max(0,M-1)],q=h[T*l+Math.min(i,M+1)],F=h[Math.max(0,T-1)*l+M],Z=h[Math.min(r,T+1)*l+M];t.color(z,Math.hypot((q-E)/(2*this.cx),(Z-F)/(2*this.cz)),v);let H=.92+.14*qt(M,T,3);d[_*3]=v.r*H,d[_*3+1]=v.g*H,d[_*3+2]=v.b*H}let C=new Uint32Array(i*r*6),R=0;for(let T=0;T<r;T++)for(let M=0;M<i;M++){let _=T*l+M,P=_+1,V=_+l,z=V+1;C[R++]=_,C[R++]=V,C[R++]=P,C[R++]=P,C[R++]=V,C[R++]=z}let w=new ht;if(w.setAttribute("position",new Ze(u,3)),w.setAttribute("color",new Ze(d,3)),w.setAttribute("aOcc",new Ze(f,2)),w.setIndex(new Ze(C,1)),w.computeVertexNormals(),this.terrainMat=this.groundMaterial(),this.terrain=new Ae(w,this.terrainMat),this.terrain.frustumCulled=!1,this.terrain.receiveShadow=!!Ee.shadow,this.group.add(this.terrain),!t.water){let T=li(new ii({color:t.baseColor})),M=8e4,_=400,P=t.base-3,V=(z,L,$,E)=>{let q=new gn(L-z,E-$).rotateX(-Math.PI/2);q.translate((z+L)/2,P,($+E)/2),this.group.add(new Ae(q,T))};V(-M,-a/2+_,-M,M),V(a/2-_,M,-M,M),V(-a/2,a/2,-M,-o/2+_),V(-a/2,a/2,o/2-_,M)}t.water?this.buildWater(0,8e4,8e4):this.mapId==="canyon"&&this.buildWater(77,a/2-400,o/2-400)}groundMaterial(){let e=Fu[this.mapId],t=Ee.noise,n=new ii({vertexColors:!t});return n.onBeforeCompile=i=>{Object.assign(i.uniforms,hi,{uC:{value:e.c.map(r=>new fe(r))},uHgt:{value:new Ve(...e.h)},uSlp:{value:new Ve(...e.s)}}),t&&Ee.maps&&Object.assign(i.uniforms,{uGround:{value:Fr(this.renderer,"ground")},uRock:{value:Fr(this.renderer,"rock")}}),i.vertexShader=`attribute vec2 aOcc; varying vec3 vOcc; varying vec3 vWN, vN1;
`+i.vertexShader.replace("#include <common>",`#include <common>
`+Fa).replace("#include <begin_vertex>",`#include <begin_vertex>
vWN=normal; vN1=texture2D(uNoise,position.xz/5200.0).rgb; vOcc=vec3(aOcc,${Ee.shadow?"1.0-0.62*cloudCov(position.xz+uSunDir.xz/max(uSunDir.y,0.2)*(uCloudY.x-position.y))":"1.0"});`),i.fragmentShader=i.fragmentShader.replace("void main() {",(t?m_:"varying vec3 vWN; varying vec3 vOcc;")+`
void main() {`).replace("#include <common>",`#include <common>
uniform sampler2D uNoise;`).replace("#include <map_fragment>",t?"diffuseColor.rgb = terrain();":"diffuseColor.rgb *= 0.75+0.5*texture2D(uNoise,vWPos.xz/900.0).g;").replace("#include <normal_fragment_maps>",t?"normal = normalize((viewMatrix*vec4(tN,0.0)).xyz);":"").replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
          reflectedLight.directDiffuse*=vOcc.x*vOcc.z; reflectedLight.indirectDiffuse*=vOcc.y;`)},t&&(n.defines={...Ee.maps?{MAPS:""}:{},...Ee.q>=2?{FINE:""}:{},...Ee.parallax&&Ee.maps?{POM:""}:{}}),li(n,"ground"+t+!!Ee.shadow,!0)}buildWater(e,t,n){let i=this.map,r=new gn(t*2,n*2).rotateX(-Math.PI/2),a=this.nx+1,o=this.nz+1,l=Ee.noise,c=l?new mt({color:16777215,roughness:.12,metalness:0}):new wr({color:1793926,shininess:80,specular:9418441});if(l){let h=new Uint16Array(a*o);for(let d=0;d<h.length;d++)h[d]=Yf.toHalfFloat(this.heights[d]-e);this.hm=new ei(h,a,o,Rs,$t),this.hm.magFilter=this.hm.minFilter=Tt,this.hm.needsUpdate=!0;let u=e>1;this.waterU={uWave:{value:Fr(this.renderer,"water")},uHm:{value:this.hm},uRefl:{value:null},uReflM:{value:new Le},uReflOn:{value:0},uHmS:{value:new Ve(i.sizeX/2+this.cx/2,i.sizeZ/2+this.cz/2,1/(this.cx*a),1/(this.cz*o))},uRip:{value:null},uRipC:{value:new D(0,0,560)},uRipOn:{value:0},uDeep:{value:new fe(u?1919562:403007)},uShallow:{value:new fe(u?5212792:2074272)}},c.defines=Ee.ripple?{RIPPLE:""}:{},c.onBeforeCompile=d=>{Object.assign(d.uniforms,hi,this.waterU),d.fragmentShader=d.fragmentShader.replace("void main() {",g_+`
void main() {
 wFoam=0.0;`).replace("#include <common>",`#include <common>
`+Fa).replace("#include <map_fragment>","diffuseColor.rgb = water();").replace("#include <roughnessmap_fragment>","float roughnessFactor = mix(0.10,0.30,smoothstep(600.0,9000.0,length(vWPos-cameraPosition)))+wFoam*0.6;").replace("#include <normal_fragment_maps>","normal = normalize((viewMatrix*vec4(wN,0.0)).xyz);").replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
            ${Ee.shadow?"float cs_=1.0-0.6*cloudCov(vWPos.xz+uSunDir.xz/max(uSunDir.y,0.2)*uCloudY.x); reflectedLight.directDiffuse*=cs_; reflectedLight.directSpecular*=cs_;":""}
            ${Ee.reflect?`{ vec4 rp=uReflM*vec4(vWPos,1.0); vec2 ru=rp.xy/rp.w+wN.xz*vec2(0.10,0.16); vec3 V_=normalize(cameraPosition-vWPos); float F_=0.02+0.98*pow(1.0-max(dot(V_,normalize(mix(vec3(0.0,1.0,0.0),wN,0.7))),0.0),5.0);
              reflectedLight.indirectSpecular=mix(reflectedLight.indirectSpecular, texture2D(uRefl,clamp(ru,0.002,0.998)).rgb*F_, uReflOn*(1.0-wFoam)); }`:""}`)}}li(c,"water"+l+!!Ee.shadow+!!Ee.reflect),this.sea=new Ae(r,c),this.sea.position.y=e,this.sea.frustumCulled=!1,this.group.add(this.sea)}renderReflection(e,t,n){if(!Ee.reflect||!this.waterU||!this.sea)return;let i=this.sea.position.y,r=this.waterU,a=n.position.y-i;if(r.uReflOn.value=a<9e3?1:0,!r.uReflOn.value)return;this.rRT||(this.rRT=new St(640,360,{type:$t}),this.rCam=new Et,r.uRefl.value=this.rRT.texture);let o=this.rCam;n.updateMatrixWorld();let l=new Le().set(1,0,0,0,0,-1,0,2*i,0,0,1,0,0,0,0,1);o.matrixAutoUpdate=!1,o.matrixWorldAutoUpdate=!1,o.matrixWorld.multiplyMatrices(l,n.matrixWorld),o.matrixWorld.multiply(new Le().makeScale(1,-1,1)),o.matrixWorldInverse.copy(o.matrixWorld).invert(),o.projectionMatrix.copy(n.projectionMatrix),r.uReflM.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(o.projectionMatrix).multiply(o.matrixWorldInverse);let c=new zn(new D(0,1,0),-i).applyMatrix4(o.matrixWorldInverse),h=new Ve(c.normal.x,c.normal.y,c.normal.z,c.constant),u=o.projectionMatrix.elements,d=new Ve((Math.sign(h.x)+u[8])/u[0],(Math.sign(h.y)+u[9])/u[5],-1,(1+u[10])/u[14]);h.multiplyScalar(2/h.dot(d)),u[2]=h.x,u[6]=h.y,u[10]=h.z+1,u[14]=h.w,o.projectionMatrixInverse.copy(o.projectionMatrix).invert();let f=this.trees&&this.trees.visible,m=e.shadowMap.autoUpdate;this.sea.visible=!1,this.trees&&(this.trees.visible=!1),e.shadowMap.autoUpdate=!1;let x=e.getRenderTarget();e.setRenderTarget(this.rRT),e.clear(),e.render(t,o),e.setRenderTarget(x),this.sea.visible=!0,this.trees&&(this.trees.visible=f),e.shadowMap.autoUpdate=m}addRipple(e,t,n,i){this.drops&&this.drops.length<6&&this.drops.push(new Ve(e,t,n,i))}stepRipples(e){if(!Ee.ripple||!this.waterU)return;let t=this.waterU,n=this.sea.position.y,i=e.pos.y-n,r=this.heightAt(e.pos.x,e.pos.z)<n;if(!this.rip){let u=()=>new St(256,256,{type:$t,depthBuffer:!1});this.rip=[u(),u()],this.drops=[],this.ripT=0;for(let d of this.rip){let f=this.renderer.getRenderTarget();this.renderer.setRenderTarget(d),this.renderer.clear(),this.renderer.setRenderTarget(f)}this.ripM=ai(`varying vec2 vUv; uniform sampler2D t; uniform vec2 off; uniform vec4 dr[6]; uniform vec3 c;
        void main(){ vec2 u=vUv+off; float e=1.0/256.0; vec2 s=texture2D(t,u).rg; float k=0.25*(texture2D(t,u+vec2(e,0.0)).r+texture2D(t,u-vec2(e,0.0)).r+texture2D(t,u+vec2(0.0,e)).r+texture2D(t,u-vec2(0.0,e)).r);
          float v=(s.g+(k-s.r)*1.6)*0.985, h=(s.r+v)*0.992; vec2 w=c.xy+(vUv-0.5)*c.z;
          for(int i=0;i<6;i++){ float d=length(w-dr[i].xy)/max(dr[i].z,0.1); v-=dr[i].w*exp(-d*d); }
          vec2 b=abs(vUv-0.5); float ed=smoothstep(0.5,0.44,max(b.x,b.y)); gl_FragColor=vec4(clamp(vec2(h,v)*ed,-1.5,1.5),0.0,1.0); }`,{t:{value:null},off:{value:new Se},c:{value:new D(0,0,560)},dr:{value:Array.from({length:6},()=>new Ve(0,0,1,0))}})}let a=i<420;if(t.uRipOn.value+=((a?1:0)-t.uRipOn.value)*.1,!a&&!this.drops.length)return;r&&i<70&&this.addRipple(e.pos.x-e.fwd.x*e.half,e.pos.z-e.fwd.z*e.half,7+i*.12,.42*(1-i/70));let o=this.ripM.uniforms,l=560/256,c=Math.round(e.pos.x/l)*l,h=Math.round(e.pos.z/l)*l;o.off.value.set((c-o.c.value.x)/560,(h-o.c.value.y)/560),o.c.value.set(c,h,560);for(let u=0;u<6;u++)o.dr.value[u].copy(this.drops[u]||new Ve(0,0,1,0));this.drops.length=0,o.t.value=this.rip[0].texture,oi(this.renderer,this.ripM,this.rip[1]),this.rip.reverse(),t.uRip.value=this.rip[0].texture,t.uRipC.value.copy(o.c.value)}buildSky(e){this.scene.background=null,this.scene.fog=null,this.skyMat=new wt({uniforms:{...Dt,uDisc:{value:1}},side:Bt,depthWrite:!1,fog:!1,vertexShader:"varying vec3 vD; void main(){ vec4 w=modelMatrix*vec4(position,1.0); vD=w.xyz-cameraPosition; gl_Position=projectionMatrix*viewMatrix*w; }",fragmentShader:`varying vec3 vD; uniform float uDisc;
${ri}
        void main(){ vec3 d=normalize(vD); vec3 c=skyLut(vec3(d.x,max(d.y,0.012),d.z)); float m=max(dot(d,uSunDir),0.0), g=1.0-uHaze.z;
          c+=uSunCol*g*uDisc*(smoothstep(0.99985,0.99994,m)*38.0+0.5*pow(m,1400.0)+0.10*pow(m,90.0));
          gl_FragColor=vec4(c,1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`}),this.sky=new Ae(new Ai(38e3,32,16),this.skyMat),this.sky.renderOrder=-10,this.sky.frustumCulled=!1,this.group.add(this.sky);let[t,n]=p_[this.todId];this.hemi=new Er(t,new fe(this.map.baseColor).multiplyScalar(.6),n),this.group.add(this.hemi);let i=this.dirLight=new Li(Dt.uSunCol.value.clone(),this.tod.sun);if(i.position.copy(this.sunDir).multiplyScalar(1e3),this.group.add(i,i.target),Ee.shadow){i.castShadow=!0,i.shadow.mapSize.setScalar(e>=2?2048:1024);let r=i.shadow.camera;r.left=r.bottom=-17,r.right=r.top=17,r.near=1,r.far=3200,i.shadow.bias=-2e-5,i.shadow.normalBias=.05,i.shadow.radius=2.5}Ee.clouds||this.buildCloudCards(e)}buildCloudCards(e){let t=e>=1?54:26,n=new Xo,i=new gn(1,1);n.index=i.index,n.setAttribute("position",i.attributes.position),n.setAttribute("uv",i.attributes.uv);let r=new Float32Array(t*4),a=new Float32Array(t),o=hi.uCloudY.value.x;for(let c=0;c<t;c++)r.set([(qt(c,1,5)-.5)*46e3,o+qt(c,2,5)*1500,(qt(c,3,5)-.5)*46e3,2400+qt(c,4,5)*3400],c*4),a[c]=Math.floor(qt(c,5,5)*4);n.setAttribute("ctr",new ti(r,4)),n.setAttribute("kind",new ti(a,1)),n.instanceCount=t;let l=new wt({uniforms:{...Dt,tC:{value:Fr(this.renderer,"cloud")}},transparent:!0,depthWrite:!1,fog:!1,vertexShader:`attribute vec4 ctr; attribute float kind; varying vec2 vU, vL; varying vec3 vP; varying float vF;
        void main(){ vec3 to=cameraPosition-ctr.xyz; float d=length(to); vec3 r=normalize(vec3(to.z,0.0,-to.x)), u=normalize(cross(to/d,r)); u=normalize(mix(vec3(0.0,1.0,0.0),u,0.5));
          vP=ctr.xyz+(r*position.x+u*position.y*0.6)*ctr.w; vL=uv; vU=(uv*0.98+0.01+vec2(mod(kind,2.0),floor(kind/2.0)))*0.5; vF=smoothstep(500.0,2200.0,d); gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.0); }`,fragmentShader:`uniform sampler2D tC; varying vec2 vU, vL; varying vec3 vP; varying float vF;
${ri}
        void main(){ vec4 t=texture2D(tC,vU); float a=t.r*vF; if(a<0.01) discard; vec3 V=normalize(vP-cameraPosition); float back=pow(max(dot(V,uSunDir),0.0),6.0);
          vec3 sh=skyLut(vec3(V.x,0.55,V.z))*0.62+skyLut(vec3(V.x,0.05,V.z))*0.30, li=uSunCol*mix(1.22,0.62,uHaze.z);
          vec3 c=mix(sh,li,t.g*0.88*(0.82+0.3*t.b)); c+=uSunCol*back*(1.0-t.r)*1.6*(1.0-uHaze.z);
          vec4 ae=aerial(vP,cameraPosition); gl_FragColor=vec4(c*ae.a+ae.rgb,a*0.96);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`});this.cards=new Ae(n,l),this.cards.frustumCulled=!1,this.cards.renderOrder=2,this.group.add(this.cards)}buildTrees(e){let t=Fu[this.mapId];this.tS=t.tree==="scrub"?34:t.tree==="broad"?30:34,this.tN=e>=2?61:41,this.tKind=t.tree;let n=new ii({vertexColors:!0,flatShading:!0}),i=(this.tN/2-1)*this.tS;n.onBeforeCompile=r=>{Object.assign(r.uniforms,hi,{uR:{value:i}}),r.vertexShader=`uniform float uR;
`+r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
{ vec3 o_=instanceMatrix[3].xyz; transformed*=1.0-smoothstep(uR*0.72,uR,length(o_.xz-cameraPosition.xz)); vCs=1.0-0.62*cloudCov(o_.xz+uSunDir.xz/max(uSunDir.y,0.2)*uCloudY.x); }`).replace("#include <common>",`#include <common>
varying float vCs;
`+Fa),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
varying float vCs;`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
          { vec3 V_=normalize(cameraPosition-vWPos); float cs=vCs; reflectedLight.directDiffuse*=cs;
            float tr=pow(max(dot(-V_,normalize(uSunDir+vec3(0.0,0.15,0.0))),0.0),2.5); // sun behind the leaves shines through
            reflectedLight.directDiffuse+=diffuseColor.rgb*vec3(1.35,1.5,0.45)*uSunCol*tr*cs*1.5; }`)},this.trees=new es(x_(t.tree,e>=2),li(n,"tree",!0),this.tN*this.tN),this.trees.frustumCulled=!1,this.trees.instanceMatrix.setUsage(Rr),this.tCell=new Int32Array(this.tN*this.tN*2).fill(1<<30),this.trees.setColorAt(0,new fe(1,1,1)),this.group.add(this.trees)}updateTrees(e){let t=this.trees;if(!t||(t.visible=e.y-this.surfaceAt(e.x,e.z)<(Ee.q>=2?1100:550),!t.visible))return;let n=this.tS,i=this.tN,r=i>>1,a=Math.round(e.x/n),o=Math.round(e.z/n);if(a===this.tcx&&o===this.tcz)return;this.tcx=a,this.tcz=o;let l=d_,c=f_,h=!1,u=Fu[this.mapId];for(let d=o-r;d<=o+r;d++)for(let f=a-r;f<=a+r;f++){let m=(d%i+i)%i*i+(f%i+i)%i;if(this.tCell[m*2]===f&&this.tCell[m*2+1]===d)continue;this.tCell[m*2]=f,this.tCell[m*2+1]=d,h=!0;let x=qt(f,d,21),p=(f+(qt(f,d,22)-.5)*.95)*n,g=(d+(qt(f,d,23)-.5)*.95)*n,y=this.heightAt(p,g),b=Math.abs(this.heightAt(p+40,g)-y)+Math.abs(this.heightAt(p,g+40)-y),v=z0(p/420,g/420,77),C=b<34&&x<(this.tKind==="scrub"?.42:Ui(.22,.52,v));this.map.water&&y<17&&(C=!1),this.mapId==="canyon"&&y<84&&(C=!1),this.tKind==="pine"&&y>u.h[2]-60&&(C=!1);let R=C?.65+qt(f,d,24)*.75:0,w=x*40;l.set(Math.cos(w)*R,0,Math.sin(w)*R,p,0,R*(.85+.4*qt(f,d,25)),0,y-.6,-Math.sin(w)*R,0,Math.cos(w)*R,g,0,0,0,1),t.setMatrixAt(m,l),c.setHSL(0,0,.5+.35*qt(f,d,26)),c.r*=1+.35*qt(f,d,27),t.setColorAt(m,c.multiplyScalar(1.7))}h&&(t.instanceMatrix.needsUpdate=!0,t.instanceColor.needsUpdate=!0)}heightAt(e,t){let n=this.map,i=(e+n.sizeX/2)/this.cx,r=(t+n.sizeZ/2)/this.cz;if(i<0||r<0||i>=this.nx||r>=this.nz)return n.water?-40:n.base;let a=Math.floor(i),o=Math.floor(r),l=i-a,c=r-o,h=this.heights,u=this.nx+1,d=h[o*u+a],f=h[o*u+a+1],m=h[(o+1)*u+a],x=h[(o+1)*u+a+1];return d+(f-d)*l+(m-d)*c+(d-f-m+x)*l*c}surfaceAt(e,t){let n=this.heightAt(e,t);return this.map.water?Math.max(0,n):n}findSite(e,t,n=!1){let i=null,r=1e9;for(let a=0;a<=6e3;a+=250){let o=a===0?1:16;for(let l=0;l<o;l++){let c=l/o*Math.PI*2,h=e+Math.cos(c)*a,u=t+Math.sin(c)*a,d=this.heightAt(h,u),f=Math.abs(this.heightAt(h+80,u)-d)+Math.abs(this.heightAt(h,u+80)-d),m;n?m=d<-8?a:1e9:m=this.map.water&&d<12?1e9:a+f*40,m<r&&(r=m,i={x:h,z:u,y:n?0:d})}if(i&&r<a+300)break}return i||{x:e,z:t,y:this.surfaceAt(e,t)}}los(e,t){for(let n=1;n<8;n++){let i=n/8,r=e.x+(t.x-e.x)*i,a=e.y+(t.y-e.y)*i,o=e.z+(t.z-e.z)*i;if(a<this.heightAt(r,o))return!1}return!0}outOfBounds(e,t=0){return Math.abs(e.x)>this.map.sizeX/2-1500-t||Math.abs(e.z)>this.map.sizeZ/2-1500-t}makeEnvironment(e){let t=new Cn;this.skyMat.uniforms.uDisc.value=0,t.add(new Ae(this.sky.geometry,this.skyMat));let n=new fe(this.map.water?1789030:this.map.baseColor).multiplyScalar(this.todId==="day"||this.todId==="overcast"?.75:.4),i=new Ae(new Ai(37e3,24,8,0,Math.PI*2,Math.PI/2+.03,Math.PI/2),new yt({color:n,side:Bt,fog:!1}));t.add(i);let r=new Qi(e);this.envRT=r.fromScene(t,0,10,6e4),r.dispose(),i.geometry.dispose(),this.skyMat.uniforms.uDisc.value=1,this.scene.environment=this.envRT.texture,this.scene.environmentIntensity=.72}update(e,t=0,n=null){Dt.uTime.value+=t,hi.uWind.value.x+=t*35e-5,this.sky.position.copy(e),this.updateTrees(e),n&&(Ee.shadow&&(this.dirLight.target.position.copy(n.pos),this.dirLight.position.copy(n.pos).addScaledVector(this.sunDir,40)),t>0&&this.stepRipples(n))}dispose(){this.scene.remove(this.group),this.group.traverse(e=>{e.geometry&&e.geometry.dispose(),e.material&&e.material!==void 0&&!e.isSprite&&e.material.dispose()}),this.scene.fog=null,this.scene.environment=null;for(let e of[this.envRT,this.rRT,this.hm,this.dirLight.shadow.map,...this.rip||[]])e&&e.dispose()}};var v_=`
attribute float size, rot; attribute vec4 pcolor; varying vec4 vColor; varying vec3 vWPos; varying vec2 vR; uniform float scale;
void main(){ vColor = pcolor; vWPos = position; vR = vec2(cos(rot), sin(rot)); vec4 mv = modelViewMatrix * vec4(position,1.0);
  gl_PointSize = min(512.0, size * scale / max(1.0,-mv.z)); gl_Position = projectionMatrix * mv; }`,y_=`
varying vec4 vColor; varying vec3 vWPos; varying vec2 vR; uniform sampler2D map; uniform float boost; ${ri}
void main(){ vec2 q = gl_PointCoord - 0.5; vec4 t = texture2D(map, clamp(vec2(q.x*vR.x - q.y*vR.y, q.x*vR.y + q.y*vR.x) + 0.5, 0.0, 1.0)); if (t.a*vColor.a < 0.008) discard;
  vec3 c = pow(vColor.rgb, vec3(2.2)) * t.rgb * boost;
  #ifdef LIT // treat each puff as a small volume: round normal, self-shadowing, light leaking through thin edges
    vec2 p = q*2.0*vec2(1.0,-1.0); vec3 n = normalize(vec3(p + (t.rg - 0.8)*1.4, sqrt(max(0.05, 1.0 - dot(p,p))))); vec3 S = normalize((viewMatrix*vec4(uSunDir,0.0)).xyz), V = normalize(vWPos - cameraPosition);
    float d = dot(n, S)*0.5 + 0.5, thin = 1.0 - t.a, back = pow(max(dot(V, uSunDir), 0.0), 5.0);
    c *= mix(skyLut(vec3(V.x,0.6,V.z))*0.8 + 0.06, uSunCol*1.35, d*d*(1.0-0.5*uHaze.z)); c += uSunCol*back*thin*(0.15 + c)*1.6;
  #endif
  #ifndef GLOW
    vec4 ae = aerial(vWPos, cameraPosition); c = c*ae.a + ae.rgb;
  #endif
  gl_FragColor = vec4(c, vColor.a * t.a * smoothstep(9.0, 45.0, distance(vWPos, cameraPosition)));
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,xl=null;function __(){if(xl)return xl;let s=document.createElement("canvas");s.width=s.height=128;let e=s.getContext("2d");for(let t=0;t<26;t++){let n=Math.random()*6.28,i=Math.random()*30,r=64+Math.cos(n)*i,a=64+Math.sin(n)*i,o=16+Math.random()*18,l=e.createRadialGradient(r,a,0,r,a,o),c=200+Math.round(Math.random()*55);l.addColorStop(0,`rgba(${c},${c},${c},0.5)`),l.addColorStop(1,`rgba(${c},${c},${c},0)`),e.fillStyle=l,e.fillRect(0,0,128,128)}return xl=new ni(s),xl}var yl=class{constructor(e,t,n){this.max=t,this.n=0,this.head=0,this.pos=new Float32Array(t*3),this.vel=new Float32Array(t*3),this.col=new Float32Array(t*4),this.size=new Float32Array(t),this.life=new Float32Array(t),this.maxLife=new Float32Array(t),this.s0=new Float32Array(t),this.s1=new Float32Array(t),this.a0=new Float32Array(t),this.drag=new Float32Array(t),this.grav=new Float32Array(t);let i=new ht;i.setAttribute("position",new Ze(this.pos,3)),i.setAttribute("pcolor",new Ze(this.col,4)),i.setAttribute("size",new Ze(this.size,1));let r=new Float32Array(t);for(let a=0;a<t;a++)r[a]=Math.random()*6.283;i.setAttribute("rot",new Ze(r,1)),this.mat=new wt({vertexShader:v_,fragmentShader:y_,defines:n?{GLOW:""}:Ee.smoke?{LIT:""}:{},uniforms:{...Dt,scale:{value:600},map:{value:__()},boost:{value:n?2.6:1}},transparent:!0,depthWrite:!1,blending:n?Jn:Zi}),this.points=new Sr(i,this.mat),this.points.frustumCulled=!1,this.points.renderOrder=n?6:5,e.add(this.points),this.scene=e}emit(e,t,n,i,r,a,o,l,c,h,u,d,f,m=0,x=0){let p=this.head;this.head=(this.head+1)%this.max,this.pos[p*3]=e,this.pos[p*3+1]=t,this.pos[p*3+2]=n,this.vel[p*3]=i,this.vel[p*3+1]=r,this.vel[p*3+2]=a,this.col[p*4]=h,this.col[p*4+1]=u,this.col[p*4+2]=d,this.col[p*4+3]=f,this.life[p]=o,this.maxLife[p]=o,this.s0[p]=l,this.s1[p]=c,this.a0[p]=f,this.drag[p]=m,this.grav[p]=x,this.size[p]=l}update(e){let{pos:t,vel:n,life:i,maxLife:r,col:a,size:o}=this;for(let c=0;c<this.max;c++){if(i[c]<=0)continue;if(i[c]-=e,i[c]<=0){o[c]=0,a[c*4+3]=0;continue}let h=1-i[c]/r[c],u=Math.max(0,1-this.drag[c]*e);n[c*3]*=u,n[c*3+1]=n[c*3+1]*u-this.grav[c]*e,n[c*3+2]*=u,t[c*3]+=n[c*3]*e,t[c*3+1]+=n[c*3+1]*e,t[c*3+2]+=n[c*3+2]*e,o[c]=this.s0[c]+(this.s1[c]-this.s0[c])*h,a[c*4+3]=this.a0[c]*(1-h*h)}let l=this.points.geometry;l.attributes.position.needsUpdate=!0,l.attributes.pcolor.needsUpdate=!0,l.attributes.size.needsUpdate=!0}clear(){this.life.fill(0),this.size.fill(0)}dispose(){this.scene.remove(this.points),this.points.geometry.dispose(),this.mat.dispose()}},vl=30,ui=48,Ou=class{constructor(e){let t=vl*ui*2,n=new Float32Array(t),i=new Uint16Array(vl*(ui-1)*6);this.pos=new Float32Array(t*3),this.col=new Float32Array(t*4);for(let a=0;a<t;a++)n[a]=a%2?1:-1;for(let a=0,o=0;a<vl;a++)for(let l=0;l<ui-1;l++){let c=(a*ui+l)*2;i.set([c,c+1,c+2,c+1,c+3,c+2],o),o+=6}let r=this.geo=new ht;r.setAttribute("position",new Ze(this.pos,3).setUsage(Rr)),r.setAttribute("rcol",new Ze(this.col,4).setUsage(Rr)),r.setAttribute("side",new Ze(n,1)),r.setIndex(new Ze(i,1)),this.mat=new wt({transparent:!0,depthWrite:!1,side:At,defines:Ee.smoke?{LIT:""}:{},uniforms:{...Dt},vertexShader:"attribute vec4 rcol; attribute float side; varying vec4 vC; varying float vS; varying vec3 vW; void main(){ vC = rcol; vS = side; vW = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`varying vec4 vC; varying float vS; varying vec3 vW; ${ri}
        void main(){ float k = 1.0 - vS * vS; vec3 c = pow(vC.rgb, vec3(2.2));
        #ifdef LIT
          vec3 V = normalize(vW - cameraPosition); c *= skyLut(vec3(V.x, 0.6, V.z)) * 0.7 + uSunCol * 0.75;
        #endif
        vec4 ae = aerial(vW, cameraPosition); c = c * ae.a + ae.rgb;
        gl_FragColor = vec4(c, vC.a * k * k * smoothstep(5.0, 26.0, distance(vW, cameraPosition)));
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        }`}),this.mesh=new Ae(r,this.mat),this.mesh.frustumCulled=!1,this.mesh.renderOrder=4,e.add(this.mesh),this.scene=e,this.list=[],this.t=0}feed(e,t,n,i,r,a,o){if(!e||e.dead){if(a<=0||this.list.length>=vl)return null;e={p:new Float32Array(ui*5),n:0,r:r.r,g:r.g,b:r.b,life:o,dead:!1},this.list.push(e)}let l=e.p,c=e.n;if(c>=2){let h=(c-1)*5,u=h-5,d=l[h]-l[u],f=l[h+1]-l[u+1],m=l[h+2]-l[u+2];if(d*d+f*f+m*m<81||a<=0&&l[u+3]<=0)return l[h]=t,l[h+1]=n,l[h+2]=i,l[h+3]=a,l[h+4]=0,e;c===ui&&(l.copyWithin(0,5),c--)}return l.set([t,n,i,a,0],c*5),e.n=c+1,e}draw(e,t){let{pos:n,col:i,list:r}=this,a=0;for(let o of r){let l=o.p,c=0;for(let u=0;u<o.n;u++)l[u*5+4]+=t/o.life,l[u*5+4]>=1&&(c=u+1);if(c&&(l.copyWithin(0,c*5,o.n*5),o.n-=c),o.n<1){o.dead=!0;continue}let h=a++*ui*2;for(let u=0;u<ui;u++){let d=Math.min(u,o.n-1),f=d*5,m=Math.min(d+1,o.n-1)*5,x=Math.max(d-1,0)*5,p=l[f],g=l[f+1],y=l[f+2],b=l[m]-l[x],v=l[m+1]-l[x+1],C=l[m+2]-l[x+2],R=p-e.x,w=g-e.y,T=y-e.z,M=v*T-C*w,_=C*R-b*T,P=b*w-v*R,V=Math.hypot(M,_,P)||1,z=l[f+4],L=Math.max(.16+1.15*z,Math.hypot(R,w,T)*.0011)/V;M*=L,_*=L,P*=L;let $=(h+u*2)*3,E=(h+u*2)*4,q=l[f+3]*(1-z)*(1-z);n[$]=p-M,n[$+1]=g-_,n[$+2]=y-P,n[$+3]=p+M,n[$+4]=g+_,n[$+5]=y+P,i[E]=i[E+4]=o.r,i[E+1]=i[E+5]=o.g,i[E+2]=i[E+6]=o.b,i[E+3]=i[E+7]=q}}r.some(o=>o.dead)&&(this.list=r.filter(o=>!o.dead)),this.mesh.visible=a>0,this.geo.setDrawRange(0,a*(ui-1)*6);for(let[o,l]of[["position",3],["rcol",4]]){let c=this.geo.attributes[o];c.clearUpdateRanges(),c.addUpdateRange(0,a*ui*2*l),c.needsUpdate=!0}}dispose(){this.scene.remove(this.mesh),this.geo.dispose(),this.mat.dispose()}},Be=(s=1)=>(Math.random()-.5)*2*s,_l=class{constructor(e,t=1){this.q=t,this.smoke=new yl(e,t>=1?2200:1100,!1),this.fire=new yl(e,t>=1?1600:800,!0),this.scene=e,this.ribbons=new Ou(e),this.maxB=700;let n=new Yt(.35,.35,1).translate(0,0,.5);this.tracers=new es(n,new yt({color:16777215,fog:!1,toneMapped:Ee.post}),this.maxB),this.tracers.frustumCulled=!1,this.tracers.count=0,this.tracers.instanceMatrix.setUsage(Rr),this.tracers.setColorAt(0,new fe(1,1,1)),e.add(this.tracers),this._m=new Le,this._q=new Lt,this._s=new D,this._d=new D,this._c=[new fe(2.6,2.2,1),new fe(2.8,.9,.5)]}setViewport(e,t){let n=e/(2*Math.tan(t*Math.PI/360));this.smoke.mat.uniforms.scale.value=n,this.fire.mat.uniforms.scale.value=n}update(e){this.smoke.update(e),this.fire.update(e)}drawBullets(e){let t=Math.min(e.n,this.maxB),n=new D(0,0,1);for(let i=0;i<t;i++)this._d.set(e.vx[i],e.vy[i],e.vz[i]).normalize(),this._q.setFromUnitVectors(n,this._d),this._s.set(1,1,22),this._m.compose(this._d.clone().multiplyScalar(-22).add(new D(e.x[i],e.y[i],e.z[i])),this._q,this._s),this.tracers.setMatrixAt(i,this._m),this.tracers.setColorAt(i,this._c[e.team[i]]);this.tracers.count=t,this.tracers.instanceMatrix.needsUpdate=!0,this.tracers.instanceColor&&(this.tracers.instanceColor.needsUpdate=!0)}explosion(e,t=1){if(Ee.smoke)for(let i=0;i<7;i++)this.smoke.emit(e.x+Be(6*t),e.y+Be(6*t),e.z+Be(6*t),Be(9*t),5+Be(6),Be(9*t),5+Math.random()*3,34*t,120*t,.3,.28,.27,.55,.9,-1.5);let n=Math.round((this.q>=1?16:9)*Math.min(2,t));for(let i=0;i<n;i++){let r=22*t;this.fire.emit(e.x+Be(3*t),e.y+Be(3*t),e.z+Be(3*t),Be(r),Be(r)+r*.3,Be(r),.5+Math.random()*.6,14*t,46*t,1,.55+Math.random()*.3,.15,.9,2.5)}for(let i=0;i<n;i++){let r=16*t;this.smoke.emit(e.x+Be(5*t),e.y+Be(5*t),e.z+Be(5*t),Be(r),Be(r)+6,Be(r),2+Math.random()*2.5,20*t,80*t,.12,.12,.13,.75,1.2,-2)}this.fire.emit(e.x,e.y,e.z,0,0,0,.18,120*t,200*t,1,.95,.8,1);for(let i=0;i<8;i++)this.fire.emit(e.x,e.y,e.z,Be(70*t),Be(70*t)+20,Be(70*t),.8+Math.random(),5,2,1,.8,.4,1,.8,30)}spark(e){for(let t=0;t<3;t++)this.fire.emit(e.x,e.y,e.z,Be(30),Be(30),Be(30),.2+Math.random()*.2,5,1,1,.9,.5,1);this.smoke.emit(e.x,e.y,e.z,Be(5),Be(5),Be(5),.5,4,12,.3,.3,.3,.5)}dust(e){for(let t=0;t<2;t++)this.smoke.emit(e.x,e.y+1,e.z,Be(8),6+Math.random()*8,Be(8),.9,6,22,.62,.55,.45,.6,1.5)}flak(e){this.fire.emit(e.x,e.y,e.z,0,0,0,.12,40,60,1,.8,.5,1);for(let t=0;t<4;t++)this.smoke.emit(e.x+Be(6),e.y+Be(6),e.z+Be(6),Be(6),Be(6),Be(6),2.5,22,50,.1,.1,.1,.7,1)}trail(e,t,n,i,r=5,a=1.6,o=.5){this.smoke.emit(e.x+Be(.6),e.y+Be(.6),e.z+Be(.6),Be(1.5),Be(1.5),Be(1.5),a,r,r*3.2,t,n,i,o,.5)}flame(e,t=6){this.fire.emit(e.x+Be(1),e.y+Be(1),e.z+Be(1),Be(3),Be(3)+2,Be(3),.35,t,t*2.2,1,.5+Math.random()*.3,.12,.9,1)}glow(e,t,n,i,r){this.fire.emit(e.x,e.y,e.z,0,0,0,.06,t,t,n,i,r,1)}splash(e){for(let t=0;t<6;t++)this.smoke.emit(e.x+Be(4),1,e.z+Be(4),Be(10),18+Math.random()*20,Be(10),1.2,8,26,.9,.95,1,.7,.5,30)}dispose(){this.smoke.dispose(),this.fire.dispose(),this.ribbons.dispose(),this.scene.remove(this.tracers),this.tracers.geometry.dispose(),this.tracers.material.dispose()}};var nt=null,Fi=null,bl=null,Yn=null,V0=!0,Bu={};function Kt(){if(nt||!V0)return!!nt;let s=window.AudioContext||window.webkitAudioContext;if(!s)return!1;try{nt=new s,Fi=nt.createGain(),Fi.gain.value=.55,Fi.connect(nt.destination),bl=nt.createBuffer(1,nt.sampleRate*2,nt.sampleRate);let e=bl.getChannelData(0);for(let t=0;t<e.length;t++)e[t]=Math.random()*2-1}catch{nt=null}return!!nt}function cs(s,e){let t=performance.now();return Bu[s]&&t-Bu[s]<e?!0:(Bu[s]=t,!1)}function Or(s,e,t,n,i="lowpass",r){let a=nt.createBufferSource();a.buffer=bl,a.loop=!0;let o=nt.createBiquadFilter();o.type=i,o.frequency.value=e,o.Q.value=t,r&&o.frequency.exponentialRampToValueAtTime(r,nt.currentTime+s);let l=nt.createGain();l.gain.setValueAtTime(n,nt.currentTime),l.gain.exponentialRampToValueAtTime(.001,nt.currentTime+s),a.connect(o),o.connect(l),l.connect(Fi),a.start(0,Math.random()),a.stop(nt.currentTime+s+.05)}function vn(s,e,t,n="square",i){let r=nt.createOscillator();r.type=n,r.frequency.value=s,i&&r.frequency.exponentialRampToValueAtTime(i,nt.currentTime+e);let a=nt.createGain();a.gain.setValueAtTime(t,nt.currentTime),a.gain.exponentialRampToValueAtTime(.001,nt.currentTime+e),r.connect(a),a.connect(Fi),r.start(),r.stop(nt.currentTime+e+.02)}var Re={setEnabled(s){V0=s,s||this.engineStop(),Fi&&(Fi.gain.value=s?.55:0)},unlock(){Kt()&&nt.state==="suspended"&&nt.resume()},gun(){!Kt()||cs("gun",55)||(Or(.07,1800,.8,.28,"bandpass"),vn(110,.05,.12,"square",60))},missile(){Kt()&&Or(1.1,500,.7,.5,"bandpass",2600)},rocket(){!Kt()||cs("rk",70)||Or(.4,900,.7,.3,"bandpass",2400)},flare(){Kt()&&Or(.25,3500,1,.2,"highpass")},explosion(s=1){!Kt()||cs("ex",60)||(Or(1.4,700,.5,.9*s,"lowpass",60),vn(70,.5,.4*s,"sine",30))},hit(){!Kt()||cs("hit",70)||(Or(.09,2600,2,.3,"bandpass"),vn(300,.06,.1,"triangle",120))},hitMarker(){!Kt()||cs("hm",60)||vn(1500,.04,.08,"square")},lockBeep(){!Kt()||cs("lb",160)||vn(1250,.06,.07,"square")},lockTone(){!Kt()||cs("lt",110)||vn(1900,.1,.08,"square")},warning(){!Kt()||cs("warn",230)||(vn(760,.1,.12,"sawtooth"),vn(560,.1,.1,"sawtooth"))},click(){Kt()&&vn(880,.05,.08,"triangle")},buy(){Kt()&&(vn(660,.09,.1,"triangle"),setTimeout(()=>nt&&vn(990,.14,.1,"triangle"),90))},deny(){Kt()&&vn(180,.18,.12,"sawtooth")},win(){Kt()&&[523,659,784,1046].forEach((s,e)=>setTimeout(()=>nt&&vn(s,.3,.12,"triangle"),e*140))},lose(){Kt()&&[392,330,262].forEach((s,e)=>setTimeout(()=>nt&&vn(s,.4,.12,"triangle"),e*200))},engineStart(){if(!Kt()||Yn)return;let s=nt.createBufferSource();s.buffer=bl,s.loop=!0;let e=nt.createBiquadFilter();e.type="lowpass",e.frequency.value=400;let t=nt.createGain();t.gain.value=0;let n=nt.createOscillator();n.type="sawtooth",n.frequency.value=60;let i=nt.createGain();i.gain.value=0,s.connect(e),e.connect(t),t.connect(Fi),n.connect(i),i.connect(Fi),s.start(),n.start(),Yn={s,f:e,g:t,o:n,og:i}},engineSet(s,e,t){if(!Yn||!nt)return;let n=nt.currentTime;Yn.f.frequency.setTargetAtTime(300+s*900+(e?1200:0)+t*500,n,.15),Yn.g.gain.setTargetAtTime(.07+s*.1+(e?.12:0),n,.15),Yn.o.frequency.setTargetAtTime(45+s*50+(e?15:0),n,.15),Yn.og.gain.setTargetAtTime(.015+s*.02,n,.15)},engineStop(){if(Yn){try{Yn.s.stop(),Yn.o.stop()}catch{}Yn=null}}};var an=D,G0=new an(0,1,0),Fs=new Lt,zu=new mn,tt=new an,yn=new an,b_=new an,Oe=(s,e,t)=>s<e?e:s>t?t:s,zr=1050,Vu=Math.PI,W0=s=>s-2*Vu*Math.round(s/(2*Vu)),M_=(s,e,t)=>(t=Oe((t-s)/(e-s),0,1),t*t*(3-2*t)),Hu=new an(1,0,0),X0=new an(0,0,1),Ml=new an,Oa=new an,Ba=new an,Os={p:0,r:0,y:0,flap:0,brake:0,open:0},Br=class{constructor(e,t){this.g=e,this.isAircraft=!0,this.kind=t.kind||"fighter",this.team=t.team,this.isPlayer=!!t.isPlayer,this.name=t.name||"Bandit",this.jet=t.jet,this.stats=t.stats,this.pos=new an(t.x,t.y,t.z),this.aim=this.pos,this.quat=new Lt().setFromAxisAngle(G0,-(t.heading||0)),this.fwd=new an,this.up=new an,this.right=new an,this.axes(),this.speed=t.speed||(this.stats.mach?this.stats.cruise*Is(t.y):this.stats.maxSpeed*.62),this.mach=this.speed/Is(t.y),this.superCruising=!1,this.vel=this.fwd.clone().multiplyScalar(this.speed),this.throttle=.8,this.ab=!1,this.hp=this.maxHp=Math.round(this.stats.hp*(t.hpMul||1)),this.path=this.quat.clone(),this.bank=0,this.rollV=0,this.flip=!1,this.lift=0,this.sweep=12,this.pose={p:0,r:0,y:0},this.input={pitch:0,roll:0,yaw:0,throttle:.8,ab:!1,brake:!1,gun:!1},this.cp=0,this.cr=0,this.cy=0,this.gload=1,this.radius=t.radius||9;let n=t.gun===void 0?this.jet.gun:t.gun;this.gun=n?{def:n,heat:0,acc:1,ammo:n.ammo,over:!1}:null,this.slots=t.slots||[],this.slot=0,this.lockT=0,this.locked=!1,this.target=null,this.flares=t.flares===void 0?8:t.flares,this.maxFlares=this.flares,this.flareCd=0,this.incoming=0,this.threat=null,this.alive=!0,this.dying=0,this.removed=!1,this.mesh=t.mesh,this.mesh.position.copy(this.pos),this.mesh.quaternion.copy(this.quat),e.scene.add(this.mesh),this.trailColor=t.trailColor||null,this.vapour=[null,null],this.role=t.role||"fighter",this.protect=t.protect||null,this.prefer=t.prefer||null,this.waypoints=t.waypoints||null,this.wp=0,this.arrived=!1,this.cruise=t.cruise||0,this.essential=!!t.essential,this.kills=0,this.lastHitBy=null,this.fxT=0,this.jinkT=0,this.turretCd=Math.random()*2,this.turretBurst=0,this.half=(this.jet.shape?this.jet.shape.L:14)/2,this.tip=this.jet.shape.tip,this.ai=null}axes(){this.fwd.set(0,0,-1).applyQuaternion(this.quat),this.up.set(0,1,0).applyQuaternion(this.quat),this.right.set(1,0,0).applyQuaternion(this.quat)}flyArcade(e,t){let n=this.g,i=this.stats,r=this.path,a=i.roll,o=a*2.2,l=this.cr,c=this.cp,h=Math.hypot(l,c);h>1&&(l/=h,c/=h,h=1),Ml.copy(Hu).applyQuaternion(r),Oa.copy(G0).applyQuaternion(r),Ba.set(0,0,-1).applyQuaternion(r);let u=this.input.gun?.42:1,d=this.input.gun?1:.15+.85*Math.pow(Math.max(0,Math.cos(this.bankErr||0)),1.5),f=l*t*u*d,m=c*t*u*d,x=l,p=c;Math.abs(c)<.06&&Oa.y>0&&Math.abs(Ba.y)<.1&&(m-=Ba.y*.9),this.tracking=!1;let g=this.target;if(this.input.gun&&g&&g.alive&&g.isAircraft){n.leadPoint(this,g,yn),yn.sub(this.pos);let L=yn.length(),$=yn.normalize().angleTo(Ba);if(L<1700&&$<.5){let E=$<n.aimCone?3.5:2.1,q=Oe(yn.dot(Ml)*E,-t*.9,t*.9),F=Oe(yn.dot(Oa)*E,-t*.9,t*.9);f+=q,m+=F,x+=q/t*.6,p+=F/t*.6,this.tracking=!0}}r.multiply(Fs.setFromEuler(zu.set(m*e,-f*e,0,"XYZ")));let y=Math.atan2(-Ml.y,Oa.y),b=Oa.y<0&&c>.25?0:1-M_(.8,.97,Math.abs(Ba.y));r.multiply(Fs.setFromAxisAngle(X0,Oe(y*4,-2.8,2.8)*b*e)).normalize();let v=Math.min(1,Math.hypot(x,p)),C=v>.01?Oe(-p/v,0,1):0,R=((.34+.61*C)*(1-Math.pow(v,6))+.02)*(this.flip?.5:1),w=Math.atan2(x,p+R);this.flip=Math.abs(w)>1.9;let T=W0(w-this.bank),M;if(Math.abs(T)>2.6){let L=Math.sign(Math.abs(x)>.12?x:this.rollV||this.lastRoll||1);Math.sign(T)!==L&&(T+=2*Vu*L)}if(Math.abs(this.cy)>.15)M=this.cy*a,this.bankErr=0;else{let L=Math.abs(T);M=Math.sign(T)*Math.min(a,.9*Math.sqrt(2*o*L),7*L),this.bankErr=T}let _=Oe(M-this.rollV,-o*e,o*e);this.rollV+=_,Math.abs(this.rollV)>.5&&(this.lastRoll=Math.sign(this.rollV)),this.bank=W0(this.bank+this.rollV*e),this.quat.copy(r).multiply(Fs.setFromAxisAngle(X0,-this.bank)),this.yawRate=f;let P=Math.sin(this.bank),V=Math.cos(this.bank),z=this.pose;return z.p=Oe(x*P+p*V,-1,1),z.r=Oe(this.rollV/a*.5+_/(o*e)*.7,-1,1),z.y=Oe((x*V-p*P)*.7,-1,1),Math.hypot(f,m)}update(e){if(!this.alive)return this.updateDying(e);let t=this.g,n=this.stats,i=this.input,r=t.fx,a=this.arcade&&!this.ai,o=1-Math.exp(-e*5.5);this.cp+=(Oe(i.pitch,-1,1)-this.cp)*o,this.cr+=(Oe(i.roll,-1,1)-this.cr)*o,this.cy+=(Oe(i.yaw,-1,1)-this.cy)*o,this.throttle+=Oe(i.throttle-this.throttle,-e*1.2,e*1.2),this.ab=i.ab;let l=this.speed,c=Is(this.pos.y),h=n.mach?Ea(n,l):n.turn*(l<n.corner?Math.max(.2,l/n.corner):Math.pow(n.corner/l,.55)),u=h/n.turn,d;if(a)d=this.flyArcade(e,h);else{d=this.cp*h,d<0&&(d*=.5);let p=this.cr*n.roll*Oe(l/(n.corner*.7),.3,1),g=this.cy*Math.min(.35,n.turn*.6)*u;this.quat.multiply(Fs.setFromEuler(zu.set(d*e,-g*e,-p*e,"XYZ"))),this.path.copy(this.quat),this.bank=0,this.pose.p=this.cp,this.pose.r=this.cr,this.pose.y=this.cy}this.quat.normalize(),this.axes();let f;if(n.mach)f=Xh(n,this.pos.y,l,{ab:this.ab,throttle:this.throttle,brake:i.brake,pull:Oe(Math.abs(d)/h,0,1),climb:this.fwd.y}),l<n.stall*1.6&&(f=Math.max(f,n.accel*.5*(1.6-l/n.stall))),f*=this.pos.y>15e3&&f>0?.2:1;else{let p=n.accel*(this.ab?1:.1+.6*this.throttle),g=l/n.maxSpeed,y=d/n.turn;f=p-n.accel*g*g*(i.brake?2.8:1)-n.accel*1.5*y*y-9.81*this.fwd.y}this.speed=Math.max(n.stall,l+f*e),this.mach=this.speed/c,this.superCruising=!!n.sc&&!this.ab&&!i.brake&&this.mach>1.02,this.vel.copy(this.fwd).multiplyScalar(this.speed),this.pos.addScaledVector(this.vel,e),this.gload=d*l/9.81+this.up.y;let m=t.world.surfaceAt(this.pos.x,this.pos.z);if(this.pos.y<m+3)if(this.isPlayer&&t.cheats.god){if(this.pos.y=m+3,this.fwd.y<.05)for(let p of a?[this.path]:[this.quat])p.premultiply(Fs.setFromAxisAngle(Ml.copy(Hu).applyQuaternion(p),.25))}else{this.pos.y=m+2,this.crashed=!0,this.hp=0,this.kill(this.lastHitBy,!0);return}if(this.gun){let p=this.gun;i.gun&&!p.over&&p.ammo>0?this.fireGun(e):(p.acc=Math.min(1,p.acc+e*p.def.rof),p.heat=Math.max(0,p.heat-e*.3)),p.over&&p.heat<.35&&(p.over=!1)}for(let p of this.slots)p.cd>0&&(p.cd-=e);this.flareCd>0&&(this.flareCd-=e),this.updateLock(e),this.kind==="bomber"&&this.updateTurret(e),this.jinkT>0&&(this.jinkT-=e),this.mesh.position.copy(this.pos),this.mesh.quaternion.copy(this.quat);let x=this.mesh.rig;if(x.swing&&(this.sweep+=(Oe((this.speed-130)/170,0,1)*46-this.sweep)*Math.min(1,e*1.5),ka(this.mesh,this.sweep)),Na(this.mesh,this.throttle,this.ab,Math.random()),x.parts.length){let p=this.pose,g=Math.abs(p.p),y=Oe((n.corner*.85-this.speed)/(n.corner*.45),0,1);this.lift+=(p.p*(i.gun?.3:1)-this.lift)*Math.min(1,e*5);let b=n.corner/this.speed;this.mesh.quaternion.multiply(Fs.setFromAxisAngle(Hu,this.lift*(x.tvc?.19:.15)*Oe(b*b,.3,1))),Os.p=p.p,Os.r=p.r,Os.y=p.y,Os.brake=i.brake?1:0,Os.open=this.ab?1:.1,Os.flap=Math.max(y,this.speed<n.corner*1.25?g*.45:0),Da(this.mesh,Os,e)}if(this.fxT-=e,this.fxT<=0){this.fxT=this.isPlayer?.03:.07;let p=this.hp/this.maxHp;p<.5&&(tt.copy(this.pos).addScaledVector(this.fwd,-this.half),r.trail(tt,.16,.16,.17,p<.25?6.5:5,1.9,p<.25?.7:.4),p<.25&&r.flame(tt,5))}if(this.trailColor){let p=Math.abs(this.gload),g=this.isPlayer?Oe((p-2)/6,.1,.62):p>5?Oe((p-3.5)/6,0,.55):0;for(let y=0;y<2;y++)tt.set(y?-this.tip[0]:this.tip[0],this.tip[1],this.tip[2]-this.half).applyQuaternion(this.mesh.quaternion).add(this.pos),this.vapour[y]=r.ribbons.feed(this.vapour[y],tt.x,tt.y,tt.z,this.trailColor,g,this.isPlayer?1.7:1.2)}}updateDying(e){if(this.removed)return;let t=this.g;this.dying-=e,this.vel.y-=14*e,this.vel.multiplyScalar(1-.15*e),this.pos.addScaledVector(this.vel,e),this.quat.multiply(Fs.setFromEuler(zu.set(-.5*e,0,-3.2*e*(this.spin||1)))),this.axes(),this.mesh.position.copy(this.pos),this.mesh.quaternion.copy(this.quat),this.fxT-=e,this.fxT<=0&&(this.fxT=.04,t.fx.flame(this.pos,9),t.fx.trail(this.pos,.07,.07,.07,9,2.6,.8)),(this.pos.y<t.world.surfaceAt(this.pos.x,this.pos.z)+2||this.dying<=0)&&(t.boom(this.pos,1.6),this.remove())}remove(){this.removed||(this.removed=!0,this.g.scene.remove(this.mesh))}damage(e,t){if(this.alive){if(this.isPlayer){if(this.g.cheats.god)return;e*=this.g.dmgMul}else this.kind!=="fighter"&&!(t&&t.isPlayer)&&(e*=.3);this.hp-=e,t&&(this.lastHitBy=t),this.jinkT=1.6,this.isPlayer?this.g.onPlayerHit(e):this.ai&&this.kind==="fighter"&&t&&t.isAircraft&&t.team!==this.team&&t.alive&&Math.random()<.35&&(this.ai.target=t,this.ai.think=4),this.hp<=0&&this.kill(t)}}kill(e,t){this.alive&&(this.alive=!1,this.hp=0,this.dying=t?0:this.kind==="fighter"?4.5:7,this.spin=Math.random()<.5?1:-1,this.g.boom(this.pos,this.kind==="fighter"?1.3:2.4),t&&this.remove(),this.g.onKill(this,e||this.lastHitBy,t))}fireGun(e){let t=this.gun,n=this.g,i=t.def;t.acc+=e*i.rof;let r=Math.floor(t.acc);if(r<=0)return;t.acc-=r;let a=this.fwd;if(this.isPlayer&&this.target&&this.target.alive){n.leadPoint(this,this.target,yn),yn.sub(this.pos);let l=yn.length();yn.normalize(),n.inCircle=l<1700&&yn.angleTo(this.fwd)<n.aimCone,n.inCircle&&(a=b_.copy(yn))}let o=!0;for(;r-- >0&&t.ammo>0;){tt.copy(this.pos).addScaledVector(this.fwd,this.half+1).addScaledVector(this.up,-.4);let l=i.spread,c=a.x+(Math.random()-.5)*2*l,h=a.y+(Math.random()-.5)*2*l,u=a.z+(Math.random()-.5)*2*l,d=zr+this.speed;n.bullets.add(tt.x,tt.y,tt.z,c*d,h*d,u*d,1.5,i.dmg*this.stats.gunDmg*(this.isPlayer?.5:.3),this.team,this),o||t.ammo--,t.heat+=i.heat*this.stats.gunHeat*.5}t.heat>=1&&(t.heat=1,t.over=!0),this.isPlayer?(Re.gun(),n.shake=Math.max(n.shake,.06)):n.distToPlayer(this.pos)<900&&Re.gun(),n.fx.glow(tt,9,1,.8,.4)}updateTurret(e){let t=this.g;if(this.turretCd-=e,this.turretCd>0)return;let n=t.nearestEnemy(this,1100,!0);if(!n){this.turretCd=.6;return}this.turretBurst<=0&&(this.turretBurst=10),this.turretBurst--,this.turretCd=this.turretBurst<=0?1.6+Math.random()*1.4:.09,tt.subVectors(n.pos,this.pos);let i=tt.length();tt.addScaledVector(n.vel,i/900).addScaledVector(this.vel,-i/900);let r=i*.035;tt.x+=(Math.random()-.5)*r,tt.y+=(Math.random()-.5)*r,tt.z+=(Math.random()-.5)*r,tt.normalize().multiplyScalar(900).add(this.vel),t.bullets.add(this.pos.x,this.pos.y+3,this.pos.z,tt.x,tt.y,tt.z,1.4,3,this.team,this)}curSlot(){return this.slots[this.slot]}updateLock(e){let t=this.slots[this.slot],n=this.target,i=!1,r=1;t&&t.count>0&&n&&n.alive&&(t.def.kind==="ir"||t.def.kind==="radar"||t.def.kind==="agm")&&t.def.kind==="agm"==!n.isAircraft&&(tt.subVectors(n.pos,this.pos),tt.length()<t.def.range*this.stats.lockRange&&this.fwd.angleTo(tt)<t.def.cone*(this.isPlayer?1.5:1)&&this.g.world.los(this.pos,n.pos)&&(i=!0,r=n.stats&&n.stats.stealth||1)),i?this.lockT=Math.min(1,this.lockT+e/(t.def.lockTime*this.stats.lockTime*r*(this.isPlayer?.55:1))):this.lockT=Math.max(0,this.lockT-e*1.5),this.locked=i&&this.lockT>=1}fireSlot(){let e=this.slots[this.slot];if(!e||e.count<=0||e.cd>0)return!1;let t=e.def;if(t.kind==="ir"||t.kind==="radar"||t.kind==="agm"){if(!this.locked||!this.target||!this.target.alive)return!1;this.g.spawnMissile(this,t,this.target),e.cd=.7}else t.kind==="rocket"?(this.g.spawnMissile(this,t,null),e.cd=.12):t.kind==="bomb"&&(this.g.spawnBomb(this,t),e.cd=.28);return this.isPlayer&&this.g.cheats.ammo||e.count--,!0}dropFlare(){return this.flares<=0||this.flareCd>0||!this.alive?!1:(this.isPlayer&&this.g.cheats.ammo||this.flares--,this.flareCd=.55,this.g.spawnFlare(this),!0)}};function $0(s,e,t){let n=[],i=(r,a,o)=>{let l=xn[r];if(!l||!a)return;let c=a*l.per*(l.kind==="bomb"&&o?2:1);n.push({def:l,count:c,max:c,cd:0})};return i(e,s.hard[0]),i(t,s.hard[1],s.attacker),n}var Sl=class{constructor(e,t,n,i,r,a={}){this.g=e,this.isAircraft=!1,this.kind=t,this.team=n;let o=O0[t],l=t==="ship"||t==="cargo",c=a.exact?{x:i,z:r,y:l?0:e.world.surfaceAt(i,r)}:e.world.findSite(i,r,l);this.pos=new an(c.x,c.y,c.z),this.vel=new an,this.hp=this.maxHp=Math.round(o.hp*(a.hpMul||1)),this.radius=o.radius,this.name=a.name||o.name,this.alive=!0,this.essential=!!a.essential,this.cd=3+Math.random()*6,this.burst=0,this.bcd=0,this.skill=a.skill===void 0?.5:a.skill,this.armed=t==="sam"||t==="aaa"||t==="ship",this.mesh=B0(t,n),this.mesh.position.copy(this.pos),this.mesh.rotation.y=a.rot===void 0?Math.random()*6.28:a.rot,this.aim=new an(this.pos.x,this.pos.y+o.radius*.5,this.pos.z),e.scene.add(this.mesh)}update(e){if(!this.alive||!this.armed)return;let t=this.g;if((this.kind==="sam"||this.kind==="ship")&&(this.cd-=e,this.cd<=0)){let n=t.nearestEnemy(this,$h.range,!0,t.samCeiling);n&&n.incoming<1&&(n.pos.y-t.world.surfaceAt(n.pos.x,n.pos.z)>230||n.pos.distanceTo(this.aim)<1300)&&t.world.los(this.aim,n.pos)?(t.spawnMissile(this,$h,n),n.incoming++,this.cd=(this.kind==="ship"?25:22)-this.skill*9+Math.random()*6):this.cd=1+Math.random()}if((this.kind==="aaa"||this.kind==="ship")&&(this.bcd-=e,this.bcd<=0)){let n=t.nearestEnemy(this,2600,!0,t.samCeiling);if(!n){this.bcd=.8;return}this.burst<=0&&(this.burst=9),this.burst--,this.bcd=this.burst<=0?2.6-this.skill+Math.random():.1,tt.subVectors(n.pos,this.aim);let i=tt.length(),r=i/850;tt.addScaledVector(n.vel,r);let a=i*(.07-.04*this.skill);tt.x+=(Math.random()-.5)*a,tt.y+=(Math.random()-.5)*a,tt.z+=(Math.random()-.5)*a,Math.random()<.25&&(yn.copy(this.aim).add(tt),t.fx.flak(yn)),tt.normalize().multiplyScalar(850),t.bullets.add(this.aim.x,this.aim.y+4,this.aim.z,tt.x,tt.y,tt.z,3,5,this.team,this)}}damage(e,t){this.alive&&(this.hp-=e,this.hp<=0&&this.kill(t))}kill(e){if(!this.alive)return;this.alive=!1,this.hp=0;let t=this.g;t.boom(this.aim,this.radius>20?3:1.8),this.mesh.scale.y=.35,this.mesh.traverse(n=>{n.material&&(n.material=S_)}),t.smokers.push({pos:this.aim.clone(),t:30,size:this.radius>20?30:16}),t.onKill(this,e,!1)}},S_=new ii({color:1841946});var Hr=D,hs=new Hr,Je=new Hr,q0=new Hr,w_=[1.2,2.3,3.5,5],T_=s=>{for(;s>Math.PI;)s-=Math.PI*2;for(;s<-Math.PI;)s+=Math.PI*2;return s},Bs=class{constructor(e,t=.5){this.ac=e,this.skill=t,this.think=Math.random(),this.target=null,this.msCd=5+Math.random()*8,this.err=new Hr,this.maxIn=.72+.28*t,this.offset=new Hr((Math.random()-.5)*700,80+Math.random()*160,250+Math.random()*300),this.jink=new Hr,this.jinkSet=0,this.orbit=Math.random()*6.28,this.extend=0,this.burst=0}update(e,t){let n=this.ac,i=n.input;if(i.gun=!1,i.brake=!1,i.ab=!1,i.yaw=0,n.kind!=="fighter")return this.route(e,t);let r=t.world,a=t.aiMinAlt,l=n.pos.y-r.surfaceAt(n.pos.x,n.pos.z);for(let x of w_)l=Math.min(l,n.pos.y+n.vel.y*x-r.surfaceAt(n.pos.x+n.vel.x*x,n.pos.z+n.vel.z*x));if(l<a){let x=1/Math.max(.08,Math.sqrt(1-n.fwd.y*n.fwd.y)),p=n.up.y*x,g=n.right.y*x;i.roll=p<0?Math.sign(g||1):Oe(g*3,-1,1),i.pitch=p>.45?1:.1,this.pace(n.stats.corner*1.25);return}if(n.pos.y>12500){Je.copy(n.pos).addScaledVector(n.fwd,2e3),Je.y=9e3,this.steerTo(Je),i.throttle=.8;return}if(r.outOfBounds(n.pos,2200)){Je.set(0,Math.max(n.pos.y,r.map.base+1500),0),this.autopilot(Je,1,n.stats.maxSpeed*.75);return}if(this.think-=e,this.think<=0&&(this.think=.5+Math.random()*.7,this.pickTarget(t),this.err.set(Math.random()-.5,Math.random()-.5,Math.random()-.5).multiplyScalar(2)),n.incoming>0&&n.threat&&n.threat.pos.distanceTo(n.pos)<2600){n.flares>0&&n.flareCd<=0&&Math.random()<(.5+1.5*this.skill)*e&&n.dropFlare(),Je.copy(n.threat.dir).cross(q0.set(0,1,0)),Je.dot(n.fwd)<0&&Je.negate(),Je.multiplyScalar(1500).add(n.pos),Je.y=n.pos.y-200,this.steerTo(Je),i.throttle=1,i.ab=!0;return}if(n.jinkT>0&&this.skill>.55){this.jinkSet<=0&&(this.jink.set(Math.random()-.5,Math.random()-.3,Math.random()-.5).normalize(),this.jinkSet=1.2),this.jinkSet-=e,Je.copy(n.pos).addScaledVector(n.fwd,500).addScaledVector(this.jink,900),this.steerTo(Je),i.throttle=1,i.ab=!0;return}let c=this.target;if(!c||!c.alive)return n.target=null,this.cruise(e,t);n.target=c,hs.subVectors(c.pos,n.pos);let h=hs.length();if(!c.isAircraft)return this.strike(e,t,c,h);if(this.extend>0){this.extend-=e,Je.copy(n.pos).addScaledVector(n.fwd,1500),Je.y=n.pos.y+100,this.steerTo(Je),i.throttle=1,i.ab=!0;return}if(h<1600){let x=h/zr;Je.copy(c.pos).addScaledVector(c.vel,x).addScaledVector(n.vel,-x)}else Je.copy(c.pos);Je.addScaledVector(this.err,h*.09*(1-this.skill)*(1-this.skill));let u=h<1300&&c.fwd.dot(hs)<-.8*h&&n.fwd.dot(hs)>.8*h;u&&this.skill<.7&&Je.addScaledVector(n.right,this.offset.x>0?260:-260).addScaledVector(n.up,120);let d=this.steerTo(Je);this.burst-=e,this.burst<-.5-(1-this.skill)&&(this.burst=.5+this.skill),h<1050&&d<.045+.04*(1-this.skill)&&this.burst>0&&!(u&&this.skill<.7)&&(i.gun=!n.gun.over),this.msCd-=e,n.locked&&this.msCd<=0&&h>450&&(c.incoming<1||this.skill>.85)&&n.fireSlot()&&(this.msCd=16-9*this.skill+Math.random()*5);let f=n.stats.corner,m=h>3800?1e4:f*(1.1+.5*Oe((h-900)/2900,0,1));h<420&&d<.5?m=Math.min(m,c.speed):n.fwd.dot(c.fwd)>.5&&(m=Math.max(m,c.speed*1.03)),this.pace(m),h<130&&(this.extend=1.5+Math.random())}pace(e){let t=this.ac.input,n=e-this.ac.speed;t.throttle=Oe(.75+n*.01,.1,1),t.ab=n>25&&(this.skill>.4||n>90),t.brake=n<-45}strike(e,t,n,i){let r=this.ac,a=r.input;if(this.extend>0){this.extend-=e,Je.copy(r.pos).addScaledVector(r.fwd,2500),Je.y=n.pos.y+900,this.autopilot(Je,1,r.stats.maxSpeed*.7);return}Je.copy(n.pos),Je.y+=i>2500?500:10;let o=this.steerTo(Je);a.throttle=.8,i<1100&&o<.05&&(a.gun=!r.gun.over),this.msCd-=e,r.locked&&this.msCd<=0&&r.fireSlot()&&(this.msCd=5+Math.random()*3),i<500&&(this.extend=7)}cruise(e,t){let n=this.ac,i=n.protect&&n.protect.alive?n.protect:null;if(i){Je.copy(i.pos).addScaledVector(i.right,this.offset.x).addScaledVector(i.fwd,-this.offset.z+600),Je.y+=this.offset.y;let r=Je.distanceTo(n.pos);this.autopilot(Je,1,Oe(i.speed+(r-300)*.15,i.speed*.8,n.stats.maxSpeed))}else{this.orbit+=e*.05;let r=t.focus;Je.set(r.x+Math.cos(this.orbit)*2500,Math.max(r.y,t.world.map.base+1200),r.z+Math.sin(this.orbit)*2500),this.autopilot(Je,1,n.stats.maxSpeed*.6)}}route(e,t){let n=this.ac;n.incoming>0&&n.flares>0&&n.flareCd<=0&&Math.random()<e*1.2&&n.dropFlare();let i=n.waypoints;if(!i||!i.length){Je.copy(n.pos).addScaledVector(n.fwd,3e3),this.autopilot(Je,.5,n.cruise);return}let r=i[Math.min(n.wp,i.length-1)],a=r.x-n.pos.x,o=r.z-n.pos.z;if(a*a+o*o<700*700&&(n.wp<i.length-1?n.wp++:n.arrived||(n.arrived=!0,t.onArrive(n))),n.arrived){Je.copy(n.pos).addScaledVector(n.fwd,3e3),Je.y=r.y,this.autopilot(Je,.5,n.cruise);return}this.autopilot(r,.55,n.cruise);let l=t.world.surfaceAt(n.pos.x+n.vel.x*6,n.pos.z+n.vel.z*6);n.pos.y-l<350&&(n.input.pitch=.8)}pickTarget(e){let t=this.ac,n=null,i=1e12,r=t.role==="escort"&&t.protect&&t.protect.alive?t.protect:null,a=t.role==="striker"?e.grounds:e.aircraft;for(let o of a){if(!o.alive||o.team===t.team)continue;let l=o.pos.distanceTo(t.pos);if(!(r&&o.pos.distanceTo(r.pos)>4500&&l>2500)){if(t.prefer&&t.prefer.includes(o.kind)&&(l*=.3),l<6e3&&(l*=.6+.45*t.fwd.angleTo(q0.subVectors(o.pos,t.pos))),o.isPlayer&&(l*=e.playerThreat),o===this.target)l*=.8;else if(o.isAircraft){let c=0;for(let h of e.aircraft)h.alive&&h.ai&&h!==t&&h.team===t.team&&h.ai.target===o&&c++;l*=1+.7*c,o.isPlayer&&c>=2&&(l*=6)}l<i&&(i=l,n=o)}}if(!n&&t.role==="striker")for(let o of e.aircraft){if(!o.alive||o.team===t.team)continue;let l=o.pos.distanceTo(t.pos);l<i&&(i=l,n=o)}if(n!==this.target&&(t.lockT=0),this.target=n,n&&t.slots.length>1){let o=n.isAircraft?["ir","radar"]:["agm"],l=t.slots.findIndex(c=>c.count>0&&o.includes(c.def.kind));l>=0&&(t.slot=l)}}steerTo(e){let t=this.ac,n=t.input;hs.subVectors(e,t.pos).normalize();let i=hs.dot(t.right),r=hs.dot(t.up),a=hs.dot(t.fwd),o=Math.acos(Oe(a,-1,1)),l=this.maxIn;if(o<.12)n.pitch=Oe(r*10,-1,1)*l,n.yaw=Oe(i*10,-1,1),n.roll=Oe(i*4,-.5,.5);else{let c=Math.atan2(i,r);n.roll=Oe(c*2.2,-1,1);let h=Math.abs(c);n.pitch=h<.9?Oe(o*2.5,.2,1)*l:h<1.6?.25:0,n.yaw=Oe(i*2,-.6,.6)}return o}autopilot(e,t,n){let i=this.ac,r=i.input,a=e.x-i.pos.x,o=e.z-i.pos.z,l=T_(Math.atan2(a,-o)-Math.atan2(i.fwd.x,-i.fwd.z)),c=Oe(l*1.5,-t,t),h=Math.atan2(-i.right.y,i.up.y);r.roll=Oe((c-h)*2.5,-1,1),r.yaw=Oe(l*2.5,-1,1);let u=Math.hypot(a,o),d=Oe((e.y-i.pos.y)/Math.max(900,u*.6),-.3,.3);r.pitch=Oe((d-i.fwd.y)*5+Math.abs(Math.sin(h))*Math.min(1,Math.abs(l))*.9,-1,1),r.throttle=Oe(.6+(n-i.speed)*.03,.05,1),r.ab=i.speed<n-50,r.brake=i.speed>n+40}};var us=D,ut=new us,Ln=new us,Tl=new us,za=new Lt,Vr=new Lt,H2=new Le,Gu=new us(0,0,-1),wl=[[8010548,5910314,1842204],[7040850,5067324,11549230],[4869976,3356478,12729147],[9075290,6247232,8003359]],E_=[9279395,7568778,2774952],Wu=new ts(.28,.28,3.6,6).rotateX(Math.PI/2),A_=new mt({color:15263976,roughness:.4,metalness:.3}),R_=new ii({color:3950136}),Xu=class{constructor(e){this.max=e,this.n=0;for(let t of["x","y","z","vx","vy","vz","life","dmg"])this[t]=new Float32Array(e);this.team=new Uint8Array(e),this.owner=new Array(e)}add(e,t,n,i,r,a,o,l,c,h){if(this.n>=this.max)return;let u=this.n++;this.x[u]=e,this.y[u]=t,this.z[u]=n,this.vx[u]=i,this.vy[u]=r,this.vz[u]=a,this.life[u]=o,this.dmg[u]=l,this.team[u]=c,this.owner[u]=h}kill(e){let t=--this.n;if(e!==t)for(let n of["x","y","z","vx","vy","vz","life","dmg","team","owner"])this[n][e]=this[n][t];this.owner[t]=null}update(e,t){for(let n=this.n-1;n>=0;n--){let i=this.x[n],r=this.y[n],a=this.z[n],o=this.vx[n]*e,l=this.vy[n]*e,c=this.vz[n]*e;this.vy[n]-=6*e,this.life[n]-=e;let h=this.life[n]<=0;if(!h){let u=o*o+l*l+c*c,d=t.targetsFor[this.team[n]];for(let m=0;m<d.length;m++){let x=d[m],p=x.aim,g=p.x-i,y=p.y-r,b=p.z-a,v=x.radius+70;if(g*g+y*y+b*b>v*v)continue;let C=Oe((g*o+y*l+b*c)/u,0,1),R=i+o*C,w=r+l*C,T=a+c*C,M=R-p.x,_=w-p.y,P=T-p.z;if(M*M+_*_+P*P<x.radius*x.radius){ut.set(R,w,T);let V=this.owner[n];x.damage(this.dmg[n],V,ut),t.fx.spark(ut),V===t.player&&(t.hitMarker=.12,Re.hitMarker()),h=!0;break}}let f=r+l;if(!h&&f<3200){let m=i+o,x=a+c,p=t.world.heightAt(m,x);f<p?(ut.set(m,p,x),t.fx.dust(ut),h=!0):t.world.map.water&&f<0&&(ut.set(m,0,x),t.world.addRipple(m,x,3.5,.35),Math.random()<.4&&t.fx.splash(ut),h=!0)}}h?this.kill(n):(this.x[n]=i+o,this.y[n]=r+l,this.z[n]=a+c)}}},El=class{constructor(e,t,n,i){this.mission=e,this.save=t,this.onEnd=n,this.settings=t.s.settings,this.cheats=t.s.cheats,this.scene=new Cn,this.camera=new Et(62,window.innerWidth/window.innerHeight,2,6e4),this.world=new gl(this.scene,e.map,e.tod,e.seed||7,this.settings.quality,i),i&&this.world.makeEnvironment(i),this.fx=new _l(this.scene,this.settings.quality),this.aircraft=[],this.grounds=[],this.missiles=[],this.bombs=[],this.flares=[],this.smokers=[],this.bullets=new Xu(700),this.targetsFor=[[],[]],this.time=0,this.phaseIdx=-1,this.phase=null,this.phaseTime=0,this.objective="",this.ended=!1,this.finished=!1,this.result=null,this.endTimer=0,this.feed=[],this.radioMsg=null,this.shake=0,this.hitMarker=0,this.flash=0,this.kills=0,this.groundKills=0,this.dmgTaken=0,this.wave=0,this.samCeiling=null,this.aiMinAlt=230,this.playerThreat=1,this.aimCone=.13,this.inCircle=!1,this.boostMode=(this.settings.speed||"boost")==="boost",this.retarget=0,this.zoom=0,this.kick=0,this.sway=new us,this.look={yaw:0,pitch:0,hold:0},this.boost=1,this.boostLock=!1;let r=e.campaign&&this.settings.difficulty||"normal";this.skillMul=r==="easy"?.6:r==="hard"?1.3:1,this.dmgMul=r==="easy"?.6:r==="hard"?1.35:e.mult?e.mult<1?.7:e.mult>1.5?1.3:1:1,this.focus=new us(0,this.world.map.base+1800,0),this.navPoint=null,this.navLabel="",this.warn="",this.timer=null,this.oob=0,this.msSide=1,this.camMode=0,this.allyN=1,this.vars={},this.camQ=new Lt;let a=e.start||{x:0,y:2e3,z:6e3,heading:0};if(this.addPlayer(a),e.setup&&e.setup(this),!e.free){for(let o of qh(e.tier||1))if(!this.aircraft.some(l=>l.jet.id===o&&l.team===1)){let l=wl[(o.length*3+o.charCodeAt(1))%wl.length];Us(jt[o],{colors:l,enemy:!0,pat:l[0]===4869976?"splinter":"camo"})}}this.nextPhase(),Re.engineStart()}addPlayer(e){let t=this.save.currentJet(),n=this.save.jetState(t.id),i=ks.find(o=>o.id===n.trail)||ks[0],r=e.agl?this.world.surfaceAt(e.x,e.z)+e.agl:e.y,a=new Br(this,{isPlayer:!0,team:0,name:"You",jet:t,stats:kr(t,n.up),x:e.x,y:r,z:e.z,heading:e.heading||0,mesh:Us(t,{paint:n.paint,emblem:n.emblem,hi:!0}),slots:$0(t,n.a,n.b),flares:t.flares,trailColor:new fe(i.c),speed:e.speed});return a.arcade=!0,this.player=a,this.aircraft.push(a),this.camQ.copy(a.quat),a}addFighter(e,t,n,i,r,a,o,l={}){let c=jt[t]||jt.sparrow;e===1&&(o=Oe(o*this.skillMul,.03,.98));let h=Math.round(o*3),u=kr(c,{engine:h,airframe:h,armor:h,avionics:h,gun:h}),d=e===1?wl[l.ace?0:(t.length*3+t.charCodeAt(1))%wl.length]:E_,f=c.tier>=4?"ir3":c.tier>=3?"ir2":"ir1",m=[{def:xn[f],count:c.tier>=3?4:2,max:4,cd:0}];l.role==="striker"&&m.push({def:xn.agm,count:4,max:4,cd:0});let x=new Br(this,{team:e,jet:c,stats:u,x:n,y:i,z:r,heading:a,name:l.name||(e===1?c.name:++this.allyN===2?"Echo":"Falcon "+this.allyN),mesh:Us(c,{colors:d,emblem:l.ace?"skull":"none",enemy:e===1,pat:e===1?l.ace||d[0]===4869976?"splinter":"camo":"lowvis",num:String(11+(Math.random()*6|0)*7)}),slots:m,flares:Math.round(3+o*8),role:l.role,protect:l.protect,prefer:l.prefer,hpMul:l.hpMul,trailColor:l.ace?new fe(16732224):new fe(16777215)});return x.ai=new Bs(x,o),x.ace=!!l.ace,this.aircraft.push(x),x}addWing(e,t,n,i,r,a,o,l,c={}){let h=c.jets||qh(n),u=[],d=Math.cos(o),f=Math.sin(o);for(let m=0;m<t;m++){let x=m-(t-1)/2,p=c.gap||(e===1?750:240),g=Math.abs(x)*p*.6+(e===1?Math.random()*500:0),y=i+d*x*p-Math.sin(o)*g,b=a+f*x*p+Math.cos(o)*g,v=this.world.surfaceAt(y,b);u.push(this.addFighter(e,h[Math.random()*h.length|0],y,Math.max(r+(e===1?(Math.random()-.5)*500:m%2*60),v+400),b,o,Oe(l+(Math.random()-.5)*.15,.05,1),c))}return u}addBig(e,t,n,i,r,a,o={}){let l=Uu[e],c=Math.PI/180,h={maxSpeed:290,accel:9,turn:12*c,roll:30*c,hp:o.hp||700,corner:140,stall:60,lockTime:1,lockRange:1,gunDmg:1,gunHeat:1,stealth:1},u=o.colors||(t===1?e==="bomber"?[5523775,4208687,9054754]:[15328476,14077892,11022890]:l.colors),d=new Br(this,{kind:e,team:t,jet:l,stats:h,x:n,y:i,z:r,heading:a,name:o.name||l.name,mesh:pl(e,u,t===1),gun:null,flares:10,radius:e==="bomber"?24:28,speed:o.speed||200,waypoints:o.waypoints,cruise:o.speed||200,essential:o.essential});return d.ai=new Bs(d,.5),this.aircraft.push(d),d}addGround(e,t,n,i,r={}){let a=new Sl(this,e,t,n,i,r);return this.grounds.push(a),a}count(e,t){let n=0;for(let i of this.aircraft)i.alive&&i.team===e&&(!t||i.kind===t)&&n++;return n}countGround(e,t){let n=0;for(let i of this.grounds)i.alive&&i.team===e&&(!t||i.objective)&&n++;return n}distToPlayer(e){return this.camera.position.distanceTo(e)}nearestEnemy(e,t,n,i){let r=null,a=t*t;for(let o of this.aircraft){if(!o.alive||o.team===e.team||i!=null&&o.pos.y<i)continue;let l=o.pos.distanceToSquared(e.pos);l<a&&(a=l,r=o)}return r}leadPoint(e,t,n){let i=t.aim,r=i.distanceTo(e.pos)/zr;for(let a=0;a<2;a++)n.copy(i).addScaledVector(t.vel,r).addScaledVector(e.vel,-r),r=n.distanceTo(e.pos)/zr;return n}pullUp(e=this.player){let t=e.stats,n=e.speed,i=Ea(t,n)*.95,r=.25,a=Math.asin(Oe(e.fwd.y,-1,1)),o=Math.atan2(e.fwd.x,-e.fwd.z),l=e.pos.x,c=e.pos.y,h=e.pos.z;for(let u=0;u<16;u+=r){if(u>.9?a+=i*r:o+=(e.yawRate||0)*r,l+=Math.sin(o)*n*Math.cos(a)*r,h-=Math.cos(o)*n*Math.cos(a)*r,c+=n*Math.sin(a)*r,c<this.world.surfaceAt(l,h)+30)return!0;if(a>.95)return!1}return!1}bombImpact(e){let t=this.player;e.copy(t.pos).addScaledVector(t.up,-2),Ln.copy(t.vel);for(let n=0;n<240;n++){Ln.y-=9.81*.15,e.addScaledVector(Ln,.15);let i=this.world.surfaceAt(e.x,e.z);if(e.y<=i)return e.y=i,!0}return!1}say(e,t=""){this.feed.push({text:e,cls:t,t:5}),this.feed.length>5&&this.feed.shift()}radio(e,t="COMMAND"){this.radioMsg={text:e,who:t,t:5.5}}boom(e,t){this.fx.explosion(e,t);let n=this.distToPlayer(e);Re.explosion(Oe(1-n/5e3,.06,1)),n<400&&(this.shake=Math.max(this.shake,1.2*(1-n/400)))}onPlayerHit(e){this.dmgTaken+=e,this.flash=.35,this.shake=Math.max(this.shake,.7),Re.hit()}onKill(e,t,n){let i=t===this.player;e.team===1?i?(e.isAircraft?this.kills++:this.groundKills++,this.say(`Destroyed ${e.name}`,"good")):t&&t.name?(this.say(`${t.name} destroyed ${e.name}`),t.isAircraft&&t.team===0&&Math.random()<.5&&this.radio(["Splash one!","Bandit down.","Good kill, good kill.","Scratch one."][Math.random()*4|0],t.name.toUpperCase())):n&&this.say(`${e.name} crashed`):e.isPlayer||this.say(`${e.name} was lost`,"bad"),this.mission.onKill&&this.mission.onKill(this,e,t)}onArrive(e){this.mission.onArrive&&this.mission.onArrive(this,e)}spawnMissile(e,t,n){let i={def:t,target:n,team:e.team,owner:e,life:0,pos:e.pos.clone(),dir:new us,speed:0,fxT:0,prev:new us};return e.isAircraft?(this.msSide=-this.msSide,i.dir.copy(e.fwd),i.pos.addScaledVector(e.up,-1.6).addScaledVector(e.right,this.msSide*3.2),i.speed=e.speed+40,t.kind==="rocket"&&(i.dir.x+=(Math.random()-.5)*.012,i.dir.y+=(Math.random()-.5)*.012,i.dir.normalize(),i.speed=e.speed+250)):(i.pos.copy(e.aim),i.pos.y+=6,i.dir.subVectors(n.pos,i.pos).normalize(),i.dir.y+=.7,i.dir.normalize(),i.speed=140),i.mesh=new Ae(Wu,A_),t.kind==="rocket"&&i.mesh.scale.setScalar(.6),this.scene.add(i.mesh),this.missiles.push(i),e===this.player?t.kind==="rocket"?Re.rocket():Re.missile():this.distToPlayer(i.pos)<1500&&Re.rocket(),n===this.player&&this.radio("Missile launch! Break, break!","RWR"),i}spawnBomb(e,t){let n={def:t,owner:e,team:e.team,pos:e.pos.clone().addScaledVector(e.up,-2),vel:e.vel.clone()};n.mesh=new Ae(Wu,R_),n.mesh.scale.set(1.8,1.8,.8),this.scene.add(n.mesh),this.bombs.push(n)}spawnFlare(e){this.msSide=-this.msSide;let t={isFlare:!0,alive:!0,life:3.5,radius:5,pos:e.pos.clone().addScaledVector(e.up,-2),aim:null,vel:e.vel.clone().multiplyScalar(.55).addScaledVector(e.up,-35).addScaledVector(e.right,this.msSide*25)};t.aim=t.pos,this.flares.push(t);for(let n of this.missiles)n.target===e&&n.def.flareRes<1&&Math.random()>n.def.flareRes+(n.owner===this.player?.3:0)&&(n.target=t)}blast(e,t,n,i,r){let a=t.blast||0;if(a){for(let o of this.grounds){if(!o.alive||o.team===i||o===r)continue;let l=o.aim.distanceTo(e)-o.radius;l<a&&o.damage(t.dmg*Oe(1-l/a,.15,1),n)}for(let o of this.aircraft){if(!o.alive||o.team===i||o===r)continue;let l=o.pos.distanceTo(e);l<a&&o.damage(t.dmg*.4*(1-l/a),n,e)}}}detonate(e,t){let n=e.def;this.boom(e.pos,n.blast?1+n.blast/40:.9),t&&t.alive&&t.damage&&(t.damage(n.dmg*(.75+Math.random()*.5),e.owner,e.pos),e.owner===this.player&&(this.hitMarker=.3,Re.hitMarker())),this.blast(e.pos,n,e.owner,e.team,t),e.dead=!0}updateMissiles(e){let t=this.fx;for(let n of this.missiles){let i=n.def;n.life+=e,n.life<(i.burn||1.5)?n.speed=Math.min(i.speed,n.speed+420*e):n.speed-=45*e;let r=n.target;if(r&&!r.alive&&(r=n.target=null),n.prev.copy(n.pos),r){ut.subVectors(r.aim,n.pos);let o=ut.length();ut.addScaledVector(r.vel,o/Math.max(200,n.speed)*.85).normalize();let l=n.dir.angleTo(ut);if(l>1.25&&n.life>1)n.target=r=null;else{let c=i.turn*e*Oe(n.speed/i.speed,.3,1)*(n.life<.35?n.owner===this.player?.7:.15:1);l<=c?n.dir.copy(ut):(Ln.crossVectors(n.dir,ut),Ln.lengthSq()>1e-10&&n.dir.applyAxisAngle(Ln.normalize(),c))}}else i.kind==="rocket"&&(n.dir.y-=.03*e,n.dir.normalize());n.pos.addScaledVector(n.dir,n.speed*e);let a=7;if(r)Y0(n.prev,n.pos,r.aim)<r.radius+a&&(n.pos.copy(Tl),this.detonate(n,r));else if(i.kind==="rocket"){for(let o of this.targetsFor[n.team])if(Y0(n.prev,n.pos,o.aim)<o.radius+2){n.pos.copy(Tl),this.detonate(n,o);break}}if(!n.dead){let o=this.world.surfaceAt(n.pos.x,n.pos.z);n.pos.y<o?(n.pos.y=o+1,this.detonate(n,null)):(n.life>16||n.speed<170&&n.life>(i.burn||1.5))&&(t.flak(n.pos),n.dead=!0)}n.mesh.position.copy(n.pos),n.mesh.quaternion.setFromUnitVectors(Gu,n.dir),n.fxT-=e,n.fxT<=0&&!n.dead&&(n.fxT=.022,ut.copy(n.pos).addScaledVector(n.dir,-2.5),n.life<(i.burn||1.5)&&(t.trail(ut,.92,.92,.92,i.kind==="rocket"?2.5:4,1.5,.55),t.glow(ut,12,1,.75,.4))),n.dead&&this.scene.remove(n.mesh)}this.missiles.some(n=>n.dead)&&(this.missiles=this.missiles.filter(n=>!n.dead))}updateBombs(e){for(let t of this.bombs){t.vel.y-=9.81*e,t.pos.addScaledVector(t.vel,e),t.mesh.position.copy(t.pos),ut.copy(t.vel).normalize(),t.mesh.quaternion.setFromUnitVectors(Gu,ut);let n=null;for(let r of this.grounds)if(r.alive&&r.team!==t.team&&r.aim.distanceTo(t.pos)<r.radius+3){n=r;break}let i=this.world.surfaceAt(t.pos.x,t.pos.z);(n||t.pos.y<=i)&&(t.pos.y<i&&(t.pos.y=i+1),this.boom(t.pos,2.4),this.world.addRipple(t.pos.x,t.pos.z,22,1.1),n&&(n.damage(t.def.dmg,t.owner),t.owner===this.player&&(this.hitMarker=.3,Re.hitMarker())),this.blast(t.pos,t.def,t.owner,t.team,n),t.dead=!0,this.scene.remove(t.mesh))}this.bombs.some(t=>t.dead)&&(this.bombs=this.bombs.filter(t=>!t.dead))}updateFlares(e){for(let t of this.flares)t.life-=e,t.vel.y-=22*e,t.vel.multiplyScalar(1-.9*e),t.pos.addScaledVector(t.vel,e),this.fx.glow(t.pos,34,1,.92,.7),Math.random()<.5&&this.fx.trail(t.pos,.95,.95,.95,2.5,1.2,.4),t.life<=0&&(t.alive=!1);this.flares.some(t=>!t.alive)&&(this.flares=this.flares.filter(t=>t.alive))}candidates(){let e=this.player,t=e.curSlot(),n=t?t.def.kind:null,i=this.targetsFor[0];if(n==="agm"||n==="bomb"||n==="rocket"){let r=i.filter(a=>!a.isAircraft);r.length&&(i=r)}else{let r=i.filter(a=>a.isAircraft);r.length&&(i=r)}return i.map(r=>{ut.subVectors(r.aim,e.pos);let a=ut.length();return{t:r,s:e.fwd.angleTo(ut)*2500+a}}).sort((r,a)=>r.s-a.s).map(r=>r.t)}autoTarget(e){let t=this.player;if(!e&&t.target&&t.target.alive)return;let n=this.candidates();n[0]!==t.target&&(t.lockT=0),t.target=n[0]||null}cycleTarget(){let e=this.player,t=this.candidates();if(!t.length){e.target=null;return}let n=t.indexOf(e.target);e.target=t[(n+1)%t.length],e.lockT=0}applyInput(e,t){let n=this.player;if(!n.alive||this.ended&&!this.result.win)return;let i=n.input;if(i.pitch=e.pitch,i.roll=e.roll,i.yaw=e.yaw,this.retarget-=t,this.retarget<=0){this.retarget=.5;let a=this.candidates()[0],o=n.target;if(a&&a!==o&&o&&o.alive){let l=n.fwd.angleTo(ut.subVectors(o.aim,n.pos)),c=n.fwd.angleTo(ut.subVectors(a.aim,n.pos));l>.6&&c<.35&&(n.target=a,n.lockT=0)}}if(i.throttle=e.throttle,i.ab=e.ab,i.brake=e.brake,i.gun=e.gun,this.boostMode){this.boost<=.01?this.boostLock=!0:this.boost>.25&&(this.boostLock=!1);let a=e.boost&&!this.boostLock&&!e.brake;this.boost=Oe(this.boost+(a?-t/n.stats.fuel:t/12),0,1),this.cheats.ammo&&(this.boost=1),i.throttle=.72,i.ab=a}e.nextWeapon&&n.slots.length&&(n.slot=(n.slot+1)%n.slots.length,n.lockT=0,this.autoTarget(!0),Re.click()),e.nextTarget&&(this.cycleTarget(),Re.click()),this.autoTarget();let r=n.curSlot();r&&(r.def.kind==="rocket"?e.fireHeld:e.firePressed)&&!n.fireSlot()&&e.firePressed&&Re.deny(),e.flare&&n.dropFlare()&&Re.flare(),e.cam&&(this.camMode=(this.camMode+1)%2)}nextPhase(){this.phaseIdx++;let e=this.mission.phases[this.phaseIdx];if(!e)return this.end(!0);this.phase=e,this.phaseTime=0,e.start&&e.start(this),this.objective=typeof e.obj=="function"?e.obj(this):e.obj,this.objFlash=3}end(e,t){if(this.ended)return;this.ended=!0;let n=this.player,i=Oe(n.hp/n.maxHp,0,1);this.result={win:e,reason:t||"",time:this.time,kills:this.kills,ground:this.groundKills,hp:i,wave:this.wave,stars:e?i>.6?3:i>.3?2:1:0},this.endTimer=e?3.2:3.6,this.navPoint=null,this.warn="",e?this.radio("Mission accomplished. Outstanding flying \u2014 return to base."):n.alive&&this.radio("Mission failed. "+(t||""))}updateMission(e){if(this.ended){this.endTimer-=e,this.endTimer<=0&&!this.finished&&(this.finished=!0,this.onEnd(this.result));return}this.phaseTime+=e;let t=this.player;if(!t.alive)return this.end(!1,t.crashed?"You crashed.":"You were shot down.");for(let i of this.aircraft)if(i.essential&&!i.alive)return this.end(!1,`${i.name} was destroyed.`);for(let i of this.grounds)if(i.essential&&!i.alive)return this.end(!1,`${i.name} was destroyed.`);if(this.world.outOfBounds(t.pos,0)){if(this.oob+=e,this.warn=`LEAVING COMBAT ZONE \u2014 TURN BACK ${Math.ceil(12-this.oob)}`,this.oob>12)return this.end(!1,"You left the combat zone.")}else this.oob>0&&(this.warn=""),this.oob=0;let n=this.phase.check?this.phase.check(this,e):null;typeof this.phase.obj=="function"&&(this.objective=this.phase.obj(this)),n===!0?this.nextPhase():typeof n=="string"&&this.end(!1,n)}update(e,t){this.time+=e,this.applyInput(t,e);for(let a of this.aircraft)a.incoming=0,a.threat=null;for(let a of this.missiles){let o=a.target;o&&o.isAircraft&&(o.incoming++,(!o.threat||a.pos.distanceToSquared(o.pos)<o.threat.pos.distanceToSquared(o.pos))&&(o.threat=a))}let n=this.targetsFor[0],i=this.targetsFor[1];n.length=0,i.length=0;for(let a of this.aircraft)a.alive&&(a.team===1?n:i).push(a);for(let a of this.grounds)a.alive&&(a.team===1?n:i).push(a);for(let a of this.aircraft)a.alive&&a.ai&&a.ai.update(e,this),a.update(e);for(let a of this.grounds)a.update(e);this.bullets.update(e,this),this.updateMissiles(e),this.updateBombs(e),this.updateFlares(e);for(let a of this.smokers)a.t-=e,a.e=(a.e||0)-e,a.e<=0&&(a.e=.14,this.fx.smoke.emit(a.pos.x,a.pos.y,a.pos.z,(Math.random()-.5)*6,14+Math.random()*8,(Math.random()-.5)*6,5,a.size,a.size*4,.1,.1,.1,.6,.2));this.smokers.length&&this.smokers[0].t<=0&&this.smokers.shift(),this.aircraft.some(a=>a.removed&&!a.isPlayer)&&(this.aircraft=this.aircraft.filter(a=>!a.removed||a.isPlayer)),this.fx.update(e),this.updateMission(e),this.updateCamera(e,t),this.world.update(this.camera.position,e,this.player),this.fx.drawBullets(this.bullets),this.fx.ribbons.draw(this.camera.position,e);for(let a of this.feed)a.t-=e;this.feed.length&&this.feed[0].t<=0&&this.feed.shift(),this.radioMsg&&(this.radioMsg.t-=e)<=0&&(this.radioMsg=null),this.shake=Math.max(0,this.shake-e*2.5),this.hitMarker=Math.max(0,this.hitMarker-e),this.flash=Math.max(0,this.flash-e),this.objFlash>0&&(this.objFlash-=e);let r=this.player;r.alive?Re.engineSet(r.throttle,r.ab,r.speed/r.stats.maxSpeed):Re.engineSet(0,!1,0)}updateCamera(e,t){let n=this.player,i=this.camera,r=this.look;if(n.alive&&(this.camMode===1?this.camQ.copy(n.quat):(Vr.copy(n.path).multiply(za.setFromAxisAngle(ut.set(0,0,1),-Math.sin(n.bank)*.16)),this.camQ.slerp(Vr,1-Math.exp(-e*4.6)))),t&&n.alive){if(t.looking)r.yaw+=t.lookX,r.pitch+=t.lookY,r.hold=.3;else if(t.padLook){let u=Math.min(1,e*7);r.yaw+=(t.padLook[0]-r.yaw)*u,r.pitch+=(t.padLook[1]-r.pitch)*u,r.hold=0}else if((r.hold-=e)<=0){let u=Math.exp(-e*5.5);r.yaw*=u,r.pitch*=u}r.yaw=Oe(r.yaw,-Math.PI,Math.PI),r.pitch=Oe(r.pitch,-1.25,1.25)}let a=Math.abs(r.yaw)+Math.abs(r.pitch)>.002;if(Vr.copy(this.camQ),a&&Vr.multiply(za.setFromAxisAngle(ut.set(0,1,0),-r.yaw)).multiply(za.setFromAxisAngle(ut.set(1,0,0),r.pitch)),this.camMode===1&&n.alive)i.position.copy(n.pos).addScaledVector(n.up,1.3).addScaledVector(n.fwd,-n.half*.45+2),n.mesh.visible=!1;else{n.mesh.visible=!n.removed;let u=n.half/7,d=this.zoom;this.kick+=((n.ab?1:0)-this.kick)*Math.min(1,e*(n.ab?2.6:1.6)),this.sway.lerp(ut.set(n.cr*2.1,n.cp*.9,0).multiplyScalar(n.alive?1-.75*d:0),1-Math.exp(-e*3));let f=a?Math.max(0,1-Math.abs(r.yaw)-Math.abs(r.pitch)):1;ut.set(-this.sway.x*u*f,(3.7+1.8*d-this.sway.y*f)*u,(17.5-2*d)*u+this.kick*5.5).applyQuaternion(Vr),i.position.copy(n.pos).add(ut)}i.quaternion.copy(Vr),this.shake>0&&(i.position.x+=(Math.random()-.5)*this.shake,i.position.y+=(Math.random()-.5)*this.shake,za.setFromAxisAngle(Gu,(Math.random()-.5)*.01*this.shake),i.quaternion.multiply(za));let o=this.world.surfaceAt(i.position.x,i.position.z)+2.5;i.position.y<o&&(i.position.y=o);let l=0,c=n.target;n.alive&&n.input.gun?l=1:n.alive&&c&&c.alive&&c.isAircraft&&Ln.subVectors(c.aim,n.pos).length()<1700&&n.fwd.angleTo(Ln)<.5&&(l=.35),this.zoom+=(l-this.zoom)*Math.min(1,e*(l>this.zoom?5:2.5));let h=(62+13*Oe((n.speed-180)/320,0,1)+11*this.kick*(1-this.zoom))*(1-.36*this.zoom);Math.abs(h-i.fov)>.05&&(i.fov+=(h-i.fov)*Math.min(1,e*5),i.updateProjectionMatrix(),this.fx.setViewport(window.innerHeight,i.fov))}resize(e,t){this.camera.aspect=e/t,this.camera.updateProjectionMatrix(),this.fx.setViewport(t,this.camera.fov)}dispose(){Re.engineStop(),this.scene.traverse(e=>{e.geometry&&e.geometry!==Wu&&e.geometry.dispose()}),this.world.dispose(),this.fx.dispose()}};function Y0(s,e,t){Ln.subVectors(e,s);let n=Ln.lengthSq(),i=n>0?Oe(ut.subVectors(t,s).dot(Ln)/n,0,1):0;return Tl.copy(s).addScaledVector(Ln,i),Tl.distanceTo(t)}var Ha=new D,Gr=new D,ds=(s,e,t)=>s<e?e:s>t?t:s,Ot="#ff5a4a",$u="#7dffb0",qu="#6fc3ff",Jt="#ffd24a",zs="#9dffc8",Al=class{constructor(e){this.cv=e,this.ctx=e.getContext("2d"),this.W=1,this.H=1,this.dpr=1,this.t=0}resize(e,t){this.dpr=Math.min(window.devicePixelRatio||1,1.5),this.W=e,this.H=t,this.cv.width=Math.round(e*this.dpr),this.cv.height=Math.round(t*this.dpr)}clear(){this.ctx.setTransform(1,0,0,1,0,0),this.ctx.clearRect(0,0,this.cv.width,this.cv.height)}proj(e,t){Ha.copy(t).applyMatrix4(e.matrixWorldInverse);let n=Ha.z>-.5;Ha.applyMatrix4(e.projectionMatrix);let i=Ha.x,r=Ha.y;return n&&(i=-i,r=-r),{x:(i*.5+.5)*this.W,y:(-r*.5+.5)*this.H,behind:n,on:!n&&Math.abs(i)<1&&Math.abs(r)<1}}draw(e,t,n){let i=this.ctx,r=this.W,a=this.H;this.t+=t,i.setTransform(this.dpr,0,0,this.dpr,0,0),i.clearRect(0,0,r,a);let o=ds(Math.min(r/1100,a/620),.62,1.5),l=e.player,c=e.camera;c.updateMatrixWorld();let h=a/2/Math.tan(c.fov*Math.PI/360),u=(v,C)=>{i.font=`${C?"700 ":"500 "}${Math.round(v*o)}px "Segoe UI", Roboto, Arial, sans-serif`},d=Math.floor(this.t*5)%2===0;i.lineJoin="round",i.textBaseline="middle";let f=l.hp/l.maxHp;if(((v,C)=>{if(C<=.01)return;let R=i.createRadialGradient(r/2,a/2,Math.min(r,a)*.28,r/2,a/2,Math.max(r,a)*.72);R.addColorStop(0,`rgba(${v},0)`),R.addColorStop(1,`rgba(${v},${C})`),i.fillStyle=R,i.fillRect(0,0,r,a)})("255,40,20",Math.max(e.flash*1.6,f<.3&&l.alive?.22+.1*Math.sin(this.t*6):0)),l.alive&&!e.finished){let v=l.curSlot(),C=v?v.def.kind:null,R=C==="ir"||C==="radar"||C==="agm",w=l.target&&l.target.alive?l.target:null;i.lineWidth=1.6*o;for(let H of[e.aircraft,e.grounds])for(let U of H){if(!U.alive||U===l)continue;let ie=U.aim.distanceTo(l.pos),I=this.proj(c,U.aim),N=U.team===1,B=U===w;if(!I.on||!N&&!U.isAircraft)continue;let Y=ds(U.radius*1.5*h/ie,13*o,70*o);if(N)if(i.strokeStyle=B?Ot:U.objective?Jt:"rgba(255,90,74,0.75)",i.lineWidth=(B?2.4:1.5)*o,U.isAircraft?this.bracket(i,I.x,I.y,Y):(i.strokeRect(I.x-Y,I.y-Y,Y*2,Y*2),U.objective&&(i.beginPath(),i.moveTo(I.x-Y,I.y-Y),i.lineTo(I.x+Y,I.y+Y),i.moveTo(I.x+Y,I.y-Y),i.lineTo(I.x-Y,I.y+Y),i.globalAlpha=.5,i.stroke(),i.globalAlpha=1)),u(11),i.fillStyle=i.strokeStyle,i.textAlign="center",B){u(12,!0),i.fillText(`${U.name}${U.ace?" \u2605":""}`,I.x,I.y-Y-20*o),i.fillText(`${(ie/1e3).toFixed(1)} km`,I.x,I.y+Y+11*o);let j=54*o;i.fillStyle="rgba(0,0,0,0.5)",i.fillRect(I.x-j/2,I.y-Y-11*o,j,4*o),i.fillStyle=Ot,i.fillRect(I.x-j/2,I.y-Y-11*o,j*ds(U.hp/U.maxHp,0,1),4*o)}else ie<9e3&&i.fillText(`${(ie/1e3).toFixed(1)}`,I.x,I.y+Y+9*o);else{i.strokeStyle=U.kind!=="fighter"?"#8fe8ff":qu,i.lineWidth=1.5*o;let j=Math.max(6*o,Y*.6);i.beginPath(),i.moveTo(I.x-j,I.y+j*.7),i.lineTo(I.x,I.y-j),i.lineTo(I.x+j,I.y+j*.7),i.stroke(),(U.kind!=="fighter"||ie<1500)&&(u(11,U.kind!=="fighter"),i.fillStyle=i.strokeStyle,i.textAlign="center",i.fillText(U.kind!=="fighter"?`${U.name}  ${Math.round(U.hp/U.maxHp*100)}%`:U.name,I.x,I.y-j-9*o))}}for(let H of e.grounds){if(!H.alive||H.team!==0||!H.essential)continue;let U=this.proj(c,H.aim);U.on&&(i.strokeStyle="#8fe8ff",i.lineWidth=2*o,i.strokeRect(U.x-12*o,U.y-12*o,24*o,24*o),u(11,!0),i.fillStyle="#8fe8ff",i.textAlign="center",i.fillText(`${H.name} ${Math.round(H.hp/H.maxHp*100)}%`,U.x,U.y-22*o))}for(let H of e.missiles){if(H.target!==l)continue;let U=this.proj(c,H.pos);U.on&&d?(i.strokeStyle=Jt,i.lineWidth=2*o,i.beginPath(),i.moveTo(U.x,U.y-9*o),i.lineTo(U.x+8*o,U.y+7*o),i.lineTo(U.x-8*o,U.y+7*o),i.closePath(),i.stroke()):U.on||this.edgeArrow(i,U,Jt,o,"MSL")}if(e.navPoint){let H=this.proj(c,e.navPoint),U=Math.hypot(e.navPoint.x-l.pos.x,e.navPoint.y-l.pos.y,e.navPoint.z-l.pos.z);if(H.on){i.strokeStyle=Jt,i.lineWidth=2*o;let ie=13*o;i.beginPath(),i.moveTo(H.x,H.y-ie),i.lineTo(H.x+ie,H.y),i.lineTo(H.x,H.y+ie),i.lineTo(H.x-ie,H.y),i.closePath(),i.stroke(),u(11,!0),i.fillStyle=Jt,i.textAlign="center",i.fillText(`${e.navLabel||"NAV"} ${(U/1e3).toFixed(1)} km`,H.x,H.y-ie-9*o)}else this.edgeArrow(i,H,Jt,o,e.navLabel||"NAV")}Gr.copy(l.pos).addScaledVector(l.fwd,1200);let T=this.proj(c,Gr);if(e.zoom>.05&&!T.behind){let H=T,U=Math.tan(e.aimCone)*h,ie=l.input.gun&&e.inCircle;i.globalAlpha=Math.min(1,e.zoom*1.4),i.strokeStyle=ie?Ot:zs,i.lineWidth=(ie?3:2)*o,i.beginPath(),i.arc(H.x,H.y,U,0,Math.PI*2),i.stroke(),i.beginPath();for(let I=0;I<4;I++){let N=I*Math.PI/2;i.moveTo(H.x+Math.cos(N)*U,H.y+Math.sin(N)*U),i.lineTo(H.x+Math.cos(N)*(U+12*o),H.y+Math.sin(N)*(U+12*o))}i.stroke(),i.globalAlpha=1,l.input.gun||(e.inCircle=!1)}if(!T.behind){i.strokeStyle=e.hitMarker>0?"#ffffff":zs,i.lineWidth=1.8*o;let H=9*o;if(i.beginPath(),i.arc(T.x,T.y,H,0,Math.PI*2),i.moveTo(T.x-H*2.4,T.y),i.lineTo(T.x-H,T.y),i.moveTo(T.x+H,T.y),i.lineTo(T.x+H*2.4,T.y),i.moveTo(T.x,T.y-H),i.lineTo(T.x,T.y-H*2),i.stroke(),i.fillStyle=i.strokeStyle,i.fillRect(T.x-1,T.y-1,2,2),e.hitMarker>0){i.strokeStyle=Ot,i.lineWidth=2.5*o;let U=15*o,ie=7*o;i.beginPath();for(let[I,N]of[[1,1],[1,-1],[-1,1],[-1,-1]])i.moveTo(T.x+I*ie,T.y+N*ie),i.lineTo(T.x+I*U,T.y+N*U);i.stroke()}}if(w){let H=w.aim.distanceTo(l.pos),U=this.proj(c,w.aim);if(U.on||this.edgeArrow(i,U,Ot,o,`${(H/1e3).toFixed(1)}`),w.isAircraft&&H<1500){e.leadPoint(l,w,Gr);let ie=this.proj(c,Gr);ie.behind||(i.strokeStyle=Jt,i.lineWidth=2*o,i.beginPath(),i.arc(ie.x,ie.y,8*o,0,Math.PI*2),i.stroke(),U.on&&(i.globalAlpha=.45,i.beginPath(),i.moveTo(U.x,U.y),i.lineTo(ie.x,ie.y),i.stroke(),i.globalAlpha=1))}if(R&&v.count>0&&C==="agm"==!w.isAircraft){let ie=Math.min(Math.tan(v.def.cone)*h,a*.46);if(i.strokeStyle="rgba(157,255,200,0.28)",i.lineWidth=1.2*o,i.setLineDash([6*o,8*o]),T.behind||(i.beginPath(),i.arc(T.x,T.y,ie,0,Math.PI*2),i.stroke()),i.setLineDash([]),U.on&&l.lockT>0){let I=26*o+(1-l.lockT)*30*o;i.strokeStyle=l.locked?Ot:Jt,i.lineWidth=(l.locked?3:2)*o,i.beginPath(),l.locked?(i.moveTo(U.x,U.y-I),i.lineTo(U.x+I,U.y),i.lineTo(U.x,U.y+I),i.lineTo(U.x-I,U.y),i.closePath()):i.arc(U.x,U.y,I,-Math.PI/2,-Math.PI/2+l.lockT*Math.PI*2),i.stroke(),l.locked?(u(13,!0),i.fillStyle=Ot,i.textAlign="center",d&&i.fillText("LOCK \u2014 FIRE",U.x,U.y+I+26*o),Re.lockTone()):Re.lockBeep()}}}if(C==="bomb"&&v.count>0&&e.bombImpact(Gr)){let H=this.proj(c,Gr);if(H.on){i.strokeStyle=Jt,i.lineWidth=2*o;let U=14*o;i.beginPath(),i.arc(H.x,H.y,U,0,Math.PI*2),i.moveTo(H.x-U*1.6,H.y),i.lineTo(H.x+U*1.6,H.y),i.moveTo(H.x,H.y-U*1.6),i.lineTo(H.x,H.y+U*1.6),i.stroke(),u(10,!0),i.fillStyle=Jt,i.textAlign="center",i.fillText("IMPACT",H.x,H.y+U+14*o)}}let M=l.pos.y-e.world.surfaceAt(l.pos.x,l.pos.z),_=(H,U,ie,I,N,B,Y)=>{i.fillStyle="rgba(6,14,20,0.45)",i.strokeStyle="rgba(157,255,200,0.55)",i.lineWidth=1.2*o;let j=108*o,ee=64*o,ne=a*.44,se=B<0?H-j:H;i.fillRect(se,ne-ee/2,j,ee),i.strokeRect(se,ne-ee/2,j,ee),i.textAlign="center",i.fillStyle="rgba(157,255,200,0.75)",u(10),i.fillText(U,se+j/2,ne-ee/2+9*o),i.fillStyle=zs,u(21,!0),i.fillText(ie,se+j/2,ne-7*o),u(12,!0),i.fillText(I,se+j/2,ne+11*o),u(10,!!Y),i.fillStyle=Y||"rgba(157,255,200,0.75)",i.fillText(N,se+j/2,ne+ee/2-8*o)},P=Math.min(r*.27,330*o);this.gs=(this.gs||1)+(ds(l.gload,-3,l.stats.gmax)-(this.gs||1))*Math.min(1,t*6);let V=l.ab?["AFTERBURNER","#ffb229"]:l.input.brake?["BRAKING"]:l.superCruising?["SUPERCRUISE","#8fe8ff"]:[e.boostMode?"CRUISE":`THROTTLE ${Math.round(l.throttle*100)}%`];_(r/2-P,"SPEED km/h",Math.round(l.speed*3.6),`M ${l.mach.toFixed(2)}   ${this.gs.toFixed(1)} G`,V[0],-1,V[1]),_(r/2+P,"ALTITUDE m",Math.round(l.pos.y),`${Math.round(M)} m`,"ABOVE GROUND",1);let z=(Math.atan2(l.fwd.x,-l.fwd.z)*180/Math.PI+360)%360;u(12,!0),i.fillStyle=zs,i.textAlign="center",i.fillText(`HDG ${String(Math.round(z)%360).padStart(3,"0")}\xB0`,r-86*o,184*o);let L=[];l.incoming>0&&(L.push(["MISSILE \u2014 FLARES!",Ot]),Re.warning()),M<2600&&e.pullUp()&&L.push(["PULL UP",Ot]),e.warn&&L.push([e.warn,Jt]),l.gun.over&&L.push(["GUN OVERHEAT",Jt]),u(17,!0),i.textAlign="center",L.forEach(([H,U],ie)=>{if(!d&&U===Ot)return;let I=a*.24+ie*26*o,N=i.measureText(H).width+26*o;i.fillStyle="rgba(0,0,0,0.5)",i.fillRect(r/2-N/2,I-12*o,N,24*o),i.fillStyle=U,i.fillText(H,r/2,I)});let $=Math.min(380*o,r*(n?.3:.4)),E=(n?r*.42:r/2)-$/2,q=a-74*o;i.fillStyle="rgba(6,14,20,0.55)",i.fillRect(E-10*o,q-10*o,$+20*o,78*o),i.fillStyle="rgba(255,255,255,0.12)",i.fillRect(E,q,$,9*o),i.fillStyle=f>.5?$u:f>.25?Jt:Ot,i.fillRect(E,q,$*ds(f,0,1),9*o),u(10,!0),i.textAlign="left",f<.25&&d&&(i.fillStyle=Ot,i.fillText("CRITICAL DAMAGE",E,q+20*o)),i.textAlign="right",i.fillStyle="#cfe",i.fillText(`HULL ${Math.max(0,Math.round(f*100))}%`,E+$,q+20*o);let F=q+36*o;i.textAlign="left",u(12,!0),i.fillStyle=l.gun.over?Ot:"#e8fff2",i.fillText(l.gun.over?"GUN HOT":"GUN \u221E",E,F),i.fillStyle="rgba(255,255,255,0.12)",i.fillRect(E,F+10*o,$*.28,5*o),i.fillStyle=l.gun.over?Ot:l.gun.heat>.7?Jt:"#e8fff2",i.fillRect(E,F+10*o,$*.28*l.gun.heat,5*o);let Z=E+$*.34;if(l.slots.forEach((H,U)=>{let ie=U===l.slot,I=`${H.def.short} \xD7${e.cheats.ammo?"\u221E":H.count}`;u(ie?14:12,!0);let N=i.measureText(I).width+14*o;ie&&(i.fillStyle="rgba(157,255,200,0.16)",i.fillRect(Z,F-11*o,N,30*o),i.strokeStyle=zs,i.lineWidth=1.2*o,i.strokeRect(Z,F-11*o,N,30*o)),i.fillStyle=H.count>0?ie?zs:"rgba(220,240,230,0.6)":"rgba(255,90,74,0.8)",i.textAlign="left",i.fillText(I,Z+7*o,F+4*o),Z+=N+8*o}),u(12,!0),i.textAlign="right",i.fillStyle=l.flares>0?"#e8fff2":Ot,i.fillText(`FLR ${e.cheats.ammo?"\u221E":l.flares}`,E+$,F+4*o),e.boostMode){let H=E,U=q-22*o;u(10,!0),i.textAlign="left",i.fillStyle=e.boostLock?Ot:"#ffb229",i.fillText(e.boostLock?"AFTERBURNER RECHARGING":"AFTERBURNER",H,U-7*o),i.fillStyle="rgba(255,255,255,0.14)",i.fillRect(H,U,$,6*o),i.fillStyle=e.boostLock?Ot:"#ffb229",i.fillRect(H,U,$*e.boost,6*o)}n&&e.time>1.5&&e.time<8&&e.save.s.stats.sorties<=4&&!e.look.yaw&&(i.globalAlpha=ds(Math.min(e.time-1.5,8-e.time),0,1)*.85,u(13,!0),i.textAlign="center",i.fillStyle="#e8fff2",i.fillText("\u25C0  SWIPE HERE TO LOOK AROUND  \u25B6",r*.78,a*.56),i.globalAlpha=1),this.radar(i,e,r-86*o-0,96*o,68*o,o,w)}let x=14*o,p=14*o,g=Math.min(r*.4,430*o);u(13,!0);let y=this.wrap(i,e.objective||"",g-20*o);i.fillStyle=e.objFlash>0&&d?"rgba(255,210,74,0.3)":"rgba(6,14,20,0.55)",i.fillRect(x,p,g,(y.length*17+24)*o),i.fillStyle=Jt,i.fillRect(x,p,3*o,(y.length*17+24)*o),i.textAlign="left",u(9,!0),i.fillStyle="rgba(255,210,74,0.9)",i.fillText("OBJECTIVE",x+11*o,p+10*o),u(13,!0),i.fillStyle="#f2f6f8",y.forEach((v,C)=>i.fillText(v,x+11*o,p+(27+C*17)*o));let b=p+(y.length*17+38)*o;u(12);for(let v of e.feed)i.globalAlpha=ds(v.t,0,1),i.fillStyle=v.cls==="good"?$u:v.cls==="bad"?Ot:"#d8e2e8",i.fillText(v.text,x+4*o,b),b+=17*o;if(i.globalAlpha=1,e.radioMsg){u(13,!0);let v=e.radioMsg.text,C=e.radioMsg.who+":",R=this.wrap(i,v,Math.min(r*.5,520*o)),w=Math.max(...R.map(M=>i.measureText(M).width))+30*o,T=a*.13;i.globalAlpha=ds(e.radioMsg.t,0,1),i.fillStyle="rgba(6,14,20,0.6)",i.fillRect(r/2-w/2,T-22*o,w,(R.length*17+26)*o),i.textAlign="center",u(9,!0),i.fillStyle=qu,i.fillText(C,r/2,T-12*o),u(13,!0),i.fillStyle="#f2f6f8",R.forEach((M,_)=>i.fillText(M,r/2,T+(5+_*17)*o)),i.globalAlpha=1}if(e.ended){let v=e.result.win;i.fillStyle="rgba(0,0,0,0.35)",i.fillRect(0,a*.36,r,a*.2),i.textAlign="center",u(40,!0),i.fillStyle=v?$u:Ot,i.fillText(e.mission.survival?"SHOT DOWN":v?"MISSION ACCOMPLISHED":"MISSION FAILED",r/2,a*.44),u(15),i.fillStyle="#e8eef2",i.fillText(e.mission.survival?`You reached wave ${e.wave}`:e.result.reason||"",r/2,a*.51)}}bracket(e,t,n,i){let r=i*.45;e.beginPath();for(let[a,o]of[[1,1],[1,-1],[-1,1],[-1,-1]])e.moveTo(t+a*i,n+o*(i-r)),e.lineTo(t+a*i,n+o*i),e.lineTo(t+a*(i-r),n+o*i);e.stroke()}edgeArrow(e,t,n,i,r){let a=this.W,o=this.H,l=a/2,c=o/2,h=t.x-l,u=t.y-c,d=Math.hypot(h,u)||1;h/=d,u/=d;let f=a/2-60*i,m=o/2-60*i,x=Math.min(f/Math.abs(h||1e-6),m/Math.abs(u||1e-6)),p=l+h*x,g=c+u*x,y=Math.atan2(u,h);e.save(),e.translate(p,g),e.rotate(y),e.fillStyle=n,e.beginPath(),e.moveTo(16*i,0),e.lineTo(-8*i,-10*i),e.lineTo(-3*i,0),e.lineTo(-8*i,10*i),e.closePath(),e.fill(),e.restore(),r&&(e.font=`700 ${Math.round(11*i)}px "Segoe UI", Roboto, Arial, sans-serif`,e.textAlign="center",e.fillStyle=n,e.fillText(r,p-h*26*i,g-u*26*i))}radar(e,t,n,i,r,a,o){let l=t.player,c=7e3;e.fillStyle="rgba(6,20,16,0.6)",e.strokeStyle="rgba(157,255,200,0.6)",e.lineWidth=1.3*a,e.beginPath(),e.arc(n,i,r,0,Math.PI*2),e.fill(),e.stroke(),e.strokeStyle="rgba(157,255,200,0.2)",e.beginPath(),e.arc(n,i,r/2,0,Math.PI*2),e.moveTo(n-r,i),e.lineTo(n+r,i),e.moveTo(n,i-r),e.lineTo(n,i+r),e.stroke();let h=Math.atan2(l.fwd.x,-l.fwd.z),u=Math.cos(h),d=Math.sin(h),f=(p,g,y,b)=>{let v=p.x-l.pos.x,C=p.z-l.pos.z,R=v*u+C*d,w=-v*d+C*u,T=Math.hypot(R,w)/c;T>1&&(R/=T,w/=T,T=1);let M=n+R/c*r,_=i+w/c*r;e.fillStyle=g;let P=(b?3.4:2.4)*a;return y?e.fillRect(M-P,_-P,P*2,P*2):(e.beginPath(),e.arc(M,_,P,0,Math.PI*2),e.fill()),[M,_]};for(let p of t.grounds)p.alive&&f(p.pos,p.team===1?p.objective?Jt:"rgba(255,90,74,0.8)":"#8fe8ff",!0);for(let p of t.aircraft){if(!p.alive||p===l)continue;let[g,y]=f(p.pos,p.team===1?Ot:qu,!1,p.kind!=="fighter");p===o&&(e.strokeStyle="#fff",e.lineWidth=1.2*a,e.beginPath(),e.arc(g,y,5.5*a,0,Math.PI*2),e.stroke())}for(let p of t.missiles)p.target===l&&f(p.pos,"#fff",!1);t.navPoint&&f(t.navPoint,Jt,!0,!0),e.fillStyle=zs,e.beginPath(),e.moveTo(n,i-6*a),e.lineTo(n+4.5*a,i+5*a),e.lineTo(n-4.5*a,i+5*a),e.closePath(),e.fill();let m=n+Math.sin(-h)*(r+8*a),x=i-Math.cos(-h)*(r+8*a);e.font=`700 ${Math.round(10*a)}px Arial`,e.textAlign="center",e.fillStyle="rgba(157,255,200,0.8)",e.fillText("N",m,x)}wrap(e,t,n){let i=String(t).split(" "),r=[],a="";for(let o of i){let l=a?a+" "+o:o;e.measureText(l).width>n&&a?(r.push(a),a=o):a=l}return a&&r.push(a),r.length?r:[""]}};var Hs=(s,e,t)=>s<e?e:s>t?t:s,Rl=s=>Math.sign(s)*Math.pow(Math.abs(s),1.15),Cl=class{constructor(){this.keys={},this.edge={},this.throttle=.8,this.ab=!1,this.stick={x:0,y:0,id:null,ox:0,oy:0},this.mouse={x:0,y:0,l:!1,r:!1,rEdge:!1},this.held={},this.tap={},this.thrId=null,this.look={id:null,x:0,y:0,dx:0,dy:0,mid:!1},this.isTouch="ontouchstart"in window||navigator.maxTouchPoints>0,this.active=!1,window.addEventListener("keydown",e=>{e.target&&e.target.tagName==="INPUT"||(this.active&&["Tab","Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(e.code)&&e.preventDefault(),this.keys[e.code]||(this.edge[e.code]=!0),this.keys[e.code]=!0)}),window.addEventListener("keyup",e=>{this.keys[e.code]=!1}),window.addEventListener("blur",()=>{this.keys={},this.held={},this.mouse.l=this.mouse.r=this.look.mid=!1})}bind(e,t){e.addEventListener("pointermove",x=>{x.pointerType==="mouse"&&((this.look.mid||this.keys.KeyV)&&this.swing(x.clientX-this.look.x,x.clientY-this.look.y),this.look.x=x.clientX,this.look.y=x.clientY,!this.look.mid&&!this.keys.KeyV&&(this.mouse.x=x.clientX,this.mouse.y=x.clientY))}),e.addEventListener("pointerdown",x=>{x.pointerType==="mouse"&&(x.button===0&&(this.mouse.l=!0),x.button===1&&(this.look.mid=!0,x.preventDefault()),x.button===2&&(this.mouse.r=!0,this.mouse.rEdge=!0))}),window.addEventListener("pointerup",x=>{x.pointerType==="mouse"&&(x.button===0&&(this.mouse.l=!1),x.button===1&&(this.look.mid=!1),x.button===2&&(this.mouse.r=!1))}),window.addEventListener("contextmenu",x=>x.preventDefault());let n=t.querySelector("#stickZone"),i=t.querySelector("#stickBase"),r=t.querySelector("#stickKnob"),a=()=>Math.max(46,Math.min(window.innerHeight*.17,90)),o=()=>{let x=a();i.style.width=i.style.height=x*2+"px",i.style.left=this.stick.ox-x+"px",i.style.top=this.stick.oy-x+"px",r.style.left=this.stick.ox+this.stick.x*x-26+"px",r.style.top=this.stick.oy+this.stick.y*x-26+"px"};n.addEventListener("pointerdown",x=>{this.stick.id===null&&(this.stick.id=x.pointerId,this.stick.ox=x.clientX,this.stick.oy=x.clientY,this.stick.x=this.stick.y=0,n.setPointerCapture(x.pointerId),i.style.display=r.style.display="block",o(),x.preventDefault())}),n.addEventListener("pointermove",x=>{if(x.pointerId!==this.stick.id)return;let p=a(),g=(x.clientX-this.stick.ox)/p,y=(x.clientY-this.stick.oy)/p,b=Math.hypot(g,y);b>1&&(g/=b,y/=b),this.stick.x=g,this.stick.y=y,o()});let l=x=>{x.pointerId===this.stick.id&&(this.stick.id=null,this.stick.x=this.stick.y=0,i.style.display=r.style.display="none")};n.addEventListener("pointerup",l),n.addEventListener("pointercancel",l);let c=t.querySelector("#lookZone"),h=this.look;c.addEventListener("pointerdown",x=>{h.id===null&&(h.id=x.pointerId,h.x=x.clientX,h.y=x.clientY,c.setPointerCapture(x.pointerId),x.preventDefault())}),c.addEventListener("pointermove",x=>{x.pointerId===h.id&&(this.swing(x.clientX-h.x,x.clientY-h.y),h.x=x.clientX,h.y=x.clientY)});let u=x=>{x.pointerId===h.id&&(h.id=null)};c.addEventListener("pointerup",u),c.addEventListener("pointercancel",u),t.querySelectorAll("[data-btn]").forEach(x=>{let p=x.dataset.btn;x.addEventListener("pointerdown",y=>{this.held[p]=!0,this.tap[p]=!0,x.classList.add("on");try{x.setPointerCapture(y.pointerId)}catch{}y.preventDefault()});let g=()=>{this.held[p]=!1,x.classList.remove("on")};x.addEventListener("pointerup",g),x.addEventListener("pointercancel",g)});let d=t.querySelector("#thr");this.thrFill=t.querySelector("#thrFill");let f=x=>{let p=d.getBoundingClientRect(),g=Hs(1-(x.clientY-p.top)/p.height,0,1);this.ab=g>.9,this.throttle=Hs(g/.9,0,1)};d.addEventListener("pointerdown",x=>{this.thrId=x.pointerId,d.setPointerCapture(x.pointerId),f(x),x.preventDefault()}),d.addEventListener("pointermove",x=>{x.pointerId===this.thrId&&f(x)});let m=x=>{x.pointerId===this.thrId&&(this.thrId=null)};d.addEventListener("pointerup",m),d.addEventListener("pointercancel",m)}swing(e,t){let n=3.4/Math.max(280,Math.min(window.innerWidth,window.innerHeight));this.look.dx+=e*n,this.look.dy-=t*n*.8}reset(){this.look.id=null,this.look.dx=this.look.dy=0,this.look.mid=!1,this.throttle=.8,this.ab=!1,this.edge={},this.tap={},this.held={},this.mouse.l=this.mouse.r=!1}read(e,t){let n=this.keys,i=this.edge,r=this.tap,a=this.held,o=0,l=0,c=0,h=null;(n.KeyS||n.ArrowDown)&&(o+=1),(n.KeyW||n.ArrowUp)&&(o-=1),(n.KeyD||n.ArrowRight)&&(l+=1),(n.KeyA||n.ArrowLeft)&&(l-=1),n.KeyE&&(c+=1),n.KeyQ&&(c-=1);let u=t.sens||1;if(this.stick.id!==null)l+=Rl(this.stick.x)*u,o+=Rl(this.stick.y)*u;else if(t.mouse&&!this.isTouch&&!this.look.mid&&!n.KeyV){let z=Math.min(window.innerWidth,window.innerHeight)*.36;l+=Rl(Hs((this.mouse.x-window.innerWidth/2)/z,-1,1))*u,o+=Rl(Hs((this.mouse.y-window.innerHeight/2)/z,-1,1))*u}let d=n.Space||this.mouse.l||a.gun,f=n.KeyF||this.mouse.r||a.fire,m=i.KeyF||this.mouse.rEdge||r.fire,x=i.KeyG||r.flare,p=i.Tab||i.KeyT||r.tgt,g=i.KeyR||r.wpn,y=i.KeyC||r.cam,b=n.KeyB||a.brake,v=i.Escape||i.KeyP||r.pause,C=n.ShiftLeft||n.ShiftRight,R=n.ControlLeft||n.ControlRight||n.KeyZ;C?(this.throttle>=1&&(this.ab=!0),this.throttle=Math.min(1,this.throttle+e*.9)):this.thrId===null&&!this.isTouchAB&&this.kbAB&&(this.ab=!1),this.kbAB=!!C,R&&(this.throttle=Math.max(0,this.throttle-e*.9),this.ab=!1);let w=navigator.getGamepads?navigator.getGamepads():[],T=w&&w[0];if(T&&T.connected){let z=F=>Math.abs(F)<.12?0:F;l+=z(T.axes[0]||0),o+=z(T.axes[1]||0);let L=F=>T.buttons[F]&&T.buttons[F].pressed,$=z(T.axes[2]||0),E=z(T.axes[3]||0);($||E)&&(h=[$*2.9,-E*1.1]),c+=(L(15)?1:0)-(L(14)?1:0);let q=(F,Z)=>{let H=L(F),U=this["gp"+Z];return this["gp"+Z]=H,H&&!U};d=d||L(7),f=f||L(0),m=q(0,"f")||m,x=q(1,"c")||x,p=q(2,"t")||p,g=q(3,"w")||g,v=q(9,"p")||v,b=b||L(4),L(6)&&(this.throttle=Math.max(0,this.throttle-e*.9),this.ab=!1),L(5)&&(this.throttle>=1&&(this.ab=!0),this.throttle=Math.min(1,this.throttle+e*.9))}t.invertY&&(o=-o),this.thrFill&&(this.thrFill.style.height=(this.ab?100:this.throttle*90)+"%",this.thrFill.classList.toggle("ab",this.ab));let M=this.look,_=M.dx,P=M.dy,V=M.id!==null||M.mid||!!n.KeyV;return M.dx=M.dy=0,this.edge={},this.tap={},this.mouse.rEdge=!1,{pitch:Hs(o,-1,1),roll:Hs(l,-1,1),yaw:Hs(c,-1,1),throttle:this.throttle,ab:this.ab,boost:!!(C||a.boost||T&&T.connected&&T.buttons[5]&&T.buttons[5].pressed),brake:!!b,gun:!!d,fireHeld:!!f,firePressed:!!m,flare:!!x,nextTarget:!!p,nextWeapon:!!g,cam:!!y,pause:!!v,looking:V,lookX:_,lookY:P,padLook:h}}};var ps={islands:1800,desert:1900,mountains:3600,canyon:2600},Oi=(s,e,t,n)=>Math.atan2(t-s,-(n-e)),Xr=s=>(s/1e3).toFixed(1),Gs=(s,e,t)=>Math.max(e,Math.min(t,s));function Vs(s,e,t,n,i={}){let r=s.player.pos,a=s.world.map,o=Math.hypot(r.x,r.z)>3e3?Math.atan2(-r.x,r.z):Math.random()*6.28;o+=(Math.random()-.5)*1.2;let l=i.dist||7e3,c=Gs(r.x+Math.sin(o)*l,-a.sizeX/2+4e3,a.sizeX/2-4e3),h=Gs(r.z-Math.cos(o)*l,-a.sizeZ/2+4e3,a.sizeZ/2-4e3),u=Math.max(r.y+(Math.random()-.3)*700,a.base+900);return s.addWing(1,e,t,c,u,h,Oi(c,h,r.x,r.z),n,i)}function j0(s,e={}){return s.map((t,n)=>({obj:i=>`${t.label||(s.length>1?`Wave ${n+1}/${s.length}: `:"")+"Destroy all hostile fighters"}  \xB7  ${i.count(1,"fighter")} left`,start(i){if(i.wave=n+1,t.ace){let r=Vs(i,1,t.tier,t.skill,{ace:!0,name:t.ace,hpMul:t.hpMul||2,jets:t.jets});i.radio(`Enemy ace "${t.ace}" has entered the airspace. Watch yourself.`),t.n&&Vs(i,t.n,Math.max(1,t.tier-1),t.skill*.7,{role:"escort",protect:r[0]})}else Vs(i,t.n,t.tier,t.skill),i.radio(n===0?e.intro||"Bandits on radar. You are cleared hot.":"New contacts inbound. Stay sharp.")},check:i=>i.count(1,"fighter")===0}))}function di(s){let e=ps[s.map];return{...s,type:"Air Superiority",start:{x:0,y:e,z:7e3,heading:0},setup(t){s.allies&&t.addWing(0,s.allies,s.allyTier||s.waves[0].tier,350,e+60,7400,0,s.allySkill||.45)},phases:j0(s.waves,s)}}function fs(s){let e=ps[s.map],t=s.target||{x:1500,z:-6e3};return{...s,type:"Ground Strike",start:{x:t.x-1500,y:e,z:t.z+12500,heading:Oi(t.x-1500,t.z+12500,t.x,t.z)},setup(n){let i=s.naval,r=n.world.findSite(t.x,t.z,!!i);n.vars.site=r;for(let[a,o,l,c]of s.targets){let h=n.addGround(a,1,r.x+o,r.z+l,{skill:s.skill});h.objective=c!==!1}s.allies&&n.addWing(0,s.allies,s.tier,t.x-1200,e+60,t.z+12900,0,.45),n.focus.set(r.x,e,r.z)},phases:[{obj:n=>`Destroy the marked ground targets  \xB7  ${n.countGround(1,!0)} left`,start(n){n.radio(s.intro||"Targets are marked on your HUD. Switch to ground ordnance and take them out."),s.cap&&n.addWing(1,s.cap,s.tier,n.vars.site.x,e+300,n.vars.site.z-2e3,Math.PI,s.skill)},check:n=>n.countGround(1,!0)===0},...s.after?j0([{n:s.after,tier:s.tier,skill:s.skill,label:"Enemy fighters scrambled \u2014 clear the skies"}]):[]]}}function Va(s){let e=ps[s.map]-300,t={x:-2500,z:15500},n={x:1500,z:-14800},i=Oi(t.x,t.z,n.x,n.z),r=s.kind==="transport";return{...s,type:r?"VIP Escort":"Bomber Escort",start:{x:t.x+350,y:e+150,z:t.z+500,heading:i},setup(a){let o=a.vars;o.bigs=[];for(let l=0;l<s.n;l++){let c=l-(s.n-1)/2;o.bigs.push(a.addBig(s.kind,0,t.x+c*340,e,t.z+Math.abs(c)*280,i,{waypoints:[{x:n.x,y:e,z:n.z}],essential:r,hp:s.hp||(r?3e3:1300),speed:215,name:r?s.vipName||"Sovereign One":"Anvil "+(l+1)}))}if(s.allies&&a.addWing(0,s.allies,s.tier,t.x-400,e+100,t.z+700,i,.5,{role:"escort",protect:o.bigs[0]}),!r){let l=a.world.findSite(n.x+Math.sin(i)*2600,n.z-Math.cos(i)*2600);o.tg=[["bunker",0,0],["fuel",90,60],["hangar",-90,40],["hangar",-40,-110],["aaa",160,-120]].map(([c,h,u])=>a.addGround(c,1,l.x+h,l.z+u,{skill:.2}))}o.next=0},phases:[{obj:a=>{let o=a.vars,l=o.bigs.filter(h=>h.alive),c=l.length?Math.hypot(l[0].pos.x-n.x,l[0].pos.z-n.z):0;return r?`Escort ${o.bigs[0].name} to safe airspace  \xB7  ${Xr(c)} km  \xB7  hull ${Math.round(o.bigs[0].hp/o.bigs[0].maxHp*100)}%`:`Escort the bombers to the target  \xB7  ${l.length}/${s.n} flying (need ${s.need})  \xB7  ${Xr(c)} km`},start(a){a.radio(r?`${a.vars.bigs[0].name} is airborne. Nothing gets through, understood?`:"Bomber stream is on course. Keep the fighters off them.")},check(a){let o=a.vars,l=o.bigs.find(u=>u.alive);if(!l)return r?`${o.bigs[0].name} was destroyed.`:"All bombers were lost.";a.focus.copy(l.pos);let c=o.bigs.filter(u=>u.alive);if(!r&&c.length<s.need)return"Too many bombers were lost.";let h=s.waves[o.next];if(h&&a.phaseTime>h.t){o.next++;let u=o.next%2?1:-1,d=l.pos.x+l.fwd.x*6500+l.right.x*u*2600,f=l.pos.z+l.fwd.z*6500+l.right.z*u*2600;a.addWing(1,h.n,h.tier,d,l.pos.y+300,f,Oi(d,f,l.pos.x,l.pos.z),h.skill,{prefer:["bomber","transport"]}),a.radio(["Interceptors inbound! Protect the heavies!","More bandits \u2014 they are going for the formation!","Hostiles closing fast. Get on them!"][(o.next-1)%3])}return c.every(u=>u.arrived)}},{obj:r?"Sovereign is clear. Hold formation.":"Bombs away! Cover the withdrawal.",start(a){let o=a.vars;if(r)a.radio("We are in safe airspace. Thank you for the escort.","SOVEREIGN");else{a.radio("Bombs away! Target is burning.","ANVIL LEAD");for(let l of o.bigs)if(l.alive)for(let c=0;c<4;c++)a.spawnBomb(l,xn.bomb)}},check(a){let o=a.vars;if(!r&&a.phaseTime>4&&o.tg&&Math.random()<.06){let l=o.tg.find(c=>c.alive);l&&l.kill(null)}return a.phaseTime>(r?5:10)}}]}}function Wr(s){let e=ps[s.map]-200,t={x:1800,z:-13e3},n={x:-1200,z:11500},i=Oi(t.x,t.z,n.x,n.z),r=s.kind==="transport";return{...s,type:r?"VIP Intercept":"Bomber Intercept",start:{x:n.x,y:e+200,z:n.z-1500,heading:Oi(n.x,n.z,t.x,t.z)},setup(a){let o=a.vars;o.bigs=[];for(let c=0;c<s.n;c++){let h=c-(s.n-1)/2,u=a.addBig(s.kind,1,t.x+h*380,e,t.z-Math.abs(h)*300,i,{waypoints:[{x:n.x,y:e,z:n.z}],hp:s.hp||(r?1500:520),speed:s.speed||175,name:r?s.vipName||"Command Transport":"Bomber "+(c+1)});o.bigs.push(u)}s.escorts&&a.addWing(1,s.escorts,s.tier,t.x+300,e+250,t.z+600,i,s.skill,{role:"escort",protect:o.bigs[0]}),s.allies&&a.addWing(0,s.allies,s.tier,n.x+400,e+250,n.z-1200,Oi(n.x,n.z,t.x,t.z),.45);let l=a.world.findSite(n.x,n.z);for(let[c,h,u]of[["hangar",0,0],["hangar",70,10],["fuel",-90,60],["radar",30,-120]])a.addGround(c,0,l.x+h,l.z+u)},phases:[{obj:a=>{let o=a.vars.bigs.filter(c=>c.alive),l=o.length?Math.min(...o.map(c=>Math.hypot(c.pos.x-n.x,c.pos.z-n.z))):0;return r?`Destroy the ${a.vars.bigs[0].name} before it escapes  \xB7  ${Xr(l)} km to safety`:`Destroy the bombers before they reach the base  \xB7  ${o.length} left  \xB7  ${Xr(l)} km out`},start(a){a.radio(r?"Target aircraft is heavily escorted. Punch through and bring it down.":"Raid inbound! Kill the bombers \u2014 ignore the escorts if you have to.")},check(a){let o=a.vars.bigs.filter(l=>l.alive);return o[0]&&a.focus.copy(o[0].pos),o.some(l=>l.arrived)?r?"The target aircraft escaped.":"The bombers reached the base.":o.length===0}}]}}function ju(s){let i=r=>(Nt(r-50)-Nt(r+50))/100;return{...s,map:"canyon",type:"Low-Level Strike",start:{x:Nt(15500),y:420,z:15500,heading:Math.atan2(i(15500),1),speed:190},setup(r){let a=r.vars;a.core=r.addGround("core",1,Nt(-13e3),-13e3,{exact:!0,hpMul:s.coreHp||1}),a.core.objective=!0;for(let o=11e3;o>-14500;o-=3600)for(let l of[1,-1])r.addGround("sam",1,Nt(o)+l*1500,o,{exact:!0,skill:s.skill});r.addGround("aaa",1,Nt(-13e3)+900,-12700,{exact:!0,skill:s.skill}),r.addGround("aaa",1,Nt(-13e3)-900,-13300,{exact:!0,skill:s.skill}),r.samCeiling=820,r.focus.set(Nt(-13e3),2400,-13e3),a.exposed=0},phases:[{obj:r=>`Fly the gorge below 820 m to stay under radar  \xB7  ${Xr(Math.max(0,r.player.pos.z- -13e3))} km to target`,start(r){r.radio("Radar coverage starts at the rim. Stay in the gorge, stay low, stay fast."),r.navLabel="GORGE"},check(r,a){let o=r.player.pos,l=o.z-1600;return r.navPoint={x:Nt(l),y:380,z:l},o.y>820?(r.vars.exposed+=a,r.warn="RADAR EXPOSURE \u2014 DESCEND INTO THE GORGE"):r.warn.startsWith("RADAR")&&(r.warn=""),o.z<-9200}},{obj:r=>`Destroy the Command Core  \xB7  ${Math.round(r.vars.core.hp/r.vars.core.maxHp*100)}%`,start(r){r.radio("Target ahead at the gorge floor. One pass \u2014 make it count."),r.navPoint=null,r.player.target=r.vars.core},check(r){return r.player.pos.y>820?r.warn="RADAR EXPOSURE \u2014 SAMS ACTIVE":r.warn.startsWith("RADAR")&&(r.warn=""),!r.vars.core.alive}},{obj:r=>`Target destroyed! Climb out and defeat the interceptors  \xB7  ${r.count(1,"fighter")} left`,start(r){r.warn="",r.samCeiling=null,r.radio("Direct hit! Bandits scrambling from the north \u2014 fight your way out.");let a=r.player.pos;r.addWing(1,s.fighters,s.tier,Nt(-13e3)+1500,2600,Gs(a.z+5e3,-15e3,15e3),Math.PI,s.skill)},check:r=>r.count(1,"fighter")===0}]}}function C_(s){return{...s,map:"canyon",type:"Point Defence",start:{x:Nt(-13e3)+600,y:2400,z:-10500,heading:Math.PI},setup(t){let n=t.vars;n.core=t.addGround("core",0,Nt(-13e3),-13e3,{exact:!0,hpMul:3,essential:!0});for(let i of[1,-1])t.addGround("sam",0,Nt(-13e3)+i*1500,-12200,{exact:!0,skill:.3});s.allies&&t.addWing(0,s.allies,s.tier,Nt(-13e3)-400,2500,-10200,Math.PI,.45),t.focus.set(Nt(-13e3),2400,-13e3),n.w=0},phases:s.waves.map((t,n)=>({obj:i=>`Defend the Command Core  \xB7  wave ${n+1}/${s.waves.length}  \xB7  ${i.count(1)} hostile  \xB7  core ${Math.round(i.vars.core.hp/i.vars.core.maxHp*100)}%`,start(i){let r=2e3+Math.random()*3e3,a=Nt(r)+(Math.random()-.5)*3e3,o=Oi(a,r,Nt(-13e3),-13e3);i.addWing(1,t.strikers,t.tier,a,1900,r,o,t.skill,{role:"striker",name:"Strike Jet"}),t.escorts&&i.addWing(1,t.escorts,t.tier,a+500,2500,r+600,o,t.skill),i.radio(n===0?"Strike package inbound from the south. Kill the attackers before they reach the core!":"Another strike wave on radar!")},check:i=>i.count(1)===0}))}}function I_(s){return{...s,type:"Survival",survival:!0,start:{x:0,y:ps[s.map],z:5e3,heading:0},phases:[{obj:e=>`Survive  \xB7  wave ${e.wave}  \xB7  ${e.count(1)} hostile`,check(e){if(e.count(1)===0){e.wave++;let t=e.wave,n=e.player;if(t>1){n.hp=Math.min(n.maxHp,n.hp+n.maxHp*.35);for(let r of n.slots)r.count=r.max;n.flares=n.maxFlares,n.gun.ammo=n.gun.def.ammo,e.radio(`Wave ${t-1} cleared. Rearmed and patched up.`)}let i=Gs(s.tier+Math.floor((t-1)/3),1,5);Vs(e,Math.min(8,1+Math.ceil(t/2)),i,Gs(s.skill+t*.04,0,.95)),t%5===0&&Vs(e,1,i,.95,{ace:"Reaper "+t/5,hpMul:2.2})}return null}}]}}function P_(s){return{...s,type:"Free Flight",free:!0,start:{x:0,y:ps[s.map],z:6e3,heading:0},setup(e){let t=e.world.findSite(1500,-3e3);for(let[n,i,r]of[["truck",0,0],["truck",40,30],["tank",-50,20],["bunker",100,-80],["fuel",-120,-60],["hangar",30,140]])e.addGround(n,1,t.x+i,t.z+r)},phases:[{obj:"Free flight \u2014 practice range marked on HUD. Pause to return to base.",check:()=>null}]}}function Il(s){let e=ps[s.map],t={x:-1e3,z:2e3};return{...s,type:"Base Defence",start:{x:t.x+600,y:e,z:t.z+2500,heading:0},setup(n){let i=n.vars,r=n.world.findSite(t.x,t.z,!!s.naval);i.site=r,i.core=n.addGround(s.naval?"ship":"bunker",0,r.x,r.z,{hpMul:s.naval?4.5:9,essential:!0,name:s.hqName||"Headquarters"});for(let[a,o,l]of s.naval?[["cargo",380,220],["cargo",-360,-260]]:[["hangar",110,60],["fuel",-120,40],["radar",60,-130],["sam",300,200],["sam",-300,-180]])n.addGround(a,0,r.x+o,r.z+l,{skill:.3,hpMul:3});s.allies&&n.addWing(0,s.allies,s.tier,t.x+300,e+80,t.z+2800,0,.5),n.focus.set(r.x,e,r.z)},phases:s.waves.map((n,i)=>({obj:r=>`Defend ${r.vars.core.name}  \xB7  wave ${i+1}/${s.waves.length}  \xB7  ${r.count(1)} hostile  \xB7  ${Math.round(r.vars.core.hp/r.vars.core.maxHp*100)}%`,start(r){let a=Math.random()*6.28,o=r.vars.site,l=Gs(o.x+Math.sin(a)*9e3,-13e3,13e3),c=Gs(o.z-Math.cos(a)*9e3,-13e3,13e3),h=Oi(l,c,o.x,o.z);r.addWing(1,n.strikers,n.tier,l,e-300,c,h,n.skill,{role:"striker",name:"Strike Jet"}),n.escorts&&r.addWing(1,n.escorts,n.tier,l+600,e+300,c+600,h,n.skill),r.radio(i===0?"Strike aircraft inbound! Kill the attackers before they release.":"Another wave on radar. Stay on the strikers!")},check:r=>r.count(1)===0}))}}function Z0(s){let e=ps[s.map],t=[[-4e3,2500],[-5500,-3500],[500,-7e3],[5500,-2500]];return{...s,type:"Reconnaissance",start:{x:0,y:e,z:8e3,heading:-.5},setup(n){n.vars.wp=t.map(([i,r])=>{let a=n.world.findSite(i,r);return{x:a.x,y:Math.max(a.y+500,n.world.map.base+500),z:a.z,s:a}});for(let i of n.vars.wp)n.addGround("radar",1,i.s.x,i.s.z,{skill:s.skill}),n.addGround("aaa",1,i.s.x+180,i.s.z+120,{skill:s.skill});s.allies&&n.addWing(0,s.allies,s.tier,300,e+60,8400,0,.5)},phases:[...t.map((n,i)=>({obj:r=>`Photograph site ${i+1}/${t.length} \u2014 fly within 700 m of the marker  \xB7  ${Xr(Math.hypot(r.player.pos.x-r.vars.wp[i].x,r.player.pos.z-r.vars.wp[i].z))} km`,start(r){r.navPoint=r.vars.wp[i],r.navLabel="SITE "+(i+1),i===0&&r.radio("Camera pod is live. Get low over each site, then get out."),i===2&&(Vs(r,s.ambush,s.tier,s.skill),r.radio("They have scrambled fighters. Finish the run!"))},check:r=>r.player.pos.distanceTo(r.navPoint)<700})),{obj:n=>`Film is in the can. Shoot your way home  \xB7  ${n.count(1,"fighter")} left`,start(n){n.navPoint=null,Vs(n,s.chase,s.tier,s.skill+.05),n.radio("Photos received. Bandits are cutting you off \u2014 clear a path.")},check:n=>n.count(1,"fighter")===0}]}}var L_=s=>({credits:4e3+2500*s,xp:400+160*s}),K0=["I \xB7 First Sorties","II \xB7 Scorched Sands","III \xB7 Frozen Front","IV \xB7 Final Thunder","V \xB7 Embers","VI \xB7 The Long Shadow"],jn=[di({id:"c1",name:"Wings of Dawn",map:"islands",tod:"dawn",seed:7,tier:1,brief:"Your first combat sortie. Two inexperienced raiders are probing the archipelago. Get on their tails and bring them down.",waves:[{n:2,tier:1,skill:.08}],intro:"Two bandits ahead. Get a lock with your missiles, or close in for guns."}),di({id:"c2",name:"Coastal Patrol",map:"islands",seed:11,tier:1,brief:"A full enemy flight is hunting our patrol boats. You and your wingman will sweep them from the sky.",allies:1,waves:[{n:4,tier:1,skill:.18}]}),fs({id:"c3",name:"Hammer Down",map:"islands",seed:7,tier:1,skill:.15,brief:"An island supply depot feeds the enemy advance. Destroy the trucks and fuel. Expect light flak.",targets:[["truck",0,0],["truck",45,35],["truck",-50,30],["fuel",90,-70],["aaa",-130,-90,!1],["aaa",150,110,!1]]}),Va({id:"c4",name:"Heavy Company",map:"islands",seed:21,tod:"dusk",tier:1,kind:"bomber",n:2,need:1,brief:"Two Anvil bombers will level the enemy airstrip. They cannot defend themselves against fighters \u2014 you can.",waves:[{t:10,n:2,tier:1,skill:.2},{t:60,n:3,tier:1,skill:.25}]}),di({id:"c5",name:"Sand Vipers",map:"desert",seed:5,tier:2,brief:"The desert front has opened. Enemy squadrons are flying faster jets here \u2014 fight smart and manage your energy.",allies:1,waves:[{n:3,tier:2,skill:.3},{n:4,tier:2,skill:.35}]}),fs({id:"c6",name:"Blind the Eye",map:"desert",seed:9,tier:2,skill:.4,brief:"A radar station directs every enemy missile in the sector. Knock out the radar and its SAM batteries. Fly low to break their line of sight.",targets:[["radar",0,0],["sam",220,160],["sam",-240,120],["bunker",60,-170],["aaa",-80,-260,!1]],after:3}),Wr({id:"c7",name:"Stop the Raid",map:"desert",seed:14,tod:"dawn",tier:2,skill:.4,kind:"bomber",n:3,escorts:3,allies:1,brief:"Enemy bombers are inbound to our forward base. Their escort is strong. Every bomber that gets through is a disaster."}),di({id:"c8",name:"Duel: Scorpion",map:"desert",seed:30,tod:"dusk",tier:2,brief:'The enemy desert ace known as "Scorpion" has challenged our squadron. Command wants that aircraft out of the sky.',waves:[{n:2,tier:2,skill:.4,label:"Clear the escort"},{ace:"Scorpion",tier:2,skill:.8,hpMul:2.2,jets:["javelin"],label:'Shoot down the ace "Scorpion"'}]}),di({id:"c9",name:"Whiteout",map:"mountains",seed:3,tod:"overcast",tier:3,brief:"A large fighter sweep is crossing the mountain front. You lead a four-ship into the furball.",allies:3,waves:[{n:5,tier:3,skill:.45},{n:5,tier:3,skill:.5}]}),Va({id:"c10",name:"Guardian Angel",map:"mountains",seed:17,tier:3,kind:"transport",n:1,allies:1,brief:"The President is flying to the peace summit aboard Sovereign One. Enemy hardliners will try anything to stop that aircraft arriving. Do not let them.",waves:[{t:12,n:3,tier:3,skill:.45},{t:55,n:3,tier:3,skill:.5},{t:95,n:2,tier:3,skill:.6}]}),fs({id:"c11",name:"Iron Rain",map:"mountains",seed:8,tier:3,skill:.55,brief:"A fortified mountain base shelters the enemy armor reserve. Bunkers are tough \u2014 bring bombs or guided missiles.",targets:[["bunker",0,0],["bunker",120,90],["tank",-80,60],["tank",-110,20],["tank",-60,-40],["sam",260,-150],["sam",-280,-120],["aaa",40,220,!1]],cap:2,after:3,allies:1}),di({id:"c12",name:"Duel: Frostbite",map:"mountains",seed:40,tod:"dusk",tier:3,brief:'"Frostbite" flies an agile delta and has never been beaten above these peaks. Until today.',waves:[{ace:"Frostbite",n:2,tier:3,skill:.88,hpMul:2.4,jets:["rapier"],label:'Shoot down the ace "Frostbite" and escorts'}]}),Wr({id:"c13",name:"Decapitation",map:"islands",seed:26,tod:"dawn",tier:4,skill:.65,kind:"transport",n:1,escorts:5,allies:2,vipName:"Warlord Transport",brief:"Intelligence has the enemy field marshal aboard a transport heading for the fleet. Bring it down before it reaches safety."}),fs({id:"c14",name:"Fleet Killer",map:"islands",seed:33,tier:4,skill:.65,naval:!0,target:{x:2500,z:-5e3},brief:"The enemy invasion fleet is at anchor. Warships carry SAMs and flak; the cargo ships carry the invasion. Sink them all.",targets:[["ship",0,0],["ship",420,260],["cargo",-380,200],["cargo",-150,-420],["cargo",300,-380]],cap:3,allies:2}),ju({id:"c15",name:"Operation Needle",tod:"dawn",seed:12,tier:4,skill:.7,fighters:4,brief:"The enemy Command Core sits at the bottom of Serpent Gorge, ringed by SAMs that own the sky above the rim. The only way in is through the gorge itself: below the rim, at speed. Hit the core, then fight your way out."}),di({id:"c16",name:"Last Light",map:"islands",seed:50,tod:"dusk",tier:5,brief:'Everything they have left is in the air. Break their last squadrons and their top ace, "Eclipse", and the war is over.',allies:3,waves:[{n:6,tier:4,skill:.65},{n:5,tier:5,skill:.7},{ace:"Eclipse",n:3,tier:5,skill:.95,hpMul:2.6,jets:["spectre"],label:'Shoot down the ace "Eclipse"'}]}),Z0({id:"c17",name:"Ghost Trail",map:"desert",seed:44,tod:"dawn",tier:4,skill:.6,ambush:3,chase:4,allies:1,brief:"The war is over on paper, but someone is rebuilding in the desert. Photograph four hidden sites and bring the film home."}),Il({id:"c18",name:"Hold the Line",map:"mountains",seed:23,tod:"overcast",tier:4,allies:2,hqName:"Northwatch Base",brief:"The photos made them angry. A strike package is heading for Northwatch \u2014 your home field. If the headquarters falls, the squadron dies with it.",waves:[{strikers:2,escorts:2,tier:4,skill:.6},{strikers:3,escorts:2,tier:4,skill:.65},{strikers:4,escorts:3,tier:4,skill:.7}]}),fs({id:"c19",name:"Supply and Demand",map:"desert",seed:52,tier:4,skill:.7,brief:"Varga's new army runs on one fuel convoy. Catch it in the open before it reaches the mesas.",targets:[["truck",0,0],["truck",50,70],["truck",100,140],["truck",150,210],["tank",-40,40],["tank",190,250],["fuel",60,-90],["aaa",-120,120,!1],["sam",300,-100,!1]],cap:3,after:4,allies:1}),Wr({id:"c20",name:"Night of Knives",map:"islands",seed:71,tod:"dusk",tier:5,skill:.7,kind:"bomber",n:5,escorts:5,allies:3,brief:"Five bombers, low over the sea at dusk, headed for the peace conference. Every one of them must fall."}),Il({id:"c21",name:"Iron Tide",map:"islands",seed:80,tier:5,naval:!0,allies:2,hqName:"Carrier Resolute",brief:"The fleet carrying the peacekeepers is under air attack. Protect the carrier Resolute at all costs.",waves:[{strikers:3,escorts:2,tier:5,skill:.65},{strikers:4,escorts:3,tier:5,skill:.7},{strikers:4,escorts:4,tier:5,skill:.75}]}),Va({id:"c22",name:"Turncoat",map:"mountains",seed:91,tod:"dawn",tier:5,kind:"transport",n:1,allies:2,vipName:"Defector Flight",brief:"Scorpion \u2014 the ace you shot down over the desert \u2014 is defecting with Varga's war plans. Get that transport across the mountains alive.",waves:[{t:10,n:4,tier:5,skill:.65},{t:50,n:4,tier:5,skill:.7},{t:92,n:4,tier:5,skill:.75}]}),ju({id:"c23",name:"Operation Lantern",tod:"dusk",seed:12,tier:5,skill:.8,fighters:6,coreHp:1.8,brief:"The war plans point to one place: a rebuilt Command Core at the far end of Serpent Gorge, harder than the first. You know the way."}),di({id:"c24",name:"The Long Shadow",map:"mountains",seed:99,tod:"dusk",tier:5,brief:"General Varga is flying the last prototype himself, with his personal guard. End it.",allies:3,waves:[{n:6,tier:5,skill:.75},{ace:"General Varga",n:4,tier:5,skill:.97,hpMul:3,jets:["phantasm"],label:"Shoot down General Varga"}]})],k_={c1:"\u201CWelcome to Talon Squadron, rookie. I am Commander Hawthorne. Lieutenant Santos \u2014 call sign Echo \u2014 will be watching your six. Do not make her regret it.\u201D",c2:"Echo: \u201CFirst kills and you did not even scratch the paint. Stay on my wing today \u2014 there are four of them.\u201D",c3:"Hawthorne: \u201CIntelligence says the raiders answer to a General Varga. Burn his fuel and we learn how badly he wants this war.\u201D",c4:"Echo: \u201CBombers. Slow, fat and counting on us. No pressure, rookie.\u201D",c5:"Hawthorne: \u201CVarga has moved his best squadrons to the desert. One of them is led by an ace they call Scorpion.\u201D",c6:"Echo: \u201CThat radar is why Scorpion always finds us first. Let us poke its eye out.\u201D",c7:"Hawthorne: \u201CHe is answering our strike with one of his own. Talon Squadron is all that stands between those bombers and the base.\u201D",c8:"Scorpion, on an open channel: \u201CI have watched you fly, Talon. Come up and let us settle who owns this sky.\u201D",c9:"Echo: \u201CScorpion bailed out, you know. Somebody will pay for that. Looks like it is today, in the snow.\u201D",c10:"Hawthorne: \u201CThe President will fly to the summit in person. If Sovereign One lands, the war ends. Varga knows it.\u201D",c11:"Echo: \u201CHe is hiding armour under a mountain. I brought bombs. Did you bring bombs?\u201D",c12:"Hawthorne: \u201CVarga's northern ace, Frostbite, has never lost. Change that.\u201D",c13:"Hawthorne: \u201CVarga himself is aboard that transport. Bring it down and this is over.\u201D",c14:"Echo: \u201CHe was not aboard. He never is. But his invasion fleet is real enough \u2014 sink it.\u201D",c15:"Hawthorne: \u201CEverything he has left is run from one bunker at the bottom of Serpent Gorge. Nobody has flown it and lived. Volunteers?\u201D",c16:"Echo: \u201CLast squadrons, last ace. Eclipse flies Varga's personal guard. After today we go home.\u201D",c17:"Six months later. Hawthorne: \u201CPeace was signed. Varga was never found. And now the desert is glowing on infrared again.\u201D",c18:"Echo: \u201CThey followed your contrail home. Scramble, scramble, scramble!\u201D",c19:"Hawthorne: \u201CAn army needs fuel. So we do to him what we did on day three.\u201D",c20:"Echo: \u201CHe is going for the peace conference. Five bombers. I count five. We get all five.\u201D",c21:"Hawthorne: \u201CThe peacekeepers sail on the Resolute. If she sinks, so does the treaty.\u201D",c22:"Scorpion: \u201CYou beat me fairly. Varga will burn the world out of spite. I am bringing you his plans \u2014 if you can keep me alive.\u201D",c23:"Echo: \u201CSame gorge. Bigger bunker. I hate sequels.\u201D",c24:"Varga, on an open channel: \u201CYou have taken everything, Talon. Come and take the last of it.\u201D"};jn.forEach((s,e)=>{s.reward=L_(e+1),s.chapter=Math.floor(e/4),s.index=e,s.campaign=!0,s.story=k_[s.id]});var Zu=[{id:"guardian",name:"Operation Guardian",sub:"Presidential Escort",unlock:"c4",sides:[{label:"Escort the President",make:s=>Va({id:"s_guard_a",name:"Operation Guardian \u2014 Escort",map:"mountains",seed:61,tier:s.tier,kind:"transport",n:1,allies:2,brief:"Sovereign One must cross contested mountains to reach the summit. You command the escort.",waves:[{t:10,n:3,tier:s.tier,skill:s.skill},{t:50,n:4,tier:s.tier,skill:s.skill},{t:92,n:3,tier:s.tier,skill:s.skill+.1}]})},{label:"Intercept the President",make:s=>Wr({id:"s_guard_b",name:"Operation Guardian \u2014 Intercept",map:"mountains",seed:61,tier:s.tier,skill:s.skill,kind:"transport",n:1,escorts:5,allies:2,vipName:"Presidential Transport",hp:1700,brief:"You fly for the other side. The presidential transport is crossing the mountains under heavy escort. Stop it reaching the summit."})}]},{id:"anvil",name:"Operation Anvil",sub:"Bomber Raid",unlock:"c4",sides:[{label:"Escort the bombers",make:s=>Va({id:"s_anvil_a",name:"Operation Anvil \u2014 Escort",map:"desert",seed:62,tod:"dawn",tier:s.tier,kind:"bomber",n:4,need:2,allies:2,brief:"Four heavy bombers, one refinery. Get at least two of them to the target.",waves:[{t:8,n:3,tier:s.tier,skill:s.skill},{t:45,n:4,tier:s.tier,skill:s.skill},{t:85,n:4,tier:s.tier,skill:s.skill+.1}]})},{label:"Intercept the bombers",make:s=>Wr({id:"s_anvil_b",name:"Operation Anvil \u2014 Intercept",map:"desert",seed:62,tod:"dawn",tier:s.tier,skill:s.skill,kind:"bomber",n:4,escorts:4,allies:2,brief:"You fly for the defenders. Four bombers and their escort are coming for the refinery. None may arrive."})}]},{id:"needle",name:"Operation Needle",sub:"Gorge Run",unlock:"c8",sides:[{label:"Fly the strike",make:s=>ju({id:"s_needle_a",name:"Operation Needle \u2014 Strike",seed:12,tod:"dusk",tier:s.tier,skill:s.skill,fighters:4,coreHp:1.4,brief:"Thread Serpent Gorge beneath the radar, destroy the Command Core and escape."})},{label:"Defend the core",make:s=>C_({id:"s_needle_b",name:"Operation Needle \u2014 Defence",seed:12,tod:"dusk",tier:s.tier,allies:1,brief:"You fly for the defenders. Strike jets are coming up the gorge for the Command Core. Shoot them down before they launch.",waves:[{strikers:2,escorts:1,tier:s.tier,skill:s.skill},{strikers:3,escorts:2,tier:s.tier,skill:s.skill},{strikers:4,escorts:2,tier:s.tier,skill:s.skill+.1}]})}]},{id:"bulwark",name:"Operation Bulwark",sub:"Airbase Raid",unlock:"c7",sides:[{label:"Defend the airbase",make:s=>Il({id:"s_bul_a",name:"Operation Bulwark \u2014 Defence",map:"desert",seed:63,tier:s.tier,allies:2,hqName:"Airbase HQ",brief:"Three waves of strike aircraft are coming for the airbase. Keep the headquarters standing.",waves:[{strikers:2,escorts:2,tier:s.tier,skill:s.skill},{strikers:3,escorts:2,tier:s.tier,skill:s.skill},{strikers:4,escorts:3,tier:s.tier,skill:s.skill+.1}]})},{label:"Raid the airbase",make:s=>fs({id:"s_bul_b",name:"Operation Bulwark \u2014 Raid",map:"desert",seed:63,tier:s.tier,skill:s.skill,allies:2,brief:"You fly for the attackers. Flatten the airbase: hangars, fuel, radar and the headquarters bunker.",targets:[["bunker",0,0],["hangar",110,60],["hangar",180,70],["fuel",-120,40],["radar",60,-130],["sam",300,200,!1],["sam",-300,-180,!1],["aaa",40,230,!1]],cap:3,after:3})}]},{id:"trident",name:"Operation Trident",sub:"Fleet Action",unlock:"c14",sides:[{label:"Sink the fleet",make:s=>fs({id:"s_tri_a",name:"Operation Trident \u2014 Strike",map:"islands",seed:64,tier:s.tier,skill:s.skill,naval:!0,allies:2,target:{x:2e3,z:-5e3},brief:"An enemy task force is at anchor. Warships shoot back; the cargo ships are the prize.",targets:[["ship",0,0],["ship",420,260],["ship",-400,-300],["cargo",-380,200],["cargo",300,-380]],cap:4})},{label:"Defend the fleet",make:s=>Il({id:"s_tri_b",name:"Operation Trident \u2014 Fleet Defence",map:"islands",seed:64,tier:s.tier,naval:!0,allies:2,hqName:"Flagship",brief:"You fly for the fleet. Strike jets are coming in low over the water for the flagship.",waves:[{strikers:3,escorts:2,tier:s.tier,skill:s.skill},{strikers:4,escorts:2,tier:s.tier,skill:s.skill},{strikers:4,escorts:3,tier:s.tier,skill:s.skill+.1}]})}]},{id:"ghost",name:"Operation Ghost Trail",sub:"Reconnaissance",unlock:"c11",sides:[{label:"Fly the recon run",make:s=>Z0({id:"s_gho_a",name:"Operation Ghost Trail \u2014 Recon",map:"mountains",seed:65,tier:s.tier,skill:s.skill,ambush:3,chase:4,brief:"Four sites, one camera pod, a lot of angry radar operators."})},{label:"Hunt the recon flight",make:s=>Wr({id:"s_gho_b",name:"Operation Ghost Trail \u2014 Hunt",map:"mountains",seed:65,tier:s.tier,skill:s.skill,kind:"transport",n:1,escorts:4,allies:1,vipName:"Recon Aircraft",hp:1200,speed:190,brief:"You fly for the defenders. A reconnaissance aircraft has your secrets on film. It must not get home."})}]}],Ku=[{id:"team",name:"Team Dogfight",desc:"Squadron versus squadron. Last team flying wins."},{id:"duel",name:"Ace Duel",desc:"One on one against an enemy ace."},{id:"survival",name:"Survival",desc:"Endless waves. You are rearmed between waves. How long can you last?"},{id:"assault",name:"Ground Assault",desc:"Destroy a defended enemy base."},{id:"free",name:"Free Flight",desc:"No enemies. Learn the controls and try your weapons on a practice range."}],D_=["islands","desert","mountains"],N_=["day","day","dawn","dusk","overcast"],Yu=s=>s[Math.random()*s.length|0];function Pl(s,e,t){let n=as.find(c=>c.id===e)||as[1],i=Yu(D_),r=Yu(N_),a=1+(Math.random()*90|0),o={id:"mode_"+s,map:i,tod:r,seed:a,tier:t,quick:!0,mult:n.mult},l=c=>({credits:Math.round(c*n.mult*(.7+t*.3)),xp:Math.round(c*.12*n.mult)});switch(s){case"team":return di({...o,name:"Team Dogfight",brief:"",allies:3,allySkill:.5,waves:[{n:4+(n.skill>.5?1:0),tier:t,skill:n.skill}],reward:l(5e3)});case"duel":return di({...o,name:"Ace Duel",brief:"",waves:[{ace:Yu(["Viper King","Banshee","Hawkeye","Nightshade","Razor"]),tier:t,skill:Math.min(.97,n.skill+.25),hpMul:1.8,label:"Shoot down the enemy ace"}],reward:l(4500)});case"survival":return I_({...o,name:"Survival",brief:"",skill:n.skill*.6,reward:l(0)});case"assault":return fs({...o,name:"Ground Assault",brief:"",skill:n.skill,targets:[["bunker",0,0],["hangar",110,40],["fuel",-120,50],["tank",40,-90],["truck",-30,-120],["radar",170,-130],["sam",280,160],["sam",-290,-140],["aaa",20,240,!1],["aaa",-200,200,!1]],cap:n.skill>.5?3:2,reward:l(6e3)});default:return P_({...o,name:"Free Flight",brief:"",tod:"day",reward:{credits:0,xp:0}})}}function Ll(s,e,t,n){let i=as.find(o=>o.id===t)||as[1],a=Zu.find(o=>o.id===s).sides[e].make({tier:n,skill:i.skill});return a.special=s,a.mult=i.mult,a.reward={credits:Math.round(9e3*i.mult*(.7+n*.3)),xp:Math.round(1100*i.mult)},a}var Ju=s=>document.querySelector(s),fi=s=>Math.round(s).toLocaleString("en-US"),kl=s=>"#"+s.toString(16).padStart(6,"0"),Qu=["","I","II","III","IV","V"],J0=s=>`<span class="stars">${"\u2605".repeat(s)}<i>${"\u2605".repeat(3-s)}</i></span>`,Dl=class{constructor(e){this.app=e,this.root=Ju("#ui"),this.toastEl=Ju("#toast"),this.screen="main",this.jet=ce.s.current,this.tab="overview",this.diff="veteran",this.pending=null,this.promoMsg=null,this.root.addEventListener("click",t=>{let n=t.target.closest("[data-act]");if(!n||n.classList.contains("disabled"))return;Re.unlock();let[i,...r]=n.dataset.act.split(":");this[`on_${i}`]&&this[`on_${i}`](...r)}),this.root.addEventListener("keydown",t=>{t.key==="Enter"&&t.target.id==="promoIn"&&this.on_redeem()})}toast(e,t){let n=this.toastEl;n.textContent=e,n.className="show"+(t?" bad":""),clearTimeout(this._tt),this._tt=setTimeout(()=>n.className="",2600)}hide(){this.root.innerHTML="",this.root.className=""}go(e){this.screen=e,this.render()}back(){return this.screen==="main"?!1:(this.go(this.screen==="brief"&&this.briefFrom||"main"),!0)}topbar(e){let t=ce.level,n=Lr(t),i=t>=Ps?n:Lr(t+1),r=t>=Ps?1:(ce.s.xp-n)/(i-n);return`<div class="topbar">
      ${e?`<button class="btn ghost" data-act="back">\u2039 BACK</button><div class="ttl">${e}</div>`:"<div></div>"}
      <div class="sp"></div>
      <div class="lvl"><b>HANGAR LV ${t}</b><div class="xp"><i style="width:${Math.round(r*100)}%"></i></div></div>
      <div class="cr">\u25C8 ${ce.creditsText()}</div>
    </div>`}loadout(){let e=ce.currentJet(),t=ce.jetState(e.id),n=xn[t.a],i=xn[t.b];return`<div class="load"><b>${e.name}</b> <span class="tier t${e.tier}">TIER ${Qu[e.tier]}</span><br>
      <span>${n?`${n.name} \xD7${e.hard[0]*n.per}`:""}${i?` \xB7 ${i.name} \xD7${e.hard[1]*i.per*(i.kind==="bomb"&&e.attacker?2:1)}`:""}</span></div>`}diffChips(){return`<div class="chips">${as.map(e=>`<button class="chip ${e.id===this.diff?"sel":""}" data-act="diff:${e.id}">${e.name}</button>`).join("")}</div>`}render(){let e=this.app;this.root.className="menu s-"+this.screen;let t="";switch(this.screen){case"main":t=this.vMain(),e.showJet(ce.s.current,.2);break;case"campaign":t=this.vCampaign(),e.showJet(ce.s.current,.36);break;case"modes":t=this.vModes(),e.showJet(ce.s.current,.36);break;case"special":t=this.vSpecial(),e.showJet(ce.s.current,.36);break;case"brief":t=this.vBrief(),e.showJet(ce.s.current,.24);break;case"hangar":t=this.vHangar(),e.showJet(this.jet,-.06);break;case"promo":t=this.vPromo(),e.showJet(ce.s.current,.26);break;case"settings":t=this.vSettings(),e.showJet(ce.s.current,.3);break}let n=this.root.querySelector(".scroll"),i=n&&this._lastScreen===this.screen?n.scrollTop:0,r=this.root.querySelector(".jets"),a=r?r.scrollTop:0;this.root.innerHTML=t,this._lastScreen=this.screen;let o=this.root.querySelector(".scroll");o&&(o.scrollTop=i);let l=this.root.querySelector(".jets");l&&(l.scrollTop=a)}vMain(){let e=jn.filter(t=>ce.stars(t.id)).length;return`${this.topbar("")}
    <div class="main">
      <div class="logo"><img src="logo.webp" alt="${i0}"><em>OFFLINE JET COMBAT</em></div>
      <div class="grid2">
        <button class="btn big pri" data-act="go:campaign">CAMPAIGN<small>${e}/${jn.length} missions complete</small></button>
        <button class="btn big" data-act="go:special">SPECIAL OPS<small>Six operations, both sides</small></button>
        <button class="btn big" data-act="go:modes">BATTLE MODES<small>Dogfight \xB7 duel \xB7 survival</small></button>
        <button class="btn big" data-act="go:hangar">HANGAR<small>Aircraft \xB7 upgrades \xB7 armory</small></button>
        <button class="btn big" data-act="go:promo">PROMO CODE<small>Redeem a code</small></button>
        <button class="btn big" data-act="go:settings">SETTINGS<small>Controls \xB7 graphics \xB7 sound</small></button>
      </div>
      ${this.loadout()}
    </div>`}vCampaign(){let e=ce.s.cheats.allMissions,t=`${this.topbar("CAMPAIGN")}<div class="panel wide scroll">`;return K0.forEach((n,i)=>{t+=`<h3>CHAPTER ${n}</h3><div class="cards">`,jn.filter(r=>r.chapter===i).forEach(r=>{let a=e||r.index===0||ce.stars(jn[r.index-1].id)>0,o=ce.stars(r.id);t+=`<button class="card ${a?"":"locked disabled"} ${o?"done":""}" data-act="mission:${r.id}">
          <div class="n">${String(r.index+1).padStart(2,"0")}</div><b>${r.name}</b><span>${r.type}</span>
          <div class="ft">${a?J0(o):"\u{1F512} LOCKED"}</div></button>`}),t+="</div>"}),t+"</div>"}vModes(){return`${this.topbar("BATTLE MODES")}<div class="panel wide scroll">
      <div class="row"><span class="lbl">DIFFICULTY</span>${this.diffChips()}</div>
      <div class="cards">${Ku.map(e=>`<button class="card tall" data-act="mode:${e.id}"><b>${e.name}</b><span>${e.desc}</span></button>`).join("")}</div>
      <p class="hint">Opponents match the tier of your selected aircraft. Best survival wave: ${ce.s.stats.bestWave}</p>
    </div>`}vSpecial(){let e=ce.s.cheats.allMissions,t=`${this.topbar("SPECIAL OPERATIONS")}<div class="panel wide scroll">
      <div class="row"><span class="lbl">DIFFICULTY</span>${this.diffChips()}</div>`;for(let n of Zu){let i=jn.find(a=>a.id===n.unlock),r=e||ce.stars(n.unlock)>0;t+=`<div class="op ${r?"":"locked"}"><div class="oph"><b>${n.name}</b><span>${n.sub}</span>${ce.s.special[n.id]?`<em>completed \xD7${ce.s.special[n.id]}</em>`:""}</div>
        ${r?`<div class="sides">${n.sides.map((a,o)=>`<button class="btn ${o?"red":"pri"}" data-act="special:${n.id}:${o}">${o?"SIDE B":"SIDE A"}<small>${a.label}</small></button>`).join("")}</div>`:`<div class="lockmsg">\u{1F512} Complete campaign mission ${i.index+1} \u201C${i.name}\u201D to unlock</div>`}</div>`}return t+'<p class="hint">Every operation can be flown from either side.</p></div>'}vBrief(){var r;let e=this.pending,t=e.reward||{credits:0,xp:0},n=e.campaign&&!ce.stars(e.id),i=e.campaign&&!n?.5:1;return`${this.topbar("BRIEFING")}<div class="panel brief">
      <div class="tag">${e.type.toUpperCase()}</div><h2>${e.name}</h2>
      <div class="meta">${Ua[e.map].name} \xB7 ${{day:"Midday",dawn:"Dawn",dusk:"Dusk",overcast:"Overcast"}[e.tod||"day"]}${e.campaign?"":` \xB7 ${as.find(a=>a.id===this.diff).name}`}</div>
      ${e.story?`<p class="story">${e.story}</p>`:""}<p>${e.brief||((r=Ku.find(a=>"mode_"+a.id===e.id))==null?void 0:r.desc)||""}</p>
      ${t.credits?`<div class="rw">REWARD <b>\u25C8 ${fi(t.credits*i)}</b> \xB7 <b>${fi(t.xp*i)} XP</b>${e.campaign&&!n?" <i>(replay)</i>":""} + kill bonuses</div>`:e.survival?'<div class="rw">REWARD scales with waves survived</div>':""}
      ${this.loadout()}
      <div class="btns"><button class="btn pri big" data-act="launch">LAUNCH</button><button class="btn" data-act="go:hangar">HANGAR</button></div>
    </div>`}vHangar(){let e=jt[this.jet]||Xn[0],t=ce.ownsJet(e.id),n=ce.jetLocked(e.id),i=ce.jetState(e.id),r="";for(let c of Xn){let h=ce.ownsJet(c.id),u=ce.jetLocked(c.id);r+=`<button class="jet ${c.id===e.id?"sel":""} ${h?"own":""}" data-act="jet:${c.id}">
        <span class="tier t${c.tier}">${Qu[c.tier]}</span><b>${c.name}</b>
        <i>${c.id===ce.s.current?"IN USE":h?c.role:u?`\u{1F512} Lv ${Aa[c.tier]}`:"\u25C8 "+fi(c.price)}</i></button>`}let a=[["overview","OVERVIEW"],["upgrades","UPGRADES"],["armory","ARMORY"],["paint","CUSTOMIZE"]],o="";if(this.tab==="overview"){let c=o0(e,i.up),h=kr(e,i.up),u=e.stats,d=i.up.engine||0,f=d>=ki,m=p=>"Mach "+p.toFixed(2).replace(/0$/,""),x=(p,g,y)=>`<div class="kv"><span>${p}</span><b>${g}${y?`<i>${y}</i>`:""}</b></div>`;o=`<p class="desc">${e.desc}</p>${Object.entries(c).map(([p,g])=>`<div class="stat"><span>${p}</span><div class="bar"><i style="width:${Math.round(g*100)}%"></i></div></div>`).join("")}
        ${x("Top speed",m(Ir(h,11e3)),f?"":`${m(u.mach[1])} at Engine ${ki}`)}${u.sc?x("Supercruise",m(u.sc),f?"":`unlocks at Engine ${ki}`):""}
        ${x("Full circle",n0(h).toFixed(0)+" s")}${x("G limit",h.gmax.toFixed(1))}
        <div class="kv"><span>Gun</span><b>${e.gun.name}</b></div><div class="kv"><span>Pylons</span><b>${e.hard[0]} primary \xB7 ${e.hard[1]} secondary</b></div>
        <div class="kv"><span>Countermeasures</span><b>${e.flares} flares</b></div>${e.stealth?'<div class="kv"><span>Special</span><b>Stealth \u2014 slow to lock</b></div>':""}`}else if(!t)o='<p class="desc">Purchase this aircraft to upgrade, arm and customize it.</p>';else if(this.tab==="upgrades")o=r0.map(c=>{let h=i.up[c.id]||0,u=il(e,h);return`<div class="up"><div><b>${c.name}</b><span>${a0(c,e)}</span><div class="pips">${Array.from({length:ki},(d,f)=>`<i class="${f<h?"on":""}"></i>`).join("")}</div></div>
          ${h>=ki?"<em>MAX</em>":`<button class="btn sm ${ce.canAfford(u)?"pri":"disabled"}" data-act="upgrade:${c.id}">\u25C8 ${fi(u)}</button>`}</div>`}).join("");else if(this.tab==="armory"){let c=(h,u,d,f)=>`<h4>${d} <span>${f} pylons</span></h4>`+u.map(m=>{let x=xn[m],p=i[h]===m,g=ce.ownsWeapon(m),y=ce.weaponLocked(m),b=p?"<em>EQUIPPED</em>":g?`<button class="btn sm" data-act="equip:${h}:${m}">EQUIP</button>`:y?`<em class="lk">\u{1F512} Lv ${x.level}</em>`:`<button class="btn sm ${ce.canAfford(x.price)?"pri":"disabled"}" data-act="buyw:${h}:${m}">\u25C8 ${fi(x.price)}</button>`;return`<div class="wp ${p?"eq":""}"><div><b>${x.name}</b><span>${x.desc}</span></div>${b}</div>`}).join("");o=c("a",l0,"PRIMARY \u2014 AIR-TO-AIR",e.hard[0])+c("b",c0,"SECONDARY \u2014 ORDNANCE",e.hard[1])}else{let c={none:"\u2014",star:"\u2605",bolt:"\u26A1",chevron:"\xBB",talon:"///",skull:"\u2620"},h=(u,d,f,m,x)=>`<div class="swatches">${d.map(p=>{let g=m(p.id);return`<button class="sw ${f===p.id?"sel":""}" data-act="look:${u}:${p.id}" title="${p.name}"><i style="${x(p)}">${u==="emblem"?c[p.id]:""}</i><span>${g?p.name:"\u25C8 "+fi(p.price)}</span></button>`}).join("")}</div>`;o=`<h4>PAINT SCHEME</h4>${h("paint",Ls,i.paint,u=>ce.ownsPaint(u),u=>`background:linear-gradient(135deg,${kl(u.c[0])} 0 55%,${kl(u.c[1])} 55% 80%,${kl(u.c[2])} 80%)`)}
        <h4>WINGTIP TRAILS</h4>${h("trail",ks,i.trail,u=>ce.ownsTrail(u),u=>`background:${kl(u.c)}`)}
        <h4>TAIL EMBLEM</h4>${h("emblem",sl,i.emblem,u=>ce.ownsEmblem(u),u=>"background:#1b2530;")}`}let l;return t?l=e.id===ce.s.current?'<button class="btn big disabled">SELECTED</button>':`<button class="btn big pri" data-act="select:${e.id}">SELECT AIRCRAFT</button>`:n?l=`<button class="btn big disabled">\u{1F512} REQUIRES HANGAR LEVEL ${Aa[e.tier]}</button>`:l=`<button class="btn big ${ce.canAfford(e.price)?"pri":"disabled"}" data-act="buyjet:${e.id}">BUY \xB7 \u25C8 ${fi(e.price)}</button>`,`${this.topbar("HANGAR")}
      <div class="jets">${r}</div>
      <div class="panel side">
        <div class="jh"><b>${e.name}</b><span class="tier t${e.tier}">TIER ${Qu[e.tier]}</span><i>${e.role}</i></div>
        <div class="tabs">${a.map(([c,h])=>`<button class="${this.tab===c?"sel":""}" data-act="tab:${c}">${h}</button>`).join("")}</div>
        <div class="scroll body">${o}</div>
        ${l}
      </div>`}vPromo(){let e=ce.s.cheats,t=[e.allJets&&"All aircraft",e.allMissions&&"All missions",e.infinite&&"Infinite credits",e.allGear&&"Full arsenal",e.god&&"Invulnerable",e.ammo&&"Unlimited ammo"].filter(Boolean);return`${this.topbar("PROMO CODE")}<div class="panel brief">
      <h2>Redeem a code</h2><p>Enter a promo code to unlock rewards.</p>
      <div class="promo"><input id="promoIn" type="text" maxlength="24" placeholder="ENTER CODE" autocomplete="off" autocapitalize="characters" spellcheck="false"><button class="btn pri" data-act="redeem">REDEEM</button></div>
      ${this.promoMsg?`<div class="pmsg ${this.promoMsg.ok?"ok":"bad"}">${this.promoMsg.ok?"\u2714":"\u2716"} ${this.promoMsg.msg}</div>`:""}
      <div class="active"><span class="lbl">ACTIVE</span> ${t.length?t.map(n=>`<em>${n}</em>`).join(""):"<i>none</i>"}</div>
    </div>`}vSettings(){let e=ce.s.settings,t=(i,r,a)=>`<div class="set"><div><b>${r}</b><span>${a}</span></div><button class="tog ${e[i]?"on":""}" data-act="toggle:${i}">${e[i]?"ON":"OFF"}</button></div>`,n=(i,r,a,o)=>`<div class="set"><div><b>${r}</b><span>${a}</span></div><div class="chips">${o.map(([l,c])=>`<button class="chip ${String(e[i])===String(l)?"sel":""}" data-act="setv:${i}:${l}">${c}</button>`).join("")}</div></div>`;return`${this.topbar("SETTINGS")}<div class="panel brief scroll">
      ${n("difficulty","Campaign difficulty","Enemy pilot skill and damage you take in campaign missions.",[["easy","Easy"],["normal","Normal"],["hard","Hard"]])}
      ${n("speed","Speed control","Afterburner & brake: the jet cruises by itself, AFTERBURNER burns a recharging fuel bar, BRAKE slows down. Manual throttle: you set engine power yourself with the slider (Shift/Ctrl on PC).",[["boost","Afterburner & brake"],["throttle","Manual throttle"]])}
      <div class="set"><div><b>Flying</b><span>Move the stick and the jet banks fully into the turn; push it hard down and it flips inverted and pulls. Hold it back for a loop, let go and it rolls upright. Swipe the right side of the screen to look around.</span></div></div>
      ${t("invertY","Invert pitch","Default: stick/S key back = nose up.")}
      ${t("mouse","Mouse steering","PC: steer with the mouse position instead of keys.")}
      ${n("sens","Stick sensitivity","Touch stick and mouse response.",[[.7,"Low"],[1,"Normal"],[1.3,"High"]])}
      ${n("touch","Touch controls","On-screen stick and buttons.",[["auto","Auto"],["on","On"],["off","Off"]])}
      ${n("fps","Frame rate","30 keeps the device cool and saves battery. 60 is smoother but runs hotter.",[[30,"30 fps"],[45,"45 fps"],[60,"60 fps"]])}
      ${n("quality","Graphics","High adds volumetric clouds, god rays, reflections and motion blur. Low is the coolest-running option on phones.",[[2,"High"],[1,"Medium"],[0,"Low"]])}
      <div class="set fx"><div><b>Effects</b><span>The Graphics level picks a set. Switch any of them yourself; ground and paint effects apply from the next mission. Fewer effects run cooler.</span></div>
        <div class="fxs">${ul.map(i=>`<button class="chip ${dl(e)[i.id]?"sel":""}" data-act="fx:${i.id}" title="${i.desc}">${i.name}</button>`).join("")}${e.fx&&Object.keys(e.fx).length?'<button class="chip" data-act="fx:reset">\u21BA Reset</button>':""}</div></div>
      ${t("sound","Sound","Engine, weapons and warnings.")}
      <div class="set"><div><b>Controls (PC)</b><span>S climb, W dive \xB7 A/D bank and turn \xB7 Q/E barrel roll \xB7 Shift afterburner, Ctrl throttle down (manual throttle) \xB7 Space gun \xB7 F fire weapon \xB7 R switch weapon \xB7 T target \xB7 G flares \xB7 B brake \xB7 hold V or middle mouse and move the mouse to look around \xB7 C camera \xB7 Esc pause</span></div></div>
      <div class="set"><div><b>Reset progress</b><span>Erase all progress and purchases.</span></div><button class="btn sm red" data-act="reset">RESET</button></div>
    </div>`}showPause(){this.root.className="overlay",this.root.innerHTML=`<div class="panel modal"><h2>PAUSED</h2>
      <button class="btn big pri" data-act="resume">RESUME</button>
      <button class="btn big" data-act="restart">RESTART MISSION</button>
      <button class="btn big" data-act="quit">RETURN TO BASE</button>
      <p class="hint">${this.app.touchOn?"Stick: bank, climb, dive, flip and loop \xB7 swipe the right side to look around \xB7 hold GUN to aim close-up":"S climb \xB7 W dive \xB7 A/D bank \xB7 Q/E barrel roll \xB7 Shift afterburner \xB7 B brake \xB7 Space gun \xB7 F weapon \xB7 R switch \xB7 T target \xB7 G flares \xB7 V look around \xB7 C camera"}</p></div>`}showResult(e){let t=e.mission,n=t.campaign&&e.win?jn[t.index+1]:null,i=t.survival?`SURVIVED ${Math.max(0,e.wave-1)} WAVE${e.wave-1===1?"":"S"}`:t.free?"FLIGHT COMPLETE":e.win?"MISSION ACCOMPLISHED":"MISSION FAILED",r=Math.floor(e.time/60),a=String(Math.floor(e.time%60)).padStart(2,"0");this.root.className="overlay",this.root.innerHTML=`<div class="panel modal result ${e.win?"win":"lose"}">
      <div class="tag">${t.name}</div><h2>${i}</h2>
      ${t.campaign&&e.win?`<div class="bigstars">${J0(e.stars)}</div>`:""}${!e.win&&e.reason&&!t.survival?`<p>${e.reason}</p>`:""}
      <div class="rs"><div><span>Time</span><b>${r}:${a}</b></div><div><span>Air kills</span><b>${e.kills}</b></div><div><span>Ground kills</span><b>${e.ground}</b></div><div><span>Hull</span><b>${Math.round(e.hp*100)}%</b></div></div>
      <div class="rw">EARNED <b>\u25C8 ${fi(e.credits)}</b> \xB7 <b>${fi(e.xp)} XP</b></div>
      ${e.leveled?`<div class="lvup">HANGAR LEVEL ${e.level}! Bonus \u25C8 ${fi(e.bonus)} \u2014 new gear may be available.</div>`:""}
      <div class="btns">${n?`<button class="btn pri big" data-act="mission:${n.id}">NEXT MISSION</button>`:""}
        <button class="btn ${n?"":"pri"} big" data-act="restart">${e.win?"FLY AGAIN":"RETRY"}</button>
        <button class="btn big" data-act="quit">HANGAR</button></div></div>`}on_go(e){Re.click(),e==="hangar"&&(this.jet=ce.s.current,this.tab="overview"),this.go(e)}on_back(){Re.click(),this.back()}on_diff(e){Re.click(),this.diff=e,this.render()}on_mission(e){Re.click(),this.pending=jn.find(t=>t.id===e),this.briefFrom="campaign",this.app.leaveBattle(),this.go("brief")}on_mode(e){Re.click(),this.pending=Pl(e,this.diff,ce.currentJet().tier),this.briefFrom="modes",this.go("brief")}on_special(e,t){Re.click(),this.pending=Ll(e,+t,this.diff,ce.currentJet().tier),this.briefFrom="special",this.go("brief")}on_launch(){Re.click(),this.app.startMission(this.pending)}on_resume(){Re.click(),this.app.resume()}on_restart(){Re.click(),this.app.startMission(this.app.lastMission)}on_quit(){Re.click(),this.app.leaveBattle(),this.go("main")}on_jet(e){Re.click(),this.jet=e,this.render()}on_tab(e){Re.click(),this.tab=e,this.render()}on_select(e){Re.buy(),ce.selectJet(e),this.render()}on_buyjet(e){ce.buyJet(e)?(Re.buy(),ce.selectJet(e),this.toast(`${jt[e].name} added to your hangar`)):(Re.deny(),this.toast("Not enough credits",!0)),this.render()}on_upgrade(e){ce.upgrade(this.jet,e)?Re.buy():(Re.deny(),this.toast("Not enough credits",!0)),this.render()}on_equip(e,t){Re.click(),ce.jetState(this.jet)[e]=t,ce.store(),this.render()}on_buyw(e,t){ce.buy("weapons",t,xn[t].price)?(Re.buy(),ce.jetState(this.jet)[e]=t,ce.store()):(Re.deny(),this.toast("Not enough credits",!0)),this.render()}on_look(e,t){let i={paint:Ls,trail:ks,emblem:sl}[e].find(r=>r.id===t);ce.buy(e+"s",t,i.price)?(Re.click(),ce.jetState(this.jet)[e]=t,ce.store()):(Re.deny(),this.toast("Not enough credits",!0)),this.render()}on_redeem(){let e=Ju("#promoIn");this.promoMsg=ce.redeem(e?e.value:""),this.promoMsg.ok?Re.buy():Re.deny(),this.render()}on_toggle(e){Re.click(),ce.s.settings[e]=!ce.s.settings[e],ce.store(),this.app.applySettings(),this.render()}on_setv(e,t){Re.click(),ce.s.settings[e]=isNaN(+t)?t:+t,ce.store(),this.app.applySettings(),this.render()}on_fx(e){Re.click();let t=ce.s.settings;if(e==="reset")t.fx={};else{let n=dl(t)[e];t.fx={...t.fx||{},[e]:!n};let i=ul.find(r=>r.id===e);t.fx[e]===t.quality>=i.min&&delete t.fx[e],this.toast(`${i.name}: ${n?"off":"on"} \u2014 ${i.desc}`)}ce.store(),this.app.applySettings(),this.render()}on_reset(){this._confirm?(ce.reset(),this._confirm=!1,this.jet=ce.s.current,this.app.applySettings(),this.toast("Progress reset"),this.go("main")):(this._confirm=!0,this.toast("Tap RESET again to confirm",!0),setTimeout(()=>this._confirm=!1,3e3))}};var Nl=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},U_=new Qn(-1,1,1,-1,0,1),ed=class extends ht{constructor(){super(),this.setAttribute("position",new at([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new at([0,2,0,0,2,0],2))}},F_=new ed,Ul=class{constructor(e){this._mesh=new Ae(F_,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,U_)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Q0={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var ep={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new fe(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var $r=class s extends Nl{constructor(e,t,n,i){super(),this.strength=t!==void 0?t:1,this.radius=n,this.threshold=i,this.resolution=e!==void 0?new Se(e.x,e.y):new Se(256,256),this.clearColor=new fe(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new St(r,a,{type:$t}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let d=new St(r,a,{type:$t});d.texture.name="UnrealBloomPass.h"+u,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let f=new St(r,a,{type:$t});f.texture.name="UnrealBloomPass.v"+u,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),a=Math.round(a/2)}let o=ep;this.highPassUniforms=Jo.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new wt({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new Se(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=Q0;this.copyUniforms=Jo.clone(h.uniforms),this.blendMaterial=new wt({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:Jn,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new fe,this.oldClearAlpha=1,this.basic=new yt,this.fsQuad=new Ul(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),i=Math.round(t/2);this.renderTargetBright.setSize(n,i);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,i),this.renderTargetsVertical[r].setSize(n,i),this.separableBlurMaterials[r].uniforms.invSize.value=new Se(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(e,t,n,i,r){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),o=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=a}getSeperableBlurMaterial(e){let t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new wt({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new Se(.5,.5)},direction:{value:new Se(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(e){return new wt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};$r.BlurDirectionX=new Se(1,0);$r.BlurDirectionY=new Se(0,1);var td={type:$t,depthBuffer:!1},nd=`uniform sampler2D tD; uniform mat4 uIP, uIV;
vec3 viewAt(vec2 u){ vec4 p=uIP*vec4(vec3(u,texture2D(tD,u).r)*2.0-1.0,1.0); return p.xyz/p.w; }
float ign(vec2 p){ return fract(52.9829189*fract(dot(p,vec2(0.06711056,0.00583715)))); }`,kn=null;function O_(){if(kn)return kn;let s=32,e=new Uint8Array(s*s*s),t=(i,r,a,o,l)=>{let c=Math.imul((i%o+o)%o,374761393)+Math.imul((r%o+o)%o,668265263)+Math.imul((a%o+o)%o,1274126177)+l*97;return c=Math.imul(c^c>>>13,1103515245),((c^c>>>16)>>>0)/4294967295},n=(i,r,a,o,l)=>{let c=Math.floor(i),h=Math.floor(r),u=Math.floor(a),d=9;for(let f=-1;f<2;f++)for(let m=-1;m<2;m++)for(let x=-1;x<2;x++){let p=c+x,g=h+m,y=u+f,b=(p+t(p,g,y,o,l)-i)**2+(g+t(p,g,y,o,l+1)-r)**2+(y+t(p,g,y,o,l+2)-a)**2;b<d&&(d=b)}return 1-Math.min(1,Math.sqrt(d))};for(let i=0;i<s;i++)for(let r=0;r<s;r++)for(let a=0;a<s;a++){let o=a/s,l=r/s,c=i/s;e[(i*s+r)*s+a]=255*Math.min(1,.66*n(o*4,l*4,c*4,4,1)+.34*n(o*9,l*9,c*9,9,5))}return kn=new fa(e,s,s,s),kn.format=Rs,kn.type=Wn,kn.wrapS=kn.wrapT=kn.wrapR=hn,kn.minFilter=kn.magFilter=Tt,kn.needsUpdate=!0,kn}var B_=`precision highp sampler3D; varying vec2 vUv; uniform sampler3D tV; uniform vec3 uCam; uniform float uFrame;
${nd}${ri}${Fa}
float dens(vec3 p,bool fine){ float h=(p.y-uCloudY.x)/(uCloudY.y-uCloudY.x); if(h<0.0||h>1.0) return 0.0;
  float c=cloudCov(p.xz), top=mix(0.16,1.0,c*c); float d=c*smoothstep(0.0,0.08,h)*smoothstep(top,top*0.35,h); if(d<0.02) return 0.0;
  vec3 q=p/1500.0+vec3(uWind.x*6.0,0.0,0.0); float n=texture(tV,q).r; if(fine) n=n*0.68+texture(tV,q*4.3).r*0.32; return clamp((d-(1.0-n)*0.72)*1.7,0.0,1.0); }
void main(){
  vec3 vp=viewAt(vUv); float zs=length(vp); vec3 dir=normalize((uIV*vec4(vp,0.0)).xyz); if(texture2D(tD,vUv).r>=1.0) zs=1e9;
  float dy=abs(dir.y)<1e-4?1e-4:dir.y, a=(uCloudY.x-uCam.y)/dy, b=(uCloudY.y-uCam.y)/dy, t0=max(min(a,b),0.0), t1=min(min(max(a,b),zs),30000.0);
  if(t1<=t0){ gl_FragColor=vec4(0.0,0.0,0.0,1.0); return; }
  const int N=36; float len=min(t1-t0,16000.0), st=len/float(N), t=t0+st*ign(gl_FragCoord.xy+uFrame*5.588), T=1.0, td=0.0, tw=0.0; vec3 L=vec3(0.0);
  float mu=dot(dir,uSunDir), ph=mix(0.72+0.28*mu*mu, 2.6*pow(max(mu,0.0),14.0)+0.65, 0.62)*(1.0-uHaze.z*0.45);
  vec3 up=skyLut(vec3(dir.x,0.7,dir.z))*0.75+skyLut(vec3(dir.x,0.06,dir.z))*0.35;
  for(int i=0;i<N;i++){ if(T<0.03) break; vec3 p=uCam+dir*t; float d=dens(p,true);
    if(d>0.0){ float o=dens(p+uSunDir*90.0,false)*90.0+dens(p+uSunDir*260.0,false)*200.0+dens(p+uSunDir*620.0,false)*340.0;
      float li=max(exp(-o*0.011),0.26*exp(-o*0.0028)), h=(p.y-uCloudY.x)/(uCloudY.y-uCloudY.x), pw=1.0-exp(-d*7.0)*0.55, e=exp(-d*0.020*st);
      vec3 s=uSunCol*li*ph*pw*2.0+up*(0.35+0.65*h); L+=T*s*(1.0-e); td+=t*T*(1.0-e); tw+=T*(1.0-e); T*=e; }
    t+=st; }
  if(tw>0.0){ vec4 ae=aerial(uCam+dir*(td/tw),uCam); L=L*ae.a+ae.rgb*(1.0-T); }
  gl_FragColor=vec4(L,T);
}`,z_=`varying vec2 vUv; uniform vec2 uPx; ${nd}
void main(){ vec3 p=viewAt(vUv); if(-p.z>420.0){ gl_FragColor=vec4(1.0); return; }
  vec3 r=viewAt(vUv+vec2(uPx.x,0.0))-p, l=p-viewAt(vUv-vec2(uPx.x,0.0)), u=viewAt(vUv+vec2(0.0,uPx.y))-p, d=p-viewAt(vUv-vec2(0.0,uPx.y));
  vec3 n=normalize(cross(abs(r.z)<abs(l.z)?r:l, abs(u.z)<abs(d.z)?u:d)); float R=0.8-p.z*0.022, o=0.0, a=ign(gl_FragCoord.xy)*6.2832; float s=min(R/(-p.z)*0.9,0.12);
  for(int i=0;i<10;i++){ float f=(float(i)+0.5)/10.0; a+=2.3999632; vec2 q=vUv+vec2(cos(a)*uPx.x/uPx.y,sin(a))*s*sqrt(f); vec3 v=viewAt(q)-p; float dd=dot(v,v); o+=max(dot(v,n)/sqrt(dd+1e-4)-0.12,0.0)*smoothstep(R*R*2.0,0.0,dd); }
  gl_FragColor=vec4(mix(clamp(1.0-o*0.24,0.0,1.0),1.0,smoothstep(200.0,420.0,-p.z))); }`,H_=`varying vec2 vUv; uniform sampler2D tD, tC; uniform vec3 uSun; uniform float uAsp, uCl;
void main(){ vec2 d=(uSun.xy-vUv)*0.92; float w=1.0, s=0.0, tw=0.0; float j=fract(52.98*fract(dot(gl_FragCoord.xy,vec2(0.0671,0.00583))));
  for(int i=0;i<24;i++){ vec2 q=vUv+d*(float(i)+j)/24.0; vec2 k=(q-uSun.xy)*vec2(uAsp,1.0); float sky=step(0.99999,texture2D(tD,q).r); if(uCl>0.5) sky*=texture2D(tC,q).a; s+=sky*w*exp(-dot(k,k)*16.0); tw+=w; w*=0.965; }
  gl_FragColor=vec4(s/tw*uSun.z); }`,V_=`varying vec2 vUv; uniform sampler2D tS, tC, tAO, tR; uniform vec4 uOn; uniform vec4 uEx[2]; uniform vec2 uExN; uniform float uT, uAsp, uBlur; uniform vec3 uSunC; uniform vec2 uPx; uniform mat4 uPrev, uJet; uniform vec4 uJetP;
${nd}
float hn(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.0-2.0*f); vec4 h=fract(sin(vec4(dot(i,vec2(127.1,311.7)),dot(i+vec2(1,0),vec2(127.1,311.7)),dot(i+vec2(0,1),vec2(127.1,311.7)),dot(i+vec2(1,1),vec2(127.1,311.7))))*43758.55); return mix(mix(h.x,h.y,f.x),mix(h.z,h.w,f.x),f.y); }
vec3 scene(vec2 u){ vec3 c=min(texture2D(tS,u).rgb,vec3(60.0));
#ifdef AO
  c*=0.25*(texture2D(tAO,u+uPx*vec2(1.0,1.0)).r+texture2D(tAO,u+uPx*vec2(-1.0,1.0)).r+texture2D(tAO,u+uPx*vec2(1.0,-1.0)).r+texture2D(tAO,u-uPx).r);
#endif
#ifdef CLOUDS
  vec4 k=0.4*texture2D(tC,u)+0.15*(texture2D(tC,u+uPx*vec2(1.5,0.7))+texture2D(tC,u+uPx*vec2(-0.7,1.5))+texture2D(tC,u+uPx*vec2(-1.5,-0.7))+texture2D(tC,u+uPx*vec2(0.7,-1.5))); c=c*k.a+k.rgb;
#endif
  return c; }
void main(){ vec2 u=vUv;
#ifdef HAZE
  float onJet=length((uIV*vec4(viewAt(vUv),1.0)).xyz-uJetP.xyz)<uJetP.w?0.12:1.0; // bend the background, not the airframe
  for(int i=0;i<2;i++){ if(uEx[i].z<=0.0) continue; vec2 a=uEx[i].xy, q=(vUv-a)*vec2(uAsp,1.0); float r=uEx[i].z, m=smoothstep(r,0.0,length(q*vec2(1.0,q.y>0.0?0.62:1.25)))*uEx[i].w*onJet;
    if(m>0.0){ float f=11.0/r; u+=(vec2(hn(vUv*f*vec2(uAsp,1.0)+vec2(0.0,-uT*7.0)),hn(vUv*f*1.3*vec2(uAsp,1.0)+vec2(31.0,-uT*9.0)))-0.5)*r*0.012*m; } }
#endif
  vec3 c;
#ifdef MBLUR
  vec4 w=uIV*vec4(viewAt(u),1.0); vec4 pw=length(w.xyz-uJetP.xyz)<uJetP.w?uJet*w:w; vec4 pc=uPrev*pw; vec2 v=(u-(pc.xy/pc.w*0.5+0.5))*uBlur; if(pc.w<=0.0) v=vec2(0.0); float l=length(v); if(l>0.03) v*=0.03/l;
  if(l*uAsp/uPx.x>1.0){ c=vec3(0.0); float j=ign(gl_FragCoord.xy)-0.5; for(int i=0;i<8;i++) c+=scene(u+v*((float(i)+0.5+j)/8.0-0.5)); c/=8.0; } else c=scene(u);
#else
  c=scene(u);
#endif
#ifdef RAYS
  c+=texture2D(tR,u).r*uSunC;
#endif
  gl_FragColor=vec4(c,1.0); }`,G_=`varying vec2 vUv; uniform sampler2D tS; uniform vec3 uLift, uGain; uniform vec4 uP; uniform float uT; ${Pu}
void main(){ vec3 c=filmTone(texture2D(tS,vUv).rgb*uP.x); c=filmGrade(c,uLift,uGain,uP.y,uP.z); vec2 q=vUv-0.5; c*=1.0-uP.w*smoothstep(0.25,0.95,dot(q,q)*2.2);
  c=mix(c*12.92,1.055*pow(max(c,vec3(0.0)),vec3(0.41666))-0.055,step(0.0031308,c)); float n=fract(sin(dot(gl_FragCoord.xy+uT,vec2(12.9898,78.233)))*43758.5453); gl_FragColor=vec4(c+(n-0.5)*0.014,1.0); }`,Dn=new D,tp=new Le,W_={exp:1,lift:[.004,.008,.016],gainC:[1.02,1,.98],sat:1.1,con:.22},Fl=class{constructor(e){this.r=e,this.w=0,this.frame=0,this.prevVP=new Le,this.prevJet=new Le,this.has=!1}setSize(e,t){if(e=Math.max(8,Math.round(e)),t=Math.max(8,Math.round(t)),e===this.w&&t===this.h)return;this.free(),this.w=e,this.h=t,this.rtS=new St(e,t,{type:$t,samples:4,depthTexture:new br(e,t)});let n=e>>1,i=t>>1;this.rtC=new St(n,i,td),this.rtAO=new St(n,i,{depthBuffer:!1}),this.rtR=new St(e>>2,t>>2,td),this.rtH=new St(e,t,td);let r={tD:{value:this.rtS.depthTexture},uIP:{value:new Le},uIV:{value:new Le}},a=new Se(1/n,1/i);this.dep=r,this.mC=ai(B_,{...r,...Dt,...hi,tV:{value:null},uCam:{value:new D},uFrame:{value:0}}),this.mAO=ai(z_,{...r,uPx:{value:a}}),this.mR=ai(H_,{...r,tC:{value:this.rtC.texture},uSun:{value:new D},uAsp:{value:e/t},uCl:{value:0}}),this.mH=ai(V_,{...r,tS:{value:this.rtS.texture},tC:{value:this.rtC.texture},tAO:{value:this.rtAO.texture},tR:{value:this.rtR.texture},uOn:{value:new Ve},uEx:{value:[new Ve,new Ve]},uExN:{value:new Se},uT:{value:0},uAsp:{value:e/t},uBlur:{value:0},uSunC:Dt.uSunCol,uPx:{value:a},uPrev:{value:this.prevVP},uJet:{value:new Le},uJetP:{value:new Ve}}),this.mF=ai(G_,{tS:{value:this.rtH.texture},uLift:{value:new D},uGain:{value:new D},uP:{value:new Ve},uT:{value:0}}),this.bloom=new $r(new Se(n,i),.3,.5,1.25),this.bloom.setSize(e,t)}free(){for(let e of[this.rtS,this.rtC,this.rtAO,this.rtR,this.rtH,this.mC,this.mAO,this.mR,this.mH,this.mF,this.bloom])e&&e.dispose();this.rtS&&this.rtS.depthTexture&&this.rtS.depthTexture.dispose(),this.w=0}render(e,t,n,i){let r=this.r,a=!!n,o=this.frame++%64;r.setRenderTarget(this.rtS),r.clear(),r.render(e,t),r.setRenderTarget(null),this.dep.uIP.value.copy(t.projectionMatrixInverse),this.dep.uIV.value.copy(t.matrixWorld);let l=Ee.clouds&&a,c=Ee.ao,h=Dt.uSunDir.value,u=this.mH.uniforms,d={};if(l&&(this.mC.uniforms.tV.value=O_(),this.mC.uniforms.uCam.value.copy(t.position),this.mC.uniforms.uFrame.value=o%8,oi(r,this.mC,this.rtC),d.CLOUDS=""),c&&(oi(r,this.mAO,this.rtAO),d.AO=""),Ee.rays&&a){Dn.copy(t.position).addScaledVector(h,1e3).project(t);let g=Dn.z<1?Math.max(0,1-Math.max(0,Math.max(Math.abs(Dn.x),Math.abs(Dn.y))-1)*1.4):0;g>.01&&(this.mR.uniforms.uSun.value.set(Dn.x*.5+.5,Dn.y*.5+.5,g*.34*(1-Dt.uHaze.value.z*.8)),this.mR.uniforms.uCl.value=l?1:0,oi(r,this.mR,this.rtR),d.RAYS="")}let f=a?n.player:null;if(f&&Ee.haze&&f.alive&&!f.removed&&f.mesh.visible){let g=f.mesh.rig.flames;d.HAZE="";for(let y=0;y<2;y++){let b=u.uEx.value[y];if(b.set(0,0,0,0),!g[y])continue;g[y].getWorldPosition(Dn).addScaledVector(f.fwd,-2.5);let v=Dn.distanceTo(t.position);Dn.project(t),Dn.z<1&&b.set(Dn.x*.5+.5,Dn.y*.5+.5,(1.7+(f.ab?1.1:0))/v/Math.tan(t.fov*Math.PI/360),.35+f.throttle*.3+(f.ab?.5:0))}}f&&u.uJetP.value.set(f.pos.x,f.pos.y,f.pos.z,f.half*1.5),tp.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),f&&Ee.mblur&&this.has&&i>0&&(d.MBLUR="",u.uBlur.value=Math.min(1,.011/i),u.uJet.value.copy(this.prevJet).multiply(new Le().copy(f.mesh.matrixWorld).invert()));let m=Object.keys(d).join();m!==this.key&&(this.key=m,this.mH.defines=d,this.mH.needsUpdate=!0),u.uT.value=Dt.uTime.value%50,oi(r,this.mH,this.rtH),this.prevVP.copy(tp),f&&this.prevJet.copy(f.mesh.matrixWorld),this.has=!!f,Ee.bloom&&this.bloom.render(r,null,this.rtH,i,!1);let x=Ee.grade&&a?Ur[n.world.todId]:W_,p=this.mF.uniforms;p.uLift.value.set(...x.lift),p.uGain.value.set(...x.gainC),p.uP.value.set(x.exp,Ee.grade?x.sat:1,Ee.grade?x.con:0,Ee.grade?.32:0),p.uT.value=o,oi(r,this.mF,null)}};var Ol=class extends Cn{constructor(){super();let e=new Yt;e.deleteAttribute("uv");let t=new mt({side:Bt}),n=new mt,i=new Ar(16777215,900,28,2);i.position.set(.418,16.199,.3),this.add(i);let r=new Ae(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new Ae(e,n);a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),this.add(a);let o=new Ae(e,n);o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),this.add(o);let l=new Ae(e,n);l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),this.add(l);let c=new Ae(e,n);c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),this.add(c);let h=new Ae(e,n);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);let u=new Ae(e,n);u.position.set(-2.193,-.369,-5.547),u.rotation.set(0,.516,0),u.scale.set(3.875,3.487,2.986),this.add(u);let d=new Ae(e,qr(50));d.position.set(-16.116,14.37,8.208),d.scale.set(.1,2.428,2.739),this.add(d);let f=new Ae(e,qr(50));f.position.set(-16.109,18.021,-8.207),f.scale.set(.1,2.425,2.751),this.add(f);let m=new Ae(e,qr(17));m.position.set(14.904,12.198,-1.832),m.scale.set(.15,4.265,6.331),this.add(m);let x=new Ae(e,qr(43));x.position.set(-.462,8.89,14.52),x.scale.set(4.38,5.441,.088),this.add(x);let p=new Ae(e,qr(20));p.position.set(3.235,11.486,-12.541),p.scale.set(2.5,2,.1),this.add(p);let g=new Ae(e,qr(100));g.position.set(0,20,0),g.scale.set(1,.1,1),this.add(g)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function qr(s){let e=new yt;return e.color.setScalar(s),e}var np=[["p",1],["p",-1],["r",1],["r",-1],["y",1],["y",-1],["flap",1],["brake",1],["open",1],["open",1]],ip=1.15,X_=4,id=class{constructor(e){let t=this.scene=new Cn,n=new Qi(e);t.environment=n.fromScene(new Ol,.04).texture,t.environmentIntensity=.7,n.dispose(),t.background=new fe(659479),t.fog=new ko(659479,45,150),this.camera=new Et(38,1,.5,400);let i=document.createElement("canvas");i.width=i.height=256;let r=i.getContext("2d");r.fillStyle="#1a222b",r.fillRect(0,0,256,256),r.strokeStyle="#263240",r.lineWidth=3,r.strokeRect(0,0,256,256),r.strokeStyle="#3a4a2a",r.lineWidth=6,r.beginPath(),r.moveTo(128,0),r.lineTo(128,60),r.moveTo(128,196),r.lineTo(128,256),r.stroke();let a=new ni(i);a.wrapS=a.wrapT=hn,a.repeat.set(24,24);let o=new Ae(new gn(360,360).rotateX(-Math.PI/2),new mt({map:a,color:9279395,roughness:.5,metalness:.3,envMapIntensity:.35,transparent:!0,opacity:.74}));o.receiveShadow=!0,t.add(o);let l=document.createElement("canvas");l.width=l.height=128;let c=l.getContext("2d"),h=c.createRadialGradient(64,64,0,64,64,64);h.addColorStop(0,"rgba(120,170,220,0.30)"),h.addColorStop(1,"rgba(120,170,220,0)"),c.fillStyle=h,c.fillRect(0,0,128,128);let u=new Ae(new gn(60,60).rotateX(-Math.PI/2),new yt({map:new ni(l),transparent:!0,depthWrite:!1,blending:Jn}));u.position.y=.05,t.add(u);let d=document.createElement("canvas");d.width=d.height=128;let f=d.getContext("2d"),m=f.createRadialGradient(64,64,0,64,64,64);m.addColorStop(0,"rgba(0,0,0,0.6)"),m.addColorStop(.6,"rgba(0,0,0,0.3)"),m.addColorStop(1,"rgba(0,0,0,0)"),f.fillStyle=m,f.fillRect(0,0,128,128),this.shadow=new Ae(new gn(1,1).rotateX(-Math.PI/2),new yt({map:new ni(d),transparent:!0,depthWrite:!1})),this.shadow.position.y=.08;let x=new wr({color:1317925,flatShading:!0}),p=new Ae(new Yt(260,60,2),x);p.position.set(0,30,-70),t.add(p);for(let b=-5;b<=5;b++){let v=new Ae(new Yt(2.5,60,4),x);v.position.set(b*24,30,-68),t.add(v);let C=new Ae(new Yt(10,.8,1),new yt({color:12575743}));C.position.set(b*24+12,36,-68.5),t.add(C)}t.add(new Er(13624575,1712684,.75));let g=new Li(16777215,1.7);g.position.set(10,22,12),t.add(g),g.castShadow=!0,g.shadow.mapSize.setScalar(1024),g.shadow.bias=-4e-4,g.shadow.normalBias=.04,g.shadow.radius=4,Object.assign(g.shadow.camera,{left:-17,right:17,top:17,bottom:-17,near:1,far:70});let y=new Li(16756848,.9);y.position.set(-14,6,-10),t.add(y),this.pivot=new Ft,t.add(this.pivot),this.pivot.add(this.shadow),this.rot=-.7,this.drag=!1,this.shift=0,this.shiftT=0,this.key="",this.W=1,this.H=1}refresh(){this.cur&&this.setJet(...this.cur)}setJet(e,t){t={...t,hi:!0},this.cur=[e,t];let n=e.id+JSON.stringify(t);n!==this.key&&(this.key=n,this.mirror&&(this.pivot.remove(this.mirror),this.mirror=this.sync=null),this.mesh&&(this.pivot.remove(this.mesh),this.mesh.userData.real||this.mesh.traverse(i=>i.geometry&&i.geometry.dispose())),this.mesh=Us(e,t),this.mesh.position.y=2.6+e.shape.R,this.shadow.scale.set(e.shape.wing.span*2.6,1,e.shape.L*1.25),this.t=this.cur&&this.jetId===e.id?this.t:-1.2,this.jetId=e.id,ka(this.mesh,12),this.flex(.001),this.pivot.add(this.mesh),Ee.q>=1&&(this.mirror=this.mesh.clone(!0),this.mirror.scale.y=-1,this.mirror.position.y=-this.mesh.position.y,this.mirror.traverse(i=>{i.castShadow=i.receiveShadow=!1}),this.pivot.add(this.mirror),this.sync=F0(this.mesh,this.mirror)),this.L=e.shape.L)}flex(e){let t={p:0,r:0,y:0,flap:0,brake:0,open:.1},n=np.length*ip;this.t+=e,this.t>n+X_&&(this.t=0);let i=this.t>=0&&np[Math.floor(this.t/ip)];i&&(t[i[0]]=i[1]),Da(this.mesh,t,e*.45),Na(this.mesh,.15+.85*Math.max(0,this.mesh.rig.open-.15),!1),this.sync&&this.sync()}update(e){this.mesh&&this.flex(e),this.drag||(this.rot+=e*.22),this.pivot.rotation.y=this.rot,this.shift+=(this.shiftT-this.shift)*Math.min(1,e*5);let t=(this.L||15)*1.55+9;this.camera.position.set(0,t*.26,t),this.camera.lookAt(0,2.8,0),this.camera.setViewOffset(this.W,this.H,-this.shift*this.W,-this.H*.03,this.W,this.H)}resize(e,t){this.W=e,this.H=t,this.camera.aspect=e/t,this.camera.fov=e/t<1.5?46:38,this.camera.updateProjectionMatrix()}},sd=class{constructor(){ce.load(),this.canvas=document.getElementById("gl"),this.renderer=new Lo({canvas:this.canvas,antialias:!0,powerPreference:"ontouchstart"in window?"default":"high-performance"}),this.renderer.toneMapping=Lh,this.renderer.shadowMap.type=Ph,this.post=null,this.resScale=1,this.slow=0,this.quick=0,Iu(ce.s.settings),this.hud=new Al(document.getElementById("hud")),this.input=new Cl,this.input.bind(this.canvas,document.body),this.hangar=new id(this.renderer),this.ui=new Dl(this),this.state="menu",this.game=null,this.lastMission=null,this.touchEl=document.getElementById("touch"),this.pauseBtn=document.getElementById("pauseBtn");let e=0;this.canvas.addEventListener("pointerdown",n=>{this.state==="menu"&&(this.hangar.drag=!0,e=n.clientX)}),window.addEventListener("pointermove",n=>{this.hangar.drag&&(this.hangar.rot+=(n.clientX-e)*.01,e=n.clientX)}),window.addEventListener("pointerup",()=>{this.hangar.drag=!1}),window.addEventListener("pointerdown",()=>Re.unlock(),{passive:!0}),window.addEventListener("keydown",()=>Re.unlock()),window.addEventListener("resize",()=>this.resize()),document.addEventListener("visibilitychange",()=>{document.hidden&&this.state==="play"&&this.pause()}),window.onAndroidBack=()=>this.state==="play"?(this.pause(),"handled"):this.state==="pause"?(this.resume(),"handled"):this.state==="result"?(this.ui.on_quit(),"handled"):this.ui.back()?"handled":"exit",this.applySettings(),this.resize(),this.ui.go("main"),this.last=performance.now(),this.fpsT=0,this.frames=0,this.fps=60;let t=n=>{requestAnimationFrame(t),this.frame(n)};requestAnimationFrame(t)}applySettings(){let e=ce.s.settings;Re.setEnabled(e.sound);let t=this.input.isTouch?e.quality>=2?1.4:e.quality>=1?1.2:1:e.quality>=1?2:1.25;this.baseRatio=Math.min(window.devicePixelRatio||1,t),this.resScale=1,this.renderer.setPixelRatio(this.baseRatio),Iu(e),this.renderer.shadowMap.enabled=!!Ee.shadow,this.frameGap=1e3/(e.fps||30)-2,Ee.post&&!this.post?this.post=new Fl(this.renderer):!Ee.post&&this.post&&(this.post.free(),this.post=null),this.hangar.key="",this.hangar.refresh(),this.resize(),this.updateControlsVisibility()}updateControlsVisibility(){document.body.classList.toggle("easy",(ce.s.settings.speed||"boost")==="boost");let e=ce.s.settings,t=this.state==="play",n=e.touch==="on"||e.touch==="auto"&&this.input.isTouch;this.touchOn=n,this.touchEl.style.display=t&&n?"block":"none",this.pauseBtn.style.display=t?"block":"none",this.input.active=t}resize(){let e=window.innerWidth,t=window.innerHeight;this.renderer.setSize(e,t,!1),this.post&&this.post.setSize(e*this.renderer.getPixelRatio(),t*this.renderer.getPixelRatio()),this.hud.resize(e,t),this.hangar.resize(e,t),this.game&&this.game.resize(e,t)}showJet(e,t){let n=jt[e]||Xn[0],i=ce.jetState(e);this.hangar.setJet(n,{paint:i.paint,emblem:i.emblem}),this.hangar.shiftT=t}startMission(e){e&&(this.leaveBattle(),this.lastMission=e,this.ui.hide(),this.input.reset(),ce.s.stats.sorties++,ce.store(),this.game=new El(e,ce,t=>this.finish(t),this.renderer),this.game.resize(window.innerWidth,window.innerHeight),this.state="play",this.updateControlsVisibility())}leaveBattle(){this.game&&(this.game.dispose(),this.game=null),this.state="menu",this.hud.clear(),this.updateControlsVisibility()}pause(){this.state!=="play"||this.game.ended||(this.state="pause",Re.engineSet(0,!1,0),this.updateControlsVisibility(),this.ui.showPause())}resume(){this.state==="pause"&&(this.state="play",this.ui.hide(),this.input.reset(),this.input.throttle=this.game.player.throttle,this.updateControlsVisibility())}finish(e){let t=this.game.mission,n=t.tier||1,i=t.mult||1,r=(e.kills*350+e.ground*180)*n,a=e.kills*60+e.ground*30,o=0,l=0;if(t.free)o=r*.2,l=a*.2,e.win=!0;else if(t.survival){let h=Math.max(0,e.wave-1);o=h*1400*i*(.7+.3*n)+r,l=h*140*i+a,e.win=h>0,h>ce.s.stats.bestWave&&(ce.s.stats.bestWave=h)}else if(e.win){let h=t.campaign&&ce.stars(t.id)?.5:1;o=t.reward.credits*h+r,l=t.reward.xp*h+a,t.campaign&&ce.setStars(t.id,e.stars),t.special&&(ce.s.special[t.special]=(ce.s.special[t.special]||0)+1),ce.s.stats.wins++}else o=r*.4,l=a*.4;ce.s.stats.kills+=e.kills,ce.s.stats.ground+=e.ground,o=Math.round(o),l=Math.round(l);let c=ce.earn(o,l);Object.assign(e,{mission:t,credits:o,xp:l},c),this.state="result",this.updateControlsVisibility(),Re.engineStop(),e.win?Re.win():Re.lose(),this.ui.showResult(e)}draw(e,t,n,i){n&&n.world.renderReflection(this.renderer,e,t),this.post?this.post.render(e,t,n,i):(this.renderer.toneMappingExposure=I0(n&&n.world.todId),this.renderer.render(e,t))}adapt(e){if(this.lockRes)return;let t=this.frameGap+2;this.slow=e>t*1.45?this.slow+1:Math.max(0,this.slow-.5),this.quick=e<t*1.15?this.quick+1:0;let n=this.resScale;this.slow>24?n=Math.max(.6,n-.13):this.quick>420&&n<1&&(n=Math.min(1,n+.13)),n!==this.resScale&&(this.resScale=n,this.slow=this.quick=0,this.renderer.setPixelRatio(this.baseRatio*n),this.resize())}frame(e){if(e-this.last<this.frameGap)return;this.state==="play"&&this.adapt(e-this.last);let t=Math.min(.06,(e-this.last)/1e3)||.016;if(this.last=e,this.frames++,this.fpsT+=t,this.fpsT>=1&&(this.fps=this.frames/this.fpsT,this.frames=0,this.fpsT=0),this.state==="menu"){this.hangar.update(t),this.draw(this.hangar.scene,this.hangar.camera,null,t);return}let n=this.game;if(this.state==="play"){let i=this.input.read(t,ce.s.settings);i.pause?this.pause():n.update(t,i)}this.draw(n.scene,n.camera,n,this.state==="play"?t:0),this.state==="result"?this.hud.clear():this.hud.draw(n,this.state==="play"?t:0,this.touchOn)}};window.addEventListener("DOMContentLoaded",async()=>{let s=document.getElementById("boot"),e=t=>new Promise(n=>setTimeout(n,t));await Promise.race([s.firstElementChild.decode().catch(()=>{}),e(800)]),await Promise.race([new Promise(t=>requestAnimationFrame(()=>requestAnimationFrame(t))),e(200)]);try{await E0(t=>jt[t]?jt[t].shape.L:0)}catch{}try{window.app=new sd,window.__dbg={gfx:Ee,poseJet:Da,burnJet:Na,JET_BY_ID:jt,buildBig:pl,AIPilot:Bs,CAMPAIGN:jn,buildMode:Pl,buildSpecial:Ll,save:ce,canyonCenter:Nt},requestAnimationFrame(()=>requestAnimationFrame(()=>{s.className="off",setTimeout(()=>s.remove(),700)}))}catch(t){throw s.remove(),document.body.insertAdjacentHTML("beforeend",`<div style="position:fixed;inset:0;display:flex;align-items:center;justify-content:center;color:#fff;font:16px sans-serif;padding:24px;text-align:center;background:#0a1017">This device could not start the 3D renderer (WebGL).<br>${String(t&&t.message||t)}</div>`),t}});})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
