import felt from "@/components/sounds/felt";
import { playSound, setSoundMuted } from "@/components/sounds/react-bits-sound";

const KEY = "sound";
const listeners = new Set<() => void>();

/** What the visitor last picked. Holds for the visit where storage is blocked. */
let picked: boolean | undefined;

function soundEnabled(): boolean {
	if (picked !== undefined) return picked;
	try {
		return localStorage.getItem(KEY) !== "off";
	} catch {
		return true;
	}
}

function setSoundEnabled(enabled: boolean) {
	picked = enabled;
	try {
		localStorage.setItem(KEY, enabled ? "on" : "off");
	} catch {
		// Storage is blocked: the choice lasts until the page is closed.
	}
	setSoundMuted(!enabled);
	listeners.forEach((listener) => listener());
	// Turning sound on is heard; turning it off is silent.
	if (enabled) playSound(felt).catch(() => undefined);
}

/** Runs `listener` when the choice changes, here or in another tab. */
function subscribeToSound(listener: () => void) {
	function onStorage(event: StorageEvent) {
		if (event.key !== KEY && event.key !== null) return;
		picked = undefined;
		listener();
	}

	listeners.add(listener);
	window.addEventListener("storage", onStorage);
	return () => {
		listeners.delete(listener);
		window.removeEventListener("storage", onStorage);
	};
}

export { setSoundEnabled, soundEnabled, subscribeToSound };
