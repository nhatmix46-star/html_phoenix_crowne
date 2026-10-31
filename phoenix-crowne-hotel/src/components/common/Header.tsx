"use client";

import { useEffect } from "react";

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
                {/* Header dành cho máy tính */}
                <div className="site_header_desktop">
                    <div className="site_header_logo">
                        <a href="#">
                            <img
                                src="/icon2/logo.png"
                                alt="Phoenix Crowne Hotel"
                                className="logo_1"
                            />
                            <img
                                src="/icon2/logo2.png"
                                alt="Phoenix Crowne Hotel"
                                className="logo_2"
                            />
                        </a>
                    </div>

                    <div className="site_header_nav">
                        <nav className="nav_menu">
                            <ul>
                                <li><a href="#">HOME</a></li>
                                <li><a href="#about">ABOUT US</a></li>
                                <li><a href="#rooms">ROOMS &amp; SUITES</a></li>
                                <li className="menu_dropdown">
                                    <a href="#dining">DINING</a>
                                    <ul className="dropdown_submenu">
                                        <li><a href="#dining">GOLDEN PHOENIX RESTAURANT</a></li>
                                        <li><a href="#dining">POOL BAR</a></li>
                                        <li><a href="#dining">ROOF TOP LOUNGE BAR</a></li>
                                    </ul>
                                </li>
                                <li><a href="#facilities">MEETING &amp; EVENT</a></li>
                                <li><a href="#facilities">FACILITIES</a></li>
                                <li><a href="#offers">SPECIAL OFFERS</a></li>
                                <li><a href="#experiences">BLOGS</a></li>
                            </ul>
                        </nav>

                        <a href="#booking" className="btn btn_book_1">
                            BOOK NOW
                        </a>
                    </div>

                    <div className="site_header_lang">
                        <div className="language">
                            <input
                                type="checkbox"
                                id="lang_toggle"
                                className="lang_checkbox"
                            />
                            <label htmlFor="lang_toggle" className="lang_selected">
                                <img src="/icon2/united-states.png" alt="US Flag" />
                                <span>EN</span>
                            </label>
                            <ul className="lang_dropdown">
                                <li>
                                    <a href="#">
                                        <img src="/icon2/united-states.png" alt="US" /> EN
                                    </a>
                                </li>
                                <li>
                                    <a href="#">
                                        <img src="/icon2/vietnam.png" alt="VI" /> VI
                                    </a>
                                </li>
                                <li>
                                    <a href="#">
                                        <img src="/icon2/china.png" alt="CN" /> CN
                                    </a>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>

                {/* Header dành cho điện thoại và máy tính bảng */}
                <div className="site_header_mobile">
                    <div className="site_header_mobile_lang">
                        <div className="language">
                            <input
                                type="checkbox"
                                id="lang_toggle_mobile"
                                className="lang_checkbox"
                            />
                            <label
                                htmlFor="lang_toggle_mobile"
                                className="lang_selected"
                            >
                                <span>EN</span>
                            </label>
                            <ul className="lang_dropdown">
                                <li><a href="#">EN</a></li>
                                <li><a href="#">VI</a></li>
                                <li><a href="#">CN</a></li>
                            </ul>
                        </div>
                    </div>

                    <div className="site_header_mobile_logo">
                        <a href="#">
                            <img
                                src="/icon2/logo.png"
                                alt="Phoenix Crowne Hotel"
                                className="logo_1"
                            />
                            <img
                                src="/icon2/logo2.png"
                                alt="Phoenix Crowne Hotel"
                                className="logo_2"
                            />
                        </a>
                    </div>

                    <div className="site_header_mobile_actions">
                        <a
                            href="#booking"
                            className="btn btn_book_1 btn_book_mobile"
                        >
                            BOOK NOW
                        </a>
                        <button
                            type="button"
                            className="hamburger_btn"
                            aria-label="Toggle navigation"
                        >
                            <span className="bar"></span>
                            <span className="bar"></span>
                            <span className="bar"></span>
                        </button>
                    </div>
                </div>
            </div>
        </header>
    );
}