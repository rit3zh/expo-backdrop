import { useSyncExternalStore } from "react";

/** The browser never changes, so there is nothing to listen for. */
function subscribe() {
	return () => undefined;
}

/**
 * Whether the browser runs on WebKit: Safari, and every browser on iOS. `false` on the server and
 * while hydrating.
 */
function useIsWebKit(): boolean {
	return useSyncExternalStore(
		subscribe,
		() => navigator.vendor.startsWith("Apple"),
		() => false,
	);
}

export { useIsWebKit };
