/* Page 6 script: mobile menu + scroll reveal */
(function(){
  var nav=document.querySelector('.nav'),bb=nav.querySelector('.burger');
  function menu(o){nav.classList.toggle('open',o);bb.setAttribute('aria-expanded',o)}
  bb.addEventListener('click',function(e){e.stopPropagation();menu(!nav.classList.contains('open'))});
  [].forEach.call(nav.querySelectorAll('ul a'),function(a){a.addEventListener('click',function(){menu(false)})});
  addEventListener('keydown',function(e){if(e.key==='Escape')menu(false)});
  document.addEventListener('click',function(e){if(!nav.contains(e.target))menu(false)});
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.08,rootMargin:"0px 0px -6% 0px"});
  [].forEach.call(document.querySelectorAll('.rise'),function(el){io.observe(el)});
})();
