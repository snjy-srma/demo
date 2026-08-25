// Centralized educational content for the Digital Citizen Services training portal.
// All figures below are project/learning statistics, not official government data.

export const siteStats = [
  { value: 5, suffix: "", label: "Learning Modules" },
  { value: 10, suffix: "+", label: "Quiz Questions" },
  { value: 3, suffix: "", label: "Core Services Covered" },
  { value: 6, suffix: "", label: "Digital Safety Topics" },
];

export const aboutCards = [
  {
    title: "Digital Literacy",
    description:
      "Build confidence using everyday digital tools — apps, OTP-based logins, and online forms — the way citizens encounter them in real government services.",
    icon: "GraduationCap",
  },
  {
    title: "Government e-Services",
    description:
      "Understand how platforms like DigiLocker, UIDAI and the Income Tax e-filing portal fit into India's digital public infrastructure.",
    icon: "Landmark",
  },
  {
    title: "Document Management",
    description:
      "Learn the difference between issued, uploaded and shared documents, and how digital documents are verified without physical paperwork.",
    icon: "FolderCheck",
  },
  {
    title: "Online Safety",
    description:
      "Recognise phishing attempts, protect OTPs and passwords, and develop habits that keep personal and financial information secure online.",
    icon: "ShieldCheck",
  },
];

export const services = [
  {
    slug: "digilocker",
    title: "DigiLocker",
    tagline: "Access and manage digitally issued documents.",
    icon: "FolderCheck",
    color: "navy",
    benefits: [
      "Access issued documents digitally",
      "Reduce dependency on physical paperwork",
      "Share documents securely with consent",
    ],
  },
  {
    slug: "aadhaar",
    title: "Aadhaar Services",
    tagline: "Understand digital identity and UIDAI services.",
    icon: "Fingerprint",
    color: "saffron",
    benefits: [
      "Learn how identity authentication works",
      "Understand update & correction services",
      "Know how to check Aadhaar status safely",
    ],
  },
  {
    slug: "pan",
    title: "PAN Services",
    tagline: "Learn about taxpayer identification and PAN services.",
    icon: "CreditCard",
    color: "success",
    benefits: [
      "Understand the purpose of PAN",
      "Learn about e-PAN and status tracking",
      "See how PAN links to financial identity",
    ],
  },
  {
    slug: "verification",
    title: "Digital Document Verification",
    tagline: "See how documents are verified online without paper copies.",
    icon: "BadgeCheck",
    color: "navy",
    benefits: [
      "Understand digital signatures & e-sign",
      "Learn how authenticity is confirmed",
      "Avoid accepting unverifiable documents",
    ],
  },
];

export const digilockerSteps = [
  {
    step: "01",
    title: "Register",
    description:
      "A citizen creates a DigiLocker account using their mobile number, which is verified with an OTP — no physical visit required.",
  },
  {
    step: "02",
    title: "Verify",
    description:
      "Identity is linked and verified so that documents fetched into the account are tied to the correct citizen record.",
  },
  {
    step: "03",
    title: "Fetch Documents",
    description:
      "Digitally issued documents (such as certificates or licences) are fetched directly from the issuing department's records.",
  },
  {
    step: "04",
    title: "Share / Verify",
    description:
      "Documents can be shared with organisations or officials, who can verify authenticity directly against the issuing source.",
  },
];

export const digilockerDocuments = [
  { title: "Driving Licence", icon: "IdCard", issuer: "Transport Department" },
  { title: "Vehicle Registration (RC)", icon: "Car", issuer: "Transport Department" },
  { title: "Educational Certificates", icon: "GraduationCap", issuer: "Boards & Universities" },
  { title: "Identity Documents", icon: "BadgeCheck", issuer: "Issuing Authorities" },
  { title: "Government Certificates", icon: "FileText", issuer: "State/Central Departments" },
];

