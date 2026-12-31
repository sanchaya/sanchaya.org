// The announcements on both homepages, in order. `wide` gives a full-width card. Remove an entry to take it down.
import fonts from './kuvempu-fonts.json';
export const announcements = [
  {
    href: '/karnata-kuvempu/', wide: true, specimens: Object.keys(fonts).map(name => `/kuvempu-fonts/${name.toLowerCase()}.png`),
    kn: { status: 'ಶೀಘ್ರದಲ್ಲಿ', title: 'ಕರ್ಣಾಟ ಕುವೆಂಪು ಫಾಂಟ್‌ಗಳು', text: 'ಹಂಪಿ ಕನ್ನಡ ವಿಶ್ವವಿದ್ಯಾಲಯದ ಕುವೆಂಪು ತಂತ್ರಾಂಶದ ಹದಿನೈದು ಅಕ್ಷರ ವಿನ್ಯಾಸಗಳು ಯುನಿಕೋಡ್ ರೂಪದಲ್ಲಿ ಬರಲಿವೆ. ಎಲ್ಲರ ಬಳಕೆಗೂ ಮುಕ್ತವಾಗಿರಲಿವೆ.', more: 'ಹದಿನೈದನ್ನೂ ನೋಡಿ' },
    en: { status: 'Coming soon', title: 'Karnata Kuvempu fonts', text: 'Fifteen Kannada typefaces from Kannada University, Hampi’s Kuvempu software are coming in Unicode, free for everyone to use.', more: 'See all fifteen' },
  },
  {
    href: '/projects/vachana-sanchaya/', wide: true, image: '/project-captures/vachana-sanchaya-new.webp',
    kn: { status: 'ಶೀಘ್ರದಲ್ಲಿ', title: 'ಹೊಸ ವಚನ ಸಂಚಯ', text: '253 ವಚನಕಾರರ 22,839 ವಚನಗಳು, ಹೊಸ ರೂಪದಲ್ಲಿ. ವಚನಗಳನ್ನು ಹುಡುಕಿ, ಓದಿ, ಪದಗಳ ಬಳಕೆಯನ್ನು ಅಧ್ಯಯನ ಮಾಡಿ.', more: 'ವಚನ ಸಂಚಯದ ಬಗ್ಗೆ' },
    en: { status: 'Coming soon', title: 'The new Vachana Sanchaya', text: '22,839 vachanas by 253 vachanakaras, in a new portal. Search and read them, and study how words are used.', more: 'About Vachana Sanchaya' },
  },
  {
    href: '/projects/kannada-oduga/', image: '/project-captures/kannada-oduga-desktop.webp',
    kn: { status: 'ಸಿದ್ಧವಾಗುತ್ತಿದೆ', title: 'ಕನ್ನಡ ಓದುಗ, ನಮ್ಮ ಒಸಿಆರ್ ಮಾದರಿ', text: 'ಮುದ್ರಿತ ಕನ್ನಡ ಪುಟಗಳನ್ನು ಹುಡುಕಬಹುದಾದ ಪಠ್ಯವಾಗಿಸಲು ಸಂಚಯ ತರಬೇತಿ ನೀಡುತ್ತಿರುವ ಚಿಕ್ಕ ಮಾದರಿ. ನಿಮ್ಮ ಬ್ರೌಸರ್‌ನಲ್ಲೇ ನಡೆಯುತ್ತದೆ.', more: 'ಈಗಲೇ ಪ್ರಯತ್ನಿಸಿ' },
    en: { status: 'In the making', title: 'Kannada Oduga, our OCR model', text: 'A small model Sanchaya is training to turn printed Kannada pages into searchable text. It runs inside your browser.', more: 'Try it early' },
  },
  {
    href: '/projects/bhasha-sanchaya/', image: '/project-captures/bhasha-sanchaya-desktop.webp',
    kn: { status: 'ಹೊಸತು', title: 'ಭಾಷಾ ಸಂಚಯ', text: 'ಜಗತ್ತಿನ 8,000ಕ್ಕೂ ಹೆಚ್ಚು ಭಾಷೆಗಳು ಮತ್ತು 14,000ಕ್ಕೂ ಹೆಚ್ಚು ಉಪಭಾಷೆಗಳ ನಕ್ಷೆ. ಪ್ರತಿ ಮಾಹಿತಿಗೂ ಆಕರದ ಉಲ್ಲೇಖವಿದೆ.', more: 'ನಕ್ಷೆಯನ್ನು ನೋಡಿ' },
    en: { status: 'New', title: 'Bhasha Sanchaya', text: 'A map of more than 8,000 of the world’s languages and 14,000 dialects, with a source for every fact.', more: 'See the map' },
  },
];
