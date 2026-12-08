import AnimatedQuote from './AnimatedQuote';
import ScrollReveal from '../ui/ScrollReveal';

const teachers = [
  {
    institution: "Ma'had As-Sunnah Makassar",
    names: [
      'Al-Ustadz Dzulqarnain bin Muhammad Sunusi',
      'Al-Ustadz Khaidir bin Muhammad Sunusi',
      'Al-Ustadz Mustamin Musaruddin, Lc',
      'Al-Ustadz Sanusi Daris',
      'Al-Ustadz Abu Yusuf Ubaid',
      'Al-Ustadz Abu Darda’',
      'Al-Ustadz Abdurrahman Al-kutawy',
    ],
  },
  {
    institution: 'Darul Hadits Fiyush, Yaman',
    names: [
      "Asy-Syaikh Dr. Abdullah bin Mar'i Al-Adani",
      "Asy-Syaikh Anis Al-Muhandis Al-Yafi'i",
      'Asy-Syaikh Basysyar Al-Adani',
      'Asy-Syaikh Abdul Hakim An-Nakhibi',
      'Asy-Syaikh Khalid Al-Hibsyi',
      'Asy-Syaikh Khalid Marjah',
      'Asy-Syaikh Ahmad Al-Barkani',
      'Asy-Syaikh Husain Al-Baraki',
      'Asy-Syaikh Dr. Ahmad Al-Makhrami',
      'Asy-Syaikh Dr. Ali Abdul Karim',
    ],
  },
];

function Teachers() {
  return (
    <section id='guru' className='pt-7xl flex flex-col'>
      <div className='flex flex-col gap-xl pb-5xl'>
        <ScrollReveal delay={0.1}>
          <span className='text-body-md font-normal lg:text-body-xl text-neutral-25'>
            GURU-GURU
          </span>
        </ScrollReveal>

        <ScrollReveal delay={0.2}>
          <h2 className='text-display-md font-semibold lg:text-display-lg'>
            Para Guru yang Diambil Ilmunya
          </h2>
        </ScrollReveal>

        <ScrollReveal delay={0.3}>
          <p className='text-body-sm font-normal lg:text-body-lg text-neutral-400'>
            Nama-nama guru yang menjadi tempat menimba ilmu selama perjalanan
            pendidikan di Indonesia dan Yaman.
          </p>
        </ScrollReveal>
      </div>

      <div className='grid grid-cols-1 md:grid-cols-2 md:gap-xl'>
        {teachers.map((teacher, index) => (
          <article
            key={teacher.institution}
            className='flex flex-col gap-xl bg-neutral-950 border border-neutral-800 rounded-xl p-3xl'
          >
            <ScrollReveal delay={0.1}>
              <h3 className='text-body-xl font-semibold lg:text-display-xs'>
                {teacher.institution}
              </h3>
            </ScrollReveal>

            <ul className='flex flex-col'>
              {teacher.names.map((name) => (
                <li
                  key={name}
                  className='border-b border-neutral-800 py-md text-body-sm font-normal lg:text-body-lg text-neutral-200 last:border-b-0'
                >
                  <ScrollReveal delay={0.2}>{name}</ScrollReveal>
                </li>
              ))}
            </ul>

            {index === 0 && (
              <ScrollReveal delay={0.2}>
                <div className='hidden md:block bg-neutral-900 py-sm px-md italic rounded-lg'>
                  <AnimatedQuote />
                </div>
              </ScrollReveal>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}

export default Teachers;
