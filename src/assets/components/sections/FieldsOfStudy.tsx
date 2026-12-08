import { ChevronDown } from 'lucide-react';

import ScrollReveal from '../ui/ScrollReveal';

const fieldsOfStudy = [
  {
    name: 'Ilmu Aqidah',
    description:
      "Ilmu yang membahas tentang keyakinan atau keimanan yang teguh dan pasti di dalam hati seorang Muslim tanpa keraguan sedikit pun, yang bersumber dari Al-Qur'an dan As-Sunnah.",
  },
  {
    name: 'Ilmu Tauhid',
    description:
      'Ilmu yang membahas tentang pengesaan Allah ta’ala, baik dalam nama, sifat, maupun perbuatan-Nya, dan bahwa tidak ada sesembahan yang berhak disembah kecuali Allah ta’ala.',
  },
  {
    name: 'Ilmu Fiqhi',
    description:
      "Ilmu yang membahas tentang hukum-hukum syariat yang bersifat praktis (amaliyah)—seperti tata cara ibadah dan muamalah—yang diambil dari dalil-dalil Al-Qur'an dan As-Sunnah.",
  },
  {
    name: 'Ilmu Ushulul Fiqhi',
    description:
      "Ilmu yang mempelajari metode, kaidah-kaidah, dan dalil-dalil umum yang digunakan untuk merumuskan hukum fiqhi dari Al-Qur'an dan As-Sunnah.",
  },
  {
    name: "Ilmu Al-Qawa'id Al-Fiqhiah",
    description:
      'Ilmu yang mempelajari prinsip-prinsip umum hukum Islam yang bersifat menyeluruh (kulliyyah), yang merangkum ratusan bahkan ribuan masalah fiqih yang serupa ke dalam satu rumusan kalimat yang ringkas dan padat.',
  },
  {
    name: 'Ilmu Ushulut Tafsir',
    description:
      "Ilmu yang mempelajari kaidah-kaidah, metode, dan prinsip dasar yang digunakan sebagai pedoman untuk memahami Al-Qur'an serta menjelaskan makna-makna yang terkandung di dalamnya dengan benar.",
  },
  {
    name: 'Ilmu Mushthalahul Hadits',
    description:
      'Ilmu yang mempelajari kaidah-kaidah untuk mengetahui kondisi sanad (rantai perawi) dan matan (redaksi/isi) suatu hadits, guna menentukan apakah hadits tersebut dapat diterima (maqbul) atau harus ditolak (mardud).',
  },
  {
    name: 'Ilmu Takhrij Al-Hadits',
    description:
      'Ilmu yang mempelajari metode atau tata cara untuk menelusuri dan menemukan asal-usul suatu hadits di dalam kitab-kitab sumber aslinya (mashadirul ashliyyah), lengkap dengan sanad (rantai perawi) dan matan (redaksinya).',
  },
  {
    name: 'Ilmu Nahwu',
    description:
      'Ilmu yang mempelajari kaidah-kaidah untuk mengetahui status hukum harakat akhir dari setiap kata dalam kalimat bahasa Arab, serta cara menyusun kata-kata tersebut agar membentuk kalimat yang sempurna (kalam).',
  },
  {
    name: 'Ilmu Sharaf',
    description:
      'Ilmu yang mempelajari perubahan bentuk kata atau asal kata dalam bahasa Arab menjadi berbagai macam bentuk (tasrif) untuk menghasilkan makna-makna yang berbeda.',
  },
  {
    name: 'Ilmu Arudh',
    description:
      'Ilmu yang mempelajari kaidah-kaidah untuk mengetahui benar atau salahnya timbangan (wazan) syair Arab, serta untuk mendeteksi perubahan-perubahan yang terjadi di dalamnya.',
  },
  {
    name: 'Ilmu Al-Faraidh',
    description:
      "Ilmu yang mempelajari tata cara pembagian harta warisan peninggalan orang yang telah meninggal dunia kepada ahli waris yang berhak menerimanya, berdasarkan ketentuan yang telah ditetapkan dalam Al-Qur'an dan As-Sunnah.",
  },
  {
    name: 'Ilmu Tajwid',
    description:
      'Ilmu yang mempelajari tata cara membaca Al-Qur’an dengan baik dan benar, yaitu dengan cara mengeluarkan setiap huruf dari tempat keluarnya (makhraj) serta memberikan hak dan mustahak sifat yang melekat pada huruf tersebut.',
  },
];

function FieldsOfStudy() {
  return (
    <section id='keilmuan' className='pt-7xl'>
      <div className='flex flex-col gap-2xl'>
        <div className='flex flex-col gap-xl'>
          <ScrollReveal delay={0.1}>
            <span className='text-body-md font-normal lg:text-body-xl text-neutral-25'>
              BIDANG KEILMUAN
            </span>
          </ScrollReveal>

          <ScrollReveal delay={0.2}>
            <h2 className='text-display-md font-semibold lg:text-display-lg'>
              Ilmu-Ilmu yang Dipelajari
            </h2>
          </ScrollReveal>

          <ScrollReveal delay={0.3}>
            <p className='text-body-sm font-normal lg:text-body-lg text-neutral-400'>
              Berbagai disiplin ilmu agama dan bahasa Arab yang dipelajari
              selama perjalanan menuntut ilmu.
            </p>
          </ScrollReveal>
        </div>

        <div className='flex flex-col gap-sm'>
          {fieldsOfStudy.map((field, index) => (
            <ScrollReveal delay={0.2} key={field.name}>
              <details
                open={index === 0}
                className='group rounded-xl border border-neutral-800 bg-neutral-950/70 transition-colors hover:border-neutral-700 open:border-primary-200/40'
              >
                <summary className='flex cursor-pointer list-none items-center justify-between gap-xl p-xl text-body-md font-semibold marker:hidden lg:text-body-lg'>
                  {field.name}

                  <ChevronDown
                    size={20}
                    className='shrink-0 text-neutral-400 transition-transform duration-300 group-open:rotate-180'
                  />
                </summary>
                <ScrollReveal delay={0.2}>
                  <p className='px-xl pb-xl text-body-sm leading-relaxed text-neutral-400 lg:text-body-md'>
                    {field.description}
                  </p>
                </ScrollReveal>
              </details>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export default FieldsOfStudy;
