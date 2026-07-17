export const ASSET_KEYS = {
  playerBike: 'player-bike',
  roadBackground: 'road-background',
  obstacleCar01: 'obstacle-car-01',
  obstacleCar02: 'obstacle-car-02',
  deliveryBox: 'delivery-box',
  fuelItem: 'fuel-item',
  destinationMarker: 'destination-marker',
  uiHeart: 'ui-heart',
  uiFuel: 'ui-fuel',
} as const;

export type AssetKey = (typeof ASSET_KEYS)[keyof typeof ASSET_KEYS];
