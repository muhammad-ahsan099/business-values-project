
import { 
  AlertTriangle, 
  Shield, 
  FileText, 
  Search, 
  Database, 
  Users, 
  Clock, 
  CheckCircle,
  FileSpreadsheet
} from "lucide-react";

export const kpiData = [
  {
    title: "Personal Data Records",
    value: "128,432",
    subtitle: "Across 14 data assets",
    icon: Database,
    trend: "+12%",
    trendUp: true
  },
  {
    title: "High-Risk Data Points",
    value: "2,418",
    subtitle: "Financial & identity data",
    icon: AlertTriangle,
    trend: "+5%",
    trendUp: false
  },
  {
    title: "Active DSR Requests",
    value: "7",
    subtitle: "2 nearing deadline",
    icon: Users,
    trend: "-2",
    trendUp: true
  },
  {
    title: "Open Risk Alerts",
    value: "5",
    subtitle: "1 critical",
    icon: Shield,
    trend: "0",
    trendUp: true
  }
];

export const dataBreakdown = [
  { name: 'Email Addresses', value: 54210, fill: 'hsl(220 90% 45%)' },
  { name: 'Phone Numbers', value: 31004, fill: 'hsl(190 80% 40%)' },
  { name: 'Names', value: 28112, fill: 'hsl(260 60% 55%)' },
  { name: 'IP Addresses', value: 12390, fill: 'hsl(340 70% 55%)' },
  { name: 'Payment IDs', value: 716, fill: 'hsl(40 90% 50%)' },
];

export const recentActivity = [
  { time: "2 hours ago", event: "Scan completed on customer_db", type: "scan" },
  { time: "Yesterday", event: "DSR request submitted by john.doe@email.com", type: "dsr" },
  { time: "2 days ago", event: "High-risk alert detected in payments_table", type: "alert" },
  { time: "3 days ago", event: "New data source connected: CRM Export", type: "connection" },
];

export const riskHighlights = [
  { text: "Unencrypted payment data detected", severity: "high" },
  { text: "DSR request approaching deadline (3 days left)", severity: "medium" },
  { text: "Outdated customer records older than 3 years", severity: "low" },
];

export const inventoryData = [
  { id: 1, name: "customer_db", type: "PostgreSQL", records: "92,000", personalData: "Email, Name, Phone", risk: "Medium" },
  { id: 2, name: "payments_table", type: "PostgreSQL", records: "14,200", personalData: "Card Token, IBAN", risk: "High" },
  { id: 3, name: "crm_export_2023.csv", type: "File Upload", records: "8,100", personalData: "Email, Address", risk: "Medium" },
  { id: 4, name: "support_tickets", type: "MongoDB", records: "4,132", personalData: "Name, IP", risk: "Low" },
];

export const scanHistory = [
  { id: "SCN-1042", source: "customer_db", status: "Completed", findings: "87,432", date: "Today" },
  { id: "SCN-1041", source: "payments_table", status: "Completed", findings: "2,418", date: "Yesterday" },
  { id: "SCN-1040", source: "crm_export_2023.csv", status: "Completed", findings: "8,100", date: "3 days ago" },
];

export const scanFindings = [
  { field: "email", type: "Email", sensitivity: "Medium", confidence: 0.98 },
  { field: "iban", type: "Bank ID", sensitivity: "High", confidence: 0.94 },
  { field: "full_name", type: "Name", sensitivity: "Medium", confidence: 0.91 },
  { field: "ip_address", type: "IP", sensitivity: "Low", confidence: 0.88 },
];

export const dsrRequests = [
  { id: "DSR-221", type: "Access", requester: "john.doe@email.com", status: "Ready", deadline: "3 days", submitted: "5 days ago", name: "John Doe" },
  { id: "DSR-220", type: "Deletion", requester: "sara.m@email.com", status: "Review Required", deadline: "12 days", submitted: "1 day ago", name: "Sara M." },
  { id: "DSR-219", type: "Access", requester: "alex@email.com", status: "Completed", deadline: "Completed", submitted: "2 weeks ago", name: "Alex S." },
];

export const dsrMatches = [
  { source: "customer_db", field: "email", matchType: "Exact", confidence: 0.98, status: "Approved" },
  { source: "payments_table", field: "email", matchType: "Exact", confidence: 0.96, status: "Approved" },
  { source: "support_tickets", field: "name", matchType: "Fuzzy", confidence: 0.72, status: "Pending" },
];

export const alertsData = [
  { id: 1, severity: "High", alert: "Unencrypted payment identifiers", asset: "payments_table", status: "Open", description: "IBAN values detected without encryption in payments_table.transactions." },
  { id: 2, severity: "Medium", alert: "Records older than retention policy", asset: "customer_db", status: "Open", description: "Customer records found exceeding 3-year retention policy." },
  { id: 3, severity: "Low", alert: "Low-confidence PII detection", asset: "crm_export_2023.csv", status: "Open", description: "Possible name fields detected with low confidence score." },
];
