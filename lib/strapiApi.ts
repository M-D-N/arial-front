// lib/strapiApi.ts
import { strapiGet, STRAPI_BASE_URL } from "./strapiClient";
import type { SocialNetwork } from "@/types/social";

export type RedaktorStraniczyPage = {
  title: string;
  subtitleHtml: string;
  socials: SocialNetwork[];
};

export async function getRedaktorStraniczyPage(): Promise<RedaktorStraniczyPage> {
  const json = await strapiGet<any>("/api/redaktor-straniczy", {
    query: {
      populate: {
        socialnetworks: {
          populate: {
            image: { fields: ["url"] },
          },
        },
      },
    },
    cache: "no-store",
  });

  const data = json?.data;

  const socialsRaw = data?.socialnetworks ?? [];

  const socials: SocialNetwork[] = socialsRaw.map((item: any) => ({
    url: item?.url ?? "#",
    title: item?.title, // если когда-нибудь добавишь
    imageUrl: item?.image?.url ? `${STRAPI_BASE_URL}${item.image.url}` : null,
  }));

  return {
    title: data?.title ?? "",
    subtitleHtml: data?.subtitle ?? "",
    socials,
  };
}
