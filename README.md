# ClearMyDebt

Independent borrower-protection and debt-awareness prototype for India.

## Features
- Responsive navigation and four manual hero slides
- Six service cards; legal and mental wellness resources
- Debt repayment, multi-loan tracker, settlement and short-term loan cost calculators
- Cooling-off deadline checker (not legal eligibility determination)
- Complaint generator, copy, text download and print-to-PDF
- About, privacy and terms pages

## Local development
Run `python3 -m http.server 8080` and open http://localhost:8080.

## Tests
Run `node --test tests/calculations.test.cjs` with Node 20 or later.

## Privacy and limitations
Inputs stay in browser memory. No backend or paid consultations. Educational estimates only; no guaranteed settlement, legal representation, diagnosis or emergency care. Confirm official regulatory information and obtain qualified professional advice before launch of additional services.

## Optional UPI support
The support section defaults to disabled. After merchant approval, create a reusable hosted Razorpay Payment Page accepting voluntary contributions and UPI. Verify its ownership, displayed recipient, amount options, terms, and payment flow. Configure the public URL in `js/support-config.js` and update the payment availability wording on the terms and privacy pages before enabling. Never commit API secrets or use the site to collect loan repayments or professional consultation fees. Check actual receipts and refunds in the provider dashboard; this site does not verify payments. For commercial services use appropriate hosting and obtain legal review.

Test with `node --test tests/*.test.cjs`.
