function Education() {
  return (
    <section
      id='pendidikan'
      className='border-2 border-blue-600 education-night-sky relative isolate overflow-hidden pt-7xl'
    >
      {/* Meteor Decoration */}
      <div className='meteor-layer' aria-hidden='true'>
        <span className='meteor meteor-one' />
        <span className='meteor meteor-two' />
        <span className='meteor meteor-three' />
        <span className='meteor meteor-four' />
      </div>

      <div className='flex flex-col gap-xl'>
        <span className='text-body-md font-normal lg:text-body-xl text-neutral-25'>
          RIWAYAT PENDIDIKAN
        </span>
        <h2 className='text-display-md font-semibold lg:text-display-lg'>
          Perjalanan Pendidikan
        </h2>
        <p className='text-body-sm font-normal lg:text-body-lg text-neutral-400'>
          Perjalanan pendidikan agama Islam di Indonesia dan Yaman.
        </p>
      </div>

      {/* Animated Learning Journey */}
      <div className='min-w-55'>
        <div
          className='learning-journey'
          aria-label='Timeline perjalanan pendidikan'
        >
          <div className='learning-journey-track' />

          <article className='learning-journey-item'>
            <span className='learning-journey-node' />
            <div className='flex flex-col gap-xs'>
              <span className='text-body-lg font-normal lg:text-body-xl text-primary-200'>
                2008 — 2011
              </span>
              <h3 className='text-body-lg font-bold lg:text-body-xl'>
                Tahfidzul Qur'an As Sunnah Parapa
              </h3>
              <p className='text-body-sm text-neutral-400'>
                Takalar, Sulawesi Selatan
              </p>
              <p className='text-body-sm font-normal lg:text-body-lg text-neutral-400'>
                Menghafal Al-Qur'an dan mempelajari dasar-dasar ilmu agama.
              </p>
            </div>
          </article>

          <article className='learning-journey-item'>
            <span className='learning-journey-node' />
            <div className='flex flex-col gap-xs'>
              <span className='text-body-lg font-normal lg:text-body-xl text-primary-200'>
                2011 — 2021
              </span>
              <h3 className='text-body-lg font-bold lg:text-body-xl'>
                Ma'had As-Sunnah
              </h3>
              <p className='text-body-sm text-neutral-400'>
                Makassar, Sulawesi Selatan
              </p>
              <p className='text-body-sm font-normal lg:text-body-lg text-neutral-400'>
                Melanjutkan pendidikan dan mempelajari berbagai disiplin ilmu
                syar'i.
              </p>
            </div>
          </article>

          <article className='learning-journey-item'>
            <span className='learning-journey-node' />
            <div className='flex flex-col gap-xs'>
              <span className='text-body-lg font-normal lg:text-body-xl text-primary-200'>
                2021 — 2025
              </span>
              <h3 className='text-body-lg font-bold lg:text-body-xl'>
                Darul Hadits Fiyush
              </h3>
              <p className='text-body-sm text-neutral-400'>Lahj, Yaman</p>
              <p className='text-body-sm font-normal lg:text-body-lg text-neutral-400'>
                Melanjutkan pendidikan agama dan mempelajari berbagai disiplin
                ilmu, termasuk qira'ah dan tajwid.
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

export default Education;
