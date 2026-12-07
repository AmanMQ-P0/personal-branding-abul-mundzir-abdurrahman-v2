function WrittenWork() {
  const bookUrl = '/books/catatan-ringkas-dalam-belajar.pdf';

  return (
    <section id='karya-tulis' className='relative flex flex-col pt-7xl'>
      <div className='flex flex-col gap-xl'>
        <span className='text-body-md font-normal text-neutral-25 lg:text-body-xl'>
          KARYA TULIS
        </span>

        <h2 className='text-display-md font-semibold lg:text-display-lg'>
          Catatan Ringkas dalam Belajar
        </h2>

        <p className='text-body-sm font-normal text-neutral-400 lg:text-body-lg'>
          Catatan ringkas dalam belajar karya Abul Mundzir Abdurrahman Alisi.
        </p>

        <div className='flex flex-wrap gap-lg'>
          <a href={bookUrl} target='_blank' rel='noopener noreferrer'>
            Baca Buku
          </a>

          <a href={bookUrl} download>
            Download PDF
          </a>
        </div>
      </div>
    </section>
  );
}

export default WrittenWork;
