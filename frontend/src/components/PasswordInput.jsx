import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";

function PasswordInput({ label, name, value, onChange, placeholder }) {
    const [showPassword, setShowPassword] = useState(false);

    return (
        <>
            <label htmlFor={name}>{label}</label>
            <div className="showPassInput">
                <input
                    id={name}
                    name={name}
                    type={showPassword ? "text" : "password"}
                    value={value}
                    onChange={onChange}
                    placeholder={placeholder}
                    required
                />

                <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                >
                    {showPassword ? <Eye size={20} /> : <EyeOff size={20} />}
                </button>

            </div>
        </>
    );
}

export default PasswordInput;