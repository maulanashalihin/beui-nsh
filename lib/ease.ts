// Shared motion tokens, ported from be-ui's lib/ease.ts.
//
// The easing curves keep the same cubic-bezier values. be-ui springs them
// through framer-motion; NSH springs are { stiffness, damping, mass }
// numbers for Animated.spring / AnimatedValue.spring / createMotion's
// `spring` option, so the physics carry over directly. SPRING_MORPH was a
// duration+bounce spring on the web (0.5s, bounce 0.22); its NSH equivalent
// below is tuned to settle in about the same time with a similar overshoot.

import { Easing } from "nsh";

/** Strong ease-out for entrances and most transitions. */
export const EASE_OUT = [0.16, 1, 0.3, 1] as const;
/** Accelerating curve for things that fall. Not for UI entrances. */
export const EASE_IN = [0.55, 0, 1, 0.45] as const;
export const EASE_IN_OUT = [0.77, 0, 0.175, 1] as const;
/** The iOS sheet curve, for drawers and sheets. */
export const EASE_DRAWER = [0.32, 0.72, 0, 1] as const;

/** EASE_OUT as an NSH easing, for AnimatedValue.timing / transitions. */
export const EASE_OUT_EASING = Easing.bezier(...EASE_OUT);
/** EASE_IN_OUT as an NSH easing. */
export const EASE_IN_OUT_EASING = Easing.bezier(...EASE_IN_OUT);
/** EASE_DRAWER as an NSH easing. */
export const EASE_DRAWER_EASING = Easing.bezier(...EASE_DRAWER);

/** Press feedback on buttons and other tappable surfaces (about 120ms). */
export const SPRING_PRESS = { stiffness: 500, damping: 30, mass: 0.6 } as const;

/** Content swaps: labels and icons trading places inside a control. */
export const SPRING_SWAP = { stiffness: 460, damping: 30, mass: 0.55 } as const;

/** Overlay panel entrances: modals and sheets summoned by pointer. */
export const SPRING_PANEL = { stiffness: 420, damping: 40, mass: 0.5 } as const;

/** Shared-layout glides: pills and indicators moving between positions. */
export const SPRING_LAYOUT = { stiffness: 360, damping: 32, mass: 0.6 } as const;

/** Cursor-follow physics for decorative pointer tracking (magnetic, tilt, dock). */
export const SPRING_MOUSE = { stiffness: 200, damping: 15, mass: 0.3 } as const;

/** Dragged handles and fills: critically damped, so a value follows the
 * pointer without rebounding off an end. */
export const SPRING_GLIDE = { stiffness: 700, damping: 50, mass: 0.5 } as const;

/** Shared-surface morphs: a trigger growing into its panel and back on one
 * weighted spring. Web: 0.5s / bounce 0.22; here tuned to match. */
export const SPRING_MORPH = { stiffness: 320, damping: 32, mass: 1 } as const;

/** A bouncier panel spring for the bouncy variants (overshoots on purpose). */
export const SPRING_BOUNCY = { stiffness: 380, damping: 24, mass: 0.8 } as const;
