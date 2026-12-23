import type { Job, TeamMember, Testimonial } from "./types";

/**
 * People. Thin on purpose.
 *
 * The only person named in any client document is the proprietor, from the
 * Karnataka Shops & Establishments registration. The registration also records
 * three employees. Nobody else is invented here.
 */

export const team: TeamMember[] = [
  {
    slug: "mohammed-shahid-nawaz",
    name: "B N Mohammed Shahid Nawaz",
    role: "Founder",
    focus: "TODO(client): which courses and admission routes does he personally counsel on?",
    bio: "TODO(client): two or three sentences. What he did before Edu Consultancy, how many admission seasons he has worked, and why he started this.",
    languages: [], // TODO(client): which languages does he counsel in?
  },
];

/**
 * Testimonials render only when `consent` is true. The array is empty because
 * the client has supplied none, and a consultancy testimonial without written
 * permission from the family is not publishable.
 */
export const testimonials: Testimonial[] = [];

export const publishableTestimonials = testimonials.filter((t) => t.consent);

/**
 * Open roles. The corporate profile describes sub-consultant recruitment as a
 * business line but names no staff vacancies.
 */
export const jobs: Job[] = [];

export function getJob(slug: string) {
  return jobs.find((j) => j.slug === slug);
}
