let size=document.getElementById('size');
let bold=document.getElementById('bold');
let italic=document.getElementById('italic');
let underline=document.getElementById('underline');
let strike=document.getElementById('strike');
let clear=document.getElementById('clear');
let color=document.getElementById('color');
let font=document.getElementById('font');
let bgcolor=document.getElementById('bgcolor');
let left=document.getElementById('left');
let center=document.getElementById('center');
let right=document.getElementById('right');
let justify=document.getElementById('justify');


size.addEventListener('click',()=>{
    para.style.fontSize=size.value+'px';
})
bold.addEventListener('click',()=>{
    para.style.fontWeight='bold';
})
italic.addEventListener('click',()=>{
    para.style.fontStyle='italic';
})
underline.addEventListener('click',()=>{
    para.style.textDecoration='underline';
})
strike.addEventListener('click',()=>{
    para.style.textDecoration='line-through';
})
clear.addEventListener('click',()=>{
    para.style='none';
})
color.addEventListener('input',()=>{
    para.style.color=color.value;
})
font.addEventListener('click',()=>{
    para.style.fontFamily=font.value;
})
bgcolor.addEventListener('input',()=>{
   document.body.style.backgroundColor=bgcolor.value;
})
left.addEventListener('click',()=>{
   para.style.textAlign='left';
})
center.addEventListener('click',()=>{
   para.style.textAlign='center';
})
right.addEventListener('click',()=>{
  para.style.textAlign='right';
})
justify.addEventListener('click',()=>{
    para.style.textAlign='justify';
})
