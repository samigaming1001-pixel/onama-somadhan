// Report Submit
$("reportForm")?.addEventListener("submit", async (e) => {
  e.preventDefault();
  const targetType = $("reportTargetType")?.value || "post";
  const targetId = $("reportTargetId")?.value || "";
  const reason = $("reportReason")?.value || "";
  const details = ($("reportDetails")?.value || "").trim();

  if (!targetId || !reason) return alert("Please select a reason.");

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
    alert("Report submitted.");
  } catch (err) {
    alert("Failed to submit report: " + err.message);
  }
});
