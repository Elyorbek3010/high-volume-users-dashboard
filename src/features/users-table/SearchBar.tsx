import { useState, useEffect } from "react"
import { useUsersStore } from "../../app/store"
import { useDebounce } from "../../shared/hooks/useDebounce"

export function SearchBar() {
    const setSearch = useUsersStore((s) => s.setSearch)
    const [text, setText] = useState("")

    const debounced = useDebounce(text, 400)

    useEffect(() => {
        setSearch(debounced)
    }, [debounced, setSearch])

    return (
        <input
            placeholder="Search name or email..."
            value={text}
            onChange={(e) => setText(e.target.value)}
            style={{
                width: "100%",
                padding: "10px",
                marginBottom: "10px",
                fontSize: "16px",
            }}
        />
    )
}
