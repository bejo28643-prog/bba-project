/**
 * BorrowBazar condition report logic — Phase 6.
 *
 * Provisional rules. Condition photos and notes are recorded at dispatch,
 * receipt and return to create a shared record of the item's state.
 */

import type { ConditionRecord, ConditionStage } from "@/types/condition";

/** Get condition records for a booking, ordered by stage. */
export function getConditionRecordsForBooking(
  bookingId: string,
  records: ConditionRecord[] = [],
): ConditionRecord[] {
  return records
    .filter((r) => r.bookingId === bookingId)
    .sort((a, b) => {
      const stageOrder: Record<ConditionStage, number> = {
        dispatch: 0,
        receipt: 1,
        return: 2,
      };
      return stageOrder[a.stage] - stageOrder[b.stage] || a.recordedAt.localeCompare(b.recordedAt);
    });
}

/** Check if a stage has been recorded for a booking. */
export function isStageRecorded(
  bookingId: string,
  stage: ConditionStage,
  records: ConditionRecord[] = [],
): boolean {
  return records.some((r) => r.bookingId === bookingId && r.stage === stage);
}

/** Get the latest condition record for a booking. */
export function getLatestConditionRecord(
  bookingId: string,
  records: ConditionRecord[] = [],
): ConditionRecord | undefined {
  const bookingRecords = getConditionRecordsForBooking(bookingId, records);
  return bookingRecords.length > 0 ? bookingRecords[bookingRecords.length - 1] : undefined;
}

/** Condition label for display. */
export function conditionLabel(overallCondition: string): string {
  const labels: Record<string, string> = {
    "like-new": "Like new",
    good: "Good",
    fair: "Fair",
    damaged: "Damaged",
  };
  return labels[overallCondition] || overallCondition;
}
