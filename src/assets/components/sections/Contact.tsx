import {
  Mail,
  MessageCircle,
  ArrowUpRight,
  MessageSquare,
  MessageSquareText,
} from 'lucide-react';

import ScrollReveal from '../ui/ScrollReveal';

const contactItems = [
  {
    label: 'WhatsApp',
    value: '+62 8xx-xxxx-xxxx',
    href: 'https://wa.me/6282349401784?text=Assalamu%27alaikum%20warahmatullahi%20wabarakatuh.%0A%0ASaya%20ingin%20menghubungi%20Ustaz%20Abul%20Mundzir%20Abdurrahman%20Alisi.%20Mohon%20izin%20untuk%20menyampaikan%20keperluan%20saya%20melalui%20WhatsApp%20ini.%0A%0AJazakallahu%20khairan.',
    icon: MessageCircle,
    icon: MessageCircle,
  },
  {
    label: 'Email',
    value: 'abulmundzirabdurrahman...',
    href: 'mailto:abulmundzirabdurrahman@gmail.com',
    icon: Mail,
  },
  {
    label: 'Media Dakwah',
    value: 'Pelajar Fiyoosh',
    href: 'https://whatsapp.com/channel/0029VbAcZ1k6WaKsfQ3QdN10',
    icon: MessageSquare,
  },
  {
    label: 'LinkedIn',
    value: 'Abdur Rahman',
    href: 'https://www.linkedin.com/in/abdur-rahman-b42367200/',
    icon: MessageSquareText,
  },
];

function Contact() {
  return (
    <section id='kontak' className='relative flex flex-col pt-7xl'>
      <div className='flex flex-col gap-xl pb-5xl'>
        <ScrollReveal delay={0.1}>
          <span className='text-body-md font-normal text-neutral-25 lg:text-body-xl'>
            INFORMASI KONTAK
          </span>
        </ScrollReveal>

        <ScrollReveal delay={0.2}>
          <h2 className='text-display-md font-semibold lg:text-display-lg'>
            Terhubung dan Bersilaturahmi
          </h2>
        </ScrollReveal>

        <ScrollReveal delay={0.3}>
          <p className='text-body-sm font-normal text-neutral-400 lg:text-body-lg'>
            Untuk informasi lebih lanjut, keperluan komunikasi, atau menjalin
            silaturahmi, silakan hubungi melalui kanal berikut.
          </p>
        </ScrollReveal>
      </div>

      <div className='grid grid-cols-1 gap-lg md:grid-cols-2'>
        {contactItems.map((item) => {
          const Icon = item.icon;

          return (
            <ScrollReveal delay={0.4} key={item.label}>
              <a
                href={item.href}
                className='group flex items-center justify-between gap-lg rounded-xl border border-neutral-800 bg-neutral-950/70 p-4xl transition-colors duration-300 hover:border-neutral-600'
              >
                <div className='flex items-center gap-xl'>
                  <div className='flex size-12 shrink-0 items-center justify-center rounded-lg border border-neutral-800 text-neutral-300'>
                    <Icon size={22} strokeWidth={1.5} aria-hidden='true' />
                  </div>

                  <div className='flex min-w-0 flex-col gap-xs'>
                    <span className='text-body-sm text-neutral-400'>
                      {item.label}
                    </span>

                    <span className='truncate text-body-md font-medium text-neutral-25'>
                      {item.value}
                    </span>
                  </div>
                </div>

                <ArrowUpRight
                  size={20}
                  strokeWidth={1.5}
                  className='shrink-0 text-neutral-500 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-neutral-25'
                  aria-hidden='true'
                />
              </a>
            </ScrollReveal>
          );
        })}
      </div>
    </section>
  );
}

export default Contact;
