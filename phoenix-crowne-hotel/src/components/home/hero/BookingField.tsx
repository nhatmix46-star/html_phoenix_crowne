type BookingFieldProps = {
    label: string;
    id: string;
    type: "date" | "select";
    defaultValue: string;
    options?: number[];
};

export default function BookingField({
    label,
    id,
    type,
    defaultValue,
    options = [],
}: BookingFieldProps) {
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