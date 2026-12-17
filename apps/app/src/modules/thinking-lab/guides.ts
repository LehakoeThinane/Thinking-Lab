import type { GameId } from "./catalogue";

// Always available, including before the first response. These explain the controls,
// never the solution, so opening a guide does not count as requesting a hint.
export const GUIDES: Record<GameId, [string, string, string]> = {
  light: ["Find the sun and the huts.", "Pick a square to place a mirror. Pick it again to turn it.", "Shine the light. Where does the beam go?"],
  rule: ["Choose a shape, pattern and size.", "Test it. Change one thing and test again.", "Compare both groups. Choose a rule and try it on new shapes."],
  story: ["Pick a character, a place and a problem.", "Choose what happens and how your character feels on each page.", "Give your story a title and read it back."],
  invent: ["Follow the ground from the river to the garden.", "Choose a section, then choose a part to put there.", "Test the water flow. Change a part and try again."],
  literal: ["Read Bolt’s job.", "Choose cards in the order Bolt should follow them.", "Run the instructions. Move a card to change what happens."],
  veld: ["Follow the chain from rain to grass to animals.", "Predict what changes. Check what happens.", "Choose your own conditions and compare the seasons."],
  describe: ["Look for differences between the Blips.", "Pick clues that describe only your Blip. Tell Bolt.", "When Bolt gives clues, find the Blip that matches them all."],
  sure: ["Look at the puzzle and choose an answer.", "Say how sure you feel about it.", "Read the explanation. At the end, check your Sure-o-meter."],
};
