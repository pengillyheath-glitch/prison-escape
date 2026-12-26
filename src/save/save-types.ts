import type { CharacterProfile } from "../character/character-data";

/** One save slot stores exactly one created character and that character's progress. */
export type GameSave = {
  schemaVersion: 1;
  character: CharacterProfile;
  prisonId: string;
  createdAt: string;
  updatedAt: string;
  progress: {
    inGameDay: number;
    money: number;
    inventoryItemIds: string[];
  };
};

export type SaveSlot = {
  id: string;
  save: GameSave;
};
