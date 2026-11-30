export type KommandeAgent = {
  name: string;
  description: string;
  icon: string;
};

export const KOMMANDE_AGENTER: KommandeAgent[] = [
  { name: "Vera Digital Marketing", description: "Hjälper dig med sociala medier och marknadsföring.", icon: "M4 5h16v11H8l-4 3V5z" },
  { name: "Vera Market Analyst", description: "Hjälper dig att förstå din marknad.", icon: "M4 18l5-5 4 3 7-8 M15 8h5v5" },
  { name: "Vera Business Controller", description: "Hjälper dig att se mönster i företagets siffror.", icon: "M5 19V9 M12 19V5 M19 19v-7" },
  { name: "Vera Business Developer", description: "Hjälper dig med inköp och leverantörer.", icon: "M4 8l8-4 8 4v10l-8 4-8-4V8z" },
  { name: "Vera HR Manager", description: "Hjälper dig när du rekryterar.", icon: "M8 11a3 3 0 100-6 3 3 0 000 6zm-5 9c0-3 2-5 5-5s5 2 5 5m4-9a2.5 2.5 0 100-5" },
];
