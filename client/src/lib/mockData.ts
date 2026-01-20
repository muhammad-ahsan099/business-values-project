import {
  AlertTriangle,
  Shield,
  FileText,
  Search,
  Database,
  Users,
  Clock,
  CheckCircle,
  FileSpreadsheet,
} from "lucide-react";

export const kpiData = [
  {
    title: "Personal Data Records",
    value: "128,432",
    subtitle: "Across 14 data assets",
    icon: Database,
    trend: "+12%",
    trendUp: true,
  },
  {
    title: "High-Risk Data Points",
    value: "2,418",
    subtitle: "Financial & identity data",
    icon: AlertTriangle,
    trend: "+5%",
    trendUp: false,
  },
  {
    title: "Active DSR Requests",
    value: "7",
    subtitle: "2 nearing deadline",
    icon: Users,
    trend: "-2",
    trendUp: true,
  },
  {
    title: "Open Risk Alerts",
    value: "5",
    subtitle: "1 critical",
    icon: Shield,
    trend: "0",
    trendUp: true,
  },
];

export const dataBreakdown = [
  { name: "Email Addresses", value: 54210, fill: "hsl(220 90% 45%)" },
  { name: "Phone Numbers", value: 31004, fill: "hsl(190 80% 40%)" },
  { name: "Names", value: 28112, fill: "hsl(260 60% 55%)" },
  { name: "IP Addresses", value: 12390, fill: "hsl(340 70% 55%)" },
  { name: "Payment IDs", value: 716, fill: "hsl(40 90% 50%)" },
];

export const recentActivity = [
  { time: "2 hours ago", event: "Scan completed on customer_db", type: "scan" },
  {
    time: "Yesterday",
    event: "DSR request submitted by john.doe@email.com",
    type: "dsr",
  },
  {
    time: "2 days ago",
    event: "High-risk alert detected in payments_table",
    type: "alert",
  },
  {
    time: "3 days ago",
    event: "New data source connected: CRM Export",
    type: "connection",
  },
];

export const riskHighlights = [
  { text: "Unencrypted payment data detected", severity: "high" },
  {
    text: "DSR request approaching deadline (3 days left)",
    severity: "medium",
  },
  { text: "Outdated customer records older than 3 years", severity: "low" },
];

export const inventoryData = [
  {
    id: 1,
    name: "customer_db",
    type: "PostgreSQL",
    records: "92,000",
    personalData: "Email, Name, Phone",
    risk: "Medium",
  },
  {
    id: 2,
    name: "payments_table",
    type: "PostgreSQL",
    records: "14,200",
    personalData: "Card Token, IBAN",
    risk: "High",
  },
  {
    id: 3,
    name: "crm_export_2023.csv",
    type: "File Upload",
    records: "8,100",
    personalData: "Email, Address",
    risk: "Medium",
  },
  {
    id: 4,
    name: "support_tickets",
    type: "MongoDB",
    records: "4,132",
    personalData: "Name, IP",
    risk: "Low",
  },
];

export const scanHistory = [
  {
    id: "SCN-1042",
    source: "customer_db",
    status: "Completed",
    findings: "87,432",
    date: "Today",
  },
  {
    id: "SCN-1041",
    source: "payments_table",
    status: "Completed",
    findings: "2,418",
    date: "Yesterday",
  },
  {
    id: "SCN-1040",
    source: "crm_export_2023.csv",
    status: "Completed",
    findings: "8,100",
    date: "3 days ago",
  },
];

export const scanFindings = [
  { field: "email", type: "Email", sensitivity: "Medium", confidence: 0.98 },
  { field: "iban", type: "Bank ID", sensitivity: "High", confidence: 0.94 },
  { field: "full_name", type: "Name", sensitivity: "Medium", confidence: 0.91 },
  { field: "ip_address", type: "IP", sensitivity: "Low", confidence: 0.88 },
];

export const dsrRequests = [
  {
    id: "DSR-221",
    type: "Access",
    requester: "john.doe@email.com",
    status: "Ready",
    deadline: "3 days",
    submitted: "5 days ago",
    name: "John Doe",
  },
  {
    id: "DSR-220",
    type: "Deletion",
    requester: "sara.m@email.com",
    status: "Review Required",
    deadline: "12 days",
    submitted: "1 day ago",
    name: "Sara M.",
  },
  {
    id: "DSR-219",
    type: "Access",
    requester: "alex@email.com",
    status: "Completed",
    deadline: "Completed",
    submitted: "2 weeks ago",
    name: "Alex S.",
  },
];

export const dsrMatches = [
  {
    source: "customer_db",
    field: "email",
    matchType: "Exact",
    confidence: 0.98,
    status: "Approved",
  },
  {
    source: "payments_table",
    field: "email",
    matchType: "Exact",
    confidence: 0.96,
    status: "Approved",
  },
  {
    source: "support_tickets",
    field: "name",
    matchType: "Fuzzy",
    confidence: 0.72,
    status: "Pending",
  },
];

