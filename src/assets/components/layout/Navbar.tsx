import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const mobileLinkClassName =
    'flex h-12 items-center text-body-md font-normal text-neutral-300 hover:text-base-white transition-colors hover:bg-base-white/5 pl-xl';

  const handleMobileLinkClick = () => {
    setIsMenuOpen(false);
  };

  return (
    <nav aria-label='Main navigation' className='max-w-360 mx-auto'>
      <div className='flex items-center justify-between'>
        {/* Brand */}
        <a
          href='#beranda'
          onClick={handleMobileLinkClick}
          className='text-body-xl font-bold text-neutral-300 hover:text-base-white transition-colors'
        >
          AMAN
        </a>

        {/* Mobile Menu Button */}
        <button
          type='button'
          aria-label={isMenuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
          aria-expanded={isMenuOpen}
          aria-controls='mobile-navigation'
          onClick={() => setIsMenuOpen((prev) => !prev)}
          className='md:hidden text-neutral-300 hover:text-base-white transition-colors cursor-pointer h-12 relative z-60'
        >
          {isMenuOpen ? <X /> : <Menu />}
        </button>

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

            <div className='mt-xl absolute right-none min-w-48 flex flex-col border border-neutral-500 rounded-lg z-100 bg-base-black/60'>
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
              <a
                href='#karya-tulis'
                className='text-body-md font-normal w-full text-neutral-300 hover:text-base-white transition-colors h-10 flex justify-start items-center hover:bg-base-white/5 pl-lg'
              >
                Karya Tulis
              </a>
              <a
                href='#kontak'
                className='text-body-md font-normal w-full text-neutral-300 hover:text-base-white transition-colors h-10 flex justify-start items-center hover:bg-base-white/5 pl-lg'
              >
                Informasi Kontak
              </a>
            </div>
          </details>
        </div>
      </div>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            id='mobile-navigation'
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{
              duration: 1,
              ease: [0.22, 1, 0.36, 1],
            }}
            className='fixed inset-0 z-50 flex h-screen flex-col overflow-y-auto bg-base-black/95 pt-4xl backdrop-blur-lg md:hidden'
          >
            <a
              href='#beranda'
              className={mobileLinkClassName}
              onClick={handleMobileLinkClick}
            >
              Beranda
            </a>

            <a
              href='#tentang'
              className={mobileLinkClassName}
              onClick={handleMobileLinkClick}
            >
              Tentang
            </a>

            <a
              href='#pendidikan'
              className={mobileLinkClassName}
              onClick={handleMobileLinkClick}
            >
              Pendidikan
            </a>

            <a
              href='#keilmuan'
              className={mobileLinkClassName}
              onClick={handleMobileLinkClick}
            >
              Keilmuan
            </a>

            <a
              href='#guru'
              className={mobileLinkClassName}
              onClick={handleMobileLinkClick}
            >
              Guru
            </a>

            <a
              href='#qiraah'
              className={mobileLinkClassName}
              onClick={handleMobileLinkClick}
            >
              Qira'ah
            </a>

            <a
              href='#pengalaman-mengajar'
              className={mobileLinkClassName}
              onClick={handleMobileLinkClick}
            >
              Pengalaman Mengajar
            </a>

            <a
              href='#kitab'
              className={mobileLinkClassName}
              onClick={handleMobileLinkClick}
            >
              Kitab
            </a>

            <a
              href='#karya-tulis'
              className={mobileLinkClassName}
              onClick={handleMobileLinkClick}
            >
              Karya Tulis
            </a>

            <a
              href='#kontak'
              className={mobileLinkClassName}
              onClick={handleMobileLinkClick}
            >
              Informasi Kontak
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

export default Navbar;
