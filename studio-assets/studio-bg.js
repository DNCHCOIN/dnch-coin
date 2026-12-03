(()=>{'use strict';
const $=id=>document.getElementById(id);
const money=n=>new Intl.NumberFormat('en-IE',{style:'currency',currency:'EUR',maximumFractionDigits:2}).format(n);
const menu=$('menuToggle'),nav=$('siteNav');
if(menu&&nav){menu.addEventListener('click',()=>{const open=nav.classList.toggle('is-open');menu.setAttribute('aria-expanded',String(open));});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('is-open');menu.setAttribute('aria-expanded','false');}));document.addEventListener('keydown',e=>{if(e.key==='Escape'){nav.classList.remove('is-open');menu.setAttribute('aria-expanded','false');}});}
const prices={website:149,calculator:79,catalog:79};
function showEstimate(){const sel=$('estimateType');if(!sel)return;const v=sel.value;const out=$('estimateResult');out.textContent=prices[v]!==undefined?'от '+money(prices[v]):'Индивидуална оферта';$('estimateNote').textContent=prices[v]!==undefined?'Начална цена за базова версия, а не окончателна оферта.':'Ще уточним функциите и ще подготвим индивидуална оферта.';}
if($('estimateType')){$('estimateType').addEventListener('change',showEstimate);showEstimate();}
function value(id){const el=$(id);const n=el?Number(el.value):0;return Number.isFinite(n)?Math.max(0,n):0;}
function calculateTransport(){if(!$('transportResult'))return;const km=value('km'),fuel=value('fuel'),price=value('fuelprice'),other=value('othercost'),markup=value('margin');$('transportResult').textContent=money((km*fuel/100*price+other)*(1+markup/100));}
['km','fuel','fuelprice','othercost','margin'].forEach(id=>{if($(id))$(id).addEventListener('input',calculateTransport);});calculateTransport();
const serviceMap={'user-accounts':'User Accounts & Registration','internal-mail':'Internal Mail Systems',website:'Website / landing page',calculator:'Business software / calculator',catalog:'QR menu / digital catalog',shop:'Online store',ai:'AI assistant / automation',design:'Design / branding',support:'Maintenance and growth','3d-design':'3D Design & Visualization','media-editing':'Photo, Video & Audio Editing','ai-assistants':'AI Assistants & Automation','android-apps':'Android App Development & Maintenance','linux-os':'Linux OS Customization & Optimization','os-ai-integration':'OS Tools & AI Assistant Integration','crypto-tokens':'Crypto Token Creation & Technical Optimization','windows-repair':'Windows Repair & Optimization','pc-configurator':'Custom Desktop PC Configuration','overclocking':'Hardware Overclocking & Modifications'};
function selectService(key){const service=$('projectService');if(service&&serviceMap[key])service.value=serviceMap[key];}
document.querySelectorAll('[data-pick]').forEach(el=>el.addEventListener('click',()=>{const type=el.closest('#tools')&&$('estimateType')?$('estimateType').value:el.getAttribute('data-pick');selectService(type);if($('estimateType')&&prices[type]!==undefined){$('estimateType').value=type;showEstimate();}}));
const query=new URLSearchParams(window.location.search);
const requestedService=query.get('service'),requestedTool=query.get('tool');
if(requestedService && Object.prototype.hasOwnProperty.call(serviceMap,requestedService) && $('projectService')){
selectService(requestedService);
if($('projectDetails')) $('projectDetails').value='Бих искал оферта за '+$('projectService').selectedOptions[0].textContent+'.\n\nИзисквания към проекта: ';
}
if(requestedTool&&$('projectService')&&$('projectDetails')){selectService('calculator');$('projectDetails').value='Интересувам се от индивидуално решение за: '+requestedTool.slice(0,180)+'\n\nИзисквания на фирмата: ';}
const form=$('projectInquiryForm'),submit=$('sendInquiry');if(form&&submit){form.addEventListener('submit',()=>{submit.textContent='Отваря се проверката на формата…';submit.setAttribute('aria-busy','true');setTimeout(()=>{submit.textContent='Изпрати запитване ↗';submit.removeAttribute('aria-busy');},6000);});}
})();
