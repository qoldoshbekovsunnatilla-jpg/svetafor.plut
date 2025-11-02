




let qizil = document.querySelector('.qizil')
let sariq = document.querySelector('.sariq')
let yashil = document.querySelector('.yashil')

let qiz = setInterval(() => {
    qizil.style.backgroundColor = 'red'
    clearInterval()
}, 10000)
let sar = setInterval(() => {
    sariq.style.backgroundColor = 'yellow'
    clearInterval()
}, 10000)


  function turnOffAll() {
    qizil.style.backgroundColor = 'white';
    sariq.style.backgroundColor = 'white';
    yashil.style.backgroundColor = 'white';
  }

  function cycleLights() {
    turnOffAll();
    qizil.style.backgroundColor = 'red';
    setTimeout(() => {
      turnOffAll();
      sariq.style.backgroundColor = 'yellow';
    }, 10000);
    setTimeout(() => {
      turnOffAll();
      yashil.style.backgroundColor = 'green';
    }, 20000);
  }

  cycleLights();
  setInterval(cycleLights, 30000);























let dm1 = document.querySelector(".dm1");
dm1.onclick = function () {
    document.body.style.backgroundColor = 'red';
}
let dm2 = document.querySelector(".dm2");
dm2.onclick = function () {
    document.body.style.backgroundColor = 'gold';
}
let dm3 = document.querySelector(".dm3");
dm3.onclick = function () {
    document.body.style.backgroundColor = 'blue';
}
let dm4 = document.querySelector(".dm4");
dm4.onclick = function () {
    document.body.style.backgroundColor = 'chartreuse';
}
let dm5 = document.querySelector(".dm5");
dm5.onclick = function () {
    document.body.style.backgroundColor = 'darkorange';
}
let dm6 = document.querySelector(".dm6");
dm6.onclick = function () {
    document.body.style.backgroundColor = 'dodgerblue';
}



let dmk = document.querySelector(".dmk");
dmk.onclick = function () {
    document.body.style.backgroundColor = 'white';
}











