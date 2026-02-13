import { memo, useMemo } from "react"
import { useUsersStore } from "../../app/store"

type RowProps = {
    index: number
    style: React.CSSProperties
    data: any[]
}

function heavyScore(age: number) {
    let total = 0
    for (let i = 0; i < 20000; i++) {
        total += Math.sqrt(age * i)
    }
    return Math.floor(total % 1000)
}

function RowComponent({ index, style, data }: RowProps) {
    const user = data[index]
    if (!user) return null

    const score = useMemo(() => heavyScore(user.age), [user.age])
    const selectUser = useUsersStore((s) => s.selectUser)

    return (
        <div
            onClick={() => selectUser(user)}
            style={{
                ...style,
                display: "grid",
                gridTemplateColumns: "2fr 3fr 1fr 1fr",
                alignItems: "center",
                padding: "0 12px",
                borderBottom: "1px solid #eee",
                fontSize: 14,
                color: "#222",
                background: "white",
                cursor: "pointer"
            }}
        >

            <div>{user.name}</div>
            <div>{user.email}</div>
            <div>{user.age}</div>
            <div>Score: {score}</div>
        </div>
    )

}

export const Row = memo(RowComponent)
