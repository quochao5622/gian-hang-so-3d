// Màn mở đầu: đứng ngoài quảng trường (ảnh trang 2-3 của kỷ yếu), tiến vào cửa tòa nhà rồi mới tới cảnh trưng bày.
// Dùng: import { entered } from './mo-dau.js'; entered.then(...). Thêm ?vao vào địa chỉ để bỏ qua.
import { TITLE, link } from './chung.js';

const IMAGE = { w: 2504, h: 1778, doorX: 0.636, doorY: 0.72 }; // vị trí cửa chính tính theo tỉ lệ ảnh

export const entered = new Promise(resolve => {
  if (new URLSearchParams(location.search).has('vao')) return resolve();
  document.head.insertAdjacentHTML('beforeend', `<style>
    #intro-scene { position: fixed; z-index: 10; inset: 0; overflow: hidden; background: #3f74ba; }
    #intro-scene .view { position: absolute; inset: 0; overflow: hidden; }
    #intro-scene img { display: block; width: 100%; height: 100%; object-fit: cover; object-position: 50% 60%; }
    #intro-scene .welcome { position: absolute; right: 24px; bottom: 24px; width: min(520px, 46vw); padding: 20px 24px; border-radius: 8px; background: #082a61eb; color: #fff; }
    #intro-scene h1 { margin: 0 0 16px; font-size: clamp(14px, 1.35vw, 18px); line-height: 1.5; color: var(--gold); text-wrap: balance; }
    @media (max-aspect-ratio: 1/1) {
      #intro-scene { background: linear-gradient(#3f74ba 50%, #082a61 50%); }
      #intro-scene .view { inset: 0 0 auto; height: 60dvh; }
      #intro-scene img { object-position: 39% 50%; }
      #intro-scene .welcome { left: 0; right: 0; top: 60dvh; bottom: 0; width: auto; border-radius: 0; background: #082a61; text-align: center; display: flex; flex-direction: column; align-items: center; justify-content: center; }
      #intro-scene h1 { font-size: 16px; }
    }
  </style>`);
  document.body.insertAdjacentHTML('beforeend', `<section id="intro-scene" aria-label="Quảng trường trước trụ sở Ủy ban nhân dân Thành phố Hồ Chí Minh">
    <div class="view"><img src="${link('trung-bay-3d/quang-truong.webp')}" alt="Tượng đài Chủ tịch Hồ Chí Minh trước trụ sở Ủy ban nhân dân Thành phố Hồ Chí Minh"></div>
    <div class="welcome"><h1>${TITLE}</h1><button>Vào tham quan</button></div>
  </section>`);
  const scene = document.getElementById('intro-scene'), img = scene.querySelector('img'), button = scene.querySelector('button');
  button.focus({ preventScroll: true });
  let going = false;
  async function go() {
    if (going) return;
    going = true;
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
      // Phóng ảnh quanh đúng cửa chính, dù màn hình cắt ảnh kiểu nào.
      const { clientWidth: w, clientHeight: h } = img, s = Math.max(w / IMAGE.w, h / IMAGE.h);
      const [px, py] = getComputedStyle(img).objectPosition.split(' ').map(v => parseFloat(v) / 100);
      img.style.transformOrigin = `${(w - IMAGE.w * s) * px + IMAGE.w * s * IMAGE.doorX}px ${(h - IMAGE.h * s) * py + IMAGE.h * s * IMAGE.doorY}px`;
      scene.querySelector('.welcome').animate({ opacity: [1, 0] }, { duration: 350, fill: 'forwards' });
      img.animate({ transform: ['scale(1)', 'scale(7)'] }, { duration: 2600, easing: 'cubic-bezier(.5, 0, .7, .6)', fill: 'forwards' });
      setTimeout(resolve, 1900); // cảnh bên trong bắt đầu chuyển động khi ảnh đang mờ dần
      await scene.animate({ opacity: [1, 0] }, { duration: 700, delay: 1900, fill: 'forwards' }).finished;
    }
    else await scene.animate({ opacity: [1, 0] }, { duration: 400, fill: 'forwards' }).finished;
    resolve();
    scene.remove();
  }
  button.onclick = go;
  scene.addEventListener('wheel', e => { if (e.deltaY > 0) go(); }, { passive: true });
});
