/** A marker on the Leaflet map */
export interface MapPoint {
  id: string;
  lat: number;
  lng: number;
  /** Text inside the price pill */
  label: string;
  /** Popup HTML */
  popup?: string;
  kind?: 'home' | 'office';
}

/** Short price for map pills: €2.35M, €895k, €4,200/mo */
export const shortPrice = (price: number, deal: 'sale' | 'rent') => {
  if (deal === 'rent') return `€${price.toLocaleString('en-US')}/mo`;
  if (price >= 1000000) return `€${+(price / 1000000).toFixed(2)}M`;
  return `€${Math.round(price / 1000)}k`;
};
