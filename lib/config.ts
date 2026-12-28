/**
 * Site Configuration
 * Central configuration file for all site constants
 */

export const SITE_CONFIG = {
    name: "Manual Duckbass",
    title: "DJ in Detmold | Manual Duckbass",
    description: "Manual Duckbass, DJ aus Detmold für Clubs, Events und private Feiern. Tech House, Techno und Dubstep. Jetzt reinhören und direkt anfragen.",
    url: "https://manuelduckbass.com",
    locale: "de_DE",
    keywords: [
        "Manual Duckbass",
        "DJ",
        "Tech House",
        "Producer",
        "Electronic Music",
        "Tech House",
        "DJ Detmold",
        "DJ Germany",
        "Tech House Producer"
    ],
} as const;

export const CONTACT_INFO = {
    email: "ManualDuckbass@hotmail.com",
} as const;

/**
 * Web3Forms delivers booking requests to the inbox the key was created for.
 * The access key is public by design: https://docs.web3forms.com/getting-started/faq
 */
export const BOOKING_FORM: { endpoint: string; accessKey: string } = {
    endpoint: "https://api.web3forms.com/submit",
    accessKey: "ec0b5b58-02e8-4404-a11b-f3bec2e6f9af",
};

export const SOCIAL_LINKS = {
    instagram: "https://www.instagram.com/emanuelduckbass?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==",
    soundcloud: "https://soundcloud.com/manualduckbass-267698168/tracks",
} as const;

export const SPOTIFY_PLAYLIST = {
    /** The part after /playlist/ in the Spotify link */
    id: "5dkDe9vcGvm75LQUt8KQXm",
} as const;

export const RELEASES = {
    latest: {
        title: "Tech House Set #2",
        label: "Jetzt Verfügbar",
        image: "/tech-house-set-2-cover.svg",
        soundcloudUrl: "https://soundcloud.com/manualduckbass-267698168/tech-house-set-2",
    },
    upcoming: [
        {
            title: "Tech House Set 1",
            label: "Veröffentlicht",
            image: "/tech-house-set-1-cover.svg",
            soundcloudUrl: "https://soundcloud.com/manualduckbass-267698168/manual-duckbass-tech-house-set-1",
            published: true
        },
        {
            title: "Coming Soon",
            label: "Demnächst",
            date: "16. Januar 2027",
            image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1000",
            soundcloudUrl: "",
            published: false
        }
    ]
} as const;

export const MENU_ITEMS = [
    { label: "Home", href: "/" },
    { label: "Music", href: "#music" },
    { label: "About", href: "#about" },
    { label: "Contact", href: "#contact" },
] as const;
