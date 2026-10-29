"use client";
import { useEffect , useRef, useState } from "react";

export default function Home() {
  const galleryViewportRef = useRef<HTMLDivElement>(null);
  const [isGalleryOpen, setIsGalleryOpen] = useState(false);
  const [activeGalleryIndex, setActiveGalleryIndex] = useState(0);
  const [activeRoomIndex, setActiveRoomIndex] = useState(0);
  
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

  const galleryImages = [
    "https://api.phoenixcrownehotel.vn/data/file/vsefaex3.png",
    "https://api.phoenixcrownehotel.vn/data/file/1epho5j0.png",
    "https://api.phoenixcrownehotel.vn/data/file/kknuauni.png",
    "https://api.phoenixcrownehotel.vn/data/file/xtbpoczr.png",
    "https://api.phoenixcrownehotel.vn/data/file/rz1xvfkr.png",
    "https://api.phoenixcrownehotel.vn/data/file/vsefaex3.png",
  ];
  const scrollGallery = (direction: "left" | "right") => {
    const viewport = galleryViewportRef.current;

    if (!viewport) return;

    const track = viewport.querySelector(".gallery_track");
    const firstItem = track?.querySelector(".gallery_item");

    if (!firstItem) return;

    const itemWidth = firstItem.getBoundingClientRect().width;
    const trackStyle = window.getComputedStyle(track!);
    const gap = parseFloat(trackStyle.columnGap) || 0;

    viewport.scrollBy({
      left: direction === "right"
        ? itemWidth + gap
        : -(itemWidth + gap),
      behavior: "smooth",
    });
  };
  return (
    <>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        style={{ display: "none" }}
        aria-hidden="true"
      >
        <symbol
          id="i-chevron"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M9 18l6-6-6-6" />
        </symbol>
      </svg>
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

      {/* Banner chính */}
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
                <option key={i + 1} value={i + 1}>{i + 1}</option>
              ))}
            </select>
          </div>

          <div className="booking_field">
            <label htmlFor="children">CHILDREN</label>
            <select id="children" defaultValue="2">
              {Array.from({ length: 11 }, (_, i) => (
                <option key={i} value={i}>{i}</option>
              ))}
            </select>
          </div>

          <a href="#" className="btn btn_book_2">BOOK NOW</a>
        </div>

        {/* Nút đặt phòng cố định trên màn hình nhỏ */}
        <div className="sticky_book_bar">
          <a href="#booking" className="btn btn_sticky_book">
            BOOK NOW
          </a>
        </div>
      </section>
      {/* Phần giới thiệu khách sạn */}
      <section className="about_section" id="about">
        <div className="about_inner">
          <div className="about_spacing">
            <div className="about_grid">
              <div className="about_content">
                <p className="about_title">
                  PHOENIX CROWNE VINH HOTEL
                </p>

                <p className="about_subtitle">
                  Genuine luxury is defined by serenity
                </p>

                <p>
                  In the vibrant heart of Vinh City — the economic, cultural,
                  and commercial hub of the North Central region — Phoenix
                  Crowne Vinh Hotel rises as a new symbol of elegance,
                  refinement, and international five-star distinction.
                </p>

                <p>
                  Ideally located at 78 Nguyen Thi Minh Khai, one of the
                  city’s most prestigious central boulevards, the hotel is
                  envisioned as a dynamic meeting point for business leaders,
                  discerning travelers, and the local community. Here, every
                  stay goes beyond accommodation, transforming into a
                  thoughtfully curated, deeply personalized, and truly
                  memorable experience.
                </p>
              </div>

              <div className="media about_media">
                <img
                  src="/images2/about.jpg"
                  alt="Luxurious lobby"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Thư viện ảnh khách sạn */}
      <section className="gallery_section" id="gallery">
        <div className="gallery_inner">
          <div className="gallery_slider">
            <div className="gallery_viewport" ref={galleryViewportRef}>
              <div className="gallery_track">
                <div className="gallery_item">
                  <div className="media gallery_item_image">
                    <img
                      src="https://api.phoenixcrownehotel.vn/data/file/vsefaex3.png"
                      alt="Gallery Image 1"
                      loading="lazy"
                    />
                  </div>
                </div>

                <div className="gallery_item">
                  <div className="media gallery_item_image">
                    <img
                      src="https://api.phoenixcrownehotel.vn/data/file/1epho5j0.png"
                      alt="Gallery Image 2"
                      loading="lazy"
                    />
                  </div>
                </div>

                <div className="gallery_item">
                  <div className="media gallery_item_image">
                    <img
                      src="https://api.phoenixcrownehotel.vn/data/file/kknuauni.png"
                      alt="Gallery Image 3"
                      loading="lazy"
                    />
                  </div>
                </div>

                <div className="gallery_item">
                  <div className="media gallery_item_image">
                    <img
                      src="https://api.phoenixcrownehotel.vn/data/file/xtbpoczr.png"
                      alt="Gallery Image 4"
                      loading="lazy"
                    />
                  </div>
                </div>

                <div className="gallery_item">
                  <div className="media gallery_item_image">
                    <img
                      src="https://api.phoenixcrownehotel.vn/data/file/rz1xvfkr.png"
                      alt="Gallery Image 5"
                      loading="lazy"
                    />
                  </div>
                </div>

                <div className="gallery_item">
                  <div className="media gallery_item_image">
                    <img
                      src="https://api.phoenixcrownehotel.vn/data/file/vsefaex3.png"
                      alt="Gallery Image 6"
                      loading="lazy"
                    />
                  </div>
                </div>
              </div>
            </div>

            <button
              type="button"
              className="gallery_nav gallery_nav--prev"
              aria-label="Previous images" onClick={() => scrollGallery("left")}
            >
              <svg aria-hidden="true">
                <use href="#i-chevron" />
              </svg>
            </button>

            <button
              type="button"
              className="gallery_nav gallery_nav--next"
              aria-label="Next images" onClick={() => scrollGallery("right")}
            >
              <svg aria-hidden="true">
                <use href="#i-chevron" />
              </svg>
            </button>
          </div>

          <button
            type="button"
            className="link_arrow link_arrow--lg"
            onClick={() => setIsGalleryOpen(true)}
          >
            <span>View All Photos</span>
            <svg className="icon" aria-hidden="true">
              <use href="#i-arrow" />
            </svg>
          </button>
        </div>

        {isGalleryOpen && (
          <div
            className="gallery_lightbox"
            role="dialog"
            aria-modal="true"
            aria-label="Hotel photo gallery"
          >
            <div className="lightbox_stage">
              <button
                type="button"
                className="lightbox_close"
                aria-label="Close gallery"
                onClick={() => setIsGalleryOpen(false)}
              >
                ×
              </button>

              <button
                type="button"
                className="lightbox_arrow lightbox_prev"
                aria-label="Previous photo"
                onClick={() =>
                  setActiveGalleryIndex((current) =>
                    (current - 1 + galleryImages.length) %
                    galleryImages.length
                  )
                }
              >
                ‹
              </button>

              <img
                className="lightbox_image"
                src={galleryImages[activeGalleryIndex]}
                alt={`Hotel photo ${activeGalleryIndex + 1}`}
              />

              <button
                type="button"
                className="lightbox_arrow lightbox_next"
                aria-label="Next photo"
                onClick={() =>
                  setActiveGalleryIndex((current) =>
                    (current + 1) % galleryImages.length
                  )
                }
              >
                ›
              </button>

              <div className="lightbox_counter">
                <span>
                  Photo {activeGalleryIndex + 1}/{galleryImages.length}
                </span>

                <div className="lightbox_counter_buttons">
                  <button
                    type="button"
                    aria-label="Previous photo"
                    onClick={() =>
                      setActiveGalleryIndex((current) =>
                        (current - 1 + galleryImages.length) %
                        galleryImages.length
                      )
                    }
                  >
                    ‹
                  </button>

                  <button
                    type="button"
                    aria-label="Next photo"
                    onClick={() =>
                      setActiveGalleryIndex((current) =>
                        (current + 1) % galleryImages.length
                      )
                    }
                  >
                    ›
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </section>

      <section className="section rooms_suites_section">
        <div className="container room_container">
          <div className="section_header">
            <h2>OUR ROOMS &amp; SUITE</h2>
            <p className="section_subtitle">ELEVATE YOUR STAY</p>
            <div className="divider_line"></div>
          </div>

          <div className="room_list">
            <div className="room_item" id="room1">
              <img src="/images2/r1.jpeg" alt="Deluxe Room" />
              <a href="#room7" className="room_arrow room_arrow--prev" aria-label="Previous room" onClick={() => setActiveRoomIndex(6)}>←</a>
              <a href="#room2" className="room_arrow room_arrow--next" aria-label="Next room" onClick={() => setActiveRoomIndex(1)}>→</a>
              <h3>DELUXE ROOM</h3>
              <a href="#" className="room_link">VIEW DETAILS →</a>
            </div>

            <div className="room_item" id="room2">
              <img src="/images2/r2.jpeg" alt="Executive Room" />
              <a href="#room1" className="room_arrow room_arrow--prev" aria-label="Previous room" onClick={() => setActiveRoomIndex(0)}>←</a>
              <a href="#room3" className="room_arrow room_arrow--next" aria-label="Next room" onClick={() => setActiveRoomIndex(2)}>→</a>
              <h3>EXECUTIVE ROOM</h3>
              <a href="#" className="room_link">VIEW DETAILS →</a>
            </div>

            <div className="room_item" id="room3">
              <img src="/images2/r3.jpeg" alt="Terrace Premium" />
              <a href="#room2" className="room_arrow room_arrow--prev" aria-label="Previous room" onClick={() => setActiveRoomIndex(1)}>←</a>
              <a href="#room4" className="room_arrow room_arrow--next" aria-label="Next room" onClick={() => setActiveRoomIndex(3)}>→</a>
              <h3>TERRACE PREMIUM</h3>
              <a href="#" className="room_link">VIEW DETAILS →</a>
            </div>

            <div className="room_item" id="room4">
              <img src="/images2/r4.jpeg" alt="Crowne Suite" />
              <a href="#room3" className="room_arrow room_arrow--prev" aria-label="Previous room" onClick={() => setActiveRoomIndex(2)}>←</a>
              <a href="#room5" className="room_arrow room_arrow--next" aria-label="Next room" onClick={() => setActiveRoomIndex(4)}>→</a>
              <h3>CROWNE SUITE</h3>
              <a href="#" className="room_link">VIEW DETAILS →</a>
            </div>

            <div className="room_item" id="room5">
              <img src="/images2/r5.jpeg" alt="Phoenix Residence Suite" />
              <a href="#room4" className="room_arrow room_arrow--prev" aria-label="Previous room" onClick={() => setActiveRoomIndex(3)}>←</a>
              <a href="#room6" className="room_arrow room_arrow--next" aria-label="Next room" onClick={() => setActiveRoomIndex(5)}>→</a>
              <h3>PHOENIX RESIDENCE SUITE</h3>
              <a href="#" className="room_link">VIEW DETAILS →</a>
            </div>

            <div className="room_item" id="room6">
              <img src="/images2/r6.jpeg" alt="Royal Suite" />
              <a href="#room5" className="room_arrow room_arrow--prev" aria-label="Previous room" onClick={() => setActiveRoomIndex(4)}>←</a>
              <a href="#room7" className="room_arrow room_arrow--next" aria-label="Next room" onClick={() => setActiveRoomIndex(6)}>→</a>
              <h3>ROYAL SUITE</h3>
              <a href="#" className="room_link">VIEW DETAILS →</a>
            </div>

            <div className="room_item" id="room7">
              <img src="/images2/r7.jpeg" alt="Royal Family Suite" />
              <a href="#room6" className="room_arrow room_arrow--prev" aria-label="Previous room" onClick={() => setActiveRoomIndex(5)}>←</a>
              <a href="#room1" className="room_arrow room_arrow--next" aria-label="Next room" onClick={() => setActiveRoomIndex(0)}>→</a>
              <h3>ROYAL FAMILY SUITE</h3>
              <a href="#" className="room_link">VIEW DETAILS →</a>
            </div>
          </div>

          <div className="room_counter">
            <span id="current_room">{activeRoomIndex + 1}</span> / 7
          </div>
        </div>
      </section>

      {/* DINING */}
      <section className="section dining_signature_section">
        <div className="container">
          <div className="section_header">
            <h2>DINING SIGNATURE</h2>
            <p className="section_subtitle">CRAFTED CULINARY EXPERIENCES</p>
            <div className="divider_line"></div>
          </div>

          <div className="dining_list">
            <div className="dining_item">
              <div className="media">
                <img src="/images2/d1.png" alt="Golden Phoenix Restaurant" />
              </div>
              <div className="dining_item_content">
                <h3>GOLDEN PHOENIX RESTAURANT</h3>
                <h4>Signature All-Day Dining</h4>
                <p className="clamp">
                  Perched on the 4th floor with panoramic views over the vibrant city of Vinh, Golden Phoenix Restaurant is the signature all-day dining destination of Phoenix Crowne Vinh Hotel, where refined flavors meet elevated perspectives.
                </p>
                <a href="#" className="link_arrow">
                  Read More <svg className="icon" aria-hidden="true"><use href="#i-chevron" /></svg>
                </a>
              </div>
            </div>

            <div className="dining_item">
              <div className="media">
                <img src="/images2/d2.png" alt="Pool Bar" />
              </div>
              <div className="dining_item_content">
                <h3>POOL BAR</h3>
                <h4>A Refined Escape by the Water</h4>
                <p className="clamp">
                  Located on the 5th floor of Phoenix Crowne Vinh Hotel, Pool Bar offers a serene retreat where the rhythm of the city gently fades into moments of relaxation by the crystal-clear water.
                </p>
                <a href="#" className="link_arrow">
                  Read More <svg className="icon" aria-hidden="true"><use href="#i-chevron" /></svg>
                </a>
              </div>
            </div>

            <div className="dining_item">
              <div className="media">
                <img src="/images2/d3.png" alt="Roof Top Lounge Bar" />
              </div>
              <div className="dining_item_content">
                <h3>ROOF TOP LOUNGE BAR</h3>
                <h4>Above the City. Beyond Expectations</h4>
                <p className="clamp">
                  Perched on the 18th floor of Phoenix Crowne Vinh Hotel, Sky Bar is an elevated destination where refined nightlife meets breath-taking city views. From golden sunsets to the city lights after dark, the skyline of Vinh unfolds in a captivating panorama beneath you.
                </p>
                <a href="#" className="link_arrow">
                  Read More <svg className="icon" aria-hidden="true"><use href="#i-chevron" /></svg>
                </a>
              </div>
            </div>

            <div className="dining_item">
              <div className="media">
                <img src="/images2/d4.png" alt="Meeting & Event" />
              </div>
              <div className="dining_item_content">
                <h3>MEETING &amp; EVENT</h3>
                <h4>Where Business Connects and Celebrations Shine</h4>
                <p className="clamp">
                  With elegant design, modern audio-visual facilities, flexible event configurations, a professional event management team, curated culinary services, and attentive hospitality, Phoenix Crowne Vinh Hotel ensures every event is thoughtfully crafted into a seamless, refined, and truly...
                </p>
                <a href="#" className="link_arrow">
                  Read More <svg className="icon" aria-hidden="true"><use href="#i-chevron" /></svg>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* OTHER FACILITIES */}
      <section className="section other_facilities_section">
        <div className="container">
          <div className="section_header">
            <h2>OTHER FACILITIES</h2>
            <div className="divider_line"></div>
          </div>

          <div className="facility_list">
            <article className="facility_item">
              <div className="facility_item_inner">
                <div className="media facility_item_media">
                  <img src="/images2/other1.png" alt="SERENITY SPA" loading="lazy" />
                </div>
                <div className="facility_item_content">
                  <div className="facility_item_header">
                    <h3>SERENITY SPA</h3>
                    <h4>Where Perfect Balance Is Restored</h4>
                  </div>
                  <p className="clamp">
                    Serenity Spa is a refined sanctuary designed to awaken inner calm, where body and mind gently rediscover their natural rhythm after hustle and bustle of modern life. Set within an atmosphere of understated luxury, tranquility, and elegance, the spa offers a deeply immersive escape defined by attentive, graceful, and
                  </p>
                  <a href="#" className="link_arrow">
                    Read More <svg className="icon" aria-hidden="true"><use href="#i-chevron" /></svg>
                  </a>
                </div>
              </div>
            </article>

            <article className="facility_item facility_item--reverse">
              <div className="facility_item_inner">
                <div className="media facility_item_media">
                  <img src="/images2/other2.png" alt="SWIMMING POOL" loading="lazy" />
                </div>
                <div className="facility_item_content">
                  <div className="facility_item_header">
                    <h3>SWIMMING POOL</h3>
                    <h4>A Serene Escape Above the City</h4>
                  </div>
                  <p className="clamp">
                    Located on the 5th floor of Phoenix Crowne Vinh Hotel, the outdoor swimming pool offers an open and refreshing retreat, where comfort and refined resort-style leisure come together in a space filled with natural light.
                  </p>
                  <a href="#" className="link_arrow">
                    Read More <svg className="icon" aria-hidden="true"><use href="#i-chevron" /></svg>
                  </a>
                </div>
              </div>
            </article>

            <article className="facility_item">
              <div className="facility_item_inner">
                <div className="media facility_item_media">
                  <img src="/images2/other3.png" alt="GYM" loading="lazy" />
                </div>
                <div className="facility_item_content">
                  <div className="facility_item_header">
                    <h3>GYM</h3>
                    <h4>Where fitness meets refined living</h4>
                  </div>
                  <p className="clamp">
                    The gym at Phoenix Crowne Vinh Hotel is designed as a modern and refined training space, where physical fitness becomes a natural part of a balanced lifestyle.
                  </p>
                  <a href="#" className="link_arrow">
                    Read More <svg className="icon" aria-hidden="true"><use href="#i-chevron" /></svg>
                  </a>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* SPECIAL OFFERS */}
      <section className="section special_offers_section">
        <div className="container">
          <div className="section_header">
            <h2>SPECIAL OFFERS</h2>
            <div className="divider_line"></div>
          </div>

          <div className="offer_list">
            <article className="offer_item">
              <div className="offer_item_inner">
                <div className="media offer_item_media">
                  <img src="/images2/sp1.png" alt="Opening promotion" loading="lazy" />
                </div>
                <div className="offer_item_content">
                  <div className="offer_item_header">
                    <h3>OPENING PROMOTION</h3>
                    <p className="desc">
                      Opening Promotion offers are available for all room types at Phoenix Crowne Vinh Hotel.
                    </p>
                  </div>
                  <div className="offer_item_dates">
                    <p>Book date : 16/06/2026 - 31/12/2026</p>
                    <p>Stay date : </p>
                  </div>
                  <div className="offer_item_actions">
                    <a href="#" className="link_arrow link_arrow--light">
                      READ MORE <svg className="icon" aria-hidden="true"><use href="#i-chevron" /></svg>
                    </a>
                    <a href="#" className="btn btn_offer_book">BOOK NOW</a>
                  </div>
                </div>
              </div>
            </article>

            <article className="offer_item">
              <div className="offer_item_inner">
                <div className="media offer_item_media">
                  <img src="/images2/sp2.png" alt="Phoenix Staycation" loading="lazy" />
                </div>
                <div className="offer_item_content">
                  <div className="offer_item_header">
                    <h3>PHOENIX STAYCATION ESCAPE : 699,000 VND/PERSON</h3>
                    <p className="desc">
                      Experience a luxurious resort getaway from just 699,000 VND/person.
                    </p>
                  </div>
                  <div className="offer_item_dates">
                    <p>Book date: 16/06/2026 - 31/07/2026</p>
                    <p>Stay date: 16/06/2026 - 31/07/2026</p>
                  </div>
                  <div className="offer_item_actions">
                    <a href="#" className="link_arrow link_arrow--light">
                      READ MORE <svg className="icon" aria-hidden="true"><use href="#i-chevron" /></svg>
                    </a>
                    <a href="#" className="btn btn_offer_book">BOOK NOW</a>
                  </div>
                </div>
              </div>
            </article>

            <article className="offer_item">
              <div className="offer_item_inner">
                <div className="media offer_item_media">
                  <img src="/images2/sp3.png" alt="Afternoon Tea" loading="lazy" />
                </div>
                <div className="offer_item_content">
                  <div className="offer_item_header">
                    <h3>
                      THE CROWNE AFTERNOON TEA <span>139K++/PAX</span>
                    </h3>
                    <p className="desc">
                      LUXURIOUS SUNSET TICKETS STARTING FROM ONLY 139K++/pax
                    </p>
                  </div>
                  <div className="offer_item_dates">
                    <p>Book date: 01/01/2026</p>
                    <p>Stay date: 15/05/2026 - 31/12/2026</p>
                  </div>
                  <div className="offer_item_actions">
                    <a href="#" className="link_arrow link_arrow--light">
                      READ MORE <svg className="icon" aria-hidden="true"><use href="#i-chevron" /></svg>
                    </a>
                    <a href="#" className="btn btn_offer_book">BOOK NOW</a>
                  </div>
                </div>
              </div>
            </article>
          </div>

          <div className="offer_cta">
            <a href="#" className="btn btn_explore">EXPLORE SPECIAL OFFERS</a>
          </div>
        </div>
      </section>

      {/* MEMORABLE EXPERIENCES */}
      <section className="section memorable_experiences_section">
        <div className="container">
          <div className="section_header">
            <h2>MEMORABLE EXPERIENCES</h2>
            <div className="divider_line"></div>
          </div>

          <div className="experience_list">
            <button
              type="button"
              className="experience_item experience_item--featured"
              aria-label="View photo 1"
            >
              <div className="media">
                <img src="/images2/me1.png" alt="" loading="lazy" />
              </div>
            </button>

            <button
              type="button"
              className="experience_item"
              aria-label="View photo 2"
            >
              <div className="media">
                <img src="/images2/me2.png" alt="" loading="lazy" />
              </div>
            </button>

            <button
              type="button"
              className="experience_item"
              aria-label="View photo 3"
            >
              <div className="media">
                <img src="/images2/me3.png" alt="" loading="lazy" />
              </div>
            </button>

            <button
              type="button"
              className="experience_item"
              aria-label="View photo 4"
            >
              <div className="media">
                <img src="/images2/me4.png" alt="" loading="lazy" />
              </div>
            </button>

            <button
              type="button"
              className="experience_item"
              aria-label="View photo 5"
            >
              <div className="media">
                <img src="/images2/me5.png" alt="" loading="lazy" />
              </div>
            </button>

            <button
              type="button"
              className="experience_item"
              aria-label="View photo 6"
            >
              <div className="media">
                <img src="/images2/d2.png" alt="" loading="lazy" />
              </div>
            </button>

            <button
              type="button"
              className="experience_item"
              aria-label="View photo 7"
            >
              <div className="media">
                <img src="/images2/me7.png" alt="" loading="lazy" />
              </div>
            </button>
          </div>
        </div>
      </section>

      {/* FOOTER */}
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
                  <h4 className="footer_title">PHOENIX CROWNE VINH HOTEL</h4>

                  <ul className="footer_contact">
                    <li>
                      <img
                        src="/icon2/location-pin-2.svg"
                        className="icon"
                        alt="Location"
                      />
                      <span className="footer_address">
                        78 Nguyen Thi Minh Khai, Thanh Vinh Ward, Nghe An Province, Vietnam
                      </span>
                    </li>

                    <li>
                      <img
                        src="/icon2/phone-flip.svg"
                        className="icon"
                        alt="Phone"
                      />
                      <a href="tel:+842388666686" className="contact_link">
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
          <p>© Copyright 2025. All rights reserved. Phoenix Crowne Vinh Hotel</p>
        </div>
      </footer>


    </>
  );
}
