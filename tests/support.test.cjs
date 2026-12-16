const test = require("node:test");
const assert = require("node:assert/strict");
const {approvedUrl} = require("../js/support.js");
test("accept only HTTPS provider payment page URLs", () => {
  assert.equal(approvedUrl("https://pages.razorpay.com/example"), "https://pages.razorpay.com/example");
  for (const bad of ["", "upi://pay?pa=test", "http://pages.razorpay.com/example", "https://pages.razorpay.com.evil.test/x", "https://pages.razorpay.com@evil.test/x", "https://user@pages.razorpay.com/x", "https://pages.razorpay.com/"]) assert.equal(approvedUrl(bad), null);
});
