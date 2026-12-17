(() => {
 const buttons=[...document.querySelectorAll('[data-filter]')];
 const items=[...document.querySelectorAll('.product-item')];
 const count=document.querySelector('.product-count');
 buttons.forEach(button=>button.addEventListener('click',()=>{
  const category=button.dataset.filter;
  buttons.forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
  let visible=0;
  items.forEach(item=>{item.hidden=category!=='전체'&&item.dataset.category!==category;if(!item.hidden)visible++;});
  if(count)count.textContent=visible+'개 작업';
 }));
})();
