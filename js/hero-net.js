(function(){
  var hero=document.querySelector('.hero'); if(!hero) return;
  if(window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var c=document.createElement('canvas'); c.id='hero-net'; c.setAttribute('aria-hidden','true'); hero.prepend(c);
  var x=c.getContext('2d'), dpr=Math.min(window.devicePixelRatio||1,2), W,H,pts=[],raf,vis=true;
  function size(){W=hero.clientWidth;H=hero.clientHeight;c.width=W*dpr;c.height=H*dpr;x.setTransform(dpr,0,0,dpr,0,0);
    var n=Math.round(Math.min(70,W*H/16000)); pts=[];
    for(var i=0;i<n;i++)pts.push({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.25,vy:(Math.random()-.5)*.25,a:Math.random()<.15});}
  function step(){x.clearRect(0,0,W,H);
    for(var i=0;i<pts.length;i++){var p=pts[i];p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>W)p.vx*=-1;if(p.y<0||p.y>H)p.vy*=-1;}
    for(i=0;i<pts.length;i++)for(var j=i+1;j<pts.length;j++){var a=pts[i],b=pts[j],dx=a.x-b.x,dy=a.y-b.y,d=dx*dx+dy*dy;
      if(d<16900){x.strokeStyle='rgba(110,160,205,'+(0.18*(1-d/16900))+')';x.lineWidth=1;x.beginPath();x.moveTo(a.x,a.y);x.lineTo(b.x,b.y);x.stroke();}}
    for(i=0;i<pts.length;i++){p=pts[i];x.fillStyle=p.a?'rgba(150,200,235,.85)':'rgba(120,160,200,.55)';x.beginPath();x.arc(p.x,p.y,p.a?2:1.5,0,6.283);x.fill();}
    if(vis)raf=requestAnimationFrame(step);}
  size();step();
  window.addEventListener('resize',function(){size();});
  var onScreen=true;function upd(){var v=onScreen&&!document.hidden;if(v&&!vis){vis=true;cancelAnimationFrame(raf);step();}else if(!v){vis=false;cancelAnimationFrame(raf);}}
  new IntersectionObserver(function(e){onScreen=e[0].isIntersecting;upd();}).observe(hero);
  document.addEventListener('visibilitychange',upd);
})();
