// api/status.js: the browser polls this to learn the payment result.
// Mock mode reads the outcome from the id itself, so no database is needed.
module.exports = (req, res) => {
  if (process.env.MPESA_MODE === "live") {
    return res.status(501).json({ status: "failed", message: "Live status lookup is not configured yet." });
  }
  const m = String(req.query.id || "").match(/^ws_CO_MOCK_(ok|cancel|nofunds)_(\d+)$/);
  if (!m) return res.status(404).json({ status: "failed", message: "Unknown payment." });
  if (Date.now() - Number(m[2]) < 6000) return res.status(200).json({ status: "pending" });
  if (m[1] === "ok") return res.status(200).json({ status: "success", receipt: "MOCK" + m[2].slice(-7) });
  return res.status(200).json({
    status: "failed",
    message: m[1] === "cancel" ? "Payment cancelled on the phone." : "Insufficient M-Pesa balance."
  });
};