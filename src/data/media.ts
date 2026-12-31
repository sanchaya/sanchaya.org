// Press coverage and honours, newest first, for /media/ and the homepage. Every entry needs a source we have read.
// Where the paper's own page could not be checked, `href` is the copy kept in our archive, which links to the original.
// `featured` puts an entry on the homepage.
export interface Coverage { date: string; outlet: { en: string; kn: string }; title: string; lang: 'en' | 'kn'; href: string; featured?: boolean; en: string; kn: string }
const DH = { en: 'Deccan Herald', kn: 'ಡೆಕ್ಕನ್ ಹೆರಾಲ್ಡ್' }, HINDU = { en: 'The Hindu', kn: 'ದಿ ಹಿಂದೂ' }, FEDERAL = { en: 'The Federal', kn: 'ದಿ ಫೆಡರಲ್' }, PV = { en: 'Prajavani', kn: 'ಪ್ರಜಾವಾಣಿ' };
export const coverage: Coverage[] = [
  { date: '2026-11-05', outlet: DH, title: 'From keyboards to AI: How Kannada is fighting for its place in digital age', lang: 'en', href: 'https://www.deccanherald.com/india/karnataka/kannada-at-digital-crossroads-4207816',
    en: 'On Kannada in the digital age, with Omshivaprakash H L, who works with Sanchaya and Servants of Knowledge.', kn: 'ಡಿಜಿಟಲ್ ಯುಗದಲ್ಲಿ ಕನ್ನಡದ ಸ್ಥಿತಿಗತಿ. ಸಂಚಯ ಮತ್ತು ಸರ್ವೆಂಟ್ಸ್ ಆಫ್ ನಾಲೆಡ್ಜ್‌ನ ಓಂಶಿವಪ್ರಕಾಶ್ ಎಚ್.ಎಲ್ ಅವರ ಮಾತುಗಳೊಂದಿಗೆ.' },
  { date: '2026-11-02', outlet: DH, title: 'Want to explore Karnataka’s history? This interactive digital atlas takes you from 269 BC to 1973', lang: 'en', href: 'https://www.deccanherald.com/india/karnataka/want-to-explore-karnatakas-history-this-interactive-digital-atlas-takes-you-from-269-bc-to-1973-4203749', featured: true,
    en: 'On our Karnataka Historical Atlas.', kn: 'ನಮ್ಮ ‘ಕರ್ನಾಟಕ ಇತಿಹಾಸ ಭೂಪಟ’ದ ಬಗ್ಗೆ.' },
  { date: '2026-11-01', outlet: { en: 'Urban Acres', kn: 'ಅರ್ಬನ್ ಏಕರ್ಸ್' }, title: 'Karnataka Historical Atlas Turns Heritage Into a Public Map', lang: 'en', href: 'https://urbanacres.in/karnataka-historical-atlas-turns-heritage-into-a-public-map/',
    en: 'On the same atlas, its sources and its open data.', kn: 'ಅದೇ ಭೂಪಟ, ಅದರ ಆಕರಗಳು ಮತ್ತು ಮುಕ್ತ ದತ್ತಾಂಶದ ಬಗ್ಗೆ.' },
  { date: '2023-01-18', outlet: FEDERAL, title: 'How German missionary Rev Ferdinand Kittel came back to life in a new font in Karnataka', lang: 'en', href: 'https://thefederal.com/the-eighth-column/how-german-missionary-rev-ferdinand-kittel-came-back-to-life-in-a-new-font-in-karnataka',
    en: 'On the Karnata F. Kittel font.', kn: 'ಕರ್ಣಾಟ ಎಫ್. ಕಿಟೆಲ್ ಫಾಂಟ್ ಬಗ್ಗೆ.' },
  { date: '2021-08-28', outlet: DH, title: 'Digital repository of literature', lang: 'en', href: 'https://www.deccanherald.com/india/karnataka/digital-repository-of-literature-1024570.html',
    en: 'On how Sanchaya began, and on scanning Kannada books with volunteers.', kn: 'ಸಂಚಯ ಹುಟ್ಟಿದ ಬಗೆ ಮತ್ತು ಸ್ವಯಂಸೇವಕರೊಂದಿಗೆ ಕನ್ನಡ ಪುಸ್ತಕಗಳ ಡಿಜಿಟಲೀಕರಣದ ಬಗ್ಗೆ.' },
  { date: '2021-06-21', outlet: FEDERAL, title: 'How Bengaluru techies are saving Kannada literature', lang: 'en', href: 'https://thefederal.com/the-eighth-column/how-bengaluru-techies-are-saving-kannada-literature', featured: true,
    en: 'On Sanchaya’s path from Vachana Sanchaya to Pustaka Sanchaya and book digitisation.', kn: 'ವಚನ ಸಂಚಯದಿಂದ ಪುಸ್ತಕ ಸಂಚಯ ಮತ್ತು ಪುಸ್ತಕಗಳ ಡಿಜಿಟಲೀಕರಣದವರೆಗಿನ ಸಂಚಯದ ಹಾದಿ.' },
  { date: '2021-02-26', outlet: { en: 'The News Minute', kn: 'ದಿ ನ್ಯೂಸ್ ಮಿನಿಟ್' }, title: 'For forgotten Kannada literature, these groups are turning into digital saviours', lang: 'en', href: 'https://www.thenewsminute.com/karnataka/forgotten-kannada-literature-these-groups-are-turning-digital-saviours-144223',
    en: 'On Sanchaya, Sanchi and Ruthumana, and why digitisation matters.', kn: 'ಸಂಚಯ, ಸಂಚಿ ಮತ್ತು ಋತುಮಾನದ ಕೆಲಸ, ಡಿಜಿಟಲೀಕರಣದ ಅಗತ್ಯದ ಬಗ್ಗೆ.' },
  { date: '2017-04-27', outlet: { en: 'The New Indian Express', kn: 'ದಿ ನ್ಯೂ ಇಂಡಿಯನ್ ಎಕ್ಸ್‌ಪ್ರೆಸ್' }, title: 'Ancient Kannada lives online', lang: 'en', href: '/archive/ancient-kannada-lives-online/',
    en: 'On Vachana Sanchaya and the people behind it.', kn: 'ವಚನ ಸಂಚಯ ಮತ್ತು ಅದನ್ನು ಕಟ್ಟಿದವರ ಬಗ್ಗೆ.' },
  { date: '2015-02-01', outlet: HINDU, title: 'Techies to help make digitised Kannada books accessible', lang: 'en', href: '/archive/techies-to-help-make-digitised-kannada-books-accessible/',
    en: 'On Samooha Sanchaya, where volunteers wrote the titles of 2,133 digitised books in Kannada script.', kn: '2,133 ಡಿಜಿಟಲ್ ಪುಸ್ತಕಗಳ ಹೆಸರುಗಳನ್ನು ಸಮುದಾಯವೇ ಕನ್ನಡ ಲಿಪಿಗೆ ತಂದ ಸಮೂಹ ಸಂಚಯದ ಬಗ್ಗೆ.' },
  { date: '2015-01-26', outlet: { en: 'Vijaya Karnataka', kn: 'ವಿಜಯ ಕರ್ನಾಟಕ' }, title: 'ಅಂತರ್ಜಾಲದಲ್ಲಿ ನೀವೂ ಕನ್ನಡಕ್ಕಾಗಿ ಕೈಯೆತ್ತಬಹುದು', lang: 'kn', href: '/archive/ಅಂತರ್ಜಾಲದಲ್ಲಿ-ನೀವೂ-ಕನ್ನಡ/',
    en: 'On joining the work for Kannada through Samooha Sanchaya.', kn: 'ಸಮೂಹ ಸಂಚಯದ ಮೂಲಕ ಕನ್ನಡದ ಕೆಲಸದಲ್ಲಿ ಕೈಜೋಡಿಸುವ ಬಗ್ಗೆ.' },
  { date: '2014-12-23', outlet: { en: 'The Economic Times', kn: 'ದಿ ಎಕನಾಮಿಕ್ ಟೈಮ್ಸ್' }, title: 'Now read ‘Vachanas’ online', lang: 'en', href: '/archive/now-read-vachanas-online/',
    en: 'On how Vachana Sanchaya saves researchers months of reading.', kn: 'ವಚನ ಸಂಚಯ ಸಂಶೋಧಕರ ತಿಂಗಳುಗಳ ಓದನ್ನು ಉಳಿಸುವ ಬಗ್ಗೆ.' },
  { date: '2014-10-25', outlet: HINDU, title: 'Basavakalyan Development Board to support online Vachana research tool', lang: 'en', href: '/archive/basavakalyan-development-board-to-support-online-vachana-research-tool/',
    en: 'On the board’s decision to support Vachana Sanchaya.', kn: 'ವಚನ ಸಂಚಯಕ್ಕೆ ಬೆಂಬಲ ನೀಡುವ ಬಸವಕಲ್ಯಾಣ ಅಭಿವೃದ್ಧಿ ಮಂಡಳಿಯ ನಿರ್ಧಾರದ ಬಗ್ಗೆ.' },
  { date: '2014-03-18', outlet: { en: 'Global Voices', kn: 'ಗ್ಲೋಬಲ್ ವಾಯ್ಸಸ್' }, title: '11th Century Kannada Literature Available On Wikisource', lang: 'en', href: 'https://globalvoices.org/2014/03/18/11th-century-kannada-literature-available-on-wikisource/',
    en: 'On the vachanas moved to Unicode for Wikisource.', kn: 'ವಿಕಿಸೋರ್ಸ್‌ಗಾಗಿ ಯುನಿಕೋಡ್‌ಗೆ ತಂದ ವಚನಗಳ ಬಗ್ಗೆ.' },
  { date: '2014-03-04', outlet: HINDU, title: 'Vachana site gets more than 5 lakh hits', lang: 'en', href: '/archive/vachana-site-gets-more-than-5-lakh-hits/', featured: true,
    en: 'On the first months of Vachana Sanchaya, and plans for the Dasa and Sarvajna sites.', kn: 'ವಚನ ಸಂಚಯದ ಮೊದಲ ತಿಂಗಳುಗಳು, ದಾಸ ಮತ್ತು ಸರ್ವಜ್ಞ ತಾಣಗಳ ಯೋಜನೆ.' },
  { date: '2014-02-04', outlet: { en: 'Oneindia Kannada', kn: 'ಒನ್‌ಇಂಡಿಯಾ ಕನ್ನಡ' }, title: 'ವಚನಗಳ ಸಂಗ್ರಹ ಹೊತ್ತ ವಿಶಿಷ್ಟ ವೆಬ್ ತಾಣ', lang: 'kn', href: 'https://kannada.oneindia.com/news/karnataka/vachana-sanchaya-net-website-a-unique-collection-vachanas-081446.html',
    en: 'An introduction to Vachana Sanchaya.', kn: 'ವಚನ ಸಂಚಯದ ಪರಿಚಯ.' },
  { date: '2014-02-02', outlet: { en: 'Vartha Bharati', kn: 'ವಾರ್ತಾ ಭಾರತಿ' }, title: 'ಜಾಲತಾಣದಲ್ಲೀಗ ವಚನಗಳ ಅನುರಣನ', lang: 'kn', href: '/archive/ಜಾಲತಾಣದಲ್ಲೀಗ-ವಚನಗಳ-ಅನುರಣ/',
    en: 'On searching 20,930 vachanas in one place.', kn: '20,930 ವಚನಗಳನ್ನು ಒಂದೇ ಕಡೆ ಹುಡುಕುವ ಬಗ್ಗೆ.' },
  { date: '2014-01-30', outlet: PV, title: 'ಅನಿರ್ವಚನ, ಇ-ನಿರ್ವಚನ', lang: 'kn', href: 'https://www.prajavani.net/article/%E0%B2%85%E0%B2%A8%E0%B2%BF%E0%B2%B0%E0%B3%8D%E0%B2%B5%E0%B2%9A%E0%B2%A8-%E0%B2%87-%E0%B2%A8%E0%B2%BF%E0%B2%B0%E0%B3%8D%E0%B2%B5%E0%B2%9A%E0%B2%A8',
    en: 'On how Vachana Sanchaya came to be.', kn: 'ವಚನ ಸಂಚಯ ರೂಪುಗೊಂಡ ಬಗೆ.' },
  { date: '2014-01-20', outlet: PV, title: 'ಇ–ಮೇಲ್‌ ಮೂಲಕ ಪುಸ್ತಕ ರೂಪುಗೊಂಡ ಬಗೆ', lang: 'kn', href: '/archive/ವಚನ-ಸಂಚಯವನ್ನು-ಜನರಿಗೆ-ಪರಿ/',
    en: 'A report from the Dharwad literary festival, the first to introduce Vachana Sanchaya to readers.', kn: 'ಧಾರವಾಡ ಸಾಹಿತ್ಯ ಸಂಭ್ರಮದ ವರದಿ. ವಚನ ಸಂಚಯವನ್ನು ಓದುಗರಿಗೆ ಪರಿಚಯಿಸಿದ ಮೊದಲ ಪ್ರಕಟಣೆ.' },
  { date: '2012-08-30', outlet: { en: 'Samyukta Karnataka', kn: 'ಸಂಯುಕ್ತ ಕರ್ನಾಟಕ' }, title: 'ಅರಿವಿನ ಅಲೆಗಳು', lang: 'kn', href: '/archive/ಅರಿವಿನ-ಅಲೆಗಳು-ಸಂಯುಕ್ತ-ಕರ/',
    en: 'The paper began printing essays from our Arivina Alegalu e-book.', kn: 'ನಮ್ಮ ‘ಅರಿವಿನ ಅಲೆಗಳು’ ಇ-ಪುಸ್ತಕದ ಲೇಖನಗಳನ್ನು ಪತ್ರಿಕೆ ಪ್ರಕಟಿಸಲು ಆರಂಭಿಸಿತು.' },
];
// `to` names who received the honour, so that a personal one is never read as Sanchaya's.
export const awards = [
  { year: '2024', href: 'https://ramanashreesharanaawards.com/award-archives/2024-english/',
    en: { title: 'Ramanashree Sharana Uttejana Award', to: 'Awarded to Omshivaprakash H L', by: 'Akhila Bharata Sharana Sahitya Parishat and Ramanashree Pratishthana', text: 'For work in digitisation and language technology for Kannada. The citation names Sanchaya and Vachana Sanchaya.' },
    kn: { title: 'ರಮಣಶ್ರೀ ಶರಣ ಉತ್ತೇಜನ ಪ್ರಶಸ್ತಿ', to: 'ಪುರಸ್ಕೃತರು: ಓಂಶಿವಪ್ರಕಾಶ್ ಎಚ್.ಎಲ್', by: 'ಅಖಿಲ ಭಾರತ ಶರಣ ಸಾಹಿತ್ಯ ಪರಿಷತ್ತು ಮತ್ತು ರಮಣಶ್ರೀ ಪ್ರತಿಷ್ಠಾನ', text: 'ಕನ್ನಡದ ಡಿಜಿಟಲೀಕರಣ ಮತ್ತು ಭಾಷಾ ತಂತ್ರಜ್ಞಾನದ ಕೆಲಸಕ್ಕಾಗಿ. ಪ್ರಶಸ್ತಿಯ ಉಲ್ಲೇಖದಲ್ಲಿ ಸಂಚಯ ಮತ್ತು ವಚನ ಸಂಚಯದ ಹೆಸರಿದೆ.' } },
  { year: '2022', href: 'https://22in22.deccanherald.com/omshivaprakash-h-l',
    en: { title: 'DH Changemakers, 22 in 22', to: 'Named: Omshivaprakash H L', by: 'Deccan Herald', text: 'Chosen for tech advocacy. The profile, published on 22 December 2021, describes Pustaka Sanchaya.' },
    kn: { title: 'ಡಿಎಚ್ ಚೇಂಜ್‌ಮೇಕರ್ಸ್, 22 ಇನ್ 22', to: 'ಆಯ್ಕೆಯಾದವರು: ಓಂಶಿವಪ್ರಕಾಶ್ ಎಚ್.ಎಲ್', by: 'ಡೆಕ್ಕನ್ ಹೆರಾಲ್ಡ್', text: 'ತಂತ್ರಜ್ಞಾನದ ಪ್ರಸಾರಕ್ಕಾಗಿ ಆಯ್ಕೆ. 22 ಡಿಸೆಂಬರ್ 2021ರಂದು ಪ್ರಕಟವಾದ ಪರಿಚಯ ಲೇಖನದಲ್ಲಿ ಪುಸ್ತಕ ಸಂಚಯದ ವಿವರವಿದೆ.' } },
];
