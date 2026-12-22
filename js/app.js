(function () {
  const cfg = window.APP_CONFIG || {};
  const SUPABASE_URL = String(cfg.SUPABASE_URL || window.SUPABASE_URL || "")
    .replace(/[^\x20-\x7E]/g, "")
    .replace(/\/+$/, "")
    .trim();
  const SUPABASE_ANON_KEY = String(cfg.SUPABASE_ANON_KEY || window.SUPABASE_ANON_KEY || "")
    .replace(/[^\x20-\x7E]/g, "")
    .trim();

  const $ = (id) => document.getElementById(id);

  const I18N = {
    bn: {
      toggleBtn: "EN",
      siteTitle: "অনামা সমাধান",
      tagline: "No Identity. No Judgment. Just Humanity.",
      newPostBtn: "+ সমস্যা লিখুন",
      heroTitle: "একজনের সমস্যা, হাজার মানুষের সমাধান।",
      heroSub: "কোনো অ্যাকাউন্ট, নাম বা পরিচয় ছাড়াই মনের কথা বলুন — অন্যরা আপনাকে আন্তরিকভাবে পরামর্শ দেবে।",
      searchPh: "শিরোনাম, বিবরণ বা ক্যাটাগরি দিয়ে খুঁজুন...",
      tabLatest: "সর্বশেষ (Latest)",
      tabTrending: "ট্রেন্ডিং (Trending)",
      tabDiscussed: "সর্বাধিক আলোচিত",
      postModalTitle: "আপনার সমস্যা শেয়ার করুন",
      postDescLabel: "বিস্তারিত বিবরণ *",
      postDescPh: "আপনার সমস্যাটি খোলামেলা লিখুন। কোনো ব্যক্তিগত তথ্য (নাম, ফোন নম্বর, ঠিকানা) দেবেন না।",
      submitPostBtn: "অনামাভাবে পোস্ট করুন",
      commentsHeading: "মতামত ও সমাধান",
      replyNoticeText: "একটি কমেন্টে রিপ্লাই দিচ্ছেন",
      cancelReplyBtn: "বাতিল",
      commentBodyPh: "পরিচয় গোপন রেখে সাহায্য বা পরামর্শ লিখুন...",
      submitCommentBtn: "মতামত দিন",
      reportTitle: "রিপোর্ট করুন",
      reportReasonLabel: "কারণ *",
      reportDetailsLabel: "বিস্তারিত (ঐচ্ছিক)",
      reportDetailsPh: "সংক্ষেপে লিখুন কেন রিপোর্ট করছেন...",
      submitReportBtn: "রিপোর্ট জমা দিন",
      loadingPosts: "লোড হচ্ছে...",
      noPosts: "কোনো পোস্ট পাওয়া যায়নি।",
      failedLoadPosts: "পোস্ট লোড হয়নি: ",
      loadingComments: "কমেন্ট লোড হচ্ছে...",
      noComments: "এখনো কোনো কমেন্ট নেই।",
      failedLoadComments: "কমেন্ট লোড হয়নি: ",
      commentsBtn: "মতামত দেখুন / দিন",
      replyBtn: "রিপ্লাই",
      reportBtn: "রিপোর্ট",
      enterDesc: "সমস্যার বিবরণ লিখুন।",
      failedPost: "পোস্ট হয়নি: ",
      writeComment: "মতামত লিখুন।",
      openPostFirst: "আগে একটি পোস্ট খুলুন।",
      failedComment: "কমেন্ট হয়নি: ",
      selectReason: "কারণ নির্বাচন করুন।",
      reportSubmitted: "রিপোর্ট জমা হয়েছে।",
      failedReport: "রিপোর্ট হয়নি: ",
      missingConfig: "Supabase config পাওয়া যায়নি (js/config.js চেক করুন)।",
      cats: {
        All: "সব",
        Education: "Education",
        Business: "Business",
        "Job & Career": "Job & Career",
        "Family Problems": "Family",
        Relationship: "Relationship",
        Technology: "Technology",
        "Financial Problems": "Financial",
        "Local Problems": "Local",
        "Social Problems": "Social",
        "Other Problems": "Other",
      },
    },
    en: {
      toggleBtn: "বাংলা",
      siteTitle: "Onama Somadhan",
      tagline: "No Identity. No Judgment. Just Humanity.",
      newPostBtn: "+ Share Problem",
      heroTitle: "One person's problem, thousands of solutions.",
      heroSub: "Share what is on your mind with no account, name, or identity — others will help sincerely.",
      searchPh: "Search by title, details, or category...",
      tabLatest: "Latest",
      tabTrending: "Trending",
      tabDiscussed: "Most Discussed",
      postModalTitle: "Share Your Problem",
      postDescLabel: "Details *",
      postDescPh: "Write openly. Do not share personal info (name, phone number, address).",
      submitPostBtn: "Post Anonymously",
      commentsHeading: "Comments & Solutions",
      replyNoticeText: "Replying to a comment",
      cancelReplyBtn: "Cancel",
      commentBodyPh: "Write advice or support anonymously...",
      submitCommentBtn: "Post Comment",
      reportTitle: "Report",
      reportReasonLabel: "Reason *",
      reportDetailsLabel: "Details (Optional)",
      reportDetailsPh: "Briefly explain why you are reporting...",
      submitReportBtn: "Submit Report",
      loadingPosts: "Loading...",
      noPosts: "No posts found.",
      failedLoadPosts: "Failed to load posts: ",
      loadingComments: "Loading comments...",
      noComments: "No comments yet.",
      failedLoadComments: "Failed to load comments: ",
      commentsBtn: "View / Add Comments",
      replyBtn: "Reply",
      reportBtn: "Report",
      enterDesc: "Please enter a problem description.",
      failedPost: "Failed to post: ",
      writeComment: "Please write a comment.",
      openPostFirst: "Open a post first.",
      failedComment: "Failed to comment: ",
      selectReason: "Please choose a reason.",
      reportSubmitted: "Report submitted.",
      failedReport: "Failed to report: ",
      missingConfig: "Supabase config missing (check js/config.js).",
      cats: {
        All: "All",
        Education: "Education",
        Business: "Business",
        "Job & Career": "Job & Career",
        "Family Problems": "Family",
        Relationship: "Relationship",
        Technology: "Technology",
        "Financial Problems": "Financial",
        "Local Problems": "Local",
        "Social Problems": "Social",
        "Other Problems": "Other",
      },
    },
  };

  let lang = localStorage.getItem("lang") === "en" ? "en" : "bn";
  let activeTab = "latest";
  let activeCat = "All";
  let searchQuery = "";
  let allPosts = [];
  let activePostId = null;

  const H = {
    apikey: SUPABASE_ANON_KEY,
    Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
    "Content-Type": "application/json",
  };

  function t(key) {
    return (I18N[lang] && I18N[lang][key]) || I18N.bn[key] || key;
  }

  function esc(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatTime(iso) {
    if (!iso) return "";
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return "";
    return d.toLocaleString(lang === "en" ? "en-US" : "bn-BD", {
      day: "numeric",
      month: "short",
      hour: "2-digit",
      minute: "2-digit",
    });
  }

  function applyLang() {
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const k = el.getAttribute("data-i18n");
      if (I18N[lang][k]) el.textContent = I18N[lang][k];
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const k = el.getAttribute("data-i18n-placeholder");
      if (I18N[lang][k]) el.placeholder = I18N[lang][k];
    });
    const langBtn = $("langToggle");
    if (langBtn) langBtn.textContent = t("toggleBtn");

    const tabBtns = document.querySelectorAll(".tab-btn");
    if (tabBtns[0]) tabBtns[0].textContent = t("tabLatest");
    if (tabBtns[1]) tabBtns[1].textContent = t("tabTrending");
    if (tabBtns[2]) tabBtns[2].textContent = t("tabDiscussed");

    document.querySelectorAll(".cat-chip").forEach((chip) => {
      const cat = chip.getAttribute("data-cat");
      if (cat && I18N[lang].cats[cat]) chip.textContent = I18N[lang].cats[cat];
    });
    renderPosts();
  }

  function applyTheme() {
    const saved = localStorage.getItem("theme") || "light";
    document.documentElement.setAttribute("data-theme", saved);
  }

  function hasConfig() {
    return Boolean(SUPABASE_URL && SUPABASE_ANON_KEY);
  }

  async function sbFetch(path, options = {}) {
    if (!hasConfig()) {
      throw new Error(t("missingConfig"));
    }
    const url = `${SUPABASE_URL}/rest/v1/${path}`;
    const res = await fetch(url, {
      ...options,
      headers: {
        ...H,
        ...(options.headers || {}),
      },
    });
    if (!res.ok) {
      let detail = "";
      try {
        const j = await res.json();
        detail = j.message || j.error || JSON.stringify(j);
      } catch (_) {
        detail = await res.text();
      }
      throw new Error(`${res.status} ${detail || res.statusText}`);
    }
    if (res.status === 204) return null;
    const text = await res.text();
    return text ? JSON.parse(text) : null;
  }

  function guessCategory(text) {
    const s = String(text || "").toLowerCase();
    if (/exam
