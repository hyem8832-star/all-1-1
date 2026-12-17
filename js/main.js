// ===== 설정값 (README에 명시) =====
const GITHUB_USER = "hyem8832-star";
const NAV_SCROLL_Y = 60;
const TOP_BUTTON_Y = 300;
const REVEAL_THRESHOLD = 0.2;
const CONTACT_EMAIL = "minilab.xoxo@gmail.com";

// ===== 상태 =====
const state = {
  theme: document.documentElement.dataset.theme,
  menuOpen: false,
  projects: { status: "loading", items: [], filter: "전체" },
  errors: { name: "", email: "", message: "" },
  submitted: false,
};

// ===== 1. 다크 모드: 클릭 → theme 변경 → 화면 반영 =====
const themeButton = document.querySelector("#theme-toggle");

const renderTheme = () => {
  document.documentElement.dataset.theme = state.theme;
  themeButton.textContent = state.theme === "dark" ? "☀️" : "🌙";
};

themeButton.addEventListener("click", () => {
  state.theme = state.theme === "dark" ? "light" : "dark";
  try {
    localStorage.setItem(THEME_KEY, state.theme);
  } catch (error) {
    console.warn("테마를 저장할 수 없습니다.", error);
  }
  renderTheme();
});

// ===== 2. 햄버거 메뉴 =====
const hamburger = document.querySelector("#hamburger");
const navMenu = document.querySelector("#nav-menu");

const renderMenu = () => {
  hamburger.textContent = state.menuOpen ? "✕" : "☰";
  hamburger.setAttribute("aria-expanded", String(state.menuOpen));
  hamburger.setAttribute("aria-label", state.menuOpen ? "메뉴 닫기" : "메뉴 열기");
};

const toggleMenu = () => {
  navMenu.classList.toggle("active");
  state.menuOpen = navMenu.classList.contains("active");
  renderMenu();
};

hamburger.addEventListener("click", toggleMenu);

// ===== 3. 부드러운 스크롤 =====
document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", (event) => {
    const target = document.querySelector(link.getAttribute("href"));
    if (!target) return;
    event.preventDefault();
    if (state.menuOpen) toggleMenu();
    target.scrollIntoView({ behavior: "smooth" });
  });
});

// ===== 4. 스크롤: 네비게이션 배경 & 맨 위로 버튼 =====
const header = document.querySelector(".header");
const topButton = document.querySelector("#scroll-top");

const handleScroll = () => {
  const { scrollY } = window;
  header.classList.toggle("scrolled", scrollY >= NAV_SCROLL_Y);
  topButton.classList.toggle("show", scrollY >= TOP_BUTTON_Y);
};

window.addEventListener("scroll", handleScroll, { passive: true });
topButton.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

// ===== 5. 스크롤 애니메이션 =====
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach(({ isIntersecting, target }) => {
      if (!isIntersecting) return;
      target.classList.remove("hidden");
      observer.unobserve(target);
    });
  },
  { threshold: REVEAL_THRESHOLD }
);

document.querySelectorAll(".reveal").forEach((element) => {
  element.classList.add("hidden");
  observer.observe(element);
});

// ===== 6. 타이핑 효과 =====
const typingTarget = document.querySelector("#typing");
const phrases = [
  "AI 시대에 맞는 그림쟁이",
  "AI는 똑똑하게, 그림체는 나답게",
  "그리고 만드는 걸 좋아하는 꼼꼼한 사람",
];

const startTyping = (phraseIndex = 0, length = 0, deleting = false) => {
  const phrase = phrases[phraseIndex];
  typingTarget.textContent = phrase.slice(0, length);

  if (!deleting && length === phrase.length) {
    setTimeout(startTyping, 1600, phraseIndex, length, true);
  } else if (deleting && length === 0) {
    setTimeout(startTyping, 300, (phraseIndex + 1) % phrases.length, 0, false);
  } else {
    setTimeout(startTyping, deleting ? 40 : 90, phraseIndex, length + (deleting ? -1 : 1), deleting);
  }
};

// ===== 7. GitHub API: 호출 → 상태 변경 → Projects 렌더링 =====
const projectList = document.querySelector("#project-list");
const projectStatus = document.querySelector("#project-status");
const filterBox = document.querySelector("#filters");

// API에서 받은 글자를 innerHTML에 넣기 전에 HTML로 해석되지 않게 바꾼다.
const escapeHtml = (value) => {
  const box = document.createElement("div");
  box.textContent = value;
  return box.innerHTML.replaceAll('"', "&quot;");
};

