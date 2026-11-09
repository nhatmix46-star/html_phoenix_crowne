"use client";

import { useEffect } from "react";
import DesktopHeader from "./header/DesktopHeader";
import MobileHeader from "./header/MobileHeader";

export default function Header() {
    useEffect(() => {
        const handleScroll = () => {
            const header = document.querySelector(".site_header");

            if (!header) return;

            header.classList.toggle("scrolled", window.scrollY > 100);
        };

        window.addEventListener("scroll", handleScroll, { passive: true });

        handleScroll();

        return () => {
            window.removeEventListener("scroll", handleScroll);
        };
    }, []);

    return (
        <header className="site_header">
            <div className="site_header_inner">
                <DesktopHeader />

                <MobileHeader />
            </div>
        </header>
    );
}