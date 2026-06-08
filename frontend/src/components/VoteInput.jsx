export default function VoteInput({ label, name, value, onChange }) {

    function updateVotes(newVotes) {
        onChange({
            target: {
                name,
                value: newVotes,
            },
        });
    }

    return (
        <>
            <label>{label}</label>
            <div className="voteInput">
                <button
                    type="button"
                    onClick={() => value > 0 && updateVotes(value - 1)}
                >
                    -
                </button>

                <input
                    type="number"
                    name={name}
                    min="0"
                    value={value}
                    onChange={onChange}
                    className="voteInput__numHolder"
                />

                <button
                    type="button"
                    onClick={() => updateVotes(Number(value) + 1)}
                >
                    +
                </button>
                {/* </label> */}

            </div>
        </>
    );
}

// export default VoteInput;