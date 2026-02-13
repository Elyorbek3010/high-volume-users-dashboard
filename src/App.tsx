import { UsersTable } from "./features/users-table/UsersTable"
import { SearchBar } from "./features/users-table/SearchBar"
import { SortBar } from "./features/users-table/SortBar"
import { FilterBar } from "./features/users-table/FilterBar"
import { UserModal } from "./features/user-modal/UserModal"

function App() {
  return (
    <div
      style={{
        height: "100vh",
        width: "100%",
        display: "flex",
        flexDirection: "column",
        background: "#f5f6fa"
      }}
    >
      <div style={{ padding: 20, flexShrink: 0 }}>
        <SearchBar />
        <SortBar />
        <FilterBar />
      </div>

      <div
        style={{
          flex: 1,
          minHeight: 0,
          padding: "0 20px 20px 20px",
          display: "flex"
        }}
      >
        <div
          style={{
            flex: 1,
            background: "white",
            border: "1px solid #ddd"
          }}
        >
          <UsersTable />
        </div>
      </div>

      <UserModal />
    </div>
  )
}

export default App