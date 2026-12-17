// api/pay.js: starts an M-Pesa STK Push payment.
// MPESA_MODE is "mock" unless you set it to "live", so by default nothing
// here contacts Safaricom.
const PRICE_PER_TRAY = 450; // the server, not the browser, decides the price

function normalisePhone(input) {
  const d = String(input || "").replace(/\D/g, "");
  if (/^0[17]\d{8}$/.test(d)) return "254" + d.slice(1);
  if (/^254[17]\d{8}$/.test(d)) return d;
  return null;
}

async function handle(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "Use POST." });

  // Only accept requests coming from this site's own pages
  try {
    const origin = req.headers.origin;
    if (origin && new URL(origin).host !== req.headers.host) return res.status(403).json({ error: "Not allowed." });
  } catch (e) {
    return res.status(403).json({ error: "Not allowed." });
  }

  const trays = Number(req.body && req.body.trays);
  const phone = normalisePhone(req.body && req.body.phone);
  if (!Number.isInteger(trays) || trays < 1 || trays > 20) {
    return res.status(400).json({ error: "Choose between 1 and 20 trays." });
  }
  if (!phone) {
    return res.status(400).json({ error: "Enter a valid Safaricom number, e.g. 0712345678." });
  }
  const amount = trays * PRICE_PER_TRAY;

  if ((process.env.MPESA_MODE || "mock") !== "live") {
    // Test numbers: ending 0000 = customer cancels, 1111 = no funds, others = success
    const outcome = phone.endsWith("0000") ? "cancel" : phone.endsWith("1111") ? "nofunds" : "ok";
    return res.status(200).json({ mock: true, amount, checkoutRequestId: `ws_CO_MOCK_${outcome}_${Date.now()}` });
  }

  // Live Daraja call goes here once you have credentials.
  return res.status(501).json({ error: "Live M-Pesa is not configured yet." });
}

module.exports = async (req, res) => {
  try {
    return await handle(req, res);
  } catch (e) {
    console.error("pay error", e);
    return res.status(500).json({ error: "Something went wrong. Please try again." });
  }
};