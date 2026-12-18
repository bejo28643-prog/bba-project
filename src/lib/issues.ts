/**
 * BorrowBazar issue report logic — Phase 6.
 *
 * Provisional rules. A proposed deposit deduction must be reviewed before it
 * is recorded — never applied automatically.
 */

import type { IssueReport, IssueStatus } from "@/types/issue";

/** Get issues for a booking. */
export function getIssuesForBooking(
  bookingId: string,
  issues: IssueReport[] = [],
): IssueReport[] {
  return issues.filter((i) => i.bookingId === bookingId).sort((a, b) => b.reportedAt.localeCompare(a.reportedAt));
}

/** Get open issues count for a booking. */
export function getOpenIssueCount(bookingId: string, issues: IssueReport[] = []): number {
  return issues.filter((i) => i.bookingId === bookingId && i.status === "open").length;
}

/** Can a deduction be proposed? Only for open or under-review issues. */
export function canProposeDeduction(issue: IssueReport): boolean {
  return issue.status === "open" || issue.status === "under-review";
}

/** Issue status config for display. */
export function issueStatusConfig(status: IssueStatus) {
  const configs: Record<IssueStatus, { label: string; color: string; bg: string }> = {
    open: { label: "Open", color: "text-gold", bg: "bg-gold/10" },
    "under-review": { label: "Under review", color: "text-clay-soft", bg: "bg-clay-soft/[0.10]" },
    resolved: { label: "Resolved", color: "text-clay-soft/70", bg: "bg-clay-soft/[0.08]" },
    rejected: { label: "Rejected", color: "text-muted-soft", bg: "bg-muted-soft/[0.08]" },
  };
  return configs[status];
}
