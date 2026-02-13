import type { User } from "./types"

type Params = {
    users: User[]
    search: string
    sortBy: "name" | "email" | "age"
    filterAge: number | null
}

export function getVisibleUsers({
    users,
    search,
    sortBy,
    filterAge,
}: Params): User[] {

    let filtered = users

    if (search.trim() !== "") {
        const q = search.toLowerCase()
        filtered = users.filter(
            (u) =>
                u.name.toLowerCase().includes(q) ||
                u.email.toLowerCase().includes(q)
        )
    }

    if (filterAge !== null) {
        filtered = filtered.filter((u) => u.age >= filterAge)
    }

    const sorted = [...filtered].sort((a, b) => {
        if (sortBy === "age") return a.age - b.age
        if (sortBy === "email") return a.email.localeCompare(b.email)
        return a.name.localeCompare(b.name)
    })

    return sorted
}
