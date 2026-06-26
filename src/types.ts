export interface CharacterImage {
  code: string;
  label: string;
  url: string;
}

export interface Character {
  id: string;
  name: string;
  role: string;
  age: number;
  gender: '남성' | '여성' | '무성';
  appearance: string;
  personality: string;
  tier: string;
  features: string[];
  speechStyle: string;
  combatStyle: string;
  images: CharacterImage[];
  isSecret?: boolean;
}

export interface TerritorialTier {
  name: string;
  population: string;
  military: string;
  facilities: string[];
  taxInfo: string;
  description: string;
  details: string[];
}

export interface MagicCircle {
  circle: number;
  strength: string;
  example: string;
  description: string;
}

export interface MapLocation {
  name: string;
  coordinates: { x: number; y: number };
  description: string;
  distanceFromStart: string;
  details: string;
}
