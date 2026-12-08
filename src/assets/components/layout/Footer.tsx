import {
  Mail,
  MessageCircle,
  MessageSquare,
  MessageSquareText,
} from 'lucide-react';

const navigationLinks = [
  { label: 'Beranda', href: '#beranda' },
  { label: 'Tentang', href: '#tentang' },
  { label: 'Pendidikan', href: '#pendidikan' },
  { label: 'Keilmuan', href: '#keilmuan' },
  { label: 'Guru-Guru', href: '#guru' },
  { label: "Qira'ah", href: '#qiraah' },
  { label: 'Pengalaman Mengajar', href: '#pengalaman-mengajar' },
  { label: 'Kitab', href: '#kitab' },
  { label: 'Karya Tulis', href: '#karya-tulis' },
  { label: 'Kontak', href: '#kontak' },
];

const contactLinks = [
  {
    label: 'WhatsApp',
    href: 'https://wa.me/6282349401784?text=Assalamu%27alaikum%20warahmatullahi%20wabarakatuh.%0A%0ASaya%20ingin%20menghubungi%20Ustadz%20Abul%20Mundzir%20Abdurrahman%20Alisi.%20Mohon%20izin%20untuk%20menyampaikan%20keperluan%20saya%20melalui%20WhatsApp%20ini.%0A%0AJazakallahu%20khairan.',
    icon: MessageCircle,
  },
  {
    label: 'Email',
    href: 'mailto:abulmundzirabdurrahman@gmail.com',
    icon: Mail,
  },
  {
    label: 'Media Dakwah',
    href: 'https://whatsapp.com/channel/0029VbAcZ1k6WaKsfQ3QdN10',
    icon: MessageSquare,
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/abdur-rahman-b42367200/',
    icon: MessageSquareText,
  },
];

function Footer() {
  return (
    <footer className='max-w-360 mx-auto px-xl lg:px-20 xl:px-30 relative mt-7xl border-t border-neutral-800'>
      <div className='flex flex-col gap-5xl py-5xl'>
        {/* Identity */}
        <div className='flex flex-col gap-md'>
          <h2 className='text-display-xs font-semibold text-neutral-25'>
            Abul Mundzir{' '}
            <span className='block md:inline'>Abdurrahman Alisi</span>
          </h2>

          <p className='text-body-sm text-neutral-400 lg:text-body-md'>
            Mengenal perjalanan menuntut ilmu, bidang keilmuan, guru-guru, dan
            pengalaman mengajar.
          </p>
        </div>

        {/* Navigation and Contact */}
        <div className='grid grid-cols-1 gap-5xl sm:grid-cols-2'>
          <div className='flex flex-col gap-xl'>
            <h3 className='text-body-md font-semibold text-neutral-25'>
              Navigasi
            </h3>

            <div className='grid grid-cols-2 gap-lg'>
              {navigationLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className='text-body-sm text-neutral-400 transition-colors duration-300 hover:text-neutral-25'
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          <div className='flex flex-col gap-xl'>
            <h3 className='text-body-md font-semibold text-neutral-25'>
              Terhubung
            </h3>

            <div className='flex flex-col gap-lg'>
              {contactLinks.map((link) => {
                const Icon = link.icon;

                return (
                  <a
                    key={link.label}
                    href={link.href}
                    className='flex items-center gap-md text-body-sm text-neutral-400 transition-colors duration-300 hover:text-neutral-25'
                  >
                    <Icon size={18} strokeWidth={1.5} aria-hidden='true' />
                    {link.label}
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className='border-t border-neutral-800 pt-xl'>
          <p className='text-body-xs text-neutral-500'>
            © {new Date().getFullYear()} Abul Mundzir Abdurrahman Alisi. All
            rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
