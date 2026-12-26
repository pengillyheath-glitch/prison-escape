export type CharacterBackground = "athlete" | "mechanic" | "con-artist" | "everyman";

export type CharacterAttributes = {
  strength: number;
  intelligence: number;
  speed: number;
  charisma: number;
  stealth: number;
};

export type CharacterAppearance = {
  facePreset: string;
  hairPreset: string;
  outfitPreset: string;
};

export type CharacterProfile = {
  firstName: string;
  lastName: string;
  background: CharacterBackground;
  appearance: CharacterAppearance;
  attributes: CharacterAttributes;
};

export const ATTRIBUTE_MIN = 1;
export const ATTRIBUTE_MAX = 10;

export const BACKGROUND_PRESETS: Record<CharacterBackground, {
  label: string;
  description: string;
  attributes: CharacterAttributes;
}> = {
  athlete: {
    label: "The Athlete",
    description: "A physically capable newcomer who relies on strength and speed.",
    attributes: { strength: 8, intelligence: 4, speed: 8, charisma: 5, stealth: 3 }
  },
  mechanic: {
    label: "The Mechanic",
    description: "A practical problem-solver with a talent for understanding how things work.",
    attributes: { strength: 5, intelligence: 8, speed: 4, charisma: 4, stealth: 6 }
  },
  "con-artist": {
    label: "The Con Artist",
    description: "A smooth talker who knows how to stay unnoticed and work a room.",
    attributes: { strength: 3, intelligence: 6, speed: 5, charisma: 9, stealth: 8 }
  },
  everyman: {
    label: "The Everyman",
    description: "A balanced starting point with no major strengths or weaknesses.",
    attributes: { strength: 5, intelligence: 5, speed: 5, charisma: 5, stealth: 5 }
  }
};

export const APPEARANCE_PRESETS = {
  faces: ["face-01", "face-02", "face-03", "face-04"],
  hairstyles: ["hair-short", "hair-messy", "hair-shaved", "hair-long"],
  outfits: ["uniform-orange", "uniform-grey", "uniform-blue"]
} as const;

export function createCharacterProfile(
  firstName: string,
  lastName: string,
  background: CharacterBackground,
  appearance: CharacterAppearance
): CharacterProfile {
  const preset = BACKGROUND_PRESETS[background];
  return {
    firstName: firstName.trim(),
    lastName: lastName.trim(),
    background,
    appearance,
    attributes: { ...preset.attributes }
  };
}
