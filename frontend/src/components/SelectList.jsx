// components/SelectList.jsx

function SelectList({
    label,
    name,
    value,
    items,
    optionValueKey = "id",
    optionLabelKey,
    onChange,
}) {
    return (
        <label className="selectList">
            {label}

            <select name={name} value={value || ""} onChange={onChange}>
                <option value="">-- All {label} --</option>

                {items.map((item) => (
                    <option key={item[optionValueKey]} value={item[optionValueKey]}>
                        {item[optionLabelKey]}
                    </option>
                ))}
            </select>
        </label>
    );
}

export default SelectList;