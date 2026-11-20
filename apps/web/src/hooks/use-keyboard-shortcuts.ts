import { useEffect, useRef } from "react";

interface useKeyboardShortcutsProps {
	togglePlay: () => void;
	seekForwardOrBackward: (isFoward?: boolean, isArrowKey?: boolean) => void;
	toggleMute: () => void;
	toggleFullScreen: () => Promise<void>;
}
export default function useKeyboardShortcuts({
	togglePlay,
	seekForwardOrBackward,
	toggleMute,
	toggleFullScreen,
}: useKeyboardShortcutsProps) {
	useEffect(() => {
		const handleKeyDown = (event: KeyboardEvent) => {
			switch (event.key.toLowerCase()) {
				case " ":
				case "k": {
					event.preventDefault();
					togglePlay();
					break;
				}
				case "l": {
					event.preventDefault();
					seekForwardOrBackward(true);
					break;
				}
				case "j": {
					event.preventDefault();
					seekForwardOrBackward();
					break;
				}
				case "arrowright": {
					event.preventDefault();
					seekForwardOrBackward(true, true);
					break;
				}
				case "arrowleft": {
					event.preventDefault();
					seekForwardOrBackward(false, true);
					break;
				}
				case "m": {
					event.preventDefault();
					toggleMute();
					break;
				}
				case "f": {
					event.preventDefault();
					toggleFullScreen();
					break;
				}
			}
		};
		window.addEventListener("keydown", handleKeyDown);

		return () => {
			window.removeEventListener("keydown", handleKeyDown);
		};
	}, [togglePlay, seekForwardOrBackward, toggleMute, toggleFullScreen]);
}
