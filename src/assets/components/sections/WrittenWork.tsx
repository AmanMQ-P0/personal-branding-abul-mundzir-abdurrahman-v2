import bookCover from '../../images/img-catatan-ringkas-dalam-belajar.jpg';

function WrittenWork() {
  const bookUrl = '/books/catatan-ringkas-dalam-belajar.pdf';

  return (
    <section id='karya-tulis' className='relative flex flex-col pt-7xl'>
      <div className='flex flex-col gap-xl'>
        <span className='text-body-md font-normal text-neutral-25 lg:text-body-xl'>
          KARYA TULIS
        </span>

        <div className='flex flex-col-reverse items-center md:flex-row md:items-stretch gap-4xl'>
          <div className='flex flex-col gap-xl'>
            <h2 className='text-display-md font-semibold lg:text-display-lg'>
              Catatan Ringkas dalam Belajar
            </h2>

            <div>
              <p>Judul</p>
              <p className='text-body-sm font-normal text-neutral-400 lg:text-body-lg'>
                Catatan ringkas dalam belajar.
              </p>
            </div>

            <div>
              <p>Penulis</p>
              <p className='text-body-sm font-normal text-neutral-400 lg:text-body-lg'>
                Abul Mundzir Abdurrahman Alisi.
              </p>
            </div>

            <div>
              <p>Deskripsi</p>
              <p className='text-body-sm font-normal text-neutral-400 lg:text-body-lg'>
                Catatan ringkas yang disusun oleh Abul Mundzir Abdurrahman
                Alisi, berisi pembahasan seputar keutamaan ilmu, metode belajar,
                tahapan menuntut ilmu, pengelolaan waktu, serta nasihat dan
                renungan bagi para penuntut ilmu. Semoga catatan ini dapat
                menjadi manfaat dan membantu dalam menapaki perjalanan menuntut
                ilmu.
              </p>
            </div>

            <div className='flex flex-wrap gap-lg'>
              <a
                href={bookUrl}
                target='_blank'
                rel='noopener noreferrer'
                className='text-neutral-300 hover:text-base-white transition-colors font-semibold text-body-lg'
              >
                Baca Buku
              </a>

              <a
                href={bookUrl}
                download
                className='text-neutral-300 hover:text-base-white transition-colors font-semibold text-body-lg'
              >
                Download PDF
              </a>
            </div>
          </div>

          <div className='border max-w-80 md:max-w-100 object-cover'>
            <img src={bookCover} alt='Cover Catatan Ringkas dalam Belajar' />
          </div>
        </div>
      </div>
    </section>
  );
}

export default WrittenWork;
