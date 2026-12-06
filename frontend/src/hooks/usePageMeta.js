import { useEffect } from "react";

export const usePageMeta = (title, description) => {
    useEffect(() => {
        document.title = title;
        if (description) {
            const meta = document.querySelector('meta[name="description"]');
            if (meta) meta.setAttribute("content", description);
        }
        window.scrollTo?.(0, 0);
    }, [title, description]);
};
