(function () {
  const cfg = window.APP_CONFIG || {};
  const SUPABASE_URL = cfg.SUPABASE_URL || window.SUPABASE_URL || "";
  const SUPABASE_ANON_KEY = cfg.SUPABASE_ANON_KEY || window.SUPABASE_ANON_KEY || "";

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
      locale: "bn-BD",
    },
    en: {
      toggleBtn: "বাংলা",
      siteTitle: "Onama Somadhan",
      tagline: "No Identity. No Judgment. Just Humanity.",
      newPostBtn: "+ Share Problem",
      heroTitle: "One person's problem, thousands of solutions.",
      heroSub: "Speak freely with no account, name, or identity — others will help you sincerely.",
      searchPh: "Search by title, description, or category...",
      tabLatest: "Latest",
      tabTrending: "Trending",
      tabDiscussed: "Most Discussed",
      postModalTitle: "Share Your Problem",
      postDescLabel: "Detailed Description *",
      postDescPh: "Describe your problem openly. Do not share personal info (name, phone, address).",
      submitPostBtn: "Post Anonymously",
      commentsHeading: "Comments & Solutions",
      replyNoticeText: "Replying to a comment",
      cancelReplyBtn: "Cancel",
      commentBodyPh: "Write helpful advice anonymously...",
      submitCommentBtn: "Post Comment",
      reportTitle: "Report",
      reportReasonLabel: "Reason *",
      reportDetailsLabel: "Details (Optional)",
      reportDetailsPh: "Briefly explain why you are reporting...",
      submitReportBtn: "Submit Report",
      loadingPosts: "Loading posts...",
      noPosts: "No posts found.",
      failedLoadPosts: "Failed to load posts: ",
      loadingComments: "Loading comments...",
      noComments: "No comments yet.",
      failedLoadComments: "Failed to load comments: ",
      commentsBtn: "Comments",
      replyBtn: "Reply",
      reportBtn: "Report",
      enterDesc: "Please enter a problem description.",
      failedPost: "Failed to post: ",
      writeComment: "Please write a comment.",
      openPostFirst: "Please open a post first.",
      failedComment: "Failed to post comment: ",
      selectReason: "Please select a reason.",
      reportSubmitted: "Report submitted.",
      failedReport: "Failed to submit report: ",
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
      locale: "en-US",
    },
  };

  let lang = localStorage.getItem("lang") === "en" ? "en" : "bn";
  const t = (key) => I18N[lang][key] ?? I18N.bn[key] ?? key;

  const API = SUPABASE_URL ? `${SUPABASE_URL.replace(/\/+$/, "")}/rest/v1` : "";
  const H = {
    apikey: SUPABASE_ANON_KEY,
    Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
    "Content-Type": "application/json",
  };

  let posts = [];
  let activeTab = "latest";
  let activeCategory = "All";
  let activePostId = null;

  function esc(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function openM(id) {
    const el = $(id);
    if (el) el.classList.remove("hidden");
  }

  function closeM(id) {
    const el = $(id);
    if (el) el.classList.add("hidden");
  }

  function applyLangUI() {
    document.documentElement.lang = lang;
    const toggle = $("langToggle");
    if (toggle) toggle.textContent = t("toggleBtn");

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const k = el.getAttribute("data-i18n");
      if (k && I18N[lang][k] !== undefined) el.textContent = I18N[lang][k];
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const k = el.getAttribute("data-i18n-placeholder");
      if (k && I18N[lang][k] !== undefined) el.setAttribute("placeholder", I18N[lang][k]);
    });

    const tabMap = { latest: "tabLatest", trending: "tabTrending", discussed: "tabDiscussed" };
    document.querySelectorAll(".tab-btn").forEach((btn) => {
      const key = tabMap[btn.dataset.tab];
      if (key) btn.textContent = t(key);
    });

    document.querySelectorAll("#categoryBar .cat-chip").forEach((chip) => {
      const cat = chip.dataset.cat;
      if (cat && I18N[lang].cats[cat]) chip.textContent = I18N[lang].cats[cat];
    });

    renderPosts();
    if (activePostId && !$("detailModal")?.classList.contains("hidden")) {
      const post = posts.find((p) => String(p.id) === String(activePostId));
      openComments(activePostId, post?.description || "");
    }
  }

  async function apiJson(path, opts = {}) {
    if (!API || !SUPABASE_ANON_KEY) throw new Error(t("missingConfig"));
    const res = await fetch(`${API}${path}`, {
      ...opts,
      headers: { ...H, ...(opts.headers || {}) },
    });
    const text = await res.text();
    let data = null;
    try {
      data = text ? JSON.parse(text) : null;
    } catch {
      data = text;
    }
    if (!res.ok) {
      const msg =
        (data && (data.message || data.details || data.error)) ||
        (typeof data === "string" && data) ||
        `HTTP ${res.status}`;
      throw new Error(msg);
    }
    return data;
  }

  function renderPosts() {
    const feed = $("feed");
    if (!feed) return;

    const q = ($("searchInput")?.value || "").trim().toLowerCase();
    const filtered = posts.filter((p) => {
      if (p.is_hidden) return false;
      const catMatch =
        activeCategory === "All" ||
        String(p.category || "").toLowerCase() === activeCategory.toLowerCase();
      const text = `${p.title || ""} ${p.description || ""} ${p.category || ""}`.toLowerCase();
      const qMatch = !q || text.includes(q);
      return catMatch && qMatch;
    });

    if (!filtered.length) {
      feed.innerHTML = `<div class="empty-state">${esc(t("noPosts"))}</div>`;
      return;
    }

    feed.innerHTML = filtered
      .map(
        (p) => `
        <article class="post-card" data-id="${esc(p.id)}">
          <div class="post-top">
            <span class="badge badge-cat">${esc(I18N[lang].cats[p.category] || p.category || "General")}</span>
            <span class="post-time">${p.created_at ? new Date(p.created_at).toLocaleDateString(t("locale")) : ""}</span>
          </div>
          <p class="post-desc">${esc(p.description || p.title || "")}</p>
          <div class="post-actions">
            <button type="button" class="btn-comment" data-open-id="${esc(p.id)}">${esc(t("commentsBtn"))}</button>
            <button type="button" class="btn-report" data-report-type="post" data-report-id="${esc(p.id)}">${esc(t("reportBtn"))}</button>
          </div>
        </article>
      `
      )
      .join("");
  }

  async function loadPosts() {
    const feed = $("feed");
    if (feed) feed.innerHTML = `<div class="empty-state">${esc(t("loadingPosts"))}</div>`;
    try {
      const rows = await apiJson(`/posts?select=*&order=created_at.desc&limit=50`);
      posts = Array.isArray(rows) ? rows : [];
      renderPosts();
    } catch (err) {
      if (feed) {
        feed.innerHTML = `<div class="empty-state">${esc(t("failedLoadPosts"))}${esc(err.message)}</div>`;
      }
    }
  }

  async function openComments(postId, text = "") {
    activePostId = postId;
    const post = posts.find((p) => String(p.id) === String(postId));

    if ($("detailMeta")) {
      const cat = post?.category || "Post";
      $("detailMeta").textContent = I18N[lang].cats[cat] || cat;
    }
    if ($("detailContent")) {
      $("detailContent").innerHTML = `<p class="post-desc">${esc(text || post?.description || "")}</p>`;
    }
    if ($("commentsList")) {
      $("commentsList").innerHTML = `<div class="empty-state">${esc(t("loadingComments"))}</div>`;
    }
    if ($("replyParentId")) $("replyParentId").value = "";
    if ($("replyNotice")) $("replyNotice").classList.add("hidden");

    openM("detailModal");

    try {
      const rows = await apiJson(
        `/comments?post_id=eq.${encodeURIComponent(postId)}&is_hidden=eq.false&select=*&order=created_at.asc`
      );
      const list = Array.isArray(rows) ? rows : [];
      if ($("commentsList")) {
        $("commentsList").innerHTML = list.length
          ? list
              .map(
                (c) => `
                <div class="comment-item">
                  <p>${esc(c.body || c.content || "")}</p>
                  <div class="comment-meta">
                    <small>${c.created_at ? new Date(c.created_at).toLocaleString(t("locale")) : ""}</small>
                    <button type="button" class="link-btn" data-reply-id="${esc(c.id)}">${esc(t("replyBtn"))}</button>
                    <button type="button" class="link-btn danger" data-report-type="comment" data-report-id="${esc(c.id)}">${esc(t("reportBtn"))}</button>
                  </div>
                </div>
              `
              )
              .join("")
          : `<div class="empty-state">${esc(t("noComments"))}</div>`;
      }
    } catch (err) {
      if ($("commentsList")) {
        $("commentsList").innerHTML = `<div class="empty-state">${esc(t("failedLoadComments"))}${esc(err.message)}</div>`;
      }
    }
  }

  const savedTheme = localStorage.getItem("theme") || "light";
  document.documentElement.setAttribute("data-theme", savedTheme);
  $("themeToggle")?.addEventListener("click", () => {
    const cur = document.documentElement.getAttribute("data-theme") || "light";
    const next = cur === "light" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("theme", next);
  });

  $("langToggle")?.addEventListener("click", () => {
    lang = lang === "bn" ? "en" : "bn";
    localStorage.setItem("lang", lang);
    applyLangUI();
  });

  $("openPostModal")?.addEventListener("click", () => openM("postModal"));

  $("cancelReplyBtn")?.addEventListener("click", () => {
    if ($("replyParentId")) $("replyParentId").value = "";
    if ($("replyNotice")) $("replyNotice").classList.add("hidden");
  });

  document.addEventListener("click", (e) => {
    const closeTarget = e.target.closest("[data-close]");
    if (closeTarget) {
      closeM(closeTarget.getAttribute("data-close"));
      return;
    }

    const replyBtn = e.target.closest("[data-reply-id]");
    if (replyBtn) {
      if ($("replyParentId")) $("replyParentId").value = replyBtn.dataset.replyId;
      if ($("replyNotice")) $("replyNotice").classList.remove("hidden");
      $("commentBody")?.focus();
      return;
    }

    const reportBtn = e.target.closest("[data-report-id]");
    if (reportBtn) {
      e.stopPropagation();
      if ($("reportTargetType")) $("reportTargetType").value = reportBtn.dataset.reportType || "post";
      if ($("reportTargetId")) $("reportTargetId").value = reportBtn.dataset.reportId;
      openM("reportModal");
      return;
    }

    const openBtn = e.target.closest("[data-open-id]");
    if (openBtn) {
      const id = openBtn.dataset.openId;
      const post = posts.find((p) => String(p.id) === String(id));
      openComments(id, post?.description || "");
      return;
    }

    const card = e.target.closest(".post-card");
    if (card && !e.target.closest("button")) {
      const id = card.dataset.id;
      const post = posts.find((p) => String(p.id) === String(id));
      openComments(id, post?.description || "");
    }
  });

  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activeTab = btn.dataset.tab || "latest";
      loadPosts();
    });
  });

  $("categoryBar")?.addEventListener("click", (e) => {
    const chip = e.target.closest(".cat-chip");
    if (!chip) return;
    document.querySelectorAll(".cat-chip").forEach((c) => c.classList.remove("active"));
    chip.classList.add("active");
    activeCategory = chip.dataset.cat || "All";
    renderPosts();
  });

  $("searchInput")?.addEventListener("input", renderPosts);

  $("postForm")?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const desc = ($("postDesc")?.value || "").trim();
    if (!desc) return alert(t("enterDesc"));

    const btn = $("submitPostBtn");
    if (btn) btn.disabled = true;

    try {
      await apiJson("/posts", {
        method: "POST",
        headers: { Prefer: "return=representation" },
        body: JSON.stringify({
          category: activeCategory === "All" ? "Other Problems" : activeCategory,
          description: desc,
        }),
      });
      if ($("postDesc")) $("postDesc").value = "";
      closeM("postModal");
      await loadPosts();
    } catch (err) {
      alert(t("failedPost") + err.message);
    } finally {
      if (btn) btn.disabled = false;
    }
  });

  $("commentForm")?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const body = ($("commentBody")?.value || "").trim();
    if (!body) return alert(t("writeComment"));
    if (!activePostId) return alert(t("openPostFirst"));

    const parentVal = ($("replyParentId")?.value || "").trim();
    const payload = { post_id: activePostId, body };
    if (parentVal) payload.parent_id = parentVal;

    const btn = $("submitCommentBtn");
    if (btn) btn.disabled = true;

    try {
      await apiJson("/comments", {
        method: "POST",
        headers: { Prefer: "return=representation" },
        body: JSON.stringify(payload),
      });
      if ($("commentBody")) $("commentBody").value = "";
      if ($("replyParentId")) $("replyParentId").value = "";
      if ($("replyNotice")) $("replyNotice").classList.add("hidden");

      const post = posts.find((p) => String(p.id) === String(activePostId));
      await openComments(activePostId, post?.description || "");
    } catch (err) {
      alert(t("failedComment") + err.message);
    } finally {
      if (btn) btn.disabled = false;
    }
  });

  $("reportForm")?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const targetType = $("reportTargetType")?.value || "post";
    const targetId = $("reportTargetId")?.value || "";
    const reason = $("reportReason")?.value || "";
    const details = ($("reportDetails")?.value || "").trim();

    if (!targetId || !reason) return alert(t("selectReason"));

    try {
      await apiJson("/reports", {
        method: "POST",
        headers: { Prefer: "return=representation" },
        body: JSON.stringify({
          target_type: targetType,
          target_id: targetId,
          reason,
          details: details || null,
        }),
      });
      if ($("reportDetails")) $("reportDetails").value = "";
      closeM("reportModal");
      alert(t("reportSubmitted"));
    } catch (err) {
      alert(t("failedReport") + err.message);
    }
  });

  applyLangUI();
  loadPosts();
})();
