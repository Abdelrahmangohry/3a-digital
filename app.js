// ==========================================================
// 3A Digital — Abdelrahman Abdelhakim | Portfolio & Kits JS
// ==========================================================
// TIP: Paste your free Formspree / Web3Forms endpoint below to receive
// Waitlist & Inquiry emails directly at abdelrahman.elgohry22@gmail.com:
const FORM_ENDPOINT = "https://formspree.io/f/mkjbykjp";
const WHATSAPP_NUMBER = "2011111152528";

const translations = {
  en: {
    "nav.showcase": "UI Gallery",
    "nav.products": "Kits",
    "nav.trackRecord": "Live Apps",
    "nav.services": "Collaborate",
    "nav.contact": "Contact",
    "nav.whatsapp": "WhatsApp",
    "nav.hire": "Get in Touch",
    "hero.badge": "3A Digital • Open-Source React Native CLI Kits & Mobile UI Lab",
    "hero.title": 'Production-Ready <span class="gradient-text">React Native CLI</span> Kits & Mobile Engineering',
    "hero.subtitle":
      "Founded by Abdelrahman Abdelhakim—combining 3+ years of React Native CLI & Android (Kotlin) engineering with prior UI/Visual Design leadership (OPPO, Hindawi) to deliver high-craft mobile apps and templates.",
    "hero.ctaPrimary": "View UI Designs & Kits",
    "hero.ctaWhatsapp": "Chat on WhatsApp",
    "hero.ctaSecondary": "Contact 3A Digital",
    "hero.metric1": "Open-Source Pure StyleSheet Components",
    "hero.metric2": "Ex-Visual Design Lead (OPPO, Hindawi)",
    "hero.metric3": "Full RTL & Dark/Light Architecture",
    "demo.ecomGreeting": "Discover",
    "demo.ecomSearch": "Search sneakers, watches...",
    "demo.ecomAll": "All",
    "demo.ecomTech": "Tech",
    "demo.ecomStyle": "Style",
    "demo.ecomBannerTitle": "Redux Cart Slice Ready",
    "demo.ecomBannerSub": "Tap + to test live state",
    "demo.finBalanceLabel": "Total Balance",
    "demo.finSpending": "Weekly Activity",
    "showcase.eyebrow": "Real UI Craftsmanship",
    "showcase.title": "Inspect the Actual Mobile UI Screens",
    "showcase.desc":
      "Designed with a visual design background and engineered with pure React Native StyleSheet. Click any showcase to zoom in fullscreen.",
    "showcase.zoom": "Click to Zoom ⤢",
    "showcase.cap1": "Home Discovery • Product Details • Cart & Checkout",
    "showcase.cap2": "Virtual Cards • Cashflow Analytics • Instant Transfers",
    "showcase.cap3": "Dark/Light StyleSheet Engine • Arabic RTL / English LTR • Redux Toolkit Architecture",
    "products.eyebrow": "Digital Products",
    "products.title": "Built for React Native CLI Developers & Startups",
    "products.desc":
      "Start free with our open-source foundation, or ship weeks faster with our complete E-Commerce and Fintech kits.",
    "products.promoBadge": "NEW YEAR LAUNCH • 30% OFF",
    "products.promoText": "Use code LAUNCH30 at checkout (auto-applied on all links below)",
    "products.freeTag": "Free • Open Source",
    "products.coreDesc":
      "Clean React Native CLI + TypeScript starter with Redux Toolkit, StyleSheet Theme Engine, RTL/LTR switching, and 32+ production UI components.",
    "products.coreF1": "32+ Pure StyleSheet UI components (OTP, PinPad, Charts, Sheets)",
    "products.coreF2": "Redux Toolkit store + typed hooks",
    "products.coreF3": "Dark/Light StyleSheet design tokens",
    "products.coreF4": "Arabic RTL + English LTR ready",
    "products.coreCta": "View Free Repo on GitHub ↗",
    "products.ecomTag": "Most Popular • 30% OFF",
    "products.ecomDesc":
      "Complete modern shopping app template for iOS & Android—engineered to connect cleanly to Shopify, WooCommerce, or your custom REST API.",
    "products.ecomF1": "25+ polished screens (Home, Filters, Cart, Checkout, Orders)",
    "products.ecomF2": "Redux Toolkit slices for Auth, Cart, Wishlist & Catalog",
    "products.ecomF3": "Pure StyleSheet tokens & smooth transitions",
    "products.ecomF4": "Full Arabic RTL & English LTR + Documentation",
    "products.ecomCta": "Get ShopFlow Pro — $34 (30% OFF) ↗",
    "products.finTag": "Available Now • 30% OFF",
    "products.finDesc":
      "High-craft digital wallet, card management, and expense analytics template built with fluid interactions and strict TypeScript.",
    "products.finF1": "20+ screens (Cards, Transfers, Analytics, Biometric PIN)",
    "products.finF2": "Virtual cards & interactive spending charts",
    "products.finF3": "Redux Toolkit transactions, wallets & budget state",
    "products.finF4": "Dark-first luxury StyleSheet design system",
    "products.finCta": "Get VaultPay Pro — $41 (30% OFF) ↗",
    "bundle.tag": "Founder's Bundle • 30% OFF Launch Deal",
    "bundle.title": "Get Both ShopFlow Pro + VaultPay Pro Together",
    "bundle.desc":
      "Full source code for both React Native CLI + TypeScript templates, commercial client license, and lifetime updates.",
    "bundle.cta": "Get Complete Bundle — $62 (30% OFF) ↗",
    "track.eyebrow": "Proven Production Track Record",
    "track.title": "Real Apps Shipped to the App Store & Google Play",
    "track.desc":
      "Every kit and client engagement is backed by real-world production apps delivered by Abdelrahman Abdelhakim.",
    "track.app1Title": "Egyptian Opera House App",
    "track.app1Desc":
      "Official cross-platform mobile application built with React Native and published live on the Apple App Store.",
    "track.viewAppStore": "View Live on App Store ↗",
    "track.app2Title": "Hawar Club App",
    "track.app2Desc":
      "Member-facing sports club application featuring integrated member services, authentication, payment flows, and push notifications.",
    "track.askSimilar": "Build a Similar App",
    "track.app3Title": "Mathani Quran App & Native Android",
    "track.app3Desc":
      "Live Quran application on Google Play alongside native Kotlin (Jetpack Compose, Retrofit, Room) Chat & Medical apps.",
    "track.viewPlayStore": "View Live on Google Play ↗",
    "cred.c1Title": "3S Software",
    "cred.c1Sub": "React Native Mobile Developer (iOS & Android)",
    "cred.c2Title": "Flothers",
    "cred.c2Sub": "Native Android Developer (Kotlin & Jetpack Compose)",
    "cred.c3Title": "OPPO & Hindawi",
    "cred.c3Sub": "Prior Visual & UI Design Leadership Background",
    "cred.c4Title": "Anthropic Certified",
    "cred.c4Sub": "Claude Code 101 & AI-Accelerated Delivery",
    "services.eyebrow": "Architecture & Custom Kits",
    "services.title": "How 3A Digital Accelerates Mobile Teams",
    "services.desc":
      "From open-source foundations to tailored React Native CLI architectures—built for clean scaling on iOS and Android.",
    "services.s1Title": "Production Starter Architecture",
    "services.s1Desc":
      "Kick off new iOS & Android products weeks faster with strict TypeScript, Redux Toolkit, and 32+ Pure StyleSheet UI primitives.",
    "services.s2Title": "Kit Customization & API Integration",
    "services.s2Desc":
      "Need ShopFlow or VaultPay adapted to your brand tokens, connected to REST APIs, or tailored for Arabic RTL workflows? Reach out for details.",
    "services.s3Title": "Technical Consulting & Code Reviews",
    "services.s3Desc":
      "Architecture guidance, React Native CLI & Kotlin best practices, UI/UX polish, and App Store / Google Play release readiness.",
    "services.cta": "Get in Touch",
    "contact.eyebrow": "Direct Contact",
    "contact.title": "Let's Build Your Next Mobile App Together",
    "contact.desc":
      "Reach out directly to Abdelrahman Abdelhakim via WhatsApp, email, or LinkedIn—fast response within 24 hours.",
    "footer.tagline": "Abdelrahman Abdelhakim • React Native CLI Kits & Mobile Product Engineering (Cairo, Egypt).",
    "fab.whatsapp": "WhatsApp",
    "form.name": "Your Name",
    "form.email": "Work or Personal Email",
    "form.interest": "Selected Kit / Service",
    "form.notes": "Details (Optional)",
    "form.whatsappAlt": "Or Send Directly via WhatsApp",
    "form.successTitle": "You're on the list!",
    "form.successText": "Thanks for reaching out to 3A Digital. Abdelrahman will follow up shortly via email or WhatsApp.",
    "form.done": "Done",
  },
  ar: {
    "nav.showcase": "معرض الـ UI",
    "nav.products": "القوالب",
    "nav.trackRecord": "تطبيقات حقيقية",
    "nav.services": "التعاون",
    "nav.contact": "تواصل",
    "nav.whatsapp": "واتساب",
    "nav.hire": "تواصل معنا",
    "hero.badge": "3A Digital • قوالب React Native CLI ومكتبات UI مفتوحة المصدر",
    "hero.title": 'قوالب <span class="gradient-text">React Native CLI</span> جاهزة للإنتاج وتطوير تطبيقات الموبايل',
    "hero.subtitle":
      "تأسيس عبدالرحمن عبدالحكيم—أكثر من 3 سنوات خبرة في تطوير تطبيقات React Native CLI وAndroid (Kotlin) مع خلفية قيادية في الـ Visual & UI Design (OPPO وهنداوي) لتقديم تطبيقات وقوالب عالية الجودة.",
    "hero.ctaPrimary": "استعرض تصميمات الـ UI والقوالب",
    "hero.ctaWhatsapp": "تواصل عبر واتساب",
    "hero.ctaSecondary": "تواصل مع 3A Digital",
    "hero.metric1": "مكون UI مفتوح المصدر بـ StyleSheet نقي",
    "hero.metric2": "خلفية UI/Visual Design (OPPO وهنداوي)",
    "hero.metric3": "دعم عربي RTL وDark/Light بالكامل",
    "demo.ecomGreeting": "استكشف",
    "demo.ecomSearch": "ابحث عن منتجات...",
    "demo.ecomAll": "الكل",
    "demo.ecomTech": "تقنية",
    "demo.ecomStyle": "أزياء",
    "demo.ecomBannerTitle": "سلة Redux جاهزة",
    "demo.ecomBannerSub": "اضغط + لتجربة الحالة مباشرة",
    "demo.finBalanceLabel": "إجمالي الرصيد",
    "demo.finSpending": "النشاط الأسبوعي",
    "showcase.eyebrow": "جودة تصميم حقيقية",
    "showcase.title": "استعرض شاشات وتصميمات الـ UI الفعلية",
    "showcase.desc":
      "مصممة بخبرة Visual & UI Design ومبرمجة بـ StyleSheet نقي لـ React Native CLI. اضغط على أي تصميم لتكبيره بملء الشاشة.",
    "showcase.zoom": "اضغط للتكبير ⤢",
    "showcase.cap1": "الرئيسية والاستكشاف • تفاصيل المنتج • السلة والدفع",
    "showcase.cap2": "بطاقات افتراضية • تحليلات المصاريف • تحويل فوري",
    "showcase.cap3": "محرك Dark/Light بـ StyleSheet • دعم عربي RTL/LTR • بنية Redux Toolkit",
    "products.eyebrow": "المنتجات الرقمية",
    "products.title": "مصممة لمطوري React Native CLI والشركات الناشئة",
    "products.desc":
      "ابدأ مجانًا بالنواة مفتوحة المصدر على GitHub، أو وفّر أسابيع عمل بقوالب المتجر الإلكتروني والفينتك الكاملة.",
    "products.promoBadge": "عرض السنة الجديدة • خصم 30%",
    "products.promoText": "استخدم كود LAUNCH30 عند الدفع (يُطبَّق تلقائيًا عند الضغط بالأسفل)",
    "products.freeTag": "مجاني • مفتوح المصدر",
    "products.coreDesc":
      "نواة React Native CLI + TypeScript نظيفة مع Redux Toolkit ونظام StyleSheet للألوان ودعم RTL/LTR وأكثر من 32 مكون UI جاهز للإنتاج.",
    "products.coreF1": "أكثر من 32 مكون UI بـ StyleSheet نقي (OTP، PinPad، Sheets، Stats)",
    "products.coreF2": "Redux Toolkit + Typed Hooks جاهزة",
    "products.coreF3": "نظام ألوان Dark/Light بـ StyleSheet",
    "products.coreF4": "دعم كامل للعربي RTL والإنجليزي LTR",
    "products.coreCta": "تصفح الكود مجانًا على GitHub ↗",
    "products.ecomTag": "الأكثر طلبًا • خصم 30%",
    "products.ecomDesc":
      "قالب متجر إلكتروني عصري كامل لـ iOS وAndroid—جاهز للربط المباشر مع Shopify أو WooCommerce أو REST API الخاص بك.",
    "products.ecomF1": "أكثر من 25 شاشة (الرئيسية، الفلاتر، السلة، الدفع، الطلبات)",
    "products.ecomF2": "Redux Toolkit Slices للمستخدم والسلة والمفضلة والمنتجات",
    "products.ecomF3": "نظام StyleSheet نقي وانتقالات سلسة",
    "products.ecomF4": "دعم عربي RTL وإنجليزي كامل + توثيق التشغيل",
    "products.ecomCta": "احصل على ShopFlow Pro — $34 (خصم 30%) ↗",
    "products.finTag": "متاح الآن • خصم 30%",
    "products.finDesc":
      "قالب محفظة رقمية وإدارة بطاقات ومصاريف بتصميم فخم وتفاعلات سلسة وكود TypeScript صارم.",
    "products.finF1": "أكثر من 20 شاشة (بطاقات، تحويلات، إحصائيات، أمان PIN)",
    "products.finF2": "بطاقات افتراضية ورسوم بيانية تفاعلية",
    "products.finF3": "Redux Toolkit للتحويلات والمحافظ والميزانية",
    "products.finF4": "نظام تصميم Dark-First بـ StyleSheet",
    "products.finCta": "احصل على VaultPay Pro — $41 (خصم 30%) ↗",
    "bundle.tag": "باقة المؤسسين • خصم إطلاق 30%",
    "bundle.title": "احصل على ShopFlow Pro + VaultPay Pro معًا",
    "bundle.desc":
      "السورس كود الكامل لقالب المتجر الإلكتروني وقالب المحفظة مع رخصة تجارية لمشاريع العملاء وتحديثات مجانية.",
    "bundle.cta": "احصل على الباقة الكاملة — $62 (خصم 30%) ↗",
    "track.eyebrow": "أعمال حقيقية منشورة",
    "track.title": "تطبيقات فعلية منشورة على App Store وGoogle Play",
    "track.desc":
      "كل قالب وكل مشروع مدعوم بخبرة فعلية في تطوير ونشر تطبيقات حقيقية للمستخدمين بقيادة عبدالرحمن عبدالحكيم.",
    "track.app1Title": "تطبيق دار الأوبرا المصرية",
    "track.app1Desc":
      "التطبيق الرسمي لدار الأوبرا المصرية مبني بـ React Native ومنشور فعليًا على Apple App Store.",
    "track.viewAppStore": "شاهد التطبيق على App Store ↗",
    "track.app2Title": "تطبيق نادي حوار (Hawar Club)",
    "track.app2Desc":
      "تطبيق متكامل لأعضاء النادي بـ React Native يشمل خدمات الأعضاء وتسجيل الدخول والمدفوعات والإشعارات.",
    "track.askSimilar": "اطلب تطبيق مشابه",
    "track.app3Title": "تطبيق القرآن (مثاني) وتطبيقات Kotlin",
    "track.app3Desc":
      "تطبيق قرآن منشور على Google Play بـ Flutter بجانب تطبيقات Android أصلية بـ Kotlin وJetpack Compose.",
    "track.viewPlayStore": "شاهد التطبيق على Google Play ↗",
    "cred.c1Title": "3S Software",
    "cred.c1Sub": "مطور React Native لتطبيقات iOS وAndroid",
    "cred.c2Title": "Flothers",
    "cred.c2Sub": "مطور Android أصلي بـ Kotlin وJetpack Compose",
    "cred.c3Title": "OPPO وهنداوي",
    "cred.c3Sub": "خلفية سابقة في قيادة الـ Visual & UI Design",
    "cred.c4Title": "شهادة Anthropic",
    "cred.c4Sub": "Claude Code 101 وتطوير مسرّع بالذكاء الاصطناعي",
    "services.eyebrow": "البنية البرمجية والقوالب المخصصة",
    "services.title": "كيف تساعد 3A Digital فرق تطوير الموبايل؟",
    "services.desc":
      "من القوالب مفتوحة المصدر إلى حلول وبنية React Native CLI القابلة للتوسع على iOS وAndroid.",
    "services.s1Title": "بنية تشغيل جاهزة للإنتاج",
    "services.s1Desc":
      "ابدأ مشاريع iOS وAndroid أسرع بأسابيع مع TypeScript صارم وRedux Toolkit وأكثر من 32 مكون UI بـ StyleSheet نقي.",
    "services.s2Title": "تخصيص القوالب وربط الـ API",
    "services.s2Desc":
      "تحتاج تعديل ShopFlow أو VaultPay بهويتك البصرية أو ربطها بالـ REST API ودعم RTL العربي؟ تواصل للاستفسار عن التفاصيل.",
    "services.s3Title": "استشارات تقنية ومراجعة كود",
    "services.s3Desc":
      "توجيه معماري لتطبيقات React Native CLI وKotlin، تحسين جودة الـ UI/UX، وتجهيز الإطلاق على App Store وGoogle Play.",
    "services.cta": "تواصل معنا",
    "contact.eyebrow": "تواصل مباشر",
    "contact.title": "يلا نبني تطبيقك الجاي مع بعض",
    "contact.desc":
      "تواصل مباشرة مع عبدالرحمن عبدالحكيم عبر واتساب أو الإيميل أو LinkedIn—رد سريع خلال 24 ساعة.",
    "footer.tagline": "عبدالرحمن عبدالحكيم • قوالب React Native CLI وهندسة تطبيقات الموبايل (القاهرة، مصر).",
    "fab.whatsapp": "واتساب",
    "form.name": "الاسم",
    "form.email": "البريد الإلكتروني",
    "form.interest": "القالب أو الخدمة المختارة",
    "form.notes": "تفاصيل إضافية (اختياري)",
    "form.whatsappAlt": "أو ابعت رسالتك مباشرة على واتساب",
    "form.successTitle": "تم تسجيل طلبك بنجاح!",
    "form.successText": "شكرًا لتواصلك مع 3A Digital. عبدالرحمن هيتواصل معاك قريبًا عبر الإيميل أو واتساب.",
    "form.done": "تم",
  },
};

