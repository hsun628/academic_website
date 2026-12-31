import type { NavLink } from "../types";

export const NAV_LINKS: NavLink[] = [
    { href: "/", label: "Home", isActive: true },
    { href: "/teaching", label: "Teaching", isActive: true },
    { href: "/publications", label: "Publications", isActive: true },
    { href: "/projects", label: "Projects", isActive: true },
    {
        href: "https://pinxunchen854.wordpress.com/?_gl=1*1m3gwxq*_gcl_au*MTkwMjg5OTc3Ni4xNzQ5OTgxMDU2LjIwMTk1NTA5MTAuMTc1MDA3ODQ5Ni4xNzUwMDc4NTM1",
        label: "Random econ – Randomly Talking Economics",
        isActive: true,
    },
    { href: "/cv", label: "CV", isActive: true },
];
