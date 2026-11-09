import Navigation from "./Navigation";
import LanguageSelector from "./LanguageSelector";

export default function DesktopHeader() {
    return (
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
                <Navigation />

                <a href="#booking" className="btn btn_book_1">
                    BOOK NOW
                </a>
            </div>

            <div className="site_header_lang">
                <LanguageSelector variant="desktop" />
            </div>
        </div>
    );
}