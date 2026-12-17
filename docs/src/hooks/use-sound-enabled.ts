import { useSyncExternalStore } from "react";

import { soundEnabled, subscribeToSound } from "@/lib/sound-preference";

/** Whether clicks make a sound. `true` on the server and while hydrating. */
function useSoundEnabled(): boolean {
	return useSyncExternalStore(subscribeToSound, soundEnabled, () => true);
}

export { useSoundEnabled };
