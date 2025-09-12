
const ReusableInput = ({
    type,
    name,
    label,
    value,
    onChange,
    error,
    placeholder,
    options = [],
}) => {
    return (
        <div className="mb-5">

            {label && type !== "checkbox" && (
                <label
                    htmlFor={name}
                    className="block text-sm font-medium text-gray-700 mb-1"
                >
                    {label}
                </label>
            )}


            {["text", "email", "password", "date", "file"].includes(type) && (
                <input
                    type={type}
                    id={name}
                    name={name}
                    value={type === "file" ? undefined : value}
                    onChange={onChange}
                    placeholder={placeholder}
                    className={`w-full rounded-lg border ${error ? "border-red-500" : "border-gray-300"
                        } px-3 py-2 shadow-sm focus:border-blue-500 focus:ring focus:ring-blue-200`}
                />
            )}

            {type === "textarea" && (
                <textarea
                    id={name}
                    name={name}
                    value={value}
                    onChange={onChange}
                    placeholder={placeholder}
                    className={`w-full rounded-lg border ${error ? "border-red-500" : "border-gray-300"
                        } px-3 py-2 shadow-sm focus:border-blue-500 focus:ring focus:ring-blue-200`}
                    rows="4"
                />
            )}

            {type === "select" && (
                <select
                    id={name}
                    name={name}
                    value={value}
                    onChange={onChange}
                    className={`w-full rounded-lg border ${error ? "border-red-500" : "border-gray-300"
                        } px-3 py-2 shadow-sm focus:border-blue-500 focus:ring focus:ring-blue-200 cursor-pointer`}
                >
                    <option value="">Select {label}</option>
                    {options.map((opt, i) => (
                        <option key={i} value={opt.value}>
                            {opt.label}
                        </option>
                    ))}
                </select>
            )}


            {type === "radio" && (
                <div className="flex gap-6">
                    {options.map((opt, i) => (
                        <label key={i} className="flex items-center gap-2 text-gray-700">
                            <input
                                type="radio"
                                name={name}
                                value={opt.value}
                                checked={value === opt.value}
                                onChange={onChange}
                                className="h-4 w-4 text-blue-600 focus:ring-blue-500"
                            />
                            {opt.label}
                        </label>
                    ))}
                </div>
            )}


            {type === "checkbox" && (
                <label className="flex items-center gap-2 text-gray-700">
                    <input
                        type="checkbox"
                        name={name}
                        checked={value || false}
                        onChange={onChange}
                        className="h-4 w-4 text-blue-600 focus:ring-blue-500 rounded"
                    />
                    {label}
                </label>
            )}

            {type === "checkbox-group" && (
                <div className="flex flex-wrap gap-4">
                    {options.map((opt, i) => (
                        <label
                            key={i}
                            className="flex items-center gap-2 text-gray-700"
                        >
                            <input
                                type="checkbox"
                                name={name}
                                value={opt.value}
                                checked={value.includes(opt.value)}
                                onChange={onChange}
                                className="h-4 w-4 text-blue-600 focus:ring-blue-500 rounded"
                            />
                            {opt.label}
                        </label>
                    ))}
                </div>
            )}


            {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
        </div>
    );
};

export default ReusableInput;
