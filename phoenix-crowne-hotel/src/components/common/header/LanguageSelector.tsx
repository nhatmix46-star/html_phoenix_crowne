type LanguageSelectorProps = {
    variant: "desktop" | "mobile";
};

export default function LanguageSelector({
    variant,
}: LanguageSelectorProps) {
    const isDesktop = variant === "desktop";
    const toggleId = isDesktop ? "lang_toggle" : "lang_toggle_mobile";

    return (
        <div className="language">
            <input
                type="checkbox"
                id={toggleId}
                className="lang_checkbox"
            />

            <label htmlFor={toggleId} className="lang_selected">
                {isDesktop && (
                    <img src="/icon2/united-states.png" alt="US Flag" />
                )}
                <span>EN</span>
            </label>

            <ul className="lang_dropdown">
                <li>
                    <a href="#">
                        {isDesktop && (
                            <img src="/icon2/united-states.png" alt="US" />
                        )}
                        EN
                    </a>
                </li>
                <li>
                    <a href="#">
                        {isDesktop && (
                            <img src="/icon2/vietnam.png" alt="VI" />
                        )}
                        VI
                    </a>
                </li>
                <li>
                    <a href="#">
                        {isDesktop && (
                            <img src="/icon2/china.png" alt="CN" />
                        )}
                        CN
                    </a>
                </li>
            </ul>
        </div>
    );
}