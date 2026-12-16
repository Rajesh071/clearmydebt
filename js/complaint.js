(() => {
"use strict";
const get = id => document.getElementById(id);
const currency = n => n.toLocaleString('en-IN');

get('debtForm').addEventListener('submit', e => {
  e.preventDefault();
  const debt = Number(get('debt').value);
  const payment = Number(get('payment').value);
  if (!Number.isFinite(debt) || !Number.isFinite(payment) || debt <= 0 || payment <= 0) return;
  const months = Math.ceil(debt / payment);
  get('debtResult').textContent =
    `Outstanding debt: ₹${currency(debt)}\nMonthly repayment: ₹${currency(payment)}\nEstimated timeline: ${months} month(s), excluding future interest and fees.`;
});

get('complaintForm').addEventListener('submit', e => {
  e.preventDefault();
  const lender = get('lender').value.trim();
  const issue = get('issue').value;
  const description = get('description').value.trim();
  if (!lender || !description) { get("complaintResult").textContent = "Enter the lender name and describe your concern."; get("copyButton").hidden = true; get("downloadComplaint").hidden = true; get("printComplaint").hidden = true; return; }

  get('complaintResult').textContent =
`To: Grievance Redressal Officer, ${lender}

Subject: Formal grievance regarding ${issue}

Dear Sir/Madam,

I wish to formally raise the following concern:

${description}

I request that you investigate this matter, provide a written response, and ensure that all recovery practices and charges comply with applicable laws and regulatory requirements.

Please acknowledge this grievance and provide a complaint reference number.

I reserve the right to approach the appropriate regulatory or legal authority, where applicable.

Regards,
[Your Name]`;

  get('copyButton').hidden = false;
  get('downloadComplaint').hidden = false;
  get('printComplaint').hidden = false;
  get('copyButton').textContent = 'Copy complaint';
});

get('copyButton').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(get('complaintResult').textContent);
    get('copyButton').textContent = 'Copied successfully';
  } catch {
    get('copyButton').textContent = 'Please select and copy the draft manually';
  }
});

get("downloadComplaint").addEventListener("click", () => { const text = get("complaintResult").textContent; const url = URL.createObjectURL(new Blob([text], {type:"text/plain;charset=utf-8"})); const a=document.createElement("a"); a.href=url; a.download="complaint-draft.txt"; a.click(); setTimeout(()=>URL.revokeObjectURL(url),1000); });
get("printComplaint").addEventListener("click",()=>{document.body.classList.add("print-complaint");window.print();document.body.classList.remove("print-complaint");});
})();