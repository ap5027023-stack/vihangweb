import type { Policy } from "@/lib/types";

/**
 * DRAFT PLACEHOLDER POLICIES. These are structural outlines, not legal text.
 * Have the business (and a legal adviser) fill in and approve every section
 * before launch, then set isDraft to false.
 */
export const policies: Policy[] = [
  {
    slug: "cancellation",
    title: "Cancellation and Refund Policy",
    isDraft: true,
    intro: "This outline shows where the confirmed cancellation and refund terms will appear.",
    sections: [
      { heading: "Cancelling by you", body: "[Add the notice periods and refund percentages once confirmed.]" },
      { heading: "Cancelling by us", body: "[Add what happens if we must cancel, for example weather or safety.]" },
      { heading: "Third-party costs", body: "[Explain which costs (tickets, transport, meals) may be non-refundable.]" },
      { heading: "How refunds are paid", body: "[Add method and timeline once confirmed.]" },
    ],
  },
  {
    slug: "terms",
    title: "Booking Terms and Conditions",
    isDraft: true,
    intro: "This outline shows where the confirmed booking terms will appear.",
    sections: [
      { heading: "Who we are", body: "[Registered business name and contact details.]" },
      { heading: "What is included", body: "[Describe what each booking covers and what is arranged by third parties.]" },
      { heading: "Payments", body: "[Add deposit, balance and accepted payment methods.]" },
      { heading: "Changes to plans", body: "[Explain how itinerary changes are handled.]" },
      { heading: "Guest responsibilities", body: "[Add conduct, health and documentation expectations.]" },
    ],
  },
  {
    slug: "privacy",
    title: "Privacy Policy",
    isDraft: true,
    intro: "This outline shows where the confirmed privacy terms will appear.",
    sections: [
      { heading: "What we collect", body: "[List the inquiry details collected, such as name, email and WhatsApp number.]" },
      { heading: "How we use it", body: "[Explain that details are used to respond to your inquiry and plan your trip.]" },
      { heading: "Sharing", body: "[State whether and with whom details are shared.]" },
      { heading: "Your choices", body: "[Explain how to request access or deletion.]" },
    ],
  },
];

export const getPolicy = (slug: string) => policies.find((p) => p.slug === slug);
