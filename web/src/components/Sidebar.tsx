function Sidebar() {
  return (
    <aside className="sidebar">
      <p className="brand">CampusOne</p>

      <nav>
        <a className="nav-item active" href="#dashboard">
          Dashboard
        </a>
        <a className="nav-item" href="#tasks">
          Tasks
        </a>
        <a className="nav-item" href="#notes">
          Notes
        </a>
        <a className="nav-item" href="#planner">
          Planner
        </a>
      </nav>
    </aside>
  )
}

export default Sidebar