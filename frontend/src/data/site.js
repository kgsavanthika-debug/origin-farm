export const SITE = {
    name: "Origin.farm",
    tagline: "Where Love Grows",
    founder: "Anandh",
    founderRole: "Founder",
    phoneDisplay: "+91 78455 25500",
    phoneHref: "tel:+917845525500",
    whatsappNumber: "+91 78455 25500",
    whatsappBase: "https://wa.me/917845525500",
    instagramHandle: "@origin.farm.tv",
    instagramUrl: "https://instagram.com/origin.farm.tv",
    mapsPin: "https://maps.app.goo.gl/AwHhZc5RaUiAwLrF7",
    mapsEmbed:
        "https://maps.google.com/maps?q=11.1852748,77.268972&z=15&output=embed",
    region: "Tamil Nadu, India",
    email: "hello.originfarm@gmail.com",
};

export const whatsappLink = (productName) =>
    `${SITE.whatsappBase}?text=${encodeURIComponent(
        `Hello Origin.farm,\n\nI am interested in your ${productName}.\n\nPlease share the current availability and further details.\n\nThank you.`,
    )}`;

export const WHATSAPP_ICON_PATH =
    "M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z";

const unsplash = (id, w = 1600) =>
    `https://images.unsplash.com/${id}?q=85&w=${w}&auto=format&fit=crop`;
const pexels = (id, w = 1600) =>
    `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`;

export const IMG = {
    hero: unsplash("photo-1767306053549-174e22eceea0", 2400),
    pastureGate: unsplash("photo-1789146690096-d5839503f44d", 1400),
    mistyField: unsplash("photo-1762514545685-96cd8ef563c2", 1400),
    mistyValley: unsplash("photo-1766448344702-f3aae17ecb9a", 1400),
    sheepHerd: unsplash("photo-1554755209-85e44182e019", 1400),
    lambClose: unsplash("photo-1535979863199-3c77338429a0", 1200),
    farmSunrise: pexels(39681250, 1400),
    goatsIndoor: "/images/goat pic-1.jpeg",
    henPasture: pexels(36660076, 1200),
    chickenFlock: pexels(40494586, 1200),
};
