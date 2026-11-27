export default function BookingField({
    label,
    id,
    type,
    defaultValue,
    options = [],
}) {
    return (
        <div className="booking_field">
            <label htmlFor={id}>{label}</label>

            {type === "date" ? (
                <input
                    type="date"
                    id={id}
                    defaultValue={defaultValue}
                />
            ) : (
                <select id={id} defaultValue={defaultValue}>
                    {options.map((option) => (
                        <option key={option} value={option}>
                            {option}
                        </option>
                    ))}
                </select>
            )}
        </div>
    );
}