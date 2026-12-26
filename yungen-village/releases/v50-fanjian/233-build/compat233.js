/* Chrome 80 / WebView 80 / iOS Safari 15 compatibility shims for game-owned data. */
(function(){
 if(typeof window.structuredClone!=='function')window.structuredClone=function(value){return JSON.parse(JSON.stringify(value));};
 if(!Array.prototype.at)Object.defineProperty(Array.prototype,'at',{configurable:true,writable:true,value:function(index){let n=Math.trunc(Number(index)||0);if(n<0)n+=this.length;return n<0||n>=this.length?undefined:this[n];}});

 if(!String.prototype.at)Object.defineProperty(String.prototype,'at',{configurable:true,writable:true,value:function(index){const str=String(this);let n=Math.trunc(Number(index)||0);if(n<0)n+=str.length;return n<0||n>=str.length?undefined:str.charAt(n);}});
 const dlg=document.getElementById('rinse');
 if(dlg&&typeof dlg.showModal!=='function'){
  Object.defineProperty(dlg,'open',{configurable:true,get:function(){return this.hasAttribute('open')},set:function(v){if(v)this.setAttribute('open','');else this.removeAttribute('open')}});
  dlg.showModal=function(){this.open=true;this.classList.add('dialogFallback233');this.setAttribute('role','dialog');this.setAttribute('aria-modal','true')};
  dlg.close=function(){this.open=false;this.classList.remove('dialogFallback233');this.dispatchEvent(new Event('close'))};
 }
 const C=window.CanvasRenderingContext2D&&CanvasRenderingContext2D.prototype;
 if(C&&!C.roundRect)C.roundRect=function(x,y,w,h,r){r=Math.max(0,Math.min(Number(r)||0,Math.abs(w)/2,Math.abs(h)/2));this.moveTo(x+r,y);this.lineTo(x+w-r,y);this.quadraticCurveTo(x+w,y,x+w,y+r);this.lineTo(x+w,y+h-r);this.quadraticCurveTo(x+w,y+h,x+w-r,y+h);this.lineTo(x+r,y+h);this.quadraticCurveTo(x,y+h,x,y+h-r);this.lineTo(x,y+r);this.quadraticCurveTo(x,y,x+r,y);this.closePath();return this;};
})();
