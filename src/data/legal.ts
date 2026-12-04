/**
 * Business details used on the Privacy Policy, Terms of Use and Refund Policy pages.
 * ⚠ Fill in every value marked TODO before you take real payments,
 * and have the final text checked by a lawyer or CA. These pages are a starting draft, not legal advice.
 */
export const LEGAL = {
  /** Your registered business or your own full name if you are a sole proprietor. */
  businessName: 'Step2Code',
  /** The brand students see. */
  brand: 'Step2Code',
  /** Public website address. */
  website: 'https://step2code-2ud1.onrender.com',
  /** Email for support, refunds and privacy requests. */
  contactEmail: 'aravindhanara2000@gmail.com',
  /** The person who answers privacy complaints (Grievance Officer, required in India). TODO: the person's full name */
  grievanceOfficer: 'Step2Code team',
  grievanceEmail: 'aravindhanara2000@gmail.com',
  /** City and state for the address and for court jurisdiction. */
  city: 'Puducherry',
  /** Full postal address shown on the Contact page (Razorpay checks it). */
  address: 'Sri Manakula Vinayagar Engineering College (SMVEC), Madagadipet, Puducherry 605107',
  /** Support phone or WhatsApp number shown on the Contact page (Razorpay checks it). */
  phone: '+91 63837 49354',
  /** Public profiles (also given to Google as sameAs in index.html: keep both in step). */
  socials: [
    { name: 'GitHub', handle: 'Aravind0510', url: 'https://github.com/Aravind0510' },
    { name: 'LinkedIn', handle: 'Aravindhan A', url: 'https://www.linkedin.com/in/aravindhan-a-b99a7223b/' },
    { name: 'Instagram', handle: '@aravind_05_1000', url: 'https://www.instagram.com/aravind_05_1000/' },
  ],
  /** When you answer messages. */
  supportHours: 'Monday to Saturday, 10 am to 6 pm IST',
  /** Date these policies take effect. Change it every time you change the text. */
  effectiveDate: '3 December 2026',
  /** How long one paid plan lasts. Keep in step with PLAN_MONTHS on the server. */
  planMonths: 3,
  /** Days a student has to ask for a refund after paying. */
  refundDays: 7,
  /** Days to process an approved refund. */
  refundProcessDays: 7,
} as const;
