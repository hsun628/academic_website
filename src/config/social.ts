import type { SocialLink } from "../types";

export const SOCIALS: SocialLink[] = [
    {
        name: "Github",
        href: "https://github.com/hsun628",
        linkTitle: `Follow Edward Chen on Github`,
        isActive: true,
    },
    {
        name: "Mail",
        href: "mailto:R15323005@ntu.edu.tw",
        linkTitle: `Send an email to Edward`,
        isActive: true,
    },
];

export const SOCIAL_ICONS: Record<string, string> = {
    Github: "Github",
    Mail: "Mail",
    Linkedin: "LinkedIn",
    "Google Scholar": "GoogleScholar",
    ORCID: "ORCID",
    RSS: "RSS",
};