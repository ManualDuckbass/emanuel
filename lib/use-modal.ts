import { useEffect, useRef, type RefObject } from "react";

/**
 * Keyboard and screen reader behaviour of a modal dialog: moves focus into the
 * dialog, makes the rest of the page inert and closes on Escape.
 * Elements marked with data-modal-backdrop stay clickable.
 */
export function useModal(ref: RefObject<HTMLElement | null>, active: boolean, onEscape: () => void) {
    const escape = useRef(onEscape);
    useEffect(() => {
        escape.current = onEscape;
    });

    useEffect(() => {
        const dialog = ref.current;
        if (!active || !dialog) return;

        const hidden: Element[] = [];
        for (let node: Element = dialog; node !== document.body && node.parentElement; node = node.parentElement) {
            for (const sibling of node.parentElement.children) {
                if (sibling === node || sibling.hasAttribute("inert") || sibling.hasAttribute("data-modal-backdrop")) continue;
                sibling.setAttribute("inert", "");
                hidden.push(sibling);
            }
        }
        dialog.focus({ preventScroll: true });

        const onKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") escape.current();
        };
        document.addEventListener("keydown", onKeyDown);

        return () => {
            document.removeEventListener("keydown", onKeyDown);
            hidden.forEach((element) => element.removeAttribute("inert"));
        };
    }, [ref, active]);
}
