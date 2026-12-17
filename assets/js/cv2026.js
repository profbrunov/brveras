document.addEventListener('click',function(ev){var b=ev.target.closest('.cv-chip');if(!b)return;
var on=b.classList.toggle('on');var box=b.parentNode;var act=[].map.call(box.querySelectorAll('.cv-chip.on'),function(x){return x.dataset.f});
[].forEach.call(box.nextElementSibling.querySelectorAll('.cv-d'),function(d){d.style.display=(!act.length||act.indexOf(d.dataset.type)>-1)?'':'none'});});
