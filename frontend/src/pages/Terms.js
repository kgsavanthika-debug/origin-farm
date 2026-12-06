import { usePageMeta } from "../hooks/usePageMeta";
import { PageHero } from "../components/PageHero";
import { FadeUp } from "../components/Reveal";
import { SITE } from "../data/site";

const SECTIONS = [
    {
        heading: "1. About these terms",
        body: "These terms govern the use of the Origin.farm website (origin.farm) and all product enquiries made through it. By using this website or sending an enquiry, you agree to these terms.",
    },
    {
        heading: "2. Nature of this website",
        body: "This website is a brand and product-enquiry platform. It is not an online shop: no prices, quotes or payments are displayed or taken here. All product availability is confirmed directly by the farm in response to each enquiry.",
    },
    {
        heading: "3. Enquiries and availability",
        body: "Sending an enquiry does not create an order or reserve any product. Availability of live goats, mutton, chicken and eggs is confirmed personally by the farm at the time of your enquiry, and any arrangement, quantity, delivery and payment terms are agreed directly between you and the farm.",
    },
    {
        heading: "4. Product information",
        body: "We describe our products honestly and photograph our own farm wherever possible. Products are natural and farm-raised, and as such individual animals, cuts and eggs may vary from images shown.",
    },
    {
        heading: "5. Farm visits",
        body: "Farm visits are welcome and may be arranged by phone, WhatsApp or the enquiry form. For the wellbeing of our animals and the safety of visitors, we ask that visits are confirmed in advance and that visitors follow the guidance of the farm team while on the land.",
    },
    {
        heading: "6. Liability",
        body: "We take care that information on this website is accurate at the time of publishing, but the site is provided as-is. To the extent permitted by law, Origin.farm is not liable for indirect losses arising from use of this website. Nothing in these terms limits your statutory rights.",
    },
    {
        heading: "7. Intellectual property",
        body: "The Origin.farm name, logo, tagline 'Where Love Grows', photographs and website content are the property of Origin.farm and may not be reproduced without permission.",
    },
    {
        heading: "8. Governing law",
        body: "These terms are governed by the laws of India. Any disputes arising in connection with the website or enquiries will be resolved under the jurisdiction of the courts of Tamil Nadu, India.",
    },
    {
        heading: "9. Contact",
        body: "For any question about these terms, contact us at hello.originfarm@gmail.com or call +91 78455 25500.",
    },
];

export default function Terms() {
    usePageMeta(
        "Terms & Conditions — Origin.farm",
        "Terms of use and enquiry for the Origin.farm website — a brand and product-enquiry platform, with availability confirmed directly by the farm.",
    );
    return (
        <>
            <PageHero
                eyebrow="Legal"
                title={<>Terms &amp; Conditions</>}
                lead={`The terms that govern the use of ${SITE.name} and every enquiry made through it.`}
            />
            <section className="py-20 lg:py-28">
                <div className="wrap max-w-3xl space-y-12">
                    {SECTIONS.map((s, i) => (
                        <FadeUp key={s.heading} delay={0.04 * i}>
                            <div>
                                <h2 className="font-serif text-2xl text-forest sm:text-3xl">
                                    {s.heading}
                                </h2>
                                <p className="mt-4 font-sans text-base leading-relaxed text-deep/80">
                                    {s.body}
                                </p>
                            </div>
                        </FadeUp>
                    ))}
                    <FadeUp>
                        <p className="font-serif text-xl italic text-forest">
                            {SITE.founder} — {SITE.founderRole}, {SITE.name}
                        </p>
                    </FadeUp>
                </div>
            </section>
        </>
    );
}
