// MIRAGE tuning: one bent rule — the two pictures swap sides every 12 seconds.
export const VIEW = { w: 1280, h: 800 };
export const PANEL = { w: 596, h: 540, y: 168, leftX: 28, rightX: 656 };
export const SWAP_EVERY = 12;        // seconds between side swaps (the twist)
export const WRONG_PENALTY = 5;      // seconds lost per wrong click
export const HINTS_PER_LEVEL = 3;
export const CLICK_RADIUS = 34;      // scene px that counts as hitting a difference
export const COMBO_WINDOW = 6;       // find another within this many seconds to grow the combo
