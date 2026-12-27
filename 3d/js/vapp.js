/* Игра открыта внутри приложения: «назад» возвращает к играм, победа засчитывается, звук общий */
(function(){var P=null;try{P=window.parent!==window&&window.parent.G3D;}catch(e){}if(!P)return;var $=function(s){return document.querySelector(s);};
document.documentElement.classList.add('vapp');
var b=$('#bk');if(b){b.setAttribute('aria-label','Назад к играм');b.addEventListener('click',function(e){e.stopImmediatePropagation();e.preventDefault();P.back();},true);}
var st=$('#st');if(st){var x=document.createElement('button');x.type='button';x.className='vx r g';x.setAttribute('aria-label','Назад к играм');x.innerHTML=b?b.innerHTML:'←';x.onclick=function(){P.back();};st.appendChild(x);var c=document.createElement('style');c.textContent='#st .vx{position:absolute;left:16px;top:calc(14px + env(safe-area-inset-top));margin:0;padding:0;width:48px;height:48px;min-width:0;border-radius:50%;background:#ffffffd9;color:#2b3560;box-shadow:0 6px 16px rgba(30,60,120,.22);display:grid;place-items:center;animation:none;font-size:0}#st .vx svg{width:24px;height:24px}';document.head.appendChild(c);}
var n=$('#nx'),was=false;if(n)new MutationObserver(function(){var on=n.classList.contains('on');if(on&&!was)P.win();was=on;}).observe(n,{attributes:true,attributeFilter:['class']});
['pointerdown','keydown'].forEach(function(ev){addEventListener(ev,function(){P.touch();},{passive:true,capture:true});});
addEventListener('pagehide',function(){try{var g=$('#c').getContext('webgl2');g&&g.getExtension('WEBGL_lose_context').loseContext();}catch(e){}});})();
