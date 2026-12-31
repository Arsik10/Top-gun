(()=>{var fh="170";var L0=0,Xu=1,k0=2;var hf=1,ph=2,_i=3,Rn=0,Ot=1,Nt=2,qi=0,Yi=1,Kn=2,$u=3,qu=4,D0=5,_s=100,N0=101,U0=102,F0=103,O0=104,B0=200,z0=201,H0=202,V0=203,tc=204,nc=205,G0=206,W0=207,X0=208,$0=209,q0=210,Y0=211,Z0=212,j0=213,K0=214,ic=0,sc=1,rc=2,rr=3,ac=4,oc=5,lc=6,cc=7,Do=0,J0=1,Q0=2,Zi=0,ep=1,tp=2,np=3,ip=4,mh=5,sp=6,rp=7,Yu="attached",ap="detached",uf=300,ar=301,or=302,hc=303,uc=304,No=306,cn=1e3,Mi=1001,ta=1002,sn=1003,gh=1004;var er=1005;var St=1006,Kr=1007;var ln=1008;var Gn=1009,df=1010,ff=1011,na=1012,xh=1013,Ss=1014,Hn=1015,qt=1016,vh=1017,yh=1018,lr=1020,pf=35902,mf=1021,gf=1022,nn=1023,xf=1024,vf=1025,nr=1026,cr=1027,Ts=1028,_h=1029,yf=1030,bh=1031;var Mh=1033,ro=33776,ao=33777,oo=33778,lo=33779,dc=35840,fc=35841,pc=35842,mc=35843,gc=36196,xc=37492,vc=37496,yc=37808,_c=37809,bc=37810,Mc=37811,Sc=37812,wc=37813,Tc=37814,Ec=37815,Ac=37816,Rc=37817,Cc=37818,Ic=37819,Pc=37820,Lc=37821,co=36492,kc=36494,Dc=36495,_f=36283,Nc=36284,Uc=36285,Fc=36286;var hr=2300,ur=2301,Sl=2302,Zu=2400,ju=2401,Ku=2402,op=2500;var bf=0,Uo=1,pa=2,lp=3200,cp=3201;var Fo=0,hp=1,Xi="",Ct="srgb",rn="srgb-linear",Oo="linear",ft="srgb";var Bs=7680;var Ju=519,up=512,dp=513,fp=514,Mf=515,pp=516,mp=517,gp=518,xp=519,Oc=35044,Bo=35048;var Qu="300 es",Si=2e3,ho=2001,ji=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let i=this._listeners[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,e);e.target=null}}},en=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ed=1234567,Jr=Math.PI/180,dr=180/Math.PI;function Vn(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(en[s&255]+en[s>>8&255]+en[s>>16&255]+en[s>>24&255]+"-"+en[e&255]+en[e>>8&255]+"-"+en[e>>16&15|64]+en[e>>24&255]+"-"+en[t&63|128]+en[t>>8&255]+"-"+en[t>>16&255]+en[t>>24&255]+en[n&255]+en[n>>8&255]+en[n>>16&255]+en[n>>24&255]).toLowerCase()}function Xt(s,e,t){return Math.max(e,Math.min(t,s))}function Sh(s,e){return(s%e+e)%e}function vp(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function yp(s,e,t){return s!==e?(t-s)/(e-s):0}function Qr(s,e,t){return(1-t)*s+t*e}function _p(s,e,t,n){return Qr(s,e,1-Math.exp(-t*n))}function bp(s,e=1){return e-Math.abs(Sh(s,e*2)-e)}function Mp(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function Sp(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function wp(s,e){return s+Math.floor(Math.random()*(e-s+1))}function Tp(s,e){return s+Math.random()*(e-s)}function Ep(s){return s*(.5-Math.random())}function Ap(s){s!==void 0&&(ed=s);let e=ed+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Rp(s){return s*Jr}function Cp(s){return s*dr}function Ip(s){return(s&s-1)===0&&s!==0}function Pp(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Lp(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function kp(s,e,t,n,i){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),d=a((e-n)/2),f=r((n-e)/2),p=a((n-e)/2);switch(i){case"XYX":s.set(o*h,l*u,l*d,o*c);break;case"YZY":s.set(l*d,o*h,l*u,o*c);break;case"ZXZ":s.set(l*u,l*d,o*h,o*c);break;case"XZX":s.set(o*h,l*p,l*f,o*c);break;case"YXY":s.set(l*f,o*h,l*p,o*c);break;case"ZYZ":s.set(l*p,l*f,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function zn(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function ut(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var Sf={DEG2RAD:Jr,RAD2DEG:dr,generateUUID:Vn,clamp:Xt,euclideanModulo:Sh,mapLinear:vp,inverseLerp:yp,lerp:Qr,damp:_p,pingpong:bp,smoothstep:Mp,smootherstep:Sp,randInt:wp,randFloat:Tp,randFloatSpread:Ep,seededRandom:Ap,degToRad:Rp,radToDeg:Cp,isPowerOfTwo:Ip,ceilPowerOfTwo:Pp,floorPowerOfTwo:Lp,setQuaternionFromProperEuler:kp,normalize:ut,denormalize:zn},Me=class s{constructor(e=0,t=0){s.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Xt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*i+e.x,this.y=r*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},je=class s{constructor(e,t,n,i,r,a,o,l,c){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,l,c)}set(e,t,n,i,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=i,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],p=n[8],x=i[0],g=i[3],m=i[6],_=i[1],b=i[4],y=i[7],I=i[2],A=i[5],R=i[8];return r[0]=a*x+o*_+l*I,r[3]=a*g+o*b+l*A,r[6]=a*m+o*y+l*R,r[1]=c*x+h*_+u*I,r[4]=c*g+h*b+u*A,r[7]=c*m+h*y+u*R,r[2]=d*x+f*_+p*I,r[5]=d*g+f*b+p*A,r[8]=d*m+f*y+p*R,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+i*r*c-i*a*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,p=t*u+n*d+i*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return e[0]=u*x,e[1]=(i*c-h*n)*x,e[2]=(o*n-i*a)*x,e[3]=d*x,e[4]=(h*t-i*l)*x,e[5]=(i*r-o*t)*x,e[6]=f*x,e[7]=(n*l-c*t)*x,e[8]=(a*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-i*c,i*l,-i*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(wl.makeScale(e,t)),this}rotate(e){return this.premultiply(wl.makeRotation(-e)),this}translate(e,t){return this.premultiply(wl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},wl=new je;function wf(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function ia(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Dp(){let s=ia("canvas");return s.style.display="block",s}var td={};function Zr(s){s in td||(td[s]=!0,console.warn(s))}function Np(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function Up(s){let e=s.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Fp(s){let e=s.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var tt={enabled:!0,workingColorSpace:rn,spaces:{},convert:function(s,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===ft&&(s.r=wi(s.r),s.g=wi(s.g),s.b=wi(s.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(s.applyMatrix3(this.spaces[e].toXYZ),s.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===ft&&(s.r=ir(s.r),s.g=ir(s.g),s.b=ir(s.b))),s},fromWorkingColorSpace:function(s,e){return this.convert(s,this.workingColorSpace,e)},toWorkingColorSpace:function(s,e){return this.convert(s,e,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Xi?Oo:this.spaces[s].transfer},getLuminanceCoefficients:function(s,e=this.workingColorSpace){return s.fromArray(this.spaces[e].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,e,t){return s.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function wi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function ir(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var nd=[.64,.33,.3,.6,.15,.06],id=[.2126,.7152,.0722],sd=[.3127,.329],rd=new je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ad=new je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);tt.define({[rn]:{primaries:nd,whitePoint:sd,transfer:Oo,toXYZ:rd,fromXYZ:ad,luminanceCoefficients:id,workingColorSpaceConfig:{unpackColorSpace:Ct},outputColorSpaceConfig:{drawingBufferColorSpace:Ct}},[Ct]:{primaries:nd,whitePoint:sd,transfer:ft,toXYZ:rd,fromXYZ:ad,luminanceCoefficients:id,outputColorSpaceConfig:{drawingBufferColorSpace:Ct}}});var zs,Bc=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement=="undefined")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{zs===void 0&&(zs=ia("canvas")),zs.width=e.width,zs.height=e.height;let n=zs.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=zs}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement!="undefined"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&e instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&e instanceof ImageBitmap){let t=ia("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=wi(r[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(wi(t[n]/255)*255):t[n]=wi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Op=0,uo=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Op++}),this.uuid=Vn(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(Tl(i[a].image)):r.push(Tl(i[a]))}else r=Tl(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function Tl(s){return typeof HTMLImageElement!="undefined"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&s instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&s instanceof ImageBitmap?Bc.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Bp=0,$t=class s extends ji{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=Mi,i=Mi,r=St,a=ln,o=nn,l=Gn,c=s.DEFAULT_ANISOTROPY,h=Xi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Bp++}),this.uuid=Vn(),this.name="",this.source=new uo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Me(0,0),this.repeat=new Me(1,1),this.center=new Me(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new je,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==uf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case cn:e.x=e.x-Math.floor(e.x);break;case Mi:e.x=e.x<0?0:1;break;case ta:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case cn:e.y=e.y-Math.floor(e.y);break;case Mi:e.y=e.y<0?0:1;break;case ta:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};$t.DEFAULT_IMAGE=null;$t.DEFAULT_MAPPING=uf;$t.DEFAULT_ANISOTROPY=1;var ze=class s{constructor(e=0,t=0,n=0,i=1){s.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],p=l[9],x=l[2],g=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(p+g)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(c+1)/2,y=(f+1)/2,I=(m+1)/2,A=(h+d)/4,R=(u+x)/4,E=(p+g)/4;return b>y&&b>I?b<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(b),i=A/n,r=R/n):y>I?y<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(y),n=A/i,r=E/i):I<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(I),n=R/r,i=E/r),this.set(n,i,r,t),this}let _=Math.sqrt((g-p)*(g-p)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(_)<.001&&(_=1),this.x=(g-p)/_,this.y=(u-x)/_,this.z=(d-h)/_,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},zc=class extends ji{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new ze(0,0,e,t),this.scissorTest=!1,this.viewport=new ze(0,0,e,t);let i={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:St,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new $t(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new uo(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},bt=class extends zc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},fo=class extends $t{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=sn,this.minFilter=sn,this.wrapR=Mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var sa=class extends $t{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=sn,this.minFilter=sn,this.wrapR=Mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ft=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],d=r[a+0],f=r[a+1],p=r[a+2],x=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(o===1){e[t+0]=d,e[t+1]=f,e[t+2]=p,e[t+3]=x;return}if(u!==x||l!==d||c!==f||h!==p){let g=1-o,m=l*d+c*f+h*p+u*x,_=m>=0?1:-1,b=1-m*m;if(b>Number.EPSILON){let I=Math.sqrt(b),A=Math.atan2(I,m*_);g=Math.sin(g*A)/I,o=Math.sin(o*A)/I}let y=o*_;if(l=l*g+d*y,c=c*g+f*y,h=h*g+p*y,u=u*g+x*y,g===1-o){let I=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=I,c*=I,h*=I,u*=I}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,r,a){let o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[a],d=r[a+1],f=r[a+2],p=r[a+3];return e[t]=o*p+h*u+l*f-c*d,e[t+1]=l*p+h*d+c*u-o*f,e[t+2]=c*p+h*f+o*d-l*u,e[t+3]=h*p-o*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),u=o(r/2),d=l(n/2),f=l(i/2),p=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"YZX":this._x=d*h*u+c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u-d*f*p;break;case"XZY":this._x=d*h*u-c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u+d*f*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-i)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(i+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-c)/f,this._x=(i+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-i)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Xt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+i*c-r*l,this._y=i*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,r=this._z,a=this._w,o=a*e._w+n*e._x+i*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=i,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let f=1-t;return this._w=f*a+t*this._w,this._x=f*n+t*this._x,this._y=f*i+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class s{constructor(e=0,t=0,n=0){s.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(od.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(od.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*i-o*n),h=2*(o*t-r*i),u=2*(r*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=i+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return El.copy(this).projectOnVector(e),this.sub(El)}reflect(e){return this.sub(El.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Xt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},El=new F,od=new Ft,pn=class{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Un.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Un.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Un.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Un):Un.fromBufferAttribute(r,a),Un.applyMatrix4(e.matrixWorld),this.expandByPoint(Un);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),La.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),La.copy(n.boundingBox)),La.applyMatrix4(e.matrixWorld),this.union(La)}let i=e.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Un),Un.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Hr),ka.subVectors(this.max,Hr),Hs.subVectors(e.a,Hr),Vs.subVectors(e.b,Hr),Gs.subVectors(e.c,Hr),Bi.subVectors(Vs,Hs),zi.subVectors(Gs,Vs),fs.subVectors(Hs,Gs);let t=[0,-Bi.z,Bi.y,0,-zi.z,zi.y,0,-fs.z,fs.y,Bi.z,0,-Bi.x,zi.z,0,-zi.x,fs.z,0,-fs.x,-Bi.y,Bi.x,0,-zi.y,zi.x,0,-fs.y,fs.x,0];return!Al(t,Hs,Vs,Gs,ka)||(t=[1,0,0,0,1,0,0,0,1],!Al(t,Hs,Vs,Gs,ka))?!1:(Da.crossVectors(Bi,zi),t=[Da.x,Da.y,Da.z],Al(t,Hs,Vs,Gs,ka))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Un).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Un).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(pi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),pi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),pi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),pi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),pi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),pi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),pi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),pi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(pi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},pi=[new F,new F,new F,new F,new F,new F,new F,new F],Un=new F,La=new pn,Hs=new F,Vs=new F,Gs=new F,Bi=new F,zi=new F,fs=new F,Hr=new F,ka=new F,Da=new F,ps=new F;function Al(s,e,t,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){ps.fromArray(s,r);let o=i.x*Math.abs(ps.x)+i.y*Math.abs(ps.y)+i.z*Math.abs(ps.z),l=e.dot(ps),c=t.dot(ps),h=n.dot(ps);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var zp=new pn,Vr=new F,Rl=new F,Mn=class{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):zp.setFromPoints(e).getCenter(n);let i=0;for(let r=0,a=e.length;r<a;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Vr.subVectors(e,this.center);let t=Vr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Vr,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Rl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Vr.copy(e.center).add(Rl)),this.expandByPoint(Vr.copy(e.center).sub(Rl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},mi=new F,Cl=new F,Na=new F,Hi=new F,Il=new F,Ua=new F,Pl=new F,fr=class{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,mi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=mi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(mi.copy(this.origin).addScaledVector(this.direction,t),mi.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Cl.copy(e).add(t).multiplyScalar(.5),Na.copy(t).sub(e).normalize(),Hi.copy(this.origin).sub(Cl);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Na),o=Hi.dot(this.direction),l=-Hi.dot(Na),c=Hi.lengthSq(),h=Math.abs(1-a*a),u,d,f,p;if(h>0)if(u=a*l-o,d=a*o-l,p=r*h,u>=0)if(d>=-p)if(d<=p){let x=1/h;u*=x,d*=x,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-p?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=p?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Cl).addScaledVector(Na,d),f}intersectSphere(e,t){mi.subVectors(e.center,this.origin);let n=mi.dot(this.direction),i=mi.dot(mi)-n*n,r=e.radius*e.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,i=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,i=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,mi)!==null}intersectTriangle(e,t,n,i,r){Il.subVectors(t,e),Ua.subVectors(n,e),Pl.crossVectors(Il,Ua);let a=this.direction.dot(Pl),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Hi.subVectors(this.origin,e);let l=o*this.direction.dot(Ua.crossVectors(Hi,Ua));if(l<0)return null;let c=o*this.direction.dot(Il.cross(Hi));if(c<0||l+c>a)return null;let h=-o*Hi.dot(Pl);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Pe=class s{constructor(e,t,n,i,r,a,o,l,c,h,u,d,f,p,x,g){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,l,c,h,u,d,f,p,x,g)}set(e,t,n,i,r,a,o,l,c,h,u,d,f,p,x,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=i,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=p,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/Ws.setFromMatrixColumn(e,0).length(),r=1/Ws.setFromMatrixColumn(e,1).length(),a=1/Ws.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*h,f=a*u,p=o*h,x=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+p*c,t[5]=d-x*c,t[9]=-o*l,t[2]=x-d*c,t[6]=p+f*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,p=c*h,x=c*u;t[0]=d+x*o,t[4]=p*o-f,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=f*o-p,t[6]=x+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,p=c*h,x=c*u;t[0]=d-x*o,t[4]=-a*u,t[8]=p+f*o,t[1]=f+p*o,t[5]=a*h,t[9]=x-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,f=a*u,p=o*h,x=o*u;t[0]=l*h,t[4]=p*c-f,t[8]=d*c+x,t[1]=l*u,t[5]=x*c+d,t[9]=f*c-p,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,f=a*c,p=o*l,x=o*c;t[0]=l*h,t[4]=x-d*u,t[8]=p*u+f,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*u+p,t[10]=d-x*u}else if(e.order==="XZY"){let d=a*l,f=a*c,p=o*l,x=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+x,t[5]=a*h,t[9]=f*u-p,t[2]=p*u-f,t[6]=o*h,t[10]=x*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Hp,e,Vp)}lookAt(e,t,n){let i=this.elements;return _n.subVectors(e,t),_n.lengthSq()===0&&(_n.z=1),_n.normalize(),Vi.crossVectors(n,_n),Vi.lengthSq()===0&&(Math.abs(n.z)===1?_n.x+=1e-4:_n.z+=1e-4,_n.normalize(),Vi.crossVectors(n,_n)),Vi.normalize(),Fa.crossVectors(_n,Vi),i[0]=Vi.x,i[4]=Fa.x,i[8]=_n.x,i[1]=Vi.y,i[5]=Fa.y,i[9]=_n.y,i[2]=Vi.z,i[6]=Fa.z,i[10]=_n.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],p=n[2],x=n[6],g=n[10],m=n[14],_=n[3],b=n[7],y=n[11],I=n[15],A=i[0],R=i[4],E=i[8],M=i[12],v=i[1],C=i[5],P=i[9],N=i[13],L=i[2],V=i[6],z=i[10],K=i[14],O=i[3],Q=i[7],ae=i[11],de=i[15];return r[0]=a*A+o*v+l*L+c*O,r[4]=a*R+o*C+l*V+c*Q,r[8]=a*E+o*P+l*z+c*ae,r[12]=a*M+o*N+l*K+c*de,r[1]=h*A+u*v+d*L+f*O,r[5]=h*R+u*C+d*V+f*Q,r[9]=h*E+u*P+d*z+f*ae,r[13]=h*M+u*N+d*K+f*de,r[2]=p*A+x*v+g*L+m*O,r[6]=p*R+x*C+g*V+m*Q,r[10]=p*E+x*P+g*z+m*ae,r[14]=p*M+x*N+g*K+m*de,r[3]=_*A+b*v+y*L+I*O,r[7]=_*R+b*C+y*V+I*Q,r[11]=_*E+b*P+y*z+I*ae,r[15]=_*M+b*N+y*K+I*de,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],p=e[3],x=e[7],g=e[11],m=e[15];return p*(+r*l*u-i*c*u-r*o*d+n*c*d+i*o*f-n*l*f)+x*(+t*l*f-t*c*d+r*a*d-i*a*f+i*c*h-r*l*h)+g*(+t*c*u-t*o*f-r*a*u+n*a*f+r*o*h-n*c*h)+m*(-i*o*h-t*l*u+t*o*d+i*a*u-n*a*d+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],p=e[12],x=e[13],g=e[14],m=e[15],_=u*g*c-x*d*c+x*l*f-o*g*f-u*l*m+o*d*m,b=p*d*c-h*g*c-p*l*f+a*g*f+h*l*m-a*d*m,y=h*x*c-p*u*c+p*o*f-a*x*f-h*o*m+a*u*m,I=p*u*l-h*x*l-p*o*d+a*x*d+h*o*g-a*u*g,A=t*_+n*b+i*y+r*I;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/A;return e[0]=_*R,e[1]=(x*d*r-u*g*r-x*i*f+n*g*f+u*i*m-n*d*m)*R,e[2]=(o*g*r-x*l*r+x*i*c-n*g*c-o*i*m+n*l*m)*R,e[3]=(u*l*r-o*d*r-u*i*c+n*d*c+o*i*f-n*l*f)*R,e[4]=b*R,e[5]=(h*g*r-p*d*r+p*i*f-t*g*f-h*i*m+t*d*m)*R,e[6]=(p*l*r-a*g*r-p*i*c+t*g*c+a*i*m-t*l*m)*R,e[7]=(a*d*r-h*l*r+h*i*c-t*d*c-a*i*f+t*l*f)*R,e[8]=y*R,e[9]=(p*u*r-h*x*r-p*n*f+t*x*f+h*n*m-t*u*m)*R,e[10]=(a*x*r-p*o*r+p*n*c-t*x*c-a*n*m+t*o*m)*R,e[11]=(h*o*r-a*u*r-h*n*c+t*u*c+a*n*f-t*o*f)*R,e[12]=I*R,e[13]=(h*x*i-p*u*i+p*n*d-t*x*d-h*n*g+t*u*g)*R,e[14]=(p*o*i-a*x*i-p*n*l+t*x*l+a*n*g-t*o*g)*R,e[15]=(a*u*i-h*o*i+h*n*l-t*u*l-a*n*d+t*o*d)*R,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,a){return this.set(1,n,r,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,p=r*u,x=a*h,g=a*u,m=o*u,_=l*c,b=l*h,y=l*u,I=n.x,A=n.y,R=n.z;return i[0]=(1-(x+m))*I,i[1]=(f+y)*I,i[2]=(p-b)*I,i[3]=0,i[4]=(f-y)*A,i[5]=(1-(d+m))*A,i[6]=(g+_)*A,i[7]=0,i[8]=(p+b)*R,i[9]=(g-_)*R,i[10]=(1-(d+x))*R,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,r=Ws.set(i[0],i[1],i[2]).length(),a=Ws.set(i[4],i[5],i[6]).length(),o=Ws.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],Fn.copy(this);let c=1/r,h=1/a,u=1/o;return Fn.elements[0]*=c,Fn.elements[1]*=c,Fn.elements[2]*=c,Fn.elements[4]*=h,Fn.elements[5]*=h,Fn.elements[6]*=h,Fn.elements[8]*=u,Fn.elements[9]*=u,Fn.elements[10]*=u,t.setFromRotationMatrix(Fn),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,i,r,a,o=Si){let l=this.elements,c=2*r/(t-e),h=2*r/(n-i),u=(t+e)/(t-e),d=(n+i)/(n-i),f,p;if(o===Si)f=-(a+r)/(a-r),p=-2*a*r/(a-r);else if(o===ho)f=-a/(a-r),p=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=p,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,r,a,o=Si){let l=this.elements,c=1/(t-e),h=1/(n-i),u=1/(a-r),d=(t+e)*c,f=(n+i)*h,p,x;if(o===Si)p=(a+r)*u,x=-2*u;else if(o===ho)p=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=x,l[14]=-p,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ws=new F,Fn=new Pe,Hp=new F(0,0,0),Vp=new F(1,1,1),Vi=new F,Fa=new F,_n=new F,ld=new Pe,cd=new Ft,mn=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(Xt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Xt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Xt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Xt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Xt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Xt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ld.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ld,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return cd.setFromEuler(this),this.setFromQuaternion(cd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};mn.DEFAULT_ORDER="XYZ";var po=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Gp=0,hd=new F,Xs=new Ft,gi=new Pe,Oa=new F,Gr=new F,Wp=new F,Xp=new Ft,ud=new F(1,0,0),dd=new F(0,1,0),fd=new F(0,0,1),pd={type:"added"},$p={type:"removed"},$s={type:"childadded",child:null},Ll={type:"childremoved",child:null},Et=class s extends ji{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Gp++}),this.uuid=Vn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new F,t=new mn,n=new Ft,i=new F(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Pe},normalMatrix:{value:new je}}),this.matrix=new Pe,this.matrixWorld=new Pe,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new po,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Xs.setFromAxisAngle(e,t),this.quaternion.multiply(Xs),this}rotateOnWorldAxis(e,t){return Xs.setFromAxisAngle(e,t),this.quaternion.premultiply(Xs),this}rotateX(e){return this.rotateOnAxis(ud,e)}rotateY(e){return this.rotateOnAxis(dd,e)}rotateZ(e){return this.rotateOnAxis(fd,e)}translateOnAxis(e,t){return hd.copy(e).applyQuaternion(this.quaternion),this.position.add(hd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ud,e)}translateY(e){return this.translateOnAxis(dd,e)}translateZ(e){return this.translateOnAxis(fd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(gi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Oa.copy(e):Oa.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Gr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?gi.lookAt(Gr,Oa,this.up):gi.lookAt(Oa,Gr,this.up),this.quaternion.setFromRotationMatrix(gi),i&&(gi.extractRotation(i.matrixWorld),Xs.setFromRotationMatrix(gi),this.quaternion.premultiply(Xs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(pd),$s.child=e,this.dispatchEvent($s),$s.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent($p),Ll.child=e,this.dispatchEvent(Ll),Ll.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),gi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),gi.multiply(e.parent.matrixWorld)),e.applyMatrix4(gi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(pd),$s.child=e,this.dispatchEvent($s),$s.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gr,e,Wp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gr,Xp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));i.material=o}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),p=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=i,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};Et.DEFAULT_UP=new F(0,1,0);Et.DEFAULT_MATRIX_AUTO_UPDATE=!0;Et.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var On=new F,xi=new F,kl=new F,vi=new F,qs=new F,Ys=new F,md=new F,Dl=new F,Nl=new F,Ul=new F,Fl=new ze,Ol=new ze,Bl=new ze,bs=class s{constructor(e=new F,t=new F,n=new F){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),On.subVectors(e,t),i.cross(On);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){On.subVectors(i,t),xi.subVectors(n,t),kl.subVectors(e,t);let a=On.dot(On),o=On.dot(xi),l=On.dot(kl),c=xi.dot(xi),h=xi.dot(kl),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,p=(a*h-o*l)*d;return r.set(1-f-p,p,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,vi)===null?!1:vi.x>=0&&vi.y>=0&&vi.x+vi.y<=1}static getInterpolation(e,t,n,i,r,a,o,l){return this.getBarycoord(e,t,n,i,vi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,vi.x),l.addScaledVector(a,vi.y),l.addScaledVector(o,vi.z),l)}static getInterpolatedAttribute(e,t,n,i,r,a){return Fl.setScalar(0),Ol.setScalar(0),Bl.setScalar(0),Fl.fromBufferAttribute(e,t),Ol.fromBufferAttribute(e,n),Bl.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(Fl,r.x),a.addScaledVector(Ol,r.y),a.addScaledVector(Bl,r.z),a}static isFrontFacing(e,t,n,i){return On.subVectors(n,t),xi.subVectors(e,t),On.cross(xi).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return On.subVectors(this.c,this.b),xi.subVectors(this.a,this.b),On.cross(xi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,a,o;qs.subVectors(i,n),Ys.subVectors(r,n),Dl.subVectors(e,n);let l=qs.dot(Dl),c=Ys.dot(Dl);if(l<=0&&c<=0)return t.copy(n);Nl.subVectors(e,i);let h=qs.dot(Nl),u=Ys.dot(Nl);if(h>=0&&u<=h)return t.copy(i);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector(qs,a);Ul.subVectors(e,r);let f=qs.dot(Ul),p=Ys.dot(Ul);if(p>=0&&f<=p)return t.copy(r);let x=f*c-l*p;if(x<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Ys,o);let g=h*p-f*u;if(g<=0&&u-h>=0&&f-p>=0)return md.subVectors(r,i),o=(u-h)/(u-h+(f-p)),t.copy(i).addScaledVector(md,o);let m=1/(g+x+d);return a=x*m,o=d*m,t.copy(n).addScaledVector(qs,a).addScaledVector(Ys,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Tf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Gi={h:0,s:0,l:0},Ba={h:0,s:0,l:0};function zl(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var ue=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ct){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,tt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=tt.workingColorSpace){return this.r=e,this.g=t,this.b=n,tt.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=tt.workingColorSpace){if(e=Sh(e,1),t=Xt(t,0,1),n=Xt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=zl(a,r,e+1/3),this.g=zl(a,r,e),this.b=zl(a,r,e-1/3)}return tt.toWorkingColorSpace(this,i),this}setStyle(e,t=Ct){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ct){let n=Tf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=wi(e.r),this.g=wi(e.g),this.b=wi(e.b),this}copyLinearToSRGB(e){return this.r=ir(e.r),this.g=ir(e.g),this.b=ir(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ct){return tt.fromWorkingColorSpace(tn.copy(this),e),Math.round(Xt(tn.r*255,0,255))*65536+Math.round(Xt(tn.g*255,0,255))*256+Math.round(Xt(tn.b*255,0,255))}getHexString(e=Ct){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=tt.workingColorSpace){tt.fromWorkingColorSpace(tn.copy(this),t);let n=tn.r,i=tn.g,r=tn.b,a=Math.max(n,i,r),o=Math.min(n,i,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=tt.workingColorSpace){return tt.fromWorkingColorSpace(tn.copy(this),t),e.r=tn.r,e.g=tn.g,e.b=tn.b,e}getStyle(e=Ct){tt.fromWorkingColorSpace(tn.copy(this),e);let t=tn.r,n=tn.g,i=tn.b;return e!==Ct?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Gi),this.setHSL(Gi.h+e,Gi.s+t,Gi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Gi),e.getHSL(Ba);let n=Qr(Gi.h,Ba.h,t),i=Qr(Gi.s,Ba.s,t),r=Qr(Gi.l,Ba.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},tn=new ue;ue.NAMES=Tf;var qp=0,hn=class extends ji{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:qp++}),this.uuid=Vn(),this.name="",this.blending=Yi,this.side=Rn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=tc,this.blendDst=nc,this.blendEquation=_s,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ue(0,0,0),this.blendAlpha=0,this.depthFunc=rr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ju,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Bs,this.stencilZFail=Bs,this.stencilZPass=Bs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Yi&&(n.blending=this.blending),this.side!==Rn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==tc&&(n.blendSrc=this.blendSrc),this.blendDst!==nc&&(n.blendDst=this.blendDst),this.blendEquation!==_s&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==rr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ju&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Bs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Bs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Bs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=i(e.textures),a=i(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Mt=class extends hn{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.combine=Do,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},bi=Yp();function Yp(){let s=new ArrayBuffer(4),e=new Float32Array(s),t=new Uint32Array(s),n=new Uint32Array(512),i=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,i[l]=24,i[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,i[l]=-c-1,i[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,i[l]=13,i[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,i[l]=24,i[l|256]=24):(n[l]=31744,n[l|256]=64512,i[l]=13,i[l|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;!(c&8388608);)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:i,mantissaTable:r,exponentTable:a,offsetTable:o}}function Zp(s){Math.abs(s)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),s=Xt(s,-65504,65504),bi.floatView[0]=s;let e=bi.uint32View[0],t=e>>23&511;return bi.baseTable[t]+((e&8388607)>>bi.shiftTable[t])}function jp(s){let e=s>>10;return bi.uint32View[0]=bi.mantissaTable[bi.offsetTable[e]+(s&1023)]+bi.exponentTable[e],bi.floatView[0]}var Ef={toHalfFloat:Zp,fromHalfFloat:jp},Dt=new F,za=new Me,Qe=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Oc,this.updateRanges=[],this.gpuType=Hn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)za.fromBufferAttribute(this,t),za.applyMatrix3(e),this.setXY(t,za.x,za.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.applyMatrix3(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.applyMatrix4(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.applyNormalMatrix(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.transformDirection(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=zn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ut(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=zn(t,this.array)),t}setX(e,t){return this.normalized&&(t=ut(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=zn(t,this.array)),t}setY(e,t){return this.normalized&&(t=ut(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=zn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ut(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=zn(t,this.array)),t}setW(e,t){return this.normalized&&(t=ut(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=ut(t,this.array),n=ut(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=ut(t,this.array),n=ut(n,this.array),i=ut(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=ut(t,this.array),n=ut(n,this.array),i=ut(i,this.array),r=ut(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Oc&&(e.usage=this.usage),e}};var mo=class extends Qe{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var go=class extends Qe{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var at=class extends Qe{constructor(e,t,n){super(new Float32Array(e),t,n)}},Kp=0,An=new Pe,Hl=new Et,Zs=new F,bn=new pn,Wr=new pn,Wt=new F,dt=class s extends ji{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Kp++}),this.uuid=Vn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(wf(e)?go:mo)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new je().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return An.makeRotationFromQuaternion(e),this.applyMatrix4(An),this}rotateX(e){return An.makeRotationX(e),this.applyMatrix4(An),this}rotateY(e){return An.makeRotationY(e),this.applyMatrix4(An),this}rotateZ(e){return An.makeRotationZ(e),this.applyMatrix4(An),this}translate(e,t,n){return An.makeTranslation(e,t,n),this.applyMatrix4(An),this}scale(e,t,n){return An.makeScale(e,t,n),this.applyMatrix4(An),this}lookAt(e){return Hl.lookAt(e),Hl.updateMatrix(),this.applyMatrix4(Hl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Zs).negate(),this.translate(Zs.x,Zs.y,Zs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new at(n,3))}else{for(let n=0,i=t.count;n<i;n++){let r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new pn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];bn.setFromBufferAttribute(r),this.morphTargetsRelative?(Wt.addVectors(this.boundingBox.min,bn.min),this.boundingBox.expandByPoint(Wt),Wt.addVectors(this.boundingBox.max,bn.max),this.boundingBox.expandByPoint(Wt)):(this.boundingBox.expandByPoint(bn.min),this.boundingBox.expandByPoint(bn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Mn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){let n=this.boundingSphere.center;if(bn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Wr.setFromBufferAttribute(o),this.morphTargetsRelative?(Wt.addVectors(bn.min,Wr.min),bn.expandByPoint(Wt),Wt.addVectors(bn.max,Wr.max),bn.expandByPoint(Wt)):(bn.expandByPoint(Wr.min),bn.expandByPoint(Wr.max))}bn.getCenter(n);let i=0;for(let r=0,a=e.count;r<a;r++)Wt.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(Wt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Wt.fromBufferAttribute(o,c),l&&(Zs.fromBufferAttribute(e,c),Wt.add(Zs)),i=Math.max(i,n.distanceToSquared(Wt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Qe(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let E=0;E<n.count;E++)o[E]=new F,l[E]=new F;let c=new F,h=new F,u=new F,d=new Me,f=new Me,p=new Me,x=new F,g=new F;function m(E,M,v){c.fromBufferAttribute(n,E),h.fromBufferAttribute(n,M),u.fromBufferAttribute(n,v),d.fromBufferAttribute(r,E),f.fromBufferAttribute(r,M),p.fromBufferAttribute(r,v),h.sub(c),u.sub(c),f.sub(d),p.sub(d);let C=1/(f.x*p.y-p.x*f.y);isFinite(C)&&(x.copy(h).multiplyScalar(p.y).addScaledVector(u,-f.y).multiplyScalar(C),g.copy(u).multiplyScalar(f.x).addScaledVector(h,-p.x).multiplyScalar(C),o[E].add(x),o[M].add(x),o[v].add(x),l[E].add(g),l[M].add(g),l[v].add(g))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let E=0,M=_.length;E<M;++E){let v=_[E],C=v.start,P=v.count;for(let N=C,L=C+P;N<L;N+=3)m(e.getX(N+0),e.getX(N+1),e.getX(N+2))}let b=new F,y=new F,I=new F,A=new F;function R(E){I.fromBufferAttribute(i,E),A.copy(I);let M=o[E];b.copy(M),b.sub(I.multiplyScalar(I.dot(M))).normalize(),y.crossVectors(A,M);let C=y.dot(l[E])<0?-1:1;a.setXYZW(E,b.x,b.y,b.z,C)}for(let E=0,M=_.length;E<M;++E){let v=_[E],C=v.start,P=v.count;for(let N=C,L=C+P;N<L;N+=3)R(e.getX(N+0)),R(e.getX(N+1)),R(e.getX(N+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Qe(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let i=new F,r=new F,a=new F,o=new F,l=new F,c=new F,h=new F,u=new F;if(e)for(let d=0,f=e.count;d<f;d+=3){let p=e.getX(d+0),x=e.getX(d+1),g=e.getX(d+2);i.fromBufferAttribute(t,p),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,g),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)i.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Wt.fromBufferAttribute(e,t),Wt.normalize(),e.setXYZ(t,Wt.x,Wt.y,Wt.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,p=0;for(let x=0,g=l.length;x<g;x++){o.isInterleavedBufferAttribute?f=l[x]*o.data.stride+o.offset:f=l[x]*h;for(let m=0;m<h;m++)d[p++]=c[f++]}return new Qe(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=e(d,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(i[l]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let i=e.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},gd=new Pe,ms=new fr,Ha=new Mn,xd=new F,Va=new F,Ga=new F,Wa=new F,Vl=new F,Xa=new F,vd=new F,$a=new F,Ae=class extends Et{constructor(e=new dt,t=new Mt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let o=this.morphTargetInfluences;if(r&&o){Xa.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(Vl.fromBufferAttribute(u,e),a?Xa.addScaledVector(Vl,h):Xa.addScaledVector(Vl.sub(t),h))}t.add(Xa)}return t}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ha.copy(n.boundingSphere),Ha.applyMatrix4(r),ms.copy(e.ray).recast(e.near),!(Ha.containsPoint(ms.origin)===!1&&(ms.intersectSphere(Ha,xd)===null||ms.origin.distanceToSquared(xd)>(e.far-e.near)**2))&&(gd.copy(r).invert(),ms.copy(e.ray).applyMatrix4(gd),!(n.boundingBox!==null&&ms.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ms)))}_computeIntersections(e,t,n){let i,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,x=d.length;p<x;p++){let g=d[p],m=a[g.materialIndex],_=Math.max(g.start,f.start),b=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let y=_,I=b;y<I;y+=3){let A=o.getX(y),R=o.getX(y+1),E=o.getX(y+2);i=qa(this,m,e,n,c,h,u,A,R,E),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{let p=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let g=p,m=x;g<m;g+=3){let _=o.getX(g),b=o.getX(g+1),y=o.getX(g+2);i=qa(this,a,e,n,c,h,u,_,b,y),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,x=d.length;p<x;p++){let g=d[p],m=a[g.materialIndex],_=Math.max(g.start,f.start),b=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let y=_,I=b;y<I;y+=3){let A=y,R=y+1,E=y+2;i=qa(this,m,e,n,c,h,u,A,R,E),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{let p=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let g=p,m=x;g<m;g+=3){let _=g,b=g+1,y=g+2;i=qa(this,a,e,n,c,h,u,_,b,y),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}}};function Jp(s,e,t,n,i,r,a,o){let l;if(e.side===Ot?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,e.side===Rn,o),l===null)return null;$a.copy(o),$a.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo($a);return c<t.near||c>t.far?null:{distance:c,point:$a.clone(),object:s}}function qa(s,e,t,n,i,r,a,o,l,c){s.getVertexPosition(o,Va),s.getVertexPosition(l,Ga),s.getVertexPosition(c,Wa);let h=Jp(s,e,t,n,Va,Ga,Wa,vd);if(h){let u=new F;bs.getBarycoord(vd,Va,Ga,Wa,u),i&&(h.uv=bs.getInterpolatedAttribute(i,o,l,c,u,new Me)),r&&(h.uv1=bs.getInterpolatedAttribute(r,o,l,c,u,new Me)),a&&(h.normal=bs.getInterpolatedAttribute(a,o,l,c,u,new F),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new F,materialIndex:0};bs.getNormal(Va,Ga,Wa,d.normal),h.face=d,h.barycoord=u}return h}var Zt=class s extends dt{constructor(e=1,t=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;p("z","y","x",-1,-1,n,t,e,a,r,0),p("z","y","x",1,-1,n,t,-e,a,r,1),p("x","z","y",1,1,e,n,t,i,a,2),p("x","z","y",1,-1,e,n,-t,i,a,3),p("x","y","z",1,-1,e,t,n,i,r,4),p("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new at(c,3)),this.setAttribute("normal",new at(h,3)),this.setAttribute("uv",new at(u,2));function p(x,g,m,_,b,y,I,A,R,E,M){let v=y/R,C=I/E,P=y/2,N=I/2,L=A/2,V=R+1,z=E+1,K=0,O=0,Q=new F;for(let ae=0;ae<z;ae++){let de=ae*C-N;for(let X=0;X<V;X++){let w=X*v-P;Q[x]=w*_,Q[g]=de*b,Q[m]=L,c.push(Q.x,Q.y,Q.z),Q[x]=0,Q[g]=0,Q[m]=A>0?1:-1,h.push(Q.x,Q.y,Q.z),u.push(X/R),u.push(1-ae/E),K+=1}}for(let ae=0;ae<E;ae++)for(let de=0;de<R;de++){let X=d+de+V*ae,w=d+de+V*(ae+1),U=d+(de+1)+V*(ae+1),k=d+(de+1)+V*ae;l.push(X,w,k),l.push(w,U,k),O+=6}o.addGroup(f,O,M),f+=O,d+=K}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function pr(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function on(s){let e={};for(let t=0;t<s.length;t++){let n=pr(s[t]);for(let i in n)e[i]=n[i]}return e}function Qp(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Af(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:tt.workingColorSpace}var zo={clone:pr,merge:on},em=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,tm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,wt=class extends hn{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=em,this.fragmentShader=tm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=pr(e.uniforms),this.uniformsGroups=Qp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},xo=class extends Et{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Pe,this.projectionMatrix=new Pe,this.projectionMatrixInverse=new Pe,this.coordinateSystem=Si}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Wi=new F,yd=new Me,_d=new Me,Tt=class extends xo{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=dr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Jr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return dr*2*Math.atan(Math.tan(Jr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Wi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Wi.x,Wi.y).multiplyScalar(-e/Wi.z),Wi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Wi.x,Wi.y).multiplyScalar(-e/Wi.z)}getViewSize(e,t){return this.getViewBounds(e,yd,_d),t.subVectors(_d,yd)}setViewOffset(e,t,n,i,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Jr*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,t-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},js=-90,Ks=1,Hc=class extends Et{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Tt(js,Ks,e,t);i.layers=this.layers,this.add(i);let r=new Tt(js,Ks,e,t);r.layers=this.layers,this.add(r);let a=new Tt(js,Ks,e,t);a.layers=this.layers,this.add(a);let o=new Tt(js,Ks,e,t);o.layers=this.layers,this.add(o);let l=new Tt(js,Ks,e,t);l.layers=this.layers,this.add(l);let c=new Tt(js,Ks,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Si)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ho)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,a),e.setRenderTarget(n,2,i),e.render(t,o),e.setRenderTarget(n,3,i),e.render(t,l),e.setRenderTarget(n,4,i),e.render(t,c),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},vo=class extends $t{constructor(e,t,n,i,r,a,o,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:ar,super(e,t,n,i,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Vc=class extends bt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new vo(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:St}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Zt(5,5,5),r=new wt({name:"CubemapFromEquirect",uniforms:pr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ot,blending:qi});r.uniforms.tEquirect.value=t;let a=new Ae(i,r),o=t.minFilter;return t.minFilter===ln&&(t.minFilter=St),new Hc(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,i){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(r)}},Gl=new F,nm=new F,im=new je,Bn=class{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Gl.subVectors(n,t).cross(nm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Gl),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||im.getNormalMatrix(e),i=this.coplanarPoint(Gl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},gs=new Mn,Ya=new F,ra=class{constructor(e=new Bn,t=new Bn,n=new Bn,i=new Bn,r=new Bn,a=new Bn){this.planes=[e,t,n,i,r,a]}set(e,t,n,i,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Si){let n=this.planes,i=e.elements,r=i[0],a=i[1],o=i[2],l=i[3],c=i[4],h=i[5],u=i[6],d=i[7],f=i[8],p=i[9],x=i[10],g=i[11],m=i[12],_=i[13],b=i[14],y=i[15];if(n[0].setComponents(l-r,d-c,g-f,y-m).normalize(),n[1].setComponents(l+r,d+c,g+f,y+m).normalize(),n[2].setComponents(l+a,d+h,g+p,y+_).normalize(),n[3].setComponents(l-a,d-h,g-p,y-_).normalize(),n[4].setComponents(l-o,d-u,g-x,y-b).normalize(),t===Si)n[5].setComponents(l+o,d+u,g+x,y+b).normalize();else if(t===ho)n[5].setComponents(o,u,x,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),gs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),gs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(gs)}intersectsSprite(e){return gs.center.set(0,0,0),gs.radius=.7071067811865476,gs.applyMatrix4(e.matrixWorld),this.intersectsSphere(gs)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Ya.x=i.normal.x>0?e.max.x:e.min.x,Ya.y=i.normal.y>0?e.max.y:e.min.y,Ya.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Ya)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Rf(){let s=null,e=!1,t=null,n=null;function i(r,a){t(r,a),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function sm(s){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,u=c.byteLength,d=s.createBuffer();s.bindBuffer(l,d),s.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=s.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=s.SHORT;else if(c instanceof Uint32Array)f=s.UNSIGNED_INT;else if(c instanceof Int32Array)f=s.INT;else if(c instanceof Int8Array)f=s.BYTE;else if(c instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){let h=l.array,u=l.updateRanges;if(s.bindBuffer(c,o),u.length===0)s.bufferSubData(c,0,h);else{u.sort((f,p)=>f.start-p.start);let d=0;for(let f=1;f<u.length;f++){let p=u[d],x=u[f];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,p=u.length;f<p;f++){let x=u[f];s.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(s.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:i,remove:r,update:a}}var gn=class s extends dt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,u=e/o,d=t/l,f=[],p=[],x=[],g=[];for(let m=0;m<h;m++){let _=m*d-a;for(let b=0;b<c;b++){let y=b*u-r;p.push(y,-_,0),x.push(0,0,1),g.push(b/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let _=0;_<o;_++){let b=_+c*m,y=_+c*(m+1),I=_+1+c*(m+1),A=_+1+c*m;f.push(b,y,A),f.push(y,I,A)}this.setIndex(f),this.setAttribute("position",new at(p,3)),this.setAttribute("normal",new at(x,3)),this.setAttribute("uv",new at(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}},rm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,am=`#ifdef USE_ALPHAHASH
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
#endif`,om=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,lm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,cm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,hm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,um=`#ifdef USE_AOMAP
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
#endif`,dm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,fm=`#ifdef USE_BATCHING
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
#endif`,pm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,mm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,gm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,xm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,vm=`#ifdef USE_IRIDESCENCE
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
#endif`,ym=`#ifdef USE_BUMPMAP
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
#endif`,_m=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,bm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Mm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Sm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,wm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Tm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Em=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Am=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Rm=`#define PI 3.141592653589793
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
} // validated`,Cm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Im=`vec3 transformedNormal = objectNormal;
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
#endif`,Pm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Lm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,km=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Dm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Nm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Um=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Fm=`#ifdef USE_ENVMAP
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
#endif`,Om=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Bm=`#ifdef USE_ENVMAP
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
#endif`,zm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Hm=`#ifdef USE_ENVMAP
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
#endif`,Vm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Gm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Wm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Xm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,$m=`#ifdef USE_GRADIENTMAP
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
}`,qm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ym=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Zm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,jm=`uniform bool receiveShadow;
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
#endif`,Km=`#ifdef USE_ENVMAP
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
#endif`,Jm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Qm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,eg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,tg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ng=`PhysicalMaterial material;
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
#endif`,ig=`struct PhysicalMaterial {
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
}`,sg=`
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
#endif`,rg=`#if defined( RE_IndirectDiffuse )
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
#endif`,ag=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,og=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,lg=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cg=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hg=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ug=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,dg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,fg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,pg=`#if defined( USE_POINTS_UV )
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
#endif`,mg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,gg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,xg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,vg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,yg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_g=`#ifdef USE_MORPHTARGETS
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
#endif`,bg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Mg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Sg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,wg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Tg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Eg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Ag=`#ifdef USE_NORMALMAP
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
#endif`,Rg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Cg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ig=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Pg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Lg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,kg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Dg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ng=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ug=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Fg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Og=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Bg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,zg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Hg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Vg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Gg=`float getShadowMask() {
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
}`,Wg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Xg=`#ifdef USE_SKINNING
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
#endif`,$g=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,qg=`#ifdef USE_SKINNING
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
#endif`,Yg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Zg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,jg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Kg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Jg=`#ifdef USE_TRANSMISSION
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
#endif`,Qg=`#ifdef USE_TRANSMISSION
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
#endif`,e1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,t1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,n1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,i1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,s1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,r1=`uniform sampler2D t2D;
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
}`,a1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,o1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,l1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,c1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,h1=`#include <common>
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
}`,u1=`#if DEPTH_PACKING == 3200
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
}`,d1=`#define DISTANCE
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
}`,f1=`#define DISTANCE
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
}`,p1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,m1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,g1=`uniform float scale;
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
}`,x1=`uniform vec3 diffuse;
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
}`,v1=`#include <common>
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
}`,y1=`uniform vec3 diffuse;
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
}`,_1=`#define LAMBERT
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
}`,b1=`#define LAMBERT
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
}`,M1=`#define MATCAP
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
}`,S1=`#define MATCAP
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
}`,w1=`#define NORMAL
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
}`,T1=`#define NORMAL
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
}`,E1=`#define PHONG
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
}`,A1=`#define PHONG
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
}`,R1=`#define STANDARD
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
}`,C1=`#define STANDARD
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
}`,I1=`#define TOON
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
}`,P1=`#define TOON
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
}`,L1=`uniform float size;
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
}`,k1=`uniform vec3 diffuse;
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
}`,D1=`#include <common>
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
}`,N1=`uniform vec3 color;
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
}`,U1=`uniform float rotation;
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
}`,F1=`uniform vec3 diffuse;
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
}`,Xe={alphahash_fragment:rm,alphahash_pars_fragment:am,alphamap_fragment:om,alphamap_pars_fragment:lm,alphatest_fragment:cm,alphatest_pars_fragment:hm,aomap_fragment:um,aomap_pars_fragment:dm,batching_pars_vertex:fm,batching_vertex:pm,begin_vertex:mm,beginnormal_vertex:gm,bsdfs:xm,iridescence_fragment:vm,bumpmap_pars_fragment:ym,clipping_planes_fragment:_m,clipping_planes_pars_fragment:bm,clipping_planes_pars_vertex:Mm,clipping_planes_vertex:Sm,color_fragment:wm,color_pars_fragment:Tm,color_pars_vertex:Em,color_vertex:Am,common:Rm,cube_uv_reflection_fragment:Cm,defaultnormal_vertex:Im,displacementmap_pars_vertex:Pm,displacementmap_vertex:Lm,emissivemap_fragment:km,emissivemap_pars_fragment:Dm,colorspace_fragment:Nm,colorspace_pars_fragment:Um,envmap_fragment:Fm,envmap_common_pars_fragment:Om,envmap_pars_fragment:Bm,envmap_pars_vertex:zm,envmap_physical_pars_fragment:Km,envmap_vertex:Hm,fog_vertex:Vm,fog_pars_vertex:Gm,fog_fragment:Wm,fog_pars_fragment:Xm,gradientmap_pars_fragment:$m,lightmap_pars_fragment:qm,lights_lambert_fragment:Ym,lights_lambert_pars_fragment:Zm,lights_pars_begin:jm,lights_toon_fragment:Jm,lights_toon_pars_fragment:Qm,lights_phong_fragment:eg,lights_phong_pars_fragment:tg,lights_physical_fragment:ng,lights_physical_pars_fragment:ig,lights_fragment_begin:sg,lights_fragment_maps:rg,lights_fragment_end:ag,logdepthbuf_fragment:og,logdepthbuf_pars_fragment:lg,logdepthbuf_pars_vertex:cg,logdepthbuf_vertex:hg,map_fragment:ug,map_pars_fragment:dg,map_particle_fragment:fg,map_particle_pars_fragment:pg,metalnessmap_fragment:mg,metalnessmap_pars_fragment:gg,morphinstance_vertex:xg,morphcolor_vertex:vg,morphnormal_vertex:yg,morphtarget_pars_vertex:_g,morphtarget_vertex:bg,normal_fragment_begin:Mg,normal_fragment_maps:Sg,normal_pars_fragment:wg,normal_pars_vertex:Tg,normal_vertex:Eg,normalmap_pars_fragment:Ag,clearcoat_normal_fragment_begin:Rg,clearcoat_normal_fragment_maps:Cg,clearcoat_pars_fragment:Ig,iridescence_pars_fragment:Pg,opaque_fragment:Lg,packing:kg,premultiplied_alpha_fragment:Dg,project_vertex:Ng,dithering_fragment:Ug,dithering_pars_fragment:Fg,roughnessmap_fragment:Og,roughnessmap_pars_fragment:Bg,shadowmap_pars_fragment:zg,shadowmap_pars_vertex:Hg,shadowmap_vertex:Vg,shadowmask_pars_fragment:Gg,skinbase_vertex:Wg,skinning_pars_vertex:Xg,skinning_vertex:$g,skinnormal_vertex:qg,specularmap_fragment:Yg,specularmap_pars_fragment:Zg,tonemapping_fragment:jg,tonemapping_pars_fragment:Kg,transmission_fragment:Jg,transmission_pars_fragment:Qg,uv_pars_fragment:e1,uv_pars_vertex:t1,uv_vertex:n1,worldpos_vertex:i1,background_vert:s1,background_frag:r1,backgroundCube_vert:a1,backgroundCube_frag:o1,cube_vert:l1,cube_frag:c1,depth_vert:h1,depth_frag:u1,distanceRGBA_vert:d1,distanceRGBA_frag:f1,equirect_vert:p1,equirect_frag:m1,linedashed_vert:g1,linedashed_frag:x1,meshbasic_vert:v1,meshbasic_frag:y1,meshlambert_vert:_1,meshlambert_frag:b1,meshmatcap_vert:M1,meshmatcap_frag:S1,meshnormal_vert:w1,meshnormal_frag:T1,meshphong_vert:E1,meshphong_frag:A1,meshphysical_vert:R1,meshphysical_frag:C1,meshtoon_vert:I1,meshtoon_frag:P1,points_vert:L1,points_frag:k1,shadow_vert:D1,shadow_frag:N1,sprite_vert:U1,sprite_frag:F1},fe={common:{diffuse:{value:new ue(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new je}},envmap:{envMap:{value:null},envMapRotation:{value:new je},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new je},normalScale:{value:new Me(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ue(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ue(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0},uvTransform:{value:new je}},sprite:{diffuse:{value:new ue(16777215)},opacity:{value:1},center:{value:new Me(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}}},jn={basic:{uniforms:on([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.fog]),vertexShader:Xe.meshbasic_vert,fragmentShader:Xe.meshbasic_frag},lambert:{uniforms:on([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new ue(0)}}]),vertexShader:Xe.meshlambert_vert,fragmentShader:Xe.meshlambert_frag},phong:{uniforms:on([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new ue(0)},specular:{value:new ue(1118481)},shininess:{value:30}}]),vertexShader:Xe.meshphong_vert,fragmentShader:Xe.meshphong_frag},standard:{uniforms:on([fe.common,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.roughnessmap,fe.metalnessmap,fe.fog,fe.lights,{emissive:{value:new ue(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Xe.meshphysical_vert,fragmentShader:Xe.meshphysical_frag},toon:{uniforms:on([fe.common,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.gradientmap,fe.fog,fe.lights,{emissive:{value:new ue(0)}}]),vertexShader:Xe.meshtoon_vert,fragmentShader:Xe.meshtoon_frag},matcap:{uniforms:on([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,{matcap:{value:null}}]),vertexShader:Xe.meshmatcap_vert,fragmentShader:Xe.meshmatcap_frag},points:{uniforms:on([fe.points,fe.fog]),vertexShader:Xe.points_vert,fragmentShader:Xe.points_frag},dashed:{uniforms:on([fe.common,fe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Xe.linedashed_vert,fragmentShader:Xe.linedashed_frag},depth:{uniforms:on([fe.common,fe.displacementmap]),vertexShader:Xe.depth_vert,fragmentShader:Xe.depth_frag},normal:{uniforms:on([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,{opacity:{value:1}}]),vertexShader:Xe.meshnormal_vert,fragmentShader:Xe.meshnormal_frag},sprite:{uniforms:on([fe.sprite,fe.fog]),vertexShader:Xe.sprite_vert,fragmentShader:Xe.sprite_frag},background:{uniforms:{uvTransform:{value:new je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Xe.background_vert,fragmentShader:Xe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new je}},vertexShader:Xe.backgroundCube_vert,fragmentShader:Xe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Xe.cube_vert,fragmentShader:Xe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Xe.equirect_vert,fragmentShader:Xe.equirect_frag},distanceRGBA:{uniforms:on([fe.common,fe.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Xe.distanceRGBA_vert,fragmentShader:Xe.distanceRGBA_frag},shadow:{uniforms:on([fe.lights,fe.fog,{color:{value:new ue(0)},opacity:{value:1}}]),vertexShader:Xe.shadow_vert,fragmentShader:Xe.shadow_frag}};jn.physical={uniforms:on([jn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new je},clearcoatNormalScale:{value:new Me(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new je},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new je},sheen:{value:0},sheenColor:{value:new ue(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new je},transmissionSamplerSize:{value:new Me},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new je},attenuationDistance:{value:0},attenuationColor:{value:new ue(0)},specularColor:{value:new ue(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new je},anisotropyVector:{value:new Me},anisotropyMap:{value:null},anisotropyMapTransform:{value:new je}}]),vertexShader:Xe.meshphysical_vert,fragmentShader:Xe.meshphysical_frag};var Za={r:0,b:0,g:0},xs=new mn,O1=new Pe;function B1(s,e,t,n,i,r,a){let o=new ue(0),l=r===!0?0:1,c,h,u=null,d=0,f=null;function p(_){let b=_.isScene===!0?_.background:null;return b&&b.isTexture&&(b=(_.backgroundBlurriness>0?t:e).get(b)),b}function x(_){let b=!1,y=p(_);y===null?m(o,l):y&&y.isColor&&(m(y,1),b=!0);let I=s.xr.getEnvironmentBlendMode();I==="additive"?n.buffers.color.setClear(0,0,0,1,a):I==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(s.autoClear||b)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function g(_,b){let y=p(b);y&&(y.isCubeTexture||y.mapping===No)?(h===void 0&&(h=new Ae(new Zt(1,1,1),new wt({name:"BackgroundCubeMaterial",uniforms:pr(jn.backgroundCube.uniforms),vertexShader:jn.backgroundCube.vertexShader,fragmentShader:jn.backgroundCube.fragmentShader,side:Ot,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(I,A,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),xs.copy(b.backgroundRotation),xs.x*=-1,xs.y*=-1,xs.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(xs.y*=-1,xs.z*=-1),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(O1.makeRotationFromEuler(xs)),h.material.toneMapped=tt.getTransfer(y.colorSpace)!==ft,(u!==y||d!==y.version||f!==s.toneMapping)&&(h.material.needsUpdate=!0,u=y,d=y.version,f=s.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new Ae(new gn(2,2),new wt({name:"BackgroundMaterial",uniforms:pr(jn.background.uniforms),vertexShader:jn.background.vertexShader,fragmentShader:jn.background.fragmentShader,side:Rn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=tt.getTransfer(y.colorSpace)!==ft,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||d!==y.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,u=y,d=y.version,f=s.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function m(_,b){_.getRGB(Za,Af(s)),n.buffers.color.setClear(Za.r,Za.g,Za.b,b,a)}return{getClearColor:function(){return o},setClearColor:function(_,b=1){o.set(_),l=b,m(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,m(o,l)},render:x,addToRenderList:g}}function z1(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null),r=i,a=!1;function o(v,C,P,N,L){let V=!1,z=u(N,P,C);r!==z&&(r=z,c(r.object)),V=f(v,N,P,L),V&&p(v,N,P,L),L!==null&&e.update(L,s.ELEMENT_ARRAY_BUFFER),(V||a)&&(a=!1,y(v,C,P,N),L!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(L).buffer))}function l(){return s.createVertexArray()}function c(v){return s.bindVertexArray(v)}function h(v){return s.deleteVertexArray(v)}function u(v,C,P){let N=P.wireframe===!0,L=n[v.id];L===void 0&&(L={},n[v.id]=L);let V=L[C.id];V===void 0&&(V={},L[C.id]=V);let z=V[N];return z===void 0&&(z=d(l()),V[N]=z),z}function d(v){let C=[],P=[],N=[];for(let L=0;L<t;L++)C[L]=0,P[L]=0,N[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:P,attributeDivisors:N,object:v,attributes:{},index:null}}function f(v,C,P,N){let L=r.attributes,V=C.attributes,z=0,K=P.getAttributes();for(let O in K)if(K[O].location>=0){let ae=L[O],de=V[O];if(de===void 0&&(O==="instanceMatrix"&&v.instanceMatrix&&(de=v.instanceMatrix),O==="instanceColor"&&v.instanceColor&&(de=v.instanceColor)),ae===void 0||ae.attribute!==de||de&&ae.data!==de.data)return!0;z++}return r.attributesNum!==z||r.index!==N}function p(v,C,P,N){let L={},V=C.attributes,z=0,K=P.getAttributes();for(let O in K)if(K[O].location>=0){let ae=V[O];ae===void 0&&(O==="instanceMatrix"&&v.instanceMatrix&&(ae=v.instanceMatrix),O==="instanceColor"&&v.instanceColor&&(ae=v.instanceColor));let de={};de.attribute=ae,ae&&ae.data&&(de.data=ae.data),L[O]=de,z++}r.attributes=L,r.attributesNum=z,r.index=N}function x(){let v=r.newAttributes;for(let C=0,P=v.length;C<P;C++)v[C]=0}function g(v){m(v,0)}function m(v,C){let P=r.newAttributes,N=r.enabledAttributes,L=r.attributeDivisors;P[v]=1,N[v]===0&&(s.enableVertexAttribArray(v),N[v]=1),L[v]!==C&&(s.vertexAttribDivisor(v,C),L[v]=C)}function _(){let v=r.newAttributes,C=r.enabledAttributes;for(let P=0,N=C.length;P<N;P++)C[P]!==v[P]&&(s.disableVertexAttribArray(P),C[P]=0)}function b(v,C,P,N,L,V,z){z===!0?s.vertexAttribIPointer(v,C,P,L,V):s.vertexAttribPointer(v,C,P,N,L,V)}function y(v,C,P,N){x();let L=N.attributes,V=P.getAttributes(),z=C.defaultAttributeValues;for(let K in V){let O=V[K];if(O.location>=0){let Q=L[K];if(Q===void 0&&(K==="instanceMatrix"&&v.instanceMatrix&&(Q=v.instanceMatrix),K==="instanceColor"&&v.instanceColor&&(Q=v.instanceColor)),Q!==void 0){let ae=Q.normalized,de=Q.itemSize,X=e.get(Q);if(X===void 0)continue;let w=X.buffer,U=X.type,k=X.bytesPerElement,$=U===s.INT||U===s.UNSIGNED_INT||Q.gpuType===xh;if(Q.isInterleavedBufferAttribute){let Y=Q.data,ee=Y.stride,ne=Q.offset;if(Y.isInstancedInterleavedBuffer){for(let oe=0;oe<O.locationSize;oe++)m(O.location+oe,Y.meshPerAttribute);v.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let oe=0;oe<O.locationSize;oe++)g(O.location+oe);s.bindBuffer(s.ARRAY_BUFFER,w);for(let oe=0;oe<O.locationSize;oe++)b(O.location+oe,de/O.locationSize,U,ae,ee*k,(ne+de/O.locationSize*oe)*k,$)}else{if(Q.isInstancedBufferAttribute){for(let Y=0;Y<O.locationSize;Y++)m(O.location+Y,Q.meshPerAttribute);v.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let Y=0;Y<O.locationSize;Y++)g(O.location+Y);s.bindBuffer(s.ARRAY_BUFFER,w);for(let Y=0;Y<O.locationSize;Y++)b(O.location+Y,de/O.locationSize,U,ae,de*k,de/O.locationSize*Y*k,$)}}else if(z!==void 0){let ae=z[K];if(ae!==void 0)switch(ae.length){case 2:s.vertexAttrib2fv(O.location,ae);break;case 3:s.vertexAttrib3fv(O.location,ae);break;case 4:s.vertexAttrib4fv(O.location,ae);break;default:s.vertexAttrib1fv(O.location,ae)}}}}_()}function I(){E();for(let v in n){let C=n[v];for(let P in C){let N=C[P];for(let L in N)h(N[L].object),delete N[L];delete C[P]}delete n[v]}}function A(v){if(n[v.id]===void 0)return;let C=n[v.id];for(let P in C){let N=C[P];for(let L in N)h(N[L].object),delete N[L];delete C[P]}delete n[v.id]}function R(v){for(let C in n){let P=n[C];if(P[v.id]===void 0)continue;let N=P[v.id];for(let L in N)h(N[L].object),delete N[L];delete P[v.id]}}function E(){M(),a=!0,r!==i&&(r=i,c(r.object))}function M(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:E,resetDefaultState:M,dispose:I,releaseStatesOfGeometry:A,releaseStatesOfProgram:R,initAttributes:x,enableAttribute:g,disableUnusedAttributes:_}}function H1(s,e,t){let n;function i(c){n=c}function r(c,h){s.drawArrays(n,c,h),t.update(h,n,1)}function a(c,h,u){u!==0&&(s.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function o(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let p=0;p<u;p++)f+=h[p];t.update(f,n,1)}function l(c,h,u,d){if(u===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let p=0;p<c.length;p++)a(c[p],h[p],d[p]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let p=0;for(let x=0;x<u;x++)p+=h[x]*d[x];t.update(p,n,1)}}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function V1(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let R=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(R){return!(R!==nn&&n.convert(R)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(R){let E=R===qt&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==Gn&&n.convert(R)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==Hn&&!E)}function l(R){if(R==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),_=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),b=s.getParameter(s.MAX_VARYING_VECTORS),y=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),I=p>0,A=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:_,maxVaryings:b,maxFragmentUniforms:y,vertexTextures:I,maxSamples:A}}function G1(s){let e=this,t=null,n=0,i=!1,r=!1,a=new Bn,o=new je,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let p=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,m=s.get(u);if(!i||p===null||p.length===0||r&&!g)r?h(null):c();else{let _=r?0:n,b=_*4,y=m.clippingState||null;l.value=y,y=h(p,d,b,f);for(let I=0;I!==b;++I)y[I]=t[I];m.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,p){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=l.value,p!==!0||g===null){let m=f+x*4,_=d.matrixWorldInverse;o.getNormalMatrix(_),(g===null||g.length<m)&&(g=new Float32Array(m));for(let b=0,y=f;b!==x;++b,y+=4)a.copy(u[b]).applyMatrix4(_,o),a.normal.toArray(g,y),g[y+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}function W1(s){let e=new WeakMap;function t(a,o){return o===hc?a.mapping=ar:o===uc&&(a.mapping=or),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===hc||o===uc)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new Vc(l.height);return c.fromEquirectangularTexture(s,a),e.set(a,c),a.addEventListener("dispose",i),t(c.texture,a.mapping)}else return null}}return a}function i(a){let o=a.target;o.removeEventListener("dispose",i);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Jn=class extends xo{constructor(e=-1,t=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,a=n+e,o=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},tr=4,bd=[.125,.215,.35,.446,.526,.582],Ms=20,Wl=new Jn,Md=new ue,Xl=null,$l=0,ql=0,Yl=!1,ys=(1+Math.sqrt(5))/2,Js=1/ys,Sd=[new F(-ys,Js,0),new F(ys,Js,0),new F(-Js,0,ys),new F(Js,0,ys),new F(0,ys,-Js),new F(0,ys,Js),new F(-1,1,-1),new F(1,1,-1),new F(-1,1,1),new F(1,1,1)],Ki=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){Xl=this._renderer.getRenderTarget(),$l=this._renderer.getActiveCubeFace(),ql=this._renderer.getActiveMipmapLevel(),Yl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,i,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ed(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Td(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Xl,$l,ql),this._renderer.xr.enabled=Yl,e.scissorTest=!1,ja(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ar||e.mapping===or?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Xl=this._renderer.getRenderTarget(),$l=this._renderer.getActiveCubeFace(),ql=this._renderer.getActiveMipmapLevel(),Yl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:St,minFilter:St,generateMipmaps:!1,type:qt,format:nn,colorSpace:rn,depthBuffer:!1},i=wd(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=wd(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=X1(r)),this._blurMaterial=$1(r,e,t)}return i}_compileMaterial(e){let t=new Ae(this._lodPlanes[0],e);this._renderer.compile(t,Wl)}_sceneToCubeUV(e,t,n,i){let o=new Tt(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Md),h.toneMapping=Zi,h.autoClear=!1;let f=new Mt({name:"PMREM.Background",side:Ot,depthWrite:!1,depthTest:!1}),p=new Ae(new Zt,f),x=!1,g=e.background;g?g.isColor&&(f.color.copy(g),e.background=null,x=!0):(f.color.copy(Md),x=!0);for(let m=0;m<6;m++){let _=m%3;_===0?(o.up.set(0,l[m],0),o.lookAt(c[m],0,0)):_===1?(o.up.set(0,0,l[m]),o.lookAt(0,c[m],0)):(o.up.set(0,l[m],0),o.lookAt(0,0,c[m]));let b=this._cubeSize;ja(i,_*b,m>2?b:0,b,b),h.setRenderTarget(i),x&&h.render(p,o),h.render(e,o)}p.geometry.dispose(),p.material.dispose(),h.toneMapping=d,h.autoClear=u,e.background=g}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===ar||e.mapping===or;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ed()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Td());let r=i?this._cubemapMaterial:this._equirectMaterial,a=new Ae(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;ja(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,Wl)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let r=1;r<i;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Sd[(i-r-1)%Sd.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,i,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,i,"latitudinal",r),this._halfBlur(a,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Ae(this._lodPlanes[i],c),d=c.uniforms,f=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Ms-1),x=r/p,g=isFinite(r)?1+Math.floor(h*x):Ms;g>Ms&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Ms}`);let m=[],_=0;for(let R=0;R<Ms;++R){let E=R/x,M=Math.exp(-E*E/2);m.push(M),R===0?_+=M:R<g&&(_+=2*M)}for(let R=0;R<m.length;R++)m[R]=m[R]/_;d.envMap.value=e.texture,d.samples.value=g,d.weights.value=m,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:b}=this;d.dTheta.value=p,d.mipInt.value=b-n;let y=this._sizeLods[i],I=3*y*(i>b-tr?i-b+tr:0),A=4*(this._cubeSize-y);ja(t,I,A,3*y,2*y),l.setRenderTarget(t),l.render(u,Wl)}};function X1(s){let e=[],t=[],n=[],i=s,r=s-tr+1+bd.length;for(let a=0;a<r;a++){let o=Math.pow(2,i);t.push(o);let l=1/o;a>s-tr?l=bd[a-s+tr-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,p=6,x=3,g=2,m=1,_=new Float32Array(x*p*f),b=new Float32Array(g*p*f),y=new Float32Array(m*p*f);for(let A=0;A<f;A++){let R=A%3*2/3-1,E=A>2?0:-1,M=[R,E,0,R+2/3,E,0,R+2/3,E+1,0,R,E,0,R+2/3,E+1,0,R,E+1,0];_.set(M,x*p*A),b.set(d,g*p*A);let v=[A,A,A,A,A,A];y.set(v,m*p*A)}let I=new dt;I.setAttribute("position",new Qe(_,x)),I.setAttribute("uv",new Qe(b,g)),I.setAttribute("faceIndex",new Qe(y,m)),e.push(I),i>tr&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function wd(s,e,t){let n=new bt(s,e,t);return n.texture.mapping=No,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ja(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function $1(s,e,t){let n=new Float32Array(Ms),i=new F(0,1,0);return new wt({name:"SphericalGaussianBlur",defines:{n:Ms,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:wh(),fragmentShader:`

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
		`,blending:qi,depthTest:!1,depthWrite:!1})}function Td(){return new wt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:wh(),fragmentShader:`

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
		`,blending:qi,depthTest:!1,depthWrite:!1})}function Ed(){return new wt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:wh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:qi,depthTest:!1,depthWrite:!1})}function wh(){return`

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
	`}function q1(s){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===hc||l===uc,h=l===ar||l===or;if(c||h){let u=e.get(o),d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return t===null&&(t=new Ki(s)),u=c?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{let f=o.image;return c&&f&&f.height>0||h&&f&&i(f)?(t===null&&(t=new Ki(s)),u=c?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function i(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function Y1(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&Zr("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Z1(s,e,t,n){let i={},r=new WeakMap;function a(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let p in d.attributes)e.remove(d.attributes[p]);for(let p in d.morphAttributes){let x=d.morphAttributes[p];for(let g=0,m=x.length;g<m;g++)e.remove(x[g])}d.removeEventListener("dispose",a),delete i[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(u,d){return i[d.id]===!0||(d.addEventListener("dispose",a),i[d.id]=!0,t.memory.geometries++),d}function l(u){let d=u.attributes;for(let p in d)e.update(d[p],s.ARRAY_BUFFER);let f=u.morphAttributes;for(let p in f){let x=f[p];for(let g=0,m=x.length;g<m;g++)e.update(x[g],s.ARRAY_BUFFER)}}function c(u){let d=[],f=u.index,p=u.attributes.position,x=0;if(f!==null){let _=f.array;x=f.version;for(let b=0,y=_.length;b<y;b+=3){let I=_[b+0],A=_[b+1],R=_[b+2];d.push(I,A,A,R,R,I)}}else if(p!==void 0){let _=p.array;x=p.version;for(let b=0,y=_.length/3-1;b<y;b+=3){let I=b+0,A=b+1,R=b+2;d.push(I,A,A,R,R,I)}}else return;let g=new(wf(d)?go:mo)(d,1);g.version=x;let m=r.get(u);m&&e.remove(m),r.set(u,g)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function j1(s,e,t){let n;function i(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,f){s.drawElements(n,f,r,d*a),t.update(f,n,1)}function c(d,f,p){p!==0&&(s.drawElementsInstanced(n,f,r,d*a,p),t.update(f,n,p))}function h(d,f,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,p);let g=0;for(let m=0;m<p;m++)g+=f[m];t.update(g,n,1)}function u(d,f,p,x){if(p===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<d.length;m++)c(d[m]/a,f[m],x[m]);else{g.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,x,0,p);let m=0;for(let _=0;_<p;_++)m+=f[_]*x[_];t.update(m,n,1)}}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function K1(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case s.TRIANGLES:t.triangles+=o*(r/3);break;case s.LINES:t.lines+=o*(r/2);break;case s.LINE_STRIP:t.lines+=o*(r-1);break;case s.LINE_LOOP:t.lines+=o*r;break;case s.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function J1(s,e,t){let n=new WeakMap,i=new ze;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let M=function(){R.dispose(),n.delete(o),o.removeEventListener("dispose",M)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],b=0;f===!0&&(b=1),p===!0&&(b=2),x===!0&&(b=3);let y=o.attributes.position.count*b,I=1;y>e.maxTextureSize&&(I=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let A=new Float32Array(y*I*4*u),R=new fo(A,y,I,u);R.type=Hn,R.needsUpdate=!0;let E=b*4;for(let v=0;v<u;v++){let C=g[v],P=m[v],N=_[v],L=y*I*4*v;for(let V=0;V<C.count;V++){let z=V*E;f===!0&&(i.fromBufferAttribute(C,V),A[L+z+0]=i.x,A[L+z+1]=i.y,A[L+z+2]=i.z,A[L+z+3]=0),p===!0&&(i.fromBufferAttribute(P,V),A[L+z+4]=i.x,A[L+z+5]=i.y,A[L+z+6]=i.z,A[L+z+7]=0),x===!0&&(i.fromBufferAttribute(N,V),A[L+z+8]=i.x,A[L+z+9]=i.y,A[L+z+10]=i.z,A[L+z+11]=N.itemSize===4?i.w:1)}}d={count:u,texture:R,size:new Me(y,I)},n.set(o,d),o.addEventListener("dispose",M)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,t);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",p),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function Q1(s,e,t,n){let i=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=e.get(l,h);if(i.get(u)!==c&&(e.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),i.get(l)!==c&&(t.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;i.get(d)!==c&&(d.update(),i.set(d,c))}return u}function a(){i=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}var mr=class extends $t{constructor(e,t,n,i,r,a,o,l,c,h=nr){if(h!==nr&&h!==cr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===nr&&(n=Ss),n===void 0&&h===cr&&(n=lr),super(null,i,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:sn,this.minFilter=l!==void 0?l:sn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Cf=new $t,Ad=new mr(1,1),If=new fo,Pf=new sa,Lf=new vo,Rd=[],Cd=[],Id=new Float32Array(16),Pd=new Float32Array(9),Ld=new Float32Array(4);function Mr(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=Rd[i];if(r===void 0&&(r=new Float32Array(i),Rd[i]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,s[a].toArray(r,o)}return r}function Bt(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function zt(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function Ho(s,e){let t=Cd[e];t===void 0&&(t=new Int32Array(e),Cd[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function ex(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function tx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;s.uniform2fv(this.addr,e),zt(t,e)}}function nx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Bt(t,e))return;s.uniform3fv(this.addr,e),zt(t,e)}}function ix(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;s.uniform4fv(this.addr,e),zt(t,e)}}function sx(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Bt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),zt(t,e)}else{if(Bt(t,n))return;Ld.set(n),s.uniformMatrix2fv(this.addr,!1,Ld),zt(t,n)}}function rx(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Bt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),zt(t,e)}else{if(Bt(t,n))return;Pd.set(n),s.uniformMatrix3fv(this.addr,!1,Pd),zt(t,n)}}function ax(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Bt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),zt(t,e)}else{if(Bt(t,n))return;Id.set(n),s.uniformMatrix4fv(this.addr,!1,Id),zt(t,n)}}function ox(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function lx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;s.uniform2iv(this.addr,e),zt(t,e)}}function cx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Bt(t,e))return;s.uniform3iv(this.addr,e),zt(t,e)}}function hx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;s.uniform4iv(this.addr,e),zt(t,e)}}function ux(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function dx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;s.uniform2uiv(this.addr,e),zt(t,e)}}function fx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Bt(t,e))return;s.uniform3uiv(this.addr,e),zt(t,e)}}function px(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;s.uniform4uiv(this.addr,e),zt(t,e)}}function mx(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(Ad.compareFunction=Mf,r=Ad):r=Cf,t.setTexture2D(e||r,i)}function gx(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Pf,i)}function xx(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||Lf,i)}function vx(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||If,i)}function yx(s){switch(s){case 5126:return ex;case 35664:return tx;case 35665:return nx;case 35666:return ix;case 35674:return sx;case 35675:return rx;case 35676:return ax;case 5124:case 35670:return ox;case 35667:case 35671:return lx;case 35668:case 35672:return cx;case 35669:case 35673:return hx;case 5125:return ux;case 36294:return dx;case 36295:return fx;case 36296:return px;case 35678:case 36198:case 36298:case 36306:case 35682:return mx;case 35679:case 36299:case 36307:return gx;case 35680:case 36300:case 36308:case 36293:return xx;case 36289:case 36303:case 36311:case 36292:return vx}}function _x(s,e){s.uniform1fv(this.addr,e)}function bx(s,e){let t=Mr(e,this.size,2);s.uniform2fv(this.addr,t)}function Mx(s,e){let t=Mr(e,this.size,3);s.uniform3fv(this.addr,t)}function Sx(s,e){let t=Mr(e,this.size,4);s.uniform4fv(this.addr,t)}function wx(s,e){let t=Mr(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function Tx(s,e){let t=Mr(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function Ex(s,e){let t=Mr(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function Ax(s,e){s.uniform1iv(this.addr,e)}function Rx(s,e){s.uniform2iv(this.addr,e)}function Cx(s,e){s.uniform3iv(this.addr,e)}function Ix(s,e){s.uniform4iv(this.addr,e)}function Px(s,e){s.uniform1uiv(this.addr,e)}function Lx(s,e){s.uniform2uiv(this.addr,e)}function kx(s,e){s.uniform3uiv(this.addr,e)}function Dx(s,e){s.uniform4uiv(this.addr,e)}function Nx(s,e,t){let n=this.cache,i=e.length,r=Ho(t,i);Bt(n,r)||(s.uniform1iv(this.addr,r),zt(n,r));for(let a=0;a!==i;++a)t.setTexture2D(e[a]||Cf,r[a])}function Ux(s,e,t){let n=this.cache,i=e.length,r=Ho(t,i);Bt(n,r)||(s.uniform1iv(this.addr,r),zt(n,r));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||Pf,r[a])}function Fx(s,e,t){let n=this.cache,i=e.length,r=Ho(t,i);Bt(n,r)||(s.uniform1iv(this.addr,r),zt(n,r));for(let a=0;a!==i;++a)t.setTextureCube(e[a]||Lf,r[a])}function Ox(s,e,t){let n=this.cache,i=e.length,r=Ho(t,i);Bt(n,r)||(s.uniform1iv(this.addr,r),zt(n,r));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||If,r[a])}function Bx(s){switch(s){case 5126:return _x;case 35664:return bx;case 35665:return Mx;case 35666:return Sx;case 35674:return wx;case 35675:return Tx;case 35676:return Ex;case 5124:case 35670:return Ax;case 35667:case 35671:return Rx;case 35668:case 35672:return Cx;case 35669:case 35673:return Ix;case 5125:return Px;case 36294:return Lx;case 36295:return kx;case 36296:return Dx;case 35678:case 36198:case 36298:case 36306:case 35682:return Nx;case 35679:case 36299:case 36307:return Ux;case 35680:case 36300:case 36308:case 36293:return Fx;case 36289:case 36303:case 36311:case 36292:return Ox}}var Gc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=yx(t.type)}},Wc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Bx(t.type)}},Xc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(e,t[o.id],n)}}},Zl=/(\w+)(\])?(\[|\.)?/g;function kd(s,e){s.seq.push(e),s.map[e.id]=e}function zx(s,e,t){let n=s.name,i=n.length;for(Zl.lastIndex=0;;){let r=Zl.exec(n),a=Zl.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){kd(t,c===void 0?new Gc(o,s,e):new Wc(o,s,e));break}else{let u=t.map[o];u===void 0&&(u=new Xc(o),kd(t,u)),t=u}}}var sr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=e.getActiveUniform(t,i),a=e.getUniformLocation(t,r.name);zx(r,a,this)}}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let a=e[i];a.id in t&&n.push(a)}return n}};function Dd(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var Hx=37297,Vx=0;function Gx(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Nd=new je;function Wx(s){tt._getMatrix(Nd,tt.workingColorSpace,s);let e=`mat3( ${Nd.elements.map(t=>t.toFixed(4))} )`;switch(tt.getTransfer(s)){case Oo:return[e,"LinearTransferOETF"];case ft:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Ud(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),i=s.getShaderInfoLog(e).trim();if(n&&i==="")return"";let r=/ERROR: 0:(\d+)/.exec(i);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+i+`

`+Gx(s.getShaderSource(e),a)}else return i}function Xx(s,e){let t=Wx(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function $x(s,e){let t;switch(e){case ep:t="Linear";break;case tp:t="Reinhard";break;case np:t="Cineon";break;case ip:t="ACESFilmic";break;case sp:t="AgX";break;case rp:t="Neutral";break;case mh:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ka=new F;function qx(){tt.getLuminanceCoefficients(Ka);let s=Ka.x.toFixed(4),e=Ka.y.toFixed(4),t=Ka.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Yx(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(jr).join(`
`)}function Zx(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function jx(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:s.getAttribLocation(e,a),locationSize:o}}return t}function jr(s){return s!==""}function Fd(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Od(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Kx=/^[ \t]*#include +<([\w\d./]+)>/gm;function $c(s){return s.replace(Kx,Qx)}var Jx=new Map;function Qx(s,e){let t=Xe[e];if(t===void 0){let n=Jx.get(e);if(n!==void 0)t=Xe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return $c(t)}var ev=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Bd(s){return s.replace(ev,tv)}function tv(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function zd(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}function nv(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===hf?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===ph?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===_i&&(e="SHADOWMAP_TYPE_VSM"),e}function iv(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case ar:case or:e="ENVMAP_TYPE_CUBE";break;case No:e="ENVMAP_TYPE_CUBE_UV";break}return e}function sv(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case or:e="ENVMAP_MODE_REFRACTION";break}return e}function rv(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Do:e="ENVMAP_BLENDING_MULTIPLY";break;case J0:e="ENVMAP_BLENDING_MIX";break;case Q0:e="ENVMAP_BLENDING_ADD";break}return e}function av(s){let e=s.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function ov(s,e,t,n){let i=s.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=nv(t),c=iv(t),h=sv(t),u=rv(t),d=av(t),f=Yx(t),p=Zx(r),x=i.createProgram(),g,m,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(jr).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(jr).join(`
`),m.length>0&&(m+=`
`)):(g=[zd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(jr).join(`
`),m=[zd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Zi?"#define TONE_MAPPING":"",t.toneMapping!==Zi?Xe.tonemapping_pars_fragment:"",t.toneMapping!==Zi?$x("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Xe.colorspace_pars_fragment,Xx("linearToOutputTexel",t.outputColorSpace),qx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(jr).join(`
`)),a=$c(a),a=Fd(a,t),a=Od(a,t),o=$c(o),o=Fd(o,t),o=Od(o,t),a=Bd(a),o=Bd(o),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",t.glslVersion===Qu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Qu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let b=_+g+a,y=_+m+o,I=Dd(i,i.VERTEX_SHADER,b),A=Dd(i,i.FRAGMENT_SHADER,y);i.attachShader(x,I),i.attachShader(x,A),t.index0AttributeName!==void 0?i.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function R(C){if(s.debug.checkShaderErrors){let P=i.getProgramInfoLog(x).trim(),N=i.getShaderInfoLog(I).trim(),L=i.getShaderInfoLog(A).trim(),V=!0,z=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(V=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,x,I,A);else{let K=Ud(i,I,"vertex"),O=Ud(i,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+P+`
`+K+`
`+O)}else P!==""?console.warn("THREE.WebGLProgram: Program Info Log:",P):(N===""||L==="")&&(z=!1);z&&(C.diagnostics={runnable:V,programLog:P,vertexShader:{log:N,prefix:g},fragmentShader:{log:L,prefix:m}})}i.deleteShader(I),i.deleteShader(A),E=new sr(i,x),M=jx(i,x)}let E;this.getUniforms=function(){return E===void 0&&R(this),E};let M;this.getAttributes=function(){return M===void 0&&R(this),M};let v=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=i.getProgramParameter(x,Hx)),v},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Vx++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=I,this.fragmentShader=A,this}var lv=0,qc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Yc(e),t.set(e,n)),n}},Yc=class{constructor(e){this.id=lv++,this.code=e,this.usedTimes=0}};function cv(s,e,t,n,i,r,a){let o=new po,l=new qc,c=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures,f=i.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(M){return c.add(M),M===0?"uv":`uv${M}`}function g(M,v,C,P,N){let L=P.fog,V=N.geometry,z=M.isMeshStandardMaterial?P.environment:null,K=(M.isMeshStandardMaterial?t:e).get(M.envMap||z),O=K&&K.mapping===No?K.image.height:null,Q=p[M.type];M.precision!==null&&(f=i.getMaxPrecision(M.precision),f!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",f,"instead."));let ae=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,de=ae!==void 0?ae.length:0,X=0;V.morphAttributes.position!==void 0&&(X=1),V.morphAttributes.normal!==void 0&&(X=2),V.morphAttributes.color!==void 0&&(X=3);let w,U,k,$;if(Q){let ht=jn[Q];w=ht.vertexShader,U=ht.fragmentShader}else w=M.vertexShader,U=M.fragmentShader,l.update(M),k=l.getVertexShaderID(M),$=l.getFragmentShaderID(M);let Y=s.getRenderTarget(),ee=s.state.buffers.depth.getReversed(),ne=N.isInstancedMesh===!0,oe=N.isBatchedMesh===!0,Oe=!!M.map,ye=!!M.matcap,_e=!!K,B=!!M.aoMap,qe=!!M.lightMap,Ue=!!M.bumpMap,Ve=!!M.normalMap,ke=!!M.displacementMap,it=!!M.emissiveMap,Le=!!M.metalnessMap,D=!!M.roughnessMap,S=M.anisotropy>0,q=M.clearcoat>0,ie=M.dispersion>0,re=M.iridescence>0,te=M.sheen>0,De=M.transmission>0,me=S&&!!M.anisotropyMap,be=q&&!!M.clearcoatMap,rt=q&&!!M.clearcoatNormalMap,ce=q&&!!M.clearcoatRoughnessMap,Se=re&&!!M.iridescenceMap,Be=re&&!!M.iridescenceThicknessMap,He=te&&!!M.sheenColorMap,we=te&&!!M.sheenRoughnessMap,st=!!M.specularMap,Ke=!!M.specularColorMap,gt=!!M.specularIntensityMap,H=De&&!!M.transmissionMap,pe=De&&!!M.thicknessMap,J=!!M.gradientMap,se=!!M.alphaMap,ve=M.alphaTest>0,ge=!!M.alphaHash,Ye=!!M.extensions,Rt=Zi;M.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(Rt=s.toneMapping);let Qt={shaderID:Q,shaderType:M.type,shaderName:M.name,vertexShader:w,fragmentShader:U,defines:M.defines,customVertexShaderID:k,customFragmentShaderID:$,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:f,batching:oe,batchingColor:oe&&N._colorsTexture!==null,instancing:ne,instancingColor:ne&&N.instanceColor!==null,instancingMorph:ne&&N.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:Y===null?s.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:rn,alphaToCoverage:!!M.alphaToCoverage,map:Oe,matcap:ye,envMap:_e,envMapMode:_e&&K.mapping,envMapCubeUVHeight:O,aoMap:B,lightMap:qe,bumpMap:Ue,normalMap:Ve,displacementMap:d&&ke,emissiveMap:it,normalMapObjectSpace:Ve&&M.normalMapType===hp,normalMapTangentSpace:Ve&&M.normalMapType===Fo,metalnessMap:Le,roughnessMap:D,anisotropy:S,anisotropyMap:me,clearcoat:q,clearcoatMap:be,clearcoatNormalMap:rt,clearcoatRoughnessMap:ce,dispersion:ie,iridescence:re,iridescenceMap:Se,iridescenceThicknessMap:Be,sheen:te,sheenColorMap:He,sheenRoughnessMap:we,specularMap:st,specularColorMap:Ke,specularIntensityMap:gt,transmission:De,transmissionMap:H,thicknessMap:pe,gradientMap:J,opaque:M.transparent===!1&&M.blending===Yi&&M.alphaToCoverage===!1,alphaMap:se,alphaTest:ve,alphaHash:ge,combine:M.combine,mapUv:Oe&&x(M.map.channel),aoMapUv:B&&x(M.aoMap.channel),lightMapUv:qe&&x(M.lightMap.channel),bumpMapUv:Ue&&x(M.bumpMap.channel),normalMapUv:Ve&&x(M.normalMap.channel),displacementMapUv:ke&&x(M.displacementMap.channel),emissiveMapUv:it&&x(M.emissiveMap.channel),metalnessMapUv:Le&&x(M.metalnessMap.channel),roughnessMapUv:D&&x(M.roughnessMap.channel),anisotropyMapUv:me&&x(M.anisotropyMap.channel),clearcoatMapUv:be&&x(M.clearcoatMap.channel),clearcoatNormalMapUv:rt&&x(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ce&&x(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Se&&x(M.iridescenceMap.channel),iridescenceThicknessMapUv:Be&&x(M.iridescenceThicknessMap.channel),sheenColorMapUv:He&&x(M.sheenColorMap.channel),sheenRoughnessMapUv:we&&x(M.sheenRoughnessMap.channel),specularMapUv:st&&x(M.specularMap.channel),specularColorMapUv:Ke&&x(M.specularColorMap.channel),specularIntensityMapUv:gt&&x(M.specularIntensityMap.channel),transmissionMapUv:H&&x(M.transmissionMap.channel),thicknessMapUv:pe&&x(M.thicknessMap.channel),alphaMapUv:se&&x(M.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(Ve||S),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!V.attributes.uv&&(Oe||se),fog:!!L,useFog:M.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:ee,skinning:N.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:de,morphTextureStride:X,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:M.dithering,shadowMapEnabled:s.shadowMap.enabled&&C.length>0,shadowMapType:s.shadowMap.type,toneMapping:Rt,decodeVideoTexture:Oe&&M.map.isVideoTexture===!0&&tt.getTransfer(M.map.colorSpace)===ft,decodeVideoTextureEmissive:it&&M.emissiveMap.isVideoTexture===!0&&tt.getTransfer(M.emissiveMap.colorSpace)===ft,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Nt,flipSided:M.side===Ot,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Ye&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ye&&M.extensions.multiDraw===!0||oe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Qt.vertexUv1s=c.has(1),Qt.vertexUv2s=c.has(2),Qt.vertexUv3s=c.has(3),c.clear(),Qt}function m(M){let v=[];if(M.shaderID?v.push(M.shaderID):(v.push(M.customVertexShaderID),v.push(M.customFragmentShaderID)),M.defines!==void 0)for(let C in M.defines)v.push(C),v.push(M.defines[C]);return M.isRawShaderMaterial===!1&&(_(v,M),b(v,M),v.push(s.outputColorSpace)),v.push(M.customProgramCacheKey),v.join()}function _(M,v){M.push(v.precision),M.push(v.outputColorSpace),M.push(v.envMapMode),M.push(v.envMapCubeUVHeight),M.push(v.mapUv),M.push(v.alphaMapUv),M.push(v.lightMapUv),M.push(v.aoMapUv),M.push(v.bumpMapUv),M.push(v.normalMapUv),M.push(v.displacementMapUv),M.push(v.emissiveMapUv),M.push(v.metalnessMapUv),M.push(v.roughnessMapUv),M.push(v.anisotropyMapUv),M.push(v.clearcoatMapUv),M.push(v.clearcoatNormalMapUv),M.push(v.clearcoatRoughnessMapUv),M.push(v.iridescenceMapUv),M.push(v.iridescenceThicknessMapUv),M.push(v.sheenColorMapUv),M.push(v.sheenRoughnessMapUv),M.push(v.specularMapUv),M.push(v.specularColorMapUv),M.push(v.specularIntensityMapUv),M.push(v.transmissionMapUv),M.push(v.thicknessMapUv),M.push(v.combine),M.push(v.fogExp2),M.push(v.sizeAttenuation),M.push(v.morphTargetsCount),M.push(v.morphAttributeCount),M.push(v.numDirLights),M.push(v.numPointLights),M.push(v.numSpotLights),M.push(v.numSpotLightMaps),M.push(v.numHemiLights),M.push(v.numRectAreaLights),M.push(v.numDirLightShadows),M.push(v.numPointLightShadows),M.push(v.numSpotLightShadows),M.push(v.numSpotLightShadowsWithMaps),M.push(v.numLightProbes),M.push(v.shadowMapType),M.push(v.toneMapping),M.push(v.numClippingPlanes),M.push(v.numClipIntersection),M.push(v.depthPacking)}function b(M,v){o.disableAll(),v.supportsVertexTextures&&o.enable(0),v.instancing&&o.enable(1),v.instancingColor&&o.enable(2),v.instancingMorph&&o.enable(3),v.matcap&&o.enable(4),v.envMap&&o.enable(5),v.normalMapObjectSpace&&o.enable(6),v.normalMapTangentSpace&&o.enable(7),v.clearcoat&&o.enable(8),v.iridescence&&o.enable(9),v.alphaTest&&o.enable(10),v.vertexColors&&o.enable(11),v.vertexAlphas&&o.enable(12),v.vertexUv1s&&o.enable(13),v.vertexUv2s&&o.enable(14),v.vertexUv3s&&o.enable(15),v.vertexTangents&&o.enable(16),v.anisotropy&&o.enable(17),v.alphaHash&&o.enable(18),v.batching&&o.enable(19),v.dispersion&&o.enable(20),v.batchingColor&&o.enable(21),M.push(o.mask),o.disableAll(),v.fog&&o.enable(0),v.useFog&&o.enable(1),v.flatShading&&o.enable(2),v.logarithmicDepthBuffer&&o.enable(3),v.reverseDepthBuffer&&o.enable(4),v.skinning&&o.enable(5),v.morphTargets&&o.enable(6),v.morphNormals&&o.enable(7),v.morphColors&&o.enable(8),v.premultipliedAlpha&&o.enable(9),v.shadowMapEnabled&&o.enable(10),v.doubleSided&&o.enable(11),v.flipSided&&o.enable(12),v.useDepthPacking&&o.enable(13),v.dithering&&o.enable(14),v.transmission&&o.enable(15),v.sheen&&o.enable(16),v.opaque&&o.enable(17),v.pointsUvs&&o.enable(18),v.decodeVideoTexture&&o.enable(19),v.decodeVideoTextureEmissive&&o.enable(20),v.alphaToCoverage&&o.enable(21),M.push(o.mask)}function y(M){let v=p[M.type],C;if(v){let P=jn[v];C=zo.clone(P.uniforms)}else C=M.uniforms;return C}function I(M,v){let C;for(let P=0,N=h.length;P<N;P++){let L=h[P];if(L.cacheKey===v){C=L,++C.usedTimes;break}}return C===void 0&&(C=new ov(s,v,M,r),h.push(C)),C}function A(M){if(--M.usedTimes===0){let v=h.indexOf(M);h[v]=h[h.length-1],h.pop(),M.destroy()}}function R(M){l.remove(M)}function E(){l.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:y,acquireProgram:I,releaseProgram:A,releaseShaderCache:R,programs:h,dispose:E}}function hv(){let s=new WeakMap;function e(a){return s.has(a)}function t(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function uv(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function Hd(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Vd(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function a(u,d,f,p,x,g){let m=s[e];return m===void 0?(m={id:u.id,object:u,geometry:d,material:f,groupOrder:p,renderOrder:u.renderOrder,z:x,group:g},s[e]=m):(m.id=u.id,m.object=u,m.geometry=d,m.material=f,m.groupOrder=p,m.renderOrder=u.renderOrder,m.z=x,m.group=g),e++,m}function o(u,d,f,p,x,g){let m=a(u,d,f,p,x,g);f.transmission>0?n.push(m):f.transparent===!0?i.push(m):t.push(m)}function l(u,d,f,p,x,g){let m=a(u,d,f,p,x,g);f.transmission>0?n.unshift(m):f.transparent===!0?i.unshift(m):t.unshift(m)}function c(u,d){t.length>1&&t.sort(u||uv),n.length>1&&n.sort(d||Hd),i.length>1&&i.sort(d||Hd)}function h(){for(let u=e,d=s.length;u<d;u++){let f=s[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:o,unshift:l,finish:h,sort:c}}function dv(){let s=new WeakMap;function e(n,i){let r=s.get(n),a;return r===void 0?(a=new Vd,s.set(n,[a])):i>=r.length?(a=new Vd,r.push(a)):a=r[i],a}function t(){s=new WeakMap}return{get:e,dispose:t}}function fv(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new F,color:new ue};break;case"SpotLight":t={position:new F,direction:new F,color:new ue,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new ue,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new ue,groundColor:new ue};break;case"RectAreaLight":t={color:new ue,position:new F,halfWidth:new F,halfHeight:new F};break}return s[e.id]=t,t}}}function pv(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var mv=0;function gv(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function xv(s){let e=new fv,t=pv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new F);let i=new F,r=new Pe,a=new Pe;function o(c){let h=0,u=0,d=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let f=0,p=0,x=0,g=0,m=0,_=0,b=0,y=0,I=0,A=0,R=0;c.sort(gv);for(let M=0,v=c.length;M<v;M++){let C=c[M],P=C.color,N=C.intensity,L=C.distance,V=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=P.r*N,u+=P.g*N,d+=P.b*N;else if(C.isLightProbe){for(let z=0;z<9;z++)n.probe[z].addScaledVector(C.sh.coefficients[z],N);R++}else if(C.isDirectionalLight){let z=e.get(C);if(z.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let K=C.shadow,O=t.get(C);O.shadowIntensity=K.intensity,O.shadowBias=K.bias,O.shadowNormalBias=K.normalBias,O.shadowRadius=K.radius,O.shadowMapSize=K.mapSize,n.directionalShadow[f]=O,n.directionalShadowMap[f]=V,n.directionalShadowMatrix[f]=C.shadow.matrix,_++}n.directional[f]=z,f++}else if(C.isSpotLight){let z=e.get(C);z.position.setFromMatrixPosition(C.matrixWorld),z.color.copy(P).multiplyScalar(N),z.distance=L,z.coneCos=Math.cos(C.angle),z.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),z.decay=C.decay,n.spot[x]=z;let K=C.shadow;if(C.map&&(n.spotLightMap[I]=C.map,I++,K.updateMatrices(C),C.castShadow&&A++),n.spotLightMatrix[x]=K.matrix,C.castShadow){let O=t.get(C);O.shadowIntensity=K.intensity,O.shadowBias=K.bias,O.shadowNormalBias=K.normalBias,O.shadowRadius=K.radius,O.shadowMapSize=K.mapSize,n.spotShadow[x]=O,n.spotShadowMap[x]=V,y++}x++}else if(C.isRectAreaLight){let z=e.get(C);z.color.copy(P).multiplyScalar(N),z.halfWidth.set(C.width*.5,0,0),z.halfHeight.set(0,C.height*.5,0),n.rectArea[g]=z,g++}else if(C.isPointLight){let z=e.get(C);if(z.color.copy(C.color).multiplyScalar(C.intensity),z.distance=C.distance,z.decay=C.decay,C.castShadow){let K=C.shadow,O=t.get(C);O.shadowIntensity=K.intensity,O.shadowBias=K.bias,O.shadowNormalBias=K.normalBias,O.shadowRadius=K.radius,O.shadowMapSize=K.mapSize,O.shadowCameraNear=K.camera.near,O.shadowCameraFar=K.camera.far,n.pointShadow[p]=O,n.pointShadowMap[p]=V,n.pointShadowMatrix[p]=C.shadow.matrix,b++}n.point[p]=z,p++}else if(C.isHemisphereLight){let z=e.get(C);z.skyColor.copy(C.color).multiplyScalar(N),z.groundColor.copy(C.groundColor).multiplyScalar(N),n.hemi[m]=z,m++}}g>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=fe.LTC_FLOAT_1,n.rectAreaLTC2=fe.LTC_FLOAT_2):(n.rectAreaLTC1=fe.LTC_HALF_1,n.rectAreaLTC2=fe.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let E=n.hash;(E.directionalLength!==f||E.pointLength!==p||E.spotLength!==x||E.rectAreaLength!==g||E.hemiLength!==m||E.numDirectionalShadows!==_||E.numPointShadows!==b||E.numSpotShadows!==y||E.numSpotMaps!==I||E.numLightProbes!==R)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=g,n.point.length=p,n.hemi.length=m,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=y+I-A,n.spotLightMap.length=I,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=R,E.directionalLength=f,E.pointLength=p,E.spotLength=x,E.rectAreaLength=g,E.hemiLength=m,E.numDirectionalShadows=_,E.numPointShadows=b,E.numSpotShadows=y,E.numSpotMaps=I,E.numLightProbes=R,n.version=mv++)}function l(c,h){let u=0,d=0,f=0,p=0,x=0,g=h.matrixWorldInverse;for(let m=0,_=c.length;m<_;m++){let b=c[m];if(b.isDirectionalLight){let y=n.directional[u];y.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(g),u++}else if(b.isSpotLight){let y=n.spot[f];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(g),f++}else if(b.isRectAreaLight){let y=n.rectArea[p];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(g),a.identity(),r.copy(b.matrixWorld),r.premultiply(g),a.extractRotation(r),y.halfWidth.set(b.width*.5,0,0),y.halfHeight.set(0,b.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),p++}else if(b.isPointLight){let y=n.point[d];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(g),d++}else if(b.isHemisphereLight){let y=n.hemi[x];y.direction.setFromMatrixPosition(b.matrixWorld),y.direction.transformDirection(g),x++}}}return{setup:o,setupView:l,state:n}}function Gd(s){let e=new xv(s),t=[],n=[];function i(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function vv(s){let e=new WeakMap;function t(i,r=0){let a=e.get(i),o;return a===void 0?(o=new Gd(s),e.set(i,[o])):r>=a.length?(o=new Gd(s),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var Zc=class extends hn{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=lp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},jc=class extends hn{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},yv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,_v=`uniform sampler2D shadow_pass;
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
}`;function bv(s,e,t){let n=new ra,i=new Me,r=new Me,a=new ze,o=new Zc({depthPacking:cp}),l=new jc,c={},h=t.maxTextureSize,u={[Rn]:Ot,[Ot]:Rn,[Nt]:Nt},d=new wt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Me},radius:{value:4}},vertexShader:yv,fragmentShader:_v}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new dt;p.setAttribute("position",new Qe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Ae(p,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=hf;let m=this.type;this.render=function(A,R,E){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||A.length===0)return;let M=s.getRenderTarget(),v=s.getActiveCubeFace(),C=s.getActiveMipmapLevel(),P=s.state;P.setBlending(qi),P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let N=m!==_i&&this.type===_i,L=m===_i&&this.type!==_i;for(let V=0,z=A.length;V<z;V++){let K=A[V],O=K.shadow;if(O===void 0){console.warn("THREE.WebGLShadowMap:",K,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;i.copy(O.mapSize);let Q=O.getFrameExtents();if(i.multiply(Q),r.copy(O.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/Q.x),i.x=r.x*Q.x,O.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/Q.y),i.y=r.y*Q.y,O.mapSize.y=r.y)),O.map===null||N===!0||L===!0){let de=this.type!==_i?{minFilter:sn,magFilter:sn}:{};O.map!==null&&O.map.dispose(),O.map=new bt(i.x,i.y,de),O.map.texture.name=K.name+".shadowMap",O.camera.updateProjectionMatrix()}s.setRenderTarget(O.map),s.clear();let ae=O.getViewportCount();for(let de=0;de<ae;de++){let X=O.getViewport(de);a.set(r.x*X.x,r.y*X.y,r.x*X.z,r.y*X.w),P.viewport(a),O.updateMatrices(K,de),n=O.getFrustum(),y(R,E,O.camera,K,this.type)}O.isPointLightShadow!==!0&&this.type===_i&&_(O,E),O.needsUpdate=!1}m=this.type,g.needsUpdate=!1,s.setRenderTarget(M,v,C)};function _(A,R){let E=e.update(x);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new bt(i.x,i.y)),d.uniforms.shadow_pass.value=A.map.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,s.setRenderTarget(A.mapPass),s.clear(),s.renderBufferDirect(R,null,E,d,x,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,s.setRenderTarget(A.map),s.clear(),s.renderBufferDirect(R,null,E,f,x,null)}function b(A,R,E,M){let v=null,C=E.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(C!==void 0)v=C;else if(v=E.isPointLight===!0?l:o,s.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){let P=v.uuid,N=R.uuid,L=c[P];L===void 0&&(L={},c[P]=L);let V=L[N];V===void 0&&(V=v.clone(),L[N]=V,R.addEventListener("dispose",I)),v=V}if(v.visible=R.visible,v.wireframe=R.wireframe,M===_i?v.side=R.shadowSide!==null?R.shadowSide:R.side:v.side=R.shadowSide!==null?R.shadowSide:u[R.side],v.alphaMap=R.alphaMap,v.alphaTest=R.alphaTest,v.map=R.map,v.clipShadows=R.clipShadows,v.clippingPlanes=R.clippingPlanes,v.clipIntersection=R.clipIntersection,v.displacementMap=R.displacementMap,v.displacementScale=R.displacementScale,v.displacementBias=R.displacementBias,v.wireframeLinewidth=R.wireframeLinewidth,v.linewidth=R.linewidth,E.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let P=s.properties.get(v);P.light=E}return v}function y(A,R,E,M,v){if(A.visible===!1)return;if(A.layers.test(R.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&v===_i)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,A.matrixWorld);let N=e.update(A),L=A.material;if(Array.isArray(L)){let V=N.groups;for(let z=0,K=V.length;z<K;z++){let O=V[z],Q=L[O.materialIndex];if(Q&&Q.visible){let ae=b(A,Q,M,v);A.onBeforeShadow(s,A,R,E,N,ae,O),s.renderBufferDirect(E,null,N,ae,A,O),A.onAfterShadow(s,A,R,E,N,ae,O)}}}else if(L.visible){let V=b(A,L,M,v);A.onBeforeShadow(s,A,R,E,N,V,null),s.renderBufferDirect(E,null,N,V,A,null),A.onAfterShadow(s,A,R,E,N,V,null)}}let P=A.children;for(let N=0,L=P.length;N<L;N++)y(P[N],R,E,M,v)}function I(A){A.target.removeEventListener("dispose",I);for(let E in c){let M=c[E],v=A.target.uuid;v in M&&(M[v].dispose(),delete M[v])}}}var Mv={[ic]:sc,[rc]:lc,[ac]:cc,[rr]:oc,[sc]:ic,[lc]:rc,[cc]:ac,[oc]:rr};function Sv(s,e){function t(){let H=!1,pe=new ze,J=null,se=new ze(0,0,0,0);return{setMask:function(ve){J!==ve&&!H&&(s.colorMask(ve,ve,ve,ve),J=ve)},setLocked:function(ve){H=ve},setClear:function(ve,ge,Ye,Rt,Qt){Qt===!0&&(ve*=Rt,ge*=Rt,Ye*=Rt),pe.set(ve,ge,Ye,Rt),se.equals(pe)===!1&&(s.clearColor(ve,ge,Ye,Rt),se.copy(pe))},reset:function(){H=!1,J=null,se.set(-1,0,0,0)}}}function n(){let H=!1,pe=!1,J=null,se=null,ve=null;return{setReversed:function(ge){if(pe!==ge){let Ye=e.get("EXT_clip_control");pe?Ye.clipControlEXT(Ye.LOWER_LEFT_EXT,Ye.ZERO_TO_ONE_EXT):Ye.clipControlEXT(Ye.LOWER_LEFT_EXT,Ye.NEGATIVE_ONE_TO_ONE_EXT);let Rt=ve;ve=null,this.setClear(Rt)}pe=ge},getReversed:function(){return pe},setTest:function(ge){ge?Y(s.DEPTH_TEST):ee(s.DEPTH_TEST)},setMask:function(ge){J!==ge&&!H&&(s.depthMask(ge),J=ge)},setFunc:function(ge){if(pe&&(ge=Mv[ge]),se!==ge){switch(ge){case ic:s.depthFunc(s.NEVER);break;case sc:s.depthFunc(s.ALWAYS);break;case rc:s.depthFunc(s.LESS);break;case rr:s.depthFunc(s.LEQUAL);break;case ac:s.depthFunc(s.EQUAL);break;case oc:s.depthFunc(s.GEQUAL);break;case lc:s.depthFunc(s.GREATER);break;case cc:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}se=ge}},setLocked:function(ge){H=ge},setClear:function(ge){ve!==ge&&(pe&&(ge=1-ge),s.clearDepth(ge),ve=ge)},reset:function(){H=!1,J=null,se=null,ve=null,pe=!1}}}function i(){let H=!1,pe=null,J=null,se=null,ve=null,ge=null,Ye=null,Rt=null,Qt=null;return{setTest:function(ht){H||(ht?Y(s.STENCIL_TEST):ee(s.STENCIL_TEST))},setMask:function(ht){pe!==ht&&!H&&(s.stencilMask(ht),pe=ht)},setFunc:function(ht,Dn,di){(J!==ht||se!==Dn||ve!==di)&&(s.stencilFunc(ht,Dn,di),J=ht,se=Dn,ve=di)},setOp:function(ht,Dn,di){(ge!==ht||Ye!==Dn||Rt!==di)&&(s.stencilOp(ht,Dn,di),ge=ht,Ye=Dn,Rt=di)},setLocked:function(ht){H=ht},setClear:function(ht){Qt!==ht&&(s.clearStencil(ht),Qt=ht)},reset:function(){H=!1,pe=null,J=null,se=null,ve=null,ge=null,Ye=null,Rt=null,Qt=null}}}let r=new t,a=new n,o=new i,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,f=[],p=null,x=!1,g=null,m=null,_=null,b=null,y=null,I=null,A=null,R=new ue(0,0,0),E=0,M=!1,v=null,C=null,P=null,N=null,L=null,V=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,K=0,O=s.getParameter(s.VERSION);O.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(O)[1]),z=K>=1):O.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),z=K>=2);let Q=null,ae={},de=s.getParameter(s.SCISSOR_BOX),X=s.getParameter(s.VIEWPORT),w=new ze().fromArray(de),U=new ze().fromArray(X);function k(H,pe,J,se){let ve=new Uint8Array(4),ge=s.createTexture();s.bindTexture(H,ge),s.texParameteri(H,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(H,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Ye=0;Ye<J;Ye++)H===s.TEXTURE_3D||H===s.TEXTURE_2D_ARRAY?s.texImage3D(pe,0,s.RGBA,1,1,se,0,s.RGBA,s.UNSIGNED_BYTE,ve):s.texImage2D(pe+Ye,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ve);return ge}let $={};$[s.TEXTURE_2D]=k(s.TEXTURE_2D,s.TEXTURE_2D,1),$[s.TEXTURE_CUBE_MAP]=k(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),$[s.TEXTURE_2D_ARRAY]=k(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),$[s.TEXTURE_3D]=k(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Y(s.DEPTH_TEST),a.setFunc(rr),Ue(!1),Ve(Xu),Y(s.CULL_FACE),B(qi);function Y(H){h[H]!==!0&&(s.enable(H),h[H]=!0)}function ee(H){h[H]!==!1&&(s.disable(H),h[H]=!1)}function ne(H,pe){return u[H]!==pe?(s.bindFramebuffer(H,pe),u[H]=pe,H===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=pe),H===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=pe),!0):!1}function oe(H,pe){let J=f,se=!1;if(H){J=d.get(pe),J===void 0&&(J=[],d.set(pe,J));let ve=H.textures;if(J.length!==ve.length||J[0]!==s.COLOR_ATTACHMENT0){for(let ge=0,Ye=ve.length;ge<Ye;ge++)J[ge]=s.COLOR_ATTACHMENT0+ge;J.length=ve.length,se=!0}}else J[0]!==s.BACK&&(J[0]=s.BACK,se=!0);se&&s.drawBuffers(J)}function Oe(H){return p!==H?(s.useProgram(H),p=H,!0):!1}let ye={[_s]:s.FUNC_ADD,[N0]:s.FUNC_SUBTRACT,[U0]:s.FUNC_REVERSE_SUBTRACT};ye[F0]=s.MIN,ye[O0]=s.MAX;let _e={[B0]:s.ZERO,[z0]:s.ONE,[H0]:s.SRC_COLOR,[tc]:s.SRC_ALPHA,[q0]:s.SRC_ALPHA_SATURATE,[X0]:s.DST_COLOR,[G0]:s.DST_ALPHA,[V0]:s.ONE_MINUS_SRC_COLOR,[nc]:s.ONE_MINUS_SRC_ALPHA,[$0]:s.ONE_MINUS_DST_COLOR,[W0]:s.ONE_MINUS_DST_ALPHA,[Y0]:s.CONSTANT_COLOR,[Z0]:s.ONE_MINUS_CONSTANT_COLOR,[j0]:s.CONSTANT_ALPHA,[K0]:s.ONE_MINUS_CONSTANT_ALPHA};function B(H,pe,J,se,ve,ge,Ye,Rt,Qt,ht){if(H===qi){x===!0&&(ee(s.BLEND),x=!1);return}if(x===!1&&(Y(s.BLEND),x=!0),H!==D0){if(H!==g||ht!==M){if((m!==_s||y!==_s)&&(s.blendEquation(s.FUNC_ADD),m=_s,y=_s),ht)switch(H){case Yi:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Kn:s.blendFunc(s.ONE,s.ONE);break;case $u:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case qu:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}else switch(H){case Yi:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Kn:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case $u:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case qu:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}_=null,b=null,I=null,A=null,R.set(0,0,0),E=0,g=H,M=ht}return}ve=ve||pe,ge=ge||J,Ye=Ye||se,(pe!==m||ve!==y)&&(s.blendEquationSeparate(ye[pe],ye[ve]),m=pe,y=ve),(J!==_||se!==b||ge!==I||Ye!==A)&&(s.blendFuncSeparate(_e[J],_e[se],_e[ge],_e[Ye]),_=J,b=se,I=ge,A=Ye),(Rt.equals(R)===!1||Qt!==E)&&(s.blendColor(Rt.r,Rt.g,Rt.b,Qt),R.copy(Rt),E=Qt),g=H,M=!1}function qe(H,pe){H.side===Nt?ee(s.CULL_FACE):Y(s.CULL_FACE);let J=H.side===Ot;pe&&(J=!J),Ue(J),H.blending===Yi&&H.transparent===!1?B(qi):B(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),a.setFunc(H.depthFunc),a.setTest(H.depthTest),a.setMask(H.depthWrite),r.setMask(H.colorWrite);let se=H.stencilWrite;o.setTest(se),se&&(o.setMask(H.stencilWriteMask),o.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),o.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),it(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?Y(s.SAMPLE_ALPHA_TO_COVERAGE):ee(s.SAMPLE_ALPHA_TO_COVERAGE)}function Ue(H){v!==H&&(H?s.frontFace(s.CW):s.frontFace(s.CCW),v=H)}function Ve(H){H!==L0?(Y(s.CULL_FACE),H!==C&&(H===Xu?s.cullFace(s.BACK):H===k0?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):ee(s.CULL_FACE),C=H}function ke(H){H!==P&&(z&&s.lineWidth(H),P=H)}function it(H,pe,J){H?(Y(s.POLYGON_OFFSET_FILL),(N!==pe||L!==J)&&(s.polygonOffset(pe,J),N=pe,L=J)):ee(s.POLYGON_OFFSET_FILL)}function Le(H){H?Y(s.SCISSOR_TEST):ee(s.SCISSOR_TEST)}function D(H){H===void 0&&(H=s.TEXTURE0+V-1),Q!==H&&(s.activeTexture(H),Q=H)}function S(H,pe,J){J===void 0&&(Q===null?J=s.TEXTURE0+V-1:J=Q);let se=ae[J];se===void 0&&(se={type:void 0,texture:void 0},ae[J]=se),(se.type!==H||se.texture!==pe)&&(Q!==J&&(s.activeTexture(J),Q=J),s.bindTexture(H,pe||$[H]),se.type=H,se.texture=pe)}function q(){let H=ae[Q];H!==void 0&&H.type!==void 0&&(s.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function ie(){try{s.compressedTexImage2D.apply(s,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function re(){try{s.compressedTexImage3D.apply(s,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function te(){try{s.texSubImage2D.apply(s,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function De(){try{s.texSubImage3D.apply(s,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function me(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function be(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function rt(){try{s.texStorage2D.apply(s,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ce(){try{s.texStorage3D.apply(s,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Se(){try{s.texImage2D.apply(s,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Be(){try{s.texImage3D.apply(s,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function He(H){w.equals(H)===!1&&(s.scissor(H.x,H.y,H.z,H.w),w.copy(H))}function we(H){U.equals(H)===!1&&(s.viewport(H.x,H.y,H.z,H.w),U.copy(H))}function st(H,pe){let J=c.get(pe);J===void 0&&(J=new WeakMap,c.set(pe,J));let se=J.get(H);se===void 0&&(se=s.getUniformBlockIndex(pe,H.name),J.set(H,se))}function Ke(H,pe){let se=c.get(pe).get(H);l.get(pe)!==se&&(s.uniformBlockBinding(pe,se,H.__bindingPointIndex),l.set(pe,se))}function gt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},Q=null,ae={},u={},d=new WeakMap,f=[],p=null,x=!1,g=null,m=null,_=null,b=null,y=null,I=null,A=null,R=new ue(0,0,0),E=0,M=!1,v=null,C=null,P=null,N=null,L=null,w.set(0,0,s.canvas.width,s.canvas.height),U.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Y,disable:ee,bindFramebuffer:ne,drawBuffers:oe,useProgram:Oe,setBlending:B,setMaterial:qe,setFlipSided:Ue,setCullFace:Ve,setLineWidth:ke,setPolygonOffset:it,setScissorTest:Le,activeTexture:D,bindTexture:S,unbindTexture:q,compressedTexImage2D:ie,compressedTexImage3D:re,texImage2D:Se,texImage3D:Be,updateUBOMapping:st,uniformBlockBinding:Ke,texStorage2D:rt,texStorage3D:ce,texSubImage2D:te,texSubImage3D:De,compressedTexSubImage2D:me,compressedTexSubImage3D:be,scissor:He,viewport:we,reset:gt}}function Wd(s,e,t,n){let i=wv(n);switch(t){case mf:return s*e;case xf:return s*e;case vf:return s*e*2;case Ts:return s*e/i.components*i.byteLength;case _h:return s*e/i.components*i.byteLength;case yf:return s*e*2/i.components*i.byteLength;case bh:return s*e*2/i.components*i.byteLength;case gf:return s*e*3/i.components*i.byteLength;case nn:return s*e*4/i.components*i.byteLength;case Mh:return s*e*4/i.components*i.byteLength;case ro:case ao:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case oo:case lo:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case fc:case mc:return Math.max(s,16)*Math.max(e,8)/4;case dc:case pc:return Math.max(s,8)*Math.max(e,8)/2;case gc:case xc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case vc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case yc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case _c:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case bc:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Mc:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Sc:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case wc:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Tc:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Ec:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Ac:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Rc:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Cc:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Ic:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Pc:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Lc:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case co:case kc:case Dc:return Math.ceil(s/4)*Math.ceil(e/4)*16;case _f:case Nc:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Uc:case Fc:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function wv(s){switch(s){case Gn:case df:return{byteLength:1,components:1};case na:case ff:case qt:return{byteLength:2,components:1};case vh:case yh:return{byteLength:2,components:4};case Ss:case xh:case Hn:return{byteLength:4,components:1};case pf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function Tv(s,e,t,n,i,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Me,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(D,S){return f?new OffscreenCanvas(D,S):ia("canvas")}function x(D,S,q){let ie=1,re=Le(D);if((re.width>q||re.height>q)&&(ie=q/Math.max(re.width,re.height)),ie<1)if(typeof HTMLImageElement!="undefined"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&D instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&D instanceof ImageBitmap||typeof VideoFrame!="undefined"&&D instanceof VideoFrame){let te=Math.floor(ie*re.width),De=Math.floor(ie*re.height);u===void 0&&(u=p(te,De));let me=S?p(te,De):u;return me.width=te,me.height=De,me.getContext("2d").drawImage(D,0,0,te,De),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+re.width+"x"+re.height+") to ("+te+"x"+De+")."),me}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+re.width+"x"+re.height+")."),D;return D}function g(D){return D.generateMipmaps}function m(D){s.generateMipmap(D)}function _(D){return D.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?s.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function b(D,S,q,ie,re=!1){if(D!==null){if(s[D]!==void 0)return s[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let te=S;if(S===s.RED&&(q===s.FLOAT&&(te=s.R32F),q===s.HALF_FLOAT&&(te=s.R16F),q===s.UNSIGNED_BYTE&&(te=s.R8)),S===s.RED_INTEGER&&(q===s.UNSIGNED_BYTE&&(te=s.R8UI),q===s.UNSIGNED_SHORT&&(te=s.R16UI),q===s.UNSIGNED_INT&&(te=s.R32UI),q===s.BYTE&&(te=s.R8I),q===s.SHORT&&(te=s.R16I),q===s.INT&&(te=s.R32I)),S===s.RG&&(q===s.FLOAT&&(te=s.RG32F),q===s.HALF_FLOAT&&(te=s.RG16F),q===s.UNSIGNED_BYTE&&(te=s.RG8)),S===s.RG_INTEGER&&(q===s.UNSIGNED_BYTE&&(te=s.RG8UI),q===s.UNSIGNED_SHORT&&(te=s.RG16UI),q===s.UNSIGNED_INT&&(te=s.RG32UI),q===s.BYTE&&(te=s.RG8I),q===s.SHORT&&(te=s.RG16I),q===s.INT&&(te=s.RG32I)),S===s.RGB_INTEGER&&(q===s.UNSIGNED_BYTE&&(te=s.RGB8UI),q===s.UNSIGNED_SHORT&&(te=s.RGB16UI),q===s.UNSIGNED_INT&&(te=s.RGB32UI),q===s.BYTE&&(te=s.RGB8I),q===s.SHORT&&(te=s.RGB16I),q===s.INT&&(te=s.RGB32I)),S===s.RGBA_INTEGER&&(q===s.UNSIGNED_BYTE&&(te=s.RGBA8UI),q===s.UNSIGNED_SHORT&&(te=s.RGBA16UI),q===s.UNSIGNED_INT&&(te=s.RGBA32UI),q===s.BYTE&&(te=s.RGBA8I),q===s.SHORT&&(te=s.RGBA16I),q===s.INT&&(te=s.RGBA32I)),S===s.RGB&&q===s.UNSIGNED_INT_5_9_9_9_REV&&(te=s.RGB9_E5),S===s.RGBA){let De=re?Oo:tt.getTransfer(ie);q===s.FLOAT&&(te=s.RGBA32F),q===s.HALF_FLOAT&&(te=s.RGBA16F),q===s.UNSIGNED_BYTE&&(te=De===ft?s.SRGB8_ALPHA8:s.RGBA8),q===s.UNSIGNED_SHORT_4_4_4_4&&(te=s.RGBA4),q===s.UNSIGNED_SHORT_5_5_5_1&&(te=s.RGB5_A1)}return(te===s.R16F||te===s.R32F||te===s.RG16F||te===s.RG32F||te===s.RGBA16F||te===s.RGBA32F)&&e.get("EXT_color_buffer_float"),te}function y(D,S){let q;return D?S===null||S===Ss||S===lr?q=s.DEPTH24_STENCIL8:S===Hn?q=s.DEPTH32F_STENCIL8:S===na&&(q=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Ss||S===lr?q=s.DEPTH_COMPONENT24:S===Hn?q=s.DEPTH_COMPONENT32F:S===na&&(q=s.DEPTH_COMPONENT16),q}function I(D,S){return g(D)===!0||D.isFramebufferTexture&&D.minFilter!==sn&&D.minFilter!==St?Math.log2(Math.max(S.width,S.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?S.mipmaps.length:1}function A(D){let S=D.target;S.removeEventListener("dispose",A),E(S),S.isVideoTexture&&h.delete(S)}function R(D){let S=D.target;S.removeEventListener("dispose",R),v(S)}function E(D){let S=n.get(D);if(S.__webglInit===void 0)return;let q=D.source,ie=d.get(q);if(ie){let re=ie[S.__cacheKey];re.usedTimes--,re.usedTimes===0&&M(D),Object.keys(ie).length===0&&d.delete(q)}n.remove(D)}function M(D){let S=n.get(D);s.deleteTexture(S.__webglTexture);let q=D.source,ie=d.get(q);delete ie[S.__cacheKey],a.memory.textures--}function v(D){let S=n.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),n.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let ie=0;ie<6;ie++){if(Array.isArray(S.__webglFramebuffer[ie]))for(let re=0;re<S.__webglFramebuffer[ie].length;re++)s.deleteFramebuffer(S.__webglFramebuffer[ie][re]);else s.deleteFramebuffer(S.__webglFramebuffer[ie]);S.__webglDepthbuffer&&s.deleteRenderbuffer(S.__webglDepthbuffer[ie])}else{if(Array.isArray(S.__webglFramebuffer))for(let ie=0;ie<S.__webglFramebuffer.length;ie++)s.deleteFramebuffer(S.__webglFramebuffer[ie]);else s.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&s.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&s.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let ie=0;ie<S.__webglColorRenderbuffer.length;ie++)S.__webglColorRenderbuffer[ie]&&s.deleteRenderbuffer(S.__webglColorRenderbuffer[ie]);S.__webglDepthRenderbuffer&&s.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let q=D.textures;for(let ie=0,re=q.length;ie<re;ie++){let te=n.get(q[ie]);te.__webglTexture&&(s.deleteTexture(te.__webglTexture),a.memory.textures--),n.remove(q[ie])}n.remove(D)}let C=0;function P(){C=0}function N(){let D=C;return D>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+i.maxTextures),C+=1,D}function L(D){let S=[];return S.push(D.wrapS),S.push(D.wrapT),S.push(D.wrapR||0),S.push(D.magFilter),S.push(D.minFilter),S.push(D.anisotropy),S.push(D.internalFormat),S.push(D.format),S.push(D.type),S.push(D.generateMipmaps),S.push(D.premultiplyAlpha),S.push(D.flipY),S.push(D.unpackAlignment),S.push(D.colorSpace),S.join()}function V(D,S){let q=n.get(D);if(D.isVideoTexture&&ke(D),D.isRenderTargetTexture===!1&&D.version>0&&q.__version!==D.version){let ie=D.image;if(ie===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ie.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{U(q,D,S);return}}t.bindTexture(s.TEXTURE_2D,q.__webglTexture,s.TEXTURE0+S)}function z(D,S){let q=n.get(D);if(D.version>0&&q.__version!==D.version){U(q,D,S);return}t.bindTexture(s.TEXTURE_2D_ARRAY,q.__webglTexture,s.TEXTURE0+S)}function K(D,S){let q=n.get(D);if(D.version>0&&q.__version!==D.version){U(q,D,S);return}t.bindTexture(s.TEXTURE_3D,q.__webglTexture,s.TEXTURE0+S)}function O(D,S){let q=n.get(D);if(D.version>0&&q.__version!==D.version){k(q,D,S);return}t.bindTexture(s.TEXTURE_CUBE_MAP,q.__webglTexture,s.TEXTURE0+S)}let Q={[cn]:s.REPEAT,[Mi]:s.CLAMP_TO_EDGE,[ta]:s.MIRRORED_REPEAT},ae={[sn]:s.NEAREST,[gh]:s.NEAREST_MIPMAP_NEAREST,[er]:s.NEAREST_MIPMAP_LINEAR,[St]:s.LINEAR,[Kr]:s.LINEAR_MIPMAP_NEAREST,[ln]:s.LINEAR_MIPMAP_LINEAR},de={[up]:s.NEVER,[xp]:s.ALWAYS,[dp]:s.LESS,[Mf]:s.LEQUAL,[fp]:s.EQUAL,[gp]:s.GEQUAL,[pp]:s.GREATER,[mp]:s.NOTEQUAL};function X(D,S){if(S.type===Hn&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===St||S.magFilter===Kr||S.magFilter===er||S.magFilter===ln||S.minFilter===St||S.minFilter===Kr||S.minFilter===er||S.minFilter===ln)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(D,s.TEXTURE_WRAP_S,Q[S.wrapS]),s.texParameteri(D,s.TEXTURE_WRAP_T,Q[S.wrapT]),(D===s.TEXTURE_3D||D===s.TEXTURE_2D_ARRAY)&&s.texParameteri(D,s.TEXTURE_WRAP_R,Q[S.wrapR]),s.texParameteri(D,s.TEXTURE_MAG_FILTER,ae[S.magFilter]),s.texParameteri(D,s.TEXTURE_MIN_FILTER,ae[S.minFilter]),S.compareFunction&&(s.texParameteri(D,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(D,s.TEXTURE_COMPARE_FUNC,de[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===sn||S.minFilter!==er&&S.minFilter!==ln||S.type===Hn&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let q=e.get("EXT_texture_filter_anisotropic");s.texParameterf(D,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,i.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function w(D,S){let q=!1;D.__webglInit===void 0&&(D.__webglInit=!0,S.addEventListener("dispose",A));let ie=S.source,re=d.get(ie);re===void 0&&(re={},d.set(ie,re));let te=L(S);if(te!==D.__cacheKey){re[te]===void 0&&(re[te]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,q=!0),re[te].usedTimes++;let De=re[D.__cacheKey];De!==void 0&&(re[D.__cacheKey].usedTimes--,De.usedTimes===0&&M(S)),D.__cacheKey=te,D.__webglTexture=re[te].texture}return q}function U(D,S,q){let ie=s.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(ie=s.TEXTURE_2D_ARRAY),S.isData3DTexture&&(ie=s.TEXTURE_3D);let re=w(D,S),te=S.source;t.bindTexture(ie,D.__webglTexture,s.TEXTURE0+q);let De=n.get(te);if(te.version!==De.__version||re===!0){t.activeTexture(s.TEXTURE0+q);let me=tt.getPrimaries(tt.workingColorSpace),be=S.colorSpace===Xi?null:tt.getPrimaries(S.colorSpace),rt=S.colorSpace===Xi||me===be?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,rt);let ce=x(S.image,!1,i.maxTextureSize);ce=it(S,ce);let Se=r.convert(S.format,S.colorSpace),Be=r.convert(S.type),He=b(S.internalFormat,Se,Be,S.colorSpace,S.isVideoTexture);X(ie,S);let we,st=S.mipmaps,Ke=S.isVideoTexture!==!0,gt=De.__version===void 0||re===!0,H=te.dataReady,pe=I(S,ce);if(S.isDepthTexture)He=y(S.format===cr,S.type),gt&&(Ke?t.texStorage2D(s.TEXTURE_2D,1,He,ce.width,ce.height):t.texImage2D(s.TEXTURE_2D,0,He,ce.width,ce.height,0,Se,Be,null));else if(S.isDataTexture)if(st.length>0){Ke&&gt&&t.texStorage2D(s.TEXTURE_2D,pe,He,st[0].width,st[0].height);for(let J=0,se=st.length;J<se;J++)we=st[J],Ke?H&&t.texSubImage2D(s.TEXTURE_2D,J,0,0,we.width,we.height,Se,Be,we.data):t.texImage2D(s.TEXTURE_2D,J,He,we.width,we.height,0,Se,Be,we.data);S.generateMipmaps=!1}else Ke?(gt&&t.texStorage2D(s.TEXTURE_2D,pe,He,ce.width,ce.height),H&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,ce.width,ce.height,Se,Be,ce.data)):t.texImage2D(s.TEXTURE_2D,0,He,ce.width,ce.height,0,Se,Be,ce.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Ke&&gt&&t.texStorage3D(s.TEXTURE_2D_ARRAY,pe,He,st[0].width,st[0].height,ce.depth);for(let J=0,se=st.length;J<se;J++)if(we=st[J],S.format!==nn)if(Se!==null)if(Ke){if(H)if(S.layerUpdates.size>0){let ve=Wd(we.width,we.height,S.format,S.type);for(let ge of S.layerUpdates){let Ye=we.data.subarray(ge*ve/we.data.BYTES_PER_ELEMENT,(ge+1)*ve/we.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,J,0,0,ge,we.width,we.height,1,Se,Ye)}S.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,J,0,0,0,we.width,we.height,ce.depth,Se,we.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,J,He,we.width,we.height,ce.depth,0,we.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ke?H&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,J,0,0,0,we.width,we.height,ce.depth,Se,Be,we.data):t.texImage3D(s.TEXTURE_2D_ARRAY,J,He,we.width,we.height,ce.depth,0,Se,Be,we.data)}else{Ke&&gt&&t.texStorage2D(s.TEXTURE_2D,pe,He,st[0].width,st[0].height);for(let J=0,se=st.length;J<se;J++)we=st[J],S.format!==nn?Se!==null?Ke?H&&t.compressedTexSubImage2D(s.TEXTURE_2D,J,0,0,we.width,we.height,Se,we.data):t.compressedTexImage2D(s.TEXTURE_2D,J,He,we.width,we.height,0,we.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ke?H&&t.texSubImage2D(s.TEXTURE_2D,J,0,0,we.width,we.height,Se,Be,we.data):t.texImage2D(s.TEXTURE_2D,J,He,we.width,we.height,0,Se,Be,we.data)}else if(S.isDataArrayTexture)if(Ke){if(gt&&t.texStorage3D(s.TEXTURE_2D_ARRAY,pe,He,ce.width,ce.height,ce.depth),H)if(S.layerUpdates.size>0){let J=Wd(ce.width,ce.height,S.format,S.type);for(let se of S.layerUpdates){let ve=ce.data.subarray(se*J/ce.data.BYTES_PER_ELEMENT,(se+1)*J/ce.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,se,ce.width,ce.height,1,Se,Be,ve)}S.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ce.width,ce.height,ce.depth,Se,Be,ce.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,He,ce.width,ce.height,ce.depth,0,Se,Be,ce.data);else if(S.isData3DTexture)Ke?(gt&&t.texStorage3D(s.TEXTURE_3D,pe,He,ce.width,ce.height,ce.depth),H&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ce.width,ce.height,ce.depth,Se,Be,ce.data)):t.texImage3D(s.TEXTURE_3D,0,He,ce.width,ce.height,ce.depth,0,Se,Be,ce.data);else if(S.isFramebufferTexture){if(gt)if(Ke)t.texStorage2D(s.TEXTURE_2D,pe,He,ce.width,ce.height);else{let J=ce.width,se=ce.height;for(let ve=0;ve<pe;ve++)t.texImage2D(s.TEXTURE_2D,ve,He,J,se,0,Se,Be,null),J>>=1,se>>=1}}else if(st.length>0){if(Ke&&gt){let J=Le(st[0]);t.texStorage2D(s.TEXTURE_2D,pe,He,J.width,J.height)}for(let J=0,se=st.length;J<se;J++)we=st[J],Ke?H&&t.texSubImage2D(s.TEXTURE_2D,J,0,0,Se,Be,we):t.texImage2D(s.TEXTURE_2D,J,He,Se,Be,we);S.generateMipmaps=!1}else if(Ke){if(gt){let J=Le(ce);t.texStorage2D(s.TEXTURE_2D,pe,He,J.width,J.height)}H&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Se,Be,ce)}else t.texImage2D(s.TEXTURE_2D,0,He,Se,Be,ce);g(S)&&m(ie),De.__version=te.version,S.onUpdate&&S.onUpdate(S)}D.__version=S.version}function k(D,S,q){if(S.image.length!==6)return;let ie=w(D,S),re=S.source;t.bindTexture(s.TEXTURE_CUBE_MAP,D.__webglTexture,s.TEXTURE0+q);let te=n.get(re);if(re.version!==te.__version||ie===!0){t.activeTexture(s.TEXTURE0+q);let De=tt.getPrimaries(tt.workingColorSpace),me=S.colorSpace===Xi?null:tt.getPrimaries(S.colorSpace),be=S.colorSpace===Xi||De===me?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,be);let rt=S.isCompressedTexture||S.image[0].isCompressedTexture,ce=S.image[0]&&S.image[0].isDataTexture,Se=[];for(let se=0;se<6;se++)!rt&&!ce?Se[se]=x(S.image[se],!0,i.maxCubemapSize):Se[se]=ce?S.image[se].image:S.image[se],Se[se]=it(S,Se[se]);let Be=Se[0],He=r.convert(S.format,S.colorSpace),we=r.convert(S.type),st=b(S.internalFormat,He,we,S.colorSpace),Ke=S.isVideoTexture!==!0,gt=te.__version===void 0||ie===!0,H=re.dataReady,pe=I(S,Be);X(s.TEXTURE_CUBE_MAP,S);let J;if(rt){Ke&&gt&&t.texStorage2D(s.TEXTURE_CUBE_MAP,pe,st,Be.width,Be.height);for(let se=0;se<6;se++){J=Se[se].mipmaps;for(let ve=0;ve<J.length;ve++){let ge=J[ve];S.format!==nn?He!==null?Ke?H&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+se,ve,0,0,ge.width,ge.height,He,ge.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+se,ve,st,ge.width,ge.height,0,ge.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ke?H&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+se,ve,0,0,ge.width,ge.height,He,we,ge.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+se,ve,st,ge.width,ge.height,0,He,we,ge.data)}}}else{if(J=S.mipmaps,Ke&&gt){J.length>0&&pe++;let se=Le(Se[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,pe,st,se.width,se.height)}for(let se=0;se<6;se++)if(ce){Ke?H&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,0,0,Se[se].width,Se[se].height,He,we,Se[se].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,st,Se[se].width,Se[se].height,0,He,we,Se[se].data);for(let ve=0;ve<J.length;ve++){let Ye=J[ve].image[se].image;Ke?H&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+se,ve+1,0,0,Ye.width,Ye.height,He,we,Ye.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+se,ve+1,st,Ye.width,Ye.height,0,He,we,Ye.data)}}else{Ke?H&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,0,0,He,we,Se[se]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,st,He,we,Se[se]);for(let ve=0;ve<J.length;ve++){let ge=J[ve];Ke?H&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+se,ve+1,0,0,He,we,ge.image[se]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+se,ve+1,st,He,we,ge.image[se])}}}g(S)&&m(s.TEXTURE_CUBE_MAP),te.__version=re.version,S.onUpdate&&S.onUpdate(S)}D.__version=S.version}function $(D,S,q,ie,re,te){let De=r.convert(q.format,q.colorSpace),me=r.convert(q.type),be=b(q.internalFormat,De,me,q.colorSpace),rt=n.get(S),ce=n.get(q);if(ce.__renderTarget=S,!rt.__hasExternalTextures){let Se=Math.max(1,S.width>>te),Be=Math.max(1,S.height>>te);re===s.TEXTURE_3D||re===s.TEXTURE_2D_ARRAY?t.texImage3D(re,te,be,Se,Be,S.depth,0,De,me,null):t.texImage2D(re,te,be,Se,Be,0,De,me,null)}t.bindFramebuffer(s.FRAMEBUFFER,D),Ve(S)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ie,re,ce.__webglTexture,0,Ue(S)):(re===s.TEXTURE_2D||re>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&re<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ie,re,ce.__webglTexture,te),t.bindFramebuffer(s.FRAMEBUFFER,null)}function Y(D,S,q){if(s.bindRenderbuffer(s.RENDERBUFFER,D),S.depthBuffer){let ie=S.depthTexture,re=ie&&ie.isDepthTexture?ie.type:null,te=y(S.stencilBuffer,re),De=S.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,me=Ue(S);Ve(S)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,me,te,S.width,S.height):q?s.renderbufferStorageMultisample(s.RENDERBUFFER,me,te,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,te,S.width,S.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,De,s.RENDERBUFFER,D)}else{let ie=S.textures;for(let re=0;re<ie.length;re++){let te=ie[re],De=r.convert(te.format,te.colorSpace),me=r.convert(te.type),be=b(te.internalFormat,De,me,te.colorSpace),rt=Ue(S);q&&Ve(S)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,rt,be,S.width,S.height):Ve(S)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,rt,be,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,be,S.width,S.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function ee(D,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,D),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ie=n.get(S.depthTexture);ie.__renderTarget=S,(!ie.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),V(S.depthTexture,0);let re=ie.__webglTexture,te=Ue(S);if(S.depthTexture.format===nr)Ve(S)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,re,0,te):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,re,0);else if(S.depthTexture.format===cr)Ve(S)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,re,0,te):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,re,0);else throw new Error("Unknown depthTexture format")}function ne(D){let S=n.get(D),q=D.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==D.depthTexture){let ie=D.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),ie){let re=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,ie.removeEventListener("dispose",re)};ie.addEventListener("dispose",re),S.__depthDisposeCallback=re}S.__boundDepthTexture=ie}if(D.depthTexture&&!S.__autoAllocateDepthBuffer){if(q)throw new Error("target.depthTexture not supported in Cube render targets");ee(S.__webglFramebuffer,D)}else if(q){S.__webglDepthbuffer=[];for(let ie=0;ie<6;ie++)if(t.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer[ie]),S.__webglDepthbuffer[ie]===void 0)S.__webglDepthbuffer[ie]=s.createRenderbuffer(),Y(S.__webglDepthbuffer[ie],D,!1);else{let re=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,te=S.__webglDepthbuffer[ie];s.bindRenderbuffer(s.RENDERBUFFER,te),s.framebufferRenderbuffer(s.FRAMEBUFFER,re,s.RENDERBUFFER,te)}}else if(t.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=s.createRenderbuffer(),Y(S.__webglDepthbuffer,D,!1);else{let ie=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,re=S.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,re),s.framebufferRenderbuffer(s.FRAMEBUFFER,ie,s.RENDERBUFFER,re)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function oe(D,S,q){let ie=n.get(D);S!==void 0&&$(ie.__webglFramebuffer,D,D.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),q!==void 0&&ne(D)}function Oe(D){let S=D.texture,q=n.get(D),ie=n.get(S);D.addEventListener("dispose",R);let re=D.textures,te=D.isWebGLCubeRenderTarget===!0,De=re.length>1;if(De||(ie.__webglTexture===void 0&&(ie.__webglTexture=s.createTexture()),ie.__version=S.version,a.memory.textures++),te){q.__webglFramebuffer=[];for(let me=0;me<6;me++)if(S.mipmaps&&S.mipmaps.length>0){q.__webglFramebuffer[me]=[];for(let be=0;be<S.mipmaps.length;be++)q.__webglFramebuffer[me][be]=s.createFramebuffer()}else q.__webglFramebuffer[me]=s.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){q.__webglFramebuffer=[];for(let me=0;me<S.mipmaps.length;me++)q.__webglFramebuffer[me]=s.createFramebuffer()}else q.__webglFramebuffer=s.createFramebuffer();if(De)for(let me=0,be=re.length;me<be;me++){let rt=n.get(re[me]);rt.__webglTexture===void 0&&(rt.__webglTexture=s.createTexture(),a.memory.textures++)}if(D.samples>0&&Ve(D)===!1){q.__webglMultisampledFramebuffer=s.createFramebuffer(),q.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let me=0;me<re.length;me++){let be=re[me];q.__webglColorRenderbuffer[me]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,q.__webglColorRenderbuffer[me]);let rt=r.convert(be.format,be.colorSpace),ce=r.convert(be.type),Se=b(be.internalFormat,rt,ce,be.colorSpace,D.isXRRenderTarget===!0),Be=Ue(D);s.renderbufferStorageMultisample(s.RENDERBUFFER,Be,Se,D.width,D.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+me,s.RENDERBUFFER,q.__webglColorRenderbuffer[me])}s.bindRenderbuffer(s.RENDERBUFFER,null),D.depthBuffer&&(q.__webglDepthRenderbuffer=s.createRenderbuffer(),Y(q.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(te){t.bindTexture(s.TEXTURE_CUBE_MAP,ie.__webglTexture),X(s.TEXTURE_CUBE_MAP,S);for(let me=0;me<6;me++)if(S.mipmaps&&S.mipmaps.length>0)for(let be=0;be<S.mipmaps.length;be++)$(q.__webglFramebuffer[me][be],D,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+me,be);else $(q.__webglFramebuffer[me],D,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+me,0);g(S)&&m(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(De){for(let me=0,be=re.length;me<be;me++){let rt=re[me],ce=n.get(rt);t.bindTexture(s.TEXTURE_2D,ce.__webglTexture),X(s.TEXTURE_2D,rt),$(q.__webglFramebuffer,D,rt,s.COLOR_ATTACHMENT0+me,s.TEXTURE_2D,0),g(rt)&&m(s.TEXTURE_2D)}t.unbindTexture()}else{let me=s.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(me=D.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(me,ie.__webglTexture),X(me,S),S.mipmaps&&S.mipmaps.length>0)for(let be=0;be<S.mipmaps.length;be++)$(q.__webglFramebuffer[be],D,S,s.COLOR_ATTACHMENT0,me,be);else $(q.__webglFramebuffer,D,S,s.COLOR_ATTACHMENT0,me,0);g(S)&&m(me),t.unbindTexture()}D.depthBuffer&&ne(D)}function ye(D){let S=D.textures;for(let q=0,ie=S.length;q<ie;q++){let re=S[q];if(g(re)){let te=_(D),De=n.get(re).__webglTexture;t.bindTexture(te,De),m(te),t.unbindTexture()}}}let _e=[],B=[];function qe(D){if(D.samples>0){if(Ve(D)===!1){let S=D.textures,q=D.width,ie=D.height,re=s.COLOR_BUFFER_BIT,te=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,De=n.get(D),me=S.length>1;if(me)for(let be=0;be<S.length;be++)t.bindFramebuffer(s.FRAMEBUFFER,De.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+be,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,De.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+be,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,De.__webglMultisampledFramebuffer),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,De.__webglFramebuffer);for(let be=0;be<S.length;be++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(re|=s.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(re|=s.STENCIL_BUFFER_BIT)),me){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,De.__webglColorRenderbuffer[be]);let rt=n.get(S[be]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,rt,0)}s.blitFramebuffer(0,0,q,ie,0,0,q,ie,re,s.NEAREST),l===!0&&(_e.length=0,B.length=0,_e.push(s.COLOR_ATTACHMENT0+be),D.depthBuffer&&D.resolveDepthBuffer===!1&&(_e.push(te),B.push(te),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,B)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,_e))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),me)for(let be=0;be<S.length;be++){t.bindFramebuffer(s.FRAMEBUFFER,De.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+be,s.RENDERBUFFER,De.__webglColorRenderbuffer[be]);let rt=n.get(S[be]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,De.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+be,s.TEXTURE_2D,rt,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,De.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&l){let S=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[S])}}}function Ue(D){return Math.min(i.maxSamples,D.samples)}function Ve(D){let S=n.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function ke(D){let S=a.render.frame;h.get(D)!==S&&(h.set(D,S),D.update())}function it(D,S){let q=D.colorSpace,ie=D.format,re=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||q!==rn&&q!==Xi&&(tt.getTransfer(q)===ft?(ie!==nn||re!==Gn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",q)),S}function Le(D){return typeof HTMLImageElement!="undefined"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame!="undefined"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=N,this.resetTextureUnits=P,this.setTexture2D=V,this.setTexture2DArray=z,this.setTexture3D=K,this.setTextureCube=O,this.rebindTextures=oe,this.setupRenderTarget=Oe,this.updateRenderTargetMipmap=ye,this.updateMultisampleRenderTarget=qe,this.setupDepthRenderbuffer=ne,this.setupFrameBufferTexture=$,this.useMultisampledRTT=Ve}function Ev(s,e){function t(n,i=Xi){let r,a=tt.getTransfer(i);if(n===Gn)return s.UNSIGNED_BYTE;if(n===vh)return s.UNSIGNED_SHORT_4_4_4_4;if(n===yh)return s.UNSIGNED_SHORT_5_5_5_1;if(n===pf)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===df)return s.BYTE;if(n===ff)return s.SHORT;if(n===na)return s.UNSIGNED_SHORT;if(n===xh)return s.INT;if(n===Ss)return s.UNSIGNED_INT;if(n===Hn)return s.FLOAT;if(n===qt)return s.HALF_FLOAT;if(n===mf)return s.ALPHA;if(n===gf)return s.RGB;if(n===nn)return s.RGBA;if(n===xf)return s.LUMINANCE;if(n===vf)return s.LUMINANCE_ALPHA;if(n===nr)return s.DEPTH_COMPONENT;if(n===cr)return s.DEPTH_STENCIL;if(n===Ts)return s.RED;if(n===_h)return s.RED_INTEGER;if(n===yf)return s.RG;if(n===bh)return s.RG_INTEGER;if(n===Mh)return s.RGBA_INTEGER;if(n===ro||n===ao||n===oo||n===lo)if(a===ft)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ro)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ao)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===oo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===lo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ro)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ao)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===oo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===lo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===dc||n===fc||n===pc||n===mc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===dc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===fc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===pc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===mc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===gc||n===xc||n===vc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===gc||n===xc)return a===ft?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===vc)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===yc||n===_c||n===bc||n===Mc||n===Sc||n===wc||n===Tc||n===Ec||n===Ac||n===Rc||n===Cc||n===Ic||n===Pc||n===Lc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===yc)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===_c)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===bc)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Mc)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Sc)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===wc)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Tc)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ec)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ac)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Rc)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Cc)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ic)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Pc)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Lc)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===co||n===kc||n===Dc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===co)return a===ft?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===kc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Dc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===_f||n===Nc||n===Uc||n===Fc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===co)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Nc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Uc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Fc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===lr?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var Kc=class extends Tt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Ut=class extends Et{constructor(){super(),this.isGroup=!0,this.type="Group"}},Av={type:"move"},ea=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ut,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ut,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ut,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,n),m=this._getHandJoint(c,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Av)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ut;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Rv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Cv=`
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

}`,Jc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let i=new $t,r=e.properties.get(i);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new wt({vertexShader:Rv,fragmentShader:Cv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ae(new gn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Qc=class extends ji{constructor(e,t){super();let n=this,i=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,p=null,x=new Jc,g=t.getContextAttributes(),m=null,_=null,b=[],y=[],I=new Me,A=null,R=new Tt;R.viewport=new ze;let E=new Tt;E.viewport=new ze;let M=[R,E],v=new Kc,C=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(U){let k=b[U];return k===void 0&&(k=new ea,b[U]=k),k.getTargetRaySpace()},this.getControllerGrip=function(U){let k=b[U];return k===void 0&&(k=new ea,b[U]=k),k.getGripSpace()},this.getHand=function(U){let k=b[U];return k===void 0&&(k=new ea,b[U]=k),k.getHandSpace()};function N(U){let k=y.indexOf(U.inputSource);if(k===-1)return;let $=b[k];$!==void 0&&($.update(U.inputSource,U.frame,c||a),$.dispatchEvent({type:U.type,data:U.inputSource}))}function L(){i.removeEventListener("select",N),i.removeEventListener("selectstart",N),i.removeEventListener("selectend",N),i.removeEventListener("squeeze",N),i.removeEventListener("squeezestart",N),i.removeEventListener("squeezeend",N),i.removeEventListener("end",L),i.removeEventListener("inputsourceschange",V);for(let U=0;U<b.length;U++){let k=y[U];k!==null&&(y[U]=null,b[U].disconnect(k))}C=null,P=null,x.reset(),e.setRenderTarget(m),f=null,d=null,u=null,i=null,_=null,w.stop(),n.isPresenting=!1,e.setPixelRatio(A),e.setSize(I.width,I.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(U){r=U,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(U){o=U,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(U){c=U},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(U){if(i=U,i!==null){if(m=e.getRenderTarget(),i.addEventListener("select",N),i.addEventListener("selectstart",N),i.addEventListener("selectend",N),i.addEventListener("squeeze",N),i.addEventListener("squeezestart",N),i.addEventListener("squeezeend",N),i.addEventListener("end",L),i.addEventListener("inputsourceschange",V),g.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(I),i.renderState.layers===void 0){let k={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,t,k),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new bt(f.framebufferWidth,f.framebufferHeight,{format:nn,type:Gn,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil})}else{let k=null,$=null,Y=null;g.depth&&(Y=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,k=g.stencil?cr:nr,$=g.stencil?lr:Ss);let ee={colorFormat:t.RGBA8,depthFormat:Y,scaleFactor:r};u=new XRWebGLBinding(i,t),d=u.createProjectionLayer(ee),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),_=new bt(d.textureWidth,d.textureHeight,{format:nn,type:Gn,depthTexture:new mr(d.textureWidth,d.textureHeight,$,void 0,void 0,void 0,void 0,void 0,void 0,k),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),w.setContext(i),w.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function V(U){for(let k=0;k<U.removed.length;k++){let $=U.removed[k],Y=y.indexOf($);Y>=0&&(y[Y]=null,b[Y].disconnect($))}for(let k=0;k<U.added.length;k++){let $=U.added[k],Y=y.indexOf($);if(Y===-1){for(let ne=0;ne<b.length;ne++)if(ne>=y.length){y.push($),Y=ne;break}else if(y[ne]===null){y[ne]=$,Y=ne;break}if(Y===-1)break}let ee=b[Y];ee&&ee.connect($)}}let z=new F,K=new F;function O(U,k,$){z.setFromMatrixPosition(k.matrixWorld),K.setFromMatrixPosition($.matrixWorld);let Y=z.distanceTo(K),ee=k.projectionMatrix.elements,ne=$.projectionMatrix.elements,oe=ee[14]/(ee[10]-1),Oe=ee[14]/(ee[10]+1),ye=(ee[9]+1)/ee[5],_e=(ee[9]-1)/ee[5],B=(ee[8]-1)/ee[0],qe=(ne[8]+1)/ne[0],Ue=oe*B,Ve=oe*qe,ke=Y/(-B+qe),it=ke*-B;if(k.matrixWorld.decompose(U.position,U.quaternion,U.scale),U.translateX(it),U.translateZ(ke),U.matrixWorld.compose(U.position,U.quaternion,U.scale),U.matrixWorldInverse.copy(U.matrixWorld).invert(),ee[10]===-1)U.projectionMatrix.copy(k.projectionMatrix),U.projectionMatrixInverse.copy(k.projectionMatrixInverse);else{let Le=oe+ke,D=Oe+ke,S=Ue-it,q=Ve+(Y-it),ie=ye*Oe/D*Le,re=_e*Oe/D*Le;U.projectionMatrix.makePerspective(S,q,ie,re,Le,D),U.projectionMatrixInverse.copy(U.projectionMatrix).invert()}}function Q(U,k){k===null?U.matrixWorld.copy(U.matrix):U.matrixWorld.multiplyMatrices(k.matrixWorld,U.matrix),U.matrixWorldInverse.copy(U.matrixWorld).invert()}this.updateCamera=function(U){if(i===null)return;let k=U.near,$=U.far;x.texture!==null&&(x.depthNear>0&&(k=x.depthNear),x.depthFar>0&&($=x.depthFar)),v.near=E.near=R.near=k,v.far=E.far=R.far=$,(C!==v.near||P!==v.far)&&(i.updateRenderState({depthNear:v.near,depthFar:v.far}),C=v.near,P=v.far),R.layers.mask=U.layers.mask|2,E.layers.mask=U.layers.mask|4,v.layers.mask=R.layers.mask|E.layers.mask;let Y=U.parent,ee=v.cameras;Q(v,Y);for(let ne=0;ne<ee.length;ne++)Q(ee[ne],Y);ee.length===2?O(v,R,E):v.projectionMatrix.copy(R.projectionMatrix),ae(U,v,Y)};function ae(U,k,$){$===null?U.matrix.copy(k.matrixWorld):(U.matrix.copy($.matrixWorld),U.matrix.invert(),U.matrix.multiply(k.matrixWorld)),U.matrix.decompose(U.position,U.quaternion,U.scale),U.updateMatrixWorld(!0),U.projectionMatrix.copy(k.projectionMatrix),U.projectionMatrixInverse.copy(k.projectionMatrixInverse),U.isPerspectiveCamera&&(U.fov=dr*2*Math.atan(1/U.projectionMatrix.elements[5]),U.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(U){l=U,d!==null&&(d.fixedFoveation=U),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=U)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(v)};let de=null;function X(U,k){if(h=k.getViewerPose(c||a),p=k,h!==null){let $=h.views;f!==null&&(e.setRenderTargetFramebuffer(_,f.framebuffer),e.setRenderTarget(_));let Y=!1;$.length!==v.cameras.length&&(v.cameras.length=0,Y=!0);for(let ne=0;ne<$.length;ne++){let oe=$[ne],Oe=null;if(f!==null)Oe=f.getViewport(oe);else{let _e=u.getViewSubImage(d,oe);Oe=_e.viewport,ne===0&&(e.setRenderTargetTextures(_,_e.colorTexture,d.ignoreDepthValues?void 0:_e.depthStencilTexture),e.setRenderTarget(_))}let ye=M[ne];ye===void 0&&(ye=new Tt,ye.layers.enable(ne),ye.viewport=new ze,M[ne]=ye),ye.matrix.fromArray(oe.transform.matrix),ye.matrix.decompose(ye.position,ye.quaternion,ye.scale),ye.projectionMatrix.fromArray(oe.projectionMatrix),ye.projectionMatrixInverse.copy(ye.projectionMatrix).invert(),ye.viewport.set(Oe.x,Oe.y,Oe.width,Oe.height),ne===0&&(v.matrix.copy(ye.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),Y===!0&&v.cameras.push(ye)}let ee=i.enabledFeatures;if(ee&&ee.includes("depth-sensing")){let ne=u.getDepthInformation($[0]);ne&&ne.isValid&&ne.texture&&x.init(e,ne,i.renderState)}}for(let $=0;$<b.length;$++){let Y=y[$],ee=b[$];Y!==null&&ee!==void 0&&ee.update(Y,k,c||a)}de&&de(U,k),k.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:k}),p=null}let w=new Rf;w.setAnimationLoop(X),this.setAnimationLoop=function(U){de=U},this.dispose=function(){}}},vs=new mn,Iv=new Pe;function Pv(s,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,Af(s)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function i(g,m,_,b,y){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(g,m):m.isMeshToonMaterial?(r(g,m),u(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m)):m.isMeshStandardMaterial?(r(g,m),d(g,m),m.isMeshPhysicalMaterial&&f(g,m,y)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),x(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,_,b):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Ot&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Ot&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let _=e.get(m),b=_.envMap,y=_.envMapRotation;b&&(g.envMap.value=b,vs.copy(y),vs.x*=-1,vs.y*=-1,vs.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(vs.y*=-1,vs.z*=-1),g.envMapRotation.value.setFromMatrix4(Iv.makeRotationFromEuler(vs)),g.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,_,b){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*_,g.scale.value=b*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,_){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Ot&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let _=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Lv(s,e,t,n){let i={},r={},a=[],o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,b){let y=b.program;n.uniformBlockBinding(_,y)}function c(_,b){let y=i[_.id];y===void 0&&(p(_),y=h(_),i[_.id]=y,_.addEventListener("dispose",g));let I=b.program;n.updateUBOMapping(_,I);let A=e.render.frame;r[_.id]!==A&&(d(_),r[_.id]=A)}function h(_){let b=u();_.__bindingPointIndex=b;let y=s.createBuffer(),I=_.__size,A=_.usage;return s.bindBuffer(s.UNIFORM_BUFFER,y),s.bufferData(s.UNIFORM_BUFFER,I,A),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,b,y),y}function u(){for(let _=0;_<o;_++)if(a.indexOf(_)===-1)return a.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(_){let b=i[_.id],y=_.uniforms,I=_.__cache;s.bindBuffer(s.UNIFORM_BUFFER,b);for(let A=0,R=y.length;A<R;A++){let E=Array.isArray(y[A])?y[A]:[y[A]];for(let M=0,v=E.length;M<v;M++){let C=E[M];if(f(C,A,M,I)===!0){let P=C.__offset,N=Array.isArray(C.value)?C.value:[C.value],L=0;for(let V=0;V<N.length;V++){let z=N[V],K=x(z);typeof z=="number"||typeof z=="boolean"?(C.__data[0]=z,s.bufferSubData(s.UNIFORM_BUFFER,P+L,C.__data)):z.isMatrix3?(C.__data[0]=z.elements[0],C.__data[1]=z.elements[1],C.__data[2]=z.elements[2],C.__data[3]=0,C.__data[4]=z.elements[3],C.__data[5]=z.elements[4],C.__data[6]=z.elements[5],C.__data[7]=0,C.__data[8]=z.elements[6],C.__data[9]=z.elements[7],C.__data[10]=z.elements[8],C.__data[11]=0):(z.toArray(C.__data,L),L+=K.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,P,C.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(_,b,y,I){let A=_.value,R=b+"_"+y;if(I[R]===void 0)return typeof A=="number"||typeof A=="boolean"?I[R]=A:I[R]=A.clone(),!0;{let E=I[R];if(typeof A=="number"||typeof A=="boolean"){if(E!==A)return I[R]=A,!0}else if(E.equals(A)===!1)return E.copy(A),!0}return!1}function p(_){let b=_.uniforms,y=0,I=16;for(let R=0,E=b.length;R<E;R++){let M=Array.isArray(b[R])?b[R]:[b[R]];for(let v=0,C=M.length;v<C;v++){let P=M[v],N=Array.isArray(P.value)?P.value:[P.value];for(let L=0,V=N.length;L<V;L++){let z=N[L],K=x(z),O=y%I,Q=O%K.boundary,ae=O+Q;y+=Q,ae!==0&&I-ae<K.storage&&(y+=I-ae),P.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=y,y+=K.storage}}}let A=y%I;return A>0&&(y+=I-A),_.__size=y,_.__cache={},this}function x(_){let b={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(b.boundary=4,b.storage=4):_.isVector2?(b.boundary=8,b.storage=8):_.isVector3||_.isColor?(b.boundary=16,b.storage=12):_.isVector4?(b.boundary=16,b.storage=16):_.isMatrix3?(b.boundary=48,b.storage=48):_.isMatrix4?(b.boundary=64,b.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),b}function g(_){let b=_.target;b.removeEventListener("dispose",g);let y=a.indexOf(b.__bindingPointIndex);a.splice(y,1),s.deleteBuffer(i[b.id]),delete i[b.id],delete r[b.id]}function m(){for(let _ in i)s.deleteBuffer(i[_]);a=[],i={},r={}}return{bind:l,update:c,dispose:m}}var yo=class{constructor(e={}){let{canvas:t=Dp(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext!="undefined"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;let p=new Uint32Array(4),x=new Int32Array(4),g=null,m=null,_=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ct,this.toneMapping=Zi,this.toneMappingExposure=1;let y=this,I=!1,A=0,R=0,E=null,M=-1,v=null,C=new ze,P=new ze,N=null,L=new ue(0),V=0,z=t.width,K=t.height,O=1,Q=null,ae=null,de=new ze(0,0,z,K),X=new ze(0,0,z,K),w=!1,U=new ra,k=!1,$=!1,Y=new Pe,ee=new Pe,ne=new F,oe=new ze,Oe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ye=!1;function _e(){return E===null?O:1}let B=n;function qe(T,G){return t.getContext(T,G)}try{let T={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${fh}`),t.addEventListener("webglcontextlost",se,!1),t.addEventListener("webglcontextrestored",ve,!1),t.addEventListener("webglcontextcreationerror",ge,!1),B===null){let G="webgl2";if(B=qe(G,T),B===null)throw qe(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let Ue,Ve,ke,it,Le,D,S,q,ie,re,te,De,me,be,rt,ce,Se,Be,He,we,st,Ke,gt,H;function pe(){Ue=new Y1(B),Ue.init(),Ke=new Ev(B,Ue),Ve=new V1(B,Ue,e,Ke),ke=new Sv(B,Ue),Ve.reverseDepthBuffer&&d&&ke.buffers.depth.setReversed(!0),it=new K1(B),Le=new hv,D=new Tv(B,Ue,ke,Le,Ve,Ke,it),S=new W1(y),q=new q1(y),ie=new sm(B),gt=new z1(B,ie),re=new Z1(B,ie,it,gt),te=new Q1(B,re,ie,it),He=new J1(B,Ve,D),ce=new G1(Le),De=new cv(y,S,q,Ue,Ve,gt,ce),me=new Pv(y,Le),be=new dv,rt=new vv(Ue),Be=new B1(y,S,q,ke,te,f,l),Se=new bv(y,te,Ve),H=new Lv(B,it,Ve,ke),we=new H1(B,Ue,it),st=new j1(B,Ue,it),it.programs=De.programs,y.capabilities=Ve,y.extensions=Ue,y.properties=Le,y.renderLists=be,y.shadowMap=Se,y.state=ke,y.info=it}pe();let J=new Qc(y,B);this.xr=J,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let T=Ue.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=Ue.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return O},this.setPixelRatio=function(T){T!==void 0&&(O=T,this.setSize(z,K,!1))},this.getSize=function(T){return T.set(z,K)},this.setSize=function(T,G,Z=!0){if(J.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}z=T,K=G,t.width=Math.floor(T*O),t.height=Math.floor(G*O),Z===!0&&(t.style.width=T+"px",t.style.height=G+"px"),this.setViewport(0,0,T,G)},this.getDrawingBufferSize=function(T){return T.set(z*O,K*O).floor()},this.setDrawingBufferSize=function(T,G,Z){z=T,K=G,O=Z,t.width=Math.floor(T*Z),t.height=Math.floor(G*Z),this.setViewport(0,0,T,G)},this.getCurrentViewport=function(T){return T.copy(C)},this.getViewport=function(T){return T.copy(de)},this.setViewport=function(T,G,Z,j){T.isVector4?de.set(T.x,T.y,T.z,T.w):de.set(T,G,Z,j),ke.viewport(C.copy(de).multiplyScalar(O).round())},this.getScissor=function(T){return T.copy(X)},this.setScissor=function(T,G,Z,j){T.isVector4?X.set(T.x,T.y,T.z,T.w):X.set(T,G,Z,j),ke.scissor(P.copy(X).multiplyScalar(O).round())},this.getScissorTest=function(){return w},this.setScissorTest=function(T){ke.setScissorTest(w=T)},this.setOpaqueSort=function(T){Q=T},this.setTransparentSort=function(T){ae=T},this.getClearColor=function(T){return T.copy(Be.getClearColor())},this.setClearColor=function(){Be.setClearColor.apply(Be,arguments)},this.getClearAlpha=function(){return Be.getClearAlpha()},this.setClearAlpha=function(){Be.setClearAlpha.apply(Be,arguments)},this.clear=function(T=!0,G=!0,Z=!0){let j=0;if(T){let W=!1;if(E!==null){let he=E.texture.format;W=he===Mh||he===bh||he===_h}if(W){let he=E.texture.type,xe=he===Gn||he===Ss||he===na||he===lr||he===vh||he===yh,Re=Be.getClearColor(),Ce=Be.getClearAlpha(),Ge=Re.r,Ze=Re.g,Ie=Re.b;xe?(p[0]=Ge,p[1]=Ze,p[2]=Ie,p[3]=Ce,B.clearBufferuiv(B.COLOR,0,p)):(x[0]=Ge,x[1]=Ze,x[2]=Ie,x[3]=Ce,B.clearBufferiv(B.COLOR,0,x))}else j|=B.COLOR_BUFFER_BIT}G&&(j|=B.DEPTH_BUFFER_BIT),Z&&(j|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",se,!1),t.removeEventListener("webglcontextrestored",ve,!1),t.removeEventListener("webglcontextcreationerror",ge,!1),be.dispose(),rt.dispose(),Le.dispose(),S.dispose(),q.dispose(),te.dispose(),gt.dispose(),H.dispose(),De.dispose(),J.dispose(),J.removeEventListener("sessionstart",Fu),J.removeEventListener("sessionend",Ou),ds.stop()};function se(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),I=!0}function ve(){console.log("THREE.WebGLRenderer: Context Restored."),I=!1;let T=it.autoReset,G=Se.enabled,Z=Se.autoUpdate,j=Se.needsUpdate,W=Se.type;pe(),it.autoReset=T,Se.enabled=G,Se.autoUpdate=Z,Se.needsUpdate=j,Se.type=W}function ge(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Ye(T){let G=T.target;G.removeEventListener("dispose",Ye),Rt(G)}function Rt(T){Qt(T),Le.remove(T)}function Qt(T){let G=Le.get(T).programs;G!==void 0&&(G.forEach(function(Z){De.releaseProgram(Z)}),T.isShaderMaterial&&De.releaseShaderCache(T))}this.renderBufferDirect=function(T,G,Z,j,W,he){G===null&&(G=Oe);let xe=W.isMesh&&W.matrixWorld.determinant()<0,Re=C0(T,G,Z,j,W);ke.setMaterial(j,xe);let Ce=Z.index,Ge=1;if(j.wireframe===!0){if(Ce=re.getWireframeAttribute(Z),Ce===void 0)return;Ge=2}let Ze=Z.drawRange,Ie=Z.attributes.position,ot=Ze.start*Ge,xt=(Ze.start+Ze.count)*Ge;he!==null&&(ot=Math.max(ot,he.start*Ge),xt=Math.min(xt,(he.start+he.count)*Ge)),Ce!==null?(ot=Math.max(ot,0),xt=Math.min(xt,Ce.count)):Ie!=null&&(ot=Math.max(ot,0),xt=Math.min(xt,Ie.count));let yt=xt-ot;if(yt<0||yt===1/0)return;gt.setup(W,j,Re,Z,Ce);let fn,lt=we;if(Ce!==null&&(fn=ie.get(Ce),lt=st,lt.setIndex(fn)),W.isMesh)j.wireframe===!0?(ke.setLineWidth(j.wireframeLinewidth*_e()),lt.setMode(B.LINES)):lt.setMode(B.TRIANGLES);else if(W.isLine){let Ne=j.linewidth;Ne===void 0&&(Ne=1),ke.setLineWidth(Ne*_e()),W.isLineSegments?lt.setMode(B.LINES):W.isLineLoop?lt.setMode(B.LINE_LOOP):lt.setMode(B.LINE_STRIP)}else W.isPoints?lt.setMode(B.POINTS):W.isSprite&&lt.setMode(B.TRIANGLES);if(W.isBatchedMesh)if(W._multiDrawInstances!==null)lt.renderMultiDrawInstances(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount,W._multiDrawInstances);else if(Ue.get("WEBGL_multi_draw"))lt.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let Ne=W._multiDrawStarts,fi=W._multiDrawCounts,ct=W._multiDrawCount,Nn=Ce?ie.get(Ce).bytesPerElement:1,Os=Le.get(j).currentProgram.getUniforms();for(let yn=0;yn<ct;yn++)Os.setValue(B,"_gl_DrawID",yn),lt.render(Ne[yn]/Nn,fi[yn])}else if(W.isInstancedMesh)lt.renderInstances(ot,yt,W.count);else if(Z.isInstancedBufferGeometry){let Ne=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,fi=Math.min(Z.instanceCount,Ne);lt.renderInstances(ot,yt,fi)}else lt.render(ot,yt)};function ht(T,G,Z){T.transparent===!0&&T.side===Nt&&T.forceSinglePass===!1?(T.side=Ot,T.needsUpdate=!0,Pa(T,G,Z),T.side=Rn,T.needsUpdate=!0,Pa(T,G,Z),T.side=Nt):Pa(T,G,Z)}this.compile=function(T,G,Z=null){Z===null&&(Z=T),m=rt.get(Z),m.init(G),b.push(m),Z.traverseVisible(function(W){W.isLight&&W.layers.test(G.layers)&&(m.pushLight(W),W.castShadow&&m.pushShadow(W))}),T!==Z&&T.traverseVisible(function(W){W.isLight&&W.layers.test(G.layers)&&(m.pushLight(W),W.castShadow&&m.pushShadow(W))}),m.setupLights();let j=new Set;return T.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let he=W.material;if(he)if(Array.isArray(he))for(let xe=0;xe<he.length;xe++){let Re=he[xe];ht(Re,Z,W),j.add(Re)}else ht(he,Z,W),j.add(he)}),b.pop(),m=null,j},this.compileAsync=function(T,G,Z=null){let j=this.compile(T,G,Z);return new Promise(W=>{function he(){if(j.forEach(function(xe){Le.get(xe).currentProgram.isReady()&&j.delete(xe)}),j.size===0){W(T);return}setTimeout(he,10)}Ue.get("KHR_parallel_shader_compile")!==null?he():setTimeout(he,10)})};let Dn=null;function di(T){Dn&&Dn(T)}function Fu(){ds.stop()}function Ou(){ds.start()}let ds=new Rf;ds.setAnimationLoop(di),typeof self!="undefined"&&ds.setContext(self),this.setAnimationLoop=function(T){Dn=T,J.setAnimationLoop(T),T===null?ds.stop():ds.start()},J.addEventListener("sessionstart",Fu),J.addEventListener("sessionend",Ou),this.render=function(T,G){if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),J.enabled===!0&&J.isPresenting===!0&&(J.cameraAutoUpdate===!0&&J.updateCamera(G),G=J.getCamera()),T.isScene===!0&&T.onBeforeRender(y,T,G,E),m=rt.get(T,b.length),m.init(G),b.push(m),ee.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),U.setFromProjectionMatrix(ee),$=this.localClippingEnabled,k=ce.init(this.clippingPlanes,$),g=be.get(T,_.length),g.init(),_.push(g),J.enabled===!0&&J.isPresenting===!0){let he=y.xr.getDepthSensingMesh();he!==null&&Ml(he,G,-1/0,y.sortObjects)}Ml(T,G,0,y.sortObjects),g.finish(),y.sortObjects===!0&&g.sort(Q,ae),ye=J.enabled===!1||J.isPresenting===!1||J.hasDepthSensing()===!1,ye&&Be.addToRenderList(g,T),this.info.render.frame++,k===!0&&ce.beginShadows();let Z=m.state.shadowsArray;Se.render(Z,T,G),k===!0&&ce.endShadows(),this.info.autoReset===!0&&this.info.reset();let j=g.opaque,W=g.transmissive;if(m.setupLights(),G.isArrayCamera){let he=G.cameras;if(W.length>0)for(let xe=0,Re=he.length;xe<Re;xe++){let Ce=he[xe];zu(j,W,T,Ce)}ye&&Be.render(T);for(let xe=0,Re=he.length;xe<Re;xe++){let Ce=he[xe];Bu(g,T,Ce,Ce.viewport)}}else W.length>0&&zu(j,W,T,G),ye&&Be.render(T),Bu(g,T,G);E!==null&&(D.updateMultisampleRenderTarget(E),D.updateRenderTargetMipmap(E)),T.isScene===!0&&T.onAfterRender(y,T,G),gt.resetDefaultState(),M=-1,v=null,b.pop(),b.length>0?(m=b[b.length-1],k===!0&&ce.setGlobalState(y.clippingPlanes,m.state.camera)):m=null,_.pop(),_.length>0?g=_[_.length-1]:g=null};function Ml(T,G,Z,j){if(T.visible===!1)return;if(T.layers.test(G.layers)){if(T.isGroup)Z=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(G);else if(T.isLight)m.pushLight(T),T.castShadow&&m.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||U.intersectsSprite(T)){j&&oe.setFromMatrixPosition(T.matrixWorld).applyMatrix4(ee);let xe=te.update(T),Re=T.material;Re.visible&&g.push(T,xe,Re,Z,oe.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||U.intersectsObject(T))){let xe=te.update(T),Re=T.material;if(j&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),oe.copy(T.boundingSphere.center)):(xe.boundingSphere===null&&xe.computeBoundingSphere(),oe.copy(xe.boundingSphere.center)),oe.applyMatrix4(T.matrixWorld).applyMatrix4(ee)),Array.isArray(Re)){let Ce=xe.groups;for(let Ge=0,Ze=Ce.length;Ge<Ze;Ge++){let Ie=Ce[Ge],ot=Re[Ie.materialIndex];ot&&ot.visible&&g.push(T,xe,ot,Z,oe.z,Ie)}}else Re.visible&&g.push(T,xe,Re,Z,oe.z,null)}}let he=T.children;for(let xe=0,Re=he.length;xe<Re;xe++)Ml(he[xe],G,Z,j)}function Bu(T,G,Z,j){let W=T.opaque,he=T.transmissive,xe=T.transparent;m.setupLightsView(Z),k===!0&&ce.setGlobalState(y.clippingPlanes,Z),j&&ke.viewport(C.copy(j)),W.length>0&&Ia(W,G,Z),he.length>0&&Ia(he,G,Z),xe.length>0&&Ia(xe,G,Z),ke.buffers.depth.setTest(!0),ke.buffers.depth.setMask(!0),ke.buffers.color.setMask(!0),ke.setPolygonOffset(!1)}function zu(T,G,Z,j){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[j.id]===void 0&&(m.state.transmissionRenderTarget[j.id]=new bt(1,1,{generateMipmaps:!0,type:Ue.has("EXT_color_buffer_half_float")||Ue.has("EXT_color_buffer_float")?qt:Gn,minFilter:ln,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:tt.workingColorSpace}));let he=m.state.transmissionRenderTarget[j.id],xe=j.viewport||C;he.setSize(xe.z,xe.w);let Re=y.getRenderTarget();y.setRenderTarget(he),y.getClearColor(L),V=y.getClearAlpha(),V<1&&y.setClearColor(16777215,.5),y.clear(),ye&&Be.render(Z);let Ce=y.toneMapping;y.toneMapping=Zi;let Ge=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),m.setupLightsView(j),k===!0&&ce.setGlobalState(y.clippingPlanes,j),Ia(T,Z,j),D.updateMultisampleRenderTarget(he),D.updateRenderTargetMipmap(he),Ue.has("WEBGL_multisampled_render_to_texture")===!1){let Ze=!1;for(let Ie=0,ot=G.length;Ie<ot;Ie++){let xt=G[Ie],yt=xt.object,fn=xt.geometry,lt=xt.material,Ne=xt.group;if(lt.side===Nt&&yt.layers.test(j.layers)){let fi=lt.side;lt.side=Ot,lt.needsUpdate=!0,Hu(yt,Z,j,fn,lt,Ne),lt.side=fi,lt.needsUpdate=!0,Ze=!0}}Ze===!0&&(D.updateMultisampleRenderTarget(he),D.updateRenderTargetMipmap(he))}y.setRenderTarget(Re),y.setClearColor(L,V),Ge!==void 0&&(j.viewport=Ge),y.toneMapping=Ce}function Ia(T,G,Z){let j=G.isScene===!0?G.overrideMaterial:null;for(let W=0,he=T.length;W<he;W++){let xe=T[W],Re=xe.object,Ce=xe.geometry,Ge=j===null?xe.material:j,Ze=xe.group;Re.layers.test(Z.layers)&&Hu(Re,G,Z,Ce,Ge,Ze)}}function Hu(T,G,Z,j,W,he){T.onBeforeRender(y,G,Z,j,W,he),T.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),W.onBeforeRender(y,G,Z,j,T,he),W.transparent===!0&&W.side===Nt&&W.forceSinglePass===!1?(W.side=Ot,W.needsUpdate=!0,y.renderBufferDirect(Z,G,j,W,T,he),W.side=Rn,W.needsUpdate=!0,y.renderBufferDirect(Z,G,j,W,T,he),W.side=Nt):y.renderBufferDirect(Z,G,j,W,T,he),T.onAfterRender(y,G,Z,j,W,he)}function Pa(T,G,Z){G.isScene!==!0&&(G=Oe);let j=Le.get(T),W=m.state.lights,he=m.state.shadowsArray,xe=W.state.version,Re=De.getParameters(T,W.state,he,G,Z),Ce=De.getProgramCacheKey(Re),Ge=j.programs;j.environment=T.isMeshStandardMaterial?G.environment:null,j.fog=G.fog,j.envMap=(T.isMeshStandardMaterial?q:S).get(T.envMap||j.environment),j.envMapRotation=j.environment!==null&&T.envMap===null?G.environmentRotation:T.envMapRotation,Ge===void 0&&(T.addEventListener("dispose",Ye),Ge=new Map,j.programs=Ge);let Ze=Ge.get(Ce);if(Ze!==void 0){if(j.currentProgram===Ze&&j.lightsStateVersion===xe)return Gu(T,Re),Ze}else Re.uniforms=De.getUniforms(T),T.onBeforeCompile(Re,y),Ze=De.acquireProgram(Re,Ce),Ge.set(Ce,Ze),j.uniforms=Re.uniforms;let Ie=j.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ie.clippingPlanes=ce.uniform),Gu(T,Re),j.needsLights=P0(T),j.lightsStateVersion=xe,j.needsLights&&(Ie.ambientLightColor.value=W.state.ambient,Ie.lightProbe.value=W.state.probe,Ie.directionalLights.value=W.state.directional,Ie.directionalLightShadows.value=W.state.directionalShadow,Ie.spotLights.value=W.state.spot,Ie.spotLightShadows.value=W.state.spotShadow,Ie.rectAreaLights.value=W.state.rectArea,Ie.ltc_1.value=W.state.rectAreaLTC1,Ie.ltc_2.value=W.state.rectAreaLTC2,Ie.pointLights.value=W.state.point,Ie.pointLightShadows.value=W.state.pointShadow,Ie.hemisphereLights.value=W.state.hemi,Ie.directionalShadowMap.value=W.state.directionalShadowMap,Ie.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Ie.spotShadowMap.value=W.state.spotShadowMap,Ie.spotLightMatrix.value=W.state.spotLightMatrix,Ie.spotLightMap.value=W.state.spotLightMap,Ie.pointShadowMap.value=W.state.pointShadowMap,Ie.pointShadowMatrix.value=W.state.pointShadowMatrix),j.currentProgram=Ze,j.uniformsList=null,Ze}function Vu(T){if(T.uniformsList===null){let G=T.currentProgram.getUniforms();T.uniformsList=sr.seqWithValue(G.seq,T.uniforms)}return T.uniformsList}function Gu(T,G){let Z=Le.get(T);Z.outputColorSpace=G.outputColorSpace,Z.batching=G.batching,Z.batchingColor=G.batchingColor,Z.instancing=G.instancing,Z.instancingColor=G.instancingColor,Z.instancingMorph=G.instancingMorph,Z.skinning=G.skinning,Z.morphTargets=G.morphTargets,Z.morphNormals=G.morphNormals,Z.morphColors=G.morphColors,Z.morphTargetsCount=G.morphTargetsCount,Z.numClippingPlanes=G.numClippingPlanes,Z.numIntersection=G.numClipIntersection,Z.vertexAlphas=G.vertexAlphas,Z.vertexTangents=G.vertexTangents,Z.toneMapping=G.toneMapping}function C0(T,G,Z,j,W){G.isScene!==!0&&(G=Oe),D.resetTextureUnits();let he=G.fog,xe=j.isMeshStandardMaterial?G.environment:null,Re=E===null?y.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:rn,Ce=(j.isMeshStandardMaterial?q:S).get(j.envMap||xe),Ge=j.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,Ze=!!Z.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),Ie=!!Z.morphAttributes.position,ot=!!Z.morphAttributes.normal,xt=!!Z.morphAttributes.color,yt=Zi;j.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(yt=y.toneMapping);let fn=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,lt=fn!==void 0?fn.length:0,Ne=Le.get(j),fi=m.state.lights;if(k===!0&&($===!0||T!==v)){let En=T===v&&j.id===M;ce.setState(j,T,En)}let ct=!1;j.version===Ne.__version?(Ne.needsLights&&Ne.lightsStateVersion!==fi.state.version||Ne.outputColorSpace!==Re||W.isBatchedMesh&&Ne.batching===!1||!W.isBatchedMesh&&Ne.batching===!0||W.isBatchedMesh&&Ne.batchingColor===!0&&W.colorTexture===null||W.isBatchedMesh&&Ne.batchingColor===!1&&W.colorTexture!==null||W.isInstancedMesh&&Ne.instancing===!1||!W.isInstancedMesh&&Ne.instancing===!0||W.isSkinnedMesh&&Ne.skinning===!1||!W.isSkinnedMesh&&Ne.skinning===!0||W.isInstancedMesh&&Ne.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Ne.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Ne.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Ne.instancingMorph===!1&&W.morphTexture!==null||Ne.envMap!==Ce||j.fog===!0&&Ne.fog!==he||Ne.numClippingPlanes!==void 0&&(Ne.numClippingPlanes!==ce.numPlanes||Ne.numIntersection!==ce.numIntersection)||Ne.vertexAlphas!==Ge||Ne.vertexTangents!==Ze||Ne.morphTargets!==Ie||Ne.morphNormals!==ot||Ne.morphColors!==xt||Ne.toneMapping!==yt||Ne.morphTargetsCount!==lt)&&(ct=!0):(ct=!0,Ne.__version=j.version);let Nn=Ne.currentProgram;ct===!0&&(Nn=Pa(j,G,W));let Os=!1,yn=!1,Br=!1,_t=Nn.getUniforms(),Zn=Ne.uniforms;if(ke.useProgram(Nn.program)&&(Os=!0,yn=!0,Br=!0),j.id!==M&&(M=j.id,yn=!0),Os||v!==T){ke.buffers.depth.getReversed()?(Y.copy(T.projectionMatrix),Up(Y),Fp(Y),_t.setValue(B,"projectionMatrix",Y)):_t.setValue(B,"projectionMatrix",T.projectionMatrix),_t.setValue(B,"viewMatrix",T.matrixWorldInverse);let Fi=_t.map.cameraPosition;Fi!==void 0&&Fi.setValue(B,ne.setFromMatrixPosition(T.matrixWorld)),Ve.logarithmicDepthBuffer&&_t.setValue(B,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&_t.setValue(B,"isOrthographic",T.isOrthographicCamera===!0),v!==T&&(v=T,yn=!0,Br=!0)}if(W.isSkinnedMesh){_t.setOptional(B,W,"bindMatrix"),_t.setOptional(B,W,"bindMatrixInverse");let En=W.skeleton;En&&(En.boneTexture===null&&En.computeBoneTexture(),_t.setValue(B,"boneTexture",En.boneTexture,D))}W.isBatchedMesh&&(_t.setOptional(B,W,"batchingTexture"),_t.setValue(B,"batchingTexture",W._matricesTexture,D),_t.setOptional(B,W,"batchingIdTexture"),_t.setValue(B,"batchingIdTexture",W._indirectTexture,D),_t.setOptional(B,W,"batchingColorTexture"),W._colorsTexture!==null&&_t.setValue(B,"batchingColorTexture",W._colorsTexture,D));let zr=Z.morphAttributes;if((zr.position!==void 0||zr.normal!==void 0||zr.color!==void 0)&&He.update(W,Z,Nn),(yn||Ne.receiveShadow!==W.receiveShadow)&&(Ne.receiveShadow=W.receiveShadow,_t.setValue(B,"receiveShadow",W.receiveShadow)),j.isMeshGouraudMaterial&&j.envMap!==null&&(Zn.envMap.value=Ce,Zn.flipEnvMap.value=Ce.isCubeTexture&&Ce.isRenderTargetTexture===!1?-1:1),j.isMeshStandardMaterial&&j.envMap===null&&G.environment!==null&&(Zn.envMapIntensity.value=G.environmentIntensity),yn&&(_t.setValue(B,"toneMappingExposure",y.toneMappingExposure),Ne.needsLights&&I0(Zn,Br),he&&j.fog===!0&&me.refreshFogUniforms(Zn,he),me.refreshMaterialUniforms(Zn,j,O,K,m.state.transmissionRenderTarget[T.id]),sr.upload(B,Vu(Ne),Zn,D)),j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(sr.upload(B,Vu(Ne),Zn,D),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&_t.setValue(B,"center",W.center),_t.setValue(B,"modelViewMatrix",W.modelViewMatrix),_t.setValue(B,"normalMatrix",W.normalMatrix),_t.setValue(B,"modelMatrix",W.matrixWorld),j.isShaderMaterial||j.isRawShaderMaterial){let En=j.uniformsGroups;for(let Fi=0,Oi=En.length;Fi<Oi;Fi++){let Wu=En[Fi];H.update(Wu,Nn),H.bind(Wu,Nn)}}return Nn}function I0(T,G){T.ambientLightColor.needsUpdate=G,T.lightProbe.needsUpdate=G,T.directionalLights.needsUpdate=G,T.directionalLightShadows.needsUpdate=G,T.pointLights.needsUpdate=G,T.pointLightShadows.needsUpdate=G,T.spotLights.needsUpdate=G,T.spotLightShadows.needsUpdate=G,T.rectAreaLights.needsUpdate=G,T.hemisphereLights.needsUpdate=G}function P0(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(T,G,Z){Le.get(T.texture).__webglTexture=G,Le.get(T.depthTexture).__webglTexture=Z;let j=Le.get(T);j.__hasExternalTextures=!0,j.__autoAllocateDepthBuffer=Z===void 0,j.__autoAllocateDepthBuffer||Ue.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),j.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,G){let Z=Le.get(T);Z.__webglFramebuffer=G,Z.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(T,G=0,Z=0){E=T,A=G,R=Z;let j=!0,W=null,he=!1,xe=!1;if(T){let Ce=Le.get(T);if(Ce.__useDefaultFramebuffer!==void 0)ke.bindFramebuffer(B.FRAMEBUFFER,null),j=!1;else if(Ce.__webglFramebuffer===void 0)D.setupRenderTarget(T);else if(Ce.__hasExternalTextures)D.rebindTextures(T,Le.get(T.texture).__webglTexture,Le.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Ie=T.depthTexture;if(Ce.__boundDepthTexture!==Ie){if(Ie!==null&&Le.has(Ie)&&(T.width!==Ie.image.width||T.height!==Ie.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");D.setupDepthRenderbuffer(T)}}let Ge=T.texture;(Ge.isData3DTexture||Ge.isDataArrayTexture||Ge.isCompressedArrayTexture)&&(xe=!0);let Ze=Le.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Ze[G])?W=Ze[G][Z]:W=Ze[G],he=!0):T.samples>0&&D.useMultisampledRTT(T)===!1?W=Le.get(T).__webglMultisampledFramebuffer:Array.isArray(Ze)?W=Ze[Z]:W=Ze,C.copy(T.viewport),P.copy(T.scissor),N=T.scissorTest}else C.copy(de).multiplyScalar(O).floor(),P.copy(X).multiplyScalar(O).floor(),N=w;if(ke.bindFramebuffer(B.FRAMEBUFFER,W)&&j&&ke.drawBuffers(T,W),ke.viewport(C),ke.scissor(P),ke.setScissorTest(N),he){let Ce=Le.get(T.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+G,Ce.__webglTexture,Z)}else if(xe){let Ce=Le.get(T.texture),Ge=G||0;B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ce.__webglTexture,Z||0,Ge)}M=-1},this.readRenderTargetPixels=function(T,G,Z,j,W,he,xe){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Re=Le.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&xe!==void 0&&(Re=Re[xe]),Re){ke.bindFramebuffer(B.FRAMEBUFFER,Re);try{let Ce=T.texture,Ge=Ce.format,Ze=Ce.type;if(!Ve.textureFormatReadable(Ge)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ve.textureTypeReadable(Ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=T.width-j&&Z>=0&&Z<=T.height-W&&B.readPixels(G,Z,j,W,Ke.convert(Ge),Ke.convert(Ze),he)}finally{let Ce=E!==null?Le.get(E).__webglFramebuffer:null;ke.bindFramebuffer(B.FRAMEBUFFER,Ce)}}},this.readRenderTargetPixelsAsync=async function(T,G,Z,j,W,he,xe){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Re=Le.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&xe!==void 0&&(Re=Re[xe]),Re){let Ce=T.texture,Ge=Ce.format,Ze=Ce.type;if(!Ve.textureFormatReadable(Ge))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ve.textureTypeReadable(Ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(G>=0&&G<=T.width-j&&Z>=0&&Z<=T.height-W){ke.bindFramebuffer(B.FRAMEBUFFER,Re);let Ie=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,Ie),B.bufferData(B.PIXEL_PACK_BUFFER,he.byteLength,B.STREAM_READ),B.readPixels(G,Z,j,W,Ke.convert(Ge),Ke.convert(Ze),0);let ot=E!==null?Le.get(E).__webglFramebuffer:null;ke.bindFramebuffer(B.FRAMEBUFFER,ot);let xt=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await Np(B,xt,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,Ie),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,he),B.deleteBuffer(Ie),B.deleteSync(xt),he}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(T,G=null,Z=0){T.isTexture!==!0&&(Zr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),G=arguments[0]||null,T=arguments[1]);let j=Math.pow(2,-Z),W=Math.floor(T.image.width*j),he=Math.floor(T.image.height*j),xe=G!==null?G.x:0,Re=G!==null?G.y:0;D.setTexture2D(T,0),B.copyTexSubImage2D(B.TEXTURE_2D,Z,0,0,xe,Re,W,he),ke.unbindTexture()},this.copyTextureToTexture=function(T,G,Z=null,j=null,W=0){T.isTexture!==!0&&(Zr("WebGLRenderer: copyTextureToTexture function signature has changed."),j=arguments[0]||null,T=arguments[1],G=arguments[2],W=arguments[3]||0,Z=null);let he,xe,Re,Ce,Ge,Ze,Ie,ot,xt,yt=T.isCompressedTexture?T.mipmaps[W]:T.image;Z!==null?(he=Z.max.x-Z.min.x,xe=Z.max.y-Z.min.y,Re=Z.isBox3?Z.max.z-Z.min.z:1,Ce=Z.min.x,Ge=Z.min.y,Ze=Z.isBox3?Z.min.z:0):(he=yt.width,xe=yt.height,Re=yt.depth||1,Ce=0,Ge=0,Ze=0),j!==null?(Ie=j.x,ot=j.y,xt=j.z):(Ie=0,ot=0,xt=0);let fn=Ke.convert(G.format),lt=Ke.convert(G.type),Ne;G.isData3DTexture?(D.setTexture3D(G,0),Ne=B.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(D.setTexture2DArray(G,0),Ne=B.TEXTURE_2D_ARRAY):(D.setTexture2D(G,0),Ne=B.TEXTURE_2D),B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,G.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,G.unpackAlignment);let fi=B.getParameter(B.UNPACK_ROW_LENGTH),ct=B.getParameter(B.UNPACK_IMAGE_HEIGHT),Nn=B.getParameter(B.UNPACK_SKIP_PIXELS),Os=B.getParameter(B.UNPACK_SKIP_ROWS),yn=B.getParameter(B.UNPACK_SKIP_IMAGES);B.pixelStorei(B.UNPACK_ROW_LENGTH,yt.width),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,yt.height),B.pixelStorei(B.UNPACK_SKIP_PIXELS,Ce),B.pixelStorei(B.UNPACK_SKIP_ROWS,Ge),B.pixelStorei(B.UNPACK_SKIP_IMAGES,Ze);let Br=T.isDataArrayTexture||T.isData3DTexture,_t=G.isDataArrayTexture||G.isData3DTexture;if(T.isRenderTargetTexture||T.isDepthTexture){let Zn=Le.get(T),zr=Le.get(G),En=Le.get(Zn.__renderTarget),Fi=Le.get(zr.__renderTarget);ke.bindFramebuffer(B.READ_FRAMEBUFFER,En.__webglFramebuffer),ke.bindFramebuffer(B.DRAW_FRAMEBUFFER,Fi.__webglFramebuffer);for(let Oi=0;Oi<Re;Oi++)Br&&B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Le.get(T).__webglTexture,W,Ze+Oi),T.isDepthTexture?(_t&&B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Le.get(G).__webglTexture,W,xt+Oi),B.blitFramebuffer(Ce,Ge,he,xe,Ie,ot,he,xe,B.DEPTH_BUFFER_BIT,B.NEAREST)):_t?B.copyTexSubImage3D(Ne,W,Ie,ot,xt+Oi,Ce,Ge,he,xe):B.copyTexSubImage2D(Ne,W,Ie,ot,xt+Oi,Ce,Ge,he,xe);ke.bindFramebuffer(B.READ_FRAMEBUFFER,null),ke.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else _t?T.isDataTexture||T.isData3DTexture?B.texSubImage3D(Ne,W,Ie,ot,xt,he,xe,Re,fn,lt,yt.data):G.isCompressedArrayTexture?B.compressedTexSubImage3D(Ne,W,Ie,ot,xt,he,xe,Re,fn,yt.data):B.texSubImage3D(Ne,W,Ie,ot,xt,he,xe,Re,fn,lt,yt):T.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,W,Ie,ot,he,xe,fn,lt,yt.data):T.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,W,Ie,ot,yt.width,yt.height,fn,yt.data):B.texSubImage2D(B.TEXTURE_2D,W,Ie,ot,he,xe,fn,lt,yt);B.pixelStorei(B.UNPACK_ROW_LENGTH,fi),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,ct),B.pixelStorei(B.UNPACK_SKIP_PIXELS,Nn),B.pixelStorei(B.UNPACK_SKIP_ROWS,Os),B.pixelStorei(B.UNPACK_SKIP_IMAGES,yn),W===0&&G.generateMipmaps&&B.generateMipmap(Ne),ke.unbindTexture()},this.copyTextureToTexture3D=function(T,G,Z=null,j=null,W=0){return T.isTexture!==!0&&(Zr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Z=arguments[0]||null,j=arguments[1]||null,T=arguments[2],G=arguments[3],W=arguments[4]||0),Zr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(T,G,Z,j,W)},this.initRenderTarget=function(T){Le.get(T).__webglFramebuffer===void 0&&D.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?D.setTextureCube(T,0):T.isData3DTexture?D.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?D.setTexture2DArray(T,0):D.setTexture2D(T,0),ke.unbindTexture()},this.resetState=function(){A=0,R=0,E=null,ke.reset(),gt.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Si}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=tt._getDrawingBufferColorSpace(e),t.unpackColorSpace=tt._getUnpackColorSpace()}};var _o=class s{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new ue(e),this.near=t,this.far=n}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Cn=class extends Et{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new mn,this.environmentIntensity=1,this.environmentRotation=new mn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},aa=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Oc,this.updateRanges=[],this.version=0,this.uuid=Vn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Vn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Vn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},an=new F,oa=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)an.fromBufferAttribute(this,t),an.applyMatrix4(e),this.setXYZ(t,an.x,an.y,an.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)an.fromBufferAttribute(this,t),an.applyNormalMatrix(e),this.setXYZ(t,an.x,an.y,an.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)an.fromBufferAttribute(this,t),an.transformDirection(e),this.setXYZ(t,an.x,an.y,an.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=zn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ut(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=ut(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=ut(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=ut(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=ut(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=zn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=zn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=zn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=zn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=ut(t,this.array),n=ut(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=ut(t,this.array),n=ut(n,this.array),i=ut(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=ut(t,this.array),n=ut(n,this.array),i=ut(i,this.array),r=ut(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new Qe(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var Xd=new F,$d=new ze,qd=new ze,kv=new F,Yd=new Pe,Ja=new F,jl=new Mn,Zd=new Pe,Kl=new fr,bo=class extends Ae{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Yu,this.bindMatrix=new Pe,this.bindMatrixInverse=new Pe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new pn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ja),this.boundingBox.expandByPoint(Ja)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Mn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ja),this.boundingSphere.expandByPoint(Ja)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),jl.copy(this.boundingSphere),jl.applyMatrix4(i),e.ray.intersectsSphere(jl)!==!1&&(Zd.copy(i).invert(),Kl.copy(e.ray).applyMatrix4(Zd),!(this.boundingBox!==null&&Kl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Kl)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new ze,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Yu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===ap?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;$d.fromBufferAttribute(i.attributes.skinIndex,e),qd.fromBufferAttribute(i.attributes.skinWeight,e),Xd.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let a=qd.getComponent(r);if(a!==0){let o=$d.getComponent(r);Yd.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(kv.copy(Xd).applyMatrix4(Yd),a)}}return t.applyMatrix4(this.bindMatrixInverse)}},la=class extends Et{constructor(){super(),this.isBone=!0,this.type="Bone"}},Qn=class extends $t{constructor(e=null,t=1,n=1,i,r,a,o,l,c=sn,h=sn,u,d){super(null,a,o,l,c,h,i,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},jd=new Pe,Dv=new Pe,Mo=class s{constructor(e=[],t=[]){this.uuid=Vn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Pe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Pe;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:Dv;jd.multiplyMatrices(o,t[r]),jd.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Qn(t,e,e,nn,Hn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],a=t[r];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),a=new la),this.bones.push(a),this.boneInverses.push(new Pe().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let a=t[i];e.bones.push(a.uuid);let o=n[i];e.boneInverses.push(o.toArray())}return e}},ei=class extends Qe{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Qs=new Pe,Kd=new Pe,Qa=[],Jd=new pn,Nv=new Pe,Xr=new Ae,$r=new Mn,Ji=class extends Ae{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ei(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Nv)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new pn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Qs),Jd.copy(e.boundingBox).applyMatrix4(Qs),this.boundingBox.union(Jd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Mn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Qs),$r.copy(e.boundingSphere).applyMatrix4(Qs),this.boundingSphere.union($r)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(Xr.geometry=this.geometry,Xr.material=this.material,Xr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),$r.copy(this.boundingSphere),$r.applyMatrix4(n),e.ray.intersectsSphere($r)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Qs),Kd.multiplyMatrices(n,Qs),Xr.matrixWorld=Kd,Xr.raycast(e,Qa);for(let a=0,o=Qa.length;a<o;a++){let l=Qa[a];l.instanceId=r,l.object=this,t.push(l)}Qa.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new ei(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Qn(new Float32Array(i*this.count),i,this.count,Ts,Hn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=i*e;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var ca=class extends hn{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new ue(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},So=new F,wo=new F,Qd=new Pe,qr=new fr,eo=new Mn,Jl=new F,ef=new F,gr=class extends Et{constructor(e=new dt,t=new ca){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)So.fromBufferAttribute(t,i-1),wo.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=So.distanceTo(wo);e.setAttribute("lineDistance",new at(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),eo.copy(n.boundingSphere),eo.applyMatrix4(i),eo.radius+=r,e.ray.intersectsSphere(eo)===!1)return;Qd.copy(i).invert(),qr.copy(e.ray).applyMatrix4(Qd);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let x=f,g=p-1;x<g;x+=c){let m=h.getX(x),_=h.getX(x+1),b=to(this,e,qr,l,m,_);b&&t.push(b)}if(this.isLineLoop){let x=h.getX(p-1),g=h.getX(f),m=to(this,e,qr,l,x,g);m&&t.push(m)}}else{let f=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let x=f,g=p-1;x<g;x+=c){let m=to(this,e,qr,l,x,x+1);m&&t.push(m)}if(this.isLineLoop){let x=to(this,e,qr,l,p-1,f);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function to(s,e,t,n,i,r){let a=s.geometry.attributes.position;if(So.fromBufferAttribute(a,i),wo.fromBufferAttribute(a,r),t.distanceSqToSegment(So,wo,Jl,ef)>n)return;Jl.applyMatrix4(s.matrixWorld);let l=e.ray.origin.distanceTo(Jl);if(!(l<e.near||l>e.far))return{distance:l,point:ef.clone().applyMatrix4(s.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:s}}var tf=new F,nf=new F,To=class extends gr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)tf.fromBufferAttribute(t,i),nf.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+tf.distanceTo(nf);e.setAttribute("lineDistance",new at(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Eo=class extends gr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},ha=class extends hn{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new ue(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},sf=new Pe,eh=new fr,no=new Mn,io=new F,xr=class extends Et{constructor(e=new dt,t=new ha){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),no.copy(n.boundingSphere),no.applyMatrix4(i),no.radius+=r,e.ray.intersectsSphere(no)===!1)return;sf.copy(i).invert(),eh.copy(e.ray).applyMatrix4(sf);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let p=d,x=f;p<x;p++){let g=c.getX(p);io.fromBufferAttribute(u,g),rf(io,g,l,i,e,t,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let p=d,x=f;p<x;p++)io.fromBufferAttribute(u,p),rf(io,p,l,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function rf(s,e,t,n,i,r,a){let o=eh.distanceSqToPoint(s);if(o<t){let l=new F;eh.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var ti=class extends $t{constructor(e,t,n,i,r,a,o,l,c){super(e,t,n,i,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ao=class s extends dt{constructor(e=[new Me(0,-.5),new Me(.5,0),new Me(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=Xt(i,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/t,u=new F,d=new Me,f=new F,p=new F,x=new F,g=0,m=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:g=e[_+1].x-e[_].x,m=e[_+1].y-e[_].y,f.x=m*1,f.y=-g,f.z=m*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:l.push(x.x,x.y,x.z);break;default:g=e[_+1].x-e[_].x,m=e[_+1].y-e[_].y,f.x=m*1,f.y=-g,f.z=m*0,p.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(p)}for(let _=0;_<=t;_++){let b=n+_*h*i,y=Math.sin(b),I=Math.cos(b);for(let A=0;A<=e.length-1;A++){u.x=e[A].x*y,u.y=e[A].y,u.z=e[A].x*I,a.push(u.x,u.y,u.z),d.x=_/t,d.y=A/(e.length-1),o.push(d.x,d.y);let R=l[3*A+0]*y,E=l[3*A+1],M=l[3*A+0]*I;c.push(R,E,M)}}for(let _=0;_<t;_++)for(let b=0;b<e.length-1;b++){let y=b+_*e.length,I=y,A=y+e.length,R=y+e.length+1,E=y+1;r.push(I,A,E),r.push(R,E,A)}this.setIndex(r),this.setAttribute("position",new at(a,3)),this.setAttribute("uv",new at(o,2)),this.setAttribute("normal",new at(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.points,e.segments,e.phiStart,e.phiLength)}};var Qi=class s extends dt{constructor(e=1,t=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],d=[],f=[],p=0,x=[],g=n/2,m=0;_(),a===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new at(u,3)),this.setAttribute("normal",new at(d,3)),this.setAttribute("uv",new at(f,2));function _(){let y=new F,I=new F,A=0,R=(t-e)/n;for(let E=0;E<=r;E++){let M=[],v=E/r,C=v*(t-e)+e;for(let P=0;P<=i;P++){let N=P/i,L=N*l+o,V=Math.sin(L),z=Math.cos(L);I.x=C*V,I.y=-v*n+g,I.z=C*z,u.push(I.x,I.y,I.z),y.set(V,R,z).normalize(),d.push(y.x,y.y,y.z),f.push(N,1-v),M.push(p++)}x.push(M)}for(let E=0;E<i;E++)for(let M=0;M<r;M++){let v=x[M][E],C=x[M+1][E],P=x[M+1][E+1],N=x[M][E+1];(e>0||M!==0)&&(h.push(v,C,N),A+=3),(t>0||M!==r-1)&&(h.push(C,P,N),A+=3)}c.addGroup(m,A,0),m+=A}function b(y){let I=p,A=new Me,R=new F,E=0,M=y===!0?e:t,v=y===!0?1:-1;for(let P=1;P<=i;P++)u.push(0,g*v,0),d.push(0,v,0),f.push(.5,.5),p++;let C=p;for(let P=0;P<=i;P++){let L=P/i*l+o,V=Math.cos(L),z=Math.sin(L);R.x=M*z,R.y=g*v,R.z=M*V,u.push(R.x,R.y,R.z),d.push(0,v,0),A.x=V*.5+.5,A.y=z*.5*v+.5,f.push(A.x,A.y),p++}for(let P=0;P<i;P++){let N=I+P,L=C+P;y===!0?h.push(L,L+1,N):h.push(L+1,L,N),E+=3}c.addGroup(m,E,y===!0?1:2),m+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ws=class s extends Qi{constructor(e=1,t=1,n=32,i=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,i,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new s(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},th=class s extends dt{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let r=[],a=[];o(i),c(n),h(),this.setAttribute("position",new at(r,3)),this.setAttribute("normal",new at(r.slice(),3)),this.setAttribute("uv",new at(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let b=new F,y=new F,I=new F;for(let A=0;A<t.length;A+=3)f(t[A+0],b),f(t[A+1],y),f(t[A+2],I),l(b,y,I,_)}function l(_,b,y,I){let A=I+1,R=[];for(let E=0;E<=A;E++){R[E]=[];let M=_.clone().lerp(y,E/A),v=b.clone().lerp(y,E/A),C=A-E;for(let P=0;P<=C;P++)P===0&&E===A?R[E][P]=M:R[E][P]=M.clone().lerp(v,P/C)}for(let E=0;E<A;E++)for(let M=0;M<2*(A-E)-1;M++){let v=Math.floor(M/2);M%2===0?(d(R[E][v+1]),d(R[E+1][v]),d(R[E][v])):(d(R[E][v+1]),d(R[E+1][v+1]),d(R[E+1][v]))}}function c(_){let b=new F;for(let y=0;y<r.length;y+=3)b.x=r[y+0],b.y=r[y+1],b.z=r[y+2],b.normalize().multiplyScalar(_),r[y+0]=b.x,r[y+1]=b.y,r[y+2]=b.z}function h(){let _=new F;for(let b=0;b<r.length;b+=3){_.x=r[b+0],_.y=r[b+1],_.z=r[b+2];let y=g(_)/2/Math.PI+.5,I=m(_)/Math.PI+.5;a.push(y,1-I)}p(),u()}function u(){for(let _=0;_<a.length;_+=6){let b=a[_+0],y=a[_+2],I=a[_+4],A=Math.max(b,y,I),R=Math.min(b,y,I);A>.9&&R<.1&&(b<.2&&(a[_+0]+=1),y<.2&&(a[_+2]+=1),I<.2&&(a[_+4]+=1))}}function d(_){r.push(_.x,_.y,_.z)}function f(_,b){let y=_*3;b.x=e[y+0],b.y=e[y+1],b.z=e[y+2]}function p(){let _=new F,b=new F,y=new F,I=new F,A=new Me,R=new Me,E=new Me;for(let M=0,v=0;M<r.length;M+=9,v+=6){_.set(r[M+0],r[M+1],r[M+2]),b.set(r[M+3],r[M+4],r[M+5]),y.set(r[M+6],r[M+7],r[M+8]),A.set(a[v+0],a[v+1]),R.set(a[v+2],a[v+3]),E.set(a[v+4],a[v+5]),I.copy(_).add(b).add(y).divideScalar(3);let C=g(I);x(A,v+0,_,C),x(R,v+2,b,C),x(E,v+4,y,C)}}function x(_,b,y,I){I<0&&_.x===1&&(a[b]=_.x-1),y.x===0&&y.z===0&&(a[b]=I/2/Math.PI+.5)}function g(_){return Math.atan2(_.z,-_.x)}function m(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.vertices,e.indices,e.radius,e.details)}};var ua=class s extends th{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}};var Ti=class s extends dt{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new F,d=new F,f=[],p=[],x=[],g=[];for(let m=0;m<=n;m++){let _=[],b=m/n,y=0;m===0&&a===0?y=.5/t:m===n&&l===Math.PI&&(y=-.5/t);for(let I=0;I<=t;I++){let A=I/t;u.x=-e*Math.cos(i+A*r)*Math.sin(a+b*o),u.y=e*Math.cos(a+b*o),u.z=e*Math.sin(i+A*r)*Math.sin(a+b*o),p.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),g.push(A+y,1-b),_.push(c++)}h.push(_)}for(let m=0;m<n;m++)for(let _=0;_<t;_++){let b=h[m][_+1],y=h[m][_],I=h[m+1][_],A=h[m+1][_+1];(m!==0||a>0)&&f.push(b,y,A),(m!==n-1||l<Math.PI)&&f.push(y,I,A)}this.setIndex(f),this.setAttribute("position",new at(p,3)),this.setAttribute("normal",new at(x,3)),this.setAttribute("uv",new at(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var pt=class extends hn{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new ue(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fo,this.normalScale=new Me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},un=class extends pt{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Me(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Xt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ue(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ue(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ue(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},vr=class extends hn{static get type(){return"MeshPhongMaterial"}constructor(e){super(),this.isMeshPhongMaterial=!0,this.color=new ue(16777215),this.specular=new ue(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fo,this.normalScale=new Me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.combine=Do,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var ni=class extends hn{static get type(){return"MeshLambertMaterial"}constructor(e){super(),this.isMeshLambertMaterial=!0,this.color=new ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fo,this.normalScale=new Me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.combine=Do,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function so(s,e,t){return!s||!t&&s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function Uv(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Fv(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function af(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let l=0;l!==e;++l)i[a++]=s[o+l]}return i}function kf(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push.apply(t,a)),r=s[i++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=s[i++];while(r!==void 0)}var es=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=t[++n],e<i)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let a=0;a!==i;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},nh=class extends es{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Zu,endingEnd:Zu}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,a=e+1,o=i[r],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case ju:r=e,o=2*t-n;break;case Ku:r=i.length-2,o=t+i[r]-i[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ju:a=e,l=2*n-t;break;case Ku:a=1,l=n+i[1]-i[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(i-t),x=p*p,g=x*p,m=-d*g+2*d*x-d*p,_=(1+d)*g+(-1.5-2*d)*x+(-.5+d)*p+1,b=(-1-f)*g+(1.5+f)*x+.5*p,y=f*g-f*x;for(let I=0;I!==o;++I)r[I]=m*a[h+I]+_*a[c+I]+b*a[l+I]+y*a[u+I];return r}},ih=class extends es{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(i-t),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},sh=class extends es{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},In=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=so(t,this.TimeBufferType),this.values=so(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:so(e.times,Array),values:so(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new sh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ih(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new nh(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case hr:t=this.InterpolantFactoryMethodDiscrete;break;case ur:t=this.InterpolantFactoryMethodLinear;break;case Sl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return hr;case this.InterpolantFactoryMethodLinear:return ur;case this.InterpolantFactoryMethodSmooth:return Sl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(i!==void 0&&Uv(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Sl,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(i)l=!0;else{let u=o*n,d=u-n,f=u+n;for(let p=0;p!==n;++p){let x=t[u+p];if(x!==t[d+p]||x!==t[f+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*n,d=a*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};In.prototype.TimeBufferType=Float32Array;In.prototype.ValueBufferType=Float32Array;In.prototype.DefaultInterpolation=ur;var ts=class extends In{constructor(e,t,n){super(e,t,n)}};ts.prototype.ValueTypeName="bool";ts.prototype.ValueBufferType=Array;ts.prototype.DefaultInterpolation=hr;ts.prototype.InterpolantFactoryMethodLinear=void 0;ts.prototype.InterpolantFactoryMethodSmooth=void 0;var Ro=class extends In{};Ro.prototype.ValueTypeName="color";var Ei=class extends In{};Ei.prototype.ValueTypeName="number";var rh=class extends es{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(i-t),c=e*o;for(let h=c+o;c!==h;c+=4)Ft.slerpFlat(r,0,a,c-o,a,c,l);return r}},Ai=class extends In{InterpolantFactoryMethodLinear(e){return new rh(this.times,this.values,this.getValueSize(),e)}};Ai.prototype.ValueTypeName="quaternion";Ai.prototype.InterpolantFactoryMethodSmooth=void 0;var ns=class extends In{constructor(e,t,n){super(e,t,n)}};ns.prototype.ValueTypeName="string";ns.prototype.ValueBufferType=Array;ns.prototype.DefaultInterpolation=hr;ns.prototype.InterpolantFactoryMethodLinear=void 0;ns.prototype.InterpolantFactoryMethodSmooth=void 0;var Ri=class extends In{};Ri.prototype.ValueTypeName="vector";var Co=class{constructor(e="",t=-1,n=[],i=op){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=Vn(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(Bv(n[a]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,a=n.length;r!==a;++r)t.push(In.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);let h=Fv(l);l=af(l,1,h),c=af(c,1,h),!i&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new Ei(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],h=c.name.match(r);if(h&&h.length>1){let u=h[1],d=i[u];d||(i[u]=d=[]),d.push(c)}}let a=[];for(let o in i)a.push(this.CreateFromMorphTargetSequence(o,i[o],t,n));return a}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,d,f,p,x){if(f.length!==0){let g=[],m=[];kf(f,g,m,p),g.length!==0&&x.push(new u(d,g,m))}},i=[],r=e.name||"default",a=e.fps||30,o=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let u=0;u<c.length;u++){let d=c[u].keys;if(!(!d||d.length===0))if(d[0].morphTargets){let f={},p;for(p=0;p<d.length;p++)if(d[p].morphTargets)for(let x=0;x<d[p].morphTargets.length;x++)f[d[p].morphTargets[x]]=-1;for(let x in f){let g=[],m=[];for(let _=0;_!==d[p].morphTargets.length;++_){let b=d[p];g.push(b.time),m.push(b.morphTarget===x?1:0)}i.push(new Ei(".morphTargetInfluence["+x+"]",g,m))}l=f.length*a}else{let f=".bones["+t[u].name+"]";n(Ri,f+".position",d,"pos",i),n(Ai,f+".quaternion",d,"rot",i),n(Ri,f+".scale",d,"scl",i)}}return i.length===0?null:new this(r,l,i,o)}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function Ov(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Ei;case"vector":case"vector2":case"vector3":case"vector4":return Ri;case"color":return Ro;case"quaternion":return Ai;case"bool":case"boolean":return ts;case"string":return ns}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function Bv(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Ov(s.type);if(s.times===void 0){let t=[],n=[];kf(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}var $i={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}},ah=class{constructor(e,t,n){let i=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){o++,r===!1&&i.onStart!==void 0&&i.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],p=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null}}},zv=new ah,Ci=class{constructor(e){this.manager=e!==void 0?e:zv,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Ci.DEFAULT_MATERIAL_NAME="__DEFAULT";var yi={},oh=class extends Error{constructor(e,t){super(e),this.response=t}},da=class extends Ci{constructor(e){super(e)}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=$i.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(yi[e]!==void 0){yi[e].push({onLoad:t,onProgress:n,onError:i});return}yi[e]=[],yi[e].push({onLoad:t,onProgress:n,onError:i});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream=="undefined"||c.body===void 0||c.body.getReader===void 0)return c;let h=yi[e],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,p=f!==0,x=0,g=new ReadableStream({start(m){_();function _(){u.read().then(({done:b,value:y})=>{if(b)m.close();else{x+=y.byteLength;let I=new ProgressEvent("progress",{lengthComputable:p,loaded:x,total:f});for(let A=0,R=h.length;A<R;A++){let E=h[A];E.onProgress&&E.onProgress(I)}m.enqueue(y),_()}},b=>{m.error(b)})}}});return new Response(g)}else throw new oh(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o===void 0)return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(o),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(p=>f.decode(p))}}}).then(c=>{$i.add(e,c);let h=yi[e];delete yi[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onLoad&&f.onLoad(c)}}).catch(c=>{let h=yi[e];if(h===void 0)throw this.manager.itemError(e),c;delete yi[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var lh=class extends Ci{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=$i.get(e);if(a!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a;let o=ia("img");function l(){h(),$i.add(e,this),t&&t(this),r.manager.itemEnd(e)}function c(u){h(),i&&i(u),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(e),o.src=e,o}};var Io=class extends Ci{constructor(e){super(e)}load(e,t,n,i){let r=new $t,a=new lh(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},yr=class extends Et{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ue(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},_r=class extends yr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Et.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ue(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Ql=new Pe,of=new F,lf=new F,fa=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Me(512,512),this.map=null,this.mapPass=null,this.matrix=new Pe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ra,this._frameExtents=new Me(1,1),this._viewportCount=1,this._viewports=[new ze(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;of.setFromMatrixPosition(e.matrixWorld),t.position.copy(of),lf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(lf),t.updateMatrixWorld(),Ql.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ql),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ql)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ch=class extends fa{constructor(){super(new Tt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=dr*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Po=class extends yr{constructor(e,t,n=0,i=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Et.DEFAULT_UP),this.updateMatrix(),this.target=new Et,this.distance=n,this.angle=i,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new ch}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},cf=new Pe,Yr=new F,ec=new F,hh=class extends fa{constructor(){super(new Tt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Me(4,2),this._viewportCount=6,this._viewports=[new ze(2,1,1,1),new ze(0,1,1,1),new ze(3,1,1,1),new ze(1,1,1,1),new ze(3,0,1,1),new ze(1,0,1,1)],this._cubeDirections=[new F(1,0,0),new F(-1,0,0),new F(0,0,1),new F(0,0,-1),new F(0,1,0),new F(0,-1,0)],this._cubeUps=[new F(0,1,0),new F(0,1,0),new F(0,1,0),new F(0,1,0),new F(0,0,1),new F(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Yr.setFromMatrixPosition(e.matrixWorld),n.position.copy(Yr),ec.copy(n.position),ec.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(ec),n.updateMatrixWorld(),i.makeTranslation(-Yr.x,-Yr.y,-Yr.z),cf.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(cf)}},br=class extends yr{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new hh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},uh=class extends fa{constructor(){super(new Jn(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ii=class extends yr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Et.DEFAULT_UP),this.updateMatrix(),this.target=new Et,this.shadow=new uh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var is=class{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder!="undefined")return new TextDecoder().decode(e);let t="";for(let n=0,i=e.length;n<i;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},Lo=class extends dt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var ko=class extends Ci{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap=="undefined"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch=="undefined"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=$i.get(e);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(c=>{t&&t(c),r.manager.itemEnd(e)}).catch(c=>{i&&i(c)});return}return setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a}let o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader;let l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return $i.add(e,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){i&&i(c),$i.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});$i.add(e,l),r.manager.itemStart(e)}};var Th="\\[\\]\\.:\\/",Hv=new RegExp("["+Th+"]","g"),Eh="[^"+Th+"]",Vv="[^"+Th.replace("\\.","")+"]",Gv=/((?:WC+[\/:])*)/.source.replace("WC",Eh),Wv=/(WCOD+)?/.source.replace("WCOD",Vv),Xv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Eh),$v=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Eh),qv=new RegExp("^"+Gv+Wv+Xv+$v+"$"),Yv=["material","materials","bones","map"],dh=class{constructor(e,t,n){let i=n||vt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},vt=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Hv,"")}static parseTrackName(e){let t=qv.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);Yv.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[i];if(a===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};vt.Composite=dh;vt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};vt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};vt.prototype.GetterByBindingType=[vt.prototype._getValue_direct,vt.prototype._getValue_array,vt.prototype._getValue_arrayElement,vt.prototype._getValue_toArray];vt.prototype.SetterByBindingTypeAndVersioning=[[vt.prototype._setValue_direct,vt.prototype._setValue_direct_setNeedsUpdate,vt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_array,vt.prototype._setValue_array_setNeedsUpdate,vt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_arrayElement,vt.prototype._setValue_arrayElement_setNeedsUpdate,vt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_fromArray,vt.prototype._setValue_fromArray_setNeedsUpdate,vt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var o_=new Float32Array(1);typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:fh}}));typeof window!="undefined"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=fh);var ma={sparrow:{L:14.45,radome:1.5,body:[[0,-.12,.02,.02,.02],[.6,-.1,.16,.14,.14],[1.5,-.06,.3,.27,.26],[2.6,0,.4,.36,.38],[3.6,.02,.45,.44,.46],[4.8,.03,.48,.52,.5,2.2,2.6],[6,.04,.54,.6,.52,2.2,3],[7.4,.05,.62,.6,.52,2.4,3],[8.8,.05,.58,.57,.5,2.4,3],[10.2,.05,.58,.54,.46,2.4,2.8],[11.6,.05,.66,.48,.44,2.6,2.8],[12.9,.05,.66,.4,.4,2.8,2.8],[13.7,.05,.62,.33,.35,3,3]],nac:[{x:.6,open:1,rake:.1,sec:[[5.4,0,0,.15,.33,.33,3,3],[6.3,.03,0,.19,.38,.36,3,3],[8,-.03,0,.17,.34,.34],[9.6,-.16,0,.1,.25,.25]]}],wing:[[.45,4.9,10.35,-.18,.24],[.95,6.6,10.3,-.18,.2],[1.06,6.98,10.25,-.18,.17],[3.95,8.82,9.78,-.18,.06]],stab:[[.5,11.55,13.8,-.12,.11],[2.15,12.75,13.65,-.28,.05]],fins:[{x:0,y:.42,cant:0,st:[[0,9.6,13.95,.2],[.4,11,13.95,.14],[2.05,12.35,13.75,.06]]}],canopy:[[3.25,.36,.03,.02],[3.8,.36,.29,.32],[4.4,.38,.34,.5],[5.1,.43,.31,.42],[6,.52,.18,.15],[6.7,.58,.04,.02]],bows:[3.95],noz:[{x:.32,y:.04,s0:13.55,s1:14.4,r0:.31,r1:.24}],pitot:.9,stores:[[0,0,"tip"],[2.2,8.7,"bomb"]]},kite:{L:15.03,radome:1.9,body:[[0,0,.02,.02,.02],[1,.02,.2,.2,.2],[2.2,.05,.38,.36,.38],[3.4,.06,.48,.46,.5],[4.8,.06,.55,.6,.55],[6,.06,.6,.64,.58],[8,.05,.6,.63,.6],[10,.03,.63,.6,.6],[12,0,.62,.58,.58],[13.6,0,.56,.54,.54],[14.3,0,.5,.5,.5]],nac:[{x:.62,open:1,cone:.24,sec:[[4.5,0,0,.26,.47,.47],[5.5,.04,0,.32,.51,.51],[7.5,0,0,.3,.48,.48],[10,-.17,0,.22,.4,.4]]}],wing:[[.35,4.9,13.35,-.36,.36],[.72,5.6,13.25,-.37,.3],[4.11,11.95,12.8,-.34,.05]],fins:[{x:0,y:.48,cant:0,st:[[0,7.6,13.95,.22],[.5,9.6,13.95,.16],[2.6,12.35,13.75,.06]]}],canopy:[[2.65,.36,.03,.02],[3.25,.35,.29,.3],[3.9,.37,.34,.46],[4.7,.45,.29,.34],[5.5,.56,.14,.12],[6,.63,.03,.02]],bows:[3.4,4.6],noz:[{x:0,y:0,s0:14.1,s1:15.03,r0:.5,r1:.42}],pitot:.8,stores:[[2.4,11.2,"aam"],[1.5,9.6,"tank"]]},kestrel:{L:15.03,radome:1.75,gold:1,body:[[0,-.14,.02,.02,.02],[.8,-.1,.2,.19,.19],[1.8,-.02,.36,.34,.34],[2.8,.04,.46,.42,.44],[4,.1,.54,.42,.46],[5.2,.12,.62,.54,.5,2,2.4],[6.4,.12,.74,.66,.52,1.8,2.6],[8,.1,.84,.66,.54,1.8,2.6],[10,.06,.82,.62,.6,1.9,2.4],[11.6,.04,.74,.6,.62],[13,.02,.66,.6,.61],[13.9,0,.58,.57,.57]],nac:[{x:0,open:1,rake:.3,sec:[[4.25,0,-.8,.6,.28,.36,3,2.3],[5.2,0,-.78,.66,.36,.42,3,2.3],[6.8,0,-.66,.66,.42,.5,2.6,2.2],[9,0,-.48,.62,.4,.5],[11.8,0,-.18,.5,.3,.42]]}],wing:[[.45,3.2,14,.07,.46],[.74,4.1,13.95,.07,.36],[.98,5.3,13.9,.07,.26],[1.14,6.3,13.1,.07,.23],[1.3,6.62,10.75,.07,.21],[4.72,9.5,10.55,.06,.06]],stab:[[.95,11.65,14.3,.02,.15],[2.8,13.2,14.2,-.28,.05]],fins:[{x:0,y:.55,cant:0,st:[[0,8.2,14.2,.32],[.36,9.5,14.2,.26],[.5,10.1,13.75,.17],[3.05,12.95,14.05,.06]]}],vent:[{x:.5,y:-.5,cant:15,st:[[0,11.1,13.05,.06],[.6,11.75,12.95,.04]]}],canopy:[[1.9,.3,.03,.02],[2.5,.36,.28,.26],[3.2,.42,.38,.5],[3.9,.46,.41,.6],[4.7,.55,.37,.48],[5.5,.65,.23,.22],[6.2,.75,.04,.02]],bows:[4.72],noz:[{x:0,y:0,s0:13.8,s1:14.95,r0:.57,r1:.45}],pitot:.6,stores:[[0,0,"tip"],[3.7,9.4,"aam"],[2.7,9,"bvr"],[1.75,8.6,"tank"]]},javelin:{L:14.6,radome:.55,openNose:1,spike:.27,body:[[0,0,.43,.43,.43],[1,0,.53,.53,.53],[2.5,.02,.6,.6,.6],[4,.03,.62,.66,.62,1.9,2],[5.4,.03,.62,.8,.62,1.55,2],[7,.03,.63,.82,.62,1.5,2],[9,.03,.64,.76,.62,1.55,2],[11,.01,.63,.66,.61,1.8,2],[12.6,0,.6,.6,.59],[13.9,0,.53,.52,.52]],wing:[[.45,5.4,11.05,-.1,.28],[.65,5.8,11,-.1,.24],[3.58,10.35,10.85,-.2,.05]],stab:[[.5,11.4,14,-.08,.12],[1.87,13.45,14.35,-.08,.05]],fins:[{x:0,y:.48,cant:0,st:[[0,8.6,14.3,.28],[.6,10.7,14.35,.18],[2.4,13.25,14.6,.06]]}],vent:[{x:0,y:-.5,cant:0,st:[[0,10.8,13.5,.07],[.55,11.6,13.4,.04]]}],canopy:[[2.55,.5,.03,.02],[3.1,.5,.29,.2],[3.65,.52,.34,.36],[4.35,.58,.31,.34],[5.2,.7,.2,.18],[5.8,.78,.08,.04]],bows:[3.25,4.35],noz:[{x:0,y:0,s0:13.8,s1:14.6,r0:.5,r1:.43}],pitot:1.3,pitotY:.42,stores:[[1.9,9.7,"aam"],[2.7,10.2,"aam"]]},bulldog:{L:16.26,radome:.4,gun:1,body:[[0,-.18,.22,.22,.22],[.4,-.14,.42,.42,.42],[1.4,-.05,.57,.62,.62,2.2,2.4],[2.6,0,.64,.74,.72,2.4,2.8],[4,.02,.66,.8,.74,2.4,3],[6.5,.02,.66,.82,.74,2.4,3],[9.2,.05,.64,.78,.7,2.4,3],[12,.2,.5,.62,.52,2.2,2.6],[14.4,.38,.32,.38,.3],[16.26,.48,.1,.12,.12]],nac:[{x:1.34,open:1,fan:1,sec:[[8.35,0,1.18,.66,.66,.66],[9,0,1.18,.74,.74,.74],[10.4,0,1.2,.73,.73,.73],[11.6,0,1.24,.6,.6,.6],[12.2,0,1.26,.5,.5,.5]]}],pods:[{x:2.75,y:-.78,r:.27,s0:4.6,s1:9.7}],wing:[[.4,5.85,9.25,-.52,.56],[2.9,5.95,9.2,-.52,.5],[3.3,6,9.15,-.49,.48],[8.2,6.75,8.75,.16,.3],[8.62,7,8.65,.1,.24],[8.77,7.4,8.5,-.12,.12]],stab:[[.1,13.55,15.55,.36,.24],[2.87,13.75,15.45,.36,.17]],fins:[{x:2.87,y:-.05,cant:0,st:[[0,13.7,15.6,.1],[.35,13.35,15.8,.16],[1.6,13.7,15.75,.14],[2.45,14.1,15.5,.08]]}],link:[{x0:.4,x1:.95,y0:.62,y1:1.05,le:9.1,te:11.6,t:.3}],canopy:[[1.45,.42,.04,.02],[2,.48,.38,.34],[2.7,.56,.45,.62],[3.4,.62,.45,.6],[4.15,.7,.34,.36],[4.8,.78,.08,.05]],bows:[2.3],noz:[{x:1.34,y:1.26,s0:12.05,s1:12.45,r0:.5,r1:.42,kind:"fan"}],stores:[[6.6,7.6,"aam"],[5.6,7.5,"agm"],[4.6,7.4,"agm"],[3.8,7.3,"bomb"],[1.7,7.3,"bomb"]]},spook:{L:19.2,radome:2.3,body:[[0,-.36,.02,.02,.02],[1,-.3,.32,.3,.32],[2.2,-.2,.5,.5,.54],[3.6,-.06,.62,.62,.72],[5.4,.06,.72,.8,.8],[7.4,.1,.85,.88,.7,2,3],[10,.1,1.12,.78,.7,2.1,3.4],[12.6,.08,1.08,.68,.68,2.3,3],[14.2,.1,.85,.62,.5,2.2,2.6],[15.4,.16,.6,.56,.24],[17,.24,.38,.44,.22],[18.5,.3,.2,.28,.18],[19.2,.3,.08,.12,.1]],nac:[{x:1.02,open:1,rake:.1,split:.95,sec:[[6.1,0,.02,.27,.53,.57,4,4],[7.4,.04,0,.37,.57,.61,4,4],[9.5,.02,-.02,.38,.56,.6,3.4,3.4],[12,-.2,-.1,.42,.5,.5,2.6,2.6],[14.2,-.46,-.28,.5,.5,.5]]}],wing:[[.6,6.9,13.45,-.46,.46],[1.35,7.95,13.4,-.46,.38],[4.05,10.75,13.15,-.43,.18],[4.07,10.45,13.15,-.43,.18],[5.87,12.05,13.15,-.03,.07]],stab:[[.3,16,18.4,.25,.18],[2.7,17.9,18.95,-.74,.05]],fins:[{x:0,y:.6,cant:0,st:[[0,11.8,18.5,.3],[.5,14.3,18.55,.24],[2.05,16.95,18.75,.08]]}],canopy:[[2.85,.4,.03,.02],[3.6,.46,.38,.32],[4.4,.54,.45,.5],[5.6,.64,.45,.52],[6.7,.74,.4,.42],[7.8,.88,.22,.18],[8.6,.95,.04,.02]],bows:[3.8,5.05,5.4,6.75],noz:[{x:.52,y:-.3,s0:14,s1:15.35,r0:.52,r1:.42}],pitot:.5,stores:[[2.2,10.9,"bvr"],[3.9,11.7,"tank"]]},tempest:{L:19.1,radome:2.1,body:[[0,-.28,.02,.02,.02],[1,-.22,.26,.25,.24],[2.2,-.1,.44,.42,.4],[3.6,0,.55,.52,.54],[5,.08,.62,.62,.66],[6.6,.12,.66,.74,.62],[8.5,.12,.74,.76,.42,1.9,2.6],[10.5,.1,.9,.58,.28,1.9,3],[13,.08,.95,.4,.24,2.2,3],[15.5,.05,.9,.26,.22,2.6,3.4],[17.2,0,.78,.15,.17,3.4,3.4],[18.6,-.02,.6,.06,.06,4,4]],nac:[{x:1.5,open:1,rake:.95,sec:[[6.95,0,-.06,.45,.58,.72,7,7],[8.2,0,-.06,.49,.6,.76,6,6],[10,-.02,-.08,.55,.6,.76,4.4,4.4],[12.5,-.04,-.1,.62,.62,.72,3,3],[15,-.06,-.08,.64,.62,.64,2.2,2.2],[16.9,-.08,-.05,.6,.6,.6]]}],wing:[[.45,5.3,14.7,.13,.5],[1.1,6.5,14.7,.15,.46],[2,8.4,14.6,.17,.42],[2.95,10.3,13.9,.17,.32]],swing:{px:2.75,ps:11.3,st:[[2.15,9.75,13.35,.17,.26],[3.2,10.1,13.4,.17,.24],[9.45,12.35,13.5,.1,.09],[9.77,12.65,13.5,.1,.05]]},stab:[[2,14.7,17.5,-.04,.18],[2.6,15.2,18,-.05,.16],[4.98,17.9,18.95,-.12,.05]],fins:[{x:1.6,y:.42,cant:5,st:[[0,12.8,17.2,.24],[.4,13.6,17.2,.18],[2.72,16.1,17.55,.06]]}],vent:[{x:1.72,y:-.62,cant:12,st:[[0,14.3,16.4,.06],[.52,14.9,16.3,.04]]}],canopy:[[2.95,.34,.03,.02],[3.6,.38,.34,.32],[4.4,.44,.44,.56],[5.4,.5,.47,.65],[6.4,.56,.43,.58],[7.4,.68,.27,.28],[8.2,.8,.05,.03]],bows:[3.85,5.55],seats:2,noz:[{x:1.42,y:-.05,s0:16.8,s1:18,r0:.63,r1:.5}],pitot:.5,stores:[[2.45,11,"bvr"]]},fulmar:{L:16.9,radome:2,irst:1,body:[[0,-.32,.02,.02,.02],[.9,-.26,.24,.23,.23],[2,-.12,.42,.4,.4],[3.2,0,.52,.5,.5],[4.6,.1,.58,.6,.56],[6,.16,.62,.68,.5],[8,.18,.7,.68,.35,1.9,2.6],[10,.16,.8,.52,.28,2,3],[12,.12,.8,.38,.24,2.2,3],[14,.06,.62,.24,.2,3,3],[15.5,.02,.46,.08,.08,4,4]],nac:[{x:1.02,open:1,rake:.8,sec:[[6.2,0,-.55,.4,.42,.42,7,7],[7.4,0,-.52,.46,.48,.48,6,6],[9.5,0,-.4,.52,.52,.52,4.4,4.4],[12,-.02,-.22,.56,.54,.54,2.6,2.6],[14.6,-.06,-.08,.53,.52,.52]]}],wing:[[.45,4.1,15.2,.09,.36],[.85,4.9,15.2,.09,.34],[1.3,6.3,15.1,.09,.32],[1.68,7.8,14.6,.09,.3],[2.02,8.35,12.95,.08,.24],[5.68,11.65,12.9,0,.06]],stab:[[1.45,13,15.9,-.02,.17],[3.89,15.65,16.75,-.1,.05]],fins:[{x:1.52,y:.12,cant:6,st:[[0,9.6,15.25,.22],[.5,11.8,15.25,.17],[2.65,14.35,15.55,.05]]}],canopy:[[2.45,.26,.03,.02],[3.1,.34,.31,.32],[3.8,.42,.38,.5],[4.6,.52,.36,.44],[5.5,.66,.22,.22],[6.3,.78,.04,.02]],bows:[3.35,4.7],noz:[{x:.96,y:-.08,s0:14.5,s1:15.65,r0:.53,r1:.43}],pitot:.7,stores:[[2.75,10.6,"bvr"],[3.75,11.2,"aam"],[4.75,11.7,"aam"]]},rapier:{L:14.1,radome:1.7,body:[[0,-.05,.02,.02,.02],[.8,-.02,.2,.19,.19],[1.9,.04,.36,.35,.36],[3,.08,.45,.44,.5],[4.4,.1,.5,.58,.58,2,2.6],[6,.1,.62,.68,.6,1.9,3],[8,.08,.72,.66,.6,2,3],[10,.05,.72,.62,.6,2.1,2.6],[12,0,.63,.57,.56],[13.1,0,.54,.52,.52]],nac:[{x:.72,open:1,rake:.12,sec:[[4.5,0,-.04,.23,.44,.44,6,6],[5.4,.03,-.04,.29,.47,.49,6,6],[7,0,-.03,.29,.46,.5,4.4,4.4],[9.2,-.16,0,.24,.4,.46,3,3]]}],can:[[.7,4.85,7.1,.34,.17],[2.05,6.6,7.35,.4,.05]],wing:[[.55,6.5,12.75,0,.34],[.95,7.3,12.65,0,.28],[2.7,9.8,12.52,-.03,.16],[2.72,9.55,12.52,-.03,.16],[4,11.25,12.42,-.06,.05]],fins:[{x:0,y:.5,cant:0,st:[[0,8.2,13.05,.26],[.45,9.7,13.05,.19],[2.8,12.05,13.45,.06]]}],canopy:[[2.15,.34,.03,.02],[2.8,.38,.3,.32],[3.5,.43,.36,.5],[4.3,.52,.34,.42],[5.2,.63,.2,.18],[5.9,.72,.04,.02]],bows:[3],noz:[{x:0,y:0,s0:13,s1:14.1,r0:.53,r1:.42}],pitot:.6,stores:[[0,0,"tip"],[2.9,10.9,"bvr"],[1.9,10.2,"tank"]]},aquila:{L:19.43,radome:2.2,gold:0,body:[[0,-.15,.02,.02,.02],[1,-.12,.3,.28,.28],[2.4,-.02,.52,.5,.5],[4,.06,.64,.64,.64],[5.8,.1,.7,.78,.68],[7.6,.12,.78,.84,.62],[10,.12,1,.72,.5,2,4],[13,.1,1.05,.56,.5,2.4,5],[15.6,.06,.95,.44,.42,3,5],[17.3,.04,.6,.28,.28,4,4]],nac:[{x:1.27,open:1,rake:1.15,sec:[[6.3,0,0,.4,.62,.66,8,8],[7.8,0,0,.46,.66,.7,7,7],[10,0,-.02,.54,.6,.7,6,6],[13,-.12,-.04,.64,.57,.64,4,4],[15.6,-.42,-.02,.66,.58,.6,2.4,2.4],[17,-.52,0,.61,.6,.6]]}],pods:[{x:1.78,y:.05,r:.2,s0:12.9,s1:18.8,flat:1.4}],wing:[[1,7.9,15,.33,.46],[1.65,8.5,14.85,.33,.38],[5.65,12.35,14.35,.24,.11],[6.52,13.65,14.35,.22,.05]],stab:[[1.75,15.2,18.3,.05,.17],[2.95,16.65,18.9,.05,.12],[2.97,16.35,18.9,.05,.12],[4.3,17.85,19.43,.05,.05]],fins:[{x:1.74,y:.18,cant:0,st:[[0,13,17.6,.22],[.4,13.9,17.6,.18],[3.2,16.55,17.95,.06]]}],canopy:[[2.95,.38,.03,.02],[3.7,.46,.4,.4],[4.6,.54,.49,.67],[5.5,.62,.47,.6],[6.6,.78,.31,.32],[7.6,.94,.05,.03]],bows:[4,5.95],noz:[{x:.75,y:0,s0:16.9,s1:18.15,r0:.61,r1:.48}],pitot:.4,stores:[[2.95,11.2,"tank"],[2.55,11,"aam"],[3.4,11.4,"aam"]]},oasis:{L:14.36,radome:1.8,probe:1,body:[[0,0,.02,.02,.02],[.9,.02,.22,.22,.22],[2,.06,.4,.38,.4],[3.2,.08,.48,.48,.52],[4.6,.08,.54,.64,.58],[6,.08,.6,.68,.6],[8,.06,.65,.66,.62],[10,.04,.67,.61,.6],[12,0,.62,.56,.56],[13.3,0,.54,.52,.52]],nac:[{x:.64,open:1,cone:.24,sec:[[4.5,0,0,.26,.47,.49],[5.6,.05,0,.32,.51,.53],[7.5,.02,0,.31,.48,.5],[10,-.18,0,.22,.4,.4]]}],can:[[.85,4.95,5.85,.36,.05],[1.22,5.6,5.9,.43,.03]],wing:[[.45,5.1,12.8,-.3,.36],[.82,5.85,12.7,-.31,.3],[4.56,11.7,12.35,-.28,.05]],fins:[{x:0,y:.5,cant:0,st:[[0,7,13.25,.26],[.55,9.3,13.25,.18],[2.95,12.05,13.55,.06]]}],canopy:[[2.25,.36,.03,.02],[2.9,.4,.31,.32],[3.6,.45,.36,.5],[4.4,.54,.33,.4],[5.3,.66,.18,.16],[6,.74,.04,.02]],bows:[3.05,4.3],noz:[{x:0,y:0,s0:13.2,s1:14.3,r0:.53,r1:.42}],pitot:.7,stores:[[3.3,11.3,"aam"],[2.2,10.4,"tank"]]},stormbird:{L:17.07,radome:1.9,body:[[0,-.24,.02,.02,.02],[.9,-.2,.24,.23,.23],[2,-.08,.42,.4,.4],[3.2,0,.52,.52,.52],[4.8,.06,.58,.64,.6],[6.5,.08,.62,.74,.56],[8.5,.08,.76,.74,.5,1.9,3],[10.5,.06,.95,.62,.55,2.1,3],[12.5,.04,.98,.57,.55,2.4,2.8],[14.5,.02,.9,.48,.5,2.6,2.6],[15.8,0,.84,.43,.43,2.8,2.8]],nac:[{x:1,open:1,rake:.38,sec:[[7.5,0,-.28,.37,.4,.42,2.8,2.8],[8.8,.02,-.26,.43,.44,.46,2.8,2.8],[10.5,-.06,-.22,.46,.44,.46,2.6,2.6],[13.2,-.34,-.1,.44,.42,.42]]}],wing:[[.4,4,13.05,.22,.34],[.72,4.7,13.05,.22,.32],[1.02,5.7,13.05,.22,.3],[1.28,7.2,13,.21,.28],[1.46,8.5,12.95,.2,.26],[1.66,8.95,12.9,.2,.23],[4.1,10.2,12.8,.12,.14],[4.12,9.98,12.8,.12,.14],[5.72,10.85,12.6,.05,.06]],stab:[[.85,13.5,16.05,-.05,.17],[3.5,15.9,17.05,-.16,.05]],fins:[{x:.86,y:.42,cant:20,st:[[0,9.9,14.2,.24],[.4,10.8,14.1,.18],[2.85,13,14.7,.06]]}],canopy:[[2.65,.32,.03,.02],[3.3,.38,.34,.34],[4.1,.45,.42,.56],[5,.54,.4,.5],[6,.68,.24,.24],[6.9,.8,.04,.02]],bows:[3.55],noz:[{x:.46,y:0,s0:15.6,s1:16.85,r0:.45,r1:.35}],pitot:.4,stores:[[0,0,"tip"],[3.4,11.2,"bvr"],[2.3,10.8,"tank"]]},cobra:{L:21.9,radome:2.7,irst:1,body:[[0,-.8,.02,.02,.02],[1.2,-.66,.3,.28,.28],[2.6,-.42,.5,.48,.48],[4,-.17,.6,.6,.6],[5.6,.02,.68,.72,.68],[7.4,.14,.74,.86,.62],[9.5,.18,.86,.84,.42,1.9,2.6],[12,.16,1.1,.62,.34,1.9,3],[14.5,.12,1.1,.46,.3,2.2,3],[17,.08,.85,.36,.3,2.6,3],[19.2,.05,.4,.28,.28],[21,.05,.22,.2,.2],[21.9,.05,.13,.13,.13]],nac:[{x:1.3,open:1,rake:1,sec:[[9,0,-.74,.5,.46,.54,7,7],[10.6,0,-.68,.58,.54,.6,6,6],[13,0,-.5,.66,.6,.64,4,4],[16,0,-.3,.68,.62,.62,2.4,2.4],[18.4,-.03,-.14,.62,.6,.6]]}],wing:[[.55,5.4,19.2,.13,.54],[1,6.5,19.2,.13,.5],[1.5,8.1,19.1,.13,.46],[2.1,9.95,18.8,.11,.42],[2.75,10.95,16.5,.1,.32],[7.1,14.95,16.75,0,.09],[7.35,15.3,16.75,0,.05]],stab:[[2.05,16.3,19.8,0,.22],[2.6,16.9,20.1,0,.18],[4.94,19.2,20.7,0,.06]],fins:[{x:2.2,y:.12,cant:0,st:[[0,12.9,19.2,.28],[.5,14.8,19.2,.2],[3.2,17.85,19.65,.06]]}],canopy:[[3.5,.12,.03,.02],[4.3,.25,.36,.34],[5.1,.37,.43,.54],[6,.5,.41,.5],[7.1,.7,.26,.28],[8.1,.9,.04,.02]],bows:[4.6],noz:[{x:1.27,y:-.14,s0:18.2,s1:19.55,r0:.61,r1:.5}],pitot:.7,stores:[[0,0,"tip"],[5.9,14.7,"aam"],[4.8,14,"bvr"],[3.6,13.3,"bvr"]]},cyclone:{L:15.96,radome:1.9,irst:1,body:[[0,.05,.02,.02,.02],[1,.06,.25,.23,.25],[2.2,.08,.42,.4,.44],[3.4,.1,.5,.5,.54],[5,.12,.58,.68,.48,2,3],[7,.12,.76,.74,.62,1.9,3.4],[9.5,.1,.92,.7,.68,2.2,3.6],[12,.06,.92,.61,.62,2.6,3.2],[14,.02,.88,.5,.5,3,3],[14.9,0,.84,.46,.46,3.2,3.2]],nac:[{x:0,open:1,rake:.4,smile:.2,duct2:1,sec:[[4.85,0,-.76,.94,.24,.3,8,5],[6,0,-.74,.97,.32,.34,7,5],[8,0,-.62,.95,.4,.42,6,5],[10.8,0,-.4,.84,.4,.42,4,4]]}],can:[[.38,2.95,4.6,.02,.13],[2,4.65,5.2,-.26,.04]],wing:[[.65,5.9,14.05,-.14,.38],[1.05,6.95,13.98,-.15,.32],[5.1,12.3,13.52,-.2,.07]],pods:[{x:5.25,y:-.2,r:.14,s0:10.6,s1:14.3}],fins:[{x:0,y:.6,cant:0,st:[[0,8.4,14.45,.34],[.55,9.8,14.45,.24],[2.95,13.05,14.65,.07]]}],canopy:[[2.25,.4,.03,.02],[2.9,.44,.34,.34],[3.7,.49,.42,.55],[4.6,.58,.4,.48],[5.6,.72,.24,.22],[6.4,.82,.04,.02]],bows:[3.15],noz:[{x:.47,y:0,s0:14.7,s1:15.9,r0:.45,r1:.36}],pitot:.3,stores:[[4.3,12.6,"aam"],[3.3,12,"bvr"],[2.2,11.3,"tank"]]},squall:{L:15.27,radome:1.5,probe:1,irst:1,body:[[0,-.1,.02,.02,.02],[.9,-.06,.24,.22,.23],[2,.02,.42,.38,.42],[3.2,.08,.52,.48,.54],[4.8,.1,.62,.66,.56,1.9,2.6],[6.5,.1,.78,.72,.6,1.8,3],[8.5,.08,.94,.68,.66,2,3],[11,.05,.94,.6,.62,2.4,3],[13.2,.02,.88,.5,.5,3,3],[14.2,0,.82,.46,.46,3.2,3.2]],nac:[{x:.78,open:1,rake:-.12,sec:[[5,0,-.42,.37,.38,.38,2.8,2.4],[6.2,.05,-.4,.43,.42,.42,2.8,2.4],[8,.02,-.34,.43,.42,.42,2.6,2.6],[10.8,-.16,-.2,.38,.36,.36]]}],can:[[.65,4.75,7,.42,.2],[1.05,5.1,7.15,.45,.17],[2.65,6.95,7.6,.53,.05]],wing:[[.65,6,13.25,.03,.4],[1.1,7.2,13.15,.02,.33],[5.2,11.95,12.85,-.06,.06]],fins:[{x:0,y:.52,cant:0,st:[[0,8.3,13.75,.3],[.5,9.8,13.75,.2],[2.8,12.65,14.15,.06]]}],canopy:[[2.15,.34,.03,.02],[2.9,.42,.34,.34],[3.7,.49,.4,.53],[4.6,.6,.36,.44],[5.6,.73,.2,.18],[6.3,.81,.04,.02]],bows:[3.2],noz:[{x:.45,y:0,s0:14,s1:15.2,r0:.44,r1:.35}],stores:[[0,0,"tip"],[3.6,11.7,"bvr"],[2.3,10.9,"tank"]]},bolt:{L:15.7,radome:1.6,gold:1,stealth:1,body:[[0,-.05,.02,.02,.02],[.9,-.03,.36,.26,.28,1.5,1.5],[2,.02,.62,.46,.5,1.5,1.6],[3.2,.06,.8,.64,.66,1.55,1.9],[4.8,.08,1.05,.82,.78,1.7,3.4],[6.5,.08,1.42,.86,.86,1.8,5],[8.5,.06,1.55,.82,.9,2,6],[10.5,.04,1.45,.74,.82,2.2,5],[12.5,.02,1.15,.65,.66,2.4,3],[14,0,.72,.6,.6,2.2,2.2]],nac:[{x:1.08,open:1,rake:.4,lean:.12,sec:[[4.5,0,.02,.37,.46,.56,4.4,4.4],[5.6,.16,0,.5,.52,.66,5,5],[7.5,.18,0,.52,.5,.68,5,5],[9.8,.02,0,.44,.44,.56,5,5]]}],wing:[[1.1,5.7,13.1,.13,.56],[1.7,6.75,12.6,.13,.46],[4.9,9.05,11.45,.03,.13],[5.35,9.95,11.3,.02,.06]],stab:[[1,11.8,14.7,.03,.2],[1.6,12.2,15.15,.02,.17],[3.15,13.4,15.05,0,.07],[3.45,14.05,14.85,0,.04]],fins:[{x:1.22,y:.42,cant:22,st:[[0,9.6,13.35,.28],[.3,10.1,13.3,.22],[2.4,12,13.6,.07]]}],canopy:[[2.1,.34,.04,.02],[2.9,.43,.42,.38],[3.7,.53,.5,.58],[4.5,.66,.42,.42],[5.4,.8,.18,.14],[6,.88,.04,.02]],bows:[3.05],noz:[{x:0,y:0,s0:13.8,s1:15.3,r0:.64,r1:.5,kind:"serr"}],stores:[]},gambit:{L:17.5,radome:1.8,stealth:1,irst:1,body:[[0,-.05,.02,.02,.02],[1,-.02,.36,.25,.26,1.5,1.5],[2.4,.04,.64,.46,.44,1.5,1.5],[4,.08,.84,.64,.46,1.5,1.8],[6,.1,1.1,.8,.6,1.7,3],[8.5,.1,1.4,.78,.74,1.8,4],[11,.08,1.4,.67,.72,2,4],[13.5,.05,1.1,.57,.6,2.4,3],[15.6,.02,.68,.54,.54]],nac:[{x:0,open:1,rake:.7,smile:-.5,sec:[[4.6,0,-.52,.98,.3,.44,5,2.2],[6,0,-.52,1.04,.38,.5,5,2.6],[8.5,0,-.42,1.04,.42,.5,5,3.4],[11.2,0,-.28,.84,.4,.45,4,3.4]]}],wing:[[1,5.9,15.2,.11,.52],[1.65,7.3,14.9,.11,.42],[5.5,12.1,14,.02,.12],[5.95,13,13.85,0,.05]],fins:[{x:1,y:.3,cant:42,st:[[0,12,16.3,.28],[.4,12.9,16.35,.22],[3.2,15.75,17.25,.07]]}],canopy:[[2.6,.36,.04,.02],[3.4,.44,.4,.36],[4.3,.53,.46,.54],[5.2,.65,.4,.42],[6.3,.8,.18,.16],[7,.88,.04,.02]],bows:[3.7],noz:[{x:0,y:0,s0:15.4,s1:17,r0:.6,r1:.48,kind:"serr"}],pitot:.4,stores:[]},wraith:{L:18.92,radome:2,gold:1,stealth:1,body:[[0,-.1,.02,.02,.02],[1,-.08,.34,.24,.26,1.45,1.45],[2.4,-.02,.6,.44,.44,1.4,1.45],[4,.04,.8,.62,.6,1.45,1.6],[5.8,.06,1,.78,.66,1.55,2.6],[8,.06,1.5,.8,.72,1.7,4],[10.5,.05,1.8,.7,.74,1.9,6],[13,.04,1.75,.58,.66,2.3,6],[15.5,.02,1.5,.46,.46,3,5],[17.2,0,1.24,.34,.34,4,5]],nac:[{x:1.26,open:1,rake:.8,lean:.16,sec:[[5.85,0,-.02,.42,.42,.55,7,7],[7.2,.12,0,.55,.48,.62,6,6],[9,.16,.02,.6,.5,.62,5,6],[11.4,.04,.05,.5,.45,.55,5,6]]}],wing:[[1.1,6.2,16.3,.11,.58],[1.85,7.65,15.75,.11,.46],[6.3,11.65,14.3,.01,.12],[6.78,12.75,14.1,0,.05]],stab:[[1.4,14.5,17.6,0,.2],[2.4,15.4,18.5,0,.16],[4.1,16.95,18.4,0,.07],[4.42,17.55,18.15,0,.04]],fins:[{x:1.62,y:.36,cant:28,st:[[0,11.5,16.5,.34],[.3,12,16.35,.28],[2.95,13.35,15.2,.08]]}],canopy:[[2.8,.36,.04,.02],[3.7,.43,.42,.38],[4.7,.52,.51,.6],[5.7,.63,.45,.48],[6.9,.78,.22,.18],[7.8,.86,.04,.02]],bows:[],noz:[{x:.62,y:0,s0:16.8,s1:18.15,r0:.54,r1:.5,h0:.36,h1:.2,kind:"2d"}],stores:[]},spectre:{L:20.1,radome:2.1,irst:1,stealth:1,body:[[0,-.22,.02,.02,.02],[1.1,-.17,.34,.25,.26,1.6,1.6],[2.6,-.06,.6,.46,.46,1.6,1.7],[4.2,.02,.76,.64,.6,1.65,1.8],[6,.08,.88,.78,.56,1.7,2.2],[8,.1,1.05,.78,.42,1.8,3],[10.5,.1,1.3,.6,.34,1.9,4],[13.5,.08,1.25,.46,.32,2.2,4],[16.5,.05,.9,.34,.3,3,4],[18.6,.02,.45,.22,.2],[20.1,0,.08,.07,.07]],nac:[{x:1.74,open:1,rake:.85,lean:.1,sec:[[7.2,0,-.5,.52,.42,.5,6,6],[9,0,-.46,.6,.5,.56,6,6],[12,0,-.34,.66,.56,.58,4,4],[15,-.01,-.2,.64,.56,.56,2.6,2.6],[17.4,-.03,-.1,.58,.56,.56]]}],wing:[[.7,5.6,18,.09,.46],[1.5,6.8,18,.09,.44],[2.4,8.2,17.7,.08,.42],[2.95,9.15,16.9,.07,.32],[6.9,13.7,15.4,0,.09],[7.05,14.1,15.3,0,.05]],stab:[[2.25,15.4,18.3,0,.18],[3,16.1,18.8,0,.15],[5.3,18.3,19.5,0,.05]],fins:[{x:2.45,y:.2,cant:26,st:[[0,13.4,17.4,.24],[.4,14.2,17.35,.18],[2.35,15.95,17.5,.06]]}],canopy:[[2.9,.34,.03,.02],[3.7,.41,.38,.34],[4.6,.5,.44,.54],[5.5,.6,.41,.46],[6.7,.78,.22,.2],[7.6,.87,.04,.02]],bows:[3.95,5.3],noz:[{x:1.71,y:-.1,s0:17.2,s1:18.65,r0:.58,r1:.47,kind:"serr"}],pitot:.4,stores:[]},widow:{L:20.6,radome:2.2,gold:1,stealth:1,body:[[0,0,.02,.02,.02],[1.2,0,.34,.24,.24,1.4,1.4],[3,.04,.62,.46,.42,1.4,1.4],[5,.08,.78,.64,.52,1.45,1.5],[7,.1,.9,.76,.5,1.5,1.8],[9,.1,1.05,.74,.42,1.6,3],[12,.08,1.1,.5,.36,1.8,4],[15,.05,1.1,.32,.3,2,4],[18,0,1,.18,.18,3,4],[19.8,0,.7,.04,.04,4,4]],nac:[{x:1.62,open:1,rake:.6,lean:.12,sec:[[8.3,0,-.28,.62,.3,.46,6,6],[10,0,-.18,.67,.5,.5,4,5],[13,0,-.04,.68,.64,.42,2.2,4],[15.6,0,.02,.64,.56,.3,2,4],[17.6,0,.02,.58,.32,.22,2.2,4],[19.4,0,0,.5,.05,.12,3,4]]}],wing:[[.7,6.3,19.2,.05,.56],[1.5,7.9,18.7,.05,.5],[2.4,9.1,17.75,.05,.42],[6.3,12.4,14.4,0,.11],[6.65,13.25,14,0,.05]],fins:[{x:1.75,y:.1,cant:50,st:[[0,14.8,19.5,.36],[.5,15.7,19.8,.28],[3.7,18.55,20.35,.08],[3.95,19.1,20.15,.05]]}],canopy:[[3.2,.36,.04,.02],[4.1,.43,.4,.38],[5.1,.52,.47,.6],[6.2,.64,.4,.44],[7.5,.8,.18,.14],[8.4,.86,.04,.02]],bows:[4.25],noz:[{x:1.62,y:.12,s0:17,s1:18.4,r0:.5,r1:.52,h0:.24,h1:.12,kind:"2d"}],stores:[]},seraph:{L:20.4,radome:2.2,gold:1,stealth:1,body:[[0,-.08,.02,.02,.02],[1.1,-.05,.36,.25,.27,1.45,1.45],[2.6,0,.62,.46,.46,1.45,1.5],[4.4,.05,.82,.62,.62,1.5,1.8],[6.4,.06,1.05,.76,.7,1.6,3],[8.5,.06,1.55,.76,.76,1.8,5],[11,.05,1.62,.67,.78,2.1,6],[14,.04,1.55,.58,.7,2.4,5],[17,.02,1.36,.5,.52,3,4],[18.8,0,1.2,.44,.44,3.4,3.4]],nac:[{x:1.26,open:1,rake:.55,lean:.14,sec:[[6.2,0,-.04,.42,.46,.56,5,5],[7.6,.14,0,.55,.5,.64,6,6],[9.5,.16,.02,.6,.5,.65,6,6],[12,.02,.04,.5,.46,.6,5,5]]}],can:[[1.2,6.9,9.7,.28,.22],[1.7,7.35,9.9,.33,.18],[3.9,9.65,10.45,.64,.05]],wing:[[1.1,8.6,18.2,.12,.46],[2,10.2,18,.12,.38],[6.1,15,17,.02,.11],[6.5,15.9,16.85,0,.05]],fins:[{x:1.6,y:.32,cant:25,st:[[0,15.2,18.7,.26],[.3,15.7,18.75,.2],[2.15,17.5,19.05,.06]]}],vent:[{x:1.42,y:-.5,cant:22,st:[[0,15.6,18.1,.08],[.85,16.7,18,.04]]}],canopy:[[2.9,.36,.04,.02],[3.8,.43,.42,.38],[4.8,.53,.5,.58],[5.9,.65,.42,.46],[7.1,.8,.2,.17],[8,.87,.04,.02]],bows:[4],noz:[{x:.66,y:0,s0:18.5,s1:19.9,r0:.58,r1:.47,kind:"serr"}],stores:[]},phantasm:{L:18.6,radome:1.9,gold:1,stealth:1,body:[[0,0,.06,.02,.02],[1,.02,.55,.22,.2,1.4,1.4],[2.6,.05,.9,.44,.36,1.4,1.5],[4.4,.08,1.08,.64,.5,1.45,1.7],[6.5,.1,1.35,.8,.58,1.5,3],[9,.1,1.8,.78,.6,1.6,5],[12,.08,1.95,.62,.52,1.8,6],[15,.04,1.75,.42,.4,2.2,6],[17.3,0,1.3,.22,.22,3,5]],nac:[{x:1.15,open:1,rake:.6,lean:.2,sec:[[6.4,0,-.26,.55,.26,.36,6,5],[8,.08,-.24,.62,.32,.42,6,5],[11,0,-.16,.6,.3,.4,5,5]]}],can:[[1,5.2,7.6,.16,.2],[3,7.45,8.3,.44,.05]],wing:[[1.3,7,17.4,.09,.56],[2.4,8.8,16.5,.12,.42],[6.2,13.3,15.7,.42,.13],[6.7,14.4,15.45,.48,.05]],canopy:[[2.4,.36,.04,.02],[3.2,.43,.42,.36],[4.1,.54,.5,.56],[5.1,.67,.42,.42],[6.2,.82,.18,.14],[7,.89,.04,.02]],bows:[],noz:[{x:.62,y:.02,s0:16.9,s1:18.3,r0:.58,r1:.55,h0:.24,h1:.12,kind:"2d"}],stores:[]},bomber:{L:36,radome:1.6,big:1,body:[[0,-.35,.05,.05,.05],[.7,-.25,.75,.78,.8],[2,0,1.12,1.3,1.35,2.2,2.6],[4,.05,1.18,1.6,1.42,2.6,3],[12,.05,1.18,1.62,1.42,2.6,3],[25,.05,1.18,1.58,1.42,2.6,3],[30,.35,.82,1.2,.95,2.4,2.6],[34,.62,.42,.66,.42],[36,.75,.16,.26,.22]],nac:[7.35,8.65,13.4,14.7].map(s=>{let e=9.6+s*.7-3.1,t=.05-s*.02;return{x:s,open:1,fan:1,sec:[[e,0,t,.52,.52,.52],[e+.8,0,t,.6,.6,.6],[e+2.6,0,t,.52,.52,.52],[e+4.2,0,t,.34,.34,.34]]}}),link:[8,14.05].map(s=>({x0:s-.12,x1:s+.12,y0:.35,y1:.95,le:9.6+s*.7-2.3,te:9.6+s*.7+2.6,t:.5,up:1})),wing:[[.6,9.5,16.4,1.15,1.2],[6,13.8,19,1,.85],[20.2,23.8,26.1,.55,.3],[20.9,24.5,26.2,.52,.18]],pods:[{x:18,y:-.1,r:.42,s0:20.4,s1:26}],stab:[[.3,29.2,33.6,.5,.5],[5.9,32.7,34.8,.5,.14]],fins:[{x:0,y:1.2,cant:0,st:[[0,26.5,34.4,.6],[.7,28.9,34.4,.46],[5.2,32,34.5,.16]]}],canopy:[[1.2,.72,.5,.06],[1.8,.95,.82,.4],[2.5,1.18,.86,.42],[3.3,1.52,.55,.12]],bows:[1.7,2.1,2.6],noz:[],stores:[]},transport:{L:46,radome:1.4,big:1,windows:1,body:[[0,-.55,.05,.05,.05],[.8,-.45,1.05,1,.95],[2.4,-.2,1.88,2.2,1.75],[4.6,0,2.1,3.25,2,1.8,2],[8,0,2.12,3.5,2.05,1.75,2],[12.5,0,2.12,3.2,2.05,1.8,2],[16.5,0,2.12,2.35,2.05],[30,0,2.12,2.25,2.05],[36,.35,1.7,1.9,1.45],[42.5,.95,.8,1.05,.7],[46,1.3,.16,.26,.2]],nac:[[7.7,15.8,-1.75],[13.6,20.6,-.85]].map(([s,e,t])=>({x:s,open:1,fan:1,sec:[[e,0,t,.82,.82,.82],[e+.8,0,t,.95,.95,.95],[e+2.2,0,t,.86,.86,.86],[e+4.2,0,t,.45,.45,.45]]})),link:[[7.7,17.2,-1.1,-.55],[13.6,22,-.2,.35]].map(([s,e,t,n])=>({x0:s-.1,x1:s+.1,y0:t,y1:n,le:e,te:e+4.4,t:.4,up:1})),wing:[[1.2,12.9,24.6,-1.15,1.7],[6.8,17.2,24.7,-.65,1],[20,28.4,31,.75,.35],[20.9,29.6,31.3,1.7,.12]],stab:[[.4,37.8,43.2,1.05,.6],[7.2,42.6,45,1.45,.16]],fins:[{x:0,y:1.7,cant:0,st:[[0,34.5,43.8,.7],[.8,36.6,43.9,.55],[6.8,41.9,45,.2]]}],canopy:[[2.7,1.95,.6,.05],[3.2,2.25,.95,.34],[3.8,2.6,1,.32],[4.5,3,.6,.08]],bows:[3.1,3.6],noz:[],stores:[]}};function ga(s){let e=ma[s],t=(e.swing||{}).st||e.wing,n=t[t.length-1];return{L:e.L,R:Math.max(...e.body.map(i=>i[4])),wide:1,engines:Math.max(1,e.noz.length*(e.noz[0]&&e.noz[0].x?2:1)),wing:{span:n[0]-.5},tip:[n[0],n[3],n[2]-.2]}}var Df="SKY TALON",xa={1:1,2:3,3:6,4:10,5:14},Es=20;function wr(s){let e=0;for(let t=1;t<s;t++)e+=Math.round(500*Math.pow(t,1.45));return e}function Nf(s){let e=1;for(;e<Es&&s>=wr(e+1);)e++;return e}var It=(s,e,t,n,i,r)=>({name:s,rof:e,dmg:t,spread:n,heat:i,ammo:r}),Wn=[{id:"sparrow",name:"F-5 Tigercat",tier:1,role:"Light Fighter",price:0,desc:"A forgiving trainer turned frontline fighter. Light, cheap and honest.",stats:{maxSpeed:250,accel:16,turn:46,roll:150,hp:100},gun:It("20mm Single",22,7,.006,.022,420),hard:[2,2],flares:8},{id:"kite",name:"M-III Mirador",tier:1,role:"Light Interceptor",price:9e3,desc:"Classic tailless delta dart. Fast in a straight line, bleeds speed in turns.",stats:{maxSpeed:285,accel:18,turn:39,roll:135,hp:90},gun:It("23mm Twin",28,6,.008,.02,380),hard:[2,2],flares:6},{id:"kestrel",name:"F-16 Falconet",tier:2,role:"Multirole",price:28e3,desc:"Nimble single-engine multirole. A dogfighter that also hauls ordnance.",stats:{maxSpeed:300,accel:20,turn:52,roll:170,hp:120},gun:It("20mm Rotary",50,5,.007,.014,510),hard:[4,2],flares:10},{id:"javelin",name:"MiG-21 Fishhook",tier:2,role:"Interceptor",price:32e3,desc:"Needle-nosed speed machine built to run down bombers.",stats:{maxSpeed:350,accel:24,turn:40,roll:140,hp:115},gun:It("30mm Single",16,13,.006,.035,220),hard:[4,2],flares:8},{id:"bulldog",name:"A-10 Razorback",tier:2,role:"Attacker",price:3e4,desc:"Slow, armored and angry. Carries a huge gun and twice the ordnance.",stats:{maxSpeed:215,accel:13,turn:44,roll:110,hp:220},gun:It("30mm Heavy Rotary",40,11,.012,.016,900),hard:[2,6],flares:14,attacker:!0},{id:"tempest",name:"F-14 Tomkat",tier:3,role:"Heavy Fighter",price:85e3,desc:"Big twin-engine fleet defender. Long legs, long-range missiles.",stats:{maxSpeed:345,accel:23,turn:50,roll:150,hp:160},gun:It("20mm Rotary",55,5.5,.007,.013,640),hard:[6,2],flares:12},{id:"fulmar",name:"MiG-29 Pivot",tier:3,role:"Air Superiority",price:9e4,desc:"Agile twin-engine frontline fighter with a vicious 30mm cannon.",stats:{maxSpeed:330,accel:24,turn:58,roll:180,hp:140},gun:It("30mm Single",25,12,.006,.026,300),hard:[4,2],flares:12},{id:"rapier",name:"JAS-39 Gryphon",tier:3,role:"Delta Dogfighter",price:95e3,desc:"Canard delta with a razor-sharp instantaneous turn.",stats:{maxSpeed:320,accel:22,turn:62,roll:200,hp:125},gun:It("27mm Revolver",28,10,.005,.024,320),hard:[4,2],flares:10},{id:"stormbird",name:"F/A-18 Wasp",tier:4,role:"Strike Fighter",price:21e4,desc:"Carrier-bred all-rounder. Excellent at slow speed, carries everything.",stats:{maxSpeed:340,accel:25,turn:60,roll:190,hp:165},gun:It("20mm Rotary",60,5.5,.006,.012,720),hard:[6,4],flares:16},{id:"cobra",name:"Su-35 Outflanker",tier:4,role:"Supermaneuverable",price:24e4,desc:"Thrust-vectoring brawler. Nothing its size turns tighter.",stats:{maxSpeed:350,accel:26,turn:68,roll:185,hp:170},gun:It("30mm Single",27,12.5,.005,.024,340),hard:[6,2],flares:14},{id:"cyclone",name:"EF-2000 Cyclone",tier:4,role:"Canard Delta",price:25e4,desc:"Twin-engine canard delta. Blistering climb and supersonic agility.",stats:{maxSpeed:365,accel:28,turn:64,roll:210,hp:150},gun:It("27mm Revolver",30,10.5,.005,.022,380),hard:[6,2],flares:14},{id:"wraith",name:"F-22 Talon",tier:5,role:"Stealth Fighter",price:52e4,desc:"Low-observable hunter. Enemies need far longer to lock it.",stats:{maxSpeed:380,accel:30,turn:66,roll:200,hp:180},stealth:1.8,gun:It("20mm Rotary",62,6,.005,.012,480),hard:[6,2],flares:16},{id:"spectre",name:"Su-57 Outlaw",tier:5,role:"Stealth Brawler",price:56e4,desc:"Huge, fast and absurdly agile. A knife-fighter in stealth clothing.",stats:{maxSpeed:375,accel:31,turn:72,roll:210,hp:185},stealth:1.4,gun:It("30mm Single",30,13,.005,.022,300),hard:[6,4],flares:16},{id:"seraph",name:"J-20 Wyvern",tier:5,role:"Stealth Interceptor",price:75e4,desc:"Long-range stealth canard delta. The best there is.",stats:{maxSpeed:400,accel:33,turn:70,roll:220,hp:200},stealth:1.6,gun:It("25mm Gatling",65,7,.004,.011,600),hard:[6,4],flares:18},{id:"spook",name:"F-4 Spook",tier:2,role:"Heavy Fighter",price:34e3,desc:"Big, loud twin-engine brute. Not agile, but fast, tough and heavily armed.",stats:{maxSpeed:330,accel:22,turn:42,roll:130,hp:150},gun:It("20mm Rotary",50,5,.008,.014,640),hard:[4,4],flares:10},{id:"aquila",name:"F-15 Aquila",tier:3,role:"Air Superiority",price:98e3,desc:"Huge wing, huge thrust. Climbs like a rocket and carries a full missile load.",stats:{maxSpeed:355,accel:26,turn:55,roll:165,hp:155},gun:It("20mm Rotary",55,5.5,.006,.013,940),hard:[6,2],flares:12},{id:"oasis",name:"M-2000 Oasis",tier:3,role:"Delta Interceptor",price:88e3,desc:"Refined tailless delta. Superb instantaneous turn, quick off the mark.",stats:{maxSpeed:340,accel:24,turn:60,roll:195,hp:120},gun:It("30mm Twin",30,10,.006,.024,250),hard:[4,2],flares:10},{id:"squall",name:"Raf-M Squall",tier:4,role:"Omnirole",price:23e4,desc:"Twin-engine canard delta that does everything well and carries a lot.",stats:{maxSpeed:350,accel:26,turn:65,roll:205,hp:155},gun:It("30mm Revolver",40,9,.005,.02,125),hard:[6,4],flares:14},{id:"bolt",name:"F-35 Thunderclap",tier:4,role:"Stealth Multirole",price:26e4,desc:"Single-engine stealth strike fighter. Hard to lock, superb sensors.",stats:{maxSpeed:335,accel:25,turn:58,roll:180,hp:175},stealth:1.5,gun:It("25mm Gatling",55,6.5,.005,.014,180),hard:[4,4],flares:16},{id:"gambit",name:"Su-75 Gambit",tier:4,role:"Light Stealth",price:245e3,desc:"Single-engine stealth fighter with a V-tail. Light, quick and sneaky.",stats:{maxSpeed:355,accel:27,turn:63,roll:200,hp:150},stealth:1.4,gun:It("30mm Single",27,12.5,.005,.024,150),hard:[6,2],flares:14},{id:"widow",name:"YF-23 Grey Widow",tier:5,role:"Stealth Prototype",price:64e4,desc:"The prototype that lost the contest but not the argument. Fastest stealth jet in the hangar.",stats:{maxSpeed:405,accel:32,turn:64,roll:195,hp:180},stealth:1.9,gun:It("20mm Rotary",62,6,.005,.012,500),hard:[6,2],flares:16},{id:"phantasm",name:"F-47 Phantasm",tier:5,role:"Sixth Generation",price:9e5,desc:"Tailless sixth-generation air-dominance fighter. Nearly invisible and unmatched.",stats:{maxSpeed:410,accel:34,turn:71,roll:225,hp:210},stealth:2.1,gun:It("25mm Gatling",66,7,.004,.011,600),hard:[6,4],flares:18}];for(let s of Wn)s.shape=ga(s.id);Wn.sort((s,e)=>s.tier-e.tier);var jt=Object.fromEntries(Wn.map(s=>[s.id,s])),Uf=[{id:"engine",name:"Engine",desc:"+4% top speed & acceleration per level"},{id:"airframe",name:"Airframe",desc:"+4% turn & roll rate per level"},{id:"armor",name:"Armor",desc:"+8% hit points per level"},{id:"avionics",name:"Avionics",desc:"Faster locks, longer lock range"},{id:"gun",name:"Gun",desc:"+6% gun damage, slower overheat"}],va=5;function Vo(s,e){return Math.round(1200*s.tier*s.tier*(e+1)*.9)}function Go(s,e={}){let t=e.engine||0,n=e.airframe||0,i=e.armor||0,r=e.avionics||0,a=e.gun||0,o=s.stats;return{maxSpeed:o.maxSpeed*(1+.04*t),accel:o.accel*(1+.04*t),turn:o.turn*(1+.04*n)*Math.PI/180,roll:o.roll*(1+.04*n)*Math.PI/180,hp:Math.round(o.hp*1.6*(1+.08*i)),corner:o.maxSpeed*.5,stall:Math.max(45,o.maxSpeed*.2),lockTime:1-.07*r,lockRange:1+.05*r,gunDmg:1+.06*a,gunHeat:1-.07*a,stealth:s.stealth||1}}function Ff(s,e){let t=Go(s,e);return{Speed:Math.min(1,(t.maxSpeed-180)/260),Agility:Math.min(1,(t.turn*180/Math.PI-30)/58),Firepower:Math.min(1,s.gun.rof*s.gun.dmg*t.gunDmg/520*.6+(s.hard[0]+s.hard[1])/10*.4),Armor:Math.min(1,t.hp/480)}}var Sr=Math.PI/180,xn={ir1:{id:"ir1",name:"AAM-9 Viper",kind:"ir",short:"IR",desc:"Short-range heat-seeker. Easily fooled by flares.",range:3200,lockTime:1.3,cone:22*Sr,turn:1.5,speed:780,burn:4,dmg:75,flareRes:.35,price:0,level:1,per:1},ir2:{id:"ir2",name:"AAM-12 Adder",kind:"ir",short:"IR+",desc:"Improved seeker and motor. Harder to shake.",range:4200,lockTime:1.1,cone:28*Sr,turn:1.9,speed:860,burn:5,dmg:85,flareRes:.55,price:18e3,level:4,per:1},ir3:{id:"ir3",name:"AAM-X Talon",kind:"ir",short:"IR-X",desc:"High off-boresight dogfight missile. Lock almost anything in view.",range:4800,lockTime:.8,cone:48*Sr,turn:2.6,speed:900,burn:5,dmg:90,flareRes:.7,price:7e4,level:9,per:1},rd1:{id:"rd1",name:"RAM-7 Lance",kind:"radar",short:"RDR",desc:"Medium-range radar missile. Long reach, wide turns.",range:7e3,lockTime:2.4,cone:16*Sr,turn:1.1,speed:950,burn:7,dmg:95,flareRes:.7,price:12e3,level:3,per:1},rd2:{id:"rd2",name:"RAM-120 Halberd",kind:"radar",short:"RDR+",desc:"Active radar missile. Longest reach in the armory.",range:1e4,lockTime:1.8,cone:20*Sr,turn:1.5,speed:1050,burn:9,dmg:105,flareRes:.82,price:55e3,level:8,per:1},rk:{id:"rk",name:"RP-70 Rocket Pod",kind:"rocket",short:"RKT",desc:"Unguided rockets. Six per pylon, ripple-fired.",speed:700,dmg:60,blast:22,price:0,level:1,per:6},bomb:{id:"bomb",name:"GB-82 Bomb",kind:"bomb",short:"BOMB",desc:"Free-fall bomb with a wide blast. Watch the impact marker.",dmg:380,blast:70,price:8e3,level:2,per:1},agm:{id:"agm",name:"AGM-65 Mauler",kind:"agm",short:"AGM",desc:"Guided air-to-ground missile. Lock a ground target and fire.",range:6e3,lockTime:1.2,cone:25*Sr,turn:1.6,speed:620,burn:8,dmg:420,blast:30,flareRes:1,price:26e3,level:5,per:1}},Of=["ir1","ir2","ir3","rd1","rd2"],Bf=["rk","bomb","agm","ir1","ir2","rd1","rd2"],Ah={id:"sam",name:"SAM",kind:"radar",range:6500,turn:1.25,speed:900,burn:7,dmg:80,flareRes:.55},As=[{id:"grey",name:"Service Grey",c:[9279395,7568778,2962752],price:0},{id:"navy",name:"Deep Navy",c:[3097187,2372688,14212582],price:2500},{id:"desert",name:"Desert Tan",c:[12757112,10125912,4864546],price:2500},{id:"forest",name:"Forest Green",c:[5073733,3756602,13218411],price:2500},{id:"arctic",name:"Arctic White",c:[15133680,12043216,3832009],price:4e3},{id:"aggressor",name:"Aggressor Blue",c:[4028868,9418470,1780292],price:6e3},{id:"crimson",name:"Crimson Ace",c:[10693162,3816772,15777856],price:9e3},{id:"night",name:"Night Stalker",c:[2369582,1448221,8029585],price:9e3},{id:"tiger",name:"Tiger Meet",c:[14849322,2301980,2301980],price:14e3},{id:"violet",name:"Violet Storm",c:[5914511,3351642,4841680],price:14e3},{id:"gold",name:"Golden Eagle",c:[13938487,9071898,1842204],price:4e4},{id:"chrome",name:"Bare Metal",c:[13620956,11187389,12729147],price:25e3},{id:"ghost",name:"Ghost Grey (USAF air superiority)",c:[10134445,8358550,6121330],price:5e3},{id:"haveglass",name:"Have Glass (radar-absorbent grey)",c:[5133143,4540749,3027252],price:12e3},{id:"navyhv",name:"Navy High-Vis (gull grey, black tail)",c:[12173250,1382170,14935523],price:8e3},{id:"sea",name:"Southeast Asia (green & tan)",c:[5991230,9402958,3095850],price:6e3},{id:"flanker",name:"Flanker Blue (sky-blue splinter)",c:[8366537,5209510,14674416],price:8e3},{id:"aggdesert",name:"Desert Aggressor (sand & brown)",c:[13216892,9069120,6178352],price:8e3},{id:"eurogrey",name:"Euro Grey (NATO low-vis)",c:[8226188,7107707,10134184],price:5e3},{id:"splinter",name:"Arctic Splinter (aggressor)",c:[15265007,6127523,1976888],price:1e4},{id:"jolly",name:"Black Tail Squadron (grey, black fins, gold)",c:[10397099,1710878,14725690],price:15e3},{id:"blueang",name:"Display Team Blue & Gold",c:[1916810,1916810,15909424],price:3e4},{id:"redarrow",name:"Display Team Red",c:[12852772,12852772,16053492],price:3e4}],Rs=[{id:"white",name:"White",c:16777215,price:0},{id:"red",name:"Red",c:16732224,price:3e3},{id:"blue",name:"Blue",c:5284095,price:3e3},{id:"green",name:"Green",c:6348912,price:3e3},{id:"gold",name:"Gold",c:16762944,price:6e3},{id:"purple",name:"Purple",c:12611839,price:6e3}],Wo=[{id:"none",name:"None",price:0},{id:"star",name:"Star",price:1500},{id:"bolt",name:"Lightning",price:1500},{id:"chevron",name:"Chevrons",price:1500},{id:"talon",name:"Talon",price:5e3},{id:"skull",name:"Jolly Roger",price:8e3}],zf={ALLJETS:{desc:"All aircraft unlocked",apply:s=>{s.cheats.allJets=!0}},ALLMISSIONS:{desc:"All campaign missions and special operations unlocked",apply:s=>{s.cheats.allMissions=!0}},INFINITECASH:{desc:"Infinite credits",apply:s=>{s.cheats.infinite=!0}},ARSENAL:{desc:"All weapons, paints, trails and emblems unlocked",apply:s=>{s.cheats.allGear=!0}},MAXHANGAR:{desc:`Hangar level raised to ${Es}`,apply:s=>{s.xp=Math.max(s.xp,wr(Es))}},IRONHIDE:{desc:"Invulnerability toggled",apply:s=>{s.cheats.god=!s.cheats.god},toggle:"god"},WINCHESTER:{desc:"Unlimited ammunition toggled",apply:s=>{s.cheats.ammo=!s.cheats.ammo},toggle:"ammo"},TALONMASTER:{desc:"Everything unlocked",apply:s=>{Object.assign(s.cheats,{allJets:!0,allMissions:!0,infinite:!0,allGear:!0}),s.xp=Math.max(s.xp,wr(Es))}},BONUS50K:{desc:"+50,000 credits (one time)",once:!0,apply:s=>{s.credits+=5e4}},NOCHEATS:{desc:"All cheats switched off",apply:s=>{s.cheats={}}}},ss=[{id:"rookie",name:"Rookie",skill:.25,mult:.8},{id:"veteran",name:"Veteran",skill:.55,mult:1.2},{id:"ace",name:"Ace",skill:.85,mult:1.8}];function Rh(s){return s=Math.max(1,Math.min(5,s)),Wn.filter(e=>e.tier===s&&!e.attacker).map(e=>e.id)}var Hf="skytalon_save_v1";function Tr(){return{credits:6e3,xp:0,current:"sparrow",jets:{sparrow:ya()},weapons:{ir1:!0,rk:!0},paints:{grey:!0},trails:{white:!0},emblems:{none:!0},campaign:{},special:{},cheats:{},usedCodes:{},stats:{kills:0,ground:0,sorties:0,wins:0,bestWave:0},settings:{controls:"easy",speed:"boost",invertY:!1,mouse:!1,sound:!0,fps:"ontouchstart"in globalThis||globalThis.navigator&&navigator.maxTouchPoints>0?30:60,quality:"ontouchstart"in globalThis||globalThis.navigator&&navigator.maxTouchPoints>0?1:2,touch:"auto",sens:1,difficulty:"normal"}}}function ya(){return{up:{},paint:"grey",trail:"white",emblem:"none",a:"ir1",b:"rk"}}var le={s:Tr(),load(){try{let s=localStorage.getItem(Hf);if(s){let e=JSON.parse(s),t=Tr();this.s=Object.assign(t,e),this.s.settings=Object.assign(Tr().settings,e.settings||{}),this.s.stats=Object.assign(Tr().stats,e.stats||{}),this.s.cheats=e.cheats||{}}}catch{this.s=Tr()}this.s.jets[this.s.current]||(this.s.current=Object.keys(this.s.jets)[0]||"sparrow"),this.s.jets.sparrow||(this.s.jets.sparrow=ya())},store(){try{localStorage.setItem(Hf,JSON.stringify(this.s))}catch{}},reset(){this.s=Tr(),this.store()},get level(){return Nf(this.s.xp)},get credits(){return this.s.cheats.infinite?1/0:this.s.credits},creditsText(){return this.s.cheats.infinite?"\u221E":Math.floor(this.s.credits).toLocaleString("en-US")},canAfford(s){return this.s.cheats.infinite||this.s.credits>=s},spend(s){return this.canAfford(s)?(this.s.cheats.infinite||(this.s.credits-=s),this.store(),!0):!1},earn(s,e){let t=this.level;this.s.credits+=s,this.s.xp+=e;let n=this.level,i=0;for(let r=t+1;r<=n;r++)i+=2e3*r;return this.s.credits+=i,this.store(),{leveled:n>t,level:n,bonus:i}},ownsJet(s){return!!this.s.cheats.allJets||!!this.s.jets[s]},jetState(s){if(!this.s.jets[s])if(this.s.cheats.allJets)this.s.jets[s]=ya();else return ya();return this.s.jets[s]},jetLocked(s){return!this.s.cheats.allJets&&this.level<xa[jt[s].tier]},buyJet(s){let e=jt[s];return this.ownsJet(s)||this.jetLocked(s)||!this.spend(e.price)?!1:(this.s.jets[s]=ya(),this.store(),!0)},selectJet(s){this.ownsJet(s)&&(this.jetState(s),this.s.current=s,this.store())},currentJet(){return jt[this.s.current]||Wn[0]},upgrade(s,e){let t=this.jetState(s),n=t.up[e]||0;return n>=va||!this.spend(Vo(jt[s],n))?!1:(t.up[e]=n+1,this.store(),!0)},_owns(s,e){return!!this.s.cheats.allGear||!!this.s[s][e]},ownsWeapon(s){return this._owns("weapons",s)},ownsPaint(s){return this._owns("paints",s)},ownsTrail(s){return this._owns("trails",s)},ownsEmblem(s){return this._owns("emblems",s)},weaponLocked(s){return!this.s.cheats.allGear&&this.level<xn[s].level},buy(s,e,t){return this._owns(s,e)?!0:this.spend(t)?(this.s[s][e]=!0,this.store(),!0):!1},stars(s){return this.s.campaign[s]||0},setStars(s,e){e>(this.s.campaign[s]||0)&&(this.s.campaign[s]=e),this.store()},redeem(s){let e=String(s||"").trim().toUpperCase().replace(/[\s-]/g,""),t=zf[e];if(!t)return{ok:!1,msg:"Invalid code."};if(t.once&&this.s.usedCodes[e])return{ok:!1,msg:"Code already redeemed."};t.apply(this.s),this.s.usedCodes[e]=!0,this.store();let n=t.desc;return t.toggle&&(n+=this.s.cheats[t.toggle]?" \u2014 ON":" \u2014 OFF"),{ok:!0,msg:n}}};function Gf(s,e=!1){let t=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},a={},o=s[0].morphTargetsRelative,l=new dt,c=0;for(let h=0;h<s.length;++h){let u=s[h],d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[f]===void 0&&(a[f]=[]),a[f].push(u.morphAttributes[f])}if(e){let f;if(t)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(t){let h=0,u=[];for(let d=0;d<s.length;++d){let f=s[d].index;for(let p=0;p<f.count;++p)u.push(f.getX(p)+h);h+=s[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Vf(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let x=0;x<a[h].length;++x)f.push(a[h][x][d]);let p=Vf(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}return l}function Vf(s){let e,t,n,i=-1,r=0;for(let c=0;c<s.length;++c){let h=s[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let a=new e(r),o=new Qe(a,t,n),l=0;for(let c=0;c<s.length;++c){let h=s[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let d=0,f=h.count;d<f;d++)for(let p=0;p<t;p++){let x=h.getComponent(d,p);o.setComponent(d+u,p,x)}}else a.set(h.array,l);l+=h.count*t}return i!==void 0&&(o.gpuType=i),o}function Ch(s,e){if(e===bf)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===pa||e===Uo){let t=s.getIndex();if(t===null){let a=[],o=s.getAttribute("position");if(o!==void 0){for(let l=0;l<o.count;l++)a.push(l);s.setIndex(a),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=t.count-2,i=[];if(e===pa)for(let a=1;a<=n;a++)i.push(t.getX(0)),i.push(t.getX(a)),i.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(i.push(t.getX(a)),i.push(t.getX(a+1)),i.push(t.getX(a+2))):(i.push(t.getX(a+2)),i.push(t.getX(a+1)),i.push(t.getX(a)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}function Wf(s,e=Math.PI/3){let t=Math.cos(e),n=(1+1e-10)*100,i=[new F,new F,new F],r=new F,a=new F,o=new F,l=new F;function c(x){let g=~~(x.x*n),m=~~(x.y*n),_=~~(x.z*n);return`${g},${m},${_}`}let h=s.index?s.toNonIndexed():s,u=h.attributes.position,d={};for(let x=0,g=u.count/3;x<g;x++){let m=3*x,_=i[0].fromBufferAttribute(u,m+0),b=i[1].fromBufferAttribute(u,m+1),y=i[2].fromBufferAttribute(u,m+2);r.subVectors(y,b),a.subVectors(_,b);let I=new F().crossVectors(r,a).normalize();for(let A=0;A<3;A++){let R=i[A],E=c(R);E in d||(d[E]=[]),d[E].push(I)}}let f=new Float32Array(u.count*3),p=new Qe(f,3,!1);for(let x=0,g=u.count/3;x<g;x++){let m=3*x,_=i[0].fromBufferAttribute(u,m+0),b=i[1].fromBufferAttribute(u,m+1),y=i[2].fromBufferAttribute(u,m+2);r.subVectors(y,b),a.subVectors(_,b),o.crossVectors(r,a).normalize();for(let I=0;I<3;I++){let A=i[I],R=c(A),E=d[R];l.set(0,0,0);for(let M=0,v=E.length;M<v;M++){let C=E[M];o.dot(C)>t&&l.add(C)}l.normalize(),p.setXYZ(m+I,l.x,l.y,l.z)}}return h.setAttribute("normal",p),h}var Ht={wing:[0,.4],body:[.4,.66],nac:[.66,.78],fin:[.78,1]},Vt=(s,e,t)=>s+(e-s)*t;function Zv(s,e){let t=s.length,n=[],i=[];for(let r=0;r<t-1;r++)n.push((e[r+1]-e[r])/(s[r+1]-s[r]||1e-6));i.push(n[0]);for(let r=1;r<t-1;r++)i.push(n[r-1]*n[r]<=0?0:2*n[r-1]*n[r]/(n[r-1]+n[r]));return i.push(n[t-2]),r=>{let a=0;for(;a<t-2&&r>s[a+1];)a++;let o=s[a+1]-s[a]||1e-6,l=Math.min(1,Math.max(0,(r-s[a])/o)),c=l*l,h=c*l;return(2*h-3*c+1)*e[a]+(h-2*c+l)*o*i[a]+(-2*h+3*c)*e[a+1]+(h-c)*o*i[a+1]}}function Xo(s){let e=s.map(n=>n[0]),t=[];for(let n=1;n<8;n++)t.push(Zv(e,s.map(i=>i[n])));return n=>t.map(i=>i(n))}var Xf=s=>s.map(e=>[e[0],0,e[1],e[2],e[3],e[4],e[5]||2,e[6]||2]),jv=s=>s.sec.map(e=>[e[0],s.x+e[1],e[2],e[3],e[4],e[5],e[6]||2,e[7]||2]),$f=(s,e)=>Math.sign(s)*Math.pow(Math.abs(s),e);function ii(s,e){let t=Math.sin(e),n=Math.cos(e),i=n>=0,r=i?s[5]:s[6];return[s[0]+s[2]*$f(t,2/r),s[1]+(i?s[3]:s[4])*$f(n,2/r)]}function Er(s,e){let t=0;for(;t<s.length-2&&e>s[t+1][0];)t++;let n=s[t],i=s[t+1],r=Math.min(1,Math.max(0,(e-n[0])/(i[0]-n[0]||1e-6)));return n.map((a,o)=>Vt(a,i[o],r))}var qf=s=>5*(.2969*Math.sqrt(s)-.126*s-.3516*s*s+.2843*s*s*s-.1036*s*s*s*s),$o=class{constructor(e){this.L=e,this.g={}}add(e,t,n,i,r){let a=0;for(let f=0;f<n.length;f+=3){let p=n[f]*3,x=n[f+1]*3,g=n[f+2]*3;a+=t[p]*(t[x+1]*t[g+2]-t[x+2]*t[g+1])+t[p+1]*(t[x+2]*t[g]-t[x]*t[g+2])+t[p+2]*(t[x]*t[g+1]-t[x+1]*t[g])}let o=n.length,l=new Float32Array(o*3),c=new Float32Array(o*2),h=new Float32Array(o*3).fill(1),u=this.L/2;for(let f=0;f<o;f++){let p=n[a<0?f-f%3+[0,2,1][f%3]:f];l[f*3]=t[p*3],l[f*3+1]=t[p*3+1],l[f*3+2]=t[p*3+2]-u,i&&(c[f*2]=i[p*2],c[f*2+1]=1-i[p*2+1]),r&&(h[f*3]=r[p*3],h[f*3+1]=r[p*3+1],h[f*3+2]=r[p*3+2])}let d=new dt;d.setAttribute("position",new Qe(l,3)),d.setAttribute("uv",new Qe(c,2)),d.setAttribute("color",new Qe(h,3)),(this.g[e]=this.g[e]||[]).push(d)}grid(e,t,n,i,r,a){let o=[],l=[],c=[],h=[];for(let u=0;u<=t;u++)for(let d=0;d<=n;d++){let f=i(u,d);o.push(f[0],f[1],f[2]),r&&l.push(...r(u,d)),a&&c.push(...a(u,d))}for(let u=0;u<t;u++)for(let d=0;d<n;d++){let f=u*(n+1)+d,p=f+1,x=f+n+1,g=x+1;h.push(f,x,p,p,x,g)}this.add(e,o,h,r&&l,a&&c)}loft(e,t,n){let i=Xo(t),r=[],a=t[0][0],o=t[t.length-1][0];for(let f=0;f<=n.rings;f++)r.push(a+(o-a)*(f/n.rings));for(let f of t)r.some(p=>Math.abs(p-f[0])<.04)||r.push(f[0]);r.sort((f,p)=>f-p);let l=r.map(i),c=n.mirror?-1:1,h=n.seg,u=n.u0===void 0?a:n.u0,d=n.u1===void 0?o:n.u1;this.grid(e,r.length-1,h,(f,p)=>{let x=p/h*Math.PI*2,g=ii(l[f],x);return[c*g[0],g[1],r[f]+(n.shift?n.shift(x,l[f],r[f]):0)]},n.reg&&((f,p)=>{let x=p/h,g=x<=.5?x*2:2-x*2;return[(r[f]-u)/(d-u),Vt(n.reg[0],n.reg[1],.01+g*.98)]}),n.col&&(f=>n.col(r[f])))}cap(e,t,n,i,r=1,a){let o=[r*t[0],t[1],n],l=[],c=[.5,.5];for(let h=0;h<i;h++){let u=h/i*Math.PI*2,d=ii(t,u);o.push(r*d[0],d[1],n+(a?a(u,t,n):0)),c.push(.5,.5),l.push(0,1+h,1+(h+1)%i)}this.add(e,o,l,c)}foil(e,t,n,i,r){let a=n*2,o=[];for(let d=0;d<=n;d++)o.push(.5-.5*Math.cos(Math.PI*d/n));this.grid(e,t.length-1,a,(d,f)=>{let p=t[d],x=f<=n,g=x?o[n-f]:o[f-n];return i(p,(x?1:-1)*qf(g)*p[p.length-1],Vt(p[1],p[2],g))},r&&((d,f)=>{let p=f<=n,x=p?o[n-f]:o[f-n];return r(t[d],Vt(t[d][1],t[d][2],x),p)}));let l=t[t.length-1],c=[],h=[],u=[];for(let d=0;d<=n;d++)for(let f of[1,-1])c.push(...i(l,f*qf(o[d])*l[l.length-1],Vt(l[1],l[2],o[d]))),u.push(...r?r(l,Vt(l[1],l[2],o[d]),!0):[0,0]);for(let d=0;d<n;d++)h.push(d*2,d*2+1,d*2+2,d*2+1,d*2+3,d*2+2);this.add(e,c,h,u)}box(e,t,n,i,r,a,o,l){let c=new Zt(n-t,r-i,o-a).toNonIndexed(),h=c.attributes.position,u=[],d=[],f=[];for(let p=0;p<h.count;p++)u.push(h.getX(p)+(t+n)/2,h.getY(p)+(i+r)/2,h.getZ(p)+(a+o)/2),d.push(p),l&&f.push(...l);this.add(e,u,d,null,l&&f)}tube(e,t,n,i,r,a,o=1,l=1){this.grid(e,t.length-1,r,(c,h)=>{let u=h/r*Math.PI*2;return[n+Math.sin(u)*t[c][1]*o,i+Math.cos(u)*t[c][1]*l,t[c][0]]},null,a&&(c=>typeof a=="function"?a(c):a))}done(){let e={};for(let[t,n]of Object.entries(this.g)){let i=Gf(n);e[t]=t==="dark"||t==="glow"?(i.computeVertexNormals(),i):Wf(i,.62)}return e}};function Yf(s,e,t,n,i,r){let a={aam:[2.9,.075],bvr:[3.6,.1],agm:[2.4,.15],bomb:[2.1,.19],tank:[4.8,.32],tip:[2.9,.075]}[e],[o,l]=a,c=r?10:6,h=e==="tip",u=h?n:n-(e==="tank"?.62:.34)-l*.4,d=i-o*.5,f=e==="tank"?[[0,.01],[.12,.45],[.3,.92],[.42,1],[.66,1],[.88,.55],[1,.04]]:e==="bomb"?[[0,.02],[.06,.45],[.2,.95],[.5,1],[.78,.62],[1,.3]]:[[0,.05],[.03,.5],[.09,.9],[.15,1],[.99,1],[1,.7]];s.tube("store",f.map(([x,g])=>[d+x*o,l*g]),t,u,c,e==="bomb"?[.32,.36,.28]:e==="agm"?[.62,.64,.6]:[.86,.88,.9]);let p=(x,g,m)=>{for(let _=0;_<4;_++){let b=Math.PI/4+_*Math.PI/2,y=Math.cos(b),I=Math.sin(b);s.add("store",[t+y*l*.8,u+I*l*.8,d+x*o,t+y*(l+m),u+I*(l+m),d+Vt(x,g,.72)*o,t+y*(l+m),u+I*(l+m),d+g*o,t+y*l*.8,u+I*l*.8,d+g*o],[0,1,2,0,2,3],null,new Array(4).fill(e==="bomb"?[.3,.33,.27]:[.75,.77,.8]).flat())}};e==="aam"||e==="tip"?(p(.13,.22,.17),p(.86,1,.24)):e==="bvr"?(p(.45,.58,.2),p(.88,.99,.2)):e==="agm"?p(.55,.98,.22):p(.84,1,e==="tank"?.26:.16),h||s.box("store",t-.05,t+.05,u+l*.8,n+.06,i-(e==="tank"?1.1:.7),i+(e==="tank"?1.2:.8),[.6,.63,.66])}var Ih={};function Zf(s,e){let t=s+(e?"H":"L");if(Ih[t])return Ih[t];let n=ma[s],i=n.L,r=new $o(i),a=e?32:18,o=n.big?1:0,l=e?9:5,c=i/2,h=Xo(Xf(n.body)),u=Math.max(...n.wing.map(v=>v[0]),...n.swing?n.swing.st.map(v=>v[0]):[0]);if(r.loft("skin",Xf(n.body),{seg:a,rings:e?46:22,reg:Ht.body,u0:0,u1:i}),n.openNose){let v=h(0),C=v.slice();C[2]*=.9,C[3]*=.9,C[4]*=.9,r.loft("dark",[[0,...C],[1.1,...C.map((P,N)=>N>1&&N<5?P*.8:P)]],{seg:a,rings:2}),r.grid("skin",1,a,(P,N)=>{let L=ii(P?C:v,N/a*Math.PI*2);return[L[0],L[1],0]},()=>[.002,Ht.body[0]+.02]),r.cap("dark",h(1),1,a),r.tube("metal",[[-.5,.01],[-.1,n.spike*.62],[.35,n.spike],[1,n.spike]],0,0,a,[.45,.48,.45])}let d=n.nac||[],f=[Math.min(...d.map(v=>v.sec[0][0]),99),Math.max(...d.map(v=>v.sec[v.sec.length-1][0]),0)];for(let v of d)for(let C of v.x?[0,1]:[0]){let P=jv(v),N=P[0][0],L=P[1][0]-N+.6,V=Xo(P),z=C?-1:1,K=(X,w,U)=>{let k=Math.max(0,1-(U-N)/L),$=ii(w,X),Y=($[1]-w[1])/(w[3]+w[4]),ee=($[0]-w[0])/w[2];return k*k*(-(v.rake||0)*(Y+.1)+(v.lean||0)*ee*1.6+(v.smile||0)*(v.x?0:ee*ee))};r.loft("skin",P,{seg:a,rings:e?20:9,mirror:C,reg:Ht.nac,u0:f[0],u1:f[1],shift:K});let O=V(N),Q=O.slice(),ae=Math.min(.06,O[2]*.1);Q[2]-=ae,Q[3]-=ae,Q[4]-=ae,r.grid("skin",1,a,(X,w)=>{let U=w/a*Math.PI*2,k=ii(X?Q:O,U);return[z*k[0],k[1],N+K(U,O,N)+(X?.03:0)]},(X,w)=>[.004,Vt(Ht.nac[0],Ht.nac[1],.1+.8*(w/a))]);let de=v.fan?.35:1.7;if(r.grid("dark",3,a,(X,w)=>{let U=w/a*Math.PI*2,k=1-X*.05,$=ii([Q[0],Q[1],Q[2]*k,Q[3]*k,Q[4]*k,Q[5],Q[6]],U);return[z*$[0],$[1],N+K(U,O,N)*(1-X/3)+.03+X/3*de]},null,X=>{let w=.13*(1-X/3)+.008;return[w,w,w]}),r.cap("dark",[Q[0],Q[1],Q[2]*.86,Q[3]*.86,Q[4]*.86,Q[5],Q[6]],N+de,a,z),v.fan){for(let X=0;X<(e?22:12);X++){let w=X/(e?22:12)*6.2832,U=Q[2]*.95,k=Math.cos(w),$=Math.sin(w);r.add("metal",[z*O[0]+k*.1,O[1]+$*.1,N+.28,z*O[0]+k*U-$*.06,O[1]+$*U+k*.06,N+.24,z*O[0]+k*U+$*.06,O[1]+$*U-k*.06,N+.34],[0,1,2],null,[.3,.32,.34,.5,.52,.55,.3,.32,.34])}r.tube("metal",[[N+.02,.01],[N+.14,Q[2]*.2],[N+.3,Q[2]*.3]],z*O[0],O[1],10,[.55,.57,.6])}v.cone&&r.grid("metal",5,10,(X,w)=>{let U=w/10*Math.PI,k=v.cone*Math.min(1,.02+X/4);return[z*(O[0]-O[2]*.75+Math.sin(U)*k*1.1),O[1]+Math.cos(U)*k*1.35,N-.42+X*.2]},null,()=>[.5,.53,.55]),v.duct2&&r.box("metal",-.03,.03,O[1]-O[4],O[1]+O[3],N+.05,N+1.2,[.4,.42,.45]),v.split&&r.foil("skin",[[-.62,N-.75,N+.5,.05],[0,N-v.split,N+.5,.05],[.6,N-.7,N+.5,.05]],3,(X,w,U)=>[z*(O[0]-O[2]-.04+w),O[1]+X[0],U],()=>[.3,Ht.nac[0]+.05])}for(let v of n.pods||[])for(let C of[1,-1]){let P=v.s1-v.s0,N=v.flat||1;r.tube("skin",[[0,.02],[.08,.6],[.2,.95],[.4,1],[.7,.95],[.92,.55],[1,.05]].map(([L,V])=>[v.s0+L*P,v.r*V]),C*v.x,v.y,e?14:8,null,1,N)}let p=(v,C)=>[C/i,Vt(Ht.wing[0],Ht.wing[1],.015+.97*(v[0]/u))];for(let v of[1,-1]){r.foil("skin",n.wing,l,(P,N,L)=>[v*P[0],P[3]+N,L],p);let C=(P,N)=>{let L=Math.min(...P.map(O=>O[1])),V=Math.max(...P.map(O=>O[2])),z=P[P.length-1][0],K=Ht.fin;r.foil("skin",P,l,(O,Q,ae)=>[v*O[0],O[3]+Q,ae],(O,Q)=>[.5+N*.25+.005+.24*((Q-L)/(V-L)),Vt(K[0],K[1],.02+.95*(O[0]/z))])};n.stab&&C(n.stab,0),n.can&&C(n.can,1);for(let P of n.link||[])if(P.up)for(let N of[1])r.foil("skin",[[P.y0,P.le+.5*N,P.te,P.t],[P.y1,P.le,P.te+.6,P.t]],4,(L,V,z)=>[v*(P.x0+P.x1)/2+V,L[0],z],()=>[.3,Ht.nac[0]+.05]);else r.foil("skin",[[P.x0,P.le,P.te,P.y0,P.t],[P.x1,P.le,P.te,P.y1,P.t]],4,(N,L,V)=>[v*N[0],N[3]+L,V],()=>[.6,Ht.body[0]+.05])}let x=(v,C)=>{for(let P of v||[])for(let N of P.x?[1,-1]:[1]){let L=P.cant*Math.PI/180,V=Math.cos(L),z=Math.sin(L),K=C?-1:1,O=P.st,Q=Math.min(...O.map(w=>w[1])),ae=Math.max(...O.map(w=>w[2])),de=O[O.length-1][0],X=Ht.fin;r.foil("skin",O,l,(w,U,k)=>[N*(P.x+z*w[0]+V*U),P.y+K*(V*w[0])-K*z*U,k],(w,U)=>C?[.02+.1*((U-Q)/(ae-Q)),Vt(X[0],X[1],.2)]:[.005+.49*((U-Q)/(ae-Q)),Vt(X[0],X[1],.98-.96*(w[0]/de))])}};x(n.fins,!1),x(n.vent,!0);let g=n.swing&&[1,-1].map(v=>{let C=new $o(i);return C.foil("skin",n.swing.st,l,(P,N,L)=>[v*P[0],P[3]+N,L],p),C.done().skin}),m=[];for(let v of n.noz)for(let C of v.x?[1,-1]:[1]){let P=C*v.x,N=v.s1-v.s0,L=v.kind==="2d";if(v.kind==="fan")r.tube("dark",[[v.s0-.1,v.r1*.96],[v.s1-.4,v.r1*.3]],P,v.y,a,[.05,.05,.05]),r.tube("metal",[[v.s0-.2,v.r1*.45],[v.s1,v.r1*.36],[v.s1+.5,.03]],P,v.y,a,[.35,.33,.32]);else if(L){let V=v.r0*.96,z=v.h0,K=v.h1;r.loft("metal",[[v.s0-.35,P,v.y,V*1.05,z*1.08,z*1.08,9,9],[v.s0+N*.45,P,v.y,V,z*.8,z*.8,10,10],[v.s1,P,v.y,v.r1*.96,K,K,12,12]],{seg:24,rings:6,col:O=>{let Q=(O-v.s0)/N;return[.42-Q*.12,.42-Q*.13,.44-Q*.12]}}),r.loft("dark",[[v.s0-.2,P,v.y,V*.9,z*.7,z*.7,9,9],[v.s1+.005,P,v.y,v.r1*.9,K*.84,K*.84,12,12]],{seg:24,rings:1,col:()=>[.07,.06,.06]}),r.cap("glow",[P,v.y,V*.8,K*.7,K*.7,9,9],v.s0+N*.35,16)}else{let V=v.kind==="serr"?15:18,z=e?3:1,K=O=>[.4-O*.2,.36-O*.19,.35-O*.15];r.tube("metal",[[v.s0-.45,v.r0*1],[v.s0+.02,v.r0*1.015],[v.s0+.05,v.r0*.96]],P,v.y,a,O=>O<2?[.5,.47,.46]:[.2,.19,.19]);for(let O=0;O<V;O++){let Q=(O+.05)/V*6.28319,ae=(O+.95)/V*6.28319,de=v.kind==="serr"?.14:0;r.grid("metal",4,z*2,(X,w)=>{let U=X/4,k=Vt(Q,ae,w/(z*2)),$=Vt(v.r0*.985,v.r1,Math.pow(U,1.35))+(O%2?.012:0),Y=1-Math.abs(w/(z*2)*2-1);return[P+Math.sin(k)*$,v.y+Math.cos(k)*$,v.s0+U*N+(X===4?de*(Y-.5):0)]},null,(X,w)=>{let U=K(X/4),k=w===0||w===z*2?.55:1;return[U[0]*k,U[1]*k,U[2]*k]})}r.tube("dark",[[v.s1-.01,v.r1*.965],[v.s1-N*.45,v.r1*.82],[v.s0-.25,v.r0*.86]],P,v.y,a,O=>[[.16,.13,.12],[.08,.06,.055],[.03,.025,.025]][O]),r.cap("dark",[P,v.y,v.r0*.86,v.r0*.86,v.r0*.86,2,2],v.s0-.24,a),r.grid("glow",1,a,(O,Q)=>{let ae=Q/a*6.28319,de=v.r0*(O?.74:.42);return[P+Math.sin(ae)*de,v.y+Math.cos(ae)*de,v.s0-.2]})}m.push({x:P,y:v.y,z:v.s1-c-(v.kind==="fan"?0:.12),rx:v.r1*.92,ry:L?v.h1*.95:v.r1*.92,fan:v.kind==="fan"})}let _=n.canopy.map(v=>[v[0],0,v[1],v[2],v[3],.16,2,2]),b=Xo(_),y=_[0][0],I=_[_.length-1][0];r.grid("glass",e?22:9,e?16:8,(v,C)=>{let P=Vt(y,I,v/(e?22:9)),N=b(P),L=Vt(-Math.PI/2,Math.PI/2,C/(e?16:8)),V=ii(N,L);return[V[0],V[1],P]});for(let v of n.bows||[])r.grid("metal",1,14,(C,P)=>{let N=v+C*(o?.12:.075),L=b(N),V=Vt(-Math.PI/2,Math.PI/2,P/14),z=ii([L[0],L[1],L[2]*1.02,L[3]*1.02,L[4],2,2],V);return[z[0],z[1],N-(o?0:.1)*Math.sin(Math.abs(V))]},null,()=>[.17,.18,.2]);if(!o)for(let v of[1,-1])r.grid("metal",14,1,(C,P)=>{let N=Vt(y+.08,I-.25,C/14),L=b(N);return[v*(L[2]*(1.03-P*.03)),L[1]+(P?.055:-.05),N]},null,()=>[.2,.21,.23]);if(!o&&(r.grid("dark",12,4,(v,C)=>{let P=Vt(y+.15,I-.3,v/12),N=b(P);return[(C/2-1)*N[2]*.94,N[1]+.03+.02*N[3],P]},null,()=>[.03,.032,.035]),e))for(let v=0;v<(n.seats||(s==="spook"?2:1));v++){let C=I-y,P=y+(s==="tempest"||s==="spook"?1.35+v*1.45:C*.42),N=b(P),L=N[1],V=N[3];r.box("cock",-.2,.2,L-.1,L+V*.62,P+.2,P+.36,[.1,.11,.1]),r.box("cock",-.13,.13,L+V*.5,L+V*.82,P+.14,P+.32,[.16,.16,.12]),r.tube("cock",[[P-.2,.02],[P-.16,.09],[P-.08,.13],[P,.14],[P+.09,.11],[P+.13,.02]],0,L+V*.58,12,z=>z<3?[.03,.03,.04]:[.82,.83,.8],1,1.12),r.box("cock",-.21,.21,L-.12,L+V*.34,P-.08,P+.2,[.24,.27,.17]),r.box("cock",-N[2]*.72,N[2]*.72,L-.05,L+V*.3,P-.86,P-.5,[.05,.05,.055])}let A=h(0);if(n.pitot&&r.tube("metal",[[-n.pitot,.012],[-n.pitot*.5,.02],[.12,.045]],0,n.pitotY||A[1],6,[.5,.52,.55]),n.probe){let v=h(y+.2);r.tube("metal",[[y-1.25,.03],[y-.95,.055],[y-.9,.035],[y+.5,.05]],.2,v[1]+v[3]+.16,8,[.55,.57,.6])}if(n.irst){let v=h(y-.15);r.tube("glassb",[[-.13,.02],[-.08,.1],[0,.13],[.08,.1],[.12,.02]].map(([C,P])=>[y-.15+C,P]),.1,v[1]+v[3]+.02,10,[.1,.12,.16])}if(n.gun)for(let v=0;v<7;v++){let C=v/7*6.2832;r.tube("metal",[[-.35,.025],[.9,.025]],Math.cos(C)*.09,-.42+Math.sin(C)*.09,6,[.16,.16,.17])}if(!o&&e){let v=i*.42,C=h(v);r.foil("skin",[[0,v,v+.5,.04],[.26,v+.2,v+.48,.02]],3,(N,L,V)=>[L,C[1]+C[3]-.03+N[0],V],()=>[.45,Ht.body[0]+.03]);let P=h(v*.8);r.foil("skin",[[0,v*.8,v*.8+.4,.04],[.22,v*.8+.16,v*.8+.38,.02]],3,(N,L,V)=>[L,P[1]-P[4]+.03-N[0],V],()=>[.4,Ht.body[1]-.03])}let R=(n.swing||{}).st||n.wing,E=R[R.length-1];for(let v of n.stores||[])for(let C of[1,-1])if(v[2]==="tip")Yf(r,"tip",C*(E[0]+.05),E[3],(E[1]+E[2])/2-.35,e);else{let P=Er(n.wing,v[0]);Yf(r,v[2],C*v[0],P[3]-P[4]*.4,v[1],e)}let M=[[E[0],E[3],(E[1]+E[2])/2,0],[-E[0],E[3],(E[1]+E[2])/2,1]];return Ih[t]={a:n,geo:r.done(),swing:g,exits:m,lights:M,hs:u,uvN:f,bf:h,cf:b}}var wn=(s,e=1)=>`rgba(${s>>16&255},${s>>8&255},${s&255},${e})`,_a=(s,e,t)=>{let n=i=>Math.round((s>>i&255)*(1-t)+(e>>i&255)*t);return n(16)<<16|n(8)<<8|n(0)},jf=s=>(.3*(s>>16&255)+.59*(s>>8&255)+.11*(s&255))/255,rs=new Map;function Kf(s,[e,t,n],i,r){let a=[s,e,t,n,i,r].join();if(rs.has(a)){let w=rs.get(a);return rs.delete(a),rs.set(a,w),w}let o=ma[s],l=o.L,c=r,h=11+s.length*7+s.charCodeAt(1),u=()=>(h=h*16807%2147483647)/2147483647,d=(w,U)=>w+u()*(U-w),f=()=>{let w=document.createElement("canvas");return w.width=w.height=c,w.getContext("2d",{willReadFrequently:!0})},p=f(),x=f();x.fillStyle="#c8c8c8",x.fillRect(0,0,c,c);let g=(o.swing||{}).st||o.wing,m=Math.max(...o.wing.map(w=>w[0]),...g.map(w=>w[0])),_=o.big,b=c/1024,y=i==="display"?e:_a(e,11186874,.55),I=(w,U,k,$,Y,ee)=>({x:U*c,y:w[0]*c,w:k*c,h:(w[1]-w[0])*c,kx:k*c/(Y-$),ky:(w[1]-w[0])*c/ee,s0:$,len:Y-$,hgt:ee}),A=(w,U)=>{for(let k of[p,x])k.save(),k.beginPath(),k.rect(w.x,w.y,w.w,w.h),k.clip(),k.translate(w.x-w.s0*w.kx,w.y);U(),p.restore(),x.restore()},R=(w,U,k=1.3,$=.5,Y=60)=>{for(let ee of[p,x])ee.beginPath(),U.forEach(([ne,oe],Oe)=>Oe?ee.lineTo(ne*w.kx,oe*w.ky):ee.moveTo(ne*w.kx,oe*w.ky));p.strokeStyle=`rgba(18,20,24,${$})`,p.lineWidth=k*b,p.stroke(),x.strokeStyle=`rgb(${Y},${Y},${Y})`,x.lineWidth=(k+.5)*b,x.stroke()},E=(w,U,k,$,Y)=>{let ee=Math.hypot(($-U)*w.kx,(Y-k)*w.ky),ne=Math.floor(ee/(7*b));p.fillStyle="rgba(20,22,26,0.22)",x.fillStyle="#e6e6e6";for(let oe=1;oe<ne;oe++){let Oe=(U+($-U)*oe/ne)*w.kx,ye=(k+(Y-k)*oe/ne)*w.ky;p.fillRect(Oe,ye,1.1*b,1.1*b),x.fillRect(Oe-.4,ye-.4,1.8*b,1.8*b)}},M=(w,U,k,$,Y)=>{R(w,[[U,k],[U+$,k],[U+$,k+Y],[U,k+Y],[U,k]],1,.42,95),p.fillStyle=`rgba(${u()<.5?"255,255,255":"0,0,0"},${d(.03,.09)})`,p.fillRect(U*w.kx,k*w.ky,$*w.kx,Y*w.ky)},v=(w,U,k)=>{let $=w.s0*w.kx,Y=w.w;p.fillStyle=wn(k?i==="lowvis"?e:t:e),p.fillRect($,0,Y,w.h);let ee=(ne,oe,Oe,ye,_e)=>{p.fillStyle=wn(ne),p.beginPath();let B=11;for(let qe=0;qe<=B;qe++){let Ue=qe/B*6.283,Ve=ye*(.62+.38*Math.sin(Ue*2+oe*1.7)+.22*Math.sin(Ue*3+Oe*2.3)),ke=(oe+Math.cos(Ue)*Ve*_e)*w.kx,it=(Oe+Math.sin(Ue)*Ve)*w.ky;qe?p.lineTo(ke,it):p.moveTo(ke,it)}p.fill()};if(i==="lowvis"){if(p.fillStyle=wn(t,.85),U){p.beginPath();let ne=w.hgt;p.moveTo((w.s0+l*.3)*w.kx,0),p.bezierCurveTo(l*.42*w.kx,ne*.62*w.ky,l*.55*w.kx,ne*.42*w.ky,l*.66*w.kx,ne*.6*w.ky),p.bezierCurveTo(l*.74*w.kx,ne*.5*w.ky,l*.8*w.kx,ne*.2*w.ky,l*.92*w.kx,0),p.fill()}}else if(i==="camo")for(let ne=0;ne<26;ne++)ee(ne%3===2?_a(e,n,.6):t,w.s0+u()*w.len,u()*w.hgt,d(.5,1.25)*(_?2.4:1),1.7);else if(i==="splinter")for(let ne=0;ne<24;ne++){let oe=w.s0+u()*w.len,Oe=u()*w.hgt,ye=d(.8,2.2)*(_?2.2:1);p.fillStyle=wn(ne%3===0?_a(e,n,.55):t),p.beginPath();for(let _e=0;_e<4;_e++)p.lineTo((oe+d(-ye,ye))*w.kx,(Oe+d(-ye,ye)*.7)*w.ky);p.fill()}else if(i==="tiger")for(let ne=0;ne<26;ne++){let oe=w.s0+ne/26*w.len+d(-.2,.2),Oe=d(.12,.34),ye=d(.45,1)*w.hgt;p.fillStyle=wn(t),p.beginPath(),p.moveTo(oe*w.kx,0),p.quadraticCurveTo((oe+.7)*w.kx,ye*.5*w.ky,(oe+.35)*w.kx,ye*w.ky),p.quadraticCurveTo((oe+.75)*w.kx,ye*.4*w.ky,(oe+Oe)*w.kx,0),p.fill()}else if(i==="display"&&(p.fillStyle=wn(n),U))for(let[ne,oe]of[[.62,.34],[.72,.12]])p.beginPath(),p.moveTo((w.s0+w.len*.22)*w.kx,w.hgt*ne*.2*w.ky),p.lineTo((w.s0+w.len)*w.kx,w.hgt*ne*w.ky),p.lineTo((w.s0+w.len)*w.kx,w.hgt*(ne+oe*.35)*w.ky),p.fill()},C=(w,U,k)=>{for(let $=0;$<U;$++){let Y=w.s0+u()*w.len,ee=u()*w.hgt,ne=d(.3,2.2),oe=u()<.62,Oe=p.createLinearGradient(Y*w.kx,0,(Y+ne)*w.kx,0),ye=oe?"14,15,18":"255,255,255",_e=d(.05,oe?.17:.13);Oe.addColorStop(0,`rgba(${ye},${_e})`),Oe.addColorStop(1,`rgba(${ye},0)`),p.fillStyle=Oe,p.fillRect(Y*w.kx,ee*w.ky,ne*w.kx,d(.7,4.5)*b)}for(let $=0;$<U*.45;$++){let Y=w.s0+u()*w.len,ee=u()*w.hgt;p.strokeStyle=`rgba(228,232,236,${d(.12,.4)})`,p.lineWidth=d(.5,1.1)*b,p.beginPath(),p.moveTo(Y*w.kx,ee*w.ky),p.lineTo((Y+d(-.22,.22))*w.kx,(ee+d(-.1,.1))*w.ky),p.stroke()}},P=(w,U,k)=>{let $=_e=>{let B=0;for(;B<U.length-2&&_e>U[B+1][0];)B++;let qe=U[B],Ue=U[B+1],Ve=Math.min(1,Math.max(0,(_e-qe[0])/(Ue[0]-qe[0]||1e-6)));return[qe[1]+(Ue[1]-qe[1])*Ve,qe[2]+(Ue[2]-qe[2])*Ve]},Y=(_e,B)=>{let[qe,Ue]=$(_e);return[qe+(Ue-qe)*B,k.y?k.y(_e):_e]},ee=k.x0,ne=U[U.length-1][0],oe=ne-ee,Oe=(_e,B,qe,Ue,Ve,ke)=>{let it=[];for(let Le=0;Le<=12;Le++)it.push(Y(ee+oe*(B+(qe-B)*Le/12),_e));return R(w,it,Ue,Ve,ke),it};for(let _e of k.spars||[.3,.5]){let B=Oe(_e,.02,.96,1,.3,120);E(w,B[0][0],B[0][1],B[12][0],B[12][1])}let ye=Math.max(3,Math.round(oe/(_?2.4:.85)));for(let _e=1;_e<ye;_e++){let B=ee+oe*_e/ye,qe=Y(B,.1),Ue=Y(B,k.hinge||.75);R(w,[qe,Ue],.9,.26,130)}if(k.slat){Oe(.1,.04,.95,1.5,.5,50);for(let _e of[.35,.65])R(w,[Y(ee+oe*_e,0),Y(ee+oe*_e,.1)],1.2,.45,70)}for(let[_e,B,qe]of k.flaps||[])Oe(qe,_e,B,2,.72,10),R(w,[Y(ee+oe*_e,qe),Y(ee+oe*_e,1)],2,.72,10),R(w,[Y(ee+oe*B,qe),Y(ee+oe*B,1)],2,.72,10);for(let _e=0;_e<oe*(_?.6:1.3);_e++){let B=ee+oe*d(.05,.85),qe=Y(B,d(.15,.6));M(w,qe[0],qe[1],d(.12,.45)*(_?2:1),d(.08,.22)*(w.ky>0?1:-1))}for(let _e=0;_e<oe*14;_e++){let B=Y(ee+oe*u(),d(-.005,.035));p.fillStyle=`rgba(206,210,214,${d(.15,.6)})`,p.fillRect(B[0]*w.kx,B[1]*w.ky,d(1,5)*b,d(.6,1.6)*b)}return Y},N=I(Ht.wing,0,1,0,l,m/.97);A(N,()=>{v(N,!0);let w=g.map(ee=>[ee[0],ee[1],ee[2]]),U=!o.stab,k=o.wing.find((ee,ne)=>ne&&o.wing[ne-1][2]-ee[2]>.6)||o.wing[Math.min(1,o.wing.length-1)],$=o.swing?g[0][0]:Math.max(k[0],Kv(o)*.9),Y=P(N,w,{x0:$,slat:1,spars:[.28,.42,.58],hinge:U?.82:.74,flaps:U?[[.03,.42,.85],[.45,.93,.85]]:[[.03,.46,.76],[.5,.9,.78]]});if(i!=="display"){let ee=w[w.length-1][0];p.fillStyle=wn(n,i==="lowvis"?.55:.9),p.beginPath();for(let[ne,oe]of[[ee*.9,0],[ee*.95,0],[ee*.95,1],[ee*.9,1]]){let Oe=Y(ne,oe);p.lineTo(Oe[0]*N.kx,Oe[1]*N.ky)}p.fill()}R(N,[[o.wing[0][1],o.wing[0][0]],...o.wing.slice(1,3).map(ee=>[(ee[1]+ee[2])/2,ee[0]+.12])],1,.2,130),C(N,230)});let L=I(Ht.body,0,1,0,l,1),V=o.noz[0];if(A(L,()=>{if(v(L,!1),i!=="display"){p.fillStyle=wn(y),p.beginPath(),p.moveTo(0,2*L.ky);for(let k=0;k<=40;k++)p.lineTo(l*k/40*L.kx,(.6+.035*Math.sin(k*.8)+(k<6?(6-k)*.015:0))*L.ky);p.lineTo(l*L.kx,2*L.ky),p.fill()}i==="lowvis"&&(p.fillStyle=wn(t,.75),p.beginPath(),p.moveTo(l*.34*L.kx,0),p.quadraticCurveTo(l*.42*L.kx,.4*L.ky,l*.6*L.kx,.36*L.ky),p.quadraticCurveTo(l*.8*L.kx,.44*L.ky,l*.95*L.kx,0),p.fill()),p.fillStyle=wn(_?_a(e,2764339,.75):_a(e,n,i==="display"?1:.42)),p.fillRect(0,0,o.radome*L.kx,L.h),R(L,[[o.radome,0],[o.radome,1]],2,.6,40);let w=o.canopy[0][0];_||(p.fillStyle="rgba(22,24,27,0.86)",p.beginPath(),p.moveTo(Math.max(.5,o.radome*.75)*L.kx,0),p.lineTo(w*L.kx,.2*L.ky),p.lineTo((w+.9)*L.kx,.2*L.ky),p.lineTo((w+.9)*L.kx,0),p.fill());let U=o.radome;for(;U<l*.93;){U+=d(.55,1.15)*(_?2.2:1);let k=0;for(;k<1;){let $=k+d(.12,.5);u()<.86&&(R(L,[[U,k],[U,Math.min(1,$)]],1.2,.42,85),E(L,U+.05,k,U+.05,Math.min(1,$))),k=$}}for(let k of[.09,.2,.33,.47,.62,.76,.9]){let $=o.radome;for(;$<l*.93;){let Y=$+d(.8,3.2);u()<.72&&R(L,[[$,k],[Math.min(l*.93,Y),k]],1.1,.38,95),$=Y}}for(let k=0;k<(_?40:34);k++)M(L,d(o.radome+.2,l*.85),d(.04,.92),d(.15,.6),d(.03,.09));for(let[k,$]of[[l*.48,.13],[l*.62,.1],[l*.7,.16]])if(!_)for(let Y=0;Y<6;Y++)p.fillStyle="rgba(8,9,11,0.8)",p.fillRect((k+Y*.075)*L.kx,$*L.ky,.04*L.kx,.05*L.ky),x.fillStyle="#303030",x.fillRect((k+Y*.075)*L.kx,$*L.ky,.04*L.kx,.05*L.ky);if(!_&&!o.stealth){p.fillStyle="rgba(10,10,12,0.9)",p.beginPath(),p.ellipse(w*1.25*L.kx,.34*L.ky,.22*L.kx,.022*L.ky,0,0,7),p.fill();let k=p.createLinearGradient(w*1.25*L.kx,0,(w*1.25+1.6)*L.kx,0);k.addColorStop(0,"rgba(20,20,22,0.4)"),k.addColorStop(1,"rgba(20,20,22,0)"),p.fillStyle=k,p.fillRect(w*1.25*L.kx,.31*L.ky,1.6*L.kx,.07*L.ky)}if(o.windows){p.fillStyle=wn(n),p.fillRect(3.5*L.kx,.5*L.ky,l*L.kx,.035*L.ky),p.fillStyle="#1b2026";for(let k=5;k<l*.8;k+=.62)p.fillRect(k*L.kx,.435*L.ky,.24*L.kx,.028*L.ky);for(let k=6;k<14;k+=.62)p.fillRect(k*L.kx,.25*L.ky,.24*L.kx,.024*L.ky)}if(V&&V.kind!=="fan"){let k=V.s0-1.9,$=p.createLinearGradient(k*L.kx,0,V.s0*L.kx,0);$.addColorStop(0,"rgba(52,44,40,0)"),$.addColorStop(1,"rgba(46,38,35,0.72)"),p.fillStyle=$,p.fillRect(k*L.kx,0,4*L.kx,L.h)}C(L,260)}),o.nac&&o.nac.length){let w=Math.min(...o.nac.map($=>$.sec[0][0])),U=Math.max(...o.nac.map($=>$.sec[$.sec.length-1][0])),k=I(Ht.nac,0,1,w,U,1);A(k,()=>{v(k,!1),p.fillStyle=wn(i==="display"?e:y,.95),p.fillRect(w*k.kx,.56*k.ky,k.w,k.h);let $=w;for(R(k,[[w+.16,0],[w+.16,1]],1.6,.5,60);$<U;)$+=d(.6,1.2)*(_?2:1),R(k,[[$,0],[$,1]],1.2,.42,85),E(k,$+.05,0,$+.05,1);for(let Y of[.16,.4,.62,.84])R(k,[[w+.2,Y],[U,Y]],1,.34,100);for(let Y=0;Y<16;Y++)M(k,d(w+.3,U-.8),d(.05,.9),d(.2,.6),d(.05,.13));if(V&&V.kind!=="fan"&&o.nac[0].x&&U>V.s0-1){let Y=p.createLinearGradient((U-2.6)*k.kx,0,U*k.kx,0);Y.addColorStop(0,"rgba(70,62,60,0)"),Y.addColorStop(.55,"rgba(92,84,86,0.5)"),Y.addColorStop(1,"rgba(58,48,46,0.88)"),p.fillStyle=Y,p.fillRect((U-2.6)*k.kx,0,2.7*k.kx,k.h)}C(k,120)})}let z=(w,U,k,$)=>{if(!w)return;let Y=Math.min(...w.map(ye=>ye[1])),ee=Math.max(...w.map(ye=>ye[2])),ne=w[w.length-1][0],oe=I(Ht.fin,U,k,Y,ee,ne/.96),Oe=$.flip?ye=>ne*1.02-ye:ye=>ye+ne*.02;A(oe,()=>{v(oe,!0,$.flip&&i!=="display");let ye=P(oe,w.map(_e=>[_e[0],_e[1],_e[2]]),{x0:w[0][0],y:Oe,spars:$.flip?[.3,.5]:[.45],hinge:.7,flaps:$.hinge?[[.1,.82,.72]]:[]});if($.flip){let _e=(B,qe,Ue,Ve)=>{p.fillStyle=wn(Ue,Ve),p.beginPath();for(let[ke,it]of[[B,0],[qe,0],[qe,1],[B,1]]){let Le=ye(ne*ke,it);p.lineTo(Le[0]*oe.kx,Le[1]*oe.ky)}p.fill()};_e(.84,1.02,n,.95),i!=="lowvis"&&_e(.77,.8,n,.9),R(oe,[ye(ne*.84,0),ye(ne*.84,1)],1.4,.5,60),o.windows&&_e(0,1.02,n,.9)}C(oe,60)})};o.fins&&z(o.fins[0].st,0,.5,{flip:1,hinge:o.fins[0].cant<40&&!(s==="spectre"||s==="seraph")}),z(o.stab,.5,.25,{}),z(o.can,.75,.25,{});let K=p.getImageData(0,0,c,c),O=x.getImageData(0,0,c,c).data,Q=K.data;for(let w=3;w<Q.length;w+=4)Q[w]=O[w-3];let ae=new Uint8Array(Q.length),de=c*4;for(let w=0;w<c;w++)ae.set(Q.subarray((c-1-w)*de,(c-w)*de),w*de);let X=new Qn(ae,c,c,nn);for(X.colorSpace=Ct,X.minFilter=ln,X.magFilter=St,X.generateMipmaps=!0,X.anisotropy=4,X.needsUpdate=!0,rs.set(a,X);rs.size>12;){let[w,U]=rs.entries().next().value;U.dispose(),rs.delete(w)}return X}function Kv(s){let e=s.body.map(t=>t[2]);return Math.max(...e)}var qo=class extends Ci{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Fh(t)}),this.register(function(t){return new Oh(t)}),this.register(function(t){return new qh(t)}),this.register(function(t){return new Yh(t)}),this.register(function(t){return new Zh(t)}),this.register(function(t){return new zh(t)}),this.register(function(t){return new Hh(t)}),this.register(function(t){return new Vh(t)}),this.register(function(t){return new Gh(t)}),this.register(function(t){return new Uh(t)}),this.register(function(t){return new Wh(t)}),this.register(function(t){return new Bh(t)}),this.register(function(t){return new $h(t)}),this.register(function(t){return new Xh(t)}),this.register(function(t){return new Dh(t)}),this.register(function(t){return new jh(t)}),this.register(function(t){return new Kh(t)})}load(e,t,n,i){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let c=is.extractUrlBase(e);a=is.resolveURL(c,this.path)}else a=is.extractUrlBase(e);this.manager.itemStart(e);let o=function(c){i?i(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new da(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,a,function(h){t(h),r.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r,a={},o={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===n0){try{a[et.KHR_BINARY_GLTF]=new Jh(e)}catch(u){i&&i(u);return}r=JSON.parse(a[et.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new ru(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(u){case et.KHR_MATERIALS_UNLIT:a[u]=new Nh;break;case et.KHR_DRACO_MESH_COMPRESSION:a[u]=new Qh(r,this.dracoLoader);break;case et.KHR_TEXTURE_TRANSFORM:a[u]=new eu;break;case et.KHR_MESH_QUANTIZATION:a[u]=new tu;break;default:d.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}};function Jv(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}var et={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Dh=class{constructor(e){this.parser=e,this.name=et.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,h=new ue(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],rn);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Ii(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new br(h),c.distance=u;break;case"spot":c=new Po(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),c.decay=2,Pi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),i=Promise.resolve(c),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}},Nh=class{constructor(){this.name=et.KHR_MATERIALS_UNLIT}getMaterialType(){return Mt}extendParams(e,t,n){let i=[];e.color=new ue(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],rn),e.opacity=a[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,Ct))}return Promise.all(i)}},Uh=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},Fh=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:un}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){let o=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Me(o,o)}return Promise.all(r)}},Oh=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:un}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},Bh=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:un}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(r)}},zh=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:un}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new ue(0,0,0),t.sheenRoughness=0,t.sheen=1;let a=i.extensions[this.name];if(a.sheenColorFactor!==void 0){let o=a.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],rn)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",a.sheenColorTexture,Ct)),a.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(r)}},Hh=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:un}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",a.transmissionTexture)),Promise.all(r)}},Vh=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:un}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];t.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;let o=a.attenuationColor||[1,1,1];return t.attenuationColor=new ue().setRGB(o[0],o[1],o[2],rn),Promise.all(r)}},Gh=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:un}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},Wh=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:un}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];t.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",a.specularTexture));let o=a.specularColorFactor||[1,1,1];return t.specularColor=new ue().setRGB(o[0],o[1],o[2],rn),a.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",a.specularColorTexture,Ct)),Promise.all(r)}},Xh=class{constructor(e){this.parser=e,this.name=et.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:un}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];return t.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",a.bumpTexture)),Promise.all(r)}},$h=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:un}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",a.anisotropyTexture)),Promise.all(r)}},qh=class{constructor(e){this.parser=e,this.name=et.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},Yh=class{constructor(e){this.parser=e,this.name=et.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=i.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,a.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Zh=class{constructor(e){this.parser=e,this.name=et.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=i.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,a.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},jh=class{constructor(e){this.name=et.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let l=i.byteOffset||0,c=i.byteLength||0,h=i.count,u=i.byteStride,d=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,d,i.mode,i.filter).then(function(f){return f.buffer}):a.ready.then(function(){let f=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(f),h,u,d,i.mode,i.filter),f})})}else return null}},Kh=class{constructor(e){this.name=et.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let c of i.primitives)if(c.mode!==Pn.TRIANGLES&&c.mode!==Pn.TRIANGLE_STRIP&&c.mode!==Pn.TRIANGLE_FAN&&c.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],l={};for(let c in a)o.push(this.parser.getDependency("accessor",a[c]).then(h=>(l[c]=h,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],d=c[0].count,f=[];for(let p of u){let x=new Pe,g=new F,m=new Ft,_=new F(1,1,1),b=new Ji(p.geometry,p.material,d);for(let y=0;y<d;y++)l.TRANSLATION&&g.fromBufferAttribute(l.TRANSLATION,y),l.ROTATION&&m.fromBufferAttribute(l.ROTATION,y),l.SCALE&&_.fromBufferAttribute(l.SCALE,y),b.setMatrixAt(y,x.compose(g,m,_));for(let y in l)if(y==="_COLOR_0"){let I=l[y];b.instanceColor=new ei(I.array,I.itemSize,I.normalized)}else y!=="TRANSLATION"&&y!=="ROTATION"&&y!=="SCALE"&&p.geometry.setAttribute(y,l[y]);Et.prototype.copy.call(b,p),this.parser.assignFinalMaterial(b),f.push(b)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}},n0="glTF",ba=12,Jf={JSON:1313821514,BIN:5130562},Jh=class{constructor(e){this.name=et.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,ba),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==n0)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-ba,r=new DataView(e,ba),a=0;for(;a<i;){let o=r.getUint32(a,!0);a+=4;let l=r.getUint32(a,!0);if(a+=4,l===Jf.JSON){let c=new Uint8Array(e,ba+a,o);this.content=n.decode(c)}else if(l===Jf.BIN){let c=ba+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Qh=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=et.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(let h in a){let u=iu[h]||h.toLowerCase();o[u]=a[h]}for(let h in e.attributes){let u=iu[h]||h.toLowerCase();if(a[h]!==void 0){let d=n.accessors[e.attributes[h]],f=Ar[d.componentType];c[u]=f.name,l[u]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,d){i.decodeDracoFile(h,function(f){for(let p in f.attributes){let x=f.attributes[p],g=l[p];g!==void 0&&(x.normalized=g)}u(f)},o,c,rn,d)})})}},eu=class{constructor(){this.name=et.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},tu=class{constructor(){this.name=et.KHR_MESH_QUANTIZATION}},Yo=class extends es{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let a=0;a!==i;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,h=i-t,u=(n-t)/h,d=u*u,f=d*u,p=e*c,x=p-c,g=-2*f+3*d,m=f-d,_=1-g,b=m-d+u;for(let y=0;y!==o;y++){let I=a[x+y+o],A=a[x+y+l]*h,R=a[p+y+o],E=a[p+y]*h;r[y]=_*I+b*A+g*R+m*E}return r}},Qv=new Ft,nu=class extends Yo{interpolate_(e,t,n,i){let r=super.interpolate_(e,t,n,i);return Qv.fromArray(r).normalize().toArray(r),r}},Pn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Ar={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Qf={9728:sn,9729:St,9984:gh,9985:Kr,9986:er,9987:ln},e0={33071:Mi,33648:ta,10497:cn},Ph={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},iu={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},as={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},ey={CUBICSPLINE:void 0,LINEAR:ur,STEP:hr},Lh={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function ty(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new pt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Rn})),s.DefaultMaterial}function Cs(s,e,t){for(let n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Pi(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function ny(s,e,t){let n=!1,i=!1,r=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let a=[],o=[],l=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(n){let d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):s.attributes.position;a.push(d)}if(i){let d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):s.attributes.normal;o.push(d)}if(r){let d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):s.attributes.color;l.push(d)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],d=c[2];return n&&(s.morphAttributes.position=h),i&&(s.morphAttributes.normal=u),r&&(s.morphAttributes.color=d),s.morphTargetsRelative=!0,s})}function iy(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function sy(s){let e,t=s.extensions&&s.extensions[et.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+kh(t.attributes):e=s.indices+":"+kh(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+kh(s.targets[n]);return e}function kh(s){let e="",t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function su(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function ry(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var ay=new Pe,ru=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Jv,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,a=-1;if(typeof navigator!="undefined"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let l=o.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap=="undefined"||n&&i<17||r&&a<98?this.textureLoader=new Io(this.options.manager):this.textureLoader=new ko(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new da(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][i.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:i.asset,parser:n,userData:{}};return Cs(r,o,i),Pi(o,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(let l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){let a=t[i].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let i=0,r=e.length;i<r;i++){let a=e[i];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),r=(a,o)=>{let l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(let[c,h]of a.children.entries())r(h,o.children[c])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[et.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,a){n.load(is.resolveURL(t.uri,i.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let a=Ph[i.type],o=Ar[i.componentType],l=i.normalized===!0,c=new o(i.count*a);return Promise.resolve(new Qe(c,a,l))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],l=Ph[i.type],c=Ar[i.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,d=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,p=i.normalized===!0,x,g;if(f&&f!==u){let m=Math.floor(d/f),_="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+m+":"+i.count,b=t.cache.get(_);b||(x=new c(o,m*f,i.count*f/h),b=new aa(x,f/h),t.cache.add(_,b)),g=new oa(b,l,d%f/h,p)}else o===null?x=new c(i.count*l):x=new c(o,d,i.count*l),g=new Qe(x,l,p);if(i.sparse!==void 0){let m=Ph.SCALAR,_=Ar[i.sparse.indices.componentType],b=i.sparse.indices.byteOffset||0,y=i.sparse.values.byteOffset||0,I=new _(a[1],b,i.sparse.count*m),A=new c(a[2],y,i.sparse.count*l);o!==null&&(g=new Qe(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let R=0,E=I.length;R<E;R++){let M=I[R];if(g.setX(M,A[R*l]),l>=2&&g.setY(M,A[R*l+1]),l>=3&&g.setZ(M,A[R*l+2]),l>=4&&g.setW(M,A[R*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=p}return g})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let l=n.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){let i=this,r=this.json,a=r.textures[e],o=r.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let d=(r.samplers||{})[a.sampler]||{};return h.magFilter=Qf[d.magFilter]||St,h.minFilter=Qf[d.minFilter]||ln,h.wrapS=e0[d.wrapS]||cn,h.wrapT=e0[d.wrapT]||cn,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==sn&&h.minFilter!==St,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let a=i.images[e],o=self.URL||self.webkitURL,l=a.uri||"",c=!1;if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(u){c=!0;let d=new Blob([u],{type:a.mimeType});return l=o.createObjectURL(d),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(l).then(function(u){return new Promise(function(d,f){let p=d;t.isImageBitmapLoader===!0&&(p=function(x){let g=new $t(x);g.needsUpdate=!0,d(g)}),t.load(is.resolveURL(u,r.path),p,void 0,f)})}).then(function(u){return c===!0&&o.revokeObjectURL(l),Pi(u,a),u.userData.mimeType=a.mimeType||ry(a.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[et.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[et.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let l=r.associations.get(a);a=r.extensions[et.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,l)}}return i!==void 0&&(a.colorSpace=i),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new ha,hn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new ca,hn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(i||r||a){let o="ClonedMaterial:"+n.uuid+":";i&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),r&&(l.vertexColors=!0),a&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return pt}loadMaterial(e){let t=this,n=this.json,i=this.extensions,r=n.materials[e],a,o={},l=r.extensions||{},c=[];if(l[et.KHR_MATERIALS_UNLIT]){let u=i[et.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),c.push(u.extendParams(o,r,t))}else{let u=r.pbrMetallicRoughness||{};if(o.color=new ue(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],rn),o.opacity=d[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",u.baseColorTexture,Ct)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=Nt);let h=r.alphaMode||Lh.OPAQUE;if(h===Lh.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===Lh.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==Mt&&(c.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new Me(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;o.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&a!==Mt&&(c.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==Mt){let u=r.emissiveFactor;o.emissive=new ue().setRGB(u[0],u[1],u[2],rn)}return r.emissiveTexture!==void 0&&a!==Mt&&c.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,Ct)),Promise.all(c).then(function(){let u=new a(o);return r.name&&(u.name=r.name),Pi(u,r),t.associations.set(u,{materials:e}),r.extensions&&Cs(i,u,r),u})}createUniqueName(e){let t=vt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function r(o){return n[et.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return t0(l,o,t)})}let a=[];for(let o=0,l=e.length;o<l;o++){let c=e[o],h=sy(c),u=i[h];if(u)a.push(u.promise);else{let d;c.extensions&&c.extensions[et.KHR_DRACO_MESH_COMPRESSION]?d=r(c):d=t0(new dt,c,t),i[h]={primitive:c,promise:d},a.push(d)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,i=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let l=0,c=a.length;l<c;l++){let h=a[l].material===void 0?ty(this.cache):this.getDependency("material",a[l].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let f=0,p=h.length;f<p;f++){let x=h[f],g=a[f],m,_=c[f];if(g.mode===Pn.TRIANGLES||g.mode===Pn.TRIANGLE_STRIP||g.mode===Pn.TRIANGLE_FAN||g.mode===void 0)m=r.isSkinnedMesh===!0?new bo(x,_):new Ae(x,_),m.isSkinnedMesh===!0&&m.normalizeSkinWeights(),g.mode===Pn.TRIANGLE_STRIP?m.geometry=Ch(m.geometry,Uo):g.mode===Pn.TRIANGLE_FAN&&(m.geometry=Ch(m.geometry,pa));else if(g.mode===Pn.LINES)m=new To(x,_);else if(g.mode===Pn.LINE_STRIP)m=new gr(x,_);else if(g.mode===Pn.LINE_LOOP)m=new Eo(x,_);else if(g.mode===Pn.POINTS)m=new xr(x,_);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(m.geometry.morphAttributes).length>0&&iy(m,r),m.name=t.createUniqueName(r.name||"mesh_"+e),Pi(m,r),g.extensions&&Cs(i,m,g),t.assignFinalMaterial(m),u.push(m)}for(let f=0,p=u.length;f<p;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return r.extensions&&Cs(i,u[0],r),u[0];let d=new Ut;r.extensions&&Cs(i,d,r),t.associations.set(d,{meshes:e});for(let f=0,p=u.length;f<p;f++)d.add(u[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Tt(Sf.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new Jn(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Pi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),a=i,o=[],l=[];for(let c=0,h=a.length;c<h;c++){let u=a[c];if(u){o.push(u);let d=new Pe;r!==null&&d.fromArray(r.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Mo(o,l)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,a=[],o=[],l=[],c=[],h=[];for(let u=0,d=i.channels.length;u<d;u++){let f=i.channels[u],p=i.samplers[f.sampler],x=f.target,g=x.node,m=i.parameters!==void 0?i.parameters[p.input]:p.input,_=i.parameters!==void 0?i.parameters[p.output]:p.output;x.node!==void 0&&(a.push(this.getDependency("node",g)),o.push(this.getDependency("accessor",m)),l.push(this.getDependency("accessor",_)),c.push(p),h.push(x))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let d=u[0],f=u[1],p=u[2],x=u[3],g=u[4],m=[];for(let _=0,b=d.length;_<b;_++){let y=d[_],I=f[_],A=p[_],R=x[_],E=g[_];if(y===void 0)continue;y.updateMatrix&&y.updateMatrix();let M=n._createAnimationTracks(y,I,A,R,E);if(M)for(let v=0;v<M.length;v++)m.push(M[v])}return new Co(r,void 0,m)})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=i.weights.length;l<c;l++)o.morphTargetInfluences[l]=i.weights[l]}),a})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=i.children||[];for(let c=0,h=o.length;c<h;c++)a.push(n.getDependency("node",o[c]));let l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(a),l]).then(function(c){let h=c[0],u=c[1],d=c[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,ay)});for(let f=0,p=u.length;f<p;f++)h.add(u[f]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?i.createUniqueName(r.name):"",o=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),r.camera!==void 0&&o.push(i.getDependency("camera",r.camera).then(function(c){return i._getNodeRef(i.cameraCache,r.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let h;if(r.isBone===!0?h=new la:c.length>1?h=new Ut:c.length===1?h=c[0]:h=new Et,h!==c[0])for(let u=0,d=c.length;u<d;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=a),Pi(h,r),r.extensions&&Cs(n,h,r),r.matrix!==void 0){let u=new Pe;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);return i.associations.has(h)||i.associations.set(h,{}),i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,r=new Ut;n.name&&(r.name=i.createUniqueName(n.name)),Pi(r,n),n.extensions&&Cs(t,r,n);let a=n.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(i.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let h=0,u=l.length;h<u;h++)r.add(l[h]);let c=h=>{let u=new Map;for(let[d,f]of i.associations)(d instanceof hn||d instanceof $t)&&u.set(d,f);return h.traverse(d=>{let f=i.associations.get(d);f!=null&&u.set(d,f)}),u};return i.associations=c(r),r})}_createAnimationTracks(e,t,n,i,r){let a=[],o=e.name?e.name:e.uuid,l=[];as[r.path]===as.weights?e.traverse(function(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}):l.push(o);let c;switch(as[r.path]){case as.weights:c=Ei;break;case as.rotation:c=Ai;break;case as.position:case as.scale:c=Ri;break;default:switch(n.itemSize){case 1:c=Ei;break;case 2:case 3:default:c=Ri;break}break}let h=i.interpolation!==void 0?ey[i.interpolation]:ur,u=this._getArrayFromAccessor(n);for(let d=0,f=l.length;d<f;d++){let p=new c(l[d]+"."+as[r.path],t.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(p),a.push(p)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=su(t.constructor),i=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof Ai?nu:Yo;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function oy(s,e,t){let n=e.attributes,i=new pn;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(i.set(new F(l[0],l[1],l[2]),new F(c[0],c[1],c[2])),o.normalized){let h=su(Ar[o.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new F,l=new F;for(let c=0,h=r.length;c<h;c++){let u=r[c];if(u.POSITION!==void 0){let d=t.json.accessors[u.POSITION],f=d.min,p=d.max;if(f!==void 0&&p!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(p[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(p[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(p[2]))),d.normalized){let x=su(Ar[d.componentType]);l.multiplyScalar(x)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(o)}s.boundingBox=i;let a=new Mn;i.getCenter(a.center),a.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=a}function t0(s,e,t){let n=e.attributes,i=[];function r(a,o){return t.getDependency("accessor",a).then(function(l){s.setAttribute(o,l)})}for(let a in n){let o=iu[a]||a.toLowerCase();o in s.attributes||i.push(r(n[a],o))}if(e.indices!==void 0&&!s.index){let a=t.getDependency("accessor",e.indices).then(function(o){s.setIndex(o)});i.push(a)}return tt.workingColorSpace!==rn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${tt.workingColorSpace}" not supported.`),Pi(s,e),oy(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?ny(s,e.targets,t):s})}var au={};function ly(s){let e=atob(s),t=new Uint8Array(e.length);for(let n=0;n<e.length;n++)t[n]=e.charCodeAt(n);return t.buffer}function i0(s){let e=typeof window!="undefined"&&window.SKY_MODELS||{},t=new qo,n=Object.entries(e).map(([i,r])=>new Promise(a=>{try{t.parse(ly(r.b64),"",l=>{let c=l.scene;r.rotY&&(c.rotation.y=r.rotY*Math.PI/180),r.rotX&&(c.rotation.x=r.rotX*Math.PI/180),c.updateMatrixWorld(!0);let h=new pn().setFromObject(c),u=h.getSize(new F),d=h.getCenter(new F),p=(s(i)||15)/Math.max(u.z,1e-6)*(r.scale||1),x=new Ut;c.position.sub(d),x.add(c),x.scale.setScalar(p),c.traverse(g=>{g.isMesh&&(g.frustumCulled=!0,g.material&&(g.material.side=Rn))}),au[i]={holder:x,half:u.z*p/2,width:u.x*p,tint:r.tint!==!1&&r.tint}},()=>a())}catch{}setTimeout(a,8e3);let o=setInterval(()=>{au[i]&&(clearInterval(o),a())},30)}));return Promise.all(n)}function s0(s,e){let t=au[s];if(!t)return null;let n=t.holder.clone(!0);return t.tint&&e&&n.traverse(i=>{i.isMesh&&i.material&&!i.material.map&&(i.material=i.material.clone(),i.material.color.setHex(e[0]))}),{object:n,half:t.half,width:t.width}}var Ko=[{id:"noise",name:"Procedural noise",min:1,desc:"Ground colours blended by layered noise instead of flat paint."},{id:"maps",name:"Normal & roughness maps",min:1,desc:"Rock cracks, soil grain, panel lines and rivets."},{id:"parallax",name:"Parallax occlusion",min:2,desc:"Real depth in the ground when you fly low."},{id:"paint",name:"Clearcoat flake paint",min:1,desc:"Metal flake under lacquer on the jets."},{id:"reflect",name:"Planar reflections",min:2,desc:"The sea mirrors the islands and your jet."},{id:"shadow",name:"Soft shadows",min:1,desc:"Jet shadows, mountain shadows and drifting cloud shadows."},{id:"ao",name:"Ambient occlusion",min:1,desc:"Darker valleys and creases. High adds a screen-space pass."},{id:"leaf",name:"Leaf translucency",min:1,desc:"Trees and scrub that glow when the sun is behind them."},{id:"ripple",name:"Ripple simulation",min:2,desc:"Low passes, bullets and bombs push real waves across the sea."},{id:"smoke",name:"Volumetric smoke",min:1,desc:"Smoke and explosions lit by the sun."},{id:"clouds",name:"Volumetric clouds",min:2,desc:"Ray-marched clouds you can fly through."},{id:"rays",name:"God rays",min:2,desc:"Shafts of light around the sun."},{id:"haze",name:"Heat haze",min:2,desc:"Hot exhaust bends the view behind the engines."},{id:"mblur",name:"Per-object motion blur",min:2,desc:"The world streaks past while your jet stays sharp."},{id:"bloom",name:"Bloom",min:2,desc:"Glow on afterburners, tracers and the sun."},{id:"grade",name:"Colour grade",min:0,desc:"A different film look for each time of day."}];function Jo(s){let e=s.quality,t=s.fx||{},n={q:e};for(let i of Ko)n[i.id]=t[i.id]===void 0?e>=i.min:!!t[i.id];return n.post=n.clouds||n.rays||n.haze||n.mblur||n.bloom,n}var Te={q:1,post:!1};function cu(s){for(let e of Object.keys(Te))delete Te[e];return Object.assign(Te,Jo(s)),Te}var hu=`
vec3 filmTone(vec3 c){ // ACES fit (Narkowicz)
  c *= 0.72; return clamp((c*(2.51*c+0.03))/(c*(2.43*c+0.59)+0.14), 0.0, 1.0);
}
vec3 filmGrade(vec3 c, vec3 lift, vec3 gain, float sat, float con){
  c = c*gain + lift*(1.0-c)*(1.0-c);
  float l = dot(c, vec3(0.2126,0.7152,0.0722));
  c = mix(vec3(l), c, sat);
  return clamp(mix(c, c*c*(3.0-2.0*c), con), 0.0, 1.0);
}`;Xe.tonemapping_pars_fragment=Xe.tonemapping_pars_fragment.replace(/vec3 CustomToneMapping\( vec3 color \) \{[^}]*\}/,`${hu}
vec3 CustomToneMapping( vec3 color ) { float k=floor(toneMappingExposure/10.0); vec3 c=filmTone(color*(toneMappingExposure-k*10.0)); if(k<0.5) return c;
    if(k<1.5) return filmGrade(c,vec3(0.004,0.008,0.016),vec3(1.02,1.0,0.98),1.1,0.22); if(k<2.5) return filmGrade(c,vec3(0.0,0.004,0.012),vec3(1.02,1.0,0.98),1.12,0.25);
    if(k<3.5) return filmGrade(c,vec3(0.010,0.006,0.020),vec3(1.05,1.0,0.95),1.12,0.22); if(k<4.5) return filmGrade(c,vec3(0.012,0.004,0.026),vec3(1.06,0.98,0.95),1.15,0.25);
    return filmGrade(c,vec3(0.004,0.008,0.014),vec3(0.98,1.0,1.03),0.95,0.2); }`);var cy=["","day","dawn","dusk","overcast"];function o0(s){let e=s?Rr[s].exp:1;return Te.grade?(s?cy.indexOf(s)+1:1)*10+e:e}var Ma=Math.PI/180,Zo=(s,e,t)=>({dir:[Math.cos(e*Ma)*Math.cos(s*Ma),Math.sin(e*Ma),Math.cos(e*Ma)*Math.sin(s*Ma)],...t}),Rr={day:Zo(37,52,{gain:8.5,sun:3.3,haze:1,mie:1,grey:0,cover:.44,exp:1.18,lift:[0,.004,.012],gainC:[1.02,1,.98],sat:1.12,con:.25}),dawn:Zo(27,13,{gain:9.5,sun:4,haze:1.2,mie:1.4,grey:0,cover:.46,exp:1.05,lift:[.01,.006,.02],gainC:[1.05,1,.95],sat:1.12,con:.22}),dusk:Zo(200,8,{gain:8.5,sun:4.6,haze:1.3,mie:1.5,grey:0,cover:.44,exp:1.08,lift:[.012,.004,.026],gainC:[1.06,.98,.95],sat:1.15,con:.25}),overcast:Zo(45,48,{gain:9,sun:1.5,haze:1.9,mie:3,grey:.82,cover:.62,exp:1.02,lift:[.004,.008,.014],gainC:[.98,1,1.03],sat:.95,con:.2})},hy=[58e-7,135e-7,331e-7],uy=[65e-8,188e-8,85e-9],dy=4e-6,r0=6371e3,a0=6451e3,Pt={uSky:{value:null},uSunDir:{value:new F(0,1,0)},uSunCol:{value:new ue(1,1,1)},uSunAz:{value:0},uHaze:{value:new F(1/15e3,1/1900,0)},uTime:{value:0}};function fy(s,e){let t=[0,r0+1e3,0],n=t[1]*s[1],i=-n+Math.sqrt(n*n-(t[1]*t[1]-a0*a0)),r=0,a=0,o=0,l=40,c=i/l;for(let h=0;h<l;h++){let u=(h+.5)*c,d=s[0]*u,f=t[1]+s[1]*u,p=s[2]*u,x=Math.hypot(d,f,p)-r0;r+=Math.exp(-x/8e3)*c,a+=Math.exp(-x/1200)*c,o+=Math.max(0,1-Math.abs(x-25e3)/15e3)*c}return hy.map((h,u)=>Math.exp(-(h*r+dy*e*1.1*a+uy[u]*o)))}var py="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",Is={scene:new Cn,cam:new Jn(-1,1,1,-1,0,1),mesh:null};Is.mesh=new Ae(new gn(2,2));Is.mesh.frustumCulled=!1;Is.scene.add(Is.mesh);function si(s,e,t={}){return new wt({vertexShader:py,fragmentShader:s,uniforms:e,depthTest:!1,depthWrite:!1,toneMapped:!1,...t})}function ri(s,e,t){let n=s.getRenderTarget(),i=s.autoClear;Is.mesh.material=e,s.autoClear=!1,s.setRenderTarget(t),s.render(Is.scene,Is.cam),s.setRenderTarget(n),s.autoClear=i}var my=`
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
}`,jo=null;function l0(s,e,t){jo||(jo=new bt(256,160,{type:qt,wrapS:cn,minFilter:St,depthBuffer:!1,generateMipmaps:!1}));let n=Math.asin(e.dir[1]),i=si(my,{uEl:{value:n},uMie:{value:e.mie},uGain:{value:e.gain},uGrey:{value:e.grey},uGround:{value:new ue(t)}});ri(s,i,jo),i.dispose();let r=fy(e.dir,e.mie),a=Math.max(...r);Pt.uSky.value=jo.texture,Pt.uSunDir.value.set(...e.dir),Pt.uSunAz.value=Math.atan2(e.dir[2],e.dir[0]),Pt.uSunCol.value.setRGB(...r.map(o=>Math.pow(o/a,.62))).lerp(new ue(.95,.98,1),e.grey),Pt.uHaze.value.set(e.haze/21e3,1/2100,e.grey)}var Li=`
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
#endif`;function ai(s,e="",t=!1){let n=s.onBeforeCompile;return s.fog=!1,s.onBeforeCompile=(i,r)=>{n&&n(i,r),Object.assign(i.uniforms,Pt),/varying vec3 vWPos;/.test(i.vertexShader)||(i.vertexShader=`varying vec3 vWPos;
`+i.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
        { vec4 wp_ = vec4(transformed,1.0);
        #ifdef USE_INSTANCING
          wp_ = instanceMatrix*wp_;
        #endif
        vWPos = (modelMatrix*wp_).xyz; }`),i.fragmentShader=`varying vec3 vWPos;
`+i.fragmentShader),t&&(i.vertexShader=`varying vec4 vAe;
`+i.vertexShader.replace("#include <common>",`#include <common>
`+Li).replace(/(vWPos = \(modelMatrix\*wp_\)\.xyz; \})/,`$1
vAe = aerial(vWPos,cameraPosition);`),i.fragmentShader=`varying vec4 vAe;
`+i.fragmentShader),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
`+Li).replace("#include <opaque_fragment>",`#include <opaque_fragment>
{ vec4 ae_=`+(t?"vAe":"aerial(vWPos,cameraPosition)")+"; gl_FragColor.rgb=gl_FragColor.rgb*ae_.a+ae_.rgb*gl_FragColor.a; }")},s.customProgramCacheKey=()=>"atmos"+e,s}var Sa=`
varying vec2 vUv; uniform float uSeed;
float h1(vec2 p){ vec3 q=fract(vec3(p.xyx)*0.1031+uSeed*0.017); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
vec2 h2(vec2 p){ return vec2(h1(p),h1(p+71.7)); }
float vn(vec2 p,float f){ vec2 i=floor(p),u=fract(p); u=u*u*(3.0-2.0*u);
  return mix(mix(h1(mod(i,f)),h1(mod(i+vec2(1,0),f)),u.x),mix(h1(mod(i+vec2(0,1),f)),h1(mod(i+vec2(1,1),f)),u.x),u.y); }
float fbm(vec2 uv,float f){ float s=0.0,a=0.5; for(int i=0;i<6;i++){ s+=a*vn(uv*f,f); f*=2.0; a*=0.5; } return s; }
vec2 cell(vec2 uv,float f){ vec2 p=uv*f,i=floor(p); float a=9.0,b=9.0; for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){ vec2 c=vec2(x,y); float d=length(c+h2(mod(i+c,f))-fract(p)); if(d<a){b=a;a=d;}else b=min(b,d);} return vec2(a,b); }
`,ou=s=>`void main(){ float e=1.0/512.0; float c=H(vUv), x=H(vUv+vec2(e,0.0))-c, y=H(vUv+vec2(0.0,e))-c;
  vec2 n=clamp(-vec2(x,y)*${s.toFixed(1)},-1.0,1.0); gl_FragColor=vec4(n*0.5+0.5, clamp(c,0.0,1.0), R(vUv,c)); }`,gy={ground:Sa+"float H(vec2 u){ float a=fbm(u,6.0), b=1.0-smoothstep(0.0,0.5,cell(u+a*0.05,22.0).x); return a*0.75+b*0.18+fbm(u+0.3,40.0)*0.16; } float R(vec2 u,float c){ return 0.7+0.3*fbm(u,18.0); }"+ou(14),rock:Sa+"float H(vec2 u){ vec2 w=u+vec2(fbm(u,5.0),fbm(u+0.5,5.0))*0.10; vec2 c=cell(w,7.0), d=cell(w+0.2,19.0); float k=smoothstep(0.0,0.10,c.y-c.x)*0.35+smoothstep(0.0,0.14,d.y-d.x)*0.16; return k+fbm(u,9.0)*0.5; } float R(vec2 u,float c){ return smoothstep(0.2,0.75,c); }"+ou(11),water:Sa+"float H(vec2 u){ float a=1.0-abs(2.0*fbm(u,5.0)-1.0), b=1.0-abs(2.0*fbm(u+0.37,9.0)-1.0); return a*a*0.55+b*b*0.35; } float R(vec2 u,float c){ return c; }"+ou(9),noise:Sa+"void main(){ vec2 u=vUv; float a=fbm(u,4.0),b=fbm(u+0.31,8.0),c=fbm(u+0.67,16.0); vec2 w=cell(u+a*0.08,9.0); gl_FragColor=vec4(a,b,c,1.0-w.x); }",cloud:Sa+`float dn(vec2 u,float s){ vec2 c=(u-0.5)*vec2(1.0,1.75)+vec2(0.0,0.16); float n=fbm(u*0.5+s,7.0), b=0.0;
      for(int i=0;i<7;i++){ vec2 q=vec2((float(i)-3.0)*0.115,-0.02+0.07*h1(vec2(float(i),s*9.0))); b=max(b,1.0-length((u-0.5)-q)/(0.10+0.13*h1(vec2(s*7.0,float(i))))*1.0); }
      return smoothstep(0.02,0.42,b*1.15+(n-0.5)*1.15-0.12)*smoothstep(0.5,0.40,length(u-0.5))*smoothstep(0.16,0.34,u.y+(n-0.5)*0.12); }
    void main(){ vec2 t=vUv*2.0; float s=floor(t.x)+floor(t.y)*2.0+1.0; vec2 u=fract(t); float d=dn(u,s), o=0.0; for(int i=1;i<9;i++) o+=dn(u+vec2(0.0,0.03*float(i)),s); gl_FragColor=vec4(d,exp(-o*0.30),fbm(u,12.0),1.0); }`},lu={};function Cr(s,e){if(lu[e])return lu[e].texture;let t=e==="noise"?256:512,n=lu[e]=new bt(t,t,{depthBuffer:!1,generateMipmaps:!0,minFilter:ln,magFilter:St});e!=="cloud"&&(n.texture.wrapS=n.texture.wrapT=cn),n.texture.anisotropy=Te.q>=2?4:1;let i=si(`precision highp float;
`+gy[e],{uSeed:{value:e.length}});return ri(s,i,n),i.dispose(),n.texture}var Xn=null;function c0(){if(Xn)return Xn;let s=512,e=new Float32Array(s*s).fill(1),t=document.createElement("canvas");t.width=t.height=s;let n=t.getContext("2d"),i=7,r=()=>(i=i*16807%2147483647)/2147483647;n.fillStyle="#fff",n.fillRect(0,0,s,s);let a=[],o=(d,f,p,x,g)=>{if(g===0||p<90&&x<90){a.push([d,f,p,x]);return}if(p>x?r()<.8:r()<.2){let m=Math.round(p*(.35+r()*.3));o(d,f,m,x,g-1),o(d+m,f,p-m,x,g-1)}else{let m=Math.round(x*(.35+r()*.3));o(d,f,p,m,g-1),o(d,f+m,p,x-m,g-1)}};o(0,0,s,s,5);let l=new Float32Array(s*s);for(let[d,f,p,x]of a){let g=r();for(let m=f;m<f+x;m++)for(let _=d;_<d+p;_++)l[m*s+_]=g;n.strokeStyle="#555",n.lineWidth=2.4,n.strokeRect(d+.5,f+.5,p,x),n.fillStyle="#9a9a9a";for(let m=d+8;m<d+p-4;m+=11)n.fillRect(m,f+6,2,2),n.fillRect(m,f+x-7,2,2);for(let m=f+8;m<f+x-4;m+=11)n.fillRect(d+6,m,2,2),n.fillRect(d+p-7,m,2,2);r()<.35&&p>60&&x>40&&(n.strokeStyle="#777",n.lineWidth=1.6,n.strokeRect(d+p*.3,f+x*.3,p*.35,x*.35))}let c=n.getImageData(0,0,s,s).data;for(let d=0;d<s*s;d++)e[d]=c[d*4]/255;let h=new Uint8Array(s*s*4),u=(d,f)=>e[(f+s)%s*s+(d+s)%s];for(let d=0;d<s;d++)for(let f=0;f<s;f++){let p=d*s+f,x=(u(f+1,d)-u(f-1,d))*.9,g=(u(f,d+1)-u(f,d-1))*.9,m=r();h[p*4]=127-x*110,h[p*4+1]=127-g*110,h[p*4+2]=Math.min(255,(.35+.65*e[p])*(205+l[p]*38+m*10)),h[p*4+3]=110+l[p]*80+m*26}return Xn=new Qn(h,s,s,nn),Xn.wrapS=Xn.wrapT=cn,Xn.minFilter=ln,Xn.magFilter=St,Xn.generateMipmaps=!0,Xn.anisotropy=4,Xn.needsUpdate=!0,Xn}function xy(s,e){s.lineJoin="round",s.lineWidth=5,s.strokeStyle="#10141a",s.fillStyle="#f4d23c";let t=n=>{s.beginPath(),n.forEach(([i,r],a)=>a?s.lineTo(i,r):s.moveTo(i,r)),s.closePath(),s.stroke(),s.fill()};if(e==="star"){let n=[];for(let i=0;i<10;i++){let r=-Math.PI/2+i*Math.PI/5,a=i%2?11:27;n.push([32+Math.cos(r)*a,33+Math.sin(r)*a])}t(n)}else if(e==="bolt")t([[38,4],[14,36],[29,36],[22,60],[50,26],[34,26]]);else if(e==="chevron")for(let n of[12,30])t([[8,n+14],[32,n],[56,n+14],[56,n+24],[32,n+10],[8,n+24]]);else if(e==="talon"){s.fillStyle="#e8edf2";for(let n of[14,30,46])t([[n-6,6],[n+6,6],[n+4,40],[n-4,58]])}else if(e==="skull"){s.fillStyle="#eef0f2",s.beginPath(),s.arc(32,27,19,0,Math.PI*2),s.stroke(),s.fill(),s.beginPath(),s.rect(22,38,20,16),s.stroke(),s.fill(),s.fillStyle="#10141a",s.beginPath(),s.arc(24,27,5.5,0,Math.PI*2),s.arc(40,27,5.5,0,Math.PI*2),s.fill(),s.fillRect(30,34,4,6);for(let n of[27,32,37])s.fillRect(n-.8,44,1.6,10)}}var uu={};function Kt(s,e=30){let t=s+":"+e;if(!uu[t]){let n=e<=5?.95:e>=50?.32:.5,i=e<=5?0:e>=50?.85:.45;uu[t]=ai(new pt({color:s,roughness:n,metalness:i,side:Nt}))}return uu[t]}var vy={sea:"camo",forest:"camo",desert:"camo",aggdesert:"camo",aggressor:"camo",flanker:"splinter",splinter:"splinter",arctic:"splinter",tiger:"tiger",blueang:"display",redarrow:"display",navyhv:"squad",jolly:"squad",crimson:"squad",chrome:"squad",violet:"squad",gold:"squad",navy:"squad"},yy=new Set(["display","tiger"]),_y=new Set([13938487,13620956,10693162,5914511]),du=new Map;function by(s,e,t,n){let i=n?Te.q>=2?1536:1024:512,r=(Te.maps?"m":"")+(Te.paint?"p":"")+(Te.q>=2&&n?"h":""),a=[s,e,t,i,r].join(),o=Kf(s,e,t,i);if(du.has(a)){let d=du.get(a);return d.map=o,d}let l=_y.has(e[0]),c=yy.has(t)||l,h=Te.paint&&Te.q>=2&&n,u=new(h?un:pt)({map:o,roughness:c?.36:.6,metalness:l?.8:c?.35:.25,side:Nt});return h&&(u.clearcoat=c?1:.22,u.clearcoatRoughness=c?.06:.38),u.defines={...u.defines,...Te.maps?{RELIEF:""}:{},...Te.paint?{FLAKE:c?"0.16":"0.045"}:{}},u.onBeforeCompile=d=>{d.uniforms.uSkin={value:c0()},d.vertexShader=`varying vec3 vOP;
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
        #endif`)},ai(u,"skin2"+r+h+c),du.set(a,u),u}var h0={},Qo=(s,e)=>h0[s]||(h0[s]=e()),u0=s=>Qo("p"+s,()=>ai({metal:()=>new pt({vertexColors:!0,roughness:.42,metalness:.75,side:Nt}),dark:()=>new pt({vertexColors:!0,roughness:.9,metalness:.1,side:Nt,envMapIntensity:.35}),store:()=>new pt({vertexColors:!0,roughness:.5,metalness:.15,side:Nt}),cock:()=>new pt({vertexColors:!0,roughness:.75,metalness:.05,side:Nt}),glassb:()=>new pt({color:1054236,roughness:.05,metalness:.9}),glassGold:()=>new pt({color:9069600,roughness:.04,metalness:.95,envMapIntensity:1.5,transparent:!0,opacity:.6,depthWrite:!1}),glass:()=>new pt({color:4806239,roughness:.04,metalness:.95,envMapIntensity:1.5,transparent:!0,opacity:.5,depthWrite:!1}),glassFar:()=>new pt({color:1844267,roughness:.07,metalness:.9,envMapIntensity:1.2})}[s](),s)),My=new Mt({color:new ue(1.9,.62,.2),side:Nt,fog:!1}),Sy=new Mt({vertexColors:!0,fog:!1}),wy=new wt({uniforms:{uTime:Pt.uTime},transparent:!0,depthWrite:!1,side:Nt,blending:Kn,fog:!1,vertexShader:"varying float vZ, vL, vF; varying vec2 vA; void main(){ vZ=position.z; vL=length(modelMatrix[2].xyz); vA=position.xy; vec4 mv=modelViewMatrix*vec4(position,1.0); vec3 n=normalize(normalMatrix*normal); vF=abs(dot(n,normalize(mv.xyz))); gl_Position=projectionMatrix*mv; }",fragmentShader:`varying float vZ, vL, vF; varying vec2 vA; uniform float uTime;
    void main(){ float ab=smoothstep(2.0,5.0,vL), z=vZ*vL, t=uTime*38.0, fl=0.86+0.14*sin(t+z*2.3)*sin(t*0.61-z*1.7+atan(vA.y,vA.x)*2.0), d=pow(0.5+0.5*cos(z*3.1-0.5),7.0)*exp(-z*0.24);
      float body=pow(max(1.0-vZ,0.0),1.25), core=pow(vF,2.2)*pow(max(1.0-vZ*1.25,0.0),0.8);
      vec3 c=vec3(1.9,0.72,0.20)*body*pow(vF,1.1)*fl+mix(vec3(0.6,0.35,0.2),vec3(3.6,2.5,1.5),ab)*core*fl+vec3(2.6,2.1,1.6)*d*ab*vF*vF+vec3(0.2,0.45,1.5)*exp(-z*1.4)*vF*0.6*ab;
      gl_FragColor=vec4(c,1.0);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`}),Ty=(s,e)=>Qo(`f${s.toFixed(2)}_${e.toFixed(2)}`,()=>{let t=[];for(let i=0;i<=12;i++){let r=i/12;t.push(new Me(Math.max(.001,r<.12?.94+r*1.2:1.084*(1-Math.pow((r-.12)/.88,1.6))),r))}let n=new Ao(t,16);return n.rotateX(Math.PI/2),n.scale(s,e,1),n.computeVertexNormals(),n}),fu=new Map;function Ey(s,e,t,n,i){let r=[s,e,t,n,i].join(),a=i?512:256;if(fu.has(r))return fu.get(r);let o=document.createElement("canvas");o.width=o.height=a;let l=o.getContext("2d");l.scale(a/512,a/512);let c=e?"rgba(236,240,243,0.86)":"rgba(26,29,34,0.84)";if(l.lineWidth=12,l.strokeStyle=l.fillStyle=t?"rgba(176,34,28,0.92)":c,t)l.beginPath(),l.moveTo(128,18),l.lineTo(238,128),l.lineTo(128,238),l.lineTo(18,128),l.closePath(),l.fill(),l.fillStyle="rgba(240,226,190,0.95)",l.beginPath(),l.moveTo(128,74),l.lineTo(182,128),l.lineTo(128,182),l.lineTo(74,128),l.closePath(),l.fill();else{l.beginPath(),l.arc(128,128,104,0,7),l.stroke();for(let d of[84,128,172])l.beginPath(),l.moveTo(d-17,58+Math.abs(d-128)*.35),l.lineTo(d+17,58+Math.abs(d-128)*.35),l.lineTo(d+6,196-Math.abs(d-128)*.5),l.closePath(),l.fill()}n&&n!=="none"&&(l.save(),l.translate(256,0),l.scale(4,4),xy(l,n),l.restore()),l.fillStyle=c,l.font='700 236px "Arial Narrow", "Roboto Condensed", Arial, sans-serif',l.textAlign="center",l.textBaseline="middle",l.fillText(s,256,394,480),l.globalCompositeOperation="destination-out";for(let d=0;d<260;d++)l.fillStyle=`rgba(0,0,0,${Math.random()*.5})`,l.fillRect(Math.random()*512,Math.random()*512,Math.random()*16,1.5);let h=new ti(o);h.colorSpace=Ct,h.anisotropy=4;let u=ai(new pt({map:h,transparent:!0,roughness:.6,metalness:.1,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2}),"mark");return fu.set(r,u),u}var Ay={ins:[0,.5,.5,1],emb:[.5,.5,1,1],num:[0,0,1,.5]},d0=(s,e)=>{let t=Math.min(1,Math.max(.001,(e-s[1])/(s[2]-s[1])));return 5*(.2969*Math.sqrt(t)-.126*t-.3516*t*t+.2843*t*t*t-.1036*t*t*t*t)*s[s.length-1]};function Ry(s,e){return Qo("m"+s.a.L+s.a.wing[0][1]+(e?"e":""),()=>{let t={body:[[],[],[]],wingR:[[],[],[]],wingL:[[],[],[]]},n=s.a.L/2,i=(p,x,g,m,_,b)=>{let[y,I,A]=t[p],R=y.length/3,E=Ay[x],M=m(-.5,0),v=m(.5,0),C=m(0,-.5),P=m(0,.5),N=[0,1,2].map(z=>v[z]-M[z]),L=[0,1,2].map(z=>P[z]-C[z]),V=(N[1]*L[2]-N[2]*L[1])*_+(N[2]*L[0]-N[0]*L[2])*b>0;for(let z=0;z<=g;z++)for(let K=0;K<=g;K++){let O=m(z/g-.5,K/g-.5);y.push(O[0],O[1],O[2]-n),I.push(E[0]+(E[2]-E[0])*(z/g),E[1]+(E[3]-E[1])*(K/g))}for(let z=0;z<g;z++)for(let K=0;K<g;K++){let O=R+z*(g+1)+K;V?A.push(O,O+g+1,O+1,O+1,O+g+1,O+g+2):A.push(O,O+1,O+g+1,O+1,O+g+2,O+g+1)}},r=(s.a.swing||{}).st||s.a.wing,a=r[r.length-1][0],o=s.a.big?2:1,l=a*(s.a.swing?.66:.62),c=Er(r,l),h=c[2]-c[1],u=Math.min(1.5*o,h*.44,a*.2),d=c[1]+h*.45;for(let[p,x,g]of[[1,1,"num"],[-1,1,"ins"],[1,-1,"ins"],[-1,-1,"num"]])i(p>0?"wingR":"wingL",g,6,(m,_)=>{let b=g==="num"?u*1.5:u,y=p*l+m*b*(x>0?1:-1),I=d-_*(g==="num"?u*.75:u),A=Er(r,Math.abs(y));return[y,A[3]+x*(d0(A,I)+.012),I]},0,x);for(let p of(s.a.fins||[]).slice(0,1))for(let x of[1,-1])for(let[g,m,_]of e?[["num",.3,.2],["emb",.6,.27]]:[["num",.42,.24]]){let b=p.st[p.st.length-1][0],y=p.cant*Math.PI/180,I=Math.min(b*_*(o>1?.8:1),1.6),A=Er(p.st,b*m),R=(A[1]+A[2])/2-(A[2]-A[1])*.04;i("body",g,4,(E,M)=>{let v=g==="num"?I*2:I,C=b*m+M*I,P=R-x*E*v,N=Er(p.st,C),L=d0(N,P)+.014;return[x*(p.x+Math.sin(y)*C+Math.cos(y)*L),p.y+Math.cos(y)*C-Math.sin(y)*L,P]},x*Math.cos(y),-Math.sin(y))}if(!s.a.big){let p=s.a.canopy[0][0]*1.05+.5;for(let x of[1,-1])i("body","num",4,(g,m)=>{let _=p-x*g*.72,b=s.bf(_),y=ii(b,1.62-m*.36/Math.max(.3,b[3]));return[x*(y[0]+.012),y[1],_]},x,0)}let f=([p,x,g])=>{let m=new dt;return m.setAttribute("position",new at(p,3)),m.setAttribute("uv",new at(x,2)),m.setIndex(g),m.computeVertexNormals(),m};return{body:f(t.body),wingR:f(t.wingR),wingL:f(t.wingL)}})}function Cy(s){return(As.find(e=>e.id===s)||As[0]).c}function pu(s,e){let t=s.userData.swing;if(t){let n=e*Math.PI/180;t[0].rotation.y=-n,t[1].rotation.y=n}}function Ps(s,e={}){let t=e.colors||Cy(e.paint),n=s.id,i=s.shape,r=!!e.hi,a=new Ut,o=[],l=e.pat||vy[e.paint]||"lowvis",c=(p,x,g=a)=>{let m=new Ae(p,x);return g.add(m),m},h=s0(n,t),u=Zf(n,r),d=u.geo,f=u.a.L/2;if(h)a.add(h.object),a.userData.real=!0;else{let p=by(n,t,l,r);c(d.skin,p);for(let I of["metal","dark","store","cock","glassb"])d[I]&&c(d[I],u0(I));if(d.glow&&c(d.glow,My),d.glass){let I=c(d.glass,u0(r&&!u.a.big?u.a.gold?"glassGold":"glass":"glassFar"));r&&!u.a.big&&(I.renderOrder=1)}let x=!!e.enemy,g=e.num||String(10+(n.charCodeAt(0)*7+n.length*13)%89),m=e.emblem&&e.emblem!=="none"?e.emblem:null,_=Ry(u,m),b=Ey(g,jf(t[0])<.36,x,m,r),y=[];if(u.swing){let{px:I,ps:A}=u.a.swing;a.userData.swing=u.swing.map((R,E)=>{let M=E?-1:1,v=new Ut;v.position.set(M*I,0,A-f);for(let C of[c(R,p,v),c(E?_.wingL:_.wingR,b,v)])C.position.set(-M*I,0,-(A-f));return a.add(v),y.push(v),v}),pu(a,12)}else c(_.wingR,b),c(_.wingL,b);if(c(_.body,b),r)for(let[I,A,R,E]of u.lights)c(Qo("lamp"+E,()=>{let v=new Ti(.055,8,6),C=v.attributes.position.count,P=new Float32Array(C*3);for(let N=0;N<C;N++)P.set(E?[3,.15,.1]:[.1,2.6,.7],N*3);return v.setAttribute("color",new Qe(P,3)),v}),Sy,y.length?y[E]:a).position.set(I-(y.length?y[E].position.x:0),A,R-f-(y.length?y[E].position.z:0))}for(let p of u.exits){let x=c(Ty(p.rx*(p.fan?.7:1),p.ry*(p.fan?.7:1)),wy);x.position.set(p.x,p.y,p.z),x.scale.z=.01,o.push(x)}return Te.shadow&&a.traverse(p=>{p.isMesh&&!o.includes(p)&&!p.material.transparent&&(p.castShadow=!0,p.receiveShadow=!0)}),a.userData.flames=o,a.userData.length=i.L,a}var mu={bomber:{id:"bomber",name:"B-52 Anvil",tier:3,shape:ga("bomber"),colors:[6122072,4871751,2896683],pat:"camo"},transport:{id:"transport",name:"VC-25 Sovereign",tier:3,shape:ga("transport"),colors:[15659766,14673387,2774952],pat:"squad"}};function el(s,e,t){let n=mu[s];return Ps(n,{colors:e||n.colors,pat:n.pat,enemy:t})}function At(s,e,t,n,i,r,a,o,l=0,c=0){let h=new Ae(new Zt(s,e,t),a);return h.position.set(n,i,r),h.rotation.set(c,l,0),o.add(h),h}function oi(s,e,t,n,i,r,a,o,l=0,c=0){let h=new Ae(new Qi(s,e,t,10),a);return h.position.set(n,i,r),h.rotation.set(l,0,c),o.add(h),h}var f0={truck:{hp:40,radius:9,name:"Truck"},tank:{hp:110,radius:10,name:"Tank"},aaa:{hp:70,radius:10,name:"AA Gun"},sam:{hp:90,radius:12,name:"SAM Site"},radar:{hp:120,radius:14,name:"Radar"},bunker:{hp:320,radius:18,name:"Bunker"},fuel:{hp:90,radius:16,name:"Fuel Depot"},hangar:{hp:260,radius:22,name:"Hangar"},core:{hp:700,radius:30,name:"Command Core"},ship:{hp:800,radius:45,name:"Warship"},cargo:{hp:420,radius:45,name:"Cargo Ship"}};function p0(s,e){let t=new Ut,n=Kt(e===1?7036998:4939627),i=Kt(2895667,50),r=Kt(10132114,5),a=Kt(e===1?11549230:3043248);switch(s){case"truck":At(5,3,5,0,2.2,-4,n,t),At(5.4,4,9,0,2.8,3.4,Kt(5595210),t);break;case"tank":At(8,2.6,13,0,1.6,0,n,t),At(5,2.2,6,0,3.8,.6,n,t),oi(.45,.45,9,0,4,-6,i,t,Math.PI/2);break;case"aaa":At(8,2,8,0,1,0,n,t),At(3.4,2.4,3.4,0,3,0,i,t),oi(.3,.3,9,.8,5.6,-2.4,i,t,Math.PI/3.2),oi(.3,.3,9,-.8,5.6,-2.4,i,t,Math.PI/3.2);break;case"sam":At(9,2.4,12,0,1.2,0,n,t);for(let o of[-2.4,-.8,.8,2.4])oi(.6,.6,10,o,5.6,-1,Kt(14212310),t,Math.PI/3.4);At(2,2,2,0,2.6,5,a,t);break;case"radar":At(8,5,8,0,2.5,0,n,t),oi(.5,.5,9,0,9,0,i,t);{let o=new Ae(new Ti(7,10,6,0,Math.PI*2,0,1),Kt(13685968));o.position.set(0,13,3),o.rotation.x=-Math.PI/2.6,t.add(o)}break;case"bunker":At(30,7,22,0,3.5,0,r,t),At(22,3,16,0,8.5,0,r,t),At(6,3,1,0,2,-11.2,i,t);break;case"fuel":for(let o of[-11,0,11])oi(5,5,9,o,4.5,0,Kt(13225939,60),t);At(34,1,14,0,.5,0,r,t);break;case"hangar":{let o=new Ae(new Qi(15,15,38,12,1,!1,0,Math.PI),Kt(8227471));o.rotation.set(Math.PI/2,0,Math.PI/2),o.position.y=0,t.add(o),At(26,9,1,0,4.5,-19,i,t)}break;case"core":{let o=new Ae(new Ti(26,14,8,0,Math.PI*2,0,Math.PI/2),r);t.add(o),At(70,6,50,0,3,0,Kt(7303017,5),t),oi(3,4,36,30,18,18,Kt(12105904),t),oi(3,4,36,-30,18,18,Kt(12105904),t),At(10,10,10,0,28,0,a,t)}break;case"ship":case"cargo":{let o=Kt(s==="ship"?6713980:8010544);At(18,9,110,0,2,0,o,t);let l=new Ae(new ws(9,26,4),o);if(l.rotation.set(-Math.PI/2,0,Math.PI/4),l.scale.set(1.4,1,.64),l.position.set(0,2,-67),t.add(l),s==="ship")At(12,10,26,0,11,6,Kt(8424598),t),At(7,9,9,0,20,4,Kt(8424598),t),oi(.5,.5,14,0,30,4,i,t),At(5,3,5,0,8,-34,i,t),oi(.5,.5,10,0,9.5,-40,i,t,Math.PI/2.4),At(5,3,5,0,8,40,i,t);else{At(14,16,16,0,14,40,Kt(14869210),t);for(let c=0;c<5;c++)At(14,7,12,0,9.5,-42+c*14,Kt([3829413,11883311,4885077,13214266,9080726][c]),t)}break}}return t}function Yt(s,e,t){let n=Math.imul(s,374761393)+Math.imul(e,668265263)+Math.imul(t,1442695041);return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967295}function m0(s,e,t){let n=Math.floor(s),i=Math.floor(e),r=s-n,a=e-i,o=r*r*(3-2*r),l=a*a*(3-2*a),c=Yt(n,i,t),h=Yt(n+1,i,t),u=Yt(n,i+1,t),d=Yt(n+1,i+1,t);return c+(h-c)*o+(u-c)*l+(c-h-u+d)*o*l}function ki(s,e,t,n=5){let i=0,r=.5,a=1,o=0;for(let l=0;l<n;l++)i+=r*m0(s*a,e*a,t+l*17),o+=r,r*=.5,a*=2.03;return i/o}var Di=(s,e,t)=>{let n=Math.min(1,Math.max(0,(t-s)/(e-s)));return n*n*(3-2*n)},g0=(s,e,t)=>s+(e-s)*t;function Lt(s){return 1500*Math.sin(s/2700)+600*Math.sin(s/950+1.3)}var wa={islands:{name:"Coral Archipelago",sizeX:36e3,sizeZ:36e3,nx:280,nz:280,water:!0,base:-40,baseColor:1925002,height(s,e,t){let n=(ki(s/9e3,e/9e3,t,5)-.5)*3e3;return n+=(ki(s/1500,e/1500,t+99,3)-.5)*160,n>0&&(n=n*.75+Math.pow(n/600,2)*260),n<0?Math.max(-40,n*.3):n},color(s,e,t){s<2?t.setHex(1925002):s<22?t.setHex(14272656):e>.75||s>900?t.setHex(8157810):t.setHex(5212741).lerp(tl.setHex(3105590),Di(100,600,s))}},desert:{name:"Red Mesa Desert",sizeX:36e3,sizeZ:36e3,nx:280,nz:280,water:!1,base:80,baseColor:13081182,height(s,e,t){let n=ki(s/8e3,e/8e3,t,5),i=80+n*380+(ki(s/900,e/900,t+5,2)-.5)*50,r=ki(s/5200,e/5200,t+31,3);return i+=Di(.56,.61,r)*(380+200*n),i},color(s,e,t){e>.9?t.setHex(9391920):t.setHex(13805413).lerp(tl.setHex(11888442),Di(260,700,s)),s>760&&t.lerp(tl.setHex(13208149),.6)}},mountains:{name:"Frostfang Range",sizeX:36e3,sizeZ:36e3,nx:280,nz:280,water:!1,base:150,baseColor:5005135,height(s,e,t){let n=ki(s/7e3,e/7e3,t,5),i=1-Math.abs(2*ki(s/5200,e/5200,t+7,4)-1);return 150+n*500+i*i*2100*Di(.25,.7,n)},color(s,e,t){s>1250&&e<1.3?t.setHex(15922680):e>.8||s>1e3?t.setHex(6251624):t.setHex(4153154).lerp(tl.setHex(7174758),Di(300,1e3,s))}},canyon:{name:"Serpent Gorge",sizeX:24e3,sizeZ:38e3,nx:240,nz:380,water:!1,base:950,baseColor:11101244,height(s,e,t){let n=950+(ki(s/3e3,e/3e3,t,4)-.5)*320,i=Math.abs(s-Lt(e)),r=Di(150,560,i+(ki(s/500,e/500,t+3,2)-.5)*160),a=60+Di(0,150,i)*40;return g0(a,n,r)},color(s,e,t){if(s<75)t.setHex(4030351);else if(s<110)t.setHex(9083482);else{let n=Math.floor(s/70)%3;t.setHex(n===0?11887162:n===1?13140044:10243888),e<.25&&s>800&&t.setHex(13210461)}}}},tl=new ue,Iy=new Pe,Py=new ue;var Ly={day:[12768490,1.3],dawn:[13024716,1.15],dusk:[12431044,1.1],overcast:[13029594,2.1]},gu={islands:{c:[13811600,7766863,3099183,8091244,5722696,9275774],h:[13,9,900,200],s:[.1,.26,.15,90],tree:"broad"},desert:{c:[14466178,13672550,11366980,10705466,12614740,13208924],h:[150,60,900,200],s:[.1,.24,.85,62],tree:"scrub"},mountains:{c:[6976334,5925958,2441262,6711918,4474700,15660025],h:[190,70,1120,170],s:[.16,.36,.25,120],tree:"pine"},canyon:{c:[8358997,12881758,10839359,11033658,12878938,12751455],h:[104,14,2400,100],s:[.08,.22,.72,74],tree:"scrub"}},li={uNoise:{value:null},uCover:{value:.5},uWind:{value:new Me},uCloudY:{value:new Me(2300,3500)}};var Ta=`
uniform sampler2D uNoise; uniform float uCover; uniform vec2 uWind, uCloudY;
float cloudCov(vec2 p){ p=mat2(0.83,0.56,-0.56,0.83)*p; float a=texture2D(uNoise,p/34000.0+uWind).r, b=texture2D(uNoise,p.yx/9100.0-uWind*1.7).g; return smoothstep(uCover,uCover+0.21,a*0.58+b*0.42); }`,ky=`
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
}`,Dy=`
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
}`;function Ny(s,e){let t=[],n=[],i=[],r=(l,c,h)=>{let u=l.index?l.toNonIndexed():l,d=u.attributes.position;for(let f=0;f<d.count;f++){n.push(d.getX(f),d.getY(f),d.getZ(f));let p=h+(1-h)*Math.min(1,Math.max(0,d.getY(f)/16));i.push(c[0]*p,c[1]*p,c[2]*p)}},a=(l,c,h,u)=>new ws(l,c,u,1,!0).translate(0,h+c/2,0);if(s==="pine")r(a(4.6,10,1.5,6),[.075,.17,.09],.35),r(a(3.3,10,7.5,6),[.09,.2,.1],.35);else if(s==="broad"){for(let[l,c,h,u,d]of[[0,9.5,0,4.6,1],[3.1,7,1.4,3.4,.86],[-2.4,7.4,-1.2,3.6,.78]]){let f=new ua(u,e?1:0),p=f.attributes.position;for(let x=0;x<p.count;x++){let g=.78+.44*Yt(Math.round(p.getX(x)*40),Math.round(p.getY(x)*40+p.getZ(x)*900),3);p.setXYZ(x,p.getX(x)*g,p.getY(x)*g*.85,p.getZ(x)*g)}r(f.translate(l,c,h),[.075*d,.135*d,.045*d],.22)}r(new ws(.9,7,4,1,!0).translate(0,3.2,0),[.12,.08,.05],.7)}else{let l=new ua(2.6,0);l.scale(1.2,.8,1),l.translate(0,1.6,0),r(l,[.24,.23,.09],.5)}let o=new dt;return o.setAttribute("position",new at(n,3)),o.setAttribute("color",new at(i,3)),o.computeVertexNormals(),o}var nl=class{constructor(e,t="islands",n="day",i=7,r=1,a=null){this.scene=e,this.renderer=a,this.map=wa[t]||wa.islands,this.mapId=wa[t]?t:"islands",this.seed=i,this.todId=Rr[n]?n:"day",this.tod=Rr[this.todId],this.group=new Ut,e.add(this.group),this.radius=Math.min(this.map.sizeX,this.map.sizeZ)/2-1500,l0(a,this.tod,this.map.baseColor),li.uNoise.value=Cr(a,"noise"),li.uCover.value=.655-.27*this.tod.cover,li.uCloudY.value.set(this.map.base>500?3e3:2400,this.map.base>500?4200:3700),this.sunDir=new F(...this.tod.dir),this.buildTerrain(r),this.buildSky(r),Te.leaf&&this.buildTrees(r)}buildTerrain(e){let t=this.map,n=e>=1?1:2,i=this.nx=Math.round(t.nx/n),r=this.nz=Math.round(t.nz/n),a=t.sizeX,o=t.sizeZ;this.cx=a/i,this.cz=o/r;let l=i+1,c=l*(r+1),h=this.heights=new Float32Array(c),u=new Float32Array(c*3),d=new Float32Array(c*3),f=new Float32Array(c*2);for(let E=0;E<=r;E++)for(let M=0;M<=i;M++){let v=-a/2+M*this.cx,C=-o/2+E*this.cz,P=t.height(v,C,this.seed),N=Math.min(M,i-M)/i,L=Math.min(E,r-E)/r;P=g0(t.base,P,Di(0,.07,Math.min(N,L)));let V=E*l+M;h[V]=P,u[V*3]=v,u[V*3+1]=P,u[V*3+2]=C}let p=this.sunDir,x=Math.hypot(p.x,p.z)||.001,g=p.x/x,m=p.z/x,_=p.y/x,b=[];for(let E=0;E<8;E++)b.push([Math.cos(E*Math.PI/4),Math.sin(E*Math.PI/4)]);let y=new ue;for(let E=0;E<=r;E++)for(let M=0;M<=i;M++){let v=E*l+M,C=u[v*3],P=u[v*3+2],N=h[v],L=1,V=1;if(Te.shadow)for(let de=this.cx*1.2;de<9e3&&L>0;de*=1.2){let X=N+3+_*de;if(X>3e3)break;L=Math.min(L,.5+(X-this.heightAt(C+g*de,P+m*de))/(de*.07+12))}if(Te.ao){let de=0;for(let[X,w]of b){let U=0;for(let k of[140,330,720,1500]){let $=(this.heightAt(C+X*k,P+w*k)-N)/k;$>U&&(U=$)}de+=U/Math.sqrt(1+U*U)}V=Math.pow(1-de/8,1.5)}f[v*2]=Math.max(0,Math.min(1,L)),f[v*2+1]=V;let z=h[E*l+Math.max(0,M-1)],K=h[E*l+Math.min(i,M+1)],O=h[Math.max(0,E-1)*l+M],Q=h[Math.min(r,E+1)*l+M];t.color(N,Math.hypot((K-z)/(2*this.cx),(Q-O)/(2*this.cz)),y);let ae=.92+.14*Yt(M,E,3);d[v*3]=y.r*ae,d[v*3+1]=y.g*ae,d[v*3+2]=y.b*ae}let I=new Uint32Array(i*r*6),A=0;for(let E=0;E<r;E++)for(let M=0;M<i;M++){let v=E*l+M,C=v+1,P=v+l,N=P+1;I[A++]=v,I[A++]=P,I[A++]=C,I[A++]=C,I[A++]=P,I[A++]=N}let R=new dt;if(R.setAttribute("position",new Qe(u,3)),R.setAttribute("color",new Qe(d,3)),R.setAttribute("aOcc",new Qe(f,2)),R.setIndex(new Qe(I,1)),R.computeVertexNormals(),this.terrainMat=this.groundMaterial(),this.terrain=new Ae(R,this.terrainMat),this.terrain.frustumCulled=!1,this.terrain.receiveShadow=!!Te.shadow,this.group.add(this.terrain),!t.water){let E=ai(new ni({color:t.baseColor})),M=8e4,v=400,C=t.base-3,P=(N,L,V,z)=>{let K=new gn(L-N,z-V).rotateX(-Math.PI/2);K.translate((N+L)/2,C,(V+z)/2),this.group.add(new Ae(K,E))};P(-M,-a/2+v,-M,M),P(a/2-v,M,-M,M),P(-a/2,a/2,-M,-o/2+v),P(-a/2,a/2,o/2-v,M)}t.water?this.buildWater(0,8e4,8e4):this.mapId==="canyon"&&this.buildWater(77,a/2-400,o/2-400)}groundMaterial(){let e=gu[this.mapId],t=Te.noise,n=new ni({vertexColors:!t});return n.onBeforeCompile=i=>{Object.assign(i.uniforms,li,{uC:{value:e.c.map(r=>new ue(r))},uHgt:{value:new ze(...e.h)},uSlp:{value:new ze(...e.s)}}),t&&Te.maps&&Object.assign(i.uniforms,{uGround:{value:Cr(this.renderer,"ground")},uRock:{value:Cr(this.renderer,"rock")}}),i.vertexShader=`attribute vec2 aOcc; varying vec3 vOcc; varying vec3 vWN, vN1;
`+i.vertexShader.replace("#include <common>",`#include <common>
`+Ta).replace("#include <begin_vertex>",`#include <begin_vertex>
vWN=normal; vN1=texture2D(uNoise,position.xz/5200.0).rgb; vOcc=vec3(aOcc,${Te.shadow?"1.0-0.62*cloudCov(position.xz+uSunDir.xz/max(uSunDir.y,0.2)*(uCloudY.x-position.y))":"1.0"});`),i.fragmentShader=i.fragmentShader.replace("void main() {",(t?ky:"varying vec3 vWN; varying vec3 vOcc;")+`
void main() {`).replace("#include <common>",`#include <common>
uniform sampler2D uNoise;`).replace("#include <map_fragment>",t?"diffuseColor.rgb = terrain();":"diffuseColor.rgb *= 0.75+0.5*texture2D(uNoise,vWPos.xz/900.0).g;").replace("#include <normal_fragment_maps>",t?"normal = normalize((viewMatrix*vec4(tN,0.0)).xyz);":"").replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
          reflectedLight.directDiffuse*=vOcc.x*vOcc.z; reflectedLight.indirectDiffuse*=vOcc.y;`)},t&&(n.defines={...Te.maps?{MAPS:""}:{},...Te.q>=2?{FINE:""}:{},...Te.parallax&&Te.maps?{POM:""}:{}}),ai(n,"ground"+t+!!Te.shadow,!0)}buildWater(e,t,n){let i=this.map,r=new gn(t*2,n*2).rotateX(-Math.PI/2),a=this.nx+1,o=this.nz+1,l=Te.noise,c=l?new pt({color:16777215,roughness:.12,metalness:0}):new vr({color:1793926,shininess:80,specular:9418441});if(l){let h=new Uint16Array(a*o);for(let d=0;d<h.length;d++)h[d]=Ef.toHalfFloat(this.heights[d]-e);this.hm=new Qn(h,a,o,Ts,qt),this.hm.magFilter=this.hm.minFilter=St,this.hm.needsUpdate=!0;let u=e>1;this.waterU={uWave:{value:Cr(this.renderer,"water")},uHm:{value:this.hm},uRefl:{value:null},uReflM:{value:new Pe},uReflOn:{value:0},uHmS:{value:new ze(i.sizeX/2+this.cx/2,i.sizeZ/2+this.cz/2,1/(this.cx*a),1/(this.cz*o))},uRip:{value:null},uRipC:{value:new F(0,0,560)},uRipOn:{value:0},uDeep:{value:new ue(u?1919562:403007)},uShallow:{value:new ue(u?5212792:2074272)}},c.defines=Te.ripple?{RIPPLE:""}:{},c.onBeforeCompile=d=>{Object.assign(d.uniforms,li,this.waterU),d.fragmentShader=d.fragmentShader.replace("void main() {",Dy+`
void main() {
 wFoam=0.0;`).replace("#include <common>",`#include <common>
`+Ta).replace("#include <map_fragment>","diffuseColor.rgb = water();").replace("#include <roughnessmap_fragment>","float roughnessFactor = mix(0.10,0.30,smoothstep(600.0,9000.0,length(vWPos-cameraPosition)))+wFoam*0.6;").replace("#include <normal_fragment_maps>","normal = normalize((viewMatrix*vec4(wN,0.0)).xyz);").replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
            ${Te.shadow?"float cs_=1.0-0.6*cloudCov(vWPos.xz+uSunDir.xz/max(uSunDir.y,0.2)*uCloudY.x); reflectedLight.directDiffuse*=cs_; reflectedLight.directSpecular*=cs_;":""}
            ${Te.reflect?`{ vec4 rp=uReflM*vec4(vWPos,1.0); vec2 ru=rp.xy/rp.w+wN.xz*vec2(0.10,0.16); vec3 V_=normalize(cameraPosition-vWPos); float F_=0.02+0.98*pow(1.0-max(dot(V_,normalize(mix(vec3(0.0,1.0,0.0),wN,0.7))),0.0),5.0);
              reflectedLight.indirectSpecular=mix(reflectedLight.indirectSpecular, texture2D(uRefl,clamp(ru,0.002,0.998)).rgb*F_, uReflOn*(1.0-wFoam)); }`:""}`)}}ai(c,"water"+l+!!Te.shadow+!!Te.reflect),this.sea=new Ae(r,c),this.sea.position.y=e,this.sea.frustumCulled=!1,this.group.add(this.sea)}renderReflection(e,t,n){if(!Te.reflect||!this.waterU||!this.sea)return;let i=this.sea.position.y,r=this.waterU,a=n.position.y-i;if(r.uReflOn.value=a<9e3?1:0,!r.uReflOn.value)return;this.rRT||(this.rRT=new bt(640,360,{type:qt}),this.rCam=new Tt,r.uRefl.value=this.rRT.texture);let o=this.rCam;n.updateMatrixWorld();let l=new Pe().set(1,0,0,0,0,-1,0,2*i,0,0,1,0,0,0,0,1);o.matrixAutoUpdate=!1,o.matrixWorldAutoUpdate=!1,o.matrixWorld.multiplyMatrices(l,n.matrixWorld),o.matrixWorld.multiply(new Pe().makeScale(1,-1,1)),o.matrixWorldInverse.copy(o.matrixWorld).invert(),o.projectionMatrix.copy(n.projectionMatrix),r.uReflM.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(o.projectionMatrix).multiply(o.matrixWorldInverse);let c=new Bn(new F(0,1,0),-i).applyMatrix4(o.matrixWorldInverse),h=new ze(c.normal.x,c.normal.y,c.normal.z,c.constant),u=o.projectionMatrix.elements,d=new ze((Math.sign(h.x)+u[8])/u[0],(Math.sign(h.y)+u[9])/u[5],-1,(1+u[10])/u[14]);h.multiplyScalar(2/h.dot(d)),u[2]=h.x,u[6]=h.y,u[10]=h.z+1,u[14]=h.w,o.projectionMatrixInverse.copy(o.projectionMatrix).invert();let f=this.trees&&this.trees.visible,p=e.shadowMap.autoUpdate;this.sea.visible=!1,this.trees&&(this.trees.visible=!1),e.shadowMap.autoUpdate=!1;let x=e.getRenderTarget();e.setRenderTarget(this.rRT),e.clear(),e.render(t,o),e.setRenderTarget(x),this.sea.visible=!0,this.trees&&(this.trees.visible=f),e.shadowMap.autoUpdate=p}addRipple(e,t,n,i){this.drops&&this.drops.length<6&&this.drops.push(new ze(e,t,n,i))}stepRipples(e){if(!Te.ripple||!this.waterU)return;let t=this.waterU,n=this.sea.position.y,i=e.pos.y-n,r=this.heightAt(e.pos.x,e.pos.z)<n;if(!this.rip){let u=()=>new bt(256,256,{type:qt,depthBuffer:!1});this.rip=[u(),u()],this.drops=[],this.ripT=0;for(let d of this.rip){let f=this.renderer.getRenderTarget();this.renderer.setRenderTarget(d),this.renderer.clear(),this.renderer.setRenderTarget(f)}this.ripM=si(`varying vec2 vUv; uniform sampler2D t; uniform vec2 off; uniform vec4 dr[6]; uniform vec3 c;
        void main(){ vec2 u=vUv+off; float e=1.0/256.0; vec2 s=texture2D(t,u).rg; float k=0.25*(texture2D(t,u+vec2(e,0.0)).r+texture2D(t,u-vec2(e,0.0)).r+texture2D(t,u+vec2(0.0,e)).r+texture2D(t,u-vec2(0.0,e)).r);
          float v=(s.g+(k-s.r)*1.6)*0.985, h=(s.r+v)*0.992; vec2 w=c.xy+(vUv-0.5)*c.z;
          for(int i=0;i<6;i++){ float d=length(w-dr[i].xy)/max(dr[i].z,0.1); v-=dr[i].w*exp(-d*d); }
          vec2 b=abs(vUv-0.5); float ed=smoothstep(0.5,0.44,max(b.x,b.y)); gl_FragColor=vec4(clamp(vec2(h,v)*ed,-1.5,1.5),0.0,1.0); }`,{t:{value:null},off:{value:new Me},c:{value:new F(0,0,560)},dr:{value:Array.from({length:6},()=>new ze(0,0,1,0))}})}let a=i<420;if(t.uRipOn.value+=((a?1:0)-t.uRipOn.value)*.1,!a&&!this.drops.length)return;r&&i<70&&this.addRipple(e.pos.x-e.fwd.x*e.half,e.pos.z-e.fwd.z*e.half,7+i*.12,.42*(1-i/70));let o=this.ripM.uniforms,l=560/256,c=Math.round(e.pos.x/l)*l,h=Math.round(e.pos.z/l)*l;o.off.value.set((c-o.c.value.x)/560,(h-o.c.value.y)/560),o.c.value.set(c,h,560);for(let u=0;u<6;u++)o.dr.value[u].copy(this.drops[u]||new ze(0,0,1,0));this.drops.length=0,o.t.value=this.rip[0].texture,ri(this.renderer,this.ripM,this.rip[1]),this.rip.reverse(),t.uRip.value=this.rip[0].texture,t.uRipC.value.copy(o.c.value)}buildSky(e){this.scene.background=null,this.scene.fog=null,this.skyMat=new wt({uniforms:{...Pt,uDisc:{value:1}},side:Ot,depthWrite:!1,fog:!1,vertexShader:"varying vec3 vD; void main(){ vec4 w=modelMatrix*vec4(position,1.0); vD=w.xyz-cameraPosition; gl_Position=projectionMatrix*viewMatrix*w; }",fragmentShader:`varying vec3 vD; uniform float uDisc;
${Li}
        void main(){ vec3 d=normalize(vD); vec3 c=skyLut(vec3(d.x,max(d.y,0.012),d.z)); float m=max(dot(d,uSunDir),0.0), g=1.0-uHaze.z;
          c+=uSunCol*g*uDisc*(smoothstep(0.99985,0.99994,m)*38.0+0.5*pow(m,1400.0)+0.10*pow(m,90.0));
          gl_FragColor=vec4(c,1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`}),this.sky=new Ae(new Ti(38e3,32,16),this.skyMat),this.sky.renderOrder=-10,this.sky.frustumCulled=!1,this.group.add(this.sky);let[t,n]=Ly[this.todId];this.hemi=new _r(t,new ue(this.map.baseColor).multiplyScalar(.6),n),this.group.add(this.hemi);let i=this.dirLight=new Ii(Pt.uSunCol.value.clone(),this.tod.sun);if(i.position.copy(this.sunDir).multiplyScalar(1e3),this.group.add(i,i.target),Te.shadow){i.castShadow=!0,i.shadow.mapSize.setScalar(e>=2?2048:1024);let r=i.shadow.camera;r.left=r.bottom=-17,r.right=r.top=17,r.near=1,r.far=3200,i.shadow.bias=-2e-5,i.shadow.normalBias=.05,i.shadow.radius=2.5}Te.clouds||this.buildCloudCards(e)}buildCloudCards(e){let t=e>=1?54:26,n=new Lo,i=new gn(1,1);n.index=i.index,n.setAttribute("position",i.attributes.position),n.setAttribute("uv",i.attributes.uv);let r=new Float32Array(t*4),a=new Float32Array(t),o=li.uCloudY.value.x;for(let c=0;c<t;c++)r.set([(Yt(c,1,5)-.5)*46e3,o+Yt(c,2,5)*1500,(Yt(c,3,5)-.5)*46e3,2400+Yt(c,4,5)*3400],c*4),a[c]=Math.floor(Yt(c,5,5)*4);n.setAttribute("ctr",new ei(r,4)),n.setAttribute("kind",new ei(a,1)),n.instanceCount=t;let l=new wt({uniforms:{...Pt,tC:{value:Cr(this.renderer,"cloud")}},transparent:!0,depthWrite:!1,fog:!1,vertexShader:`attribute vec4 ctr; attribute float kind; varying vec2 vU, vL; varying vec3 vP; varying float vF;
        void main(){ vec3 to=cameraPosition-ctr.xyz; float d=length(to); vec3 r=normalize(vec3(to.z,0.0,-to.x)), u=normalize(cross(to/d,r)); u=normalize(mix(vec3(0.0,1.0,0.0),u,0.5));
          vP=ctr.xyz+(r*position.x+u*position.y*0.6)*ctr.w; vL=uv; vU=(uv*0.98+0.01+vec2(mod(kind,2.0),floor(kind/2.0)))*0.5; vF=smoothstep(500.0,2200.0,d); gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.0); }`,fragmentShader:`uniform sampler2D tC; varying vec2 vU, vL; varying vec3 vP; varying float vF;
${Li}
        void main(){ vec4 t=texture2D(tC,vU); float a=t.r*vF; if(a<0.01) discard; vec3 V=normalize(vP-cameraPosition); float back=pow(max(dot(V,uSunDir),0.0),6.0);
          vec3 sh=skyLut(vec3(V.x,0.55,V.z))*0.62+skyLut(vec3(V.x,0.05,V.z))*0.30, li=uSunCol*mix(1.22,0.62,uHaze.z);
          vec3 c=mix(sh,li,t.g*0.88*(0.82+0.3*t.b)); c+=uSunCol*back*(1.0-t.r)*1.6*(1.0-uHaze.z);
          vec4 ae=aerial(vP,cameraPosition); gl_FragColor=vec4(c*ae.a+ae.rgb,a*0.96);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`});this.cards=new Ae(n,l),this.cards.frustumCulled=!1,this.cards.renderOrder=2,this.group.add(this.cards)}buildTrees(e){let t=gu[this.mapId];this.tS=t.tree==="scrub"?34:t.tree==="broad"?30:34,this.tN=e>=2?61:41,this.tKind=t.tree;let n=new ni({vertexColors:!0,flatShading:!0}),i=(this.tN/2-1)*this.tS;n.onBeforeCompile=r=>{Object.assign(r.uniforms,li,{uR:{value:i}}),r.vertexShader=`uniform float uR;
`+r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
{ vec3 o_=instanceMatrix[3].xyz; transformed*=1.0-smoothstep(uR*0.72,uR,length(o_.xz-cameraPosition.xz)); vCs=1.0-0.62*cloudCov(o_.xz+uSunDir.xz/max(uSunDir.y,0.2)*uCloudY.x); }`).replace("#include <common>",`#include <common>
varying float vCs;
`+Ta),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
varying float vCs;`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
          { vec3 V_=normalize(cameraPosition-vWPos); float cs=vCs; reflectedLight.directDiffuse*=cs;
            float tr=pow(max(dot(-V_,normalize(uSunDir+vec3(0.0,0.15,0.0))),0.0),2.5); // sun behind the leaves shines through
            reflectedLight.directDiffuse+=diffuseColor.rgb*vec3(1.35,1.5,0.45)*uSunCol*tr*cs*1.5; }`)},this.trees=new Ji(Ny(t.tree,e>=2),ai(n,"tree",!0),this.tN*this.tN),this.trees.frustumCulled=!1,this.trees.instanceMatrix.setUsage(Bo),this.tCell=new Int32Array(this.tN*this.tN*2).fill(1<<30),this.trees.setColorAt(0,new ue(1,1,1)),this.group.add(this.trees)}updateTrees(e){let t=this.trees;if(!t||(t.visible=e.y-this.surfaceAt(e.x,e.z)<(Te.q>=2?1100:550),!t.visible))return;let n=this.tS,i=this.tN,r=i>>1,a=Math.round(e.x/n),o=Math.round(e.z/n);if(a===this.tcx&&o===this.tcz)return;this.tcx=a,this.tcz=o;let l=Iy,c=Py,h=!1,u=gu[this.mapId];for(let d=o-r;d<=o+r;d++)for(let f=a-r;f<=a+r;f++){let p=(d%i+i)%i*i+(f%i+i)%i;if(this.tCell[p*2]===f&&this.tCell[p*2+1]===d)continue;this.tCell[p*2]=f,this.tCell[p*2+1]=d,h=!0;let x=Yt(f,d,21),g=(f+(Yt(f,d,22)-.5)*.95)*n,m=(d+(Yt(f,d,23)-.5)*.95)*n,_=this.heightAt(g,m),b=Math.abs(this.heightAt(g+40,m)-_)+Math.abs(this.heightAt(g,m+40)-_),y=m0(g/420,m/420,77),I=b<34&&x<(this.tKind==="scrub"?.42:Di(.22,.52,y));this.map.water&&_<17&&(I=!1),this.mapId==="canyon"&&_<84&&(I=!1),this.tKind==="pine"&&_>u.h[2]-60&&(I=!1);let A=I?.65+Yt(f,d,24)*.75:0,R=x*40;l.set(Math.cos(R)*A,0,Math.sin(R)*A,g,0,A*(.85+.4*Yt(f,d,25)),0,_-.6,-Math.sin(R)*A,0,Math.cos(R)*A,m,0,0,0,1),t.setMatrixAt(p,l),c.setHSL(0,0,.5+.35*Yt(f,d,26)),c.r*=1+.35*Yt(f,d,27),t.setColorAt(p,c.multiplyScalar(1.7))}h&&(t.instanceMatrix.needsUpdate=!0,t.instanceColor.needsUpdate=!0)}heightAt(e,t){let n=this.map,i=(e+n.sizeX/2)/this.cx,r=(t+n.sizeZ/2)/this.cz;if(i<0||r<0||i>=this.nx||r>=this.nz)return n.water?-40:n.base;let a=Math.floor(i),o=Math.floor(r),l=i-a,c=r-o,h=this.heights,u=this.nx+1,d=h[o*u+a],f=h[o*u+a+1],p=h[(o+1)*u+a],x=h[(o+1)*u+a+1];return d+(f-d)*l+(p-d)*c+(d-f-p+x)*l*c}surfaceAt(e,t){let n=this.heightAt(e,t);return this.map.water?Math.max(0,n):n}findSite(e,t,n=!1){let i=null,r=1e9;for(let a=0;a<=6e3;a+=250){let o=a===0?1:16;for(let l=0;l<o;l++){let c=l/o*Math.PI*2,h=e+Math.cos(c)*a,u=t+Math.sin(c)*a,d=this.heightAt(h,u),f=Math.abs(this.heightAt(h+80,u)-d)+Math.abs(this.heightAt(h,u+80)-d),p;n?p=d<-8?a:1e9:p=this.map.water&&d<12?1e9:a+f*40,p<r&&(r=p,i={x:h,z:u,y:n?0:d})}if(i&&r<a+300)break}return i||{x:e,z:t,y:this.surfaceAt(e,t)}}los(e,t){for(let n=1;n<8;n++){let i=n/8,r=e.x+(t.x-e.x)*i,a=e.y+(t.y-e.y)*i,o=e.z+(t.z-e.z)*i;if(a<this.heightAt(r,o))return!1}return!0}outOfBounds(e,t=0){return Math.abs(e.x)>this.map.sizeX/2-1500-t||Math.abs(e.z)>this.map.sizeZ/2-1500-t}makeEnvironment(e){let t=new Cn;this.skyMat.uniforms.uDisc.value=0,t.add(new Ae(this.sky.geometry,this.skyMat));let n=new ue(this.map.water?1789030:this.map.baseColor).multiplyScalar(this.todId==="day"||this.todId==="overcast"?.75:.4),i=new Ae(new Ti(37e3,24,8,0,Math.PI*2,Math.PI/2+.03,Math.PI/2),new Mt({color:n,side:Ot,fog:!1}));t.add(i);let r=new Ki(e);this.envRT=r.fromScene(t,0,10,6e4),r.dispose(),i.geometry.dispose(),this.skyMat.uniforms.uDisc.value=1,this.scene.environment=this.envRT.texture,this.scene.environmentIntensity=.72}update(e,t=0,n=null){Pt.uTime.value+=t,li.uWind.value.x+=t*35e-5,this.sky.position.copy(e),this.updateTrees(e),n&&(Te.shadow&&(this.dirLight.target.position.copy(n.pos),this.dirLight.position.copy(n.pos).addScaledVector(this.sunDir,40)),t>0&&this.stepRipples(n))}dispose(){this.scene.remove(this.group),this.group.traverse(e=>{e.geometry&&e.geometry.dispose(),e.material&&e.material!==void 0&&!e.isSprite&&e.material.dispose()}),this.scene.fog=null,this.scene.environment=null;for(let e of[this.envRT,this.rRT,this.hm,this.dirLight.shadow.map,...this.rip||[]])e&&e.dispose()}};var Uy=`
attribute float size, rot; attribute vec4 pcolor; varying vec4 vColor; varying vec3 vWPos; varying vec2 vR; uniform float scale;
void main(){ vColor = pcolor; vWPos = position; vR = vec2(cos(rot), sin(rot)); vec4 mv = modelViewMatrix * vec4(position,1.0);
  gl_PointSize = min(512.0, size * scale / max(1.0,-mv.z)); gl_Position = projectionMatrix * mv; }`,Fy=`
varying vec4 vColor; varying vec3 vWPos; varying vec2 vR; uniform sampler2D map; uniform float boost; ${Li}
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
}`,il=null;function Oy(){if(il)return il;let s=document.createElement("canvas");s.width=s.height=128;let e=s.getContext("2d");for(let t=0;t<26;t++){let n=Math.random()*6.28,i=Math.random()*30,r=64+Math.cos(n)*i,a=64+Math.sin(n)*i,o=16+Math.random()*18,l=e.createRadialGradient(r,a,0,r,a,o),c=200+Math.round(Math.random()*55);l.addColorStop(0,`rgba(${c},${c},${c},0.5)`),l.addColorStop(1,`rgba(${c},${c},${c},0)`),e.fillStyle=l,e.fillRect(0,0,128,128)}return il=new ti(s),il}var sl=class{constructor(e,t,n){this.max=t,this.n=0,this.head=0,this.pos=new Float32Array(t*3),this.vel=new Float32Array(t*3),this.col=new Float32Array(t*4),this.size=new Float32Array(t),this.life=new Float32Array(t),this.maxLife=new Float32Array(t),this.s0=new Float32Array(t),this.s1=new Float32Array(t),this.a0=new Float32Array(t),this.drag=new Float32Array(t),this.grav=new Float32Array(t);let i=new dt;i.setAttribute("position",new Qe(this.pos,3)),i.setAttribute("pcolor",new Qe(this.col,4)),i.setAttribute("size",new Qe(this.size,1));let r=new Float32Array(t);for(let a=0;a<t;a++)r[a]=Math.random()*6.283;i.setAttribute("rot",new Qe(r,1)),this.mat=new wt({vertexShader:Uy,fragmentShader:Fy,defines:n?{GLOW:""}:Te.smoke?{LIT:""}:{},uniforms:{...Pt,scale:{value:600},map:{value:Oy()},boost:{value:n?2.6:1}},transparent:!0,depthWrite:!1,blending:n?Kn:Yi}),this.points=new xr(i,this.mat),this.points.frustumCulled=!1,this.points.renderOrder=n?6:5,e.add(this.points),this.scene=e}emit(e,t,n,i,r,a,o,l,c,h,u,d,f,p=0,x=0){let g=this.head;this.head=(this.head+1)%this.max,this.pos[g*3]=e,this.pos[g*3+1]=t,this.pos[g*3+2]=n,this.vel[g*3]=i,this.vel[g*3+1]=r,this.vel[g*3+2]=a,this.col[g*4]=h,this.col[g*4+1]=u,this.col[g*4+2]=d,this.col[g*4+3]=f,this.life[g]=o,this.maxLife[g]=o,this.s0[g]=l,this.s1[g]=c,this.a0[g]=f,this.drag[g]=p,this.grav[g]=x,this.size[g]=l}update(e){let{pos:t,vel:n,life:i,maxLife:r,col:a,size:o}=this;for(let c=0;c<this.max;c++){if(i[c]<=0)continue;if(i[c]-=e,i[c]<=0){o[c]=0,a[c*4+3]=0;continue}let h=1-i[c]/r[c],u=Math.max(0,1-this.drag[c]*e);n[c*3]*=u,n[c*3+1]=n[c*3+1]*u-this.grav[c]*e,n[c*3+2]*=u,t[c*3]+=n[c*3]*e,t[c*3+1]+=n[c*3+1]*e,t[c*3+2]+=n[c*3+2]*e,o[c]=this.s0[c]+(this.s1[c]-this.s0[c])*h,a[c*4+3]=this.a0[c]*(1-h*h)}let l=this.points.geometry;l.attributes.position.needsUpdate=!0,l.attributes.pcolor.needsUpdate=!0,l.attributes.size.needsUpdate=!0}clear(){this.life.fill(0),this.size.fill(0)}dispose(){this.scene.remove(this.points),this.points.geometry.dispose(),this.mat.dispose()}},Fe=(s=1)=>(Math.random()-.5)*2*s,rl=class{constructor(e,t=1){this.q=t,this.smoke=new sl(e,t>=1?2200:1100,!1),this.fire=new sl(e,t>=1?1600:800,!0),this.scene=e,this.maxB=700;let n=new Zt(.35,.35,1).translate(0,0,.5);this.tracers=new Ji(n,new Mt({color:16777215,fog:!1,toneMapped:Te.post}),this.maxB),this.tracers.frustumCulled=!1,this.tracers.count=0,this.tracers.instanceMatrix.setUsage(Bo),this.tracers.setColorAt(0,new ue(1,1,1)),e.add(this.tracers),this._m=new Pe,this._q=new Ft,this._s=new F,this._d=new F,this._c=[new ue(2.6,2.2,1),new ue(2.8,.9,.5)]}setViewport(e,t){let n=e/(2*Math.tan(t*Math.PI/360));this.smoke.mat.uniforms.scale.value=n,this.fire.mat.uniforms.scale.value=n}update(e){this.smoke.update(e),this.fire.update(e)}drawBullets(e){let t=Math.min(e.n,this.maxB),n=new F(0,0,1);for(let i=0;i<t;i++)this._d.set(e.vx[i],e.vy[i],e.vz[i]).normalize(),this._q.setFromUnitVectors(n,this._d),this._s.set(1,1,22),this._m.compose(this._d.clone().multiplyScalar(-22).add(new F(e.x[i],e.y[i],e.z[i])),this._q,this._s),this.tracers.setMatrixAt(i,this._m),this.tracers.setColorAt(i,this._c[e.team[i]]);this.tracers.count=t,this.tracers.instanceMatrix.needsUpdate=!0,this.tracers.instanceColor&&(this.tracers.instanceColor.needsUpdate=!0)}explosion(e,t=1){if(Te.smoke)for(let i=0;i<7;i++)this.smoke.emit(e.x+Fe(6*t),e.y+Fe(6*t),e.z+Fe(6*t),Fe(9*t),5+Fe(6),Fe(9*t),5+Math.random()*3,34*t,120*t,.3,.28,.27,.55,.9,-1.5);let n=Math.round((this.q>=1?16:9)*Math.min(2,t));for(let i=0;i<n;i++){let r=22*t;this.fire.emit(e.x+Fe(3*t),e.y+Fe(3*t),e.z+Fe(3*t),Fe(r),Fe(r)+r*.3,Fe(r),.5+Math.random()*.6,14*t,46*t,1,.55+Math.random()*.3,.15,.9,2.5)}for(let i=0;i<n;i++){let r=16*t;this.smoke.emit(e.x+Fe(5*t),e.y+Fe(5*t),e.z+Fe(5*t),Fe(r),Fe(r)+6,Fe(r),2+Math.random()*2.5,20*t,80*t,.12,.12,.13,.75,1.2,-2)}this.fire.emit(e.x,e.y,e.z,0,0,0,.18,120*t,200*t,1,.95,.8,1);for(let i=0;i<8;i++)this.fire.emit(e.x,e.y,e.z,Fe(70*t),Fe(70*t)+20,Fe(70*t),.8+Math.random(),5,2,1,.8,.4,1,.8,30)}spark(e){for(let t=0;t<3;t++)this.fire.emit(e.x,e.y,e.z,Fe(30),Fe(30),Fe(30),.2+Math.random()*.2,5,1,1,.9,.5,1);this.smoke.emit(e.x,e.y,e.z,Fe(5),Fe(5),Fe(5),.5,4,12,.3,.3,.3,.5)}dust(e){for(let t=0;t<2;t++)this.smoke.emit(e.x,e.y+1,e.z,Fe(8),6+Math.random()*8,Fe(8),.9,6,22,.62,.55,.45,.6,1.5)}flak(e){this.fire.emit(e.x,e.y,e.z,0,0,0,.12,40,60,1,.8,.5,1);for(let t=0;t<4;t++)this.smoke.emit(e.x+Fe(6),e.y+Fe(6),e.z+Fe(6),Fe(6),Fe(6),Fe(6),2.5,22,50,.1,.1,.1,.7,1)}trail(e,t,n,i,r=5,a=1.6,o=.5){this.smoke.emit(e.x+Fe(.6),e.y+Fe(.6),e.z+Fe(.6),Fe(1.5),Fe(1.5),Fe(1.5),a,r,r*3.2,t,n,i,o,.5)}flame(e,t=6){this.fire.emit(e.x+Fe(1),e.y+Fe(1),e.z+Fe(1),Fe(3),Fe(3)+2,Fe(3),.35,t,t*2.2,1,.5+Math.random()*.3,.12,.9,1)}glow(e,t,n,i,r){this.fire.emit(e.x,e.y,e.z,0,0,0,.06,t,t,n,i,r,1)}splash(e){for(let t=0;t<6;t++)this.smoke.emit(e.x+Fe(4),1,e.z+Fe(4),Fe(10),18+Math.random()*20,Fe(10),1.2,8,26,.9,.95,1,.7,.5,30)}dispose(){this.smoke.dispose(),this.fire.dispose(),this.scene.remove(this.tracers),this.tracers.geometry.dispose(),this.tracers.material.dispose()}};var nt=null,Ni=null,al=null,$n=null,x0=!0,xu={};function Jt(){if(nt||!x0)return!!nt;let s=window.AudioContext||window.webkitAudioContext;if(!s)return!1;try{nt=new s,Ni=nt.createGain(),Ni.gain.value=.55,Ni.connect(nt.destination),al=nt.createBuffer(1,nt.sampleRate*2,nt.sampleRate);let e=al.getChannelData(0);for(let t=0;t<e.length;t++)e[t]=Math.random()*2-1}catch{nt=null}return!!nt}function os(s,e){let t=performance.now();return xu[s]&&t-xu[s]<e?!0:(xu[s]=t,!1)}function Ir(s,e,t,n,i="lowpass",r){let a=nt.createBufferSource();a.buffer=al,a.loop=!0;let o=nt.createBiquadFilter();o.type=i,o.frequency.value=e,o.Q.value=t,r&&o.frequency.exponentialRampToValueAtTime(r,nt.currentTime+s);let l=nt.createGain();l.gain.setValueAtTime(n,nt.currentTime),l.gain.exponentialRampToValueAtTime(.001,nt.currentTime+s),a.connect(o),o.connect(l),l.connect(Ni),a.start(0,Math.random()),a.stop(nt.currentTime+s+.05)}function vn(s,e,t,n="square",i){let r=nt.createOscillator();r.type=n,r.frequency.value=s,i&&r.frequency.exponentialRampToValueAtTime(i,nt.currentTime+e);let a=nt.createGain();a.gain.setValueAtTime(t,nt.currentTime),a.gain.exponentialRampToValueAtTime(.001,nt.currentTime+e),r.connect(a),a.connect(Ni),r.start(),r.stop(nt.currentTime+e+.02)}var Ee={setEnabled(s){x0=s,s||this.engineStop(),Ni&&(Ni.gain.value=s?.55:0)},unlock(){Jt()&&nt.state==="suspended"&&nt.resume()},gun(){!Jt()||os("gun",55)||(Ir(.07,1800,.8,.28,"bandpass"),vn(110,.05,.12,"square",60))},missile(){Jt()&&Ir(1.1,500,.7,.5,"bandpass",2600)},rocket(){!Jt()||os("rk",70)||Ir(.4,900,.7,.3,"bandpass",2400)},flare(){Jt()&&Ir(.25,3500,1,.2,"highpass")},explosion(s=1){!Jt()||os("ex",60)||(Ir(1.4,700,.5,.9*s,"lowpass",60),vn(70,.5,.4*s,"sine",30))},hit(){!Jt()||os("hit",70)||(Ir(.09,2600,2,.3,"bandpass"),vn(300,.06,.1,"triangle",120))},hitMarker(){!Jt()||os("hm",60)||vn(1500,.04,.08,"square")},lockBeep(){!Jt()||os("lb",160)||vn(1250,.06,.07,"square")},lockTone(){!Jt()||os("lt",110)||vn(1900,.1,.08,"square")},warning(){!Jt()||os("warn",230)||(vn(760,.1,.12,"sawtooth"),vn(560,.1,.1,"sawtooth"))},click(){Jt()&&vn(880,.05,.08,"triangle")},buy(){Jt()&&(vn(660,.09,.1,"triangle"),setTimeout(()=>nt&&vn(990,.14,.1,"triangle"),90))},deny(){Jt()&&vn(180,.18,.12,"sawtooth")},win(){Jt()&&[523,659,784,1046].forEach((s,e)=>setTimeout(()=>nt&&vn(s,.3,.12,"triangle"),e*140))},lose(){Jt()&&[392,330,262].forEach((s,e)=>setTimeout(()=>nt&&vn(s,.4,.12,"triangle"),e*200))},engineStart(){if(!Jt()||$n)return;let s=nt.createBufferSource();s.buffer=al,s.loop=!0;let e=nt.createBiquadFilter();e.type="lowpass",e.frequency.value=400;let t=nt.createGain();t.gain.value=0;let n=nt.createOscillator();n.type="sawtooth",n.frequency.value=60;let i=nt.createGain();i.gain.value=0,s.connect(e),e.connect(t),t.connect(Ni),n.connect(i),i.connect(Ni),s.start(),n.start(),$n={s,f:e,g:t,o:n,og:i}},engineSet(s,e,t){if(!$n||!nt)return;let n=nt.currentTime;$n.f.frequency.setTargetAtTime(300+s*900+(e?1200:0)+t*500,n,.15),$n.g.gain.setTargetAtTime(.07+s*.1+(e?.12:0),n,.15),$n.o.frequency.setTargetAtTime(45+s*50+(e?15:0),n,.15),$n.og.gain.setTargetAtTime(.015+s*.02,n,.15)},engineStop(){if($n){try{$n.s.stop(),$n.o.stop()}catch{}$n=null}}};var qn=F,v0=new qn(0,1,0),ci=new Ft,vu=new mn,$e=new qn,dn=new qn,Ea=new qn,We=(s,e,t)=>s<e?e:s>t?t:s,Lr=1050,Pr=class{constructor(e,t){this.g=e,this.isAircraft=!0,this.kind=t.kind||"fighter",this.team=t.team,this.isPlayer=!!t.isPlayer,this.name=t.name||"Bandit",this.jet=t.jet,this.stats=t.stats,this.pos=new qn(t.x,t.y,t.z),this.aim=this.pos,this.quat=new Ft().setFromAxisAngle(v0,-(t.heading||0)),this.fwd=new qn,this.up=new qn,this.right=new qn,this.axes(),this.speed=t.speed||this.stats.maxSpeed*.62,this.vel=this.fwd.clone().multiplyScalar(this.speed),this.throttle=.8,this.ab=!1,this.hp=this.maxHp=Math.round(this.stats.hp*(t.hpMul||1)),this.parts={engine:1,wingL:1,wingR:1,tail:1},this.burn=0,this.input={pitch:0,roll:0,yaw:0,throttle:.8,ab:!1,brake:!1,gun:!1},this.cp=0,this.cr=0,this.cy=0,this.gload=1,this.stalled=!1,this.radius=t.radius||9;let n=t.gun===void 0?this.jet.gun:t.gun;this.gun=n?{def:n,heat:0,acc:1,ammo:n.ammo,over:!1}:null,this.slots=t.slots||[],this.slot=0,this.lockT=0,this.locked=!1,this.target=null,this.flares=t.flares===void 0?8:t.flares,this.maxFlares=this.flares,this.flareCd=0,this.incoming=0,this.threat=null,this.alive=!0,this.dying=0,this.removed=!1,this.mesh=t.mesh,this.mesh.position.copy(this.pos),this.mesh.quaternion.copy(this.quat),e.scene.add(this.mesh),this.trailColor=t.trailColor||null,this.role=t.role||"fighter",this.protect=t.protect||null,this.prefer=t.prefer||null,this.waypoints=t.waypoints||null,this.wp=0,this.arrived=!1,this.cruise=t.cruise||0,this.essential=!!t.essential,this.kills=0,this.lastHitBy=null,this.fxT=0,this.jinkT=0,this.turretCd=Math.random()*2,this.turretBurst=0,this.half=(this.jet.shape?this.jet.shape.L:14)/2,this.tip=this.jet.shape.tip,this.ai=null}axes(){this.fwd.set(0,0,-1).applyQuaternion(this.quat),this.up.set(0,1,0).applyQuaternion(this.quat),this.right.set(1,0,0).applyQuaternion(this.quat)}update(e){if(!this.alive)return this.updateDying(e);let t=this.g,n=this.stats,i=this.input,r=t.fx,a=Math.min(1,e*(this.easy?6.5:7));this.cp+=(We(i.pitch,-1,1)-this.cp)*a,this.cr+=(We(i.roll,-1,1)-this.cr)*a,this.cy+=(We(i.yaw,-1,1)-this.cy)*a,this.throttle+=We(i.throttle-this.throttle,-e*1.2,e*1.2),this.ab=i.ab&&this.parts.engine>.3;let o=this.speed,l=.45+.55*this.parts.engine,c=.55+.45*Math.min(this.parts.wingL,this.parts.wingR),h=.5+.5*this.parts.tail,u=o<n.corner?Math.max(.2,o/n.corner):Math.pow(n.corner/o,.55);this.easy&&(u=Math.max(u,.8)),this.stalled=o<n.stall;let d;if(this.easy){let b=n.turn*u*c*h*(this.stalled?.35:1),y=this.cr,I=this.cp,A=Math.hypot(y,I);A>1&&(y/=A,I/=A);let R=i.gun?.42:1,E=(y*b*1.2+this.cy*.3*u)*R,M=I*b*1.1*R,v=Math.asin(We(this.fwd.y,-1,1)),C=this.up.y<.25||Math.abs(this.fwd.y)>.85;!C&&Math.abs(I)<.06&&Math.abs(v)<.22&&(M=We(-v*1.2,-.25,.25)),this.tracking=!1;let P=this.target;if(i.gun&&P&&P.alive&&P.isAircraft){t.leadPoint(this,P,dn),dn.sub(this.pos);let N=dn.length();dn.normalize();let L=dn.angleTo(this.fwd);if(N<1700&&L<.5){let V=dn.dot(this.right),z=dn.dot(this.up),K=Math.cos(C?0:Math.atan2(-this.right.y,this.up.y)),O=Math.sin(C?0:Math.atan2(-this.right.y,this.up.y)),Q=L<t.aimCone?3:1.7;E+=We((V*K+z*O)*Q,-b*.9,b*.9),M+=We((z*K-V*O)*Q,-b*.9,b*.9),this.tracking=!0}}if(C)this.quat.multiply(ci.setFromEuler(vu.set(M*e,-E*e,0,"XYZ")));else{this.quat.premultiply(ci.setFromAxisAngle(v0,-E*e)),$e.set(-this.fwd.z,0,this.fwd.x),$e.lengthSq()>1e-6&&this.quat.premultiply(ci.setFromAxisAngle($e.normalize(),M*e)),this.axes();let N=Math.atan2(-this.right.y,this.up.y),L=We(y*1.05,-1.05,1.05)+(this.parts.wingR-this.parts.wingL)*.25,V=We((L-N)*4.6,-n.roll,n.roll);this.quat.multiply(ci.setFromAxisAngle($e.set(0,0,1),-V*e))}d=Math.hypot(E,M)}else{d=this.cp*n.turn*u*c*h*(this.stalled?.35:1),d<0&&(d*=.5);let b=this.cr*n.roll*We(o/(n.corner*.7),.3,1)*(.6+.4*c)+(this.parts.wingL-this.parts.wingR)*.3,y=this.cy*Math.min(.35,n.turn*.6)*u;ci.setFromEuler(vu.set(d*e,-y*e,-b*e,"XYZ")),this.quat.multiply(ci)}this.stalled&&($e.set(0,-1,0).cross(this.fwd).negate(),$e.lengthSq()>1e-4&&this.quat.premultiply(ci.setFromAxisAngle($e.normalize(),e*(.35+.8*(1-o/n.stall))))),this.quat.normalize(),this.axes();let f=n.accel*l*(this.ab?this.boostMode?1.4:1:.1+.6*this.throttle);this.easy&&o<n.stall*1.7&&(f=Math.max(f,n.accel*l*1.2)),f*=We((15e3-this.pos.y)/4e3,.15,1);let p=n.accel*(o/n.maxSpeed)*(o/n.maxSpeed)*(i.brake?2.8:1),x=d/n.turn,g=n.accel*(this.easy?.85:1.5)*x*x;this.speed=We(o+(f-p-g-9.81*this.fwd.y*(this.easy?.7:1))*e,this.easy?n.stall*1.15:25,n.maxSpeed*1.25),this.vel.copy(this.fwd).multiplyScalar(this.speed),this.stalled&&(this.vel.y-=(n.stall-o)*1.2+8),this.pos.addScaledVector(this.vel,e),this.gload=d*o/9.81+(this.easy?1:this.up.y);let m=t.world.surfaceAt(this.pos.x,this.pos.z);if(this.pos.y<m+3)if(this.isPlayer&&t.cheats.god)this.pos.y=m+3,this.fwd.y<.05&&this.quat.premultiply(ci.setFromAxisAngle(this.right,.25));else{this.pos.y=m+2,this.crashed=!0,this.hp=0,this.kill(this.lastHitBy,!0);return}if(this.gun){let b=this.gun;i.gun&&!b.over&&b.ammo>0?this.fireGun(e):(b.acc=Math.min(1,b.acc+e*b.def.rof),b.heat=Math.max(0,b.heat-e*.3)),b.over&&b.heat<.35&&(b.over=!1)}for(let b of this.slots)b.cd>0&&(b.cd-=e);this.flareCd>0&&(this.flareCd-=e),this.updateLock(e),this.kind==="bomber"&&this.updateTurret(e),this.jinkT>0&&(this.jinkT-=e),this.mesh.position.copy(this.pos),this.mesh.quaternion.copy(this.quat),this.mesh.userData.swing&&(this.sweep=(this.sweep||0)+(We((this.speed-130)/170,0,1)*46-(this.sweep||0))*Math.min(1,e*1.5),pu(this.mesh,this.sweep));let _=this.mesh.userData.flames;if(_&&_.length){let b=this.ab?7.5+Math.random()*1.2:.3+this.throttle*1.3,y=this.ab?1:.62;for(let I of _)I.scale.set(y,y,b)}if(this.fxT-=e,this.fxT<=0){this.fxT=this.isPlayer?.03:.07;let b=this.hp/this.maxHp;if(this.burn>0?($e.copy(this.pos).addScaledVector(this.fwd,-this.half),r.flame($e,7),r.trail($e,.08,.08,.08,7,2.2,.7)):b<.5&&($e.copy(this.pos).addScaledVector(this.fwd,-this.half),r.trail($e,.16,.16,.17,5,1.8,b<.25?.7:.4)),this.trailColor&&(this.isPlayer||Math.abs(this.gload)>5)){let y=We((Math.abs(this.gload)-2.5)/6,.08,.6),I=this.trailColor;for(let A of[1,-1])$e.copy(this.pos).addScaledVector(this.right,A*this.tip[0]).addScaledVector(this.up,this.tip[1]).addScaledVector(this.fwd,this.half-this.tip[2]),r.trail($e,I.r,I.g,I.b,1.6,1.3,y)}}this.burn>0&&(this.burn-=e,this.hp-=this.maxHp*.025*e,this.hp<=0&&this.kill(this.lastHitBy))}updateDying(e){if(this.removed)return;let t=this.g;this.dying-=e,this.vel.y-=14*e,this.vel.multiplyScalar(1-.15*e),this.pos.addScaledVector(this.vel,e),this.quat.multiply(ci.setFromEuler(vu.set(-.5*e,0,-3.2*e*(this.spin||1)))),this.axes(),this.mesh.position.copy(this.pos),this.mesh.quaternion.copy(this.quat),this.fxT-=e,this.fxT<=0&&(this.fxT=.04,t.fx.flame(this.pos,9),t.fx.trail(this.pos,.07,.07,.07,9,2.6,.8)),(this.pos.y<t.world.surfaceAt(this.pos.x,this.pos.z)+2||this.dying<=0)&&(t.boom(this.pos,1.6),this.remove())}remove(){this.removed||(this.removed=!0,this.g.scene.remove(this.mesh))}damage(e,t,n){if(!this.alive)return;if(this.isPlayer){if(this.g.cheats.god)return;e*=this.g.dmgMul}else this.kind!=="fighter"&&!(t&&t.isPlayer)&&(e*=.3);this.hp-=e,t&&(this.lastHitBy=t),this.jinkT=1.6;let i;n?(Ea.copy(n).sub(this.pos).applyQuaternion(ci.copy(this.quat).invert()),i=Ea.x>2?"wingR":Ea.x<-2?"wingL":Ea.z>1.5?Math.random()<.5?"engine":"tail":null):i=["engine","wingL","wingR","tail"][Math.random()*4|0],i&&(this.parts[i]=Math.max(0,this.parts[i]-e/(this.maxHp*.55)),i==="engine"&&this.parts.engine<.45&&Math.random()<.3&&(this.burn=6)),this.isPlayer?this.g.onPlayerHit(e):this.ai&&this.kind==="fighter"&&t&&t.isAircraft&&t.team!==this.team&&t.alive&&Math.random()<.35&&(this.ai.target=t,this.ai.think=4),this.hp<=0&&this.kill(t)}kill(e,t){this.alive&&(this.alive=!1,this.hp=0,this.dying=t?0:this.kind==="fighter"?4.5:7,this.spin=Math.random()<.5?1:-1,this.g.boom(this.pos,this.kind==="fighter"?1.3:2.4),t&&this.remove(),this.g.onKill(this,e||this.lastHitBy,t))}fireGun(e){let t=this.gun,n=this.g,i=t.def;t.acc+=e*i.rof;let r=Math.floor(t.acc);if(r<=0)return;t.acc-=r;let a=this.fwd;if(this.isPlayer&&n.assist&&this.target&&this.target.alive){n.leadPoint(this,this.target,dn),dn.sub(this.pos);let l=dn.length();dn.normalize(),n.inCircle=l<1700&&dn.angleTo(this.fwd)<n.aimCone,n.inCircle&&(a=Ea.copy(this.fwd).lerp(dn,this.easy?1:.75).normalize())}let o=!0;for(;r-- >0&&t.ammo>0;){$e.copy(this.pos).addScaledVector(this.fwd,this.half+1).addScaledVector(this.up,-.4);let l=i.spread,c=a.x+(Math.random()-.5)*2*l,h=a.y+(Math.random()-.5)*2*l,u=a.z+(Math.random()-.5)*2*l,d=Lr+this.speed;n.bullets.add($e.x,$e.y,$e.z,c*d,h*d,u*d,1.5,i.dmg*this.stats.gunDmg*(this.isPlayer&&this.easy?.5:.3),this.team,this),o||t.ammo--,t.heat+=i.heat*this.stats.gunHeat*.5}t.heat>=1&&(t.heat=1,t.over=!0),this.isPlayer?(Ee.gun(),n.shake=Math.max(n.shake,this.easy?.06:.25)):n.distToPlayer(this.pos)<900&&Ee.gun(),n.fx.glow($e,9,1,.8,.4)}updateTurret(e){let t=this.g;if(this.turretCd-=e,this.turretCd>0)return;let n=t.nearestEnemy(this,1100,!0);if(!n){this.turretCd=.6;return}this.turretBurst<=0&&(this.turretBurst=10),this.turretBurst--,this.turretCd=this.turretBurst<=0?1.6+Math.random()*1.4:.09,$e.subVectors(n.pos,this.pos);let i=$e.length();$e.addScaledVector(n.vel,i/900).addScaledVector(this.vel,-i/900);let r=i*.035;$e.x+=(Math.random()-.5)*r,$e.y+=(Math.random()-.5)*r,$e.z+=(Math.random()-.5)*r,$e.normalize().multiplyScalar(900).add(this.vel),t.bullets.add(this.pos.x,this.pos.y+3,this.pos.z,$e.x,$e.y,$e.z,1.4,3,this.team,this)}curSlot(){return this.slots[this.slot]}updateLock(e){let t=this.slots[this.slot],n=this.target,i=!1,r=1;t&&t.count>0&&n&&n.alive&&(t.def.kind==="ir"||t.def.kind==="radar"||t.def.kind==="agm")&&t.def.kind==="agm"==!n.isAircraft&&($e.subVectors(n.pos,this.pos),$e.length()<t.def.range*this.stats.lockRange&&this.fwd.angleTo($e)<t.def.cone*(this.isPlayer&&this.easy?1.5:1)&&this.g.world.los(this.pos,n.pos)&&(i=!0,r=n.stats&&n.stats.stealth||1)),i?this.lockT=Math.min(1,this.lockT+e/(t.def.lockTime*this.stats.lockTime*r*(this.isPlayer&&this.easy?.55:1))):this.lockT=Math.max(0,this.lockT-e*1.5),this.locked=i&&this.lockT>=1}fireSlot(){let e=this.slots[this.slot];if(!e||e.count<=0||e.cd>0)return!1;let t=e.def;if(t.kind==="ir"||t.kind==="radar"||t.kind==="agm"){if(!this.locked||!this.target||!this.target.alive)return!1;this.g.spawnMissile(this,t,this.target),e.cd=.7}else t.kind==="rocket"?(this.g.spawnMissile(this,t,null),e.cd=.12):t.kind==="bomb"&&(this.g.spawnBomb(this,t),e.cd=.28);return this.isPlayer&&this.g.cheats.ammo||e.count--,!0}dropFlare(){return this.flares<=0||this.flareCd>0||!this.alive?!1:(this.isPlayer&&this.g.cheats.ammo||this.flares--,this.flareCd=.55,this.g.spawnFlare(this),!0)}};function y0(s,e,t){let n=[],i=(r,a,o)=>{let l=xn[r];if(!l||!a)return;let c=a*l.per*(l.kind==="bomb"&&o?2:1);n.push({def:l,count:c,max:c,cd:0})};return i(e,s.hard[0]),i(t,s.hard[1],s.attacker),n}var ol=class{constructor(e,t,n,i,r,a={}){this.g=e,this.isAircraft=!1,this.kind=t,this.team=n;let o=f0[t],l=t==="ship"||t==="cargo",c=a.exact?{x:i,z:r,y:l?0:e.world.surfaceAt(i,r)}:e.world.findSite(i,r,l);this.pos=new qn(c.x,c.y,c.z),this.vel=new qn,this.hp=this.maxHp=Math.round(o.hp*(a.hpMul||1)),this.radius=o.radius,this.name=a.name||o.name,this.alive=!0,this.essential=!!a.essential,this.cd=3+Math.random()*6,this.burst=0,this.bcd=0,this.skill=a.skill===void 0?.5:a.skill,this.armed=t==="sam"||t==="aaa"||t==="ship",this.mesh=p0(t,n),this.mesh.position.copy(this.pos),this.mesh.rotation.y=a.rot===void 0?Math.random()*6.28:a.rot,this.aim=new qn(this.pos.x,this.pos.y+o.radius*.5,this.pos.z),e.scene.add(this.mesh)}update(e){if(!this.alive||!this.armed)return;let t=this.g;if((this.kind==="sam"||this.kind==="ship")&&(this.cd-=e,this.cd<=0)){let n=t.nearestEnemy(this,Ah.range,!0,t.samCeiling);n&&t.world.los(this.aim,n.pos)?(t.spawnMissile(this,Ah,n),this.cd=(this.kind==="ship"?15:11)-this.skill*4+Math.random()*4):this.cd=1.2}if((this.kind==="aaa"||this.kind==="ship")&&(this.bcd-=e,this.bcd<=0)){let n=t.nearestEnemy(this,2600,!0,t.samCeiling);if(!n){this.bcd=.8;return}this.burst<=0&&(this.burst=9),this.burst--,this.bcd=this.burst<=0?2.6-this.skill+Math.random():.1,$e.subVectors(n.pos,this.aim);let i=$e.length(),r=i/850;$e.addScaledVector(n.vel,r);let a=i*(.07-.04*this.skill);$e.x+=(Math.random()-.5)*a,$e.y+=(Math.random()-.5)*a,$e.z+=(Math.random()-.5)*a,Math.random()<.25&&(dn.copy(this.aim).add($e),t.fx.flak(dn)),$e.normalize().multiplyScalar(850),t.bullets.add(this.aim.x,this.aim.y+4,this.aim.z,$e.x,$e.y,$e.z,3,5,this.team,this)}}damage(e,t){this.alive&&(this.hp-=e,this.hp<=0&&this.kill(t))}kill(e){if(!this.alive)return;this.alive=!1,this.hp=0;let t=this.g;t.boom(this.aim,this.radius>20?3:1.8),this.mesh.scale.y=.35,this.mesh.traverse(n=>{n.material&&(n.material=By)}),t.smokers.push({pos:this.aim.clone(),t:30,size:this.radius>20?30:16}),t.onKill(this,e,!1)}},By=new ni({color:1841946});var kr=F,ls=new kr,Je=new kr,zy=new kr,Hy=s=>{for(;s>Math.PI;)s-=Math.PI*2;for(;s<-Math.PI;)s+=Math.PI*2;return s},Ls=class{constructor(e,t=.5){this.ac=e,this.skill=t,this.think=Math.random(),this.target=null,this.msCd=5+Math.random()*8,this.err=new kr,this.maxIn=.72+.28*t,this.offset=new kr((Math.random()-.5)*700,80+Math.random()*160,250+Math.random()*300),this.jink=new kr,this.jinkSet=0,this.orbit=Math.random()*6.28,this.extend=0,this.burst=0}update(e,t){let n=this.ac,i=n.input;if(i.gun=!1,i.brake=!1,i.ab=!1,i.yaw=0,n.kind!=="fighter")return this.route(e,t);let r=t.world,a=t.aiMinAlt,o=n.pos.y-r.surfaceAt(n.pos.x,n.pos.z),l=n.pos.y+n.vel.y*2.2-r.surfaceAt(n.pos.x+n.vel.x*2.2,n.pos.z+n.vel.z*2.2),c=n.pos.y+n.vel.y*4.5-r.surfaceAt(n.pos.x+n.vel.x*4.5,n.pos.z+n.vel.z*4.5);if(Math.min(o,l,c)<a){i.roll=n.up.y<0?Math.sign(n.right.y||1):We(n.right.y*4,-1,1),i.pitch=n.up.y>.4?1:.1,i.throttle=1,i.ab=!0;return}if(n.pos.y>9e3){Je.copy(n.pos).addScaledVector(n.fwd,2e3),Je.y=6e3,this.steerTo(Je),i.throttle=.8;return}if(r.outOfBounds(n.pos,2200)){Je.set(0,Math.max(n.pos.y,r.map.base+1500),0),this.autopilot(Je,1,n.stats.maxSpeed*.75);return}if(this.think-=e,this.think<=0&&(this.think=.5+Math.random()*.7,this.pickTarget(t),this.err.set(Math.random()-.5,Math.random()-.5,Math.random()-.5).multiplyScalar(2)),n.incoming>0&&n.threat&&n.threat.pos.distanceTo(n.pos)<2600){n.flares>0&&n.flareCd<=0&&Math.random()<(.5+1.5*this.skill)*e&&n.dropFlare(),Je.copy(n.threat.dir).cross(zy.set(0,1,0)),Je.dot(n.fwd)<0&&Je.negate(),Je.multiplyScalar(1500).add(n.pos),Je.y=n.pos.y-200,this.steerTo(Je),i.throttle=1,i.ab=!0;return}if(n.jinkT>0&&this.skill>.55){this.jinkSet<=0&&(this.jink.set(Math.random()-.5,Math.random()-.3,Math.random()-.5).normalize(),this.jinkSet=1.2),this.jinkSet-=e,Je.copy(n.pos).addScaledVector(n.fwd,500).addScaledVector(this.jink,900),this.steerTo(Je),i.throttle=1,i.ab=!0;return}let h=this.target;if(!h||!h.alive)return n.target=null,this.cruise(e,t);n.target=h,ls.subVectors(h.pos,n.pos);let u=ls.length();if(!h.isAircraft)return this.strike(e,t,h,u);if(this.extend>0){this.extend-=e,Je.copy(n.pos).addScaledVector(n.fwd,1500),Je.y=n.pos.y+100,this.steerTo(Je),i.throttle=1,i.ab=!0;return}if(u<1600){let p=u/Lr;Je.copy(h.pos).addScaledVector(h.vel,p).addScaledVector(n.vel,-p)}else Je.copy(h.pos);Je.addScaledVector(this.err,u*.09*(1-this.skill)*(1-this.skill));let d=u<1300&&h.fwd.dot(ls)<-.8*u&&n.fwd.dot(ls)>.8*u;d&&this.skill<.7&&Je.addScaledVector(n.right,this.offset.x>0?260:-260).addScaledVector(n.up,120);let f=this.steerTo(Je);this.burst-=e,this.burst<-.5-(1-this.skill)&&(this.burst=.5+this.skill),u<950&&f<.045+.04*(1-this.skill)&&this.burst>0&&!(d&&this.skill<.7)&&(i.gun=!n.gun.over),this.msCd-=e,n.locked&&this.msCd<=0&&u>450&&(h.incoming<1||this.skill>.85)&&n.fireSlot()&&(this.msCd=16-9*this.skill+Math.random()*5),i.throttle=1,i.ab=u>1400||n.speed<n.stats.corner*.9,u<420&&f<.5&&n.speed>h.speed+10&&(i.throttle=.15,i.ab=!1,i.brake=!0),u<130&&(this.extend=1.5+Math.random())}strike(e,t,n,i){let r=this.ac,a=r.input;if(this.extend>0){this.extend-=e,Je.copy(r.pos).addScaledVector(r.fwd,2500),Je.y=n.pos.y+900,this.autopilot(Je,1,r.stats.maxSpeed*.7);return}Je.copy(n.pos),Je.y+=i>2500?500:10;let o=this.steerTo(Je);a.throttle=.8,i<1100&&o<.05&&(a.gun=!r.gun.over),this.msCd-=e,r.locked&&this.msCd<=0&&r.fireSlot()&&(this.msCd=5+Math.random()*3),i<500&&(this.extend=7)}cruise(e,t){let n=this.ac,i=n.protect&&n.protect.alive?n.protect:null;if(i){Je.copy(i.pos).addScaledVector(i.right,this.offset.x).addScaledVector(i.fwd,-this.offset.z+600),Je.y+=this.offset.y;let r=Je.distanceTo(n.pos);this.autopilot(Je,1,We(i.speed+(r-300)*.15,i.speed*.8,n.stats.maxSpeed))}else{this.orbit+=e*.05;let r=t.focus;Je.set(r.x+Math.cos(this.orbit)*2500,Math.max(r.y,t.world.map.base+1200),r.z+Math.sin(this.orbit)*2500),this.autopilot(Je,1,n.stats.maxSpeed*.6)}}route(e,t){let n=this.ac;n.incoming>0&&n.flares>0&&n.flareCd<=0&&Math.random()<e*1.2&&n.dropFlare();let i=n.waypoints;if(!i||!i.length){Je.copy(n.pos).addScaledVector(n.fwd,3e3),this.autopilot(Je,.5,n.cruise);return}let r=i[Math.min(n.wp,i.length-1)],a=r.x-n.pos.x,o=r.z-n.pos.z;if(a*a+o*o<700*700&&(n.wp<i.length-1?n.wp++:n.arrived||(n.arrived=!0,t.onArrive(n))),n.arrived){Je.copy(n.pos).addScaledVector(n.fwd,3e3),Je.y=r.y,this.autopilot(Je,.5,n.cruise);return}this.autopilot(r,.55,n.cruise);let l=t.world.surfaceAt(n.pos.x+n.vel.x*6,n.pos.z+n.vel.z*6);n.pos.y-l<350&&(n.input.pitch=.8)}pickTarget(e){let t=this.ac,n=null,i=1e12,r=t.role==="escort"&&t.protect&&t.protect.alive?t.protect:null,a=t.role==="striker"?e.grounds:e.aircraft;for(let o of a){if(!o.alive||o.team===t.team)continue;let l=o.pos.distanceTo(t.pos);if(!(r&&o.pos.distanceTo(r.pos)>4500&&l>2500)){if(t.prefer&&t.prefer.includes(o.kind)&&(l*=.3),o.isPlayer&&(l*=e.playerThreat),o===this.target)l*=.8;else if(o.isAircraft){let c=0;for(let h of e.aircraft)h.alive&&h.ai&&h!==t&&h.team===t.team&&h.ai.target===o&&c++;l*=1+.7*c,o.isPlayer&&c>=2&&(l*=6)}l<i&&(i=l,n=o)}}if(!n&&t.role==="striker")for(let o of e.aircraft){if(!o.alive||o.team===t.team)continue;let l=o.pos.distanceTo(t.pos);l<i&&(i=l,n=o)}if(n!==this.target&&(t.lockT=0),this.target=n,n&&t.slots.length>1){let o=n.isAircraft?["ir","radar"]:["agm"],l=t.slots.findIndex(c=>c.count>0&&o.includes(c.def.kind));l>=0&&(t.slot=l)}}steerTo(e){let t=this.ac,n=t.input;ls.subVectors(e,t.pos).normalize();let i=ls.dot(t.right),r=ls.dot(t.up),a=ls.dot(t.fwd),o=Math.acos(We(a,-1,1)),l=this.maxIn;if(o<.12)n.pitch=We(r*10,-1,1)*l,n.yaw=We(i*10,-1,1),n.roll=We(i*4,-.5,.5);else{let c=Math.atan2(i,r);n.roll=We(c*2.2,-1,1);let h=Math.abs(c);n.pitch=h<.9?We(o*2.5,.2,1)*l:h<1.6?.25:0,n.yaw=We(i*2,-.6,.6)}return o}autopilot(e,t,n){let i=this.ac,r=i.input,a=e.x-i.pos.x,o=e.z-i.pos.z,l=Hy(Math.atan2(a,-o)-Math.atan2(i.fwd.x,-i.fwd.z)),c=We(l*1.5,-t,t),h=Math.atan2(-i.right.y,i.up.y);r.roll=We((c-h)*2.5,-1,1),r.yaw=We(l*2.5,-1,1);let u=Math.hypot(a,o),d=We((e.y-i.pos.y)/Math.max(900,u*.6),-.3,.3);r.pitch=We((d-i.fwd.y)*5+Math.abs(Math.sin(h))*Math.min(1,Math.abs(l))*.9,-1,1),r.throttle=We(.6+(n-i.speed)*.03,.05,1),r.ab=i.speed<n-50,r.brake=i.speed>n+40}};var ks=F,mt=new ks,Tn=new ks,Aa=new ks,yu=new Ft,_u=new Ft,_0=new Pe,bu=new ks(0,0,-1),ll=[[8010548,5910314,1842204],[7040850,5067324,11549230],[4869976,3356478,12729147],[9075290,6247232,8003359]],Vy=[9279395,7568778,2774952],Mu=new Qi(.28,.28,3.6,6).rotateX(Math.PI/2),Gy=new pt({color:15263976,roughness:.4,metalness:.3}),Wy=new ni({color:3950136}),Su=class{constructor(e){this.max=e,this.n=0;for(let t of["x","y","z","vx","vy","vz","life","dmg"])this[t]=new Float32Array(e);this.team=new Uint8Array(e),this.owner=new Array(e)}add(e,t,n,i,r,a,o,l,c,h){if(this.n>=this.max)return;let u=this.n++;this.x[u]=e,this.y[u]=t,this.z[u]=n,this.vx[u]=i,this.vy[u]=r,this.vz[u]=a,this.life[u]=o,this.dmg[u]=l,this.team[u]=c,this.owner[u]=h}kill(e){let t=--this.n;if(e!==t)for(let n of["x","y","z","vx","vy","vz","life","dmg","team","owner"])this[n][e]=this[n][t];this.owner[t]=null}update(e,t){for(let n=this.n-1;n>=0;n--){let i=this.x[n],r=this.y[n],a=this.z[n],o=this.vx[n]*e,l=this.vy[n]*e,c=this.vz[n]*e;this.vy[n]-=6*e,this.life[n]-=e;let h=this.life[n]<=0;if(!h){let u=o*o+l*l+c*c,d=t.targetsFor[this.team[n]];for(let p=0;p<d.length;p++){let x=d[p],g=x.aim,m=g.x-i,_=g.y-r,b=g.z-a,y=x.radius+70;if(m*m+_*_+b*b>y*y)continue;let I=We((m*o+_*l+b*c)/u,0,1),A=i+o*I,R=r+l*I,E=a+c*I,M=A-g.x,v=R-g.y,C=E-g.z;if(M*M+v*v+C*C<x.radius*x.radius){mt.set(A,R,E);let P=this.owner[n];x.damage(this.dmg[n],P,mt),t.fx.spark(mt),P===t.player&&(t.hitMarker=.12,Ee.hitMarker()),h=!0;break}}let f=r+l;if(!h&&f<3200){let p=i+o,x=a+c,g=t.world.heightAt(p,x);f<g?(mt.set(p,g,x),t.fx.dust(mt),h=!0):t.world.map.water&&f<0&&(mt.set(p,0,x),t.world.addRipple(p,x,3.5,.35),Math.random()<.4&&t.fx.splash(mt),h=!0)}}h?this.kill(n):(this.x[n]=i+o,this.y[n]=r+l,this.z[n]=a+c)}}},cl=class{constructor(e,t,n,i){this.mission=e,this.save=t,this.onEnd=n,this.settings=t.s.settings,this.cheats=t.s.cheats,this.scene=new Cn,this.camera=new Tt(62,window.innerWidth/window.innerHeight,2,6e4),this.world=new nl(this.scene,e.map,e.tod,e.seed||7,this.settings.quality,i),i&&this.world.makeEnvironment(i),this.fx=new rl(this.scene,this.settings.quality),this.aircraft=[],this.grounds=[],this.missiles=[],this.bombs=[],this.flares=[],this.smokers=[],this.bullets=new Su(700),this.targetsFor=[[],[]],this.time=0,this.phaseIdx=-1,this.phase=null,this.phaseTime=0,this.objective="",this.ended=!1,this.finished=!1,this.result=null,this.endTimer=0,this.feed=[],this.radioMsg=null,this.shake=0,this.hitMarker=0,this.flash=0,this.kills=0,this.groundKills=0,this.dmgTaken=0,this.wave=0,this.samCeiling=null,this.aiMinAlt=230,this.playerThreat=1,this.ctlMode=this.settings.controls||"easy",this.assist=this.ctlMode!=="manual",this.aimCone=this.ctlMode==="easy"?.13:.06,this.inCircle=!1,this.boostMode=(this.settings.speed||"boost")==="boost",this.retarget=0,this.zoom=0,this.kick=0,this.boost=1,this.boostLock=!1;let r=e.campaign&&this.settings.difficulty||"normal";this.skillMul=r==="easy"?.6:r==="hard"?1.3:1,this.dmgMul=r==="easy"?.6:r==="hard"?1.35:e.mult?e.mult<1?.7:e.mult>1.5?1.3:1:1,this.focus=new ks(0,this.world.map.base+1800,0),this.navPoint=null,this.navLabel="",this.warn="",this.timer=null,this.oob=0,this.msSide=1,this.camMode=0,this.allyN=1,this.vars={},this.camQ=new Ft;let a=e.start||{x:0,y:2e3,z:6e3,heading:0};if(this.addPlayer(a),e.setup&&e.setup(this),!e.free){for(let o of Rh(e.tier||1))if(!this.aircraft.some(l=>l.jet.id===o&&l.team===1)){let l=ll[(o.length*3+o.charCodeAt(1))%ll.length];Ps(jt[o],{colors:l,enemy:!0,pat:l[0]===4869976?"splinter":"camo"})}}this.nextPhase(),Ee.engineStart()}addPlayer(e){let t=this.save.currentJet(),n=this.save.jetState(t.id),i=Rs.find(o=>o.id===n.trail)||Rs[0],r=e.agl?this.world.surfaceAt(e.x,e.z)+e.agl:e.y,a=new Pr(this,{isPlayer:!0,team:0,name:"You",jet:t,stats:Go(t,n.up),x:e.x,y:r,z:e.z,heading:e.heading||0,mesh:Ps(t,{paint:n.paint,emblem:n.emblem,hi:!0}),slots:y0(t,n.a,n.b),flares:t.flares,trailColor:new ue(i.c),speed:e.speed});return this.player=a,this.aircraft.push(a),this.camQ.copy(a.quat),a}addFighter(e,t,n,i,r,a,o,l={}){let c=jt[t]||jt.sparrow;e===1&&(o=We(o*this.skillMul,.03,.98));let h=Math.round(o*3),u=Go(c,{engine:h,airframe:h,armor:h,avionics:h,gun:h}),d=e===1?ll[l.ace?0:(t.length*3+t.charCodeAt(1))%ll.length]:Vy,f=c.tier>=4?"ir3":c.tier>=3?"ir2":"ir1",p=[{def:xn[f],count:c.tier>=3?4:2,max:4,cd:0}];l.role==="striker"&&p.push({def:xn.agm,count:4,max:4,cd:0});let x=new Pr(this,{team:e,jet:c,stats:u,x:n,y:i,z:r,heading:a,name:l.name||(e===1?c.name:++this.allyN===2?"Echo":"Falcon "+this.allyN),mesh:Ps(c,{colors:d,emblem:l.ace?"skull":"none",enemy:e===1,pat:e===1?l.ace||d[0]===4869976?"splinter":"camo":"lowvis",num:String(11+(Math.random()*6|0)*7)}),slots:p,flares:Math.round(3+o*8),role:l.role,protect:l.protect,prefer:l.prefer,hpMul:l.hpMul,trailColor:l.ace?new ue(16732224):new ue(16777215)});return x.ai=new Ls(x,o),x.ace=!!l.ace,this.aircraft.push(x),x}addWing(e,t,n,i,r,a,o,l,c={}){let h=c.jets||Rh(n),u=[],d=Math.cos(o),f=Math.sin(o);for(let p=0;p<t;p++){let x=p-(t-1)/2,g=c.gap||(e===1?750:240),m=Math.abs(x)*g*.6+(e===1?Math.random()*500:0),_=i+d*x*g-Math.sin(o)*m,b=a+f*x*g+Math.cos(o)*m,y=this.world.surfaceAt(_,b);u.push(this.addFighter(e,h[Math.random()*h.length|0],_,Math.max(r+(e===1?(Math.random()-.5)*500:p%2*60),y+400),b,o,We(l+(Math.random()-.5)*.15,.05,1),c))}return u}addBig(e,t,n,i,r,a,o={}){let l=mu[e],c=Math.PI/180,h={maxSpeed:250,accel:9,turn:12*c,roll:30*c,hp:o.hp||700,corner:140,stall:60,lockTime:1,lockRange:1,gunDmg:1,gunHeat:1,stealth:1},u=o.colors||(t===1?e==="bomber"?[5523775,4208687,9054754]:[15328476,14077892,11022890]:l.colors),d=new Pr(this,{kind:e,team:t,jet:l,stats:h,x:n,y:i,z:r,heading:a,name:o.name||l.name,mesh:el(e,u,t===1),gun:null,flares:10,radius:e==="bomber"?24:28,speed:o.speed||185,waypoints:o.waypoints,cruise:o.speed||185,essential:o.essential});return d.ai=new Ls(d,.5),this.aircraft.push(d),d}addGround(e,t,n,i,r={}){let a=new ol(this,e,t,n,i,r);return this.grounds.push(a),a}count(e,t){let n=0;for(let i of this.aircraft)i.alive&&i.team===e&&(!t||i.kind===t)&&n++;return n}countGround(e,t){let n=0;for(let i of this.grounds)i.alive&&i.team===e&&(!t||i.objective)&&n++;return n}distToPlayer(e){return this.camera.position.distanceTo(e)}nearestEnemy(e,t,n,i){let r=null,a=t*t;for(let o of this.aircraft){if(!o.alive||o.team===e.team||i!=null&&o.pos.y<i)continue;let l=o.pos.distanceToSquared(e.pos);l<a&&(a=l,r=o)}return r}leadPoint(e,t,n){let i=t.aim,r=i.distanceTo(e.pos)/Lr;for(let a=0;a<2;a++)n.copy(i).addScaledVector(t.vel,r).addScaledVector(e.vel,-r),r=n.distanceTo(e.pos)/Lr;return n}bombImpact(e){let t=this.player;e.copy(t.pos).addScaledVector(t.up,-2),Tn.copy(t.vel);for(let n=0;n<240;n++){Tn.y-=9.81*.15,e.addScaledVector(Tn,.15);let i=this.world.surfaceAt(e.x,e.z);if(e.y<=i)return e.y=i,!0}return!1}say(e,t=""){this.feed.push({text:e,cls:t,t:5}),this.feed.length>5&&this.feed.shift()}radio(e,t="COMMAND"){this.radioMsg={text:e,who:t,t:5.5}}boom(e,t){this.fx.explosion(e,t);let n=this.distToPlayer(e);Ee.explosion(We(1-n/5e3,.06,1)),n<400&&(this.shake=Math.max(this.shake,1.2*(1-n/400)))}onPlayerHit(e){this.dmgTaken+=e,this.flash=.35,this.shake=Math.max(this.shake,.7),Ee.hit()}onKill(e,t,n){let i=t===this.player;e.team===1?i?(e.isAircraft?this.kills++:this.groundKills++,this.say(`Destroyed ${e.name}`,"good")):t&&t.name?(this.say(`${t.name} destroyed ${e.name}`),t.isAircraft&&t.team===0&&Math.random()<.5&&this.radio(["Splash one!","Bandit down.","Good kill, good kill.","Scratch one."][Math.random()*4|0],t.name.toUpperCase())):n&&this.say(`${e.name} crashed`):e.isPlayer||this.say(`${e.name} was lost`,"bad"),this.mission.onKill&&this.mission.onKill(this,e,t)}onArrive(e){this.mission.onArrive&&this.mission.onArrive(this,e)}spawnMissile(e,t,n){let i={def:t,target:n,team:e.team,owner:e,life:0,pos:e.pos.clone(),dir:new ks,speed:0,fxT:0,prev:new ks};return e.isAircraft?(this.msSide=-this.msSide,i.dir.copy(e.fwd),i.pos.addScaledVector(e.up,-1.6).addScaledVector(e.right,this.msSide*3.2),i.speed=e.speed+40,t.kind==="rocket"&&(i.dir.x+=(Math.random()-.5)*.012,i.dir.y+=(Math.random()-.5)*.012,i.dir.normalize(),i.speed=e.speed+250)):(i.pos.copy(e.aim),i.pos.y+=6,i.dir.subVectors(n.pos,i.pos).normalize(),i.dir.y+=.7,i.dir.normalize(),i.speed=140),i.mesh=new Ae(Mu,Gy),t.kind==="rocket"&&i.mesh.scale.setScalar(.6),this.scene.add(i.mesh),this.missiles.push(i),e===this.player?t.kind==="rocket"?Ee.rocket():Ee.missile():this.distToPlayer(i.pos)<1500&&Ee.rocket(),n===this.player&&this.radio("Missile launch! Break, break!","RWR"),i}spawnBomb(e,t){let n={def:t,owner:e,team:e.team,pos:e.pos.clone().addScaledVector(e.up,-2),vel:e.vel.clone()};n.mesh=new Ae(Mu,Wy),n.mesh.scale.set(1.8,1.8,.8),this.scene.add(n.mesh),this.bombs.push(n)}spawnFlare(e){this.msSide=-this.msSide;let t={isFlare:!0,alive:!0,life:3.5,radius:5,pos:e.pos.clone().addScaledVector(e.up,-2),aim:null,vel:e.vel.clone().multiplyScalar(.55).addScaledVector(e.up,-35).addScaledVector(e.right,this.msSide*25)};t.aim=t.pos,this.flares.push(t);for(let n of this.missiles)n.target===e&&n.def.flareRes<1&&Math.random()>n.def.flareRes+(n.owner===this.player&&this.ctlMode==="easy"?.3:0)&&(n.target=t)}blast(e,t,n,i,r){let a=t.blast||0;if(a){for(let o of this.grounds){if(!o.alive||o.team===i||o===r)continue;let l=o.aim.distanceTo(e)-o.radius;l<a&&o.damage(t.dmg*We(1-l/a,.15,1),n)}for(let o of this.aircraft){if(!o.alive||o.team===i||o===r)continue;let l=o.pos.distanceTo(e);l<a&&o.damage(t.dmg*.4*(1-l/a),n,e)}}}detonate(e,t){let n=e.def;this.boom(e.pos,n.blast?1+n.blast/40:.9),t&&t.alive&&t.damage&&(t.damage(n.dmg*(.75+Math.random()*.5),e.owner,e.pos),e.owner===this.player&&(this.hitMarker=.3,Ee.hitMarker())),this.blast(e.pos,n,e.owner,e.team,t),e.dead=!0}updateMissiles(e){let t=this.fx;for(let n of this.missiles){let i=n.def;n.life+=e,n.life<(i.burn||1.5)?n.speed=Math.min(i.speed,n.speed+420*e):n.speed-=45*e;let r=n.target;if(r&&!r.alive&&(r=n.target=null),n.prev.copy(n.pos),r){mt.subVectors(r.aim,n.pos);let o=mt.length();mt.addScaledVector(r.vel,o/Math.max(200,n.speed)*.85).normalize();let l=n.dir.angleTo(mt);if(l>1.25&&n.life>1)n.target=r=null;else{let c=i.turn*e*We(n.speed/i.speed,.3,1)*(n.life<.35?n.owner===this.player?.7:.15:1);l<=c?n.dir.copy(mt):(Tn.crossVectors(n.dir,mt),Tn.lengthSq()>1e-10&&n.dir.applyAxisAngle(Tn.normalize(),c))}}else i.kind==="rocket"&&(n.dir.y-=.03*e,n.dir.normalize());n.pos.addScaledVector(n.dir,n.speed*e);let a=7;if(r)b0(n.prev,n.pos,r.aim)<r.radius+a&&(n.pos.copy(Aa),this.detonate(n,r));else if(i.kind==="rocket"){for(let o of this.targetsFor[n.team])if(b0(n.prev,n.pos,o.aim)<o.radius+2){n.pos.copy(Aa),this.detonate(n,o);break}}if(!n.dead){let o=this.world.surfaceAt(n.pos.x,n.pos.z);n.pos.y<o?(n.pos.y=o+1,this.detonate(n,null)):(n.life>16||n.speed<170)&&(t.flak(n.pos),n.dead=!0)}n.mesh.position.copy(n.pos),n.mesh.quaternion.setFromUnitVectors(bu,n.dir),n.fxT-=e,n.fxT<=0&&!n.dead&&(n.fxT=.022,mt.copy(n.pos).addScaledVector(n.dir,-2.5),n.life<(i.burn||1.5)&&(t.trail(mt,.92,.92,.92,i.kind==="rocket"?2.5:4,1.5,.55),t.glow(mt,12,1,.75,.4))),n.dead&&this.scene.remove(n.mesh)}this.missiles.some(n=>n.dead)&&(this.missiles=this.missiles.filter(n=>!n.dead))}updateBombs(e){for(let t of this.bombs){t.vel.y-=9.81*e,t.pos.addScaledVector(t.vel,e),t.mesh.position.copy(t.pos),mt.copy(t.vel).normalize(),t.mesh.quaternion.setFromUnitVectors(bu,mt);let n=null;for(let r of this.grounds)if(r.alive&&r.team!==t.team&&r.aim.distanceTo(t.pos)<r.radius+3){n=r;break}let i=this.world.surfaceAt(t.pos.x,t.pos.z);(n||t.pos.y<=i)&&(t.pos.y<i&&(t.pos.y=i+1),this.boom(t.pos,2.4),this.world.addRipple(t.pos.x,t.pos.z,22,1.1),n&&(n.damage(t.def.dmg,t.owner),t.owner===this.player&&(this.hitMarker=.3,Ee.hitMarker())),this.blast(t.pos,t.def,t.owner,t.team,n),t.dead=!0,this.scene.remove(t.mesh))}this.bombs.some(t=>t.dead)&&(this.bombs=this.bombs.filter(t=>!t.dead))}updateFlares(e){for(let t of this.flares)t.life-=e,t.vel.y-=22*e,t.vel.multiplyScalar(1-.9*e),t.pos.addScaledVector(t.vel,e),this.fx.glow(t.pos,34,1,.92,.7),Math.random()<.5&&this.fx.trail(t.pos,.95,.95,.95,2.5,1.2,.4),t.life<=0&&(t.alive=!1);this.flares.some(t=>!t.alive)&&(this.flares=this.flares.filter(t=>t.alive))}candidates(){let e=this.player,t=e.curSlot(),n=t?t.def.kind:null,i=this.targetsFor[0];if(n==="agm"||n==="bomb"||n==="rocket"){let r=i.filter(a=>!a.isAircraft);r.length&&(i=r)}else{let r=i.filter(a=>a.isAircraft);r.length&&(i=r)}return i.map(r=>{mt.subVectors(r.aim,e.pos);let a=mt.length();return{t:r,s:e.fwd.angleTo(mt)*2500+a}}).sort((r,a)=>r.s-a.s).map(r=>r.t)}autoTarget(e){let t=this.player;if(!e&&t.target&&t.target.alive)return;let n=this.candidates();n[0]!==t.target&&(t.lockT=0),t.target=n[0]||null}cycleTarget(){let e=this.player,t=this.candidates();if(!t.length){e.target=null;return}let n=t.indexOf(e.target);e.target=t[(n+1)%t.length],e.lockT=0}applyInput(e){let t=this.player;if(!t.alive||this.ended&&!this.result.win)return;let n=t.input,i=this.ctlMode==="assist";if(t.easy=this.ctlMode==="easy",n.pitch=e.pitch,n.roll=e.roll,n.yaw=t.easy?e.yaw:We(e.yaw+(i?e.roll*.45:0),-1,1),i&&Math.abs(e.roll)<.08&&Math.abs(e.pitch)<.3&&t.up.y>0&&(n.roll=We(-Math.atan2(-t.right.y,t.up.y)*1.3,-.45,.45)),t.easy&&(this.retarget-=1/60,this.retarget<=0)){this.retarget=.5;let a=this.candidates()[0],o=t.target;if(a&&a!==o&&o&&o.alive){let l=t.fwd.angleTo(mt.subVectors(o.aim,t.pos)),c=t.fwd.angleTo(mt.subVectors(a.aim,t.pos));l>.6&&c<.35&&(t.target=a,t.lockT=0)}}if(n.throttle=e.throttle,n.ab=e.ab,n.brake=e.brake,n.gun=e.gun,t.boostMode=this.boostMode,this.boostMode){let a=.016666666666666666;this.boost<=.01?this.boostLock=!0:this.boost>.25&&(this.boostLock=!1);let o=e.boost&&!this.boostLock&&!e.brake;this.boost=We(this.boost+(o?-a/7:a/11),0,1),this.cheats.ammo&&(this.boost=1),n.throttle=.72,n.ab=o}e.nextWeapon&&t.slots.length&&(t.slot=(t.slot+1)%t.slots.length,t.lockT=0,this.autoTarget(!0),Ee.click()),e.nextTarget&&(this.cycleTarget(),Ee.click()),this.autoTarget();let r=t.curSlot();r&&(r.def.kind==="rocket"?e.fireHeld:e.firePressed)&&!t.fireSlot()&&e.firePressed&&Ee.deny(),e.flare&&t.dropFlare()&&Ee.flare(),e.cam&&(this.camMode=(this.camMode+1)%2)}nextPhase(){this.phaseIdx++;let e=this.mission.phases[this.phaseIdx];if(!e)return this.end(!0);this.phase=e,this.phaseTime=0,e.start&&e.start(this),this.objective=typeof e.obj=="function"?e.obj(this):e.obj,this.objFlash=3}end(e,t){if(this.ended)return;this.ended=!0;let n=this.player,i=We(n.hp/n.maxHp,0,1);this.result={win:e,reason:t||"",time:this.time,kills:this.kills,ground:this.groundKills,hp:i,wave:this.wave,stars:e?i>.6?3:i>.3?2:1:0},this.endTimer=e?3.2:3.6,this.navPoint=null,this.warn="",e?this.radio("Mission accomplished. Outstanding flying \u2014 return to base."):n.alive&&this.radio("Mission failed. "+(t||""))}updateMission(e){if(this.ended){this.endTimer-=e,this.endTimer<=0&&!this.finished&&(this.finished=!0,this.onEnd(this.result));return}this.phaseTime+=e;let t=this.player;if(!t.alive)return this.end(!1,t.crashed?"You crashed.":"You were shot down.");for(let i of this.aircraft)if(i.essential&&!i.alive)return this.end(!1,`${i.name} was destroyed.`);for(let i of this.grounds)if(i.essential&&!i.alive)return this.end(!1,`${i.name} was destroyed.`);if(this.world.outOfBounds(t.pos,0)){if(this.oob+=e,this.warn=`LEAVING COMBAT ZONE \u2014 TURN BACK ${Math.ceil(12-this.oob)}`,this.oob>12)return this.end(!1,"You left the combat zone.")}else this.oob>0&&(this.warn=""),this.oob=0;let n=this.phase.check?this.phase.check(this,e):null;typeof this.phase.obj=="function"&&(this.objective=this.phase.obj(this)),n===!0?this.nextPhase():typeof n=="string"&&this.end(!1,n)}update(e,t){this.time+=e,this.applyInput(t);for(let a of this.aircraft)a.incoming=0,a.threat=null;for(let a of this.missiles){let o=a.target;o&&o.isAircraft&&(o.incoming++,(!o.threat||a.pos.distanceToSquared(o.pos)<o.threat.pos.distanceToSquared(o.pos))&&(o.threat=a))}let n=this.targetsFor[0],i=this.targetsFor[1];n.length=0,i.length=0;for(let a of this.aircraft)a.alive&&(a.team===1?n:i).push(a);for(let a of this.grounds)a.alive&&(a.team===1?n:i).push(a);for(let a of this.aircraft)a.alive&&a.ai&&a.ai.update(e,this),a.update(e);for(let a of this.grounds)a.update(e);this.bullets.update(e,this),this.updateMissiles(e),this.updateBombs(e),this.updateFlares(e);for(let a of this.smokers)a.t-=e,a.e=(a.e||0)-e,a.e<=0&&(a.e=.14,this.fx.smoke.emit(a.pos.x,a.pos.y,a.pos.z,(Math.random()-.5)*6,14+Math.random()*8,(Math.random()-.5)*6,5,a.size,a.size*4,.1,.1,.1,.6,.2));this.smokers.length&&this.smokers[0].t<=0&&this.smokers.shift(),this.aircraft.some(a=>a.removed&&!a.isPlayer)&&(this.aircraft=this.aircraft.filter(a=>!a.removed||a.isPlayer)),this.fx.update(e),this.updateMission(e),this.updateCamera(e),this.world.update(this.camera.position,e,this.player),this.fx.drawBullets(this.bullets);for(let a of this.feed)a.t-=e;this.feed.length&&this.feed[0].t<=0&&this.feed.shift(),this.radioMsg&&(this.radioMsg.t-=e)<=0&&(this.radioMsg=null),this.shake=Math.max(0,this.shake-e*2.5),this.hitMarker=Math.max(0,this.hitMarker-e),this.flash=Math.max(0,this.flash-e),this.objFlash>0&&(this.objFlash-=e);let r=this.player;r.alive?Ee.engineSet(r.throttle,r.ab,r.speed/r.stats.maxSpeed):Ee.engineSet(0,!1,0)}updateCamera(e){let t=this.player,n=this.camera;if(t.alive&&(t.easy&&this.camMode===0&&t.up.y>.25&&Math.abs(t.fwd.y)<.85?(_0.lookAt(Aa.set(0,0,0),t.fwd,Tn.set(0,1,0)),_u.setFromRotationMatrix(_0),_u.multiply(yu.setFromAxisAngle(mt.set(0,0,1),-Math.atan2(-t.right.y,t.up.y)*.3)),this.camQ.slerp(_u,1-Math.exp(-e*4))):this.camQ.slerp(t.quat,this.camMode===1?1:1-Math.exp(-e*6))),this.camMode===1&&t.alive)n.position.copy(t.pos).addScaledVector(t.up,1.3).addScaledVector(t.fwd,-t.half*.45+2),t.mesh.visible=!1;else{t.mesh.visible=!t.removed;let l=t.half/7,c=this.zoom;this.kick+=((t.ab?1:0)-this.kick)*Math.min(1,e*(t.ab?2.6:1.6)),mt.set(0,(4.2+1.8*c)*l,(17.5-2*c)*l+this.kick*5.5).applyQuaternion(this.camQ),n.position.copy(t.pos).add(mt)}n.quaternion.copy(this.camQ),this.shake>0&&(n.position.x+=(Math.random()-.5)*this.shake,n.position.y+=(Math.random()-.5)*this.shake,yu.setFromAxisAngle(bu,(Math.random()-.5)*.01*this.shake),n.quaternion.multiply(yu));let i=this.world.surfaceAt(n.position.x,n.position.z)+2.5;n.position.y<i&&(n.position.y=i);let r=0,a=t.target;t.alive&&this.assist&&t.input.gun?r=1:t.alive&&this.assist&&a&&a.alive&&a.isAircraft&&Tn.subVectors(a.aim,t.pos).length()<1700&&t.fwd.angleTo(Tn)<.5&&(r=.35),this.zoom+=(r-this.zoom)*Math.min(1,e*(r>this.zoom?5:2.5));let o=(62+12*We((t.speed-150)/250,0,1)+11*this.kick*(1-this.zoom))*(1-.36*this.zoom);Math.abs(o-n.fov)>.05&&(n.fov+=(o-n.fov)*Math.min(1,e*5),n.updateProjectionMatrix(),this.fx.setViewport(window.innerHeight,n.fov))}resize(e,t){this.camera.aspect=e/t,this.camera.updateProjectionMatrix(),this.fx.setViewport(t,this.camera.fov)}dispose(){Ee.engineStop(),this.scene.traverse(e=>{e.geometry&&e.geometry!==Mu&&e.geometry.dispose()}),this.world.dispose(),this.fx.dispose()}};function b0(s,e,t){Tn.subVectors(e,s);let n=Tn.lengthSq(),i=n>0?We(mt.subVectors(t,s).dot(Tn)/n,0,1):0;return Aa.copy(s).addScaledVector(Tn,i),Aa.distanceTo(t)}var Ra=new F,cs=new F,Dr=(s,e,t)=>s<e?e:s>t?t:s,kt="#ff5a4a",wu="#7dffb0",Tu="#6fc3ff",Gt="#ffd24a",Ds="#9dffc8",hl=class{constructor(e){this.cv=e,this.ctx=e.getContext("2d"),this.W=1,this.H=1,this.dpr=1,this.gfx=0,this.t=0}resize(e,t){this.dpr=Math.min(window.devicePixelRatio||1,1.5),this.W=e,this.H=t,this.cv.width=Math.round(e*this.dpr),this.cv.height=Math.round(t*this.dpr)}clear(){this.ctx.setTransform(1,0,0,1,0,0),this.ctx.clearRect(0,0,this.cv.width,this.cv.height)}proj(e,t){Ra.copy(t).applyMatrix4(e.matrixWorldInverse);let n=Ra.z>-.5;Ra.applyMatrix4(e.projectionMatrix);let i=Ra.x,r=Ra.y;return n&&(i=-i,r=-r),{x:(i*.5+.5)*this.W,y:(-r*.5+.5)*this.H,behind:n,on:!n&&Math.abs(i)<1&&Math.abs(r)<1}}draw(e,t,n){let i=this.ctx,r=this.W,a=this.H;this.t+=t,i.setTransform(this.dpr,0,0,this.dpr,0,0),i.clearRect(0,0,r,a);let o=Dr(Math.min(r/1100,a/620),.62,1.5),l=e.player,c=e.camera;c.updateMatrixWorld();let h=a/2/Math.tan(c.fov*Math.PI/360),u=(y,I)=>{i.font=`${I?"700 ":"500 "}${Math.round(y*o)}px "Segoe UI", Roboto, Arial, sans-serif`},d=Math.floor(this.t*5)%2===0;i.lineJoin="round",i.textBaseline="middle";let f=l.hp/l.maxHp;if(l.alive){let y=l.easy?12:7.5;Math.abs(l.gload)>y?this.gfx=Math.min(1,this.gfx+t*(Math.abs(l.gload)-y)*.22):this.gfx=Math.max(0,this.gfx-t*.7)}else this.gfx=0;let p=(y,I)=>{if(I<=.01)return;let A=i.createRadialGradient(r/2,a/2,Math.min(r,a)*.28,r/2,a/2,Math.max(r,a)*.72);A.addColorStop(0,`rgba(${y},0)`),A.addColorStop(1,`rgba(${y},${I})`),i.fillStyle=A,i.fillRect(0,0,r,a)};if(p("0,0,0",this.gfx*.92),p("255,40,20",Math.max(e.flash*1.6,f<.3&&l.alive?.22+.1*Math.sin(this.t*6):0)),l.alive&&!e.finished){let y=l.curSlot(),I=y?y.def.kind:null,A=I==="ir"||I==="radar"||I==="agm",R=l.target&&l.target.alive?l.target:null;i.lineWidth=1.6*o;for(let X of[e.aircraft,e.grounds])for(let w of X){if(!w.alive||w===l)continue;let U=w.aim.distanceTo(l.pos),k=this.proj(c,w.aim),$=w.team===1,Y=w===R;if(!k.on||!$&&!w.isAircraft)continue;let ee=Dr(w.radius*1.5*h/U,13*o,70*o);if($)if(i.strokeStyle=Y?kt:w.objective?Gt:"rgba(255,90,74,0.75)",i.lineWidth=(Y?2.4:1.5)*o,w.isAircraft?this.bracket(i,k.x,k.y,ee):(i.strokeRect(k.x-ee,k.y-ee,ee*2,ee*2),w.objective&&(i.beginPath(),i.moveTo(k.x-ee,k.y-ee),i.lineTo(k.x+ee,k.y+ee),i.moveTo(k.x+ee,k.y-ee),i.lineTo(k.x-ee,k.y+ee),i.globalAlpha=.5,i.stroke(),i.globalAlpha=1)),u(11),i.fillStyle=i.strokeStyle,i.textAlign="center",Y){u(12,!0),i.fillText(`${w.name}${w.ace?" \u2605":""}`,k.x,k.y-ee-20*o),i.fillText(`${(U/1e3).toFixed(1)} km`,k.x,k.y+ee+11*o);let ne=54*o;i.fillStyle="rgba(0,0,0,0.5)",i.fillRect(k.x-ne/2,k.y-ee-11*o,ne,4*o),i.fillStyle=kt,i.fillRect(k.x-ne/2,k.y-ee-11*o,ne*Dr(w.hp/w.maxHp,0,1),4*o)}else U<9e3&&i.fillText(`${(U/1e3).toFixed(1)}`,k.x,k.y+ee+9*o);else{i.strokeStyle=w.kind!=="fighter"?"#8fe8ff":Tu,i.lineWidth=1.5*o;let ne=Math.max(6*o,ee*.6);i.beginPath(),i.moveTo(k.x-ne,k.y+ne*.7),i.lineTo(k.x,k.y-ne),i.lineTo(k.x+ne,k.y+ne*.7),i.stroke(),(w.kind!=="fighter"||U<1500)&&(u(11,w.kind!=="fighter"),i.fillStyle=i.strokeStyle,i.textAlign="center",i.fillText(w.kind!=="fighter"?`${w.name}  ${Math.round(w.hp/w.maxHp*100)}%`:w.name,k.x,k.y-ne-9*o))}}for(let X of e.grounds){if(!X.alive||X.team!==0||!X.essential)continue;let w=this.proj(c,X.aim);w.on&&(i.strokeStyle="#8fe8ff",i.lineWidth=2*o,i.strokeRect(w.x-12*o,w.y-12*o,24*o,24*o),u(11,!0),i.fillStyle="#8fe8ff",i.textAlign="center",i.fillText(`${X.name} ${Math.round(X.hp/X.maxHp*100)}%`,w.x,w.y-22*o))}for(let X of e.missiles){if(X.target!==l)continue;let w=this.proj(c,X.pos);w.on&&d?(i.strokeStyle=Gt,i.lineWidth=2*o,i.beginPath(),i.moveTo(w.x,w.y-9*o),i.lineTo(w.x+8*o,w.y+7*o),i.lineTo(w.x-8*o,w.y+7*o),i.closePath(),i.stroke()):w.on||this.edgeArrow(i,w,Gt,o,"MSL")}if(e.navPoint){let X=this.proj(c,e.navPoint),w=Math.hypot(e.navPoint.x-l.pos.x,e.navPoint.y-l.pos.y,e.navPoint.z-l.pos.z);if(X.on){i.strokeStyle=Gt,i.lineWidth=2*o;let U=13*o;i.beginPath(),i.moveTo(X.x,X.y-U),i.lineTo(X.x+U,X.y),i.lineTo(X.x,X.y+U),i.lineTo(X.x-U,X.y),i.closePath(),i.stroke(),u(11,!0),i.fillStyle=Gt,i.textAlign="center",i.fillText(`${e.navLabel||"NAV"} ${(w/1e3).toFixed(1)} km`,X.x,X.y-U-9*o)}else this.edgeArrow(i,X,Gt,o,e.navLabel||"NAV")}if(e.zoom>.05&&e.assist){cs.copy(l.pos).addScaledVector(l.fwd,1200);let X=this.proj(c,cs),w=Math.tan(e.aimCone)*h,U=l.input.gun&&e.inCircle;i.globalAlpha=Math.min(1,e.zoom*1.4),i.strokeStyle=U?kt:Ds,i.lineWidth=(U?3:2)*o,i.beginPath(),i.arc(X.x,X.y,w,0,Math.PI*2),i.stroke(),i.beginPath();for(let k=0;k<4;k++){let $=k*Math.PI/2;i.moveTo(X.x+Math.cos($)*w,X.y+Math.sin($)*w),i.lineTo(X.x+Math.cos($)*(w+12*o),X.y+Math.sin($)*(w+12*o))}i.stroke(),i.globalAlpha=1,l.input.gun||(e.inCircle=!1)}cs.copy(l.pos).addScaledVector(l.fwd,1200);let E=this.proj(c,cs);i.strokeStyle=e.hitMarker>0?"#ffffff":Ds,i.lineWidth=1.8*o;let M=9*o;if(i.beginPath(),i.arc(E.x,E.y,M,0,Math.PI*2),i.moveTo(E.x-M*2.4,E.y),i.lineTo(E.x-M,E.y),i.moveTo(E.x+M,E.y),i.lineTo(E.x+M*2.4,E.y),i.moveTo(E.x,E.y-M),i.lineTo(E.x,E.y-M*2),i.stroke(),i.fillStyle=i.strokeStyle,i.fillRect(E.x-1,E.y-1,2,2),e.hitMarker>0){i.strokeStyle=kt,i.lineWidth=2.5*o;let X=15*o,w=7*o;i.beginPath();for(let[U,k]of[[1,1],[1,-1],[-1,1],[-1,-1]])i.moveTo(E.x+U*w,E.y+k*w),i.lineTo(E.x+U*X,E.y+k*X);i.stroke()}if(R){let X=R.aim.distanceTo(l.pos),w=this.proj(c,R.aim);if(w.on||this.edgeArrow(i,w,kt,o,`${(X/1e3).toFixed(1)}`),R.isAircraft&&X<1500){e.leadPoint(l,R,cs);let U=this.proj(c,cs);U.behind||(i.strokeStyle=Gt,i.lineWidth=2*o,i.beginPath(),i.arc(U.x,U.y,8*o,0,Math.PI*2),i.stroke(),w.on&&(i.globalAlpha=.45,i.beginPath(),i.moveTo(w.x,w.y),i.lineTo(U.x,U.y),i.stroke(),i.globalAlpha=1))}if(A&&y.count>0&&I==="agm"==!R.isAircraft){let U=Math.min(Math.tan(y.def.cone)*h,a*.46);if(i.strokeStyle="rgba(157,255,200,0.28)",i.lineWidth=1.2*o,i.setLineDash([6*o,8*o]),i.beginPath(),i.arc(E.x,E.y,U,0,Math.PI*2),i.stroke(),i.setLineDash([]),w.on&&l.lockT>0){let k=26*o+(1-l.lockT)*30*o;i.strokeStyle=l.locked?kt:Gt,i.lineWidth=(l.locked?3:2)*o,i.beginPath(),l.locked?(i.moveTo(w.x,w.y-k),i.lineTo(w.x+k,w.y),i.lineTo(w.x,w.y+k),i.lineTo(w.x-k,w.y),i.closePath()):i.arc(w.x,w.y,k,-Math.PI/2,-Math.PI/2+l.lockT*Math.PI*2),i.stroke(),l.locked?(u(13,!0),i.fillStyle=kt,i.textAlign="center",d&&i.fillText("LOCK \u2014 FIRE",w.x,w.y+k+26*o),Ee.lockTone()):Ee.lockBeep()}}}if(I==="bomb"&&y.count>0&&e.bombImpact(cs)){let X=this.proj(c,cs);if(X.on){i.strokeStyle=Gt,i.lineWidth=2*o;let w=14*o;i.beginPath(),i.arc(X.x,X.y,w,0,Math.PI*2),i.moveTo(X.x-w*1.6,X.y),i.lineTo(X.x+w*1.6,X.y),i.moveTo(X.x,X.y-w*1.6),i.lineTo(X.x,X.y+w*1.6),i.stroke(),u(10,!0),i.fillStyle=Gt,i.textAlign="center",i.fillText("IMPACT",X.x,X.y+w+14*o)}}let v=l.pos.y-e.world.surfaceAt(l.pos.x,l.pos.z),C=(X,w,U,k,$)=>{i.fillStyle="rgba(6,14,20,0.45)",i.strokeStyle="rgba(157,255,200,0.55)",i.lineWidth=1.2*o;let Y=104*o,ee=50*o,ne=a*.44,oe=$<0?X-Y:X;i.fillRect(oe,ne-ee/2,Y,ee),i.strokeRect(oe,ne-ee/2,Y,ee),i.textAlign="center",i.fillStyle="rgba(157,255,200,0.75)",u(10),i.fillText(w,oe+Y/2,ne-ee/2+9*o),i.fillStyle=Ds,u(21,!0),i.fillText(U,oe+Y/2,ne+2*o),u(10),i.fillStyle="rgba(157,255,200,0.75)",i.fillText(k,oe+Y/2,ne+ee/2-8*o)},P=Math.min(r*.27,330*o);C(r/2-P,"SPEED km/h",Math.round(l.speed*3.6),`THR ${l.ab?"A/B":Math.round(l.throttle*100)+"%"}  \xB7  ${l.gload.toFixed(1)}G`,-1),C(r/2+P,"ALTITUDE m",Math.round(l.pos.y),`AGL ${Math.round(v)}`,1);let N=(Math.atan2(l.fwd.x,-l.fwd.z)*180/Math.PI+360)%360;u(12,!0),i.fillStyle=Ds,i.textAlign="center",i.fillText(`HDG ${String(Math.round(N)%360).padStart(3,"0")}\xB0`,r-86*o,184*o);let L=[];l.incoming>0&&(L.push(["MISSILE \u2014 FLARES!",kt]),Ee.warning()),l.stalled?L.push(["STALL \u2014 THROTTLE UP",Gt]):v+l.vel.y*3<60&&v<900&&L.push(["PULL UP",kt]),e.warn&&L.push([e.warn,Gt]),l.gun.over&&L.push(["GUN OVERHEAT",Gt]),u(17,!0),i.textAlign="center",L.forEach(([X,w],U)=>{if(!d&&w===kt)return;let k=a*.24+U*26*o,$=i.measureText(X).width+26*o;i.fillStyle="rgba(0,0,0,0.5)",i.fillRect(r/2-$/2,k-12*o,$,24*o),i.fillStyle=w,i.fillText(X,r/2,k)});let V=Math.min(380*o,r*(n?.3:.4)),z=(n?r*.42:r/2)-V/2,K=a-74*o;i.fillStyle="rgba(6,14,20,0.55)",i.fillRect(z-10*o,K-10*o,V+20*o,78*o),i.fillStyle="rgba(255,255,255,0.12)",i.fillRect(z,K,V,9*o),i.fillStyle=f>.5?wu:f>.25?Gt:kt,i.fillRect(z,K,V*Dr(f,0,1),9*o),u(10,!0),i.textAlign="left";let O=[["ENG",l.parts.engine],["L-WING",l.parts.wingL],["R-WING",l.parts.wingR],["TAIL",l.parts.tail]],Q=z;for(let[X,w]of O)i.fillStyle=w>.7?"rgba(125,255,176,0.8)":w>.35?Gt:kt,i.fillText(X,Q,K+20*o),Q+=i.measureText(X).width+10*o;l.burn>0&&d&&(i.fillStyle=kt,i.fillText("FIRE",Q,K+20*o)),i.textAlign="right",i.fillStyle="#cfe",i.fillText(`HULL ${Math.max(0,Math.round(f*100))}%`,z+V,K+20*o);let ae=K+36*o;i.textAlign="left",u(12,!0),i.fillStyle=l.gun.over?kt:"#e8fff2",i.fillText(l.gun.over?"GUN HOT":"GUN \u221E",z,ae),i.fillStyle="rgba(255,255,255,0.12)",i.fillRect(z,ae+10*o,V*.28,5*o),i.fillStyle=l.gun.over?kt:l.gun.heat>.7?Gt:"#e8fff2",i.fillRect(z,ae+10*o,V*.28*l.gun.heat,5*o);let de=z+V*.34;if(l.slots.forEach((X,w)=>{let U=w===l.slot,k=`${X.def.short} \xD7${e.cheats.ammo?"\u221E":X.count}`;u(U?14:12,!0);let $=i.measureText(k).width+14*o;U&&(i.fillStyle="rgba(157,255,200,0.16)",i.fillRect(de,ae-11*o,$,30*o),i.strokeStyle=Ds,i.lineWidth=1.2*o,i.strokeRect(de,ae-11*o,$,30*o)),i.fillStyle=X.count>0?U?Ds:"rgba(220,240,230,0.6)":"rgba(255,90,74,0.8)",i.textAlign="left",i.fillText(k,de+7*o,ae+4*o),de+=$+8*o}),u(12,!0),i.textAlign="right",i.fillStyle=l.flares>0?"#e8fff2":kt,i.fillText(`FLR ${e.cheats.ammo?"\u221E":l.flares}`,z+V,ae+4*o),e.boostMode){let X=z,w=K-22*o;u(10,!0),i.textAlign="left",i.fillStyle=e.boostLock?kt:"#ffb229",i.fillText(e.boostLock?"BOOST RECHARGING":"BOOST",X,w-7*o),i.fillStyle="rgba(255,255,255,0.14)",i.fillRect(X,w,V,6*o),i.fillStyle=e.boostLock?kt:"#ffb229",i.fillRect(X,w,V*e.boost,6*o)}this.radar(i,e,r-86*o-0,96*o,68*o,o,R)}let x=14*o,g=14*o,m=Math.min(r*.4,430*o);u(13,!0);let _=this.wrap(i,e.objective||"",m-20*o);i.fillStyle=e.objFlash>0&&d?"rgba(255,210,74,0.3)":"rgba(6,14,20,0.55)",i.fillRect(x,g,m,(_.length*17+24)*o),i.fillStyle=Gt,i.fillRect(x,g,3*o,(_.length*17+24)*o),i.textAlign="left",u(9,!0),i.fillStyle="rgba(255,210,74,0.9)",i.fillText("OBJECTIVE",x+11*o,g+10*o),u(13,!0),i.fillStyle="#f2f6f8",_.forEach((y,I)=>i.fillText(y,x+11*o,g+(27+I*17)*o));let b=g+(_.length*17+38)*o;u(12);for(let y of e.feed)i.globalAlpha=Dr(y.t,0,1),i.fillStyle=y.cls==="good"?wu:y.cls==="bad"?kt:"#d8e2e8",i.fillText(y.text,x+4*o,b),b+=17*o;if(i.globalAlpha=1,e.radioMsg){u(13,!0);let y=e.radioMsg.text,I=e.radioMsg.who+":",A=this.wrap(i,y,Math.min(r*.5,520*o)),R=Math.max(...A.map(M=>i.measureText(M).width))+30*o,E=a*.13;i.globalAlpha=Dr(e.radioMsg.t,0,1),i.fillStyle="rgba(6,14,20,0.6)",i.fillRect(r/2-R/2,E-22*o,R,(A.length*17+26)*o),i.textAlign="center",u(9,!0),i.fillStyle=Tu,i.fillText(I,r/2,E-12*o),u(13,!0),i.fillStyle="#f2f6f8",A.forEach((M,v)=>i.fillText(M,r/2,E+(5+v*17)*o)),i.globalAlpha=1}if(e.ended){let y=e.result.win;i.fillStyle="rgba(0,0,0,0.35)",i.fillRect(0,a*.36,r,a*.2),i.textAlign="center",u(40,!0),i.fillStyle=y?wu:kt,i.fillText(e.mission.survival?"SHOT DOWN":y?"MISSION ACCOMPLISHED":"MISSION FAILED",r/2,a*.44),u(15),i.fillStyle="#e8eef2",i.fillText(e.mission.survival?`You reached wave ${e.wave}`:e.result.reason||"",r/2,a*.51)}}bracket(e,t,n,i){let r=i*.45;e.beginPath();for(let[a,o]of[[1,1],[1,-1],[-1,1],[-1,-1]])e.moveTo(t+a*i,n+o*(i-r)),e.lineTo(t+a*i,n+o*i),e.lineTo(t+a*(i-r),n+o*i);e.stroke()}edgeArrow(e,t,n,i,r){let a=this.W,o=this.H,l=a/2,c=o/2,h=t.x-l,u=t.y-c,d=Math.hypot(h,u)||1;h/=d,u/=d;let f=a/2-60*i,p=o/2-60*i,x=Math.min(f/Math.abs(h||1e-6),p/Math.abs(u||1e-6)),g=l+h*x,m=c+u*x,_=Math.atan2(u,h);e.save(),e.translate(g,m),e.rotate(_),e.fillStyle=n,e.beginPath(),e.moveTo(16*i,0),e.lineTo(-8*i,-10*i),e.lineTo(-3*i,0),e.lineTo(-8*i,10*i),e.closePath(),e.fill(),e.restore(),r&&(e.font=`700 ${Math.round(11*i)}px "Segoe UI", Roboto, Arial, sans-serif`,e.textAlign="center",e.fillStyle=n,e.fillText(r,g-h*26*i,m-u*26*i))}radar(e,t,n,i,r,a,o){let l=t.player,c=7e3;e.fillStyle="rgba(6,20,16,0.6)",e.strokeStyle="rgba(157,255,200,0.6)",e.lineWidth=1.3*a,e.beginPath(),e.arc(n,i,r,0,Math.PI*2),e.fill(),e.stroke(),e.strokeStyle="rgba(157,255,200,0.2)",e.beginPath(),e.arc(n,i,r/2,0,Math.PI*2),e.moveTo(n-r,i),e.lineTo(n+r,i),e.moveTo(n,i-r),e.lineTo(n,i+r),e.stroke();let h=Math.atan2(l.fwd.x,-l.fwd.z),u=Math.cos(h),d=Math.sin(h),f=(g,m,_,b)=>{let y=g.x-l.pos.x,I=g.z-l.pos.z,A=y*u+I*d,R=-y*d+I*u,E=Math.hypot(A,R)/c;E>1&&(A/=E,R/=E,E=1);let M=n+A/c*r,v=i+R/c*r;e.fillStyle=m;let C=(b?3.4:2.4)*a;return _?e.fillRect(M-C,v-C,C*2,C*2):(e.beginPath(),e.arc(M,v,C,0,Math.PI*2),e.fill()),[M,v]};for(let g of t.grounds)g.alive&&f(g.pos,g.team===1?g.objective?Gt:"rgba(255,90,74,0.8)":"#8fe8ff",!0);for(let g of t.aircraft){if(!g.alive||g===l)continue;let[m,_]=f(g.pos,g.team===1?kt:Tu,!1,g.kind!=="fighter");g===o&&(e.strokeStyle="#fff",e.lineWidth=1.2*a,e.beginPath(),e.arc(m,_,5.5*a,0,Math.PI*2),e.stroke())}for(let g of t.missiles)g.target===l&&f(g.pos,"#fff",!1);t.navPoint&&f(t.navPoint,Gt,!0,!0),e.fillStyle=Ds,e.beginPath(),e.moveTo(n,i-6*a),e.lineTo(n+4.5*a,i+5*a),e.lineTo(n-4.5*a,i+5*a),e.closePath(),e.fill();let p=n+Math.sin(-h)*(r+8*a),x=i-Math.cos(-h)*(r+8*a);e.font=`700 ${Math.round(10*a)}px Arial`,e.textAlign="center",e.fillStyle="rgba(157,255,200,0.8)",e.fillText("N",p,x)}wrap(e,t,n){let i=String(t).split(" "),r=[],a="";for(let o of i){let l=a?a+" "+o:o;e.measureText(l).width>n&&a?(r.push(a),a=o):a=l}return a&&r.push(a),r.length?r:[""]}};var Ns=(s,e,t)=>s<e?e:s>t?t:s,ul=s=>Math.sign(s)*Math.pow(Math.abs(s),1.15),dl=class{constructor(){this.keys={},this.edge={},this.throttle=.8,this.ab=!1,this.stick={x:0,y:0,id:null,ox:0,oy:0},this.mouse={x:0,y:0,l:!1,r:!1,rEdge:!1},this.held={},this.tap={},this.thrId=null,this.isTouch="ontouchstart"in window||navigator.maxTouchPoints>0,this.active=!1,window.addEventListener("keydown",e=>{e.target&&e.target.tagName==="INPUT"||(this.active&&["Tab","Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(e.code)&&e.preventDefault(),this.keys[e.code]||(this.edge[e.code]=!0),this.keys[e.code]=!0)}),window.addEventListener("keyup",e=>{this.keys[e.code]=!1}),window.addEventListener("blur",()=>{this.keys={},this.held={},this.mouse.l=this.mouse.r=!1})}bind(e,t){e.addEventListener("pointermove",d=>{d.pointerType==="mouse"&&(this.mouse.x=d.clientX,this.mouse.y=d.clientY)}),e.addEventListener("pointerdown",d=>{d.pointerType==="mouse"&&(d.button===0&&(this.mouse.l=!0),d.button===2&&(this.mouse.r=!0,this.mouse.rEdge=!0))}),window.addEventListener("pointerup",d=>{d.pointerType==="mouse"&&(d.button===0&&(this.mouse.l=!1),d.button===2&&(this.mouse.r=!1))}),window.addEventListener("contextmenu",d=>d.preventDefault());let n=t.querySelector("#stickZone"),i=t.querySelector("#stickBase"),r=t.querySelector("#stickKnob"),a=()=>Math.max(46,Math.min(window.innerHeight*.17,90)),o=()=>{let d=a();i.style.width=i.style.height=d*2+"px",i.style.left=this.stick.ox-d+"px",i.style.top=this.stick.oy-d+"px",r.style.left=this.stick.ox+this.stick.x*d-26+"px",r.style.top=this.stick.oy+this.stick.y*d-26+"px"};n.addEventListener("pointerdown",d=>{this.stick.id===null&&(this.stick.id=d.pointerId,this.stick.ox=d.clientX,this.stick.oy=d.clientY,this.stick.x=this.stick.y=0,n.setPointerCapture(d.pointerId),i.style.display=r.style.display="block",o(),d.preventDefault())}),n.addEventListener("pointermove",d=>{if(d.pointerId!==this.stick.id)return;let f=a(),p=(d.clientX-this.stick.ox)/f,x=(d.clientY-this.stick.oy)/f,g=Math.hypot(p,x);g>1&&(p/=g,x/=g),this.stick.x=p,this.stick.y=x,o()});let l=d=>{d.pointerId===this.stick.id&&(this.stick.id=null,this.stick.x=this.stick.y=0,i.style.display=r.style.display="none")};n.addEventListener("pointerup",l),n.addEventListener("pointercancel",l),t.querySelectorAll("[data-btn]").forEach(d=>{let f=d.dataset.btn;d.addEventListener("pointerdown",x=>{this.held[f]=!0,this.tap[f]=!0,d.classList.add("on");try{d.setPointerCapture(x.pointerId)}catch{}x.preventDefault()});let p=()=>{this.held[f]=!1,d.classList.remove("on")};d.addEventListener("pointerup",p),d.addEventListener("pointercancel",p)});let c=t.querySelector("#thr");this.thrFill=t.querySelector("#thrFill");let h=d=>{let f=c.getBoundingClientRect(),p=Ns(1-(d.clientY-f.top)/f.height,0,1);this.ab=p>.9,this.throttle=Ns(p/.9,0,1)};c.addEventListener("pointerdown",d=>{this.thrId=d.pointerId,c.setPointerCapture(d.pointerId),h(d),d.preventDefault()}),c.addEventListener("pointermove",d=>{d.pointerId===this.thrId&&h(d)});let u=d=>{d.pointerId===this.thrId&&(this.thrId=null)};c.addEventListener("pointerup",u),c.addEventListener("pointercancel",u)}reset(){this.throttle=.8,this.ab=!1,this.edge={},this.tap={},this.held={},this.mouse.l=this.mouse.r=!1}read(e,t){let n=this.keys,i=this.edge,r=this.tap,a=this.held,o=0,l=0,c=0;(n.KeyS||n.ArrowDown)&&(o+=1),(n.KeyW||n.ArrowUp)&&(o-=1),(n.KeyD||n.ArrowRight)&&(l+=1),(n.KeyA||n.ArrowLeft)&&(l-=1),n.KeyE&&(c+=1),n.KeyQ&&(c-=1);let h=t.sens||1;if(this.stick.id!==null)l+=ul(this.stick.x)*h,o+=ul(this.stick.y)*h;else if(t.mouse&&!this.isTouch){let E=Math.min(window.innerWidth,window.innerHeight)*.36;l+=ul(Ns((this.mouse.x-window.innerWidth/2)/E,-1,1))*h,o+=ul(Ns((this.mouse.y-window.innerHeight/2)/E,-1,1))*h}let u=n.Space||this.mouse.l||a.gun,d=n.KeyF||this.mouse.r||a.fire,f=i.KeyF||this.mouse.rEdge||r.fire,p=i.KeyG||r.flare,x=i.Tab||i.KeyT||r.tgt,g=i.KeyR||r.wpn,m=i.KeyC||r.cam,_=n.KeyB||a.brake,b=i.Escape||i.KeyP||r.pause,y=n.ShiftLeft||n.ShiftRight,I=n.ControlLeft||n.ControlRight||n.KeyZ;y?(this.throttle>=1&&(this.ab=!0),this.throttle=Math.min(1,this.throttle+e*.9)):this.thrId===null&&!this.isTouchAB&&this.kbAB&&(this.ab=!1),this.kbAB=!!y,I&&(this.throttle=Math.max(0,this.throttle-e*.9),this.ab=!1);let A=navigator.getGamepads?navigator.getGamepads():[],R=A&&A[0];if(R&&R.connected){let E=C=>Math.abs(C)<.12?0:C;l+=E(R.axes[0]||0),o+=E(R.axes[1]||0),c+=E(R.axes[2]||0);let M=C=>R.buttons[C]&&R.buttons[C].pressed,v=(C,P)=>{let N=M(C),L=this["gp"+P];return this["gp"+P]=N,N&&!L};u=u||M(7),d=d||M(0),f=v(0,"f")||f,p=v(1,"c")||p,x=v(2,"t")||x,g=v(3,"w")||g,b=v(9,"p")||b,_=_||M(4),M(6)&&(this.throttle=Math.max(0,this.throttle-e*.9),this.ab=!1),M(5)&&(this.throttle>=1&&(this.ab=!0),this.throttle=Math.min(1,this.throttle+e*.9))}return t.invertY&&(o=-o),this.thrFill&&(this.thrFill.style.height=(this.ab?100:this.throttle*90)+"%",this.thrFill.classList.toggle("ab",this.ab)),this.edge={},this.tap={},this.mouse.rEdge=!1,{pitch:Ns(o,-1,1),roll:Ns(l,-1,1),yaw:Ns(c,-1,1),throttle:this.throttle,ab:this.ab,boost:!!(y||a.boost||R&&R.connected&&R.buttons[5]&&R.buttons[5].pressed),brake:!!_,gun:!!u,fireHeld:!!d,firePressed:!!f,flare:!!p,nextTarget:!!x,nextWeapon:!!g,cam:!!m,pause:!!b}}};var us={islands:1800,desert:1900,mountains:3600,canyon:2600},Ui=(s,e,t,n)=>Math.atan2(t-s,-(n-e)),Ur=s=>(s/1e3).toFixed(1),Fs=(s,e,t)=>Math.max(e,Math.min(t,s));function Us(s,e,t,n,i={}){let r=s.player.pos,a=s.world.map,o=Math.hypot(r.x,r.z)>3e3?Math.atan2(-r.x,r.z):Math.random()*6.28;o+=(Math.random()-.5)*1.2;let l=i.dist||7e3,c=Fs(r.x+Math.sin(o)*l,-a.sizeX/2+4e3,a.sizeX/2-4e3),h=Fs(r.z-Math.cos(o)*l,-a.sizeZ/2+4e3,a.sizeZ/2-4e3),u=Math.max(r.y+(Math.random()-.3)*700,a.base+900);return s.addWing(1,e,t,c,u,h,Ui(c,h,r.x,r.z),n,i)}function M0(s,e={}){return s.map((t,n)=>({obj:i=>`${t.label||(s.length>1?`Wave ${n+1}/${s.length}: `:"")+"Destroy all hostile fighters"}  \xB7  ${i.count(1,"fighter")} left`,start(i){if(i.wave=n+1,t.ace){let r=Us(i,1,t.tier,t.skill,{ace:!0,name:t.ace,hpMul:t.hpMul||2,jets:t.jets});i.radio(`Enemy ace "${t.ace}" has entered the airspace. Watch yourself.`),t.n&&Us(i,t.n,Math.max(1,t.tier-1),t.skill*.7,{role:"escort",protect:r[0]})}else Us(i,t.n,t.tier,t.skill),i.radio(n===0?e.intro||"Bandits on radar. You are cleared hot.":"New contacts inbound. Stay sharp.")},check:i=>i.count(1,"fighter")===0}))}function hi(s){let e=us[s.map];return{...s,type:"Air Superiority",start:{x:0,y:e,z:7e3,heading:0},setup(t){s.allies&&t.addWing(0,s.allies,s.allyTier||s.waves[0].tier,350,e+60,7400,0,s.allySkill||.45)},phases:M0(s.waves,s)}}function hs(s){let e=us[s.map],t=s.target||{x:1500,z:-6e3};return{...s,type:"Ground Strike",start:{x:t.x-1500,y:e,z:t.z+12500,heading:Ui(t.x-1500,t.z+12500,t.x,t.z)},setup(n){let i=s.naval,r=n.world.findSite(t.x,t.z,!!i);n.vars.site=r;for(let[a,o,l,c]of s.targets){let h=n.addGround(a,1,r.x+o,r.z+l,{skill:s.skill});h.objective=c!==!1}s.allies&&n.addWing(0,s.allies,s.tier,t.x-1200,e+60,t.z+12900,0,.45),n.focus.set(r.x,e,r.z)},phases:[{obj:n=>`Destroy the marked ground targets  \xB7  ${n.countGround(1,!0)} left`,start(n){n.radio(s.intro||"Targets are marked on your HUD. Switch to ground ordnance and take them out."),s.cap&&n.addWing(1,s.cap,s.tier,n.vars.site.x,e+300,n.vars.site.z-2e3,Math.PI,s.skill)},check:n=>n.countGround(1,!0)===0},...s.after?M0([{n:s.after,tier:s.tier,skill:s.skill,label:"Enemy fighters scrambled \u2014 clear the skies"}]):[]]}}function Ca(s){let e=us[s.map]-300,t={x:-2500,z:13e3},n={x:1500,z:-12500},i=Ui(t.x,t.z,n.x,n.z),r=s.kind==="transport";return{...s,type:r?"VIP Escort":"Bomber Escort",start:{x:t.x+350,y:e+150,z:t.z+500,heading:i},setup(a){let o=a.vars;o.bigs=[];for(let l=0;l<s.n;l++){let c=l-(s.n-1)/2;o.bigs.push(a.addBig(s.kind,0,t.x+c*340,e,t.z+Math.abs(c)*280,i,{waypoints:[{x:n.x,y:e,z:n.z}],essential:r,hp:s.hp||(r?3e3:1300),speed:180,name:r?s.vipName||"Sovereign One":"Anvil "+(l+1)}))}if(s.allies&&a.addWing(0,s.allies,s.tier,t.x-400,e+100,t.z+700,i,.5,{role:"escort",protect:o.bigs[0]}),!r){let l=a.world.findSite(n.x+Math.sin(i)*2600,n.z-Math.cos(i)*2600);o.tg=[["bunker",0,0],["fuel",90,60],["hangar",-90,40],["hangar",-40,-110],["aaa",160,-120]].map(([c,h,u])=>a.addGround(c,1,l.x+h,l.z+u,{skill:.2}))}o.next=0},phases:[{obj:a=>{let o=a.vars,l=o.bigs.filter(h=>h.alive),c=l.length?Math.hypot(l[0].pos.x-n.x,l[0].pos.z-n.z):0;return r?`Escort ${o.bigs[0].name} to safe airspace  \xB7  ${Ur(c)} km  \xB7  hull ${Math.round(o.bigs[0].hp/o.bigs[0].maxHp*100)}%`:`Escort the bombers to the target  \xB7  ${l.length}/${s.n} flying (need ${s.need})  \xB7  ${Ur(c)} km`},start(a){a.radio(r?`${a.vars.bigs[0].name} is airborne. Nothing gets through, understood?`:"Bomber stream is on course. Keep the fighters off them.")},check(a){let o=a.vars,l=o.bigs.find(u=>u.alive);if(!l)return r?`${o.bigs[0].name} was destroyed.`:"All bombers were lost.";a.focus.copy(l.pos);let c=o.bigs.filter(u=>u.alive);if(!r&&c.length<s.need)return"Too many bombers were lost.";let h=s.waves[o.next];if(h&&a.phaseTime>h.t){o.next++;let u=o.next%2?1:-1,d=l.pos.x+l.fwd.x*6500+l.right.x*u*2600,f=l.pos.z+l.fwd.z*6500+l.right.z*u*2600;a.addWing(1,h.n,h.tier,d,l.pos.y+300,f,Ui(d,f,l.pos.x,l.pos.z),h.skill,{prefer:["bomber","transport"]}),a.radio(["Interceptors inbound! Protect the heavies!","More bandits \u2014 they are going for the formation!","Hostiles closing fast. Get on them!"][(o.next-1)%3])}return c.every(u=>u.arrived)}},{obj:r?"Sovereign is clear. Hold formation.":"Bombs away! Cover the withdrawal.",start(a){let o=a.vars;if(r)a.radio("We are in safe airspace. Thank you for the escort.","SOVEREIGN");else{a.radio("Bombs away! Target is burning.","ANVIL LEAD");for(let l of o.bigs)if(l.alive)for(let c=0;c<4;c++)a.spawnBomb(l,xn.bomb)}},check(a){let o=a.vars;if(!r&&a.phaseTime>4&&o.tg&&Math.random()<.06){let l=o.tg.find(c=>c.alive);l&&l.kill(null)}return a.phaseTime>(r?5:10)}}]}}function Nr(s){let e=us[s.map]-200,t={x:1800,z:-13e3},n={x:-1200,z:11500},i=Ui(t.x,t.z,n.x,n.z),r=s.kind==="transport";return{...s,type:r?"VIP Intercept":"Bomber Intercept",start:{x:n.x,y:e+200,z:n.z-1500,heading:Ui(n.x,n.z,t.x,t.z)},setup(a){let o=a.vars;o.bigs=[];for(let c=0;c<s.n;c++){let h=c-(s.n-1)/2,u=a.addBig(s.kind,1,t.x+h*380,e,t.z-Math.abs(h)*300,i,{waypoints:[{x:n.x,y:e,z:n.z}],hp:s.hp||(r?1500:520),speed:s.speed||165,name:r?s.vipName||"Command Transport":"Bomber "+(c+1)});o.bigs.push(u)}s.escorts&&a.addWing(1,s.escorts,s.tier,t.x+300,e+250,t.z+600,i,s.skill,{role:"escort",protect:o.bigs[0]}),s.allies&&a.addWing(0,s.allies,s.tier,n.x+400,e+250,n.z-1200,Ui(n.x,n.z,t.x,t.z),.45);let l=a.world.findSite(n.x,n.z);for(let[c,h,u]of[["hangar",0,0],["hangar",70,10],["fuel",-90,60],["radar",30,-120]])a.addGround(c,0,l.x+h,l.z+u)},phases:[{obj:a=>{let o=a.vars.bigs.filter(c=>c.alive),l=o.length?Math.min(...o.map(c=>Math.hypot(c.pos.x-n.x,c.pos.z-n.z))):0;return r?`Destroy the ${a.vars.bigs[0].name} before it escapes  \xB7  ${Ur(l)} km to safety`:`Destroy the bombers before they reach the base  \xB7  ${o.length} left  \xB7  ${Ur(l)} km out`},start(a){a.radio(r?"Target aircraft is heavily escorted. Punch through and bring it down.":"Raid inbound! Kill the bombers \u2014 ignore the escorts if you have to.")},check(a){let o=a.vars.bigs.filter(l=>l.alive);return o[0]&&a.focus.copy(o[0].pos),o.some(l=>l.arrived)?r?"The target aircraft escaped.":"The bombers reached the base.":o.length===0}}]}}function Au(s){let i=r=>(Lt(r-50)-Lt(r+50))/100;return{...s,map:"canyon",type:"Low-Level Strike",start:{x:Lt(15500),y:420,z:15500,heading:Math.atan2(i(15500),1),speed:190},setup(r){let a=r.vars;a.core=r.addGround("core",1,Lt(-13e3),-13e3,{exact:!0,hpMul:s.coreHp||1}),a.core.objective=!0;for(let o=11e3;o>-14500;o-=3600)for(let l of[1,-1])r.addGround("sam",1,Lt(o)+l*1500,o,{exact:!0,skill:s.skill});r.addGround("aaa",1,Lt(-13e3)+900,-12700,{exact:!0,skill:s.skill}),r.addGround("aaa",1,Lt(-13e3)-900,-13300,{exact:!0,skill:s.skill}),r.samCeiling=820,r.focus.set(Lt(-13e3),2400,-13e3),a.exposed=0},phases:[{obj:r=>`Fly the gorge below 820 m to stay under radar  \xB7  ${Ur(Math.max(0,r.player.pos.z- -13e3))} km to target`,start(r){r.radio("Radar coverage starts at the rim. Stay in the gorge, stay low, stay fast."),r.navLabel="GORGE"},check(r,a){let o=r.player.pos,l=o.z-1600;return r.navPoint={x:Lt(l),y:380,z:l},o.y>820?(r.vars.exposed+=a,r.warn="RADAR EXPOSURE \u2014 DESCEND INTO THE GORGE"):r.warn.startsWith("RADAR")&&(r.warn=""),o.z<-9200}},{obj:r=>`Destroy the Command Core  \xB7  ${Math.round(r.vars.core.hp/r.vars.core.maxHp*100)}%`,start(r){r.radio("Target ahead at the gorge floor. One pass \u2014 make it count."),r.navPoint=null,r.player.target=r.vars.core},check(r){return r.player.pos.y>820?r.warn="RADAR EXPOSURE \u2014 SAMS ACTIVE":r.warn.startsWith("RADAR")&&(r.warn=""),!r.vars.core.alive}},{obj:r=>`Target destroyed! Climb out and defeat the interceptors  \xB7  ${r.count(1,"fighter")} left`,start(r){r.warn="",r.samCeiling=null,r.radio("Direct hit! Bandits scrambling from the north \u2014 fight your way out.");let a=r.player.pos;r.addWing(1,s.fighters,s.tier,Lt(-13e3)+1500,2600,Fs(a.z+5e3,-15e3,15e3),Math.PI,s.skill)},check:r=>r.count(1,"fighter")===0}]}}function Xy(s){return{...s,map:"canyon",type:"Point Defence",start:{x:Lt(-13e3)+600,y:2400,z:-10500,heading:Math.PI},setup(t){let n=t.vars;n.core=t.addGround("core",0,Lt(-13e3),-13e3,{exact:!0,hpMul:3,essential:!0});for(let i of[1,-1])t.addGround("sam",0,Lt(-13e3)+i*1500,-12200,{exact:!0,skill:.3});s.allies&&t.addWing(0,s.allies,s.tier,Lt(-13e3)-400,2500,-10200,Math.PI,.45),t.focus.set(Lt(-13e3),2400,-13e3),n.w=0},phases:s.waves.map((t,n)=>({obj:i=>`Defend the Command Core  \xB7  wave ${n+1}/${s.waves.length}  \xB7  ${i.count(1)} hostile  \xB7  core ${Math.round(i.vars.core.hp/i.vars.core.maxHp*100)}%`,start(i){let r=2e3+Math.random()*3e3,a=Lt(r)+(Math.random()-.5)*3e3,o=Ui(a,r,Lt(-13e3),-13e3);i.addWing(1,t.strikers,t.tier,a,1900,r,o,t.skill,{role:"striker",name:"Strike Jet"}),t.escorts&&i.addWing(1,t.escorts,t.tier,a+500,2500,r+600,o,t.skill),i.radio(n===0?"Strike package inbound from the south. Kill the attackers before they reach the core!":"Another strike wave on radar!")},check:i=>i.count(1)===0}))}}function $y(s){return{...s,type:"Survival",survival:!0,start:{x:0,y:us[s.map],z:5e3,heading:0},phases:[{obj:e=>`Survive  \xB7  wave ${e.wave}  \xB7  ${e.count(1)} hostile`,check(e){if(e.count(1)===0){e.wave++;let t=e.wave,n=e.player;if(t>1){n.hp=Math.min(n.maxHp,n.hp+n.maxHp*.35);for(let r in n.parts)n.parts[r]=Math.min(1,n.parts[r]+.5);for(let r of n.slots)r.count=r.max;n.flares=n.maxFlares,n.gun.ammo=n.gun.def.ammo,e.radio(`Wave ${t-1} cleared. Rearmed and patched up.`)}let i=Fs(s.tier+Math.floor((t-1)/3),1,5);Us(e,Math.min(8,1+Math.ceil(t/2)),i,Fs(s.skill+t*.04,0,.95)),t%5===0&&Us(e,1,i,.95,{ace:"Reaper "+t/5,hpMul:2.2})}return null}}]}}function qy(s){return{...s,type:"Free Flight",free:!0,start:{x:0,y:us[s.map],z:6e3,heading:0},setup(e){let t=e.world.findSite(1500,-3e3);for(let[n,i,r]of[["truck",0,0],["truck",40,30],["tank",-50,20],["bunker",100,-80],["fuel",-120,-60],["hangar",30,140]])e.addGround(n,1,t.x+i,t.z+r)},phases:[{obj:"Free flight \u2014 practice range marked on HUD. Pause to return to base.",check:()=>null}]}}function fl(s){let e=us[s.map],t={x:-1e3,z:2e3};return{...s,type:"Base Defence",start:{x:t.x+600,y:e,z:t.z+2500,heading:0},setup(n){let i=n.vars,r=n.world.findSite(t.x,t.z,!!s.naval);i.site=r,i.core=n.addGround(s.naval?"ship":"bunker",0,r.x,r.z,{hpMul:s.naval?4.5:9,essential:!0,name:s.hqName||"Headquarters"});for(let[a,o,l]of s.naval?[["cargo",380,220],["cargo",-360,-260]]:[["hangar",110,60],["fuel",-120,40],["radar",60,-130],["sam",300,200],["sam",-300,-180]])n.addGround(a,0,r.x+o,r.z+l,{skill:.3,hpMul:3});s.allies&&n.addWing(0,s.allies,s.tier,t.x+300,e+80,t.z+2800,0,.5),n.focus.set(r.x,e,r.z)},phases:s.waves.map((n,i)=>({obj:r=>`Defend ${r.vars.core.name}  \xB7  wave ${i+1}/${s.waves.length}  \xB7  ${r.count(1)} hostile  \xB7  ${Math.round(r.vars.core.hp/r.vars.core.maxHp*100)}%`,start(r){let a=Math.random()*6.28,o=r.vars.site,l=Fs(o.x+Math.sin(a)*9e3,-13e3,13e3),c=Fs(o.z-Math.cos(a)*9e3,-13e3,13e3),h=Ui(l,c,o.x,o.z);r.addWing(1,n.strikers,n.tier,l,e-300,c,h,n.skill,{role:"striker",name:"Strike Jet"}),n.escorts&&r.addWing(1,n.escorts,n.tier,l+600,e+300,c+600,h,n.skill),r.radio(i===0?"Strike aircraft inbound! Kill the attackers before they release.":"Another wave on radar. Stay on the strikers!")},check:r=>r.count(1)===0}))}}function S0(s){let e=us[s.map],t=[[-4e3,2500],[-5500,-3500],[500,-7e3],[5500,-2500]];return{...s,type:"Reconnaissance",start:{x:0,y:e,z:8e3,heading:-.5},setup(n){n.vars.wp=t.map(([i,r])=>{let a=n.world.findSite(i,r);return{x:a.x,y:Math.max(a.y+500,n.world.map.base+500),z:a.z,s:a}});for(let i of n.vars.wp)n.addGround("radar",1,i.s.x,i.s.z,{skill:s.skill}),n.addGround("aaa",1,i.s.x+180,i.s.z+120,{skill:s.skill});s.allies&&n.addWing(0,s.allies,s.tier,300,e+60,8400,0,.5)},phases:[...t.map((n,i)=>({obj:r=>`Photograph site ${i+1}/${t.length} \u2014 fly within 700 m of the marker  \xB7  ${Ur(Math.hypot(r.player.pos.x-r.vars.wp[i].x,r.player.pos.z-r.vars.wp[i].z))} km`,start(r){r.navPoint=r.vars.wp[i],r.navLabel="SITE "+(i+1),i===0&&r.radio("Camera pod is live. Get low over each site, then get out."),i===2&&(Us(r,s.ambush,s.tier,s.skill),r.radio("They have scrambled fighters. Finish the run!"))},check:r=>r.player.pos.distanceTo(r.navPoint)<700})),{obj:n=>`Film is in the can. Shoot your way home  \xB7  ${n.count(1,"fighter")} left`,start(n){n.navPoint=null,Us(n,s.chase,s.tier,s.skill+.05),n.radio("Photos received. Bandits are cutting you off \u2014 clear a path.")},check:n=>n.count(1,"fighter")===0}]}}var Yy=s=>({credits:4e3+2500*s,xp:400+160*s}),w0=["I \xB7 First Sorties","II \xB7 Scorched Sands","III \xB7 Frozen Front","IV \xB7 Final Thunder","V \xB7 Embers","VI \xB7 The Long Shadow"],Yn=[hi({id:"c1",name:"Wings of Dawn",map:"islands",tod:"dawn",seed:7,tier:1,brief:"Your first combat sortie. Two inexperienced raiders are probing the archipelago. Get on their tails and bring them down.",waves:[{n:2,tier:1,skill:.08}],intro:"Two bandits ahead. Get a lock with your missiles, or close in for guns."}),hi({id:"c2",name:"Coastal Patrol",map:"islands",seed:11,tier:1,brief:"A full enemy flight is hunting our patrol boats. You and your wingman will sweep them from the sky.",allies:1,waves:[{n:4,tier:1,skill:.18}]}),hs({id:"c3",name:"Hammer Down",map:"islands",seed:7,tier:1,skill:.15,brief:"An island supply depot feeds the enemy advance. Destroy the trucks and fuel. Expect light flak.",targets:[["truck",0,0],["truck",45,35],["truck",-50,30],["fuel",90,-70],["aaa",-130,-90,!1],["aaa",150,110,!1]]}),Ca({id:"c4",name:"Heavy Company",map:"islands",seed:21,tod:"dusk",tier:1,kind:"bomber",n:2,need:1,brief:"Two Anvil bombers will level the enemy airstrip. They cannot defend themselves against fighters \u2014 you can.",waves:[{t:10,n:2,tier:1,skill:.2},{t:60,n:3,tier:1,skill:.25}]}),hi({id:"c5",name:"Sand Vipers",map:"desert",seed:5,tier:2,brief:"The desert front has opened. Enemy squadrons are flying faster jets here \u2014 fight smart and manage your energy.",allies:1,waves:[{n:3,tier:2,skill:.3},{n:4,tier:2,skill:.35}]}),hs({id:"c6",name:"Blind the Eye",map:"desert",seed:9,tier:2,skill:.4,brief:"A radar station directs every enemy missile in the sector. Knock out the radar and its SAM batteries. Fly low to break their line of sight.",targets:[["radar",0,0],["sam",220,160],["sam",-240,120],["bunker",60,-170],["aaa",-80,-260,!1]],after:3}),Nr({id:"c7",name:"Stop the Raid",map:"desert",seed:14,tod:"dawn",tier:2,skill:.4,kind:"bomber",n:3,escorts:3,allies:1,brief:"Enemy bombers are inbound to our forward base. Their escort is strong. Every bomber that gets through is a disaster."}),hi({id:"c8",name:"Duel: Scorpion",map:"desert",seed:30,tod:"dusk",tier:2,brief:'The enemy desert ace known as "Scorpion" has challenged our squadron. Command wants that aircraft out of the sky.',waves:[{n:2,tier:2,skill:.4,label:"Clear the escort"},{ace:"Scorpion",tier:2,skill:.8,hpMul:2.2,jets:["javelin"],label:'Shoot down the ace "Scorpion"'}]}),hi({id:"c9",name:"Whiteout",map:"mountains",seed:3,tod:"overcast",tier:3,brief:"A large fighter sweep is crossing the mountain front. You lead a four-ship into the furball.",allies:3,waves:[{n:5,tier:3,skill:.45},{n:5,tier:3,skill:.5}]}),Ca({id:"c10",name:"Guardian Angel",map:"mountains",seed:17,tier:3,kind:"transport",n:1,allies:1,brief:"The President is flying to the peace summit aboard Sovereign One. Enemy hardliners will try anything to stop that aircraft arriving. Do not let them.",waves:[{t:12,n:3,tier:3,skill:.45},{t:55,n:3,tier:3,skill:.5},{t:95,n:2,tier:3,skill:.6}]}),hs({id:"c11",name:"Iron Rain",map:"mountains",seed:8,tier:3,skill:.55,brief:"A fortified mountain base shelters the enemy armor reserve. Bunkers are tough \u2014 bring bombs or guided missiles.",targets:[["bunker",0,0],["bunker",120,90],["tank",-80,60],["tank",-110,20],["tank",-60,-40],["sam",260,-150],["sam",-280,-120],["aaa",40,220,!1]],cap:2,after:3,allies:1}),hi({id:"c12",name:"Duel: Frostbite",map:"mountains",seed:40,tod:"dusk",tier:3,brief:'"Frostbite" flies an agile delta and has never been beaten above these peaks. Until today.',waves:[{ace:"Frostbite",n:2,tier:3,skill:.88,hpMul:2.4,jets:["rapier"],label:'Shoot down the ace "Frostbite" and escorts'}]}),Nr({id:"c13",name:"Decapitation",map:"islands",seed:26,tod:"dawn",tier:4,skill:.65,kind:"transport",n:1,escorts:5,allies:2,vipName:"Warlord Transport",brief:"Intelligence has the enemy field marshal aboard a transport heading for the fleet. Bring it down before it reaches safety."}),hs({id:"c14",name:"Fleet Killer",map:"islands",seed:33,tier:4,skill:.65,naval:!0,target:{x:2500,z:-5e3},brief:"The enemy invasion fleet is at anchor. Warships carry SAMs and flak; the cargo ships carry the invasion. Sink them all.",targets:[["ship",0,0],["ship",420,260],["cargo",-380,200],["cargo",-150,-420],["cargo",300,-380]],cap:3,allies:2}),Au({id:"c15",name:"Operation Needle",tod:"dawn",seed:12,tier:4,skill:.7,fighters:4,brief:"The enemy Command Core sits at the bottom of Serpent Gorge, ringed by SAMs that own the sky above the rim. The only way in is through the gorge itself: below the rim, at speed. Hit the core, then fight your way out."}),hi({id:"c16",name:"Last Light",map:"islands",seed:50,tod:"dusk",tier:5,brief:'Everything they have left is in the air. Break their last squadrons and their top ace, "Eclipse", and the war is over.',allies:3,waves:[{n:6,tier:4,skill:.65},{n:5,tier:5,skill:.7},{ace:"Eclipse",n:3,tier:5,skill:.95,hpMul:2.6,jets:["spectre"],label:'Shoot down the ace "Eclipse"'}]}),S0({id:"c17",name:"Ghost Trail",map:"desert",seed:44,tod:"dawn",tier:4,skill:.6,ambush:3,chase:4,allies:1,brief:"The war is over on paper, but someone is rebuilding in the desert. Photograph four hidden sites and bring the film home."}),fl({id:"c18",name:"Hold the Line",map:"mountains",seed:23,tod:"overcast",tier:4,allies:2,hqName:"Northwatch Base",brief:"The photos made them angry. A strike package is heading for Northwatch \u2014 your home field. If the headquarters falls, the squadron dies with it.",waves:[{strikers:2,escorts:2,tier:4,skill:.6},{strikers:3,escorts:2,tier:4,skill:.65},{strikers:4,escorts:3,tier:4,skill:.7}]}),hs({id:"c19",name:"Supply and Demand",map:"desert",seed:52,tier:4,skill:.7,brief:"Varga's new army runs on one fuel convoy. Catch it in the open before it reaches the mesas.",targets:[["truck",0,0],["truck",50,70],["truck",100,140],["truck",150,210],["tank",-40,40],["tank",190,250],["fuel",60,-90],["aaa",-120,120,!1],["sam",300,-100,!1]],cap:3,after:4,allies:1}),Nr({id:"c20",name:"Night of Knives",map:"islands",seed:71,tod:"dusk",tier:5,skill:.7,kind:"bomber",n:5,escorts:5,allies:3,brief:"Five bombers, low over the sea at dusk, headed for the peace conference. Every one of them must fall."}),fl({id:"c21",name:"Iron Tide",map:"islands",seed:80,tier:5,naval:!0,allies:2,hqName:"Carrier Resolute",brief:"The fleet carrying the peacekeepers is under air attack. Protect the carrier Resolute at all costs.",waves:[{strikers:3,escorts:2,tier:5,skill:.65},{strikers:4,escorts:3,tier:5,skill:.7},{strikers:4,escorts:4,tier:5,skill:.75}]}),Ca({id:"c22",name:"Turncoat",map:"mountains",seed:91,tod:"dawn",tier:5,kind:"transport",n:1,allies:2,vipName:"Defector Flight",brief:"Scorpion \u2014 the ace you shot down over the desert \u2014 is defecting with Varga's war plans. Get that transport across the mountains alive.",waves:[{t:10,n:4,tier:5,skill:.65},{t:50,n:4,tier:5,skill:.7},{t:92,n:4,tier:5,skill:.75}]}),Au({id:"c23",name:"Operation Lantern",tod:"dusk",seed:12,tier:5,skill:.8,fighters:6,coreHp:1.8,brief:"The war plans point to one place: a rebuilt Command Core at the far end of Serpent Gorge, harder than the first. You know the way."}),hi({id:"c24",name:"The Long Shadow",map:"mountains",seed:99,tod:"dusk",tier:5,brief:"General Varga is flying the last prototype himself, with his personal guard. End it.",allies:3,waves:[{n:6,tier:5,skill:.75},{ace:"General Varga",n:4,tier:5,skill:.97,hpMul:3,jets:["phantasm"],label:"Shoot down General Varga"}]})],Zy={c1:"\u201CWelcome to Talon Squadron, rookie. I am Commander Hawthorne. Lieutenant Santos \u2014 call sign Echo \u2014 will be watching your six. Do not make her regret it.\u201D",c2:"Echo: \u201CFirst kills and you did not even scratch the paint. Stay on my wing today \u2014 there are four of them.\u201D",c3:"Hawthorne: \u201CIntelligence says the raiders answer to a General Varga. Burn his fuel and we learn how badly he wants this war.\u201D",c4:"Echo: \u201CBombers. Slow, fat and counting on us. No pressure, rookie.\u201D",c5:"Hawthorne: \u201CVarga has moved his best squadrons to the desert. One of them is led by an ace they call Scorpion.\u201D",c6:"Echo: \u201CThat radar is why Scorpion always finds us first. Let us poke its eye out.\u201D",c7:"Hawthorne: \u201CHe is answering our strike with one of his own. Talon Squadron is all that stands between those bombers and the base.\u201D",c8:"Scorpion, on an open channel: \u201CI have watched you fly, Talon. Come up and let us settle who owns this sky.\u201D",c9:"Echo: \u201CScorpion bailed out, you know. Somebody will pay for that. Looks like it is today, in the snow.\u201D",c10:"Hawthorne: \u201CThe President will fly to the summit in person. If Sovereign One lands, the war ends. Varga knows it.\u201D",c11:"Echo: \u201CHe is hiding armour under a mountain. I brought bombs. Did you bring bombs?\u201D",c12:"Hawthorne: \u201CVarga's northern ace, Frostbite, has never lost. Change that.\u201D",c13:"Hawthorne: \u201CVarga himself is aboard that transport. Bring it down and this is over.\u201D",c14:"Echo: \u201CHe was not aboard. He never is. But his invasion fleet is real enough \u2014 sink it.\u201D",c15:"Hawthorne: \u201CEverything he has left is run from one bunker at the bottom of Serpent Gorge. Nobody has flown it and lived. Volunteers?\u201D",c16:"Echo: \u201CLast squadrons, last ace. Eclipse flies Varga's personal guard. After today we go home.\u201D",c17:"Six months later. Hawthorne: \u201CPeace was signed. Varga was never found. And now the desert is glowing on infrared again.\u201D",c18:"Echo: \u201CThey followed your contrail home. Scramble, scramble, scramble!\u201D",c19:"Hawthorne: \u201CAn army needs fuel. So we do to him what we did on day three.\u201D",c20:"Echo: \u201CHe is going for the peace conference. Five bombers. I count five. We get all five.\u201D",c21:"Hawthorne: \u201CThe peacekeepers sail on the Resolute. If she sinks, so does the treaty.\u201D",c22:"Scorpion: \u201CYou beat me fairly. Varga will burn the world out of spite. I am bringing you his plans \u2014 if you can keep me alive.\u201D",c23:"Echo: \u201CSame gorge. Bigger bunker. I hate sequels.\u201D",c24:"Varga, on an open channel: \u201CYou have taken everything, Talon. Come and take the last of it.\u201D"};Yn.forEach((s,e)=>{s.reward=Yy(e+1),s.chapter=Math.floor(e/4),s.index=e,s.campaign=!0,s.story=Zy[s.id]});var Ru=[{id:"guardian",name:"Operation Guardian",sub:"Presidential Escort",unlock:"c4",sides:[{label:"Escort the President",make:s=>Ca({id:"s_guard_a",name:"Operation Guardian \u2014 Escort",map:"mountains",seed:61,tier:s.tier,kind:"transport",n:1,allies:2,brief:"Sovereign One must cross contested mountains to reach the summit. You command the escort.",waves:[{t:10,n:3,tier:s.tier,skill:s.skill},{t:50,n:4,tier:s.tier,skill:s.skill},{t:92,n:3,tier:s.tier,skill:s.skill+.1}]})},{label:"Intercept the President",make:s=>Nr({id:"s_guard_b",name:"Operation Guardian \u2014 Intercept",map:"mountains",seed:61,tier:s.tier,skill:s.skill,kind:"transport",n:1,escorts:5,allies:2,vipName:"Presidential Transport",hp:1700,brief:"You fly for the other side. The presidential transport is crossing the mountains under heavy escort. Stop it reaching the summit."})}]},{id:"anvil",name:"Operation Anvil",sub:"Bomber Raid",unlock:"c4",sides:[{label:"Escort the bombers",make:s=>Ca({id:"s_anvil_a",name:"Operation Anvil \u2014 Escort",map:"desert",seed:62,tod:"dawn",tier:s.tier,kind:"bomber",n:4,need:2,allies:2,brief:"Four heavy bombers, one refinery. Get at least two of them to the target.",waves:[{t:8,n:3,tier:s.tier,skill:s.skill},{t:45,n:4,tier:s.tier,skill:s.skill},{t:85,n:4,tier:s.tier,skill:s.skill+.1}]})},{label:"Intercept the bombers",make:s=>Nr({id:"s_anvil_b",name:"Operation Anvil \u2014 Intercept",map:"desert",seed:62,tod:"dawn",tier:s.tier,skill:s.skill,kind:"bomber",n:4,escorts:4,allies:2,brief:"You fly for the defenders. Four bombers and their escort are coming for the refinery. None may arrive."})}]},{id:"needle",name:"Operation Needle",sub:"Gorge Run",unlock:"c8",sides:[{label:"Fly the strike",make:s=>Au({id:"s_needle_a",name:"Operation Needle \u2014 Strike",seed:12,tod:"dusk",tier:s.tier,skill:s.skill,fighters:4,coreHp:1.4,brief:"Thread Serpent Gorge beneath the radar, destroy the Command Core and escape."})},{label:"Defend the core",make:s=>Xy({id:"s_needle_b",name:"Operation Needle \u2014 Defence",seed:12,tod:"dusk",tier:s.tier,allies:1,brief:"You fly for the defenders. Strike jets are coming up the gorge for the Command Core. Shoot them down before they launch.",waves:[{strikers:2,escorts:1,tier:s.tier,skill:s.skill},{strikers:3,escorts:2,tier:s.tier,skill:s.skill},{strikers:4,escorts:2,tier:s.tier,skill:s.skill+.1}]})}]},{id:"bulwark",name:"Operation Bulwark",sub:"Airbase Raid",unlock:"c7",sides:[{label:"Defend the airbase",make:s=>fl({id:"s_bul_a",name:"Operation Bulwark \u2014 Defence",map:"desert",seed:63,tier:s.tier,allies:2,hqName:"Airbase HQ",brief:"Three waves of strike aircraft are coming for the airbase. Keep the headquarters standing.",waves:[{strikers:2,escorts:2,tier:s.tier,skill:s.skill},{strikers:3,escorts:2,tier:s.tier,skill:s.skill},{strikers:4,escorts:3,tier:s.tier,skill:s.skill+.1}]})},{label:"Raid the airbase",make:s=>hs({id:"s_bul_b",name:"Operation Bulwark \u2014 Raid",map:"desert",seed:63,tier:s.tier,skill:s.skill,allies:2,brief:"You fly for the attackers. Flatten the airbase: hangars, fuel, radar and the headquarters bunker.",targets:[["bunker",0,0],["hangar",110,60],["hangar",180,70],["fuel",-120,40],["radar",60,-130],["sam",300,200,!1],["sam",-300,-180,!1],["aaa",40,230,!1]],cap:3,after:3})}]},{id:"trident",name:"Operation Trident",sub:"Fleet Action",unlock:"c14",sides:[{label:"Sink the fleet",make:s=>hs({id:"s_tri_a",name:"Operation Trident \u2014 Strike",map:"islands",seed:64,tier:s.tier,skill:s.skill,naval:!0,allies:2,target:{x:2e3,z:-5e3},brief:"An enemy task force is at anchor. Warships shoot back; the cargo ships are the prize.",targets:[["ship",0,0],["ship",420,260],["ship",-400,-300],["cargo",-380,200],["cargo",300,-380]],cap:4})},{label:"Defend the fleet",make:s=>fl({id:"s_tri_b",name:"Operation Trident \u2014 Fleet Defence",map:"islands",seed:64,tier:s.tier,naval:!0,allies:2,hqName:"Flagship",brief:"You fly for the fleet. Strike jets are coming in low over the water for the flagship.",waves:[{strikers:3,escorts:2,tier:s.tier,skill:s.skill},{strikers:4,escorts:2,tier:s.tier,skill:s.skill},{strikers:4,escorts:3,tier:s.tier,skill:s.skill+.1}]})}]},{id:"ghost",name:"Operation Ghost Trail",sub:"Reconnaissance",unlock:"c11",sides:[{label:"Fly the recon run",make:s=>S0({id:"s_gho_a",name:"Operation Ghost Trail \u2014 Recon",map:"mountains",seed:65,tier:s.tier,skill:s.skill,ambush:3,chase:4,brief:"Four sites, one camera pod, a lot of angry radar operators."})},{label:"Hunt the recon flight",make:s=>Nr({id:"s_gho_b",name:"Operation Ghost Trail \u2014 Hunt",map:"mountains",seed:65,tier:s.tier,skill:s.skill,kind:"transport",n:1,escorts:4,allies:1,vipName:"Recon Aircraft",hp:1200,speed:190,brief:"You fly for the defenders. A reconnaissance aircraft has your secrets on film. It must not get home."})}]}],Cu=[{id:"team",name:"Team Dogfight",desc:"Squadron versus squadron. Last team flying wins."},{id:"duel",name:"Ace Duel",desc:"One on one against an enemy ace."},{id:"survival",name:"Survival",desc:"Endless waves. You are rearmed between waves. How long can you last?"},{id:"assault",name:"Ground Assault",desc:"Destroy a defended enemy base."},{id:"free",name:"Free Flight",desc:"No enemies. Learn the controls and try your weapons on a practice range."}],jy=["islands","desert","mountains"],Ky=["day","day","dawn","dusk","overcast"],Eu=s=>s[Math.random()*s.length|0];function pl(s,e,t){let n=ss.find(c=>c.id===e)||ss[1],i=Eu(jy),r=Eu(Ky),a=1+(Math.random()*90|0),o={id:"mode_"+s,map:i,tod:r,seed:a,tier:t,quick:!0,mult:n.mult},l=c=>({credits:Math.round(c*n.mult*(.7+t*.3)),xp:Math.round(c*.12*n.mult)});switch(s){case"team":return hi({...o,name:"Team Dogfight",brief:"",allies:3,allySkill:.5,waves:[{n:4+(n.skill>.5?1:0),tier:t,skill:n.skill}],reward:l(5e3)});case"duel":return hi({...o,name:"Ace Duel",brief:"",waves:[{ace:Eu(["Viper King","Banshee","Hawkeye","Nightshade","Razor"]),tier:t,skill:Math.min(.97,n.skill+.25),hpMul:1.8,label:"Shoot down the enemy ace"}],reward:l(4500)});case"survival":return $y({...o,name:"Survival",brief:"",skill:n.skill*.6,reward:l(0)});case"assault":return hs({...o,name:"Ground Assault",brief:"",skill:n.skill,targets:[["bunker",0,0],["hangar",110,40],["fuel",-120,50],["tank",40,-90],["truck",-30,-120],["radar",170,-130],["sam",280,160],["sam",-290,-140],["aaa",20,240,!1],["aaa",-200,200,!1]],cap:n.skill>.5?3:2,reward:l(6e3)});default:return qy({...o,name:"Free Flight",brief:"",tod:"day",reward:{credits:0,xp:0}})}}function ml(s,e,t,n){let i=ss.find(o=>o.id===t)||ss[1],a=Ru.find(o=>o.id===s).sides[e].make({tier:n,skill:i.skill});return a.special=s,a.mult=i.mult,a.reward={credits:Math.round(9e3*i.mult*(.7+n*.3)),xp:Math.round(1100*i.mult)},a}var Iu=s=>document.querySelector(s),ui=s=>Math.round(s).toLocaleString("en-US"),gl=s=>"#"+s.toString(16).padStart(6,"0"),Pu=["","I","II","III","IV","V"],T0=s=>`<span class="stars">${"\u2605".repeat(s)}<i>${"\u2605".repeat(3-s)}</i></span>`,xl=class{constructor(e){this.app=e,this.root=Iu("#ui"),this.toastEl=Iu("#toast"),this.screen="main",this.jet=le.s.current,this.tab="overview",this.diff="veteran",this.pending=null,this.promoMsg=null,this.root.addEventListener("click",t=>{let n=t.target.closest("[data-act]");if(!n||n.classList.contains("disabled"))return;Ee.unlock();let[i,...r]=n.dataset.act.split(":");this[`on_${i}`]&&this[`on_${i}`](...r)}),this.root.addEventListener("keydown",t=>{t.key==="Enter"&&t.target.id==="promoIn"&&this.on_redeem()})}toast(e,t){let n=this.toastEl;n.textContent=e,n.className="show"+(t?" bad":""),clearTimeout(this._tt),this._tt=setTimeout(()=>n.className="",2600)}hide(){this.root.innerHTML="",this.root.className=""}go(e){this.screen=e,this.render()}back(){return this.screen==="main"?!1:(this.go(this.screen==="brief"&&this.briefFrom||"main"),!0)}topbar(e){let t=le.level,n=wr(t),i=t>=Es?n:wr(t+1),r=t>=Es?1:(le.s.xp-n)/(i-n);return`<div class="topbar">
      ${e?`<button class="btn ghost" data-act="back">\u2039 BACK</button><div class="ttl">${e}</div>`:"<div></div>"}
      <div class="sp"></div>
      <div class="lvl"><b>HANGAR LV ${t}</b><div class="xp"><i style="width:${Math.round(r*100)}%"></i></div></div>
      <div class="cr">\u25C8 ${le.creditsText()}</div>
    </div>`}loadout(){let e=le.currentJet(),t=le.jetState(e.id),n=xn[t.a],i=xn[t.b];return`<div class="load"><b>${e.name}</b> <span class="tier t${e.tier}">TIER ${Pu[e.tier]}</span><br>
      <span>${n?`${n.name} \xD7${e.hard[0]*n.per}`:""}${i?` \xB7 ${i.name} \xD7${e.hard[1]*i.per*(i.kind==="bomb"&&e.attacker?2:1)}`:""}</span></div>`}diffChips(){return`<div class="chips">${ss.map(e=>`<button class="chip ${e.id===this.diff?"sel":""}" data-act="diff:${e.id}">${e.name}</button>`).join("")}</div>`}render(){let e=this.app;this.root.className="menu s-"+this.screen;let t="";switch(this.screen){case"main":t=this.vMain(),e.showJet(le.s.current,.2);break;case"campaign":t=this.vCampaign(),e.showJet(le.s.current,.36);break;case"modes":t=this.vModes(),e.showJet(le.s.current,.36);break;case"special":t=this.vSpecial(),e.showJet(le.s.current,.36);break;case"brief":t=this.vBrief(),e.showJet(le.s.current,.24);break;case"hangar":t=this.vHangar(),e.showJet(this.jet,-.06);break;case"promo":t=this.vPromo(),e.showJet(le.s.current,.26);break;case"settings":t=this.vSettings(),e.showJet(le.s.current,.3);break}let n=this.root.querySelector(".scroll"),i=n&&this._lastScreen===this.screen?n.scrollTop:0,r=this.root.querySelector(".jets"),a=r?r.scrollTop:0;this.root.innerHTML=t,this._lastScreen=this.screen;let o=this.root.querySelector(".scroll");o&&(o.scrollTop=i);let l=this.root.querySelector(".jets");l&&(l.scrollTop=a)}vMain(){let[e,t]=Df.split(" "),n=Yn.filter(i=>le.stars(i.id)).length;return`${this.topbar("")}
    <div class="main">
      <div class="logo"><span>${e}</span><b>${t||""}</b><em>OFFLINE JET COMBAT</em></div>
      <div class="grid2">
        <button class="btn big pri" data-act="go:campaign">CAMPAIGN<small>${n}/${Yn.length} missions complete</small></button>
        <button class="btn big" data-act="go:special">SPECIAL OPS<small>Six operations, both sides</small></button>
        <button class="btn big" data-act="go:modes">BATTLE MODES<small>Dogfight \xB7 duel \xB7 survival</small></button>
        <button class="btn big" data-act="go:hangar">HANGAR<small>Aircraft \xB7 upgrades \xB7 armory</small></button>
        <button class="btn big" data-act="go:promo">PROMO CODE<small>Redeem a code</small></button>
        <button class="btn big" data-act="go:settings">SETTINGS<small>Controls \xB7 graphics \xB7 sound</small></button>
      </div>
      ${this.loadout()}
    </div>`}vCampaign(){let e=le.s.cheats.allMissions,t=`${this.topbar("CAMPAIGN")}<div class="panel wide scroll">`;return w0.forEach((n,i)=>{t+=`<h3>CHAPTER ${n}</h3><div class="cards">`,Yn.filter(r=>r.chapter===i).forEach(r=>{let a=e||r.index===0||le.stars(Yn[r.index-1].id)>0,o=le.stars(r.id);t+=`<button class="card ${a?"":"locked disabled"} ${o?"done":""}" data-act="mission:${r.id}">
          <div class="n">${String(r.index+1).padStart(2,"0")}</div><b>${r.name}</b><span>${r.type}</span>
          <div class="ft">${a?T0(o):"\u{1F512} LOCKED"}</div></button>`}),t+="</div>"}),t+"</div>"}vModes(){return`${this.topbar("BATTLE MODES")}<div class="panel wide scroll">
      <div class="row"><span class="lbl">DIFFICULTY</span>${this.diffChips()}</div>
      <div class="cards">${Cu.map(e=>`<button class="card tall" data-act="mode:${e.id}"><b>${e.name}</b><span>${e.desc}</span></button>`).join("")}</div>
      <p class="hint">Opponents match the tier of your selected aircraft. Best survival wave: ${le.s.stats.bestWave}</p>
    </div>`}vSpecial(){let e=le.s.cheats.allMissions,t=`${this.topbar("SPECIAL OPERATIONS")}<div class="panel wide scroll">
      <div class="row"><span class="lbl">DIFFICULTY</span>${this.diffChips()}</div>`;for(let n of Ru){let i=Yn.find(a=>a.id===n.unlock),r=e||le.stars(n.unlock)>0;t+=`<div class="op ${r?"":"locked"}"><div class="oph"><b>${n.name}</b><span>${n.sub}</span>${le.s.special[n.id]?`<em>completed \xD7${le.s.special[n.id]}</em>`:""}</div>
        ${r?`<div class="sides">${n.sides.map((a,o)=>`<button class="btn ${o?"red":"pri"}" data-act="special:${n.id}:${o}">${o?"SIDE B":"SIDE A"}<small>${a.label}</small></button>`).join("")}</div>`:`<div class="lockmsg">\u{1F512} Complete campaign mission ${i.index+1} \u201C${i.name}\u201D to unlock</div>`}</div>`}return t+'<p class="hint">Every operation can be flown from either side.</p></div>'}vBrief(){var r;let e=this.pending,t=e.reward||{credits:0,xp:0},n=e.campaign&&!le.stars(e.id),i=e.campaign&&!n?.5:1;return`${this.topbar("BRIEFING")}<div class="panel brief">
      <div class="tag">${e.type.toUpperCase()}</div><h2>${e.name}</h2>
      <div class="meta">${wa[e.map].name} \xB7 ${{day:"Midday",dawn:"Dawn",dusk:"Dusk",overcast:"Overcast"}[e.tod||"day"]}${e.campaign?"":` \xB7 ${ss.find(a=>a.id===this.diff).name}`}</div>
      ${e.story?`<p class="story">${e.story}</p>`:""}<p>${e.brief||((r=Cu.find(a=>"mode_"+a.id===e.id))==null?void 0:r.desc)||""}</p>
      ${t.credits?`<div class="rw">REWARD <b>\u25C8 ${ui(t.credits*i)}</b> \xB7 <b>${ui(t.xp*i)} XP</b>${e.campaign&&!n?" <i>(replay)</i>":""} + kill bonuses</div>`:e.survival?'<div class="rw">REWARD scales with waves survived</div>':""}
      ${this.loadout()}
      <div class="btns"><button class="btn pri big" data-act="launch">LAUNCH</button><button class="btn" data-act="go:hangar">HANGAR</button></div>
    </div>`}vHangar(){let e=jt[this.jet]||Wn[0],t=le.ownsJet(e.id),n=le.jetLocked(e.id),i=le.jetState(e.id),r="";for(let c of Wn){let h=le.ownsJet(c.id),u=le.jetLocked(c.id);r+=`<button class="jet ${c.id===e.id?"sel":""} ${h?"own":""}" data-act="jet:${c.id}">
        <span class="tier t${c.tier}">${Pu[c.tier]}</span><b>${c.name}</b>
        <i>${c.id===le.s.current?"IN USE":h?c.role:u?`\u{1F512} Lv ${xa[c.tier]}`:"\u25C8 "+ui(c.price)}</i></button>`}let a=[["overview","OVERVIEW"],["upgrades","UPGRADES"],["armory","ARMORY"],["paint","CUSTOMIZE"]],o="";if(this.tab==="overview"){let c=Ff(e,i.up);o=`<p class="desc">${e.desc}</p>${Object.entries(c).map(([h,u])=>`<div class="stat"><span>${h}</span><div class="bar"><i style="width:${Math.round(u*100)}%"></i></div></div>`).join("")}
        <div class="kv"><span>Gun</span><b>${e.gun.name}</b></div><div class="kv"><span>Pylons</span><b>${e.hard[0]} primary \xB7 ${e.hard[1]} secondary</b></div>
        <div class="kv"><span>Countermeasures</span><b>${e.flares} flares</b></div>${e.stealth?'<div class="kv"><span>Special</span><b>Stealth \u2014 slow to lock</b></div>':""}`}else if(!t)o='<p class="desc">Purchase this aircraft to upgrade, arm and customize it.</p>';else if(this.tab==="upgrades")o=Uf.map(c=>{let h=i.up[c.id]||0,u=Vo(e,h);return`<div class="up"><div><b>${c.name}</b><span>${c.desc}</span><div class="pips">${Array.from({length:va},(d,f)=>`<i class="${f<h?"on":""}"></i>`).join("")}</div></div>
          ${h>=va?"<em>MAX</em>":`<button class="btn sm ${le.canAfford(u)?"pri":"disabled"}" data-act="upgrade:${c.id}">\u25C8 ${ui(u)}</button>`}</div>`}).join("");else if(this.tab==="armory"){let c=(h,u,d,f)=>`<h4>${d} <span>${f} pylons</span></h4>`+u.map(p=>{let x=xn[p],g=i[h]===p,m=le.ownsWeapon(p),_=le.weaponLocked(p),b=g?"<em>EQUIPPED</em>":m?`<button class="btn sm" data-act="equip:${h}:${p}">EQUIP</button>`:_?`<em class="lk">\u{1F512} Lv ${x.level}</em>`:`<button class="btn sm ${le.canAfford(x.price)?"pri":"disabled"}" data-act="buyw:${h}:${p}">\u25C8 ${ui(x.price)}</button>`;return`<div class="wp ${g?"eq":""}"><div><b>${x.name}</b><span>${x.desc}</span></div>${b}</div>`}).join("");o=c("a",Of,"PRIMARY \u2014 AIR-TO-AIR",e.hard[0])+c("b",Bf,"SECONDARY \u2014 ORDNANCE",e.hard[1])}else{let c={none:"\u2014",star:"\u2605",bolt:"\u26A1",chevron:"\xBB",talon:"///",skull:"\u2620"},h=(u,d,f,p,x)=>`<div class="swatches">${d.map(g=>{let m=p(g.id);return`<button class="sw ${f===g.id?"sel":""}" data-act="look:${u}:${g.id}" title="${g.name}"><i style="${x(g)}">${u==="emblem"?c[g.id]:""}</i><span>${m?g.name:"\u25C8 "+ui(g.price)}</span></button>`}).join("")}</div>`;o=`<h4>PAINT SCHEME</h4>${h("paint",As,i.paint,u=>le.ownsPaint(u),u=>`background:linear-gradient(135deg,${gl(u.c[0])} 0 55%,${gl(u.c[1])} 55% 80%,${gl(u.c[2])} 80%)`)}
        <h4>WINGTIP TRAILS</h4>${h("trail",Rs,i.trail,u=>le.ownsTrail(u),u=>`background:${gl(u.c)}`)}
        <h4>TAIL EMBLEM</h4>${h("emblem",Wo,i.emblem,u=>le.ownsEmblem(u),u=>"background:#1b2530;")}`}let l;return t?l=e.id===le.s.current?'<button class="btn big disabled">SELECTED</button>':`<button class="btn big pri" data-act="select:${e.id}">SELECT AIRCRAFT</button>`:n?l=`<button class="btn big disabled">\u{1F512} REQUIRES HANGAR LEVEL ${xa[e.tier]}</button>`:l=`<button class="btn big ${le.canAfford(e.price)?"pri":"disabled"}" data-act="buyjet:${e.id}">BUY \xB7 \u25C8 ${ui(e.price)}</button>`,`${this.topbar("HANGAR")}
      <div class="jets">${r}</div>
      <div class="panel side">
        <div class="jh"><b>${e.name}</b><span class="tier t${e.tier}">TIER ${Pu[e.tier]}</span><i>${e.role}</i></div>
        <div class="tabs">${a.map(([c,h])=>`<button class="${this.tab===c?"sel":""}" data-act="tab:${c}">${h}</button>`).join("")}</div>
        <div class="scroll body">${o}</div>
        ${l}
      </div>`}vPromo(){let e=le.s.cheats,t=[e.allJets&&"All aircraft",e.allMissions&&"All missions",e.infinite&&"Infinite credits",e.allGear&&"Full arsenal",e.god&&"Invulnerable",e.ammo&&"Unlimited ammo"].filter(Boolean);return`${this.topbar("PROMO CODE")}<div class="panel brief">
      <h2>Redeem a code</h2><p>Enter a promo code to unlock rewards.</p>
      <div class="promo"><input id="promoIn" type="text" maxlength="24" placeholder="ENTER CODE" autocomplete="off" autocapitalize="characters" spellcheck="false"><button class="btn pri" data-act="redeem">REDEEM</button></div>
      ${this.promoMsg?`<div class="pmsg ${this.promoMsg.ok?"ok":"bad"}">${this.promoMsg.ok?"\u2714":"\u2716"} ${this.promoMsg.msg}</div>`:""}
      <div class="active"><span class="lbl">ACTIVE</span> ${t.length?t.map(n=>`<em>${n}</em>`).join(""):"<i>none</i>"}</div>
    </div>`}vSettings(){let e=le.s.settings,t=(i,r,a)=>`<div class="set"><div><b>${r}</b><span>${a}</span></div><button class="tog ${e[i]?"on":""}" data-act="toggle:${i}">${e[i]?"ON":"OFF"}</button></div>`,n=(i,r,a,o)=>`<div class="set"><div><b>${r}</b><span>${a}</span></div><div class="chips">${o.map(([l,c])=>`<button class="chip ${String(e[i])===String(l)?"sel":""}" data-act="setv:${i}:${l}">${c}</button>`).join("")}</div></div>`;return`${this.topbar("SETTINGS")}<div class="panel brief scroll">
      ${n("difficulty","Campaign difficulty","Enemy pilot skill and damage you take in campaign missions.",[["easy","Easy"],["normal","Normal"],["hard","Hard"]])}
      ${n("speed","Speed control","Boost & brake: the jet cruises by itself, BOOST burns a recharging afterburner bar, BRAKE slows down. Throttle: you set engine power yourself with the slider (Shift/Ctrl on PC).",[["boost","Boost & brake"],["throttle","Manual throttle"]])}
      ${n("controls","Flight controls","Easy: the stick points the nose \u2014 left/right turns, the jet banks itself, the camera stays level, the nose tracks your target while you fire, loops allowed. Assisted: you roll and pull, with auto-level. Manual: full simulator control.",[["easy","Easy"],["assist","Assisted"],["manual","Manual"]])}
      ${t("invertY","Invert pitch","Default: stick/S key back = nose up.")}
      ${t("mouse","Mouse steering","PC: steer with the mouse position instead of keys.")}
      ${n("sens","Stick sensitivity","Touch stick and mouse response.",[[.7,"Low"],[1,"Normal"],[1.3,"High"]])}
      ${n("touch","Touch controls","On-screen stick and buttons.",[["auto","Auto"],["on","On"],["off","Off"]])}
      ${n("fps","Frame rate","30 keeps the device cool and saves battery. 60 is smoother but runs hotter.",[[30,"30 fps"],[45,"45 fps"],[60,"60 fps"]])}
      ${n("quality","Graphics","High adds volumetric clouds, god rays, reflections and motion blur. Low is the coolest-running option on phones.",[[2,"High"],[1,"Medium"],[0,"Low"]])}
      <div class="set fx"><div><b>Effects</b><span>The Graphics level picks a set. Switch any of them yourself; ground and paint effects apply from the next mission. Fewer effects run cooler.</span></div>
        <div class="fxs">${Ko.map(i=>`<button class="chip ${Jo(e)[i.id]?"sel":""}" data-act="fx:${i.id}" title="${i.desc}">${i.name}</button>`).join("")}${e.fx&&Object.keys(e.fx).length?'<button class="chip" data-act="fx:reset">\u21BA Reset</button>':""}</div></div>
      ${t("sound","Sound","Engine, weapons and warnings.")}
      <div class="set"><div><b>Controls (PC)</b><span>W/S pitch \xB7 A/D turn (roll in Assisted/Manual) \xB7 Q/E rudder \xB7 Shift/Ctrl throttle (hold Shift at 100% = afterburner) \xB7 Space gun \xB7 F fire weapon \xB7 R switch weapon \xB7 T target \xB7 G flares \xB7 B airbrake \xB7 C camera \xB7 Esc pause</span></div></div>
      <div class="set"><div><b>Reset progress</b><span>Erase all progress and purchases.</span></div><button class="btn sm red" data-act="reset">RESET</button></div>
    </div>`}showPause(){this.root.className="overlay",this.root.innerHTML=`<div class="panel modal"><h2>PAUSED</h2>
      <button class="btn big pri" data-act="resume">RESUME</button>
      <button class="btn big" data-act="restart">RESTART MISSION</button>
      <button class="btn big" data-act="quit">RETURN TO BASE</button>
      <p class="hint">W/S pitch \xB7 A/D turn \xB7 Q/E rudder \xB7 Shift/Ctrl throttle \xB7 Space gun \xB7 F weapon \xB7 R switch \xB7 T target \xB7 G flares \xB7 B brake \xB7 C camera</p></div>`}showResult(e){let t=e.mission,n=t.campaign&&e.win?Yn[t.index+1]:null,i=t.survival?`SURVIVED ${Math.max(0,e.wave-1)} WAVE${e.wave-1===1?"":"S"}`:t.free?"FLIGHT COMPLETE":e.win?"MISSION ACCOMPLISHED":"MISSION FAILED",r=Math.floor(e.time/60),a=String(Math.floor(e.time%60)).padStart(2,"0");this.root.className="overlay",this.root.innerHTML=`<div class="panel modal result ${e.win?"win":"lose"}">
      <div class="tag">${t.name}</div><h2>${i}</h2>
      ${t.campaign&&e.win?`<div class="bigstars">${T0(e.stars)}</div>`:""}${!e.win&&e.reason&&!t.survival?`<p>${e.reason}</p>`:""}
      <div class="rs"><div><span>Time</span><b>${r}:${a}</b></div><div><span>Air kills</span><b>${e.kills}</b></div><div><span>Ground kills</span><b>${e.ground}</b></div><div><span>Hull</span><b>${Math.round(e.hp*100)}%</b></div></div>
      <div class="rw">EARNED <b>\u25C8 ${ui(e.credits)}</b> \xB7 <b>${ui(e.xp)} XP</b></div>
      ${e.leveled?`<div class="lvup">HANGAR LEVEL ${e.level}! Bonus \u25C8 ${ui(e.bonus)} \u2014 new gear may be available.</div>`:""}
      <div class="btns">${n?`<button class="btn pri big" data-act="mission:${n.id}">NEXT MISSION</button>`:""}
        <button class="btn ${n?"":"pri"} big" data-act="restart">${e.win?"FLY AGAIN":"RETRY"}</button>
        <button class="btn big" data-act="quit">HANGAR</button></div></div>`}on_go(e){Ee.click(),e==="hangar"&&(this.jet=le.s.current,this.tab="overview"),this.go(e)}on_back(){Ee.click(),this.back()}on_diff(e){Ee.click(),this.diff=e,this.render()}on_mission(e){Ee.click(),this.pending=Yn.find(t=>t.id===e),this.briefFrom="campaign",this.app.leaveBattle(),this.go("brief")}on_mode(e){Ee.click(),this.pending=pl(e,this.diff,le.currentJet().tier),this.briefFrom="modes",this.go("brief")}on_special(e,t){Ee.click(),this.pending=ml(e,+t,this.diff,le.currentJet().tier),this.briefFrom="special",this.go("brief")}on_launch(){Ee.click(),this.app.startMission(this.pending)}on_resume(){Ee.click(),this.app.resume()}on_restart(){Ee.click(),this.app.startMission(this.app.lastMission)}on_quit(){Ee.click(),this.app.leaveBattle(),this.go("main")}on_jet(e){Ee.click(),this.jet=e,this.render()}on_tab(e){Ee.click(),this.tab=e,this.render()}on_select(e){Ee.buy(),le.selectJet(e),this.render()}on_buyjet(e){le.buyJet(e)?(Ee.buy(),le.selectJet(e),this.toast(`${jt[e].name} added to your hangar`)):(Ee.deny(),this.toast("Not enough credits",!0)),this.render()}on_upgrade(e){le.upgrade(this.jet,e)?Ee.buy():(Ee.deny(),this.toast("Not enough credits",!0)),this.render()}on_equip(e,t){Ee.click(),le.jetState(this.jet)[e]=t,le.store(),this.render()}on_buyw(e,t){le.buy("weapons",t,xn[t].price)?(Ee.buy(),le.jetState(this.jet)[e]=t,le.store()):(Ee.deny(),this.toast("Not enough credits",!0)),this.render()}on_look(e,t){let i={paint:As,trail:Rs,emblem:Wo}[e].find(r=>r.id===t);le.buy(e+"s",t,i.price)?(Ee.click(),le.jetState(this.jet)[e]=t,le.store()):(Ee.deny(),this.toast("Not enough credits",!0)),this.render()}on_redeem(){let e=Iu("#promoIn");this.promoMsg=le.redeem(e?e.value:""),this.promoMsg.ok?Ee.buy():Ee.deny(),this.render()}on_toggle(e){Ee.click(),le.s.settings[e]=!le.s.settings[e],le.store(),this.app.applySettings(),this.render()}on_setv(e,t){Ee.click(),le.s.settings[e]=isNaN(+t)?t:+t,le.store(),this.app.applySettings(),this.render()}on_fx(e){Ee.click();let t=le.s.settings;if(e==="reset")t.fx={};else{let n=Jo(t)[e];t.fx={...t.fx||{},[e]:!n};let i=Ko.find(r=>r.id===e);t.fx[e]===t.quality>=i.min&&delete t.fx[e],this.toast(`${i.name}: ${n?"off":"on"} \u2014 ${i.desc}`)}le.store(),this.app.applySettings(),this.render()}on_reset(){this._confirm?(le.reset(),this._confirm=!1,this.jet=le.s.current,this.app.applySettings(),this.toast("Progress reset"),this.go("main")):(this._confirm=!0,this.toast("Tap RESET again to confirm",!0),setTimeout(()=>this._confirm=!1,3e3))}};var vl=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Jy=new Jn(-1,1,1,-1,0,1),Lu=class extends dt{constructor(){super(),this.setAttribute("position",new at([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new at([0,2,0,0,2,0],2))}},Qy=new Lu,yl=class{constructor(e){this._mesh=new Ae(Qy,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Jy)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var E0={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var A0={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new ue(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Fr=class s extends vl{constructor(e,t,n,i){super(),this.strength=t!==void 0?t:1,this.radius=n,this.threshold=i,this.resolution=e!==void 0?new Me(e.x,e.y):new Me(256,256),this.clearColor=new ue(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new bt(r,a,{type:qt}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let d=new bt(r,a,{type:qt});d.texture.name="UnrealBloomPass.h"+u,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let f=new bt(r,a,{type:qt});f.texture.name="UnrealBloomPass.v"+u,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),a=Math.round(a/2)}let o=A0;this.highPassUniforms=zo.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new wt({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new Me(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new F(1,1,1),new F(1,1,1),new F(1,1,1),new F(1,1,1),new F(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=E0;this.copyUniforms=zo.clone(h.uniforms),this.blendMaterial=new wt({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:Kn,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new ue,this.oldClearAlpha=1,this.basic=new Mt,this.fsQuad=new yl(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),i=Math.round(t/2);this.renderTargetBright.setSize(n,i);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,i),this.renderTargetsVertical[r].setSize(n,i),this.separableBlurMaterials[r].uniforms.invSize.value=new Me(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(e,t,n,i,r){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),o=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=a}getSeperableBlurMaterial(e){let t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new wt({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new Me(.5,.5)},direction:{value:new Me(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}};Fr.BlurDirectionX=new Me(1,0);Fr.BlurDirectionY=new Me(0,1);var ku={type:qt,depthBuffer:!1},Du=`uniform sampler2D tD; uniform mat4 uIP, uIV;
vec3 viewAt(vec2 u){ vec4 p=uIP*vec4(vec3(u,texture2D(tD,u).r)*2.0-1.0,1.0); return p.xyz/p.w; }
float ign(vec2 p){ return fract(52.9829189*fract(dot(p,vec2(0.06711056,0.00583715)))); }`,Ln=null;function e_(){if(Ln)return Ln;let s=32,e=new Uint8Array(s*s*s),t=(i,r,a,o,l)=>{let c=Math.imul((i%o+o)%o,374761393)+Math.imul((r%o+o)%o,668265263)+Math.imul((a%o+o)%o,1274126177)+l*97;return c=Math.imul(c^c>>>13,1103515245),((c^c>>>16)>>>0)/4294967295},n=(i,r,a,o,l)=>{let c=Math.floor(i),h=Math.floor(r),u=Math.floor(a),d=9;for(let f=-1;f<2;f++)for(let p=-1;p<2;p++)for(let x=-1;x<2;x++){let g=c+x,m=h+p,_=u+f,b=(g+t(g,m,_,o,l)-i)**2+(m+t(g,m,_,o,l+1)-r)**2+(_+t(g,m,_,o,l+2)-a)**2;b<d&&(d=b)}return 1-Math.min(1,Math.sqrt(d))};for(let i=0;i<s;i++)for(let r=0;r<s;r++)for(let a=0;a<s;a++){let o=a/s,l=r/s,c=i/s;e[(i*s+r)*s+a]=255*Math.min(1,.66*n(o*4,l*4,c*4,4,1)+.34*n(o*9,l*9,c*9,9,5))}return Ln=new sa(e,s,s,s),Ln.format=Ts,Ln.type=Gn,Ln.wrapS=Ln.wrapT=Ln.wrapR=cn,Ln.minFilter=Ln.magFilter=St,Ln.needsUpdate=!0,Ln}var t_=`precision highp sampler3D; varying vec2 vUv; uniform sampler3D tV; uniform vec3 uCam; uniform float uFrame;
${Du}${Li}${Ta}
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
}`,n_=`varying vec2 vUv; uniform vec2 uPx; ${Du}
void main(){ vec3 p=viewAt(vUv); if(-p.z>420.0){ gl_FragColor=vec4(1.0); return; }
  vec3 r=viewAt(vUv+vec2(uPx.x,0.0))-p, l=p-viewAt(vUv-vec2(uPx.x,0.0)), u=viewAt(vUv+vec2(0.0,uPx.y))-p, d=p-viewAt(vUv-vec2(0.0,uPx.y));
  vec3 n=normalize(cross(abs(r.z)<abs(l.z)?r:l, abs(u.z)<abs(d.z)?u:d)); float R=0.8-p.z*0.022, o=0.0, a=ign(gl_FragCoord.xy)*6.2832; float s=min(R/(-p.z)*0.9,0.12);
  for(int i=0;i<10;i++){ float f=(float(i)+0.5)/10.0; a+=2.3999632; vec2 q=vUv+vec2(cos(a)*uPx.x/uPx.y,sin(a))*s*sqrt(f); vec3 v=viewAt(q)-p; float dd=dot(v,v); o+=max(dot(v,n)/sqrt(dd+1e-4)-0.12,0.0)*smoothstep(R*R*2.0,0.0,dd); }
  gl_FragColor=vec4(mix(clamp(1.0-o*0.24,0.0,1.0),1.0,smoothstep(200.0,420.0,-p.z))); }`,i_=`varying vec2 vUv; uniform sampler2D tD, tC; uniform vec3 uSun; uniform float uAsp, uCl;
void main(){ vec2 d=(uSun.xy-vUv)*0.92; float w=1.0, s=0.0, tw=0.0; float j=fract(52.98*fract(dot(gl_FragCoord.xy,vec2(0.0671,0.00583))));
  for(int i=0;i<24;i++){ vec2 q=vUv+d*(float(i)+j)/24.0; vec2 k=(q-uSun.xy)*vec2(uAsp,1.0); float sky=step(0.99999,texture2D(tD,q).r); if(uCl>0.5) sky*=texture2D(tC,q).a; s+=sky*w*exp(-dot(k,k)*16.0); tw+=w; w*=0.965; }
  gl_FragColor=vec4(s/tw*uSun.z); }`,s_=`varying vec2 vUv; uniform sampler2D tS, tC, tAO, tR; uniform vec4 uOn; uniform vec4 uEx[2]; uniform vec2 uExN; uniform float uT, uAsp, uBlur; uniform vec3 uSunC; uniform vec2 uPx; uniform mat4 uPrev, uJet; uniform vec4 uJetP;
${Du}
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
  gl_FragColor=vec4(c,1.0); }`,r_=`varying vec2 vUv; uniform sampler2D tS; uniform vec3 uLift, uGain; uniform vec4 uP; uniform float uT; ${hu}
void main(){ vec3 c=filmTone(texture2D(tS,vUv).rgb*uP.x); c=filmGrade(c,uLift,uGain,uP.y,uP.z); vec2 q=vUv-0.5; c*=1.0-uP.w*smoothstep(0.25,0.95,dot(q,q)*2.2);
  c=mix(c*12.92,1.055*pow(max(c,vec3(0.0)),vec3(0.41666))-0.055,step(0.0031308,c)); float n=fract(sin(dot(gl_FragCoord.xy+uT,vec2(12.9898,78.233)))*43758.5453); gl_FragColor=vec4(c+(n-0.5)*0.014,1.0); }`,kn=new F,R0=new Pe,a_={exp:1,lift:[.004,.008,.016],gainC:[1.02,1,.98],sat:1.1,con:.22},_l=class{constructor(e){this.r=e,this.w=0,this.frame=0,this.prevVP=new Pe,this.prevJet=new Pe,this.has=!1}setSize(e,t){if(e=Math.max(8,Math.round(e)),t=Math.max(8,Math.round(t)),e===this.w&&t===this.h)return;this.free(),this.w=e,this.h=t,this.rtS=new bt(e,t,{type:qt,samples:4,depthTexture:new mr(e,t)});let n=e>>1,i=t>>1;this.rtC=new bt(n,i,ku),this.rtAO=new bt(n,i,{depthBuffer:!1}),this.rtR=new bt(e>>2,t>>2,ku),this.rtH=new bt(e,t,ku);let r={tD:{value:this.rtS.depthTexture},uIP:{value:new Pe},uIV:{value:new Pe}},a=new Me(1/n,1/i);this.dep=r,this.mC=si(t_,{...r,...Pt,...li,tV:{value:null},uCam:{value:new F},uFrame:{value:0}}),this.mAO=si(n_,{...r,uPx:{value:a}}),this.mR=si(i_,{...r,tC:{value:this.rtC.texture},uSun:{value:new F},uAsp:{value:e/t},uCl:{value:0}}),this.mH=si(s_,{...r,tS:{value:this.rtS.texture},tC:{value:this.rtC.texture},tAO:{value:this.rtAO.texture},tR:{value:this.rtR.texture},uOn:{value:new ze},uEx:{value:[new ze,new ze]},uExN:{value:new Me},uT:{value:0},uAsp:{value:e/t},uBlur:{value:0},uSunC:Pt.uSunCol,uPx:{value:a},uPrev:{value:this.prevVP},uJet:{value:new Pe},uJetP:{value:new ze}}),this.mF=si(r_,{tS:{value:this.rtH.texture},uLift:{value:new F},uGain:{value:new F},uP:{value:new ze},uT:{value:0}}),this.bloom=new Fr(new Me(n,i),.3,.5,1.25),this.bloom.setSize(e,t)}free(){for(let e of[this.rtS,this.rtC,this.rtAO,this.rtR,this.rtH,this.mC,this.mAO,this.mR,this.mH,this.mF,this.bloom])e&&e.dispose();this.rtS&&this.rtS.depthTexture&&this.rtS.depthTexture.dispose(),this.w=0}render(e,t,n,i){let r=this.r,a=!!n,o=this.frame++%64;r.setRenderTarget(this.rtS),r.clear(),r.render(e,t),r.setRenderTarget(null),this.dep.uIP.value.copy(t.projectionMatrixInverse),this.dep.uIV.value.copy(t.matrixWorld);let l=Te.clouds&&a,c=Te.ao,h=Pt.uSunDir.value,u=this.mH.uniforms,d={};if(l&&(this.mC.uniforms.tV.value=e_(),this.mC.uniforms.uCam.value.copy(t.position),this.mC.uniforms.uFrame.value=o%8,ri(r,this.mC,this.rtC),d.CLOUDS=""),c&&(ri(r,this.mAO,this.rtAO),d.AO=""),Te.rays&&a){kn.copy(t.position).addScaledVector(h,1e3).project(t);let m=kn.z<1?Math.max(0,1-Math.max(0,Math.max(Math.abs(kn.x),Math.abs(kn.y))-1)*1.4):0;m>.01&&(this.mR.uniforms.uSun.value.set(kn.x*.5+.5,kn.y*.5+.5,m*.34*(1-Pt.uHaze.value.z*.8)),this.mR.uniforms.uCl.value=l?1:0,ri(r,this.mR,this.rtR),d.RAYS="")}let f=a?n.player:null;if(f&&Te.haze&&f.alive&&!f.removed&&f.mesh.visible){let m=f.mesh.userData.flames||[];d.HAZE="";for(let _=0;_<2;_++){let b=u.uEx.value[_];if(b.set(0,0,0,0),!m[_])continue;m[_].getWorldPosition(kn).addScaledVector(f.fwd,-2.5);let y=kn.distanceTo(t.position);kn.project(t),kn.z<1&&b.set(kn.x*.5+.5,kn.y*.5+.5,(1.7+(f.ab?1.1:0))/y/Math.tan(t.fov*Math.PI/360),.35+f.throttle*.3+(f.ab?.5:0))}}f&&u.uJetP.value.set(f.pos.x,f.pos.y,f.pos.z,f.half*1.5),R0.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),f&&Te.mblur&&this.has&&i>0&&(d.MBLUR="",u.uBlur.value=Math.min(1,.011/i),u.uJet.value.copy(this.prevJet).multiply(new Pe().copy(f.mesh.matrixWorld).invert()));let p=Object.keys(d).join();p!==this.key&&(this.key=p,this.mH.defines=d,this.mH.needsUpdate=!0),u.uT.value=Pt.uTime.value%50,ri(r,this.mH,this.rtH),this.prevVP.copy(R0),f&&this.prevJet.copy(f.mesh.matrixWorld),this.has=!!f,Te.bloom&&this.bloom.render(r,null,this.rtH,i,!1);let x=Te.grade&&a?Rr[n.world.todId]:a_,g=this.mF.uniforms;g.uLift.value.set(...x.lift),g.uGain.value.set(...x.gainC),g.uP.value.set(x.exp,Te.grade?x.sat:1,Te.grade?x.con:0,Te.grade?.32:0),g.uT.value=o,ri(r,this.mF,null)}};var bl=class extends Cn{constructor(){super();let e=new Zt;e.deleteAttribute("uv");let t=new pt({side:Ot}),n=new pt,i=new br(16777215,900,28,2);i.position.set(.418,16.199,.3),this.add(i);let r=new Ae(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new Ae(e,n);a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),this.add(a);let o=new Ae(e,n);o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),this.add(o);let l=new Ae(e,n);l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),this.add(l);let c=new Ae(e,n);c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),this.add(c);let h=new Ae(e,n);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);let u=new Ae(e,n);u.position.set(-2.193,-.369,-5.547),u.rotation.set(0,.516,0),u.scale.set(3.875,3.487,2.986),this.add(u);let d=new Ae(e,Or(50));d.position.set(-16.116,14.37,8.208),d.scale.set(.1,2.428,2.739),this.add(d);let f=new Ae(e,Or(50));f.position.set(-16.109,18.021,-8.207),f.scale.set(.1,2.425,2.751),this.add(f);let p=new Ae(e,Or(17));p.position.set(14.904,12.198,-1.832),p.scale.set(.15,4.265,6.331),this.add(p);let x=new Ae(e,Or(43));x.position.set(-.462,8.89,14.52),x.scale.set(4.38,5.441,.088),this.add(x);let g=new Ae(e,Or(20));g.position.set(3.235,11.486,-12.541),g.scale.set(2.5,2,.1),this.add(g);let m=new Ae(e,Or(100));m.position.set(0,20,0),m.scale.set(1,.1,1),this.add(m)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Or(s){let e=new Mt;return e.color.setScalar(s),e}var Nu=class{constructor(e){let t=this.scene=new Cn,n=new Ki(e);t.environment=n.fromScene(new bl,.04).texture,t.environmentIntensity=.7,n.dispose(),t.background=new ue(659479),t.fog=new _o(659479,45,150),this.camera=new Tt(38,1,.5,400);let i=document.createElement("canvas");i.width=i.height=256;let r=i.getContext("2d");r.fillStyle="#1a222b",r.fillRect(0,0,256,256),r.strokeStyle="#263240",r.lineWidth=3,r.strokeRect(0,0,256,256),r.strokeStyle="#3a4a2a",r.lineWidth=6,r.beginPath(),r.moveTo(128,0),r.lineTo(128,60),r.moveTo(128,196),r.lineTo(128,256),r.stroke();let a=new ti(i);a.wrapS=a.wrapT=cn,a.repeat.set(24,24);let o=new Ae(new gn(360,360).rotateX(-Math.PI/2),new pt({map:a,color:9279395,roughness:.5,metalness:.3,envMapIntensity:.35,transparent:!0,opacity:.74}));o.receiveShadow=!0,t.add(o);let l=document.createElement("canvas");l.width=l.height=128;let c=l.getContext("2d"),h=c.createRadialGradient(64,64,0,64,64,64);h.addColorStop(0,"rgba(120,170,220,0.30)"),h.addColorStop(1,"rgba(120,170,220,0)"),c.fillStyle=h,c.fillRect(0,0,128,128);let u=new Ae(new gn(60,60).rotateX(-Math.PI/2),new Mt({map:new ti(l),transparent:!0,depthWrite:!1,blending:Kn}));u.position.y=.05,t.add(u);let d=document.createElement("canvas");d.width=d.height=128;let f=d.getContext("2d"),p=f.createRadialGradient(64,64,0,64,64,64);p.addColorStop(0,"rgba(0,0,0,0.6)"),p.addColorStop(.6,"rgba(0,0,0,0.3)"),p.addColorStop(1,"rgba(0,0,0,0)"),f.fillStyle=p,f.fillRect(0,0,128,128),this.shadow=new Ae(new gn(1,1).rotateX(-Math.PI/2),new Mt({map:new ti(d),transparent:!0,depthWrite:!1})),this.shadow.position.y=.08;let x=new vr({color:1317925,flatShading:!0}),g=new Ae(new Zt(260,60,2),x);g.position.set(0,30,-70),t.add(g);for(let b=-5;b<=5;b++){let y=new Ae(new Zt(2.5,60,4),x);y.position.set(b*24,30,-68),t.add(y);let I=new Ae(new Zt(10,.8,1),new Mt({color:12575743}));I.position.set(b*24+12,36,-68.5),t.add(I)}t.add(new _r(13624575,1712684,.75));let m=new Ii(16777215,1.7);m.position.set(10,22,12),t.add(m),m.castShadow=!0,m.shadow.mapSize.setScalar(1024),m.shadow.bias=-4e-4,m.shadow.normalBias=.04,m.shadow.radius=4,Object.assign(m.shadow.camera,{left:-17,right:17,top:17,bottom:-17,near:1,far:70});let _=new Ii(16756848,.9);_.position.set(-14,6,-10),t.add(_),this.pivot=new Ut,t.add(this.pivot),this.pivot.add(this.shadow),this.rot=-.7,this.drag=!1,this.shift=0,this.shiftT=0,this.key="",this.W=1,this.H=1}refresh(){this.cur&&this.setJet(...this.cur)}setJet(e,t){t={...t,hi:!0},this.cur=[e,t];let n=e.id+JSON.stringify(t);if(n!==this.key){this.key=n,this.mirror&&(this.pivot.remove(this.mirror),this.mirror=null),this.mesh&&(this.pivot.remove(this.mesh),this.mesh.userData.real||this.mesh.traverse(i=>i.geometry&&i.geometry.dispose())),this.mesh=Ps(e,t),this.mesh.position.y=2.6+e.shape.R,this.shadow.scale.set(e.shape.wing.span*2.6,1,e.shape.L*1.25);for(let i of this.mesh.userData.flames)i.scale.set(.6,.6,.7);this.pivot.add(this.mesh),Te.q>=1&&(this.mirror=this.mesh.clone(!0),this.mirror.scale.y=-1,this.mirror.position.y=-this.mesh.position.y,this.mirror.traverse(i=>{i.castShadow=i.receiveShadow=!1}),this.pivot.add(this.mirror)),this.L=e.shape.L}}update(e){this.drag||(this.rot+=e*.22),this.pivot.rotation.y=this.rot,this.shift+=(this.shiftT-this.shift)*Math.min(1,e*5);let t=(this.L||15)*1.55+9;this.camera.position.set(0,t*.26,t),this.camera.lookAt(0,2.8,0),this.camera.setViewOffset(this.W,this.H,-this.shift*this.W,-this.H*.03,this.W,this.H)}resize(e,t){this.W=e,this.H=t,this.camera.aspect=e/t,this.camera.fov=e/t<1.5?46:38,this.camera.updateProjectionMatrix()}},Uu=class{constructor(){le.load(),this.canvas=document.getElementById("gl"),this.renderer=new yo({canvas:this.canvas,antialias:!0,powerPreference:"ontouchstart"in window?"default":"high-performance"}),this.renderer.toneMapping=mh,this.renderer.shadowMap.type=ph,this.post=null,this.resScale=1,this.slow=0,this.quick=0,cu(le.s.settings),this.hud=new hl(document.getElementById("hud")),this.input=new dl,this.input.bind(this.canvas,document.body),this.hangar=new Nu(this.renderer),this.ui=new xl(this),this.state="menu",this.game=null,this.lastMission=null,this.touchEl=document.getElementById("touch"),this.pauseBtn=document.getElementById("pauseBtn");let e=0;this.canvas.addEventListener("pointerdown",n=>{this.state==="menu"&&(this.hangar.drag=!0,e=n.clientX)}),window.addEventListener("pointermove",n=>{this.hangar.drag&&(this.hangar.rot+=(n.clientX-e)*.01,e=n.clientX)}),window.addEventListener("pointerup",()=>{this.hangar.drag=!1}),window.addEventListener("pointerdown",()=>Ee.unlock(),{passive:!0}),window.addEventListener("keydown",()=>Ee.unlock()),window.addEventListener("resize",()=>this.resize()),document.addEventListener("visibilitychange",()=>{document.hidden&&this.state==="play"&&this.pause()}),window.onAndroidBack=()=>this.state==="play"?(this.pause(),"handled"):this.state==="pause"?(this.resume(),"handled"):this.state==="result"?(this.ui.on_quit(),"handled"):this.ui.back()?"handled":"exit",this.applySettings(),this.resize(),this.ui.go("main"),this.last=performance.now(),this.fpsT=0,this.frames=0,this.fps=60;let t=n=>{requestAnimationFrame(t),this.frame(n)};requestAnimationFrame(t)}applySettings(){let e=le.s.settings;Ee.setEnabled(e.sound);let t=this.input.isTouch?e.quality>=2?1.4:e.quality>=1?1.2:1:e.quality>=1?2:1.25;this.baseRatio=Math.min(window.devicePixelRatio||1,t),this.resScale=1,this.renderer.setPixelRatio(this.baseRatio),cu(e),this.renderer.shadowMap.enabled=!!Te.shadow,this.frameGap=1e3/(e.fps||30)-2,Te.post&&!this.post?this.post=new _l(this.renderer):!Te.post&&this.post&&(this.post.free(),this.post=null),this.hangar.key="",this.hangar.refresh(),this.resize(),this.updateControlsVisibility()}updateControlsVisibility(){document.body.classList.toggle("easy",(le.s.settings.speed||"boost")==="boost");let e=le.s.settings,t=this.state==="play",n=e.touch==="on"||e.touch==="auto"&&this.input.isTouch;this.touchOn=n,this.touchEl.style.display=t&&n?"block":"none",this.pauseBtn.style.display=t?"block":"none",this.input.active=t}resize(){let e=window.innerWidth,t=window.innerHeight;this.renderer.setSize(e,t,!1),this.post&&this.post.setSize(e*this.renderer.getPixelRatio(),t*this.renderer.getPixelRatio()),this.hud.resize(e,t),this.hangar.resize(e,t),this.game&&this.game.resize(e,t)}showJet(e,t){let n=jt[e]||Wn[0],i=le.jetState(e);this.hangar.setJet(n,{paint:i.paint,emblem:i.emblem}),this.hangar.shiftT=t}startMission(e){e&&(this.leaveBattle(),this.lastMission=e,this.ui.hide(),this.input.reset(),le.s.stats.sorties++,le.store(),this.game=new cl(e,le,t=>this.finish(t),this.renderer),this.game.resize(window.innerWidth,window.innerHeight),this.state="play",this.updateControlsVisibility())}leaveBattle(){this.game&&(this.game.dispose(),this.game=null),this.state="menu",this.hud.clear(),this.updateControlsVisibility()}pause(){this.state!=="play"||this.game.ended||(this.state="pause",Ee.engineSet(0,!1,0),this.updateControlsVisibility(),this.ui.showPause())}resume(){this.state==="pause"&&(this.state="play",this.ui.hide(),this.input.reset(),this.input.throttle=this.game.player.throttle,this.updateControlsVisibility())}finish(e){let t=this.game.mission,n=t.tier||1,i=t.mult||1,r=(e.kills*350+e.ground*180)*n,a=e.kills*60+e.ground*30,o=0,l=0;if(t.free)o=r*.2,l=a*.2,e.win=!0;else if(t.survival){let h=Math.max(0,e.wave-1);o=h*1400*i*(.7+.3*n)+r,l=h*140*i+a,e.win=h>0,h>le.s.stats.bestWave&&(le.s.stats.bestWave=h)}else if(e.win){let h=t.campaign&&le.stars(t.id)?.5:1;o=t.reward.credits*h+r,l=t.reward.xp*h+a,t.campaign&&le.setStars(t.id,e.stars),t.special&&(le.s.special[t.special]=(le.s.special[t.special]||0)+1),le.s.stats.wins++}else o=r*.4,l=a*.4;le.s.stats.kills+=e.kills,le.s.stats.ground+=e.ground,o=Math.round(o),l=Math.round(l);let c=le.earn(o,l);Object.assign(e,{mission:t,credits:o,xp:l},c),this.state="result",this.updateControlsVisibility(),Ee.engineStop(),e.win?Ee.win():Ee.lose(),this.ui.showResult(e)}draw(e,t,n,i){n&&n.world.renderReflection(this.renderer,e,t),this.post?this.post.render(e,t,n,i):(this.renderer.toneMappingExposure=o0(n&&n.world.todId),this.renderer.render(e,t))}adapt(e){if(this.lockRes)return;let t=this.frameGap+2;this.slow=e>t*1.45?this.slow+1:Math.max(0,this.slow-.5),this.quick=e<t*1.15?this.quick+1:0;let n=this.resScale;this.slow>24?n=Math.max(.6,n-.13):this.quick>420&&n<1&&(n=Math.min(1,n+.13)),n!==this.resScale&&(this.resScale=n,this.slow=this.quick=0,this.renderer.setPixelRatio(this.baseRatio*n),this.resize())}frame(e){if(e-this.last<this.frameGap)return;this.state==="play"&&this.adapt(e-this.last);let t=Math.min(.06,(e-this.last)/1e3)||.016;if(this.last=e,this.frames++,this.fpsT+=t,this.fpsT>=1&&(this.fps=this.frames/this.fpsT,this.frames=0,this.fpsT=0),this.state==="menu"){this.hangar.update(t),this.draw(this.hangar.scene,this.hangar.camera,null,t);return}let n=this.game;if(this.state==="play"){let i=this.input.read(t,le.s.settings);i.pause?this.pause():n.update(t,i)}this.draw(n.scene,n.camera,n,this.state==="play"?t:0),this.state==="result"?this.hud.clear():this.hud.draw(n,this.state==="play"?t:0,this.touchOn)}};window.addEventListener("DOMContentLoaded",async()=>{try{await i0(s=>jt[s]?jt[s].shape.L:0)}catch{}try{window.app=new Uu,window.__dbg={gfx:Te,JET_BY_ID:jt,buildBig:el,AIPilot:Ls,CAMPAIGN:Yn,buildMode:pl,buildSpecial:ml,save:le,canyonCenter:Lt}}catch(s){throw document.body.insertAdjacentHTML("beforeend",`<div style="position:fixed;inset:0;display:flex;align-items:center;justify-content:center;color:#fff;font:16px sans-serif;padding:24px;text-align:center;background:#0a1017">This device could not start the 3D renderer (WebGL).<br>${String(s&&s.message||s)}</div>`),s}});})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
