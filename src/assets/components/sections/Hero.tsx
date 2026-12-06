import { MoveRight } from 'lucide-react';

function Hero() {
  return (
    <section id='beranda' className='border-2 border-blue-600 hero-starfield pt-4xl'>
      <div className='flex items-center justify-center md:justify-between'>
        {/* Hero Content */}
        <div className='flex flex-col gap-4xl w-full relative'>
          <span className='text-body-md font-normal lg:text-body-xl text-neutral-25'>
            PROFIL PRIBADI
          </span>

          <h1 className='text-display-xl lg:text-display-2xl font-bold'>
            Abul Mundzir <span className='block'>Abdurrahman Alisi</span>
          </h1>

          <p className='text-body-sm font-normal lg:text-body-lg text-neutral-400'>
            Mengenal perjalanan menuntut ilmu, bidang keilmuan, guru-guru,{' '}
            <br />
            dan pengalaman mengajar.
          </p>

          <a
            href='#tentang'
            className='text-body-sm font-semibold flex items-center justify-center gap-xl bg-primary-300 hover:bg-primary-300/80 transition-colors p-md w-full md:w-70'
          >
            Jelajahi Profil <MoveRight />
          </a>

          {/* Orbital Animation */}
          <div
            className='hero-orbit-visual absolute top-xl right-5xl hidden sm:block'
            aria-hidden='true'
          >
            <div className='hero-orbit hero-orbit-one' />
            <div className='hero-orbit hero-orbit-two' />
            <div className='hero-orbit hero-orbit-three' />
            <div className='hero-orbit-core' />
          </div>
        </div>

        {/* Hero Visual */}
        <div className='hidden md:flex items-center justify-center w-85 aspect-square'>
          <div className='relative flex items-center justify-center w-64 aspect-square'>
            {/* Main Orb */}
            <div className='relative z-10 w-36 aspect-square rounded-full bg-primary-300/20 border border-primary-200/40 shadow-[0_0_80px_rgba(20,155,176,0.2)] backdrop-blur-sm animate-orb-float'>
              <div className='absolute inset-5 rounded-full bg-primary-300/20 blur-xl' />
              <div className='absolute inset-10 rounded-full bg-primary-200/40 blur-md' />
            </div>

            {/* Orbit Rings */}
            <div className='absolute inset-0 rounded-full border border-primary-200/30 animate-orbit' />

            <div className='absolute inset-5 rounded-full border border-primary-300/20 animate-orbit-reverse' />

            {/* Decorative Elements */}
            <div className='absolute top-5 right-8 w-3 h-3 rounded-full bg-primary-100 shadow-[0_0_20px_rgba(170,243,255,0.8)]' />

            <div className='absolute bottom-8 left-5 w-2 h-2 rounded-full bg-primary-200' />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
