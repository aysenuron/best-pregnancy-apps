import { APP_META, APP_ORDER } from "@/app/lib/pregnancy-app-meta";
import { SITE_AUTHOR_SCHEMA } from "@/app/lib/site-author";
import { translations } from "@/app/lib/translations";

const SITE_URL = "https://bestpregnancy.app";
const HOME_URL = `${SITE_URL}/`;
const SCHEMA_CONTEXT = "https://schema.org";
const organization = {
  "@context": SCHEMA_CONTEXT,
  "@type": "Organization",
  "@id": `${SITE_URL}/#organization`,
  name: "Best Pregnancy Apps",
  url: HOME_URL,
  logo: `${SITE_URL}/best-pregnancy-logo.svg`,
};

const publisher = { "@id": organization["@id"] };

const website = {
  "@context": SCHEMA_CONTEXT,
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  name: organization.name,
  url: organization.url,
  publisher,
};

const heroImage = {
  "@context": SCHEMA_CONTEXT,
  "@type": "ImageObject",
  contentUrl: `${SITE_URL}/hero.png`,
  name: translations.en.hero.imgAlt,
  width: 1536,
  height: 1024,
};

const itemList = {
  "@context": SCHEMA_CONTEXT,
  "@type": "ItemList",
  itemListOrder: `${SCHEMA_CONTEXT}/ItemListOrderAscending`,
  numberOfItems: APP_ORDER.length,
  itemListElement: APP_ORDER.map((name, index) => {
    const { link, rating } = APP_META[name];
    const [ratingValue, bestRating] = rating.split("/").map(Number);

    return {
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "SoftwareApplication",
        name,
        url: link,
        applicationCategory: "HealthApplication",
        operatingSystem: "iOS, Android",
        offers: { "@type": "Offer", price: 0 },
        review: {
          "@type": "Review",
          author: SITE_AUTHOR_SCHEMA,
          reviewRating: { "@type": "Rating", ratingValue, bestRating, worstRating: 1 },
        },
      },
    };
  }),
};

const article = {
  "@context": SCHEMA_CONTEXT,
  "@type": "Article",
  "@id": `${HOME_URL}#article`,
  mainEntityOfPage: { "@id": HOME_URL },
  headline: translations.en.editorialLanding.title,
  author: SITE_AUTHOR_SCHEMA,
  publisher,
  isPartOf: { "@id": website["@id"] },
  datePublished: "2026-01-05",
  dateModified: "2026-11-01",
  description: "Comprehensive comparison of the top 6 pregnancy tracking apps",
  articleBody: translations.en.hero.description,
  image: heroImage.contentUrl,
};

const faqPage = {
  "@context": SCHEMA_CONTEXT,
  "@type": "FAQPage",
  "@id": HOME_URL,
  url: HOME_URL,
  mainEntity: translations.en.faq.items.map(({ question, answer }) => ({
    "@type": "Question",
    name: question,
    acceptedAnswer: { "@type": "Answer", text: answer },
  })),
};

export function LandingStructuredData() {
  return (
    <>
      {[organization, website, article, itemList, heroImage, faqPage].map((block) => (
        <script
          key={block["@type"]}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(block).replace(/</g, "\\u003c") }}
        />
      ))}
    </>
  );
}
