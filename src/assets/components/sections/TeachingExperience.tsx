import ScrollReveal from '../ui/ScrollReveal';

const teachingExperiences = [
  {
    period: '2018–2019',
    institution: "Ma'had As-Sunnah Makassar",
    role: 'Tenaga Pengajar',
    description:
      "Menjadi salah satu tenaga pengajar di Ma'had As-Sunnah Makassar.",
  },
  {
    period: '2020',
    institution: "Ma'had As-Sunnah Makassar",
    role: 'Pengajar Santri',
    description:
      'Mengajar santri yang menetap di ma’had pada masa pandemi COVID-19.',
  },
  {
    period: 'Tahun terakhir',
    institution: 'Darul Hadits Fiyush, Yaman',
    role: 'Pengajar Halaqah',
    description:
      'Membuka halaqah untuk mengajar sebagian orang Indonesia selama tahun terakhir menempuh pendidikan di Darul Hadits Fiyush.',
  },
];

function TeachingExperience() {
  return (
    <section
      id='pengalaman-mengajar'
      className='teaching-experience-galaxy relative isolate flex flex-col overflow-hidden pt-7xl'
    >
      <div className='galaxy-stars' aria-hidden='true' />

      {/* Section Header */}
      <div className='flex flex-col gap-xl pb-5xl z-10'>
        <ScrollReveal delay={0.1}>
          <span className='text-body-md font-normal lg:text-body-xl text-neutral-25'>
            PENGALAMAN MENGAJAR
          </span>
        </ScrollReveal>

        <ScrollReveal delay={0.2}>
          <h2 className='text-display-md font-semibold lg:text-display-lg'>
            Perjalanan dalam Mengajar
          </h2>
        </ScrollReveal>

        <ScrollReveal delay={0.3}>
          <p className='text-body-sm font-normal lg:text-body-lg text-neutral-400'>
            Selain menempuh pendidikan, beliau juga memiliki pengalaman mengajar
            di lingkungan Ma'had As-Sunnah Makassar dan melalui halaqah di
            Yaman.
          </p>
        </ScrollReveal>
      </div>

      {/* Timeline */}
      <div className='relative z-10'>
        {/* Timeline Line */}
        <div className='hidden md:block absolute left-[calc(40%+8px)] top-0 h-full w-px bg-neutral-600' />

        {teachingExperiences.map((experience) => (
          <div
            key={`${experience.period}-${experience.institution}`}
            className='relative col-span-3 grid grid-cols-1 md:grid-cols-[2fr_1px_3fr] gap-x-5xl pb-6xl last:pb-0'
          >
            {/* Left Content */}
            <div className='hidden md:flex flex-col items-end text-right'>
              <ScrollReveal delay={0.4}>
                <h3 className='text-body-lg font-semibold lg:text-display-xs'>
                  {experience.institution}
                </h3>
              </ScrollReveal>

              <ScrollReveal delay={0.5}>
                <p className='text-body-sm text-neutral-400'>
                  {experience.period}
                </p>
              </ScrollReveal>
            </div>

            {/* Timeline Node */}
            <div className='hidden relative md:flex justify-center'>
              <span className='absolute top-1 size-3 rounded-full bg-neutral-25 ring-4 ring-neutral-800' />
            </div>

            {/* Right Content */}
            <ScrollReveal delay={0.4}>
              <article className='flex flex-col border-2 border-neutral-500 rounded-lg px-xl py-2xl'>
                <div className='md:hidden'>
                  <ScrollReveal delay={0.3}>
                    <h3 className='text-body-lg font-semibold lg:text-display-xs'>
                      {experience.institution}
                    </h3>
                  </ScrollReveal>

                  <ScrollReveal delay={0.4}>
                    <p className='text-body-sm text-neutral-400'>
                      {experience.period}
                    </p>
                  </ScrollReveal>
                </div>

                <ScrollReveal delay={0.5}>
                  <span className='text-body-lg font-semibold lg:text-display-xs'>
                    {experience.role}
                  </span>
                </ScrollReveal>

                <ScrollReveal delay={0.6}>
                  <p className='mt-sm text-body-sm font-normal text-neutral-400 lg:text-body-md'>
                    {experience.description}
                  </p>
                </ScrollReveal>
              </article>
            </ScrollReveal>
          </div>
        ))}
      </div>
    </section>
  );
}

export default TeachingExperience;
