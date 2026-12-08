import { BookOpen } from 'lucide-react';

import ScrollReveal from '../ui/ScrollReveal';

const bookGroups = [
  {
    institution: "Ma'had As-Sunnah Makassar",
    period: '2018–2019',
    books: [
      {
        title: 'Al-Ushul min ‘Ilmil Ushul',
        author: 'Muhammad bin Shalih Al-‘Utsaimin',
      },
      {
        title: 'Syarhul Waraqat fi Ushulil Fiqhi',
        author: 'Abdullah bin Shalih Al-Fauzan',
      },
      {
        title: 'Taisirul Wushul ila Qawa’idil Ushul wa Ma’aqidil Fushul',
        author: 'Abdullah bin Shalih Al-Fauzan',
      },
      {
        title:
          'Tuhfatul Mubtadi’ bi Syarhi Manzhumatil Baiquni fi ‘Ilmi Mushthalahil Hadits',
        author: 'Ali bin Ahmad Ar-Razihi',
      },
      {
        title:
          'Nuzhatun Nazhar fi Taudhihi Nukhbatil Fikar fi Mushthalahi Ahlil Atsar',
        author: 'Ahmad bin Ali bin Hajar Al-Asqalani',
      },
      {
        title: 'Bahtsul Hadits wal Hukmu ‘alaihi',
        author: 'Abur Rijal Ahmad bin Sa’id Al-Asyhabi',
      },
    ],
  },
  {
    institution: 'Masa Pandemi COVID-19',
    period: '2020',
    books: [
      {
        title: 'Al-Khulashah fi ‘Ilmil Faraidh',
        author: 'Nu’man bin Abdul Karim Al-Watr',
      },
      {
        title: 'Syarhu Ad-Durus Al-Muhimmah li ‘Ammatil ummah',
        author: 'Abdurrazzaq bin Abdul Muhsin Al-Badr',
      },
    ],
  },
  {
    institution: 'Darul Hadits Fiyush, Yaman',
    period: 'Tahun terakhir',
    books: [
      {
        title:
          'Tuhfatul Mubtadi’ bi Syarhi Manzhumatil Baiquni fi ‘Ilmi Mushthalahil Hadits',
        author: 'Ali bin Ahmad Ar-Razihi',
      },
      {
        title: 'Bahtsul Hadits wal Hukmu ‘alaihi',
        author: 'Abur Rijal Ahmad bin Sa’id Al-Asyhabi',
      },
      {
        title:
          'At-Ta’liqat Al-Bahiah ‘alal Fawaid Al-Jaliah fil Mabahits Al-Fardhiah',
        author: 'Yusuf bin Mathar Al-Muhammadi',
      },
      {
        title: 'Al-Mursyid Al-Wafi fil ‘Arudh wal Qawafi',
        author: 'Muhammad bin Hasan bin ‘Utsman',
      },
    ],
  },
];

function BooksTaught() {
  return (
    <section
      id='kitab'
      className='relative flex flex-col pt-7xl books-storm isolate overflow-hidden'
    >
      {/* Background Effects */}
      <div className='storm-rain' aria-hidden='true' />

      {/* Section Content */}
      <div className='relative z-10 flex flex-col'>
        {/* Section Header */}
        <div className='flex flex-col gap-xl pb-5xl'>
          <ScrollReveal delay={0.1}>
            <span className='text-body-md font-normal text-neutral-25 lg:text-body-xl'>
              KITAB-KITAB YANG PERNAH DIAJARKAN
            </span>
          </ScrollReveal>

          <ScrollReveal delay={0.2}>
            <h2 className='text-display-md font-semibold lg:text-display-lg'>
              Karya-Karya yang Pernah Dipelajari Bersama
            </h2>
          </ScrollReveal>

          <ScrollReveal delay={0.3}>
            <p className='text-body-sm font-normal text-neutral-400 lg:text-body-lg'>
              Berikut adalah kitab-kitab yang pernah diajarkan dalam perjalanan
              mengajar di Ma'had As-Sunnah Makassar dan Darul Hadits Fiyush,
              Yaman.
            </p>
          </ScrollReveal>
        </div>

        {/* Book Groups */}
        <div className='flex flex-col gap-5xl'>
          {bookGroups.map((group) => (
            <div key={group.institution} className='flex flex-col gap-xl'>
              {/* Group Header */}
              <div className='flex flex-wrap items-center justify-between gap-md'>
                <div className='flex flex-col gap-xs'>
                  <ScrollReveal delay={0.1}>
                    <h3 className='text-body-lg font-semibold lg:text-display-xs'>
                      {group.institution}
                    </h3>
                  </ScrollReveal>

                  <ScrollReveal delay={0.2}>
                    <p className='text-body-sm text-neutral-400'>
                      {group.period}
                    </p>
                  </ScrollReveal>
                </div>

                <ScrollReveal delay={0.2}>
                  <span className='rounded-full border border-neutral-700 px-lg py-xs text-body-xs text-neutral-300'>
                    {group.books.length} Kitab
                  </span>
                </ScrollReveal>
              </div>

              {/* Book Cards */}
              <div className='grid grid-cols-1 gap-lg md:grid-cols-2 lg:grid-cols-3'>
                {group.books.map((book) => (
                  <article
                    key={`${book.title}-${book.author}`}
                    className='flex flex-col gap-lg rounded-xl border border-neutral-800 bg-neutral-950/70 p-4xl transition-colors duration-300 hover:border-neutral-600'
                  >
                    <ScrollReveal delay={0.2}>
                      <BookOpen
                        size={24}
                        strokeWidth={1.5}
                        className='text-neutral-300'
                        aria-hidden='true'
                      />
                    </ScrollReveal>

                    <div className='flex flex-1 flex-col gap-sm'>
                      <ScrollReveal delay={0.3}>
                        <h4 className='text-body-md font-semibold text-neutral-25 lg:text-body-lg'>
                          {book.title}
                        </h4>
                      </ScrollReveal>

                      <ScrollReveal delay={0.4}>
                        <p className='text-body-sm text-neutral-400'>
                          {book.author}
                        </p>
                      </ScrollReveal>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default BooksTaught;
