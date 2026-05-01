import { useEffect, useRef } from "react";

export const useObserver = (ref, callback, canLoad, isLoading) => {

    const observer = useRef(null);
    useEffect(() => {
        if (isLoading) {
            return;
        }
        if (observer.current) {
            observer.current.disconnect();
        }
        const cb = function (entries, observer) {
            if (entries[0].isIntersecting && canLoad) {
                callback();
            }
        };
        const options = {
            root: null,
            rootMargin: '0px',
            threshold: 1.0
        };
        observer.current = new IntersectionObserver(cb, options);
        observer.current.observe(ref.current);
    }, [isLoading]);
}