import { SUPABASE_URL, SUPABASE_ANON_KEY } from "./config.js";

const API = `${SUPABASE_URL.replace(/\/+$/, "")}/rest/v1`;
const H = {
  apikey: SUPABASE_ANON_KEY,
  Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
  "Content-Type": "application/json",
};

const $ = (id) => document.getElementById(id);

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

async function apiJson(path, opts = {}) {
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
    feed.innerHTML = `<div class="empty-state">কোনো পোস্ট পাওয়া যায়নি।</div>`;
    return;
  }

  feed.innerHTML = filtered
    .map(
      (p) => `
      <article class="post-card" data-id="${esc(p.id)}">
        <div class="post-top">
          <span class="badge badge-cat">${esc(p.category || "General")}</span>
          <span class="post-time">${p.created_at ? new Date(p.created_at).toLocaleDateString("bn-BD") : ""}</span>
        </div>
        <p class="post-desc">${esc(p.description || p.title || "")}</p>
        <div class="post-actions">
          <button type="button" class="btn-comment" data-open-id="${esc(p.id)}">মতামত দেখুন / দিন</button>
          <button type="button" class="btn-report" data-report-id="${esc(p.id)}">রিপোর্ট</button>
        </div>
      </article>
    `
    )
    .join("");
}

async function loadPosts() {
  const feed = $("feed");
  if (feed) feed.innerHTML = `<div class="empty-state">লোড হচ্ছে...</div>`;

  const order =
    activeTab === "discussed"
      ? "created_at.desc"
      : activeTab === "trending"
      ? "created_at.desc"
      : "created_at.desc";

  try {
    const rows = await apiJson(`/posts?select=*&order=${order}&limit=50`);
    posts = Array.isArray(rows) ? rows : [];
    renderPosts();
  } catch (err) {
    if (feed) {
      feed.innerHTML = `<div class="empty-state">পোস্ট লোড হয়নি: ${esc(err.message)}</div>`;
    }
  }
}

async function openComments(postId, text = "") {
  activePostId = postId;
  const post = posts.find((p) => String(p.id) === String(postId));

  if ($("detailMeta")) {
    $("detailMeta").textContent = post?.category || "Post";
  }
  if ($("detailContent")) {
    $("detailContent").innerHTML = `<p class="post-desc">${esc(text || post?.description || "")}</p>`;
  }
  if ($("commentsList")) {
    $("commentsList").innerHTML = `<div class="empty-state">লোড হচ্ছে...</div>`;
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
                <small>${c.created_at ? new Date(c.created_at).toLocaleString("bn-BD") : ""}</small>
              </div>
            `
            )
            .join("")
        : `<div class="empty-state">এখনো কোনো কমেন্ট নেই।</div>`;
    }
  } catch (err) {
    if ($("commentsList")) {
      $("commentsList").innerHTML = `<div class="empty-state">কমেন্ট লোড হয়নি: ${esc(err.message)}</div>`;
    }
  }
}

// Theme toggle
const savedTheme = localStorage.getItem("theme") || "light";
document.documentElement.setAttribute("data-theme", savedTheme);
$("themeToggle")?.addEventListener("click", () => {
  const cur = document.documentElement.getAttribute("data-theme") || "light";
  const next = cur === "light" ? "dark" : "light";
  document.documentElement.setAttribute("data-theme", next);
  localStorage.setItem("theme", next);
});

// Modals open/close
$("openPostModal")?.addEventListener("click", () => openM("postModal"));

document.addEventListener("click", (e) => {
  const closeTarget = e.target.closest("[data-close]");
  if (closeTarget) {
    closeM(closeTarget.getAttribute("data-close"));
    return;
  }

  const reportBtn = e.target.closest("[data-report-id]");
  if (reportBtn) {
    e.stopPropagation();
    if ($("reportTargetType")) $("reportTargetType").value = "post";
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

// Tabs & Category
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

// Create Post
$("postForm")?.addEventListener("submit", async (e) => {
  e.preventDefault();
  const desc = ($("postDesc")?.value || "").trim();
  if (!desc) return alert("সমস্যার বিবরণ লিখুন");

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
    alert("পোস্ট হয়নি: " + err.message);
  } finally {
    if (btn) btn.disabled = false;
  }
});

// Create Comment
$("commentForm")?.addEventListener("submit", async (e) => {
  e.preventDefault();
  const body = ($("commentBody")?.value || "").trim();
  if (!body) return alert("মতামত লিখুন");
  if (!activePostId) return alert("আগে একটি পোস্ট খুলুন");

  const parentVal = ($("replyParentId")?.value || "").trim();
  const payload = {
    post_id: activePostId,
    body,
  };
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
    alert("কমেন্ট হয়নি: " + err.message);
  } finally {
    if (btn) btn.disabled = false;
  }
});

// Report Submit
$("reportForm")?.addEventListener("submit", async (e) => {
  e.preventDefault();
  const targetType = $("reportTargetType")?.value || "post";
  const targetId = $("reportTargetId")?.value || "";
  const reason = $("reportReason")?.value || "";
  const details = ($("reportDetails")?.value || "").trim();

  if (!targetId || !reason) return alert("কারণ নির্বাচন করুন");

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
    alert("রিপোর্ট জমা হয়েছে।");
  } catch (err) {
    alert("রিপোর্ট হয়নি: " + err.message);
  }
});

loadPosts();
