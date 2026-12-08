import { BookOpen, Download, ArrowUpRight } from 'lucide-react';

import bookCover from '../../images/img-catatan-ringkas-dalam-belajar.jpg';
import ScrollReveal from '../ui/ScrollReveal';

const bookUrl = '/books/catatan-ringkas-dalam-belajar.pdf';

const detailLabelClassName =
  'text-body-xs font-semibold tracking-wider text-neutral-500';

const detailValueClassName =
  'text-body-sm font-normal leading-relaxed text-neutral-400 lg:text-body-lg';

function WrittenWork() {
  return (
    <section id='karya-tulis' className='relative flex flex-col pt-7xl'>
      <div className='flex flex-col gap-5xl'>
        {/* Section Heading */}
        <div className='flex flex-col gap-xl'>
          <ScrollReveal delay={0.1}>
            <span className='text-body-md font-normal text-primary-200 lg:text-body-xl'>
              KARYA TULIS
            </span>
          </ScrollReveal>

          <ScrollReveal delay={0.2}>
            <h2 className='text-display-md font-semibold lg:text-display-lg'>
              Catatan Ringkas dalam Belajar
            </h2>
          </ScrollReveal>
        </div>

        {/* Book Content */}
        <div className='grid grid-cols-1 items-center gap-5xl rounded-2xl border border-neutral-800 bg-neutral-950/40 p-xl md:grid-cols-[0.8fr_1.2fr] md:gap-7xl md:p-5xl lg:p-6xl'>
          {/* Book Cover */}
          <div className='mx-auto w-full max-w-80 md:max-w-100'>
            <div className='overflow-hidden rounded-xl border border-neutral-700 bg-neutral-900 shadow-2xl'>
              <ScrollReveal delay={0.1}>
                <img
                  src={bookCover}
                  alt='Cover Catatan Ringkas dalam Belajar'
                  className='block h-auto w-full object-cover transition-transform duration-500 hover:scale-[1.02]'
                />
              </ScrollReveal>
            </div>
          </div>

          {/* Book Information */}
          <div className='flex flex-col gap-4xl'>
            <div className='flex flex-col gap-sm'>
              <ScrollReveal delay={0.1}>
                <span className={detailLabelClassName}>PENULIS</span>
              </ScrollReveal>

              <ScrollReveal delay={0.2}>
                <p className='text-body-lg font-semibold text-neutral-25 lg:text-display-xs'>
                  Abul Mundzir Abdurrahman Alisi
                </p>
              </ScrollReveal>
            </div>

            <div className='h-px w-full bg-neutral-800' />

            <div className='flex flex-col gap-md'>
              <ScrollReveal delay={0.1}>
                <span className={detailLabelClassName}>DESKRIPSI</span>
              </ScrollReveal>

              <ScrollReveal delay={0.2}>
                <p className={detailValueClassName}>
                  Catatan ringkas yang disusun oleh Abul Mundzir Abdurrahman
                  Alisi, berisi pembahasan seputar keutamaan ilmu, metode
                  belajar, tahapan menuntut ilmu, pengelolaan waktu, serta
                  nasihat dan renungan bagi para penuntut ilmu. Semoga catatan
                  ini dapat menjadi manfaat dan membantu dalam menapaki
                  perjalanan menuntut ilmu.
                </p>
              </ScrollReveal>
            </div>

            {/* Action Buttons */}
            <ScrollReveal delay={0.3}>
              <div className='flex flex-wrap items-center gap-lg pt-md'>
                <a
                  href={bookUrl}
                  target='_blank'
                  rel='noopener noreferrer'
                  className='inline-flex items-center gap-sm rounded-lg bg-primary-400 px-2xl py-lg text-body-sm font-semibold text-base-white transition-colors duration-300 hover:bg-primary-300'
                >
                  <BookOpen size={18} aria-hidden='true' />
                  Baca Buku
                  <ArrowUpRight size={16} aria-hidden='true' />
                </a>

                <a
                  href={bookUrl}
                  download
                  className='inline-flex items-center gap-sm rounded-lg border border-neutral-700 px-2xl py-lg text-body-sm font-semibold text-neutral-300 transition-colors duration-300 hover:border-neutral-500 hover:bg-neutral-900 hover:text-base-white'
                >
                  <Download size={18} aria-hidden='true' />
                  Download PDF
                </a>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}

export default WrittenWork;