export const aadhaarFlow = [
  { label: "Citizen", icon: "User" },
  { label: "Authentication", icon: "Fingerprint" },
  { label: "Government / Authorised Service", icon: "Landmark" },
  { label: "Verification", icon: "BadgeCheck" },
  { label: "Service Delivery", icon: "PackageCheck" },
];

export const panSteps = [
  { step: "01", title: "Apply", description: "A citizen submits a PAN application online with the required basic details." },
  { step: "02", title: "Verify", description: "Submitted details are checked and, where applicable, verified against supporting identity records." },
  { step: "03", title: "Process", description: "The application is processed by the issuing authority under the Income Tax Department." },
  { step: "04", title: "Receive e-PAN / PAN", description: "The applicant receives an e-PAN digitally, and a physical PAN card may follow by post." },
];

export const comparisonRows = [
  {
    service: "DigiLocker",
    purpose: "Digital document access & storage",
    organisation: "Government digital platform (MeitY)",
    examples: "Certificates, Driving Licence, RC",
  },
  {
    service: "Aadhaar",
    purpose: "Digital identity & authentication",
    organisation: "UIDAI",
    examples: "Identity verification, e-KYC",
  },
  {
    service: "PAN",
    purpose: "Taxpayer identification",
    organisation: "Income Tax Department",
    examples: "Tax filing, financial transactions",
  },
];

export const trainingModules = [
  {
    id: "m1",
    title: "Module 1 — Digital India",
    icon: "Globe2",
    topics: ["Digital public services", "Paperless governance", "Digital identity"],
  },
  {
    id: "m2",
    title: "Module 2 — DigiLocker",
    icon: "FolderCheck",
    topics: ["Registration", "Document fetching", "Sharing", "Verification"],
  },
  {
    id: "m3",
    title: "Module 3 — Aadhaar",
    icon: "Fingerprint",
    topics: ["UIDAI services", "Authentication", "Updates", "Digital identity awareness"],
  },
  {
    id: "m4",
    title: "Module 4 — PAN",
    icon: "CreditCard",
    topics: ["PAN basics", "Application", "e-PAN", "Verification"],
  },
  {
    id: "m5",
    title: "Module 5 — Digital Safety",
    icon: "ShieldCheck",
    topics: [
      "Never share OTP",
      "Avoid suspicious links",
      "Use official websites",
      "Protect sensitive documents",
      "Check website URLs carefully",
    ],
  },
];

export const safetyCards = [
  { emoji: "🔐", title: "Protect OTPs", description: "Never share an OTP over call, SMS or chat — legitimate services never ask for it." },
  { emoji: "🛡️", title: "Use Official Websites", description: "Type official URLs directly or use verified bookmarks instead of clicking links from messages." },
  { emoji: "📱", title: "Secure Your Mobile", description: "Use a screen lock, keep apps updated, and avoid installing apps from unknown sources." },
  { emoji: "📄", title: "Protect Digital Documents", description: "Store documents in trusted apps, avoid sharing full copies unnecessarily, and use masked details where offered." },
  { emoji: "⚠️", title: "Avoid Phishing", description: "Be cautious of urgent messages asking you to 'verify' or 'update' details immediately." },
  { emoji: "🔎", title: "Verify Before You Share", description: "Check who is asking, why, and whether the request matches an official, expected process." },
];

export const redFlags = [
  "“Your Aadhaar will be blocked in 24 hours — share OTP to reactivate.”",
  "“Update your PAN now or your bank account will be frozen. Click here.”",
  "“Congratulations! You are eligible for a government refund — enter your details to claim.”",
  "“This is UIDAI support. Please tell us your Aadhaar number and OTP to verify.”",
];

