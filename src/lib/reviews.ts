/**
 * BorrowBazar review logic — Phase 6.
 */

import type { Review } from "@/types/review";

/** Get reviews for a listing. */
export function getReviewsForListing(listingId: string, reviews: Review[] = []): Review[] {
  return reviews
    .filter((r) => r.listingId === listingId && r.verified)
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

/** Get reviews for a user (as reviewee). */
export function getReviewsForUser(userId: string, reviews: Review[] = []): Review[] {
  return reviews
    .filter((r) => r.revieweeId === userId && r.verified)
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

/** Check if a user has already reviewed a booking. */
export function hasUserReviewedBooking(
  bookingId: string,
  reviewerId: string,
  reviews: Review[] = [],
): boolean {
  return reviews.some((r) => r.bookingId === bookingId && r.reviewerId === reviewerId);
}

/** Get reviews for a booking. */
export function getReviewsForBooking(bookingId: string, reviews: Review[] = []): Review[] {
  return reviews
    .filter((r) => r.bookingId === bookingId && r.verified)
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}
