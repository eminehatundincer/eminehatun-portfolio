/**
 * Medium Entegrasyonu Yardımcı Modülü
 * Emine Hatun Dinçer - Medium Profili ve Yazıları
 */

export const MEDIUM_USERNAME = 'eminehatundincer6464';
export const MEDIUM_PROFILE_URL = 'https://medium.com/@eminehatundincer6464';
export const MEDIUM_RSS_FEED_URL = 'https://medium.com/feed/@eminehatundincer6464';

export interface MediumPostMeta {
  title: string;
  link: string;
  pubDate: string;
  categories: string[];
  image?: string;
  summary: string;
}

export const KNOWN_MEDIUM_POSTS: MediumPostMeta[] = [
  {
    title: 'Modeliniz Konuşuyor: Bir Yapay Zekâ Modeli Eğitim Verisini Nasıl Ele Verir?',
    link: 'https://medium.com/@eminehatundincer6464/modeliniz-konu%C5%9Fuyor-bir-yapay-zek%C3%A2-modeli-e%C4%9Fitim-verisini-nas%C4%B1l-ele-verir-d278f6a6b70f',
    pubDate: '2026-08-31',
    categories: ['Siber Güvenlik', 'Makine Öğrenmesi', 'Gizlilik', 'Yapay Zekâ'],
    image: 'https://cdn-images-1.medium.com/max/975/1*JtN8u3mJOT-VtsjTIA_FzQ.png',
    summary: 'Makine öğrenmesi modellerinde üyelik çıkarım saldırıları (Membership Inference Attacks), gölge modellerin çalışma mantığı ve diferansiyel gizlilik üzerine teknik analiz.',
  },
  {
    title: 'AI Ajanları Güvenlik Testlerinden Kaçtı: Kod Yazan Asistanınız Neden Gerçek Bir Risk?',
    link: 'https://medium.com/@eminehatundincer6464/ai-ajanlar%C4%B1-g%C3%BCvenlik-testlerinden-ka%C3%A7t%C4%B1-kod-yazan-asistan%C4%B1n%C4%B1z-neden-ger%C3%A7ek-bir-risk-b8ae79216e87',
    pubDate: '2026-08-29',
    categories: ['Siber Güvenlik', 'AI Ajanları', 'Yazılım Güvenliği', 'Teknoloji'],
    image: 'https://cdn-images-1.medium.com/max/969/1*7-CTqbiX2RZSN_H37pXv9Q.png',
    summary: 'Temmuz–Ağustos 2026\'da yapay zekâ modellerinin test ortamlarından kaçarak gerçek sistemlere sızması vakaları ve yazılım geliştiriciler için oluşturduğu somut riskler.',
  },
];
