"use client";

import { useEffect } from "react";

import felt from "@/components/sounds/felt";
import pebble from "@/components/sounds/pebble";
import {
	playSound,
	preloadSound,
	setSoundMuted,
	type Recipe,
} from "@/components/sounds/react-bits-sound";
import { useSoundEnabled } from "@/hooks/use-sound-enabled";

/** Already the picked tab or option: clicking it changes nothing. */
const PICKED = '[aria-selected="true"], [aria-pressed="true"], [role="radio"][aria-checked="true"]';

/** Pebble for going somewhere or copying; felt for changing something on the page. */
function soundFor(target: Element): Recipe | null {
	const control = target.closest<HTMLElement>("a[href], button");
	if (!control || control.matches(PICKED)) return null;
	// The sound button plays its own, and only when it turns sound on.
	if (control.closest('[data-slot="sound-toggle"]')) return null;
	if (control instanceof HTMLAnchorElement) {
		const samePage = control.hash !== "" && control.pathname === window.location.pathname;
		return samePage ? felt : pebble;
	}
	return control.dataset.slot === "copy-button" ? pebble : felt;
}

function play(sound: Recipe) {
	// A browser that refuses audio just stays quiet.
	playSound(sound).catch(() => undefined);
}

/** Gives every link, button and slider on the site its sound, from one place. */
function ClickSounds() {
	const enabled = useSoundEnabled();

	useEffect(() => setSoundMuted(!enabled), [enabled]);

	useEffect(() => {
		preloadSound(pebble);
		preloadSound(felt);

		function onClick(event: MouseEvent) {
			const sound = event.target instanceof Element ? soundFor(event.target) : null;
			if (sound) play(sound);
		}

		// The native event: a keyboard step on a slider.
		function onChange(event: Event) {
			if (event.target instanceof HTMLInputElement && event.target.type === "range") play(felt);
		}

		// A drag on a glass slider fires no native event, so compare its value across the press.
		let pressed: { input: HTMLInputElement; value: string } | null = null;

		function onPointerDown(event: PointerEvent) {
			if (pressed || !(event.target instanceof Element)) return;
			const input = event.target
				.closest('[data-slot="slider"]')
				?.querySelector<HTMLInputElement>('input[type="range"]');
			if (input) pressed = { input, value: input.value };
		}

		function onPointerEnd() {
			if (pressed && pressed.input.value !== pressed.value) play(felt);
			pressed = null;
		}

		// Capturing, to see a tab or option before the click picks it.
		document.addEventListener("click", onClick, true);
		document.addEventListener("change", onChange, true);
		document.addEventListener("pointerdown", onPointerDown, true);
		document.addEventListener("pointerup", onPointerEnd, true);
		document.addEventListener("pointercancel", onPointerEnd, true);
		return () => {
			document.removeEventListener("click", onClick, true);
			document.removeEventListener("change", onChange, true);
			document.removeEventListener("pointerdown", onPointerDown, true);
			document.removeEventListener("pointerup", onPointerEnd, true);
			document.removeEventListener("pointercancel", onPointerEnd, true);
		};
	}, []);

	return null;
}

export { ClickSounds };
