window.MINDX_DATA = {
  roadmaps: {
    JSB: {
      code: 'JSB',
      name: 'Web Developer Basic',
      badge: 'HTML5 • CSS3 • Bootstrap 5',
      tagline: 'Thiết kế giao diện đẹp, đa trang, Responsive & Biểu mẫu nhập liệu',
      color: '#d9232e',
      spckGoal: 'Xây dựng website hoàn chỉnh gồm 3–5 trang HTML liên kết mượt mà, bố cục đẹp chuẩn UX/UI, hiển thị tốt trên cả máy tính & điện thoại (Responsive) và có ít nhất 1 biểu mẫu HTML5 Form (Đăng nhập / Liên hệ / Thanh toán).',
      allowedTech: ['HTML5 ngữ nghĩa', 'CSS3 & Box Model', 'Flexbox & Media Queries', 'Bootstrap 5 (Grid, Navbar, Card, Modal)', 'Google Fonts & Color Theory', 'HTML5 Form & Validation'],
      forbiddenTech: ['Chưa dùng React/Vue', 'Chưa dùng Backend/Firebase', 'Hạn chế JS phức tạp'],
      modules: [
        { sessions: 'Buổi 1 – 2', title: 'Nền tảng HTML5 & Web nhiều trang', points: ['Cấu trúc HTML5, tiêu chuẩn W3C, URL/HTTPS', 'Thẻ văn bản, danh sách (ul/ol), liên kết (a), hình ảnh (img)', 'Tổ chức thư mục dự án nhiều trang (index.html, about.html...)'] },
        { sessions: 'Buổi 3 – 4', title: 'CSS3, Box Model & Positioning', points: ['CSS Selectors, độ ưu tiên & tính kế thừa', 'Box Model (margin, padding, border) & Inspect trình duyệt', 'CSS Positioning (relative, absolute, fixed, sticky)'] },
        { sessions: 'Buổi 5', title: 'Flexbox, Responsive & Checkpoint 1', points: ['CSS Display & bố cục Flexbox linh hoạt', 'Media Queries để tối ưu giao diện trên Mobile / Tablet'] },
        { sessions: 'Buổi 6 – 7', title: 'Bootstrap 5 & Thiết kế UI/UX', points: ['Framework Bootstrap 5 (Grid 12 cột, Navbar, Card, Carousel)', 'Lý thuyết màu sắc (Color Theory), Typography & phân cấp bố cục'] },
        { sessions: 'Buổi 8', title: 'HTML5 Form & Thu thập dữ liệu', points: ['Thẻ <form>, action, method (GET vs POST)', 'Các loại <input> (text, email, password, radio, checkbox), <select>, <textarea>', 'HTML5 Validation (required, minlength, pattern)'] },
        { sessions: 'Buổi 9 – 14', title: 'Ý tưởng SPCK, Checkpoint 2 & Demo Day', points: ['Phác thảo Wireframe, xây dựng & hoàn thiện website đa trang', 'Kiểm tra Responsive, nghiệm thu & thuyết trình sản phẩm'] }
      ]
    },
    JSA: {
      code: 'JSA',
      name: 'Web Developer Advance',
      badge: 'JavaScript ES6 • DOM • Public API • LocalStorage',
      tagline: 'Biến website tĩnh thành ứng dụng tương tác dữ liệu thật từ API 0-Key',
      color: '#b91c1c',
      spckGoal: 'Xây dựng web app tương tác hoàn chỉnh dùng JavaScript ES6, gọi dữ liệu thật từ Public API miễn phí (không cần key), có tìm kiếm/lọc realtime, trang chi tiết (URLSearchParams), lưu dữ liệu bằng localStorage và deploy live trên GitHub Pages/Vercel.',
      allowedTech: ['CSS Grid + Flexbox + Dark/Light Mode', 'JavaScript ES6 (let/const, arrow function, template literal)', 'Array/Object & DOM Manipulation', 'fetch() + async/await + try/catch', '0-Key APIs (TVMaze, Jikan, Open-Meteo, DummyJSON, TheMealDB, PokeAPI)', 'URLSearchParams & localStorage', 'Mini AI / Smart Suggestion Widget'],
      forbiddenTech: ['Chưa cần tự viết Backend Node/SQL', 'Chưa cần Firebase phức tạp'],
      modules: [
        { sessions: 'Buổi 1 – 3', title: 'CSS Grid & JavaScript Cơ bản', points: ['Hệ thống lưới CSS Grid chia layout hiện đại', 'Biến (let/const), kiểu dữ liệu, toán tử, if/else & vòng lặp (for/while)'] },
        { sessions: 'Buổi 4 – 5', title: 'Array, Object, DOM, Hàm & Checkpoint 1', points: ['Quản lý dữ liệu bằng Mảng (Array) & Đối tượng (Object)', 'Truy vấn & cập nhật giao diện động qua DOM (querySelector, innerHTML, addEventListener)', 'Tổ chức code gọn gàng bằng Hàm (Function)'] },
        { sessions: 'Buổi 6', title: 'Fetch API & Async/Await (Dữ liệu thật)', points: ['Hiểu REST API & JSON', 'Dùng fetch() + async/await + try/catch lấy dữ liệu động + Loading Skeleton'] },
        { sessions: 'Buổi 7', title: 'Tìm kiếm Realtime, Trang chi tiết & LocalStorage', points: ['Lọc & tìm kiếm trực tiếp theo từ khóa/thể loại', 'Truyền tham số URL với URLSearchParams (detail.html?id=...)', 'Lưu Yêu thích / Giỏ hàng / Bình luận bằng localStorage'] },
        { sessions: 'Buổi 8', title: 'Trợ lý AI Mini & Deploy Web Live', points: ['Tạo Widget Trợ lý gợi ý thông minh góc màn hình (hoặc nối Groq API)', 'Deploy sản phẩm lên Internet bằng GitHub Pages / Vercel'] },
        { sessions: 'Buổi 9 – 14', title: 'Kho API 0-Key, Checkpoint 2 & Hoàn thiện SPCK', points: ['Chọn Public API phù hợp ý tưởng, lập trình tính năng JS cốt lõi', 'Nghiệm thu, deploy live & thuyết trình sản phẩm'] }
      ]
    },
    JSI: {
      code: 'JSI',
      name: 'Web Developer Intensive',
      badge: 'ES Modules • Firebase v11 • Realtime • Cloudinary',
      tagline: 'Xây dựng ứng dụng Web Full-stack BaaS có tài khoản, Database & Upload ảnh thật',
      color: '#991b1b',
      spckGoal: 'Xây dựng ứng dụng web hoàn chỉnh chuẩn sản phẩm thật: tách code theo ES Modules, có Đăng nhập Email & Google (Firebase Auth), CRUD dữ liệu trực tuyến (Firestore), tính năng Realtime (onSnapshot), Upload ảnh thật (Cloudinary 0đ) và Deploy Production.',
      allowedTech: ['ES Modules (import/export)', 'Git & GitHub', 'ES6+ (Destructuring, Spread, map/filter/reduce, Promise.all)', 'Firebase v11 Modular SDK (Auth + Firestore)', 'Realtime onSnapshot', 'Cloudinary Unsigned Upload (0đ)', 'Design System, Toast UX & Firestore Rules'],
      forbiddenTech: ['Không cần tự thuê VPS/SQL mất phí', 'Ưu tiên kiến trúc Modular sạch sẽ'],
      modules: [
        { sessions: 'Buổi 1 – 2', title: 'ES Modules, Git/GitHub & JS ES6+ Chuyên sâu', points: ['Tổ chức mã nguồn dạng module (type="module") & quản lý code trên GitHub', 'Destructuring, Spread, ?., ??, map/filter/reduce & Promise.all'] },
        { sessions: 'Buổi 3 – 4', title: 'Firebase v11 Modular & Authentication', points: ['Kiến trúc Client–Server & khởi tạo Firebase Spark 0đ', 'Đăng ký/Đăng nhập Email + Google OAuth (signInWithPopup)', 'Quản lý phiên đăng nhập (onAuthStateChanged) & phân quyền'] },
        { sessions: 'Buổi 5', title: 'Firestore CRUD, Realtime & Cloudinary Upload', points: ['Thêm/Đọc/Sửa/Xóa dữ liệu trên Firestore (addDoc, getDocs, updateDoc, deleteDoc)', 'Lắng nghe dữ liệu thời gian thực bằng onSnapshot', 'Upload ảnh thật miễn phí bằng Cloudinary Unsigned Preset'] },
        { sessions: 'Buổi 6 – 9', title: 'Thiết kế Database, Design System & UI/UX', points: ['Vẽ sơ đồ Collections Database & Wireframe', 'Dựng Design System, tách Component tái sử dụng, Toast & Loading Skeleton'] },
        { sessions: 'Buổi 10 – 12', title: 'Lập trình Full tính năng Auth + CRUD + Realtime', points: ['Hoàn thiện luồng tài khoản, CRUD kèm upload ảnh, tìm kiếm/lọc', 'Bổ sung tương tác Realtime (chat/bình luận/thả tim live)'] },
        { sessions: 'Buổi 13 – 14', title: 'Security Rules, Deploy Production & Demo Day', points: ['Cấu hình Firestore Security Rules, test đa thiết bị & deploy Vercel', 'Thuyết trình kiến trúc dữ liệu trực tiếp trên link live'] }
      ]
    }
  },

  ideas: [
    {
      id: 'cinema-anime',
      icon: '🎬',
      category: 'Giải trí',
      theme: 'Rạp Phim & Anime Explorer',
      tags: ['phim', 'anime', 'cinema', 'tvmaze', 'jikan', 'review'],
      levels: {
        JSB: {
          title: 'Landing Page Rạp Chiếu Phim & Đặt Vé Tĩnh',
          summary: 'Website giới thiệu phim đang chiếu, lịch chiếu theo rạp, trang chi tiết phim và biểu mẫu đặt vé xem phim trực quan.',
          approach: 'Dùng Bootstrap 5 Grid + Carousel làm banner phim nổi bật, chia card phim theo thể loại và tạo trang đặt vé dùng HTML5 Form.',
          knowledge: ['HTML5 đa trang (Buổi 2)', 'Flexbox & Responsive (Buổi 5)', 'Bootstrap 5 Carousel & Card (Buổi 6–7)', 'HTML5 Form đặt vé: select rạp, date, radio ghế (Buổi 8)'],
          structure: 'cinema-jsb/\n├── index.html      (Trang chủ + Phim hot)\n├── detail.html     (Chi tiết 1 bộ phim)\n├── booking.html    (Form đặt vé)\n├── css/style.css   (Màu đỏ-đen rạp phim)\n└── assets/         (Poster phim)',
          steps: [
            'Dựng Navbar chung & Banner Carousel giới thiệu 3 phim nổi bật.',
            'Chia lưới 4 cột phim bằng Bootstrap row-cols-1 row-cols-md-4.',
            'Tạo trang detail.html hiển thị poster, tóm tắt nội dung & trailer nhúng YouTube.',
            'Tạo trang booking.html có form chọn phim (<select>), ngày chiếu (<input type="date">), loại ghế (radio) & thông tin khách.',
            'Kiểm tra Responsive trên màn hình điện thoại (DevTools Mobile).'
          ],
          sampleCode: `<!-- booking.html — Form đặt vé (HTML5 Form) -->
<form action="#" method="POST" class="p-4 border rounded">
  <label for="movie" class="form-label">Chọn phim *</label>
  <select id="movie" name="movie" class="form-select mb-3" required>
    <option value="">-- Chọn bộ phim --</option>
    <option value="doraemon">Doraemon Movie 2026</option>
    <!-- TODO: Thêm thêm 3 bộ phim khác tại đây -->
  </select>

  <!-- TODO: Thêm input type="date" chọn ngày chiếu và 2 radio chọn ghế Thường / VIP -->
  <button type="submit" class="btn btn-danger w-100">Xác nhận đặt vé</button>
</form>`
        },
        JSA: {
          title: 'Web Khám Phá Phim & Anime Dữ Liệu Thật (API)',
          summary: 'Ứng dụng xem danh sách phim/anime lấy trực tiếp từ TVMaze API hoặc Jikan Anime API (0 cần key), tìm kiếm realtime & lưu tủ phim yêu thích.',
          approach: 'Gọi API bằng fetch + async/await, render card động bằng DOM, truyền id qua URL sang trang chi tiết và lưu danh sách Watchlist vào localStorage.',
          knowledge: ['CSS Grid Responsive (Buổi 1)', 'Array/Object & DOM (Buổi 4)', 'Fetch API TVMaze/Jikan (Buổi 6)', 'Search, URLSearchParams & localStorage (Buổi 7)', 'Widget Gợi ý phim thông minh (Buổi 8)'],
          structure: 'cinema-jsa/\n├── index.html      (Danh sách + Tìm kiếm + Lọc)\n├── detail.html     (Chi tiết phim qua ?id=...)\n├── watchlist.html  (Tủ phim yêu thích)\n├── css/style.css\n└── js/\n    ├── main.js     (Fetch & Render)\n    └── detail.js   (Đọc URLSearchParams)',
          steps: [
            'Dựng khung tìm kiếm + lưới CSS Grid hiển thị poster phim.',
            'Viết hàm async fetchShows() gọi https://api.tvmaze.com/shows (hoặc https://api.jikan.moe/v4/top/anime).',
            'Lập trình ô tìm kiếm gọi endpoint /search và lọc theo thể loại.',
            'Tạo link detail.html?id=${movie.id} và đọc lại bằng new URLSearchParams(location.search).',
            'Thêm nút "Lưu yêu thích" ghi mảng ID vào localStorage + hiển thị ở watchlist.html.'
          ],
          sampleCode: `// js/main.js — Lấy dữ liệu phim thật không cần API Key
async function loadMovies() {
  try {
    const res = await fetch('https://api.tvmaze.com/shows');
    const movies = await res.json();
    const grid = document.querySelector('#movieGrid');

    // TODO: Dùng .slice(0, 20).map(...) tạo HTML card có ảnh, tên, điểm rating
    // và gắn link tới detail.html?id=\${m.id}
    grid.innerHTML = movies.slice(0, 8).map(m => \`
      <div class="movie-card">
        <img src="\${m.image?.medium || ''}" alt="\${m.name}" />
        <h4>\${m.name}</h4>
      </div>
    \`).join('');
  } catch (err) {
    console.error('Lỗi tải phim:', err);
  }
}
loadMovies();`
        },
        JSI: {
          title: 'Cộng Đồng Review Phim & Phòng Thảo Luận Realtime',
          summary: 'Nền tảng đánh giá phim có tài khoản Google/Email, người dùng đăng bài review kèm ảnh poster (Cloudinary) và bình luận trực tiếp theo thời gian thực.',
          approach: 'Tách module Firebase v11 (Auth + Firestore), dùng addDoc/onSnapshot cho bài review & bình luận live, kết hợp Cloudinary Unsigned Upload cho ảnh bìa.',
          knowledge: ['ES Modules & GitHub (Buổi 1)', 'Firebase Auth Email/Google (Buổi 4)', 'Firestore CRUD & onSnapshot Realtime (Buổi 5)', 'Cloudinary Upload ảnh (Buổi 5)', 'Security Rules & Deploy Vercel (Buổi 13)'],
          structure: 'cinema-jsi/\n├── index.html\n├── review.html     (Đăng review + Upload ảnh)\n├── auth.html       (Đăng nhập Email/Google)\n└── js/\n    ├── firebase.js (Cấu hình Modular SDK)\n    ├── auth.js     (Quản lý user)\n    └── reviews.js  (CRUD + onSnapshot)',
          steps: [
            'Thiết kế 2 collections Firestore: reviews (title, rating, imageUrl, authorId) và comments.',
            'Xây dựng luồng Đăng nhập Email & Google bằng signInWithPopup + onAuthStateChanged.',
            'Làm form đăng Review: upload ảnh lên Cloudinary trước để lấy secure_url, sau đó lưu vào Firestore bằng addDoc.',
            'Dùng onSnapshot để bình luận mới xuất hiện ngay lập tức mà không cần tải lại trang.',
            'Cho phép chính tác giả Sửa/Xóa review của mình (kiểm tra user.uid === review.authorId).'
          ],
          sampleCode: `// js/reviews.js — Lắng nghe bài review Realtime (Firebase v11)
import { db } from './firebase.js';
import { collection, query, orderBy, onSnapshot } from 'https://www.gstatic.com/firebasejs/11.0.0/firebase-firestore.js';

const q = query(collection(db, 'reviews'), orderBy('createdAt', 'desc'));
onSnapshot(q, (snapshot) => {
  const list = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  // TODO: Gọi hàm renderReviews(list) để cập nhật danh sách ra giao diện
  // TODO: Nếu currentUser?.uid === item.authorId thì hiện nút Xóa
  console.log('Reviews realtime:', list.length);
});`
        }
      }
    },
    {
      id: 'tech-fashion-store',
      icon: '🛒',
      category: 'Thương mại',
      theme: 'Cửa Hàng Công Nghệ & Thời Trang',
      tags: ['shop', 'store', 'ecommerce', 'giỏ hàng', 'dummyjson', 'thanh toán'],
      levels: {
        JSB: {
          title: 'Website Cửa Hàng Sneaker / Gear + Trang Thanh Toán',
          summary: 'Website bán hàng đa trang gồm Trang chủ khuyến mãi, Danh mục sản phẩm, Chi tiết sản phẩm và Biểu mẫu thanh toán Marketplace.',
          approach: 'Sử dụng Bootstrap 5 Grid, Badge giảm giá, bố cục 2 cột cho trang Checkout (Form bên trái, Tóm tắt giỏ hàng bên phải).',
          knowledge: ['HTML5 đa trang (Buổi 2)', 'Box Model & Hover CSS (Buổi 3)', 'Bootstrap 5 Navbar/Card (Buổi 6–7)', 'HTML5 Checkout Form (Buổi 8)'],
          structure: 'store-jsb/\n├── index.html      (Banner + Sản phẩm nổi bật)\n├── products.html   (Danh mục sản phẩm)\n├── checkout.html   (Form thanh toán 2 cột)\n└── style.css',
          steps: [
            'Thiết kế Header có logo, menu danh mục và nút giỏ hàng.',
            'Dựng khu vực sản phẩm bán chạy với giá gốc gạch ngang & giá khuyến mãi.',
            'Tạo trang checkout.html gồm 4 phần: Người nhận, Địa chỉ (<select>), Thanh toán (radio COD/Bank), Điều khoản (checkbox).',
            'Tối ưu màu chủ đạo nhất quán (60% trắng – 30% xám – 10% đỏ nổi bật).'
          ],
          sampleCode: `<!-- Card sản phẩm chuẩn Bootstrap 5 -->
<div class="col-6 col-md-3">
  <div class="card h-100 shadow-sm">
    <img src="assets/shoe.jpg" class="card-img-top" alt="Sneaker" />
    <div class="card-body">
      <span class="badge text-bg-danger mb-1">-20%</span>
      <h6 class="card-title">Sneaker MindX Pro</h6>
      <p class="text-danger fw-bold mb-2">890.000đ</p>
      <!-- TODO: Thêm link nút "Mua ngay" dẫn sang checkout.html -->
    </div>
  </div>
</div>`
        },
        JSA: {
          title: 'Web Shop Thông Minh Có Giỏ Hàng LocalStorage & API',
          summary: 'Cửa hàng lấy danh sách sản phẩm thật từ DummyJSON API, hỗ trợ tìm kiếm, lọc theo danh mục, thêm/xóa giỏ hàng và tính tổng tiền tự động.',
          approach: 'Fetch dữ liệu từ https://dummyjson.com/products, quản lý mảng cart trong localStorage và cập nhật số lượng trên icon giỏ hàng tức thì.',
          knowledge: ['CSS Grid (Buổi 1)', 'Array methods & DOM (Buổi 4)', 'Fetch DummyJSON API (Buổi 6)', 'localStorage Giỏ hàng & tính tổng (Buổi 7)'],
          structure: 'store-jsa/\n├── index.html\n├── cart.html\n├── style.css\n└── js/\n    ├── products.js\n    └── cart.js',
          steps: [
            'Gọi https://dummyjson.com/products?limit=24 hiển thị sản phẩm kèm giá & đánh giá sao.',
            'Tạo bộ lọc danh mục (smartphones, laptops, shoes...) và ô tìm kiếm realtime.',
            'Viết hàm addToCart(product) kiểm tra trùng ID để tăng quantity, lưu vào localStorage.',
            'Ở trang cart.html, hiển thị bảng sản phẩm, nút +/- số lượng, nút Xóa và tính tổng tiền bằng reduce().'
          ],
          sampleCode: `// js/cart.js — Thêm sản phẩm vào giỏ hàng LocalStorage
function addToCart(product) {
  const cart = JSON.parse(localStorage.getItem('mindx_cart') || '[]');
  const existing = cart.find(item => item.id === product.id);

  if (existing) {
    existing.qty += 1;
  } else {
    // TODO: Push object { id, title, price, thumbnail, qty: 1 } vào mảng cart
  }
  localStorage.setItem('mindx_cart', JSON.stringify(cart));
  // TODO: Gọi hàm updateCartBadge() để cập nhật số trên icon giỏ hàng
}`
        },
        JSI: {
          title: 'Sàn Thương Mại Mini Full-stack (Có Admin Đăng Sản Phẩm)',
          summary: 'Shop hoàn chỉnh: Khách hàng đăng nhập đặt đơn lưu lên Firestore; tài khoản Admin có trang riêng để đăng sản phẩm mới (upload ảnh Cloudinary) & duyệt đơn.',
          approach: 'Phân quyền user/admin theo trường role trong Firestore, quản lý 2 collections products & orders, upload ảnh sản phẩm trực tiếp qua Cloudinary.',
          knowledge: ['ES Modules (Buổi 1)', 'Firebase Auth & Phân quyền (Buổi 4)', 'Firestore CRUD products/orders (Buổi 5)', 'Cloudinary Unsigned Upload (Buổi 5)'],
          structure: 'store-jsi/\n├── index.html      (Cửa hàng)\n├── orders.html     (Lịch sử đơn của khách)\n├── admin.html      (Thêm/Sửa/Xóa SP)\n└── js/\n    ├── firebase.js\n    ├── cloudinary.js\n    └── store.js',
          steps: [
            'Tạo collection products và orders trên Firestore.',
            'Dựng trang admin.html cho phép thêm sản phẩm mới (chọn file ảnh → upload Cloudinary → lưu URL vào Firestore).',
            'Khách đăng nhập đặt hàng sẽ lưu đơn vào orders kèm userId và trạng thái "Chờ xác nhận".',
            'Hiển thị lịch sử đơn hàng realtime ở trang orders.html.'
          ],
          sampleCode: `// js/cloudinary.js — Upload ảnh sản phẩm miễn phí 0đ
export async function uploadProductImage(file) {
  const formData = new FormData();
  formData.append('file', file);
  formData.append('upload_preset', 'YOUR_UNSIGNED_PRESET'); // TODO: Điền preset Cloudinary của em

  const res = await fetch('https://api.cloudinary.com/v1_1/YOUR_CLOUD_NAME/image/upload', {
    method: 'POST',
    body: formData
  });
  const data = await res.json();
  return data.secure_url; // Link ảnh thật để lưu vào Firestore!
}`
        }
      }
    },
    {
      id: 'foodie-recipe',
      icon: '🍜',
      category: 'Ẩm thực',
      theme: 'Sổ Tay Ẩm Thực & Công Thức Nấu Ăn',
      tags: ['ẩm thực', 'nấu ăn', 'food', 'recipe', 'themealdb', 'món ăn'],
      levels: {
        JSB: {
          title: 'Blog Ẩm Thực Việt Nam & Gửi Công Thức',
          summary: 'Website giới thiệu các món ăn đặc sản 3 miền, hướng dẫn từng bước chế biến và form đóng góp công thức nấu ăn của độc giả.',
          approach: 'Thiết kế tạp chí ẩm thực tone sáng ấm áp, dùng Typography phân cấp rõ ràng giữa tiêu đề món, danh sách nguyên liệu (<ul>) và các bước nấu (<ol>).',
          knowledge: ['Thẻ danh sách ul/ol & hình ảnh (Buổi 2)', 'Typography & Phân cấp bố cục (Buổi 7)', 'Bootstrap Grid & Tabs (Buổi 6)', 'HTML5 Form đóng góp món (Buổi 8)'],
          structure: 'foodie-jsb/\n├── index.html\n├── recipe-pho.html\n├── submit.html     (Form gửi công thức)\n└── style.css',
          steps: [
            'Dựng Hero section với ảnh món ăn đẹp và thanh điều hướng 3 miền (Bắc – Trung – Nam).',
            'Thiết kế trang chi tiết món ăn chia 2 cột: Trái là Nguyên liệu (<ul>), Phải là Cách làm (<ol>).',
            'Tạo trang submit.html có form nhập Tên món, Thời gian nấu (number), Độ khó (radio), Công thức (textarea).'
          ],
          sampleCode: `<!-- submit.html — Form chia sẻ công thức -->
<form action="#" method="POST">
  <div class="mb-3">
    <label for="dishName" class="form-label">Tên món ăn *</label>
    <input type="text" id="dishName" name="dishName" class="form-control" required />
  </div>
  <!-- TODO: Thêm input type="number" cho Thời gian nấu (phút) -->
  <!-- TODO: Thêm textarea nhập Nguyên liệu & Các bước thực hiện -->
  <button type="submit" class="btn btn-danger">Gửi công thức</button>
</form>`
        },
        JSA: {
          title: 'Tra Cứu Món Ăn Quốc Tế (TheMealDB API) & Sổ Yêu Thích',
          summary: 'Tìm kiếm hàng trăm công thức nấu ăn thật theo tên nguyên liệu/món ăn từ TheMealDB API, xem chi tiết cách làm + video YouTube và lưu vào Sổ tay cá nhân.',
          approach: 'Gọi API https://www.themealdb.com/api/json/v1/1/search.php?s=... kết hợp nút "Hôm nay ăn gì?" (endpoint random.php) siêu thú vị.',
          knowledge: ['CSS Grid (Buổi 1)', 'Fetch API TheMealDB (Buổi 6)', 'DOM & URLSearchParams (Buổi 7)', 'LocalStorage lưu món yêu thích (Buổi 7)'],
          structure: 'foodie-jsa/\n├── index.html      (Tìm món + Nút Random)\n├── meal.html       (Chi tiết nguyên liệu)\n├── style.css\n└── js/app.js',
          steps: [
            'Tạo thanh tìm kiếm món ăn + nút "🎲 Hôm nay ăn gì?" gọi /random.php.',
            'Hiển thị danh sách món ăn trả về từ meals array, xử lý trường hợp không tìm thấy món.',
            'Ở trang chi tiết, dùng vòng lặp for (1 → 20) gom các cặp strIngredient1..20 + strMeasure1..20.',
            'Thêm nút "❤️ Lưu công thức" vào localStorage.'
          ],
          sampleCode: `// js/app.js — Tìm món ăn thật từ TheMealDB (0-Key)
async function searchMeals(keyword) {
  const url = \`https://www.themealdb.com/api/json/v1/1/search.php?s=\${encodeURIComponent(keyword)}\`;
  const res = await fetch(url);
  const data = await res.json();

  if (!data.meals) {
    // TODO: Hiển thị thông báo "Không tìm thấy món ăn phù hợp" ra giao diện
    return;
  }
  // TODO: Render data.meals ra lưới CSS Grid
}`
        },
        JSI: {
          title: 'Mạng Xã Hội Chia Sẻ Công Thức Nấu Ăn (CookPad Mini)',
          summary: 'Người dùng đăng nhập, tự đăng món ăn kèm ảnh chụp thành phẩm (Cloudinary), thả tim realtime và bình luận trao đổi kinh nghiệm bếp núc.',
          approach: 'Kết hợp Firebase Auth + Firestore (collection recipes) + Cloudinary upload ảnh + onSnapshot cập nhật lượt tim & bình luận trực tiếp.',
          knowledge: ['ES Modules (Buổi 1)', 'Firebase Auth (Buổi 4)', 'Firestore CRUD & Realtime (Buổi 5)', 'Cloudinary Upload (Buổi 5)'],
          structure: 'foodie-jsi/\n├── index.html\n├── create.html     (Đăng món + Upload ảnh)\n├── profile.html    (Bếp của tôi)\n└── js/\n    ├── firebase.js\n    └── recipes.js',
          steps: [
            'Thiết kế collection recipes: title, category, ingredients, steps, imageUrl, likesCount, authorUid.',
            'Làm chức năng đăng công thức mới có xem trước ảnh upload trước khi gửi lên Cloudinary.',
            'Tạo bộ lọc theo loại món (Món chính / Ăn vặt / Đồ uống) bằng truy vấn where() của Firestore.',
            'Lập trình nút Thả tim dùng increment(1) của Firestore.'
          ],
          sampleCode: `// js/recipes.js — Tăng lượt thả tim trên Firestore
import { db } from './firebase.js';
import { doc, updateDoc, increment } from 'https://www.gstatic.com/firebasejs/11.0.0/firebase-firestore.js';

export async function likeRecipe(recipeId) {
  const ref = doc(db, 'recipes', recipeId);
  // TODO: Kiểm tra người dùng đã đăng nhập chưa trước khi cho thả tim
  await updateDoc(ref, { likesCount: increment(1) });
}`
        }
      }
    },
    {
      id: 'game-pokedex',
      icon: '🎮',
      category: 'Game',
      theme: 'Thư Viện Game & Pokédex Tương Tác',
      tags: ['game', 'pokemon', 'pokeapi', 'pokedex', 'gaming', 'esports'],
      levels: {
        JSB: {
          title: 'Trang Wiki Nhân Vật Game / Pokédex Tĩnh',
          summary: 'Website giới thiệu các tựa game hoặc nhân vật Pokémon yêu thích kèm bảng chỉ số sức mạnh, màu sắc phân loại hệ và form bình chọn nhân vật hot.',
          approach: 'Dùng CSS Positioning đặt badge hệ nhân vật trên góc ảnh, Bootstrap Progress Bar hiển thị thanh máu (HP) / tấn công (ATK).',
          knowledge: ['CSS Positioning (Buổi 4)', 'Flexbox & Responsive (Buổi 5)', 'Bootstrap Progress Bar & Card (Buổi 6–7)', 'HTML5 Form bình chọn (Buổi 8)'],
          structure: 'game-jsb/\n├── index.html\n├── characters.html\n├── vote.html\n└── style.css',
          steps: [
            'Thiết kế trang chủ theo tone đậm chất Gaming với banner nổi bật.',
            'Dựng thẻ nhân vật dùng position: relative/absolute gắn nhãn hệ (Fire, Water, Electric...).',
            'Dùng thanh tiến trình hiển thị chỉ số HP, Attack, Speed.',
            'Tạo form bình chọn nhân vật yêu thích nhất tuần.'
          ],
          sampleCode: `<!-- Thẻ nhân vật có nhãn hệ dùng Position -->
<div class="char-card position-relative p-3 border rounded">
  <span class="badge text-bg-warning position-absolute top-0 end-0 m-2">Electric</span>
  <img src="assets/pikachu.png" class="w-100" alt="Pikachu" />
  <h5 class="mt-2">Pikachu</h5>
  <!-- TODO: Thêm 2 thanh Bootstrap .progress cho chỉ số HP và Speed -->
</div>`
        },
        JSA: {
          title: 'Từ Điển Pokédex Live (PokeAPI) & Xây Dựng Đội Hình',
          summary: 'Lấy dữ liệu hàng trăm Pokémon thật từ PokeAPI (ảnh chính thức, hệ, chỉ số), lọc theo hệ, tìm theo tên và chọn tối đa 6 Pokémon vào Đội hình cá nhân (localStorage).',
          approach: 'Gọi https://pokeapi.co/api/v2/pokemon?limit=40 rồi dùng Promise.all fetch chi tiết từng con, render thẻ động và lưu đội hình 6 con.',
          knowledge: ['CSS Grid (Buổi 1)', 'Array/Object & DOM (Buổi 4)', 'Fetch PokeAPI & async/await (Buổi 6)', 'LocalStorage quản lý Đội hình 6 slot (Buổi 7)'],
          structure: 'game-jsa/\n├── index.html\n├── team.html       (Đội hình 6 Pokémon)\n├── style.css\n└── js/pokedex.js',
          steps: [
            'Gọi PokeAPI lấy danh sách 30 Pokémon đầu tiên và ảnh artwork sắc nét.',
            'Lập trình thanh tìm kiếm nhanh theo tên hoặc số thứ tự (#025).',
            'Tạo nút "+ Thêm vào đội" kiểm tra điều kiện đội hình không quá 6 Pokémon, lưu localStorage.',
            'Hiển thị tổng sức mạnh (Total Stats) của đội hình ở team.html.'
          ],
          sampleCode: `// js/pokedex.js — Gọi PokeAPI miễn phí 0-Key
async function fetchPokemon(nameOrId) {
  const res = await fetch(\`https://pokeapi.co/api/v2/pokemon/\${nameOrId}\`);
  const p = await res.json();
  return {
    id: p.id,
    name: p.name,
    image: p.sprites.other['official-artwork'].front_default,
    types: p.types.map(t => t.type.name)
    // TODO: Lấy thêm chỉ số HP từ p.stats[0].base_stat
  };
}`
        },
        JSI: {
          title: 'Cổng Cộng Đồng Game Thủ & Bảng Xếp Hạng Đánh Giá',
          summary: 'Web đánh giá game có đăng nhập Google, người chơi đăng bài review/screenshot game (Cloudinary), chấm điểm sao và chat tìm đồng đội (LFG) realtime.',
          approach: 'Firestore lưu bài viết game + phòng chat LFG realtime bằng onSnapshot, phân loại theo nền tảng (PC / Mobile / Console).',
          knowledge: ['ES Modules & ES6+ (Buổi 1–2)', 'Firebase Auth Google (Buổi 4)', 'Firestore CRUD + Realtime Chat (Buổi 5)', 'Cloudinary Screenshot Upload (Buổi 5)'],
          structure: 'game-jsi/\n├── index.html\n├── lfg-chat.html   (Phòng tìm đồng đội realtime)\n├── post-game.html\n└── js/\n    ├── firebase.js\n    └── chat.js',
          steps: [
            'Dựng luồng đăng nhập Google để lấy tên & avatar người chơi.',
            'Tạo trang đăng review game kèm upload screenshot lên Cloudinary.',
            'Xây dựng phòng chat tìm đồng đội realtime (onSnapshot) hiển thị tin nhắn mới tức thì.',
            'Thêm bộ lọc game theo điểm đánh giá trung bình cao nhất.'
          ],
          sampleCode: `// js/chat.js — Gửi tin nhắn tìm đồng đội Realtime
import { db } from './firebase.js';
import { collection, addDoc, serverTimestamp } from 'https://www.gstatic.com/firebasejs/11.0.0/firebase-firestore.js';

export async function sendLfgMessage(user, text) {
  if (!text.trim()) return;
  // TODO: Gọi addDoc(collection(db, 'lfg_messages'), { uid, name, text, createdAt: serverTimestamp() })
}`
        }
      }
    },
    {
      id: 'music-podcast',
      icon: '🎵',
      category: 'Âm nhạc',
      theme: 'Trình Phát Nhạc & Podcast Học Tập',
      tags: ['nhạc', 'music', 'podcast', 'lofi', 'audio', 'playlist'],
      levels: {
        JSB: {
          title: 'Giao Diện Web Nghe Nhạc Lo-fi & Danh Sách Playlist',
          summary: 'Website giới thiệu các playlist nhạc tập trung học bài, trang tiểu sử nghệ sĩ yêu thích và form yêu cầu bài hát mới.',
          approach: 'Thiết kế layout thanh bên (Sidebar) + khu vực danh sách bài hát gọn gàng bằng Flexbox & Bootstrap, nhúng thẻ <audio controls> HTML5.',
          knowledge: ['HTML5 đa trang & thẻ audio (Buổi 2)', 'Flexbox Sidebar Layout (Buổi 5)', 'Bootstrap Card & Table (Buổi 6–7)', 'HTML5 Form yêu cầu bài hát (Buổi 8)'],
          structure: 'music-jsb/\n├── index.html\n├── artist.html\n├── request.html\n└── style.css',
          steps: [
            'Chia bố cục 2 phần bằng Flexbox: Sidebar menu bên trái + Nội dung Playlist bên phải.',
            'Nhúng nhạc mẫu bằng thẻ <audio controls src="..."></audio> cho mỗi bài.',
            'Tạo trang request.html để người nghe gửi tên bài hát & thể loại yêu thích.'
          ],
          sampleCode: `<!-- Thẻ bài hát kèm trình phát HTML5 Audio -->
<div class="d-flex align-items-center justify-content-between p-3 border rounded mb-2">
  <div>
    <h6 class="mb-0">Lofi Rain Study Beat</h6>
    <small class="text-secondary">MindX Chill • 03:20</small>
  </div>
  <!-- TODO: Thêm thẻ <audio controls> trỏ tới file nhạc mp3 mẫu -->
</div>`
        },
        JSA: {
          title: 'Trình Phát Nhạc Tương Tác (Play/Pause/Next) & Playlist Cá Nhân',
          summary: 'Ứng dụng nghe nhạc thật có nút Play/Pause/Next/Prev, thanh tua thời gian, âm thanh nền học tập (Mưa/Quán cà phê) và tạo Playlist yêu thích lưu LocalStorage.',
          approach: 'Điều khiển đối tượng new Audio() bằng JavaScript DOM, lắng nghe sự kiện timeupdate để chạy thanh tiến trình và lưu mảng bài yêu thích.',
          knowledge: ['Array of Objects danh sách nhạc (Buổi 4)', 'DOM Events & HTMLAudioElement (Buổi 4–5)', 'LocalStorage Playlist (Buổi 7)', 'Tìm kiếm bài hát realtime (Buổi 7)'],
          structure: 'music-jsa/\n├── index.html\n├── style.css\n└── js/\n    ├── songs.js    (Mảng dữ liệu bài hát)\n    └── player.js   (Logic Play/Pause/Next)',
          steps: [
            'Tạo mảng songs chứa title, artist, cover, audioUrl.',
            'Viết hàm loadSong(index) cập nhật ảnh đĩa xoay, tên bài và audio.src.',
            'Lập trình 3 nút Prev / Play-Pause / Next và tự chuyển bài khi audio kết thúc (ended).',
            'Thêm nút Tim ❤️ lưu danh sách bài yêu thích vào localStorage.'
          ],
          sampleCode: `// js/player.js — Điều khiển Play / Pause bằng JavaScript
const audio = document.querySelector('#audioPlayer');
const btnPlay = document.querySelector('#btnPlay');
let isPlaying = false;

btnPlay.addEventListener('click', () => {
  if (isPlaying) {
    audio.pause();
    btnPlay.textContent = '▶ Phát';
  } else {
    audio.play();
    btnPlay.textContent = '⏸ Tạm dừng';
  }
  isPlaying = !isPlaying;
  // TODO: Thêm class CSS quay đĩa nhạc khi isPlaying === true
});`
        },
        JSI: {
          title: 'Nền Tảng Chia Sẻ Podcast & Bình Luận Theo Thời Gian Thực',
          summary: 'Web Podcast cho phép tác giả đăng nhập, tải ảnh bìa (Cloudinary) & link audio lên Firestore, người nghe lưu playlist đồng bộ theo tài khoản và thảo luận live.',
          approach: 'Quản lý tập Podcast trong Firestore, đồng bộ danh sách yêu thích theo user.uid và tích hợp khung thảo luận onSnapshot bên dưới trình phát.',
          knowledge: ['ES Modules (Buổi 1)', 'Firebase Auth (Buổi 4)', 'Firestore CRUD + onSnapshot (Buổi 5)', 'Cloudinary Cover Upload (Buổi 5)'],
          structure: 'music-jsi/\n├── index.html\n├── upload.html\n└── js/\n    ├── firebase.js\n    └── podcasts.js',
          steps: [
            'Tạo collection podcasts (title, host, coverUrl, audioUrl, category, plays).',
            'Làm trang upload.html cho phép user đã đăng nhập tạo tập podcast mới.',
            'Lưu danh sách tập yêu thích vào subcollection hoặc mảng favorites theo tài khoản.',
            'Tạo khung bình luận realtime dưới mỗi tập podcast.'
          ],
          sampleCode: `// js/podcasts.js — Thêm tập Podcast mới lên Firestore
import { db } from './firebase.js';
import { collection, addDoc, serverTimestamp } from 'https://www.gstatic.com/firebasejs/11.0.0/firebase-firestore.js';

export async function createPodcast(data, user) {
  // TODO: Kiểm tra đủ title, coverUrl, audioUrl trước khi lưu
  return await addDoc(collection(db, 'podcasts'), {
    ...data,
    authorId: user.uid,
    createdAt: serverTimestamp()
  });
}`
        }
      }
    },
    {
      id: 'book-library',
      icon: '📚',
      category: 'Giáo dục',
      theme: 'Thư Viện Sách & Tóm Tắt Tri Thức',
      tags: ['sách', 'book', 'thư viện', 'openlibrary', 'đọc sách', 'học tập'],
      levels: {
        JSB: {
          title: 'Website Giới Thiệu Sách Hay & Form Đăng Ký Mượn Sách',
          summary: 'Thư viện sách học đường giới thiệu các đầu sách hay theo chủ đề (Khoa học, Kỹ năng, Văn học) và biểu mẫu đăng ký mượn sách trực tuyến.',
          approach: 'Dùng Bootstrap Grid hiển thị kệ sách gọn đẹp, Typography dễ đọc cho phần trích dẫn hay và Form mượn sách có chọn ngày trả.',
          knowledge: ['HTML5 đa trang (Buổi 2)', 'Typography & UI (Buổi 7)', 'Bootstrap Card & Modal (Buổi 6–7)', 'HTML5 Form mượn sách (Buổi 8)'],
          structure: 'book-jsb/\n├── index.html\n├── book-detail.html\n├── borrow.html\n└── style.css',
          steps: [
            'Dựng trang chủ có thanh danh mục sách và khu vực "Sách khuyên đọc tuần này".',
            'Tạo trang chi tiết sách gồm ảnh bìa, tác giả, số trang & 3 bài học rút ra.',
            'Tạo trang borrow.html có form nhập Họ tên, Lớp, Chọn sách (<select>), Ngày mượn/trả.'
          ],
          sampleCode: `<!-- borrow.html — Form đăng ký mượn sách -->
<form action="#" method="POST">
  <label for="studentName" class="form-label">Họ tên học sinh *</label>
  <input type="text" id="studentName" name="studentName" class="form-control mb-3" required />
  <!-- TODO: Thêm <select> chọn tên sách và <input type="date"> chọn ngày mượn -->
  <button type="submit" class="btn btn-danger">Đăng ký mượn</button>
</form>`
        },
        JSA: {
          title: 'Tra Cứu Sách Toàn Cầu (OpenLibrary API) & Kệ Sách Của Tôi',
          summary: 'Tìm kiếm hàng triệu đầu sách thật từ OpenLibrary API (0-key), xem ảnh bìa, năm xuất bản và quản lý trạng thái đọc (Muốn đọc / Đang đọc / Đã xong) bằng LocalStorage.',
          approach: 'Gọi https://openlibrary.org/search.json?q=... lấy thông tin sách & ảnh bìa, lưu kệ sách cá nhân vào localStorage kèm tiến độ trang đã đọc.',
          knowledge: ['CSS Grid (Buổi 1)', 'Fetch OpenLibrary API (Buổi 6)', 'Array filter/map & DOM (Buổi 4)', 'LocalStorage quản lý Kệ sách (Buổi 7)'],
          structure: 'book-jsa/\n├── index.html      (Tìm sách API)\n├── shelf.html      (Kệ sách của tôi)\n└── js/books.js',
          steps: [
            'Viết hàm tìm kiếm sách gọi OpenLibrary API theo từ khóa người dùng nhập.',
            'Lấy ảnh bìa từ https://covers.openlibrary.org/b/id/${doc.cover_i}-M.jpg.',
            'Thêm nút "Lưu vào kệ" với 3 trạng thái: Muốn đọc, Đang đọc, Đã đọc xong.',
            'Ở shelf.html, hiển thị thống kê số sách đã đọc xong bằng filter().'
          ],
          sampleCode: `// js/books.js — Gọi OpenLibrary API miễn phí 0-Key
async function searchBooks(query) {
  const res = await fetch(\`https://openlibrary.org/search.json?q=\${encodeURIComponent(query)}&limit=12\`);
  const data = await res.json();
  // TODO: Lặp qua data.docs lấy title, author_name?.[0], first_publish_year và cover_i
  return data.docs;
}`
        },
        JSI: {
          title: 'CLB Đọc Sách Online & Trao Đổi Sách Cũ Học Đường',
          summary: 'Nền tảng cho phép học sinh đăng nhập, đăng tóm tắt sách hoặc sách muốn trao đổi (upload ảnh bìa Cloudinary) và bình luận mượn/đổi sách realtime.',
          approach: 'Firebase Auth + Firestore lưu bài đăng sách kèm trạng thái "Còn sách / Đã trao đổi" + Cloudinary upload ảnh chụp sách thật.',
          knowledge: ['ES Modules (Buổi 1)', 'Firebase Auth (Buổi 4)', 'Firestore CRUD + Filter where() (Buổi 5)', 'Cloudinary Upload (Buổi 5)'],
          structure: 'book-jsi/\n├── index.html\n├── post-book.html\n└── js/\n    ├── firebase.js\n    └── library.js',
          steps: [
            'Tạo collection books (title, author, summary, imageUrl, status, ownerUid).',
            'Làm trang đăng sách có upload ảnh bìa thật qua Cloudinary.',
            'Cho phép chủ sách cập nhật trạng thái từ "Còn sách" sang "Đã trao đổi" bằng updateDoc.',
            'Thêm tính năng lọc sách theo trạng thái & bình luận hỏi mượn realtime.'
          ],
          sampleCode: `// js/library.js — Cập nhật trạng thái sách bằng updateDoc
import { db } from './firebase.js';
import { doc, updateDoc } from 'https://www.gstatic.com/firebasejs/11.0.0/firebase-firestore.js';

export async function markAsExchanged(bookId) {
  // TODO: Gọi updateDoc(doc(db, 'books', bookId), { status: 'exchanged' })
}`
        }
      }
    },
    {
      id: 'travel-weather',
      icon: '✈️',
      category: 'Du lịch',
      theme: 'Cẩm Nang Du Lịch & Dự Báo Thời Tiết',
      tags: ['du lịch', 'travel', 'thời tiết', 'weather', 'open-meteo', 'việt nam'],
      levels: {
        JSB: {
          title: 'Website Quảng Bá Du Lịch Việt Nam & Đặt Tour',
          summary: 'Website giới thiệu các điểm đến nổi tiếng (Hà Nội, Đà Nẵng, Phú Quốc, Đà Lạt), lịch trình gợi ý 3 ngày 2 đêm và form tư vấn đặt tour.',
          approach: 'Dùng ảnh phong cảnh chất lượng cao, Bootstrap Carousel & Accordion cho lịch trình từng ngày, Form đăng ký tư vấn có chọn điểm đến & số người.',
          knowledge: ['HTML5 đa trang (Buổi 2)', 'Flexbox & Responsive (Buổi 5)', 'Bootstrap Accordion & Carousel (Buổi 6–7)', 'HTML5 Form đặt tour (Buổi 8)'],
          structure: 'travel-jsb/\n├── index.html\n├── danang.html\n├── booking.html\n└── style.css',
          steps: [
            'Tạo Hero Banner toàn màn hình giới thiệu vẻ đẹp Việt Nam.',
            'Chia thẻ điểm đến nổi bật kèm giá tour tham khảo và thời điểm đẹp nhất.',
            'Tạo trang booking.html có chọn điểm đến (<select>), số hành khách (number), ngày khởi hành (date).'
          ],
          sampleCode: `<!-- Accordion lịch trình du lịch ngày 1, 2 -->
<div class="accordion" id="tripPlan">
  <div class="accordion-item">
    <h2 class="accordion-header">
      <button class="accordion-button" data-bs-toggle="collapse" data-bs-target="#day1">
        Ngày 1: Khám phá Cầu Rồng & Biển Mỹ Khê
      </button>
    </h2>
    <!-- TODO: Thêm div.accordion-collapse chứa nội dung chi tiết Ngày 1 -->
  </div>
</div>`
        },
        JSA: {
          title: 'Ứng Dụng Dự Báo Thời Tiết Du Lịch (Open-Meteo API)',
          summary: 'Tra cứu thời tiết thực tế (nhiệt độ, tốc độ gió, dự báo 5 ngày) của bất kỳ thành phố nào bằng Open-Meteo API (0-key) kèm gợi ý trang phục nên mang theo.',
          approach: 'Gọi Open-Meteo Geocoding API đổi tên thành phố thành tọa độ (lat/lon), sau đó gọi Forecast API lấy nhiệt độ hiện tại & dự báo.',
          knowledge: ['CSS Grid (Buổi 1)', 'Async/Await gọi 2 API nối tiếp (Buổi 6)', 'DOM cập nhật icon thời tiết (Buổi 4)', 'LocalStorage lưu thành phố hay xem (Buổi 7)'],
          structure: 'travel-jsa/\n├── index.html\n├── style.css\n└── js/weather.js',
          steps: [
            'Tạo ô nhập tên thành phố (VD: Hanoi, Da Nang, Tokyo) và nút Xem thời tiết.',
            'Bước 1: Fetch tọa độ từ https://geocoding-api.open-meteo.com/v1/search?name=...',
            'Bước 2: Fetch thời tiết từ https://api.open-meteo.com/v1/forecast?latitude=...&longitude=...&current_weather=true.',
            'Viết hàm if/else gợi ý đồ cần mang (trên 30°C mang mũ/kem chống nắng, dưới 20°C mang áo khoác).'
          ],
          sampleCode: `// js/weather.js — Lấy thời tiết thật không cần API Key
async function getWeather(city) {
  const geo = await fetch(\`https://geocoding-api.open-meteo.com/v1/search?name=\${encodeURIComponent(city)}&count=1\`).then(r => r.json());
  if (!geo.results?.length) throw new Error('Không tìm thấy thành phố!');
  const { latitude, longitude, name } = geo.results[0];

  const w = await fetch(\`https://api.open-meteo.com/v1/forecast?latitude=\${latitude}&longitude=\${longitude}&current_weather=true\`).then(r => r.json());
  // TODO: Hiển thị name và w.current_weather.temperature ra giao diện
}`
        },
        JSI: {
          title: 'Nhật Ký Hành Trình & Lập Kế Hoạch Du Lịch Nhóm',
          summary: 'Thành viên đăng nhập, chia sẻ bài review địa điểm kèm ảnh check-in (Cloudinary), lưu danh sách địa điểm muốn đi và cùng nhau chỉnh sửa checklist đồ đạc realtime.',
          approach: 'Firestore lưu các chuyến đi (trips) & bài check-in (posts), dùng onSnapshot để cả nhóm tích chọn đồ mang theo đồng bộ tức thì.',
          knowledge: ['ES Modules (Buổi 1)', 'Firebase Auth (Buổi 4)', 'Firestore CRUD + Realtime Checklist (Buổi 5)', 'Cloudinary Check-in Photo (Buổi 5)'],
          structure: 'travel-jsi/\n├── index.html\n├── planner.html    (Checklist nhóm realtime)\n└── js/\n    ├── firebase.js\n    └── trips.js',
          steps: [
            'Xây dựng trang bản tin check-in địa điểm (upload ảnh thật qua Cloudinary).',
            'Tạo trang planner.html cho phép thêm/tích hoàn thành các mục chuẩn bị du lịch đồng bộ realtime.',
            'Cho phép lọc địa điểm theo miền (Bắc / Trung / Nam).'
          ],
          sampleCode: `// js/trips.js — Đánh dấu checklist đồ đạc Realtime
import { db } from './firebase.js';
import { doc, updateDoc } from 'https://www.gstatic.com/firebasejs/11.0.0/firebase-firestore.js';

export async function togglePackingItem(itemId, isPacked) {
  // TODO: Cập nhật trường packed: !isPacked trên collection 'packing_items'
}`
        }
      }
    },
    {
      id: 'study-productivity',
      icon: '💪',
      category: 'Học tập',
      theme: 'Trợ Lý Học Tập & Quản Lý Thời Gian',
      tags: ['học tập', 'pomodoro', 'todo', 'task', 'flashcard', 'study'],
      levels: {
        JSB: {
          title: 'Trang Thời Khóa Biểu & Góc Học Tập Cá Nhân',
          summary: 'Website lập thời khóa biểu tuần, tổng hợp link tài liệu học tập các môn và form đặt mục tiêu tuần mới.',
          approach: 'Sử dụng Bootstrap Table Responsive cho thời khóa biểu, thẻ màu phân loại môn học và Form tạo mục tiêu học tập.',
          knowledge: ['HTML5 Table & List (Buổi 2)', 'Color Theory phân màu môn học (Buổi 6)', 'Responsive Table (Buổi 5–6)', 'HTML5 Form mục tiêu (Buổi 8)'],
          structure: 'study-jsb/\n├── index.html      (Thời khóa biểu)\n├── resources.html  (Kho tài liệu)\n├── goals.html      (Form mục tiêu)\n└── style.css',
          steps: [
            'Dựng bảng thời khóa biểu Thứ 2 → Chủ nhật có màu sắc nổi bật cho từng môn.',
            'Tạo trang resources.html chia card link học Toán, Tiếng Anh, Lập trình.',
            'Tạo form đặt mục tiêu tuần gồm Tên mục tiêu, Môn học (<select>), Mức ưu tiên (radio).'
          ],
          sampleCode: `<!-- Bảng thời khóa biểu Responsive -->
<div class="table-responsive">
  <table class="table table-bordered text-center align-middle">
    <thead class="table-danger">
      <tr><th>Ca học</th><th>Thứ 2</th><th>Thứ 4</th><th>Thứ 6</th></tr>
    </thead>
    <tbody>
      <!-- TODO: Điền các dòng <tr> cho ca Sáng / Chiều / Tối -->
    </tbody>
  </table>
</div>`
        },
        JSA: {
          title: 'Ứng Dụng Pomodoro Timer + Quản Lý Việc Cần Làm (To-do)',
          summary: 'Đồng hồ đếm ngược Pomodoro 25 phút học / 5 phút nghỉ kèm danh sách công việc (Thêm, Tích xong, Xóa, Lọc) lưu bền vững trên LocalStorage.',
          approach: 'Dùng setInterval tạo đồng hồ đếm ngược, kết hợp mảng tasks lưu localStorage và tính phần trăm tiến độ hoàn thành trong ngày.',
          knowledge: ['DOM & setInterval (Buổi 4–5)', 'Array filter/map/find (Buổi 4)', 'LocalStorage lưu danh sách task (Buổi 7)', 'Dark/Light Mode toggle (Buổi 6)'],
          structure: 'study-jsa/\n├── index.html\n├── style.css\n└── js/\n    ├── timer.js    (Pomodoro 25:00)\n    └── tasks.js    (To-do + LocalStorage)',
          steps: [
            'Tạo giao diện đồng hồ 25:00 với 3 nút: Bắt đầu, Tạm dừng, Đặt lại.',
            'Viết logic đếm ngược mỗi giây bằng setInterval và phát âm thanh khi về 00:00.',
            'Xây dựng khung To-do List: thêm task mới, bấm checkbox gạch ngang task xong, xóa task.',
            'Lưu mảng tasks vào localStorage và tạo 3 nút lọc: Tất cả / Đang làm / Đã xong.'
          ],
          sampleCode: `// js/timer.js — Bộ đếm ngược Pomodoro 25 phút
let secondsLeft = 25 * 60;
let timerId = null;

function formatTime(sec) {
  const m = String(Math.floor(sec / 60)).padStart(2, '0');
  const s = String(sec % 60).padStart(2, '0');
  return \`\${m}:\${s}\`;
}
// TODO: Viết hàm startTimer() dùng setInterval giảm secondsLeft mỗi 1000ms`
        },
        JSI: {
          title: 'Nền Tảng Flashcard Học Từ Vựng & Quản Lý Tiến Độ Cloud',
          summary: 'Học sinh đăng nhập tạo bộ thẻ Flashcard (Mặt trước / Mặt sau), lật thẻ ôn bài, theo dõi số thẻ đã thuộc đồng bộ đa thiết bị trên Firestore.',
          approach: 'Lưu các bộ thẻ (decks) và thẻ con (cards) theo user.uid trên Firestore, thêm chế độ chia sẻ bộ thẻ công khai cho bạn cùng lớp.',
          knowledge: ['ES Modules (Buổi 1)', 'Firebase Auth (Buổi 4)', 'Firestore CRUD theo user.uid (Buổi 5)', 'UX Toast Notification & Flip Card (Buổi 9)'],
          structure: 'study-jsi/\n├── index.html      (Các bộ Flashcard)\n├── study.html      (Chế độ lật thẻ)\n└── js/\n    ├── firebase.js\n    └── flashcards.js',
          steps: [
            'Thiết kế collection decks (title, subject, isPublic, ownerUid, cards: [{front, back}]).',
            'Cho phép người dùng tạo bộ thẻ mới, thêm/xóa từng cặp câu hỏi – đáp án.',
            'Xây dựng chế độ học lật thẻ 3D (click để xem đáp án, bấm "Đã nhớ" / "Cần ôn lại").',
            'Lưu lịch sử điểm ôn tập lên Firestore theo tài khoản.'
          ],
          sampleCode: `// js/flashcards.js — Lấy bộ thẻ của riêng người dùng hiện tại
import { db } from './firebase.js';
import { collection, query, where, getDocs } from 'https://www.gstatic.com/firebasejs/11.0.0/firebase-firestore.js';

export async function getMyDecks(uid) {
  const q = query(collection(db, 'decks'), where('ownerUid', '==', uid));
  const snap = await getDocs(q);
  // TODO: Trả về mảng { id: d.id, ...d.data() }
  return snap.docs.map(d => ({ id: d.id, ...d.data() }));
}`
        }
      }
    },
    {
      id: 'pet-lover',
      icon: '🐾',
      category: 'Cộng đồng',
      theme: 'Cộng Đồng Yêu Thú Cưng & Nhận Nuôi',
      tags: ['thú cưng', 'pet', 'dog', 'cat', 'chó', 'mèo', 'nhận nuôi'],
      levels: {
        JSB: {
          title: 'Website Trạm Cứu Hộ & Nhận Nuôi Thú Cưng',
          summary: 'Nâng cấp từ dự án Dog Lover: giới thiệu các bé chó/mèo đang tìm chủ, cẩm nang chăm sóc cơ bản và biểu mẫu đăng ký nhận nuôi.',
          approach: 'Sử dụng Bootstrap Card, hình ảnh bo tròn thân thiện, màu sắc ấm áp và Form đăng ký nhận nuôi có đầy đủ câu hỏi cam kết.',
          knowledge: ['HTML5 & Bootstrap 5 (Buổi 6–7)', 'Color Theory & Typography (Buổi 6–7)', 'Responsive Grid (Buổi 5)', 'HTML5 Form nhận nuôi (Buổi 8)'],
          structure: 'pet-jsb/\n├── index.html\n├── adopt.html      (Form đăng ký nhận nuôi)\n├── care-guide.html\n└── style.css',
          steps: [
            'Thiết kế trang chủ giới thiệu sứ mệnh trạm cứu hộ và 6 hồ sơ chó/mèo.',
            'Tạo trang care-guide.html hướng dẫn tiêm phòng & dinh dưỡng.',
            'Tạo trang adopt.html có form chọn bé muốn nuôi, loại nhà ở (radio) & checkbox cam kết chăm sóc.'
          ],
          sampleCode: `<!-- adopt.html — Câu hỏi điều kiện nhà ở (Radio) -->
<div class="mb-3">
  <label class="form-label fw-semibold">Không gian sống của bạn:</label>
  <div class="form-check">
    <input class="form-check-input" type="radio" name="homeType" id="house" value="house" checked />
    <label class="form-check-label" for="house">Nhà riêng có sân</label>
  </div>
  <!-- TODO: Thêm lựa chọn radio thứ 2 cùng name="homeType" cho "Chung cư" -->
</div>`
        },
        JSA: {
          title: 'Khám Phá Giống Chó / Mèo Ngẫu Nhiên (Dog/Cat API)',
          summary: 'Web tương tác gọi Dog CEO API / TheCatAPI lấy ảnh thú cưng thật theo từng giống loài (Corgi, Husky, Shiba...), có nút đổi ảnh ngẫu nhiên và lưu Album yêu thích.',
          approach: 'Fetch danh sách giống từ https://dog.ceo/api/breeds/list/all đổ vào thẻ <select>, khi chọn giống sẽ gọi API lấy ảnh & lưu ảnh thích vào localStorage.',
          knowledge: ['Fetch Dog CEO API (Buổi 6)', 'DOM tạo <option> động (Buổi 4)', 'Event change trên <select> (Buổi 4)', 'LocalStorage Album ảnh (Buổi 7)'],
          structure: 'pet-jsa/\n├── index.html\n├── favorites.html\n└── js/pets.js',
          steps: [
            'Gọi https://dog.ceo/api/breeds/list/all và render danh sách giống chó vào <select>.',
            'Khi người dùng chọn giống (VD: husky), gọi /breed/husky/images/random/8 hiển thị 8 ảnh.',
            'Thêm nút "❤️ Lưu ảnh" vào localStorage để xem lại trong favorites.html.'
          ],
          sampleCode: `// js/pets.js — Lấy ảnh chó thật theo giống (Dog CEO API - 0 Key)
async function loadBreedImages(breed) {
  const res = await fetch(\`https://dog.ceo/api/breed/\${breed}/images/random/8\`);
  const data = await res.json();
  // data.message là mảng 8 link ảnh thật!
  // TODO: Render 8 thẻ <img> kèm nút "Lưu vào Album" ra giao diện
  return data.message;
}`
        },
        JSI: {
          title: 'Mạng Xã Hội Khoe Boss & Tìm Thú Cưng Thất Lạc',
          summary: 'Người dùng đăng nhập, đăng bài khoe thú cưng hoặc tin tìm thú cưng thất lạc (upload ảnh thật Cloudinary), thả tim và nhắn tin hỗ trợ realtime.',
          approach: 'Firestore lưu bài đăng theo 2 tab ("Khoe Boss" / "Tìm Bé Lạc"), ảnh upload lên Cloudinary, bình luận hỗ trợ chạy realtime qua onSnapshot.',
          knowledge: ['ES Modules (Buổi 1)', 'Firebase Auth (Buổi 4)', 'Firestore CRUD + onSnapshot (Buổi 5)', 'Cloudinary Photo Upload (Buổi 5)'],
          structure: 'pet-jsi/\n├── index.html\n├── post.html\n└── js/\n    ├── firebase.js\n    └── feed.js',
          steps: [
            'Tạo form đăng bài cho chọn loại tin (Khoe Boss / Tìm thú cưng lạc) + upload ảnh lên Cloudinary.',
            'Hiển thị bảng tin lọc theo tab bằng Firestore query where("postType", "==", ...).',
            'Thêm khung bình luận realtime dưới mỗi bài đăng để mọi người báo tin nhanh.'
          ],
          sampleCode: `// js/feed.js — Lọc bài đăng theo loại tin bằng Firestore where()
import { db } from './firebase.js';
import { collection, query, where, getDocs } from 'https://www.gstatic.com/firebasejs/11.0.0/firebase-firestore.js';

export async function fetchPostsByType(postType) {
  const q = query(collection(db, 'pet_posts'), where('postType', '==', postType));
  // TODO: Gọi getDocs(q) và render danh sách bài đăng ra màn hình
}`
        }
      }
    },
    {
      id: 'sports-club',
      icon: '⚽',
      category: 'Thể thao & CLB',
      theme: 'Cổng Thông Tin Thể Thao & CLB Học Đường',
      tags: ['thể thao', 'bóng đá', 'clb', 'club', 'tin tức', 'sự kiện'],
      levels: {
        JSB: {
          title: 'Website Câu Lạc Bộ Bóng Đá / Bóng Rổ & Đăng Ký Thành Viên',
          summary: 'Website giới thiệu CLB trường học, lịch thi đấu, bảng xếp hạng giải đấu và biểu mẫu đăng ký gia nhập CLB.',
          approach: 'Dùng Bootstrap Table cho Bảng xếp hạng, Card thành viên ban chủ nhiệm và Form đăng ký vị trí thi đấu.',
          knowledge: ['HTML5 Table & đa trang (Buổi 2)', 'Flexbox & Bootstrap 5 (Buổi 5–7)', 'HTML5 Form đăng ký CLB (Buổi 8)'],
          structure: 'club-jsb/\n├── index.html\n├── schedule.html\n├── join.html\n└── style.css',
          steps: [
            'Tạo Banner CLB mạnh mẽ kèm nút kêu gọi "Đăng ký tham gia ngay".',
            'Dựng bảng lịch thi đấu & bảng xếp hạng điểm số.',
            'Tạo trang join.html có form nhập Họ tên, Lớp, SĐT, Vị trí chơi (radio) & Kỹ năng (checkbox).'
          ],
          sampleCode: `<!-- join.html — Chọn nhiều kỹ năng bằng Checkbox -->
<div class="mb-3">
  <label class="form-label fw-semibold">Vị trí bạn có thể chơi:</label>
  <div class="form-check">
    <input class="form-check-input" type="checkbox" name="pos" id="posFw" value="TienDao" />
    <label class="form-check-label" for="posFw">Tiền đạo</label>
  </div>
  <!-- TODO: Thêm thêm 2 checkbox cho Tiền vệ và Hậu vệ -->
</div>`
        },
        JSA: {
          title: 'Bảng Tỉ Số Trực Tuyến & Quản Lý Giải Đấu Mini',
          summary: 'Ứng dụng tự tạo giải đấu bóng đá/bóng rổ lớp học: nhập tên các đội, cập nhật tỉ số từng trận, tự động tính điểm (Thắng 3 / Hòa 1 / Thua 0) & sắp xếp bảng xếp hạng.',
          approach: 'Quản lý mảng teams trong localStorage, viết hàm cập nhật tỉ số & dùng Array.sort() xếp hạng tự động theo Điểm → Hiệu số.',
          knowledge: ['Array of Objects & sort() (Buổi 4)', 'Functions tính điểm (Buổi 5)', 'DOM Render bảng động (Buổi 4)', 'LocalStorage lưu giải đấu (Buổi 7)'],
          structure: 'club-jsa/\n├── index.html\n├── style.css\n└── js/league.js',
          steps: [
            'Tạo form thêm tên đội bóng mới vào mảng teams và lưu localStorage.',
            'Tạo form nhập kết quả trận đấu (Đội A vs Đội B, số bàn thắng mỗi đội).',
            'Viết hàm tự cộng điểm (Thắng +3, Hòa +1) và hiệu số bàn thắng bại.',
            'Dùng teams.sort((a, b) => b.points - a.points) để tự động xếp hạng Top 1, 2, 3.'
          ],
          sampleCode: `// js/league.js — Tự động sắp xếp Bảng xếp hạng
function sortStandings(teams) {
  return [...teams].sort((a, b) => {
    if (b.points !== a.points) return b.points - a.points;
    // TODO: Nếu bằng điểm thì so sánh hiệu số (b.gf - b.ga) - (a.gf - a.ga)
    return 0;
  });
}`
        },
        JSI: {
          title: 'Cổng Quản Lý Sự Kiện CLB & Điểm Danh Đăng Ký Realtime',
          summary: 'Ban chủ nhiệm đăng sự kiện/lịch tập kèm poster (Cloudinary) lên Firestore; thành viên đăng nhập bấm "Tham gia sự kiện" và theo dõi sĩ số đăng ký realtime.',
          approach: 'Firebase Auth phân quyền Ban chủ nhiệm / Thành viên, dùng arrayUnion / arrayRemove của Firestore để đăng ký hoặc hủy tham gia sự kiện.',
          knowledge: ['ES Modules (Buổi 1)', 'Firebase Auth & Phân quyền (Buổi 4)', 'Firestore CRUD + arrayUnion Realtime (Buổi 5)', 'Cloudinary Poster Upload (Buổi 5)'],
          structure: 'club-jsi/\n├── index.html\n├── create-event.html\n└── js/\n    ├── firebase.js\n    └── events.js',
          steps: [
            'Tạo collection events (title, date, location, posterUrl, participants: []).',
            'Ban chủ nhiệm tạo sự kiện mới có upload ảnh poster lên Cloudinary.',
            'Thành viên đăng nhập bấm "Đăng ký tham gia" → cập nhật mảng participants bằng arrayUnion(user.uid).',
            'Dùng onSnapshot để số người đăng ký nhảy tự động ngay trên màn hình mọi người.'
          ],
          sampleCode: `// js/events.js — Đăng ký tham gia sự kiện Realtime
import { db } from './firebase.js';
import { doc, updateDoc, arrayUnion } from 'https://www.gstatic.com/firebasejs/11.0.0/firebase-firestore.js';

export async function joinEvent(eventId, userUid) {
  const ref = doc(db, 'events', eventId);
  // TODO: Gọi updateDoc(ref, { participants: arrayUnion(userUid) })
}`
        }
      }
    },
    {
      id: 'portfolio-blog',
      icon: '🎨',
      category: 'Cá nhân & Sáng tạo',
      theme: 'Portfolio Cá Nhân & Blog Chia Sẻ Công Nghệ',
      tags: ['portfolio', 'blog', 'cá nhân', 'cv', 'dự án', 'tech'],
      levels: {
        JSB: {
          title: 'Website Portfolio Cá Nhân Đa Trang & Form Liên Hệ',
          summary: 'Website giới thiệu bản thân như một lập trình viên trẻ: Kỹ năng, Các dự án đã làm ở MindX, Chứng chỉ và Form liên hệ hợp tác.',
          approach: 'Kết hợp thiết kế tối giản hiện đại (Red & White), Bootstrap Grid trưng bày dự án và thanh tiến độ kỹ năng HTML/CSS/Bootstrap.',
          knowledge: ['HTML5 đa trang (Buổi 2)', 'Box Model & Positioning (Buổi 3–4)', 'Typography & UI (Buổi 7)', 'HTML5 Contact Form (Buổi 8)'],
          structure: 'portfolio-jsb/\n├── index.html      (Giới thiệu + Dự án)\n├── projects.html   (Chi tiết dự án)\n├── contact.html    (Form liên hệ)\n└── style.css',
          steps: [
            'Dựng phần Hero giới thiệu tên, ảnh đại diện bo tròn và câu slogan cá nhân.',
            'Tạo khu vực "Dự án tiêu biểu" trưng bày 3–4 sản phẩm đã làm trong khóa JSB.',
            'Tạo trang contact.html có form nhập Tên, Email, Tin nhắn kèm HTML5 Validation.'
          ],
          sampleCode: `<!-- Phần Hero Portfolio chuẩn Bootstrap 5 -->
<section class="py-5 text-center">
  <img src="assets/avatar.jpg" class="rounded-circle mb-3" width="120" height="120" alt="Avatar" />
  <h1 class="fw-bold">Xin chào, mình là [Tên của em]</h1>
  <p class="text-secondary">Học viên Web Developer tại MindX Technology School</p>
  <!-- TODO: Thêm 2 nút "Xem dự án" và "Liên hệ ngay" -->
</section>`
        },
        JSA: {
          title: 'Portfolio Động Kết Nối GitHub API & Chế Độ Dark/Light Mode',
          summary: 'Portfolio tự động lấy danh sách các dự án thật từ tài khoản GitHub cá nhân (GitHub Public API — 0 key), có lọc dự án theo ngôn ngữ & lưu giao diện Sáng/Tối.',
          approach: 'Gọi https://api.github.com/users/{username}/repos hiển thị tự động các repo mới nhất + nút chuyển Dark/Light Mode lưu trong localStorage.',
          knowledge: ['CSS Variables & Dark Mode (Buổi 6)', 'Fetch GitHub API (Buổi 6)', 'Array filter/sort & DOM (Buổi 4)', 'LocalStorage lưu Theme (Buổi 7)'],
          structure: 'portfolio-jsa/\n├── index.html\n├── style.css\n└── js/\n    ├── github.js   (Fetch repos)\n    └── theme.js    (Dark/Light mode)',
          steps: [
            'Tạo nút chuyển đổi Sáng / Tối bằng cách toggle class .dark-mode trên body và lưu vào localStorage.',
            'Gọi GitHub API lấy danh sách dự án công khai (tên repo, mô tả, số sao, link GitHub).',
            'Thêm bộ lọc dự án theo ngôn ngữ (All / HTML / CSS / JavaScript).'
          ],
          sampleCode: `// js/github.js — Tự động lấy dự án thật từ GitHub (0-Key)
async function loadGithubRepos(username) {
  const res = await fetch(\`https://api.github.com/users/\${username}/repos?sort=updated&per_page=6\`);
  const repos = await res.json();
  // TODO: Render tên repo (r.name), mô tả (r.description) và link (r.html_url)
  return repos;
}`
        },
        JSI: {
          title: 'Blog Công Nghệ Cá Nhân Có Trang Quản Trị Viết Bài (CMS Mini)',
          summary: 'Website Blog & Portfolio chuyên nghiệp: Chủ blog đăng nhập viết/sửa/xóa bài mới trực tiếp trên web (upload ảnh bìa Cloudinary), khách đọc có thể thả tim & bình luận realtime.',
          approach: 'Kết hợp Firebase Auth (chỉ tài khoản chủ blog mới thấy nút Viết bài/Xóa bài) + Firestore lưu bài viết & bình luận + Cloudinary.',
          knowledge: ['ES Modules & GitHub (Buổi 1)', 'Firebase Auth & Phân quyền Admin (Buổi 4)', 'Firestore CRUD + Realtime Comments (Buổi 5)', 'Cloudinary Cover Upload (Buổi 5)'],
          structure: 'portfolio-jsi/\n├── index.html      (Danh sách bài viết)\n├── post.html       (Đọc bài + Bình luận live)\n├── editor.html     (Trang viết bài của chủ Blog)\n└── js/\n    ├── firebase.js\n    └── blog.js',
          steps: [
            'Tạo collection posts (title, tag, coverUrl, content, createdAt) trên Firestore.',
            'Bảo vệ trang editor.html: chỉ cho phép email chủ blog đăng & sửa bài.',
            'Ở post.html, dùng onSnapshot cho mục bình luận độc giả bên dưới bài viết.',
            'Deploy bản chính thức lên Vercel và gắn link vào CV / Slide Demo Day!'
          ],
          sampleCode: `// js/blog.js — Kiểm tra quyền Chủ Blog trước khi hiện nút Viết bài
import { auth } from './firebase.js';
import { onAuthStateChanged } from 'https://www.gstatic.com/firebasejs/11.0.0/firebase-auth.js';

const ADMIN_EMAIL = 'email-cua-em@gmail.com'; // TODO: Đổi thành email của em
onAuthStateChanged(auth, (user) => {
  const isAdmin = user && user.email === ADMIN_EMAIL;
  // TODO: Hiện nút "Viết bài mới" nếu isAdmin === true
});`
        }
      }
    },
    {
      id: 'quiz-trivia',
      icon: '🧠',
      category: 'Trò chơi & Kiến thức',
      theme: 'Đấu Trường Trắc Nghiệm & Đố Vui Kiến Thức',
      tags: ['quiz', 'trắc nghiệm', 'đố vui', 'trivia', 'game', 'bảng xếp hạng'],
      levels: {
        JSB: {
          title: 'Trang Giới Thiệu Cuộc Thi Đố Vui & Bộ Câu Hỏi Tĩnh',
          summary: 'Website giới thiệu cuộc thi Rung Chuông Vàng / Đố vui IT ở trường, thể lệ thi, cơ cấu giải thưởng và biểu mẫu đăng ký dự thi.',
          approach: 'Thiết kế tươi sáng, tạo thẻ câu hỏi mẫu dùng Radio Buttons và trang đăng ký đội thi bằng HTML5 Form.',
          knowledge: ['HTML5 đa trang (Buổi 2)', 'Bootstrap Card & Badge (Buổi 6–7)', 'HTML5 Form Radio câu hỏi & Đăng ký (Buổi 8)'],
          structure: 'quiz-jsb/\n├── index.html\n├── sample-quiz.html\n├── register.html\n└── style.css',
          steps: [
            'Dựng trang chủ giới thiệu cuộc thi, thời gian và giải thưởng.',
            'Tạo trang sample-quiz.html gồm 5 câu hỏi mẫu dùng nhóm radio riêng biệt (q1, q2, q3...).',
            'Tạo form đăng ký dự thi gồm Họ tên, Lớp, Chủ đề sở trường (<select>).'
          ],
          sampleCode: `<!-- sample-quiz.html — 1 câu hỏi trắc nghiệm bằng Radio -->
<div class="card p-3 mb-3">
  <p class="fw-bold mb-2">Câu 1: Thẻ nào dùng để tạo biểu mẫu nhập liệu trong HTML?</p>
  <div class="form-check">
    <input class="form-check-input" type="radio" name="q1" id="q1a" value="a" />
    <label class="form-check-label" for="q1a">&lt;form&gt;</label>
  </div>
  <!-- TODO: Thêm 3 đáp án B, C, D cùng name="q1" -->
</div>`
        },
        JSA: {
          title: 'Game Đố Vui Trắc Nghiệm Tự Chấm Điểm & Kỷ Lục LocalStorage',
          summary: 'Trò chơi trắc nghiệm lấy câu hỏi thật từ Open Trivia DB API (hoặc bộ câu hỏi tự soạn), đếm ngược 15 giây/câu, chấm điểm tự động và lưu Top kỷ lục cá nhân.',
          approach: 'Quản lý chỉ số câu hiện tại (currentIndex), điểm số (score), hiệu ứng đổi màu xanh/đỏ khi chọn đáp án và lưu điểm cao nhất vào localStorage.',
          knowledge: ['Array/Object & DOM (Buổi 4)', 'Functions & Điều kiện chấm điểm (Buổi 3–5)', 'Fetch Open Trivia API (Buổi 6)', 'LocalStorage lưu High Score (Buổi 7)'],
          structure: 'quiz-jsa/\n├── index.html\n├── style.css\n└── js/quiz.js',
          steps: [
            'Chuẩn bị mảng 10 câu hỏi (hoặc fetch từ https://opentdb.com/api.php?amount=10&type=multiple).',
            'Viết hàm renderQuestion() hiển thị câu hỏi + 4 nút đáp án.',
            'Khi người chơi bấm đáp án, kiểm tra đúng/sai, cộng điểm và chuyển câu tiếp theo.',
            'Kết thúc game: hiển thị tổng điểm & cập nhật kỷ lục cao nhất trong localStorage.'
          ],
          sampleCode: `// js/quiz.js — Kiểm tra đáp án và tính điểm
let score = 0;
function checkAnswer(selected, correct) {
  if (selected === correct) {
    score += 10;
    // TODO: Tô màu xanh đáp án đúng và cập nhật #scoreText
  } else {
    // TODO: Tô màu đỏ đáp án sai
  }
  // TODO: Chờ 800ms rồi gọi nextQuestion()
}`
        },
        JSI: {
          title: 'Đấu Trường Quiz Online Có Bảng Xếp Hạng Realtime (Kahoot Mini)',
          summary: 'Học sinh đăng nhập chơi các bộ đề do bạn bè tự tạo, điểm số được đẩy thẳng lên Bảng xếp hạng Toàn trường (Leaderboard) cập nhật thời gian thực.',
          approach: 'Firestore lưu bộ đề (quizzes) và bảng điểm (leaderboard), dùng query orderBy("score", "desc") + limit(10) + onSnapshot hiển thị Top 10 live.',
          knowledge: ['ES Modules (Buổi 1)', 'Firebase Auth (Buổi 4)', 'Firestore CRUD + orderBy/limit + onSnapshot (Buổi 5)', 'UX Toast & Animation (Buổi 9)'],
          structure: 'quiz-jsi/\n├── index.html      (Chọn đề & Top 10 Live)\n├── play.html       (Màn hình thi đấu)\n├── create.html     (Tự tạo bộ đề)\n└── js/\n    ├── firebase.js\n    └── leaderboard.js',
          steps: [
            'Tạo collection quizzes cho phép người dùng đăng nhập tự tạo bộ câu hỏi mới.',
            'Khi hoàn thành lượt chơi, lưu { uid, displayName, score, playedAt } vào collection leaderboard.',
            'Hiển thị Bảng xếp hạng Top 10 Realtime bằng onSnapshot + orderBy("score", "desc") + limit(10).'
          ],
          sampleCode: `// js/leaderboard.js — Bảng xếp hạng Top 10 Realtime
import { db } from './firebase.js';
import { collection, query, orderBy, limit, onSnapshot } from 'https://www.gstatic.com/firebasejs/11.0.0/firebase-firestore.js';

const q = query(collection(db, 'leaderboard'), orderBy('score', 'desc'), limit(10));
onSnapshot(q, (snap) => {
  const top10 = snap.docs.map(d => d.data());
  // TODO: Render bảng Top 10 có huy chương 🥇🥈🥉 ra giao diện
});`
        }
      }
    }
  ]
};
