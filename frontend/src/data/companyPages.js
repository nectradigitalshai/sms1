export const COMPANY_FOOTER_LINKS = [
  { label: 'FAQ', to: '/faq' },
  { label: 'Contact Us', to: '/#contact' },
  { label: 'Privacy Policy', to: '/privacy-policy' },
  { label: 'Terms & Conditions', to: '/terms-and-conditions' },
  { label: 'Refund & Cancellation Policy', to: '/refund-cancellation-policy' },
  { label: 'Grievance Redressal', to: '/grievance-redressal' },
  { label: 'Disclaimer', to: '/disclaimer' },
];

export const FAQ_ITEMS = [
  {
    q: 'What services does Superbond Micro Services Foundation offer?',
    a: 'We provide structured micro-credit support including micro business loans, individual and group lending assistance, predictable EMI repayment plans, and transparent digital loan servicing through our local branches.',
  },
  {
    q: 'Where are your active branch offices located?',
    a: 'Our active branches currently operate in Gorakhpur (Golghar Main Road, Gorakhpur, UP 273001) and Deoria (Civil Lines, Station Road, Deoria, UP 274001), supported by our Registered / Head Office in Gorakhpur.',
  },
  {
    q: 'How can a new applicant apply for a loan?',
    a: 'Visit your nearest branch office during working hours (Monday to Saturday, 10:00 AM – 6:00 PM IST) with valid KYC and address documents. Our branch team will guide you through registration, eligibility review, and schedule confirmation.',
  },
  {
    q: 'How are EMI schedules and receipts shared?',
    a: 'Every approved and disbursed loan receives a transparent repayment schedule, sanction summary, and digital receipt documentation for each recorded collection. Borrowers may request printed copies such as Loan Receipt, Individual Recovery Receipt, or NOC at their branch.',
  },
  {
    q: 'Can I settle or pre-close my loan early?',
    a: 'Yes. Early settlement requests are handled directly through your servicing branch or Head Office after verifying the exact principal, applicable interest, and any pending dues up to the settlement date.',
  },
  {
    q: 'How do staff and branch users access the portal?',
    a: 'Authorized administrators and branch staff can sign in through the Login button in the website header using their assigned credentials. Access rights are strictly role-based.',
  },
];

