// api/callback.js: in live mode Safaricom POSTs the payment result here.
module.exports = (req, res) => {
  const cb = req.body && req.body.Body && req.body.Body.stkCallback;
  if (!cb) return res.status(400).json({ ResultCode: 1, ResultDesc: "Bad payload" });
  console.log("STK callback", JSON.stringify({ id: cb.CheckoutRequestID, code: cb.ResultCode, desc: cb.ResultDesc }));
  // Live mode: save the result (for example in a database) so /api/status can report it.
  return res.status(200).json({ ResultCode: 0, ResultDesc: "Accepted" });