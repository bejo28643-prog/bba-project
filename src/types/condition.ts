/**
 * BorrowBazar condition report types — Phase 6.
 *
 * Condition records are created at three stages: dispatch (lender sends item),
 * receipt (borrower receives item), and return (borrower returns item).
 * All data here is demo-labelled sample data until a Supabase backend is
 * connected.
 */

export type ConditionStage = "dispatch" | "receipt" | "return";

export interface ConditionRecord {
  id: string;
  bookingId: string;
  stage: ConditionStage;
  recordedBy: string; // user id
  recordedByName: string;
  recordedAt: string;
  conditionNotes: string;
  existingDamage?: string;
  photos: ConditionPhoto[];
  overallCondition: "like-new" | "good" | "fair" | "damaged";
  signature?: string; // placeholder for future e-signature
}

export interface ConditionPhoto {
  id: string;
  url: string;
  caption: string;
  uploadedAt: string;
}

/**
 * Sample condition records — clearly labelled as demo data.
 */
export const sampleConditionRecords: ConditionRecord[] = [
  {
    id: "cr-001",
    bookingId: "bk-demo-001",
    stage: "dispatch",
    recordedBy: "user-lender-001",
    recordedByName: "Sana Khalid",
    recordedAt: "2026-12-19T10:30:00Z",
    conditionNotes: "Item inspected before dispatch. Drill and charger in working order. Minor scuffs on housing noted in existing condition record.",
    photos: [
      { id: "cp-001", url: "/images/products/cordless-drill.jpg", caption: "Drill front view at dispatch", uploadedAt: "2026-12-19T10:30:00Z" },
      { id: "cp-002", url: "/images/products/cordless-drill.jpg", caption: "Charger and bits at dispatch", uploadedAt: "2026-12-19T10:31:00Z" },
    ],
    overallCondition: "good",
  },
  {
    id: "cr-002",
    bookingId: "bk-demo-002",
    stage: "return",
    recordedBy: "user-lender-002",
    recordedByName: "Hamza Raza",
    recordedAt: "2026-12-13T14:15:00Z",
    conditionNotes: "Picnic set returned clean. Basket intact, blanket washed. No new damage beyond pre-existing sample record.",
    photos: [
      { id: "cp-003", url: "/images/products/picnic-set.jpg", caption: "Basket and blanket at return", uploadedAt: "2026-12-13T14:15:00Z" },
    ],
    overallCondition: "good",
  },
];

export const CONDITION_STAGE_LABELS: Record<ConditionStage, string> = {
  dispatch: "Item dispatched",
  receipt: "Item received",
  return: "Item returned",
};

export const CONDITION_STAGE_COLORS: Record<ConditionStage, string> = {
  dispatch: "text-clay-soft",
  receipt: "text-sand",
  return: "text-gold-soft",
};
