/**
 * Central catalogue of site content (ported 1:1 from BNYPay.Web/Services/SiteContent.cs).
 *
 * SOURCING RULES (see CONTENT-AND-COMPLIANCE-TODO.md in the original project):
 *  - Product names and one-line summaries come from https://bnypay.in/solutions/ (reviewed Oct 2026).
 *  - Company facts come from the Terms & Conditions and Privacy Policy published on bnypay.in.
 *  - Everything else is either general, non-company-specific explanation or an explicit placeholder.
 *  - Do not add products, capabilities, metrics, logos or legal text here without written approval.
 */

// ---- Enquiry topics (contact form) ------------------------------------------------------------------
export const ENQUIRY_TOPICS = [
  { value: "BecomeMerchant", label: "Become a merchant" },
  { value: "PaymentSolutions", label: "Payment Solutions" },
  { value: "BnyCollect", label: "Windype Collect" },
  { value: "Payouts", label: "Payouts" },
  { value: "VendorPayments", label: "Vendor Payments" },
  { value: "PaymentLinks", label: "Payment Links" },
  { value: "UpiMandates", label: "UPI Mandates" },
  { value: "Integration", label: "Developer / integration question" },
  { value: "Support", label: "Support for an existing account" },
  { value: "Grievance", label: "Complaint or grievance" },
  { value: "Other", label: "Something else" },
] as const;

export type EnquiryTopic = (typeof ENQUIRY_TOPICS)[number]["value"];

/** Resolves a topic from its name ("Support") or the numeric value the old form posted ("8"), case-insensitively. */
export function parseTopic(value: string | null | undefined): EnquiryTopic | null {
  if (value == null) return null;
  const v = value.trim();
  if (v === "") return null;
  if (/^\d+$/.test(v)) {
    const t = ENQUIRY_TOPICS[Number(v)];
    return t ? t.value : null;
  }
  const t = ENQUIRY_TOPICS.find((x) => x.value.toLowerCase() === v.toLowerCase());
  return t ? t.value : null;
}

export function topicLabel(topic: EnquiryTopic): string {
  return ENQUIRY_TOPICS.find((t) => t.value === topic)?.label ?? topic;
}

// ---- Types ------------------------------------------------------------------------------------------
/** A question/answer pair. answerHtml is trusted, developer-authored HTML. */
export interface FaqItem {
  question: string;
  answerHtml: string;
  isDraft?: boolean;
}

export interface BreadcrumbItem {
  label: string;
  url?: string;
}

export interface UseCase {
  title: string;
  description: string;
  icon: string;
}

export interface Product {
  slug: string;
  name: string;
  icon: string;
  topic: EnquiryTopic;
  summary: string;
  cardText: string;
  categoryExplainer?: string;
  publishedCapabilities: string[];
  useCases: UseCase[];
  benefits: string[];
  faqs: FaqItem[];
}

export type PolicyStatus = "Pending" | "PublishedOnCurrentSite" | "Approved";

export interface PolicyDoc {
  slug: string;
  title: string;
  icon: string;
  summary: string;
  status: PolicyStatus;
  approver: string;
  expectedSections: string[];
  currentSiteUrl?: string;
  currentSiteNote?: string;
  /** When set, the policy lives on its own dedicated page instead of /policies/{slug}. */
  dedicatedPath?: string;
  /** File in content/policies holding the full approved text. */
  contentFile?: string;
  version?: string;
  effectiveDate?: string;
}

export interface SolutionsCarouselSlide {
  title: string;
  description: string;
  icon: string;
  productSlugs: string[];
}

// ---- Verified company facts ---------------------------------------------------------------------------
export const LegalEntity = "BNY Finserv Pvt Ltd";
export const BrandName = "Windype";
export const RegisteredOffice =
  "6th Floor, Office No 5A,M3M Urbana Business park  Golf CourseExtension Road, sector 67 ,Gurugram Haryana 122102";
/** Published on bnypay.in (Contact page and Privacy Policy, "Privacy Compliance Officer"). */
export const PublishedEmail = "nodal@bnypay.in";
export const CurrentTermsUrl = "https://bnypay.in/terms-conditions/";
export const CurrentPrivacyUrl = "https://bnypay.in/terms-conditions-2/";

