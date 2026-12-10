function Header() {
  const nama = "Raditha Dwi Oktaviana";
  const tagline = "Mahasiswa Sistem Informasi semester 3";

  return (
    <header className="header">
      <div className="profile-image">
        RD
      </div>

      <h1>{nama}</h1>
      <p>{tagline}</p>
      <p>Welcome to my personal page! Let's get to know me!</p>
    </header>
  );
}

export default Header;