let currentLang = "en";

function applyLanguage(lang) {
  currentLang = lang;
  const html = document.documentElement;
  html.lang = lang;
  html.dir = lang === "ar" ? "rtl" : "ltr";

  const dict = translations[lang];
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) {
      if (key === "hero.title") {
        el.innerHTML = dict[key];
      } else {
        el.textContent = dict[key];
      }
    }
  });

  const langBtn = document.getElementById("langToggle");
  if (langBtn) {
    langBtn.textContent = lang === "en" ? "العربية" : "EN";
  }
}

document.getElementById("langToggle")?.addEventListener("click", () => {
  applyLanguage(currentLang === "en" ? "ar" : "en");
});

const themeBtn = document.getElementById("themeToggle");
themeBtn?.addEventListener("click", () => {
  const html = document.documentElement;
  const next = html.getAttribute("data-theme") === "dark" ? "light" : "dark";
  html.setAttribute("data-theme", next);
  const icon = themeBtn.querySelector(".theme-icon");
  if (icon) icon.textContent = next === "dark" ? "☀" : "☾";
});

// Interactive Phone Preview Tabs
document.querySelectorAll(".preview-tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    const target = tab.getAttribute("data-preview");
    document.querySelectorAll(".preview-tab").forEach((t) => {
      t.classList.remove("active");
      t.setAttribute("aria-selected", "false");
    });
    tab.classList.add("active");
    tab.setAttribute("aria-selected", "true");

    document.querySelectorAll(".phone-screen").forEach((s) => s.classList.remove("active"));
    document.getElementById(`screen-${target}`)?.classList.add("active");
  });
});

