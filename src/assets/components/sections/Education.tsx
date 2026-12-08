import ScrollReveal from '../ui/ScrollReveal';

function Education() {
  return (
    <section
      id='pendidikan'
      className='education-night-sky relative isolate overflow-hidden pt-7xl'
    >
      {/* Meteor Decoration */}
      <div className='meteor-layer' aria-hidden='true'>
        <span className='meteor meteor-one' />
        <span className='meteor meteor-two' />
        <span className='meteor meteor-three' />
        <span className='meteor meteor-four' />
      </div>

      <div className='flex flex-col gap-xl'>
        <ScrollReveal delay={0.1}>
          <span className='text-body-md font-normal lg:text-body-xl text-neutral-25'>
            RIWAYAT PENDIDIKAN
          </span>
        </ScrollReveal>

        <ScrollReveal delay={0.2}>
          <h2 className='text-display-md font-semibold lg:text-display-lg'>
            Perjalanan Pendidikan
          </h2>
        </ScrollReveal>

        <ScrollReveal delay={0.3}>
          <p className='text-body-sm font-normal lg:text-body-lg text-neutral-400'>
            Perjalanan pendidikan agama Islam di Indonesia dan Yaman.
          </p>
        </ScrollReveal>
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
              <ScrollReveal delay={0.4}>
                <span className='text-body-lg font-normal lg:text-body-xl text-primary-200'>
                  2008 — 2011
                </span>
              </ScrollReveal>

              <ScrollReveal delay={0.5}>
                <h3 className='text-body-lg font-bold lg:text-body-xl'>
                  Tahfidzul Qur'an As Sunnah Parapa
                </h3>
              </ScrollReveal>

              <ScrollReveal delay={0.6}>
                <p className='text-body-sm text-neutral-400'>
                  Takalar, Sulawesi Selatan
                </p>
              </ScrollReveal>

              <ScrollReveal delay={0.7}>
                <p className='text-body-sm font-normal lg:text-body-lg text-neutral-400'>
                  Menghafal Al-Qur'an dan mempelajari dasar-dasar ilmu agama.
                </p>
              </ScrollReveal>
            </div>
          </article>

          <article className='learning-journey-item'>
            <span className='learning-journey-node' />
            <div className='flex flex-col gap-xs'>
              <ScrollReveal delay={0.8}>
                <span className='text-body-lg font-normal lg:text-body-xl text-primary-200'>
                  2011 — 2021
                </span>
              </ScrollReveal>

              <ScrollReveal delay={0.9}>
                <h3 className='text-body-lg font-bold lg:text-body-xl'>
                  Ma'had As-Sunnah
                </h3>
              </ScrollReveal>

              <ScrollReveal delay={0.1}>
                <p className='text-body-sm text-neutral-400'>
                  Makassar, Sulawesi Selatan
                </p>
              </ScrollReveal>

              <ScrollReveal delay={0.11}>
                <p className='text-body-sm font-normal lg:text-body-lg text-neutral-400'>
                  Melanjutkan pendidikan dan mempelajari berbagai disiplin ilmu
                  syar'i.
                </p>
              </ScrollReveal>
            </div>
          </article>

          <article className='learning-journey-item'>
            <span className='learning-journey-node' />
            <div className='flex flex-col gap-xs'>
              <ScrollReveal delay={0.12}>
                <span className='text-body-lg font-normal lg:text-body-xl text-primary-200'>
                  2021 — 2025
                </span>
              </ScrollReveal>

              <ScrollReveal delay={0.13}>
                <h3 className='text-body-lg font-bold lg:text-body-xl'>
                  Darul Hadits Fiyush
                </h3>
              </ScrollReveal>

              <ScrollReveal delay={0.14}>
                <p className='text-body-sm text-neutral-400'>Lahj, Yaman</p>
              </ScrollReveal>

              <ScrollReveal delay={0.15}>
                <p className='text-body-sm font-normal lg:text-body-lg text-neutral-400'>
                  Melanjutkan pendidikan agama dan mempelajari berbagai disiplin
                  ilmu, termasuk qira'ah dan tajwid.
                </p>
              </ScrollReveal>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

export default Education;
