/**
 * ALL 23 REAL CLIENT TESTIMONIALS — VERBATIM FROM https://thekingvisaway.com/
 * 20 from the Homepage + 3 additional real entries discovered in wp-sitemap-posts-testimonials-1.xml
 * Do NOT shorten, alter, or fabricate any review.
 */

export interface Testimonial {
  id: string;
  name: string;
  location: string;
  quote: string;
  image?: string;
  source: "homepage" | "sitemap";
}

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "maulik-patel",
    name: "Maulik Patel",
    location: "New Zealand",
    quote:
      "I was based in New Zealand and recently travelled to Australia after receiving my visa. The King Visa Way guided me throughout the application process, answered all my questions promptly, and made everything smooth from start to finish. I truly appreciate their professional service and support. Highly recommended!",
    image: "/images/testimonials/Maulik-Patel.jpeg",
    source: "homepage",
  },
  {
    id: "suman-thapa",
    name: "Suman Thapa",
    location: "Nepali Student | Cyprus",
    quote:
      "As a Nepali student living in Cyprus, I was looking for a reliable visa consultancy. The King Visa Way guided me through every step of my Australia Visitor Visa application. Their team was professional, responsive, and made the entire process simple. Thank you for your excellent support!",
    image: "/images/testimonials/Suman-Thapa.jpeg",
    source: "homepage",
  },
  {
    id: "ali-khan",
    name: "Ali Khan",
    location: "New Zealand",
    quote:
      "I had a great experience with The King Visa Way. They handled my case professionally, explained every step, and were always supportive throughout the process. Thank you to the entire team.",
    image: "/images/testimonials/Ali-Khan.jpeg",
    source: "homepage",
  },
  {
    id: "gurpreet-k",
    name: "Gurpreet K.",
    location: "Finland",
    quote:
      "Excellent service and honest guidance. The team was always available to answer my queries and helped me complete my application with confidence. Highly recommended.",
    image: "/images/testimonials/Gurpreet-K.jpeg",
    source: "homepage",
  },
  {
    id: "amandeep",
    name: "Amandeep",
    location: "Malta",
    quote:
      "Being a student in Malta, I was worried about my visa application. The King Visa Way answered all my questions and helped me prepare the documents properly. The entire process was simple and well managed",
    image: "/images/testimonials/amandeep.jpeg",
    source: "homepage",
  },
  {
    id: "md-rahman",
    name: "Md. Rahman",
    location: "Bangladesh",
    quote:
      "I am from Bangladesh and working as a Chef. The King Visa Way explained every document clearly and made the application process very smooth. I really appreciate their quick responses and professional guidance.",
    image: "/images/testimonials/rehman.jpeg",
    source: "homepage",
  },
  {
    id: "harpreet-singh",
    name: "Harpreet Singh",
    location: "Indian Student | Cyprus",
    quote:
      "I applied for my Australia Visitor Visa through The King Visa Way while studying in Cyprus. The team guided me at every step and kept me updated throughout the process. My visa was granted without any confusion. Thank you for your professional support!",
    image: "/images/testimonials/harpreet.jpeg",
    source: "homepage",
  },
  {
    id: "baljit-kaur",
    name: "Baljit Kaur",
    location: "Mansa",
    quote: "Satisfied with the consultation. Everything was explained clearly.",
    source: "homepage",
  },
  {
    id: "gagandeep-kaur",
    name: "Gagandeep Kaur",
    location: "Ludhiana",
    quote:
      "Professional staff and transparent process. Highly recommended for visa guidance.",
    source: "homepage",
  },
  {
    id: "soumitra-das",
    name: "Soumitra Das",
    location: "Kolkata",
    quote: "Honest guidance and good support. No false commitments.",
    source: "homepage",
  },
  {
    id: "anoop-nair",
    name: "Anoop Nair",
    location: "Kerala",
    quote: "Very genuine consultation and clear explanation of visa requirements.",
    source: "homepage",
  },
  {
    id: "manpreet-singh",
    name: "Manpreet Singh",
    location: "Indian (Romania)",
    quote:
      "I received proper visa guidance and documentation advice. Very professional service",
    source: "homepage",
  },
  {
    id: "rahul-saxena",
    name: "Rahul Saxena",
    location: "Indian (Germany)",
    quote:
      "Clear guidance and correct information. They answered all my questions patiently.",
    source: "homepage",
  },
  {
    id: "nikhil-sharma",
    name: "Nikhil Sharma",
    location: "Indian (Portugal)",
    quote:
      "Good experience. They explained the visa process clearly and kept everything transparent.",
    source: "homepage",
  },
  {
    id: "jaspreet-kaur",
    name: "Jaspreet Kaur",
    location: "Indian (Malta)",
    quote:
      "They guided me honestly about my options while I was in Malta. Very helpful and transparent team.",
    source: "homepage",
  },
  {
    id: "aman-gill",
    name: "Aman Gill",
    location: "Indian (UK)",
    quote:
      "I contacted them from the UK for a visa consultation. They assessed my profile properly and gave realistic advice.",
    source: "homepage",
  },
  {
    id: "rohit-mehta",
    name: "Rohit Mehta",
    location: "Indian (Singapore)",
    quote:
      "Professional visa guidance with clear communication. I am satisfied with their honest approach.",
    source: "homepage",
  },
  {
    id: "irfan-ali",
    name: "Irfan Ali",
    location: "Indian (Saudi Arabia)",
    quote:
      "Transparent advice and proper information. I was guided step by step without any fake promises.",
    source: "homepage",
  },
  {
    id: "rohit-kumar",
    name: "Rohit Kumar",
    location: "Indian (Cyprus)",
    quote:
      "I was living in Cyprus and was confused about my visa options. The King Visa Way explained everything clearly and honestly. No false promises, very professional guidance.",
    source: "homepage",
  },
  {
    id: "amanpreet-singh",
    name: "Amanpreet Singh",
    location: "Indian (Cyprus)",
    quote:
      "Good experience. They checked my profile properly and guided me step by step. I really liked their transparent approach and clear communication.",
    source: "homepage",
  },
  {
    id: "salim-khan",
    name: "Salim Khan",
    location: "Client Review",
    quote:
      "Good guidance and clear documentation support. They never gave false hopes and explained everything properly",
    source: "sitemap",
  },
  {
    id: "gurvinder-kaur",
    name: "Gurvinder Kaur",
    location: "Client Review",
    quote:
      "Most consultants make fake claims, but here the guidance was genuine. They clearly told me what is possible and what is not.",
    source: "sitemap",
  },
  {
    id: "neha-sharma",
    name: "Neha Sharma",
    location: "Cyprus",
    quote:
      "I contacted them from Cyprus for visa guidance. They gave correct information and realistic advice. Very helpful team.",
    source: "sitemap",
  },
];
