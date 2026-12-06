const { roadmaps, ideas } = window.MINDX_DATA;

let currentCourse = localStorage.getItem('mindx_course') || 'JSB';
let currentTab = 'roadmap';
let selectedIdeaId = null;
let modalIdeaId = null;
let modalLevel = currentCourse;
let chatHistory = [];

function getGroqKey() {
  return (localStorage.getItem('mindx_student_groq_key') || '').trim();
}

function updateKeyUI() {
  const key = getGroqKey();
  const btn = document.getElementById('btnKeyStatus');
  const pill = document.getElementById('chatModePill');
  if (key) {
    btn.className = 'btn btn-green btn-sm';
    btn.textContent = `✅ Groq Key (${key.slice(0, 6)}...)`;
    pill.className = 'pill pill-green';
    pill.textContent = '🤖 AI Groq Mentor đang hoạt động';
  } else {
    btn.className = 'btn btn-soft btn-sm';
    btn.textContent = '🔑 Nhập Groq Key (0đ)';
    pill.className = 'pill pill-amber';
    pill.textContent = '⚡ Chế độ Gợi ý nhanh (Nhập Groq Key để chat AI mở rộng)';
  }
}

function openKeyModal() {
  document.getElementById('groqKeyInput').value = getGroqKey();
  document.getElementById('keyModal').classList.add('open');
}
function closeKeyModal() {
  document.getElementById('keyModal').classList.remove('open');
}
function saveGroqKey() {
  const val = document.getElementById('groqKeyInput').value.trim();
  if (!val) return alert('Em hãy dán mã Groq API Key bắt đầu bằng gsk_... nhé!');
  localStorage.setItem('mindx_student_groq_key', val);
  updateKeyUI();
  closeKeyModal();
}
function clearGroqKey() {
  localStorage.removeItem('mindx_student_groq_key');
  document.getElementById('groqKeyInput').value = '';
  updateKeyUI();
  closeKeyModal();
}

function setCourse(code) {
  currentCourse = code;
  localStorage.setItem('mindx_course', code);
  document.querySelectorAll('#courseSwitch .course-btn').forEach((b) => {
    b.classList.toggle('active', b.dataset.course === code);
  });
  renderRoadmap();
  renderIdeas();
  updateChatContextUI();
}

function switchTab(tab) {
  currentTab = tab;
  document.getElementById('viewRoadmap').classList.toggle('hidden', tab !== 'roadmap');
  document.getElementById('viewIdeas').classList.toggle('hidden', tab !== 'ideas');
  document.getElementById('viewChat').classList.toggle('hidden', tab !== 'chat');

  document.getElementById('tabRoadmap').classList.toggle('active', tab === 'roadmap');
  document.getElementById('tabIdeas').classList.toggle('active', tab === 'ideas');
  document.getElementById('tabChat').classList.toggle('active', tab === 'chat');

  if (tab === 'chat' && chatHistory.length === 0) {
    initWelcomeMessage();
  }
}

// === TAB 1: ROADMAP ===
function renderRoadmap() {
  const r = roadmaps[currentCourse];
  document.getElementById('roadmapHero').innerHTML = `
    <span class="pill" style="background:rgba(255,255,255,0.2); color:#fff; margin-bottom:8px;">${r.badge}</span>
    <h2>${r.code} — ${r.name}</h2>
    <p>${r.tagline}</p>
  `;
  document.getElementById('spckGoalText').textContent = r.spckGoal;
  document.getElementById('allowedTechList').innerHTML =
    r.allowedTech.map((t) => `<span class="pill pill-green">✓ ${t}</span>`).join('') +
    r.forbiddenTech.map((t) => `<span class="pill pill-gray">✕ ${t}</span>`).join('');
  document.getElementById('ctaCourseCode').textContent = r.code;

  document.getElementById('roadmapModules').innerHTML = r.modules
    .map(
      (m) => `
      <div class="card module-card">
        <span class="pill pill-red" style="align-self:flex-start;">${m.sessions}</span>
        <h3 style="font-size:15.5px;">${m.title}</h3>
        <ul>${m.points.map((p) => `<li>${p}</li>`).join('')}</ul>
      </div>
    `
    )
    .join('');
}