const createCard = ({ name, description, language, stargazers_count: stars, html_url: url }) => `
  <article class="card project">
    <h3>${escapeHtml(name)}</h3>
    <p>${escapeHtml(description || "설명이 아직 없어요.")}</p>
    <footer>
      <span>🔤 ${escapeHtml(language || "기타")}</span>
      <span>⭐ ${stars}</span>
    </footer>
    <a class="btn btn-sub" href="${escapeHtml(url)}" target="_blank" rel="noopener">저장소 보기</a>
  </article>`;

const renderProjects = () => {
  const { status, items, filter } = state.projects;
  projectList.innerHTML = "";
  projectStatus.innerHTML = "";
  filterBox.innerHTML = "";

  if (status === "loading") {
    projectStatus.innerHTML = `<div class="spinner"></div><p>로딩 중...</p>`;
    return;
  }

  if (status === "error") {
    projectStatus.innerHTML = `
      <p>프로젝트를 불러올 수 없습니다.</p>
      <button type="button" class="btn" id="retry">다시 시도</button>`;
    projectStatus.querySelector("#retry").addEventListener("click", loadProjects);
    return;
  }

  if (items.length === 0) {
    projectStatus.innerHTML = "<p>표시할 프로젝트가 없습니다.</p>";
    return;
  }

  const languages = ["전체", ...new Set(items.map(({ language }) => language || "기타"))];
  filterBox.innerHTML = languages
    .map((language) => `
      <button type="button" class="filter-btn ${language === filter ? "active" : ""}"
        data-language="${escapeHtml(language)}" aria-pressed="${language === filter}">${escapeHtml(language)}</button>`)
    .join("");

  const visible = items.filter(({ language }) => filter === "전체" || (language || "기타") === filter);
  projectList.innerHTML = visible.map(createCard).join("");
};

const loadProjects = async () => {
  state.projects = { status: "loading", items: [], filter: "전체" };
  renderProjects();

  try {
    const response = await fetch(`https://api.github.com/users/${GITHUB_USER}/repos?sort=updated&per_page=100`);
    // fetch는 403(요청 제한) 같은 응답을 실패로 보지 않으므로 직접 확인한다.
    if (!response.ok) throw new Error(`GitHub API 오류: ${response.status}`);
    state.projects.items = await response.json();
    state.projects.status = "success";
  } catch (error) {
    console.error(error);
    state.projects.status = "error";
  }
  renderProjects();
};

filterBox.addEventListener("click", (event) => {
  const button = event.target.closest(".filter-btn");
  if (!button) return;
  state.projects.filter = button.dataset.language;
  renderProjects();
});

// ===== 8. 폼 검증: 입력 → 유효성 상태 → 에러 메시지 =====
const form = document.querySelector("#contact-form");
const successBox = document.querySelector("#form-success");
const inputs = form.querySelectorAll("input, textarea");
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const validate = ({ name, value }) => {
  const text = value.trim();
  const labels = { name: "이름을", email: "이메일을", message: "메시지를" };
  if (!text) return `${labels[name]} 입력해 주세요.`;
  if (name === "email" && !EMAIL_PATTERN.test(text)) return "이메일 형식을 확인해 주세요. (예: hello@example.com)";
  return "";
};

const renderField = (input) => {
  const message = state.errors[input.name];
  form.querySelector(`#${input.id}-error`).textContent = message;
  input.closest(".field").classList.toggle("invalid", Boolean(message));
  input.setAttribute("aria-invalid", String(Boolean(message)));
};

const updateField = (input) => {
  state.errors[input.name] = validate(input);
  renderField(input);
};

const renderSuccess = (values) => {
  if (!state.submitted) {
    successBox.innerHTML = "";
    return;
  }
  const { name, email, message } = values;
  const subject = encodeURIComponent(`[포트폴리오 문의] ${name}`);
  const body = encodeURIComponent(`${message}\n\n보낸 사람: ${name} (${email})`);
  successBox.innerHTML = `
    <p>✅ 작성해 주셔서 감사합니다! 아래 링크를 누르면 메일 앱에서 보낼 수 있어요.</p>
    <a href="mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}">메일로 보내기</a>`;
};

inputs.forEach((input) => {
  input.addEventListener("input", () => {
    state.submitted = false;
    renderSuccess();
    updateField(input);
  });
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  inputs.forEach(updateField);
  const firstInvalid = [...inputs].find(({ name }) => state.errors[name]);
  if (firstInvalid) {
    firstInvalid.focus();
    return;
  }
  const values = Object.fromEntries(new FormData(form));
  state.submitted = true;
  form.reset();
  renderSuccess(values);
});

// ===== 시작 =====
renderTheme();
renderMenu();
handleScroll();
startTyping();
loadProjects();