// ---- Products -----------------------------------------------------------------------------------------
export const Products: Product[] = [
  {
    slug: "payment-solutions",
    name: "Payment Solutions",
    icon: "card",
    topic: "PaymentSolutions",
    summary: "Accept payments through credit cards, debit cards, UPI, net banking and mobile wallets.",
    cardText: "Accept online payments using cards, UPI, net banking and mobile wallets.",
    categoryExplainer:
      "Payment acceptance lets a business collect money from its customers online. At checkout, the customer chooses how to pay, the payment is authorised, and the business is told whether it succeeded so the order can be fulfilled.",
    publishedCapabilities: ["Credit cards", "Debit cards", "UPI", "Net banking", "Mobile wallets"],
    useCases: [
      { title: "Online stores and D2C brands", description: "Take payment at checkout on your website or app.", icon: "cart" },
      { title: "Service businesses", description: "Collect fees for bookings, consultations or subscriptions online.", icon: "briefcase" },
      { title: "Education and institutions", description: "Let students and parents pay fees online.", icon: "graduation" },
    ],
    benefits: [
      "Let customers pay with a method they already use.",
      "Accept online payments without building payment infrastructure yourself.",
      "Work with one payments partner for onboarding, integration and support.",
    ],
    faqs: [
      {
        question: "Which payment method supported?",
        answerHtml:
          "The current Windype website lists credit cards, debit cards, UPI, net banking and mobile wallets. Which card networks, banks and wallets are available to your business is confirmed during onboarding.",
      },
    ],
  },
  {
    slug: "windype-collect",
    name: "Windype Collect",
    icon: "bank",
    topic: "BnyCollect",
    summary: "Collect NEFT, RTGS, IMPS and UPI payments using Windype virtual bank accounts and virtual UPI IDs.",
    cardText: "Collect bank transfers and UPI payments through virtual accounts and virtual UPI IDs.",
    categoryExplainer:
      "A virtual account is an account number (or UPI ID) assigned to a specific payer, invoice or purpose. When money arrives, the identifier shows who paid and why, which makes reconciling large numbers of incoming transfers easier.",
    publishedCapabilities: ["Virtual bank accounts", "Virtual UPI IDs", "NEFT", "RTGS", "IMPS", "UPI"],
    useCases: [
      { title: "B2B receivables", description: "Give each customer or invoice its own collection details.", icon: "receipt" },
      { title: "Dealer and distributor collections", description: "Identify which partner a bank transfer came from.", icon: "building" },
      { title: "High-value transfers", description: "Accept bank transfers where card or wallet payments are not suitable.", icon: "bank" },
    ],
    benefits: [
      "Know who paid without matching bank statements line by line.",
      "Accept common Indian bank-transfer rails and UPI.",
      "Assign collection details per customer, invoice or purpose.",
    ],
    faqs: [
      {
        question: "What is a virtual account?",
        answerHtml:
          "It is a unique account number or UPI ID used to receive payments for a specific payer or purpose, so incoming money can be identified and reconciled.",
      },
    ],
  },
  {
    slug: "payouts",
    name: "Payouts",
    icon: "send",
    topic: "Payouts",
    summary: "Pay your customers and vendors using Windype Payouts.",
    cardText: "Send money to customers, vendors and partners from your business.",
    categoryExplainer:
      "Payouts let a business send money out — for example to suppliers, partners or customers — instead of only receiving it.",
    publishedCapabilities: ["Payments to customers", "Payments to vendors"],
    useCases: [
      { title: "Vendor and supplier payments", description: "Pay the businesses you buy from.", icon: "building" },
      { title: "Partner and agent commissions", description: "Pay people who sell or refer on your behalf.", icon: "users" },
      { title: "Customer disbursements", description: "Send money to customers where your business model needs it.", icon: "wallet" },
    ],
    benefits: [
      "Manage outgoing payments alongside incoming ones.",
      "Reduce manual bank-transfer work for repeated payments.",
      "Keep a record of what was paid, to whom, and when.",
    ],
    faqs: [
      {
        question: "How quickly are payouts processed?",
        answerHtml: "Processing times depend on the payment method and bank. </span>",
      },
    ],
  },
  {
    slug: "vendor-payments",
    name: "Vendor Payments",
    icon: "split",
    topic: "VendorPayments",
    summary: "Manage marketplace transactions, split payments and make payouts with Windype.",
    cardText: "Handle marketplace transactions, split payments and vendor payouts.",
    categoryExplainer:
      "Marketplaces and platforms often collect one payment from a customer that has to be shared between several sellers or service providers. Split payments divide that money according to agreed rules.",
    publishedCapabilities: ["Marketplace transactions", "Split payments", "Payouts"],
    useCases: [
      { title: "Marketplaces", description: "Collect from buyers and share proceeds with sellers.", icon: "cart" },
      { title: "Aggregators and platforms", description: "Distribute funds between service providers on your platform.", icon: "layers" },
      { title: "Franchise networks", description: "Divide collections between a brand and its franchisees.", icon: "building" },
    ],
    benefits: [
      "Bring collection, splitting and payouts into one flow.",
      "Reduce manual calculations when sharing proceeds.",
      "Give each vendor a clear view of what they are owed.",
    ],
    faqs: [
      {
        question: "How are splits configured?",
        answerHtml: "Split rules and vendor onboarding requirements must be confirmed by Windype.",
      },
      {
        question: "Do vendors need to be verified?",
        answerHtml:
          "Platforms that move money to third parties generally need to verify those parties. Windype's exact requirements are shared during onboarding.",
      },
    ],
  },
  {
    slug: "payment-links",
    name: "Payment Links",
    icon: "link",
    topic: "PaymentLinks",
    summary: "Receive payments by sharing a payment link via email, SMS, messaging apps, chatbots and more.",
    cardText: "Share a link by email, SMS or chat and get paid without a full checkout integration.",
    categoryExplainer:
      "A payment link is a web address for a specific payment. You send it to a customer, they open it and pay, and you can see that the payment was completed.",
    publishedCapabilities: ["Email", "SMS", "Messaging apps", "Chatbots"],
    useCases: [
      { title: "Selling over chat or social media", description: "Send a link when a customer confirms an order in a conversation.", icon: "message" },
      { title: "Invoices and one-off charges", description: "Send a link with an invoice or reminder.", icon: "receipt" },
      { title: "Freelancers and consultants", description: "Collect fees without building a website checkout.", icon: "briefcase" },
    ],
    benefits: [
      "Start collecting payments without a website integration.",
      "Use the channels your customers already respond to.",
      "Track which links have been paid.",
    ],
    faqs: [
      {
        question: "Do I need a website to use payment links?",
        answerHtml:
          "Payment links can be shared without a checkout on your website. Whether a website is required for onboarding depends on Windype's onboarding policy.",
      },
      {
        question: "Can links expire or be partially paid?",
        answerHtml:
          "Links can expire after a set period, and customers can make partial payments if the payment amount is adjustable.",
      },
    ],
  },
  {
    slug: "upi-mandates",
    name: "UPI Mandates",
    icon: "repeat",
    topic: "UpiMandates",
    summary: "API solutions from Windype for UPI mandates.",
    cardText: "Set up customer-authorised UPI mandates for recurring payments through APIs.",
    categoryExplainer:
      "In India's UPI system, a mandate lets a customer authorise a business, through their UPI app, to collect payments on a schedule or for a defined purpose — for example a monthly subscription — without approving every payment from scratch.",
    publishedCapabilities: ["API-based UPI mandate solutions"],
    useCases: [
      { title: "Subscriptions and memberships", description: "Collect recurring fees after one customer authorisation.", icon: "repeat" },
      { title: "Instalments and EMIs", description: "Collect scheduled repayments.", icon: "clock" },
      { title: "Utilities and recurring bills", description: "Collect periodic bills with the customer's mandate.", icon: "receipt" },
    ],
    benefits: [
      "Reduce missed recurring payments.",
      "Let customers authorise and manage mandates in their UPI app.",
      "Integrate mandate set-up into your own product through APIs.",
    ],
    faqs: [
      {
        question: "Which mandate types, limits and frequencies are supported?",
        answerHtml:
          "</span> Supported mandate types, limits and frequencies must be confirmed by Windype and must reflect current NPCI rules.",
      },
      {
        question: "Can customers cancel a mandate?",
        answerHtml:
          "In the UPI system, customers can generally view and manage their mandates from their UPI app. Windype-specific handling is pending confirmation.",
      },
    ],
  },
];