export const alertsData = [
  {
    id: 1,
    severity: "Critical",
    alert: "Data Retention Violation",
    asset: "customer_db",
    status: "Open",
    recordsImpacted: 412,
    policyReference: "Internal retention policy — 3 years",
    gdprReference: "Article 5(1)(e) — Storage Limitation",
    description:
      "Customer personal data exceeds lawful storage duration without documented legal basis.",
    detailedDescription:
      "Affected system: customer_db\nRecords impacted: 412\nPolicy reference: Internal retention policy — 3 years\n\nDetected issue:\nCustomer personal data exceeds lawful storage duration without documented legal basis.\n\nRisk level: Critical\nFailure to remediate may result in regulatory exposure during audit or complaint review.",
    actions: [
      {
        label: "Review data categories involved",
        description: "Identify all data types affected",
      },
      {
        label: "Identify legal basis for extended retention (if any)",
        description: "Check for lawful exemptions",
      },
      {
        label: "Initiate anonymization or erasure workflow",
        description: "Begin compliance remediation",
      },
    ],
    buttons: [
      { label: "View affected records", variant: "outline" },
      { label: "Start remediation", variant: "default" },
    ],
  },
  {
    id: 2,
    severity: "High",
    alert: "Unencrypted Payment Data",
    asset: "payments_table",
    status: "Open",
    recordsImpacted: 128,
    affectedField: "payment_id",
    gdprReference: "Article 32 — Security of processing",
    description:
      "Payment identifiers stored in plain text without encryption at rest.",
    detailedDescription:
      "Affected table: payments_table\nSensitive field: payment_id\nRecords impacted: 128\n\nDetected issue:\nPayment identifiers stored in plain text without encryption at rest.\n\nRisk level: High\nExposure increases risk of unauthorized access and reportable data breach.",
    actions: [
      {
        label: "Apply encryption-at-rest",
        description: "Implement field-level encryption",
      },
      {
        label: "Restrict database access roles",
        description: "Update permissions",
      },
      {
        label: "Re-scan after remediation",
        description: "Verify fix effectiveness",
      },
    ],
    buttons: [
      { label: "View schema", variant: "outline" },
      { label: "Mark as resolved", variant: "default" },
    ],
  },
  {
    id: 3,
    severity: "Medium",
    alert: "Cross-Border Transfer Risk",
    asset: "customer_email_table",
    status: "Open",
    vendor: "Newsletter_Service_Inc.",
    vendorLocation: "United States",
    dataCategories: "Email addresses, subscription preferences",
    gdprReference: "Chapter V — International transfers",
    description:
      "Personal data transferred to third country without valid transfer safeguards.",
    detailedDescription:
      "Vendor: Newsletter_Service_Inc.\nVendor location: United States\nData categories: Email addresses, subscription preferences\nSource system: customer_email_table\n\nDetected issue:\nPersonal data transferred to third country without valid transfer safeguards.\n\nRisk level: Medium",
    actions: [
      {
        label: "Review SCCs and supplementary measures",
        description: "Assess transfer mechanisms",
      },
      {
        label: "Suspend transfer until safeguards are validated",
        description: "Temporary halt",
      },
      {
        label: "Record transfer in RoPA documentation",
        description: "Update records",
      },
    ],
    buttons: [
      { label: "Review vendor", variant: "outline" },
      { label: "Assess safeguards", variant: "default" },
    ],
  },
  {
    id: 4,
    severity: "Medium",
    alert: "Missing Data Processing Agreement",
    asset: "Cloud_Storage_AG",
    status: "Open",
    processingRole: "Data processor",
    dpaStatus: "Not signed",
    lastUpdate: "14 months ago",
    gdprReference: "Article 28 — Processor obligations",
    description:
      "Processing relationship exists without valid Article 28 agreement.",
    detailedDescription:
      "Processor: Cloud_Storage_AG\nProcessing role: Data processor\nDPA status: Not signed\nLast contract update: 14 months ago\n\nDetected issue:\nProcessing relationship exists without valid Article 28 agreement.\n\nRisk level: Medium",
    actions: [
      {
        label: "Send standard DPA template",
        description: "Initiate agreement process",
      },
      {
        label: "Request electronic signature",
        description: "Use e-signing platform",
      },
      {
        label: "Archive executed agreement automatically",
        description: "Store for audit",
      },
    ],
    buttons: [
      { label: "Send DPA", variant: "default" },
      { label: "Upload signed DPA", variant: "outline" },
    ],
  },
  {
    id: 5,
    severity: "Low",
    alert: "Consent Record Gap",
    asset: "crm_system",
    status: "Open",
    recordsImpacted: "5.2% of marketing consent entries",
    gdprReference: "Article 7 — Conditions for consent",
    description:
      "Consent records missing timestamp metadata, weakening audit traceability.",
    detailedDescription:
      "System: crm_system\nRecords impacted: 5.2% of marketing consent entries\n\nDetected issue:\nConsent records missing timestamp metadata, weakening audit traceability.\n\nRisk level: Low",
    actions: [
      {
        label: "Re-collect consent where required",
        description: "Update incomplete records",
      },
      {
        label: "Enforce timestamp validation",
        description: "Add schema constraints",
      },
      {
        label: "Update consent schema rules",
        description: "Prevent future gaps",
      },
    ],
    buttons: [
      { label: "Review consent logs", variant: "outline" },
      { label: "Fix automatically", variant: "default" },
    ],
  },
];
