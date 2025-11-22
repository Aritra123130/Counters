let x = document.querySelector('#first');
let y = document.querySelector('#increase');
let z = document.querySelector('#decrease');
let u = document.querySelector('#second');

let a = 0;
let f = 0;
y.addEventListener('click',function(){
    a++;
    x.innerHTML=a;
    console.log(a);
});
z.addEventListener('click',function(){
    f--;
    u.innerHTML=f;
    console.log(f);
});