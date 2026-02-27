function Header() {
  return (
    <header className="header">
      <div className="header-left">
        <img
          src="https://upload.wikimedia.org/wikipedia/commons/5/55/Emblem_of_India.svg"
          alt="Government of India"
          className="gov-logo"
        />
      </div>

      <div className="header-center">
        <img
          src="https://cdn-icons-png.flaticon.com/512/2966/2966480.png"
          alt="HealthKosh Logo"
          className="app-logo"
        />
        <h2>HealthKosh</h2>
      </div>
    </header>
  );
}

export default Header;