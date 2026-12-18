/**
 * BorrowBazar issue report types — Phase 6.
 *
 * Either borrower or lender can report a problem with a booking. Proposed
 * deposit deductions require evidence and a recorded review — never automatic.
 * All data here is demo-labelled sample data.
 */

export type IssueStatus = "open" | "under-review" | "resolved" | "rejected";
export type IssueType =
  | "damage"
  | "late-return"
  | "missing-parts"
  | "not-as-described"
  | "other";

export interface IssueReport {
  id: string;
  bookingId: string;
  reportedBy: string;
  reportedByName: string;
  reportedAt: string;
  issueType: IssueType;
  title: string;
  description: string;
  evidence: IssueEvidence[];
  proposedDeductionPkr?: number;
  status: IssueStatus;
  reviewedBy?: string;
  reviewedByName?: string;
  reviewedAt?: string;
  reviewNotes?: string;
  resolution?: string;
}

export interface IssueEvidence {
  id: string;
  url: string;
  caption: string;
  uploadedAt: string;
}

/**
 * Sample issue reports — clearly labelled as demo data.
 */
export const sampleIssues: IssueReport[] = [
  {
    id: "issue-001",
    bookingId: "bk-demo-001",
    reportedBy: "user-borrower-001",
    reportedByName: "Ali Ahmed",
    reportedAt: "2026-12-23T09:15:00Z",
    issueType: "damage",
    title: "Drill chuck feels loose",
    description: "The chuck on the cordless drill wobbles slightly when in use. Was like this at dispatch per condition report, but seems worse now.",
    evidence: [
      { id: "ie-001", url: "/images/products/hammer.jpg", caption: "Drill chuck close-up", uploadedAt: "2026-12-23T09:20:00Z" },
    ],
    proposedDeductionPkr: undefined,
    status: "open",
  },
  {
    id: "issue-002",
    bookingId: "bk-demo-002",
    reportedBy: "user-lender-002",
    reportedByName: "Hamza Raza",
    reportedAt: "2026-12-14T16:45:00Z",
    issueType: "late-return",
    title: "Picnic set returned one day late",
    description: "The picnic set was due back on 2026-12-12 but was returned on 2026-12-13. Proposed provisional late fee applies.",
    evidence: [],
    proposedDeductionPkr: 500,
    status: "under-review",
    reviewedBy: "user-admin-001",
    reviewedByName: "Admin Reviewer",
    reviewedAt: "2026-12-15T10:00:00Z",
    reviewNotes: "Late return confirmed. Provisional late fee of Rs. 500 applied per policy.",
    resolution: "Late fee of Rs. 500 deducted from deposit. Remaining deposit refunded.",
  },
];

export const ISSUE_TYPE_LABELS: Record<IssueType, string> = {
  damage: "Damage to item",
  "late-return": "Late return",
  "missing-parts": "Missing parts or accessories",
  "not-as-described": "Item not as described",
  other: "Other",
};

export const ISSUE_STATUS_LABELS: Record<IssueStatus, string> = {
  open: "Open",
  "under-review": "Under review",
  resolved: "Resolved",
  rejected: "Rejected",
};

export const ISSUE_STATUS_COLORS: Record<IssueStatus, string> = {
  open: "text-gold",
  "under-review": "text-clay-soft",
  resolved: "text-clay-soft/70",
  rejected: "text-muted-soft",
};
