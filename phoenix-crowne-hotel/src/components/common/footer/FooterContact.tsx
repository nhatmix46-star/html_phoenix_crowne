export default function FooterContact() {
    return (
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
    );
}