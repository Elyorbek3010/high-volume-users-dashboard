import { useUsersStore } from "../../app/store"

export function SortBar() {
    const setSort = useUsersStore((s) => s.setSort)
    const sortBy = useUsersStore((s) => s.sortBy)

    return (
        <div style={{ display: "flex", gap: 10, marginBottom: 10 }}>
            <button onClick={() => setSort("name")}>
                Name {sortBy === "name" && "✓"}
            </button>

            <button onClick={() => setSort("email")}>
                Email {sortBy === "email" && "✓"}
            </button>

            <button onClick={() => setSort("age")}>
                Age {sortBy === "age" && "✓"}
            </button>
        </div>
    )
}