export function findProduct(slug: string): Product | undefined {
  return Products.find((p) => p.slug.toLowerCase() === slug.toLowerCase());
}

// ---- Homepage use-case carousel ------------------------------------------------------------------------
export const UseCaseSlides: SolutionsCarouselSlide[] = [
  { title: "Online stores and D2C brands", description: "Take payments at checkout, or send a link when an order is confirmed by phone or chat.", icon: "cart", productSlugs: ["payment-solutions", "payment-links"] },
  { title: "Marketplaces and platforms", description: "Collect from buyers, split proceeds and pay sellers or service providers.", icon: "layers", productSlugs: ["vendor-payments", "payouts"] },
  { title: "B2B collections", description: "Give customers dedicated account details so incoming bank transfers are easy to identify.", icon: "bank", productSlugs: ["windype-collect"] },
  { title: "Subscriptions and recurring bills", description: "Collect recurring payments after the customer authorises a UPI mandate.", icon: "repeat", productSlugs: ["upi-mandates"] },
  { title: "Selling through chat and social media", description: "Share a payment link in the conversation where the sale happens.", icon: "message", productSlugs: ["payment-links"] },
  { title: "Vendor and partner disbursements", description: "Send payments to suppliers, agents and partners.", icon: "send", productSlugs: ["payouts", "vendor-payments"] },
];

