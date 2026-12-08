import ScrollReveal from '../ui/ScrollReveal';

function About() {
  return (
    <section id='tentang' className='pt-7xl pb-xl'>
      <div className='flex'>
        {/* Section Heading */}
        <div className='flex flex-col gap-xl'>
          <ScrollReveal>
            <span className='text-body-md font-normal lg:text-body-xl text-neutral-25'>
              TENTANG BELIAU
            </span>
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <h2 className='text-display-md font-semibold lg:text-display-lg'>
              Perjalanan Menuntut Ilmu
            </h2>
          </ScrollReveal>

          <div className='flex flex-col gap-xl text-body-sm font-normal lg:text-body-lg text-neutral-400'>
            <ScrollReveal delay={0.2}>
              <p>
                <span className='font-semibold text-base-white'>
                  Abul Mundzir Abdurrahman Alisi
                </span>{' '}
                menempuh perjalanan pendidikan agama Islam melalui sejumlah
                lembaga pendidikan di Indonesia dan Yaman.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={0.3}>
              <p>
                Perjalanan pendidikannya dimulai pada tahun 2008 di Pondok
                Pesantren Tahfidzul Qur'an As Sunnah Parapa, Kabupaten Takalar,
                Sulawesi Selatan. Di sana, beliau menghafal Al-Qur'an dan
                mempelajari dasar-dasar ilmu agama.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={0.4}>
              <p>
                Pada tahun 2011, beliau melanjutkan pendidikan di Pondok
                Pesantren As-Sunnah Makassar, Kota Makassar, Sulawesi Selatan.
                Pendidikan tersebut berlangsung hingga tahun 2021.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={0.5}>
              <p>
                Selanjutnya, pada tahun 2021 hingga akhir tahun 2025, beliau
                melanjutkan perjalanan menuntut ilmu di Darul Hadits Fiyush,
                Kampung Fiyush, Provinsi Lahj, Yaman.
              </p>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
