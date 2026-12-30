// Màn mở đầu: ba logo và tiêu đề đặt trên chính sảnh 3D đang tối. Bấm vào thì đèn trong sảnh bật dần.
// ready(): báo sảnh đã dựng xong. entered: xong khi khách bấm vào. Thêm ?vao vào địa chỉ để bỏ qua. Liên kết tới một gian cũng bỏ qua.
import { link, linked } from './chung.js';
import { PROGRAM } from './doanh-nghiep.js';
import { program, contentLang, translate, word, onLang, LANG_BUTTON } from './ngon-ngu.js';

export const skipped = new URLSearchParams(location.search).has('vao') || linked >= 0;
export let ready = () => {};
export const entered = new Promise(resolve => {
  if (skipped) return resolve();
  document.body.classList.add('intro');
  document.body.insertAdjacentHTML('beforeend', `<section id="intro-scene" data-t-label="intro">
    ${LANG_BUTTON}
    <div class="welcome">
      <p class="seals">${['tphcm', 'sct', 'cisid'].map(n => `<img src="${link(`trung-bay-3d/logo/${n}.webp`)}" alt="">`).join('')}</p>
      <h1></h1>
      <button class="gold" data-t="preparing" disabled></button>
    </div>
  </section>`);
  translate();
  const scene = document.getElementById('intro-scene'), button = scene.querySelector('.gold');
  const title = () => Object.assign(scene.querySelector('h1'), { textContent: program().title, lang: contentLang(PROGRAM) });
  title();
  onLang(title);
  ready = () => {
    scene.classList.add('ready');
    button.disabled = false;
    word(button, 'enter');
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