export const POLICY_PAGES = {
  faq: {
    slug: 'faq',
    eyebrow: 'Help Center',
    title: 'Frequently Asked Questions',
    subtitle: 'Clear answers about loan servicing, branches, EMI schedules, receipts, and portal access.',
    updated: 'December 2026',
    isFaq: true,
    sections: [],
  },
  'privacy-policy': {
    slug: 'privacy-policy',
    eyebrow: 'Legal & Privacy',
    title: 'Privacy Policy',
    subtitle: 'How Superbond Micro Services Foundation collects, safeguards, and handles applicant and visitor information.',
    updated: 'December 2026',
    sections: [
      {
        heading: '1. Information We Collect',
        body: 'When you apply for services, visit a branch, or submit an enquiry on this website, we may collect personal identification details (such as name, address, mobile number, and KYC documents), basic business or income details, loan repayment records, and standard technical logs necessary to operate and secure the portal.',
      },
      {
        heading: '2. How We Use Information',
        body: 'Collected information is used strictly for customer onboarding, verification, loan appraisal, EMI collection and accounting, issuance of receipts and certificates (such as sanction letters and NOCs), internal audit compliance, and responding to member or branch enquiries.',
      },
      {
        heading: '3. Data Protection & Access Controls',
        body: 'Access to operational records inside the portal is restricted to authorized personnel using authenticated, role-based permissions. We maintain encrypted HTTPS transport, session protections, and periodic backups to guard against unauthorized access, loss, or alteration.',
      },
      {
        heading: '4. Information Sharing',
        body: 'We do not sell personal data to third-party marketers. Information may be shared only where required for servicing your loan, verifying identity/repayment instruments, fulfilling statutory or regulatory obligations, or with authorized service partners under confidentiality controls.',
      },
      {
        heading: '5. Retention & Corrections',
        body: 'Loan and accounting records are retained as needed for operational servicing, audit, and applicable legal requirements. Members may visit their servicing branch to request updates or corrections to inaccurate contact or KYC details.',
      },
      {
        heading: '6. Policy Updates',
        body: 'We may update this Privacy Policy periodically to reflect operational or regulatory changes. Updated versions will be published on this page with the revised effective month.',
      },
    ],
  },
  'terms-and-conditions': {
    slug: 'terms-and-conditions',
    eyebrow: 'Legal Agreement',
    title: 'Terms & Conditions',
    subtitle: 'Terms governing use of the Superbond Micro Services Foundation website and informational resources.',
    updated: 'December 2026',
    sections: [
      {
        heading: '1. Acceptance of Terms',
        body: 'By accessing or using this website, you agree to comply with these Terms & Conditions and all applicable laws. If you do not agree, please discontinue use of the website.',
      },
      {
        heading: '2. Informational Nature & Loan Sanction',
        body: 'Content published on this website is for general information about our services and branch locations. Viewing product descriptions or submitting an enquiry does not constitute a loan offer, approval, or guarantee of disbursement. Every loan application is subject to verification, internal credit review, and execution of formal loan agreements.',
      },
      {
        heading: '3. Authorized Portal Access',
        body: 'The administrative and branch portal is strictly reserved for authorized users of Superbond Micro Services Foundation. Users are responsible for keeping their login credentials confidential and reporting any suspected unauthorized use promptly.',
      },
      {
        heading: '4. Intellectual Property',
        body: 'All brand marks, logos, visual designs, layouts, photographs, and copy on this website belong to Superbond Micro Services Foundation (or its authorized licensors) and may not be reproduced, modified, or redistributed without prior written permission.',
      },
      {
        heading: '5. Limitation of Liability',
        body: 'While we strive to keep website information accurate and uninterrupted, Superbond Micro Services Foundation shall not be liable for any indirect or consequential loss arising from temporary downtime, technical errors, or reliance on general website content.',
      },
      {
        heading: '6. Governing Law',
        body: 'These Terms & Conditions are governed by the laws of India. Any disputes arising in connection with website usage shall be subject to the jurisdiction of the appropriate courts in Uttar Pradesh.',
      },
    ],
  },
  'refund-cancellation-policy': {
    slug: 'refund-cancellation-policy',
    eyebrow: 'Payments & Servicing',
    title: 'Refund & Cancellation Policy',
    subtitle: 'Guidelines covering loan application cancellations, duplicate repayments, and fee adjustments.',
    updated: 'December 2026',
    sections: [
      {
        heading: '1. Loan Application Cancellation',
        body: 'An applicant may request cancellation of a pending loan application prior to disbursement by submitting a written request at the servicing branch. Once funds have been disbursed, cancellation is treated as loan closure/settlement under the signed loan agreement.',
      },
      {
        heading: '2. Duplicate or Excess Payments',
        body: 'If an EMI or fee payment is debited more than once or paid in excess due to a technical or clerical error, the member should present the payment proof/receipt at their branch office. After reconciliation with bank/cash records, verified excess amounts are either adjusted against upcoming dues or refunded via an approved payment mode.',
      },
      {
        heading: '3. Processing & Verification Charges',
        body: 'Statutory charges, documentation costs, or completed verification/disbursement fees are generally non-refundable once the corresponding service or disbursement has been executed, except where required by applicable law or approved as a billing correction.',
      },
      {
        heading: '4. Pre-Closure & Settlement',
        body: 'Settlement or pre-closure amounts are calculated strictly as of the settlement date and confirmed through an official receipt and No Dues Certificate (NOC) once all payable dues are cleared and reconciled.',
      },
      {
        heading: '5. Refund Timelines',
        body: 'Approved refunds for reconciled duplicate or excess transactions are processed back through the verified banking channel or branch accounting voucher once internal approval and bank settlement cycles are completed.',
      },
    ],
  },
  'grievance-redressal': {
    slug: 'grievance-redressal',
    eyebrow: 'Member Support',
    title: 'Grievance Redressal',
    subtitle: 'Fair, timely, and structured resolution process for borrower and visitor concerns.',
    updated: 'December 2026',
    sections: [
      {
        heading: '1. Our Commitment',
        body: 'Superbond Micro Services Foundation is committed to resolving member, applicant, and visitor concerns politely, transparently, and within reasonable timelines.',
      },
      {
        heading: '2. Level 1 — Branch Office',
        body: 'For routine issues such as receipt queries, repayment schedule clarifications, KYC updates, or service feedback, please speak directly with the Branch Manager at your servicing branch (Gorakhpur or Deoria) during working hours (Monday – Saturday, 10:00 AM – 6:00 PM IST). Carry your Member ID, Loan ID, or receipt reference for faster assistance.',
      },
      {
        heading: '3. Level 2 — Head Office Escalation',
        body: 'If an issue is not resolved at the branch level or you require further review, you may submit a written representation to our Registered / Head Office: 2nd Floor, Golghar Commercial Complex, Station Road, Gorakhpur, UP 273001. Please include your name, contact number, branch name, Loan ID (if applicable), and a brief summary of the issue.',
      },
      {
        heading: '4. Acknowledgement & Resolution',
        body: 'All written complaints are logged for review by authorized operations management. We aim to acknowledge receipts promptly and provide a clear resolution status once records and supporting documents have been verified.',
      },
      {
        heading: '5. Fair Conduct',
        body: 'We expect respectful communication between members and branch personnel at all times. Every genuine grievance is reviewed objectively without prejudice to ongoing loan servicing.',
      },
    ],
  },
  disclaimer: {
    slug: 'disclaimer',
    eyebrow: 'Important Notice',
    title: 'Disclaimer',
    subtitle: 'Clarifications regarding website accuracy, financial decisions, and external references.',
    updated: 'December 2026',
    sections: [
      {
        heading: '1. General Information Only',
        body: 'The information on this website is provided in good faith for general awareness regarding Superbond Micro Services Foundation and its microfinance operations. It does not constitute legal, tax, accounting, or personalized financial advice.',
      },
      {
        heading: '2. Final Terms Governed by Signed Agreements',
        body: 'Interest rates, repayment schedules, processing charges, eligibility criteria, and disbursement timelines are determined strictly by the signed loan application, sanction letter, and loan agreement executed at the branch. In case of any discrepancy, the signed written agreement prevails.',
      },
      {
        heading: '3. Security Advisory',
        body: 'Always verify that you are accessing the official portal URL before signing in and never share your portal password, OTP, or sensitive banking PIN with anyone. Official receipts are issued only for verified collections recorded by authorized staff or approved banking channels.',
      },
      {
        heading: '4. Website Availability',
        body: 'Superbond Micro Services Foundation may update, modify, or temporarily suspend website pages for maintenance, security, or content refreshes without prior notice.',
      },
    ],
  },
};
