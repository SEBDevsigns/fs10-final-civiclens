function Input({ label, name, type = "text", value, onChange, placeholder }) {
    return (
        <div>
            <label htmlFor={name}>{label}</label>

            <input
                id={name}
                name={name}
                type={type}
                value={value}
                onChange={onChange}
                placeholder={placeholder}
                required
            />
        </div>
    );
}

export default Input;