// Interactive Mini Cart Counter
let cartCount = 2;
document.querySelectorAll("[data-add-cart]").forEach((btn) => {
  btn.addEventListener("click", () => {
    cartCount += 1;
    const badge = document.getElementById("demoCartCount");
    if (badge) badge.textContent = String(cartCount);
  });
});

// Virtual Card Toggle
document.getElementById("demoVirtualCard")?.addEventListener("click", (e) => {
  e.currentTarget.classList.toggle("alt-style");
});

// Fullscreen UI Lightbox
const lightboxModal = document.getElementById("lightboxModal");
const lightboxImg = document.getElementById("lightboxImg");
const lightboxCaption = document.getElementById("lightboxCaption");

function closeLightbox() {
  if (!lightboxModal) return;
  lightboxModal.hidden = true;
  lightboxModal.setAttribute("aria-hidden", "true");
}

document.querySelectorAll("[data-lightbox]").forEach((card) => {
  card.addEventListener("click", () => {
    if (!lightboxModal || !lightboxImg || !lightboxCaption) return;
    lightboxImg.src = card.getAttribute("data-lightbox") || "";
    lightboxCaption.textContent = card.getAttribute("data-caption") || "";
    lightboxModal.hidden = false;
    lightboxModal.setAttribute("aria-hidden", "false");
  });
});

