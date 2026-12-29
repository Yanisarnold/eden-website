import { BUSINESS } from "@/data/business";

export type LocationData = (typeof BUSINESS.locations)[number];

export function getNurseryLabel(location: LocationData) {
  return location.comingSoon ? "our new nursery" : location.shortName;
}