// ---- Merchant onboarding --------------------------------------------------------------------------------
export interface OnboardingStage {
  number: number;
  title: string;
  summary: string;
  detail: string;
  icon: string;
}

export const OnboardingStages: OnboardingStage[] = [
  { number: 1, title: "Merchant Registration", summary: "Tell us about your business and how you plan to use Windype.", detail: "You share basic details such as your business name, contact person, what you sell and how you expect to accept or send payments.", icon: "file" },
  { number: 2, title: "KYC Submission", summary: "You submit KYC/KYB details for the business and the people behind it.", detail: "Know Your Customer (KYC) and Know Your Business (KYB) checks confirm the identity of the business, its authorised signatories and, where applicable, its owners.", icon: "user-check" },
  { number: 3, title: "Risk Review", summary: "We review what you sell, where you sell it and whether it fits our policies.", detail: "We look at your website or app, product or service descriptions and published customer policies, and assess the application against Windype's risk and eligibility policies. This helps protect merchants, their customers and the payment ecosystem.", icon: "radar" },
  { number: 4, title: "Integration & Testing", summary: "You connect Windype to your website or app and check it works.", detail: "Once your application is approved, you integrate the agreed products and check that payments flow as expected before you start accepting payments from customers.", icon: "code" },
  { number: 5, title: "Go-Live", summary: "Your account is switched on and you start accepting payments.", detail: "After the merchant agreement is accepted and integration is complete, your account is activated and you can go live with the agreed products.", icon: "check-circle" },
  { number: 6, title: "Settlement Activation", summary: "Settlements to your bank account are switched on.", detail: "Settlement of the payments you collect is enabled to your verified bank account, in line with your merchant agreement. Accounts and transactions continue to be reviewed after activation.", icon: "bank" },
];

// ---- Before you apply checklist ------------------------------------------------------------------------
export interface ChecklistGroup {
  title: string;
  icon: string;
  items: string[];
}

export const BeforeYouApply: ChecklistGroup[] = [
  {
    title: "About your business",
    icon: "building",
    items: [
      "A clear description of what your business does",
      "The products or services you sell, and how you deliver them",
      "Business contact details: registered address, email and phone number",
    ],
  },
  {
    title: "Your website or app",
    icon: "globe",
    items: [
      "A live website or app address where customers can see what you offer",
      "Accurate product or service descriptions and prices",
      "Visible customer contact or support details",
    ],
  },
  {
    title: "Policies on your website",
    icon: "file",
    items: [
      "Terms & Conditions",
      "Privacy Policy",
      "Refund / Cancellation Policy, where applicable",
      "Shipping or delivery policy, where you ship physical goods",
    ],
  },
  {
    title: "Business and KYC/KYB documents",
    icon: "user-check",
    items: [
      "Business registration or constitution documents",
      "Identity and address documents for authorised signatories",
      "Business bank account details",
      "Tax registration details, where applicable",
    ],
  },
];

// ---- Trust, risk & security pillars --------------------------------------------------------------------
export interface TrustPillar {
  id: string;
  title: string;
  icon: string;
  summary: string;
  detail: string;
}

