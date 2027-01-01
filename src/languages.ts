import samples from './voices.json';
import type { Language, Paths } from './paths';
import type { Topic } from './guides';

type VoiceCopy = {
  name: string;
  heading: string;
  tip: string;
  question: string;
  answer: string;
};
export type Code = keyof typeof samples;
type Entry = {
  slug: Paths;
  example: string;
  guide: Topic;
} & Record<Language, VoiceCopy>;

const entries: Record<Code, Entry> = {
  en: {
    slug: { en: 'english', de: 'englisch' }, guide: 'engine',
    example: 'Our train leaves at eight fifteen. Meet me by the ticket office.',
    en: {
      name: 'English (US)', heading: 'Listen for the departure time',
      tip: 'Paste the note below into PocketAloud and listen without looking at the screen. Try the same line with “8:15” in place of “eight fifteen”. Use the version you find easier to catch.',
      question: 'Can I switch to a British accent?',
      answer: 'The four English voices use US English. Switching speakers changes the voice, but there is no separate UK English setting.',
    },
    de: {
      name: 'Englisch (USA)', heading: 'Hör auf die Abfahrtszeit',
      tip: 'Füge die Notiz unten in PocketAloud ein und hör zu, ohne mitzulesen. Ersetze anschließend „eight fifteen“ durch „8:15“. Welche Fassung verstehst du auf Anhieb?',
      question: 'Kann ich einen britischen Akzent wählen?',
      answer: 'Alle vier Stimmen sprechen US-Englisch. Du kannst die Stimme wechseln, eine eigene Einstellung für britisches Englisch gibt es nicht.',
    },
  },
  de: {
    slug: { en: 'german', de: 'deutsch' }, guide: 'wav',
    example: 'Der Schienenersatzverkehr fährt heute vom Bahnhofsvorplatz ab.',
    en: {
      name: 'German', heading: 'Try a long compound word',
      tip: 'A train announcement can pack a lot into one word. Listen for “Schienenersatzverkehr” (rail replacement service). If it goes by too quickly, slow the reading down, then repeat it at normal speed.',
      question: 'Can I save an announcement to practise later?',
      answer: 'Tap the star in the app to keep the German text for free. To play it outside PocketAloud, use Premium to save a WAV. The export uses the speed you selected.',
    },
    de: {
      name: 'Deutsch', heading: 'Eine Durchsage am Bahnhof',
      tip: 'Probier die Durchsage unten in PocketAloud aus. Hörst du beim ersten Mal, wo der Schienenersatzverkehr abfährt? Wenn das lange Wort untergeht, zieh den Regler beim Hören etwas nach links und wiederhole den Satz.',
      question: 'Wie behalte ich die Durchsage zum Üben?',
      answer: 'Mit dem Stern merkst du dir den deutschen Text kostenlos. Für einen anderen Player kannst du mit Premium eine WAV-Datei speichern. Die Aufnahme übernimmt dein gewähltes Tempo.',
    },
  },
  es: {
    slug: { en: 'spanish', de: 'spanisch' }, guide: 'compare',
    example: '¿Cuándo sale el próximo tren? El próximo tren sale mañana.',
    en: {
      name: 'Spanish', heading: 'Compare a question with its answer',
      tip: 'Try the two sentences together. Listen to the rhythm of “el próximo tren” in each one. Keep the opening question mark and the accents when you copy the text into the app.',
      question: 'Can I choose Spain or Latin America?',
      answer: 'PocketAloud offers one Spanish language option. Compare the four recordings rather than choosing by a regional label. The app remembers your speaker for Spanish.',
    },
    de: {
      name: 'Spanisch', heading: 'Frage und Antwort im Vergleich',
      tip: 'Lass dir beide Sätze zusammen vorlesen. Achte darauf, wie „el próximo tren“ in der Frage und in der Antwort klingt. Kopiere auch das umgedrehte Fragezeichen und die Akzente mit.',
      question: 'Kann ich zwischen Spanien und Lateinamerika wählen?',
      answer: 'In PocketAloud gibt es eine gemeinsame Auswahl für Spanisch. Vergleiche die vier Hörproben direkt. Die App merkt sich deine Wahl für spanische Texte.',
    },
  },
  fr: {
    slug: { en: 'french', de: 'franzoesisch' }, guide: 'epub',
    example: 'Les amis de Louise arrivent à huit heures. Ils ont déjà leurs billets.',
    en: {
      name: 'French', heading: 'Follow the links between words',
      tip: 'In the app, listen for the sounds between “les” and “amis”, then between “ils” and “ont”. Repeat the whole phrase instead of playing each word on its own. Try the same exercise with a line from a French novel.',
      question: 'Why does my French book still use an English voice?',
      answer: 'Choose French in the reader, even if your phone uses English. In PocketAloud, pick the French speaker you want, then reselect French in the reader if it kept the old choice.',
    },
    de: {
      name: 'Französisch', heading: 'Wo zwei Wörter zusammenklingen',
      tip: 'Hör in der App auf den Übergang von „les“ zu „amis“ und von „ils“ zu „ont“. Wiederhole die ganze Wortgruppe, statt die Wörter einzeln abzuspielen. Probiere das auch mit einem Satz aus einem französischen Roman.',
      question: 'Warum klingt mein französisches Buch noch deutsch?',
      answer: 'Stelle im Reader Französisch als Buchsprache ein, auch wenn dein Handy auf Deutsch läuft. Wähle die französische Stimme in PocketAloud und danach die Sprache im Reader noch einmal aus.',
    },
  },
  it: {
    slug: { en: 'italian', de: 'italienisch' }, guide: 'atvoice',
    example: 'La pasta è pronta. La metto sul piatto e aggiungo il formaggio.',
    en: {
      name: 'Italian', heading: 'Listen to just the cooking instructions',
      tip: 'On an Italian recipe page, select the steps and share the words with PocketAloud. Leave out the shopping list and the introduction. Try the sentence below while your hands are busy, then skip back 15 seconds to hear it again.',
      question: 'Can I send the recipe link instead?',
      answer: 'PocketAloud reads the text you select. It does not retrieve the recipe from a URL. For a full page, a reader that accepts web links may be a better fit.',
    },
    de: {
      name: 'Italienisch', heading: 'Beim Kochen nur die Anleitung hören',
      tip: 'Markiere auf einer italienischen Rezeptseite nur die Arbeitsschritte und teile die Wörter mit PocketAloud. So überspringst du Einkaufsliste und Einleitung. Teste den Satz unten und springe zum Wiederholen 15 Sekunden zurück.',
      question: 'Kann ich stattdessen den Link zum Rezept schicken?',
      answer: 'PocketAloud liest den markierten Text vor. Die App ruft das Rezept nicht über die Webadresse ab. Für ganze Seiten eignet sich ein Reader, der Links öffnen kann.',
    },
  },
  pt: {
    slug: { en: 'brazilian-portuguese', de: 'brasilianisches-portugiesisch' }, guide: 'engine',
    example: 'O ônibus sai da estação às seis. A próxima parada é São Paulo.',
    en: {
      name: 'Brazilian Portuguese', heading: 'Try a bus announcement from Brazil',
      tip: 'Paste the example into the app. Listen for “estação” and “São Paulo” and compare them with the station names on your route. Keep the accents and tildes when you copy a travel note.',
      question: 'Is this the Portuguese spoken in Portugal?',
      answer: 'The voices are for Brazilian Portuguese. In a reader that lists regions separately, choose Português (Brasil) or pt-BR. There is no separate European Portuguese voice pack.',
    },
    de: {
      name: 'Brasilianisches Portugiesisch', heading: 'Eine Busansage aus Brasilien',
      tip: 'Füge das Beispiel in die App ein. Achte auf „estação“ und „São Paulo“ und vergleiche den Klang mit den Haltestellen deiner Strecke. Übernimm beim Kopieren auch die Akzente und Tilden.',
      question: 'Sind das Stimmen aus Portugal?',
      answer: 'Die Stimmen sprechen brasilianisches Portugiesisch. Wähle im Reader „Português (Brasil)“ oder „pt-BR“, wenn er Regionen unterscheidet. Ein eigenes Paket für europäisches Portugiesisch gibt es nicht.',
    },
  },
  ru: {
    slug: { en: 'russian', de: 'russisch' }, guide: 'privacy',
    example: 'Мы встретимся у входа в метро. Я буду в синей куртке.',
    en: {
      name: 'Russian', heading: 'Rehearse a meeting point in Cyrillic',
      tip: 'The message says you’ll meet at the metro entrance and wear a blue jacket. Paste the Russian text, listen once and try to pick out “у входа в метро”. For a private message, turn off history first and clear the draft afterwards.',
      question: 'Do I need to type Russian with Latin letters?',
      answer: 'Keep the original Cyrillic spelling. If a short place name is too little for the language detector, select Russian manually and try it in a full sentence.',
    },
    de: {
      name: 'Russisch', heading: 'Einen Treffpunkt auf Kyrillisch hören',
      tip: 'In der Nachricht verabredet ihr euch am Metroeingang. Erkennungszeichen ist eine blaue Jacke. Hör in der App auf „у входа в метро“. Bei privaten Nachrichten kannst du vorher den Verlauf ausschalten und danach den Entwurf leeren.',
      question: 'Muss ich Russisch in lateinische Buchstaben umschreiben?',
      answer: 'Behalte die kyrillische Schreibweise bei. Reicht ein kurzer Ortsname für die Spracherkennung nicht aus, wähle Russisch von Hand und probiere einen ganzen Satz.',
    },
  },
  hi: {
    slug: { en: 'hindi', de: 'hindi' }, guide: 'natural',
    example: 'अगली ट्रेन किस प्लेटफ़ॉर्म से जाएगी? कृपया मुझे बताइए।',
    en: {
      name: 'Hindi', heading: 'Practise asking for the platform',
      tip: 'The example asks which platform the next train will leave from. Copy the Devanagari text into PocketAloud and try Priya and Arjun at the same speed. Repeat the question before listening to the polite request that follows.',
      question: 'Can I use a photo of a Hindi sign?',
      answer: 'First convert the photo to selectable text with an OCR tool that supports Hindi. Check the vowel marks against the sign, then paste the result and choose Hindi. PocketAloud itself does not scan images.',
    },
    de: {
      name: 'Hindi', heading: 'Nach dem richtigen Bahnsteig fragen',
      tip: 'Im Beispiel fragst du, von welchem Bahnsteig der nächste Zug abfährt. Kopiere den Devanagari-Text in PocketAloud und höre Priya und Arjun im gleichen Tempo. Sprich zuerst die Frage nach, dann die höfliche Bitte am Schluss.',
      question: 'Kann ich ein Foto von einem Schild auf Hindi verwenden?',
      answer: 'Wandle das Foto zuerst mit einer Texterkennung für Hindi um. Vergleiche die Vokalzeichen mit dem Schild, füge den Text ein und wähle Hindi. PocketAloud selbst scannt keine Bilder.',
    },
  },
};

export const languages = (Object.keys(samples) as Code[]).map(code => {
  const entry = entries[code];
  const base = import.meta.env.BASE_URL;
  const paths = { en: `${base}voices/${entry.slug.en}/`, de: `${base}de/stimmen/${entry.slug.de}/` };
  return { ...entry, code, paths, sample: samples[code] };
});
