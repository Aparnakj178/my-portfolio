// Edit your projects here. Both pages read from this list.
// To add one: put a 1280x800 screenshot in img/ and add a line.
// role = your contribution. tech = technologies used. Both are optional.
// card: true = large preview in Selected Works, in this order. It also needs a 1920x1200 img/NAME-large.jpg.
// top: true = row in the home page list.
const PROJECTS = [
  { name: 'TRIOSME', about: 'Supplier of POS systems, receipt printers and barcode scanners in Dubai, UAE', url: 'https://triosme.com/', img: 'triosme', role: 'WordPress website development', tech: ['WordPress', 'Elementor Pro', 'WooCommerce'], card: true },
  { name: 'Marlowes Capital', about: 'Independent investment and advisory platform for energy and infrastructure', url: 'https://www.marlowescapital.com/', img: 'marlowes', role: 'WordPress website development', tech: ['WordPress', 'Elementor'], card: true },
  { name: 'SecureNodes', about: 'Cyber security company in Dubai, UAE', url: 'https://securenodes.co/', img: 'securenodes', role: 'WordPress website development', tech: ['WordPress', 'Elementor'], card: true },
  { name: 'Athlene Sports', about: 'Online store for badminton, cricket, football and other sports gear', url: 'https://athlenesports.com/', img: 'athlene', role: 'Website development', tech: ['Shopify'], card: true },
  { name: 'Omkar Ananta', about: 'Luxury apartments by Omkar Group in Bareja, Ahmedabad', url: 'https://www.omkarananta.com/', img: 'omkar', role: 'Website development', tech: ['HTML', 'CSS', 'JavaScript', 'jQuery', 'Bootstrap'], card: true },
  { name: 'Elements', about: 'Branding and advertising agency', url: 'https://www.wetheelements.com/', img: 'elements', role: 'Website development', tech: ['HTML', 'CSS', 'JavaScript', 'jQuery'] },
  { name: 'Planet Nesto', about: 'Multi-brand appliance and electronics store', url: 'https://planetnesto.com/', img: 'planetnesto', top: true },
  { name: 'Nesta Immigration', about: 'Licensed immigration adviser, New Zealand', url: 'https://nestaimmigration.co.nz/', img: 'nesta', top: true },
  { name: 'Faraja Hospitality', about: 'Hospitality consulting and management', url: 'https://www.thefarajahospitality.com/', img: 'faraja', top: true },
  { name: 'Kerala Village', about: 'Resort apartments in Shahapur', url: 'https://keralavillage.in/', img: 'keralavillage', top: true },
  { name: 'Heavens Preschool', about: 'Preschool network', url: 'https://heavenspreschool.com/', img: 'heavens', top: true },
  { name: 'Bestway', about: 'Business setup and visa services, UAE', url: 'https://www.bestwayuae.com/', img: 'bestway' },
  { name: 'Emirates Packaging', about: 'Custom packaging manufacturer, UAE', url: 'https://empack.ae/', img: 'empack' },
  { name: 'Maktoob Media', about: 'Independent news outlet', url: 'https://maktoobmedia.com/', img: 'maktoob' },
  { name: 'DataHex', about: 'AI product studio, Calicut', url: 'https://datahex.co/', img: 'datahex' },
  { name: 'Moonhive', about: 'Enterprise AI and data platforms', url: 'https://moonhive.in/', img: 'moonhive' },
];

// Shown as a plain list. Add a url to make one clickable.
const ALSO = [
  { name: 'Al Maha BCC', about: 'almahabcc.ae' },
  { name: 'The Elixir Grande', about: 'theelixirgrande.com' },
  { name: 'SkyOffice360', about: 'skyoffice360.com' },
];

const SKILLS = ['WordPress', 'Elementor Pro', 'WooCommerce', 'ACF', 'PHP', 'JavaScript', 'HTML', 'CSS', 'React', 'Tailwind CSS', 'MySQL'];

// Your photo: save a cut-out PNG as img/photo.png and write 'img/photo.png' here.
const PHOTO = '';

// Your GitHub profile link, for example 'https://github.com/yourname'.
// The GitHub buttons appear on both pages once this is filled in.
const GITHUB = '';
