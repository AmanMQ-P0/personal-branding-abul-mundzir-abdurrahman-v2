import ScrollReveal from '../ui/ScrollReveal';

const qiraahData = {
  teacher: 'Muhammad bin Ali bin Salim Al-Laudari',
  memorization: '30 juz melalui hafalan',
  reading: 'Qira’ah Al-Imam Abu Bakr Ashim bin Abin Nujud Al-Kufi',
  method: 'Jalur Asy-Syathibiah',
  narrations: [
    {
      name: 'Riwayat Hafsh',
      title: 'Hafsh ‘an Ashim',
      narrator:
        'Al-Imam Al-Muqri’ Al-Hujjah Abu Umar Hafsh bin Sulaiman bin Al-Mughirah Al-Kufi',
    },
    {
      name: 'Riwayat Syu’bah',
      title: 'Syu’bah ‘an Ashim',
      narrator:
        'Al-Imam Al-Hujjah Al-Muqri’ Abu Bakr Syu’bah bin Ayyasy Al-Asadi Al-Kufi',
    },
  ],
};

function Qiraah() {
  return (
    <section
      id='qiraah'
      className='qiraah-night-sky relative isolate overflow-hidden flex flex-col pt-7xl'
    >
      <div className='qiraah-moon' aria-hidden='true' />

      {/* Section Header */}
      <div className='flex flex-col gap-xl pb-5xl'>
        <ScrollReveal delay={0.1}>
          <span className='text-body-md font-normal lg:text-body-xl text-neutral-25'>
            QIRA'AH DAN TAJWID
          </span>
        </ScrollReveal>

        <ScrollReveal delay={0.2}>
          <h2 className='text-display-md font-semibold lg:text-display-lg'>
            Sanad dan Ijazah Qira'ah
          </h2>
        </ScrollReveal>

        <ScrollReveal delay={0.3}>
          <p className='text-body-sm font-normal lg:text-body-lg text-neutral-400'>
            Selama menempuh pendidikan di Darul Hadits Fiyush, beliau
            mempelajari qira'ah dan tajwid serta memperoleh sanad melalui guru
            dan pengajar qira'ah dan tajwid, Muhammad bin Ali bin Salim
            Al-Laudari. Beliau telah menyelesaikan setoran bacaan Al-Qur'an
            sebanyak 30 juz secara hafalan, dengan membaca qira'ah Imam Abu Bakr
            Ashim bin Abi Nujud Al-Kufi melalui Thariq Syathibiah, dengan dua
            jalur riwayat.
          </p>
        </ScrollReveal>
      </div>

      <div className='flex flex-col gap-xl'>
        {/* Main Information */}
        <div className='flex gap-lg flex-col md:flex-row'>
          <ScrollReveal delay={0.4} className='w-full'>
            <div className='border-2 border-neutral-500 w-full flex-col justify-center items-center rounded-lg py-4xl px-xl'>
              <ScrollReveal delay={0.5}>
                <h3 className='text-body-lg font-bold lg:text-body-xl text-center'>
                  Guru Qira'ah dan Tajwid
                </h3>
              </ScrollReveal>

              <ScrollReveal delay={0.6}>
                <p className='text-body-sm font-normal lg:text-body-lg text-neutral-400 text-center'>
                  {qiraahData.teacher}
                </p>
              </ScrollReveal>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.4} className='w-full'>
            <div className='border-2 border-neutral-500 w-full flex flex-col justify-center items-center rounded-lg py-4xl px-xl'>
              <ScrollReveal delay={0.5}>
                <h3 className='text-body-lg font-bold lg:text-body-xl text-center'>
                  Penyetoran Hafalan
                </h3>
              </ScrollReveal>

              <ScrollReveal delay={0.6}>
                <p className='text-body-sm font-normal lg:text-body-lg text-neutral-400 text-center'>
                  {qiraahData.memorization}
                </p>
              </ScrollReveal>
            </div>
          </ScrollReveal>
        </div>

        {/* Reading Information */}
        <ScrollReveal delay={0.4} className='w-full'>
          <div className='border-2 border-neutral-500 max-w-200 mx-auto w-full flex flex-col justify-center items-center rounded-lg py-4xl px-xl'>
            <ScrollReveal delay={0.5}>
              <h3 className='text-body-lg font-bold lg:text-body-x text-center'>
                Qira'ah yang Dibaca
              </h3>
            </ScrollReveal>

            <ScrollReveal delay={0.5}>
              <p className='text-body-sm font-normal lg:text-body-lg text-neutral-400 text-center'>
                {qiraahData.reading}
              </p>
            </ScrollReveal>

            <ScrollReveal delay={0.7}>
              <p className='text-body-sm font-normal lg:text-body-lg text-neutral-400'>
                {qiraahData.method}
              </p>
            </ScrollReveal>
          </div>
        </ScrollReveal>

        {/* Narration Cards */}
        <div className='flex gap-lg flex-col md:flex-row'>
          {qiraahData.narrations.map((narration) => (
            <ScrollReveal delay={0.4} key={narration.title} className='w-full'>
              <article className='border-2 border-neutral-500 w-full flex flex-col justify-center items-center rounded-lg py-4xl px-xl'>
                <ScrollReveal delay={0.5}>
                  <h3 className='text-body-lg font-bold lg:text-body-xl text-center'>
                    {narration.name}
                  </h3>
                </ScrollReveal>

                <ScrollReveal delay={0.6}>
                  <p className='text-body-sm text-neutral-400 text-center'>
                    {narration.title}
                  </p>
                </ScrollReveal>

                <ScrollReveal delay={0.7}>
                  <p className='text-body-sm font-normal lg:text-body-lg text-neutral-400 text-center'>
                    {narration.narrator}
                  </p>
                </ScrollReveal>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Qiraah;
