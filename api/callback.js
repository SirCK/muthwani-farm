// api/callback.js: in live mode Safaricom POSTs the payment result here.
module.exports = (req, res) => {
  // Live mode: the callback address registered with Safaricom must end in ?token=<CALLBACK_TOKEN>
  if (process.env.MPESA_MODE === "live" && req.query.token !== process.env.CALLBACK_TOKEN) {
    return res.status(403).json({ ResultCode: 1, ResultDesc: "Forbidden" });
  }
  const cb = req.body && req.body.Body && req.body.Body.stkCallback;
  if (!cb) return res.status(400).json({ ResultCode: 1, ResultDesc: "Bad payload" });
  console.log("STK callback", JSON.stringify({ id: cb.CheckoutRequestID, code: cb.ResultCode, desc: cb.ResultDesc }));
  // Live mode: save the result (for example in a database) so /api/status can report it.
  return res.status(200).json({ ResultCode: 0, ResultDesc: "Accepted" });
};