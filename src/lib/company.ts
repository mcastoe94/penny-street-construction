/** Penny Street Construction, LLC — shared business constants */
const LICENSE_NUMBER = "CGC1540787";

export const COMPANY = {
  legalName: "Penny Street Construction, LLC",
  brandName: "Penny Street Construction",
  owner: "Alex Licata",
  phoneDisplay: "(239) 527-1680",
  phoneTel: "+12395271680",
  email: "al@penny-street.com",
  license: LICENSE_NUMBER,
  licenseFull: `Licensed General Contractor ${LICENSE_NUMBER}`,
  serviceArea: "Naples & Tampa, Florida",
  serviceAreasShort: ["Naples, FL", "Tampa, FL"],
  hours: "Monday – Friday, 8:00 AM – 5:00 PM",
  facebook: "#",
  instagram: "#",
} as const;

export const NAV = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/services", children: true },
  { label: "Projects", href: "/projects" },
  { label: "VillageWalk", href: "/villagewalk" },
  { label: "Contact Us", href: "/contact" },
] as const;
