let html = document.querySelector('body');
let sign = document.querySelector('#sign');
let lgn = document.querySelector('#lgn');
let center = document.querySelector('#center');
sign.addEventListener('click',()=>{
    html.classList.add('bdy');
    center.classList.add('rot');
});
lgn.addEventListener('click',()=>{
    center.classList.add('rrot');
    center.classList.remove('rot');
    html.classList.add('cdy');
    html.classList.remove('bdy');
});
sign.addEventListener('click',()=>{
    center.classList.remove('rrot');
    center.classList.add('rot');
    html.classList.add('bdy');
    html.classList.remove('cdy');
});