// === TAB 2: IDEAS ===
function populateCategories() {
  const cats = [...new Set(ideas.map((i) => i.category))];
  const sel = document.getElementById('catFilter');
  sel.innerHTML = '<option value="ALL">Tất cả lĩnh vực</option>' + cats.map((c) => `<option value="${c}">${c}</option>`).join('');
}

function renderIdeas() {
  document.getElementById('ideasCourseLabel').textContent = currentCourse;
  const q = (document.getElementById('ideaSearch').value || '').toLowerCase().trim();
  const cat = document.getElementById('catFilter').value;

  const filtered = ideas.filter((item) => {
    if (cat !== 'ALL' && item.category !== cat) return false;
    if (!q) return true;
    const lv = item.levels[currentCourse];
    const hay = `${item.theme} ${item.category} ${item.tags.join(' ')} ${lv.title} ${lv.summary}`.toLowerCase();
    return hay.includes(q);
  });

  const grid = document.getElementById('ideasGrid');
  if (!filtered.length) {
    grid.innerHTML = '<div class="card" style="grid-column:1/-1; text-align:center; color:var(--muted);">Không tìm thấy ý tưởng khớp từ khóa. Em thử gõ từ khác hoặc sang tab <strong>🤖 AI Mentor Chat</strong> để được gợi ý riêng nhé!</div>';
    return;
  }

  grid.innerHTML = filtered
    .map((item) => {
      const lv = item.levels[currentCourse];
      return `
        <div class="card idea-card" onclick="openIdeaModal('${item.id}')">
          <div>
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
              <span class="idea-icon">${item.icon}</span>
              <span class="pill pill-gray">${item.category}</span>
            </div>
            <div class="idea-title">${item.theme}</div>
            <div class="idea-sub">${currentCourse}: ${lv.title}</div>
            <p class="idea-desc">${lv.summary}</p>
          </div>
          <div style="display:flex; justify-content:space-between; align-items:center; padding-top:10px; border-top:1px solid var(--border);">
            <span style="font-size:12px; color:var(--muted);">${lv.steps.length} bước + Code TODO</span>
            <span style="font-size:13px; font-weight:700; color:var(--red);">Xem bản thiết kế →</span>
          </div>
        </div>
      `;
    })
    .join('');
}

function openIdeaModal(ideaId) {
  modalIdeaId = ideaId;
  modalLevel = currentCourse;
  renderIdeaModal();
  document.getElementById('ideaModal').classList.add('open');
}
function closeIdeaModal() {
  document.getElementById('ideaModal').classList.remove('open');
}
function switchModalLevel(lvl) {
  modalLevel = lvl;
  renderIdeaModal();
}