export const TrustPillars: TrustPillar[] = [
  { id: "due-diligence", title: "Merchant due diligence", icon: "search", summary: "Businesses are reviewed before they can accept payments.", detail: "Before activation, we review the business, what it sells and how it presents itself to customers, so that only eligible businesses are onboarded." },
  { id: "kyc-kyb", title: "KYC/KYB verification", icon: "user-check", summary: "We verify the identity of businesses and the people behind them.", detail: "Know Your Customer (KYC) and Know Your Business (KYB) checks confirm that a business is who it says it is, and identify its authorised signatories and, where applicable, its owners." },
  { id: "fraud-risk", title: "Fraud risk management", icon: "radar", summary: "Controls designed to detect and reduce fraudulent activity.", detail: "Fraud risk controls help identify suspicious behaviour and reduce the impact of fraud on merchants and their customers. We do not publish the details of these controls, as that would make them easier to get around." },
  { id: "transaction-monitoring", title: "Transaction monitoring", icon: "activity", summary: "Transactions are reviewed for unusual patterns.", detail: "Payment activity is monitored for patterns that may indicate fraud, misuse or policy breaches, so that issues can be investigated and acted on." },
  { id: "ongoing-monitoring", title: "Ongoing merchant monitoring", icon: "eye", summary: "Onboarding checks continue after go-live.", detail: "Merchant accounts are reviewed periodically after activation. Merchants may be asked to update their information, documents or website policies." },
  { id: "information-security", title: "Information security", icon: "lock", summary: "Safeguards to protect data and systems.", detail: "We apply security controls to protect merchant and customer information. Specific certifications or standards are only shown on this site once they have been confirmed and approved for publication." },
];

// ---- Company contact facts (footer, governance page) ---------------------------------------------------
export const Cin = "U66190DL2023PTC419004";
export const SupportEmail = "support@bnypay.in";

export interface Officer {
  role: string;
  name: string;
  email: string;
  phone: string;
}

export const GrievanceOfficer: Officer = { role: "Grievance Redressal Officer", name: "Ratika Dalal", email: "ratika.dalal@bnypay.in", phone: "9217345373" };
export const NodalOfficer: Officer = { role: "Principal Nodal Officer", name: "Ankit Parnami", email: "ankit.parnami@bnypay.in", phone: "9582352031" };
// Not yet provided. Leave empty and the footer hides the line; fill in once confirmed.
export const CorporateOffice = "";
export const CustomerCareNumber = "";
export const WorkingHours = "";

// ---- Homepage platform capabilities ----------------------------------------------------------------------
export interface Capability {
  title: string;
  icon: string;
  text: string;
  url: string | null;
}

export const Capabilities: Capability[] = [
  { title: "Payment Gateway", icon: "card", text: "Accept cards, UPI, net banking and wallets at checkout.", url: "/solutions/payment-solutions" },
  { title: "UPI Collections", icon: "repeat", text: "Collect one-off UPI payments and recurring payments through UPI mandates.", url: "/solutions/upi-mandates" },
  { title: "Smart Routing", icon: "split", text: "Route payments across the payment channels available to your account.", url: null },
  { title: "Merchant Dashboard", icon: "grid", text: "Track payments, payouts and settlements in one place.", url: null },
  { title: "Settlements", icon: "wallet", text: "Receive the money you collect in your verified bank account.", url: "/pricing#settlements" },
  { title: "Payment Links", icon: "link", text: "Share a link by SMS, email or chat and get paid.", url: "/solutions/payment-links" },
  { title: "Payout APIs", icon: "send", text: "Send payouts to vendors, partners and customers from your own systems.", url: "/solutions/payouts" },
  { title: "Virtual Accounts", icon: "bank", text: "Give customers dedicated account details so bank transfers are easy to match.", url: "/solutions/windype-collect" },
];

// ---- Compliance & governance areas -----------------------------------------------------------------------
export interface GovernanceArea {
  id: string;
  title: string;
  icon: string;
  summary: string;
  detail: string;
  linkText: string;
  linkUrl: string;
}

