export const MITFLOWW_URL = "https://mitfloww.com";
export const HAZELOGIC_GITHUB_URL = "https://github.com/hazelogic";

export const SLIDE_IDS = [
  "coming-soon",
  "about",
  "mitfloww",
  "roadmap",
  "access",
] as const;

export type SlideId = (typeof SLIDE_IDS)[number];

export function isSlideId(value: string): value is SlideId {
  return (SLIDE_IDS as readonly string[]).includes(value);
}
