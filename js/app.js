import { SUPABASE_URL, SUPABASE_ANON_KEY } from "./config.js";

const API = `${SUPABASE_URL}/rest/v1`;
const H = {
  apikey: SUPABASE_ANON_KEY,
  Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
  "Content-Type": "application/json"
};

const $ = (id) => document.getElementById(id);
const esc = (s = "") =>
  String(s).replace(/[&<>"']/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));

let posts = [];

function setTheme(t) {
  document.documentElement.setAttribute("data-theme", t);
  localStorage.setItem("onama_theme", t);
  $("themeToggle").textContent = t === "dark" ? "☀️" : "🌙";
}
setTheme(localStorage.getItem("onama_theme") || "dark");
$("themeToggle").onclick = () =>
  setTheme(document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark");

const openM = (id) => $(id).classList.remove("hidden");
const closeM = (id) => $(id).classList.add("hidden");
document.querySelectorAll("[data-close]").forEach((b) => (b.onclick = () => closeM(b.dataset.close)));
$("openPostModal").onclick = () => openM("postModal");

async function loadPosts() {
  $("feed").innerHTML = `<div class="empty-state">লোড হচ্ছে...</div>`;
  try {
    const r = await fetch(
      `${API}/posts?select=id,description,created_at&is_hidden=eq.false&order=created_at.desc`,
      { headers: H }
    );
    const data = await r.json();
    if (!r.ok) throw new Error(data?.message || `HTTP ${r.status}`);
    posts = Array.isArray(data) ? data : [];
    render();
  } catch (err) {
    $("feed").innerHTML = `<div class="empty-state">লোড করা যায়নি: ${esc(err.message)}</div>`;
  }
}

function render() {
  if (!posts.length) {
    $("feed").innerHTML = `<div class="empty-state">কোনো পোস্ট নেই।</div>`;
    return;
  }
  $("feed").innerHTML = posts
    .map(
      (p) => `
      <article class="post-card">
        <p class="post-desc">${esc(p.description || "")}</p>
      </article>`
    )
    .join("");
}

$("postForm").onsubmit = async (e) => {
  e.preventDefault();
  const description = $("postDesc").value.trim();
  if (!description) return alert("কিছু লিখুন");

  const btn = $("submitPostBtn");
  btn.disabled = true;
  try {
    const r = await fetch(`${API}/posts`, {
      method: "POST",
      headers: { ...H, Prefer: "return=representation" },
      body: JSON.stringify({ description })
    });
    const data = await r.json();
    if (!r.ok) throw new Error(data?.message || `HTTP ${r.status}`);
    $("postForm").reset();
    closeM("postModal");
    await loadPosts();
  } catch (err) {
    alert("পোস্ট হয়নি: " + err.message);
  } finally {
    btn.disabled = false;
  }
};

loadPosts();
let activePostId = null;

async function openComments(postId, text) {
  activePostId = postId;
  $("detailContent").innerHTML = `<p class="post-desc">${esc(text || "")}</p>`;
  $("commentsList").innerHTML = "লোড হচ্ছে...";
  openM("detailModal");

  try {
    const r = await fetch(
      `${API}/comments?post_id=eq.${encodeURIComponent(postId)}&select=*&order=created_at.asc`,
      { headers: H }
    );
    const rows = await r.json();
    if (!r.ok) throw new Error(rows?.message || `HTTP ${r.status}`);
    $("commentsList").innerHTML = Array.isArray(rows) && rows.length
      ? rows.map((c) => `<div class="comment-item">${esc(c.body ?? c.content ?? "")}</div>`).join("")
      : `<div class="empty-state">এখনো কোনো কমেন্ট নেই।</div>`;
  } catch (err) {
    $("commentsList").innerHTML = `<div class="empty-state">কমেন্ট লোড হয়নি: ${esc(err.message)}</div>`;
  }
}

$("feed").addEventListener("click", (e) => {
  const card = e.target.closest(".post-card");
  if (!card) return;
  const post = posts.find((p) => String(p.id) === String(card.dataset.id));
  if (post) openComments(post.id, post.description);
});

$("commentForm").onsubmit = async (e) => {
  e.preventDefault();
  const commentText = $("commentBody").value.trim();
  if (!commentText) return alert("কমেন্ট লিখুন");
  if (!activePostId) return alert("আগে একটি পোস্টে ক্লিক করুন");

  const btn = $("submitCommentBtn");
  if (btn) btn.disabled = true;

  try {
    const r = await fetch(`${API}/comments`, {
      method: "POST",
      headers: { ...H, Prefer: "return=representation" },
      body: JSON.stringify({
        post_id: activePostId,
        body: commentText
      })
    });
    const text = await r.text();
    let data = {};
    try { data = JSON.parse(text); } catch {}
    if (!r.ok) {
      throw new Error(data?.message || data?.details || text || `HTTP ${r.status}`);
    }

    $("commentBody").value = "";
    const post = posts.find((p) => String(p.id) === String(activePostId));
    await openComments(activePostId, post?.description);
  } catch (err) {
    alert("কমেন্ট হয়নি: " + err.message);
  } finally {
    if (btn) btn.disabled = false;
  }
};