document.getElementById("closeLightbox")?.addEventListener("click", closeLightbox);
lightboxModal?.addEventListener("click", (e) => {
  if (e.target === lightboxModal) closeLightbox();
});

// Modal Logic (Waitlist & Company Hire Inquiry)
const modal = document.getElementById("leadModal");
const leadForm = document.getElementById("leadForm");
const formSuccess = document.getElementById("formSuccess");
const modalBadge = document.getElementById("modalBadge");
const modalTitle = document.getElementById("modalTitle");
const modalDesc = document.getElementById("modalDesc");
const leadTypeInput = document.getElementById("leadType");
const leadProductInput = document.getElementById("leadProduct");
const leadSubmitBtn = document.getElementById("leadSubmitBtn");
const modalWhatsappBtn = document.getElementById("modalWhatsappBtn");

function openModal(type, productLabel) {
  if (!modal) return;
  const isHire = type === "hire";
  const isAr = currentLang === "ar";
  const selectedText =
    productLabel ||
    (isHire
      ? isAr
        ? "تطوير تطبيق React Native مخصص"
        : "Custom React Native Development"
      : "3A Digital Early Access");

  leadForm.hidden = false;
  formSuccess.hidden = true;
  leadTypeInput.value = type;
  leadProductInput.value = selectedText;

  if (modalWhatsappBtn) {
    const waMsg = encodeURIComponent(
      `Hi Abdelrahman, I'm interested in: ${selectedText} (via 3A Digital)`
    );
    modalWhatsappBtn.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${waMsg}`;
  }

  modalBadge.textContent = isHire
    ? isAr
      ? "للشركات والمشاريع"
      : "Project Inquiry"
    : isAr
      ? "حجز مبكر"
      : "Early Access";

  modalTitle.textContent = isHire
    ? isAr
      ? "احكيلنا عن مشروعك"
      : "Tell Us About Your Mobile Project"
    : isAr
      ? "سجّل في قائمة الإطلاق المبكر"
      : "Join the 3A Digital Waitlist";

  modalDesc.textContent = isHire
    ? isAr
      ? "شاركنا تفاصيل تطبيقك وهنرد عليك خلال 24 ساعة عبر الإيميل أو واتساب."
      : "Share your timeline and goals—Abdelrahman will respond within 24 hours."
    : isAr
      ? "احجز خصم الإطلاق المبكر وهنبلغك أول ما القالب ينزل."
      : "Lock in your early-bird discount and get notified the moment the kit launches.";

  leadSubmitBtn.textContent = isHire
    ? isAr
      ? "إرسال طلب المشروع"
      : "Send Project Inquiry"
    : isAr
      ? "احجز مكانك"
      : "Reserve Early Access";

  modal.hidden = false;
  modal.setAttribute("aria-hidden", "false");
}

function closeModal() {
  if (!modal) return;
  modal.hidden = true;
  modal.setAttribute("aria-hidden", "true");
}

document.querySelectorAll("[data-open-modal]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const type = btn.getAttribute("data-open-modal") || "waitlist";
    const product = btn.getAttribute("data-product") || "";
    openModal(type, product);
  });
});

document.getElementById("closeModal")?.addEventListener("click", closeModal);
document.getElementById("doneModalBtn")?.addEventListener("click", closeModal);
modal?.addEventListener("click", (e) => {
  if (e.target === modal) closeModal();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    if (modal && !modal.hidden) closeModal();
    if (lightboxModal && !lightboxModal.hidden) closeLightbox();
  }
});

leadForm?.addEventListener("submit", async (e) => {
  e.preventDefault();
  const payload = {
    type: leadTypeInput.value,
    name: document.getElementById("leadName").value.trim(),
    email: document.getElementById("leadEmail").value.trim(),
    product: leadProductInput.value.trim(),
    notes: document.getElementById("leadNotes").value.trim(),
    lang: currentLang,
    submittedAt: new Date().toISOString(),
  };

  try {
    const saved = JSON.parse(localStorage.getItem("3a_digital_leads") || "[]");
    saved.push(payload);
    localStorage.setItem("3a_digital_leads", JSON.stringify(saved));
  } catch {
    // Ignore storage errors
  }

  if (FORM_ENDPOINT) {
    try {
      await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(payload),
      });
    } catch {
      // Fall through to confirmation
    }
  }

  leadForm.reset();
  leadForm.hidden = true;
  formSuccess.hidden = false;
});

const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = String(new Date().getFullYear());