function escapeHtml(s = '') {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function renderIdeaModal() {
  const item = ideas.find((x) => x.id === modalIdeaId);
  if (!item) return;
  const lv = item.levels[modalLevel];

  document.getElementById('modalCat').textContent = `${item.icon} ${item.category} • Phiên bản ${modalLevel}`;
  document.getElementById('modalTheme').textContent = `${item.theme} — ${lv.title}`;
  document.querySelectorAll('#modalLevelSwitch .course-btn').forEach((b) => {
    b.classList.toggle('active', b.dataset.lvl === modalLevel);
  });

  document.getElementById('modalBody').innerHTML = `
    <div class="sec-label" style="margin-top:0;">1. Ý tưởng & Cách làm</div>
    <p style="font-size:14px; margin-bottom:6px;"><strong>Mục tiêu:</strong> ${lv.summary}</p>
    <p style="font-size:14px; color:#334155;"><strong>Cách làm:</strong> ${lv.approach}</p>

    <div class="sec-label">2. Kiến thức áp dụng (${modalLevel})</div>
    <div style="display:flex; flex-wrap:wrap; gap:6px;">
      ${lv.knowledge.map((k) => `<span class="pill pill-red">${k}</span>`).join('')}
    </div>

    <div class="sec-label">3. Gợi ý cấu trúc thư mục & file</div>
    <pre>${escapeHtml(lv.structure)}</pre>

    <div class="sec-label">4. Hướng dẫn chi tiết từng bước</div>
    <ol style="padding-left:20px; font-size:13.8px; color:#1e293b;">
      ${lv.steps.map((s) => `<li style="margin-bottom:5px;">${escapeHtml(s)}</li>`).join('')}
    </ol>

    <div class="sec-label" style="display:flex; justify-content:space-between; align-items:center;">
      <span>5. Code mẫu ngắn (có TODO để em tự hoàn thiện)</span>
      <button class="btn btn-outline btn-sm" onclick="copySampleCode()">📋 Copy code mẫu</button>
    </div>
    <pre id="modalSampleCode">${escapeHtml(lv.sampleCode)}</pre>
  `;
}

async function copySampleCode() {
  const item = ideas.find((x) => x.id === modalIdeaId);
  if (!item) return;
  await navigator.clipboard.writeText(item.levels[modalLevel].sampleCode);
  alert('✅ Đã copy đoạn code mẫu có TODO! Dán vào VS Code rồi tự điền các dòng TODO nhé.');
}

function discussCurrentIdea() {
  selectedIdeaId = modalIdeaId;
  if (modalLevel !== currentCourse) setCourse(modalLevel);
  closeIdeaModal();
  updateChatContextUI();
  switchTab('chat');
  const item = ideas.find((x) => x.id === selectedIdeaId);
  const lv = item.levels[currentCourse];
  appendMsg('ai', `Mình đã nạp bản thiết kế **${item.theme} (${currentCourse}: ${lv.title})**!\nEm muốn mình hướng dẫn sâu hơn phần nào trước: **cách chia bố cục**, **kiến thức cần ôn**, **cấu trúc file**, hay **gợi ý bước 1 + code mẫu TODO**?`);
}

// === TAB 3: AI MENTOR CHAT ===
function updateChatContextUI() {
  document.getElementById('chatCoursePill').textContent = `Khóa: ${currentCourse}`;
  const item = ideas.find((x) => x.id === selectedIdeaId);
  const ideaPill = document.getElementById('chatIdeaPill');
  const clearBtn = document.getElementById('btnClearIdea');
  if (item) {
    ideaPill.textContent = `Ý tưởng: ${item.icon} ${item.theme}`;
    ideaPill.className = 'pill pill-green';
    clearBtn.classList.remove('hidden');
  } else {
    ideaPill.textContent = 'Ý tưởng: Chưa chọn (Định hướng tự do)';
    ideaPill.className = 'pill pill-gray';
    clearBtn.classList.add('hidden');
  }
}

function clearSelectedIdea() {
  selectedIdeaId = null;
  updateChatContextUI();
}

function formatSimpleMarkdown(text = '') {
  let html = escapeHtml(text);
  // Code blocks ```lang\n...\n```
  html = html.replace(/```[\w-]*\n([\s\S]*?)```/g, '<pre>$1</pre>');
  // Inline code
  html = html.replace(/`([^`]+)`/g, '<code>$1</code>');
  // Bold
  html = html.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  return html;
}

function appendMsg(role, text) {
  const box = document.getElementById('chatMessages');
  const div = document.createElement('div');
  div.className = `msg ${role === 'user' ? 'msg-user' : 'msg-ai'}`;
  if (role === 'user') div.textContent = text;
  else div.innerHTML = formatSimpleMarkdown(text);
  box.appendChild(div);
  box.scrollTop = box.scrollHeight;
  return div;
}

function initWelcomeMessage() {
  const r = roadmaps[currentCourse];
  appendMsg(
    'ai',
    `Chào em! Mình là **MindX Web SPCK Mentor** dành cho khóa **${r.code} (${r.name})**.\n\nMình sẽ đồng hành cùng em theo đúng 5 bước:\n1. **Ý tưởng** phù hợp sở thích & đúng trình độ ${r.code}\n2. **Cách làm & Kiến thức** cần áp dụng\n3. **Gợi ý cấu trúc** thư mục / file\n4. **Hướng dẫn từng bước** + **Code mẫu ngắn có TODO** (mình KHÔNG làm hộ nguyên bài để em tự rèn tay nghề nhé!).\n\nEm đang thích chủ đề nào (game, phim, shop, học tập, thú cưng...) hay đã chọn ý tưởng nào rồi?`
  );
}

function resetChat() {
  chatHistory = [];
  document.getElementById('chatMessages').innerHTML = '';
  initWelcomeMessage();
}

function buildOfflineMentorReply(userText) {
  const q = userText.toLowerCase();
  const r = roadmaps[currentCourse];
  const item = ideas.find((x) => x.id === selectedIdeaId) ||
    ideas.find((x) => x.tags.some((t) => q.includes(t)) || q.includes(x.theme.toLowerCase()));

  if (/viết hết|làm hộ|full code|cả trang|nguyên bài/i.test(q)) {
    return `Mình sẽ **không viết hộ nguyên bài** để em tự rèn kỹ năng code chuẩn bị cho Demo Day nhé! 😊\nThay vào đó, em hãy chọn 1 ý tưởng trong tab **💡 Kho 10 Ý tưởng**, mình sẽ chia nhỏ từng bước và gửi **code mẫu ngắn có TODO** để em tự hoàn thiện.`;
  }

  if (item) {
    const lv = item.levels[currentCourse];
    if (/cấu trúc|thư mục|file/i.test(q)) {
      return `📁 **Gợi ý cấu trúc thư mục cho "${item.theme}" (${currentCourse}):**\n\`\`\`\n${lv.structure}\n\`\`\`\nEm tạo đúng các file này trong VS Code trước rồi nhắn mình hướng dẫn bước 1 nhé!`;
    }
    if (/kiến thức|ôn/i.test(q)) {
      return `🧠 **Kiến thức khóa ${currentCourse} áp dụng cho "${lv.title}":**\n${lv.knowledge.map((k) => `• ${k}`).join('\n')}\n\n👉 **Cách làm:** ${lv.approach}`;
    }
    if (/code|mẫu|todo/i.test(q)) {
      return `💻 **Đoạn code mẫu ngắn (có TODO) cho "${lv.title}":**\n\`\`\`\n${lv.sampleCode}\n\`\`\`\nEm gõ lại đoạn này và tự điền phần \`TODO\` nhé! *(Bấm "🔑 Nhập Groq Key (0đ)" ở góc trên để trò chuyện AI chuyên sâu hơn)*`;
    }
    if (/bước|hướng dẫn|bắt đầu/i.test(q)) {
      return `🛠️ **Hướng dẫn từng bước làm "${lv.title}" (${currentCourse}):**\n${lv.steps.map((s, i) => `${i + 1}. ${s}`).join('\n')}\n\nEm đang làm tới bước số mấy rồi?`;
    }
    return `🎯 **Gợi ý rất hợp với em (${currentCourse}):** **${item.icon} ${item.theme} — ${lv.title}**\n\n• **Ý tưởng:** ${lv.summary}\n• **Cách làm:** ${lv.approach}\n• **Kiến thức dùng:** ${lv.knowledge.join(', ')}\n\nEm bấm nút **📁 Cấu trúc thư mục** hoặc **💻 Code mẫu ngắn có TODO** bên dưới để xem tiếp nhé! *(Hoặc nhập Groq Key miễn phí để chat AI tự do)*`;
  }

  const top3 = ideas.slice(0, 3).map((x) => `• ${x.icon} **${x.theme}**: ${x.levels[currentCourse].title}`).join('\n');
  return `Với khóa **${r.code} (${r.badge})**, mục tiêu SPCK là: ${r.spckGoal}\n\nMột vài gợi ý nổi bật em có thể chọn ngay:\n${top3}\n\nEm hãy sang tab **💡 Kho 10 Ý tưởng** bấm chọn 1 chủ đề, hoặc bấm **🔑 Nhập Groq Key (0đ)** ở góc trên để chat tự do với AI Mentor nhé!`;
}

