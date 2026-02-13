import { useUsersStore } from "../../app/store"

export function FilterBar() {
    const setFilterAge = useUsersStore((s) => s.setFilterAge)
    const filterAge = useUsersStore((s) => s.filterAge)

    return (
        <div
            style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                margin: "10px 0",
                fontSize: 14
            }}
        >
            <span style={{ color: "#555" }}>Min age:</span>

            <input
                type="number"
                value={filterAge ?? ""}
                placeholder="any"
                onChange={(e) =>
                    setFilterAge(e.target.value ? Number(e.target.value) : null)
                }
                style={{
                    width: 80,
                    padding: "6px 8px",
                    border: "1px solid #ccc",
                    borderRadius: 6,
                    fontSize: 14
                }}
            />

            {filterAge !== null && (
                <button
                    onClick={() => setFilterAge(null)}
                    style={{
                        padding: "6px 12px",
                        borderRadius: 6,
                        border: "1px solid #ccc",
                        background: "#fff",
                        color: "#333",
                        cursor: "pointer",
                        fontSize: 14
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.background = "#f5f5f5"}
                    onMouseLeave={(e) => e.currentTarget.style.background = "#fff"}
                >
                    reset
                </button>
            )}
        </div>
    )
}