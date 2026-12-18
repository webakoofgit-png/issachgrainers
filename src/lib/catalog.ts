export const products = [
  {
    name: "Flooring Pedestals",
    slug: "flooring-pedestals",
    image: "pedestals-new",
    description:
      "Compare the M, E, H and X ranges for raised access floors, from light to extra-heavy grades. Check the technical sheets for dimensions and load ratings.",
    summary:
      "UK-made pedestals tested for strength and durability across all major raised floor systems.",
    documents: [0, 1, 2, 3],
  },
  {
    name: "Pedestal Accessories",
    slug: "pedestal-accessories",
    image: "accessories",
    description:
      "Find fittings to suit your raised floor installation. Share the pedestal range, panel type and flooring layout with our engineers to check compatibility.",
    summary: "Fittings that give installers more flexibility and provide structural support.",
    documents: [],
  },
  {
    name: "Caravan Stands",
    slug: "caravan-stands",
    image: "caravan-stand",
    description:
      "Adjustable supports for caravans and mobile homes. Download the stand datasheet and NCC verification below to review the specifications.",
    summary: "Strong, adjustable support stands for caravans and mobile homes.",
    documents: [4, 5],
  },
  {
    name: "Swift Leveller",
    slug: "swift-leveller",
    image: "swift-leveller-mini-bottom",
    description:
      "Adjustable foundations for sheds and garden buildings. Ask our team about the Flexi, Mini, Max and XL options for your building size and ground conditions.",
    summary: "An adjustable foundation that keeps sheds and garden buildings level.",
    documents: [],
  },
] as const;
export const documents = [
  ["M range · Light grade", "M-Range"],
  ["E range · Light to medium", "E-Range"],
  ["H range · Medium to heavy", "H-Range"],
  ["X range · Heavy to extra heavy", "X-Range"],
  ["Caravan stand datasheet", "caravan-stand-grainger-datasheet-22-v2"],
  ["NCC verification", "ncc-verification"],
  ["ISO 9001", "IHG-ISO-Certification-9001-12-12-25"],
  ["ISO 14001", "IHG-ISO-Certification-14001-12-12-25"],
  ["Environmental product declaration", "EPD-Cert-S-P-11226-2024"],
  ["Health and safety management", "health-and-safety-management-system"],
  ["Ped Fix 1 adhesive", "pedfix-1-safety-data-sheet"],
  ["Polyped glue", "polyped-glue-safety-data-sheet"],
  ["Polyped red and yellow sealer", "polyped-red-yellow-sealer-safety-data-sheets"],
  ["T-Lock threadlocker", "t-lock-safety-datasheet"],
] as const;

export function pageHead(title: string, description: string) {
  return {
    meta: [
      { title: title + " | Isaac H. Grainger’s" },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
    ],
  };
}