async function sendQuick(text) {
  document.getElementById('chatInput').value = text;
  await handleChatSubmit(new Event('submit'));
}

const COURSE_RULES = {
  JSB: {
    name: 'JSB — Web Developer Basic (HTML5, CSS3, Bootstrap 5)',
    allowed: 'HTML5 ngữ nghĩa, CSS3, Box Model, Positioning, Flexbox, Media Queries (Responsive), Bootstrap 5 (Grid, Navbar, Card, Carousel, Modal, Accordion), Typography/Color Theory, HTML5 Form (<form>, <input>, <select>, <textarea>, required/minlength/pattern).',
    forbidden: 'KHÔNG gợi ý React, Vue, Node.js, Firebase, SQL, hay JavaScript phức tạp (fetch API, localStorage). Giữ trọng tâm giao diện đa trang, Responsive và HTML5 Form.'
  },
  JSA: {
    name: 'JSA — Web Developer Advance (JavaScript ES6, DOM, Public API, LocalStorage)',
    allowed: 'HTML5, CSS Grid + Flexbox + Dark/Light Mode, JavaScript ES6 (let/const, arrow function, template literal), Array/Object, DOM Manipulation, Functions, fetch() + async/await + try/catch với các Public API 0-Key (TVMaze, Jikan Anime, DummyJSON, TheMealDB, PokeAPI, Open-Meteo, OpenLibrary, Dog CEO, GitHub API), URLSearchParams, localStorage, Widget gợi ý thông minh, Deploy GitHub Pages/Vercel.',
    forbidden: 'KHÔNG yêu cầu tự viết Backend Server hay Database SQL/Firebase phức tạp. Giữ trọng tâm JavaScript tương tác, API 0-Key và localStorage.'
  },
  JSI: {
    name: 'JSI — Web Developer Intensive (ES Modules, Firebase v11 Modular, Realtime, Cloudinary)',
    allowed: 'ES Modules (import/export với type="module"), Git/GitHub, JS ES6+ (Destructuring, Spread, ?., ??, map/filter/reduce, Promise.all), Firebase v11 Modular SDK (Auth Email + Google OAuth, Firestore CRUD addDoc/getDocs/updateDoc/deleteDoc, truy vấn where/orderBy/limit, Realtime onSnapshot), Cloudinary Unsigned Upload (0đ, không cần thẻ), Design System, Toast Notification, Firestore Security Rules, Deploy Vercel.',
    forbidden: 'KHÔNG gợi ý dùng Firebase v8 compat cú pháp cũ và KHÔNG gợi ý Firebase Storage tính phí — luôn ưu tiên Firebase v11 Modular + Cloudinary Unsigned Upload 0đ.'
  }
};

