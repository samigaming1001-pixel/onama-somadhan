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
      loadingPosts: "লোড হচ্ছে...",
      noPosts: "কোনো পোস্ট পাওয়া যায়নি।",
      failedLoadPosts: "পোস্ট লোড হয়নি: ",
      failedPost: "পোস্ট হয়নি: ",
      commentsBtn: "মতামত দেখুন / দিন",
      reportBtn: "রিপোর্ট",
      missingConfig: "Supabase config পাওয়া যায়নি (js/config.js চেক করুন)।",
    },
    en: {
      toggleBtn: "বাংলা",
      loadingPosts: "Loading...",
      noPosts: "No posts found.",
      failedLoadPosts: "Failed to load posts: ",
      failedPost: "Failed to post: ",
      commentsBtn: "View / Add Comments",
      reportBtn: "Report",
      missingConfig: "Supabase config missing (check js/config.js).",
    },
  };

  let lang = localStorage.getItem("lang") === "en" ? "en" : "bn";
  let allPosts = [];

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

  function hasConfig() {
    return Boolean(SUPABASE_URL && SUPABASE_ANON_KEY);
  }

  async function sbFetch(path, options = {}) {
    if (!hasConfig()) throw new Error(t("missingConfig"));
    const url = `${SUPABASE_URL}/rest/v1/${path}`;
    const res = await fetch(url, {
      ...options,
      headers: { ...H, ...(options.headers || {}) },
    });
    if (!res.ok) {
      const txt = await res.text();
      throw new Error(`${res.status} ${txt || res.statusText}`);
    }
    if (res.status === 204) return null;
    const text = await res.text();
    return text ? JSON.parse(text) : null;
  }

  function getFeedContainer() {
    return (
      $("feed") ||
      $("postsFeed") ||
      $("postsContainer") ||
      document.querySelector("[data-feed]") ||
      document.querySelector(".feed")
    );
  }

  function renderPosts() {
    const feed = getFeedContainer();
    if (!feed) return;

    if (!allPosts
