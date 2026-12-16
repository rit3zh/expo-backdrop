import { useSyncExternalStore } from "react";

/** The device never changes, so there is nothing to listen for. */
function subscribe() {
	return () => undefined;
}

/** Whether the visitor is on an Android device. `false` on the server and while hydrating. */
function useIsAndroid(): boolean {
	return useSyncExternalStore(
		subscribe,
		() => /android/i.test(navigator.userAgent),
		() => false,
	);
}

export { useIsAndroid };
