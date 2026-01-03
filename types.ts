
export interface Recipe {
  id: string;
  name: string;
  image: string;
  description: string;
}

export interface Benefit {
  icon: string;
  title: string;
  description: string;
}

export interface Testimonial {
  text: string;
  author: string;
  location: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}