export const GovernanceAreas: GovernanceArea[] = [
  { id: "aml", title: "AML Policy", icon: "scale", summary: "Controls to prevent the platform being used for money laundering or terrorist financing.", detail: "Our Anti-Money Laundering (AML) and Countering the Financing of Terrorism (CFT) approach covers customer due diligence, monitoring and the reporting of suspicious activity as required by applicable law.", linkText: "AML/KYC/CFT Policy", linkUrl: "/policies/kyc-kyb" },
  { id: "kyc", title: "KYC Framework", icon: "user-check", summary: "We verify businesses and the people behind them before they go live.", detail: "Know Your Customer (KYC) and Know Your Business (KYB) checks confirm the identity of the business, its authorised signatories and, where applicable, its owners. Information may be refreshed periodically after activation.", linkText: "Merchant onboarding", linkUrl: "/merchant-onboarding" },
  { id: "information-security", title: "Information Security Standards", icon: "lock", summary: "Safeguards that protect merchant and customer data and our systems.", detail: "We apply security controls covering encryption, access control, monitoring and incident response. Specific certifications and standards are published only after they have been confirmed.", linkText: "Security at Windype", linkUrl: "/security" },
  { id: "privacy", title: "Privacy and Data Protection", icon: "eye", summary: "How we collect, use, store and protect personal information.", detail: "Personal information is handled in line with our Privacy Policy and applicable data protection law, and is used only for the purposes described there.", linkText: "Privacy Policy", linkUrl: "/policies/privacy-policy" },
  { id: "merchant-risk", title: "Merchant Risk Management", icon: "shield", summary: "Businesses are assessed against our risk and eligibility policies.", detail: "We review what a business sells, where it sells it and how it presents itself to customers, and some business types cannot be supported. Merchant accounts continue to be reviewed after go-live.", linkText: "Business eligibility", linkUrl: "/prohibited-businesses" },
  { id: "fraud", title: "Fraud Prevention Controls", icon: "radar", summary: "Controls designed to detect and reduce fraudulent activity.", detail: "Fraud controls help identify suspicious behaviour and reduce its impact on merchants and their customers. We do not publish the details, as that would make them easier to get around.", linkText: "Trust, risk & security", linkUrl: "/trust-and-security#fraud-risk" },
  { id: "transaction-monitoring", title: "Transaction Monitoring Framework", icon: "activity", summary: "Payment activity is reviewed for unusual patterns.", detail: "Transactions are monitored for patterns that may indicate fraud, misuse or policy breaches, so that issues can be investigated and acted on promptly.", linkText: "Trust, risk & security", linkUrl: "/trust-and-security#transaction-monitoring" },
  { id: "grievance", title: "Grievance Redressal Mechanism", icon: "headset", summary: "A clear, escalating route for complaints.", detail: "Complaints can be raised with customer support, escalated to our Grievance Redressal Officer and then to our Principal Nodal Officer, as set out in our Grievance Redressal Policy.", linkText: "Grievance redressal", linkUrl: "/grievance-redressal" },
];

// ---- Security areas ------------------------------------------------------------------------------------
export interface SecurityArea {
  id: string;
  title: string;
  icon: string;
  summary: string;
  detail: string;
}

export const SecurityAreas: SecurityArea[] = [
  { id: "encryption", title: "Data Encryption Standards", icon: "lock", summary: "Sensitive data is protected with encryption in transit and at rest.", detail: "Connections to Windype websites and services use HTTPS, so data is encrypted while it travels. Sensitive data is also protected with encryption when it is stored. The specific standards we follow will be listed here once confirmed for publication." },
  { id: "api", title: "Secure API Framework", icon: "code", summary: "API access is authenticated and limited to authorised merchants.", detail: "Merchants connect using credentials issued to their account, over encrypted connections. Keep your credentials secret, store them only on your servers, and ask us to rotate them if you think they have been exposed." },
  { id: "fraud-detection", title: "Fraud Detection Mechanisms", icon: "radar", summary: "Activity is screened for signs of fraud and misuse.", detail: "Fraud controls and transaction monitoring help identify suspicious behaviour so it can be investigated and acted on. We do not publish the details, as that would make them easier to get around." },
  { id: "authentication", title: "Authentication Controls", icon: "user-check", summary: "Access to accounts and systems is controlled and limited by role.", detail: "Merchant dashboard access is protected by sign-in credentials, and access to internal systems is restricted to the people who need it for their role." },
  { id: "retention", title: "Data Retention & Protection Practices", icon: "file-check", summary: "Data is kept only as long as needed and protected while it is held.", detail: "We keep information for as long as needed to provide our services and to meet legal and regulatory obligations, as described in our Privacy Policy, and protect it throughout." },
  { id: "continuity", title: "Business Continuity & Disaster Recovery", icon: "refresh", summary: "Plans to keep services running and recover from disruption.", detail: "We maintain arrangements intended to keep payment services available and to restore systems and data if a disruption occurs. The details of these arrangements are confidential." },
];

