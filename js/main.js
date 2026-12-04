const menuBtn = document.querySelector('.menu-btn');
const menu = document.querySelector('.menu');

menuBtn.addEventListener('click', () => {
  menu.classList.toggle('show');
});

// ทำให้เมนูของหน้าที่เปิดอยู่เป็นสีขาว
let page = location.pathname.split('/').pop();
if (page == '') page = 'index.html';

document.querySelectorAll('.menu a').forEach(link => {
  if (link.getAttribute('href') == page) {
    link.classList.add('active');
  }
});
