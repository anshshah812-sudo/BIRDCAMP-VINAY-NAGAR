
export interface RescueRequest {
  name: string;
  phone: string;
  location: string;
  birdType: string;
  condition: string;
  liveLocationUrl: string;
}

export enum BirdCondition {
  INJURED = 'Injured',
  TRAPPED = 'Trapped on Height',
  BABY = 'Baby Bird',
  SICK = 'Ill/Sick',
  OTHER = 'Other'
}

export enum BirdSpecies {
  PIGEON = 'Pigeon',
  CROW = 'Crow',
  SPARROW = 'Sparrow',
  PARROT = 'Parrot',
  WILD_BIRD = 'Wild Bird',
  UNKNOWN = 'Unknown'
}