function buildSystemPrompt(courseCode, selectedIdea) {
  const c = COURSE_RULES[courseCode] || COURSE_RULES.JSB;
  const ideaCtx = selectedIdea
    ? `\nÝ TƯỞNG HỌC SINH ĐANG CHỌN:\n- Chủ đề: ${selectedIdea.theme}\n- Phiên bản ${courseCode}: ${selectedIdea.title}\n- Mô tả: ${selectedIdea.summary}\n`
    : '\nHọc sinh chưa chốt ý tưởng cụ thể — hãy hỏi sở thích hoặc gợi ý 2–3 ý tưởng phù hợp với khóa học rồi dẫn dắt theo quy trình.\n';

  return `Bạn là **MindX Web SPCK Mentor** — trợ lý AI hỗ trợ học sinh K12 MindX làm Sản Phẩm Cuối Khóa (SPCK) môn Web Developer.

KHÓA HỌC HIỆN TẠI CỦA HỌC SINH: ${c.name}
- Kiến thức ĐƯỢC PHÉP dùng: ${c.allowed}
- Giới hạn phạm vi: ${c.forbidden}
${ideaCtx}
NGUYÊN TẮC SƯ PHẠM BẮT BUỘC (TUYỆT ĐỐI TUÂN THỦ):
1. Dẫn dắt học sinh theo đúng mạch 5 bước: **Ý tưởng → Cách làm → Kiến thức áp dụng → Gợi ý cấu trúc thư mục/file → Hướng dẫn chi tiết từng bước**.
2. **KHÔNG LÀM HỘ NGUYÊN BÀI**: Nếu học sinh yêu cầu "viết hết code giúp em", "gửi nguyên file hoàn chỉnh", hãy từ chối khéo léo, khích lệ học sinh tự tay gõ và chỉ cung cấp **đoạn code mẫu ngắn (tối đa 10–18 dòng)** minh họa đúng 1 kỹ thuật đang hỏi, có đánh dấu \`<!-- TODO: ... -->\` hoặc \`// TODO: ...\` để học sinh tự điền tiếp.
3. Trả lời bằng tiếng Việt thân thiện, dễ hiểu, súc tích (dùng gạch đầu dòng, tiêu đề rõ ràng, xưng "mình" và gọi học sinh là "em" hoặc "bạn").
4. Luôn nhắc học sinh kiểm tra lại kiến thức đã học đúng buổi trong lộ trình ${courseCode}.`;
}

