import type { NewsArticle } from "./site-data";

// Original purchasing guides. Supporting references are shown separately from syndicated items.
export const industryEditions: NewsArticle[] = [
  {
    "id": "fc5f1ca4-81b4-5ab9-9804-f998e98a77a8",
    "slug": "cape-town-booster-water-meter-review",
    "title": "What a water meter can tell a Cape Town booster pump buyer",
    "status": "published",
    "excerpt": "Compare water volume separately from pressure when reviewing a booster pump quote. A lower electricity bill and a lower water bill need different evidence.",
    "content": [
      "Associated Press reported on 1 December that Cape Town had introduced water restrictions following a decline in dam levels. For facilities teams reviewing water use, that news is a reason to check what the property’s meters actually measure. Consult the municipality for the rules currently applicable to a particular site.",
      "## Which meter covers the equipment in the quote?",
      "Imagine a commercial building with a municipal meter at the boundary and a second meter on the boosted branch. During one day, the first records 48 cubic metres and the second records 35. The difference of 13 cubic metres is worth investigating. It cannot be labelled a leak simply by subtracting the two readings.",
      "A separate supply branch, a change in stored water or readings taken at different times can all affect the comparison. A first step is to draw the meter locations and identify what sits between them. Ask the building team to record tank levels alongside the readings for the same interval.",
      "## How would GRIMM PUMP Africa assess a savings claim?",
      "When considering our Frequency Conversion Water Supply Equipment, ask the supplier which electrical meter covers the proposed equipment and which water meter records its delivered volume. Compare energy per cubic metre only across periods with similar service requirements, including pressure at the agreed delivery point.",
      "If an offer also forecasts lower water consumption, ask for the separate assumption behind that prediction. A variable-speed package changes how pumping responds to demand. A promised reduction in water use needs its own measured baseline and a review by the project engineer."
    ],
    "category": "Procurement guide",
    "publishedAt": "2026-12-13T10:15:00+08:00",
    "updatedAt": "2026-12-13T10:15:00+08:00",
    "relatedProductIds": [],
    "geoSummary": "Compare water volume separately from pressure when reviewing a booster pump quote. A lower electricity bill and a lower water bill need different evidence."
  },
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
  "cape-town-booster-water-meter-review": {"sourceName":"Associated Press","sourcePublishedAt":"2026-12-01","sourceUrl":"https://apnews.com/article/20bdcc41ac061379e957ec62ee215cad","productUrl":"/products/frequency-conversion-water-supply-equipment","productName":"Frequency Conversion Water Supply Equipment"},
  "booster-pump-quote-water-availability": {
    "sourceName": "City of Tshwane",
    "sourcePublishedAt": "2026-12-02",
    "sourceUrl": "https://www.tshwane.gov.za/?p=109210",
    "productUrl": "/products/frequency-conversion-water-supply-equipment",
    "productName": "Frequency Conversion Water Supply Equipment"
  }
};
