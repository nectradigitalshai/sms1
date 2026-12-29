const esc = (x) =>
  String(x ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');

const fmt = (x) => {
  if (x == null || x === '') return '';
  return String(x).replace(/\.00$/, '');
};

const fmtMoney = (x) => {
  if (x == null || x === '') return '';
  const n = Number(x);
  if (!Number.isFinite(n)) return fmt(x);
  return n.toLocaleString('en-IN', { minimumFractionDigits: n % 1 === 0 ? 0 : 2, maximumFractionDigits: 2 });
};

const fmtDate = (x) => {
  if (!x) return '';
  const iso = String(x).match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (iso) return [iso[3], iso[2], iso[1]].join('/');
  const d = new Date(x);
  return Number.isNaN(d.getTime()) ? String(x) : d.toLocaleDateString('en-GB');
};

const cents = (x) => Math.round(Number(x || 0) * 100);

const box = (checked, label) =>
  `<span class="chk-wrap"><span class="chk${checked ? ' on' : ''}">${checked ? '&#10003;' : ''}</span>${esc(label)}</span>`;

const val = (v, cls = '') =>
  `<span class="field-val${cls ? ` ${cls}` : ''}">${v != null && String(v).trim() ? esc(v) : '&nbsp;'}</span>`;

const photoHtml = (role, path, label) => {
  const file = String(path || '').split(/[\\/]/).pop();
  const hasImg = /^[\w .()-]+\.(png|jpe?g|webp)$/i.test(file);
  return `<div class="photo-slot">
    <span class="photo-label">${esc(label)}</span>
    ${hasImg ? `<img class="photo" data-role="${role}" src="/DocumentUpload/${encodeURIComponent(file)}" alt="${esc(label)}">` : ''}
  </div>`;
};

const buildContactLine = (co) => {
  const rawPhone = co.phone || '';
  const rawEmail = co.email || '';
  const rawWeb = co.website || co.webcontact || '';
  const parts = [];
  if (rawPhone) parts.push(`Contact: ${esc(rawPhone)}`);
  if (rawEmail) parts.push(`Email: ${esc(rawEmail)}`);
  if (rawWeb) parts.push(/^https?:|^www\./i.test(rawWeb.trim()) ? `Web: ${esc(rawWeb)}` : esc(rawWeb));
  return parts.join(' &nbsp;|&nbsp; ');
};

export default function applicationForm(a, { form: m, company: apiCo }, fallbackCo = {}) {
  for (const [key, field] of Object.entries({ recordId: 'ID', branchId: 'Branch_ID', memberId: 'Member_Id', application: 'appNo' })) {
    if (String(a[key]) !== String(m[field])) throw Error('Application mismatch');
  }

  const co = {
    name: apiCo?.name || fallbackCo?.name || 'Superbond Micro Services Foundation',
    address: apiCo?.address || fallbackCo?.address || '',
    phone: apiCo?.phone || '',
    email: apiCo?.email || '',
    website: apiCo?.website || apiCo?.webcontact || fallbackCo?.webcontact || '',
  };
  const coUpper = co.name.toUpperCase();
  const contactLine = buildContactLine(co);

  const gender = String(m.gender || '').toLowerCase();
  const marital = String(m.Meritalstatus || '');
  const business = String(m.BusNatureOfBusiness || '').toLowerCase();
  const freq = String(m.PlanMode || '').toLowerCase();
  const payMode = String(m.PaymentMode || '');
  const interest = m.total != null ? (cents(m.total) - cents(m.Prod_Amo)) / 100 : m.InterestAmt;

  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>Loan Application Form - ${esc(m.appNo)}</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Noto+Sans+Devanagari:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap" rel="stylesheet">
<style>
  @page { size: A4; margin: 0; }
  * { box-sizing: border-box; }
  body {
    margin: 0;
    font-family: 'Inter', 'Noto Sans Devanagari', 'Plus Jakarta Sans', system-ui, sans-serif;
    color: #1f1433;
    font-size: 9.2pt;
    line-height: 1.32;
    background: #eef1f7;
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }
  main.sheet {
    width: 210mm;
    height: 296.5mm;
    padding: 7.5mm 9mm;
    background: #fff;
    position: relative;
    overflow: hidden;
    display: flex;
    flex-direction: column;
    break-after: page;
    page-break-after: always;
  }
  main.sheet:last-child {
    break-after: auto;
    page-break-after: auto;
  }
  .frame {
    flex: 1;
    display: flex;
    flex-direction: column;
    border: 1.6pt solid #3f1661;
    border-radius: 3pt;
    padding: 10pt 12pt 8pt;
    position: relative;
  }
  .frame::before {
    content: '';
    position: absolute;
    inset: 2pt;
    border: 0.5pt solid #d8c6ee;
    border-radius: 1.5pt;
    pointer-events: none;
  }
  .hdr {
    display: flex;
    align-items: center;
    gap: 12pt;
    padding-bottom: 7pt;
    border-bottom: 2pt solid #3f1661;
    position: relative;
  }
  .hdr::after {
    content: '';
    position: absolute;
    left: 0;
    right: 0;
    bottom: -3.5pt;
    height: 1pt;
    background: linear-gradient(90deg, #3f1661 0%, #c0268a 55%, #f59e0b 100%);
  }
  .sb-logo {
    width: 68pt;
    height: 46pt;
    object-fit: contain;
    flex-shrink: 0;
  }
  .hdr-text { flex: 1; min-width: 0; }
  .hdr-text h1 {
    font-family: 'Plus Jakarta Sans', 'Inter', sans-serif;
    font-size: 15.8pt;
    font-weight: 800;
    color: #2b0f47;
    letter-spacing: 0.25pt;
    line-height: 1.12;
    margin: 0 0 2.5pt;
  }
  .hdr-text p {
    margin: 1pt 0 0;
    font-size: 8pt;
    font-weight: 500;
    color: #4a3b63;
  }
  .form-bar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8pt;
    background: #f4eefc;
    border: 0.75pt solid #d5c1ef;
    border-radius: 2pt;
    padding: 4pt 8pt;
    margin: 8pt 0 6pt;
    font-family: 'Plus Jakarta Sans', 'Noto Sans Devanagari', sans-serif;
    font-size: 8.6pt;
    font-weight: 700;
    color: #2b0f47;
  }
  .form-bar .bar-title {
    text-transform: uppercase;
    letter-spacing: 0.35pt;
  }
  .form-bar .bar-meta {
    display: flex;
    gap: 12pt;
    font-weight: 600;
    font-size: 8.2pt;
  }
  .form-bar .bar-meta span b { color: #3f1661; }
  .sec-with-photo {
    display: flex;
    gap: 10pt;
    align-items: flex-start;
  }
  .sec-with-photo .sec-fields { flex: 1; min-width: 0; }
  .sec {
    margin-top: 5.5pt;
  }
  .sec-head {
    font-family: 'Plus Jakarta Sans', 'Noto Sans Devanagari', sans-serif;
    font-size: 8.8pt;
    font-weight: 700;
    color: #fff;
    background: linear-gradient(90deg, #3f1661 0%, #6d28a0 100%);
    padding: 2.6pt 7pt;
    border-radius: 2pt;
    margin: 0 0 4pt;
    letter-spacing: 0.15pt;
  }
  .grid {
    display: grid;
    grid-template-columns: repeat(12, 1fr);
    gap: 3.4pt 8pt;
    padding: 0 2pt;
  }
  .col-12 { grid-column: span 12; }
  .col-8 { grid-column: span 8; }
  .col-7 { grid-column: span 7; }
  .col-6 { grid-column: span 6; }
  .col-5 { grid-column: span 5; }
  .col-4 { grid-column: span 4; }
  .col-3 { grid-column: span 3; }
  .field {
    display: flex;
    align-items: baseline;
    gap: 4pt;
    min-width: 0;
  }
  .field-lbl {
    font-family: 'Plus Jakarta Sans', 'Inter', sans-serif;
    font-size: 7.7pt;
    font-weight: 700;
    color: #463262;
    white-space: nowrap;
    flex-shrink: 0;
  }
  .field-val {
    flex: 1;
    min-width: 0;
    border-bottom: 0.7pt solid #9c8db5;
    padding: 0 3pt 0.8pt;
    font-size: 8.4pt;
    font-weight: 600;
    color: #160c26;
    font-variant-numeric: tabular-nums;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    min-height: 11.5pt;
  }
  .field-val.wrap {
    white-space: normal;
    line-height: 1.24;
  }
  .chk-row {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 6pt;
    min-height: 12pt;
    font-size: 8pt;
    font-weight: 500;
    color: #1f1433;
  }
  .chk-wrap {
    display: inline-flex;
    align-items: center;
    gap: 2.5pt;
    white-space: nowrap;
  }
  .chk {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 8.8pt;
    height: 8.8pt;
    border: 0.85pt solid #463262;
    border-radius: 1.5pt;
    font-size: 7pt;
    line-height: 1;
    font-weight: 700;
    color: #3f1661;
    background: #fff;
  }
  .chk.on {
    background: #f1e6fd;
    border-color: #3f1661;
  }
  .photo-slot {
    width: 28mm;
    height: 31mm;
    border: 1pt solid #3f1661;
    border-radius: 2pt;
    background: #faf7fe;
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
    text-align: center;
    flex-shrink: 0;
    margin-top: 1pt;
    overflow: hidden;
  }
  .photo-label {
    font-size: 7.2pt;
    font-weight: 600;
    color: #84739f;
    padding: 4pt;
    line-height: 1.25;
  }
  .photo-slot img.photo {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    background: #fff;
  }
  .p1-sign {
    margin-top: auto;
    padding-top: 16pt;
    display: flex;
    justify-content: space-between;
    align-items: flex-end;
    font-family: 'Plus Jakarta Sans', 'Noto Sans Devanagari', sans-serif;
    font-size: 8.2pt;
    color: #4a3b63;
  }
  .sig-line {
    min-width: 155pt;
    border-top: 0.9pt solid #2b0f47;
    padding-top: 3pt;
    text-align: center;
    font-weight: 700;
    color: #2b0f47;
    font-size: 8.3pt;
  }
  .page-foot {
    margin-top: 4pt;
    display: flex;
    justify-content: space-between;
    font-size: 7pt;
    color: #6b5c82;
    border-top: 0.5pt solid #e2d8f0;
    padding-top: 2.5pt;
  }

  /* Page 2 - Hindi Joint Declaration */
  .p2-hdr {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10pt;
    padding-bottom: 6pt;
    border-bottom: 1.6pt solid #3f1661;
    margin-bottom: 10pt;
  }
  .p2-hdr-left { display: flex; align-items: center; gap: 8pt; }
  .p2-hdr-left img { width: 44pt; height: 30pt; object-fit: contain; }
  .p2-hdr-left .co-sm {
    font-family: 'Plus Jakarta Sans', sans-serif;
    font-size: 11.2pt;
    font-weight: 800;
    color: #2b0f47;
    line-height: 1.15;
  }
  .p2-hdr-meta {
    text-align: right;
    font-size: 7.8pt;
    color: #463262;
    line-height: 1.35;
  }
  .hindi-body {
    font-family: 'Noto Sans Devanagari', 'Inter', sans-serif;
    font-size: 9.6pt;
    line-height: 1.58;
    color: #1e1330;
    flex: 1;
    display: flex;
    flex-direction: column;
  }
  .hindi-title {
    background: #f4eefc;
    border-left: 3.5pt solid #3f1661;
    padding: 6pt 10pt;
    font-size: 12pt;
    font-weight: 700;
    color: #2b0f47;
    margin: 2pt 0 10pt;
  }
  .hindi-body p {
    margin: 0 0 8pt;
    text-align: justify;
  }
  .hindi-sub {
    font-size: 10.2pt;
    font-weight: 700;
    color: #3f1661;
    margin: 10pt 0 5pt;
    padding-bottom: 2pt;
    border-bottom: 0.75pt solid #d9c9ee;
  }
  .hindi-list {
    margin: 0 0 6pt;
    padding-left: 18pt;
  }
  .hindi-list li {
    margin-bottom: 6pt;
    padding-left: 3pt;
    text-align: justify;
  }
  .confirm-box {
    background: #faf7fe;
    border: 0.8pt solid #cbb4ea;
    border-radius: 3pt;
    padding: 8pt 10pt;
    margin-top: 10pt;
  }
  .p2-signs {
    margin-top: auto;
    padding-top: 42pt;
    display: flex;
    justify-content: space-between;
    gap: 16pt;
  }
  .p2-signs .sig-line { min-width: 135pt; }

  @media screen {
    body { padding: 12px 0; }
    main.sheet {
      margin: 0 auto 16px;
      box-shadow: 0 10px 30px rgba(43, 15, 71, 0.14);
    }
  }
</style>
</head>
<body>
  <main class="sheet">
    <div class="frame">
      <header class="hdr">
        <img class="sb-logo" src="/Images/superbond-logo.png" alt="Superbond Micro Services Foundation">
        <div class="hdr-text">
          <h1>${esc(coUpper)}</h1>
          ${co.address ? `<p>Head Office: ${esc(co.address)}</p>` : ''}
          ${contactLine ? `<p>${contactLine}</p>` : ''}
        </div>
      </header>

      <div class="form-bar">
        <span class="bar-title">Loan Application Form / ऋण आवेदन पत्र</span>
        <span class="bar-meta">
          <span><b>Branch:</b> ${esc(m.Branch || '—')}</span>
          <span><b>Code:</b> ${esc(m.Branch_ID || '—')}</span>
          <span><b>App No:</b> ${esc(m.appNo || '—')}</span>
        </span>
      </div>

      <section class="sec">
        <h2 class="sec-head">Personal Information (व्यक्तिगत जानकारी)</h2>
        <div class="sec-with-photo">
          <div class="sec-fields">
            <div class="grid">
              <div class="field col-7"><span class="field-lbl">Applicant Name:</span>${val(m.Name)}</div>
              <div class="field col-5"><span class="field-lbl">Date of Birth:</span>${val(fmtDate(m.Mdob))}</div>
              <div class="field col-7"><span class="field-lbl">Father / Husband Name:</span>${val(m.f_name)}</div>
              <div class="field col-5"><span class="field-lbl">Gender:</span><div class="chk-row">${box(gender === 'male', 'Male')}${box(gender === 'female', 'Female')}${box(gender === 'other', 'Other')}</div></div>
              <div class="field col-6"><span class="field-lbl">Marital Status:</span><div class="chk-row">${box(/^married$/i.test(marital), 'Married')}${box(/^unmarried|^single$/i.test(marital), 'Unmarried')}</div></div>
              <div class="field col-6"><span class="field-lbl">Mobile Number:</span>${val(m.mobile)}</div>
              <div class="field col-6"><span class="field-lbl">Alternate No:</span>${val(m.AltMobile)}</div>
              <div class="field col-6"><span class="field-lbl">Aadhaar Number:</span>${val(m.AdharNo)}</div>
              <div class="field col-5"><span class="field-lbl">PAN Card No:</span>${val(m.panno)}</div>
              <div class="field col-7"><span class="field-lbl">Nominee Name:</span>${val(m.NewNomneeName || m.NomName)}</div>
              <div class="field col-7"><span class="field-lbl">Nominee Relation:</span>${val(m.NewNomneeRelation || m.Relation)}</div>
              <div class="field col-5"><span class="field-lbl">Nominee Age:</span>${val(m.NewNomneeAge || m.NomAge)}</div>
            </div>
          </div>
          ${photoHtml('photo', m.Image_Path, 'Customer Photo')}
        </div>
      </section>

      <section class="sec">
        <h2 class="sec-head">Address Details (पता विवरण)</h2>
        <div class="grid">
          <div class="field col-12"><span class="field-lbl">Address:</span>${val(m.Presentresidencaddress || m.Address, 'wrap')}</div>
          <div class="field col-6"><span class="field-lbl">Post Office:</span>${val(m.PresentPostOffice)}</div>
          <div class="field col-6"><span class="field-lbl">District:</span>${val(m.districtName)}</div>
          <div class="field col-6"><span class="field-lbl">State:</span>${val(m.stateName)}</div>
          <div class="field col-6"><span class="field-lbl">Pin Code:</span>${val(m.PresentPincode)}</div>
        </div>
      </section>

      <section class="sec">
        <h2 class="sec-head">Business Details (व्यवसाय विवरण)</h2>
        <div class="grid">
          <div class="field col-12"><span class="field-lbl">Business Name:</span>${val(m.BusNameofentity || m.BusTradeName)}</div>
          <div class="field col-12"><span class="field-lbl">Type of Business:</span><div class="chk-row">${box(business === 'shop', 'Shop')}${box(business === 'service', 'Service')}${box(business === 'manufacturing', 'Manufacturing')}${box(business === 'other', 'Other')}</div></div>
          <div class="field col-12"><span class="field-lbl">Business Location:</span>${val(m.BusAddress, 'wrap')}</div>
        </div>
      </section>

      <section class="sec">
        <h2 class="sec-head">Bank Details (बैंक विवरण)</h2>
        <div class="grid">
          <div class="field col-7"><span class="field-lbl">Bank Name:</span>${val(m.BankName)}</div>
          <div class="field col-5"><span class="field-lbl">Branch:</span>${val(m.BankBranch)}</div>
          <div class="field col-7"><span class="field-lbl">Account Number:</span>${val(m.BankaccNo)}</div>
          <div class="field col-5"><span class="field-lbl">IFSC Code:</span>${val(m.BankIfscCode)}</div>
        </div>
      </section>

      <section class="sec">
        <h2 class="sec-head">Loan Details (लोन विवरण)</h2>
        <div class="grid">
          <div class="field col-4"><span class="field-lbl">Member ID:</span>${val(m.Member_Id)}</div>
          <div class="field col-4"><span class="field-lbl">Loan ID:</span>${val(m.LoanId)}</div>
          <div class="field col-4"><span class="field-lbl">Loan Date:</span>${val(fmtDate(m.Disb_Date || m.regDate))}</div>

          <div class="field col-4"><span class="field-lbl">Loan Amount (₹):</span>${val(fmtMoney(m.Prod_Amo))}</div>
          <div class="field col-4"><span class="field-lbl">File Charge (₹):</span>${val(fmtMoney(m.FormFee))}</div>
          <div class="field col-4"><span class="field-lbl">Processing Fee (₹):</span>${val(fmtMoney(m.procesfee))}</div>

          <div class="field col-4"><span class="field-lbl">GST Fee (₹):</span>${val(fmtMoney(m.GSTAmount))}</div>
          <div class="field col-4"><span class="field-lbl">Insurance Fee (₹):</span>${val(fmtMoney(m.insurancefee))}</div>
          <div class="field col-4"><span class="field-lbl">Disbursement Amt (₹):</span>${val(fmtMoney(m.DisbursmentAmt))}</div>

          <div class="field col-6"><span class="field-lbl">Interest Amount (₹):</span>${val(fmtMoney(interest))}</div>
          <div class="field col-6"><span class="field-lbl">Total Loan Amount (₹):</span>${val(fmtMoney(m.total))}</div>

          <div class="field col-7"><span class="field-lbl">Frequency:</span><div class="chk-row">${box(freq === 'daily', 'Daily')}${box(freq === 'weekly', 'Weekly')}${box(freq === 'monthly', 'Monthly')}</div></div>
          <div class="field col-5"><span class="field-lbl">Payment Mode:</span><div class="chk-row">${box(/^cash/i.test(payMode), 'Cash')}${box(/^bank/i.test(payMode), 'Bank')}</div></div>

          <div class="field col-4"><span class="field-lbl">EMI Amount (₹):</span>${val(fmtMoney(m.emi ?? m.DenomAmount))}</div>
          <div class="field col-4"><span class="field-lbl">No. of EMI:</span>${val(m.installments || m.NoOfInst)}</div>
          <div class="field col-4"><span class="field-lbl">Interest Rate (%):</span>${val(fmt(m.ROI))}</div>

          <div class="field col-6"><span class="field-lbl">Loan Closing Date:</span>${val(fmtDate(m.closing))}</div>
          <div class="field col-6"><span class="field-lbl">Repayment Mode:</span><div class="chk-row">${box(false, 'Cash')}${box(false, 'Auto Debit')}</div></div>
        </div>
      </section>

      <section class="sec">
        <h2 class="sec-head">Guarantor Details (गारंटर विवरण)</h2>
        <div class="sec-with-photo">
          <div class="sec-fields">
            <div class="grid">
              <div class="field col-7"><span class="field-lbl">Guarantor Name:</span>${val(m.guarantor)}</div>
              <div class="field col-5"><span class="field-lbl">Date of Birth:</span>${val(fmtDate(m.guarDob))}</div>
              <div class="field col-7"><span class="field-lbl">Father's Name:</span>${val(m.guarFather)}</div>
              <div class="field col-5"><span class="field-lbl">Mobile No:</span>${val(m.guarMobile)}</div>
              <div class="field col-6"><span class="field-lbl">Aadhaar Card No:</span>${val(m.guarAadhaar)}</div>
              <div class="field col-6"><span class="field-lbl">PAN Card No:</span>${val(m.guarPan)}</div>
              <div class="field col-8"><span class="field-lbl">Address:</span>${val(m.guarAddress, 'wrap')}</div>
              <div class="field col-4"><span class="field-lbl">Pin Code:</span>${val(m.guarPin)}</div>
            </div>
          </div>
          ${photoHtml('gurPhoto', m.GurPhoto_Path, 'Guarantor Photo')}
        </div>
      </section>

      <section class="sec">
        <h2 class="sec-head">Reference (रेफरेंस)</h2>
        <div class="grid">
          <div class="field col-7"><span class="field-lbl">Reference 1 Name:</span>${val(m.RefferenceName)}</div>
          <div class="field col-5"><span class="field-lbl">Mobile:</span>${val(m.ReffMobNo)}</div>
          <div class="field col-7"><span class="field-lbl">Reference 2 Name:</span>${val('')}</div>
          <div class="field col-5"><span class="field-lbl">Mobile:</span>${val('')}</div>
        </div>
      </section>

      <div class="p1-sign">
        <span><b>Member ID:</b> ${esc(m.Member_Id || '—')} &nbsp;|&nbsp; <b>Form No:</b> ${esc(m.appNo || '—')}</span>
        <div class="sig-line">सदस्य के हस्ताक्षर / Applicant Signature</div>
      </div>
      <div class="page-foot">
        <span>${esc(co.name)}</span>
        <span>Page 1 of 2</span>
      </div>
    </div>
  </main>

  <main class="sheet">
    <div class="frame">
      <div class="p2-hdr">
        <div class="p2-hdr-left">
          <img src="/Images/superbond-logo.png" alt="Superbond">
          <div class="co-sm">${esc(coUpper)}</div>
        </div>
        <div class="p2-hdr-meta">
          <div><b>App No:</b> ${esc(m.appNo || '—')}</div>
          <div><b>Member ID:</b> ${esc(m.Member_Id || '—')}</div>
        </div>
      </div>

      <div class="hindi-body">
        <div class="hindi-title">संयुक्त घोषणा पत्र (सदस्य एवं गारंटर)</div>
        <p>
          <strong>लोन सहमति-पत्र:</strong> मैं, नीचे हस्ताक्षरकर्ता, यह घोषणा करता/करती हूँ कि मैं
          <strong>सुपरबॉन्ड माइक्रो सर्विसेज फाउंडेशन (${esc(co.name)})</strong> द्वारा निर्धारित सभी नियमों एवं शर्तों को
          पूर्ण रूप से पढ़कर, समझकर और स्वीकार करते हुए यह लोन ले रहा/रही हूँ।
        </p>

        <div class="hindi-sub">नियम एवं शर्तें (Terms &amp; Conditions):</div>
        <ol class="hindi-list">
          <li>यह लोन मेरी आर्थिक स्थिति सुधारने एवं कार्य बढ़ाने हेतु है और किसी भी परिस्थिति (जैसे दुकान बंद, व्यापारिक नुकसान, बीमारी, पारिवारिक कारण आदि) को आधार बनाकर मैं किस्तें नहीं रोकूँगा/रोकूँगी।</li>
          <li>लोन की समाप्ति तिथि तक भुगतान न होने पर बढ़ी हुई अवधि पर अतिरिक्त ब्याज देय होगा।</li>
          <li>किस्त राशि नियत तिथि से 24 घंटे पूर्व खाते में रखना अनिवार्य है; राशि न होने पर बाउंस की स्थिति में E-NACH चार्ज लागू होगा, जिसकी जिम्मेदारी हमारी होगी। 7 दिन लगातार बकाया होने पर संस्था द्वारा 0.5% प्रतिदिन विलंब शुल्क लगाया जा सकता है।</li>
          <li>यदि किस्त बकाया रहे और कॉल पर संपर्क न हो, तो रिकवरी एजेंट घर/दुकान आ सकता है, जिस पर मुझे आपत्ति नहीं होगी। मैं कलेक्शन कर्मचारी से विनम्र व्यवहार करूँगा/करूँगी; किसी भी अभद्रता, अपशब्द, मारपीट या नुकसान की स्थिति में संस्था लागू कानून के तहत कार्रवाई कर सकती है।</li>
          <li>मैंने आधार, पैन, फोटो व बैंक पासबुक सहित सभी सही दस्तावेज दिए हैं। कोई दस्तावेज फर्जी पाए जाने पर संस्था कानूनी कार्रवाई कर सकती है। ऋण अवधि तक पते, मोबाइल नंबर या व्यवसाय में बदलाव की सूचना मैं तुरंत संस्था को दूँगा/दूँगी।</li>
          <li>किस्त बकाया रहने या चेक बाउंस की स्थिति में संस्था धारा 138/420 के अंतर्गत कानूनी कार्रवाई कर सकती है।</li>
          <li>यदि मैं जानबूझकर चेक स्टॉप पेमेंट देता/देती हूँ या चेक पर फर्जी सिग्नेचर करके देता/देती हूँ तो संस्था को धारा 420 के तहत कानूनी कार्रवाई करने का अधिकार होगा, जिसकी पूरी जिम्मेदारी मेरी होगी।</li>
          <li>यदि सदस्य समय पर किस्त का भुगतान नहीं करते हैं तो डिफ़ॉल्ट की स्थिति में संस्था लागू दिशा-निर्देशों के अनुसार सदस्य एवं गारंटर की जानकारी क्रेडिट स्कोर/CIBIL के साथ साझा कर सकती है, जिसका प्रभाव हमारे क्रेडिट स्कोर पर पड़ेगा।</li>
        </ol>

        <div class="hindi-sub">गारंटर घोषणा व सहमति:</div>
        <p>
          मैं, नीचे हस्ताक्षरकर्ता, गारंटर, घोषणा करता/करती हूँ कि लोनधारक मेरे परिचित हैं। मैं संस्था से अनुरोध करता/करती हूँ कि लोन मेरी गारंटी पर दिया जाए।
          यदि लोनधारक समय पर भुगतान नहीं करते, तो मैं स्वयं लोन की राशि चुकाने के लिए जिम्मेदार रहूँगा/रहूँगी।
          मैंने संस्था को सुरक्षा चेक दिया है; चेक बैंक में लगाने का अधिकार संस्था को है। यदि चेक बाउंस होता है, तो मैं धारा 138/420 के अंतर्गत कार्रवाई स्वीकार करता/करती हूँ और किसी आपत्ति का दावा नहीं करूँगा/करूँगी।
          हम <strong>${esc(co.name)}</strong> द्वारा दिए गए सभी नियमों, दिशा-निर्देशों और सूचनाओं का पालन करेंगे।
        </p>

        <div class="confirm-box">
          <strong>अंतिम पुष्टि:</strong><br>
          ऊपर लिखी सभी शर्तों को मैंने/हमने ध्यानपूर्वक पढ़ लिया है और समझने के बाद ही नीचे हस्ताक्षर कर रहा/रही हूँ।
        </div>

        <div class="p2-signs">
          <div class="sig-line">सदस्य के हस्ताक्षर<br><span style="font-weight:500;font-size:7.4pt;color:#6b5c82">Member Signature</span></div>
          <div class="sig-line">गारंटर के हस्ताक्षर<br><span style="font-weight:500;font-size:7.4pt;color:#6b5c82">Guarantor Signature</span></div>
          <div class="sig-line">अधिकृत हस्ताक्षरकर्ता<br><span style="font-weight:500;font-size:7.4pt;color:#6b5c82">For ${esc(co.name)}</span></div>
        </div>
      </div>

      <div class="page-foot">
        <span>${esc(co.name)}</span>
        <span>Page 2 of 2</span>
      </div>
    </div>
  </main>
</body>
</html>`;
}
