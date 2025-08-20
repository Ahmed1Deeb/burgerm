const us = document.querySelector('#us');
const About = document.querySelector('#About-we');
const home = document.querySelector('#home');
const res = document.querySelector('#res');


let hide1 = document.querySelector('.hidden-we')
let hide2 = document.querySelector('.we')
let burger = document.querySelector('.burger')
let ul = document.querySelector('.hide-ul')
let nav = document.querySelector('.nav')
let para = document.querySelector('.para')
let mainul = document.querySelector('.ul')
let hideabout = document.querySelector('.hide-about')
let idabout = document.querySelector(' .id-about')









para.style.display = 'block';
ul.style.display = 'none';
nav.style.display = 'none';
idabout.style.display = 'none';




About.addEventListener('click', () => {
   hide2.classList.toggle('hide-we')


})
burger.addEventListener('click', () => {

   if (ul.style.display == 'none') {
      ul.style.display = 'block';
      para.style.display = 'none';
      nav.style.display = 'block';
      idabout.style.display = 'none';





   } else {
      ul.style.display = 'none';
      para.style.display = 'block';
      nav.style.display = 'none';
      idabout.style.display = 'none';


   }
})
// hide about input

hideabout.addEventListener('click', () => {




   if (idabout.style.display == 'none') {
      idabout.style.display = 'block';
   } else {
      idabout.style.display = 'none';
   }

})