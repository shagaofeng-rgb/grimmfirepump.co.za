import type { NewsArticle } from "./site-data";

// Original purchasing guides. Supporting references are shown separately from syndicated items.
export const industryEditions: NewsArticle[] = [
  {
    "id": "38af427e-8f6b-5f72-bd49-acbc1ad176ae",
    "slug": "booster-pump-quote-water-availability",
    "title": "What a booster pump quote needs beyond a pressure reading",
    "status": "published",
    "excerpt": "A booster pump enquiry needs two sets of records. Show when water is available at the inlet and how pressure changes as the building draws water.",
    "content": [
      "On 2 December, the City of Tshwane reported an uneven recovery across its water systems. At Soshanguve L, low water in the source reservoir had interrupted pumping to the tower. The city said higher properties could experience low pressure. This was a dated update on municipal conditions. It cannot establish the supply available at an individual building today.",
      "## What can a low pressure reading tell a buyer?",
      "Consider two sites with the same complaint at the start of the morning shift. At one, the storage tank refills reliably while several outlets draw water at once. At the other, the tank level has fallen overnight and the incoming supply is intermittent. A single pressure reading at the top floor could look similar in both buildings.",
      "For a useful comparison, ask the facilities team for dated records of incoming flow, tank levels and demand over the same period. Mark each pressure reading with its location, time and corresponding flow if available. Record a missing measurement as unknown. A zero entered in its place can give the supplier a misleading picture of the site.",
      "## How GRIMM PUMP Africa would compare offers",
      "When reviewing our Frequency Conversion Water Supply Equipment, ask what inlet conditions the quoted performance assumes. A variable-speed booster can respond to changes in demand while water is available. It cannot replenish an empty supply. Ask the project engineer to review water availability and the permitted supply arrangement before comparing equipment options.",
      "For each offer, put the assumed supply window, usable storage and simultaneous demand beside the quoted duty. If two suppliers used different assumptions, request revised comparisons against one agreed brief. The municipal notice is background for this guide. GRIMM PUMP Africa has no stated role in the works described."
    ],
    "category": "Procurement guide",
    "publishedAt": "2026-12-12T19:35:00+08:00",
    "updatedAt": "2026-12-12T19:35:00+08:00",
    "relatedProductIds": [],
    "geoSummary": "A booster pump enquiry needs two sets of records. Show when water is available at the inlet and how pressure changes as the building draws water."
  }
];

export const guideReferences: Record<string, {sourceName:string; sourcePublishedAt:string; sourceUrl:string; productUrl:string; productName:string} | undefined> = {
  "booster-pump-quote-water-availability": {
    "sourceName": "City of Tshwane",
    "sourcePublishedAt": "2026-12-02",
    "sourceUrl": "https://www.tshwane.gov.za/?p=109210",
    "productUrl": "/products/frequency-conversion-water-supply-equipment",
    "productName": "Frequency Conversion Water Supply Equipment"
  }
};