export const faqs = [
  {
    category: "DigiLocker",
    question: "What is DigiLocker?",
    answer:
      "DigiLocker is a digital document wallet initiative under Digital India (MeitY) that lets citizens access digitally issued documents and share them online instead of carrying physical copies.",
  },
  {
    category: "DigiLocker",
    question: "Are all documents available on DigiLocker for every citizen?",
    answer:
      "No. Availability depends on whether the issuing department has digitised and linked that particular document. Not every document is available for every citizen or every state.",
  },
  {
    category: "DigiLocker",
    question: "Is there a difference between issued and uploaded documents?",
    answer:
      "Yes. Issued documents come directly from an authorised department's records, while uploaded documents are files a user personally uploads and self-certifies.",
  },
  {
    category: "Aadhaar",
    question: "What is Aadhaar?",
    answer:
      "Aadhaar is a 12-digit identity number issued by UIDAI to residents of India, used to support identity verification for various services.",
  },
  {
    category: "Aadhaar",
    question: "Which organisation manages Aadhaar?",
    answer: "The Unique Identification Authority of India (UIDAI) manages the Aadhaar programme.",
  },
  {
    category: "Aadhaar",
    question: "What is e-Aadhaar?",
    answer:
      "e-Aadhaar is an electronic, digitally signed copy of the Aadhaar letter that can be downloaded online and is considered valid alongside the physical copy.",
  },
  {
    category: "Aadhaar",
    question: "Is Aadhaar the same as DigiLocker?",
    answer:
      "No. Aadhaar is a digital identity number, while DigiLocker is a document-storage and sharing platform. Aadhaar-based verification can be used to help set up a DigiLocker account.",
  },
  {
    category: "PAN",
    question: "What is PAN?",
    answer:
      "PAN (Permanent Account Number) is a ten-digit alphanumeric identifier issued by the Income Tax Department, used mainly for tax and financial identification.",
  },
  {
    category: "PAN",
    question: "What is e-PAN?",
    answer:
      "e-PAN is a digitally signed, electronic version of the PAN card issued in PDF format, valid for most purposes that accept a physical PAN card.",
  },
  {
    category: "PAN",
    question: "How is PAN related to Aadhaar?",
    answer:
      "Linking PAN with Aadhaar is part of India's tax framework and is generally required for filing income tax returns, subject to rules on the official portal.",
  },
  {
    category: "Verification",
    question: "How is document verification done digitally?",
    answer:
      "Digitally issued documents typically carry a digital signature or a QR code that lets a verifier confirm authenticity directly against the issuing authority's records.",
  },
  {
    category: "Online Safety",
    question: "Why should I never share an OTP?",
    answer:
      "An OTP is meant to confirm that a request is genuinely coming from you. Sharing it lets someone else authorise an action on your behalf, which scammers exploit.",
  },
  {
    category: "Online Safety",
    question: "How do I know a website is official?",
    answer:
      "Check the domain name carefully, look for '.gov.in' or the correct organisation domain, and avoid links received through unsolicited messages.",
  },
  {
    category: "Digital Documents",
    question: "Can I use a digital document instead of a physical copy?",
    answer:
      "Many organisations now accept digitally issued documents, but acceptance can vary — always check the specific requirement of the organisation you are dealing with.",
  },
  {
    category: "General",
    question: "Is this website an official government service?",
    answer:
      "No. This is an educational training project built to help students and citizens understand how these digital services generally work. It is not affiliated with the Government of India.",
  },
];

export const resources = [
  {
    title: "DigiLocker",
    description: "Official platform for accessing and sharing digitally issued documents.",
    url: "https://www.digilocker.gov.in/",
    icon: "FolderCheck",
  },
  {
    title: "UIDAI",
    description: "Official website of the Unique Identification Authority of India for Aadhaar services.",
    url: "https://uidai.gov.in/",
    icon: "Fingerprint",
  },
  {
    title: "Income Tax Department",
    description: "Official portal for PAN, e-filing and other income-tax related services.",
    url: "https://www.incometax.gov.in/",
    icon: "CreditCard",
  },
  {
    title: "India.gov.in",
    description: "National portal of India providing access to a range of government services and information.",
    url: "https://www.india.gov.in/",
    icon: "Landmark",
  },
];

