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
        'Al-Imam Al-Hujjah Abu Bakr Syu’bah bin Ayyasy Al-Asadi Al-Kufi',
    },
  ],
};

function Qiraah() {
  return (
    <section
      id='qiraah'
      className='qiraah-night-sky relative isolate overflow-hidden border-2 border-blue-600 flex flex-col pt-7xl'
    >
      <div className='qiraah-moon' aria-hidden='true' />

      {/* Section Header */}
      <div className='flex flex-col gap-xl pb-5xl'>
        <span className='text-body-md font-normal lg:text-body-xl text-neutral-25'>
          QIRA'AH DAN TAJWID
        </span>
        <h2 className='text-display-md font-semibold lg:text-display-lg'>
          Sanad dan Ijazah Qira'ah
        </h2>
        <p className='text-body-sm font-normal lg:text-body-lg text-neutral-400'>
          Selama menempuh pendidikan di Darul Hadits Fiyush, beliau mempelajari
          qira'ah dan tajwid serta memperoleh sanad melalui guru dan pengajar
          qira'ah dan tajwid, Muhammad bin Ali bin Salim Al-Laudari. Beliau
          telah menyelesaikan setoran bacaan Al-Qur'an sebanyak 30 juz secara
          hafalan, dengan membaca qira'ah Imam Abu Bakr Ashim bin Abi Nujud
          Al-Kufi melalui Thariq Syathibiah, dengan dua jalur riwayat.
        </p>
      </div>

      <div className='flex flex-col gap-xl'>
        {/* Main Information */}
        <div className='flex gap-lg flex-col md:flex-row'>
          <div className='border-2 border-neutral-500 w-full flex-col justify-center items-center rounded-lg py-4xl px-xl'>
            <h3 className='text-body-lg font-bold lg:text-body-xl text-center'>
              Guru Qira'ah dan Tajwid
            </h3>
            <p className='text-body-sm font-normal lg:text-body-lg text-neutral-400 text-center'>
              {qiraahData.teacher}
            </p>
          </div>

          <div className='border-2 border-neutral-500 w-full flex flex-col justify-center items-center rounded-lg py-4xl px-xl'>
            <h3 className='text-body-lg font-bold lg:text-body-xl text-center'>
              Penyetoran Hafalan
            </h3>
            <p className='text-body-sm font-normal lg:text-body-lg text-neutral-400 text-center'>
              {qiraahData.memorization}
            </p>
          </div>
        </div>

        {/* Reading Information */}
        <div className='border-2 border-neutral-500 max-w-200 mx-auto w-full flex flex-col justify-center items-center rounded-lg py-4xl px-xl'>
          <h3 className='text-body-lg font-bold lg:text-body-x text-center'>
            Qira'ah yang Dibaca
          </h3>
          <p className='text-body-sm font-normal lg:text-body-lg text-neutral-400 text-center'>
            {qiraahData.reading}
          </p>
          <p className='text-body-sm font-normal lg:text-body-lg text-neutral-400'>
            {qiraahData.method}
          </p>
        </div>

        {/* Narration Cards */}
        <div className='flex gap-lg flex-col md:flex-row'>
          {qiraahData.narrations.map((narration) => (
            <article
              key={narration.title}
              className='border-2 border-neutral-500 w-full flex flex-col justify-center items-center rounded-lg py-4xl px-xl'
            >
              <h3 className='text-body-lg font-bold lg:text-body-xl text-center'>
                {narration.name}
              </h3>
              <p className='text-body-sm text-neutral-400 text-center'>
                {narration.title}
              </p>
              <p className='text-body-sm font-normal lg:text-body-lg text-neutral-400 text-center'>
                {narration.narrator}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Qiraah;
