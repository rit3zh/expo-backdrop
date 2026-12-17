"use client";

import { MorphIcon } from "morphicons/react";

import { IconButton } from "@/components/ui/icon-button";
import { soundGlyphs } from "@/config/glyphs";
import { useSoundEnabled } from "@/hooks/use-sound-enabled";
import { setSoundEnabled } from "@/lib/sound-preference";

/** Turns the site's click sounds on and off. The choice is remembered. */
function SoundToggle() {
	const enabled = useSoundEnabled();

	return (
		<IconButton
			data-slot="sound-toggle"
			label={enabled ? "Turn sounds off" : "Turn sounds on"}
			onClick={() => setSoundEnabled(!enabled)}
		>
			<MorphIcon
				icon={enabled ? soundGlyphs.on : soundGlyphs.off}
				size={16}
				strokeWidth={1.75}
				spring="smooth"
				reducedMotion="user"
			/>
		</IconButton>
	);
}

export { SoundToggle };
