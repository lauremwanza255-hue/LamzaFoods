/**
 * Customer testimonials, supplied by Lamza Foods. Quotes are published word for word.
 * Before adding one: get the person's written approval of the final wording and of how
 * their name and role appear. Do not add Review/AggregateRating structured data for these.
 */
export type Testimonial = {
  name: string;
  role: string;
  quote: string;
};

export const testimonials: Testimonial[] = [
  {
    name: 'Patrick',
    role: 'Home-Based Food Reseller',
    quote:
      'Finding quality dried salted Chambo is important for my home-based business. What I appreciate about Lamza Foods is its focus on authentic African foods that my community knows and loves. It gives me an opportunity to build a side business around familiar products.',
  },
  {
    name: 'Sarah',
    role: 'Home-Based Food Reseller',
    quote:
      'I want to offer my customers dried fishes that reminds them of home. Lamza Foods gives me an opportunity to source authentic African products for my side hustle while running my business from home and serving families within my community.',
  },
  {
    name: 'Naomi',
    role: 'Home-Based Food Reseller',
    quote:
      'Smoked Catfish is a product I believe has great potential within my community. Having a sourcing partner like Lamza Foods would help me develop my home-based resale business while bringing traditional African flavours to customers who appreciate authentic food.',
  },
];
