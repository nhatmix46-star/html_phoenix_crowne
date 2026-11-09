import FooterLogo from "./footer/FooterLogo";
import FooterContact from "./footer/FooterContact";
import FooterSocial from "./footer/FooterSocial";
import FooterLinks from "./footer/FooterLinks";
import FooterCopyright from "./footer/FooterCopyright";

export default function Footer() {
    return (
        <footer className="site_footer">
            <div className="container">
                <div className="footer_main">
                    <FooterLogo />

                    <div className="footer_content">
                        <div className="footer_info">
                            <FooterContact />
                            <FooterSocial />
                        </div>

                        <hr className="footer_divider" />

                        <FooterLinks />
                    </div>
                </div>
            </div>

            <FooterCopyright />
        </footer>
    );
}