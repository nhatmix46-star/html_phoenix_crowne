
export default function Hero() {
  return (
    <section className="hero_section">
      <div className="hero_content">
        <p className="hero_title">REFINED FIVE-STAR HOSPITALITY</p>
        <p className="hero_title">CROWNED IN THE HEART OF VINH</p>
        <p className="hero_subtitle">
          Where refined design meets impeccable service, delivered with warmth
        </p>
      </div>

      {/* Thanh đặt phòng trên máy tính */}
      <div className="booking_bar" id="booking">
        <div className="booking_field">
          <label htmlFor="arrival_date">ARRIVAL DATE</label>
          <input type="date" id="arrival_date" defaultValue="2026-09-05" />
        </div>

        <div className="booking_field">
          <label htmlFor="departure_date">DEPARTURE DATE</label>
          <input type="date" id="departure_date" defaultValue="2026-09-06" />
        </div>

        <div className="booking_field">
          <label htmlFor="adults">ADULTS</label>
          <select id="adults" defaultValue="2">
            {Array.from({ length: 10 }, (_, i) => (
              <option key={i + 1} value={i + 1}>
                {i + 1}
              </option>
            ))}
          </select>
        </div>

        <div className="booking_field">
          <label htmlFor="children">CHILDREN</label>
          <select id="children" defaultValue="2">
            {Array.from({ length: 11 }, (_, i) => (
              <option key={i} value={i}>
                {i}
              </option>
            ))}
          </select>
        </div>

        <a href="#" className="btn btn_book_2">
          BOOK NOW
        </a>
      </div>

      {/* Nút đặt phòng cố định trên màn hình nhỏ */}
      <div className="sticky_book_bar">
        <a href="#booking" className="btn btn_sticky_book">
          BOOK NOW
        </a>
      </div>
    </section>
  );
}
