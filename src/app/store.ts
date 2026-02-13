import { create } from "zustand"
import { generateUsers } from "../entities/user/generator"
import type { User } from "../entities/user/types"

type SortKey = "name" | "email" | "age"

type UsersState = {
    users: User[]
    search: string
    sortBy: SortKey
    filterAge: number | null
    selectedUser: User | null
    loading: boolean

    selectUser: (user: User | null) => void
    setSearch: (value: string) => void
    setSort: (key: SortKey) => void
    setFilterAge: (age: number | null) => void
    updateUser: (user: User) => void
}

export const useUsersStore = create<UsersState>((set) => {

    setTimeout(() => set({ loading: false }), 500)

    return {
        users: generateUsers(10000),
        selectedUser: null,
        loading: true,

        search: "",
        sortBy: "name",
        filterAge: null,

        selectUser: (user) => set({ selectedUser: user }),
        setSearch: (value) => set({ search: value }),
        setSort: (key) => set({ sortBy: key }),
        setFilterAge: (age) => set({ filterAge: age }),

        updateUser: (updatedUser) =>
            set((state) => ({
                users: state.users.map((u) =>
                    u.id === updatedUser.id ? updatedUser : u
                ),
            })),
    }
})
