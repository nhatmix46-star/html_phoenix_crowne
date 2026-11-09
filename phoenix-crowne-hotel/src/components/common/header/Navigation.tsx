export default function Navigation() {
    return (
        <nav className="nav_menu">
            <ul>
                <li><a href="#">HOME</a></li>
                <li><a href="#about">ABOUT US</a></li>
                <li><a href="#rooms">ROOMS &amp; SUITES</a></li>

                <li className="menu_dropdown">
                    <a href="#dining">DINING</a>
                    <ul className="dropdown_submenu">
                        <li>
                            <a href="#dining">GOLDEN PHOENIX RESTAURANT</a>
                        </li>
                        <li>
                            <a href="#dining">POOL BAR</a>
                        </li>
                        <li>
                            <a href="#dining">ROOF TOP LOUNGE BAR</a>
                        </li>
                    </ul>
                </li>

                <li><a href="#facilities">MEETING &amp; EVENT</a></li>
                <li><a href="#facilities">FACILITIES</a></li>
                <li><a href="#offers">SPECIAL OFFERS</a></li>
                <li><a href="#experiences">BLOGS</a></li>
            </ul>
        </nav>
    );
}