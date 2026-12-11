export interface FaqItem { q: string; a: string }
export const faq: FaqItem[] = [
  { q: 'Is this QR code generator really free?', a: 'Yes. There is no sign-up, no watermark and no limit on how many codes you make.' },
  { q: 'Do the QR codes expire?', a: 'No. The code holds your data directly, so it works as long as the link or text inside it is still valid.' },
  { q: 'How do I make a QR code for WiFi?', a: 'Open the WiFi tab, enter the network name and password, choose the security type, and download the code. Phones can scan it to join the network.' },
  { q: 'Is my data uploaded anywhere?', a: 'No. Everything is generated in your browser.' },
];
