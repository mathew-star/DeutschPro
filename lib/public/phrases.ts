/**
 * Interface text of the site in Malayalam, Turkish and Bosnian, keyed by the English text that the
 * pages show. `{name}`-style placeholders are filled by `phrase`. Generated from one list, so every
 * entry has all three languages; questions, stories and word lists stay German.
 */
import type { SiteLang } from "@/lib/public/site-langs";

type Entry = Record<Exclude<SiteLang, "en">, string>;

export const PHRASES = {
  Tests: { ml: "ടെസ്റ്റുകൾ", tr: "Testler", bs: "Testovi" },
  "General German test": { ml: "പൊതു ജർമ്മൻ ടെസ്റ്റ്", tr: "Genel Almanca testi", bs: "Opći test njemačkog" },
  "Profession tests": { ml: "പ്രൊഫഷൻ ടെസ്റ്റുകൾ", tr: "Meslek testleri", bs: "Testovi po zanimanjima" },
  "Nurse test": { ml: "നഴ്സ് ടെസ്റ്റ്", tr: "Hemşire testi", bs: "Test za medicinske sestre" },
  "Electrician test": { ml: "ഇലക്ട്രീഷ്യൻ ടെസ്റ്റ്", tr: "Elektrikçi testi", bs: "Test za električare" },
  Vocabulary: { ml: "വാക്കുകൾ", tr: "Kelimeler", bs: "Riječi" },
  "Everyday German": { ml: "ദൈനംദിന ജർമ്മൻ", tr: "Günlük Almanca", bs: "Svakodnevni njemački" },
  "German for nurses": {
    ml: "നഴ്സുമാർക്കുള്ള ജർമ്മൻ",
    tr: "Hemşireler için Almanca",
    bs: "Njemački za medicinske sestre",
  },
  "German for electricians": {
    ml: "ഇലക്ട്രീഷ്യൻമാർക്കുള്ള ജർമ്മൻ",
    tr: "Elektrikçiler için Almanca",
    bs: "Njemački za električare",
  },
  "German for mechanics": {
    ml: "മെക്കാനിക്കുകൾക്കുള്ള ജർമ്മൻ",
    tr: "Mekanikerler için Almanca",
    bs: "Njemački za mehaničare",
  },
  "All professions": { ml: "എല്ലാ പ്രൊഫഷനുകളും", tr: "Tüm meslekler", bs: "Sva zanimanja" },
  Practice: { ml: "പ്രാക്ടീസ്", tr: "Alıştırma", bs: "Vježba" },
  "Roadmap A1–C1": { ml: "റോഡ്മാപ്പ് A1–C1", tr: "Yol haritası A1–C1", bs: "Plan učenja A1–C1" },
  "Alphabet & numbers": { ml: "അക്ഷരമാലയും അക്കങ്ങളും", tr: "Alfabe ve sayılar", bs: "Abeceda i brojevi" },
  Reading: { ml: "വായന", tr: "Okuma", bs: "Čitanje" },
  Listening: { ml: "കേൾവി", tr: "Dinleme", bs: "Slušanje" },
  Grammar: { ml: "ഗ്രാമർ", tr: "Gramer", bs: "Gramatika" },
  "Daily practice": { ml: "ദിവസേനയുള്ള പ്രാക്ടീസ്", tr: "Günlük alıştırma", bs: "Dnevna vježba" },
  "B1 mock exam": { ml: "B1 മോക്ക് പരീക്ഷ", tr: "B1 deneme sınavı", bs: "B1 probni ispit" },
  "Say-it challenge": { ml: "Say-it ചലഞ്ച്", tr: "Söyleme yarışması", bs: "Izazov izgovora" },
  Community: { ml: "കമ്മ്യൂണിറ്റി", tr: "Topluluk", bs: "Zajednica" },
  Stories: { ml: "കഥകൾ", tr: "Hikâyeler", bs: "Priče" },
  "Write a story": { ml: "ഒരു കഥ എഴുതൂ", tr: "Hikâye yaz", bs: "Napišite priču" },
  "Your account": { ml: "നിങ്ങളുടെ അക്കൗണ്ട്", tr: "Hesabın", bs: "Vaš račun" },
  "How it works": { ml: "എങ്ങനെ പ്രവർത്തിക്കുന്നു", tr: "Nasıl çalışır", bs: "Kako funkcioniše" },
  "About us": { ml: "ഞങ്ങളെ കുറിച്ച്", tr: "Hakkımızda", bs: "O nama" },
  Privacy: { ml: "സ്വകാര്യത", tr: "Gizlilik", bs: "Privatnost" },
  Footer: { ml: "ഫൂട്ടർ", tr: "Alt bilgi", bs: "Podnožje" },
  "Something went wrong": { ml: "എന്തോ പ്രശ്നം സംഭവിച്ചു", tr: "Bir şeyler ters gitti", bs: "Nešto nije u redu" },
  "We couldn't load this page. It's usually temporary, so please try again.": {
    ml: "ഈ പേജ് ലോഡ് ചെയ്യാൻ കഴിഞ്ഞില്ല. സാധാരണ ഇത് താൽക്കാലികമാണ്, ദയവായി വീണ്ടും ശ്രമിക്കൂ.",
    tr: "Bu sayfa yüklenemedi. Genelde geçicidir, lütfen tekrar dene.",
    bs: "Nismo mogli učitati ovu stranicu. Obično je to privremeno, pa pokušajte ponovo.",
  },
  "Try again": { ml: "വീണ്ടും ശ്രമിക്കൂ", tr: "Tekrar dene", bs: "Pokušajte ponovo" },
  Error: { ml: "പിശക്", tr: "Hata", bs: "Greška" },
  "Error · ref {ref}": { ml: "പിശക് · ref {ref}", tr: "Hata · ref {ref}", bs: "Greška · ref {ref}" },
  "All vocabulary": { ml: "എല്ലാ വാക്കുകളും", tr: "Tüm kelimeler", bs: "Sve riječi" },
  "Take a test": { ml: "ഒരു ടെസ്റ്റ് എഴുതൂ", tr: "Bir test çöz", bs: "Uradite test" },
  "Vocabulary library": { ml: "വാക്കുകളുടെ ലൈബ്രറി", tr: "Kelime kütüphanesi", bs: "Biblioteka riječi" },
  "The German you actually use at work.": {
    ml: "ജോലിസ്ഥലത്ത് ശരിക്കും ഉപയോഗിക്കുന്ന ജർമ്മൻ.",
    tr: "İşte gerçekten kullandığın Almanca.",
    bs: "Njemački koji zaista koristite na poslu.",
  },
  "Start with everyday German, then dive into your trade. Every list includes pronunciation and example sentences. Free, no sign-up.":
    {
      ml: "ആദ്യം ദൈനംദിന ജർമ്മൻ, പിന്നെ നിങ്ങളുടെ ജോലിയുടേത്. ഓരോ ലിസ്റ്റിലും ഉച്ചാരണവും ഉദാഹരണ വാക്യങ്ങളും ഉണ്ട്. സൗജന്യം, സൈൻ അപ്പ് വേണ്ട.",
      tr: "Günlük Almancayla başla, sonra mesleğine geç. Her listede telaffuz ve örnek cümleler var. Ücretsiz, kayıt gerekmez.",
      bs: "Počnite sa svakodnevnim njemačkim, pa pređite na svoje zanimanje. Svaka lista ima izgovor i primjere rečenica. Besplatno, bez registracije.",
    },
  "Vocabulary is on its way": { ml: "വാക്കുകൾ ഉടൻ വരുന്നു", tr: "Kelimeler yolda", bs: "Riječi stižu uskoro" },
  "Word lists are being prepared. Check back shortly.": {
    ml: "വാക്കുകളുടെ ലിസ്റ്റുകൾ തയ്യാറാക്കുകയാണ്. കുറച്ചു കഴിഞ്ഞ് വീണ്ടും നോക്കൂ.",
    tr: "Kelime listeleri hazırlanıyor. Birazdan tekrar bak.",
    bs: "Liste riječi se pripremaju. Navratite uskoro.",
  },
  "{n} term": { ml: "{n} വാക്ക്", tr: "{n} kelime", bs: "{n} riječ" },
  "{n} terms": { ml: "{n} വാക്കുകൾ", tr: "{n} kelime", bs: "{n} riječi" },
  "General German": { ml: "പൊതു ജർമ്മൻ", tr: "Genel Almanca", bs: "Opći njemački" },
  "Everyday words and phrases for life and work in Germany — not tied to a single trade.": {
    ml: "ജർമ്മനിയിലെ ജീവിതത്തിനും ജോലിക്കും വേണ്ട ദൈനംദിന വാക്കുകളും വാചകങ്ങളും. ഏതെങ്കിലും ഒരു ജോലിക്ക് മാത്രമുള്ളതല്ല.",
    tr: "Almanya'da yaşam ve iş için günlük kelimeler ve ifadeler; tek bir mesleğe bağlı değil.",
    bs: "Svakodnevne riječi i izrazi za život i posao u Njemačkoj, nevezano za jedno zanimanje.",
  },
  General: { ml: "പൊതുവായത്", tr: "Genel", bs: "Opće" },
  Browse: { ml: "തുറക്കൂ", tr: "İncele", bs: "Pregledaj" },
  "German for {name}s": { ml: "{name} ജോലിക്കുള്ള ജർമ്മൻ", tr: "{name} için Almanca", bs: "Njemački: {name}" },
  "Take the {name} test": { ml: "{name} ടെസ്റ്റ് എഴുതൂ", tr: "{name} testini çöz", bs: "Uradite test: {name}" },
  "Take the graded {name} test": {
    ml: "സ്കോർ കിട്ടുന്ന {name} ടെസ്റ്റ് എഴുതൂ",
    tr: "Puanlı {name} testini çöz",
    bs: "Uradite ocijenjeni test: {name}",
  },
  "Take the general test": { ml: "പൊതു ടെസ്റ്റ് എഴുതൂ", tr: "Genel testi çöz", bs: "Uradite opći test" },
  "Take the graded general test": {
    ml: "സ്കോർ കിട്ടുന്ന പൊതു ടെസ്റ്റ് എഴുതൂ",
    tr: "Puanlı genel testi çöz",
    bs: "Uradite ocijenjeni opći test",
  },
  "We're adding {name} vocabulary now. Check back soon.": {
    ml: "{name} വാക്കുകൾ ഇപ്പോൾ ചേർത്തുകൊണ്ടിരിക്കുന്നു. ഉടൻ വീണ്ടും നോക്കൂ.",
    tr: "{name} kelimelerini şu anda ekliyoruz. Yakında tekrar bak.",
    bs: "Upravo dodajemo riječi za: {name}. Navratite uskoro.",
  },
  "We're adding general vocabulary now. Check back soon.": {
    ml: "പൊതുവായ വാക്കുകൾ ഇപ്പോൾ ചേർത്തുകൊണ്ടിരിക്കുന്നു. ഉടൻ വീണ്ടും നോക്കൂ.",
    tr: "Genel kelimeleri şu anda ekliyoruz. Yakında tekrar bak.",
    bs: "Upravo dodajemo opće riječi. Navratite uskoro.",
  },
  "General · Allgemein": { ml: "പൊതുവായത് · Allgemein", tr: "Genel · Allgemein", bs: "Opće · Allgemein" },
  "Core vocabulary for daily life and work in Germany — greetings, directions, workplace basics, and phrases you hear everywhere.":
    {
      ml: "ജർമ്മനിയിലെ ദൈനംദിന ജീവിതത്തിനും ജോലിക്കും വേണ്ട അടിസ്ഥാന വാക്കുകൾ: അഭിവാദ്യങ്ങൾ, വഴി ചോദിക്കൽ, ജോലിസ്ഥലത്തെ അടിസ്ഥാനങ്ങൾ, എല്ലായിടത്തും കേൾക്കുന്ന വാചകങ്ങൾ.",
      tr: "Almanya'da günlük yaşam ve iş için temel kelimeler: selamlaşma, yol tarifi, iş yerinin temelleri ve her yerde duyduğun ifadeler.",
      bs: "Osnovne riječi za svakodnevni život i posao u Njemačkoj: pozdravi, upute za put, osnove na poslu i izrazi koje čujete svuda.",
    },
  "Practice with flashcards": {
    ml: "ഫ്ലാഷ്കാർഡുകൾ കൊണ്ട് പ്രാക്ടീസ് ചെയ്യൂ",
    tr: "Kartlarla çalış",
    bs: "Vježbajte s karticama",
  },
  "Vocabulary list": { ml: "വാക്കുകളുടെ ലിസ്റ്റ്", tr: "Kelime listesi", bs: "Lista riječi" },
  "Each term includes the German word with its article, the English meaning, a pronunciation guide, and an example sentence as you would hear it on the job.":
    {
      ml: "ഓരോന്നിലും ആർട്ടിക്കിളോടു കൂടിയ ജർമ്മൻ വാക്ക്, ഇംഗ്ലീഷ് അർത്ഥം, ഉച്ചാരണം, ജോലിസ്ഥലത്ത് കേൾക്കുന്നതുപോലെയുള്ള ഒരു ഉദാഹരണ വാക്യം എന്നിവയുണ്ട്.",
      tr: "Her kelimede artikeliyle Almanca kelime, İngilizce anlamı, telaffuz ve iş yerinde duyacağın gibi bir örnek cümle var.",
      bs: "Svaka riječ ima njemački oblik s članom, značenje na engleskom, izgovor i primjer rečenice kakvu biste čuli na poslu.",
    },
  "{from}–{to} of {total}": {
    ml: "{total}-ൽ {from}–{to}",
    tr: "{total} kelimeden {from}–{to}",
    bs: "{from}–{to} od {total}",
  },
  " · page {page} / {count}": {
    ml: " · പേജ് {page} / {count}",
    tr: " · sayfa {page} / {count}",
    bs: " · stranica {page} / {count}",
  },
  "This list is being prepared": {
    ml: "ഈ ലിസ്റ്റ് തയ്യാറാക്കുകയാണ്",
    tr: "Bu liste hazırlanıyor",
    bs: "Ova lista se priprema",
  },
  German: { ml: "ജർമ്മൻ", tr: "Almanca", bs: "Njemački" },
  English: { ml: "ഇംഗ്ലീഷ്", tr: "İngilizce", bs: "Engleski" },
  Pronunciation: { ml: "ഉച്ചാരണം", tr: "Telaffuz", bs: "Izgovor" },
  Example: { ml: "ഉദാഹരണം", tr: "Örnek", bs: "Primjer" },
  "Listen to {word}": { ml: "{word} കേൾക്കൂ", tr: "{word} kelimesini dinle", bs: "Poslušajte: {word}" },
  "Listen to the example for {word}": {
    ml: "{word} എന്നതിന്റെ ഉദാഹരണം കേൾക്കൂ",
    tr: "{word} için örneği dinle",
    bs: "Poslušajte primjer za: {word}",
  },
  Flashcards: { ml: "ഫ്ലാഷ്കാർഡുകൾ", tr: "Kartlar", bs: "Kartice" },
  " · page {page}": { ml: " · പേജ് {page}", tr: " · sayfa {page}", bs: " · stranica {page}" },
  "Quick self-test": { ml: "ചെറിയൊരു സ്വയം പരീക്ഷ", tr: "Hızlı kendini sınama", bs: "Brza samoprovjera" },
  "Scored, with a CEFR estimate and AI feedback.": {
    ml: "സ്കോറും CEFR ലെവലും AI ഫീഡ്ബാക്കും കിട്ടും.",
    tr: "Puanlı; CEFR seviye tahmini ve yapay zekâ geri bildirimiyle.",
    bs: "Ocijenjeno, uz procjenu CEFR nivoa i AI povratnu informaciju.",
  },
  Previous: { ml: "മുമ്പത്തേത്", tr: "Önceki", bs: "Prethodna" },
  Next: { ml: "അടുത്തത്", tr: "Sonraki", bs: "Sljedeća" },
  "Vocabulary pages": { ml: "വാക്കുകളുടെ പേജുകൾ", tr: "Kelime sayfaları", bs: "Stranice riječi" },
  "Page {n}": { ml: "പേജ് {n}", tr: "Sayfa {n}", bs: "Stranica {n}" },
  "Flip card for {word}": { ml: "{word} കാർഡ് മറിക്കൂ", tr: "{word} kartını çevir", bs: "Okrenite karticu: {word}" },
  "tap to flip": { ml: "മറിക്കാൻ ടാപ്പ് ചെയ്യൂ", tr: "çevirmek için dokun", bs: "dodirnite da okrenete" },
  Again: { ml: "വീണ്ടും", tr: "Tekrar", bs: "Ponovo" },
  "Knew it": { ml: "അറിയാമായിരുന്നു", tr: "Biliyordum", bs: "Znao/la sam" },
  "Flip, then rate yourself": {
    ml: "മറിച്ചുനോക്കി സ്വയം വിലയിരുത്തൂ",
    tr: "Çevir, sonra kendini değerlendir",
    bs: "Okrenite, pa ocijenite sebe",
  },
  "Next review in {n} day": {
    ml: "{n} ദിവസം കഴിഞ്ഞ് വീണ്ടും വരും",
    tr: "Sonraki tekrar {n} gün sonra",
    bs: "Sljedeće ponavljanje za {n} dan",
  },
  "Next review in {n} days": {
    ml: "{n} ദിവസം കഴിഞ്ഞ് വീണ്ടും വരും",
    tr: "Sonraki tekrar {n} gün sonra",
    bs: "Sljedeće ponavljanje za {n} dana",
  },
  "Coming back in the next set": {
    ml: "അടുത്ത സെറ്റിൽ വീണ്ടും വരും",
    tr: "Sonraki sette tekrar gelecek",
    bs: "Vraća se u sljedećem setu",
  },
  "{learned} learned · {due} due · {new} new": {
    ml: "{learned} പഠിച്ചു · {due} ആവർത്തിക്കാൻ · {new} പുതിയത്",
    tr: "{learned} öğrenildi · {due} tekrar · {new} yeni",
    bs: "{learned} naučeno · {due} za ponavljanje · {new} novo",
  },
  "{n} card · tap to flip": {
    ml: "{n} കാർഡ് · മറിക്കാൻ ടാപ്പ് ചെയ്യൂ",
    tr: "{n} kart · çevirmek için dokun",
    bs: "{n} kartica · dodirnite da okrenete",
  },
  "{n} cards · tap to flip": {
    ml: "{n} കാർഡുകൾ · മറിക്കാൻ ടാപ്പ് ചെയ്യൂ",
    tr: "{n} kart · çevirmek için dokun",
    bs: "{n} kartica · dodirnite da okrenete",
  },
  "Next set": { ml: "അടുത്ത സെറ്റ്", tr: "Sonraki set", bs: "Sljedeći set" },
  Shuffle: { ml: "മിക്സ് ചെയ്യൂ", tr: "Karıştır", bs: "Promiješaj" },
  "All caught up: no words are due right now.": {
    ml: "എല്ലാം കഴിഞ്ഞു: ഇപ്പോൾ ആവർത്തിക്കാൻ വാക്കുകളൊന്നുമില്ല.",
    tr: "Hepsi tamam: şu anda tekrar edilecek kelime yok.",
    bs: "Sve je urađeno: trenutno nema riječi za ponavljanje.",
  },
  "Come back tomorrow, or press Shuffle to practise any words.": {
    ml: "നാളെ വരൂ, അല്ലെങ്കിൽ ഏത് വാക്കും പ്രാക്ടീസ് ചെയ്യാൻ “മിക്സ് ചെയ്യൂ” അമർത്തൂ.",
    tr: "Yarın tekrar gel ya da istediğin kelimeleri çalışmak için Karıştır’a bas.",
    bs: "Vratite se sutra ili pritisnite Promiješaj da vježbate bilo koje riječi.",
  },
  "Set done: next {n} cards": {
    ml: "സെറ്റ് കഴിഞ്ഞു: അടുത്ത {n} കാർഡുകൾ",
    tr: "Set bitti: sonraki {n} kart",
    bs: "Set gotov: sljedećih {n} kartica",
  },
  "Progress is saved on this device. Words you know come back after 1, 3, 7, 14 and 30 days.": {
    ml: "പുരോഗതി ഈ ഡിവൈസിൽ സേവ് ആകും. അറിയാവുന്ന വാക്കുകൾ 1, 3, 7, 14, 30 ദിവസങ്ങൾക്ക് ശേഷം വീണ്ടും വരും.",
    tr: "İlerlemen bu cihazda kaydedilir. Bildiğin kelimeler 1, 3, 7, 14 ve 30 gün sonra tekrar gelir.",
    bs: "Napredak se čuva na ovom uređaju. Riječi koje znate vraćaju se nakon 1, 3, 7, 14 i 30 dana.",
  },
  "Reading practice · A2–B1": {
    ml: "വായനാ പ്രാക്ടീസ് · A2–B1",
    tr: "Okuma alıştırması · A2–B1",
    bs: "Vježba čitanja · A2–B1",
  },
  "Read German from your workday": {
    ml: "നിങ്ങളുടെ ജോലിദിവസത്തിലെ ജർമ്മൻ വായിക്കൂ",
    tr: "İş gününden Almanca oku",
    bs: "Čitajte njemački iz svog radnog dana",
  },
  "Short stories set in German workplaces. Read or listen, answer five questions, and see the English and the key words when you check.":
    {
      ml: "ജർമ്മൻ ജോലിസ്ഥലങ്ങളിലെ ചെറുകഥകൾ. വായിക്കുകയോ കേൾക്കുകയോ ചെയ്ത് അഞ്ച് ചോദ്യങ്ങൾക്ക് ഉത്തരം നൽകൂ. പരിശോധിക്കുമ്പോൾ ഇംഗ്ലീഷും പ്രധാന വാക്കുകളും കാണാം.",
      tr: "Alman iş yerlerinde geçen kısa hikâyeler. Oku ya da dinle, beş soruyu cevapla; kontrol edince İngilizcesini ve anahtar kelimeleri gör.",
      bs: "Kratke priče s njemačkih radnih mjesta. Čitajte ili slušajte, odgovorite na pet pitanja, a pri provjeri vidite engleski prevod i ključne riječi.",
    },
  "Start reading": { ml: "വായന തുടങ്ങൂ", tr: "Okumaya başla", bs: "Počnite čitati" },
  "Practise listening instead": {
    ml: "പകരം കേൾവി പ്രാക്ടീസ് ചെയ്യൂ",
    tr: "Bunun yerine dinleme çalış",
    bs: "Umjesto toga vježbajte slušanje",
  },
  "Listening practice · A2–B1": {
    ml: "കേൾവി പ്രാക്ടീസ് · A2–B1",
    tr: "Dinleme alıştırması · A2–B1",
    bs: "Vježba slušanja · A2–B1",
  },
  "Hear German from your workday": {
    ml: "നിങ്ങളുടെ ജോലിദിവസത്തിലെ ജർമ്മൻ കേൾക്കൂ",
    tr: "İş gününden Almanca dinle",
    bs: "Slušajte njemački iz svog radnog dana",
  },
  "Listen to a short story from a German workplace without seeing the text, answer five questions, then check the transcript and the English.":
    {
      ml: "ടെക്സ്റ്റ് കാണാതെ ഒരു ജർമ്മൻ ജോലിസ്ഥലത്തെ ചെറുകഥ കേൾക്കൂ, അഞ്ച് ചോദ്യങ്ങൾക്ക് ഉത്തരം നൽകൂ, പിന്നെ ടെക്സ്റ്റും ഇംഗ്ലീഷും നോക്കൂ.",
      tr: "Metni görmeden bir Alman iş yerinden kısa bir hikâye dinle, beş soruyu cevapla, sonra metni ve İngilizcesini kontrol et.",
      bs: "Poslušajte kratku priču s njemačkog radnog mjesta bez teksta, odgovorite na pet pitanja, pa provjerite transkript i engleski prevod.",
    },
  "Start listening": { ml: "കേൾക്കാൻ തുടങ്ങൂ", tr: "Dinlemeye başla", bs: "Počnite slušati" },
  "Practise reading instead": {
    ml: "പകരം വായന പ്രാക്ടീസ് ചെയ്യൂ",
    tr: "Bunun yerine okuma çalış",
    bs: "Umjesto toga vježbajte čitanje",
  },
  Home: { ml: "ഹോം", tr: "Ana sayfa", bs: "Početna" },
  "{n} stories": { ml: "{n} കഥകൾ", tr: "{n} hikâye", bs: "{n} priča" },
  "All reading": { ml: "എല്ലാ വായനയും", tr: "Tüm okumalar", bs: "Sve za čitanje" },
  "All listening": { ml: "എല്ലാ കേൾവിയും", tr: "Tüm dinlemeler", bs: "Sve za slušanje" },
  "Reading practice · {de}": {
    ml: "വായനാ പ്രാക്ടീസ് · {de}",
    tr: "Okuma alıştırması · {de}",
    bs: "Vježba čitanja · {de}",
  },
  "Listening practice · {de}": {
    ml: "കേൾവി പ്രാക്ടീസ് · {de}",
    tr: "Dinleme alıştırması · {de}",
    bs: "Vježba slušanja · {de}",
  },
  "{name} stories": { ml: "{name} കഥകൾ", tr: "{name} hikâyeleri", bs: "Priče: {name}" },
  "{name} vocabulary": { ml: "{name} വാക്കുകൾ", tr: "{name} kelimeleri", bs: "Riječi: {name}" },
  "{n} words": { ml: "{n} വാക്കുകൾ", tr: "{n} kelime", bs: "{n} riječi" },
  "about {n} min": { ml: "ഏകദേശം {n} മിനിറ്റ്", tr: "yaklaşık {n} dk", bs: "oko {n} min" },
  "{n} questions": { ml: "{n} ചോദ്യങ്ങൾ", tr: "{n} soru", bs: "{n} pitanja" },
  "{de} · Reading": { ml: "{de} · വായന", tr: "{de} · Okuma", bs: "{de} · Čitanje" },
  "{de} · Listening": { ml: "{de} · കേൾവി", tr: "{de} · Dinleme", bs: "{de} · Slušanje" },
  Questions: { ml: "ചോദ്യങ്ങൾ", tr: "Sorular", bs: "Pitanja" },
  "Answer all {n} to check": {
    ml: "പരിശോധിക്കാൻ {n} ചോദ്യങ്ങൾക്കും ഉത്തരം നൽകൂ",
    tr: "Kontrol için {n} sorunun hepsini cevapla",
    bs: "Odgovorite na svih {n} za provjeru",
  },
  "Answer all {n} to reveal transcript": {
    ml: "ടെക്സ്റ്റ് കാണാൻ {n} ചോദ്യങ്ങൾക്കും ഉത്തരം നൽകൂ",
    tr: "Metni görmek için {n} sorunun hepsini cevapla",
    bs: "Odgovorite na svih {n} da vidite transkript",
  },
  "Ready for more? Try listening": {
    ml: "കൂടുതൽ വേണോ? കേൾവി പരീക്ഷിക്കൂ",
    tr: "Daha fazlası? Dinlemeyi dene",
    bs: "Spremni za više? Probajte slušanje",
  },
  "New {name} stories to hear, with the German text hidden.": {
    ml: "ജർമ്മൻ ടെക്സ്റ്റ് മറച്ചുവെച്ച്, കേൾക്കാൻ പുതിയ {name} കഥകൾ.",
    tr: "Almanca metin gizli, dinlemek için yeni {name} hikâyeleri.",
    bs: "Nove priče za slušanje ({name}), uz skriven njemački tekst.",
  },
  "Too fast? Start with reading": {
    ml: "വേഗം കൂടുതലാണോ? വായനയിൽ തുടങ്ങൂ",
    tr: "Çok mu hızlı? Okumayla başla",
    bs: "Prebrzo? Počnite s čitanjem",
  },
  "Read the {name} stories, with highlighted sentences as you listen.": {
    ml: "കേൾക്കുമ്പോൾ വാക്യങ്ങൾ ഹൈലൈറ്റ് ആകുന്ന രീതിയിൽ {name} കഥകൾ വായിക്കൂ.",
    tr: "{name} hikâyelerini oku; dinlerken cümleler vurgulanır.",
    bs: "Čitajte priče ({name}), uz istaknute rečenice dok slušate.",
  },
  "Listen first. The text stays hidden until you check your answers.": {
    ml: "ആദ്യം കേൾക്കൂ. ഉത്തരങ്ങൾ പരിശോധിക്കുന്നതുവരെ ടെക്സ്റ്റ് മറഞ്ഞിരിക്കും.",
    tr: "Önce dinle. Cevaplarını kontrol edene kadar metin gizli kalır.",
    bs: "Prvo slušajte. Tekst ostaje skriven dok ne provjerite odgovore.",
  },
  "Play the whole story, jump between sentences, or switch to 0.75× if it's too fast.": {
    ml: "മുഴുവൻ കഥയും പ്ലേ ചെയ്യൂ, വാക്യങ്ങൾക്കിടയിൽ മാറൂ, വേഗം കൂടുതലാണെങ്കിൽ 0.75× ആക്കൂ.",
    tr: "Hikâyenin tamamını oynat, cümleler arasında geç ya da çok hızlıysa 0.75×’e geç.",
    bs: "Pustite cijelu priču, skačite između rečenica ili pređite na 0.75× ako je prebrzo.",
  },
  "Read the story": { ml: "കഥ വായിക്കൂ", tr: "Hikâyeyi oku", bs: "Pročitajte priču" },
  "Tap any sentence below to jump": {
    ml: "താഴെയുള്ള ഏത് വാക്യത്തിലും ടാപ്പ് ചെയ്ത് അവിടേക്ക് പോകാം",
    tr: "Atlamak için aşağıdaki herhangi bir cümleye dokun",
    bs: "Dodirnite bilo koju rečenicu ispod da skočite",
  },
  "Tap any sentence or press listen": {
    ml: "ഏതെങ്കിലും വാക്യത്തിൽ ടാപ്പ് ചെയ്യൂ, അല്ലെങ്കിൽ കേൾക്കാൻ അമർത്തൂ",
    tr: "Bir cümleye dokun ya da dinle’ye bas",
    bs: "Dodirnite rečenicu ili pritisnite slušaj",
  },
  "Listen to sentence {n}: {s}": {
    ml: "വാക്യം {n} കേൾക്കൂ: {s}",
    tr: "{n}. cümleyi dinle: {s}",
    bs: "Poslušajte rečenicu {n}: {s}",
  },
  "Your browser can't play German audio. Try Chrome, Edge or Safari, or read the story instead.": {
    ml: "നിങ്ങളുടെ ബ്രൗസറിൽ ജർമ്മൻ ഓഡിയോ പ്ലേ ചെയ്യാൻ കഴിയില്ല. Chrome, Edge അല്ലെങ്കിൽ Safari പരീക്ഷിക്കൂ, അല്ലെങ്കിൽ കഥ വായിക്കൂ.",
    tr: "Tarayıcın Almanca ses çalamıyor. Chrome, Edge veya Safari’yi dene ya da hikâyeyi oku.",
    bs: "Vaš preglednik ne može pustiti njemački zvuk. Probajte Chrome, Edge ili Safari, ili pročitajte priču.",
  },
  Slow: { ml: "പതുക്കെ", tr: "Yavaş", bs: "Sporo" },
  Normal: { ml: "സാധാരണ", tr: "Normal", bs: "Normalno" },
  Natural: { ml: "സ്വാഭാവികം", tr: "Doğal", bs: "Prirodno" },
  "Listen again": { ml: "വീണ്ടും കേൾക്കൂ", tr: "Tekrar dinle", bs: "Slušajte ponovo" },
  "Listen to story": { ml: "കഥ കേൾക്കൂ", tr: "Hikâyeyi dinle", bs: "Poslušajte priču" },
  "Story audio player": { ml: "കഥയുടെ ഓഡിയോ പ്ലെയർ", tr: "Hikâye ses oynatıcı", bs: "Audio plejer priče" },
  "Listening in German": { ml: "ജർമ്മനിൽ കേൾക്കുന്നു", tr: "Almanca dinleniyor", bs: "Slušate na njemačkom" },
  "Audio paused": { ml: "ഓഡിയോ നിർത്തിവെച്ചു", tr: "Ses duraklatıldı", bs: "Zvuk pauziran" },
  "Ready to listen": { ml: "കേൾക്കാൻ തയ്യാർ", tr: "Dinlemeye hazır", bs: "Spremno za slušanje" },
  "Sentence {n} of {total}": {
    ml: "{total}-ൽ {n}-ാം വാക്യം",
    tr: "{total} cümleden {n}.",
    bs: "Rečenica {n} od {total}",
  },
  "Play from sentence {n}": {
    ml: "{n}-ാം വാക്യം മുതൽ പ്ലേ ചെയ്യൂ",
    tr: "{n}. cümleden oynat",
    bs: "Pusti od rečenice {n}",
  },
  Resume: { ml: "തുടരൂ", tr: "Devam et", bs: "Nastavi" },
  "Play again": { ml: "വീണ്ടും പ്ലേ ചെയ്യൂ", tr: "Tekrar oynat", bs: "Pusti ponovo" },
  "Play story": { ml: "കഥ പ്ലേ ചെയ്യൂ", tr: "Hikâyeyi oynat", bs: "Pusti priču" },
  Pause: { ml: "നിർത്തിവെക്കൂ", tr: "Duraklat", bs: "Pauza" },
  "Previous sentence": { ml: "മുമ്പത്തെ വാക്യം", tr: "Önceki cümle", bs: "Prethodna rečenica" },
  "Repeat current sentence": { ml: "ഈ വാക്യം ആവർത്തിക്കൂ", tr: "Bu cümleyi tekrarla", bs: "Ponovi trenutnu rečenicu" },
  "Next sentence": { ml: "അടുത്ത വാക്യം", tr: "Sonraki cümle", bs: "Sljedeća rečenica" },
  "Stop audio": { ml: "ഓഡിയോ നിർത്തൂ", tr: "Sesi durdur", bs: "Zaustavi zvuk" },
  "Perfect. You understood the whole story.": {
    ml: "പെർഫെക്റ്റ്. കഥ മുഴുവൻ നിങ്ങൾക്ക് മനസ്സിലായി.",
    tr: "Mükemmel. Hikâyenin tamamını anladın.",
    bs: "Savršeno. Razumjeli ste cijelu priču.",
  },
  "Very good. Check the one you missed below.": {
    ml: "വളരെ നല്ലത്. തെറ്റിയത് താഴെ നോക്കൂ.",
    tr: "Çok iyi. Kaçırdığın soruya aşağıdan bak.",
    bs: "Vrlo dobro. Pogledajte ispod ono što ste promašili.",
  },
  "Good start. Read the story again and look at the answers below.": {
    ml: "നല്ല തുടക്കം. കഥ ഒന്നുകൂടി വായിച്ച് താഴെയുള്ള ഉത്തരങ്ങൾ നോക്കൂ.",
    tr: "İyi bir başlangıç. Hikâyeyi tekrar oku ve aşağıdaki cevaplara bak.",
    bs: "Dobar početak. Pročitajte priču ponovo i pogledajte odgovore ispod.",
  },
  "This one was hard. Listen to the story, read the English, then try again.": {
    ml: "ഇത് കടുപ്പമായിരുന്നു. കഥ കേൾക്കൂ, ഇംഗ്ലീഷ് വായിക്കൂ, എന്നിട്ട് വീണ്ടും ശ്രമിക്കൂ.",
    tr: "Bu zordu. Hikâyeyi dinle, İngilizcesini oku, sonra tekrar dene.",
    bs: "Ova je bila teška. Poslušajte priču, pročitajte engleski prevod, pa pokušajte ponovo.",
  },
  "Your result": { ml: "നിങ്ങളുടെ റിസൾട്ട്", tr: "Sonucun", bs: "Vaš rezultat" },
  "{n} / {total} correct": { ml: "{total}-ൽ {n} ശരി", tr: "{total} sorudan {n} doğru", bs: "{n} / {total} tačno" },
  "Correct.": { ml: "ശരി.", tr: "Doğru.", bs: "Tačno." },
  "Not quite.": { ml: "ശരിയല്ല.", tr: "Tam değil.", bs: "Nije baš." },
  "Check answers": { ml: "ഉത്തരങ്ങൾ പരിശോധിക്കൂ", tr: "Cevapları kontrol et", bs: "Provjerite odgovore" },
  "{n} / {total} answered": {
    ml: "{total}-ൽ {n} എണ്ണത്തിന് ഉത്തരം നൽകി",
    tr: "{total} sorudan {n} cevaplandı",
    bs: "{n} / {total} odgovoreno",
  },
  "What you heard": { ml: "നിങ്ങൾ കേട്ടത്", tr: "Duyduğun", bs: "Šta ste čuli" },
  "English translation": { ml: "ഇംഗ്ലീഷ് പരിഭാഷ", tr: "İngilizce çeviri", bs: "Prevod na engleski" },
  "Key words": { ml: "പ്രധാന വാക്കുകൾ", tr: "Anahtar kelimeler", bs: "Ključne riječi" },
  "Next story: {title}": { ml: "അടുത്ത കഥ: {title}", tr: "Sonraki hikâye: {title}", bs: "Sljedeća priča: {title}" },
  "All {name} stories": { ml: "എല്ലാ {name} കഥകളും", tr: "Tüm {name} hikâyeleri", bs: "Sve priče: {name}" },
  "Question {n}": { ml: "ചോദ്യം {n}", tr: "Soru {n}", bs: "Pitanje {n}" },
} satisfies Record<string, Entry>;

export type Phrase = keyof typeof PHRASES;

type Vars = Record<string, string | number>;

function fill(text: string, vars: Vars): string {
  return text.replace(/\{(\w+)\}/g, (match, name: string) => (name in vars ? String(vars[name]) : match));
}

/** The text in the learner's language. English is the key itself. */
export function phrase(en: Phrase, lang: SiteLang, vars: Vars = {}): string {
  return fill(lang === "en" ? en : PHRASES[en][lang], vars);
}

/** Like `phrase`, for text that comes from data (labels in a list): unknown text stays English. */
export function anyPhrase(en: string, lang: SiteLang, vars: Vars = {}): string {
  const entry = (PHRASES as Record<string, Entry>)[en];
  return fill(lang === "en" || !entry ? en : entry[lang], vars);
}
