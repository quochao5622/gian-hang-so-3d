// Màn mở đầu: ba logo và tiêu đề đặt trên chính sảnh 3D đang tối. Bấm vào thì đèn trong sảnh bật dần.
// ready(): báo sảnh đã dựng xong. entered: xong khi khách bấm vào. Thêm ?vao vào địa chỉ để bỏ qua.
import { TITLE, link } from './chung.js';

export const skipped = new URLSearchParams(location.search).has('vao');
export let ready = () => {};
export const entered = new Promise(resolve => {
  if (skipped) return resolve();
  document.body.classList.add('intro');
  document.body.insertAdjacentHTML('beforeend', `<section id="intro-scene" aria-label="Màn mở đầu">
    <div class="welcome">
      <p class="seals">${['tphcm', 'sct', 'cisid'].map(n => `<img src="${link(`trung-bay-3d/logo/${n}.webp`)}" alt="">`).join('')}</p>
      <h1>${TITLE}</h1>
      <button class="gold" disabled>Đang chuẩn bị sảnh…</button>
    </div>
  </section>`);
  const scene = document.getElementById('intro-scene'), button = scene.querySelector('button');
  ready = () => {
    scene.classList.add('ready');
    button.disabled = false;
    button.textContent = 'Vào tham quan';
    button.focus({ preventScroll: true });
  };
  function go() {
    if (button.disabled) return;
    button.disabled = true;
    document.body.classList.remove('intro');
    scene.classList.add('leaving');
    setTimeout(() => scene.remove(), 1000);
    resolve();
  }
  button.onclick = go;
  scene.addEventListener('wheel', e => { if (e.deltaY > 0) go(); }, { passive: true });
});