export type QuizQuestion = {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
};

export const quizQuestions: QuizQuestion[] = [
  {
    question: "What is DigiLocker mainly used for?",
    options: [
      "Storing and sharing digitally issued documents",
      "Booking train tickets",
      "Filing FIR complaints",
      "Applying for a passport photo",
    ],
    correctIndex: 0,
    explanation: "DigiLocker is a digital document wallet for accessing and sharing issued documents online.",
  },
  {
    question: "Which organisation manages Aadhaar?",
    options: ["Income Tax Department", "UIDAI", "Ministry of Railways", "RBI"],
    correctIndex: 1,
    explanation: "UIDAI (Unique Identification Authority of India) manages the Aadhaar programme.",
  },
  {
    question: "PAN is primarily used for what purpose?",
    options: ["Vehicle registration", "Taxpayer and financial identification", "Voter registration", "Passport issuance"],
    correctIndex: 1,
    explanation: "PAN (Permanent Account Number) is used for tax and financial identification purposes.",
  },
  {
    question: "What is e-PAN?",
    options: [
      "A physical plastic PAN card",
      "A digitally signed electronic version of the PAN card",
      "An Aadhaar linked bank account",
      "A DigiLocker folder",
    ],
    correctIndex: 1,
    explanation: "e-PAN is a digitally signed, downloadable electronic version of the PAN card.",
  },
  {
    question: "How many digits does an Aadhaar number have?",
    options: ["8", "10", "12", "16"],
    correctIndex: 2,
    explanation: "Aadhaar is a 12-digit unique identity number issued by UIDAI.",
  },
  {
    question: "What does digital document verification typically rely on?",
    options: [
      "A digital signature or QR code linked to the issuing authority",
      "Handwritten signatures only",
      "A photocopy stamp",
      "Sharing your OTP with the verifier",
    ],
    correctIndex: 0,
    explanation: "Digitally issued documents usually carry a digital signature or QR code for authenticity checks.",
  },
  {
    question: "Why should you never share an OTP with anyone?",
    options: [
      "It expires immediately anyway",
      "It authorises actions on your behalf and can be misused",
      "It is not linked to any account",
      "Sharing it improves account security",
    ],
    correctIndex: 1,
    explanation: "An OTP confirms a request is genuinely from you — sharing it lets others act as you.",
  },
  {
    question: "What is 'digital consent' in the context of services like DigiLocker?",
    options: [
      "Automatic sharing of all your documents with anyone",
      "Your explicit permission before a document is fetched or shared",
      "A government tax form",
      "A type of digital signature software",
    ],
    correctIndex: 1,
    explanation: "Digital consent means a service can only fetch or share your documents after you explicitly permit it.",
  },
  {
    question: "Which is a safe practice when using government service websites?",
    options: [
      "Clicking links from unknown SMS messages",
      "Typing the official URL directly or using a verified bookmark",
      "Sharing your password to 'verify' your identity",
      "Ignoring the domain name of a website",
    ],
    correctIndex: 1,
    explanation: "Typing the official URL directly reduces the risk of landing on a fake/phishing website.",
  },
  {
    question: "What is the relationship between Aadhaar and DigiLocker?",
    options: [
      "They are the same platform",
      "Aadhaar-based verification can help set up a DigiLocker account",
      "DigiLocker replaces Aadhaar",
      "There is no connection at all",
    ],
    correctIndex: 1,
    explanation: "Aadhaar is often used to verify identity while registering for a DigiLocker account.",
  },
  {
    question: "Are all documents guaranteed to be available on DigiLocker for every citizen?",
    options: [
      "Yes, always",
      "No, availability depends on the issuing department digitising that document",
      "Only for government employees",
      "Only in metro cities",
    ],
    correctIndex: 1,
    explanation: "Document availability depends on whether the issuing authority has linked it to DigiLocker.",
  },
];
