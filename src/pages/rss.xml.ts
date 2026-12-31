import rss from "@astrojs/rss";
import type { APIRoute } from "astro";

export const GET: APIRoute = (context) => {
    const baseUrl = import.meta.env.BASE_URL.endsWith("/")
        ? import.meta.env.BASE_URL
        : `${import.meta.env.BASE_URL}/`;

    return rss({
        title: "Edward Chen",
        description: "Teaching materials and academic updates from Edward Chen.",
        site: new URL(baseUrl, context.site).href,
        items: [
            {
                title: "Statistics with Recitation (26F)",
                description: "TA website and course materials for Statistics with Recitation.",
                link: new URL(
                    `${baseUrl}teaching/statistics-with-recitation-26f/`,
                    context.site,
                ).href,
            },
            {
                title: "Introduction to Econometrics",
                description: "Course information and teaching materials for Introduction to Econometrics.",
                link: new URL(
                    `${baseUrl}teaching/introduction-to-econometrics/`,
                    context.site,
                ).href,
            },
        ],
    });
};
