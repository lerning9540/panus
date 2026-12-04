const menuBtn = document.querySelector('.menu-btn');
const menu = document.querySelector('.menu');

menuBtn.addEventListener('click', () => {
  menu.classList.toggle('show');
});

// ทำให้เมนูของหน้าที่เปิดอยู่เป็นสีขาว
let page = location.pathname.split('/').pop();
if (page == '') page = 'index.html';
if (page.startsWith('food-')) page = 'food.html';  // หน้ารายละเอียดร้าน ให้ไฮไลต์เมนูร้านอาหาร
if (page.startsWith('place-')) page = 'attractions.html';

document.querySelectorAll('.menu a').forEach(link => {
  if (link.getAttribute('href') == page) {
    link.classList.add('active');
  }
});

// กดรูปในแกลเลอรีเพื่อดูรูปใหญ่ กดที่ไหนก็ได้หรือกด Esc เพื่อปิด
document.querySelectorAll('.gallery img').forEach(img => {
  img.addEventListener('click', () => {
    const box = document.createElement('div');
    box.className = 'lightbox';
    box.innerHTML = '<span>&times;</span><img src="' + img.src + '" alt="' + img.alt + '">';
    box.addEventListener('click', () => box.remove());
    document.body.appendChild(box);
  });
});

document.addEventListener('keydown', e => {
  const box = document.querySelector('.lightbox');
  if (e.key == 'Escape' && box) box.remove();
});
