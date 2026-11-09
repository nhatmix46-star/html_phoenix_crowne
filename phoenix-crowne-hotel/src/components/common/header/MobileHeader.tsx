import LanguageSelector from "./LanguageSelector";

export default function MobileHeader() {
    return (
        <div className="site_header_mobile">
            <div className="site_header_mobile_lang">
                <LanguageSelector variant="mobile" />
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
    );
}