// ---- Policies ------------------------------------------------------------------------------------------
export const Policies: PolicyDoc[] = [
  {
    slug: "merchant-onboarding-policy",
    title: "Merchant Onboarding Policy",
    icon: "file-check",
    summary: "How Windype accepts, verifies and activates merchants.",
    status: "Pending",
    approver: "Compliance and Legal",
    expectedSections: ["Scope and purpose", "Eligibility criteria", "Application and verification process", "Risk assessment (high level)", "Approval, rejection and re-application", "Ongoing monitoring and periodic review"],
  },
  {
    slug: "kyc-kyb",
    title: "AML/KYC/CFT Policy",
    icon: "user-check",
    summary: "How BNY Finserv verifies merchants and manages money-laundering and terrorist-financing risk.",
    status: "Approved",
    approver: "Board of Directors",
    expectedSections: [],
    contentFile: "kyc-kyb.md",
    version: "2.0",
    effectiveDate: "30 September 2026",
  },
  {
    slug: "merchant-terms",
    title: "Merchant Terms",
    icon: "scale",
    summary: "The terms that apply to merchants using Windype services.",
    status: "PublishedOnCurrentSite",
    approver: "Legal",
    expectedSections: ["Definitions and scope of services", "Merchant obligations", "Fees and settlement", "Chargebacks, disputes and refunds", "Prohibited activities", "Suspension and termination", "Liability, indemnity and governing law"],
    currentSiteUrl: CurrentTermsUrl,
    currentSiteNote:
      "A Terms & Conditions document (last updated 25 September 2020) is published on the current bnypay.in website. It has not been reviewed or approved for this new website.",
  },
  {
    slug: "privacy-policy",
    title: "Privacy Policy",
    icon: "lock",
    summary: "How Windype collects, uses, shares and protects personal data.",
    status: "PublishedOnCurrentSite",
    approver: "Legal and Data Protection",
    expectedSections: ["Data we collect", "How and why we use it", "Sharing and disclosure", "Retention", "Security", "Your rights and how to exercise them", "Contact for privacy queries", "Updates to this policy"],
    currentSiteUrl: CurrentPrivacyUrl,
    currentSiteNote:
      "A Privacy Policy is published on the current bnypay.in website. It does not show a last-updated date and has not been reviewed against current Indian data-protection law for this new website.",
  },
  {
    slug: "refund-cancellation",
    title: "Dispute Resolution and Refund & Return Policy",
    icon: "refresh",
    summary: "How disputes, chargebacks and refunds are handled, with timelines and escalation.",
    status: "Approved",
    approver: "Board of Directors",
    expectedSections: [],
    contentFile: "refund-cancellation.md",
    version: "2.0",
    effectiveDate: "30 September 2026",
  },
  // The full policy is at /policies/grievance-redressal; /grievance-redressal is the "how to complain" page.
  {
    slug: "grievance-redressal",
    title: "Grievance Redressal Policy",
    icon: "headset",
    summary: "How to raise a complaint and escalate it.",
    status: "Approved",
    approver: "Board of Directors",
    expectedSections: [],
    contentFile: "grievance-redressal.md",
    version: "2.0",
    effectiveDate: "30 September 2026",
  },
  {
    slug: "prohibited-businesses",
    title: "Prohibited & Restricted Businesses Policy",
    icon: "ban",
    summary: "Business types Windype cannot support, or supports only with conditions.",
    status: "Pending",
    approver: "Compliance and Risk",
    expectedSections: ["Prohibited business categories", "Restricted categories and conditions", "How eligibility is assessed", "Consequences of non-compliance"],
    dedicatedPath: "/prohibited-businesses",
  },
  {
    slug: "responsible-disclosure",
    title: "Security & Responsible Disclosure",
    icon: "shield",
    summary: "How security researchers can report a vulnerability safely.",
    status: "Pending",
    approver: "Information Security",
    expectedSections: ["Scope (in-scope and out-of-scope systems)", "How to report", "What to include in a report", "Our commitments to researchers", "Safe-harbour terms", "Rewards or recognition, if any"],
  },
  {
    slug: "regulatory-disclosures",
    title: "Regulatory Disclosures",
    icon: "flag",
    summary: "Company registration and regulatory information.",
    status: "Pending",
    approver: "Compliance, Legal and Company Secretary",
    expectedSections: ["Legal entity and registration numbers", "Regulatory status and authorisations", "Partner banks", "Grievance and nodal contacts"],
    dedicatedPath: "/regulatory-disclosures",
  },
];

export function findPolicy(slug: string): PolicyDoc | undefined {
  return Policies.find((p) => p.slug.toLowerCase() === slug.toLowerCase());
}

export function policyUrl(policy: PolicyDoc): string {
  return policy.dedicatedPath ?? `/policies/${policy.slug}`;
}

