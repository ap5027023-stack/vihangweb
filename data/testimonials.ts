import type { Testimonial } from "@/lib/types";

/**
 * Add REAL guest feedback only, with the guest's written permission.
 * Set permissionConfirmed to true. Entries without it are never shown.
 * Leave the array empty to show the designed empty state.
 */
export const testimonials: Testimonial[] = [];
