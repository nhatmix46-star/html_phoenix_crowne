
export default function Footer() {
  return (
    <footer className="site_footer">
      <div className="container">
        <div className="footer_main">
          <div className="footer_logo">
            <img
              src="/icon2/logo_gold.png"
              className="footer_logo_img"
              alt="Phoenix Crowne Vinh Hotel"
            />
          </div>

          <div className="footer_content">
            <div className="footer_info">
              <div className="footer_info_col">
                <h4 className="footer_title">
                  PHOENIX CROWNE VINH HOTEL
                </h4>

                <ul className="footer_contact">
                  <li>
                    <img
                      src="/icon2/location-pin-2.svg"
                      className="icon"
                      alt="Location"
                    />
                    <span className="footer_address">
                      78 Nguyen Thi Minh Khai, Thanh Vinh Ward,
                      Nghe An Province, Vietnam
                    </span>
                  </li>

                  <li>
                    <img
                      src="/icon2/phone-flip.svg"
                      className="icon"
                      alt="Phone"
                    />
                    <a
                      href="tel:+842388666686"
                      className="contact_link"
                    >
                      (+84) 238 866 6686
                    </a>
                  </li>

                  <li>
                    <img
                      src="/icon2/mail-svgrepo-com.svg"
                      className="icon"
                      alt="Email"
                    />
                    <a
                      href="mailto:info@phoenixcrownehotel.com"
                      className="contact_link"
                    >
                      info@phoenixcrownehotel.com
                    </a>
                  </li>
                </ul>
              </div>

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
            </div>

            <hr className="footer_divider" />

            <div className="footer_links_grid">
              <div className="footer_links_col">
                <a href="#">PRIVACY POLICY</a>
                <a href="#">DESTINATION</a>
                <a href="#">CAREERS</a>
                <a href="#">FEEDBACK</a>
              </div>

              <div className="footer_links_col">
                <a href="#">PHOTO GALLERY</a>
                <a href="#">TERMS &amp; CONDITIONS</a>
                <a href="#">CONTACT</a>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="footer_copyright">
        <p>
          © Copyright 2025. All rights reserved. Phoenix Crowne Vinh Hotel
        </p>
      </div>
    </footer>
  );
}
