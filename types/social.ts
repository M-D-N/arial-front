// types/social.ts
export type SocialNetwork = {
  url: string;
  imageUrl: string | null;
  title?: string; // опционально, если позже добавишь в Strapi
};
