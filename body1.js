let x = document.querySelector('#box-1');
let y = document.querySelector('button');
let z = document.querySelector('body');
let u = ['Aritra','Debadrito','Bishnu','Ayeshani'];
y.addEventListener('click',function(){
    let c1 = Math.floor(Math.random()*256);
    let c2 = Math.floor(Math.random()*256);
    let c3 = Math.floor(Math.random()*256);
    x.style.backgroundColor = `rgb(${c1},${c2},${c3})`;
    let d = Math.floor(Math.random()*(u.length));
    x.innerHTML = `${u[d]}`;
    c1 = Math.floor(Math.random()*256);
     c2 = Math.floor(Math.random()*256);
    c3 = Math.floor(Math.random()*256);
    z.style.backgroundColor=`rgb(${c1},${c2},${c3})`;

});