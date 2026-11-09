import BookingField from "./BookingField";

export default function BookingBar() {
    return (
        <div className="booking_bar" id="booking">
            <BookingField
                label="ARRIVAL DATE"
                id="arrival_date"
                type="date"
                defaultValue="2026-09-05"
            />

            <BookingField
                label="DEPARTURE DATE"
                id="departure_date"
                type="date"
                defaultValue="2026-09-06"
            />

            <BookingField
                label="ADULTS"
                id="adults"
                type="select"
                defaultValue="2"
                options={Array.from({ length: 10 }, (_, i) => i + 1)}
            />

            <BookingField
                label="CHILDREN"
                id="children"
                type="select"
                defaultValue="2"
                options={Array.from({ length: 11 }, (_, i) => i)}
            />

            <a href="#" className="btn btn_book_2">
                BOOK NOW
            </a>
        </div>
    );
}