// ==== 像素渲染坐标整数对齐与华丽山门绘制 ====
(function(){
  const _origDrawImage=CanvasRenderingContext2D.prototype.drawImage;
  CanvasRenderingContext2D.prototype.drawImage=function(...args){
    if(this.imageSmoothingEnabled===false){
      if(args.length===3){args[1]=Math.round(args[1]);args[2]=Math.round(args[2])}
      else if(args.length===5){args[1]=Math.round(args[1]);args[2]=Math.round(args[2]);args[3]=Math.round(args[3]);args[4]=Math.round(args[4])}
      else if(args.length===9){args[5]=Math.round(args[5]);args[6]=Math.round(args[6]);args[7]=Math.round(args[7]);args[8]=Math.round(args[8])}
    }
    return _origDrawImage.apply(this,args);
  };
})();
function drawSectGate14(g){
  const cx=180,y=340,t=Date.now()/700,sway=Math.sin(t)*1.8;
  g.save();
  // 青石阶梯（自然衔接山门内外，遮蔽中线）
  for(let i=0;i<4;i++){
    g.fillStyle=i%2?'#6b7e74':'#576a62';
    g.fillRect(cx-52-i*6,y-4+i*7,104+i*12,7);
    g.fillStyle='#c9b07866';
    g.fillRect(cx-52-i*6,y-4+i*7,104+i*12,1.5);
  }
  // 地面光晕投影
  g.fillStyle='#081c1766';
  g.beginPath();g.ellipse(cx,y+6,76,12,0,0,Math.PI*2);g.fill();
  // 左右朱红巨柱与鎏金柱础
  for(const sx of [-42,42]){
    g.fillStyle='#d8bd7c';g.fillRect(cx+sx-8,y-4,16,9);
    g.fillStyle='#8c2920';g.fillRect(cx+sx-5,y-58,10,55);
    g.fillStyle='#b83c2c';g.fillRect(cx+sx-3,y-58,4,55);
    g.fillStyle='#f3d481';g.fillRect(cx+sx-6,y-48,12,3);g.fillRect(cx+sx-6,y-22,12,3);
  }
  // 横梁与雀替
  g.fillStyle='#5c2018';g.fillRect(cx-50,y-54,100,10);
  g.fillStyle='#e5be67';g.fillRect(cx-50,y-54,100,2);g.fillRect(cx-50,y-46,100,2);
  // 下层飞檐琉璃瓦顶
  g.fillStyle='#1f5e53';
  g.beginPath();g.moveTo(cx-76,y-50);g.quadraticCurveTo(cx-64,y-58,cx-52,y-64);
  g.lineTo(cx+52,y-64);g.quadraticCurveTo(cx+64,y-58,cx+76,y-50);g.closePath();g.fill();
  g.strokeStyle='#f2d079';g.lineWidth=2;g.stroke();
  // 上层重檐金顶
  g.fillStyle='#246b5d';
  g.beginPath();g.moveTo(cx-56,y-68);g.quadraticCurveTo(cx-44,y-76,cx-34,y-82);
  g.lineTo(cx+34,y-82);g.quadraticCurveTo(cx+44,y-76,cx+56,y-68);g.closePath();g.fill();
  g.strokeStyle='#ffe292';g.lineWidth=2;g.stroke();
  // 屋脊双螭吻与金珠
  g.fillStyle='#ffd977';g.fillRect(cx-36,y-85,72,3);
  g.beginPath();g.arc(cx,y-88,4,0,Math.PI*2);g.fill();
  // 宗门金匾
  g.fillStyle='#2e1a12';g.fillRect(cx-26,y-60,52,15);
  g.strokeStyle='#ffd97a';g.lineWidth=1.8;g.strokeRect(cx-26,y-60,52,15);
  g.fillStyle='#ffeaab';g.font='bold 9px serif';g.textAlign='center';g.textBaseline='middle';
  g.fillText((G?.sect||'云根宗').slice(0,4),cx,y-52);
  // 左右晃动红金宫灯
  for(const sx of [-62,62]){
    g.strokeStyle='#f0c96e';g.lineWidth=1.2;g.beginPath();g.moveTo(cx+sx,y-50);g.lineTo(cx+sx+sway,y-41);g.stroke();
    g.shadowBlur=10;g.shadowColor='#ffb347';
    g.fillStyle='#e24f35';g.beginPath();g.ellipse(cx+sx+sway,y-36,4.5,6,0,0,Math.PI*2);g.fill();
    g.shadowBlur=0;
    g.fillStyle='#ffd875';g.fillRect(cx+sx+sway-2.5,y-42,5,2);g.fillRect(cx+sx+sway-2.5,y-31,5,2);
  }
  // 飘浮灵气微尘
  for(let k=0;k<6;k++){
    const px=cx-48+k*19+Math.sin(t*1.3+k)*6;
    const py=y-18-((t*14+k*15)%48);
    g.fillStyle='rgba(255,232,163,0.65)';
    g.fillRect(Math.round(px),Math.round(py),2,2);
  }
  g.restore();
}

