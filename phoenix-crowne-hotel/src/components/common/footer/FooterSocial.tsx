export default function FooterSocial() {
    return (
        <div className="footer_info_col">
            <h4 className="footer_title">FOLLOW US</h4>

            <div className="social_icon">
                <a href="#" aria-label="Facebook">
                    <img src="/icon2/facebook.png" alt="Facebook" />
                </a>

                <a href="#" aria-label="Instagram">
                    <img src="/icon2/instagram.png" alt="Instagram" />
                </a>

                <a href="#" aria-label="TikTok">
                    <img src="/icon2/tiktok.png" alt="TikTok" />
                </a>
            </div>

            <div className="footer_badge">
                <img
                    src="/icon2/confirm_ecomerce.png"
                    alt="Bộ Công Thương"
                />
            </div>
        </div>
    );
}