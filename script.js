const samples={
  7:{value:'12 480',change:'+12,4%',labels:['Пн','Вт','Ср','Чт','Пт','Сб','Вс'],points:[44,62,55,79,70,99,93,120,105,133,128,151]},
  30:{value:'48 920',change:'+8,7%',labels:['1','7','14','21','30'],points:[35,48,61,53,72,69,88,80,96,108,101,129,125,140]},
  90:{value:'136 540',change:'+18,2%',labels:['Янв','Фев','Мар'],points:[25,40,37,56,67,58,82,95,88,110,121,115,139,158]}
};
const line=document.querySelector('#line-path'),area=document.querySelector('#area-path');
function render(range){
 const data=samples[range],step=480/(data.points.length-1);
 const points=data.points.map((v,i)=>[i*step,185-v]);
 const path=points.map(([x,y],i)=>(i?'L':'M')+x.toFixed(1)+' '+y).join(' ');
 line.setAttribute('d',path);area.setAttribute('d',path+' L480 185 L0 185 Z');
 document.querySelector('#value').textContent=data.value;document.querySelector('#change').textContent=data.change;
 document.querySelector('#labels').replaceChildren(...data.labels.map(label=>{const s=document.createElement('span');s.textContent=label;return s}));
 document.querySelector('#chart').setAttribute('aria-label','График активных пользователей за '+range+' дней, '+data.value);
 document.querySelectorAll('[data-range]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.range===String(range))));
}
document.querySelectorAll('[data-range]').forEach(b=>b.onclick=()=>render(b.dataset.range));render(7);
