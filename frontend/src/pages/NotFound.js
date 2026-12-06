import { Link } from "react-router-dom";
import { usePageMeta } from "../hooks/usePageMeta";

export default function NotFound() {
    usePageMeta("Page Not Found — Origin.farm");
    return (
        <section className="flex min-h-[80vh] items-center bg-forest" data-testid="not-found">
            <div className="wrap py-32 text-center">
                <p className="eyebrow">404</p>
                <h1 className="mt-6 font-serif text-5xl font-light text-cream sm:text-6xl">
                    Lost in the <span className="italic text-beige">fields?</span>
                </h1>
                <p className="mx-auto mt-5 max-w-md font-sans text-sm leading-relaxed text-cream/75">
                    The page you're looking for has wandered off the pasture.
                    Let's take you back to the farm.
                </p>
                <Link
                    to="/"
                    data-testid="not-found-home-link"
                    className="btn-gold mt-10"
                >
                    Back To Origin.farm
                </Link>
            </div>
        </section>
    );
}
