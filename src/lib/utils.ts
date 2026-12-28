import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const SITE = {
  name: "Swiftlyph",
  url: "https://swiftlyph.com",
  shortName: "Swiftly",
  tagline: "At the forefront of technology, creating opportunities for the Glory of God.",
  eyebrow: "Software Agency & Product Studio · Iligan City, PH",
  description:
    "At the forefront of technology, creating opportunities for the Glory of God. Swiftlyph is a software development agency and product studio in Iligan City building custom client systems and our own software products.",
  email: "hello@swiftlyph.com",
  location: "Iligan City, Philippines",
  social: {
    facebook: "https://www.facebook.com/swiftlyph6022",
    instagram: "https://www.instagram.com/swiftlyph_/",
    linkedin: "https://www.linkedin.com/company/swiftly-ph/",
    x: "https://x.com/swiftlyph7",
  },
  verse: {
    text: "The least of you will become a thousand, the smallest a mighty nation. I am the Lord; in its time I will do this swiftly.",
    reference: "Isaiah 60:22",
  },
} as const;
