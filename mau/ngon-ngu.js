// Chữ trên giao diện, tiếng Việt và tiếng Anh. Nội dung doanh nghiệp nằm ở doanh-nghiep.js.
// Trong HTML: data-t="khóa" thay chữ, data-t-label="khóa" thay aria-label, data-t-title="khóa" thay title.
import { PROGRAM, BOOTHS } from './doanh-nghiep.js';

const WORDS = {
  tour: ['Tham quan tự động', 'Guided tour'],
  list: ['Danh sách gian hàng', 'Exhibitors'],
  fullscreen: ['Toàn màn hình', 'Full screen'],
  exitFullscreen: ['Thu nhỏ', 'Exit full screen'],
  controls: ['Điều khiển', 'Controls'],
  otherLang: ['English', 'Tiếng Việt'],
  viOnly: ['', 'This company profile is currently available in Vietnamese only.'],
  draft: ['', 'Reference translation, pending confirmation by the company.'],
  coverOpen: ['Bấm để xem', 'Click to open'],
  thanks: ['Cảm ơn quý khách\nđã tham quan', 'Thank you\nfor visiting'],
  scene: ['Phòng trưng bày 3D. Dùng phím mũi tên hoặc W A S D để đi lại, hoặc mở Danh sách gian hàng.', '3D showroom. Use the arrow keys or W A S D to move around, or open Exhibitors.'],
  original: ['Mở ảnh gốc', 'Open original image'],
  larger: ['Mở ảnh lớn', 'Open larger image'],
  openCatalogue: ['Mở catalogue', 'Open catalogue'],
  closeCatalogue: ['Đóng catalogue', 'Close catalogue'],
  share: ['Chia sẻ gian này', 'Share this booth'],
  scan: ['Quét mã để mở gian này trên điện thoại', 'Scan to open this booth on your phone'],
  qrOf: ['Mã QR của {0}', 'QR code of {0}'],
  onlyHere: ['Trang đang chạy thử trên máy này nên điện thoại chưa mở được. Mã dùng được khi trang đã đưa lên mạng.', 'This is a local preview, so phones cannot open it yet. The code will work once the site is online.'],
  copy: ['Sao chép liên kết', 'Copy link'],
  send: ['Gửi liên kết', 'Send link'],
  copied: ['Đã sao chép liên kết', 'Link copied'],
  copyThis: ['Sao chép liên kết này:', 'Copy this link:'],
  call: ['Gọi', 'Call'],
  email: ['Email', 'Email'],
  website: ['Website', 'Website'],
  prev: ['Gian trước', 'Previous'],
  next: ['Gian sau', 'Next'],
  close: ['Đóng', 'Close'],
  booth: ['Gian {0} / {1}', 'Booth {0} of {1}'],
  backdrop: ['Backdrop gian hàng {0}', 'Booth backdrop of {0}'],
  about: ['Giới thiệu doanh nghiệp', 'About the company'],
  contact: ['Liên hệ', 'Contact'],
  photos: ['Hình ảnh sản phẩm', 'Product photos'],
  photoOf: ['Hình ảnh sản phẩm của {0}', 'Products of {0}'],
  intro: ['Màn mở đầu', 'Welcome'],
  preparing: ['Đang chuẩn bị sảnh…', 'Preparing the showroom…'],
  enter: ['Vào tham quan', 'Enter the showroom'],
  loading: ['Đang tải phòng trưng bày…', 'Loading the showroom…'],
  skip: ['Bấm lần nữa để bỏ qua.', 'Click again to skip.'],
  helpTouch: ['Chạm sàn để đi, kéo để xoay, chạm gian hàng để xem.', 'Tap the floor to walk, drag to look around, tap a booth to view it.'],
  helpMouse: ['Bấm vào sàn hoặc dùng W A S D để đi, kéo chuột để xoay, bấm vào gian hàng để xem.', 'Click the floor or use W A S D to walk, drag to look around, click a booth to view it.'],
  no3D: ['Thiết bị này không hiển thị được cảnh 3D. Bạn vẫn xem được từng gian trong danh sách.', 'This device cannot show the 3D scene. You can still open every booth from the list.'],
  pause: ['Tạm dừng', 'Pause'],
  resume: ['Tiếp tục', 'Resume'],
  nextStop: ['Gian kế tiếp', 'Next booth'],
  stop: ['Kết thúc', 'End tour'],
  tourDone: ['Quý khách đã tham quan hết {0} gian hàng.', 'You have visited all {0} booths.'],
};
const params = new URLSearchParams(location.search), listeners = [];
export let lang = params.get('lang') === 'en' ? 'en' : 'vi';
// Khách chỉ thấy nút đổi ngôn ngữ khi bản tiếng Anh đã đủ để đọc. Ai mở bằng ?lang=en thì luôn thấy.
export const canSwitch = lang === 'en' || !!PROGRAM.en && BOOTHS.every(b => b.en?.name && b.en?.product);
export const program = () => lang === 'en' && PROGRAM.en ? { ...PROGRAM, ...PROGRAM.en } : PROGRAM;
export const t = (key, ...values) => WORDS[key][lang === 'en' ? 1 : 0].replace(/\{(\d)\}/g, (_, k) => values[k]);
// Lấy bản tiếng Anh nếu có, mục nào thiếu thì giữ tiếng Việt.
export const local = item => item && (lang === 'en' && item.en ? { ...item, ...item.en, catalogue: item.catalogue && { ...item.catalogue, ...item.en.catalogue } } : item);
// Tên doanh nghiệp, nội dung chưa dịch vẫn là tiếng Việt: báo cho trình đọc màn hình biết.
export const contentLang = item => lang === 'en' && item.en ? 'en' : 'vi';
export function word(element, key) { // đổi chữ của một nút và nhớ khóa để lần sau đổi ngôn ngữ vẫn đúng
  element.dataset.t = key;
  element.textContent = t(key);
}
export function translate(root = document) {
  for (const e of root.querySelectorAll('[data-t]')) e.textContent = t(e.dataset.t);
  for (const e of root.querySelectorAll('[data-t-label]')) e.setAttribute('aria-label', t(e.dataset.tLabel));
  for (const e of root.querySelectorAll('[data-t-title]')) e.title = t(e.dataset.tTitle);
}
// Nút đổi ngôn ngữ, dùng ở thanh trên cùng và màn mở đầu.
export const LANG_BUTTON = `<button class="lang" data-t="otherLang" ${canSwitch ? '' : 'hidden'}></button>`;
addEventListener('click', e => { if (e.target.closest?.('.lang')) setLang(lang === 'en' ? 'vi' : 'en'); });
export const onLang = f => { listeners.push(f); };
export function setLang(value) {
  lang = value;
  document.documentElement.lang = value;
  const url = new URL(location.href);
  if (value === 'en') url.searchParams.set('lang', 'en'); else url.searchParams.delete('lang');
  history.replaceState(null, '', url);
  translate();
  for (const f of listeners) f();
}
