import { FixedSizeList as List } from "react-window"
import { useUsersStore } from "../../app/store"
import { getVisibleUsers } from "../../entities/user/selectors"
import { useMemo, useEffect, useState, useRef } from "react"
import { Row } from "./Row"

const ROW_HEIGHT = 50

export function UsersTable() {
    const users = useUsersStore((s) => s.users)
    const search = useUsersStore((s) => s.search)
    const sortBy = useUsersStore((s) => s.sortBy)
    const filterAge = useUsersStore((s) => s.filterAge)
    const loading = useUsersStore((s) => s.loading)

    const visibleUsers = useMemo(
        () => getVisibleUsers({ users, search, sortBy, filterAge }),
        [users, search, sortBy, filterAge]
    )

    const containerRef = useRef<HTMLDivElement>(null)
    const [dimensions, setDimensions] = useState({ width: 0, height: 0 })

    useEffect(() => {
        const updateSize = () => {
            if (containerRef.current) {
                const { width, height } = containerRef.current.getBoundingClientRect()
                console.log('Container size:', width, height)
                setDimensions({ width, height })
            }
        }

        updateSize()
        window.addEventListener('resize', updateSize)
        
        const timer = setTimeout(updateSize, 100)

        return () => {
            window.removeEventListener('resize', updateSize)
            clearTimeout(timer)
        }
    }, [])

    if (loading) {
        return <div style={{ padding: 20 }}>Loading users...</div>
    }

    if (visibleUsers.length === 0) {
        return (
            <div style={{ padding: 20, textAlign: "center" }}>
                No users found
            </div>
        )
    }

    return (
        <div ref={containerRef} style={{ width: "100%", height: "100%" }}>
            {dimensions.width > 0 && dimensions.height > 0 && (
                <List
                    height={dimensions.height}
                    width={dimensions.width}
                    itemCount={visibleUsers.length}
                    itemSize={ROW_HEIGHT}
                    itemData={visibleUsers}
                    itemKey={(index, data: any) => data[index].id}
                >
                    {Row}
                </List>
            )}
        </div>
    )
}