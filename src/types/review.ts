/**
 * BorrowBazar review types — Phase 6.
 *
 * Borrowers and lenders rate each other after a rental completes.
 * All data here is demo-labelled sample data.
 */

export interface Review {
  id: string;
  bookingId: string;
  listingId: string;
  reviewerId: string;
  reviewerName: string;
  revieweeId: string;
  revieweeName: string;
  rating: number; // 1-5
  title: string;
  comment: string;
  createdAt: string;
  verified: boolean; // true when linked to a completed booking
}

/**
 * Sample reviews — clearly labelled as demo data.
 */
export const sampleReviews: Review[] = [
  {
    id: "rev-001",
    bookingId: "bk-demo-002",
    listingId: "lst-demo-004",
    reviewerId: "user-borrower-001",
    reviewerName: "Fatima Noor",
    revieweeId: "user-lender-002",
    revieweeName: "Hamza Raza",
    rating: 5,
    title: "Great item, easy pickup",
    comment: "The picnic set was clean and complete. Hamza was easy to coordinate with. Would rent again.",
    createdAt: "2026-12-14T11:20:00Z",
    verified: true,
  },
  {
    id: "rev-002",
    bookingId: "bk-demo-001",
    listingId: "lst-demo-001",
    reviewerId: "user-lender-001",
    reviewerName: "Sana Khalid",
    revieweeId: "user-borrower-001",
    revieweeName: "Ali Ahmed",
    rating: 4,
    title: "Borrower returned on time",
    comment: "Ali returned the drill on time and in good condition. No issues.",
    createdAt: "2026-12-24T09:00:00Z",
    verified: true,
  },
];

export function averageRating(reviews: Review[]): number {
  if (reviews.length === 0) return 0;
  const sum = reviews.reduce((acc, r) => acc + r.rating, 0);
  return Math.round((sum / reviews.length) * 10) / 10;
}

export function ratingStars(rating: number): { filled: number; empty: number } {
  const filled = Math.round(rating);
  return { filled: Math.min(5, Math.max(0, filled)), empty: 5 - Math.min(5, Math.max(0, filled)) };
}
