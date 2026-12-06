import { usePageMeta } from "../hooks/usePageMeta";
import { PageHero } from "../components/PageHero";
import { FadeUp } from "../components/Reveal";
import { SITE } from "../data/site";

const SECTIONS = [
    {
        heading: "1. Who we are",
        body: `${SITE.name} is a family-run farm in ${SITE.region}. This policy explains what personal information we collect through our website (origin.farm), why we collect it, and how we look after it.`,
    },
    {
        heading: "2. What we collect",
        body: "When you send an enquiry we collect the details you give us: your name, email address, phone number, the type of enquiry, the product you are interested in, and any quantity or message you choose to add. We do not ask for payment details, because no payments are taken on this website.",
    },
    {
        heading: "3. How we use it",
        body: "We use your details only to reply to your enquiry and to arrange supply or a farm visit if you ask for one. Your enquiry is stored securely and also emailed to the farm so that we can respond personally. We do not sell your information or use it for unrelated marketing.",
    },
    {
        heading: "4. Analytics",
        body: "If Google Analytics is enabled on this website, it may collect anonymous information about how visitors use the site, such as pages viewed and the device type. This helps us understand what is useful and improve the site.",
    },
    {
        heading: "5. Third-party services",
        body: "Our website embeds Google Maps to show the farm location, and links to WhatsApp and Instagram so you can contact us. When you use those services, their own privacy policies apply. Fonts are loaded from Google Fonts.",
    },
    {
        heading: "6. Keeping your information",
        body: "We keep enquiry details only as long as needed to respond to you and to keep a reasonable record of the conversation. You can ask us at any time to delete your details.",
    },
    {
        heading: "7. Your rights",
        body: "You may ask to see, correct or delete the personal information we hold about you. To do so, contact us using the details below and we will respond personally.",
    },
    {
        heading: "8. Contact",
        body: `For any question about this policy, contact us at ${SITE.email} or call ${SITE.phoneDisplay}.`,
    },
];

export default function Privacy() {
    usePageMeta(
        "Privacy Policy — Origin.farm",
        "How Origin.farm collects, uses and protects the information you share when you enquire through our website.",
    );
    return (
        <>
            <PageHero
                eyebrow="Legal"
                title={<>Privacy Policy</>}
                lead={`How ${SITE.name} looks after the information you share with us.`}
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
