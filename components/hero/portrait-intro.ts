/**
 * Shared constants for the hero's particle portrait.
 *
 * A tiny inline script runs in `<head>` before first paint and adds
 * {@link PORTRAIT_INTRO_CLASS} to `<html>` when the visitor's device is able
 * to run the full-bleed 3D particle sculpture (desktop, motion allowed, 2D
 * canvas available). CSS hides the static blue portrait while that class is
 * present, so the generated portrait never flashes before the particles
 * assemble. If the engine ever falls back, `ParticleHero` removes the class
 * and the static portrait fades in.
 */
export const PORTRAIT_INTRO_CLASS = "intro-particles";

/** Conditions must mirror the capability checks inside `ParticleHero`. */
export const PORTRAIT_INTRO_SCRIPT = `(function(){try{var d=document.documentElement;if(!window.matchMedia||window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;if(!window.matchMedia("(min-width: 1024px)").matches)return;var c=document.createElement("canvas");if(!c.getContext||!c.getContext("2d"))return;d.classList.add("${PORTRAIT_INTRO_CLASS}");}catch(e){}})();`;
