(()=>{var vc="160";var yu=0,Wc=1,vu=2;var bh=1,Mu=2,Dn=3,ni=0,Ge=1,De=2;var jn=0,Qi=1,_n=2,Xc=3,qc=4,Su=5,_i=100,bu=101,wu=102,Yc=103,Zc=104,Eu=200,Tu=201,Au=202,Ru=203,Aa=204,Ra=205,Cu=206,Pu=207,Lu=208,Iu=209,Du=210,Uu=211,Nu=212,Fu=213,Ou=214,Bu=0,zu=1,ku=2,Cr=3,Hu=4,Vu=5,Gu=6,Wu=7,wh=0,Xu=1,qu=2,Qn=0,Yu=1,Zu=2,$u=3,Mc=4,Ju=5,Ku=6;var Eh=300,ns=301,is=302,Ca=303,Pa=304,uo=306,Is=1e3,hn=1001,La=1002,He=1003,$c=1004;var Go=1005;var Qe=1006,ju=1007;var Ds=1008;var ti=1009,Qu=1010,td=1011,Sc=1012,Th=1013,Jn=1014,Kn=1015,Us=1016,Ah=1017,Rh=1018,vi=1020,ed=1021,un=1023,nd=1024,id=1025,Mi=1026,ss=1027,sd=1028,Ch=1029,rd=1030,Ph=1031,Lh=1033,Wo=33776,Xo=33777,qo=33778,Yo=33779,Jc=35840,Kc=35841,jc=35842,Qc=35843,Ih=36196,tl=37492,el=37496,nl=37808,il=37809,sl=37810,rl=37811,ol=37812,al=37813,cl=37814,ll=37815,hl=37816,ul=37817,dl=37818,fl=37819,pl=37820,ml=37821,Zo=36492,gl=36494,_l=36495,od=36283,xl=36284,yl=36285,vl=36286;var Pr=2300,Lr=2301,$o=2302,Ml=2400,Sl=2401,bl=2402;var Dh=3e3,Si=3001,ad=3200,cd=3201,Uh=0,ld=1,tn="",ue="srgb",On="srgb-linear",bc="display-p3",fo="display-p3-linear",Ir="linear",ae="srgb",Dr="rec709",Ur="p3";var Pi=7680;var wl=519,hd=512,ud=513,dd=514,Nh=515,fd=516,pd=517,md=518,gd=519,Ia=35044;var El="300 es",Da=1035,Fn=2e3,Nr=2001,ii=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let i=this._listeners[t];if(i!==void 0){let s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let s=0,o=i.length;s<o;s++)i[s].call(this,t);t.target=null}}},Le=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Jo=Math.PI/180,Fr=180/Math.PI;function ei(){let r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Le[r&255]+Le[r>>8&255]+Le[r>>16&255]+Le[r>>24&255]+"-"+Le[t&255]+Le[t>>8&255]+"-"+Le[t>>16&15|64]+Le[t>>24&255]+"-"+Le[e&63|128]+Le[e>>8&255]+"-"+Le[e>>16&255]+Le[e>>24&255]+Le[n&255]+Le[n>>8&255]+Le[n>>16&255]+Le[n>>24&255]).toLowerCase()}function Ae(r,t,e){return Math.max(t,Math.min(e,r))}function _d(r,t){return(r%t+t)%t}function Ko(r,t,e){return(1-e)*r+e*t}function Tl(r){return(r&r-1)===0&&r!==0}function Ua(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function Nn(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function ee(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}var at=class r{constructor(t=0,e=0){r.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ae(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*n-o*i+t.x,this.y=s*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Lt=class r{constructor(t,e,n,i,s,o,a,c,l){r.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,a,c,l)}set(t,e,n,i,s,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=s,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],_=i[0],m=i[3],p=i[6],x=i[1],y=i[4],T=i[7],C=i[2],A=i[5],R=i[8];return s[0]=o*_+a*x+c*C,s[3]=o*m+a*y+c*A,s[6]=o*p+a*T+c*R,s[1]=l*_+h*x+u*C,s[4]=l*m+h*y+u*A,s[7]=l*p+h*T+u*R,s[2]=d*_+f*x+g*C,s[5]=d*m+f*y+g*A,s[8]=d*p+f*T+g*R,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*s*h+n*a*c+i*s*l-i*o*c}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,d=a*c-h*s,f=l*s-o*c,g=e*u+n*d+i*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return t[0]=u*_,t[1]=(i*l-h*n)*_,t[2]=(a*n-i*o)*_,t[3]=d*_,t[4]=(h*e-i*c)*_,t[5]=(i*s-a*e)*_,t[6]=f*_,t[7]=(n*c-l*e)*_,t[8]=(o*e-n*s)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,o,a){let c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-i*l,i*c,-i*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(jo.makeScale(t,e)),this}rotate(t){return this.premultiply(jo.makeRotation(-t)),this}translate(t,e){return this.premultiply(jo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},jo=new Lt;function Fh(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}function Or(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function xd(){let r=Or("canvas");return r.style.display="block",r}var Al={};function Rs(r){r in Al||(Al[r]=!0,console.warn(r))}var Rl=new Lt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Cl=new Lt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),js={[On]:{transfer:Ir,primaries:Dr,toReference:r=>r,fromReference:r=>r},[ue]:{transfer:ae,primaries:Dr,toReference:r=>r.convertSRGBToLinear(),fromReference:r=>r.convertLinearToSRGB()},[fo]:{transfer:Ir,primaries:Ur,toReference:r=>r.applyMatrix3(Cl),fromReference:r=>r.applyMatrix3(Rl)},[bc]:{transfer:ae,primaries:Ur,toReference:r=>r.convertSRGBToLinear().applyMatrix3(Cl),fromReference:r=>r.applyMatrix3(Rl).convertLinearToSRGB()}},yd=new Set([On,fo]),te={enabled:!0,_workingColorSpace:On,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(r){if(!yd.has(r))throw new Error(`Unsupported working color space, "${r}".`);this._workingColorSpace=r},convert:function(r,t,e){if(this.enabled===!1||t===e||!t||!e)return r;let n=js[t].toReference,i=js[e].fromReference;return i(n(r))},fromWorkingColorSpace:function(r,t){return this.convert(r,this._workingColorSpace,t)},toWorkingColorSpace:function(r,t){return this.convert(r,t,this._workingColorSpace)},getPrimaries:function(r){return js[r].primaries},getTransfer:function(r){return r===tn?Ir:js[r].transfer}};function ts(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function Qo(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var Li,Br=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Li===void 0&&(Li=Or("canvas")),Li.width=t.width,Li.height=t.height;let n=Li.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Li}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Or("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let o=0;o<s.length;o++)s[o]=ts(s[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ts(e[n]/255)*255):e[n]=ts(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},vd=0,zr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:vd++}),this.uuid=ei(),this.data=t,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?s.push(ta(i[o].image)):s.push(ta(i[o]))}else s=ta(i);n.url=s}return e||(t.images[this.uuid]=n),n}};function ta(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Br.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Md=0,en=class r extends ii{constructor(t=r.DEFAULT_IMAGE,e=r.DEFAULT_MAPPING,n=hn,i=hn,s=Qe,o=Ds,a=un,c=ti,l=r.DEFAULT_ANISOTROPY,h=tn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Md++}),this.uuid=ei(),this.name="",this.source=new zr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new at(0,0),this.repeat=new at(1,1),this.center=new at(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Lt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(Rs("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===Si?ue:tn),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Eh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Is:t.x=t.x-Math.floor(t.x);break;case hn:t.x=t.x<0?0:1;break;case La:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Is:t.y=t.y-Math.floor(t.y);break;case hn:t.y=t.y<0?0:1;break;case La:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return Rs("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===ue?Si:Dh}set encoding(t){Rs("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=t===Si?ue:tn}};en.DEFAULT_IMAGE=null;en.DEFAULT_MAPPING=Eh;en.DEFAULT_ANISOTROPY=1;var oe=class r{constructor(t=0,e=0,n=0,i=1){r.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*s,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*s,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*s,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*s,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,s,c=t.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],g=c[9],_=c[2],m=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(l+1)/2,T=(f+1)/2,C=(p+1)/2,A=(h+d)/4,R=(u+_)/4,D=(g+m)/4;return y>T&&y>C?y<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(y),i=A/n,s=R/n):T>C?T<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(T),n=A/i,s=D/i):C<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(C),n=R/s,i=D/s),this.set(n,i,s,e),this}let x=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(x)<.001&&(x=1),this.x=(m-g)/x,this.y=(u-_)/x,this.z=(d-h)/x,this.w=Math.acos((l+f+p-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Na=class extends ii{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new oe(0,0,t,e),this.scissorTest=!1,this.viewport=new oe(0,0,t,e);let i={width:t,height:e,depth:1};n.encoding!==void 0&&(Rs("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===Si?ue:tn),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Qe,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new en(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(t,e,n=1){(this.width!==t||this.height!==e||this.depth!==n)&&(this.width=t,this.height=e,this.depth=n,this.texture.image.width=t,this.texture.image.height=e,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.texture=t.texture.clone(),this.texture.isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new zr(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Bn=class extends Na{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},kr=class extends en{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=He,this.minFilter=He,this.wrapR=hn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Fa=class extends en{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=He,this.minFilter=He,this.wrapR=hn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var xn=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,o,a){let c=n[i+0],l=n[i+1],h=n[i+2],u=n[i+3],d=s[o+0],f=s[o+1],g=s[o+2],_=s[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=_;return}if(u!==_||c!==d||l!==f||h!==g){let m=1-a,p=c*d+l*f+h*g+u*_,x=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){let C=Math.sqrt(y),A=Math.atan2(C,p*x);m=Math.sin(m*A)/C,a=Math.sin(a*A)/C}let T=a*x;if(c=c*m+d*T,l=l*m+f*T,h=h*m+g*T,u=u*m+_*T,m===1-a){let C=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=C,l*=C,h*=C,u*=C}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,s,o){let a=n[i],c=n[i+1],l=n[i+2],h=n[i+3],u=s[o],d=s[o+1],f=s[o+2],g=s[o+3];return t[e]=a*g+h*u+c*f-l*d,t[e+1]=c*g+h*d+l*u-a*f,t[e+2]=l*g+h*f+a*d-c*u,t[e+3]=h*g-a*u-c*d-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,s=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(i/2),u=a(s/2),d=c(n/2),f=c(i/2),g=c(s/2);switch(o){case"XYZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"YZX":this._x=d*h*u+l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u-d*f*g;break;case"XZY":this._x=d*h*u-l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],s=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(s-l)*f,this._z=(o-i)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-c)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(s+l)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(s-l)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-i)/f,this._x=(s+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ae(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,s=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+i*l-s*c,this._y=i*h+o*c+s*a-n*l,this._z=s*h+o*l+n*c-i*a,this._w=o*h-n*a-i*c-s*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,i=this._y,s=this._z,o=this._w,a=o*t._w+n*t._x+i*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=s,this;let c=1-a*a;if(c<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*i+e*this._y,this._z=f*s+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,d=Math.sin(e*h)/l;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=s*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=Math.random(),e=Math.sqrt(1-t),n=Math.sqrt(t),i=2*Math.PI*Math.random(),s=2*Math.PI*Math.random();return this.set(e*Math.cos(i),n*Math.sin(s),n*Math.cos(s),e*Math.sin(i))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},S=class r{constructor(t=0,e=0,n=0){r.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Pl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Pl.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=t.elements,o=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*o,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*o,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,s=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*i-a*n),h=2*(a*e-s*i),u=2*(s*n-o*e);return this.x=e+c*l+o*u-a*h,this.y=n+c*h+a*l-s*u,this.z=i+c*u+s*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,s=t.z,o=e.x,a=e.y,c=e.z;return this.x=i*c-s*a,this.y=s*o-n*c,this.z=n*a-i*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ea.copy(this).projectOnVector(t),this.sub(ea)}reflect(t){return this.sub(ea.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ae(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=(Math.random()-.5)*2,e=Math.random()*Math.PI*2,n=Math.sqrt(1-t**2);return this.x=n*Math.cos(e),this.y=n*Math.sin(e),this.z=t,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ea=new S,Pl=new xn,zn=class{constructor(t=new S(1/0,1/0,1/0),e=new S(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(an.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(an.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=an.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,an):an.fromBufferAttribute(s,o),an.applyMatrix4(t.matrixWorld),this.expandByPoint(an);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Qs.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Qs.copy(n.boundingBox)),Qs.applyMatrix4(t.matrixWorld),this.union(Qs)}let i=t.children;for(let s=0,o=i.length;s<o;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,an),an.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(xs),tr.subVectors(this.max,xs),Ii.subVectors(t.a,xs),Di.subVectors(t.b,xs),Ui.subVectors(t.c,xs),Xn.subVectors(Di,Ii),qn.subVectors(Ui,Di),di.subVectors(Ii,Ui);let e=[0,-Xn.z,Xn.y,0,-qn.z,qn.y,0,-di.z,di.y,Xn.z,0,-Xn.x,qn.z,0,-qn.x,di.z,0,-di.x,-Xn.y,Xn.x,0,-qn.y,qn.x,0,-di.y,di.x,0];return!na(e,Ii,Di,Ui,tr)||(e=[1,0,0,0,1,0,0,0,1],!na(e,Ii,Di,Ui,tr))?!1:(er.crossVectors(Xn,qn),e=[er.x,er.y,er.z],na(e,Ii,Di,Ui,tr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,an).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(an).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Rn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Rn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Rn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Rn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Rn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Rn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Rn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Rn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Rn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Rn=[new S,new S,new S,new S,new S,new S,new S,new S],an=new S,Qs=new zn,Ii=new S,Di=new S,Ui=new S,Xn=new S,qn=new S,di=new S,xs=new S,tr=new S,er=new S,fi=new S;function na(r,t,e,n,i){for(let s=0,o=r.length-3;s<=o;s+=3){fi.fromArray(r,s);let a=i.x*Math.abs(fi.x)+i.y*Math.abs(fi.y)+i.z*Math.abs(fi.z),c=t.dot(fi),l=e.dot(fi),h=n.dot(fi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Sd=new zn,ys=new S,ia=new S,kn=class{constructor(t=new S,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Sd.setFromPoints(t).getCenter(n);let i=0;for(let s=0,o=t.length;s<o;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ys.subVectors(t,this.center);let e=ys.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(ys,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ia.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ys.copy(t.center).add(ia)),this.expandByPoint(ys.copy(t.center).sub(ia))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Cn=new S,sa=new S,nr=new S,Yn=new S,ra=new S,ir=new S,oa=new S,Ns=class{constructor(t=new S,e=new S(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Cn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Cn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Cn.copy(this.origin).addScaledVector(this.direction,e),Cn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){sa.copy(t).add(e).multiplyScalar(.5),nr.copy(e).sub(t).normalize(),Yn.copy(this.origin).sub(sa);let s=t.distanceTo(e)*.5,o=-this.direction.dot(nr),a=Yn.dot(this.direction),c=-Yn.dot(nr),l=Yn.lengthSq(),h=Math.abs(1-o*o),u,d,f,g;if(h>0)if(u=o*c-a,d=o*a-c,g=s*h,u>=0)if(d>=-g)if(d<=g){let _=1/h;u*=_,d*=_,f=u*(u+o*d+2*a)+d*(o*u+d+2*c)+l}else d=s,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d=-s,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d<=-g?(u=Math.max(0,-(-o*s+a)),d=u>0?-s:Math.min(Math.max(-s,-c),s),f=-u*u+d*(d+2*c)+l):d<=g?(u=0,d=Math.min(Math.max(-s,-c),s),f=d*(d+2*c)+l):(u=Math.max(0,-(o*s+a)),d=u>0?s:Math.min(Math.max(-s,-c),s),f=-u*u+d*(d+2*c)+l);else d=o>0?-s:s,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(sa).addScaledVector(nr,d),f}intersectSphere(t,e){Cn.subVectors(t.center,this.origin);let n=Cn.dot(this.direction),i=Cn.dot(Cn)-n*n,s=t.radius*t.radius;if(i>s)return null;let o=Math.sqrt(s-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,s,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,i=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,i=(t.min.x-d.x)*l),h>=0?(s=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(s=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||s>i||((s>n||isNaN(n))&&(n=s),(o<i||isNaN(i))&&(i=o),u>=0?(a=(t.min.z-d.z)*u,c=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,c=(t.min.z-d.z)*u),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Cn)!==null}intersectTriangle(t,e,n,i,s){ra.subVectors(e,t),ir.subVectors(n,t),oa.crossVectors(ra,ir);let o=this.direction.dot(oa),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Yn.subVectors(this.origin,t);let c=a*this.direction.dot(ir.crossVectors(Yn,ir));if(c<0)return null;let l=a*this.direction.dot(ra.cross(Yn));if(l<0||c+l>o)return null;let h=-a*Yn.dot(oa);return h<0?null:this.at(h/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},$t=class r{constructor(t,e,n,i,s,o,a,c,l,h,u,d,f,g,_,m){r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,a,c,l,h,u,d,f,g,_,m)}set(t,e,n,i,s,o,a,c,l,h,u,d,f,g,_,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=s,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,i=1/Ni.setFromMatrixColumn(t,0).length(),s=1/Ni.setFromMatrixColumn(t,1).length(),o=1/Ni.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,s=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){let d=o*h,f=o*u,g=a*h,_=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=f+g*l,e[5]=d-_*l,e[9]=-a*c,e[2]=_-d*l,e[6]=g+f*l,e[10]=o*c}else if(t.order==="YXZ"){let d=c*h,f=c*u,g=l*h,_=l*u;e[0]=d+_*a,e[4]=g*a-f,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-g,e[6]=_+d*a,e[10]=o*c}else if(t.order==="ZXY"){let d=c*h,f=c*u,g=l*h,_=l*u;e[0]=d-_*a,e[4]=-o*u,e[8]=g+f*a,e[1]=f+g*a,e[5]=o*h,e[9]=_-d*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let d=o*h,f=o*u,g=a*h,_=a*u;e[0]=c*h,e[4]=g*l-f,e[8]=d*l+_,e[1]=c*u,e[5]=_*l+d,e[9]=f*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let d=o*c,f=o*l,g=a*c,_=a*l;e[0]=c*h,e[4]=_-d*u,e[8]=g*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=f*u+g,e[10]=d-_*u}else if(t.order==="XZY"){let d=o*c,f=o*l,g=a*c,_=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=d*u+_,e[5]=o*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=a*h,e[10]=_*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(bd,t,wd)}lookAt(t,e,n){let i=this.elements;return Xe.subVectors(t,e),Xe.lengthSq()===0&&(Xe.z=1),Xe.normalize(),Zn.crossVectors(n,Xe),Zn.lengthSq()===0&&(Math.abs(n.z)===1?Xe.x+=1e-4:Xe.z+=1e-4,Xe.normalize(),Zn.crossVectors(n,Xe)),Zn.normalize(),sr.crossVectors(Xe,Zn),i[0]=Zn.x,i[4]=sr.x,i[8]=Xe.x,i[1]=Zn.y,i[5]=sr.y,i[9]=Xe.y,i[2]=Zn.z,i[6]=sr.z,i[10]=Xe.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],_=n[6],m=n[10],p=n[14],x=n[3],y=n[7],T=n[11],C=n[15],A=i[0],R=i[4],D=i[8],M=i[12],E=i[1],z=i[5],V=i[9],et=i[13],L=i[2],U=i[6],G=i[10],Y=i[14],q=i[3],W=i[7],K=i[11],tt=i[15];return s[0]=o*A+a*E+c*L+l*q,s[4]=o*R+a*z+c*U+l*W,s[8]=o*D+a*V+c*G+l*K,s[12]=o*M+a*et+c*Y+l*tt,s[1]=h*A+u*E+d*L+f*q,s[5]=h*R+u*z+d*U+f*W,s[9]=h*D+u*V+d*G+f*K,s[13]=h*M+u*et+d*Y+f*tt,s[2]=g*A+_*E+m*L+p*q,s[6]=g*R+_*z+m*U+p*W,s[10]=g*D+_*V+m*G+p*K,s[14]=g*M+_*et+m*Y+p*tt,s[3]=x*A+y*E+T*L+C*q,s[7]=x*R+y*z+T*U+C*W,s[11]=x*D+y*V+T*G+C*K,s[15]=x*M+y*et+T*Y+C*tt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],_=t[7],m=t[11],p=t[15];return g*(+s*c*u-i*l*u-s*a*d+n*l*d+i*a*f-n*c*f)+_*(+e*c*f-e*l*d+s*o*d-i*o*f+i*l*h-s*c*h)+m*(+e*l*u-e*a*f-s*o*u+n*o*f+s*a*h-n*l*h)+p*(-i*a*h-e*c*u+e*a*d+i*o*u-n*o*d+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],_=t[13],m=t[14],p=t[15],x=u*m*l-_*d*l+_*c*f-a*m*f-u*c*p+a*d*p,y=g*d*l-h*m*l-g*c*f+o*m*f+h*c*p-o*d*p,T=h*_*l-g*u*l+g*a*f-o*_*f-h*a*p+o*u*p,C=g*u*c-h*_*c-g*a*d+o*_*d+h*a*m-o*u*m,A=e*x+n*y+i*T+s*C;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/A;return t[0]=x*R,t[1]=(_*d*s-u*m*s-_*i*f+n*m*f+u*i*p-n*d*p)*R,t[2]=(a*m*s-_*c*s+_*i*l-n*m*l-a*i*p+n*c*p)*R,t[3]=(u*c*s-a*d*s-u*i*l+n*d*l+a*i*f-n*c*f)*R,t[4]=y*R,t[5]=(h*m*s-g*d*s+g*i*f-e*m*f-h*i*p+e*d*p)*R,t[6]=(g*c*s-o*m*s-g*i*l+e*m*l+o*i*p-e*c*p)*R,t[7]=(o*d*s-h*c*s+h*i*l-e*d*l-o*i*f+e*c*f)*R,t[8]=T*R,t[9]=(g*u*s-h*_*s-g*n*f+e*_*f+h*n*p-e*u*p)*R,t[10]=(o*_*s-g*a*s+g*n*l-e*_*l-o*n*p+e*a*p)*R,t[11]=(h*a*s-o*u*s-h*n*l+e*u*l+o*n*f-e*a*f)*R,t[12]=C*R,t[13]=(h*_*i-g*u*i+g*n*d-e*_*d-h*n*m+e*u*m)*R,t[14]=(g*a*i-o*_*i-g*n*c+e*_*c+o*n*m-e*a*m)*R,t[15]=(o*u*i-h*a*i+h*n*c-e*u*c-o*n*d+e*a*d)*R,this}scale(t){let e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),s=1-n,o=t.x,a=t.y,c=t.z,l=s*o,h=s*a;return this.set(l*o+n,l*a-i*c,l*c+i*a,0,l*a+i*c,h*a+n,h*c-i*o,0,l*c-i*a,h*c+i*o,s*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,o){return this.set(1,n,s,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,s=e._x,o=e._y,a=e._z,c=e._w,l=s+s,h=o+o,u=a+a,d=s*l,f=s*h,g=s*u,_=o*h,m=o*u,p=a*u,x=c*l,y=c*h,T=c*u,C=n.x,A=n.y,R=n.z;return i[0]=(1-(_+p))*C,i[1]=(f+T)*C,i[2]=(g-y)*C,i[3]=0,i[4]=(f-T)*A,i[5]=(1-(d+p))*A,i[6]=(m+x)*A,i[7]=0,i[8]=(g+y)*R,i[9]=(m-x)*R,i[10]=(1-(d+_))*R,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements,s=Ni.set(i[0],i[1],i[2]).length(),o=Ni.set(i[4],i[5],i[6]).length(),a=Ni.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),t.x=i[12],t.y=i[13],t.z=i[14],cn.copy(this);let l=1/s,h=1/o,u=1/a;return cn.elements[0]*=l,cn.elements[1]*=l,cn.elements[2]*=l,cn.elements[4]*=h,cn.elements[5]*=h,cn.elements[6]*=h,cn.elements[8]*=u,cn.elements[9]*=u,cn.elements[10]*=u,e.setFromRotationMatrix(cn),n.x=s,n.y=o,n.z=a,this}makePerspective(t,e,n,i,s,o,a=Fn){let c=this.elements,l=2*s/(e-t),h=2*s/(n-i),u=(e+t)/(e-t),d=(n+i)/(n-i),f,g;if(a===Fn)f=-(o+s)/(o-s),g=-2*o*s/(o-s);else if(a===Nr)f=-o/(o-s),g=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,s,o,a=Fn){let c=this.elements,l=1/(e-t),h=1/(n-i),u=1/(o-s),d=(e+t)*l,f=(n+i)*h,g,_;if(a===Fn)g=(o+s)*u,_=-2*u;else if(a===Nr)g=s*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=_,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ni=new S,cn=new $t,bd=new S(0,0,0),wd=new S(1,1,1),Zn=new S,sr=new S,Xe=new S,Ll=new $t,Il=new xn,Hr=class r{constructor(t=0,e=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,s=i[0],o=i[4],a=i[8],c=i[1],l=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(Ae(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ae(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ae(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-Ae(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Ae(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Ae(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Ll.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ll,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Il.setFromEuler(this),this.setFromQuaternion(Il,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Hr.DEFAULT_ORDER="XYZ";var Vr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Ed=0,Dl=new S,Fi=new xn,Pn=new $t,rr=new S,vs=new S,Td=new S,Ad=new xn,Ul=new S(1,0,0),Nl=new S(0,1,0),Fl=new S(0,0,1),Rd={type:"added"},Cd={type:"removed"},de=class r extends ii{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ed++}),this.uuid=ei(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let t=new S,e=new Hr,n=new xn,i=new S(1,1,1);function s(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new $t},normalMatrix:{value:new Lt}}),this.matrix=new $t,this.matrixWorld=new $t,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Vr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Fi.setFromAxisAngle(t,e),this.quaternion.multiply(Fi),this}rotateOnWorldAxis(t,e){return Fi.setFromAxisAngle(t,e),this.quaternion.premultiply(Fi),this}rotateX(t){return this.rotateOnAxis(Ul,t)}rotateY(t){return this.rotateOnAxis(Nl,t)}rotateZ(t){return this.rotateOnAxis(Fl,t)}translateOnAxis(t,e){return Dl.copy(t).applyQuaternion(this.quaternion),this.position.add(Dl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ul,t)}translateY(t){return this.translateOnAxis(Nl,t)}translateZ(t){return this.translateOnAxis(Fl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Pn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?rr.copy(t):rr.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),vs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Pn.lookAt(vs,rr,this.up):Pn.lookAt(rr,vs,this.up),this.quaternion.setFromRotationMatrix(Pn),i&&(Pn.extractRotation(i.matrixWorld),Fi.setFromRotationMatrix(Pn),this.quaternion.premultiply(Fi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(Rd)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Cd)),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Pn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Pn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Pn),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vs,t,Td),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vs,Ad,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++){let s=e[n];(s.matrixWorldAutoUpdate===!0||t===!0)&&s.updateMatrixWorld(t)}}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){let i=this.children;for(let s=0,o=i.length;s<o;s++){let a=i[s];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxGeometryCount=this._maxGeometryCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];s(t.shapes,u)}else s(t.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(t.materials,this.material[c]));i.material=a}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];i.animations.push(s(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}};de.DEFAULT_UP=new S(0,1,0);de.DEFAULT_MATRIX_AUTO_UPDATE=!0;de.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ln=new S,Ln=new S,aa=new S,In=new S,Oi=new S,Bi=new S,Ol=new S,ca=new S,la=new S,ha=new S,or=!1,yi=class r{constructor(t=new S,e=new S,n=new S){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),ln.subVectors(t,e),i.cross(ln);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(t,e,n,i,s){ln.subVectors(i,e),Ln.subVectors(n,e),aa.subVectors(t,e);let o=ln.dot(ln),a=ln.dot(Ln),c=ln.dot(aa),l=Ln.dot(Ln),h=Ln.dot(aa),u=o*l-a*a;if(u===0)return s.set(0,0,0),null;let d=1/u,f=(l*c-a*h)*d,g=(o*h-a*c)*d;return s.set(1-f-g,g,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,In)===null?!1:In.x>=0&&In.y>=0&&In.x+In.y<=1}static getUV(t,e,n,i,s,o,a,c){return or===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),or=!0),this.getInterpolation(t,e,n,i,s,o,a,c)}static getInterpolation(t,e,n,i,s,o,a,c){return this.getBarycoord(t,e,n,i,In)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,In.x),c.addScaledVector(o,In.y),c.addScaledVector(a,In.z),c)}static isFrontFacing(t,e,n,i){return ln.subVectors(n,e),Ln.subVectors(t,e),ln.cross(Ln).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ln.subVectors(this.c,this.b),Ln.subVectors(this.a,this.b),ln.cross(Ln).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return r.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return r.getBarycoord(t,this.a,this.b,this.c,e)}getUV(t,e,n,i,s){return or===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),or=!0),r.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}getInterpolation(t,e,n,i,s){return r.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return r.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return r.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,s=this.c,o,a;Oi.subVectors(i,n),Bi.subVectors(s,n),ca.subVectors(t,n);let c=Oi.dot(ca),l=Bi.dot(ca);if(c<=0&&l<=0)return e.copy(n);la.subVectors(t,i);let h=Oi.dot(la),u=Bi.dot(la);if(h>=0&&u<=h)return e.copy(i);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(Oi,o);ha.subVectors(t,s);let f=Oi.dot(ha),g=Bi.dot(ha);if(g>=0&&f<=g)return e.copy(s);let _=f*l-c*g;if(_<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(Bi,a);let m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return Ol.subVectors(s,i),a=(u-h)/(u-h+(f-g)),e.copy(i).addScaledVector(Ol,a);let p=1/(m+_+d);return o=_*p,a=d*p,e.copy(n).addScaledVector(Oi,o).addScaledVector(Bi,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Oh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},$n={h:0,s:0,l:0},ar={h:0,s:0,l:0};function ua(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+(t-r)*6*e:e<1/2?t:e<2/3?r+(t-r)*6*(2/3-e):r}var yt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ue){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,te.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=te.workingColorSpace){return this.r=t,this.g=e,this.b=n,te.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=te.workingColorSpace){if(t=_d(t,1),e=Ae(e,0,1),n=Ae(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+e):n+e-n*e,o=2*n-s;this.r=ua(o,s,t+1/3),this.g=ua(o,s,t),this.b=ua(o,s,t-1/3)}return te.toWorkingColorSpace(this,i),this}setStyle(t,e=ue){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=i[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ue){let n=Oh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ts(t.r),this.g=ts(t.g),this.b=ts(t.b),this}copyLinearToSRGB(t){return this.r=Qo(t.r),this.g=Qo(t.g),this.b=Qo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ue){return te.fromWorkingColorSpace(Ie.copy(this),t),Math.round(Ae(Ie.r*255,0,255))*65536+Math.round(Ae(Ie.g*255,0,255))*256+Math.round(Ae(Ie.b*255,0,255))}getHexString(t=ue){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=te.workingColorSpace){te.fromWorkingColorSpace(Ie.copy(this),e);let n=Ie.r,i=Ie.g,s=Ie.b,o=Math.max(n,i,s),a=Math.min(n,i,s),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(i-s)/u+(i<s?6:0);break;case i:c=(s-n)/u+2;break;case s:c=(n-i)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=te.workingColorSpace){return te.fromWorkingColorSpace(Ie.copy(this),e),t.r=Ie.r,t.g=Ie.g,t.b=Ie.b,t}getStyle(t=ue){te.fromWorkingColorSpace(Ie.copy(this),t);let e=Ie.r,n=Ie.g,i=Ie.b;return t!==ue?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL($n),this.setHSL($n.h+t,$n.s+e,$n.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL($n),t.getHSL(ar);let n=Ko($n.h,ar.h,e),i=Ko($n.s,ar.s,e),s=Ko($n.l,ar.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ie=new yt;yt.NAMES=Oh;var Pd=0,yn=class extends ii{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Pd++}),this.uuid=ei(),this.name="",this.type="Material",this.blending=Qi,this.side=ni,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Aa,this.blendDst=Ra,this.blendEquation=_i,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new yt(0,0,0),this.blendAlpha=0,this.depthFunc=Cr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=wl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Pi,this.stencilZFail=Pi,this.stencilZPass=Pi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Qi&&(n.blending=this.blending),this.side!==ni&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Aa&&(n.blendSrc=this.blendSrc),this.blendDst!==Ra&&(n.blendDst=this.blendDst),this.blendEquation!==_i&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Cr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==wl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Pi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Pi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Pi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){let o=[];for(let a in s){let c=s[a];delete c.metadata,o.push(c)}return o}if(e){let s=i(t.textures),o=i(t.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},nn=class extends yn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new yt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=wh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var xe=new S,cr=new at,ye=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ia,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Kn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)cr.fromBufferAttribute(this,e),cr.applyMatrix3(t),this.setXY(e,cr.x,cr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)xe.fromBufferAttribute(this,e),xe.applyMatrix3(t),this.setXYZ(e,xe.x,xe.y,xe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)xe.fromBufferAttribute(this,e),xe.applyMatrix4(t),this.setXYZ(e,xe.x,xe.y,xe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)xe.fromBufferAttribute(this,e),xe.applyNormalMatrix(t),this.setXYZ(e,xe.x,xe.y,xe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)xe.fromBufferAttribute(this,e),xe.transformDirection(t),this.setXYZ(e,xe.x,xe.y,xe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Nn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ee(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Nn(e,this.array)),e}setX(t,e){return this.normalized&&(e=ee(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Nn(e,this.array)),e}setY(t,e){return this.normalized&&(e=ee(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Nn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ee(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Nn(e,this.array)),e}setW(t,e){return this.normalized&&(e=ee(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ee(e,this.array),n=ee(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=ee(e,this.array),n=ee(n,this.array),i=ee(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t*=this.itemSize,this.normalized&&(e=ee(e,this.array),n=ee(n,this.array),i=ee(i,this.array),s=ee(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Ia&&(t.usage=this.usage),t}};var Gr=class extends ye{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Wr=class extends ye{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Xt=class extends ye{constructor(t,e,n){super(new Float32Array(t),e,n)}};var Ld=0,je=new $t,da=new de,zi=new S,qe=new zn,Ms=new zn,Te=new S,me=class r extends ii{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ld++}),this.uuid=ei(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Fh(t)?Wr:Gr)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Lt().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return je.makeRotationFromQuaternion(t),this.applyMatrix4(je),this}rotateX(t){return je.makeRotationX(t),this.applyMatrix4(je),this}rotateY(t){return je.makeRotationY(t),this.applyMatrix4(je),this}rotateZ(t){return je.makeRotationZ(t),this.applyMatrix4(je),this}translate(t,e,n){return je.makeTranslation(t,e,n),this.applyMatrix4(je),this}scale(t,e,n){return je.makeScale(t,e,n),this.applyMatrix4(je),this}lookAt(t){return da.lookAt(t),da.updateMatrix(),this.applyMatrix4(da.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(zi).negate(),this.translate(zi.x,zi.y,zi.z),this}setFromPoints(t){let e=[];for(let n=0,i=t.length;n<i;n++){let s=t[n];e.push(s.x,s.y,s.z||0)}return this.setAttribute("position",new Xt(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new zn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new S(-1/0,-1/0,-1/0),new S(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let s=e[n];qe.setFromBufferAttribute(s),this.morphTargetsRelative?(Te.addVectors(this.boundingBox.min,qe.min),this.boundingBox.expandByPoint(Te),Te.addVectors(this.boundingBox.max,qe.max),this.boundingBox.expandByPoint(Te)):(this.boundingBox.expandByPoint(qe.min),this.boundingBox.expandByPoint(qe.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new kn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new S,1/0);return}if(t){let n=this.boundingSphere.center;if(qe.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){let a=e[s];Ms.setFromBufferAttribute(a),this.morphTargetsRelative?(Te.addVectors(qe.min,Ms.min),qe.expandByPoint(Te),Te.addVectors(qe.max,Ms.max),qe.expandByPoint(Te)):(qe.expandByPoint(Ms.min),qe.expandByPoint(Ms.max))}qe.getCenter(n);let i=0;for(let s=0,o=t.count;s<o;s++)Te.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(Te));if(e)for(let s=0,o=e.length;s<o;s++){let a=e[s],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Te.fromBufferAttribute(a,l),c&&(zi.fromBufferAttribute(t,l),Te.add(zi)),i=Math.max(i,n.distanceToSquared(Te))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.array,i=e.position.array,s=e.normal.array,o=e.uv.array,a=i.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ye(new Float32Array(4*a),4));let c=this.getAttribute("tangent").array,l=[],h=[];for(let E=0;E<a;E++)l[E]=new S,h[E]=new S;let u=new S,d=new S,f=new S,g=new at,_=new at,m=new at,p=new S,x=new S;function y(E,z,V){u.fromArray(i,E*3),d.fromArray(i,z*3),f.fromArray(i,V*3),g.fromArray(o,E*2),_.fromArray(o,z*2),m.fromArray(o,V*2),d.sub(u),f.sub(u),_.sub(g),m.sub(g);let et=1/(_.x*m.y-m.x*_.y);isFinite(et)&&(p.copy(d).multiplyScalar(m.y).addScaledVector(f,-_.y).multiplyScalar(et),x.copy(f).multiplyScalar(_.x).addScaledVector(d,-m.x).multiplyScalar(et),l[E].add(p),l[z].add(p),l[V].add(p),h[E].add(x),h[z].add(x),h[V].add(x))}let T=this.groups;T.length===0&&(T=[{start:0,count:n.length}]);for(let E=0,z=T.length;E<z;++E){let V=T[E],et=V.start,L=V.count;for(let U=et,G=et+L;U<G;U+=3)y(n[U+0],n[U+1],n[U+2])}let C=new S,A=new S,R=new S,D=new S;function M(E){R.fromArray(s,E*3),D.copy(R);let z=l[E];C.copy(z),C.sub(R.multiplyScalar(R.dot(z))).normalize(),A.crossVectors(D,z);let et=A.dot(h[E])<0?-1:1;c[E*4]=C.x,c[E*4+1]=C.y,c[E*4+2]=C.z,c[E*4+3]=et}for(let E=0,z=T.length;E<z;++E){let V=T[E],et=V.start,L=V.count;for(let U=et,G=et+L;U<G;U+=3)M(n[U+0]),M(n[U+1]),M(n[U+2])}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ye(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let i=new S,s=new S,o=new S,a=new S,c=new S,l=new S,h=new S,u=new S;if(t)for(let d=0,f=t.count;d<f;d+=3){let g=t.getX(d+0),_=t.getX(d+1),m=t.getX(d+2);i.fromBufferAttribute(e,g),s.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),h.subVectors(o,s),u.subVectors(i,s),h.cross(u),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,f=e.count;d<f;d+=3)i.fromBufferAttribute(e,d+0),s.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,s),u.subVectors(i,s),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Te.fromBufferAttribute(t,e),Te.normalize(),t.setXYZ(e,Te.x,Te.y,Te.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h),f=0,g=0;for(let _=0,m=c.length;_<m;_++){a.isInterleavedBufferAttribute?f=c[_]*a.data.stride+a.offset:f=c[_]*h;for(let p=0;p<h;p++)d[g++]=l[f++]}return new ye(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new r,n=this.index.array,i=this.attributes;for(let a in i){let c=i[a],l=t(c,n);e.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let c=[],l=s[a];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=t(d,n);c.push(f)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let i={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(t.data))}h.length>0&&(i[c]=h,s=!0)}s&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let i=t.attributes;for(let l in i){let h=i[l];this.setAttribute(l,h.clone(e))}let s=t.morphAttributes;for(let l in s){let h=[],u=s[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Bl=new $t,pi=new Ns,lr=new kn,zl=new S,ki=new S,Hi=new S,Vi=new S,fa=new S,hr=new S,ur=new at,dr=new at,fr=new at,kl=new S,Hl=new S,Vl=new S,pr=new S,mr=new S,X=class extends de{constructor(t=new me,e=new nn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let a=this.morphTargetInfluences;if(s&&a){hr.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let h=a[c],u=s[c];h!==0&&(fa.fromBufferAttribute(u,t),o?hr.addScaledVector(fa,h):hr.addScaledVector(fa.sub(e),h))}e.add(hr)}return e}raycast(t,e){let n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),lr.copy(n.boundingSphere),lr.applyMatrix4(s),pi.copy(t.ray).recast(t.near),!(lr.containsPoint(pi.origin)===!1&&(pi.intersectSphere(lr,zl)===null||pi.origin.distanceToSquared(zl)>(t.far-t.near)**2))&&(Bl.copy(s).invert(),pi.copy(t.ray).applyMatrix4(Bl),!(n.boundingBox!==null&&pi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,pi)))}_computeIntersections(t,e,n){let i,s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){let m=d[g],p=o[m.materialIndex],x=Math.max(m.start,f.start),y=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let T=x,C=y;T<C;T+=3){let A=a.getX(T),R=a.getX(T+1),D=a.getX(T+2);i=gr(this,p,t,n,l,h,u,A,R,D),i&&(i.faceIndex=Math.floor(T/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let g=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){let x=a.getX(m),y=a.getX(m+1),T=a.getX(m+2);i=gr(this,o,t,n,l,h,u,x,y,T),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){let m=d[g],p=o[m.materialIndex],x=Math.max(m.start,f.start),y=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let T=x,C=y;T<C;T+=3){let A=T,R=T+1,D=T+2;i=gr(this,p,t,n,l,h,u,A,R,D),i&&(i.faceIndex=Math.floor(T/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let g=Math.max(0,f.start),_=Math.min(c.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){let x=m,y=m+1,T=m+2;i=gr(this,o,t,n,l,h,u,x,y,T),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}};function Id(r,t,e,n,i,s,o,a){let c;if(t.side===Ge?c=n.intersectTriangle(o,s,i,!0,a):c=n.intersectTriangle(i,s,o,t.side===ni,a),c===null)return null;mr.copy(a),mr.applyMatrix4(r.matrixWorld);let l=e.ray.origin.distanceTo(mr);return l<e.near||l>e.far?null:{distance:l,point:mr.clone(),object:r}}function gr(r,t,e,n,i,s,o,a,c,l){r.getVertexPosition(a,ki),r.getVertexPosition(c,Hi),r.getVertexPosition(l,Vi);let h=Id(r,t,e,n,ki,Hi,Vi,pr);if(h){i&&(ur.fromBufferAttribute(i,a),dr.fromBufferAttribute(i,c),fr.fromBufferAttribute(i,l),h.uv=yi.getInterpolation(pr,ki,Hi,Vi,ur,dr,fr,new at)),s&&(ur.fromBufferAttribute(s,a),dr.fromBufferAttribute(s,c),fr.fromBufferAttribute(s,l),h.uv1=yi.getInterpolation(pr,ki,Hi,Vi,ur,dr,fr,new at),h.uv2=h.uv1),o&&(kl.fromBufferAttribute(o,a),Hl.fromBufferAttribute(o,c),Vl.fromBufferAttribute(o,l),h.normal=yi.getInterpolation(pr,ki,Hi,Vi,kl,Hl,Vl,new S),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:c,c:l,normal:new S,materialIndex:0};yi.getNormal(ki,Hi,Vi,u.normal),h.face=u}return h}var Ye=class r extends me{constructor(t=1,e=1,n=1,i=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:o};let a=this;i=Math.floor(i),s=Math.floor(s),o=Math.floor(o);let c=[],l=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,n,e,t,o,s,0),g("z","y","x",1,-1,n,e,-t,o,s,1),g("x","z","y",1,1,t,n,e,i,o,2),g("x","z","y",1,-1,t,n,-e,i,o,3),g("x","y","z",1,-1,t,e,n,i,s,4),g("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(c),this.setAttribute("position",new Xt(l,3)),this.setAttribute("normal",new Xt(h,3)),this.setAttribute("uv",new Xt(u,2));function g(_,m,p,x,y,T,C,A,R,D,M){let E=T/R,z=C/D,V=T/2,et=C/2,L=A/2,U=R+1,G=D+1,Y=0,q=0,W=new S;for(let K=0;K<G;K++){let tt=K*z-et;for(let ht=0;ht<U;ht++){let H=ht*E-V;W[_]=H*x,W[m]=tt*y,W[p]=L,l.push(W.x,W.y,W.z),W[_]=0,W[m]=0,W[p]=A>0?1:-1,h.push(W.x,W.y,W.z),u.push(ht/R),u.push(1-K/D),Y+=1}}for(let K=0;K<D;K++)for(let tt=0;tt<R;tt++){let ht=d+tt+U*K,H=d+tt+U*(K+1),Z=d+(tt+1)+U*(K+1),ct=d+(tt+1)+U*K;c.push(ht,H,ct),c.push(H,Z,ct),q+=6}a.addGroup(f,q,M),f+=q,d+=Y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function rs(r){let t={};for(let e in r){t[e]={};for(let n in r[e]){let i=r[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function ke(r){let t={};for(let e=0;e<r.length;e++){let n=rs(r[e]);for(let i in n)t[i]=n[i]}return t}function Dd(r){let t=[];for(let e=0;e<r.length;e++)t.push(r[e].clone());return t}function Bh(r){return r.getRenderTarget()===null?r.outputColorSpace:te.workingColorSpace}var Ud={clone:rs,merge:ke},Nd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Fd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,sn=class extends yn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Nd,this.fragmentShader=Fd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=rs(t.uniforms),this.uniformsGroups=Dd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Xr=class extends de{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new $t,this.projectionMatrix=new $t,this.projectionMatrixInverse=new $t,this.coordinateSystem=Fn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Re=class extends Xr{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Fr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Jo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Fr*2*Math.atan(Math.tan(Jo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(t,e,n,i,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Jo*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*i/c,e-=o.offsetY*n/l,i*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Gi=-90,Wi=1,Oa=class extends de{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Re(Gi,Wi,t,e);i.layers=this.layers,this.add(i);let s=new Re(Gi,Wi,t,e);s.layers=this.layers,this.add(s);let o=new Re(Gi,Wi,t,e);o.layers=this.layers,this.add(o);let a=new Re(Gi,Wi,t,e);a.layers=this.layers,this.add(a);let c=new Re(Gi,Wi,t,e);c.layers=this.layers,this.add(c);let l=new Re(Gi,Wi,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,s,o,a,c]=e;for(let l of e)this.remove(l);if(t===Fn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Nr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,c,l,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,s),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,c),t.setRenderTarget(n,4,i),t.render(e,l),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},qr=class extends en{constructor(t,e,n,i,s,o,a,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:ns,super(t,e,n,i,s,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ba=class extends Bn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];e.encoding!==void 0&&(Rs("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),e.colorSpace=e.encoding===Si?ue:tn),this.texture=new qr(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Qe}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Ye(5,5,5),s=new sn({name:"CubemapFromEquirect",uniforms:rs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ge,blending:jn});s.uniforms.tEquirect.value=e;let o=new X(i,s),a=e.minFilter;return e.minFilter===Ds&&(e.minFilter=Qe),new Oa(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,i){let s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(s)}},pa=new S,Od=new S,Bd=new Lt,Un=class{constructor(t=new S(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=pa.subVectors(n,e).cross(Od.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(pa),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let s=-(t.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Bd.getNormalMatrix(t),i=this.coplanarPoint(pa).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},mi=new kn,_r=new S,Fs=class{constructor(t=new Un,e=new Un,n=new Un,i=new Un,s=new Un,o=new Un){this.planes=[t,e,n,i,s,o]}set(t,e,n,i,s,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Fn){let n=this.planes,i=t.elements,s=i[0],o=i[1],a=i[2],c=i[3],l=i[4],h=i[5],u=i[6],d=i[7],f=i[8],g=i[9],_=i[10],m=i[11],p=i[12],x=i[13],y=i[14],T=i[15];if(n[0].setComponents(c-s,d-l,m-f,T-p).normalize(),n[1].setComponents(c+s,d+l,m+f,T+p).normalize(),n[2].setComponents(c+o,d+h,m+g,T+x).normalize(),n[3].setComponents(c-o,d-h,m-g,T-x).normalize(),n[4].setComponents(c-a,d-u,m-_,T-y).normalize(),e===Fn)n[5].setComponents(c+a,d+u,m+_,T+y).normalize();else if(e===Nr)n[5].setComponents(a,u,_,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),mi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),mi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(mi)}intersectsSprite(t){return mi.center.set(0,0,0),mi.radius=.7071067811865476,mi.applyMatrix4(t.matrixWorld),this.intersectsSphere(mi)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(_r.x=i.normal.x>0?t.max.x:t.min.x,_r.y=i.normal.y>0?t.max.y:t.min.y,_r.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(_r)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function zh(){let r=null,t=!1,e=null,n=null;function i(s,o){e(s,o),n=r.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=r.requestAnimationFrame(i),t=!0)},stop:function(){r.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){r=s}}}function zd(r,t){let e=t.isWebGL2,n=new WeakMap;function i(l,h){let u=l.array,d=l.usage,f=u.byteLength,g=r.createBuffer();r.bindBuffer(h,g),r.bufferData(h,u,d),l.onUploadCallback();let _;if(u instanceof Float32Array)_=r.FLOAT;else if(u instanceof Uint16Array)if(l.isFloat16BufferAttribute)if(e)_=r.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else _=r.UNSIGNED_SHORT;else if(u instanceof Int16Array)_=r.SHORT;else if(u instanceof Uint32Array)_=r.UNSIGNED_INT;else if(u instanceof Int32Array)_=r.INT;else if(u instanceof Int8Array)_=r.BYTE;else if(u instanceof Uint8Array)_=r.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)_=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:g,type:_,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:f}}function s(l,h,u){let d=h.array,f=h._updateRange,g=h.updateRanges;if(r.bindBuffer(u,l),f.count===-1&&g.length===0&&r.bufferSubData(u,0,d),g.length!==0){for(let _=0,m=g.length;_<m;_++){let p=g[_];e?r.bufferSubData(u,p.start*d.BYTES_PER_ELEMENT,d,p.start,p.count):r.bufferSubData(u,p.start*d.BYTES_PER_ELEMENT,d.subarray(p.start,p.start+p.count))}h.clearUpdateRanges()}f.count!==-1&&(e?r.bufferSubData(u,f.offset*d.BYTES_PER_ELEMENT,d,f.offset,f.count):r.bufferSubData(u,f.offset*d.BYTES_PER_ELEMENT,d.subarray(f.offset,f.offset+f.count)),f.count=-1),h.onUploadCallback()}function o(l){return l.isInterleavedBufferAttribute&&(l=l.data),n.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let h=n.get(l);h&&(r.deleteBuffer(h.buffer),n.delete(l))}function c(l,h){if(l.isGLBufferAttribute){let d=n.get(l);(!d||d.version<l.version)&&n.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}l.isInterleavedBufferAttribute&&(l=l.data);let u=n.get(l);if(u===void 0)n.set(l,i(l,h));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(u.buffer,l,h),u.version=l.version}}return{get:o,remove:a,update:c}}var si=class r extends me{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let s=t/2,o=e/2,a=Math.floor(n),c=Math.floor(i),l=a+1,h=c+1,u=t/a,d=e/c,f=[],g=[],_=[],m=[];for(let p=0;p<h;p++){let x=p*d-o;for(let y=0;y<l;y++){let T=y*u-s;g.push(T,-x,0),_.push(0,0,1),m.push(y/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let x=0;x<a;x++){let y=x+l*p,T=x+l*(p+1),C=x+1+l*(p+1),A=x+1+l*p;f.push(y,T,A),f.push(T,C,A)}this.setIndex(f),this.setAttribute("position",new Xt(g,3)),this.setAttribute("normal",new Xt(_,3)),this.setAttribute("uv",new Xt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.widthSegments,t.heightSegments)}},kd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Hd=`#ifdef USE_ALPHAHASH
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
#endif`,Vd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Gd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Wd=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,Xd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,qd=`#ifdef USE_AOMAP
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
#endif`,Yd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Zd=`#ifdef USE_BATCHING
	attribute float batchId;
	uniform highp sampler2D batchingTexture;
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
#endif`,$d=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,Jd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Kd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,jd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Qd=`#ifdef USE_IRIDESCENCE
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
#endif`,tf=`#ifdef USE_BUMPMAP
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
#endif`,ef=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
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
#endif`,nf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,sf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,rf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,of=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,af=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,cf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,lf=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,hf=`#define PI 3.141592653589793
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
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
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
} // validated`,uf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,df=`vec3 transformedNormal = objectNormal;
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
#endif`,ff=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,pf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,mf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,gf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,_f="gl_FragColor = linearToOutputTexel( gl_FragColor );",xf=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
}`,yf=`#ifdef USE_ENVMAP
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
		vec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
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
#endif`,vf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Mf=`#ifdef USE_ENVMAP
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
#endif`,Sf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,bf=`#ifdef USE_ENVMAP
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
#endif`,wf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ef=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Tf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Af=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Rf=`#ifdef USE_GRADIENTMAP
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
}`,Cf=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,Pf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Lf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,If=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Df=`uniform bool receiveShadow;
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
	#if defined ( LEGACY_LIGHTS )
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#else
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#endif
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
#endif`,Uf=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );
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
			vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );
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
#endif`,Nf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ff=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Of=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Bf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,zf=`PhysicalMaterial material;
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
#endif`,kf=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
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
}`,Hf=`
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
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
#endif`,Vf=`#if defined( RE_IndirectDiffuse )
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
#endif`,Gf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Wf=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Xf=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qf=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,Yf=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,Zf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,$f=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Jf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Kf=`#if defined( USE_POINTS_UV )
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
#endif`,jf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Qf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,tp=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ep=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`,np=`#ifdef USE_MORPHTARGETS
	uniform float morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
		uniform sampler2DArray morphTargetsTexture;
		uniform ivec2 morphTargetsTextureSize;
		vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
			int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
			int y = texelIndex / morphTargetsTextureSize.x;
			int x = texelIndex - y * morphTargetsTextureSize.x;
			ivec3 morphUV = ivec3( x, y, morphTargetIndex );
			return texelFetch( morphTargetsTexture, morphUV, 0 );
		}
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,ip=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
#endif`,sp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,rp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,op=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ap=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,lp=`#ifdef USE_NORMALMAP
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
#endif`,hp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,up=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,dp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,fp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,pp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,mp=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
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
}`,gp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,_p=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,xp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,yp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,vp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Mp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Sp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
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
		return shadow;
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
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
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
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`,bp=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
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
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,wp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ep=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Tp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ap=`#ifdef USE_SKINNING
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
#endif`,Rp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Cp=`#ifdef USE_SKINNING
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
#endif`,Pp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Lp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ip=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Dp=`#ifndef saturate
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
vec3 OptimizedCineonToneMapping( vec3 color ) {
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
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color *= toneMappingExposure;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	return color;
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Up=`#ifdef USE_TRANSMISSION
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
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Np=`#ifdef USE_TRANSMISSION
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
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
		vec3 refractedRayExit = position + transmissionRay;
		vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
		vec2 refractionCoords = ndcPos.xy / ndcPos.w;
		refractionCoords += 1.0;
		refractionCoords /= 2.0;
		vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
		vec3 transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Fp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Op=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,kp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Hp=`uniform sampler2D t2D;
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
}`,Vp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gp=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qp=`#include <common>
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
}`,Yp=`#if DEPTH_PACKING == 3200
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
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
	#endif
}`,Zp=`#define DISTANCE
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
}`,$p=`#define DISTANCE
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Jp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Kp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jp=`uniform float scale;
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
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Qp=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,tm=`#include <common>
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
}`,em=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,nm=`#define LAMBERT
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
}`,im=`#define LAMBERT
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,sm=`#define MATCAP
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
}`,rm=`#define MATCAP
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,om=`#define NORMAL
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
}`,am=`#define NORMAL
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
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), opacity );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,cm=`#define PHONG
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
}`,lm=`#define PHONG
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,hm=`#define STANDARD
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
}`,um=`#define STANDARD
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,dm=`#define TOON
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
}`,fm=`#define TOON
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,pm=`uniform float size;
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
}`,mm=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,gm=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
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
}`,_m=`uniform vec3 color;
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
}`,xm=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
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
}`,ym=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Ft={alphahash_fragment:kd,alphahash_pars_fragment:Hd,alphamap_fragment:Vd,alphamap_pars_fragment:Gd,alphatest_fragment:Wd,alphatest_pars_fragment:Xd,aomap_fragment:qd,aomap_pars_fragment:Yd,batching_pars_vertex:Zd,batching_vertex:$d,begin_vertex:Jd,beginnormal_vertex:Kd,bsdfs:jd,iridescence_fragment:Qd,bumpmap_pars_fragment:tf,clipping_planes_fragment:ef,clipping_planes_pars_fragment:nf,clipping_planes_pars_vertex:sf,clipping_planes_vertex:rf,color_fragment:of,color_pars_fragment:af,color_pars_vertex:cf,color_vertex:lf,common:hf,cube_uv_reflection_fragment:uf,defaultnormal_vertex:df,displacementmap_pars_vertex:ff,displacementmap_vertex:pf,emissivemap_fragment:mf,emissivemap_pars_fragment:gf,colorspace_fragment:_f,colorspace_pars_fragment:xf,envmap_fragment:yf,envmap_common_pars_fragment:vf,envmap_pars_fragment:Mf,envmap_pars_vertex:Sf,envmap_physical_pars_fragment:Uf,envmap_vertex:bf,fog_vertex:wf,fog_pars_vertex:Ef,fog_fragment:Tf,fog_pars_fragment:Af,gradientmap_pars_fragment:Rf,lightmap_fragment:Cf,lightmap_pars_fragment:Pf,lights_lambert_fragment:Lf,lights_lambert_pars_fragment:If,lights_pars_begin:Df,lights_toon_fragment:Nf,lights_toon_pars_fragment:Ff,lights_phong_fragment:Of,lights_phong_pars_fragment:Bf,lights_physical_fragment:zf,lights_physical_pars_fragment:kf,lights_fragment_begin:Hf,lights_fragment_maps:Vf,lights_fragment_end:Gf,logdepthbuf_fragment:Wf,logdepthbuf_pars_fragment:Xf,logdepthbuf_pars_vertex:qf,logdepthbuf_vertex:Yf,map_fragment:Zf,map_pars_fragment:$f,map_particle_fragment:Jf,map_particle_pars_fragment:Kf,metalnessmap_fragment:jf,metalnessmap_pars_fragment:Qf,morphcolor_vertex:tp,morphnormal_vertex:ep,morphtarget_pars_vertex:np,morphtarget_vertex:ip,normal_fragment_begin:sp,normal_fragment_maps:rp,normal_pars_fragment:op,normal_pars_vertex:ap,normal_vertex:cp,normalmap_pars_fragment:lp,clearcoat_normal_fragment_begin:hp,clearcoat_normal_fragment_maps:up,clearcoat_pars_fragment:dp,iridescence_pars_fragment:fp,opaque_fragment:pp,packing:mp,premultiplied_alpha_fragment:gp,project_vertex:_p,dithering_fragment:xp,dithering_pars_fragment:yp,roughnessmap_fragment:vp,roughnessmap_pars_fragment:Mp,shadowmap_pars_fragment:Sp,shadowmap_pars_vertex:bp,shadowmap_vertex:wp,shadowmask_pars_fragment:Ep,skinbase_vertex:Tp,skinning_pars_vertex:Ap,skinning_vertex:Rp,skinnormal_vertex:Cp,specularmap_fragment:Pp,specularmap_pars_fragment:Lp,tonemapping_fragment:Ip,tonemapping_pars_fragment:Dp,transmission_fragment:Up,transmission_pars_fragment:Np,uv_pars_fragment:Fp,uv_pars_vertex:Op,uv_vertex:Bp,worldpos_vertex:zp,background_vert:kp,background_frag:Hp,backgroundCube_vert:Vp,backgroundCube_frag:Gp,cube_vert:Wp,cube_frag:Xp,depth_vert:qp,depth_frag:Yp,distanceRGBA_vert:Zp,distanceRGBA_frag:$p,equirect_vert:Jp,equirect_frag:Kp,linedashed_vert:jp,linedashed_frag:Qp,meshbasic_vert:tm,meshbasic_frag:em,meshlambert_vert:nm,meshlambert_frag:im,meshmatcap_vert:sm,meshmatcap_frag:rm,meshnormal_vert:om,meshnormal_frag:am,meshphong_vert:cm,meshphong_frag:lm,meshphysical_vert:hm,meshphysical_frag:um,meshtoon_vert:dm,meshtoon_frag:fm,points_vert:pm,points_frag:mm,shadow_vert:gm,shadow_frag:_m,sprite_vert:xm,sprite_frag:ym},it={common:{diffuse:{value:new yt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Lt},alphaMap:{value:null},alphaMapTransform:{value:new Lt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Lt}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Lt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Lt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Lt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Lt},normalScale:{value:new at(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Lt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Lt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Lt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Lt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new yt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new yt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Lt},alphaTest:{value:0},uvTransform:{value:new Lt}},sprite:{diffuse:{value:new yt(16777215)},opacity:{value:1},center:{value:new at(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Lt},alphaMap:{value:null},alphaMapTransform:{value:new Lt},alphaTest:{value:0}}},gn={basic:{uniforms:ke([it.common,it.specularmap,it.envmap,it.aomap,it.lightmap,it.fog]),vertexShader:Ft.meshbasic_vert,fragmentShader:Ft.meshbasic_frag},lambert:{uniforms:ke([it.common,it.specularmap,it.envmap,it.aomap,it.lightmap,it.emissivemap,it.bumpmap,it.normalmap,it.displacementmap,it.fog,it.lights,{emissive:{value:new yt(0)}}]),vertexShader:Ft.meshlambert_vert,fragmentShader:Ft.meshlambert_frag},phong:{uniforms:ke([it.common,it.specularmap,it.envmap,it.aomap,it.lightmap,it.emissivemap,it.bumpmap,it.normalmap,it.displacementmap,it.fog,it.lights,{emissive:{value:new yt(0)},specular:{value:new yt(1118481)},shininess:{value:30}}]),vertexShader:Ft.meshphong_vert,fragmentShader:Ft.meshphong_frag},standard:{uniforms:ke([it.common,it.envmap,it.aomap,it.lightmap,it.emissivemap,it.bumpmap,it.normalmap,it.displacementmap,it.roughnessmap,it.metalnessmap,it.fog,it.lights,{emissive:{value:new yt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ft.meshphysical_vert,fragmentShader:Ft.meshphysical_frag},toon:{uniforms:ke([it.common,it.aomap,it.lightmap,it.emissivemap,it.bumpmap,it.normalmap,it.displacementmap,it.gradientmap,it.fog,it.lights,{emissive:{value:new yt(0)}}]),vertexShader:Ft.meshtoon_vert,fragmentShader:Ft.meshtoon_frag},matcap:{uniforms:ke([it.common,it.bumpmap,it.normalmap,it.displacementmap,it.fog,{matcap:{value:null}}]),vertexShader:Ft.meshmatcap_vert,fragmentShader:Ft.meshmatcap_frag},points:{uniforms:ke([it.points,it.fog]),vertexShader:Ft.points_vert,fragmentShader:Ft.points_frag},dashed:{uniforms:ke([it.common,it.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ft.linedashed_vert,fragmentShader:Ft.linedashed_frag},depth:{uniforms:ke([it.common,it.displacementmap]),vertexShader:Ft.depth_vert,fragmentShader:Ft.depth_frag},normal:{uniforms:ke([it.common,it.bumpmap,it.normalmap,it.displacementmap,{opacity:{value:1}}]),vertexShader:Ft.meshnormal_vert,fragmentShader:Ft.meshnormal_frag},sprite:{uniforms:ke([it.sprite,it.fog]),vertexShader:Ft.sprite_vert,fragmentShader:Ft.sprite_frag},background:{uniforms:{uvTransform:{value:new Lt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ft.background_vert,fragmentShader:Ft.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:Ft.backgroundCube_vert,fragmentShader:Ft.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ft.cube_vert,fragmentShader:Ft.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ft.equirect_vert,fragmentShader:Ft.equirect_frag},distanceRGBA:{uniforms:ke([it.common,it.displacementmap,{referencePosition:{value:new S},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ft.distanceRGBA_vert,fragmentShader:Ft.distanceRGBA_frag},shadow:{uniforms:ke([it.lights,it.fog,{color:{value:new yt(0)},opacity:{value:1}}]),vertexShader:Ft.shadow_vert,fragmentShader:Ft.shadow_frag}};gn.physical={uniforms:ke([gn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Lt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Lt},clearcoatNormalScale:{value:new at(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Lt},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Lt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Lt},sheen:{value:0},sheenColor:{value:new yt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Lt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Lt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Lt},transmissionSamplerSize:{value:new at},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Lt},attenuationDistance:{value:0},attenuationColor:{value:new yt(0)},specularColor:{value:new yt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Lt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Lt},anisotropyVector:{value:new at},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Lt}}]),vertexShader:Ft.meshphysical_vert,fragmentShader:Ft.meshphysical_frag};var xr={r:0,b:0,g:0};function vm(r,t,e,n,i,s,o){let a=new yt(0),c=s===!0?0:1,l,h,u=null,d=0,f=null;function g(m,p){let x=!1,y=p.isScene===!0?p.background:null;y&&y.isTexture&&(y=(p.backgroundBlurriness>0?e:t).get(y)),y===null?_(a,c):y&&y.isColor&&(_(y,1),x=!0);let T=r.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(r.autoClear||x)&&r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil),y&&(y.isCubeTexture||y.mapping===uo)?(h===void 0&&(h=new X(new Ye(1,1,1),new sn({name:"BackgroundCubeMaterial",uniforms:rs(gn.backgroundCube.uniforms),vertexShader:gn.backgroundCube.vertexShader,fragmentShader:gn.backgroundCube.fragmentShader,side:Ge,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(C,A,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=p.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,h.material.toneMapped=te.getTransfer(y.colorSpace)!==ae,(u!==y||d!==y.version||f!==r.toneMapping)&&(h.material.needsUpdate=!0,u=y,d=y.version,f=r.toneMapping),h.layers.enableAll(),m.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new X(new si(2,2),new sn({name:"BackgroundMaterial",uniforms:rs(gn.background.uniforms),vertexShader:gn.background.vertexShader,fragmentShader:gn.background.fragmentShader,side:ni,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,l.material.toneMapped=te.getTransfer(y.colorSpace)!==ae,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||d!==y.version||f!==r.toneMapping)&&(l.material.needsUpdate=!0,u=y,d=y.version,f=r.toneMapping),l.layers.enableAll(),m.unshift(l,l.geometry,l.material,0,0,null))}function _(m,p){m.getRGB(xr,Bh(r)),n.buffers.color.setClear(xr.r,xr.g,xr.b,p,o)}return{getClearColor:function(){return a},setClearColor:function(m,p=1){a.set(m),c=p,_(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(m){c=m,_(a,c)},render:g}}function Mm(r,t,e,n){let i=r.getParameter(r.MAX_VERTEX_ATTRIBS),s=n.isWebGL2?null:t.get("OES_vertex_array_object"),o=n.isWebGL2||s!==null,a={},c=m(null),l=c,h=!1;function u(L,U,G,Y,q){let W=!1;if(o){let K=_(Y,G,U);l!==K&&(l=K,f(l.object)),W=p(L,Y,G,q),W&&x(L,Y,G,q)}else{let K=U.wireframe===!0;(l.geometry!==Y.id||l.program!==G.id||l.wireframe!==K)&&(l.geometry=Y.id,l.program=G.id,l.wireframe=K,W=!0)}q!==null&&e.update(q,r.ELEMENT_ARRAY_BUFFER),(W||h)&&(h=!1,D(L,U,G,Y),q!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(q).buffer))}function d(){return n.isWebGL2?r.createVertexArray():s.createVertexArrayOES()}function f(L){return n.isWebGL2?r.bindVertexArray(L):s.bindVertexArrayOES(L)}function g(L){return n.isWebGL2?r.deleteVertexArray(L):s.deleteVertexArrayOES(L)}function _(L,U,G){let Y=G.wireframe===!0,q=a[L.id];q===void 0&&(q={},a[L.id]=q);let W=q[U.id];W===void 0&&(W={},q[U.id]=W);let K=W[Y];return K===void 0&&(K=m(d()),W[Y]=K),K}function m(L){let U=[],G=[],Y=[];for(let q=0;q<i;q++)U[q]=0,G[q]=0,Y[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:G,attributeDivisors:Y,object:L,attributes:{},index:null}}function p(L,U,G,Y){let q=l.attributes,W=U.attributes,K=0,tt=G.getAttributes();for(let ht in tt)if(tt[ht].location>=0){let Z=q[ht],ct=W[ht];if(ct===void 0&&(ht==="instanceMatrix"&&L.instanceMatrix&&(ct=L.instanceMatrix),ht==="instanceColor"&&L.instanceColor&&(ct=L.instanceColor)),Z===void 0||Z.attribute!==ct||ct&&Z.data!==ct.data)return!0;K++}return l.attributesNum!==K||l.index!==Y}function x(L,U,G,Y){let q={},W=U.attributes,K=0,tt=G.getAttributes();for(let ht in tt)if(tt[ht].location>=0){let Z=W[ht];Z===void 0&&(ht==="instanceMatrix"&&L.instanceMatrix&&(Z=L.instanceMatrix),ht==="instanceColor"&&L.instanceColor&&(Z=L.instanceColor));let ct={};ct.attribute=Z,Z&&Z.data&&(ct.data=Z.data),q[ht]=ct,K++}l.attributes=q,l.attributesNum=K,l.index=Y}function y(){let L=l.newAttributes;for(let U=0,G=L.length;U<G;U++)L[U]=0}function T(L){C(L,0)}function C(L,U){let G=l.newAttributes,Y=l.enabledAttributes,q=l.attributeDivisors;G[L]=1,Y[L]===0&&(r.enableVertexAttribArray(L),Y[L]=1),q[L]!==U&&((n.isWebGL2?r:t.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](L,U),q[L]=U)}function A(){let L=l.newAttributes,U=l.enabledAttributes;for(let G=0,Y=U.length;G<Y;G++)U[G]!==L[G]&&(r.disableVertexAttribArray(G),U[G]=0)}function R(L,U,G,Y,q,W,K){K===!0?r.vertexAttribIPointer(L,U,G,q,W):r.vertexAttribPointer(L,U,G,Y,q,W)}function D(L,U,G,Y){if(n.isWebGL2===!1&&(L.isInstancedMesh||Y.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;y();let q=Y.attributes,W=G.getAttributes(),K=U.defaultAttributeValues;for(let tt in W){let ht=W[tt];if(ht.location>=0){let H=q[tt];if(H===void 0&&(tt==="instanceMatrix"&&L.instanceMatrix&&(H=L.instanceMatrix),tt==="instanceColor"&&L.instanceColor&&(H=L.instanceColor)),H!==void 0){let Z=H.normalized,ct=H.itemSize,xt=e.get(H);if(xt===void 0)continue;let gt=xt.buffer,It=xt.type,Ut=xt.bytesPerElement,Et=n.isWebGL2===!0&&(It===r.INT||It===r.UNSIGNED_INT||H.gpuType===Th);if(H.isInterleavedBufferAttribute){let Yt=H.data,N=Yt.stride,Fe=H.offset;if(Yt.isInstancedInterleavedBuffer){for(let Mt=0;Mt<ht.locationSize;Mt++)C(ht.location+Mt,Yt.meshPerAttribute);L.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=Yt.meshPerAttribute*Yt.count)}else for(let Mt=0;Mt<ht.locationSize;Mt++)T(ht.location+Mt);r.bindBuffer(r.ARRAY_BUFFER,gt);for(let Mt=0;Mt<ht.locationSize;Mt++)R(ht.location+Mt,ct/ht.locationSize,It,Z,N*Ut,(Fe+ct/ht.locationSize*Mt)*Ut,Et)}else{if(H.isInstancedBufferAttribute){for(let Yt=0;Yt<ht.locationSize;Yt++)C(ht.location+Yt,H.meshPerAttribute);L.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let Yt=0;Yt<ht.locationSize;Yt++)T(ht.location+Yt);r.bindBuffer(r.ARRAY_BUFFER,gt);for(let Yt=0;Yt<ht.locationSize;Yt++)R(ht.location+Yt,ct/ht.locationSize,It,Z,ct*Ut,ct/ht.locationSize*Yt*Ut,Et)}}else if(K!==void 0){let Z=K[tt];if(Z!==void 0)switch(Z.length){case 2:r.vertexAttrib2fv(ht.location,Z);break;case 3:r.vertexAttrib3fv(ht.location,Z);break;case 4:r.vertexAttrib4fv(ht.location,Z);break;default:r.vertexAttrib1fv(ht.location,Z)}}}}A()}function M(){V();for(let L in a){let U=a[L];for(let G in U){let Y=U[G];for(let q in Y)g(Y[q].object),delete Y[q];delete U[G]}delete a[L]}}function E(L){if(a[L.id]===void 0)return;let U=a[L.id];for(let G in U){let Y=U[G];for(let q in Y)g(Y[q].object),delete Y[q];delete U[G]}delete a[L.id]}function z(L){for(let U in a){let G=a[U];if(G[L.id]===void 0)continue;let Y=G[L.id];for(let q in Y)g(Y[q].object),delete Y[q];delete G[L.id]}}function V(){et(),h=!0,l!==c&&(l=c,f(l.object))}function et(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:u,reset:V,resetDefaultState:et,dispose:M,releaseStatesOfGeometry:E,releaseStatesOfProgram:z,initAttributes:y,enableAttribute:T,disableUnusedAttributes:A}}function Sm(r,t,e,n){let i=n.isWebGL2,s;function o(h){s=h}function a(h,u){r.drawArrays(s,h,u),e.update(u,s,1)}function c(h,u,d){if(d===0)return;let f,g;if(i)f=r,g="drawArraysInstanced";else if(f=t.get("ANGLE_instanced_arrays"),g="drawArraysInstancedANGLE",f===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}f[g](s,h,u,d),e.update(u,s,d)}function l(h,u,d){if(d===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<d;g++)this.render(h[g],u[g]);else{f.multiDrawArraysWEBGL(s,h,0,u,0,d);let g=0;for(let _=0;_<d;_++)g+=u[_];e.update(g,s,1)}}this.setMode=o,this.render=a,this.renderInstances=c,this.renderMultiDraw=l}function bm(r,t,e){let n;function i(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let R=t.get("EXT_texture_filter_anisotropic");n=r.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function s(R){if(R==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=typeof WebGL2RenderingContext<"u"&&r.constructor.name==="WebGL2RenderingContext",a=e.precision!==void 0?e.precision:"highp",c=s(a);c!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",c,"instead."),a=c);let l=o||t.has("WEBGL_draw_buffers"),h=e.logarithmicDepthBuffer===!0,u=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),d=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=r.getParameter(r.MAX_TEXTURE_SIZE),g=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),_=r.getParameter(r.MAX_VERTEX_ATTRIBS),m=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),p=r.getParameter(r.MAX_VARYING_VECTORS),x=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),y=d>0,T=o||t.has("OES_texture_float"),C=y&&T,A=o?r.getParameter(r.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:l,getMaxAnisotropy:i,getMaxPrecision:s,precision:a,logarithmicDepthBuffer:h,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:m,maxVaryings:p,maxFragmentUniforms:x,vertexTextures:y,floatFragmentTextures:T,floatVertexTextures:C,maxSamples:A}}function wm(r){let t=this,e=null,n=0,i=!1,s=!1,o=new Un,a=new Lt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,p=r.get(u);if(!i||g===null||g.length===0||s&&!m)s?h(null):l();else{let x=s?0:n,y=x*4,T=p.clippingState||null;c.value=T,T=h(g,d,y,f);for(let C=0;C!==y;++C)T[C]=e[C];p.clippingState=T,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,g){let _=u!==null?u.length:0,m=null;if(_!==0){if(m=c.value,g!==!0||m===null){let p=f+_*4,x=d.matrixWorldInverse;a.getNormalMatrix(x),(m===null||m.length<p)&&(m=new Float32Array(p));for(let y=0,T=f;y!==_;++y,T+=4)o.copy(u[y]).applyMatrix4(x,a),o.normal.toArray(m,T),m[T+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function Em(r){let t=new WeakMap;function e(o,a){return a===Ca?o.mapping=ns:a===Pa&&(o.mapping=is),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Ca||a===Pa)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Ba(c.height/2);return l.fromEquirectangularTexture(r,o),t.set(o,l),o.addEventListener("dispose",i),e(l.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}var za=class extends Xr{constructor(t=-1,e=1,n=1,i=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-t,o=n+t,a=i+e,c=i-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ki=4,Gl=[.125,.215,.35,.446,.526,.582],xi=20,ma=new za,Wl=new yt,ga=null,_a=0,xa=0,gi=(1+Math.sqrt(5))/2,Xi=1/gi,Xl=[new S(1,1,1),new S(-1,1,1),new S(1,1,-1),new S(-1,1,-1),new S(0,gi,Xi),new S(0,gi,-Xi),new S(Xi,0,gi),new S(-Xi,0,gi),new S(gi,Xi,0),new S(-gi,Xi,0)],Yr=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){ga=this._renderer.getRenderTarget(),_a=this._renderer.getActiveCubeFace(),xa=this._renderer.getActiveMipmapLevel(),this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(t,n,i,s),e>0&&this._blur(s,0,0,e),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Zl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Yl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ga,_a,xa),t.scissorTest=!1,yr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ns||t.mapping===is?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ga=this._renderer.getRenderTarget(),_a=this._renderer.getActiveCubeFace(),xa=this._renderer.getActiveMipmapLevel();let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Qe,minFilter:Qe,generateMipmaps:!1,type:Us,format:un,colorSpace:On,depthBuffer:!1},i=ql(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ql(t,e,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Tm(s)),this._blurMaterial=Am(s,t,e)}return i}_compileMaterial(t){let e=new X(this._lodPlanes[0],t);this._renderer.compile(e,ma)}_sceneToCubeUV(t,e,n,i){let a=new Re(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Wl),h.toneMapping=Qn,h.autoClear=!1;let f=new nn({name:"PMREM.Background",side:Ge,depthWrite:!1,depthTest:!1}),g=new X(new Ye,f),_=!1,m=t.background;m?m.isColor&&(f.color.copy(m),t.background=null,_=!0):(f.color.copy(Wl),_=!0);for(let p=0;p<6;p++){let x=p%3;x===0?(a.up.set(0,c[p],0),a.lookAt(l[p],0,0)):x===1?(a.up.set(0,0,c[p]),a.lookAt(0,l[p],0)):(a.up.set(0,c[p],0),a.lookAt(0,0,l[p]));let y=this._cubeSize;yr(i,x*y,p>2?y:0,y,y),h.setRenderTarget(i),_&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,i=t.mapping===ns||t.mapping===is;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Zl()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Yl());let s=i?this._cubemapMaterial:this._equirectMaterial,o=new X(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;let c=this._cubeSize;yr(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,ma)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;for(let i=1;i<this._lodPlanes.length;i++){let s=Math.sqrt(this._sigmas[i]*this._sigmas[i]-this._sigmas[i-1]*this._sigmas[i-1]),o=Xl[(i-1)%Xl.length];this._blur(t,i-1,i,s,o)}e.autoClear=n}_blur(t,e,n,i,s){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",s),this._halfBlur(o,t,n,n,i,"longitudinal",s)}_halfBlur(t,e,n,i,s,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new X(this._lodPlanes[i],l),d=l.uniforms,f=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*xi-1),_=s/g,m=isFinite(s)?1+Math.floor(h*_):xi;m>xi&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${xi}`);let p=[],x=0;for(let R=0;R<xi;++R){let D=R/_,M=Math.exp(-D*D/2);p.push(M),R===0?x+=M:R<m&&(x+=2*M)}for(let R=0;R<p.length;R++)p[R]=p[R]/x;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:y}=this;d.dTheta.value=g,d.mipInt.value=y-n;let T=this._sizeLods[i],C=3*T*(i>y-Ki?i-y+Ki:0),A=4*(this._cubeSize-T);yr(e,C,A,3*T,2*T),c.setRenderTarget(e),c.render(u,ma)}};function Tm(r){let t=[],e=[],n=[],i=r,s=r-Ki+1+Gl.length;for(let o=0;o<s;o++){let a=Math.pow(2,i);e.push(a);let c=1/a;o>r-Ki?c=Gl[o-r+Ki-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,_=3,m=2,p=1,x=new Float32Array(_*g*f),y=new Float32Array(m*g*f),T=new Float32Array(p*g*f);for(let A=0;A<f;A++){let R=A%3*2/3-1,D=A>2?0:-1,M=[R,D,0,R+2/3,D,0,R+2/3,D+1,0,R,D,0,R+2/3,D+1,0,R,D+1,0];x.set(M,_*g*A),y.set(d,m*g*A);let E=[A,A,A,A,A,A];T.set(E,p*g*A)}let C=new me;C.setAttribute("position",new ye(x,_)),C.setAttribute("uv",new ye(y,m)),C.setAttribute("faceIndex",new ye(T,p)),t.push(C),i>Ki&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function ql(r,t,e){let n=new Bn(r,t,e);return n.texture.mapping=uo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function yr(r,t,e,n,i){r.viewport.set(t,e,n,i),r.scissor.set(t,e,n,i)}function Am(r,t,e){let n=new Float32Array(xi),i=new S(0,1,0);return new sn({name:"SphericalGaussianBlur",defines:{n:xi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:wc(),fragmentShader:`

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
		`,blending:jn,depthTest:!1,depthWrite:!1})}function Yl(){return new sn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:wc(),fragmentShader:`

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
		`,blending:jn,depthTest:!1,depthWrite:!1})}function Zl(){return new sn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:wc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:jn,depthTest:!1,depthWrite:!1})}function wc(){return`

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
	`}function Rm(r){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Ca||c===Pa,h=c===ns||c===is;if(l||h)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let u=t.get(a);return e===null&&(e=new Yr(r)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),t.set(a,u),u.texture}else{if(t.has(a))return t.get(a).texture;{let u=a.image;if(l&&u&&u.height>0||h&&u&&i(u)){e===null&&(e=new Yr(r));let d=l?e.fromEquirectangular(a):e.fromCubemap(a);return t.set(a,d),a.addEventListener("dispose",s),d.texture}else return null}}}return a}function i(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function s(a){let c=a.target;c.removeEventListener("dispose",s);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Cm(r){let t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(n){n.isWebGL2?(e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance")):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(n){let i=e(n);return i===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Pm(r,t,e,n){let i={},s=new WeakMap;function o(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);for(let g in d.morphAttributes){let _=d.morphAttributes[g];for(let m=0,p=_.length;m<p;m++)t.remove(_[m])}d.removeEventListener("dispose",o),delete i[d.id];let f=s.get(d);f&&(t.remove(f),s.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return i[d.id]===!0||(d.addEventListener("dispose",o),i[d.id]=!0,e.memory.geometries++),d}function c(u){let d=u.attributes;for(let g in d)t.update(d[g],r.ARRAY_BUFFER);let f=u.morphAttributes;for(let g in f){let _=f[g];for(let m=0,p=_.length;m<p;m++)t.update(_[m],r.ARRAY_BUFFER)}}function l(u){let d=[],f=u.index,g=u.attributes.position,_=0;if(f!==null){let x=f.array;_=f.version;for(let y=0,T=x.length;y<T;y+=3){let C=x[y+0],A=x[y+1],R=x[y+2];d.push(C,A,A,R,R,C)}}else if(g!==void 0){let x=g.array;_=g.version;for(let y=0,T=x.length/3-1;y<T;y+=3){let C=y+0,A=y+1,R=y+2;d.push(C,A,A,R,R,C)}}else return;let m=new(Fh(d)?Wr:Gr)(d,1);m.version=_;let p=s.get(u);p&&t.remove(p),s.set(u,m)}function h(u){let d=s.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return s.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function Lm(r,t,e,n){let i=n.isWebGL2,s;function o(f){s=f}let a,c;function l(f){a=f.type,c=f.bytesPerElement}function h(f,g){r.drawElements(s,g,a,f*c),e.update(g,s,1)}function u(f,g,_){if(_===0)return;let m,p;if(i)m=r,p="drawElementsInstanced";else if(m=t.get("ANGLE_instanced_arrays"),p="drawElementsInstancedANGLE",m===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[p](s,g,a,f*c,_),e.update(g,s,_)}function d(f,g,_){if(_===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<_;p++)this.render(f[p]/c,g[p]);else{m.multiDrawElementsWEBGL(s,g,0,a,f,0,_);let p=0;for(let x=0;x<_;x++)p+=g[x];e.update(p,s,1)}}this.setMode=o,this.setIndex=l,this.render=h,this.renderInstances=u,this.renderMultiDraw=d}function Im(r){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(e.calls++,o){case r.TRIANGLES:e.triangles+=a*(s/3);break;case r.LINES:e.lines+=a*(s/2);break;case r.LINE_STRIP:e.lines+=a*(s-1);break;case r.LINE_LOOP:e.lines+=a*s;break;case r.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function Dm(r,t){return r[0]-t[0]}function Um(r,t){return Math.abs(t[1])-Math.abs(r[1])}function Nm(r,t,e){let n={},i=new Float32Array(8),s=new WeakMap,o=new oe,a=[];for(let l=0;l<8;l++)a[l]=[l,0];function c(l,h,u){let d=l.morphTargetInfluences;if(t.isWebGL2===!0){let f=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,g=f!==void 0?f.length:0,_=s.get(h);if(_===void 0||_.count!==g){let L=function(){V.dispose(),s.delete(h),h.removeEventListener("dispose",L)};_!==void 0&&_.texture.dispose();let x=h.morphAttributes.position!==void 0,y=h.morphAttributes.normal!==void 0,T=h.morphAttributes.color!==void 0,C=h.morphAttributes.position||[],A=h.morphAttributes.normal||[],R=h.morphAttributes.color||[],D=0;x===!0&&(D=1),y===!0&&(D=2),T===!0&&(D=3);let M=h.attributes.position.count*D,E=1;M>t.maxTextureSize&&(E=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let z=new Float32Array(M*E*4*g),V=new kr(z,M,E,g);V.type=Kn,V.needsUpdate=!0;let et=D*4;for(let U=0;U<g;U++){let G=C[U],Y=A[U],q=R[U],W=M*E*4*U;for(let K=0;K<G.count;K++){let tt=K*et;x===!0&&(o.fromBufferAttribute(G,K),z[W+tt+0]=o.x,z[W+tt+1]=o.y,z[W+tt+2]=o.z,z[W+tt+3]=0),y===!0&&(o.fromBufferAttribute(Y,K),z[W+tt+4]=o.x,z[W+tt+5]=o.y,z[W+tt+6]=o.z,z[W+tt+7]=0),T===!0&&(o.fromBufferAttribute(q,K),z[W+tt+8]=o.x,z[W+tt+9]=o.y,z[W+tt+10]=o.z,z[W+tt+11]=q.itemSize===4?o.w:1)}}_={count:g,texture:V,size:new at(M,E)},s.set(h,_),h.addEventListener("dispose",L)}let m=0;for(let x=0;x<d.length;x++)m+=d[x];let p=h.morphTargetsRelative?1:1-m;u.getUniforms().setValue(r,"morphTargetBaseInfluence",p),u.getUniforms().setValue(r,"morphTargetInfluences",d),u.getUniforms().setValue(r,"morphTargetsTexture",_.texture,e),u.getUniforms().setValue(r,"morphTargetsTextureSize",_.size)}else{let f=d===void 0?0:d.length,g=n[h.id];if(g===void 0||g.length!==f){g=[];for(let y=0;y<f;y++)g[y]=[y,0];n[h.id]=g}for(let y=0;y<f;y++){let T=g[y];T[0]=y,T[1]=d[y]}g.sort(Um);for(let y=0;y<8;y++)y<f&&g[y][1]?(a[y][0]=g[y][0],a[y][1]=g[y][1]):(a[y][0]=Number.MAX_SAFE_INTEGER,a[y][1]=0);a.sort(Dm);let _=h.morphAttributes.position,m=h.morphAttributes.normal,p=0;for(let y=0;y<8;y++){let T=a[y],C=T[0],A=T[1];C!==Number.MAX_SAFE_INTEGER&&A?(_&&h.getAttribute("morphTarget"+y)!==_[C]&&h.setAttribute("morphTarget"+y,_[C]),m&&h.getAttribute("morphNormal"+y)!==m[C]&&h.setAttribute("morphNormal"+y,m[C]),i[y]=A,p+=A):(_&&h.hasAttribute("morphTarget"+y)===!0&&h.deleteAttribute("morphTarget"+y),m&&h.hasAttribute("morphNormal"+y)===!0&&h.deleteAttribute("morphNormal"+y),i[y]=0)}let x=h.morphTargetsRelative?1:1-p;u.getUniforms().setValue(r,"morphTargetBaseInfluence",x),u.getUniforms().setValue(r,"morphTargetInfluences",i)}}return{update:c}}function Fm(r,t,e,n){let i=new WeakMap;function s(c){let l=n.render.frame,h=c.geometry,u=t.get(c,h);if(i.get(u)!==l&&(t.update(u),i.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),i.get(c)!==l&&(e.update(c.instanceMatrix,r.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,r.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;i.get(d)!==l&&(d.update(),i.set(d,l))}return u}function o(){i=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:s,dispose:o}}var Zr=class extends en{constructor(t,e,n,i,s,o,a,c,l,h){if(h=h!==void 0?h:Mi,h!==Mi&&h!==ss)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Mi&&(n=Jn),n===void 0&&h===ss&&(n=vi),super(null,i,s,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:He,this.minFilter=c!==void 0?c:He,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},kh=new en,Hh=new Zr(1,1);Hh.compareFunction=Nh;var Vh=new kr,Gh=new Fa,Wh=new qr,$l=[],Jl=[],Kl=new Float32Array(16),jl=new Float32Array(9),Ql=new Float32Array(4);function ds(r,t,e){let n=r[0];if(n<=0||n>0)return r;let i=t*e,s=$l[i];if(s===void 0&&(s=new Float32Array(i),$l[i]=s),t!==0){n.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,r[o].toArray(s,a)}return s}function ve(r,t){if(r.length!==t.length)return!1;for(let e=0,n=r.length;e<n;e++)if(r[e]!==t[e])return!1;return!0}function Me(r,t){for(let e=0,n=t.length;e<n;e++)r[e]=t[e]}function po(r,t){let e=Jl[t];e===void 0&&(e=new Int32Array(t),Jl[t]=e);for(let n=0;n!==t;++n)e[n]=r.allocateTextureUnit();return e}function Om(r,t){let e=this.cache;e[0]!==t&&(r.uniform1f(this.addr,t),e[0]=t)}function Bm(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ve(e,t))return;r.uniform2fv(this.addr,t),Me(e,t)}}function zm(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ve(e,t))return;r.uniform3fv(this.addr,t),Me(e,t)}}function km(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ve(e,t))return;r.uniform4fv(this.addr,t),Me(e,t)}}function Hm(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(ve(e,t))return;r.uniformMatrix2fv(this.addr,!1,t),Me(e,t)}else{if(ve(e,n))return;Ql.set(n),r.uniformMatrix2fv(this.addr,!1,Ql),Me(e,n)}}function Vm(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(ve(e,t))return;r.uniformMatrix3fv(this.addr,!1,t),Me(e,t)}else{if(ve(e,n))return;jl.set(n),r.uniformMatrix3fv(this.addr,!1,jl),Me(e,n)}}function Gm(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(ve(e,t))return;r.uniformMatrix4fv(this.addr,!1,t),Me(e,t)}else{if(ve(e,n))return;Kl.set(n),r.uniformMatrix4fv(this.addr,!1,Kl),Me(e,n)}}function Wm(r,t){let e=this.cache;e[0]!==t&&(r.uniform1i(this.addr,t),e[0]=t)}function Xm(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ve(e,t))return;r.uniform2iv(this.addr,t),Me(e,t)}}function qm(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ve(e,t))return;r.uniform3iv(this.addr,t),Me(e,t)}}function Ym(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ve(e,t))return;r.uniform4iv(this.addr,t),Me(e,t)}}function Zm(r,t){let e=this.cache;e[0]!==t&&(r.uniform1ui(this.addr,t),e[0]=t)}function $m(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ve(e,t))return;r.uniform2uiv(this.addr,t),Me(e,t)}}function Jm(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ve(e,t))return;r.uniform3uiv(this.addr,t),Me(e,t)}}function Km(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ve(e,t))return;r.uniform4uiv(this.addr,t),Me(e,t)}}function jm(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s=this.type===r.SAMPLER_2D_SHADOW?Hh:kh;e.setTexture2D(t||s,i)}function Qm(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Gh,i)}function t0(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||Wh,i)}function e0(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Vh,i)}function n0(r){switch(r){case 5126:return Om;case 35664:return Bm;case 35665:return zm;case 35666:return km;case 35674:return Hm;case 35675:return Vm;case 35676:return Gm;case 5124:case 35670:return Wm;case 35667:case 35671:return Xm;case 35668:case 35672:return qm;case 35669:case 35673:return Ym;case 5125:return Zm;case 36294:return $m;case 36295:return Jm;case 36296:return Km;case 35678:case 36198:case 36298:case 36306:case 35682:return jm;case 35679:case 36299:case 36307:return Qm;case 35680:case 36300:case 36308:case 36293:return t0;case 36289:case 36303:case 36311:case 36292:return e0}}function i0(r,t){r.uniform1fv(this.addr,t)}function s0(r,t){let e=ds(t,this.size,2);r.uniform2fv(this.addr,e)}function r0(r,t){let e=ds(t,this.size,3);r.uniform3fv(this.addr,e)}function o0(r,t){let e=ds(t,this.size,4);r.uniform4fv(this.addr,e)}function a0(r,t){let e=ds(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,e)}function c0(r,t){let e=ds(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,e)}function l0(r,t){let e=ds(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,e)}function h0(r,t){r.uniform1iv(this.addr,t)}function u0(r,t){r.uniform2iv(this.addr,t)}function d0(r,t){r.uniform3iv(this.addr,t)}function f0(r,t){r.uniform4iv(this.addr,t)}function p0(r,t){r.uniform1uiv(this.addr,t)}function m0(r,t){r.uniform2uiv(this.addr,t)}function g0(r,t){r.uniform3uiv(this.addr,t)}function _0(r,t){r.uniform4uiv(this.addr,t)}function x0(r,t,e){let n=this.cache,i=t.length,s=po(e,i);ve(n,s)||(r.uniform1iv(this.addr,s),Me(n,s));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||kh,s[o])}function y0(r,t,e){let n=this.cache,i=t.length,s=po(e,i);ve(n,s)||(r.uniform1iv(this.addr,s),Me(n,s));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||Gh,s[o])}function v0(r,t,e){let n=this.cache,i=t.length,s=po(e,i);ve(n,s)||(r.uniform1iv(this.addr,s),Me(n,s));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||Wh,s[o])}function M0(r,t,e){let n=this.cache,i=t.length,s=po(e,i);ve(n,s)||(r.uniform1iv(this.addr,s),Me(n,s));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||Vh,s[o])}function S0(r){switch(r){case 5126:return i0;case 35664:return s0;case 35665:return r0;case 35666:return o0;case 35674:return a0;case 35675:return c0;case 35676:return l0;case 5124:case 35670:return h0;case 35667:case 35671:return u0;case 35668:case 35672:return d0;case 35669:case 35673:return f0;case 5125:return p0;case 36294:return m0;case 36295:return g0;case 36296:return _0;case 35678:case 36198:case 36298:case 36306:case 35682:return x0;case 35679:case 36299:case 36307:return y0;case 35680:case 36300:case 36308:case 36293:return v0;case 36289:case 36303:case 36311:case 36292:return M0}}var ka=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=n0(e.type)}},Ha=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=S0(e.type)}},Va=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let s=0,o=i.length;s!==o;++s){let a=i[s];a.setValue(t,e[a.id],n)}}},ya=/(\w+)(\])?(\[|\.)?/g;function th(r,t){r.seq.push(t),r.map[t.id]=t}function b0(r,t,e){let n=r.name,i=n.length;for(ya.lastIndex=0;;){let s=ya.exec(n),o=ya.lastIndex,a=s[1],c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===i){th(e,l===void 0?new ka(a,r,t):new Ha(a,r,t));break}else{let u=e.map[a];u===void 0&&(u=new Va(a),th(e,u)),e=u}}}var es=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let s=t.getActiveUniform(e,i),o=t.getUniformLocation(e,s.name);b0(s,o,this)}}setValue(t,e,n,i){let s=this.map[e];s!==void 0&&s.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let s=0,o=e.length;s!==o;++s){let a=e[s],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,s=t.length;i!==s;++i){let o=t[i];o.id in e&&n.push(o)}return n}};function eh(r,t,e){let n=r.createShader(t);return r.shaderSource(n,e),r.compileShader(n),n}var w0=37297,E0=0;function T0(r,t){let e=r.split(`
`),n=[],i=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=i;o<s;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}function A0(r){let t=te.getPrimaries(te.workingColorSpace),e=te.getPrimaries(r),n;switch(t===e?n="":t===Ur&&e===Dr?n="LinearDisplayP3ToLinearSRGB":t===Dr&&e===Ur&&(n="LinearSRGBToLinearDisplayP3"),r){case On:case fo:return[n,"LinearTransferOETF"];case ue:case bc:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",r),[n,"LinearTransferOETF"]}}function nh(r,t,e){let n=r.getShaderParameter(t,r.COMPILE_STATUS),i=r.getShaderInfoLog(t).trim();if(n&&i==="")return"";let s=/ERROR: 0:(\d+)/.exec(i);if(s){let o=parseInt(s[1]);return e.toUpperCase()+`

`+i+`

`+T0(r.getShaderSource(t),o)}else return i}function R0(r,t){let e=A0(t);return`vec4 ${r}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function C0(r,t){let e;switch(t){case Yu:e="Linear";break;case Zu:e="Reinhard";break;case $u:e="OptimizedCineon";break;case Mc:e="ACESFilmic";break;case Ku:e="AgX";break;case Ju:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+r+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function P0(r){return[r.extensionDerivatives||r.envMapCubeUVHeight||r.bumpMap||r.normalMapTangentSpace||r.clearcoatNormalMap||r.flatShading||r.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(r.extensionFragDepth||r.logarithmicDepthBuffer)&&r.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",r.extensionDrawBuffers&&r.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(r.extensionShaderTextureLOD||r.envMap||r.transmission)&&r.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(ji).join(`
`)}function L0(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(ji).join(`
`)}function I0(r){let t=[];for(let e in r){let n=r[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function D0(r,t){let e={},n=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let s=r.getActiveAttrib(t,i),o=s.name,a=1;s.type===r.FLOAT_MAT2&&(a=2),s.type===r.FLOAT_MAT3&&(a=3),s.type===r.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:r.getAttribLocation(t,o),locationSize:a}}return e}function ji(r){return r!==""}function ih(r,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function sh(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var U0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ga(r){return r.replace(U0,F0)}var N0=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function F0(r,t){let e=Ft[t];if(e===void 0){let n=N0.get(t);if(n!==void 0)e=Ft[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Ga(e)}var O0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function rh(r){return r.replace(O0,B0)}function B0(r,t,e,n){let i="";for(let s=parseInt(t);s<parseInt(e);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function oh(r){let t="precision "+r.precision+` float;
precision `+r.precision+" int;";return r.precision==="highp"?t+=`
#define HIGH_PRECISION`:r.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function z0(r){let t="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===bh?t="SHADOWMAP_TYPE_PCF":r.shadowMapType===Mu?t="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===Dn&&(t="SHADOWMAP_TYPE_VSM"),t}function k0(r){let t="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case ns:case is:t="ENVMAP_TYPE_CUBE";break;case uo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function H0(r){let t="ENVMAP_MODE_REFLECTION";if(r.envMap)switch(r.envMapMode){case is:t="ENVMAP_MODE_REFRACTION";break}return t}function V0(r){let t="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case wh:t="ENVMAP_BLENDING_MULTIPLY";break;case Xu:t="ENVMAP_BLENDING_MIX";break;case qu:t="ENVMAP_BLENDING_ADD";break}return t}function G0(r){let t=r.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function W0(r,t,e,n){let i=r.getContext(),s=e.defines,o=e.vertexShader,a=e.fragmentShader,c=z0(e),l=k0(e),h=H0(e),u=V0(e),d=G0(e),f=e.isWebGL2?"":P0(e),g=L0(e),_=I0(s),m=i.createProgram(),p,x,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(ji).join(`
`),p.length>0&&(p+=`
`),x=[f,"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(ji).join(`
`),x.length>0&&(x+=`
`)):(p=[oh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ji).join(`
`),x=[f,oh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Qn?"#define TONE_MAPPING":"",e.toneMapping!==Qn?Ft.tonemapping_pars_fragment:"",e.toneMapping!==Qn?C0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ft.colorspace_pars_fragment,R0("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ji).join(`
`)),o=Ga(o),o=ih(o,e),o=sh(o,e),a=Ga(a),a=ih(a,e),a=sh(a,e),o=rh(o),a=rh(a),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,p=[g,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,x=["precision mediump sampler2DArray;","#define varying in",e.glslVersion===El?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===El?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let T=y+p+o,C=y+x+a,A=eh(i,i.VERTEX_SHADER,T),R=eh(i,i.FRAGMENT_SHADER,C);i.attachShader(m,A),i.attachShader(m,R),e.index0AttributeName!==void 0?i.bindAttribLocation(m,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(m,0,"position"),i.linkProgram(m);function D(V){if(r.debug.checkShaderErrors){let et=i.getProgramInfoLog(m).trim(),L=i.getShaderInfoLog(A).trim(),U=i.getShaderInfoLog(R).trim(),G=!0,Y=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1)if(G=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,m,A,R);else{let q=nh(i,A,"vertex"),W=nh(i,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Program Info Log: `+et+`
`+q+`
`+W)}else et!==""?console.warn("THREE.WebGLProgram: Program Info Log:",et):(L===""||U==="")&&(Y=!1);Y&&(V.diagnostics={runnable:G,programLog:et,vertexShader:{log:L,prefix:p},fragmentShader:{log:U,prefix:x}})}i.deleteShader(A),i.deleteShader(R),M=new es(i,m),E=D0(i,m)}let M;this.getUniforms=function(){return M===void 0&&D(this),M};let E;this.getAttributes=function(){return E===void 0&&D(this),E};let z=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return z===!1&&(z=i.getProgramParameter(m,w0)),z},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=E0++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=A,this.fragmentShader=R,this}var X0=0,Wa=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Xa(t),e.set(t,n)),n}},Xa=class{constructor(t){this.id=X0++,this.code=t,this.usedTimes=0}};function q0(r,t,e,n,i,s,o){let a=new Vr,c=new Wa,l=[],h=i.isWebGL2,u=i.logarithmicDepthBuffer,d=i.vertexTextures,f=i.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(M){return M===0?"uv":`uv${M}`}function m(M,E,z,V,et){let L=V.fog,U=et.geometry,G=M.isMeshStandardMaterial?V.environment:null,Y=(M.isMeshStandardMaterial?e:t).get(M.envMap||G),q=Y&&Y.mapping===uo?Y.image.height:null,W=g[M.type];M.precision!==null&&(f=i.getMaxPrecision(M.precision),f!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",f,"instead."));let K=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,tt=K!==void 0?K.length:0,ht=0;U.morphAttributes.position!==void 0&&(ht=1),U.morphAttributes.normal!==void 0&&(ht=2),U.morphAttributes.color!==void 0&&(ht=3);let H,Z,ct,xt;if(W){let Oe=gn[W];H=Oe.vertexShader,Z=Oe.fragmentShader}else H=M.vertexShader,Z=M.fragmentShader,c.update(M),ct=c.getVertexShaderID(M),xt=c.getFragmentShaderID(M);let gt=r.getRenderTarget(),It=et.isInstancedMesh===!0,Ut=et.isBatchedMesh===!0,Et=!!M.map,Yt=!!M.matcap,N=!!Y,Fe=!!M.aoMap,Mt=!!M.lightMap,Ct=!!M.bumpMap,ft=!!M.normalMap,le=!!M.displacementMap,Ot=!!M.emissiveMap,w=!!M.metalnessMap,v=!!M.roughnessMap,O=M.anisotropy>0,j=M.clearcoat>0,J=M.iridescence>0,Q=M.sheen>0,pt=M.transmission>0,ot=O&&!!M.anisotropyMap,ut=j&&!!M.clearcoatMap,wt=j&&!!M.clearcoatNormalMap,Bt=j&&!!M.clearcoatRoughnessMap,$=J&&!!M.iridescenceMap,Qt=J&&!!M.iridescenceThicknessMap,Wt=Q&&!!M.sheenColorMap,Rt=Q&&!!M.sheenRoughnessMap,vt=!!M.specularMap,dt=!!M.specularColorMap,Nt=!!M.specularIntensityMap,Kt=pt&&!!M.transmissionMap,fe=pt&&!!M.thicknessMap,Ht=!!M.gradientMap,nt=!!M.alphaMap,P=M.alphaTest>0,st=!!M.alphaHash,rt=!!M.extensions,Tt=!!U.attributes.uv1,St=!!U.attributes.uv2,ie=!!U.attributes.uv3,se=Qn;return M.toneMapped&&(gt===null||gt.isXRRenderTarget===!0)&&(se=r.toneMapping),{isWebGL2:h,shaderID:W,shaderType:M.type,shaderName:M.name,vertexShader:H,fragmentShader:Z,defines:M.defines,customVertexShaderID:ct,customFragmentShaderID:xt,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:f,batching:Ut,instancing:It,instancingColor:It&&et.instanceColor!==null,supportsVertexTextures:d,outputColorSpace:gt===null?r.outputColorSpace:gt.isXRRenderTarget===!0?gt.texture.colorSpace:On,map:Et,matcap:Yt,envMap:N,envMapMode:N&&Y.mapping,envMapCubeUVHeight:q,aoMap:Fe,lightMap:Mt,bumpMap:Ct,normalMap:ft,displacementMap:d&&le,emissiveMap:Ot,normalMapObjectSpace:ft&&M.normalMapType===ld,normalMapTangentSpace:ft&&M.normalMapType===Uh,metalnessMap:w,roughnessMap:v,anisotropy:O,anisotropyMap:ot,clearcoat:j,clearcoatMap:ut,clearcoatNormalMap:wt,clearcoatRoughnessMap:Bt,iridescence:J,iridescenceMap:$,iridescenceThicknessMap:Qt,sheen:Q,sheenColorMap:Wt,sheenRoughnessMap:Rt,specularMap:vt,specularColorMap:dt,specularIntensityMap:Nt,transmission:pt,transmissionMap:Kt,thicknessMap:fe,gradientMap:Ht,opaque:M.transparent===!1&&M.blending===Qi,alphaMap:nt,alphaTest:P,alphaHash:st,combine:M.combine,mapUv:Et&&_(M.map.channel),aoMapUv:Fe&&_(M.aoMap.channel),lightMapUv:Mt&&_(M.lightMap.channel),bumpMapUv:Ct&&_(M.bumpMap.channel),normalMapUv:ft&&_(M.normalMap.channel),displacementMapUv:le&&_(M.displacementMap.channel),emissiveMapUv:Ot&&_(M.emissiveMap.channel),metalnessMapUv:w&&_(M.metalnessMap.channel),roughnessMapUv:v&&_(M.roughnessMap.channel),anisotropyMapUv:ot&&_(M.anisotropyMap.channel),clearcoatMapUv:ut&&_(M.clearcoatMap.channel),clearcoatNormalMapUv:wt&&_(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Bt&&_(M.clearcoatRoughnessMap.channel),iridescenceMapUv:$&&_(M.iridescenceMap.channel),iridescenceThicknessMapUv:Qt&&_(M.iridescenceThicknessMap.channel),sheenColorMapUv:Wt&&_(M.sheenColorMap.channel),sheenRoughnessMapUv:Rt&&_(M.sheenRoughnessMap.channel),specularMapUv:vt&&_(M.specularMap.channel),specularColorMapUv:dt&&_(M.specularColorMap.channel),specularIntensityMapUv:Nt&&_(M.specularIntensityMap.channel),transmissionMapUv:Kt&&_(M.transmissionMap.channel),thicknessMapUv:fe&&_(M.thicknessMap.channel),alphaMapUv:nt&&_(M.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(ft||O),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,vertexUv1s:Tt,vertexUv2s:St,vertexUv3s:ie,pointsUvs:et.isPoints===!0&&!!U.attributes.uv&&(Et||nt),fog:!!L,useFog:M.fog===!0,fogExp2:L&&L.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,skinning:et.isSkinnedMesh===!0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:tt,morphTextureStride:ht,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:r.shadowMap.enabled&&z.length>0,shadowMapType:r.shadowMap.type,toneMapping:se,useLegacyLights:r._useLegacyLights,decodeVideoTexture:Et&&M.map.isVideoTexture===!0&&te.getTransfer(M.map.colorSpace)===ae,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===De,flipSided:M.side===Ge,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionDerivatives:rt&&M.extensions.derivatives===!0,extensionFragDepth:rt&&M.extensions.fragDepth===!0,extensionDrawBuffers:rt&&M.extensions.drawBuffers===!0,extensionShaderTextureLOD:rt&&M.extensions.shaderTextureLOD===!0,extensionClipCullDistance:rt&&M.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()}}function p(M){let E=[];if(M.shaderID?E.push(M.shaderID):(E.push(M.customVertexShaderID),E.push(M.customFragmentShaderID)),M.defines!==void 0)for(let z in M.defines)E.push(z),E.push(M.defines[z]);return M.isRawShaderMaterial===!1&&(x(E,M),y(E,M),E.push(r.outputColorSpace)),E.push(M.customProgramCacheKey),E.join()}function x(M,E){M.push(E.precision),M.push(E.outputColorSpace),M.push(E.envMapMode),M.push(E.envMapCubeUVHeight),M.push(E.mapUv),M.push(E.alphaMapUv),M.push(E.lightMapUv),M.push(E.aoMapUv),M.push(E.bumpMapUv),M.push(E.normalMapUv),M.push(E.displacementMapUv),M.push(E.emissiveMapUv),M.push(E.metalnessMapUv),M.push(E.roughnessMapUv),M.push(E.anisotropyMapUv),M.push(E.clearcoatMapUv),M.push(E.clearcoatNormalMapUv),M.push(E.clearcoatRoughnessMapUv),M.push(E.iridescenceMapUv),M.push(E.iridescenceThicknessMapUv),M.push(E.sheenColorMapUv),M.push(E.sheenRoughnessMapUv),M.push(E.specularMapUv),M.push(E.specularColorMapUv),M.push(E.specularIntensityMapUv),M.push(E.transmissionMapUv),M.push(E.thicknessMapUv),M.push(E.combine),M.push(E.fogExp2),M.push(E.sizeAttenuation),M.push(E.morphTargetsCount),M.push(E.morphAttributeCount),M.push(E.numDirLights),M.push(E.numPointLights),M.push(E.numSpotLights),M.push(E.numSpotLightMaps),M.push(E.numHemiLights),M.push(E.numRectAreaLights),M.push(E.numDirLightShadows),M.push(E.numPointLightShadows),M.push(E.numSpotLightShadows),M.push(E.numSpotLightShadowsWithMaps),M.push(E.numLightProbes),M.push(E.shadowMapType),M.push(E.toneMapping),M.push(E.numClippingPlanes),M.push(E.numClipIntersection),M.push(E.depthPacking)}function y(M,E){a.disableAll(),E.isWebGL2&&a.enable(0),E.supportsVertexTextures&&a.enable(1),E.instancing&&a.enable(2),E.instancingColor&&a.enable(3),E.matcap&&a.enable(4),E.envMap&&a.enable(5),E.normalMapObjectSpace&&a.enable(6),E.normalMapTangentSpace&&a.enable(7),E.clearcoat&&a.enable(8),E.iridescence&&a.enable(9),E.alphaTest&&a.enable(10),E.vertexColors&&a.enable(11),E.vertexAlphas&&a.enable(12),E.vertexUv1s&&a.enable(13),E.vertexUv2s&&a.enable(14),E.vertexUv3s&&a.enable(15),E.vertexTangents&&a.enable(16),E.anisotropy&&a.enable(17),E.alphaHash&&a.enable(18),E.batching&&a.enable(19),M.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.skinning&&a.enable(4),E.morphTargets&&a.enable(5),E.morphNormals&&a.enable(6),E.morphColors&&a.enable(7),E.premultipliedAlpha&&a.enable(8),E.shadowMapEnabled&&a.enable(9),E.useLegacyLights&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),M.push(a.mask)}function T(M){let E=g[M.type],z;if(E){let V=gn[E];z=Ud.clone(V.uniforms)}else z=M.uniforms;return z}function C(M,E){let z;for(let V=0,et=l.length;V<et;V++){let L=l[V];if(L.cacheKey===E){z=L,++z.usedTimes;break}}return z===void 0&&(z=new W0(r,E,M,s),l.push(z)),z}function A(M){if(--M.usedTimes===0){let E=l.indexOf(M);l[E]=l[l.length-1],l.pop(),M.destroy()}}function R(M){c.remove(M)}function D(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:T,acquireProgram:C,releaseProgram:A,releaseShaderCache:R,programs:l,dispose:D}}function Y0(){let r=new WeakMap;function t(s){let o=r.get(s);return o===void 0&&(o={},r.set(s,o)),o}function e(s){r.delete(s)}function n(s,o,a){r.get(s)[o]=a}function i(){r=new WeakMap}return{get:t,remove:e,update:n,dispose:i}}function Z0(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.z!==t.z?r.z-t.z:r.id-t.id}function ah(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function ch(){let r=[],t=0,e=[],n=[],i=[];function s(){t=0,e.length=0,n.length=0,i.length=0}function o(u,d,f,g,_,m){let p=r[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:_,group:m},r[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=_,p.group=m),t++,p}function a(u,d,f,g,_,m){let p=o(u,d,f,g,_,m);f.transmission>0?n.push(p):f.transparent===!0?i.push(p):e.push(p)}function c(u,d,f,g,_,m){let p=o(u,d,f,g,_,m);f.transmission>0?n.unshift(p):f.transparent===!0?i.unshift(p):e.unshift(p)}function l(u,d){e.length>1&&e.sort(u||Z0),n.length>1&&n.sort(d||ah),i.length>1&&i.sort(d||ah)}function h(){for(let u=t,d=r.length;u<d;u++){let f=r[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:i,init:s,push:a,unshift:c,finish:h,sort:l}}function $0(){let r=new WeakMap;function t(n,i){let s=r.get(n),o;return s===void 0?(o=new ch,r.set(n,[o])):i>=s.length?(o=new ch,s.push(o)):o=s[i],o}function e(){r=new WeakMap}return{get:t,dispose:e}}function J0(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new S,color:new yt};break;case"SpotLight":e={position:new S,direction:new S,color:new yt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new S,color:new yt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new S,skyColor:new yt,groundColor:new yt};break;case"RectAreaLight":e={color:new yt,position:new S,halfWidth:new S,halfHeight:new S};break}return r[t.id]=e,e}}}function K0(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=e,e}}}var j0=0;function Q0(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function tg(r,t){let e=new J0,n=K0(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)i.probe.push(new S);let s=new S,o=new $t,a=new $t;function c(h,u){let d=0,f=0,g=0;for(let V=0;V<9;V++)i.probe[V].set(0,0,0);let _=0,m=0,p=0,x=0,y=0,T=0,C=0,A=0,R=0,D=0,M=0;h.sort(Q0);let E=u===!0?Math.PI:1;for(let V=0,et=h.length;V<et;V++){let L=h[V],U=L.color,G=L.intensity,Y=L.distance,q=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)d+=U.r*G*E,f+=U.g*G*E,g+=U.b*G*E;else if(L.isLightProbe){for(let W=0;W<9;W++)i.probe[W].addScaledVector(L.sh.coefficients[W],G);M++}else if(L.isDirectionalLight){let W=e.get(L);if(W.color.copy(L.color).multiplyScalar(L.intensity*E),L.castShadow){let K=L.shadow,tt=n.get(L);tt.shadowBias=K.bias,tt.shadowNormalBias=K.normalBias,tt.shadowRadius=K.radius,tt.shadowMapSize=K.mapSize,i.directionalShadow[_]=tt,i.directionalShadowMap[_]=q,i.directionalShadowMatrix[_]=L.shadow.matrix,T++}i.directional[_]=W,_++}else if(L.isSpotLight){let W=e.get(L);W.position.setFromMatrixPosition(L.matrixWorld),W.color.copy(U).multiplyScalar(G*E),W.distance=Y,W.coneCos=Math.cos(L.angle),W.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),W.decay=L.decay,i.spot[p]=W;let K=L.shadow;if(L.map&&(i.spotLightMap[R]=L.map,R++,K.updateMatrices(L),L.castShadow&&D++),i.spotLightMatrix[p]=K.matrix,L.castShadow){let tt=n.get(L);tt.shadowBias=K.bias,tt.shadowNormalBias=K.normalBias,tt.shadowRadius=K.radius,tt.shadowMapSize=K.mapSize,i.spotShadow[p]=tt,i.spotShadowMap[p]=q,A++}p++}else if(L.isRectAreaLight){let W=e.get(L);W.color.copy(U).multiplyScalar(G),W.halfWidth.set(L.width*.5,0,0),W.halfHeight.set(0,L.height*.5,0),i.rectArea[x]=W,x++}else if(L.isPointLight){let W=e.get(L);if(W.color.copy(L.color).multiplyScalar(L.intensity*E),W.distance=L.distance,W.decay=L.decay,L.castShadow){let K=L.shadow,tt=n.get(L);tt.shadowBias=K.bias,tt.shadowNormalBias=K.normalBias,tt.shadowRadius=K.radius,tt.shadowMapSize=K.mapSize,tt.shadowCameraNear=K.camera.near,tt.shadowCameraFar=K.camera.far,i.pointShadow[m]=tt,i.pointShadowMap[m]=q,i.pointShadowMatrix[m]=L.shadow.matrix,C++}i.point[m]=W,m++}else if(L.isHemisphereLight){let W=e.get(L);W.skyColor.copy(L.color).multiplyScalar(G*E),W.groundColor.copy(L.groundColor).multiplyScalar(G*E),i.hemi[y]=W,y++}}x>0&&(t.isWebGL2?r.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=it.LTC_FLOAT_1,i.rectAreaLTC2=it.LTC_FLOAT_2):(i.rectAreaLTC1=it.LTC_HALF_1,i.rectAreaLTC2=it.LTC_HALF_2):r.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=it.LTC_FLOAT_1,i.rectAreaLTC2=it.LTC_FLOAT_2):r.has("OES_texture_half_float_linear")===!0?(i.rectAreaLTC1=it.LTC_HALF_1,i.rectAreaLTC2=it.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),i.ambient[0]=d,i.ambient[1]=f,i.ambient[2]=g;let z=i.hash;(z.directionalLength!==_||z.pointLength!==m||z.spotLength!==p||z.rectAreaLength!==x||z.hemiLength!==y||z.numDirectionalShadows!==T||z.numPointShadows!==C||z.numSpotShadows!==A||z.numSpotMaps!==R||z.numLightProbes!==M)&&(i.directional.length=_,i.spot.length=p,i.rectArea.length=x,i.point.length=m,i.hemi.length=y,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.pointShadow.length=C,i.pointShadowMap.length=C,i.spotShadow.length=A,i.spotShadowMap.length=A,i.directionalShadowMatrix.length=T,i.pointShadowMatrix.length=C,i.spotLightMatrix.length=A+R-D,i.spotLightMap.length=R,i.numSpotLightShadowsWithMaps=D,i.numLightProbes=M,z.directionalLength=_,z.pointLength=m,z.spotLength=p,z.rectAreaLength=x,z.hemiLength=y,z.numDirectionalShadows=T,z.numPointShadows=C,z.numSpotShadows=A,z.numSpotMaps=R,z.numLightProbes=M,i.version=j0++)}function l(h,u){let d=0,f=0,g=0,_=0,m=0,p=u.matrixWorldInverse;for(let x=0,y=h.length;x<y;x++){let T=h[x];if(T.isDirectionalLight){let C=i.directional[d];C.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(p),d++}else if(T.isSpotLight){let C=i.spot[g];C.position.setFromMatrixPosition(T.matrixWorld),C.position.applyMatrix4(p),C.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(p),g++}else if(T.isRectAreaLight){let C=i.rectArea[_];C.position.setFromMatrixPosition(T.matrixWorld),C.position.applyMatrix4(p),a.identity(),o.copy(T.matrixWorld),o.premultiply(p),a.extractRotation(o),C.halfWidth.set(T.width*.5,0,0),C.halfHeight.set(0,T.height*.5,0),C.halfWidth.applyMatrix4(a),C.halfHeight.applyMatrix4(a),_++}else if(T.isPointLight){let C=i.point[f];C.position.setFromMatrixPosition(T.matrixWorld),C.position.applyMatrix4(p),f++}else if(T.isHemisphereLight){let C=i.hemi[m];C.direction.setFromMatrixPosition(T.matrixWorld),C.direction.transformDirection(p),m++}}}return{setup:c,setupView:l,state:i}}function lh(r,t){let e=new tg(r,t),n=[],i=[];function s(){n.length=0,i.length=0}function o(u){n.push(u)}function a(u){i.push(u)}function c(u){e.setup(n,u)}function l(u){e.setupView(n,u)}return{init:s,state:{lightsArray:n,shadowsArray:i,lights:e},setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function eg(r,t){let e=new WeakMap;function n(s,o=0){let a=e.get(s),c;return a===void 0?(c=new lh(r,t),e.set(s,[c])):o>=a.length?(c=new lh(r,t),a.push(c)):c=a[o],c}function i(){e=new WeakMap}return{get:n,dispose:i}}var qa=class extends yn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ad,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ya=class extends yn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},ng=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ig=`uniform sampler2D shadow_pass;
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
}`;function sg(r,t,e){let n=new Fs,i=new at,s=new at,o=new oe,a=new qa({depthPacking:cd}),c=new Ya,l={},h=e.maxTextureSize,u={[ni]:Ge,[Ge]:ni,[De]:De},d=new sn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new at},radius:{value:4}},vertexShader:ng,fragmentShader:ig}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new me;g.setAttribute("position",new ye(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new X(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=bh;let p=this.type;this.render=function(A,R,D){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;let M=r.getRenderTarget(),E=r.getActiveCubeFace(),z=r.getActiveMipmapLevel(),V=r.state;V.setBlending(jn),V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);let et=p!==Dn&&this.type===Dn,L=p===Dn&&this.type!==Dn;for(let U=0,G=A.length;U<G;U++){let Y=A[U],q=Y.shadow;if(q===void 0){console.warn("THREE.WebGLShadowMap:",Y,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;i.copy(q.mapSize);let W=q.getFrameExtents();if(i.multiply(W),s.copy(q.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/W.x),i.x=s.x*W.x,q.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/W.y),i.y=s.y*W.y,q.mapSize.y=s.y)),q.map===null||et===!0||L===!0){let tt=this.type!==Dn?{minFilter:He,magFilter:He}:{};q.map!==null&&q.map.dispose(),q.map=new Bn(i.x,i.y,tt),q.map.texture.name=Y.name+".shadowMap",q.camera.updateProjectionMatrix()}r.setRenderTarget(q.map),r.clear();let K=q.getViewportCount();for(let tt=0;tt<K;tt++){let ht=q.getViewport(tt);o.set(s.x*ht.x,s.y*ht.y,s.x*ht.z,s.y*ht.w),V.viewport(o),q.updateMatrices(Y,tt),n=q.getFrustum(),T(R,D,q.camera,Y,this.type)}q.isPointLightShadow!==!0&&this.type===Dn&&x(q,D),q.needsUpdate=!1}p=this.type,m.needsUpdate=!1,r.setRenderTarget(M,E,z)};function x(A,R){let D=t.update(_);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Bn(i.x,i.y)),d.uniforms.shadow_pass.value=A.map.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,r.setRenderTarget(A.mapPass),r.clear(),r.renderBufferDirect(R,null,D,d,_,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,r.setRenderTarget(A.map),r.clear(),r.renderBufferDirect(R,null,D,f,_,null)}function y(A,R,D,M){let E=null,z=D.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(z!==void 0)E=z;else if(E=D.isPointLight===!0?c:a,r.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){let V=E.uuid,et=R.uuid,L=l[V];L===void 0&&(L={},l[V]=L);let U=L[et];U===void 0&&(U=E.clone(),L[et]=U,R.addEventListener("dispose",C)),E=U}if(E.visible=R.visible,E.wireframe=R.wireframe,M===Dn?E.side=R.shadowSide!==null?R.shadowSide:R.side:E.side=R.shadowSide!==null?R.shadowSide:u[R.side],E.alphaMap=R.alphaMap,E.alphaTest=R.alphaTest,E.map=R.map,E.clipShadows=R.clipShadows,E.clippingPlanes=R.clippingPlanes,E.clipIntersection=R.clipIntersection,E.displacementMap=R.displacementMap,E.displacementScale=R.displacementScale,E.displacementBias=R.displacementBias,E.wireframeLinewidth=R.wireframeLinewidth,E.linewidth=R.linewidth,D.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let V=r.properties.get(E);V.light=D}return E}function T(A,R,D,M,E){if(A.visible===!1)return;if(A.layers.test(R.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&E===Dn)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,A.matrixWorld);let et=t.update(A),L=A.material;if(Array.isArray(L)){let U=et.groups;for(let G=0,Y=U.length;G<Y;G++){let q=U[G],W=L[q.materialIndex];if(W&&W.visible){let K=y(A,W,M,E);A.onBeforeShadow(r,A,R,D,et,K,q),r.renderBufferDirect(D,null,et,K,A,q),A.onAfterShadow(r,A,R,D,et,K,q)}}}else if(L.visible){let U=y(A,L,M,E);A.onBeforeShadow(r,A,R,D,et,U,null),r.renderBufferDirect(D,null,et,U,A,null),A.onAfterShadow(r,A,R,D,et,U,null)}}let V=A.children;for(let et=0,L=V.length;et<L;et++)T(V[et],R,D,M,E)}function C(A){A.target.removeEventListener("dispose",C);for(let D in l){let M=l[D],E=A.target.uuid;E in M&&(M[E].dispose(),delete M[E])}}}function rg(r,t,e){let n=e.isWebGL2;function i(){let P=!1,st=new oe,rt=null,Tt=new oe(0,0,0,0);return{setMask:function(St){rt!==St&&!P&&(r.colorMask(St,St,St,St),rt=St)},setLocked:function(St){P=St},setClear:function(St,ie,se,we,Oe){Oe===!0&&(St*=we,ie*=we,se*=we),st.set(St,ie,se,we),Tt.equals(st)===!1&&(r.clearColor(St,ie,se,we),Tt.copy(st))},reset:function(){P=!1,rt=null,Tt.set(-1,0,0,0)}}}function s(){let P=!1,st=null,rt=null,Tt=null;return{setTest:function(St){St?Ut(r.DEPTH_TEST):Et(r.DEPTH_TEST)},setMask:function(St){st!==St&&!P&&(r.depthMask(St),st=St)},setFunc:function(St){if(rt!==St){switch(St){case Bu:r.depthFunc(r.NEVER);break;case zu:r.depthFunc(r.ALWAYS);break;case ku:r.depthFunc(r.LESS);break;case Cr:r.depthFunc(r.LEQUAL);break;case Hu:r.depthFunc(r.EQUAL);break;case Vu:r.depthFunc(r.GEQUAL);break;case Gu:r.depthFunc(r.GREATER);break;case Wu:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}rt=St}},setLocked:function(St){P=St},setClear:function(St){Tt!==St&&(r.clearDepth(St),Tt=St)},reset:function(){P=!1,st=null,rt=null,Tt=null}}}function o(){let P=!1,st=null,rt=null,Tt=null,St=null,ie=null,se=null,we=null,Oe=null;return{setTest:function(re){P||(re?Ut(r.STENCIL_TEST):Et(r.STENCIL_TEST))},setMask:function(re){st!==re&&!P&&(r.stencilMask(re),st=re)},setFunc:function(re,Be,mn){(rt!==re||Tt!==Be||St!==mn)&&(r.stencilFunc(re,Be,mn),rt=re,Tt=Be,St=mn)},setOp:function(re,Be,mn){(ie!==re||se!==Be||we!==mn)&&(r.stencilOp(re,Be,mn),ie=re,se=Be,we=mn)},setLocked:function(re){P=re},setClear:function(re){Oe!==re&&(r.clearStencil(re),Oe=re)},reset:function(){P=!1,st=null,rt=null,Tt=null,St=null,ie=null,se=null,we=null,Oe=null}}}let a=new i,c=new s,l=new o,h=new WeakMap,u=new WeakMap,d={},f={},g=new WeakMap,_=[],m=null,p=!1,x=null,y=null,T=null,C=null,A=null,R=null,D=null,M=new yt(0,0,0),E=0,z=!1,V=null,et=null,L=null,U=null,G=null,Y=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,W=0,K=r.getParameter(r.VERSION);K.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(K)[1]),q=W>=1):K.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),q=W>=2);let tt=null,ht={},H=r.getParameter(r.SCISSOR_BOX),Z=r.getParameter(r.VIEWPORT),ct=new oe().fromArray(H),xt=new oe().fromArray(Z);function gt(P,st,rt,Tt){let St=new Uint8Array(4),ie=r.createTexture();r.bindTexture(P,ie),r.texParameteri(P,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(P,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let se=0;se<rt;se++)n&&(P===r.TEXTURE_3D||P===r.TEXTURE_2D_ARRAY)?r.texImage3D(st,0,r.RGBA,1,1,Tt,0,r.RGBA,r.UNSIGNED_BYTE,St):r.texImage2D(st+se,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,St);return ie}let It={};It[r.TEXTURE_2D]=gt(r.TEXTURE_2D,r.TEXTURE_2D,1),It[r.TEXTURE_CUBE_MAP]=gt(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(It[r.TEXTURE_2D_ARRAY]=gt(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),It[r.TEXTURE_3D]=gt(r.TEXTURE_3D,r.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),c.setClear(1),l.setClear(0),Ut(r.DEPTH_TEST),c.setFunc(Cr),Ot(!1),w(Wc),Ut(r.CULL_FACE),ft(jn);function Ut(P){d[P]!==!0&&(r.enable(P),d[P]=!0)}function Et(P){d[P]!==!1&&(r.disable(P),d[P]=!1)}function Yt(P,st){return f[P]!==st?(r.bindFramebuffer(P,st),f[P]=st,n&&(P===r.DRAW_FRAMEBUFFER&&(f[r.FRAMEBUFFER]=st),P===r.FRAMEBUFFER&&(f[r.DRAW_FRAMEBUFFER]=st)),!0):!1}function N(P,st){let rt=_,Tt=!1;if(P)if(rt=g.get(st),rt===void 0&&(rt=[],g.set(st,rt)),P.isWebGLMultipleRenderTargets){let St=P.texture;if(rt.length!==St.length||rt[0]!==r.COLOR_ATTACHMENT0){for(let ie=0,se=St.length;ie<se;ie++)rt[ie]=r.COLOR_ATTACHMENT0+ie;rt.length=St.length,Tt=!0}}else rt[0]!==r.COLOR_ATTACHMENT0&&(rt[0]=r.COLOR_ATTACHMENT0,Tt=!0);else rt[0]!==r.BACK&&(rt[0]=r.BACK,Tt=!0);Tt&&(e.isWebGL2?r.drawBuffers(rt):t.get("WEBGL_draw_buffers").drawBuffersWEBGL(rt))}function Fe(P){return m!==P?(r.useProgram(P),m=P,!0):!1}let Mt={[_i]:r.FUNC_ADD,[bu]:r.FUNC_SUBTRACT,[wu]:r.FUNC_REVERSE_SUBTRACT};if(n)Mt[Yc]=r.MIN,Mt[Zc]=r.MAX;else{let P=t.get("EXT_blend_minmax");P!==null&&(Mt[Yc]=P.MIN_EXT,Mt[Zc]=P.MAX_EXT)}let Ct={[Eu]:r.ZERO,[Tu]:r.ONE,[Au]:r.SRC_COLOR,[Aa]:r.SRC_ALPHA,[Du]:r.SRC_ALPHA_SATURATE,[Lu]:r.DST_COLOR,[Cu]:r.DST_ALPHA,[Ru]:r.ONE_MINUS_SRC_COLOR,[Ra]:r.ONE_MINUS_SRC_ALPHA,[Iu]:r.ONE_MINUS_DST_COLOR,[Pu]:r.ONE_MINUS_DST_ALPHA,[Uu]:r.CONSTANT_COLOR,[Nu]:r.ONE_MINUS_CONSTANT_COLOR,[Fu]:r.CONSTANT_ALPHA,[Ou]:r.ONE_MINUS_CONSTANT_ALPHA};function ft(P,st,rt,Tt,St,ie,se,we,Oe,re){if(P===jn){p===!0&&(Et(r.BLEND),p=!1);return}if(p===!1&&(Ut(r.BLEND),p=!0),P!==Su){if(P!==x||re!==z){if((y!==_i||A!==_i)&&(r.blendEquation(r.FUNC_ADD),y=_i,A=_i),re)switch(P){case Qi:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case _n:r.blendFunc(r.ONE,r.ONE);break;case Xc:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case qc:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",P);break}else switch(P){case Qi:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case _n:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case Xc:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case qc:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",P);break}T=null,C=null,R=null,D=null,M.set(0,0,0),E=0,x=P,z=re}return}St=St||st,ie=ie||rt,se=se||Tt,(st!==y||St!==A)&&(r.blendEquationSeparate(Mt[st],Mt[St]),y=st,A=St),(rt!==T||Tt!==C||ie!==R||se!==D)&&(r.blendFuncSeparate(Ct[rt],Ct[Tt],Ct[ie],Ct[se]),T=rt,C=Tt,R=ie,D=se),(we.equals(M)===!1||Oe!==E)&&(r.blendColor(we.r,we.g,we.b,Oe),M.copy(we),E=Oe),x=P,z=!1}function le(P,st){P.side===De?Et(r.CULL_FACE):Ut(r.CULL_FACE);let rt=P.side===Ge;st&&(rt=!rt),Ot(rt),P.blending===Qi&&P.transparent===!1?ft(jn):ft(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),c.setFunc(P.depthFunc),c.setTest(P.depthTest),c.setMask(P.depthWrite),a.setMask(P.colorWrite);let Tt=P.stencilWrite;l.setTest(Tt),Tt&&(l.setMask(P.stencilWriteMask),l.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),l.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),O(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?Ut(r.SAMPLE_ALPHA_TO_COVERAGE):Et(r.SAMPLE_ALPHA_TO_COVERAGE)}function Ot(P){V!==P&&(P?r.frontFace(r.CW):r.frontFace(r.CCW),V=P)}function w(P){P!==yu?(Ut(r.CULL_FACE),P!==et&&(P===Wc?r.cullFace(r.BACK):P===vu?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):Et(r.CULL_FACE),et=P}function v(P){P!==L&&(q&&r.lineWidth(P),L=P)}function O(P,st,rt){P?(Ut(r.POLYGON_OFFSET_FILL),(U!==st||G!==rt)&&(r.polygonOffset(st,rt),U=st,G=rt)):Et(r.POLYGON_OFFSET_FILL)}function j(P){P?Ut(r.SCISSOR_TEST):Et(r.SCISSOR_TEST)}function J(P){P===void 0&&(P=r.TEXTURE0+Y-1),tt!==P&&(r.activeTexture(P),tt=P)}function Q(P,st,rt){rt===void 0&&(tt===null?rt=r.TEXTURE0+Y-1:rt=tt);let Tt=ht[rt];Tt===void 0&&(Tt={type:void 0,texture:void 0},ht[rt]=Tt),(Tt.type!==P||Tt.texture!==st)&&(tt!==rt&&(r.activeTexture(rt),tt=rt),r.bindTexture(P,st||It[P]),Tt.type=P,Tt.texture=st)}function pt(){let P=ht[tt];P!==void 0&&P.type!==void 0&&(r.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function ot(){try{r.compressedTexImage2D.apply(r,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function ut(){try{r.compressedTexImage3D.apply(r,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function wt(){try{r.texSubImage2D.apply(r,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Bt(){try{r.texSubImage3D.apply(r,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function $(){try{r.compressedTexSubImage2D.apply(r,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Qt(){try{r.compressedTexSubImage3D.apply(r,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Wt(){try{r.texStorage2D.apply(r,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Rt(){try{r.texStorage3D.apply(r,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function vt(){try{r.texImage2D.apply(r,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function dt(){try{r.texImage3D.apply(r,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Nt(P){ct.equals(P)===!1&&(r.scissor(P.x,P.y,P.z,P.w),ct.copy(P))}function Kt(P){xt.equals(P)===!1&&(r.viewport(P.x,P.y,P.z,P.w),xt.copy(P))}function fe(P,st){let rt=u.get(st);rt===void 0&&(rt=new WeakMap,u.set(st,rt));let Tt=rt.get(P);Tt===void 0&&(Tt=r.getUniformBlockIndex(st,P.name),rt.set(P,Tt))}function Ht(P,st){let Tt=u.get(st).get(P);h.get(st)!==Tt&&(r.uniformBlockBinding(st,Tt,P.__bindingPointIndex),h.set(st,Tt))}function nt(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),n===!0&&(r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null)),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),d={},tt=null,ht={},f={},g=new WeakMap,_=[],m=null,p=!1,x=null,y=null,T=null,C=null,A=null,R=null,D=null,M=new yt(0,0,0),E=0,z=!1,V=null,et=null,L=null,U=null,G=null,ct.set(0,0,r.canvas.width,r.canvas.height),xt.set(0,0,r.canvas.width,r.canvas.height),a.reset(),c.reset(),l.reset()}return{buffers:{color:a,depth:c,stencil:l},enable:Ut,disable:Et,bindFramebuffer:Yt,drawBuffers:N,useProgram:Fe,setBlending:ft,setMaterial:le,setFlipSided:Ot,setCullFace:w,setLineWidth:v,setPolygonOffset:O,setScissorTest:j,activeTexture:J,bindTexture:Q,unbindTexture:pt,compressedTexImage2D:ot,compressedTexImage3D:ut,texImage2D:vt,texImage3D:dt,updateUBOMapping:fe,uniformBlockBinding:Ht,texStorage2D:Wt,texStorage3D:Rt,texSubImage2D:wt,texSubImage3D:Bt,compressedTexSubImage2D:$,compressedTexSubImage3D:Qt,scissor:Nt,viewport:Kt,reset:nt}}function og(r,t,e,n,i,s,o){let a=i.isWebGL2,c=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(w,v){return f?new OffscreenCanvas(w,v):Or("canvas")}function _(w,v,O,j){let J=1;if((w.width>j||w.height>j)&&(J=j/Math.max(w.width,w.height)),J<1||v===!0)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap){let Q=v?Ua:Math.floor,pt=Q(J*w.width),ot=Q(J*w.height);u===void 0&&(u=g(pt,ot));let ut=O?g(pt,ot):u;return ut.width=pt,ut.height=ot,ut.getContext("2d").drawImage(w,0,0,pt,ot),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+w.width+"x"+w.height+") to ("+pt+"x"+ot+")."),ut}else return"data"in w&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+w.width+"x"+w.height+")."),w;return w}function m(w){return Tl(w.width)&&Tl(w.height)}function p(w){return a?!1:w.wrapS!==hn||w.wrapT!==hn||w.minFilter!==He&&w.minFilter!==Qe}function x(w,v){return w.generateMipmaps&&v&&w.minFilter!==He&&w.minFilter!==Qe}function y(w){r.generateMipmap(w)}function T(w,v,O,j,J=!1){if(a===!1)return v;if(w!==null){if(r[w]!==void 0)return r[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let Q=v;if(v===r.RED&&(O===r.FLOAT&&(Q=r.R32F),O===r.HALF_FLOAT&&(Q=r.R16F),O===r.UNSIGNED_BYTE&&(Q=r.R8)),v===r.RED_INTEGER&&(O===r.UNSIGNED_BYTE&&(Q=r.R8UI),O===r.UNSIGNED_SHORT&&(Q=r.R16UI),O===r.UNSIGNED_INT&&(Q=r.R32UI),O===r.BYTE&&(Q=r.R8I),O===r.SHORT&&(Q=r.R16I),O===r.INT&&(Q=r.R32I)),v===r.RG&&(O===r.FLOAT&&(Q=r.RG32F),O===r.HALF_FLOAT&&(Q=r.RG16F),O===r.UNSIGNED_BYTE&&(Q=r.RG8)),v===r.RGBA){let pt=J?Ir:te.getTransfer(j);O===r.FLOAT&&(Q=r.RGBA32F),O===r.HALF_FLOAT&&(Q=r.RGBA16F),O===r.UNSIGNED_BYTE&&(Q=pt===ae?r.SRGB8_ALPHA8:r.RGBA8),O===r.UNSIGNED_SHORT_4_4_4_4&&(Q=r.RGBA4),O===r.UNSIGNED_SHORT_5_5_5_1&&(Q=r.RGB5_A1)}return(Q===r.R16F||Q===r.R32F||Q===r.RG16F||Q===r.RG32F||Q===r.RGBA16F||Q===r.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function C(w,v,O){return x(w,O)===!0||w.isFramebufferTexture&&w.minFilter!==He&&w.minFilter!==Qe?Math.log2(Math.max(v.width,v.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?v.mipmaps.length:1}function A(w){return w===He||w===$c||w===Go?r.NEAREST:r.LINEAR}function R(w){let v=w.target;v.removeEventListener("dispose",R),M(v),v.isVideoTexture&&h.delete(v)}function D(w){let v=w.target;v.removeEventListener("dispose",D),z(v)}function M(w){let v=n.get(w);if(v.__webglInit===void 0)return;let O=w.source,j=d.get(O);if(j){let J=j[v.__cacheKey];J.usedTimes--,J.usedTimes===0&&E(w),Object.keys(j).length===0&&d.delete(O)}n.remove(w)}function E(w){let v=n.get(w);r.deleteTexture(v.__webglTexture);let O=w.source,j=d.get(O);delete j[v.__cacheKey],o.memory.textures--}function z(w){let v=w.texture,O=n.get(w),j=n.get(v);if(j.__webglTexture!==void 0&&(r.deleteTexture(j.__webglTexture),o.memory.textures--),w.depthTexture&&w.depthTexture.dispose(),w.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(O.__webglFramebuffer[J]))for(let Q=0;Q<O.__webglFramebuffer[J].length;Q++)r.deleteFramebuffer(O.__webglFramebuffer[J][Q]);else r.deleteFramebuffer(O.__webglFramebuffer[J]);O.__webglDepthbuffer&&r.deleteRenderbuffer(O.__webglDepthbuffer[J])}else{if(Array.isArray(O.__webglFramebuffer))for(let J=0;J<O.__webglFramebuffer.length;J++)r.deleteFramebuffer(O.__webglFramebuffer[J]);else r.deleteFramebuffer(O.__webglFramebuffer);if(O.__webglDepthbuffer&&r.deleteRenderbuffer(O.__webglDepthbuffer),O.__webglMultisampledFramebuffer&&r.deleteFramebuffer(O.__webglMultisampledFramebuffer),O.__webglColorRenderbuffer)for(let J=0;J<O.__webglColorRenderbuffer.length;J++)O.__webglColorRenderbuffer[J]&&r.deleteRenderbuffer(O.__webglColorRenderbuffer[J]);O.__webglDepthRenderbuffer&&r.deleteRenderbuffer(O.__webglDepthRenderbuffer)}if(w.isWebGLMultipleRenderTargets)for(let J=0,Q=v.length;J<Q;J++){let pt=n.get(v[J]);pt.__webglTexture&&(r.deleteTexture(pt.__webglTexture),o.memory.textures--),n.remove(v[J])}n.remove(v),n.remove(w)}let V=0;function et(){V=0}function L(){let w=V;return w>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+i.maxTextures),V+=1,w}function U(w){let v=[];return v.push(w.wrapS),v.push(w.wrapT),v.push(w.wrapR||0),v.push(w.magFilter),v.push(w.minFilter),v.push(w.anisotropy),v.push(w.internalFormat),v.push(w.format),v.push(w.type),v.push(w.generateMipmaps),v.push(w.premultiplyAlpha),v.push(w.flipY),v.push(w.unpackAlignment),v.push(w.colorSpace),v.join()}function G(w,v){let O=n.get(w);if(w.isVideoTexture&&le(w),w.isRenderTargetTexture===!1&&w.version>0&&O.__version!==w.version){let j=w.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ct(O,w,v);return}}e.bindTexture(r.TEXTURE_2D,O.__webglTexture,r.TEXTURE0+v)}function Y(w,v){let O=n.get(w);if(w.version>0&&O.__version!==w.version){ct(O,w,v);return}e.bindTexture(r.TEXTURE_2D_ARRAY,O.__webglTexture,r.TEXTURE0+v)}function q(w,v){let O=n.get(w);if(w.version>0&&O.__version!==w.version){ct(O,w,v);return}e.bindTexture(r.TEXTURE_3D,O.__webglTexture,r.TEXTURE0+v)}function W(w,v){let O=n.get(w);if(w.version>0&&O.__version!==w.version){xt(O,w,v);return}e.bindTexture(r.TEXTURE_CUBE_MAP,O.__webglTexture,r.TEXTURE0+v)}let K={[Is]:r.REPEAT,[hn]:r.CLAMP_TO_EDGE,[La]:r.MIRRORED_REPEAT},tt={[He]:r.NEAREST,[$c]:r.NEAREST_MIPMAP_NEAREST,[Go]:r.NEAREST_MIPMAP_LINEAR,[Qe]:r.LINEAR,[ju]:r.LINEAR_MIPMAP_NEAREST,[Ds]:r.LINEAR_MIPMAP_LINEAR},ht={[hd]:r.NEVER,[gd]:r.ALWAYS,[ud]:r.LESS,[Nh]:r.LEQUAL,[dd]:r.EQUAL,[md]:r.GEQUAL,[fd]:r.GREATER,[pd]:r.NOTEQUAL};function H(w,v,O){if(O?(r.texParameteri(w,r.TEXTURE_WRAP_S,K[v.wrapS]),r.texParameteri(w,r.TEXTURE_WRAP_T,K[v.wrapT]),(w===r.TEXTURE_3D||w===r.TEXTURE_2D_ARRAY)&&r.texParameteri(w,r.TEXTURE_WRAP_R,K[v.wrapR]),r.texParameteri(w,r.TEXTURE_MAG_FILTER,tt[v.magFilter]),r.texParameteri(w,r.TEXTURE_MIN_FILTER,tt[v.minFilter])):(r.texParameteri(w,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(w,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE),(w===r.TEXTURE_3D||w===r.TEXTURE_2D_ARRAY)&&r.texParameteri(w,r.TEXTURE_WRAP_R,r.CLAMP_TO_EDGE),(v.wrapS!==hn||v.wrapT!==hn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),r.texParameteri(w,r.TEXTURE_MAG_FILTER,A(v.magFilter)),r.texParameteri(w,r.TEXTURE_MIN_FILTER,A(v.minFilter)),v.minFilter!==He&&v.minFilter!==Qe&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),v.compareFunction&&(r.texParameteri(w,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(w,r.TEXTURE_COMPARE_FUNC,ht[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){let j=t.get("EXT_texture_filter_anisotropic");if(v.magFilter===He||v.minFilter!==Go&&v.minFilter!==Ds||v.type===Kn&&t.has("OES_texture_float_linear")===!1||a===!1&&v.type===Us&&t.has("OES_texture_half_float_linear")===!1)return;(v.anisotropy>1||n.get(v).__currentAnisotropy)&&(r.texParameterf(w,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,i.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy)}}function Z(w,v){let O=!1;w.__webglInit===void 0&&(w.__webglInit=!0,v.addEventListener("dispose",R));let j=v.source,J=d.get(j);J===void 0&&(J={},d.set(j,J));let Q=U(v);if(Q!==w.__cacheKey){J[Q]===void 0&&(J[Q]={texture:r.createTexture(),usedTimes:0},o.memory.textures++,O=!0),J[Q].usedTimes++;let pt=J[w.__cacheKey];pt!==void 0&&(J[w.__cacheKey].usedTimes--,pt.usedTimes===0&&E(v)),w.__cacheKey=Q,w.__webglTexture=J[Q].texture}return O}function ct(w,v,O){let j=r.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(j=r.TEXTURE_2D_ARRAY),v.isData3DTexture&&(j=r.TEXTURE_3D);let J=Z(w,v),Q=v.source;e.bindTexture(j,w.__webglTexture,r.TEXTURE0+O);let pt=n.get(Q);if(Q.version!==pt.__version||J===!0){e.activeTexture(r.TEXTURE0+O);let ot=te.getPrimaries(te.workingColorSpace),ut=v.colorSpace===tn?null:te.getPrimaries(v.colorSpace),wt=v.colorSpace===tn||ot===ut?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,v.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,v.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,wt);let Bt=p(v)&&m(v.image)===!1,$=_(v.image,Bt,!1,i.maxTextureSize);$=Ot(v,$);let Qt=m($)||a,Wt=s.convert(v.format,v.colorSpace),Rt=s.convert(v.type),vt=T(v.internalFormat,Wt,Rt,v.colorSpace,v.isVideoTexture);H(j,v,Qt);let dt,Nt=v.mipmaps,Kt=a&&v.isVideoTexture!==!0&&vt!==Ih,fe=pt.__version===void 0||J===!0,Ht=C(v,$,Qt);if(v.isDepthTexture)vt=r.DEPTH_COMPONENT,a?v.type===Kn?vt=r.DEPTH_COMPONENT32F:v.type===Jn?vt=r.DEPTH_COMPONENT24:v.type===vi?vt=r.DEPTH24_STENCIL8:vt=r.DEPTH_COMPONENT16:v.type===Kn&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),v.format===Mi&&vt===r.DEPTH_COMPONENT&&v.type!==Sc&&v.type!==Jn&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),v.type=Jn,Rt=s.convert(v.type)),v.format===ss&&vt===r.DEPTH_COMPONENT&&(vt=r.DEPTH_STENCIL,v.type!==vi&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),v.type=vi,Rt=s.convert(v.type))),fe&&(Kt?e.texStorage2D(r.TEXTURE_2D,1,vt,$.width,$.height):e.texImage2D(r.TEXTURE_2D,0,vt,$.width,$.height,0,Wt,Rt,null));else if(v.isDataTexture)if(Nt.length>0&&Qt){Kt&&fe&&e.texStorage2D(r.TEXTURE_2D,Ht,vt,Nt[0].width,Nt[0].height);for(let nt=0,P=Nt.length;nt<P;nt++)dt=Nt[nt],Kt?e.texSubImage2D(r.TEXTURE_2D,nt,0,0,dt.width,dt.height,Wt,Rt,dt.data):e.texImage2D(r.TEXTURE_2D,nt,vt,dt.width,dt.height,0,Wt,Rt,dt.data);v.generateMipmaps=!1}else Kt?(fe&&e.texStorage2D(r.TEXTURE_2D,Ht,vt,$.width,$.height),e.texSubImage2D(r.TEXTURE_2D,0,0,0,$.width,$.height,Wt,Rt,$.data)):e.texImage2D(r.TEXTURE_2D,0,vt,$.width,$.height,0,Wt,Rt,$.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){Kt&&fe&&e.texStorage3D(r.TEXTURE_2D_ARRAY,Ht,vt,Nt[0].width,Nt[0].height,$.depth);for(let nt=0,P=Nt.length;nt<P;nt++)dt=Nt[nt],v.format!==un?Wt!==null?Kt?e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,nt,0,0,0,dt.width,dt.height,$.depth,Wt,dt.data,0,0):e.compressedTexImage3D(r.TEXTURE_2D_ARRAY,nt,vt,dt.width,dt.height,$.depth,0,dt.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Kt?e.texSubImage3D(r.TEXTURE_2D_ARRAY,nt,0,0,0,dt.width,dt.height,$.depth,Wt,Rt,dt.data):e.texImage3D(r.TEXTURE_2D_ARRAY,nt,vt,dt.width,dt.height,$.depth,0,Wt,Rt,dt.data)}else{Kt&&fe&&e.texStorage2D(r.TEXTURE_2D,Ht,vt,Nt[0].width,Nt[0].height);for(let nt=0,P=Nt.length;nt<P;nt++)dt=Nt[nt],v.format!==un?Wt!==null?Kt?e.compressedTexSubImage2D(r.TEXTURE_2D,nt,0,0,dt.width,dt.height,Wt,dt.data):e.compressedTexImage2D(r.TEXTURE_2D,nt,vt,dt.width,dt.height,0,dt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Kt?e.texSubImage2D(r.TEXTURE_2D,nt,0,0,dt.width,dt.height,Wt,Rt,dt.data):e.texImage2D(r.TEXTURE_2D,nt,vt,dt.width,dt.height,0,Wt,Rt,dt.data)}else if(v.isDataArrayTexture)Kt?(fe&&e.texStorage3D(r.TEXTURE_2D_ARRAY,Ht,vt,$.width,$.height,$.depth),e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,$.width,$.height,$.depth,Wt,Rt,$.data)):e.texImage3D(r.TEXTURE_2D_ARRAY,0,vt,$.width,$.height,$.depth,0,Wt,Rt,$.data);else if(v.isData3DTexture)Kt?(fe&&e.texStorage3D(r.TEXTURE_3D,Ht,vt,$.width,$.height,$.depth),e.texSubImage3D(r.TEXTURE_3D,0,0,0,0,$.width,$.height,$.depth,Wt,Rt,$.data)):e.texImage3D(r.TEXTURE_3D,0,vt,$.width,$.height,$.depth,0,Wt,Rt,$.data);else if(v.isFramebufferTexture){if(fe)if(Kt)e.texStorage2D(r.TEXTURE_2D,Ht,vt,$.width,$.height);else{let nt=$.width,P=$.height;for(let st=0;st<Ht;st++)e.texImage2D(r.TEXTURE_2D,st,vt,nt,P,0,Wt,Rt,null),nt>>=1,P>>=1}}else if(Nt.length>0&&Qt){Kt&&fe&&e.texStorage2D(r.TEXTURE_2D,Ht,vt,Nt[0].width,Nt[0].height);for(let nt=0,P=Nt.length;nt<P;nt++)dt=Nt[nt],Kt?e.texSubImage2D(r.TEXTURE_2D,nt,0,0,Wt,Rt,dt):e.texImage2D(r.TEXTURE_2D,nt,vt,Wt,Rt,dt);v.generateMipmaps=!1}else Kt?(fe&&e.texStorage2D(r.TEXTURE_2D,Ht,vt,$.width,$.height),e.texSubImage2D(r.TEXTURE_2D,0,0,0,Wt,Rt,$)):e.texImage2D(r.TEXTURE_2D,0,vt,Wt,Rt,$);x(v,Qt)&&y(j),pt.__version=Q.version,v.onUpdate&&v.onUpdate(v)}w.__version=v.version}function xt(w,v,O){if(v.image.length!==6)return;let j=Z(w,v),J=v.source;e.bindTexture(r.TEXTURE_CUBE_MAP,w.__webglTexture,r.TEXTURE0+O);let Q=n.get(J);if(J.version!==Q.__version||j===!0){e.activeTexture(r.TEXTURE0+O);let pt=te.getPrimaries(te.workingColorSpace),ot=v.colorSpace===tn?null:te.getPrimaries(v.colorSpace),ut=v.colorSpace===tn||pt===ot?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,v.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,v.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,ut);let wt=v.isCompressedTexture||v.image[0].isCompressedTexture,Bt=v.image[0]&&v.image[0].isDataTexture,$=[];for(let nt=0;nt<6;nt++)!wt&&!Bt?$[nt]=_(v.image[nt],!1,!0,i.maxCubemapSize):$[nt]=Bt?v.image[nt].image:v.image[nt],$[nt]=Ot(v,$[nt]);let Qt=$[0],Wt=m(Qt)||a,Rt=s.convert(v.format,v.colorSpace),vt=s.convert(v.type),dt=T(v.internalFormat,Rt,vt,v.colorSpace),Nt=a&&v.isVideoTexture!==!0,Kt=Q.__version===void 0||j===!0,fe=C(v,Qt,Wt);H(r.TEXTURE_CUBE_MAP,v,Wt);let Ht;if(wt){Nt&&Kt&&e.texStorage2D(r.TEXTURE_CUBE_MAP,fe,dt,Qt.width,Qt.height);for(let nt=0;nt<6;nt++){Ht=$[nt].mipmaps;for(let P=0;P<Ht.length;P++){let st=Ht[P];v.format!==un?Rt!==null?Nt?e.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+nt,P,0,0,st.width,st.height,Rt,st.data):e.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+nt,P,dt,st.width,st.height,0,st.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Nt?e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+nt,P,0,0,st.width,st.height,Rt,vt,st.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+nt,P,dt,st.width,st.height,0,Rt,vt,st.data)}}}else{Ht=v.mipmaps,Nt&&Kt&&(Ht.length>0&&fe++,e.texStorage2D(r.TEXTURE_CUBE_MAP,fe,dt,$[0].width,$[0].height));for(let nt=0;nt<6;nt++)if(Bt){Nt?e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,$[nt].width,$[nt].height,Rt,vt,$[nt].data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,dt,$[nt].width,$[nt].height,0,Rt,vt,$[nt].data);for(let P=0;P<Ht.length;P++){let rt=Ht[P].image[nt].image;Nt?e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+nt,P+1,0,0,rt.width,rt.height,Rt,vt,rt.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+nt,P+1,dt,rt.width,rt.height,0,Rt,vt,rt.data)}}else{Nt?e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,Rt,vt,$[nt]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,dt,Rt,vt,$[nt]);for(let P=0;P<Ht.length;P++){let st=Ht[P];Nt?e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+nt,P+1,0,0,Rt,vt,st.image[nt]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+nt,P+1,dt,Rt,vt,st.image[nt])}}}x(v,Wt)&&y(r.TEXTURE_CUBE_MAP),Q.__version=J.version,v.onUpdate&&v.onUpdate(v)}w.__version=v.version}function gt(w,v,O,j,J,Q){let pt=s.convert(O.format,O.colorSpace),ot=s.convert(O.type),ut=T(O.internalFormat,pt,ot,O.colorSpace);if(!n.get(v).__hasExternalTextures){let Bt=Math.max(1,v.width>>Q),$=Math.max(1,v.height>>Q);J===r.TEXTURE_3D||J===r.TEXTURE_2D_ARRAY?e.texImage3D(J,Q,ut,Bt,$,v.depth,0,pt,ot,null):e.texImage2D(J,Q,ut,Bt,$,0,pt,ot,null)}e.bindFramebuffer(r.FRAMEBUFFER,w),ft(v)?c.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,j,J,n.get(O).__webglTexture,0,Ct(v)):(J===r.TEXTURE_2D||J>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,j,J,n.get(O).__webglTexture,Q),e.bindFramebuffer(r.FRAMEBUFFER,null)}function It(w,v,O){if(r.bindRenderbuffer(r.RENDERBUFFER,w),v.depthBuffer&&!v.stencilBuffer){let j=a===!0?r.DEPTH_COMPONENT24:r.DEPTH_COMPONENT16;if(O||ft(v)){let J=v.depthTexture;J&&J.isDepthTexture&&(J.type===Kn?j=r.DEPTH_COMPONENT32F:J.type===Jn&&(j=r.DEPTH_COMPONENT24));let Q=Ct(v);ft(v)?c.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Q,j,v.width,v.height):r.renderbufferStorageMultisample(r.RENDERBUFFER,Q,j,v.width,v.height)}else r.renderbufferStorage(r.RENDERBUFFER,j,v.width,v.height);r.framebufferRenderbuffer(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.RENDERBUFFER,w)}else if(v.depthBuffer&&v.stencilBuffer){let j=Ct(v);O&&ft(v)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,j,r.DEPTH24_STENCIL8,v.width,v.height):ft(v)?c.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,j,r.DEPTH24_STENCIL8,v.width,v.height):r.renderbufferStorage(r.RENDERBUFFER,r.DEPTH_STENCIL,v.width,v.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.RENDERBUFFER,w)}else{let j=v.isWebGLMultipleRenderTargets===!0?v.texture:[v.texture];for(let J=0;J<j.length;J++){let Q=j[J],pt=s.convert(Q.format,Q.colorSpace),ot=s.convert(Q.type),ut=T(Q.internalFormat,pt,ot,Q.colorSpace),wt=Ct(v);O&&ft(v)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,wt,ut,v.width,v.height):ft(v)?c.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,wt,ut,v.width,v.height):r.renderbufferStorage(r.RENDERBUFFER,ut,v.width,v.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function Ut(w,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(r.FRAMEBUFFER,w),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(v.depthTexture).__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),G(v.depthTexture,0);let j=n.get(v.depthTexture).__webglTexture,J=Ct(v);if(v.depthTexture.format===Mi)ft(v)?c.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,j,0,J):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,j,0);else if(v.depthTexture.format===ss)ft(v)?c.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,j,0,J):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,j,0);else throw new Error("Unknown depthTexture format")}function Et(w){let v=n.get(w),O=w.isWebGLCubeRenderTarget===!0;if(w.depthTexture&&!v.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");Ut(v.__webglFramebuffer,w)}else if(O){v.__webglDepthbuffer=[];for(let j=0;j<6;j++)e.bindFramebuffer(r.FRAMEBUFFER,v.__webglFramebuffer[j]),v.__webglDepthbuffer[j]=r.createRenderbuffer(),It(v.__webglDepthbuffer[j],w,!1)}else e.bindFramebuffer(r.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer=r.createRenderbuffer(),It(v.__webglDepthbuffer,w,!1);e.bindFramebuffer(r.FRAMEBUFFER,null)}function Yt(w,v,O){let j=n.get(w);v!==void 0&&gt(j.__webglFramebuffer,w,w.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),O!==void 0&&Et(w)}function N(w){let v=w.texture,O=n.get(w),j=n.get(v);w.addEventListener("dispose",D),w.isWebGLMultipleRenderTargets!==!0&&(j.__webglTexture===void 0&&(j.__webglTexture=r.createTexture()),j.__version=v.version,o.memory.textures++);let J=w.isWebGLCubeRenderTarget===!0,Q=w.isWebGLMultipleRenderTargets===!0,pt=m(w)||a;if(J){O.__webglFramebuffer=[];for(let ot=0;ot<6;ot++)if(a&&v.mipmaps&&v.mipmaps.length>0){O.__webglFramebuffer[ot]=[];for(let ut=0;ut<v.mipmaps.length;ut++)O.__webglFramebuffer[ot][ut]=r.createFramebuffer()}else O.__webglFramebuffer[ot]=r.createFramebuffer()}else{if(a&&v.mipmaps&&v.mipmaps.length>0){O.__webglFramebuffer=[];for(let ot=0;ot<v.mipmaps.length;ot++)O.__webglFramebuffer[ot]=r.createFramebuffer()}else O.__webglFramebuffer=r.createFramebuffer();if(Q)if(i.drawBuffers){let ot=w.texture;for(let ut=0,wt=ot.length;ut<wt;ut++){let Bt=n.get(ot[ut]);Bt.__webglTexture===void 0&&(Bt.__webglTexture=r.createTexture(),o.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&w.samples>0&&ft(w)===!1){let ot=Q?v:[v];O.__webglMultisampledFramebuffer=r.createFramebuffer(),O.__webglColorRenderbuffer=[],e.bindFramebuffer(r.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let ut=0;ut<ot.length;ut++){let wt=ot[ut];O.__webglColorRenderbuffer[ut]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,O.__webglColorRenderbuffer[ut]);let Bt=s.convert(wt.format,wt.colorSpace),$=s.convert(wt.type),Qt=T(wt.internalFormat,Bt,$,wt.colorSpace,w.isXRRenderTarget===!0),Wt=Ct(w);r.renderbufferStorageMultisample(r.RENDERBUFFER,Wt,Qt,w.width,w.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ut,r.RENDERBUFFER,O.__webglColorRenderbuffer[ut])}r.bindRenderbuffer(r.RENDERBUFFER,null),w.depthBuffer&&(O.__webglDepthRenderbuffer=r.createRenderbuffer(),It(O.__webglDepthRenderbuffer,w,!0)),e.bindFramebuffer(r.FRAMEBUFFER,null)}}if(J){e.bindTexture(r.TEXTURE_CUBE_MAP,j.__webglTexture),H(r.TEXTURE_CUBE_MAP,v,pt);for(let ot=0;ot<6;ot++)if(a&&v.mipmaps&&v.mipmaps.length>0)for(let ut=0;ut<v.mipmaps.length;ut++)gt(O.__webglFramebuffer[ot][ut],w,v,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+ot,ut);else gt(O.__webglFramebuffer[ot],w,v,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0);x(v,pt)&&y(r.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Q){let ot=w.texture;for(let ut=0,wt=ot.length;ut<wt;ut++){let Bt=ot[ut],$=n.get(Bt);e.bindTexture(r.TEXTURE_2D,$.__webglTexture),H(r.TEXTURE_2D,Bt,pt),gt(O.__webglFramebuffer,w,Bt,r.COLOR_ATTACHMENT0+ut,r.TEXTURE_2D,0),x(Bt,pt)&&y(r.TEXTURE_2D)}e.unbindTexture()}else{let ot=r.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(a?ot=w.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture(ot,j.__webglTexture),H(ot,v,pt),a&&v.mipmaps&&v.mipmaps.length>0)for(let ut=0;ut<v.mipmaps.length;ut++)gt(O.__webglFramebuffer[ut],w,v,r.COLOR_ATTACHMENT0,ot,ut);else gt(O.__webglFramebuffer,w,v,r.COLOR_ATTACHMENT0,ot,0);x(v,pt)&&y(ot),e.unbindTexture()}w.depthBuffer&&Et(w)}function Fe(w){let v=m(w)||a,O=w.isWebGLMultipleRenderTargets===!0?w.texture:[w.texture];for(let j=0,J=O.length;j<J;j++){let Q=O[j];if(x(Q,v)){let pt=w.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:r.TEXTURE_2D,ot=n.get(Q).__webglTexture;e.bindTexture(pt,ot),y(pt),e.unbindTexture()}}}function Mt(w){if(a&&w.samples>0&&ft(w)===!1){let v=w.isWebGLMultipleRenderTargets?w.texture:[w.texture],O=w.width,j=w.height,J=r.COLOR_BUFFER_BIT,Q=[],pt=w.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ot=n.get(w),ut=w.isWebGLMultipleRenderTargets===!0;if(ut)for(let wt=0;wt<v.length;wt++)e.bindFramebuffer(r.FRAMEBUFFER,ot.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+wt,r.RENDERBUFFER,null),e.bindFramebuffer(r.FRAMEBUFFER,ot.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+wt,r.TEXTURE_2D,null,0);e.bindFramebuffer(r.READ_FRAMEBUFFER,ot.__webglMultisampledFramebuffer),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,ot.__webglFramebuffer);for(let wt=0;wt<v.length;wt++){Q.push(r.COLOR_ATTACHMENT0+wt),w.depthBuffer&&Q.push(pt);let Bt=ot.__ignoreDepthValues!==void 0?ot.__ignoreDepthValues:!1;if(Bt===!1&&(w.depthBuffer&&(J|=r.DEPTH_BUFFER_BIT),w.stencilBuffer&&(J|=r.STENCIL_BUFFER_BIT)),ut&&r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,ot.__webglColorRenderbuffer[wt]),Bt===!0&&(r.invalidateFramebuffer(r.READ_FRAMEBUFFER,[pt]),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[pt])),ut){let $=n.get(v[wt]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,$,0)}r.blitFramebuffer(0,0,O,j,0,0,O,j,J,r.NEAREST),l&&r.invalidateFramebuffer(r.READ_FRAMEBUFFER,Q)}if(e.bindFramebuffer(r.READ_FRAMEBUFFER,null),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),ut)for(let wt=0;wt<v.length;wt++){e.bindFramebuffer(r.FRAMEBUFFER,ot.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+wt,r.RENDERBUFFER,ot.__webglColorRenderbuffer[wt]);let Bt=n.get(v[wt]).__webglTexture;e.bindFramebuffer(r.FRAMEBUFFER,ot.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+wt,r.TEXTURE_2D,Bt,0)}e.bindFramebuffer(r.DRAW_FRAMEBUFFER,ot.__webglMultisampledFramebuffer)}}function Ct(w){return Math.min(i.maxSamples,w.samples)}function ft(w){let v=n.get(w);return a&&w.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function le(w){let v=o.render.frame;h.get(w)!==v&&(h.set(w,v),w.update())}function Ot(w,v){let O=w.colorSpace,j=w.format,J=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||w.format===Da||O!==On&&O!==tn&&(te.getTransfer(O)===ae?a===!1?t.has("EXT_sRGB")===!0&&j===un?(w.format=Da,w.minFilter=Qe,w.generateMipmaps=!1):v=Br.sRGBToLinear(v):(j!==un||J!==ti)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),v}this.allocateTextureUnit=L,this.resetTextureUnits=et,this.setTexture2D=G,this.setTexture2DArray=Y,this.setTexture3D=q,this.setTextureCube=W,this.rebindTextures=Yt,this.setupRenderTarget=N,this.updateRenderTargetMipmap=Fe,this.updateMultisampleRenderTarget=Mt,this.setupDepthRenderbuffer=Et,this.setupFrameBufferTexture=gt,this.useMultisampledRTT=ft}function ag(r,t,e){let n=e.isWebGL2;function i(s,o=tn){let a,c=te.getTransfer(o);if(s===ti)return r.UNSIGNED_BYTE;if(s===Ah)return r.UNSIGNED_SHORT_4_4_4_4;if(s===Rh)return r.UNSIGNED_SHORT_5_5_5_1;if(s===Qu)return r.BYTE;if(s===td)return r.SHORT;if(s===Sc)return r.UNSIGNED_SHORT;if(s===Th)return r.INT;if(s===Jn)return r.UNSIGNED_INT;if(s===Kn)return r.FLOAT;if(s===Us)return n?r.HALF_FLOAT:(a=t.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(s===ed)return r.ALPHA;if(s===un)return r.RGBA;if(s===nd)return r.LUMINANCE;if(s===id)return r.LUMINANCE_ALPHA;if(s===Mi)return r.DEPTH_COMPONENT;if(s===ss)return r.DEPTH_STENCIL;if(s===Da)return a=t.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(s===sd)return r.RED;if(s===Ch)return r.RED_INTEGER;if(s===rd)return r.RG;if(s===Ph)return r.RG_INTEGER;if(s===Lh)return r.RGBA_INTEGER;if(s===Wo||s===Xo||s===qo||s===Yo)if(c===ae)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(s===Wo)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===Xo)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===qo)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===Yo)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(s===Wo)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===Xo)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===qo)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===Yo)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===Jc||s===Kc||s===jc||s===Qc)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(s===Jc)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===Kc)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===jc)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===Qc)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===Ih)return a=t.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(s===tl||s===el)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(s===tl)return c===ae?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(s===el)return c===ae?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(s===nl||s===il||s===sl||s===rl||s===ol||s===al||s===cl||s===ll||s===hl||s===ul||s===dl||s===fl||s===pl||s===ml)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(s===nl)return c===ae?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===il)return c===ae?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===sl)return c===ae?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===rl)return c===ae?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===ol)return c===ae?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===al)return c===ae?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===cl)return c===ae?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===ll)return c===ae?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===hl)return c===ae?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===ul)return c===ae?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===dl)return c===ae?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===fl)return c===ae?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===pl)return c===ae?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===ml)return c===ae?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===Zo||s===gl||s===_l)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(s===Zo)return c===ae?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===gl)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===_l)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===od||s===xl||s===yl||s===vl)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(s===Zo)return a.COMPRESSED_RED_RGTC1_EXT;if(s===xl)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===yl)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===vl)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===vi?n?r.UNSIGNED_INT_24_8:(a=t.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):r[s]!==void 0?r[s]:null}return{convert:i}}var Za=class extends Re{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},_t=class extends de{constructor(){super(),this.isGroup=!0,this.type="Group"}},cg={type:"move"},Cs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new _t,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new _t,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new S,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new S),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new _t,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new S,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new S),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,s=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let _ of t.hand.values()){let m=e.getJointPose(_,n),p=this._getHandJoint(l,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;l.inputState.pinching&&d>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(cg)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new _t;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},$a=class extends ii{constructor(t,e){super();let n=this,i=null,s=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,g=null,_=e.getContextAttributes(),m=null,p=null,x=[],y=[],T=new at,C=null,A=new Re;A.layers.enable(1),A.viewport=new oe;let R=new Re;R.layers.enable(2),R.viewport=new oe;let D=[A,R],M=new Za;M.layers.enable(1),M.layers.enable(2);let E=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let Z=x[H];return Z===void 0&&(Z=new Cs,x[H]=Z),Z.getTargetRaySpace()},this.getControllerGrip=function(H){let Z=x[H];return Z===void 0&&(Z=new Cs,x[H]=Z),Z.getGripSpace()},this.getHand=function(H){let Z=x[H];return Z===void 0&&(Z=new Cs,x[H]=Z),Z.getHandSpace()};function V(H){let Z=y.indexOf(H.inputSource);if(Z===-1)return;let ct=x[Z];ct!==void 0&&(ct.update(H.inputSource,H.frame,l||o),ct.dispatchEvent({type:H.type,data:H.inputSource}))}function et(){i.removeEventListener("select",V),i.removeEventListener("selectstart",V),i.removeEventListener("selectend",V),i.removeEventListener("squeeze",V),i.removeEventListener("squeezestart",V),i.removeEventListener("squeezeend",V),i.removeEventListener("end",et),i.removeEventListener("inputsourceschange",L);for(let H=0;H<x.length;H++){let Z=y[H];Z!==null&&(y[H]=null,x[H].disconnect(Z))}E=null,z=null,t.setRenderTarget(m),f=null,d=null,u=null,i=null,p=null,ht.stop(),n.isPresenting=!1,t.setPixelRatio(C),t.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){s=H,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){a=H,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(H){l=H},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(H){if(i=H,i!==null){if(m=t.getRenderTarget(),i.addEventListener("select",V),i.addEventListener("selectstart",V),i.addEventListener("selectend",V),i.addEventListener("squeeze",V),i.addEventListener("squeezestart",V),i.addEventListener("squeezeend",V),i.addEventListener("end",et),i.addEventListener("inputsourceschange",L),_.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(T),i.renderState.layers===void 0||t.capabilities.isWebGL2===!1){let Z={antialias:i.renderState.layers===void 0?_.antialias:!0,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(i,e,Z),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),p=new Bn(f.framebufferWidth,f.framebufferHeight,{format:un,type:ti,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil})}else{let Z=null,ct=null,xt=null;_.depth&&(xt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Z=_.stencil?ss:Mi,ct=_.stencil?vi:Jn);let gt={colorFormat:e.RGBA8,depthFormat:xt,scaleFactor:s};u=new XRWebGLBinding(i,e),d=u.createProjectionLayer(gt),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),p=new Bn(d.textureWidth,d.textureHeight,{format:un,type:ti,depthTexture:new Zr(d.textureWidth,d.textureHeight,ct,void 0,void 0,void 0,void 0,void 0,void 0,Z),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0});let It=t.properties.get(p);It.__ignoreDepthValues=d.ignoreDepthValues}p.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(a),ht.setContext(i),ht.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode};function L(H){for(let Z=0;Z<H.removed.length;Z++){let ct=H.removed[Z],xt=y.indexOf(ct);xt>=0&&(y[xt]=null,x[xt].disconnect(ct))}for(let Z=0;Z<H.added.length;Z++){let ct=H.added[Z],xt=y.indexOf(ct);if(xt===-1){for(let It=0;It<x.length;It++)if(It>=y.length){y.push(ct),xt=It;break}else if(y[It]===null){y[It]=ct,xt=It;break}if(xt===-1)break}let gt=x[xt];gt&&gt.connect(ct)}}let U=new S,G=new S;function Y(H,Z,ct){U.setFromMatrixPosition(Z.matrixWorld),G.setFromMatrixPosition(ct.matrixWorld);let xt=U.distanceTo(G),gt=Z.projectionMatrix.elements,It=ct.projectionMatrix.elements,Ut=gt[14]/(gt[10]-1),Et=gt[14]/(gt[10]+1),Yt=(gt[9]+1)/gt[5],N=(gt[9]-1)/gt[5],Fe=(gt[8]-1)/gt[0],Mt=(It[8]+1)/It[0],Ct=Ut*Fe,ft=Ut*Mt,le=xt/(-Fe+Mt),Ot=le*-Fe;Z.matrixWorld.decompose(H.position,H.quaternion,H.scale),H.translateX(Ot),H.translateZ(le),H.matrixWorld.compose(H.position,H.quaternion,H.scale),H.matrixWorldInverse.copy(H.matrixWorld).invert();let w=Ut+le,v=Et+le,O=Ct-Ot,j=ft+(xt-Ot),J=Yt*Et/v*w,Q=N*Et/v*w;H.projectionMatrix.makePerspective(O,j,J,Q,w,v),H.projectionMatrixInverse.copy(H.projectionMatrix).invert()}function q(H,Z){Z===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices(Z.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(i===null)return;M.near=R.near=A.near=H.near,M.far=R.far=A.far=H.far,(E!==M.near||z!==M.far)&&(i.updateRenderState({depthNear:M.near,depthFar:M.far}),E=M.near,z=M.far);let Z=H.parent,ct=M.cameras;q(M,Z);for(let xt=0;xt<ct.length;xt++)q(ct[xt],Z);ct.length===2?Y(M,A,R):M.projectionMatrix.copy(A.projectionMatrix),W(H,M,Z)};function W(H,Z,ct){ct===null?H.matrix.copy(Z.matrixWorld):(H.matrix.copy(ct.matrixWorld),H.matrix.invert(),H.matrix.multiply(Z.matrixWorld)),H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy(Z.projectionMatrix),H.projectionMatrixInverse.copy(Z.projectionMatrixInverse),H.isPerspectiveCamera&&(H.fov=Fr*2*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(H){c=H,d!==null&&(d.fixedFoveation=H),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=H)};let K=null;function tt(H,Z){if(h=Z.getViewerPose(l||o),g=Z,h!==null){let ct=h.views;f!==null&&(t.setRenderTargetFramebuffer(p,f.framebuffer),t.setRenderTarget(p));let xt=!1;ct.length!==M.cameras.length&&(M.cameras.length=0,xt=!0);for(let gt=0;gt<ct.length;gt++){let It=ct[gt],Ut=null;if(f!==null)Ut=f.getViewport(It);else{let Yt=u.getViewSubImage(d,It);Ut=Yt.viewport,gt===0&&(t.setRenderTargetTextures(p,Yt.colorTexture,d.ignoreDepthValues?void 0:Yt.depthStencilTexture),t.setRenderTarget(p))}let Et=D[gt];Et===void 0&&(Et=new Re,Et.layers.enable(gt),Et.viewport=new oe,D[gt]=Et),Et.matrix.fromArray(It.transform.matrix),Et.matrix.decompose(Et.position,Et.quaternion,Et.scale),Et.projectionMatrix.fromArray(It.projectionMatrix),Et.projectionMatrixInverse.copy(Et.projectionMatrix).invert(),Et.viewport.set(Ut.x,Ut.y,Ut.width,Ut.height),gt===0&&(M.matrix.copy(Et.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),xt===!0&&M.cameras.push(Et)}}for(let ct=0;ct<x.length;ct++){let xt=y[ct],gt=x[ct];xt!==null&&gt!==void 0&&gt.update(xt,Z,l||o)}K&&K(H,Z),Z.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Z}),g=null}let ht=new zh;ht.setAnimationLoop(tt),this.setAnimationLoop=function(H){K=H},this.dispose=function(){}}};function lg(r,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Bh(r)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,x,y,T){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),u(m,p)):p.isMeshPhongMaterial?(s(m,p),h(m,p)):p.isMeshStandardMaterial?(s(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,T)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),_(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,x,y):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Ge&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Ge&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let x=t.get(p).envMap;if(x&&(m.envMap.value=x,m.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap){m.lightMap.value=p.lightMap;let y=r._useLegacyLights===!0?Math.PI:1;m.lightMapIntensity.value=p.lightMapIntensity*y,e(p.lightMap,m.lightMapTransform)}p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,x,y){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*x,m.scale.value=y*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),t.get(p).envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,x){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ge&&m.clearcoatNormalScale.value.negate())),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){let x=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function hg(r,t,e,n){let i={},s={},o=[],a=e.isWebGL2?r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS):0;function c(x,y){let T=y.program;n.uniformBlockBinding(x,T)}function l(x,y){let T=i[x.id];T===void 0&&(g(x),T=h(x),i[x.id]=T,x.addEventListener("dispose",m));let C=y.program;n.updateUBOMapping(x,C);let A=t.render.frame;s[x.id]!==A&&(d(x),s[x.id]=A)}function h(x){let y=u();x.__bindingPointIndex=y;let T=r.createBuffer(),C=x.__size,A=x.usage;return r.bindBuffer(r.UNIFORM_BUFFER,T),r.bufferData(r.UNIFORM_BUFFER,C,A),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,y,T),T}function u(){for(let x=0;x<a;x++)if(o.indexOf(x)===-1)return o.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(x){let y=i[x.id],T=x.uniforms,C=x.__cache;r.bindBuffer(r.UNIFORM_BUFFER,y);for(let A=0,R=T.length;A<R;A++){let D=Array.isArray(T[A])?T[A]:[T[A]];for(let M=0,E=D.length;M<E;M++){let z=D[M];if(f(z,A,M,C)===!0){let V=z.__offset,et=Array.isArray(z.value)?z.value:[z.value],L=0;for(let U=0;U<et.length;U++){let G=et[U],Y=_(G);typeof G=="number"||typeof G=="boolean"?(z.__data[0]=G,r.bufferSubData(r.UNIFORM_BUFFER,V+L,z.__data)):G.isMatrix3?(z.__data[0]=G.elements[0],z.__data[1]=G.elements[1],z.__data[2]=G.elements[2],z.__data[3]=0,z.__data[4]=G.elements[3],z.__data[5]=G.elements[4],z.__data[6]=G.elements[5],z.__data[7]=0,z.__data[8]=G.elements[6],z.__data[9]=G.elements[7],z.__data[10]=G.elements[8],z.__data[11]=0):(G.toArray(z.__data,L),L+=Y.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,V,z.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function f(x,y,T,C){let A=x.value,R=y+"_"+T;if(C[R]===void 0)return typeof A=="number"||typeof A=="boolean"?C[R]=A:C[R]=A.clone(),!0;{let D=C[R];if(typeof A=="number"||typeof A=="boolean"){if(D!==A)return C[R]=A,!0}else if(D.equals(A)===!1)return D.copy(A),!0}return!1}function g(x){let y=x.uniforms,T=0,C=16;for(let R=0,D=y.length;R<D;R++){let M=Array.isArray(y[R])?y[R]:[y[R]];for(let E=0,z=M.length;E<z;E++){let V=M[E],et=Array.isArray(V.value)?V.value:[V.value];for(let L=0,U=et.length;L<U;L++){let G=et[L],Y=_(G),q=T%C;q!==0&&C-q<Y.boundary&&(T+=C-q),V.__data=new Float32Array(Y.storage/Float32Array.BYTES_PER_ELEMENT),V.__offset=T,T+=Y.storage}}}let A=T%C;return A>0&&(T+=C-A),x.__size=T,x.__cache={},this}function _(x){let y={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(y.boundary=4,y.storage=4):x.isVector2?(y.boundary=8,y.storage=8):x.isVector3||x.isColor?(y.boundary=16,y.storage=12):x.isVector4?(y.boundary=16,y.storage=16):x.isMatrix3?(y.boundary=48,y.storage=48):x.isMatrix4?(y.boundary=64,y.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),y}function m(x){let y=x.target;y.removeEventListener("dispose",m);let T=o.indexOf(y.__bindingPointIndex);o.splice(T,1),r.deleteBuffer(i[y.id]),delete i[y.id],delete s[y.id]}function p(){for(let x in i)r.deleteBuffer(i[x]);o=[],i={},s={}}return{bind:c,update:l,dispose:p}}var Os=class{constructor(t={}){let{canvas:e=xd(),context:n=null,depth:i=!0,stencil:s=!0,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=t;this.isWebGLRenderer=!0;let d;n!==null?d=n.getContextAttributes().alpha:d=o;let f=new Uint32Array(4),g=new Int32Array(4),_=null,m=null,p=[],x=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ue,this._useLegacyLights=!1,this.toneMapping=Qn,this.toneMappingExposure=1;let y=this,T=!1,C=0,A=0,R=null,D=-1,M=null,E=new oe,z=new oe,V=null,et=new yt(0),L=0,U=e.width,G=e.height,Y=1,q=null,W=null,K=new oe(0,0,U,G),tt=new oe(0,0,U,G),ht=!1,H=new Fs,Z=!1,ct=!1,xt=null,gt=new $t,It=new at,Ut=new S,Et={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Yt(){return R===null?Y:1}let N=n;function Fe(b,I){for(let B=0;B<b.length;B++){let k=b[B],F=e.getContext(k,I);if(F!==null)return F}return null}try{let b={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${vc}`),e.addEventListener("webglcontextlost",nt,!1),e.addEventListener("webglcontextrestored",P,!1),e.addEventListener("webglcontextcreationerror",st,!1),N===null){let I=["webgl2","webgl","experimental-webgl"];if(y.isWebGL1Renderer===!0&&I.shift(),N=Fe(I,b),N===null)throw Fe(I)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&N instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),N.getShaderPrecisionFormat===void 0&&(N.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let Mt,Ct,ft,le,Ot,w,v,O,j,J,Q,pt,ot,ut,wt,Bt,$,Qt,Wt,Rt,vt,dt,Nt,Kt;function fe(){Mt=new Cm(N),Ct=new bm(N,Mt,t),Mt.init(Ct),dt=new ag(N,Mt,Ct),ft=new rg(N,Mt,Ct),le=new Im(N),Ot=new Y0,w=new og(N,Mt,ft,Ot,Ct,dt,le),v=new Em(y),O=new Rm(y),j=new zd(N,Ct),Nt=new Mm(N,Mt,j,Ct),J=new Pm(N,j,le,Nt),Q=new Fm(N,J,j,le),Wt=new Nm(N,Ct,w),Bt=new wm(Ot),pt=new q0(y,v,O,Mt,Ct,Nt,Bt),ot=new lg(y,Ot),ut=new $0,wt=new eg(Mt,Ct),Qt=new vm(y,v,O,ft,Q,d,c),$=new sg(y,Q,Ct),Kt=new hg(N,le,Ct,ft),Rt=new Sm(N,Mt,le,Ct),vt=new Lm(N,Mt,le,Ct),le.programs=pt.programs,y.capabilities=Ct,y.extensions=Mt,y.properties=Ot,y.renderLists=ut,y.shadowMap=$,y.state=ft,y.info=le}fe();let Ht=new $a(y,N);this.xr=Ht,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let b=Mt.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=Mt.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return Y},this.setPixelRatio=function(b){b!==void 0&&(Y=b,this.setSize(U,G,!1))},this.getSize=function(b){return b.set(U,G)},this.setSize=function(b,I,B=!0){if(Ht.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}U=b,G=I,e.width=Math.floor(b*Y),e.height=Math.floor(I*Y),B===!0&&(e.style.width=b+"px",e.style.height=I+"px"),this.setViewport(0,0,b,I)},this.getDrawingBufferSize=function(b){return b.set(U*Y,G*Y).floor()},this.setDrawingBufferSize=function(b,I,B){U=b,G=I,Y=B,e.width=Math.floor(b*B),e.height=Math.floor(I*B),this.setViewport(0,0,b,I)},this.getCurrentViewport=function(b){return b.copy(E)},this.getViewport=function(b){return b.copy(K)},this.setViewport=function(b,I,B,k){b.isVector4?K.set(b.x,b.y,b.z,b.w):K.set(b,I,B,k),ft.viewport(E.copy(K).multiplyScalar(Y).floor())},this.getScissor=function(b){return b.copy(tt)},this.setScissor=function(b,I,B,k){b.isVector4?tt.set(b.x,b.y,b.z,b.w):tt.set(b,I,B,k),ft.scissor(z.copy(tt).multiplyScalar(Y).floor())},this.getScissorTest=function(){return ht},this.setScissorTest=function(b){ft.setScissorTest(ht=b)},this.setOpaqueSort=function(b){q=b},this.setTransparentSort=function(b){W=b},this.getClearColor=function(b){return b.copy(Qt.getClearColor())},this.setClearColor=function(){Qt.setClearColor.apply(Qt,arguments)},this.getClearAlpha=function(){return Qt.getClearAlpha()},this.setClearAlpha=function(){Qt.setClearAlpha.apply(Qt,arguments)},this.clear=function(b=!0,I=!0,B=!0){let k=0;if(b){let F=!1;if(R!==null){let lt=R.texture.format;F=lt===Lh||lt===Ph||lt===Ch}if(F){let lt=R.texture.type,mt=lt===ti||lt===Jn||lt===Sc||lt===vi||lt===Ah||lt===Rh,bt=Qt.getClearColor(),At=Qt.getClearAlpha(),zt=bt.r,Pt=bt.g,Dt=bt.b;mt?(f[0]=zt,f[1]=Pt,f[2]=Dt,f[3]=At,N.clearBufferuiv(N.COLOR,0,f)):(g[0]=zt,g[1]=Pt,g[2]=Dt,g[3]=At,N.clearBufferiv(N.COLOR,0,g))}else k|=N.COLOR_BUFFER_BIT}I&&(k|=N.DEPTH_BUFFER_BIT),B&&(k|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(k)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",nt,!1),e.removeEventListener("webglcontextrestored",P,!1),e.removeEventListener("webglcontextcreationerror",st,!1),ut.dispose(),wt.dispose(),Ot.dispose(),v.dispose(),O.dispose(),Q.dispose(),Nt.dispose(),Kt.dispose(),pt.dispose(),Ht.dispose(),Ht.removeEventListener("sessionstart",Oe),Ht.removeEventListener("sessionend",re),xt&&(xt.dispose(),xt=null),Be.stop()};function nt(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function P(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let b=le.autoReset,I=$.enabled,B=$.autoUpdate,k=$.needsUpdate,F=$.type;fe(),le.autoReset=b,$.enabled=I,$.autoUpdate=B,$.needsUpdate=k,$.type=F}function st(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function rt(b){let I=b.target;I.removeEventListener("dispose",rt),Tt(I)}function Tt(b){St(b),Ot.remove(b)}function St(b){let I=Ot.get(b).programs;I!==void 0&&(I.forEach(function(B){pt.releaseProgram(B)}),b.isShaderMaterial&&pt.releaseShaderCache(b))}this.renderBufferDirect=function(b,I,B,k,F,lt){I===null&&(I=Et);let mt=F.isMesh&&F.matrixWorld.determinant()<0,bt=mu(b,I,B,k,F);ft.setMaterial(k,mt);let At=B.index,zt=1;if(k.wireframe===!0){if(At=J.getWireframeAttribute(B),At===void 0)return;zt=2}let Pt=B.drawRange,Dt=B.attributes.position,_e=Pt.start*zt,We=(Pt.start+Pt.count)*zt;lt!==null&&(_e=Math.max(_e,lt.start*zt),We=Math.min(We,(lt.start+lt.count)*zt)),At!==null?(_e=Math.max(_e,0),We=Math.min(We,At.count)):Dt!=null&&(_e=Math.max(_e,0),We=Math.min(We,Dt.count));let Ee=We-_e;if(Ee<0||Ee===1/0)return;Nt.setup(F,k,bt,B,At);let An,he=Rt;if(At!==null&&(An=j.get(At),he=vt,he.setIndex(An)),F.isMesh)k.wireframe===!0?(ft.setLineWidth(k.wireframeLinewidth*Yt()),he.setMode(N.LINES)):he.setMode(N.TRIANGLES);else if(F.isLine){let Vt=k.linewidth;Vt===void 0&&(Vt=1),ft.setLineWidth(Vt*Yt()),F.isLineSegments?he.setMode(N.LINES):F.isLineLoop?he.setMode(N.LINE_LOOP):he.setMode(N.LINE_STRIP)}else F.isPoints?he.setMode(N.POINTS):F.isSprite&&he.setMode(N.TRIANGLES);if(F.isBatchedMesh)he.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else if(F.isInstancedMesh)he.renderInstances(_e,Ee,F.count);else if(B.isInstancedBufferGeometry){let Vt=B._maxInstanceCount!==void 0?B._maxInstanceCount:1/0,zo=Math.min(B.instanceCount,Vt);he.renderInstances(_e,Ee,zo)}else he.render(_e,Ee)};function ie(b,I,B){b.transparent===!0&&b.side===De&&b.forceSinglePass===!1?(b.side=Ge,b.needsUpdate=!0,Ks(b,I,B),b.side=ni,b.needsUpdate=!0,Ks(b,I,B),b.side=De):Ks(b,I,B)}this.compile=function(b,I,B=null){B===null&&(B=b),m=wt.get(B),m.init(),x.push(m),B.traverseVisible(function(F){F.isLight&&F.layers.test(I.layers)&&(m.pushLight(F),F.castShadow&&m.pushShadow(F))}),b!==B&&b.traverseVisible(function(F){F.isLight&&F.layers.test(I.layers)&&(m.pushLight(F),F.castShadow&&m.pushShadow(F))}),m.setupLights(y._useLegacyLights);let k=new Set;return b.traverse(function(F){let lt=F.material;if(lt)if(Array.isArray(lt))for(let mt=0;mt<lt.length;mt++){let bt=lt[mt];ie(bt,B,F),k.add(bt)}else ie(lt,B,F),k.add(lt)}),x.pop(),m=null,k},this.compileAsync=function(b,I,B=null){let k=this.compile(b,I,B);return new Promise(F=>{function lt(){if(k.forEach(function(mt){Ot.get(mt).currentProgram.isReady()&&k.delete(mt)}),k.size===0){F(b);return}setTimeout(lt,10)}Mt.get("KHR_parallel_shader_compile")!==null?lt():setTimeout(lt,10)})};let se=null;function we(b){se&&se(b)}function Oe(){Be.stop()}function re(){Be.start()}let Be=new zh;Be.setAnimationLoop(we),typeof self<"u"&&Be.setContext(self),this.setAnimationLoop=function(b){se=b,Ht.setAnimationLoop(b),b===null?Be.stop():Be.start()},Ht.addEventListener("sessionstart",Oe),Ht.addEventListener("sessionend",re),this.render=function(b,I){if(I!==void 0&&I.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),I.parent===null&&I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),Ht.enabled===!0&&Ht.isPresenting===!0&&(Ht.cameraAutoUpdate===!0&&Ht.updateCamera(I),I=Ht.getCamera()),b.isScene===!0&&b.onBeforeRender(y,b,I,R),m=wt.get(b,x.length),m.init(),x.push(m),gt.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),H.setFromProjectionMatrix(gt),ct=this.localClippingEnabled,Z=Bt.init(this.clippingPlanes,ct),_=ut.get(b,p.length),_.init(),p.push(_),mn(b,I,0,y.sortObjects),_.finish(),y.sortObjects===!0&&_.sort(q,W),this.info.render.frame++,Z===!0&&Bt.beginShadows();let B=m.state.shadowsArray;if($.render(B,b,I),Z===!0&&Bt.endShadows(),this.info.autoReset===!0&&this.info.reset(),Qt.render(_,b),m.setupLights(y._useLegacyLights),I.isArrayCamera){let k=I.cameras;for(let F=0,lt=k.length;F<lt;F++){let mt=k[F];Bc(_,b,mt,mt.viewport)}}else Bc(_,b,I);R!==null&&(w.updateMultisampleRenderTarget(R),w.updateRenderTargetMipmap(R)),b.isScene===!0&&b.onAfterRender(y,b,I),Nt.resetDefaultState(),D=-1,M=null,x.pop(),x.length>0?m=x[x.length-1]:m=null,p.pop(),p.length>0?_=p[p.length-1]:_=null};function mn(b,I,B,k){if(b.visible===!1)return;if(b.layers.test(I.layers)){if(b.isGroup)B=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(I);else if(b.isLight)m.pushLight(b),b.castShadow&&m.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||H.intersectsSprite(b)){k&&Ut.setFromMatrixPosition(b.matrixWorld).applyMatrix4(gt);let mt=Q.update(b),bt=b.material;bt.visible&&_.push(b,mt,bt,B,Ut.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||H.intersectsObject(b))){let mt=Q.update(b),bt=b.material;if(k&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Ut.copy(b.boundingSphere.center)):(mt.boundingSphere===null&&mt.computeBoundingSphere(),Ut.copy(mt.boundingSphere.center)),Ut.applyMatrix4(b.matrixWorld).applyMatrix4(gt)),Array.isArray(bt)){let At=mt.groups;for(let zt=0,Pt=At.length;zt<Pt;zt++){let Dt=At[zt],_e=bt[Dt.materialIndex];_e&&_e.visible&&_.push(b,mt,_e,B,Ut.z,Dt)}}else bt.visible&&_.push(b,mt,bt,B,Ut.z,null)}}let lt=b.children;for(let mt=0,bt=lt.length;mt<bt;mt++)mn(lt[mt],I,B,k)}function Bc(b,I,B,k){let F=b.opaque,lt=b.transmissive,mt=b.transparent;m.setupLightsView(B),Z===!0&&Bt.setGlobalState(y.clippingPlanes,B),lt.length>0&&pu(F,lt,I,B),k&&ft.viewport(E.copy(k)),F.length>0&&Js(F,I,B),lt.length>0&&Js(lt,I,B),mt.length>0&&Js(mt,I,B),ft.buffers.depth.setTest(!0),ft.buffers.depth.setMask(!0),ft.buffers.color.setMask(!0),ft.setPolygonOffset(!1)}function pu(b,I,B,k){if((B.isScene===!0?B.overrideMaterial:null)!==null)return;let lt=Ct.isWebGL2;xt===null&&(xt=new Bn(1,1,{generateMipmaps:!0,type:Mt.has("EXT_color_buffer_half_float")?Us:ti,minFilter:Ds,samples:lt?4:0})),y.getDrawingBufferSize(It),lt?xt.setSize(It.x,It.y):xt.setSize(Ua(It.x),Ua(It.y));let mt=y.getRenderTarget();y.setRenderTarget(xt),y.getClearColor(et),L=y.getClearAlpha(),L<1&&y.setClearColor(16777215,.5),y.clear();let bt=y.toneMapping;y.toneMapping=Qn,Js(b,B,k),w.updateMultisampleRenderTarget(xt),w.updateRenderTargetMipmap(xt);let At=!1;for(let zt=0,Pt=I.length;zt<Pt;zt++){let Dt=I[zt],_e=Dt.object,We=Dt.geometry,Ee=Dt.material,An=Dt.group;if(Ee.side===De&&_e.layers.test(k.layers)){let he=Ee.side;Ee.side=Ge,Ee.needsUpdate=!0,zc(_e,B,k,We,Ee,An),Ee.side=he,Ee.needsUpdate=!0,At=!0}}At===!0&&(w.updateMultisampleRenderTarget(xt),w.updateRenderTargetMipmap(xt)),y.setRenderTarget(mt),y.setClearColor(et,L),y.toneMapping=bt}function Js(b,I,B){let k=I.isScene===!0?I.overrideMaterial:null;for(let F=0,lt=b.length;F<lt;F++){let mt=b[F],bt=mt.object,At=mt.geometry,zt=k===null?mt.material:k,Pt=mt.group;bt.layers.test(B.layers)&&zc(bt,I,B,At,zt,Pt)}}function zc(b,I,B,k,F,lt){b.onBeforeRender(y,I,B,k,F,lt),b.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),F.onBeforeRender(y,I,B,k,b,lt),F.transparent===!0&&F.side===De&&F.forceSinglePass===!1?(F.side=Ge,F.needsUpdate=!0,y.renderBufferDirect(B,I,k,F,b,lt),F.side=ni,F.needsUpdate=!0,y.renderBufferDirect(B,I,k,F,b,lt),F.side=De):y.renderBufferDirect(B,I,k,F,b,lt),b.onAfterRender(y,I,B,k,F,lt)}function Ks(b,I,B){I.isScene!==!0&&(I=Et);let k=Ot.get(b),F=m.state.lights,lt=m.state.shadowsArray,mt=F.state.version,bt=pt.getParameters(b,F.state,lt,I,B),At=pt.getProgramCacheKey(bt),zt=k.programs;k.environment=b.isMeshStandardMaterial?I.environment:null,k.fog=I.fog,k.envMap=(b.isMeshStandardMaterial?O:v).get(b.envMap||k.environment),zt===void 0&&(b.addEventListener("dispose",rt),zt=new Map,k.programs=zt);let Pt=zt.get(At);if(Pt!==void 0){if(k.currentProgram===Pt&&k.lightsStateVersion===mt)return Hc(b,bt),Pt}else bt.uniforms=pt.getUniforms(b),b.onBuild(B,bt,y),b.onBeforeCompile(bt,y),Pt=pt.acquireProgram(bt,At),zt.set(At,Pt),k.uniforms=bt.uniforms;let Dt=k.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Dt.clippingPlanes=Bt.uniform),Hc(b,bt),k.needsLights=_u(b),k.lightsStateVersion=mt,k.needsLights&&(Dt.ambientLightColor.value=F.state.ambient,Dt.lightProbe.value=F.state.probe,Dt.directionalLights.value=F.state.directional,Dt.directionalLightShadows.value=F.state.directionalShadow,Dt.spotLights.value=F.state.spot,Dt.spotLightShadows.value=F.state.spotShadow,Dt.rectAreaLights.value=F.state.rectArea,Dt.ltc_1.value=F.state.rectAreaLTC1,Dt.ltc_2.value=F.state.rectAreaLTC2,Dt.pointLights.value=F.state.point,Dt.pointLightShadows.value=F.state.pointShadow,Dt.hemisphereLights.value=F.state.hemi,Dt.directionalShadowMap.value=F.state.directionalShadowMap,Dt.directionalShadowMatrix.value=F.state.directionalShadowMatrix,Dt.spotShadowMap.value=F.state.spotShadowMap,Dt.spotLightMatrix.value=F.state.spotLightMatrix,Dt.spotLightMap.value=F.state.spotLightMap,Dt.pointShadowMap.value=F.state.pointShadowMap,Dt.pointShadowMatrix.value=F.state.pointShadowMatrix),k.currentProgram=Pt,k.uniformsList=null,Pt}function kc(b){if(b.uniformsList===null){let I=b.currentProgram.getUniforms();b.uniformsList=es.seqWithValue(I.seq,b.uniforms)}return b.uniformsList}function Hc(b,I){let B=Ot.get(b);B.outputColorSpace=I.outputColorSpace,B.batching=I.batching,B.instancing=I.instancing,B.instancingColor=I.instancingColor,B.skinning=I.skinning,B.morphTargets=I.morphTargets,B.morphNormals=I.morphNormals,B.morphColors=I.morphColors,B.morphTargetsCount=I.morphTargetsCount,B.numClippingPlanes=I.numClippingPlanes,B.numIntersection=I.numClipIntersection,B.vertexAlphas=I.vertexAlphas,B.vertexTangents=I.vertexTangents,B.toneMapping=I.toneMapping}function mu(b,I,B,k,F){I.isScene!==!0&&(I=Et),w.resetTextureUnits();let lt=I.fog,mt=k.isMeshStandardMaterial?I.environment:null,bt=R===null?y.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:On,At=(k.isMeshStandardMaterial?O:v).get(k.envMap||mt),zt=k.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,Pt=!!B.attributes.tangent&&(!!k.normalMap||k.anisotropy>0),Dt=!!B.morphAttributes.position,_e=!!B.morphAttributes.normal,We=!!B.morphAttributes.color,Ee=Qn;k.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(Ee=y.toneMapping);let An=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,he=An!==void 0?An.length:0,Vt=Ot.get(k),zo=m.state.lights;if(Z===!0&&(ct===!0||b!==M)){let Ke=b===M&&k.id===D;Bt.setState(k,b,Ke)}let pe=!1;k.version===Vt.__version?(Vt.needsLights&&Vt.lightsStateVersion!==zo.state.version||Vt.outputColorSpace!==bt||F.isBatchedMesh&&Vt.batching===!1||!F.isBatchedMesh&&Vt.batching===!0||F.isInstancedMesh&&Vt.instancing===!1||!F.isInstancedMesh&&Vt.instancing===!0||F.isSkinnedMesh&&Vt.skinning===!1||!F.isSkinnedMesh&&Vt.skinning===!0||F.isInstancedMesh&&Vt.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&Vt.instancingColor===!1&&F.instanceColor!==null||Vt.envMap!==At||k.fog===!0&&Vt.fog!==lt||Vt.numClippingPlanes!==void 0&&(Vt.numClippingPlanes!==Bt.numPlanes||Vt.numIntersection!==Bt.numIntersection)||Vt.vertexAlphas!==zt||Vt.vertexTangents!==Pt||Vt.morphTargets!==Dt||Vt.morphNormals!==_e||Vt.morphColors!==We||Vt.toneMapping!==Ee||Ct.isWebGL2===!0&&Vt.morphTargetsCount!==he)&&(pe=!0):(pe=!0,Vt.__version=k.version);let hi=Vt.currentProgram;pe===!0&&(hi=Ks(k,I,F));let Vc=!1,_s=!1,ko=!1,Pe=hi.getUniforms(),ui=Vt.uniforms;if(ft.useProgram(hi.program)&&(Vc=!0,_s=!0,ko=!0),k.id!==D&&(D=k.id,_s=!0),Vc||M!==b){Pe.setValue(N,"projectionMatrix",b.projectionMatrix),Pe.setValue(N,"viewMatrix",b.matrixWorldInverse);let Ke=Pe.map.cameraPosition;Ke!==void 0&&Ke.setValue(N,Ut.setFromMatrixPosition(b.matrixWorld)),Ct.logarithmicDepthBuffer&&Pe.setValue(N,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(k.isMeshPhongMaterial||k.isMeshToonMaterial||k.isMeshLambertMaterial||k.isMeshBasicMaterial||k.isMeshStandardMaterial||k.isShaderMaterial)&&Pe.setValue(N,"isOrthographic",b.isOrthographicCamera===!0),M!==b&&(M=b,_s=!0,ko=!0)}if(F.isSkinnedMesh){Pe.setOptional(N,F,"bindMatrix"),Pe.setOptional(N,F,"bindMatrixInverse");let Ke=F.skeleton;Ke&&(Ct.floatVertexTextures?(Ke.boneTexture===null&&Ke.computeBoneTexture(),Pe.setValue(N,"boneTexture",Ke.boneTexture,w)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}F.isBatchedMesh&&(Pe.setOptional(N,F,"batchingTexture"),Pe.setValue(N,"batchingTexture",F._matricesTexture,w));let Ho=B.morphAttributes;if((Ho.position!==void 0||Ho.normal!==void 0||Ho.color!==void 0&&Ct.isWebGL2===!0)&&Wt.update(F,B,hi),(_s||Vt.receiveShadow!==F.receiveShadow)&&(Vt.receiveShadow=F.receiveShadow,Pe.setValue(N,"receiveShadow",F.receiveShadow)),k.isMeshGouraudMaterial&&k.envMap!==null&&(ui.envMap.value=At,ui.flipEnvMap.value=At.isCubeTexture&&At.isRenderTargetTexture===!1?-1:1),_s&&(Pe.setValue(N,"toneMappingExposure",y.toneMappingExposure),Vt.needsLights&&gu(ui,ko),lt&&k.fog===!0&&ot.refreshFogUniforms(ui,lt),ot.refreshMaterialUniforms(ui,k,Y,G,xt),es.upload(N,kc(Vt),ui,w)),k.isShaderMaterial&&k.uniformsNeedUpdate===!0&&(es.upload(N,kc(Vt),ui,w),k.uniformsNeedUpdate=!1),k.isSpriteMaterial&&Pe.setValue(N,"center",F.center),Pe.setValue(N,"modelViewMatrix",F.modelViewMatrix),Pe.setValue(N,"normalMatrix",F.normalMatrix),Pe.setValue(N,"modelMatrix",F.matrixWorld),k.isShaderMaterial||k.isRawShaderMaterial){let Ke=k.uniformsGroups;for(let Vo=0,xu=Ke.length;Vo<xu;Vo++)if(Ct.isWebGL2){let Gc=Ke[Vo];Kt.update(Gc,hi),Kt.bind(Gc,hi)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return hi}function gu(b,I){b.ambientLightColor.needsUpdate=I,b.lightProbe.needsUpdate=I,b.directionalLights.needsUpdate=I,b.directionalLightShadows.needsUpdate=I,b.pointLights.needsUpdate=I,b.pointLightShadows.needsUpdate=I,b.spotLights.needsUpdate=I,b.spotLightShadows.needsUpdate=I,b.rectAreaLights.needsUpdate=I,b.hemisphereLights.needsUpdate=I}function _u(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(b,I,B){Ot.get(b.texture).__webglTexture=I,Ot.get(b.depthTexture).__webglTexture=B;let k=Ot.get(b);k.__hasExternalTextures=!0,k.__hasExternalTextures&&(k.__autoAllocateDepthBuffer=B===void 0,k.__autoAllocateDepthBuffer||Mt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),k.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(b,I){let B=Ot.get(b);B.__webglFramebuffer=I,B.__useDefaultFramebuffer=I===void 0},this.setRenderTarget=function(b,I=0,B=0){R=b,C=I,A=B;let k=!0,F=null,lt=!1,mt=!1;if(b){let At=Ot.get(b);At.__useDefaultFramebuffer!==void 0?(ft.bindFramebuffer(N.FRAMEBUFFER,null),k=!1):At.__webglFramebuffer===void 0?w.setupRenderTarget(b):At.__hasExternalTextures&&w.rebindTextures(b,Ot.get(b.texture).__webglTexture,Ot.get(b.depthTexture).__webglTexture);let zt=b.texture;(zt.isData3DTexture||zt.isDataArrayTexture||zt.isCompressedArrayTexture)&&(mt=!0);let Pt=Ot.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Pt[I])?F=Pt[I][B]:F=Pt[I],lt=!0):Ct.isWebGL2&&b.samples>0&&w.useMultisampledRTT(b)===!1?F=Ot.get(b).__webglMultisampledFramebuffer:Array.isArray(Pt)?F=Pt[B]:F=Pt,E.copy(b.viewport),z.copy(b.scissor),V=b.scissorTest}else E.copy(K).multiplyScalar(Y).floor(),z.copy(tt).multiplyScalar(Y).floor(),V=ht;if(ft.bindFramebuffer(N.FRAMEBUFFER,F)&&Ct.drawBuffers&&k&&ft.drawBuffers(b,F),ft.viewport(E),ft.scissor(z),ft.setScissorTest(V),lt){let At=Ot.get(b.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+I,At.__webglTexture,B)}else if(mt){let At=Ot.get(b.texture),zt=I||0;N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,At.__webglTexture,B||0,zt)}D=-1},this.readRenderTargetPixels=function(b,I,B,k,F,lt,mt){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let bt=Ot.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&mt!==void 0&&(bt=bt[mt]),bt){ft.bindFramebuffer(N.FRAMEBUFFER,bt);try{let At=b.texture,zt=At.format,Pt=At.type;if(zt!==un&&dt.convert(zt)!==N.getParameter(N.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let Dt=Pt===Us&&(Mt.has("EXT_color_buffer_half_float")||Ct.isWebGL2&&Mt.has("EXT_color_buffer_float"));if(Pt!==ti&&dt.convert(Pt)!==N.getParameter(N.IMPLEMENTATION_COLOR_READ_TYPE)&&!(Pt===Kn&&(Ct.isWebGL2||Mt.has("OES_texture_float")||Mt.has("WEBGL_color_buffer_float")))&&!Dt){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}I>=0&&I<=b.width-k&&B>=0&&B<=b.height-F&&N.readPixels(I,B,k,F,dt.convert(zt),dt.convert(Pt),lt)}finally{let At=R!==null?Ot.get(R).__webglFramebuffer:null;ft.bindFramebuffer(N.FRAMEBUFFER,At)}}},this.copyFramebufferToTexture=function(b,I,B=0){let k=Math.pow(2,-B),F=Math.floor(I.image.width*k),lt=Math.floor(I.image.height*k);w.setTexture2D(I,0),N.copyTexSubImage2D(N.TEXTURE_2D,B,0,0,b.x,b.y,F,lt),ft.unbindTexture()},this.copyTextureToTexture=function(b,I,B,k=0){let F=I.image.width,lt=I.image.height,mt=dt.convert(B.format),bt=dt.convert(B.type);w.setTexture2D(B,0),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,B.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,B.unpackAlignment),I.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,k,b.x,b.y,F,lt,mt,bt,I.image.data):I.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,k,b.x,b.y,I.mipmaps[0].width,I.mipmaps[0].height,mt,I.mipmaps[0].data):N.texSubImage2D(N.TEXTURE_2D,k,b.x,b.y,mt,bt,I.image),k===0&&B.generateMipmaps&&N.generateMipmap(N.TEXTURE_2D),ft.unbindTexture()},this.copyTextureToTexture3D=function(b,I,B,k,F=0){if(y.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let lt=b.max.x-b.min.x+1,mt=b.max.y-b.min.y+1,bt=b.max.z-b.min.z+1,At=dt.convert(k.format),zt=dt.convert(k.type),Pt;if(k.isData3DTexture)w.setTexture3D(k,0),Pt=N.TEXTURE_3D;else if(k.isDataArrayTexture||k.isCompressedArrayTexture)w.setTexture2DArray(k,0),Pt=N.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,k.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,k.unpackAlignment);let Dt=N.getParameter(N.UNPACK_ROW_LENGTH),_e=N.getParameter(N.UNPACK_IMAGE_HEIGHT),We=N.getParameter(N.UNPACK_SKIP_PIXELS),Ee=N.getParameter(N.UNPACK_SKIP_ROWS),An=N.getParameter(N.UNPACK_SKIP_IMAGES),he=B.isCompressedTexture?B.mipmaps[F]:B.image;N.pixelStorei(N.UNPACK_ROW_LENGTH,he.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,he.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,b.min.x),N.pixelStorei(N.UNPACK_SKIP_ROWS,b.min.y),N.pixelStorei(N.UNPACK_SKIP_IMAGES,b.min.z),B.isDataTexture||B.isData3DTexture?N.texSubImage3D(Pt,F,I.x,I.y,I.z,lt,mt,bt,At,zt,he.data):B.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),N.compressedTexSubImage3D(Pt,F,I.x,I.y,I.z,lt,mt,bt,At,he.data)):N.texSubImage3D(Pt,F,I.x,I.y,I.z,lt,mt,bt,At,zt,he),N.pixelStorei(N.UNPACK_ROW_LENGTH,Dt),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,_e),N.pixelStorei(N.UNPACK_SKIP_PIXELS,We),N.pixelStorei(N.UNPACK_SKIP_ROWS,Ee),N.pixelStorei(N.UNPACK_SKIP_IMAGES,An),F===0&&k.generateMipmaps&&N.generateMipmap(Pt),ft.unbindTexture()},this.initTexture=function(b){b.isCubeTexture?w.setTextureCube(b,0):b.isData3DTexture?w.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?w.setTexture2DArray(b,0):w.setTexture2D(b,0),ft.unbindTexture()},this.resetState=function(){C=0,A=0,R=null,ft.reset(),Nt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Fn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===bc?"display-p3":"srgb",e.unpackColorSpace=te.workingColorSpace===fo?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===ue?Si:Dh}set outputEncoding(t){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=t===Si?ue:On}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}},Ja=class extends Os{};Ja.prototype.isWebGL1Renderer=!0;var $r=class r{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new yt(t),this.density=e}clone(){return new r(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Jr=class extends de{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e}},Ka=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Ia,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=ei()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,s=this.stride;i<s;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ei()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ei()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},ze=new S,Kr=class r{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.applyMatrix4(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.applyNormalMatrix(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.transformDirection(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}setX(t,e){return this.normalized&&(e=ee(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ee(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ee(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ee(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Nn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Nn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Nn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Nn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ee(e,this.array),n=ee(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=ee(e,this.array),n=ee(n,this.array),i=ee(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ee(e,this.array),n=ee(n,this.array),i=ee(i,this.array),s=ee(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=s,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return new ye(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new r(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},vn=class extends yn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new yt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},qi,Ss=new S,Yi=new S,Zi=new S,$i=new at,bs=new at,Xh=new $t,vr=new S,ws=new S,Mr=new S,hh=new at,va=new at,uh=new at,Mn=class extends de{constructor(t=new vn){if(super(),this.isSprite=!0,this.type="Sprite",qi===void 0){qi=new me;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Ka(e,5);qi.setIndex([0,1,2,0,2,3]),qi.setAttribute("position",new Kr(n,3,0,!1)),qi.setAttribute("uv",new Kr(n,2,3,!1))}this.geometry=qi,this.material=t,this.center=new at(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Yi.setFromMatrixScale(this.matrixWorld),Xh.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Zi.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Yi.multiplyScalar(-Zi.z);let n=this.material.rotation,i,s;n!==0&&(s=Math.cos(n),i=Math.sin(n));let o=this.center;Sr(vr.set(-.5,-.5,0),Zi,o,Yi,i,s),Sr(ws.set(.5,-.5,0),Zi,o,Yi,i,s),Sr(Mr.set(.5,.5,0),Zi,o,Yi,i,s),hh.set(0,0),va.set(1,0),uh.set(1,1);let a=t.ray.intersectTriangle(vr,ws,Mr,!1,Ss);if(a===null&&(Sr(ws.set(-.5,.5,0),Zi,o,Yi,i,s),va.set(0,1),a=t.ray.intersectTriangle(vr,Mr,ws,!1,Ss),a===null))return;let c=t.ray.origin.distanceTo(Ss);c<t.near||c>t.far||e.push({distance:c,point:Ss.clone(),uv:yi.getInterpolation(Ss,vr,ws,Mr,hh,va,uh,new at),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function Sr(r,t,e,n,i,s){$i.subVectors(r,e).addScalar(.5).multiply(n),i!==void 0?(bs.x=s*$i.x-i*$i.y,bs.y=i*$i.x+s*$i.y):bs.copy($i),r.copy(t),r.x+=bs.x,r.y+=bs.y,r.applyMatrix4(Xh)}var jr=class extends ye{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ji=new $t,dh=new $t,br=[],fh=new zn,ug=new $t,Es=new X,Ts=new kn,Bs=class extends X{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new jr(new Float32Array(n*16),16),this.instanceColor=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,ug)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new zn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ji),fh.copy(t.boundingBox).applyMatrix4(Ji),this.boundingBox.union(fh)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new kn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ji),Ts.copy(t.boundingSphere).applyMatrix4(Ji),this.boundingSphere.union(Ts)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}raycast(t,e){let n=this.matrixWorld,i=this.count;if(Es.geometry=this.geometry,Es.material=this.material,Es.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ts.copy(this.boundingSphere),Ts.applyMatrix4(n),t.ray.intersectsSphere(Ts)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,Ji),dh.multiplyMatrices(n,Ji),Es.matrixWorld=dh,Es.raycast(t,br);for(let o=0,a=br.length;o<a;o++){let c=br[o];c.instanceId=s,c.object=this,e.push(c)}br.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new jr(new Float32Array(this.instanceMatrix.count*3),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var Qr=class extends yn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new yt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},ph=new S,mh=new S,gh=new $t,Ma=new Ns,wr=new kn,to=class extends de{constructor(t=new me,e=new Qr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let i=1,s=e.count;i<s;i++)ph.fromBufferAttribute(e,i-1),mh.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=ph.distanceTo(mh);t.setAttribute("lineDistance",new Xt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,s=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),wr.copy(n.boundingSphere),wr.applyMatrix4(i),wr.radius+=s,t.ray.intersectsSphere(wr)===!1)return;gh.copy(i).invert(),Ma.copy(t.ray).applyMatrix4(gh);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=new S,h=new S,u=new S,d=new S,f=this.isLineSegments?2:1,g=n.index,m=n.attributes.position;if(g!==null){let p=Math.max(0,o.start),x=Math.min(g.count,o.start+o.count);for(let y=p,T=x-1;y<T;y+=f){let C=g.getX(y),A=g.getX(y+1);if(l.fromBufferAttribute(m,C),h.fromBufferAttribute(m,A),Ma.distanceSqToSegment(l,h,d,u)>c)continue;d.applyMatrix4(this.matrixWorld);let D=t.ray.origin.distanceTo(d);D<t.near||D>t.far||e.push({distance:D,point:u.clone().applyMatrix4(this.matrixWorld),index:y,face:null,faceIndex:null,object:this})}}else{let p=Math.max(0,o.start),x=Math.min(m.count,o.start+o.count);for(let y=p,T=x-1;y<T;y+=f){if(l.fromBufferAttribute(m,y),h.fromBufferAttribute(m,y+1),Ma.distanceSqToSegment(l,h,d,u)>c)continue;d.applyMatrix4(this.matrixWorld);let A=t.ray.origin.distanceTo(d);A<t.near||A>t.far||e.push({distance:A,point:u.clone().applyMatrix4(this.matrixWorld),index:y,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};var ja=class extends yn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new yt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},_h=new $t,Qa=new Ns,Er=new kn,Tr=new S,eo=class extends de{constructor(t=new me,e=new ja){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,s=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Er.copy(n.boundingSphere),Er.applyMatrix4(i),Er.radius+=s,t.ray.intersectsSphere(Er)===!1)return;_h.copy(i).invert(),Qa.copy(t.ray).applyMatrix4(_h);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){let d=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let g=d,_=f;g<_;g++){let m=l.getX(g);Tr.fromBufferAttribute(u,m),xh(Tr,m,c,i,t,e,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let g=d,_=f;g<_;g++)Tr.fromBufferAttribute(u,g),xh(Tr,g,c,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function xh(r,t,e,n,i,s,o){let a=Qa.distanceSqToPoint(r);if(a<e){let c=new S;Qa.closestPointToPoint(r,c),c.applyMatrix4(n);let l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;s.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,object:o})}}var os=class extends en{constructor(t,e,n,i,s,o,a,c,l){super(t,e,n,i,s,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},dn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),s=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),s+=n.distanceTo(i),e.push(s),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),i=0,s=n.length,o;e?o=e:o=t*n[s-1];let a=0,c=s-1,l;for(;a<=c;)if(i=Math.floor(a+(c-a)/2),l=n[i]-o,l<0)a=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===o)return i/(s-1);let h=n[i],d=n[i+1]-h,f=(o-h)/d;return(i+f)/(s-1)}getTangent(t,e){let i=t-1e-4,s=t+1e-4;i<0&&(i=0),s>1&&(s=1);let o=this.getPoint(i),a=this.getPoint(s),c=e||(o.isVector2?new at:new S);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new S,i=[],s=[],o=[],a=new S,c=new $t;for(let f=0;f<=t;f++){let g=f/t;i[f]=this.getTangentAt(g,new S)}s[0]=new S,o[0]=new S;let l=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],a),o[0].crossVectors(i[0],s[0]);for(let f=1;f<=t;f++){if(s[f]=s[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Ae(i[f-1].dot(i[f]),-1,1));s[f].applyMatrix4(c.makeRotationAxis(a,g))}o[f].crossVectors(i[f],s[f])}if(e===!0){let f=Math.acos(Ae(s[0].dot(s[t]),-1,1));f/=t,i[0].dot(a.crossVectors(s[0],s[t]))>0&&(f=-f);for(let g=1;g<=t;g++)s[g].applyMatrix4(c.makeRotationAxis(i[g],f*g)),o[g].crossVectors(i[g],s[g])}return{tangents:i,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},no=class extends dn{constructor(t=0,e=0,n=1,i=1,s=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e){let n=e||new at,i=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(o?s=0:s=i),this.aClockwise===!0&&!o&&(s===i?s=-i:s=s-i);let a=this.aStartAngle+t*s,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*h-f*u+this.aX,l=d*u+f*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},tc=class extends no{constructor(t,e,n,i,s,o){super(t,e,n,n,i,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Ec(){let r=0,t=0,e=0,n=0;function i(s,o,a,c){r=s,t=a,e=-3*s+3*o-2*a-c,n=2*s-2*o+a+c}return{initCatmullRom:function(s,o,a,c,l){i(o,a,l*(a-s),l*(c-o))},initNonuniformCatmullRom:function(s,o,a,c,l,h,u){let d=(o-s)/l-(a-s)/(l+h)+(a-o)/h,f=(a-o)/h-(c-o)/(h+u)+(c-a)/u;d*=h,f*=h,i(o,a,d,f)},calc:function(s){let o=s*s,a=o*s;return r+t*s+e*o+n*a}}}var Ar=new S,Sa=new Ec,ba=new Ec,wa=new Ec,zs=class extends dn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new S){let n=e,i=this.points,s=i.length,o=(s-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:c===0&&a===s-1&&(a=s-2,c=1);let l,h;this.closed||a>0?l=i[(a-1)%s]:(Ar.subVectors(i[0],i[1]).add(i[0]),l=Ar);let u=i[a%s],d=i[(a+1)%s];if(this.closed||a+2<s?h=i[(a+2)%s]:(Ar.subVectors(i[s-1],i[s-2]).add(i[s-1]),h=Ar),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(u),f),_=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),Sa.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,g,_,m),ba.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,g,_,m),wa.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,g,_,m)}else this.curveType==="catmullrom"&&(Sa.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),ba.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),wa.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return n.set(Sa.calc(c),ba.calc(c),wa.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new S().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function yh(r,t,e,n,i){let s=(n-t)*.5,o=(i-e)*.5,a=r*r,c=r*a;return(2*e-2*n+s+o)*c+(-3*e+3*n-2*s-o)*a+s*r+e}function dg(r,t){let e=1-r;return e*e*t}function fg(r,t){return 2*(1-r)*r*t}function pg(r,t){return r*r*t}function Ps(r,t,e,n){return dg(r,t)+fg(r,e)+pg(r,n)}function mg(r,t){let e=1-r;return e*e*e*t}function gg(r,t){let e=1-r;return 3*e*e*r*t}function _g(r,t){return 3*(1-r)*r*r*t}function xg(r,t){return r*r*r*t}function Ls(r,t,e,n,i){return mg(r,t)+gg(r,e)+_g(r,n)+xg(r,i)}var ec=class extends dn{constructor(t=new at,e=new at,n=new at,i=new at){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new at){let n=e,i=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Ls(t,i.x,s.x,o.x,a.x),Ls(t,i.y,s.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},nc=class extends dn{constructor(t=new S,e=new S,n=new S,i=new S){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new S){let n=e,i=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Ls(t,i.x,s.x,o.x,a.x),Ls(t,i.y,s.y,o.y,a.y),Ls(t,i.z,s.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ic=class extends dn{constructor(t=new at,e=new at){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new at){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new at){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},sc=class extends dn{constructor(t=new S,e=new S){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new S){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new S){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},rc=class extends dn{constructor(t=new at,e=new at,n=new at){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new at){let n=e,i=this.v0,s=this.v1,o=this.v2;return n.set(Ps(t,i.x,s.x,o.x),Ps(t,i.y,s.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},io=class extends dn{constructor(t=new S,e=new S,n=new S){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new S){let n=e,i=this.v0,s=this.v1,o=this.v2;return n.set(Ps(t,i.x,s.x,o.x),Ps(t,i.y,s.y,o.y),Ps(t,i.z,s.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},oc=class extends dn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new at){let n=e,i=this.points,s=(i.length-1)*t,o=Math.floor(s),a=s-o,c=i[o===0?o:o-1],l=i[o],h=i[o>i.length-2?i.length-1:o+1],u=i[o>i.length-3?i.length-1:o+2];return n.set(yh(a,c.x,l.x,h.x,u.x),yh(a,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new at().fromArray(i))}return this}},yg=Object.freeze({__proto__:null,ArcCurve:tc,CatmullRomCurve3:zs,CubicBezierCurve:ec,CubicBezierCurve3:nc,EllipseCurve:no,LineCurve:ic,LineCurve3:sc,QuadraticBezierCurve:rc,QuadraticBezierCurve3:io,SplineCurve:oc});var so=class r extends me{constructor(t=[new at(0,-.5),new at(.5,0),new at(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=Ae(i,0,Math.PI*2);let s=[],o=[],a=[],c=[],l=[],h=1/e,u=new S,d=new at,f=new S,g=new S,_=new S,m=0,p=0;for(let x=0;x<=t.length-1;x++)switch(x){case 0:m=t[x+1].x-t[x].x,p=t[x+1].y-t[x].y,f.x=p*1,f.y=-m,f.z=p*0,_.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case t.length-1:c.push(_.x,_.y,_.z);break;default:m=t[x+1].x-t[x].x,p=t[x+1].y-t[x].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),c.push(f.x,f.y,f.z),_.copy(g)}for(let x=0;x<=e;x++){let y=n+x*h*i,T=Math.sin(y),C=Math.cos(y);for(let A=0;A<=t.length-1;A++){u.x=t[A].x*T,u.y=t[A].y,u.z=t[A].x*C,o.push(u.x,u.y,u.z),d.x=x/e,d.y=A/(t.length-1),a.push(d.x,d.y);let R=c[3*A+0]*T,D=c[3*A+1],M=c[3*A+0]*C;l.push(R,D,M)}}for(let x=0;x<e;x++)for(let y=0;y<t.length-1;y++){let T=y+x*t.length,C=T,A=T+t.length,R=T+t.length+1,D=T+1;s.push(C,A,D),s.push(R,D,A)}this.setIndex(s),this.setAttribute("position",new Xt(o,3)),this.setAttribute("uv",new Xt(a,2)),this.setAttribute("normal",new Xt(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.points,t.segments,t.phiStart,t.phiLength)}};var Hn=class r extends me{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let s=[],o=[],a=[],c=[],l=new S,h=new at;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=n+u/e*i;l.x=t*Math.cos(f),l.y=t*Math.sin(f),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new Xt(o,3)),this.setAttribute("normal",new Xt(a,3)),this.setAttribute("uv",new Xt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Sn=class r extends me{constructor(t=1,e=1,n=1,i=32,s=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:c};let l=this;i=Math.floor(i),s=Math.floor(s);let h=[],u=[],d=[],f=[],g=0,_=[],m=n/2,p=0;x(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new Xt(u,3)),this.setAttribute("normal",new Xt(d,3)),this.setAttribute("uv",new Xt(f,2));function x(){let T=new S,C=new S,A=0,R=(e-t)/n;for(let D=0;D<=s;D++){let M=[],E=D/s,z=E*(e-t)+t;for(let V=0;V<=i;V++){let et=V/i,L=et*c+a,U=Math.sin(L),G=Math.cos(L);C.x=z*U,C.y=-E*n+m,C.z=z*G,u.push(C.x,C.y,C.z),T.set(U,R,G).normalize(),d.push(T.x,T.y,T.z),f.push(et,1-E),M.push(g++)}_.push(M)}for(let D=0;D<i;D++)for(let M=0;M<s;M++){let E=_[M][D],z=_[M+1][D],V=_[M+1][D+1],et=_[M][D+1];h.push(E,z,et),h.push(z,V,et),A+=6}l.addGroup(p,A,0),p+=A}function y(T){let C=g,A=new at,R=new S,D=0,M=T===!0?t:e,E=T===!0?1:-1;for(let V=1;V<=i;V++)u.push(0,m*E,0),d.push(0,E,0),f.push(.5,.5),g++;let z=g;for(let V=0;V<=i;V++){let L=V/i*c+a,U=Math.cos(L),G=Math.sin(L);R.x=M*G,R.y=m*E,R.z=M*U,u.push(R.x,R.y,R.z),d.push(0,E,0),A.x=U*.5+.5,A.y=G*.5*E+.5,f.push(A.x,A.y),g++}for(let V=0;V<i;V++){let et=C+V,L=z+V;T===!0?h.push(L,L+1,et):h.push(L+1,L,et),D+=3}l.addGroup(p,D,T===!0?1:2),p+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},as=class r extends Sn{constructor(t=1,e=1,n=32,i=1,s=!1,o=0,a=Math.PI*2){super(0,t,e,n,i,s,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(t){return new r(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ac=class r extends me{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let s=[],o=[];a(i),l(n),h(),this.setAttribute("position",new Xt(s,3)),this.setAttribute("normal",new Xt(s.slice(),3)),this.setAttribute("uv",new Xt(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(x){let y=new S,T=new S,C=new S;for(let A=0;A<e.length;A+=3)f(e[A+0],y),f(e[A+1],T),f(e[A+2],C),c(y,T,C,x)}function c(x,y,T,C){let A=C+1,R=[];for(let D=0;D<=A;D++){R[D]=[];let M=x.clone().lerp(T,D/A),E=y.clone().lerp(T,D/A),z=A-D;for(let V=0;V<=z;V++)V===0&&D===A?R[D][V]=M:R[D][V]=M.clone().lerp(E,V/z)}for(let D=0;D<A;D++)for(let M=0;M<2*(A-D)-1;M++){let E=Math.floor(M/2);M%2===0?(d(R[D][E+1]),d(R[D+1][E]),d(R[D][E])):(d(R[D][E+1]),d(R[D+1][E+1]),d(R[D+1][E]))}}function l(x){let y=new S;for(let T=0;T<s.length;T+=3)y.x=s[T+0],y.y=s[T+1],y.z=s[T+2],y.normalize().multiplyScalar(x),s[T+0]=y.x,s[T+1]=y.y,s[T+2]=y.z}function h(){let x=new S;for(let y=0;y<s.length;y+=3){x.x=s[y+0],x.y=s[y+1],x.z=s[y+2];let T=m(x)/2/Math.PI+.5,C=p(x)/Math.PI+.5;o.push(T,1-C)}g(),u()}function u(){for(let x=0;x<o.length;x+=6){let y=o[x+0],T=o[x+2],C=o[x+4],A=Math.max(y,T,C),R=Math.min(y,T,C);A>.9&&R<.1&&(y<.2&&(o[x+0]+=1),T<.2&&(o[x+2]+=1),C<.2&&(o[x+4]+=1))}}function d(x){s.push(x.x,x.y,x.z)}function f(x,y){let T=x*3;y.x=t[T+0],y.y=t[T+1],y.z=t[T+2]}function g(){let x=new S,y=new S,T=new S,C=new S,A=new at,R=new at,D=new at;for(let M=0,E=0;M<s.length;M+=9,E+=6){x.set(s[M+0],s[M+1],s[M+2]),y.set(s[M+3],s[M+4],s[M+5]),T.set(s[M+6],s[M+7],s[M+8]),A.set(o[E+0],o[E+1]),R.set(o[E+2],o[E+3]),D.set(o[E+4],o[E+5]),C.copy(x).add(y).add(T).divideScalar(3);let z=m(C);_(A,E+0,x,z),_(R,E+2,y,z),_(D,E+4,T,z)}}function _(x,y,T,C){C<0&&x.x===1&&(o[y]=x.x-1),T.x===0&&T.z===0&&(o[y]=C/2/Math.PI+.5)}function m(x){return Math.atan2(x.z,-x.x)}function p(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.vertices,t.indices,t.radius,t.details)}},cs=class r extends ac{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=1/n,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new r(t.radius,t.detail)}};var ro=class r extends me{constructor(t=.5,e=1,n=32,i=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);let a=[],c=[],l=[],h=[],u=t,d=(e-t)/i,f=new S,g=new at;for(let _=0;_<=i;_++){for(let m=0;m<=n;m++){let p=s+m/n*o;f.x=u*Math.cos(p),f.y=u*Math.sin(p),c.push(f.x,f.y,f.z),l.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,h.push(g.x,g.y)}u+=d}for(let _=0;_<i;_++){let m=_*(n+1);for(let p=0;p<n;p++){let x=p+m,y=x,T=x+n+1,C=x+n+2,A=x+1;a.push(y,T,A),a.push(T,C,A)}}this.setIndex(a),this.setAttribute("position",new Xt(c,3)),this.setAttribute("normal",new Xt(l,3)),this.setAttribute("uv",new Xt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var bi=class r extends me{constructor(t=1,e=32,n=16,i=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:s,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new S,d=new S,f=[],g=[],_=[],m=[];for(let p=0;p<=n;p++){let x=[],y=p/n,T=0;p===0&&o===0?T=.5/e:p===n&&c===Math.PI&&(T=-.5/e);for(let C=0;C<=e;C++){let A=C/e;u.x=-t*Math.cos(i+A*s)*Math.sin(o+y*a),u.y=t*Math.cos(o+y*a),u.z=t*Math.sin(i+A*s)*Math.sin(o+y*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),m.push(A+T,1-y),x.push(l++)}h.push(x)}for(let p=0;p<n;p++)for(let x=0;x<e;x++){let y=h[p][x+1],T=h[p][x],C=h[p+1][x],A=h[p+1][x+1];(p!==0||o>0)&&f.push(y,T,A),(p!==n-1||c<Math.PI)&&f.push(T,C,A)}this.setIndex(f),this.setAttribute("position",new Xt(g,3)),this.setAttribute("normal",new Xt(_,3)),this.setAttribute("uv",new Xt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var fn=class r extends me{constructor(t=1,e=.4,n=12,i=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:s},n=Math.floor(n),i=Math.floor(i);let o=[],a=[],c=[],l=[],h=new S,u=new S,d=new S;for(let f=0;f<=n;f++)for(let g=0;g<=i;g++){let _=g/i*s,m=f/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(_),u.y=(t+e*Math.cos(m))*Math.sin(_),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(g/i),l.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=i;g++){let _=(i+1)*f+g-1,m=(i+1)*(f-1)+g-1,p=(i+1)*(f-1)+g,x=(i+1)*f+g;o.push(_,m,x),o.push(m,p,x)}this.setIndex(o),this.setAttribute("position",new Xt(a,3)),this.setAttribute("normal",new Xt(c,3)),this.setAttribute("uv",new Xt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var oo=class r extends me{constructor(t=new io(new S(-1,-1,0),new S(-1,1,0),new S(1,1,0)),e=64,n=1,i=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:s};let o=t.computeFrenetFrames(e,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new S,c=new S,l=new at,h=new S,u=[],d=[],f=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new Xt(u,3)),this.setAttribute("normal",new Xt(d,3)),this.setAttribute("uv",new Xt(f,2));function _(){for(let y=0;y<e;y++)m(y);m(s===!1?e:0),x(),p()}function m(y){h=t.getPointAt(y/e,h);let T=o.normals[y],C=o.binormals[y];for(let A=0;A<=i;A++){let R=A/i*Math.PI*2,D=Math.sin(R),M=-Math.cos(R);c.x=M*T.x+D*C.x,c.y=M*T.y+D*C.y,c.z=M*T.z+D*C.z,c.normalize(),d.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,u.push(a.x,a.y,a.z)}}function p(){for(let y=1;y<=e;y++)for(let T=1;T<=i;T++){let C=(i+1)*(y-1)+(T-1),A=(i+1)*y+(T-1),R=(i+1)*y+T,D=(i+1)*(y-1)+T;g.push(C,A,D),g.push(A,R,D)}}function x(){for(let y=0;y<=e;y++)for(let T=0;T<=i;T++)l.x=y/e,l.y=T/i,f.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new r(new yg[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var bn=class extends yn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new yt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new yt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Uh,this.normalScale=new at(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},ao=class extends bn{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new at(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ae(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new yt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new yt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new yt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var co=class extends Qr{constructor(t){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(t)}copy(t){return super.copy(t),this.scale=t.scale,this.dashSize=t.dashSize,this.gapSize=t.gapSize,this}};function Rr(r,t,e){return!r||!e&&r.constructor===t?r:typeof t.BYTES_PER_ELEMENT=="number"?new t(r):Array.prototype.slice.call(r)}function vg(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}var ls=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],s=e[n-1];n:{t:{let o;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=e[++n],t<i)break t}o=e.length;break e}if(!(t>=s)){let a=e[1];t<a&&(n=2,s=a);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=s,s=e[--n-1],t>=s)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i;for(let o=0;o!==i;++o)e[o]=n[s+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},cc=class extends ls{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ml,endingEnd:Ml}}intervalChanged_(t,e,n){let i=this.parameterPositions,s=t-2,o=t+1,a=i[s],c=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Sl:s=t,a=2*e-n;break;case bl:s=i.length-2,a=e+i[s]-i[s+1];break;default:s=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Sl:o=t,c=2*n-e;break;case bl:o=1,c=n+i[1]-i[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-e)/(i-e),_=g*g,m=_*g,p=-d*m+2*d*_-d*g,x=(1+d)*m+(-1.5-2*d)*_+(-.5+d)*g+1,y=(-1-f)*m+(1.5+f)*_+.5*g,T=f*m-f*_;for(let C=0;C!==a;++C)s[C]=p*o[h+C]+x*o[l+C]+y*o[c+C]+T*o[u+C];return s}},lc=class extends ls{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(i-e),u=1-h;for(let d=0;d!==a;++d)s[d]=o[l+d]*u+o[c+d]*h;return s}},hc=class extends ls{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},pn=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Rr(e,this.TimeBufferType),this.values=Rr(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Rr(t.times,Array),values:Rr(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new hc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new lc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new cc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Pr:e=this.InterpolantFactoryMethodDiscrete;break;case Lr:e=this.InterpolantFactoryMethodLinear;break;case $o:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Pr;case this.InterpolantFactoryMethodLinear:return Lr;case this.InterpolantFactoryMethodSmooth:return $o}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){let n=this.times,i=n.length,s=0,o=i-1;for(;s!==i&&n[s]<t;)++s;for(;o!==-1&&n[o]>e;)--o;if(++o,s!==0||o!==i){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==s;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(i!==void 0&&vg(i))for(let a=0,c=i.length;a!==c;++a){let l=i[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===$o,s=t.length-1,o=1;for(let a=1;a<s;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(i)c=!0;else{let u=a*n,d=u-n,f=u+n;for(let g=0;g!==n;++g){let _=e[u+g];if(_!==e[d+g]||_!==e[f+g]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++o}}if(s>0){t[o]=t[s];for(let a=s*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}};pn.prototype.TimeBufferType=Float32Array;pn.prototype.ValueBufferType=Float32Array;pn.prototype.DefaultInterpolation=Lr;var wi=class extends pn{};wi.prototype.ValueTypeName="bool";wi.prototype.ValueBufferType=Array;wi.prototype.DefaultInterpolation=Pr;wi.prototype.InterpolantFactoryMethodLinear=void 0;wi.prototype.InterpolantFactoryMethodSmooth=void 0;var uc=class extends pn{};uc.prototype.ValueTypeName="color";var dc=class extends pn{};dc.prototype.ValueTypeName="number";var fc=class extends ls{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(i-e),l=t*a;for(let h=l+a;l!==h;l+=4)xn.slerpFlat(s,0,o,l-a,o,l,c);return s}},ks=class extends pn{InterpolantFactoryMethodLinear(t){return new fc(this.times,this.values,this.getValueSize(),t)}};ks.prototype.ValueTypeName="quaternion";ks.prototype.DefaultInterpolation=Lr;ks.prototype.InterpolantFactoryMethodSmooth=void 0;var Ei=class extends pn{};Ei.prototype.ValueTypeName="string";Ei.prototype.ValueBufferType=Array;Ei.prototype.DefaultInterpolation=Pr;Ei.prototype.InterpolantFactoryMethodLinear=void 0;Ei.prototype.InterpolantFactoryMethodSmooth=void 0;var pc=class extends pn{};pc.prototype.ValueTypeName="vector";var mc=class{constructor(t,e,n){let i=this,s=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,s===!1&&i.onStart!==void 0&&i.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],g=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null}}},Mg=new mc,gc=class{constructor(t){this.manager=t!==void 0?t:Mg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,s){n.load(t,i,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};gc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Hs=class extends de{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new yt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),e}},lo=class extends Hs{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(de.DEFAULT_UP),this.updateMatrix(),this.groundColor=new yt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Ea=new $t,vh=new S,Mh=new S,ho=class{constructor(t){this.camera=t,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new at(512,512),this.map=null,this.mapPass=null,this.matrix=new $t,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Fs,this._frameExtents=new at(1,1),this._viewportCount=1,this._viewports=[new oe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;vh.setFromMatrixPosition(t.matrixWorld),e.position.copy(vh),Mh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Mh),e.updateMatrixWorld(),Ea.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ea),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ea)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},_c=class extends ho{constructor(){super(new Re(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){let e=this.camera,n=Fr*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height,s=t.distance||e.far;(n!==e.fov||i!==e.aspect||s!==e.far)&&(e.fov=n,e.aspect=i,e.far=s,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}},hs=class extends Hs{constructor(t,e,n=0,i=Math.PI/3,s=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(de.DEFAULT_UP),this.updateMatrix(),this.target=new de,this.distance=n,this.angle=i,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new _c}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},Sh=new $t,As=new S,Ta=new S,xc=class extends ho{constructor(){super(new Re(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new at(4,2),this._viewportCount=6,this._viewports=[new oe(2,1,1,1),new oe(0,1,1,1),new oe(3,1,1,1),new oe(1,1,1,1),new oe(3,0,1,1),new oe(1,0,1,1)],this._cubeDirections=[new S(1,0,0),new S(-1,0,0),new S(0,0,1),new S(0,0,-1),new S(0,1,0),new S(0,-1,0)],this._cubeUps=[new S(0,1,0),new S(0,1,0),new S(0,1,0),new S(0,1,0),new S(0,0,1),new S(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,i=this.matrix,s=t.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),As.setFromMatrixPosition(t.matrixWorld),n.position.copy(As),Ta.copy(n.position),Ta.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Ta),n.updateMatrixWorld(),i.makeTranslation(-As.x,-As.y,-As.z),Sh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Sh)}},us=class extends Hs{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new xc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}};var Tc="\\[\\]\\.:\\/",Sg=new RegExp("["+Tc+"]","g"),Ac="[^"+Tc+"]",bg="[^"+Tc.replace("\\.","")+"]",wg=/((?:WC+[\/:])*)/.source.replace("WC",Ac),Eg=/(WCOD+)?/.source.replace("WCOD",bg),Tg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ac),Ag=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ac),Rg=new RegExp("^"+wg+Eg+Tg+Ag+"$"),Cg=["material","materials","bones","map"],yc=class{constructor(t,e,n){let i=n||ce.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ce=class r{constructor(t,e,n){this.path=e,this.parsedPath=n||r.parseTrackName(e),this.node=r.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new r.Composite(t,e,n):new r(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Sg,"")}static parseTrackName(t){let e=Rg.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);Cg.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,s=e.propertyIndex;if(t||(t=r.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[i];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ce.Composite=yc;ce.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ce.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ce.prototype.GetterByBindingType=[ce.prototype._getValue_direct,ce.prototype._getValue_array,ce.prototype._getValue_arrayElement,ce.prototype._getValue_toArray];ce.prototype.SetterByBindingTypeAndVersioning=[[ce.prototype._setValue_direct,ce.prototype._setValue_direct_setNeedsUpdate,ce.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ce.prototype._setValue_array,ce.prototype._setValue_array_setNeedsUpdate,ce.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ce.prototype._setValue_arrayElement,ce.prototype._setValue_arrayElement_setNeedsUpdate,ce.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ce.prototype._setValue_fromArray,ce.prototype._setValue_fromArray_setNeedsUpdate,ce.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Vg=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:vc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=vc);var jt={sim:{fixedDt:.008333333333333333,maxSubSteps:12},player:{walkSpeed:4.6,sprintSpeed:6.9,accel:70,airAccel:18,friction:14,jumpHeight:1.3,gravity:26,radius:.32,height:1.75,eyeHeight:1.58,maxSlopeDeg:36,coyoteTime:.12,jumpBuffer:.14,staminaMax:3.2,staminaRegen:.9,staminaMinToSprint:.6,swimSpeed:2.1,swimDepth:1.25,climbMaxRise:2.9,climbDuration:.5,maxInheritSpeed:9,fallKillY:-8},camera:{fov:75,sensitivity:1,thirdPersonDistance:4.2,thirdPersonHeight:.35,switchTime:.3,pitchLimitDeg:85},water:{level:0,entryDepth:.3,rippleSlots:32},noise:{dryFactor:.55,playerSplash:1,swim:.5,tread:.22,sprintStep:.32,wetStep:.35,hardLanding:.4,pebble:.45,can:.85,canClatter:.5,flareSplash:.4,priority:{playerSplash:3,swim:3,tread:2,wetStep:2,can:2,flareSplash:1,pebble:1,canClatter:1,sprintStep:1,hardLanding:1},priorityDecayPerSec:.5},monster:{patrolSpeed:2,investigateSpeed:4,approachSpeed:6,turnRate:3.2,hearingRadius:38,reactionDelay:.65,searchDuration:4.5,searchRadius:2.6,senseRadius:3,attackRange:2.7,grabMaxHeightAboveWater:2,attackPrepTime:.8,stunDuration:6,stunImmunity:10,recoveryTime:1.6,idleTime:3.5,roomMargin:1.4},items:{pebble:{start:6,max:12,cooldown:.45,speed:14,skips:3,skipInterval:.26},can:{start:2,max:4,cooldown:.8,speed:12.5,floatTime:6},flare:{start:1,max:3,cooldown:1,speed:11,burnTime:10,stunRadius:7.5},flashlight:{},throwGravity:20},difficulty:{easy:{label:"Easy",obstacleSpeed:.8,warnMult:1.4,sinkMult:.65,tiltMult:.65,hearingMult:.75,monsterSpeedMult:.8,senseMult:.75,previewMult:1.45,rewardMult:.6,extraPlatforms:!0},normal:{label:"Normal",obstacleSpeed:1,warnMult:1,sinkMult:1,tiltMult:1,hearingMult:1,monsterSpeedMult:1,senseMult:1,previewMult:1,rewardMult:1,extraPlatforms:!1}},rewards:{perRoom:10,dryRoomBonus:5,escapeBonus:50,parTimeSec:600,timeBonusPerSec:.1}},qh={sensitivity:1,fov:75,invertY:!1,cameraMode:"first",master:.8,sfx:1,ambience:.8,music:.6,quality:"medium"};var Jt=(r,t,e)=>r<t?t:r>e?e:r,Ce=(r,t,e)=>r+(t-r)*e,mo=r=>r*r*(3-2*r),wn=(r,t,e,n)=>Ce(r,t,1-Math.exp(-e*n)),Yh=Math.PI*2,fs=Math.PI/180;function Se(r){let t=r>>>0;return function(){t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function ps(r,t){let e=t-r;for(;e>Math.PI;)e-=Yh;for(;e<-Math.PI;)e+=Yh;return e}function Rc(r,t){let e=0;for(let i of t)e+=i.d;let n=(r%e+e)%e;for(let i=0;i<t.length;i++){let s=t[i];if(n<s.d||i===t.length-1){let o=Jt(n/s.d,0,1),a=s.ease==="linear"?o:s.ease==="in"?o*o:s.ease==="out"?1-(1-o)*(1-o):mo(o);return{v:Ce(s.a,s.b,a),name:s.name,u:o,i}}n-=s.d}return{v:t[0].a,name:t[0].name,u:0,i:0}}function Vs(r){let t=Math.floor(r/60),e=Math.floor(r%60),n=Math.floor(r*100%100);return`${t}:${String(e).padStart(2,"0")}.${String(n).padStart(2,"0")}`}function ms(r,t){try{if(t===void 0)return JSON.parse(localStorage.getItem(r));localStorage.setItem(r,JSON.stringify(t))}catch{return null}return t}var Zh=new S,$h=new S,Vn=new S,go=new S,Ti=new S,_o=new Lt,xo=class{constructor(t,e,n,i,s={}){this.obj=t,this.he=new S(e,n,i),this.matrix=new $t,this.prev=new $t,this.inv=new $t,this.center=new S,this.radius=this.he.length(),this.active=s.active!==!1,this.dynamic=!!s.dynamic,this.conveyor=s.conveyor||null,this.walkable=s.walkable!==!1,this.tag=s.tag||"",this.owner=s.owner||null,this.blocksCamera=s.blocksCamera!==!1,this.surface=s.surface||"metal",this.room=-1,this.occupied=!1,this._init=!1}sync(){this._init?(this.prev.copy(this.matrix),this.obj.updateWorldMatrix(!0,!1),this.matrix.copy(this.obj.matrixWorld)):(this.obj.updateWorldMatrix(!0,!1),this.matrix.copy(this.obj.matrixWorld),this.prev.copy(this.matrix),this._init=!0),this.inv.copy(this.matrix).invert(),this.center.setFromMatrixPosition(this.matrix)}ray(t,e,n,i){Zh.copy(t).applyMatrix4(this.inv),$h.copy(e).transformDirection(this.inv);let s=-1/0,o=1/0,a=-1,c=1,l=this.he;for(let h=0;h<3;h++){let u=Zh.getComponent(h),d=$h.getComponent(h),f=l.getComponent(h);if(Math.abs(d)<1e-9){if(u<-f||u>f)return null}else{let g=(-f-u)/d,_=(f-u)/d,m=-1;if(g>_){let p=g;g=_,_=p,m=1}if(g>s&&(s=g,a=h,c=m),_<o&&(o=_),s>o)return null}}return s<0||s>n||a<0?null:(Ti.set(0,0,0).setComponent(a,c),_o.setFromMatrix4(this.matrix),i.t=s,i.normal.copy(Ti).applyMatrix3(_o).normalize(),i)}sphere(t,e,n){if(t.distanceToSquared(this.center)>(e+this.radius)*(e+this.radius))return!1;Vn.copy(t).applyMatrix4(this.inv);let i=this.he;go.set(Math.max(-i.x,Math.min(i.x,Vn.x)),Math.max(-i.y,Math.min(i.y,Vn.y)),Math.max(-i.z,Math.min(i.z,Vn.z))),Ti.subVectors(Vn,go);let s=Ti.length();if(s>e)return!1;if(s<1e-6){let o=1/0,a=0;for(let c=0;c<3;c++){let l=i.getComponent(c)-Math.abs(Vn.getComponent(c));l<o&&(o=l,a=c)}Ti.set(0,0,0).setComponent(a,Math.sign(Vn.getComponent(a))||1),n.depth=o+e}else Ti.multiplyScalar(1/s),n.depth=e-s;return _o.setFromMatrix4(this.matrix),n.normal.copy(Ti).applyMatrix3(_o).normalize(),!0}pointVelocity(t,e,n){return Vn.copy(t).applyMatrix4(Pg.copy(this.prev).invert()),go.copy(Vn).applyMatrix4(this.matrix),n.subVectors(go,t).multiplyScalar(1/e)}yawOf(t){let e=t.elements;return Math.atan2(-e[2],e[0])}},Pg=new $t,yo=class{constructor(){this.all=[],this.active=[],this._hit={t:0,normal:new S},this._sp={depth:0,normal:new S}}add(t,e=-1){return t.room=e,this.all.push(t),t.sync(),t}setActiveRooms(t){this.active=this.all.filter(e=>e.room===-1||t.has(e.room));for(let e of this.active)e.sync(),e.sync()}syncDynamic(){for(let t of this.active)t.dynamic&&t.sync()}raycast(t,e,n,i=null){let s=null,o=n,a=this._hit;for(let c of this.active){if(!c.active||i&&!i(c))continue;let l=o+c.radius;c.center.distanceToSquared(t)>l*l||c.ray(t,e,o,a)&&a.t<=o&&(o=a.t,s={t:a.t,normal:a.normal.clone(),collider:c})}return s}sphereOverlaps(t,e,n,i=null){let s=this._sp;for(let o of this.active)o.active&&(i&&!i(o)||o.sphere(t,e,s)&&n(o,s.normal,s.depth))}};var vo=8,Mo=12,Lg=`
varying vec3 vWorld;
void main(){
  vec4 w = modelMatrix * vec4(position, 1.0);
  vWorld = w.xyz;
  gl_Position = projectionMatrix * viewMatrix * w;
}`,Ig=`
#define RIPPLES ${jt.water.rippleSlots}
#define LIGHTS ${vo}
#define LAMPS ${Mo}
uniform float uTime;
uniform vec4 uRipples[RIPPLES];
uniform vec3 uLightPos[LIGHTS];
uniform vec3 uLightCol[LIGHTS];
uniform vec3 uLampPos[LAMPS];
uniform vec3 uLampCol[LAMPS];
uniform vec3 uDeep;
uniform vec3 uShallow;
uniform vec3 uSky;
uniform vec3 uFogColor;
uniform float uFogDensity;
uniform float uDetail;
varying vec3 vWorld;

void main(){
  vec2 p = vWorld.xz;
  // calm base motion: a few slow, low sine waves
  vec2 g = vec2(0.0);
  g.x += 0.018 * cos(p.x * 1.7 + uTime * 0.8) + 0.012 * cos((p.x + p.y) * 2.9 - uTime * 1.1);
  g.y += 0.018 * cos(p.y * 1.5 - uTime * 0.7) + 0.012 * cos((p.x - p.y) * 3.3 + uTime * 0.9);
  g += uDetail * 0.008 * vec2(cos(p.y * 9.0 + uTime * 2.0), cos(p.x * 8.0 - uTime * 2.3));
  float foam = 0.0;
  for (int i = 0; i < RIPPLES; i++) {
    vec4 r = uRipples[i];
    if (r.w <= 0.0) continue;
    float age = uTime - r.z;
    if (age < 0.0 || age > 5.0) continue;
    vec2 d = p - r.xy;
    float dist = length(d) + 1e-4;
    float front = age * 2.1 + 0.15;
    float x = dist - front;
    float width = 0.9 + age * 0.35;
    float env = r.w * exp(-age * 0.9) * exp(-(x * x) / (width * width));
    float ph = x * 6.5;
    float slope = env * cos(ph) * 0.55;
    g += (d / dist) * slope;
    foam += env * max(0.0, sin(ph)) * smoothstep(0.0, 0.5, age + 0.1) * 0.9;
    // centre churn right after impact
    float core = r.w * exp(-age * 3.0) * exp(-dist * dist * 2.0);
    foam += core * 1.4;
  }
  vec3 n = normalize(vec3(-g.x, 1.0, -g.y));
  vec3 toCam = cameraPosition - vWorld;
  float camDist = length(toCam);
  vec3 v = toCam / camDist;
  float ndv = max(dot(n, v), 0.0);
  float fres = 0.03 + 0.97 * pow(1.0 - ndv, 5.0);

  vec3 col = mix(uDeep, uShallow, 0.35 + 0.25 * (1.0 - ndv));
  vec3 spec = vec3(0.0);
  vec3 glow = vec3(0.0);
  for (int i = 0; i < LIGHTS; i++) {
    vec3 L = uLightPos[i] - vWorld;
    float dl = length(L);
    L /= dl;
    vec3 h = normalize(L + v);
    float nh = max(dot(n, h), 0.0);
    float att = 1.0 / (1.0 + dl * dl * 0.012);
    spec += uLightCol[i] * (pow(nh, 420.0) * 9.0 + pow(nh, 60.0) * 0.12) * att;
    glow += uLightCol[i] * att * 0.02 * max(dot(n, L), 0.0);
  }
  // emissive lamps: reflection-only streaks
  vec3 rv = reflect(-v, n);
  for (int i = 0; i < LAMPS; i++) {
    vec3 L = uLampPos[i] - vWorld;
    float dl = length(L);
    L /= dl;
    float rl = max(dot(rv, L), 0.0);
    float att = 1.0 / (1.0 + dl * dl * 0.03);
    spec += uLampCol[i] * (pow(rl, 900.0) * 14.0 + pow(rl, 90.0) * 0.6) * att;
  }
  vec3 refl = uSky + spec;
  col = mix(col + glow, refl, fres) + spec * 0.55;
  col += foam * vec3(0.55, 0.75, 0.72) * 0.5;
  float alpha = clamp(mix(0.8, 0.97, fres) + foam * 0.2, 0.0, 1.0);
  float fogF = 1.0 - exp(-uFogDensity * uFogDensity * camDist * camDist);
  col = mix(col, uFogColor, fogF);
  gl_FragColor = vec4(col, alpha);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,So=class{constructor(t,{minX:e,maxX:n,minZ:i,maxZ:s,level:o=jt.water.level}){this.level=o,this.time=0;let a=jt.water.rippleSlots;this.ripples=Array.from({length:a},()=>new oe(0,0,-100,0)),this.slot=0;let c=Array.from({length:vo},()=>new S(0,-100,0)),l=Array.from({length:vo},()=>new S(0,0,0));this.uniforms={uTime:{value:0},uRipples:{value:this.ripples},uLightPos:{value:c},uLightCol:{value:l},uLampPos:{value:Array.from({length:Mo},()=>new S(0,-100,0))},uLampCol:{value:Array.from({length:Mo},()=>new S)},uDeep:{value:new yt(69906)},uShallow:{value:new yt(471087)},uSky:{value:new yt(398356)},uFogColor:{value:new yt(330765)},uFogDensity:{value:.035},uDetail:{value:1}};let h=new sn({vertexShader:Lg,fragmentShader:Ig,uniforms:this.uniforms,transparent:!0,depthWrite:!1}),u=n-e,d=s-i,f=new si(u,d,1,1);f.rotateX(-Math.PI/2),this.mesh=new X(f,h),this.mesh.position.set((e+n)/2,o,(i+s)/2),this.mesh.renderOrder=2,t.add(this.mesh),this.splashes=new Cc(t)}setFog(t,e){this.uniforms.uFogColor.value.copy(t),this.uniforms.uFogDensity.value=e}setLights(t){let e=this.uniforms.uLightPos.value,n=this.uniforms.uLightCol.value;for(let i=0;i<vo;i++){let s=t[i];if(s&&s.visible&&s.intensity>0){s.getWorldPosition(e[i]);let o=Math.min(s.intensity,60)/20;n[i].set(s.color.r*o,s.color.g*o,s.color.b*o)}else e[i].set(0,-100,0),n[i].set(0,0,0)}}setLamps(t){let e=this.uniforms.uLampPos.value,n=this.uniforms.uLampCol.value;for(let i=0;i<Mo;i++){let s=t[i];s?(e[i].copy(s.pos),n[i].set(s.color.r,s.color.g,s.color.b)):(e[i].set(0,-100,0),n[i].set(0,0,0))}}addRipple(t,e,n){this.ripples[this.slot].set(t,e,this.time,Math.min(n,2)),this.slot=(this.slot+1)%this.ripples.length}splash(t,e){this.addRipple(t.x,t.z,.35+e*.55),e>.7&&(this.ripples[this.slot].set(t.x,t.z,this.time+.25,.3+e*.3),this.slot=(this.slot+1)%this.ripples.length),this.splashes.burst(t.x,this.level,t.z,e)}update(t){this.time+=t,this.uniforms.uTime.value=this.time,this.splashes.update(t)}isBelow(t){return t<this.level}},Cc=class{constructor(t){this.N=900,this.pos=new Float32Array(900*3),this.vel=new Float32Array(900*3),this.life=new Float32Array(900),this.maxLife=new Float32Array(900),this.size=new Float32Array(900),this.alpha=new Float32Array(900),this.next=0;let n=new me;n.setAttribute("position",new ye(this.pos,3)),n.setAttribute("aSize",new ye(this.size,1)),n.setAttribute("aAlpha",new ye(this.alpha,1));let i=new sn({transparent:!0,depthWrite:!1,uniforms:{uScale:{value:400}},vertexShader:`
        attribute float aSize; attribute float aAlpha; varying float vA; uniform float uScale;
        void main(){ vA = aAlpha; vec4 mv = modelViewMatrix * vec4(position,1.0);
          gl_PointSize = aSize * uScale / max(0.5, -mv.z); gl_Position = projectionMatrix * mv; }`,fragmentShader:`
        varying float vA;
        void main(){ vec2 c = gl_PointCoord - 0.5; float d = dot(c,c); if (d > 0.25) discard;
          float a = vA * smoothstep(0.25, 0.05, d);
          gl_FragColor = vec4(vec3(0.72, 0.88, 0.86), a); }`});this.points=new eo(n,i),this.points.frustumCulled=!1,this.points.renderOrder=3,t.add(this.points),this.geo=n,this.scaleUniform=i.uniforms.uScale}burst(t,e,n,i){let s=Math.round(8+i*46);for(let o=0;o<s;o++){let a=this.next;this.next=(this.next+1)%this.N;let c=Math.random()*Math.PI*2,l=Math.random()<.6,h=l?(.8+Math.random()*1.6)*(.6+i*.7):Math.random()*.8,u=l?(1.5+Math.random()*2.5)*(.6+i*.8):(3+Math.random()*4)*(.5+i*.7);this.pos[a*3]=t+Math.cos(c)*.1*i,this.pos[a*3+1]=e+.02,this.pos[a*3+2]=n+Math.sin(c)*.1*i,this.vel[a*3]=Math.cos(c)*h,this.vel[a*3+1]=u,this.vel[a*3+2]=Math.sin(c)*h;let d=.5+Math.random()*.7;this.life[a]=d,this.maxLife[a]=d,this.size[a]=.025+Math.random()*.05*(.6+i*.5)}}update(t){let e=this.pos,n=this.vel;for(let i=0;i<this.N;i++){if(this.life[i]<=0){this.alpha[i]=0;continue}this.life[i]-=t,n[i*3+1]-=14*t,e[i*3]+=n[i*3]*t,e[i*3+1]+=n[i*3+1]*t,e[i*3+2]+=n[i*3+2]*t,e[i*3+1]<jt.water.level&&(this.life[i]=0),this.alpha[i]=Math.max(0,this.life[i]/this.maxLife[i])*.85}this.geo.attributes.position.needsUpdate=!0,this.geo.attributes.aAlpha.needsUpdate=!0,this.geo.attributes.aSize.needsUpdate=!0}setViewportHeight(t){this.scaleUniform.value=t*.9}};var Ai=new S,Ri=new S,bo=class{constructor(){this.ctx=null,this.enabled=!1,this.volumes={master:.8,sfx:1,ambience:.8,music:.6},this.loops=new Set,this.listenerPos=new S,this.underwater=0}init(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume();return}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=this.ctx=new t;this.master=e.createGain(),this.muffle=e.createBiquadFilter(),this.muffle.type="lowpass",this.muffle.frequency.value=2e4;let n=e.createDynamicsCompressor();n.threshold.value=-16,n.ratio.value=4,this.master.connect(this.muffle).connect(n).connect(e.destination),this.sfx=e.createGain(),this.amb=e.createGain(),this.music=e.createGain(),this.ui=e.createGain(),this.sfx.connect(this.master),this.amb.connect(this.master),this.music.connect(this.master),this.ui.connect(this.master),this.reverb=e.createConvolver(),this.reverb.buffer=this._impulse(2.8,2.6),this.reverbIn=e.createGain(),this.reverbIn.gain.value=.55,this.reverbIn.connect(this.reverb).connect(this.sfx),this.noiseBuf=this._noise(2,"white"),this.brownBuf=this._noise(4,"brown"),this.applyVolumes(),this.enabled=!0,this._startAmbience(),this._startMusic()}_noise(t,e){let n=this.ctx,i=Math.floor(n.sampleRate*t),s=n.createBuffer(1,i,n.sampleRate),o=s.getChannelData(0),a=0;for(let c=0;c<i;c++){let l=Math.random()*2-1;e==="brown"?(a=(a+.02*l)/1.02,o[c]=a*3.5):o[c]=l}return s}_impulse(t,e){let n=this.ctx,i=Math.floor(n.sampleRate*t),s=n.createBuffer(2,i,n.sampleRate);for(let o=0;o<2;o++){let a=s.getChannelData(o);for(let c=0;c<i;c++)a[c]=(Math.random()*2-1)*Math.pow(1-c/i,e)}return s}setVolumes(t){Object.assign(this.volumes,t),this.applyVolumes()}applyVolumes(){if(!this.ctx)return;let t=this.ctx.currentTime;this.master.gain.setTargetAtTime(this.volumes.master,t,.05),this.sfx.gain.setTargetAtTime(this.volumes.sfx,t,.05),this.ui.gain.setTargetAtTime(this.volumes.sfx*.8,t,.05),this.amb.gain.setTargetAtTime(this.volumes.ambience,t,.05),this.music.gain.setTargetAtTime(this.volumes.music,t,.05)}setPaused(t){this.ctx&&(t?this.ctx.suspend():this.ctx.resume())}updateListener(t,e=0){if(!this.ctx)return;let n=this.ctx.listener;t.getWorldPosition(this.listenerPos),t.getWorldDirection(Ai),Ri.set(0,1,0).applyQuaternion(t.quaternion);let i=this.ctx.currentTime;n.positionX?(n.positionX.setTargetAtTime(this.listenerPos.x,i,.02),n.positionY.setTargetAtTime(this.listenerPos.y,i,.02),n.positionZ.setTargetAtTime(this.listenerPos.z,i,.02),n.forwardX.setTargetAtTime(Ai.x,i,.02),n.forwardY.setTargetAtTime(Ai.y,i,.02),n.forwardZ.setTargetAtTime(Ai.z,i,.02),n.upX.setTargetAtTime(Ri.x,i,.02),n.upY.setTargetAtTime(Ri.y,i,.02),n.upZ.setTargetAtTime(Ri.z,i,.02)):(n.setPosition(this.listenerPos.x,this.listenerPos.y,this.listenerPos.z),n.setOrientation(Ai.x,Ai.y,Ai.z,Ri.x,Ri.y,Ri.z)),e!==this.underwater&&(this.underwater=e,this.muffle.frequency.setTargetAtTime(e>.5?500:e>0?2600:2e4,i,.08))}_spatial(t,{ref:e=3,roll:n=1.15,reverb:i=.35,bus:s=null}={}){let o=this.ctx,a=o.createPanner();if(a.panningModel="HRTF",a.distanceModel="inverse",a.refDistance=e,a.maxDistance=120,a.rolloffFactor=n,a.positionX?(a.positionX.value=t.x,a.positionY.value=t.y,a.positionZ.value=t.z):a.setPosition(t.x,t.y,t.z),a.connect(s||this.sfx),i>0){let c=o.createGain();c.gain.value=i,a.connect(c).connect(this.reverbIn)}return a}_env(t,e,n,i,s,o=0){let a=t.gain;a.setValueAtTime(1e-4,e),a.exponentialRampToValueAtTime(Math.max(i,2e-4),e+n),a.exponentialRampToValueAtTime(Math.max(o,1e-4),e+n+s)}_noiseSrc(t=this.noiseBuf,e=1){let n=this.ctx.createBufferSource();return n.buffer=t,n.loop=!0,n.playbackRate.value=e,n.loopStart=Math.random()*1.5,n}_osc(t,e){let n=this.ctx.createOscillator();return n.type=t,n.frequency.value=e,n}_ok(){return this.enabled&&this.ctx&&this.ctx.state==="running"}splash(t,e=1){if(!this._ok())return;let n=this.ctx,i=n.currentTime,s=this._spatial(t,{ref:2+e*3,reverb:.4+e*.2}),o=this._noiseSrc(),a=n.createBiquadFilter();a.type="bandpass",a.Q.value=.8,a.frequency.setValueAtTime(1800+e*300,i),a.frequency.exponentialRampToValueAtTime(260+100/(e+.2),i+.25+e*.4);let c=n.createGain(),l=.18+e*.55;if(this._env(c,i,.008,.55+e*.5,l),o.connect(a).connect(c).connect(s),o.start(i),o.stop(i+l+.1),e>.6){let u=this._osc("sine",110);u.frequency.exponentialRampToValueAtTime(42,i+.3);let d=n.createGain();this._env(d,i,.01,.6*e,.35),u.connect(d).connect(s),u.start(i),u.stop(i+.5)}let h=Math.round(3+e*7);for(let u=0;u<h;u++)this._drop(s,i+.05+Math.random()*(.3+e*.6),.12+Math.random()*.15)}_drop(t,e,n){let i=this.ctx,s=this._osc("sine",900+Math.random()*1800);s.frequency.exponentialRampToValueAtTime(s.frequency.value*1.8,e+.04);let o=i.createGain();this._env(o,e,.003,n,.05),s.connect(o).connect(t),s.start(e),s.stop(e+.08)}waterMove(t,e=.4){if(!this._ok())return;let n=this.ctx,i=n.currentTime,s=this._spatial(t,{ref:2,reverb:.3}),o=this._noiseSrc(this.noiseBuf,.6),a=n.createBiquadFilter();a.type="lowpass",a.frequency.setValueAtTime(900,i),a.frequency.linearRampToValueAtTime(500,i+.4);let c=n.createGain();this._env(c,i,.06,e,.45),o.connect(a).connect(c).connect(s),o.start(i),o.stop(i+.6);for(let l=0;l<2;l++)this._drop(s,i+.1+Math.random()*.3,.06)}bubbles(t,e=4){if(!this._ok())return;let n=this.ctx.currentTime,i=this._spatial(t,{ref:1.5,reverb:.2});for(let s=0;s<e;s++){let o=n+Math.random()*.6,a=this._osc("sine",300+Math.random()*400);a.frequency.exponentialRampToValueAtTime(a.frequency.value*2.2,o+.06);let c=this.ctx.createGain();this._env(c,o,.004,.12,.07),a.connect(c).connect(i),a.start(o),a.stop(o+.1)}}footstep(t,e="metal",n=1){if(!this._ok())return;let i=this.ctx,s=i.currentTime;if(e==="wet")return this.waterMove(t,.25*n);let o=this._spatial(t,{ref:1.5,reverb:.25}),a=this._noiseSrc(),c=i.createBiquadFilter();c.type="bandpass",c.frequency.value=e==="metal"?2400:e==="plastic"?1500:800,c.Q.value=e==="metal"?3:1;let l=i.createGain();if(this._env(l,s,.003,.22*n,.07),a.connect(c).connect(l).connect(o),a.start(s),a.stop(s+.12),e==="metal"){let h=this._osc("triangle",380+Math.random()*120),u=i.createGain();this._env(u,s,.002,.05*n,.12),h.connect(u).connect(o),h.start(s),h.stop(s+.16)}}land(t,e=.5,n="metal"){if(!this._ok())return;let i=this.ctx,s=i.currentTime,o=this._spatial(t,{ref:2,reverb:.35}),a=this._osc("sine",120);a.frequency.exponentialRampToValueAtTime(50,s+.12);let c=i.createGain();this._env(c,s,.004,.35*e+.1,.16),a.connect(c).connect(o),a.start(s),a.stop(s+.25),this.footstep(t,n,1.4*e+.4)}jump(t){if(!this._ok())return;let e=this.ctx,n=e.currentTime,i=this._spatial(t,{ref:1,reverb:.1}),s=this._noiseSrc(),o=e.createBiquadFilter();o.type="highpass",o.frequency.value=1500;let a=e.createGain();this._env(a,n,.01,.05,.1),s.connect(o).connect(a).connect(i),s.start(n),s.stop(n+.15)}throwWhoosh(t){if(!this._ok())return;let e=this.ctx,n=e.currentTime,i=this._spatial(t,{ref:1,reverb:.1}),s=this._noiseSrc(),o=e.createBiquadFilter();o.type="bandpass",o.Q.value=2,o.frequency.setValueAtTime(600,n),o.frequency.exponentialRampToValueAtTime(2500,n+.18);let a=e.createGain();this._env(a,n,.04,.18,.18),s.connect(o).connect(a).connect(i),s.start(n),s.stop(n+.3)}clatter(t,e=.6){if(!this._ok())return;let n=this.ctx,i=n.currentTime,s=this._spatial(t,{ref:2.5,reverb:.45});for(let o=0;o<4;o++){let a=i+o*(.07+Math.random()*.06),c=this._osc("square",900+Math.random()*900),l=n.createBiquadFilter();l.type="bandpass",l.frequency.value=2200+Math.random()*1500,l.Q.value=6;let h=n.createGain();this._env(h,a,.002,e*.25*(1-o*.2),.08),c.connect(l).connect(h).connect(s),c.start(a),c.stop(a+.12)}}clunk(t,e=.6,n=1){if(!this._ok())return;let i=this.ctx,s=i.currentTime,o=this._spatial(t,{ref:3,reverb:.5}),a=this._osc("triangle",90*n);a.frequency.exponentialRampToValueAtTime(45*n,s+.2);let c=i.createGain();this._env(c,s,.003,e*.6,.25),a.connect(c).connect(o),a.start(s),a.stop(s+.3);let l=this._noiseSrc(),h=i.createBiquadFilter();h.type="bandpass",h.frequency.value=1200*n,h.Q.value=2;let u=i.createGain();this._env(u,s,.002,e*.3,.09),l.connect(h).connect(u).connect(o),l.start(s),l.stop(s+.12)}whir(t,e=.6,n=.3,i=1){if(!this._ok())return;let s=this.ctx,o=s.currentTime,a=this._spatial(t,{ref:3,reverb:.35}),c=this._osc("sawtooth",70*i);c.frequency.linearRampToValueAtTime(110*i,o+e*.5),c.frequency.linearRampToValueAtTime(65*i,o+e);let l=s.createBiquadFilter();l.type="lowpass",l.frequency.value=600;let h=s.createGain();h.gain.setValueAtTime(1e-4,o),h.gain.linearRampToValueAtTime(n,o+.08),h.gain.setValueAtTime(n,o+e-.1),h.gain.linearRampToValueAtTime(1e-4,o+e),c.connect(l).connect(h).connect(a),c.start(o),c.stop(o+e+.05)}slide(t,e=.5,n=.35){if(!this._ok())return;let i=this.ctx,s=i.currentTime,o=this._spatial(t,{ref:3,reverb:.4}),a=this._noiseSrc(this.noiseBuf,.5),c=i.createBiquadFilter();c.type="bandpass",c.Q.value=4,c.frequency.setValueAtTime(500,s),c.frequency.linearRampToValueAtTime(900,s+e);let l=i.createGain();l.gain.setValueAtTime(1e-4,s),l.gain.linearRampToValueAtTime(n,s+.05),l.gain.setValueAtTime(n,s+e-.05),l.gain.linearRampToValueAtTime(1e-4,s+e),a.connect(c).connect(l).connect(o),a.start(s),a.stop(s+e+.05),this.clunk(t,n*.8,1.3)}rattle(t,e=1,n=.35){if(!this._ok())return;let i=this.ctx,s=i.currentTime,o=this._spatial(t,{ref:3,reverb:.4}),a=Math.round(e*22);for(let c=0;c<a;c++){let l=s+c/a*e+Math.random()*.01,h=this._noiseSrc(),u=i.createBiquadFilter();u.type="bandpass",u.frequency.value=1400+Math.random()*1600,u.Q.value=5;let d=i.createGain();this._env(d,l,.001,n*(.5+.5*(c/a)),.03),h.connect(u).connect(d).connect(o),h.start(l),h.stop(l+.05)}}creak(t,e=.8,n=.25){if(!this._ok())return;let i=this.ctx,s=i.currentTime,o=this._spatial(t,{ref:3,reverb:.45}),a=this._osc("sawtooth",160+Math.random()*60);a.frequency.linearRampToValueAtTime(110+Math.random()*50,s+e);let c=this._osc("square",28+Math.random()*12),l=i.createGain();l.gain.value=.5;let h=i.createBiquadFilter();h.type="bandpass",h.frequency.value=900,h.Q.value=6;let u=i.createGain();u.gain.setValueAtTime(1e-4,s),u.gain.linearRampToValueAtTime(n,s+e*.3),u.gain.linearRampToValueAtTime(1e-4,s+e);let d=i.createGain();d.gain.value=.5,c.connect(l).connect(d.gain),a.connect(h).connect(d).connect(u).connect(o),a.start(s),c.start(s),a.stop(s+e+.05),c.stop(s+e+.05)}buzzer(t,e=.4,n=.25){if(!this._ok())return;let i=this.ctx,s=i.currentTime,o=this._spatial(t,{ref:4,reverb:.5}),a=this._osc("square",220),c=i.createBiquadFilter();c.type="lowpass",c.frequency.value=1400;let l=i.createGain();l.gain.setValueAtTime(1e-4,s),l.gain.linearRampToValueAtTime(n,s+.01),l.gain.setValueAtTime(n,s+e-.02),l.gain.linearRampToValueAtTime(1e-4,s+e),a.connect(c).connect(l).connect(o),a.start(s),a.stop(s+e+.02)}beep(t,e=880,n=.12,i=.18){if(!this._ok())return;let s=this.ctx,o=s.currentTime,a=t?this._spatial(t,{ref:4,reverb:.4}):this.ui,c=this._osc("sine",e),l=s.createGain();this._env(l,o,.005,i,n),c.connect(l).connect(a),c.start(o),c.stop(o+n+.05)}growl(t,e=.6,n=1.4){if(!this._ok())return;let i=this.ctx,s=i.currentTime,o=this._spatial(t,{ref:6,roll:.9,reverb:.6}),a=48+Math.random()*10;for(let c of[1,1.51,2.02]){let l=this._osc("sawtooth",a*c);l.frequency.linearRampToValueAtTime(a*c*.8,s+n);let h=i.createBiquadFilter();h.type="bandpass",h.frequency.value=380*c,h.Q.value=3;let u=i.createGain();u.gain.setValueAtTime(1e-4,s),u.gain.linearRampToValueAtTime(e/c,s+.25),u.gain.linearRampToValueAtTime(e*.6/c,s+n*.6),u.gain.linearRampToValueAtTime(1e-4,s+n);let d=this._osc("sine",11+Math.random()*6),f=i.createGain();f.gain.value=e*.4/c,d.connect(f).connect(u.gain),l.connect(h).connect(u).connect(o),l.start(s),d.start(s),l.stop(s+n+.05),d.stop(s+n+.05)}}screech(t,e=.6){if(!this._ok())return;let n=this.ctx,i=n.currentTime,s=this._spatial(t,{ref:6,roll:.8,reverb:.7}),o=this._osc("sawtooth",420);o.frequency.exponentialRampToValueAtTime(1300,i+.35),o.frequency.exponentialRampToValueAtTime(700,i+.9);let a=this._osc("square",433);a.frequency.exponentialRampToValueAtTime(1180,i+.35),a.frequency.exponentialRampToValueAtTime(640,i+.9);let c=n.createBiquadFilter();c.type="bandpass",c.frequency.value=1800,c.Q.value=2;let l=n.createGain();l.gain.setValueAtTime(1e-4,i),l.gain.linearRampToValueAtTime(e*.5,i+.08),l.gain.linearRampToValueAtTime(1e-4,i+.95),o.connect(c),a.connect(c),c.connect(l).connect(s),o.start(i),a.start(i),o.stop(i+1),a.stop(i+1),this.growl(t,e*.6,1)}shriek(t){if(!this._ok())return;let e=this.ctx,n=e.currentTime,i=this._spatial(t,{ref:6,reverb:.7});for(let s=0;s<3;s++){let o=n+s*.22,a=this._osc("sawtooth",900-s*120);a.frequency.exponentialRampToValueAtTime(300,o+.5);let c=e.createGain();this._env(c,o,.01,.22,.5);let l=e.createBiquadFilter();l.type="bandpass",l.frequency.value=1400,a.connect(l).connect(c).connect(i),a.start(o),a.stop(o+.6)}}crunch(t){if(!this._ok())return;let e=this.ctx,n=e.currentTime,i=this._spatial(t,{ref:2,reverb:.4});for(let s=0;s<6;s++){let o=n+s*.05,a=this._noiseSrc(),c=e.createBiquadFilter();c.type="lowpass",c.frequency.value=1800-s*200;let l=e.createGain();this._env(l,o,.002,.5,.06),a.connect(c).connect(l).connect(i),a.start(o),a.stop(o+.09)}this.splash(t,1.4)}ui_click(){this.beep(null,620,.06,.12)}ui_select(){this.beep(null,880,.05,.1)}ui_room(){if(!this._ok())return;let t=this.ctx,e=t.currentTime;for(let[n,i]of[[196,0],[293.7,.12]]){let s=this._osc("sine",n),o=t.createGain();this._env(o,e+i,.01,.18,1.4),s.connect(o).connect(this.ui),s.start(e+i),s.stop(e+i+1.5)}}ui_pickup(){this.beep(null,1040,.08,.12),setTimeout(()=>this.beep(null,1560,.1,.1),70)}ui_fail(){if(!this._ok())return;let t=this.ctx,e=t.currentTime;for(let n of[55,58.3,82.4]){let i=this._osc("sawtooth",n),s=t.createBiquadFilter();s.type="lowpass",s.frequency.value=400;let o=t.createGain();this._env(o,e,.05,.25,2.5),i.connect(s).connect(o).connect(this.ui),i.start(e),i.stop(e+2.6)}}ui_escape(){if(!this._ok())return;let t=this.ctx,e=t.currentTime;[220,277.2,329.6,440].forEach((n,i)=>{let s=this._osc("triangle",n),o=t.createGain();this._env(o,e+i*.18,.02,.14,2.4),s.connect(o).connect(this.ui),s.start(e+i*.18),s.stop(e+i*.18+2.5)})}loop(t,e,n=.2){if(!this.ctx)return null;let i=this.ctx,s=this._spatial(e,{ref:t==="rumble"?5:2.5,reverb:.3}),o=i.createGain();o.gain.value=0,o.connect(s);let a=[];if(t==="motor"){let l=this._osc("sawtooth",55),h=i.createBiquadFilter();h.type="lowpass",h.frequency.value=320,l.connect(h).connect(o);let u=this._noiseSrc(this.brownBuf,1),d=i.createBiquadFilter();d.type="bandpass",d.frequency.value=700;let f=i.createGain();f.gain.value=.6,u.connect(d).connect(f).connect(o),a.push(l,u)}else if(t==="rumble"){let l=this._noiseSrc(this.brownBuf,.7),h=i.createBiquadFilter();h.type="lowpass",h.frequency.value=260,l.connect(h).connect(o);let u=this._osc("sine",38),d=i.createGain();d.gain.value=.5,u.connect(d).connect(o),a.push(l,u)}else if(t==="sizzle"){let l=this._noiseSrc(),h=i.createBiquadFilter();h.type="highpass",h.frequency.value=3e3,l.connect(h).connect(o),a.push(l)}else if(t==="hum")for(let l of[60,120,180]){let h=this._osc("sine",l),u=i.createGain();u.gain.value=1/(l/60),h.connect(u).connect(o),a.push(h)}for(let l of a)l.start();let c={kind:t,set:l=>o.gain.setTargetAtTime(l*n,i.currentTime,.1),pos:l=>{s.positionX?(s.positionX.setTargetAtTime(l.x,i.currentTime,.05),s.positionY.setTargetAtTime(l.y,i.currentTime,.05),s.positionZ.setTargetAtTime(l.z,i.currentTime,.05)):s.setPosition(l.x,l.y,l.z)},stop:()=>{o.gain.setTargetAtTime(0,i.currentTime,.1),setTimeout(()=>a.forEach(l=>{try{l.stop()}catch{}}),500),this.loops.delete(c)}};return this.loops.add(c),c.set(1),c}stopAllLoops(t=null){for(let e of[...this.loops])(!t||t(e))&&e.stop()}_startAmbience(){let t=this.ctx,e=this._noiseSrc(this.brownBuf,.5),n=t.createBiquadFilter();n.type="lowpass",n.frequency.value=180;let i=t.createGain();i.gain.value=.35,e.connect(n).connect(i).connect(this.amb),e.start();let s=this._noiseSrc(this.noiseBuf,.3),o=t.createBiquadFilter();o.type="bandpass",o.frequency.value=500,o.Q.value=.6;let a=t.createGain();a.gain.value=.03,s.connect(o).connect(a).connect(this.amb),s.start();for(let l of[120,240]){let h=this._osc("sine",l),u=t.createGain();u.gain.value=l===120?.012:.005,h.connect(u).connect(this.amb),h.start()}let c=()=>{if(this.ctx){if(this.ctx.state==="running"){let l=Math.random()*Math.PI*2,h=this.listenerPos.clone().add(new S(Math.cos(l)*8,1,Math.sin(l)*8)),u=this._spatial(h,{ref:3,reverb:.9,bus:this.amb});this._drop(u,this.ctx.currentTime,.2+Math.random()*.2),Math.random()<.06&&this.creak(h,1.6,.06)}setTimeout(c,700+Math.random()*2600)}};c()}_startMusic(){let t=this.ctx;this.tensionGain=t.createGain(),this.tensionGain.gain.value=0,this.tensionGain.connect(this.music);let e=t.createBiquadFilter();e.type="lowpass",e.frequency.value=300,this.tensionFilter=e,e.connect(this.tensionGain);for(let[o,a]of[[36.7,0],[36.7,.4],[55,-.3],[77.8,.2]]){let c=this._osc("sawtooth",o);c.detune.value=a*10;let l=t.createGain();l.gain.value=.06,c.connect(l).connect(e),c.start()}this.droneGain=t.createGain(),this.droneGain.gain.value=.05,this.droneGain.connect(this.music);let n=this._osc("sine",41.2);n.connect(this.droneGain),n.start();let i=this._osc("sine",.25),s=t.createGain();s.gain.value=.03,i.connect(s).connect(this.droneGain.gain),i.start()}setTension(t){if(!this.ctx||!this.tensionGain)return;let e=this.ctx.currentTime;this.tensionGain.gain.setTargetAtTime(t*.9,e,.6),this.tensionFilter.frequency.setTargetAtTime(250+t*900,e,.6)}};var wo=class{constructor(t,e){this.canvas=t,this.keys=new Set,this.pressed=new Set,this.lookDX=0,this.lookDY=0,this.mouseDown=!1,this.fire=!1,this.locked=!1,this.touchMode=!1,this.joy={x:0,y:0,id:null,ox:0,oy:0},this.lookTouch={id:null,x:0,y:0},this.touchSprint=!1,this.enabled=!0,this.onPauseRequest=null,window.addEventListener("keydown",n=>{n.repeat||(["Space","ArrowUp","ArrowDown","Tab"].includes(n.code)&&n.preventDefault(),this.keys.add(n.code),this.pressed.add(n.code))}),window.addEventListener("keyup",n=>this.keys.delete(n.code)),window.addEventListener("blur",()=>this.keys.clear()),t.addEventListener("mousedown",n=>{if(!this.touchMode){if(!this.locked&&this.enabled){this.requestLock();return}n.button===0&&(this.fire=!0),n.button===2&&this.pressed.add("Mouse2")}}),t.addEventListener("contextmenu",n=>n.preventDefault()),document.addEventListener("mousemove",n=>{this.locked&&(this.lookDX+=n.movementX||0,this.lookDY+=n.movementY||0)}),document.addEventListener("pointerlockchange",()=>{let n=this.locked;this.locked=document.pointerLockElement===this.canvas,n&&!this.locked&&this.enabled&&this.onPauseRequest&&this.onPauseRequest()}),window.addEventListener("wheel",n=>{this.locked&&this.pressed.add(n.deltaY>0?"WheelDown":"WheelUp")},{passive:!0}),this._setupTouch(e)}requestLock(){if(!this.touchMode)try{let t=this.canvas.requestPointerLock();t&&t.catch&&t.catch(()=>{})}catch{}}exitLock(){document.pointerLockElement&&document.exitPointerLock()}_setupTouch(t){if(!t)return;let e=t.querySelector("#joy"),n=t.querySelector("#joy-knob"),i=t.querySelector("#look-zone");this.joyEls={joyBase:e,joyKnob:n};let s=()=>{this.touchMode||(this.touchMode=!0,document.body.classList.add("touch"))};window.addEventListener("touchstart",s,{passive:!0});let o=56;e.addEventListener("touchstart",l=>{l.preventDefault();let h=l.changedTouches[0],u=e.getBoundingClientRect();this.joy.id=h.identifier,this.joy.ox=u.left+u.width/2,this.joy.oy=u.top+u.height/2,this._joyMove(h,o)},{passive:!1});let a=l=>{for(let h of l.changedTouches)h.identifier===this.joy.id&&(this.joy.id=null,this.joy.x=this.joy.y=0,n.style.transform="translate(-50%,-50%)"),h.identifier===this.lookTouch.id&&(this.lookTouch.id=null)};window.addEventListener("touchmove",l=>{for(let h of l.changedTouches)h.identifier===this.joy.id&&this._joyMove(h,o),h.identifier===this.lookTouch.id&&(this.lookDX+=(h.clientX-this.lookTouch.x)*1.6,this.lookDY+=(h.clientY-this.lookTouch.y)*1.6,this.lookTouch.x=h.clientX,this.lookTouch.y=h.clientY)},{passive:!0}),window.addEventListener("touchend",a),window.addEventListener("touchcancel",a),i.addEventListener("touchstart",l=>{let h=l.changedTouches[0];this.lookTouch.id===null&&(this.lookTouch.id=h.identifier,this.lookTouch.x=h.clientX,this.lookTouch.y=h.clientY)},{passive:!0});let c=(l,h)=>{let u=t.querySelector(l);u&&(u.addEventListener("touchstart",d=>{d.preventDefault(),d.stopPropagation(),u.classList.add("down"),h==="Fire"?this.fire=!0:h==="SprintToggle"?(this.touchSprint=!this.touchSprint,u.classList.toggle("on",this.touchSprint)):(this.keys.add(h),this.pressed.add(h))},{passive:!1}),u.addEventListener("touchend",d=>{d.preventDefault(),u.classList.remove("down"),h!=="Fire"&&h!=="SprintToggle"&&this.keys.delete(h)}))};c("#t-jump","Space"),c("#t-use","Fire"),c("#t-interact","KeyF"),c("#t-cam","KeyV"),c("#t-sprint","SprintToggle")}_joyMove(t,e){let n=t.clientX-this.joy.ox,i=t.clientY-this.joy.oy,s=Math.hypot(n,i);s>e&&(n=n/s*e,i=i/s*e),this.joy.x=n/e,this.joy.y=i/e,this.joyEls.joyKnob.style.transform=`translate(calc(-50% + ${n}px), calc(-50% + ${i}px))`}move(){let t=0,e=0;(this.keys.has("KeyW")||this.keys.has("ArrowUp"))&&(e+=1),(this.keys.has("KeyS")||this.keys.has("ArrowDown"))&&(e-=1),(this.keys.has("KeyD")||this.keys.has("ArrowRight"))&&(t+=1),(this.keys.has("KeyA")||this.keys.has("ArrowLeft"))&&(t-=1),this.joy.id!==null&&(t+=this.joy.x,e-=this.joy.y);let n=Math.hypot(t,e);return n>1&&(t/=n,e/=n),{x:t,y:e}}held(t){return this.keys.has(t)}was(t){return this.pressed.has(t)}sprint(){return this.keys.has("ShiftLeft")||this.keys.has("ShiftRight")||this.touchSprint}endFrame(){this.pressed.clear(),this.lookDX=0,this.lookDY=0,this.fire=!1}};function Ue(r,t){let e=document.createElement("canvas");return e.width=r,e.height=t,e}function Ne(r,{srgb:t=!0,repeat:e=null}={}){let n=new os(r);return n.wrapS=n.wrapT=Is,n.anisotropy=8,t&&(n.colorSpace=ue),e&&n.repeat.set(e[0],e[1]),n}function Ve(r,t,e,n,i,s,o,a){for(let c=0;c<i;c++){r.globalAlpha=n()*o,r.fillStyle=s;let l=1+n()*a;r.fillRect(n()*t,n()*e,l,l)}r.globalAlpha=1}function ri(r,t,e,n,i,s,o,a=!0){for(let c=0;c<i;c++){let l=n()*t,h=e*(.15+n()*.6),u=a?r.createLinearGradient(0,0,0,h):r.createLinearGradient(0,e,0,e-h);u.addColorStop(0,s),u.addColorStop(1,"rgba(0,0,0,0)"),r.globalAlpha=o*(.3+n()*.7),r.fillStyle=u;let d=2+n()*10;a?r.fillRect(l,0,d,h):r.fillRect(l,e-h,d,h)}r.globalAlpha=1}function Eo({base:r=[206,214,205],grout:t="#4f5b57",n:e=8,seed:n=3,grime:i=1}={}){let o=Ue(512,512),a=o.getContext("2d"),c=Se(n);a.fillStyle=t,a.fillRect(0,0,512,512);let l=512/e;for(let h=0;h<e;h++)for(let u=0;u<e;u++){let d=(c()-.5)*18,f=c()<.08?-40:0,g=r[0]+d+f,_=r[1]+d+f,m=r[2]+d+f;a.fillStyle=`rgb(${g|0},${_|0},${m|0})`,a.fillRect(u*l+2,h*l+2,l-4,l-4),a.fillStyle="rgba(255,255,255,0.08)",a.fillRect(u*l+3,h*l+3,l-8,3)}return Ve(a,512,512,c,900*i,"#2a2a22",.25,3),ri(a,512,512,c,14*i,"rgba(60,50,30,0.9)",.35,!0),ri(a,512,512,c,10*i,"rgba(30,45,35,1)",.45,!1),Ne(o)}function Jh({a:r="#c9cbc4",b:t="#1b1d1d",n:e=8,seed:n=5}={}){let s=Ue(512,512),o=s.getContext("2d"),a=Se(n),c=512/e;for(let l=0;l<e;l++)for(let h=0;h<e;h++)o.fillStyle=(h+l)%2?r:t,o.fillRect(h*c,l*c,c,c),a()<.06&&(o.fillStyle="rgba(0,0,0,0.55)",o.fillRect(h*c,l*c,c,c));return Ve(o,512,512,a,1500,"#000",.3,3),ri(o,512,512,a,12,"rgba(50,40,20,1)",.3,!0),Ne(s)}function Lc({seed:r=7,tint:t=[74,78,80]}={}){let n=Ue(256,256),i=Ue(256,256),s=n.getContext("2d"),o=i.getContext("2d"),a=Se(r);s.fillStyle=`rgb(${t[0]},${t[1]},${t[2]})`,s.fillRect(0,0,256,256),o.fillStyle="#000",o.fillRect(0,0,256,256);let c=256/8;for(let l=0;l<8;l++)for(let h=0;h<8;h++){let u=h*c+c/2,d=l*c+c/2,f=(h+l)%2?Math.PI/4:-Math.PI/4;for(let g of[s,o])g.save(),g.translate(u,d),g.rotate(f),g.fillStyle=g===s?"rgba(150,155,160,0.55)":"#fff",g.beginPath(),g.ellipse(0,0,c*.42,c*.11,0,0,Math.PI*2),g.fill(),g.restore()}return Ve(s,256,256,a,1400,"#1a120a",.35,3),Ve(s,256,256,a,300,"#7a4a22",.35,4),{map:Ne(n),bump:Ne(i,{srgb:!1})}}function Kh({seed:r=9}={}){let e=Ue(256,64),n=e.getContext("2d"),i=Se(r);n.fillStyle="#161514",n.fillRect(0,0,256,256/4),n.fillStyle="#d9a514";for(let s=-2;s<10;s++){n.beginPath();let o=s*32;n.moveTo(o,256/4),n.lineTo(o+16,256/4),n.lineTo(o+16+64,0),n.lineTo(o+64,0),n.closePath(),n.fill()}return Ve(n,256,256/4,i,700,"#2b1a0b",.5,3),Ne(e)}function To({seed:r=11,base:t=[92,40,28],dark:e=.5}={}){let i=Ue(256,256),s=i.getContext("2d"),o=Se(r);s.fillStyle=`rgb(${t.join(",")})`,s.fillRect(0,0,256,256);for(let a=0;a<260;a++){let c=4+o()*26,l=s.createRadialGradient(0,0,0,0,0,c),h=o(),u=h<.4?"140,70,35":h<.75?"40,20,14":"110,90,70";l.addColorStop(0,`rgba(${u},${.35+o()*.3})`),l.addColorStop(1,`rgba(${u},0)`),s.save(),s.translate(o()*256,o()*256),s.fillStyle=l,s.fillRect(-c,-c,c*2,c*2),s.restore()}return Ve(s,256,256,o,2e3,"#120806",.4*e+.1,2),ri(s,256,256,o,18,"rgba(20,8,5,1)",.5,!0),Ne(i)}function jh(){let e=Ue(128,256),n=e.getContext("2d"),i=Se(13);n.fillStyle="#17181a",n.fillRect(0,0,128,256);for(let s=0;s<256;s+=8)n.fillStyle=s%16?"#1d1f22":"#121314",n.fillRect(0,s,128,4);n.strokeStyle="rgba(120,120,110,0.35)",n.lineWidth=6;for(let s=40;s<256;s+=128)n.beginPath(),n.moveTo(24,s+26),n.lineTo(128/2,s),n.lineTo(104,s+26),n.stroke();return Ve(n,128,256,i,400,"#555",.25,2),Ne(e)}function Qh({seed:r=17,base:t=70}={}){let n=Ue(256,256),i=n.getContext("2d"),s=Se(r);return i.fillStyle=`rgb(${t},${t+2},${t})`,i.fillRect(0,0,256,256),Ve(i,256,256,s,5e3,"#000",.18,2),Ve(i,256,256,s,2500,"#fff",.06,2),ri(i,256,256,s,20,"rgba(20,30,20,1)",.35,!1),Ne(n)}function tu(){let e=Ue(512,256),n=e.getContext("2d"),i=Se(19);n.fillStyle="#d9dcd8",n.fillRect(0,0,512,256),n.fillStyle="#9b1d1d",n.fillRect(0,26,512,14),n.strokeStyle="#9b1d1d",n.lineWidth=6;let s=512/2,o=150;for(let a=0;a<6;a++){let c=a/6*Math.PI*2;n.beginPath(),n.moveTo(s,o),n.lineTo(s+Math.cos(c)*46,o+Math.sin(c)*46),n.stroke(),n.beginPath();let l=s+Math.cos(c)*28,h=o+Math.sin(c)*28;n.moveTo(l+Math.cos(c+.9)*14,h+Math.sin(c+.9)*14),n.lineTo(l,h),n.lineTo(l+Math.cos(c-.9)*14,h+Math.sin(c-.9)*14),n.stroke()}return Ve(n,512,256,i,1500,"#3a2a1a",.35,3),ri(n,512,256,i,30,"rgba(110,60,20,1)",.35,!0),ri(n,512,256,i,20,"rgba(40,50,40,1)",.5,!1),Ne(e)}function Ic({color:r="#2b5d86",seed:t=23}={}){let n=Ue(128,128),i=n.getContext("2d"),s=Se(t);i.fillStyle=r,i.fillRect(0,0,128,128),i.fillStyle="rgba(0,0,0,0.35)";for(let o=16;o<128;o+=22)i.fillRect(10,o,108,8);return i.strokeStyle="rgba(255,255,255,0.12)",i.lineWidth=3,i.strokeRect(4,4,120,120),Ve(i,128,128,s,500,"#000",.3,2),Ne(n)}function eu(){let t=Ue(128,128),e=t.getContext("2d"),n=Se(29);return e.fillStyle="#8a6a43",e.fillRect(0,0,128,128),e.fillStyle="#c9b58a",e.fillRect(0,128/2-6,128,12),Ve(e,128,128,n,600,"#3a2a14",.3,3),Ne(t)}function nu(){let e=Ue(256,64),n=e.getContext("2d"),i=["#8b2a1f","#2f5a3a","#b1832c","#3a4f7a","#a4441f","#6d6d62"];for(let s=0;s<4;s++)n.fillStyle=i[s],n.fillRect(s*256/4,0,256/4,64),n.fillStyle="rgba(255,240,210,0.55)",n.fillRect(s*256/4+10,64/2-9,256/4-20,18);return Ve(n,256,64,Se(31),600,"#2a1a0a",.4,3),Ne(e)}function Dc(r,{w:t=512,h:e=128,bg:n="#1a0c0c",fg:i="#e9e2d6",border:s="#8a1c1c",font:o='700 72px Oswald, "Arial Narrow", Arial, sans-serif',icon:a=null,align:c="center",grime:l=!0,glow:h=null}={}){let u=Ue(t,e),d=u.getContext("2d"),f=Se(r.length*97+5);d.fillStyle=n,d.fillRect(0,0,t,e),s&&(d.strokeStyle=s,d.lineWidth=8,d.strokeRect(8,8,t-16,e-16)),d.font=o,d.textAlign=c,d.textBaseline="middle",h&&(d.shadowColor=h,d.shadowBlur=18),d.fillStyle=i;let g=c==="center"?t/2:40;return a==="arrowUp"?(Pc(d,70,e/2,i,-Math.PI/2),Pc(d,t-70,e/2,i,-Math.PI/2)):a==="arrowRight"&&(Pc(d,t-60,e/2,i,0),g-=30),d.fillText(r,g,e/2+4),d.shadowBlur=0,l&&(Ve(d,t,e,f,900,"#000",.5,3),ri(d,t,e,f,10,"rgba(60,30,10,1)",.4,!0)),Ne(u)}function Pc(r,t,e,n,i){r.save(),r.translate(t,e),r.rotate(i),r.fillStyle=n,r.beginPath(),r.moveTo(28,0),r.lineTo(4,-22),r.lineTo(4,-9),r.lineTo(-26,-9),r.lineTo(-26,9),r.lineTo(4,9),r.lineTo(4,22),r.closePath(),r.fill(),r.restore()}function iu(r="rgba(255,255,255,1)",t="rgba(255,255,255,0)"){let n=Ue(128,128),i=n.getContext("2d"),s=i.createRadialGradient(128/2,128/2,0,128/2,128/2,128/2);return s.addColorStop(0,r),s.addColorStop(.25,r.replace(/[\d.]+\)$/,"0.45)")),s.addColorStop(1,t),i.fillStyle=s,i.fillRect(0,0,128,128),Ne(n)}function su(){let e=Ue(64,256),n=e.getContext("2d"),i=n.createLinearGradient(0,0,0,256);i.addColorStop(0,"rgba(255,255,255,0.9)"),i.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=i,n.fillRect(0,0,64,256);let s=n.createLinearGradient(0,0,64,0);return s.addColorStop(0,"rgba(0,0,0,1)"),s.addColorStop(.5,"rgba(0,0,0,0)"),s.addColorStop(1,"rgba(0,0,0,1)"),n.globalCompositeOperation="destination-out",n.fillStyle=s,n.fillRect(0,0,64,256),Ne(e)}function ru(){let t=Ue(256,256),e=t.getContext("2d"),n=Se(37);e.fillStyle="#5e1612",e.fillRect(0,0,256,256);for(let i=0;i<160;i++){e.strokeStyle=`rgba(${150+n()*60},${30+n()*30},30,${.25+n()*.3})`,e.lineWidth=1+n()*3,e.beginPath();let s=n()*256,o=n()*256;e.moveTo(s,o);for(let a=0;a<4;a++)s+=(n()-.5)*50,o+=(n()-.5)*50,e.lineTo(s,o);e.stroke()}return Ve(e,256,256,n,1500,"#200505",.5,3),Ne(t)}var ou=new Map;function Gt(r,t,e,n=1){let i=`${r.toFixed(3)}|${t.toFixed(3)}|${e.toFixed(3)}|${n}`,s=ou.get(i);if(s)return s;s=new Ye(r,t,e);let o=s.attributes.uv,a=[[e,t],[e,t],[r,e],[r,e],[r,t],[r,t]];for(let c=0;c<6;c++)for(let l=0;l<4;l++){let h=c*4+l;o.setXY(h,o.getX(h)*a[c][0]/n,o.getY(h)*a[c][1]/n)}return o.needsUpdate=!0,ou.set(i,s),s}var gs=null;function ne(){if(gs)return gs;let r=Lc(),t=Lc({seed:8,tint:[70,62,60]}),e=Kh(),n=To(),i=To({seed:12,base:[48,26,22],dark:1}),s=Eo({base:[196,206,196],seed:3}),o=Eo({base:[120,168,160],grout:"#2c3d3a",seed:4}),a=Eo({base:[150,176,170],grout:"#2b3a38",seed:6,grime:.6}),c=Jh(),l=jh(),h=Qh(),u=tu(),d=Ic({color:"#2b5d86"}),f=Ic({color:"#5a5f63",seed:24}),g=eu(),_=nu(),m=ru(),p=To({seed:41,base:[104,30,22],dark:.8}),x=y=>new bn(y);return gs={tex:{plate:r,hazard:e,rust:n,wall:s,belt:l,glow:iu(),beam:su()},platformTop:x({map:r.map,bumpMap:r.bump,bumpScale:.6,color:11579568,metalness:.65,roughness:.42}),platformTopRed:x({map:t.map,bumpMap:t.bump,bumpScale:.6,color:11901590,metalness:.6,roughness:.45}),hazard:x({map:e,metalness:.35,roughness:.55}),rust:x({map:n,metalness:.55,roughness:.6}),rustDark:x({map:i,metalness:.5,roughness:.7}),steel:x({color:9081492,metalness:.8,roughness:.35}),darkSteel:x({color:2764336,metalness:.7,roughness:.5}),redPaint:x({color:8132370,metalness:.4,roughness:.5,map:n}),yellowPaint:x({color:13145372,metalness:.3,roughness:.55}),wall:x({map:s,roughness:.35,metalness:.05}),wallTeal:x({map:o,roughness:.3,metalness:.05}),floorTile:x({map:a,roughness:.6,color:8228747}),ceiling:x({map:c,roughness:.8,color:6974058}),concrete:x({map:h,roughness:.9}),belt:x({map:l,roughness:.85,metalness:.1}),counter:x({color:12567485,roughness:.5,metalness:.2,map:h}),counterDark:x({color:3816768,roughness:.6,metalness:.3}),enamel:x({map:u,roughness:.32,metalness:.05}),enamelPlain:x({color:13619917,roughness:.35,metalness:.1,map:h}),glass:new ao({color:6061184,roughness:.08,metalness:.1,transparent:!0,opacity:.45,envMapIntensity:1}),frostGlass:x({color:10467e3,roughness:.25,metalness:.2,transparent:!0,opacity:.7}),crateBlue:x({map:d,roughness:.55}),crateGrey:x({map:f,roughness:.55}),cardboard:x({map:g,roughness:.85}),can:x({map:_,roughness:.4,metalness:.5}),rubber:x({color:1118481,roughness:.9}),tileLit:x({color:14213856,roughness:.25,metalness:.1,emissive:0}),lampRed:x({color:16724e3,emissive:16719888,emissiveIntensity:3.2}),lampAmber:x({color:16752688,emissive:16747024,emissiveIntensity:3}),lampTeal:x({color:12124148,emissive:8386022,emissiveIntensity:2.6}),lampWhite:x({color:16777215,emissive:16773596,emissiveIntensity:2.4}),cage:x({color:3807762,metalness:.7,roughness:.5}),hullRust:x({map:p,metalness:.15,roughness:.42,color:14203056,emissive:2754565,emissiveMap:p,emissiveIntensity:.9}),hullDark:x({map:i,metalness:.2,roughness:.35,color:9073776}),legSkin:x({color:2760734,roughness:.25,metalness:.1}),flesh:x({map:m,roughness:.3,metalness:.05,emissive:6949382,emissiveMap:m,emissiveIntensity:1.2}),tooth:x({color:15129792,roughness:.35,metalness:0}),eyeRed:x({color:16722458,emissive:16718346,emissiveIntensity:4}),headlamp:x({color:16773576,emissive:16767120,emissiveIntensity:6}),pickupGlow:new vn({map:null,color:10483948,transparent:!0,opacity:.6,depthWrite:!1,blending:_n}),playerJacket:x({color:5203536,roughness:.75}),playerJeans:x({color:3821688,roughness:.8}),playerSkin:x({color:13146232,roughness:.7}),playerGlove:x({color:4865074,roughness:.75}),playerBoot:x({color:1775380,roughness:.8}),pebble:x({color:8026740,roughness:.9}),flare:x({color:11605775,roughness:.5,emissive:2097152}),flareLit:x({color:16732208,emissive:16722448,emissiveIntensity:5}),flashlight:x({color:2830131,metalness:.8,roughness:.35}),lens:x({color:16774877,emissive:16773312,emissiveIntensity:.5})},gs.pickupGlow.map=gs.tex.glow,gs}function Gn(r,t,e,{red:n=!1}={}){let i=ne(),s=Gt(r,t,e,1),o=n?i.platformTopRed:i.platformTop;return new X(s,[i.hazard,i.hazard,o,i.darkSteel,i.hazard,i.hazard])}var au=new Map;function Zt(r,t,e,n=12){let i=`${r}|${t}|${e}|${n}`,s=au.get(i);return s||(s=new Sn(r,t,e,n),au.set(i,s)),s}function cu(r="red"){let t=ne(),e=new _t,n=new X(Zt(.035,.035,.5,6),t.rust);n.position.y=.25,e.add(n);let i=new X(Zt(.09,.09,.22,10),r==="red"?t.lampRed:t.lampAmber);i.position.y=.6,e.add(i);let s=new X(Zt(.11,.11,.05,10),t.cage);s.position.y=.73,e.add(s);let o=s.clone();o.position.y=.48,e.add(o);for(let c=0;c<4;c++){let l=new X(Gt(.015,.24,.015),t.cage),h=c/4*Math.PI*2;l.position.set(Math.cos(h)*.105,.6,Math.sin(h)*.105),e.add(l)}let a=new Mn(new vn({map:t.tex.glow,color:r==="red"?16723992:16752688,transparent:!0,opacity:.55,depthWrite:!1,blending:_n}));return a.scale.set(.9,.9,.9),a.position.y=.6,e.add(a),e}function Gs(r,t,e,n,i,{posts:s=!0}={}){let o=ne(),a=new _t,c=e-r,l=n-t,h=Math.hypot(c,l),u=Math.atan2(c,l);for(let d of[.55,1]){let f=new X(Zt(.035,.035,h,8),o.redPaint);f.rotation.x=Math.PI/2;let g=new _t;g.add(f),g.position.set((r+e)/2,i+d,(t+n)/2),g.rotation.y=u,a.add(g)}if(s){let d=Math.max(2,Math.round(h/1.5)+1);for(let f=0;f<d;f++){let g=f/(d-1),_=new X(Zt(.04,.04,1,8),o.redPaint);_.position.set(r+c*g,i+.5,t+l*g),a.add(_)}}return a}var e_=new S(0,1,0),Ws=new S(0,-1,0),be=new S,$e=new S,Je=new S,lu=new Lt,Ci=new S,Ao=class{constructor(t){this.game=t,this.cfg=jt.player,this.pos=new S,this.vel=new S,this.yaw=0,this.pitch=0,this.facing=0,this.state="ground",this.grounded=!1,this.ground=null,this.groundLocal=new S,this.groundNormal=new S(0,1,0),this.groundVel=new S,this.coyote=0,this.jumpBuf=0,this.jumped=!1,this.stamina=this.cfg.staminaMax,this.sprinting=!1,this.stepDist=0,this.swimTimer=0,this.sliding=!1,this.climb={t:0,from:new S,local:new S,col:null},this.intent={x:0,y:0,sprint:!1},this.airTime=0,this.minAirY=0,this.touchedWaterThisRoom=!1,this.model=Ug(),t.scene.add(this.model.root),this.anim={phase:0,throwT:1,landT:1,swim:0,air:0}}reset(t,e){this.pos.copy(t),this.vel.set(0,0,0),this.yaw=e,this.facing=e,this.pitch=-.05,this.state="ground",this.grounded=!1,this.ground=null,this.groundVel.set(0,0,0),this.coyote=0,this.jumpBuf=0,this.stamina=this.cfg.staminaMax,this.sliding=!1,this.airTime=0,this.model.root.visible=!0,this.model.root.rotation.set(0,e,0),this.model.body.rotation.set(0,0,0),this.model.body.position.set(0,0,0)}get inWater(){return this.state==="water"}get controllable(){return this.state!=="captured"&&this.state!=="frozen"}requestJump(){this.jumpBuf=this.cfg.jumpBuffer}forward(t){return t.set(-Math.sin(this.yaw),0,-Math.cos(this.yaw))}right(t){return t.set(Math.cos(this.yaw),0,-Math.sin(this.yaw))}fixedUpdate(t){let e=this.cfg,n=this.game,i=n.physics,s=n.water.level;if(!this.controllable)return;if(this.jumpBuf=Math.max(0,this.jumpBuf-t),this.coyote=Math.max(0,this.coyote-t),this.state==="climb")return this._climbStep(t);if(this.grounded&&this.ground&&this.ground.active){let R=this.ground;if(be.copy(this.groundLocal).applyMatrix4(R.matrix),this.groundVel.subVectors(be,this.pos).divideScalar(t),this.pos.copy(be),R.matrix.elements[5]>.95){let D=ps(R.yawOf(R.prev),R.yawOf(R.matrix));this.yaw+=D,this.facing+=D}R.conveyor&&(lu.setFromMatrix4(R.matrix),$e.copy(R.conveyor).applyMatrix3(lu).multiplyScalar(n.diff.obstacleSpeed),this.pos.addScaledVector($e,t),this.groundVel.add($e))}let o=this.state==="water",a=this.intent,c=Math.abs(a.x)+Math.abs(a.y)>.05;this.sprinting=!o&&a.sprint&&c&&this.stamina>(this.sprinting?0:e.staminaMinToSprint);let l=o?e.swimSpeed:this.sprinting?e.sprintSpeed:e.walkSpeed,h=-Math.sin(this.yaw),u=-Math.cos(this.yaw),d=Math.cos(this.yaw),f=-Math.sin(this.yaw),g=(h*a.y+d*a.x)*l,_=(u*a.y+f*a.x)*l,m=o?9:this.grounded?e.accel:e.airAccel,p=g-this.vel.x,x=_-this.vel.z,y=Math.hypot(p,x),T=m*t;if(y>T&&(p*=T/y,x*=T/y),this.vel.x+=p,this.vel.z+=x,c&&!o?this.facing=Math.atan2(-g,-_):c&&o&&(this.facing=Math.atan2(-g,-_)),this.sprinting?this.stamina=Math.max(0,this.stamina-t):this.stamina=Math.min(e.staminaMax,this.stamina+e.staminaRegen*t),this.jumped=!1,this.jumpBuf>0)if(o){if(this._tryClimb())return}else(this.grounded||this.coyote>0)&&(this.vel.y=Math.sqrt(2*e.gravity*e.jumpHeight),this._inherit(this.groundVel),this.grounded=!1,this.ground=null,this.coyote=0,this.jumpBuf=0,this.jumped=!0,this.airTime=0,this.minAirY=this.pos.y,n.audio.jump(this.pos),this.anim.air=1);if(o){let R=s-e.swimDepth;this.vel.y=wn(this.vel.y,(R-this.pos.y)*3.5,6,t)}else this.grounded||(this.vel.y-=e.gravity*t,this.vel.y<-30&&(this.vel.y=-30));this.pos.addScaledVector(this.vel,t),this._pushOut(2);let C=this.grounded,A=this.ground;if(this._groundCheck(t,C),C&&!this.grounded&&!this.jumped&&!o&&(this._inherit(this.groundVel),this.coyote=e.coyoteTime,this.airTime=0,this.minAirY=this.pos.y),this.grounded&&this.ground&&(this.groundLocal.copy(this.pos).applyMatrix4(this.ground.inv),this.ground.occupiedAt=n.simTime,this.ground!==A&&(this.ground.landedAt=n.simTime)),!this.grounded&&!o&&(this.airTime+=t,this.minAirY=Math.min(this.minAirY,this.pos.y)),!o&&this.pos.y<s-jt.water.entryDepth&&this._enterWater(),this.state==="water"?this._waterStep(t,c):this.state=this.grounded?"ground":"air",this.grounded&&c){let R=Math.hypot(this.vel.x-this.groundVel.x,this.vel.z-this.groundVel.z);this.stepDist+=R*t;let D=this.sprinting?2.1:1.6;if(this.stepDist>D){this.stepDist=0;let M=this.pos.y<s+.06,E=this.ground&&this.ground.surface||"metal";M?n.noise({category:"wetStep",position:this.pos,inWater:!0,source:"player"}):this.sprinting?n.noise({category:"sprintStep",position:this.pos,inWater:!1,source:"player",surface:E}):n.audio.footstep(this.pos,E,.7)}}this.pos.y<e.fallKillY&&n.onPlayerLost("fell")}_inherit(t){let e=this.cfg.maxInheritSpeed;$e.copy(t),$e.y<0&&($e.y=0);let n=$e.length();n>e&&$e.multiplyScalar(e/n),this.vel.x+=$e.x,this.vel.z+=$e.z,this.vel.y+=$e.y,this.groundVel.set(0,0,0)}_pushOut(t){let e=this.cfg.radius,n=this.game.physics,i=[.52,1,this.cfg.height-e];for(let s=0;s<t;s++)for(let o=0;o<i.length;o++){let a=o===i.length-1;Ci.set(this.pos.x,this.pos.y+i[o],this.pos.z),n.sphereOverlaps(Ci,e,(c,l,h)=>{if(l.y>.7)return;if(l.y<-.7){if(!a)return;this.pos.y-=h,Ci.y-=h,this.vel.y>0&&(this.vel.y=0);return}let u=l.x,d=l.z,f=Math.hypot(u,d);if(f<1e-4)return;u/=f,d/=f;let g=Math.min(h/Math.max(f,.5),.6);this.pos.x+=u*g,this.pos.z+=d*g,Ci.x+=u*g,Ci.z+=d*g;let _=this.vel.x*u+this.vel.z*d;_<0&&(this.vel.x-=u*_,this.vel.z-=d*_)})}}_groundCheck(t,e){let n=this.cfg,i=this.game.physics;if(this.vel.y>.5&&!e){this.grounded=!1,this.ground=null,this.sliding=!1;return}let s=.55,o=e?.3:Math.max(0,-this.vel.y*t)+.03,a=n.radius*.72,c=[[0,0],[a,0],[-a,0],[0,a],[0,-a]],l=null,h=-1/0,u=null;for(let[g,_]of c){Je.set(this.pos.x+g,this.pos.y+s,this.pos.z+_);let m=i.raycast(Je,Ws,s+o,p=>p.walkable);if(m){let p=Je.y-m.t;p>h+.001&&(h=p,l=m)}}if(!l){this.grounded=!1,this.ground=null,this.sliding=!1;return}let d=l.normal;if(d.y>=Math.cos(n.maxSlopeDeg*Math.PI/180))e||this._onLand(),this.pos.y=h,this.vel.y<0&&(this.vel.y=0),this.grounded=!0,this.ground=l.collider,this.groundNormal.copy(d),this.sliding=!1;else{this.pos.y<h&&(this.pos.y=h);let g=this.vel.dot(d);g<0&&this.vel.addScaledVector(d,-g),$e.copy(Ws).addScaledVector(d,-Ws.dot(d)).multiplyScalar(n.gravity*t*1.4),this.vel.add($e),this.grounded=!1,this.ground=null,this.sliding=!0}}_onLand(){let t=Math.max(0,-this.vel.y),e=this.game;if(this.anim.landT=0,this.anim.air=0,t>3){let n=this.pos.y<e.water.level+.06?"wet":"metal";t>11?e.noise({category:"hardLanding",position:this.pos,inWater:!1,source:"player",scale:Jt(t/14,.6,1.4)}):e.audio.land(this.pos,Jt(t/14,.2,1),n)}}_enterWater(){let t=this.game,e=Math.abs(this.vel.y);this.state="water",this.grounded=!1,this.ground=null,this.sliding=!1,this.vel.y*=.25,this.vel.x*=.4,this.vel.z*=.4,this.swimTimer=.9,this.touchedWaterThisRoom=!0;let n=Jt(.9+e*.04,.9,1.6);be.set(this.pos.x,t.water.level,this.pos.z),t.water.splash(be,n),t.noise({category:"playerSplash",position:be,inWater:!0,source:"player",scale:n}),t.onPlayerSplash()}_waterStep(t,e){let n=this.game;this.swimTimer-=t,this.swimTimer<=0&&(be.set(this.pos.x,n.water.level,this.pos.z),e?(this.swimTimer=.8,n.water.splash(be,.25),n.noise({category:"swim",position:be,inWater:!0,source:"player"})):(this.swimTimer=1.8,n.water.addRipple(be.x,be.z,.25),n.noise({category:"tread",position:be,inWater:!0,source:"player"}))),Je.set(this.pos.x,this.pos.y+1.6,this.pos.z);let i=n.physics.raycast(Je,Ws,1.6,s=>s.walkable);if(i){let s=Je.y-i.t;s>n.water.level-.25&&i.normal.y>.8&&(this.pos.y=s,this.vel.y=0,this.state="ground",this.grounded=!0,this.ground=i.collider,this.groundLocal.copy(this.pos).applyMatrix4(this.ground.inv))}}_tryClimb(){let t=this.game,e=this.cfg,n=t.water.level,i=this.intent,s,o;if(Math.abs(i.x)+Math.abs(i.y)>.1){s=-Math.sin(this.yaw)*i.y+Math.cos(this.yaw)*i.x,o=-Math.cos(this.yaw)*i.y-Math.sin(this.yaw)*i.x;let c=Math.hypot(s,o);s/=c,o/=c}else s=-Math.sin(this.yaw),o=-Math.cos(this.yaw);let a=[0,.5,-.5,1,-1];for(let c of a){let l=Math.cos(c),h=Math.sin(c),u=s*l-o*h,d=s*h+o*l;for(let f of[.45,.75,1.05]){Je.set(this.pos.x+u*f,n+3.4,this.pos.z+d*f);let g=t.physics.raycast(Je,Ws,3.9,p=>p.walkable);if(!g)continue;let _=Je.y-g.t;if(_<n-.3||_-this.pos.y>e.climbMaxRise||g.normal.y<.85)continue;let m=!1;if(Ci.set(Je.x+u*.15,_+1,Je.z+d*.15),t.physics.sphereOverlaps(Ci,.28,()=>{m=!0}),!m)return this.state="climb",this.climb.t=0,this.climb.from.copy(this.pos),this.climb.col=g.collider,this.climb.local.set(Je.x+u*.15,_,Je.z+d*.15).applyMatrix4(g.collider.inv),this.vel.set(0,0,0),this.jumpBuf=0,this.facing=Math.atan2(-u,-d),be.set(this.pos.x,n,this.pos.z),t.water.splash(be,.45),t.noise({category:"swim",position:be,inWater:!0,source:"player"}),!0}}return this.jumpBuf=0,be.set(this.pos.x,n,this.pos.z),t.water.splash(be,.35),t.noise({category:"swim",position:be,inWater:!0,source:"player"}),!1}_climbStep(t){let e=this.climb;e.t+=t/this.cfg.climbDuration;let n=be.copy(e.local).applyMatrix4(e.col.matrix),i=Jt(e.t,0,1),s=mo(Jt(i/.65,0,1)),o=mo(Jt((i-.45)/.55,0,1));this.pos.set(Ce(e.from.x,n.x,o),Ce(e.from.y,n.y+.02,s),Ce(e.from.z,n.z,o)),e.t>=1&&(this.pos.copy(n),this.state="ground",this.grounded=!0,this.ground=e.col,this.groundLocal.copy(this.pos).applyMatrix4(e.col.inv),this.groundVel.set(0,0,0),this.vel.set(0,0,0))}animate(t,e){let n=this.model,i=this.anim;n.root.position.copy(this.pos),n.root.rotation.y=this.state==="captured"?n.root.rotation.y:this.facing,n.root.visible=!e;let s=Math.hypot(this.vel.x-this.groundVel.x,this.vel.z-this.groundVel.z);i.throwT=Math.min(1,i.throwT+t/.35),i.landT=Math.min(1,i.landT+t/.2);let o=this.state,a=0,c=0,l=0,h=0,u=.08,d=0,f=0;if(o==="ground"){i.phase+=s*t*2.3;let _=Jt(s/5,0,1)*.75;if(a=Math.sin(i.phase)*_,c=-a,l=-a*.9,h=a*.9,d=this.sprinting?.15:.03*_,f=-Math.abs(Math.sin(i.phase))*.04*_,s<.2){let m=Math.sin(performance.now()*.002)*.02;l=m,h=-m}}else if(o==="air"){let _=Jt(this.vel.y/8,-1,1);a=.5,c=-.25,l=-1.2-_*.4,h=-1-_*.4,u=.45}else o==="water"||o==="climb"?(i.swim+=t*(s>.3?5:2.2),d=o==="climb"?.2:.55,l=-2.2+Math.sin(i.swim)*.9,h=-2.2-Math.sin(i.swim)*.9,u=.35,a=Math.sin(i.swim*1.6)*.4,c=-a):o==="captured"&&(i.swim+=t*12,l=-2.6+Math.sin(i.swim)*.5,h=-2.6-Math.sin(i.swim)*.5,u=.6,a=Math.sin(i.swim*1.3)*.6,c=-a,d=-.4);if(i.throwT<1){let _=i.throwT;h=_<.4?Ce(h,-2.8,_/.4):Ce(-2.8,.6,(_-.4)/.6)}i.landT<1&&(f-=Math.sin(i.landT*Math.PI)*.08);let g=1-Math.exp(-18*t);n.legL.rotation.x+=(a-n.legL.rotation.x)*g,n.legR.rotation.x+=(c-n.legR.rotation.x)*g,n.armL.rotation.x+=(l-n.armL.rotation.x)*g,n.armR.rotation.x+=(h-n.armR.rotation.x)*g,n.armL.rotation.z+=(u-n.armL.rotation.z)*g,n.armR.rotation.z+=(-u-n.armR.rotation.z)*g,n.body.rotation.x+=(-d-n.body.rotation.x)*g,n.body.position.y+=(f-n.body.position.y)*g}playThrow(){this.anim.throwT=0}};function Ug(){let r=ne(),t=new _t,e=new _t;t.add(e);let n=(l,h,u,d,f,g,_,m)=>{let p=new X(Gt(l,h,u),d);return p.position.set(f,g,_),m.add(p),p},i=new _t;i.position.set(-.13,.9,0);let s=new _t;s.position.set(.13,.9,0),e.add(i,s);for(let l of[i,s])n(.22,.78,.24,r.playerJeans,0,-.4,0,l),n(.24,.14,.32,r.playerBoot,0,-.84,-.04,l);n(.5,.52,.28,r.playerJacket,0,1.16,0,e),n(.52,.12,.3,r.playerJeans,0,.92,0,e),n(.14,.06,.14,r.playerSkin,0,1.44,0,e);let o=n(.32,.32,.32,r.playerSkin,0,1.6,0,e);n(.34,.12,.34,r.playerJacket,0,1.73,.02,e);let a=new _t;a.position.set(-.33,1.36,0);let c=new _t;c.position.set(.33,1.36,0),e.add(a,c);for(let l of[a,c])n(.17,.5,.19,r.playerJacket,0,-.24,0,l),n(.15,.15,.17,r.playerGlove,0,-.56,0,l);return t.traverse(l=>{l.castShadow=!0}),{root:t,body:e,legL:i,legR:s,armL:a,armR:c,head:o}}var Ro=class{constructor(t){let e=ne();this.root=new _t,t.add(this.root),this.hand=new _t,this.hand.scale.setScalar(.62),this.root.add(this.hand),this.hand.position.set(.3,-.3,-.5);let n=new X(Gt(.12,.12,.42),e.playerJacket);n.position.set(.04,-.06,.24),n.rotation.x=.15,this.hand.add(n);let i=new X(Gt(.11,.08,.13),e.playerGlove);this.hand.add(i);let s=new X(Gt(.035,.035,.08),e.playerGlove);s.position.set(-.06,.02,-.03),s.rotation.y=.5,this.hand.add(s),this.items={pebble:this._pebbles(e),flashlight:this._flashlight(e),flare:this._flare(e),can:this._can(e)};for(let o in this.items)this.items[o].visible=!1,this.hand.add(this.items[o]);this.current=null,this.switchT=1,this.throwT=1,this.bob=0,this.root.traverse(o=>{o.material&&(o.renderOrder=10)})}_pebbles(t){let e=new _t,n=new cs(.03,0);for(let i=0;i<3;i++){let s=new X(n,t.pebble);s.position.set((i-1)*.035,.05,-.04+i%2*.02),s.rotation.set(i,i*2,i*3),e.add(s)}return e}_flashlight(t){let e=new _t,n=new X(Zt(.025,.025,.2,12),t.flashlight);n.rotation.x=Math.PI/2,n.position.set(0,.03,-.08);let i=new X(Zt(.04,.03,.06,12),t.flashlight);i.rotation.x=Math.PI/2,i.position.set(0,.03,-.2);let s=new X(Zt(.035,.035,.005,12),t.lens);return s.rotation.x=Math.PI/2,s.position.set(0,.03,-.233),e.add(n,i,s),e.userData.lens=s,e}_flare(t){let e=new _t,n=new X(Zt(.02,.02,.24,10),t.flare);n.rotation.x=Math.PI/2-.4,n.position.set(0,.05,-.08);let i=new X(Zt(.022,.022,.03,10),t.darkSteel);return i.rotation.x=Math.PI/2-.4,i.position.set(0,.095,-.19),e.add(n,i),e}_can(t){let e=new _t,n=new X(Zt(.045,.045,.12,14),t.can);return n.position.set(0,.06,-.03),e.add(n),e}show(t){this.current!==t&&(this.current=t,this.switchT=0)}playThrow(){this.throwT=0}update(t,e,n){if(this.root.visible=n,!n)return;this.switchT=Math.min(1,this.switchT+t/.25),this.throwT=Math.min(1,this.throwT+t/.35);for(let u in this.items)this.items[u].visible=u===this.current&&this.switchT>.5;let i=Math.hypot(e.vel.x-e.groundVel.x,e.vel.z-e.groundVel.z);e.grounded&&(this.bob+=i*t*2.2);let s=e.grounded?Jt(i/6,0,1)*.012:0,o=-.24+Math.abs(Math.sin(this.bob))*s,a=.24+Math.sin(this.bob)*s*.7,c=-.42,l=0,h=this.switchT<.5?this.switchT*2:2-this.switchT*2;if(o-=(1-h)*0+(this.switchT<1?Math.sin(this.switchT*Math.PI)*.25:0),this.throwT<1){let u=this.throwT,d=u<.35?u/.35:1-(u-.35)/.65;o+=d*.12,c-=d*.18,l=-d*.9}e.state==="water"&&(o-=.06,l+=Math.sin(performance.now()*.004)*.1),this.hand.position.set(a,o,c),this.hand.rotation.set(l,.12,0)}};var Xs=new S,hu=new S,Uc=new S,Co=class{constructor(t,e){this.game=t,this.camera=e,this.mode="first",this.distance=0,this.camera.rotation.order="YXZ",this.shake=0,this.override=null}setMode(t){this.mode=t}toggle(){return this.mode=this.mode==="first"?"third":"first",this.mode}update(t){let e=this.game,n=e.player,i=jt.camera;if(this.override){this.camera.position.lerp(this.override.pos,1-Math.exp(-4*t)),this.camera.lookAt(this.override.look);return}let s=this.mode==="third"?i.thirdPersonDistance:0;this.distance=wn(this.distance,s,1/i.switchTime*3,t),Math.abs(this.distance-s)<.01&&(this.distance=s);let o=n.state==="water"?jt.player.eyeHeight-.05:jt.player.eyeHeight;Xs.set(n.pos.x,n.pos.y+o,n.pos.z);let a=Math.cos(n.pitch);if(hu.set(-Math.sin(n.yaw)*a,Math.sin(n.pitch),-Math.cos(n.yaw)*a),this.distance>.02){Xs.y+=i.thirdPersonHeight*(this.distance/i.thirdPersonDistance),Uc.copy(hu).negate();let c=this.distance,l=e.physics.raycast(Xs,Uc,c+.3,u=>u.blocksCamera);l&&(c=Math.max(.2,l.t-.3)),this.camera.position.copy(Xs).addScaledVector(Uc,c);let h=e.water.level+.25;this.camera.position.y<h&&(this.camera.position.y=h),this.effectiveDistance=c}else this.camera.position.copy(Xs),this.effectiveDistance=0;this.camera.rotation.set(n.pitch,n.yaw,0,"YXZ"),this.shake>0&&(this.shake=Math.max(0,this.shake-t*2),this.camera.rotation.x+=(Math.random()-.5)*this.shake*.04,this.camera.rotation.y+=(Math.random()-.5)*this.shake*.04)}get firstPerson(){return(this.effectiveDistance??0)<.6&&!this.override}};var Nc=new S(0,1,0),ge=new S,oi=new S,Ng=new S,uu=new xn,Fg={idle:0,patrol:0,return:.1,listen:.45,investigate:.6,search:.6,approach:1,attackPrep:1,grab:1,stunned:.2,recovery:.3,transit:0},Po=class{constructor(t){this.game=t,this.cfg=jt.monster,this.pos=new S(0,-1,-20),this.vel=new S,this.yaw=0,this.bodyY=-1,this.state="idle",this.timer=0,this.target=null,this.waypoint=new S,this.searchAngle=0,this.searchCenter=new S,this.stunImmuneUntil=-1,this.jaw=0,this.room=null,this.wakeTimer=0,this.time=0,this.lastHeard=null,this.build(),this.legs=this._buildLegs(),this.rumble=null}get alert(){return Fg[this.state]??0}build(){let t=ne(),e=this.root=new _t,n=this.body=new _t;e.add(n);let i=[[0,-1.25],[.7,-1.18],[1.15,-.85],[1.38,-.3],[1.4,.15],[1.28,.62],[1,1],[.6,1.24],[0,1.32]].map(([f,g])=>new at(f,g)),s=new X(new so(i,22),t.hullRust);n.add(s);for(let[f,g]of[[-.62,1.29],[.15,1.42],[.82,1.15]]){let _=new X(new fn(g,.06,6,28),t.hullDark);_.rotation.x=Math.PI/2,_.position.y=f,n.add(_)}for(let f=0;f<6;f++){let g=Math.PI*.6+f*.45,_=new X(Gt(.5,.42,.06),t.hullDark);_.position.set(Math.sin(g)*1.36,-.25+f%2*.5,Math.cos(g)*1.36),_.rotation.y=g,n.add(_)}let o=this.front=new _t;o.position.set(0,-.05,1.18),n.add(o);let a=new X(new fn(.86,.13,10,28),t.hullDark);o.add(a);let c=new X(new Hn(.82,24),t.flesh);c.position.z=-.12,o.add(c);let l=new X(new Hn(.3,16),new nn({color:327680}));l.position.z=-.1,o.add(l);let h=new as(.05,.22,6);for(let[f,g,_]of[[.72,18,1],[.5,12,.8]])for(let m=0;m<g;m++){let p=m/g*Math.PI*2+f,x=new X(h,t.tooth);x.position.set(Math.cos(p)*f,Math.sin(p)*f,-.06),x.rotation.z=p+Math.PI/2,x.scale.setScalar(_*(.8+m*7%5*.08)),o.add(x)}this.jawL=this._jawHalf(t,-1),this.jawR=this._jawHalf(t,1),o.add(this.jawL,this.jawR),this.eyes=[];for(let[f,g,_]of[[-.32,.95,.09],[.32,.95,.09],[-.15,1.08,.06],[.15,1.08,.06],[-.55,.78,.05],[.55,.78,.05]]){let m=new X(new bi(_,10,8),t.eyeRed),p=Math.sqrt(Math.max(0,1.2*1.2-f*f))*.9;m.position.set(f,g,p),n.add(m),this.eyes.push(m)}let u=this.lamp=new _t;u.position.set(0,1.28,.55),u.rotation.x=.25,n.add(u);let d=new X(Zt(.26,.3,.32,14),t.hullDark);d.rotation.x=Math.PI/2,u.add(d),this.lens=new X(new Hn(.22,16),t.headlamp.clone()),this.lens.position.z=.17,u.add(this.lens),this.glow=new Mn(new vn({map:t.tex.glow,color:16760944,transparent:!0,opacity:.9,depthWrite:!1,blending:_n})),this.glow.scale.set(3.2,3.2,1),this.glow.position.z=.3,u.add(this.glow);for(let f of[-1,1]){let g=new zs([new S(f*.5,1.05,-.7),new S(f*.9,1.3,-1.4),new S(f*1.1,.4,-2.1),new S(f*1,-.9,-2.4)]),_=new X(new oo(g,16,.08,6),t.legSkin);n.add(_)}this.root.traverse(f=>{f.frustumCulled=!1}),this.game.scene.add(e)}_jawHalf(t,e){let n=new _t;n.position.set(e*.84,0,.04);let i=new _t;i.position.x=-e*.84,n.add(i);let s=new Hn(.84,20,e<0?Math.PI/2:-Math.PI/2,Math.PI),o=t.hullRust.clone();o.side=De;let a=new X(s,o);i.add(a);let c=new X(new fn(.84,.05,6,16,Math.PI),t.hullDark);c.rotation.z=e<0?Math.PI/2:-Math.PI/2,i.add(c);let l=new as(.06,.26,6);for(let h=0;h<7;h++){let u=new X(l,t.tooth);u.position.set(e*.06,-.66+h*.22,.03),u.rotation.z=e<0?-Math.PI/2:Math.PI/2,u.scale.setScalar(.8+h%3*.2),i.add(u)}return n}_buildLegs(){let t=ne(),e=[],n=[.75,1.55,2.4,-.75,-1.55,-2.4],i=new Sn(.11,.16,1,8,1);i.translate(0,.5,0);let s=new Sn(.05,.12,1,8,1);s.translate(0,.5,0);let o=new bi(.17,10,8),a=new as(.07,.5,6);return n.forEach((c,l)=>{let h=new X(i,t.legSkin),u=new X(s,t.legSkin),d=new X(o,t.hullDark),f=new X(a,t.hullDark);for(let g of[h,u,d,f])g.frustumCulled=!1,this.game.scene.add(g);e.push({angle:c,femur:h,tibia:u,knee:d,spike:f,foot:new S,from:new S,to:new S,stepT:1,group:l%2===0?l<3?0:1:l<3?1:0,hip:new S})}),e}setRoom(t,e=!1){this.room=t,this.target=null;let n=this._spawnPoint(t);e?(this.pos.copy(n),this.bodyY=-1.2,this.state="idle",this.timer=this.cfg.idleTime,this._plantFeet()):(this.state="transit",this.timer=1.6,this.transitTo=n)}_spawnPoint(t){let e=t.bounds,n=Math.random()<.5?-1:1;return new S(n*(e.maxX-3.5),-1.2,e.maxZ-Math.min((e.maxZ-e.minZ)*.72,24))}reset(t){this.stunImmuneUntil=-1,this.jaw=0,this.setRoom(t,!0)}_plantFeet(){for(let t of this.legs)this._restFoot(t,t.foot),t.from.copy(t.foot),t.to.copy(t.foot),t.stepT=1}_restFoot(t,e,n=0){let i=this.yaw+t.angle,s=3.3;return e.set(this.pos.x+Math.sin(i)*s+this.vel.x*n,-2.7,this.pos.z+Math.cos(i)*s+this.vel.z*n),e}hear(t){let e=this.state;if(e==="grab"||e==="stunned"||e==="transit"||e==="recovery"||e==="attackPrep"||!this.room||!this.room.containsXZ(t.position,1.5))return!1;let n=this.game.diff,i=this.cfg.hearingRadius*n.hearingMult*t.intensity*(t.inWater?1:jt.noise.dryFactor);if(Math.hypot(t.position.x-this.pos.x,t.position.z-this.pos.z)>i)return!1;let o=this.game.simTime,a=jt.noise.priorityDecayPerSec,c=this.target?this.target.priority-(o-this.target.time)*a:-1/0,l=e==="idle"||e==="patrol"||e==="return";return!l&&t.priority<c?!1:(this.target={...t,position:t.position.clone()},this.lastHeard=this.target,l?(this.state="listen",this.timer=this.cfg.reactionDelay,this.game.audio.growl(this._headPos(ge),.25,.8)):(e==="search"||e==="listen")&&(this.state="listen",this.timer=this.cfg.reactionDelay*.5),!0)}stun(){let t=this.game.simTime;return t<this.stunImmuneUntil||this.state==="transit"||this.state==="grab"||this.state==="stunned"?!1:(this.state="stunned",this.timer=this.cfg.stunDuration,this.stunImmuneUntil=t+this.cfg.stunDuration+this.cfg.stunImmunity,this.target=null,this.game.audio.shriek(this._headPos(ge)),this.game.water.splash(ge.set(this.pos.x,0,this.pos.z),1.2),!0)}_headPos(t){return t.set(this.pos.x+Math.sin(this.yaw)*1.2,this.bodyY+.6,this.pos.z+Math.cos(this.yaw)*1.2)}fixedUpdate(t){let e=this.cfg,n=this.game,i=n.diff,s=n.player;this.time+=t,this.timer-=t;let o=i.monsterSpeedMult,a=null,c=0,l=-.35,h=s.pos.x-this.pos.x,u=s.pos.z-this.pos.z,d=Math.hypot(h,u),f=s.pos.y<n.water.level+e.grabMaxHeightAboveWater&&s.controllable,g=this.room&&this.room.containsXZ(s.pos,.5);switch(this.state){case"idle":l=-1.2,this.timer<=0&&this._newWaypoint();break;case"patrol":case"return":l=-.35,a=this.waypoint,c=e.patrolSpeed,this._dist2(this.waypoint)<1.2&&(Math.random()<.3?(this.state="idle",this.timer=e.idleTime*(.5+Math.random())):this._newWaypoint());break;case"listen":if(l=-.1,this.target&&this._faceTo(this.target.position,t,2),this.timer<=0){let m=this.target&&this.target.priority>=3;this.state=m?"approach":"investigate",m&&n.audio.growl(this._headPos(ge),.55,1.2)}break;case"investigate":case"approach":{let m=this.state==="approach";l=m?.15:-.1,c=m?e.approachSpeed:e.investigateSpeed,a=this.target?this.target.position:this.waypoint,(!this.target||this._dist2(a)<1.4)&&(this.state="search",this.timer=e.searchDuration,this.searchCenter.copy(this.target?this.target.position:this.pos),this.searchAngle=Math.atan2(this.pos.x-this.searchCenter.x,this.pos.z-this.searchCenter.z));break}case"search":{l=-.05,this.searchAngle+=t*1.1,oi.set(this.searchCenter.x+Math.sin(this.searchAngle)*e.searchRadius,0,this.searchCenter.z+Math.cos(this.searchAngle)*e.searchRadius),a=oi,c=e.investigateSpeed*.6,this.timer<=0&&(this.target=null,this.state="return",this._newWaypoint(),this.state="return");break}case"attackPrep":{if(l=1.4,this._faceTo(s.pos,t,6),this.jaw=Math.min(1,this.jaw+t*2.2),this.timer<.25&&(a=s.pos,c=7),this.timer<=0){let m=e.attackRange+.6;d<m&&f&&s.controllable?(this.state="grab",this.timer=2.4,n.onCaptured(this),n.audio.crunch(this._headPos(ge))):(n.water.splash(this._headPos(ge).setY(0),1.3),n.audio.splash(ge,1.2),this.state="search",this.timer=e.searchDuration*.6,this.searchCenter.copy(this.pos))}break}case"grab":l=this.timer>1.6?1:-2.5,this.jaw=this.timer>1?.3:Math.max(0,this.jaw-t*2);break;case"stunned":l=-.9,this.jaw=Math.max(0,this.jaw-t*3),this.timer<=0&&(this.state="recovery",this.timer=e.recoveryTime,n.audio.growl(this._headPos(ge),.35,1.4));break;case"recovery":l=-.6,this.timer<=0&&(this.state="return",this._newWaypoint(),this.state="return");break;case"transit":l=-4.5,this.timer<=0&&this.transitTo&&(this.pos.copy(this.transitTo),this.bodyY=-4.5,this.transitTo=null,this._plantFeet(),this.state="idle",this.timer=e.idleTime);break}if(g&&f&&this.state!=="attackPrep"&&this.state!=="grab"&&this.state!=="stunned"&&this.state!=="recovery"&&this.state!=="transit"){let m=this.state!=="idle"&&this.state!=="patrol"&&this.state!=="return",p=e.senseRadius*i.senseMult*(m?1:.7)+(s.inWater?1.5:0);d<p&&(this.state="attackPrep",this.timer=e.attackPrepTime,n.audio.screech(this._headPos(ge),.6),n.water.splash(ge.setY(0),.9))}if(this.state!=="attackPrep"&&this.state!=="grab"&&(this.jaw=Math.max(0,this.jaw-t*1.5)),a&&c>0){let m=a.x-this.pos.x,p=a.z-this.pos.z,x=Math.hypot(m,p);if(x>.05){let y=Math.atan2(m,p);this.yaw+=Jt(ps(this.yaw,y),-e.turnRate*t,e.turnRate*t);let T=Math.max(.2,Math.cos(ps(this.yaw,y))),C=Math.min(c*o*T,x/t);this.vel.x=wn(this.vel.x,Math.sin(this.yaw)*C,4,t),this.vel.z=wn(this.vel.z,Math.cos(this.yaw)*C,4,t)}}else this.vel.x=wn(this.vel.x,0,3,t),this.vel.z=wn(this.vel.z,0,3,t);this.pos.x+=this.vel.x*t,this.pos.z+=this.vel.z*t,this.room&&this.state!=="transit"&&this.room.clampXZ(this.pos,e.roomMargin),this.bodyY=wn(this.bodyY,l,this.state==="attackPrep"?5:1.6,t);let _=Math.hypot(this.vel.x,this.vel.z);if(this.wakeTimer-=t,this.wakeTimer<=0&&this.bodyY>-2.4){this.wakeTimer=.32;let m=Jt(1+(this.bodyY+1.2)*.5,.2,1.4);_>.3?n.water.addRipple(this.pos.x+Math.sin(this.yaw)*1.3,this.pos.z+Math.cos(this.yaw)*1.3,(.12+_*.06)*m):Math.random()<.25&&n.water.addRipple(this.pos.x,this.pos.z,.12*m)}}_faceTo(t,e,n){let i=Math.atan2(t.x-this.pos.x,t.z-this.pos.z);this.yaw+=Jt(ps(this.yaw,i),-n*e,n*e)}_dist2(t){return Math.hypot(t.x-this.pos.x,t.z-this.pos.z)}_newWaypoint(){let t=this.room.bounds,e=this.cfg.roomMargin+1,n=Math.random()<.65,i;n?i=(Math.random()<.5?-1:1)*Ce(4.5,t.maxX-e,Math.random()):i=Ce(t.minX+e,t.maxX-e,Math.random());let s=Math.max(t.minZ+e+2,this.pos.z-26),o=Math.min(t.maxZ-e-4,this.pos.z+18),a=o>s?Ce(s,o,Math.random()):Ce(t.minZ+e+2,t.maxZ-e-4,Math.random());this.waypoint.set(i,0,a),(this.state==="idle"||this.state==="patrol")&&(this.state="patrol")}animate(t,e){let n=this.time,i=this.state,s=i==="stunned"?.08:i==="attackPrep"?.03:0;this.root.position.set(this.pos.x+(Math.random()-.5)*s,this.bodyY+Math.sin(n*1.3)*.06,this.pos.z+(Math.random()-.5)*s),this.root.rotation.set(i==="attackPrep"?-.25:i==="stunned"?Math.sin(n*9)*.15:Math.sin(n*.9)*.04,this.yaw,i==="stunned"?Math.sin(n*7)*.2:Math.sin(n*.7)*.03);let o=this.jaw*1.25+(i==="listen"?.1+Math.sin(n*6)*.05:0)+(i==="approach"?.15:0);this.jawL.rotation.y=-o,this.jawR.rotation.y=o;let a=this.alert;this.lens.material.emissive.setRGB(1,Ce(.85,.18,a),Ce(.55,.1,a)),this.glow.material.color.setRGB(1,Ce(.75,.22,a),Ce(.45,.12,a));let l=1;i==="stunned"&&(l=Math.random()<.5?.1:.7),i==="transit"&&(l=0),this.lens.material.emissiveIntensity=6*l,this.glow.material.opacity=.85*l,this.lampIntensity=l;for(let f of this.eyes)f.material.emissiveIntensity=i==="stunned"?.5:3+a*3;let h=Math.hypot(this.vel.x,this.vel.z),u=[!1,!1];for(let f of this.legs)f.stepT<1&&(u[f.group]=!0);let d=Jt(.42-h*.035,.18,.42);for(let f of this.legs){if(f.stepT<1){f.stepT=Math.min(1,f.stepT+t/d);let _=f.stepT;f.foot.lerpVectors(f.from,f.to,_),f.foot.y+=Math.sin(_*Math.PI)*(1.2+h*.2),f.stepT>=1&&this.bodyY>-2&&Math.random()<.5&&this.game.water.addRipple(f.foot.x,f.foot.z,.08+h*.03)}else this._restFoot(f,ge,.25),ge.distanceTo(f.foot)>1.3&&!u[1-f.group]&&(f.from.copy(f.foot),f.to.copy(ge),f.stepT=0,u[f.group]=!0);let g=this.yaw+f.angle;f.hip.set(this.root.position.x+Math.sin(g)*1.05,this.root.position.y+.55,this.root.position.z+Math.cos(g)*1.05),this._solveLeg(f,i==="grab"||i==="attackPrep"?1.15:1)}this.rumble&&(this.rumble.pos(this.root.position),this.rumble.set(Jt(h/5,.08,1)*(this.bodyY>-3?1:0))),e&&i==="grab"&&(this._headPos(ge),e.pos.lerp(ge.setY(this.bodyY+.2),1-Math.exp(-8*t)))}_solveLeg(t,e){let n=3.7*e,i=4.5*e,s=t.hip,o=t.foot;ge.subVectors(o,s);let a=ge.length();a=Jt(a,Math.abs(n-i)+.05,n+i-.05);let c=ge.normalize(),l=Jt((n*n+a*a-i*i)/(2*n*a),-1,1),h=Math.sqrt(1-l*l);oi.copy(Nc).addScaledVector(c,-Nc.dot(c)),oi.lengthSq()<1e-6&&oi.set(1,0,0),oi.normalize();let u=Ng.copy(s).addScaledVector(c,n*l).addScaledVector(oi,n*h),d=oi.copy(s).addScaledVector(c,a);this._placeSeg(t.femur,s,u),this._placeSeg(t.tibia,u,d),t.knee.position.copy(u),t.spike.position.copy(u).add(ge.set(0,.25,0))}_placeSeg(t,e,n){ge.subVectors(n,e);let i=ge.length();t.position.copy(e),uu.setFromUnitVectors(Nc,ge.multiplyScalar(1/i)),t.quaternion.copy(uu),t.scale.set(1,i,1)}};var f_=new S(0,-1,0),qs=new S,ai=new S,rn=[{id:"pebble",label:"Pebbles",key:"1"},{id:"flashlight",label:"Flashlight",key:"2"},{id:"flare",label:"Flare",key:"3"},{id:"can",label:"Tin Can",key:"4"}],Lo=class{constructor(t){this.game=t,this.cfg=jt.items,this.counts={pebble:0,can:0,flare:0,flashlight:1},this.selected=0,this.cooldown=0,this.projectiles=[],this.flares=[],this.floaters=[],this.scheduled=[],this.flashlightOn=!1;let e=ne();this.pebbleGeo=new cs(.05,0),this.canGeo=Zt(.06,.06,.15,12),this.flareGeo=Zt(.025,.025,.28,8);let n=48;this.arcPositions=new Float32Array(n*3);let i=new me;i.setAttribute("position",new ye(this.arcPositions,3)),this.arc=new to(i,new co({color:16769728,dashSize:.18,gapSize:.12,transparent:!0,opacity:.55,depthWrite:!1})),this.arc.frustumCulled=!1,this.arc.renderOrder=5,this.arcN=n,t.scene.add(this.arc),this.marker=new X(new ro(.22,.3,24),new nn({color:16769728,transparent:!0,opacity:.6,depthWrite:!1,side:De})),this.marker.rotation.x=-Math.PI/2,this.marker.renderOrder=5,t.scene.add(this.marker),this.flashlight=new hs(16773590,0,26,.42,.45,1.4),this.flashlight.position.set(.25,-.2,0),this.flashlight.target.position.set(.1,-.3,-5),t.camera.add(this.flashlight),t.camera.add(this.flashlight.target),this.flareLight=new us(16726554,0,16,1.6),t.scene.add(this.flareLight)}resetInventory(){this.counts={pebble:this.cfg.pebble.start,can:this.cfg.can.start,flare:this.cfg.flare.start,flashlight:1},this.selected=0,this.flashlightOn=!1,this.clearWorld()}snapshot(){return{counts:{...this.counts},selected:this.selected,flashlightOn:this.flashlightOn}}restore(t){this.counts={...t.counts},this.selected=t.selected,this.flashlightOn=t.flashlightOn,this.clearWorld()}clearWorld(){for(let t of this.projectiles)this.game.scene.remove(t.mesh);for(let t of this.flares)this.game.scene.remove(t.mesh),t.loop&&t.loop.stop();for(let t of this.floaters)this.game.scene.remove(t.mesh);this.projectiles=[],this.flares=[],this.floaters=[],this.scheduled=[],this.flareLight.intensity=0}get current(){return rn[this.selected].id}select(t){t<0||t>=rn.length||t===this.selected||(this.selected=t,this.game.audio.ui_select(),this.game.ui.updateInventory())}cycleSelect(t){this.select((this.selected+t+rn.length)%rn.length)}isThrowable(t=this.current){return t==="pebble"||t==="can"||t==="flare"}use(){let t=this.current,e=this.game;if(this.cooldown>0)return;if(t==="flashlight"){this.flashlightOn=!this.flashlightOn,e.audio.beep(null,this.flashlightOn?1500:1100,.03,.12),this.cooldown=.2,e.ui.updateInventory();return}if(!this.counts[t]){e.ui.toast(`No ${rn[this.selected].label.toLowerCase()} left`);return}this.counts[t]--,this.cooldown=this.cfg[t].cooldown;let{origin:n,vel:i}=this.throwParams(t),s=ne(),o=t==="pebble"?this.pebbleGeo:t==="can"?this.canGeo:this.flareGeo,a=new X(o,t==="pebble"?s.pebble:t==="can"?s.can:s.flare);a.position.copy(n),e.scene.add(a),this.projectiles.push({id:t,pos:n.clone(),vel:i,mesh:a,life:6,spin:new S(Math.random()*10,Math.random()*10,0)}),e.player.playThrow(),e.viewModel.playThrow(),e.audio.throwWhoosh(n),e.ui.updateInventory()}throwParams(t){let e=this.game,n=e.camera,i=new S;n.getWorldDirection(ai),e.cameraRig.distance>.5?i.copy(e.player.pos).add(qs.set(0,1.5,0)):(n.getWorldPosition(i),i.add(qs.set(Math.cos(e.player.yaw)*.25,-.2,-Math.sin(e.player.yaw)*.25)));let s=this.cfg[t].speed,o=ai.clone().multiplyScalar(s);return o.y+=2.5,{origin:i,vel:o}}update(t,e){let n=this.game;this.cooldown=Math.max(0,this.cooldown-t);let i=this.cfg.throwGravity;for(let a=this.projectiles.length-1;a>=0;a--){let c=this.projectiles[a];c.life-=t,c.vel.y-=i*t;let l=c.vel.length()*t;ai.copy(c.vel).normalize();let h=l>0?n.physics.raycast(c.pos,ai,l+.05):null;if(h){if(c.pos.addScaledVector(ai,Math.max(0,h.t-.05)),this._impactSurface(c,h),c.dead){this._remove(a);continue}}else c.pos.addScaledVector(c.vel,t);if(c.mesh.position.copy(c.pos),c.mesh.rotation.x+=c.spin.x*t,c.mesh.rotation.y+=c.spin.y*t,c.pos.y<=n.water.level){this._impactWater(c),this._remove(a);continue}c.life<=0&&this._remove(a)}for(let a=this.scheduled.length-1;a>=0;a--){let c=this.scheduled[a];c.t-=t,c.t<=0&&(this.scheduled.splice(a,1),c.fn())}for(let a=this.floaters.length-1;a>=0;a--){let c=this.floaters[a];c.t+=t,c.mesh.position.y=n.water.level-.02+Math.sin(c.t*2.3)*.02,c.mesh.rotation.z=Math.PI/2+Math.sin(c.t*1.7)*.15,c.t>this.cfg.can.floatTime&&(n.scene.remove(c.mesh),this.floaters.splice(a,1))}let s=0;for(let a=this.flares.length-1;a>=0;a--){let c=this.flares[a];if(c.t+=t,c.t<this.cfg.flare.burnTime){s=Math.max(s,22*(.8+Math.random()*.4)*Math.min(1,(this.cfg.flare.burnTime-c.t)*.8)),this.flareLight.position.copy(c.mesh.position).add(qs.set(0,.4,0)),c.onWater&&(c.mesh.position.y=n.water.level+Math.sin(c.t*2)*.02);let h=n.monster;Math.hypot(h.pos.x-c.mesh.position.x,h.pos.z-c.mesh.position.z)<this.cfg.flare.stunRadius&&h.bodyY>-2.5&&h.stun()&&n.ui.toast("The flare drove it back"),Math.random()<t*30&&n.water.splashes.burst(c.mesh.position.x,c.mesh.position.y+.15,c.mesh.position.z,.02)}else c.mesh.material=ne().flare,c.loop&&(c.loop.stop(),c.loop=null),c.t>this.cfg.flare.burnTime+3&&(n.scene.remove(c.mesh),this.flares.splice(a,1))}this.flareLight.intensity=s,this.flashlight.intensity=this.flashlightOn?38:0;let o=e&&this.isThrowable()&&this.counts[this.current]>0;this.arc.visible=o,this.marker.visible=o,o&&this._updateArc()}_updateArc(){let t=this.game,{origin:e,vel:n}=this.throwParams(this.current),i=e.clone(),s=n.clone(),o=.04,a=this.cfg.throwGravity,c=0,l=!1;for(;c<this.arcN&&(this.arcPositions[c*3]=i.x,this.arcPositions[c*3+1]=i.y,this.arcPositions[c*3+2]=i.z,!l);c++){s.y-=a*o;let h=s.length()*o;ai.copy(s).normalize();let u=t.physics.raycast(i,ai,h);if(u){i.addScaledVector(ai,u.t),l=!0,this.marker.position.copy(i).add(qs.copy(u.normal).multiplyScalar(.02)),this.marker.lookAt(qs.copy(i).add(u.normal));continue}i.addScaledVector(s,o),i.y<=t.water.level&&(i.y=t.water.level,l=!0,this.marker.position.set(i.x,t.water.level+.02,i.z),this.marker.rotation.set(-Math.PI/2,0,0))}for(let h=c+1;h<this.arcN;h++)this.arcPositions[h*3]=i.x,this.arcPositions[h*3+1]=i.y,this.arcPositions[h*3+2]=i.z;this.marker.visible=l,this.arc.geometry.attributes.position.needsUpdate=!0,this.arc.geometry.setDrawRange(0,Math.min(this.arcN,c+1)),this.arc.computeLineDistances()}_remove(t){let e=this.projectiles[t];this.game.scene.remove(e.mesh),this.projectiles.splice(t,1)}_impactSurface(t,e){let n=this.game;if(t.id==="flare"){this._ignite(t.pos.clone(),!1),t.dead=!0;return}t.id==="can"?t.clattered||(t.clattered=!0,n.noise({category:"canClatter",position:t.pos,inWater:!1,source:"item"})):n.audio.clatter(t.pos,.25);let i=t.vel.dot(e.normal);t.vel.addScaledVector(e.normal,-1.6*i).multiplyScalar(.45),t.vel.length()<1.2&&(t.dead=!0)}_impactWater(t){let e=this.game,n=t.pos.clone();if(n.y=e.water.level,t.id==="pebble"){let i=new S(t.vel.x,0,t.vel.z).multiplyScalar(.32),s=this.cfg.pebble.skips;for(let o=0;o<s;o++){let a=n.clone().addScaledVector(i,o*(1-o*.15)),c=()=>{e.water.splash(a,.22-o*.04),e.noise({category:"pebble",position:a,inWater:!0,source:"item"})};o===0?c():this.scheduled.push({t:o*this.cfg.pebble.skipInterval,fn:c})}}else if(t.id==="can"){e.water.splash(n,.7),e.noise({category:"can",position:n,inWater:!0,source:"item"});let i=new X(this.canGeo,ne().can);i.position.copy(n),e.scene.add(i),this.floaters.push({mesh:i,t:0})}else t.id==="flare"&&(e.water.splash(n,.35),e.noise({category:"flareSplash",position:n,inWater:!0,source:"item"}),this._ignite(n,!0))}_ignite(t,e){let n=this.game;for(let o of this.flares)o.t<this.cfg.flare.burnTime&&(o.t=this.cfg.flare.burnTime);let i=new X(this.flareGeo,ne().flareLit);i.position.copy(t),i.rotation.z=Math.PI/2,n.scene.add(i);let s=n.audio.loop("sizzle",t,.08);n.audio.beep(t,220,.3,.2),this.flares.push({mesh:i,t:0,onWater:e,loop:s})}createPickup(t,e,n,i){let s=ne(),o=new _t;if(o.position.copy(n),t==="pebble"){let l=new X(new bi(.16,10,8),new bn({color:7035456,roughness:.9}));l.scale.set(1,.8,1),l.position.y=.13,o.add(l);let h=new X(Zt(.05,.08,.08,8),l.material);h.position.y=.28,o.add(h)}else if(t==="can"){let l=new X(this.canGeo,s.can);l.position.y=.08,o.add(l)}else if(t==="flare"){let l=new X(new Ye(.34,.14,.2),s.redPaint);l.position.y=.07,o.add(l);let h=new X(this.flareGeo,s.flare);h.rotation.z=Math.PI/2,h.position.y=.17,o.add(h)}let a=new Mn(s.pickupGlow);return a.scale.set(.9,.9,.9),a.position.y=.2,o.add(a),i.group.parent.add(o),{type:t,amount:e,pos:n.clone(),group:o,collected:!1,room:i,reset(){this.collected=!1,this.group.visible=!0}}}collect(t){let e=this.game;if(t.collected)return;let n=this.cfg[t.type].max;if(this.counts[t.type]>=n){e.ui.toast("Can't carry more");return}t.collected=!0,t.group.visible=!1,this.counts[t.type]=Math.min(n,this.counts[t.type]+t.amount),e.audio.ui_pickup();let i=rn.find(s=>s.id===t.type).label;e.ui.toast(`+${t.amount} ${i}`),e.ui.updateInventory()}nearestPickup(t,e,n=1.7){let i=null,s=n;for(let o of e)for(let a of o.pickups){if(a.collected)continue;let c=a.pos.distanceTo(t);c<s&&(s=c,i=a)}return i}animatePickups(t,e){for(let n of t)for(let i of n.pickups)i.collected||(i.group.children[0].position.y=.1+Math.sin(e*2+i.pos.x)*.04+(i.type==="pebble"?.03:0),i.group.rotation.y=e*.8)}};var on=new S,En=class{constructor(t){this.room=t,this.game=t.game,t.obstacles.push(this),this.lastPhase=null}update(t,e){}reset(){this.lastPhase=null}worldPos(t,e=new S){return t.getWorldPosition(e)}occupied(t,e=.03){return t.occupiedAt!==void 0&&t.occupiedAt>=this.game.simTime-e}phaseChanged(t){let e=t!==this.lastPhase&&this.lastPhase!==null;return this.lastPhase=t,e}};function Wn(r,t,e,n){let s=ne().lampAmber.clone(),o=new X(Zt(.07,.07,.1,10),s);return o.position.set(t,e,n),r.add(o),{mesh:o,set(a,c=0){s.emissiveIntensity=a?Math.sin(c*22)>0?4:.6:.25}}}var Io=class extends En{constructor(t,e){super(t.room),this.o=e;let n=ne();this.pivot=new _t,this.pivot.position.set(e.x,e.y,e.z),t.group.add(this.pivot);let i=e.mesh||Gn(e.w,e.thick,e.len,{red:e.red});i.position.set(0,-e.thick/2,e.dir*e.len/2),this.pivot.add(i),this.panel=i,this.col=t.addCollider(i,e.w/2,e.thick/2,e.len/2,{dynamic:!0,surface:e.surface||"metal"}),e.decorate&&e.decorate(i,n),this.lamp=e.lamp!==!1?Wn(this.pivot,e.w/2-.12,.08,e.dir*.12):null,this.angle=0}update(t){let e=Rc(t+(this.o.phase||0),this.o.segs);if(this.angle=e.v,this.pivot.rotation.x=-this.o.dir*e.v*fs,this.lamp&&this.lamp.set(e.name==="warn"||e.name==="open"||e.name==="up"||e.name==="hold",t),this.phaseChanged(e.name)){let n=this.worldPos(this.panel,on),i=this.game.audio;e.name==="open"||e.name==="up"?this.o.kind==="ramp"?(i.whir(n,.35,.4,1.6),i.clunk(n,.8,.7)):(i.creak(n,.6,.18),i.clunk(n,.4,1.3)):e.name==="closed"||e.name==="flat"?i.clunk(n,this.o.kind==="ramp"?.9:.5,this.o.kind==="ramp"?.6:1.1):e.name==="warn"&&i.buzzer(n,.25,.08)}}},ci=class extends En{constructor(t,e){super(t.room),this.o=e,this.obj=e.obj,this.from=e.from.clone(),this.to=e.to.clone(),this.lamp=e.lamp||null,this.k=0,this.rng=Se(7)}update(t){let e=Rc(t+(this.o.phase||0),this.o.segs);this.k=e.v,this.obj.position.lerpVectors(this.from,this.to,e.v),this.o.jitter&&e.name===this.o.jitter?(this.obj.position.x+=(this.rng()-.5)*.04,this.obj.position.y+=(this.rng()-.5)*.03,this.obj.rotation.z=(this.rng()-.5)*.04):this.obj.rotation.z=0,this.lamp&&this.lamp.set(e.name==="warn"||e.name===this.o.jitter||(this.o.warnOn||[]).includes(e.name),t),this.phaseChanged(e.name)&&this._sound(e.name)}_sound(t){let e=this.game.audio,n=this.worldPos(this.obj,on),i=this.o.sound;i==="pallet"?t==="go"||t==="back"?e.whir(n,1,.25,.8):e.clunk(n,.35,.8):i==="gate"?t==="closing"||t==="opening"?e.slide(n,.5,.3):t==="warn"&&e.buzzer(n,.5,.12):i==="lift"?t==="up"||t==="down"?e.whir(n,1.4,.3,.7):e.clunk(n,.45,.9):i==="shelf"?t==="rattle"?e.rattle(n,this.o.rattleDur||1,.3):(t==="retract"||t==="extend")&&e.slide(n,.35,.25):i==="barrier"&&(t==="sweep"||t==="back"?e.slide(n,.3,.3):t==="warn"&&e.beep(n,660,.15,.12))}},Ys=class extends En{constructor(t,e){super(t.room);let n=ne();this.o=e;let i=new _t;i.position.set(e.x,0,e.z),e.rotY&&(i.rotation.y=e.rotY),t.group.add(i);let s=e.top+1.2,o=new X(Gt(e.w+.3,s-.06,e.len+.2),n.counter);o.position.y=e.top-.06-(s-.06)/2,i.add(o),t.addCollider(o,(e.w+.3)/2,(s-.06)/2,(e.len+.2)/2,{walkable:!1,surface:"plastic"});let a=n.belt.clone();a.map=n.belt.map.clone(),a.map.needsUpdate=!0,a.map.repeat.set(1,e.len/1.2),this.beltMat=a;let c=new X(Gt(e.w,.08,e.len),[n.darkSteel,n.darkSteel,a,n.darkSteel,n.darkSteel,n.darkSteel]);c.position.y=e.top-.04,i.add(c),this.col=t.addCollider(c,e.w/2,.04,e.len/2,{conveyor:new S(0,0,e.speed),surface:"plastic"});for(let l of[-1,1]){let h=new X(Gt(.08,.12,e.len+.1),n.steel);h.position.set(l*(e.w/2+.06),e.top-.02,0),i.add(h)}for(let l of[-1,1]){let h=new X(Zt(.07,.07,e.w,10),n.steel);h.rotation.z=Math.PI/2,h.position.set(0,e.top-.07,l*e.len/2),i.add(h)}this.group=i,this.offset=0,this.loopHandle=null,this.soundPos=new S}update(t,e){let n=this.o.speed*this.game.diff.obstacleSpeed;this.offset-=n*e/1.2,this.beltMat.map.offset.y=this.offset}startSound(){this.loopHandle||!this.game.audio.ctx||(this.group.getWorldPosition(this.soundPos),this.soundPos.y=this.o.top,this.loopHandle=this.game.audio.loop("motor",this.soundPos,.06))}stopSound(){this.loopHandle&&this.loopHandle.stop(),this.loopHandle=null}},Do=class extends En{constructor(t,e){super(t.room);let n=ne();this.o=e,this.base=e.top,this.g=new _t,this.g.position.set(e.x,e.top,e.z),t.group.add(this.g);let i=.42,s=new X(Gt(e.w,i,e.d),[n.crateBlue,n.crateBlue,n.platformTop,n.crateBlue,n.crateBlue,n.crateBlue]);s.position.y=-i/2,this.g.add(s);for(let[o,a,c,l]of[[0,e.d/2-.05,e.w,.1],[0,-e.d/2+.05,e.w,.1],[e.w/2-.05,0,.1,e.d],[-e.w/2+.05,0,.1,e.d]]){let h=new X(Gt(c,.06,l),n.crateGrey);h.position.set(o,.03,a),this.g.add(h)}this.col=t.addCollider(s,e.w/2,i/2,e.d/2,{dynamic:!0,surface:"plastic"}),this.lamp=Wn(this.g,e.w/2-.15,.1,e.d/2-.15),this.reset()}reset(){super.reset(),this.sink=0,this.onTime=0,this.offTime=0,this.creaked=!1,this.bubbleT=0}update(t,e){let n=this.game.diff,i=this.occupied(this.col);i?(this.onTime+=e,this.offTime=0):(this.offTime+=e,this.offTime>.8&&(this.onTime=0));let s=.45*n.warnMult,o=this.worldPos(this.g,on);this.onTime>s?(this.sink=Math.min(1.6,this.sink+.42*n.sinkMult*e),this.creaked||(this.creaked=!0,this.game.audio.creak(o,1,.22)),this.bubbleT-=e,this.bubbleT<=0&&this.base-this.sink<.15&&(this.bubbleT=.35,this.game.water.addRipple(o.x+(Math.random()-.5)*this.o.w,o.z+(Math.random()-.5)*this.o.d,.18),this.game.audio.bubbles(o,3))):!i&&this.offTime>.8&&(this.sink=Math.max(0,this.sink-.5*e),this.creaked=!1);let a=this.onTime>0?Math.sin(t*9)*.03*Math.min(1,this.sink+.3):0;this.g.position.y=this.base-this.sink,this.g.rotation.set(a,0,a*.7),this.lamp.set(this.onTime>.05,t)}},Zs=class extends En{constructor(t,e){super(t.room);let n=ne();this.o=e;let i=this.g=new _t;i.position.set(e.x,e.top,e.z),t.group.add(i);let s=new X(Zt(.55,.7,e.top+3,16),n.redPaint);s.position.set(e.x,(e.top-3)/2-.25,e.z),t.group.add(s);let o=e.hubR||1.5,a=new X(Zt(o,o,.3,28),[n.platformTopRed,n.platformTopRed,n.hazard]);a.material=n.platformTop,a.position.y=-.15,i.add(a);let c=new X(new fn(o,.05,6,32),n.yellowPaint);c.rotation.x=Math.PI/2,c.position.y=0,i.add(c);let l=o*1.414*.92;for(let g of[0,Math.PI/4]){let _=new de;_.position.y=-.15,_.rotation.y=g,i.add(_),t.addCollider(_,l/2,.15,l/2,{dynamic:!0})}let h=Gn(e.armLen,.25,e.armW);h.position.y=-.125,i.add(h),t.addCollider(h,e.armLen/2,.125,e.armW/2,{dynamic:!0});let u=new X(Zt(.05,.05,2.6,8),n.steel);u.position.y=1.3+1.2;let d=new _t;d.position.y=3.9,i.add(u),i.add(d);let f=new X(new Ye(1.6,.6,.06),[n.darkSteel,n.darkSteel,n.darkSteel,n.darkSteel,e.signMat,e.signMat]);d.add(f);for(let g=0;g<6;g++){let _=g/6*Math.PI*2+.3,m=new X(Zt(.09,.09,.18,10),n.can);m.position.set(Math.cos(_)*(o-.2),.09,Math.sin(_)*(o-.2)),Math.abs(Math.sin(_))>.35&&i.add(m)}this.lastClick=0}update(t){let e=(this.o.speedDeg*t+(this.o.phaseDeg||0))*fs;this.g.rotation.y=e;let n=Math.floor((this.o.speedDeg*t+(this.o.phaseDeg||0))/90);n!==this.lastClick&&(this.lastClick=n,this.game.audio.clunk(this.worldPos(this.g,on),.18,1.6))}},li=class extends En{constructor(t,e){super(t.room);let n=ne();this.o=e;let i={group:t.group},s=new X(Gt(e.axis==="x"?.3:e.w+1.2,.3,e.axis==="x"?e.d+1.2:.3),n.rustDark);s.position.set(e.x,e.pivotY+.15,e.z),i.group.add(s),this.chainPivot=new _t,this.chainPivot.position.set(e.x,e.pivotY,e.z),i.group.add(this.chainPivot);for(let c of[-1,1]){let l=new X(Zt(.03,.03,e.R,6),n.steel);e.axis==="x"?l.position.set(0,-e.R/2,c*(e.d/2-.15)):l.position.set(c*(e.w/2-.15),-e.R/2,0),this.chainPivot.add(l)}this.tray=new _t,i.group.add(this.tray);let o=Gn(e.w,.2,e.d);o.position.y=-.1,this.tray.add(o);let a=new X(Gt(e.w,.35,.12),n.cardboard);a.position.set(0,.17,(e.axis==="x",0)),a.visible=!1,this.tray.add(a),this.col=t.addCollider(o,e.w/2,.1,e.d/2,{dynamic:!0}),this.lastSide=0}update(t){let e=this.o,n=e.ampDeg*fs*Math.sin(t/e.period*Math.PI*2+(e.phase||0)),i=Math.sin(n)*e.R,s=e.pivotY-Math.cos(n)*e.R;e.axis==="x"?(this.tray.position.set(e.x+i,s,e.z),this.chainPivot.rotation.set(0,0,n)):(this.tray.position.set(e.x,s,e.z+i),this.chainPivot.rotation.set(-n,0,0));let o=Math.sign(Math.cos(t/e.period*Math.PI*2+(e.phase||0)));o!==this.lastSide&&(this.lastSide=o,this.game.audio.creak(this.worldPos(this.tray,on),.7,.12))}},Uo=class extends En{constructor(t,e){super(t.room);let n=ne();this.o=e;let i={group:t.group},s=new X(Zt(.22,.3,e.top+3,10),n.steel);s.position.set(e.x,(e.top-3)/2-.2,e.z),i.group.add(s);let o=new X(Zt(.42,.42,.12,20),n.enamelPlain);o.rotation.x=Math.PI/2,o.position.set(e.x,e.top-.55,e.z+e.d/2+.1),i.group.add(o),this.needle=new X(Gt(.03,.34,.02),n.redPaint),this.needle.geometry=Gt(.03,.34,.02);let a=new _t;a.position.set(e.x,e.top-.55,e.z+e.d/2+.17),this.needle.position.y=.15,a.add(this.needle),i.group.add(a),this.needlePivot=a,this.pivot=new _t,this.pivot.position.set(e.x,e.top,e.z),i.group.add(this.pivot);let c=Gn(e.w,.2,e.d);c.position.y=-.1,this.pivot.add(c),this.col=t.addCollider(c,e.w/2,.1,e.d/2,{dynamic:!0}),this.lamp=Wn(this.pivot,0,.06,0),this.reset()}reset(){super.reset(),this.angle=0,this.onTime=0,this.offTime=0,this.creaked=!1}update(t,e){let n=this.game.diff,i=this.occupied(this.col);i?(this.onTime+=e,this.offTime=0):(this.offTime+=e,this.onTime=0),i&&this.onTime>.25*n.warnMult?(this.angle=Math.min(this.o.maxDeg,this.angle+this.o.rateDeg*n.tiltMult*e),this.creaked||(this.creaked=!0,this.game.audio.creak(this.worldPos(this.pivot,on),1.4,.2))):this.offTime>.4&&(this.angle=Math.max(0,this.angle-30*e),this.angle===0&&(this.creaked=!1));let s=this.angle*fs*this.o.sign;this.o.axis==="x"?this.pivot.rotation.set(s,0,0):this.pivot.rotation.set(0,0,s),this.needlePivot.rotation.z=-this.angle*fs*3,this.lamp.set(this.angle>18,t)}},No=class extends En{constructor(t,e){super(t.room);let n=ne();this.o=e,this.tiles=[],this.parent=t.group;let i={group:t.group};for(let c=0;c<e.rows;c++)for(let l=0;l<e.cols;l++){let h=new _t,u=e.x0+l*e.step,d=e.z0-c*e.step;h.position.set(u,e.top,d),i.group.add(h);let f=n.tileLit.clone(),g=new X(Gt(e.tile,.18,e.tile),[n.darkSteel,n.darkSteel,f,n.darkSteel,n.darkSteel,n.darkSteel]);g.position.y=-.09,h.add(g);let _=new X(Gt(e.tile+.12,.12,e.tile+.12),n.darkSteel);_.position.y=-.2,h.add(_);let m=new X(Zt(.1,.1,e.top+3,6),n.rustDark);m.position.set(u,(e.top-3)/2-.3,d),i.group.add(m);let p=t.addCollider(g,e.tile/2,.09,e.tile/2,{dynamic:!0,surface:"plastic"});this.tiles.push({r:c,c:l,g:h,mat:f,col:p,state:"idle",t:0,baseY:e.top})}let s=e.plate,o=n.lampAmber.clone();o.emissiveIntensity=.6,this.plateMat=o;let a=new X(Gt(s.w,.04,s.d),o);a.position.set(s.x,s.y+.02,s.z),i.group.add(a),this.plateCenter=new S(s.x,s.y,s.z),this.attempt=0,this.reset()}reset(){super.reset(),this.state="idle",this.timer=0,this.attempt=0,this._newPath();for(let t of this.tiles)this._restore(t)}_restore(t){t.state="idle",t.g.position.y=t.baseY,t.g.visible=!0,t.col.active=!0,t.mat.emissive.setHex(0),t.mat.color.setHex(14213856)}_newPath(){let t=Se(1e3+this.room.index*31+this.attempt*7),{cols:e,rows:n}=this.o,i=Math.floor(t()*e);this.path=[];for(let s=0;s<n;s++){if(s>0){let o=[-1,0,1].filter(a=>i+a>=0&&i+a<e);i+=o[Math.floor(t()*o.length)]}this.path.push(s*e+i)}this.pathSet=new Set(this.path)}playerOnPlate(){let t=this.game.player,e=on.copy(t.pos);this.parent.worldToLocal(e);let n=this.o.plate;return t.grounded&&Math.abs(e.x-n.x)<n.w/2+.1&&Math.abs(e.z-n.z)<n.d/2+.1&&Math.abs(e.y-n.y)<.3}update(t,e){let n=this.game,i=.55*n.diff.previewMult;this.timer+=e;let s=this.playerOnPlate();if(this.plateMat.emissiveIntensity=this.state==="idle"||this.state==="failed"?1.5+Math.sin(t*4):.3,(this.state==="idle"||this.state==="failed")&&s){if(this.state==="failed"){this.attempt++,this._newPath();for(let o of this.tiles)this._restore(o)}this.state="preview",this.timer=0,n.audio.beep(this.plateCenter.clone().applyMatrix4(this.parent.matrixWorld),520,.2,.2)}if(this.state==="preview"){let o=Math.floor(this.timer/i);for(let a of this.tiles)a.mat.emissive.setHex(0);if(o<this.path.length){let a=this.tiles[this.path[o]],c=this.timer%i/i;a.mat.emissive.setRGB(.15*(1-c*.5),.9*(1-c*.5),.7*(1-c*.5)),o!==this._lastIdx&&(this._lastIdx=o,n.audio.beep(this.worldPos(a.g,on),600+o*70,.12,.14))}else this.timer>i*(this.path.length+.6)&&(this.state="active",this._lastIdx=-1,n.ui.toast("Go."))}for(let o=0;o<this.tiles.length;o++){let a=this.tiles[o];a.state==="idle"&&a.col.active&&this.occupied(a.col)&&(this.pathSet.has(o)&&this.state==="active"?(a.state="safe",a.mat.emissive.setRGB(.05,.35,.28),n.audio.beep(this.worldPos(a.g,on),880,.08,.1)):(!this.pathSet.has(o)||this.state!=="active")&&(this.pathSet.has(o)||(a.state="wrong",a.t=0,a.mat.emissive.setRGB(1,.08,.04),n.audio.buzzer(this.worldPos(a.g,on),.3,.2),this.state==="active"||this.state==="preview"?this.state="failed":this.state="failed"))),a.state==="wrong"&&(a.t+=e,a.t>.3&&(a.col.active=!1,a.g.position.y=Math.max(a.baseY-3,a.g.position.y-e*6),a.t>.32&&a.t<.36&&(n.water.splash(this.worldPos(a.g,on).setY(0),.5),n.audio.splash(on,.5))))}if(this.state==="failed"&&!this.tiles.some(o=>this.occupied(o.col,.5)))for(let o of this.tiles)o.state==="wrong"&&o.t>3&&(this._restore(o),o.state="idle")}};var Tn=22,kt=.6,Fc=class{constructor(t,e,n,i){this.game=t,this.index=e,this.def=n,this.name=n.name,this.instruction=n.instruction,this.z0=i,this.coreL=n.L,this.copies=3,this.gap=Math.round(n.L*.9),this.L=this.copies*this.coreL+(this.copies-1)*this.gap,this.segStride=this.coreL+this.gap,this.checkpoints=[],this.H=n.H||6.5,this.group=new _t,this.group.position.set(0,0,i),this.group.name=`room-${e}`,t.scene.add(this.group),this.bounds={minX:-Tn/2+.4,maxX:Tn/2-.4,minZ:i-this.L,maxZ:i},this.obstacles=[],this.colliders=[],this.lightAnchors=[],this.lampPoints=[],this.pickups=[],this.conveyors=[],this.ambientFx=[],this.spawn=new S(0,kt,i-1.3),this.spawnYaw=0,this.t=0}containsXZ(t,e=0){let n=this.bounds;return t.x>=n.minX-e&&t.x<=n.maxX+e&&t.z>=n.minZ-e&&t.z<=n.maxZ+e}containsZ(t){return t<=this.bounds.maxZ&&t>this.bounds.minZ-1}clampXZ(t,e){let n=this.bounds;t.x=Jt(t.x,n.minX+e,n.maxX-e),t.z=Jt(t.z,n.minZ+e+1.5,n.maxZ-e-1.5)}update(t){this.t+=t*this.game.diff.obstacleSpeed;for(let e of this.obstacles)e.update(this.t,t);for(let e of this.ambientFx)e(this.t,t)}reset(){this.t=0;for(let t of this.obstacles)t.reset();for(let t of this.obstacles)t.update(0,0);for(let t of this.pickups)t.reset()}setVisible(t){this.group.visible=t}startSounds(){for(let t of this.conveyors)t.startSound()}stopSounds(){for(let t of this.conveyors)t.stopSound()}},Oc=class{constructor(t,e){this.game=t,this.room=e,this.m=ne(),this.decor={cans:[],boxes:[]},this.rng=Se(e.index*101+3),this.group=e.group,this.zShift=0,this.coreMode=!1,this.firstCopy=!0,this.lastCopy=!0,this.shellOpts=null}beginSegment(t,e,n){let i=new _t;i.position.z=t,this.room.group.add(i),this.group=i,this.zShift=t,this.coreMode=!0,this.firstCopy=e,this.lastCopy=n}endSegments(){this.group=this.room.group,this.zShift=0,this.coreMode=!1}addCollider(t,e,n,i,s={}){let o=new xo(t,e,n,i,s);return this.game.physics.add(o,this.room.index),this.room.colliders.push(o),o}box(t,e,n,i,s,o,a,{collider:c=!0,walkable:l=!0,parent:h=null,surface:u,texScale:d=1,blocksCamera:f=!0}={}){let g=new X(Gt(i,s,o,d),a);return g.position.set(t,e,n),(h||this.group).add(g),c&&(g.userData.col=this.addCollider(g,i/2,s/2,o/2,{walkable:l,surface:u,blocksCamera:f})),g}platform(t,e,n,i,s,{thick:o=.5,red:a=!1,legs:c=!0}={}){let l=Gn(i,o,s,{red:a});if(l.position.set(t,e-o/2,n),this.group.add(l),l.userData.col=this.addCollider(l,i/2,o/2,s/2),c)for(let h of[-1,1])for(let u of[-1,1]){let d=new X(Zt(.08,.08,e+3,6),this.m.rustDark);d.position.set(t+h*(i/2-.2),(e-3)/2-o/2,n+u*(s/2-.2)),this.group.add(d)}return l}lamp(t,e,n,i="red"){let s=cu(i);return s.position.set(t,e,n),this.room.lampPoints.push({pos:new S(t,e+.6,n+this.zShift+this.room.z0),color:i==="red"?new yt(1,.12,.05):new yt(1,.55,.15)}),this.group.add(s),s}anchor(t,e,n,i,s,o=20){this.room.lightAnchors.push({pos:new S(t,e,n+this.zShift+this.room.z0),color:new yt(i),intensity:s,distance:o})}fluoro(t,e,n,i=2.4,s="teal",o=0){let a=s==="red"?this.m.lampRed:s==="white"?this.m.lampWhite:this.m.lampTeal,c=new _t;c.position.set(t,e,n),c.rotation.y=o;let l=new X(Gt(.35,.1,i),this.m.darkSteel);l.position.y=.05;let h=new X(Gt(.22,.05,i-.15),a);return h.position.y=-.02,c.add(l,h),this.group.add(c),c}sign(t,e,n,i,s,o,{rotY:a=0,...c}={}){let l=Dc(t,{w:Math.round(256*(s/o)),h:256,font:`700 ${Math.round(150)}px Oswald, "Arial Narrow", Arial, sans-serif`,...c});l.repeat.set(1,1);let h=new bn({map:l,roughness:.6,emissive:16777215,emissiveMap:l,emissiveIntensity:c.emissive??.25}),u=new X(new Ye(s,o,.06),[this.m.darkSteel,this.m.darkSteel,this.m.darkSteel,this.m.darkSteel,h,this.m.darkSteel]);return u.position.set(e,n,i),u.rotation.y=a,this.group.add(u),u}shelf(t,e,n,i=1,s=4){if(this.coreMode)return null;let o=this.m,a=.8,c=2.3,l=new _t;l.position.set(t,0,e),this.room.group.add(l);let h=new X(Gt(.06,c+3,n),o.rust);h.position.set(-i*a/2,(c-3)/2,0),l.add(h);for(let d of[-1,1]){let f=new X(Gt(a,c+3,.06),o.redPaint);f.position.set(0,(c-3)/2,d*n/2),l.add(f)}for(let d=0;d<s;d++){let f=-.25+d*(c+.25)/(s-1),g=new X(Gt(a,.05,n),o.rust);if(g.position.set(0,f,0),l.add(g),f<.05)continue;let _=-n/2+.2;for(;_<n/2-.2;){let m=this.rng();if(m<.45){let p=1+Math.floor(this.rng()*3);for(let x=0;x<p;x++)this.decor.cans.push([t+i*(.1+this.rng()*.15),f+.1+x*.17,e+_]);_+=.2}else if(m<.75){let p=.35+this.rng()*.25;this.decor.boxes.push([t+i*.05,f+.18,e+_+p/2,p]),_+=p+.05}else _+=.3+this.rng()*.4}}let u=new de;return u.position.set(0,(c-3)/2,0),l.add(u),this.addCollider(u,a/2,(c+3)/2,n/2,{walkable:!1}),l}finalizeDecor(){let t=this.m,e=new de;if(this.decor.cans.length){let n=new Bs(Zt(.08,.08,.16,10),t.can,this.decor.cans.length);this.decor.cans.forEach(([i,s,o],a)=>{e.position.set(i,s,o),e.rotation.set(0,this.rng()*6,this.rng()<.05?1.4:0),e.updateMatrix(),n.setMatrixAt(a,e.matrix)}),this.room.group.add(n)}if(this.decor.boxes.length){let n=new Bs(Gt(1,1,1),t.cardboard,this.decor.boxes.length);this.decor.boxes.forEach(([i,s,o,a],c)=>{e.position.set(i,s+.02,o),e.rotation.set(0,(this.rng()-.5)*.3,0),e.scale.set(.5,.36,a),e.updateMatrix(),n.setMatrixAt(c,e.matrix)}),this.room.group.add(n)}}pickup(t,e,n,i,s){let o=this.game.items.createPickup(t,e,new S(n,i,s+this.zShift+this.room.z0),this.room);this.room.pickups.push(o)}outlet(t,e,n,i){let s=this.m,o=new _t;o.position.set(t,e,n),this.group.add(o);let a=new X(new fn(.9,.18,8,20),s.rustDark);a.rotation.y=Math.PI/2,o.add(a);let c=new X(new Hn(.85,20),s.darkSteel);c.rotation.y=i>0?-Math.PI/2:Math.PI/2,o.add(c);let l=this.m.tex.beam.clone();l.needsUpdate=!0;let h=new nn({color:10479582,map:l,transparent:!0,opacity:.55,depthWrite:!1,side:De,blending:_n}),u=new X(new si(1.1,e),h);u.rotation.y=Math.PI/2,u.position.set(i*-.35,-e/2,0),o.add(u);let d=t-i*.6,f=n+this.zShift+this.room.z0,g=0;this.room.ambientFx.push((_,m)=>{l.offset.y=-_*1.6,g+=m,g>.3&&(g=0,this.game.water.addRipple(d+(Math.random()-.5)*.6,f+(Math.random()-.5)*.6,.3))})}shell(t={}){this.shellOpts||(this.shellOpts=t);let e=this.room,n=this.m,i=e.coreL;this.platform(0,kt,-1.75,6,3.5),this.platform(0,kt,-i+1.75,6,3.5);for(let s of[-1,1])this.group.add(Gs(s*3,-.1,s*3,-2.6,kt)),this.group.add(Gs(s*3,-i+2.6,s*3,-i+.1,kt)),this.firstCopy&&(this.box(s*3.02,kt+.55,-1.35,.08,1.1,2.5,n.redPaint,{walkable:!1}).visible=!1),this.lastCopy&&(this.box(s*3.02,kt+.55,-i+1.35,.08,1.1,2.5,n.redPaint,{walkable:!1}).visible=!1),this.lamp(s*2.75,kt,-3.25,"red"),this.lamp(s*2.75,kt,-i+3.25,"red");this.anchor(0,1.6,-3,16726562,6,9),this.anchor(0,1.6,-i+3,16726562,6,9),e.checkpoints.push(new S(0,kt,e.z0+this.zShift-1.3))}blockField(t,e){let n=this.m,i=this.rng,s=[n.crateBlue,n.crateGrey,n.cardboard,n.concrete],o=(d,f,g,_,m="",p=f+3.2)=>{let x=s[Math.floor(i()*s.length)],y=new X(Gt(_,p,_),[x,x,n.platformTop,x,x,x]);return y.position.set(d,f-p/2,g),this.group.add(y),this.addCollider(y,_/2,p/2,_/2,{surface:x===n.cardboard?"plastic":"metal",tag:m}),y},a=0,c=t,l=kt,h=3.5,u=0;for(;;){let d=1.2+i()*.6,f=.6+i()*.7,g=c-h/2-f-d/2-0;if(g-d/2<e+1.2)break;a=Jt(a+(i()-.5)*2.4,-3.5,3.5);let _=Jt(l+(i()-.5)*.7,.35,1.6),m=u===0?t-f-d/2:g;if(o(a,_,m,d,"route"),c=m,l=_,h=d,u++,i()<.55){let p=a>0?-1:1,x=Jt(a+p*(3.4+i()*1.4),-7,7);o(x,Jt(_-.2-i()*.4,.3,1.6),m,.9+i()*.5)}}o(Jt(a*.5,-2,2),Math.min(l,1.1),e+1.1+.6,1.4,"route");for(let d=0;d<6;d++){let f=e+(t-e)*i(),g=(i()<.5?-1:1)*(8+i()*1.2);o(g,.4+i()*2.2,f,1+i()*.8)}}hall(){let{mood:t="teal",final:e=!1,first:n=!1,wallMat:i=null,ceilingMat:s=null,nextName:o=""}=this.shellOpts||{},a=this.room,c=this.m,l=a.L,h=a.H,u=i||c.wall;this.box(0,-3.1,-l/2-.5,Tn+2,.2,l+1,c.floorTile,{collider:!1,texScale:2});for(let p of[-1,1])this.box(p*(Tn/2+.5),(h-3.2)/2,-l/2-.5,1,h+3.2,l+1,u,{walkable:!1,texScale:2});this.box(0,h+.15,-l/2-.5,Tn+2,.3,l+1,s||c.ceiling,{collider:!1,texScale:2}),n&&this.box(0,(h-3.2)/2,.5,Tn+2,h+3.2,1,u,{walkable:!1,texScale:2});let d=-l-.5,f=e?6:4,g=e?6:3.4,_=(Tn+2-f)/2;for(let p of[-1,1])this.box(p*(f/2+_/2),(h-3.2)/2,d,_,h+3.2,1,u,{walkable:!1,texScale:2});this.box(0,(kt+g+h)/2,d,f,h-kt-g,1,u,{walkable:!1,texScale:2}),this.box(0,(-3.2+kt-.5)/2,d,f,kt-.5+3.2,1,u,{walkable:!1,texScale:2}),this.platform(0,kt,d,f,1.02,{legs:!1});let m=t==="red"?14180426:7333592;for(let p=0;p<Math.floor(l/7);p++){let x=-3-p*7;this.fluoro(-4.5,h-.1,x,2.4,t==="red"?"red":"teal"),this.fluoro(4.5,h-.1,x-3.5,2.4,t==="red"?"red":p%3===1?"white":"teal")}for(let p=-8;p>-l+4;p-=12){let x=Math.round(-p/12)%2===0;this.anchor(x?-4.5:4.5,h-.6,p,x?m:t==="red"?7333592:m,t==="red"?24:34,24)}for(let p=-6;p>-l+6;p-=14)for(let x of[-1,1])this.shelf(x*10.1,p-5.5,11,-x,4);!e&&o&&this.sign(o.toUpperCase(),0,kt+g+.55,d+.53,4,.7,{fg:"#e8e1d2",emissive:.35})}};var Og=[{name:"Frozen Aisle",instruction:"Hop across the freezers and crates. Stay out of the water.",L:30,build(r,t){let e=r.m;r.shell({first:!0,nextName:"Cold Storage"}),[[-1.5,-5.5],[1.5,-8.3],[-1.2,-11.1],[1.6,-13.9],[-1.4,-16.7],[1.3,-19.5],[-1.1,-22.3],[1.4,-25]].forEach(([i,s],o)=>{let u=1.7000000000000002,d=.9-u/2;r.box(i,d,s+1.6/2-.12/2,2.4,u,.12,e.enamel),r.box(i,d,s-1.6/2+.12/2,2.4,u,.12,e.enamelPlain),r.box(i-2.4/2+.12/2,d,s,.12,u,1.6-2*.12,e.enamelPlain),r.box(i+2.4/2-.12/2,d,s,.12,u,1.6-2*.12,e.enamelPlain),r.box(i,.9+.05,s,2.4,.1,1.6,[e.steel,e.steel,e.frostGlass,e.steel,e.steel,e.steel],{surface:"plastic"})});for(let i of[-1,1])r.shelf(i*10.1,-8,9,-i),r.shelf(i*10.1,-21,9,-i);r.sign("FROZEN FOODS",-6,4.6,-12,4,.8,{rotY:.3,emissive:.4}),r.sign("SUPERMARKET",6.5,4.8,-6,4.2,.9,{rotY:-.35,fg:"#e9d9c9"})}},{name:"Cold Storage",instruction:"Ride the pallets. A shut door will knock you off.",L:31.5,build(r,t){let e=r.m;r.shell({nextName:"Express Lanes",wallMat:e.wallTeal}),r.platform(0,kt,-15.5,5,4);let n=(i,s,o,a)=>{for(let g of[-1,1])r.box(g*.7,.05,(i+s)/2,.12,.1,Math.abs(s-i)+2,e.steel,{collider:!1});let c=new _t;r.group.add(c);let l=new X(Gt(2,.3,2),[e.cardboard,e.cardboard,e.platformTop,e.cardboard,e.cardboard,e.cardboard]);l.position.y=.4,c.add(l),r.addCollider(l,1,.15,1,{dynamic:!0});let h=Wn(c,.85,.6,.85);new ci(r,{obj:c,from:new S(0,0,i),to:new S(0,0,s),phase:a,sound:"pallet",lamp:h,warnOn:["go","back"],segs:[{name:"dockA",d:2.2,a:0,b:0},{name:"go",d:2.5,a:0,b:1},{name:"dockB",d:.8,a:1,b:1},{name:"back",d:2.5,a:1,b:0}]});for(let g of[-1,1])r.box(g*1.75,1.6,o,.25,6.6,.3,e.yellowPaint,{walkable:!1});r.box(0,4.1,o,3.75,.3,.3,e.yellowPaint,{walkable:!1});let u=t?2:2.6,d=[{name:"open",d:9.9,a:0,b:0},{name:"warn",d:.8,a:0,b:0},{name:"closing",d:.5,a:0,b:1},{name:"closed",d:u,a:1,b:1},{name:"opening",d:.5,a:1,b:0},{name:"open2",d:16-9.9-.8-1-u,a:0,b:0}],f=Wn(r.group,0,4.35,o+.2);for(let g of[-1,1]){let _=new _t;r.group.add(_);let m=new X(Gt(1.15,3.05,.15),[e.steel,e.steel,e.steel,e.steel,e.frostGlass,e.frostGlass]);m.position.y=.85+3.05/2,_.add(m);let p=new X(Gt(1.15,.25,.17),e.hazard);p.position.y=1,_.add(p),r.addCollider(m,.575,1.525,.075,{dynamic:!0,walkable:!1}),new ci(r,{obj:_,from:new S(g*2.55,0,o),to:new S(g*.575,0,o),phase:a,segs:d,sound:g>0?"gate":null,lamp:g>0?f:null,warnOn:["closing","closed"]})}};n(-4.6,-12.4,-8.5,0),n(-18.6,-26.4,-22.5,3),r.pickup("flare",1,1.8,kt,-16.6);for(let i of[-1,1])r.shelf(i*10.1,-10,12,-i,3),r.shelf(i*10.1,-24,10,-i,3);r.sign("COLD STORAGE",0,5.2,-13.5,4.6,.9,{fg:"#cfeff0",border:"#2a6a6a",bg:"#0a1414",emissive:.5}),r.fluoro(0,6.3,-15.5,3,"white",Math.PI/2)}},{name:"Express Lanes",instruction:"Belts pull you along. Read their direction before you jump.",L:31,build(r,t){let e=r.m;r.shell({nextName:"Returns Bay",mood:"red"});let n=[[-2.5,-7.3,7.4,2],[0,-11.5,7,-3],[2.6,-20,6,2.4],[-.2,-24.25,5.5,-3.2]];for(let[s,o,a,c]of n){r.room.conveyors.push(new Ys(r,{x:s,z:o,len:a,w:1.1,top:.95,speed:c}));let l=r.box(s-.85,1.6,o+a/2-.4,.08,3.2,.08,e.steel,{collider:!1});l.visible=!0,r.lamp(s-.85,3.1,o+a/2-.4,c>0?"red":"amber")}r.platform(2.6,.95,-15.6,1.6,2.8);let i=r.box(2.6,1.15,-14.6,.5,.35,.4,e.counterDark,{walkable:!0});i.rotation.y=0,r.pickup("pebble",3,2.6,.95,-16.3),t&&r.platform(-2.4,kt,-18,1.6,1.6);for(let s of[-1,1])r.shelf(s*10.1,-15,20,-s,4);r.sign("EXPRESS 10 ITEMS OR LESS",0,4.9,-9,6,.8,{emissive:.3}),[1,2,3,4].forEach((s,o)=>r.sign(String(s),n[o][0]-.85,3.55,n[o][1]+n[o][2]/2-.4,.5,.5,{emissive:.6,border:"#c8951c"}))}},{name:"Returns Bay",instruction:"Trays sink under your weight. Keep moving.",L:28,build(r,t){let e=r.m;r.shell({nextName:"Display Carousels",wallMat:e.wallTeal});let n=[[0,-5.2],[2.1,-7.7],[-.2,-10.2],[-2.5,-12.6],[-.3,-15],[2,-17.4],[.1,-19.9],[-1.9,-22.3]];for(let[i,s]of n)new Do(r,{x:i,z:s,w:1.8,d:1.8,top:.35});t&&r.platform(2.6,kt,-12.6,1.6,1.6),r.box(-7.5,.4,-3.5,5,1.6,1.2,e.counter,{walkable:!1});for(let i=0;i<6;i++)r.box(7.5+i%2*.9,-.2+Math.floor(i/2)*.55,-10-i%3*1.2,.8,.5,1.1,e.crateBlue,{collider:!1});for(let i of[-1,1])r.shelf(i*10.1,-16,14,-i,3);r.sign("RETURNS",0,4.6,-11,3.2,.9,{emissive:.4})}},{name:"Display Carousels",instruction:"Ride the turntables until the arm lines up.",L:30.5,build(r,t){let e=r.m;r.shell({nextName:"Stock Swings",mood:"red"});let n=Dc("SALE",{w:512,h:192,bg:"#7c1712",fg:"#f3e9d2",border:"#f3e9d2"}),i=new bn({map:n,emissive:16777215,emissiveMap:n,emissiveIntensity:.3});new Zs(r,{x:0,z:-9,top:.8,armLen:8,armW:1.3,hubR:1.5,speedDeg:t?17:22,phaseDeg:0,signMat:i}),r.platform(0,kt,-15.5,3,2),new Zs(r,{x:0,z:-21.5,top:.8,armLen:8,armW:1.3,hubR:1.5,speedDeg:t?-15:-20,phaseDeg:90,signMat:i}),r.pickup("can",1,1,kt,-15.5);for(let s of[-1,1])r.shelf(s*10.1,-15,18,-s,4)}},{name:"Stock Swings",instruction:"Jump on as a tray swings close. Jump off at the far end.",L:34.5,H:10,build(r,t){let e=r.m;r.shell({nextName:"Retracting Racks",wallMat:e.wallTeal});let n=t?5:4.2;new li(r,{x:0,z:-7.5,pivotY:8.6,R:8,ampDeg:19,period:n,phase:0,w:2.2,d:1.8,axis:"z"}),r.platform(0,kt,-12.9,3,2),new li(r,{x:0,z:-17.5,pivotY:8.6,R:8,ampDeg:19,period:n,phase:Math.PI/2,w:2.2,d:1.8,axis:"z"}),r.platform(0,kt,-22.9,3,2),new li(r,{x:0,z:-27.5,pivotY:8.6,R:8,ampDeg:19,period:n,phase:Math.PI,w:2.2,d:1.8,axis:"z"}),r.pickup("pebble",3,1,kt,-22.9);for(let i of[-1,1])r.shelf(i*10.1,-17,24,-i,4);for(let[i,s]of[[-6,-10],[6,-20],[-5,-27]]){r.box(i,7.5,s,.05,5,.05,e.steel,{collider:!1});let o=new X(new fn(.25,.06,6,12,Math.PI*1.4),e.rust);o.position.set(i,4.8,s),r.group.add(o)}}},{name:"Retracting Racks",instruction:"Shelves rattle, then pull back into the rack. Move on before they go.",L:29,build(r,t){let e=r.m;r.shell({nextName:"Stocktake Grid",mood:"red"}),r.box(-1,.75,-14.25,3.2,7.5,20.5,e.rust,{walkable:!1}),r.room.spawn.x=1.5;for(let o=0;o<3;o++)r.box(.62,1.7+o*.9,-14.25,.05,.08,20.5,e.yellowPaint,{collider:!1});for(let o=-4.2;o>-24.5;o-=3.4)r.box(.62,1.2,o,.1,4.4,.1,e.redPaint,{collider:!1});for(let o=-5;o>-24;o-=1.1)for(let a=0;a<2;a++)r.rng()<.7&&r.box(-.6+r.rng()*.6,2.05+a*.9,o,1.1,.5,.8,e.cardboard,{collider:!1});let n=t?4:3,i=t?1.5:1.1;[-5.7,-9.1,-12.5,-15.9,-19.3,-22.7].forEach((o,a)=>{let c=new _t;r.group.add(c);let l=Gn(1.8,.18,2.4);l.position.y=.7-.09,c.add(l),r.addCollider(l,.9,.09,1.2,{dynamic:!0});let h=new X(Gt(1.6,.25,.1),e.rust);h.position.set(0,.42,0),c.add(h);let u=Wn(c,.75,.75,1.05);new ci(r,{obj:c,from:new S(1.5,0,o),to:new S(-.4,0,o),phase:-a*.85,sound:"shelf",jitter:"rattle",rattleDur:i,lamp:u,segs:[{name:"extended",d:n,a:0,b:0},{name:"rattle",d:i,a:0,b:0},{name:"retract",d:.45,a:0,b:1},{name:"gone",d:1.6,a:1,b:1},{name:"extend",d:.45,a:1,b:0}]})});for(let o of[-1,1])r.shelf(o*10.1,-15,20,-o,4);r.sign("STOCKROOM",-1,4.9,-3.95,3,.7,{emissive:.3})}},{name:"Stocktake Grid",instruction:"Stand on the plate. Memorise the lit tiles, then cross on them.",L:23.6,build(r,t){let e=r.m;r.shell({nextName:"Weigh Stations",wallMat:e.wallTeal}),new No(r,{cols:4,rows:8,x0:-3,z0:-4.8,step:2,tile:1.4,top:kt,plate:{x:0,y:kt,z:-2.7,w:1.4,d:.9}});for(let n of[-1,1])r.shelf(n*10.1,-12,16,-n,3);r.sign("STOCKTAKE IN PROGRESS",0,4.8,-11,5.4,.8,{emissive:.35})}},{name:"Weigh Stations",instruction:"Scales tip under weight. Cross before they tip you off.",L:27.5,build(r,t){let e=r.m;r.shell({nextName:"Jammed Checkouts",mood:"red"});let n=[[0,-5.4,"x",-1],[2.4,-8.2,"z",-1],[.2,-11,"x",-1],[-2.4,-13.6,"z",1],[-.2,-16.4,"x",-1],[2.2,-19.2,"z",-1],[0,-22,"x",-1]];for(let[i,s,o,a]of n)new Uo(r,{x:i,z:s,w:2,d:2,top:kt,axis:o,sign:a,rateDeg:14,maxDeg:46});r.pickup("can",1,0,kt,-25.2);for(let i of[-1,1])r.shelf(i*10.1,-14,18,-i,4);r.sign("PRODUCE  -  WEIGH HERE",0,4.8,-12,5.5,.8,{emissive:.35})}},{name:"Jammed Checkouts",instruction:"Belts and sliding barriers. Time both.",L:32,build(r,t){let e=r.m;r.shell({nextName:"Lift Transfer",wallMat:e.wallTeal});let n=t?3.2:2.4,i=[{x:0,z:-8,len:8.8,speed:2,bars:[[-8.5,0]]},{x:2.6,z:-16,len:8,speed:-2.6,bars:[[-16,1.6]]},{x:0,z:-23.75,len:7.5,speed:2.2,bars:[[-22,.8],[-25.5,3]]}];for(let s of i){r.room.conveyors.push(new Ys(r,{x:s.x,z:s.z,len:s.len,w:1.2,top:.95,speed:s.speed}));for(let[o,a]of s.bars){r.box(s.x-1.75,1.3,o,1.2,2.6,.6,e.counterDark,{walkable:!1});let c=new _t;r.group.add(c);let l=new X(Gt(1.5,1.45,.25),[e.hazard,e.hazard,e.hazard,e.hazard,e.redPaint,e.redPaint]);l.position.y=1+1.45/2,c.add(l),r.addCollider(l,.75,.725,.125,{dynamic:!0,walkable:!1});let h=Wn(r.group,s.x-1.75,2.7,o);new ci(r,{obj:c,from:new S(s.x-1.75,0,o),to:new S(s.x+.25,0,o),phase:a,sound:"barrier",lamp:h,warnOn:["sweep","blocked"],segs:[{name:"parked",d:n,a:0,b:0},{name:"warn",d:.5,a:0,b:0},{name:"sweep",d:.3,a:0,b:1,ease:"out"},{name:"blocked",d:1,a:1,b:1},{name:"back",d:.6,a:1,b:0}]})}}r.platform(0,.95,-19.4,1.4,.8),r.pickup("pebble",3,-1.8,kt,-30.5);for(let s of[-1,1])r.shelf(s*10.1,-16,22,-s,4);r.sign("CHECKOUT CLOSED",-5.5,4.6,-14,3.8,.7,{rotY:.35,emissive:.35})}},{name:"Lift Transfer",instruction:"Ride the lift up and catch the swinging tray.",L:33.1,H:13,build(r,t){let e=r.m;r.shell({nextName:"Final Dispatch",mood:"red"});let n=(i,s,o,a,c=2.2)=>{let l=new _t;r.group.add(l);let h=Gn(2.2,.3,c);h.position.y=-.15,l.add(h),r.addCollider(h,1.1,.15,c/2,{dynamic:!0});let u=new X(Gt(.7,1,.7),e.yellowPaint);r.group.add(u);let d=Wn(l,.95,.08,.95),f=a?[{name:"top",d:3.6,a:0,b:0},{name:"down",d:1.6,a:0,b:1},{name:"bottom",d:2.4,a:1,b:1},{name:"up",d:1.6,a:1,b:0}]:[{name:"bottom",d:2.4,a:0,b:0},{name:"up",d:1.6,a:0,b:1},{name:"top",d:3.6,a:1,b:1},{name:"down",d:1.6,a:1,b:0}],g=new S(0,a?s:o,i),_=new S(0,a?o:s,i),m=new ci(r,{obj:l,from:g,to:_,segs:f,sound:"lift",lamp:d,warnOn:["up","down"]});return r.room.ambientFx.push(()=>{let p=l.position.y-.3;u.scale.y=p+3,u.position.set(0,(p-3)/2,i)}),m};n(-5.5,t?4.3:4.1,kt,!1),new li(r,{x:0,z:-11.5,pivotY:12.2,R:8.2,ampDeg:23,period:4.6,phase:0,w:2.4,d:2.2,axis:"z"}),r.platform(0,4,-17,3,2),r.group.add(Gs(-1.5,-16.1,-1.5,-17.9,4)),r.group.add(Gs(1.5,-16.1,1.5,-17.9,4)),r.pickup("flare",1,.8,4,-17),new li(r,{x:0,z:-22.4,pivotY:12.2,R:8.2,ampDeg:21.5,period:4.6,phase:Math.PI,w:2.4,d:2.4,axis:"z"}),n(-28.15,4.1,kt,!0,2.8);for(let i of[-1,1])r.shelf(i*10.1,-16,26,-i,4);r.sign("GOODS LIFT",3.6,6,-5.5,3,.7,{rotY:-.5,emissive:.4})}},{name:"Final Dispatch",instruction:"Loading ramps flip up. Cross only while they lie flat.",L:34.5,H:14,final:!0,build(r,t){let e=r.m;r.shell({final:!0,wallMat:e.wallTeal});let s=[{name:"flat",d:t?3.4:2.4,a:0,b:0},{name:"warn",d:t?.9:.6,a:0,b:3},{name:"up",d:.22,a:3,b:58,ease:"out"},{name:"hold",d:.9,a:58,b:58},{name:"down",d:1,a:58,b:0}];[[-4,-7.2],[-9.8,-13],[-15.6,-18.8],[-21.4,-24.6],[-27.2,-30.4]].forEach(([c,l],h)=>{let u=h%2===0;new Io(r,{x:0,y:kt,z:u?l:c,w:2.6,len:3.2,thick:.3,dir:u?1:-1,kind:"ramp",segs:s,phase:h*1.3,decorate:d=>{let f=new X(Gt(1.2,.02,1.2),e.yellowPaint);f.position.y=.16,f.rotation.y=Math.PI/4,d.add(f)}}),r.box(0,kt-.15,u?l:c,2.7,.2,.2,e.steel,{collider:!1})});for(let c of[-8.5,-14.3,-20.1,-25.9])r.platform(0,kt,c,2.6,1.4);if(r.lastCopy){r.sign("EXIT",0,8,-34.47,5,1.4,{icon:"arrowUp",fg:"#c9fff6",bg:"#062624",border:"#7ff5e6",glow:"#7ff5e6",emissive:1.2});let c=new nn({color:11466734}),l=new X(new si(6,6),c);l.position.set(0,kt+3,-36.4),r.group.add(l),r.platform(0,kt,-35.6,6,1.6,{legs:!1});for(let h of[-1,1])r.box(h*3.2,kt+3,-35,.4,6,.4,e.yellowPaint,{walkable:!1});r.anchor(0,3.5,-33.5,10483948,45,20)}for(let c of[-1,1])r.outlet(c*10.6,3.2,-22,c),r.outlet(c*10.6,3.6,-9,c);let a=new nn({map:e.tex.beam,color:7333592,transparent:!0,opacity:.12,depthWrite:!1,blending:_n,side:De});for(let[c,l]of[[-3,-12],[2,-18],[-1,-25]]){let h=new X(new Sn(.6,2.4,13,12,1,!0),a);h.position.set(c,7,l),h.rotation.z=.1,r.group.add(h)}r.fluoro(0,13.8,-18,6,"white",Math.PI/2),r.box(7,10.5,-6,.06,7,.06,e.steel,{collider:!1}),r.box(7,6.8,-6,.5,.5,.4,e.rust,{collider:!1})}}];function du(r){let t=[],e=0,n=r.diff.extraPlatforms;return Og.forEach((i,s)=>{let o=new Fc(r,s,i,e),a=new Oc(r,o);for(let c=0;c<o.copies;c++){let l=-c*o.segStride;a.beginSegment(l,c===0,c===o.copies-1),i.build(a,n),c<o.copies-1&&a.blockField(-o.coreL,-o.segStride)}a.endSegments(),a.hall(),a.finalizeDecor(),o.reset(),t.push(o),e-=o.L+1}),{rooms:t,totalLength:-e}}var qt=r=>document.querySelector(r),$s=r=>[...document.querySelectorAll(r)],Bg={pebble:'<svg viewBox="0 0 48 48"><path d="M10 30c0-6 6-10 12-10s9 3 9 8-5 9-11 9-10-2-10-7z"/><path d="M28 22c1-4 5-6 8-5s5 4 4 7-4 5-7 4"/><path d="M33 33c2-1 5 0 5 2s-2 4-4 4-3-1-3-3"/></svg>',flashlight:'<svg viewBox="0 0 48 48"><path d="M8 30l14-14 10 10-14 14z"/><path d="M22 16l4-8 14 14-8 4"/><path d="M38 8l4-4M42 14l4-1M34 4l1-4"/><path d="M13 31l4 4"/></svg>',flare:'<svg viewBox="0 0 48 48"><path d="M14 38L32 14"/><path d="M11 41l6-6 3 3-6 6z"/><path d="M32 14l4-4"/><path d="M38 4c2 3 4 4 2 7s-5 2-6 0 1-4 4-7z"/></svg>',can:'<svg viewBox="0 0 48 48"><ellipse cx="24" cy="12" rx="11" ry="4"/><path d="M13 12v24c0 2 5 4 11 4s11-2 11-4V12"/><path d="M13 20c0 2 5 4 11 4s11-2 11-4"/><path d="M13 30c0 2 5 4 11 4s11-2 11-4"/></svg>'},Fo=class{constructor(t){this.game=t,this.toastTimer=null,this.bannerTimer=null,this._bind(),this._buildInventory()}_bind(){let t=this.game,e=(c,l)=>qt(c).addEventListener("click",h=>{h.preventDefault(),t.audio.init(),t.audio.ui_click(),l(h)});e("#btn-play",()=>this.show("party")),e("#btn-settings",()=>this.openSettings("menu")),e("#btn-controls",()=>this.show("controls")),e("#controls-back",()=>this.show("menu")),e("#party-back",()=>this.show("menu")),e("#party-start",()=>t.startRun(this.selectedDifficulty())),e("#pause-resume",()=>t.resume()),e("#pause-retry",()=>t.retryRoom()),e("#pause-restart",()=>t.restartRun()),e("#pause-settings",()=>this.openSettings("pause")),e("#pause-lobby",()=>t.toLobby()),e("#fail-retry",()=>t.retryRoom()),e("#fail-restart",()=>t.restartRun()),e("#fail-lobby",()=>t.toLobby()),e("#res-replay",()=>t.restartRun()),e("#res-lobby",()=>t.toLobby()),e("#settings-back",()=>this.closeSettings()),e("#hud-gear",()=>t.pause()),e("#t-pause",()=>t.pause()),$s(".opt-group").forEach(c=>{c.addEventListener("click",l=>{let h=l.target.closest(".opt");!h||h.disabled||(t.audio.init(),t.audio.ui_select(),c.querySelectorAll(".opt").forEach(u=>u.classList.toggle("sel",u===h)))})});let n=t.settings,i=(c,l,h)=>{let u=qt(c),d=u.parentElement.querySelector("output");u.value=n[l],d.textContent=h(n[l]),u.addEventListener("input",()=>{t.applySetting(l,parseFloat(u.value)),d.textContent=h(parseFloat(u.value))})},s=c=>`${Math.round(c*100)}%`;i("#set-sens","sensitivity",c=>c.toFixed(2)),i("#set-fov","fov",c=>`${Math.round(c)}\xB0`),i("#set-master","master",s),i("#set-sfx","sfx",s),i("#set-amb","ambience",s),i("#set-music","music",s);let o=qt("#set-invert");o.checked=n.invertY,o.addEventListener("change",()=>t.applySetting("invertY",o.checked));let a=(c,l)=>{let h=qt(c);h.querySelectorAll(".opt").forEach(u=>u.classList.toggle("sel",u.dataset.v===n[l])),h.addEventListener("click",u=>{let d=u.target.closest(".opt");d&&t.applySetting(l,d.dataset.v)})};a("#set-quality","quality"),a("#set-camera","cameraMode")}selectedDifficulty(){let t=qt("#opt-diff .opt.sel");return t?t.dataset.v:"normal"}show(t){$s(".screen").forEach(e=>e.classList.toggle("on",e.id===t)),document.body.dataset.screen=t,t==="party"&&this._refreshBest()}showHUD(t){qt("#hud").classList.toggle("on",t),document.body.classList.toggle("playing",t)}openSettings(t){this.settingsFrom=t,this.show("settings")}closeSettings(){this.show(this.settingsFrom==="pause"?"pause":"menu")}syncCameraSetting(t){$s("#set-camera .opt").forEach(e=>e.classList.toggle("sel",e.dataset.v===t))}_refreshBest(){let t=this.game.save.best||{},e=qt("#party-best"),n=["easy","normal"].filter(i=>t[i]).map(i=>`${i==="easy"?"Easy":"Normal"} best: ${Vs(t[i])}`);e.textContent=n.length?n.join("   \xB7   "):"No escapes recorded yet.",qt("#party-coins").textContent=this.game.save.coins||0}_buildInventory(){let t=qt("#inventory");t.innerHTML="",rn.forEach((e,n)=>{let i=document.createElement("button");i.className="slot",i.dataset.i=n,i.innerHTML=`<span class="ico">${Bg[e.id]}</span><span class="cnt"></span><span class="key">${e.key}</span>`,i.title=e.label,i.addEventListener("click",s=>{s.preventDefault(),this.game.items.select(n)}),i.addEventListener("touchstart",s=>{s.preventDefault(),this.game.items.selected===n?this.game.items.use():this.game.items.select(n)},{passive:!1}),t.appendChild(i)})}updateInventory(){let t=this.game.items;$s("#inventory .slot").forEach((n,i)=>{let s=rn[i].id;n.classList.toggle("sel",i===t.selected);let o=n.querySelector(".cnt");s==="flashlight"?(o.textContent=t.flashlightOn?"ON":"",n.classList.toggle("empty",!1)):(o.textContent=t.counts[s],n.classList.toggle("empty",t.counts[s]<=0))});let e=rn[t.selected];qt("#t-use").textContent=e.id==="flashlight"?"Light":"Throw"}setRoom(t,e,n,i,s=!0){if(qt("#room-title").textContent=`Room ${t+1}: ${n}`,qt("#room-instr").textContent=i,qt("#room-count").textContent=`${t+1} / ${e}`,s){let o=qt("#room-banner");o.querySelector(".n").textContent=`Room ${t+1} of ${e}`,o.querySelector(".t").textContent=n,o.classList.remove("on"),o.offsetWidth,o.classList.add("on"),clearTimeout(this.bannerTimer),this.bannerTimer=setTimeout(()=>o.classList.remove("on"),2600)}}setTimer(t){qt("#run-timer").textContent=Vs(t)}setStamina(t,e){let n=$s("#stamina i"),i=n.length;n.forEach((s,o)=>s.classList.toggle("on",t*i>o+.05)),qt("#stamina").classList.toggle("active",e)}setInteract(t){let e=qt("#interact");t?(e.querySelector(".lbl").textContent=t,e.classList.add("on")):e.classList.remove("on"),qt("#t-interact").classList.toggle("on",!!t)}setAlert(t){let e=qt("#hud-eye");e.style.setProperty("--alert",t.toFixed(2)),e.classList.toggle("hunting",t>.55),qt("#vignette").style.opacity=(t*.55).toFixed(2)}noisePulse(t,e){let n=qt("#noise-ring");n.classList.remove("pulse","heard"),n.offsetWidth,n.style.setProperty("--s",Math.min(1.4,.4+t).toFixed(2)),n.classList.add("pulse"),e&&n.classList.add("heard")}toast(t){let e=qt("#toast");e.textContent=t,e.classList.add("on"),clearTimeout(this.toastTimer),this.toastTimer=setTimeout(()=>e.classList.remove("on"),1800)}flashDamage(){let t=qt("#damage");t.classList.remove("on"),t.offsetWidth,t.classList.add("on")}showFail(t){qt("#fail-room").textContent=`Room ${t.room+1}: ${t.name}`,qt("#fail-reason").textContent=t.reason,qt("#fail-splashes").textContent=t.splashes,this.show("fail")}showResults(t){qt("#res-diff").textContent=t.difficulty,qt("#res-time").textContent=Vs(t.time),qt("#res-rooms").textContent=`${t.rooms} / ${t.total}`,qt("#res-splashes").textContent=t.splashes,qt("#res-earned").textContent=`+${t.earned}`,qt("#res-total").textContent=t.totalCoins,qt("#res-best").textContent=t.best?Vs(t.best):"\u2014",qt("#res-newbest").classList.toggle("on",!!t.newBest),this.show("results")}};function zg(){let t=document.createElement("canvas");t.width=t.height=128;let e=t.getContext("2d");for(let i=0;i<6;i++){let s=64+(Math.random()-.5)*128*.35,o=128/2+(Math.random()-.5)*128*.2,a=128*(.25+Math.random()*.2),c=e.createRadialGradient(s,o,0,s,o,a);c.addColorStop(0,"rgba(255,255,255,0.35)"),c.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=c,e.fillRect(0,0,128,128)}let n=new os(t);return n.colorSpace=ue,n}var Oo=class{constructor(t,e=70){this.scene=t,this.max=e,this.count=45,this.tex=zg(),this.puffs=[];for(let n=0;n<e;n++){let i=new vn({map:this.tex,color:10273983,transparent:!0,opacity:0,depthWrite:!1,fog:!0}),s=new Mn(i);s.renderOrder=4,s.visible=!1,t.add(s),this.puffs.push({s,vx:0,vz:0,base:0,life:0,ttl:1})}this.center=new S}setCount(t){this.count=Math.min(t,this.max),this.puffs.forEach((e,n)=>{n>=this.count&&(e.s.visible=!1)})}_spawn(t,e,n){let i=Math.random()*Math.PI*2,s=n?4+Math.random()*40:30+Math.random()*14;t.s.position.set(Math.max(-10,Math.min(10,e.x+Math.cos(i)*s*.35)),.25+Math.random()*1.6,e.z+Math.sin(i)*s);let o=6+Math.random()*9;t.s.scale.set(o,o*.45,1),t.vx=(Math.random()-.5)*.25,t.vz=(Math.random()-.5)*.35,t.base=.05+Math.random()*.08,t.ttl=14+Math.random()*16,t.life=n?Math.random()*t.ttl:0,t.s.material.rotation=Math.random()*Math.PI,t.s.visible=!0}update(t,e){let n=this.center.lengthSq()===0||e.distanceTo(this.center)>60;this.center.copy(e);for(let i=0;i<this.count;i++){let s=this.puffs[i];(!s.s.visible||n)&&this._spawn(s,e,!0),s.life+=t,s.s.position.x+=s.vx*t,s.s.position.z+=s.vz*t;let o=s.life/s.ttl,a=Math.min(1,o*4)*Math.min(1,(1-o)*4);s.s.material.opacity=s.base*Math.max(0,a),(s.life>s.ttl||Math.abs(s.s.position.z-e.z)>48)&&this._spawn(s,e,!1)}}};var kg=6,Hg=new S,Bo=class{constructor(t){this.canvas=t,this.settings={...qh,...ms("lc.settings")||{}},this.save=ms("lc.save")||{coins:0,best:{}},this.state="menu",this.diffKey="normal",this.diff=jt.difficulty.normal,this.simTime=0,this.acc=0,this.runTime=0,this.rooms=[],this.checkpoint=0,this.playerRoom=0,this.stats={splashes:0,earned:0},this.renderer=new Os({canvas:t,antialias:this.settings.quality!=="low",powerPreference:"high-performance"}),this.renderer.outputColorSpace=ue,this.renderer.toneMapping=Mc,this.renderer.toneMappingExposure=1.2,this.scene=new Jr,this.scene.background=new yt(793115),this.scene.fog=new $r(991779,.03),this.camera=new Re(this.settings.fov,16/9,.05,140),this.scene.add(this.camera),this.scene.add(new lo(4023904,2755592,.9)),this.lights=[];for(let e=0;e<kg;e++){let n=new us(16777215,0,20,1.6);n.userData={base:0,flicker:Math.random()},this.scene.add(n),this.lights.push(n)}this.physics=new yo,this.audio=new bo,this.input=new wo(t,document.getElementById("touch")),this.input.onPauseRequest=()=>{this.state==="playing"&&this.pause()},this.cameraRig=new Co(this,this.camera),this.cameraRig.setMode(this.settings.cameraMode),this.items=new Lo(this),this.ui=new Fo(this),this.player=new Ao(this),this.viewModel=new Ro(this.camera),this.monster=new Po(this),this.monsterLight=new hs(16760960,0,30,.55,.6,1.3),this.monster.lamp.add(this.monsterLight),this.monsterLight.position.set(0,0,.3),this.monsterLight.target.position.set(0,-2.5,8),this.monster.lamp.add(this.monsterLight.target),this.mist=new Oo(this.scene),this.buildWorld("normal"),this.applyAllSettings(),window.addEventListener("resize",()=>this.resize()),this.resize(),this.enterMenu(),this.last=performance.now(),this.fpsAcc=0,this.fpsFrames=0,this.fps=60,requestAnimationFrame(e=>this.loop(e))}buildWorld(t){for(let i of this.rooms){i.stopSounds(),this.scene.remove(i.group);for(let s of i.pickups)this.scene.remove(s.group)}this.physics.all=[],this.physics.active=[],this.diffKey=t,this.diff=jt.difficulty[t];let{rooms:e,totalLength:n}=du(this);this.rooms=e,this.water||(this.water=new So(this.scene,{minX:-Tn/2-.5,maxX:Tn/2+.5,minZ:-n-8,maxZ:1}))}setActiveRoom(t){let e=new Set([t-1,t,t+1].filter(n=>n>=0&&n<this.rooms.length));this.physics.setActiveRooms(e),this.activeRooms=[...e].sort((n,i)=>n-i).map(n=>this.rooms[n]),this.rooms.forEach((n,i)=>{let s=e.has(i);n.setVisible(s);for(let o of n.pickups)o.group.visible=s&&!o.collected});for(let n of this.rooms)e.has(n.index)||n.stopSounds();this.rooms[t].startSounds(),this.assignLights(t)}assignLights(t,e=null){let n=e||this.rooms[t].spawn;this._lightCenter=n.clone();let i=[];for(let a of[t-1,t,t+1])this.rooms[a]&&i.push(...this.rooms[a].lightAnchors);let s=i.sort((a,c)=>a.pos.distanceToSquared(n)-c.pos.distanceToSquared(n)).slice(0,this.lights.length),o=[];for(let a of[t-1,t,t+1])this.rooms[a]&&o.push(...this.rooms[a].lampPoints);o.sort((a,c)=>a.pos.distanceToSquared(n)-c.pos.distanceToSquared(n)),this.water.setLamps(o.slice(0,12));for(let a=0;a<this.lights.length;a++){let c=this.lights[a],l=s[a];l?(c.position.copy(l.pos),c.color.copy(l.color),c.distance=l.distance,c.userData.base=l.intensity,c.visible=!0):(c.userData.base=0,c.intensity=0)}}enterMenu(){this.state="menu",this.ui.show("menu"),this.ui.showHUD(!1),this.input.enabled=!1,this.input.exitLock();for(let t of this.rooms)t.reset();this.setActiveRoom(0),this.monster.reset(this.rooms[0]),this.player.reset(new S(0,-20,5),0),this.player.state="frozen",this.player.model.root.visible=!1,this.menuT=0,this.cameraRig.override={pos:new S(0,2.4,-1.5),look:new S(0,.6,-18)},this.camera.position.copy(this.cameraRig.override.pos)}startRun(t){if(this.audio.init(),t!==this.diffKey)this.buildWorld(t);else for(let n of this.rooms)n.reset();this.items.resetInventory(),this.stats={splashes:0,earned:0,roomSplashes:0},this.runTime=0,this.checkpoint=0,this.subCheckpoint=0,this.playerRoom=0,this.cameraRig.override=null;let e=this.rooms[0];this.player.reset(e.spawn,e.spawnYaw),this.player.touchedWaterThisRoom=!1,this.monster.reset(e),!this.monster.rumble&&this.audio.ctx&&(this.monster.rumble=this.audio.loop("rumble",this.monster.pos,.5)),this.setActiveRoom(0),this.roomSnapshot=this.items.snapshot(),this.ui.show("none"),this.ui.showHUD(!0),this.ui.updateInventory(),this.ui.setRoom(0,this.rooms.length,e.name,e.instruction,!0),this.audio.ui_room(),this.state="playing",this.input.enabled=!0,this.input.requestLock(),this.acc=0}restartRun(){this.startRun(this.diffKey)}retryRoom(){let t=this.rooms[this.checkpoint];t.reset(),this.rooms[this.checkpoint-1]&&this.rooms[this.checkpoint-1].reset(),this.items.restore(this.roomSnapshot),this.cameraRig.override=null;let e=t.checkpoints[this.subCheckpoint||0]||t.spawn;this.player.reset(e,t.spawnYaw),this.player.touchedWaterThisRoom=!1,this.monster.reset(t),this.playerRoom=this.checkpoint,this.setActiveRoom(this.checkpoint),this.assignLights(this.checkpoint,e),this.ui.show("none"),this.ui.showHUD(!0),this.ui.updateInventory(),this.ui.setRoom(this.checkpoint,this.rooms.length,t.name,t.instruction,!0),this.state="playing",this.input.enabled=!0,this.input.requestLock(),this.acc=0}pause(){this.state==="playing"&&(this.state="paused",this.input.enabled=!1,this.input.exitLock(),this.ui.show("pause"))}resume(){this.state==="paused"&&(this.state="playing",this.ui.show("none"),this.input.enabled=!0,this.input.requestLock(),this.last=performance.now())}toLobby(){this.audio.stopAllLoops(t=>t.kind==="sizzle"),this.items.clearWorld(),this.enterMenu()}noise(t){let e=jt.noise,n={position:t.position.clone(),category:t.category,intensity:(e[t.category]??.3)*(t.scale??1),priority:e.priority[t.category]??1,source:t.source||"world",inWater:!!t.inWater,time:this.simTime},i=this.audio,s=n.position;switch(n.category){case"playerSplash":i.splash(s,t.scale??1.1);break;case"swim":i.waterMove(s,.5);break;case"tread":i.waterMove(s,.15);break;case"wetStep":i.footstep(s,"wet",1);break;case"sprintStep":i.footstep(s,t.surface||"metal",1.2);break;case"hardLanding":i.land(s,Jt(t.scale??1,.4,1),"metal");break;case"pebble":i.splash(s,.2);break;case"can":i.splash(s,.7);break;case"canClatter":i.clatter(s,.7);break;case"flareSplash":i.splash(s,.35);break;default:break}let o=this.monster.hear(n);return n.source==="player"&&this.state==="playing"&&this.ui.noisePulse(n.intensity,o),o}onPlayerSplash(){this.stats.splashes++,this.state==="playing"&&(this.ui.toast("Splash! It heard that."),this.ui.flashDamage())}onCaptured(t){this.state==="playing"&&(this.state="captured",this.player.state="captured",this.input.enabled=!1,this.audio.ui_fail(),this.captureT=0,this.ui.flashDamage(),this.cameraRig.shake=1.5)}onPlayerLost(){this.state==="playing"&&this.retryRoom()}enterRoom(t){let e=this.checkpoint,n=jt.rewards,i=this.diff.rewardMult,s=n.perRoom;this.player.touchedWaterThisRoom||(s+=n.dryRoomBonus),this.stats.earned+=Math.round(s*i),this.checkpoint=t,this.subCheckpoint=0,this.player.touchedWaterThisRoom=!1,this.roomSnapshot=this.items.snapshot();let o=this.rooms[t];this.ui.setRoom(t,this.rooms.length,o.name,o.instruction,!0),this.audio.ui_room(),this.monster.setRoom(o,!1),this.setActiveRoom(t),e>=0&&this.ui.toast((this.player.touchedWaterThisRoom,"Room cleared"))}escape(){if(this.state!=="playing")return;this.state="escaped",this.input.enabled=!1,this.input.exitLock();let t=jt.rewards,e=this.diff.rewardMult,n=t.perRoom+(this.player.touchedWaterThisRoom?0:t.dryRoomBonus);n=this.stats.earned+Math.round(n*e),n+=Math.round(t.escapeBonus*e),n+=Math.round(Math.max(0,t.parTimeSec-this.runTime)*t.timeBonusPerSec*e);let i=this.save.best[this.diffKey],s=!i||this.runTime<i;s&&(this.save.best[this.diffKey]=this.runTime),this.save.coins=(this.save.coins||0)+n,ms("lc.save",this.save),this.audio.ui_escape(),this.ui.showHUD(!1),this.ui.showResults({difficulty:this.diff.label,time:this.runTime,rooms:this.rooms.length,total:this.rooms.length,splashes:this.stats.splashes,earned:n,totalCoins:this.save.coins,best:this.save.best[this.diffKey],newBest:s})}applySetting(t,e){this.settings[t]=e,ms("lc.settings",this.settings),this.applyAllSettings()}applyAllSettings(){let t=this.settings;this.camera.fov=t.fov,this.camera.updateProjectionMatrix(),this.audio.setVolumes({master:t.master,sfx:t.sfx,ambience:t.ambience,music:t.music}),this.cameraRig.setMode(t.cameraMode);let e=t.quality,n=window.devicePixelRatio||1;this.renderer.setPixelRatio(e==="high"?Math.min(n,2):e==="medium"?Math.min(n,1.25):.75),this.scene.fog.density=e==="low"?.036:.03,this.camera.far=e==="low"?75:95,this.mist&&this.mist.setCount(e==="low"?20:e==="medium"?45:70),this.camera.updateProjectionMatrix(),this.water&&(this.water.setFog(this.scene.fog.color,this.scene.fog.density),this.water.uniforms.uDetail.value=e==="low"?0:1),this.resize()}resize(){let t=window.innerWidth,e=window.innerHeight;this.renderer.setSize(t,e,!1),this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.water&&this.water.splashes.setViewportHeight(e*this.renderer.getPixelRatio())}loop(t){requestAnimationFrame(n=>this.loop(n));let e=(t-this.last)/1e3;this.last=t,e>0||(e=0),e=Math.min(e,.1),this.fpsAcc+=e,this.fpsFrames++,this.fpsAcc>1&&(this.fps=this.fpsFrames/this.fpsAcc,this.fpsAcc=0,this.fpsFrames=0),this.frame(e)}frame(t){let e=this.state,n=this.input,i=e==="playing"||e==="captured"||e==="menu";if(e==="playing"&&this.handleInput(t),(n.was("Escape")||n.was("KeyP"))&&(e==="playing"?this.pause():e==="paused"&&this.resume()),i){let c=jt.sim.fixedDt;this.acc+=t;let l=0;for(;this.acc>=c&&l<jt.sim.maxSubSteps;)this.fixedStep(c),this.acc-=c,l++;l>=jt.sim.maxSubSteps&&(this.acc=0),e==="playing"&&(this.runTime+=t)}if(e==="captured"){this.captureT+=t;let c=this.monster._headPos(Hg.clone());if(this.cameraRig.override={pos:new S(this.player.pos.x,Math.max(this.player.pos.y+1.2,.3),this.player.pos.z),look:c},this.audio.underwater=0,this.captureT>2.4){this.state="failed",this.input.exitLock(),this.ui.showHUD(!1);let l=this.rooms[this.checkpoint];this.ui.showFail({room:this.checkpoint,name:l.name,reason:"The Hull dragged you under.",splashes:this.stats.splashes})}}if(e==="menu"){this.menuT+=t;let c=this.menuT;this.cameraRig.override.pos.set(Math.sin(c*.07)*2.2,2.2+Math.sin(c*.11)*.3,-1.2),this.cameraRig.override.look.set(Math.sin(c*.05)*3,.4,-16)}let s=e==="playing"&&!this.input.touchMode?!0:e==="playing";this.items.update(i?t:0,s&&this.player.controllable),this.cameraRig.update(t);let o=this.cameraRig.firstPerson&&e!=="menu";this.player.animate(t,o||e==="menu"),this.viewModel.show(this.items.current),this.viewModel.update(t,this.player,o&&e!=="captured"&&e!=="failed"),this.monster.animate(i?t:0,e==="captured"?this.player:null),this.monsterLight.intensity=55*(this.monster.lampIntensity??1),this.water.update(i?t:0),this.updateLights(t),this.items.animatePickups(this.activeRooms||[],performance.now()/1e3);let a=e==="captured"&&this.captureT>1.2?1:this.player.state==="water"?.4:0;this.audio.updateListener(this.camera,a),this.audio.setTension(e==="playing"||e==="captured"?this.monster.alert:.1),e==="playing"&&this.updateHUD(),this.renderer.render(this.scene,this.camera),n.endFrame()}handleInput(t){let e=this.input,n=this.player,i=this.settings,s=.0022*i.sensitivity;n.yaw-=e.lookDX*s,n.pitch-=e.lookDY*s*(i.invertY?-1:1);let o=jt.camera.pitchLimitDeg*Math.PI/180;n.pitch=Jt(n.pitch,-o,o);let a=e.move();n.intent.x=a.x,n.intent.y=a.y,n.intent.sprint=e.sprint(),e.was("Space")&&n.requestJump();for(let l=0;l<rn.length;l++)e.was(`Digit${l+1}`)&&this.items.select(l);if(e.was("WheelDown")&&this.items.cycleSelect(1),e.was("WheelUp")&&this.items.cycleSelect(-1),e.fire&&n.controllable&&n.state!=="climb"&&this.items.use(),e.was("KeyV")||e.was("KeyC")){let l=this.cameraRig.toggle();this.settings.cameraMode=l,ms("lc.settings",this.settings),this.ui.syncCameraSetting(l)}let c=this.items.nearestPickup(n.pos,this.activeRooms||[]);this.nearPickup=c,c&&(e.was("KeyF")||e.was("KeyE"))&&this.items.collect(c)}fixedStep(t){this.simTime+=t;for(let e of this.activeRooms||[])e.update(t);this.physics.syncDynamic(),this.state==="playing"&&this.player.fixedUpdate(t),this.monster.fixedUpdate(t),this.state==="playing"&&this.trackRooms()}trackRooms(){let t=this.player.pos.z,e=this.playerRoom;for(let s=0;s<this.rooms.length;s++){let o=this.rooms[s];if(t<=o.z0&&t>o.z0-o.L-1){e=s;break}}if(this.playerRoom=e,e>this.checkpoint){let s=this.rooms[e];t<s.z0-.6&&this.enterRoom(e)}let n=this.rooms[this.checkpoint];if(this.player.grounded&&e===this.checkpoint)for(let s=(this.subCheckpoint||0)+1;s<n.checkpoints.length;s++){let o=n.checkpoints[s];Math.abs(t-o.z)<1.8&&Math.abs(this.player.pos.y-o.y)<.2&&Math.abs(this.player.pos.x)<3&&(this.subCheckpoint=s,this.roomSnapshot=this.items.snapshot(),this.ui.toast("Checkpoint"),this.audio.ui_pickup())}let i=this.rooms[this.rooms.length-1];this.checkpoint===this.rooms.length-1&&t<i.z0-i.L-1.2&&this.escape()}updateLights(t){let e=performance.now()/1e3,n=this.state==="menu"?this.camera.position:this.player.pos;this.activeRooms&&this._lightCenter&&n.distanceTo(this._lightCenter)>4&&this.assignLights(this.playerRoom??this.checkpoint,n),this.mist.update(t,this.camera.position);for(let i of this.lights){let s=i.userData,o=1;Math.sin(e*.7+s.flicker*40)>.985&&(o=Math.random()<.5?.25:1),i.intensity=s.base*o}this.water.setLights([...this.lights,this.items.flareLight,this.monsterLight])}updateHUD(){let t=this.player;this.ui.setTimer(this.runTime),this.ui.setStamina(t.stamina/jt.player.staminaMax,t.sprinting),this.ui.setInteract(this.nearPickup?`Pick up ${this.nearPickup.type==="pebble"?"pebbles":this.nearPickup.type==="can"?"tin can":"flare"}`:""),this.ui.setAlert(this.monster.room===this.rooms[this.checkpoint]?this.monster.alert:0)}};function fu(){let r=document.getElementById("view");try{let t=new Bo(r);window.__game=t}catch(t){console.error(t);let e=document.getElementById("fatal");e.textContent="This device could not start WebGL. "+(t&&t.message?t.message:""),e.style.display="flex"}}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",fu):fu();})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2023 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
