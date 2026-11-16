export const siteInfo = {
  name: 'Najla Haura Mumtazah',
  firstName: 'Najla',
  lastName: 'Mumtazah',
  title: 'Website Developer',
  subtitle: 'Flutter UI Developer',
  role: 'Website Developer • Flutter UI Developer',
  location: 'Karawang, West Java, Indonesia',
  domicile: 'Karawang, Indonesia',
  birthPlace: 'Jakarta, Indonesia',
  birthDate: '27 October 2007',
  birthDateISO: '2007-10-27',
  education: 'D4 Teknologi Rekayasa Perangkat Lunak, Politeknik IDN Bogor',
  email: 'najlahaura27@gmail.com',
  emailMailto: 'mailto:najlahaura27@gmail.com',
  github: 'https://github.com/Najla-cloud27',
  linkedin: 'https://www.linkedin.com/in/najla-haura-mumtazah-907564373/',
  whatsapp: 'https://wa.me/6285182879771',
  whatsappDisplay: '+62 851-8287-9771',
  cv: '../assets/documents/certificates/cv/Cv_ATS_Najla_Haura_Mumtazah (2).pdf',
};

export const cvUrl = new URL(
  '../assets/documents/certificates/cv/Cv_ATS_Najla_Haura_Mumtazah (2).pdf',
  import.meta.url
).href;

export const profileImg = new URL('../assets/profile/najla-profile.jpeg', import.meta.url).href;

/**
 * Age is calculated from the birth date every time the page is opened,
 * so it always stays accurate without manual updates.
 */
export function getAge(reference = new Date()) {
  const [year, month, day] = siteInfo.birthDateISO.split('-').map(Number);
  let age = reference.getFullYear() - year;
  const hasHadBirthday =
    reference.getMonth() + 1 > month ||
    (reference.getMonth() + 1 === month && reference.getDate() >= day);
  if (!hasHadBirthday) age -= 1;
  return age;
}

export const typingRoles = [
  'Web Developer',
  'Frontend Developer',
  'Backend Developer',
  'Flutter Developer',
  'Full Stack Developer',
];

export const navLinks = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#experience', label: 'Experience' },
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Projects' },
  { href: '#certificates', label: 'Certificates' },
  { href: '#contact', label: 'Contact' },
];
