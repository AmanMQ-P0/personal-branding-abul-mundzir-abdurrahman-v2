function Navbar() {
  return (
    <nav
      aria-label='Main navigation'
    >
      {/* Brand */}
      <a href='#beranda'>
        AMAN
      </a>

      {/* Desktop Navigation */}
      <div>
        <a href='#beranda'>Beranda</a>
        <a href='#tentang'>Tentang</a>
        <a href='#pendidikan'>Pendidikan</a>
        <a href='#keilmuan'>Keilmuan</a>

        {/* More Navigation */}
        <details>
          <summary>Lainnya</summary>

          <div>
            <a href='#guru'>Guru</a>
            <a href='#qiraah'>Qira'ah</a>
            <a href='#pengalaman-mengajar'>Pengalaman Mengajar</a>
            <a href='#kitab'>Kitab</a>
          </div>
        </details>
      </div>
    </nav>
  );
}

export default Navbar;