async function callGroqDirect(apiKey, courseCode, selectedIdea, messages) {
  const sanitized = messages.slice(-12).map((m) => ({ role: m.role, content: String(m.content || '').slice(0, 3000) }));
  const models = ['llama-3.3-70b-versatile', 'llama-3.1-8b-instant'];
  let lastError = 'Không thể kết nối Groq API.';

  for (const mdl of models) {
    const r = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        model: mdl,
        temperature: 0.6,
        max_tokens: 1400,
        messages: [
          { role: 'system', content: buildSystemPrompt(courseCode, selectedIdea) },
          ...sanitized
        ]
      })
    });
    const data = await r.json().catch(() => ({}));
    if (r.ok && data?.choices?.[0]?.message?.content) {
      return data.choices[0].message.content.replace(/<think>[\s\S]*?<\/think>/gi, '').trim();
    }
    if (r.status === 401) {
      throw new Error('Groq API Key không hợp lệ hoặc đã hết hạn. Em kiểm tra lại mã bắt đầu bằng "gsk_..." nhé!');
    }
    lastError = data?.error?.message || `Groq API HTTP ${r.status}`;
  }
  throw new Error(lastError);
}

async function handleChatSubmit(e) {
  e.preventDefault();
  const input = document.getElementById('chatInput');
  const text = input.value.trim();
  if (!text) return;

  input.value = '';
  appendMsg('user', text);
  chatHistory.push({ role: 'user', content: text });

  const key = getGroqKey();
  if (!key) {
    const offlineReply = buildOfflineMentorReply(text);
    appendMsg('ai', offlineReply);
    chatHistory.push({ role: 'assistant', content: offlineReply });
    return;
  }

  const btn = document.getElementById('btnSendChat');
  btn.disabled = true;
  const thinkingEl = appendMsg('ai', '⏳ AI Mentor đang suy nghĩ gợi ý cho em...');

  try {
    const item = ideas.find((x) => x.id === selectedIdeaId);
    const selectedIdea = item
      ? { theme: item.theme, title: item.levels[currentCourse].title, summary: item.levels[currentCourse].summary }
      : null;

    const reply = await callGroqDirect(key, currentCourse, selectedIdea, chatHistory);
    thinkingEl.innerHTML = formatSimpleMarkdown(reply);
    chatHistory.push({ role: 'assistant', content: reply });
  } catch (err) {
    thinkingEl.innerHTML = formatSimpleMarkdown(`⚠️ **Không gọi được Groq AI:** ${err.message}\n\n*(Gợi ý nhanh offline)*\n${buildOfflineMentorReply(text)}`);
  } finally {
    btn.disabled = false;
  }
}

// Boot
populateCategories();
updateKeyUI();
setCourse(currentCourse);
