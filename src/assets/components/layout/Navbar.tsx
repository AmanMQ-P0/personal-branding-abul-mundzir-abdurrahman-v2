function Navbar() {
  return (
    <nav
      aria-label='Main navigation'
      className='border-2 border-blue-600 flex items-center justify-between'
    >
      {/* Brand */}
      <a
        href='#beranda'
        className='text-body-xl font-bold text-neutral-300 hover:text-base-white transition-colors'
      >
        AMAN
      </a>

      {/* Desktop Navigation */}
      <div className='hidden w-2/3 md:flex items-center justify-between'>
        <a
          href='#beranda'
          className='text-body-md font-normal w-full text-center text-neutral-300 hover:text-base-white transition-colors h-12 flex justify-center items-center hover:bg-base-white/5'
        >
          Beranda
        </a>
        <a
          href='#tentang'
          className='text-body-md font-normal w-full text-center text-neutral-300 hover:text-base-white transition-colors h-12 flex justify-center items-center hover:bg-base-white/5'
        >
          Tentang
        </a>
        <a
          href='#pendidikan'
          className='text-body-md font-normal w-full text-center text-neutral-300 hover:text-base-white transition-colors h-12 flex justify-center items-center hover:bg-base-white/5'
        >
          Pendidikan
        </a>
        <a
          href='#keilmuan'
          className='text-body-md font-normal w-full text-center text-neutral-300 hover:text-base-white transition-colors h-12 flex justify-center items-center hover:bg-base-white/5'
        >
          Keilmuan
        </a>

        {/* More Navigation */}
        <details className='relative w-full'>
          <summary className='cursor-pointer list-none text-body-md font-normal text-center text-neutral-300 hover:text-base-white transition-colors h-12 flex justify-center items-center hover:bg-base-white/5'>
            Lainnya
          </summary>

          <div className='mt-xl absolute right-none min-w-48 flex flex-col border border-neutral-500 rounded-lg'>
            <a
              href='#guru'
              className='text-body-md font-normal w-full text-neutral-300 hover:text-base-white transition-colors h-10 flex justify-start items-center hover:bg-base-white/5 pl-lg'
            >
              Guru
            </a>
            <a
              href='#qiraah'
              className='text-body-md font-normal w-full text-neutral-300 hover:text-base-white transition-colors h-10 flex justify-start items-center hover:bg-base-white/5 pl-lg'
            >
              Qira'ah
            </a>
            <a
              href='#pengalaman-mengajar'
              className='text-body-md font-normal w-full text-neutral-300 hover:text-base-white transition-colors h-10 flex justify-start items-center hover:bg-base-white/5 pl-lg'
            >
              Pengalaman Mengajar
            </a>
            <a
              href='#kitab'
              className='text-body-md font-normal w-full text-neutral-300 hover:text-base-white transition-colors h-10 flex justify-start items-center hover:bg-base-white/5 pl-lg'
            >
              Kitab
            </a>
          </div>
        </details>
      </div>
    </nav>
  );
}

export default Navbar;