// ---- Shared FAQs -----------------------------------------------------------------------------------------
export const HomeFaqs: FaqItem[] = [
  {
    question: "How do I become a Windype merchant?",
    answerHtml:
      'Start by sending us an enquiry through the <a href="/contact?topic=BecomeMerchant">contact form</a>. Our team will guide you through the <a href="/merchant-onboarding">onboarding journey</a>: application, KYC/KYB verification, business and website review, risk assessment, agreement and activation.',
  },
  {
    question: "What documents will I need?",
    answerHtml:
      'Requirements depend on your business type, so the exact list is confirmed during onboarding. Most businesses should expect to share business registration details, identity documents for authorised signatories and business bank details. See <a href="/before-you-apply">Before You Apply</a> for a checklist.',
  },
  {
    question: "Does my website need specific policies?",
    answerHtml:
      "Payment providers usually review a merchant's website before activation, including its Terms &amp; Conditions, Privacy Policy and, where applicable, its Refund/Cancellation Policy. Having these ready can help your application.",
  },
  {
    question: "How long does approval take?",
    answerHtml:
      "It depends on your business and how quickly documents are provided. We do not publish a fixed approval timeline.</span>",
  },
  {
    question: "How do I integrate Windype with my website or app?",
    answerHtml:
      'Developer resources are linked from <a href="/developers">Developers &amp; Integrations</a>. Our team can also help you choose an integration approach during onboarding.',
  },
  {
    question: "Are there businesses Windype cannot support?",
    answerHtml:
      'Yes. Some business types are prohibited or restricted. See <a href="/prohibited-businesses">Prohibited &amp; Restricted Businesses</a>. The approved list is being finalised, and eligibility is always subject to the approved policy.',
  },
  {
    question: "How do I get support or raise a complaint?",
    answerHtml:
      'Use the <a href="/contact?topic=Support">contact form</a> for support. If your issue is not resolved, follow the escalation steps on our <a href="/grievance-redressal">Grievance Redressal</a> page.',
  },
];

// ---- Short policy texts (shown on /policies/{slug} instead of the full document) -------------------------
export const PolicyTexts: Record<string, string[]> = {
  "merchant-onboarding-policy": [
    "WINDYPE conducts due diligence and onboarding of merchants in accordance with applicable laws, regulatory requirements, internal risk policies, and partner bank guidelines. Merchant onboarding is subject to satisfactory verification of business, KYC/KYB documents, risk assessment, and approval by WINDYPE. WINDYPE reserves the right to approve, reject, suspend, or terminate merchant services at its discretion in compliance with applicable regulations.",
  ],
  "kyc-kyb": [
    "To ensure a secure payment ecosystem, WINDYPE requires merchants to submit valid KYC/KYB documents including business registration, beneficial ownership details, identity, address proof, bank account details, and any additional documents requested during onboarding or periodic reviews.",
  ],
  "merchant-terms": [
    "By using WINDYPE services, merchants agree to comply with applicable laws, card network rules, NPCI guidelines, partner bank requirements, anti-money laundering standards, and WINDYPE's operational policies. Merchants are responsible for the legality, quality, and fulfillment of products and services offered to customers.",
  ],
  "privacy-policy": [
    "WINDYPE is committed to protecting your personal data and processes information in accordance with applicable laws, including the Digital Personal Data Protection Act, 2023. Personal data is collected and used only for providing services, regulatory compliance, fraud prevention, and customer support. Individuals may request access, correction, erasure, withdrawal of consent, or submit privacy-related grievances through the designated contact channels.",
  ],
  "refund-cancellation": [
    "WINDYPE acts solely as a payment technology provider and does not control merchant products or services. Refunds, returns, and cancellations are governed by the respective merchant's policies. Customers should contact the concerned merchant directly for refund-related requests.",
  ],
  "grievance-redressal": [
    "WINDYPE is committed to prompt resolution of customer and merchant grievances. Complaints may be submitted via email, support portal, or designated grievance channels. All complaints will be acknowledged and addressed within the timelines prescribed under applicable regulations and internal service standards.",
    "Grievance Redressal Officer Details",
    "Name: Ratika Dalal",
    "Email: ratika.dalal@bnypay.in",
    "Mobile: 9217345373",
  ],
  "prohibited-businesses": [
    "WINDYPE does not support activities prohibited under applicable laws or considered high-risk under internal risk management policies. Businesses dealing in illegal products, regulated substances, fraudulent schemes, counterfeit goods, unauthorized financial services, or other restricted categories may be declined, suspended, or terminated.",
  ],
  "responsible-disclosure": [
    "WINDYPE is committed to maintaining the security and integrity of its systems. Security researchers who identify potential vulnerabilities may report them responsibly to WINDYPE. We encourage responsible disclosure and request that any findings be reported confidentially to allow remediation before public disclosure.",
    "Security Contact: security@bnypay.in",
  ],
};

// ---- Small helpers -----------------------------------------------------------------------------------------
export const pad2 = (n: number) => n.toString().padStart(2, "0");
export const TONES = ["brand", "teal", "violet"] as const;
