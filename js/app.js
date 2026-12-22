import { SUPABASE_URL, SUPABASE_ANON_KEY } from "./config.js";

const API = `${SUPABASE_URL}/rest/v1`;
const H = { apikey: SUPABASE_ANON_KEY, Authorization: `Bearer ${SUPABASE_ANON_KEY}`, "Content-Type": "application/json" };
let posts = [], tab = "latest", cat = "All", q = "", activeId = null;

const $ = (id) => document.getElementById(id);
const esc = (s = "") => s.replace(/[&<>"']/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;" }[m]));
const ago = (iso) => {
  const d = Math.floor((Date.now() - new Date(iso)) / 1000);
  return d < 60 ? "এইমাত্র" : d < 3600 ? `${Math.floor(d / 60)} মিনিট আগে` : d < 86400 ? `${Math.floor(d / 3600)} ঘণ্টা আগে` : `${Math.floor(d / 86400)} দিন আগে`;
};
const tokens = () => JSON.parse(localStorage.getItem("onama_tokens") || "{}");

async function sha256(t) {
  const b = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(t));
  return [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, "0")).join("");
}

function setTheme(t) {
  document.documentElement.setAttribute("data-theme", t);
  localStorage.setItem("onama_theme", t);
  $("themeToggle").textContent = t === "dark" ? "☀️" : "🌙";
}
$("themeToggle").onclick = () => setTheme(document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark");

const openM = (id) => $(id).classList.remove("hidden");
const closeM = (id) => $(id).classList.add("hidden");
document.querySelectorAll("[data-close]").forEach((b) => (b.onclick = () => closeM(b.dataset.close)));
document.querySelectorAll(".modal").forEach((m) => (m.onclick = (e) => e.target === m && m.classList.add("hidden")));
$("openPostModal").onclick = () => openM("postModal");

async function loadPosts() {
  $("feed").innerHTML = `<div class="empty-state">লোড হচ্ছে...</div>`;
  try {
    const r = await fetch(
      `${API}/posts?select=id,title,description,category,location,is_solved,views_count,comments_count,created_at&is_hidden=eq.false&order=created_at.desc`,
      { headers: H }
    );
    const data = await r.json();
    if (!r.ok) {
      throw new Error(data?.message || data?.hint || `HTTP ${r.status}`);
    }
    posts = Array.isArray(data) ? data : [];
    render();
  } catch (err) {
    $("feed").innerHTML = `<div class="empty-state">লোড করা যায়নি: ${esc(err.message || "অজানা ত্রুটি")}</div>`;
  }
}



function render() {
  let list = posts.filter((p) => (cat === "All" || p.category === cat) && (!q || `${p.title} ${p.description} ${p.category}`.toLowerCase().includes(q)));
  if (tab === "trending") list.sort((a, b) => (b.comments_count * 3 + (b.views_count || 0) * 0.2) - (a.comments_count * 3 + (a.views_count || 0) * 0.2));
  else if (tab === "discussed") list.sort((a, b) => b.comments_count - a.comments_count);
  else list.sort((a, b) => new Date(b.created_at) - new Date(a.created_at));

  if (!list.length) return ($("feed").innerHTML = `<div class="empty-state">কোনো পোস্ট নেই। প্রথম সমস্যাটি লিখুন!</div>`);
  $("feed").innerHTML = list.map((p) => `
    <article class="post-card" data-id="${p.id}">
      <div class="post-meta"><span class="badge badge-cat">${esc(p.category)}</span>${p.is_solved ? `<span class="badge badge-solved">✓ Solved</span>` : ""}${p.location ? `<span>📍 ${esc(p.location)}</span>` : ""}<span>• ${ago(p.created_at)}</span></div>
      <h3 class="post-title">${esc(p.title)}</h3>
      <p class="post-desc">${esc(p.description)}</p>
      <div class="post-footer"><span>💬 ${p.comments_count || 0}টি মতামত</span><span>পড়ুন →</span></div>
    </article>`).join("");
  document.querySelectorAll(".post-card").forEach((c) => (c.onclick = () => openDetail(c.dataset.id)));
}

document.querySelectorAll(".tab-btn").forEach((b) => (b.onclick = () => { document.querySelectorAll(".tab-btn").forEach((x) => x.classList.remove("active")); b.classList.add("active"); tab = b.dataset.tab; render(); }));
document.querySelectorAll(".cat-chip").forEach((c) => (c.onclick = () => { document.querySelectorAll(".cat-chip").forEach((x) => x.classList.remove("active")); c.classList.add("active"); cat = c.dataset.cat; render(); }));
$("searchInput").oninput = (e) => { q = e.target.value.trim().toLowerCase(); render(); };

$("postForm").onsubmit = async (e) => {
  e.preventDefault();
  if (Date.now() - Number(localStorage.getItem("onama_last_post") || 0) < 30000) return alert("৩০ সেকেন্ড পর আবার চেষ্টা করুন।");
  const title = $("postTitle").value.trim(), category = $("postCategory").value, location = $("postLocation").value.trim() || null, description = $("postDesc").value.trim();
  if (localStorage.getItem("onama_last_title") === title.toLowerCase()) return alert("একই শিরোনামে পরপর দুবার পোস্ট করা যাবে না।");
  const btn = $("submitPostBtn"); btn.disabled = true;
  try {
    const tok = crypto.randomUUID(), hash = await sha256(tok);
    const r = await fetch(`${API}/posts`, { method: "POST", headers: { ...H, Prefer: "return=representation" }, body: JSON.stringify({ title, category, location, description, edit_token_hash: hash }) });
    const [created] = await r.json();
    const map = tokens(); map[created.id] = tok; localStorage.setItem("onama_tokens", JSON.stringify(map));
    localStorage.setItem("onama_last_post", String(Date.now())); localStorage.setItem("onama_last_title", title.toLowerCase());
    $("postForm").reset(); closeM("postModal"); await loadPosts();
  } catch { alert("পোস্ট করা যায়নি।"); } finally { btn.disabled = false; }
};

async function openDetail(id) {
  activeId = id;
  const p = posts.find((x) => x.id === id);
  if (!p) return;
  $("detailMeta").textContent = p.category;
  const tok = tokens()[id];
  $("detailContent").innerHTML = `
    <h3 style="margin-bottom:8px;">${esc(p.title)}</h3>
    <div class="post-meta" style="margin-bottom:10px;">${p.is_solved ? `<span class="badge badge-solved">✓ Solved</span>` : ""}${p.location ? `<span>📍 ${esc(p.location)}</span>` : ""}<span>• ${ago(p.created_at)}</span></div>
    <p style="white-space:pre-wrap;margin-bottom:12px;">${esc(p.description)}</p>
    <div style="display:flex;gap:8px;flex-wrap:wrap;">
      ${tok && !p.is_solved ? `<button id="solveBtn" class="btn btn-solved">✓ Solved করুন</button>` : ""}
      <button id="repPost" class="btn btn-danger">রিপোর্ট করুন</button>
    </div>`;
  $("repPost").onclick = () => openRep("post", id);
  if ($("solveBtn")) $("solveBtn").onclick = async () => {
    const ok = await (await fetch(`${API}/rpc/mark_post_solved`, { method: "POST", headers: H, body: JSON.stringify({ p_post_id: id, p_edit_token: tok }) })).json();
    if (ok) { await loadPosts(); openDetail(id); }
  };
  resetReply(); openM("detailModal"); await loadComments(id);
}

async function loadComments(id) {
  const list = await (await fetch(`${API}/comments?select=id,parent_id,body,created_at&post_id=eq.${id}&is_hidden=eq.false&order=created_at.asc`, { headers: H })).json();
  if (!list.length) return ($("commentsList").innerHTML = `<p style="font-size:0.85rem;color:var(--muted);">এখনো কোনো মতামত নেই।</p>`);
  const roots = list.filter((c) => !c.parent_id), reps = list.filter((c) => c.parent_id);
  $("commentsList").innerHTML = roots.map((c) => `
    <div class="comment-item"><div style="font-size:0.75rem;color:var(--muted);">অনামা • ${ago(c.created_at)}</div><p style="white-space:pre-wrap;">${esc(c.body)}</p><div class="comment-actions"><button class="link-btn" data-r="${c.id}">রিপ্লাই</button><button class="link-btn danger" data-rc="${c.id}">রিপোর্ট</button></div></div>
    ${reps.filter((r) => r.parent_id === c.id).map((r) => `<div class="comment-item comment-reply"><div style="font-size:0.75rem;color:var(--muted);">অনামা • ${ago(r.created_at)}</div><p style="white-space:pre-wrap;">${esc(r.body)}</p><div class="comment-actions"><button class="link-btn danger" data-rc="${r.id}">রিপোর্ট</button></div></div>`).join("")}`).join("");
  document.querySelectorAll("[data-r]").forEach((b) => (b.onclick = () => { $("replyParentId").value = b.dataset.r; $("replyNotice").classList.remove("hidden"); }));
  document.querySelectorAll("[data-rc]").forEach((b) => (b.onclick = () => openRep("comment", b.dataset.rc)));
}

const resetReply = () => { $("replyParentId").value = ""; $("replyNotice").classList.add("hidden"); };
$("cancelReply").onclick = resetReply;

$("commentForm").onsubmit = async (e) => {
  e.preventDefault();
  const body = $("commentBody").value.trim(), parent_id = $("replyParentId").value || null;
  await fetch(`${API}/comments`, { method: "POST", headers: H, body: JSON.stringify({ post_id: activeId, parent_id, body }) });
  $("commentBody").value = ""; resetReply(); await loadComments(activeId); await loadPosts();
};

const openRep = (type, id) => { $("reportTargetType").value = type; $("reportTargetId").value = id; openM("reportModal"); };
$("reportForm").onsubmit = async (e) => {
  e.preventDefault();
  await fetch(`${API}/reports`, { method: "POST", headers: H, body: JSON.stringify({ target_type: $("reportTargetType").value, target_id: $("reportTargetId").value, reason: $("reportReason").value, details: $("reportDetails").value.trim() || null }) });
  alert("রিপোর্ট জমা হয়েছে। ধন্যবাদ!"); $("reportForm").reset(); closeM("reportModal");
};

setTheme(localStorage.getItem("onama_theme") || "light");
loadPosts();
