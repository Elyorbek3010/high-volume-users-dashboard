import { useUsersStore } from "../../app/store"
import { useState, useEffect } from "react"
import { fakeUpdateRequest } from "../../shared/utils/fakeApi"

export function UserModal() {
    const user = useUsersStore((s) => s.selectedUser)
    const selectUser = useUsersStore((s) => s.selectUser)
    const updateUser = useUsersStore((s) => s.updateUser)

    const [form, setForm] = useState(user)
    const [error, setError] = useState<string | null>(null)

    useEffect(() => {
        setForm(user)
        setError(null)
    }, [user])

    if (!user || !form) return null

    const save = async () => {
        const previous = user

        updateUser(form)

        try {
            await fakeUpdateRequest()
            setError(null)
            selectUser(null)
        } catch {
            updateUser(previous)
            setError("Server error — changes reverted")
        }
    }

    return (
        <div style={overlay}>
            <div style={modal}>
                <h3>Edit user</h3>

                {error && (
                    <div style={{ color: "red", fontSize: 14 }}>
                        {error}
                    </div>
                )}

                <input
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                />

                <input
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                />

                <input
                    type="number"
                    value={form.age}
                    onChange={(e) => setForm({ ...form, age: Number(e.target.value) })}
                />

                <div style={{ marginTop: 10, display: "flex", gap: 10 }}>
                    <button onClick={save}>Save</button>
                    <button onClick={() => selectUser(null)}>Cancel</button>
                </div>
            </div>
        </div>
    )
}

const overlay: React.CSSProperties = {
    position: "fixed",
    inset: 0,
    background: "rgba(0,0,0,0.3)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center"
}

const modal: React.CSSProperties = {
    background: "white",
    padding: 20,
    display: "flex",
    flexDirection: "column",
    gap: 10,
    width: 300
}
