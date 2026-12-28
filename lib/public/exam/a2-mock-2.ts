import type { MockExam } from "./types";

const JN = ["Ja", "Nein"];
const J = 0;
const N = 1;
const ADS = ["a", "b", "c", "d", "e", "f"];

/**
 * Mock exam 2, A2. Original texts and questions written for WortSchicht in the
 * format of common A2 exams; not taken from any official exam paper.
 */
export const A2_MOCK_2: MockExam = {
  slug: "a2-2",
  level: "A2",
  title: "A2 mock exam 2",
  description:
    "Living and working in Germany: a newspaper story about a city garden, a hospital guide, an email from a colleague, small ads, radio texts, a conversation about a weekend trip and a short interview.",
  sections: [
    {
      id: "lesen",
      title: "Reading",
      titleDe: "Lesen",
      minutes: 30,
      parts: [
        {
          title: "Teil 1",
          instructions: "Read the newspaper article and choose the right answer: a, b or c.",
          groups: [
            {
              texts: [
                {
                  title: "Ein Garten für alle",
                  body: "In der Hafenstraße in Bremen gab es lange nur einen leeren Parkplatz. Seit zwei Jahren wachsen dort Tomaten, Kräuter und Blumen. Die Idee hatte Gül Demir, eine Krankenschwester aus dem Viertel. „Viele Leute hier haben keinen Balkon“, sagt sie. „Ich wollte einen Ort, wo man zusammen etwas pflanzen kann.“\n\nHeute machen etwa 40 Nachbarn mit. Jede Familie hat ein kleines Beet. Die Stadt hat das Wasser bezahlt, die Erde und die Pflanzen haben die Nachbarn selbst gekauft. Jeden Samstagvormittag treffen sich alle zur Gartenarbeit.\n\nFür Kinder gibt es im Sommer einmal im Monat einen Workshop. Dort lernen sie, wie man Gemüse anbaut. „Viele Kinder wussten nicht, dass Kartoffeln in der Erde wachsen“, erzählt Gül Demir und lacht. Im September feiert der Garten ein Erntefest. Alle sind eingeladen, auch Leute, die nicht im Garten arbeiten.",
                },
              ],
              questions: [
                {
                  prompt: "Was war früher in der Hafenstraße?",
                  options: ["ein Spielplatz", "ein Parkplatz", "ein Supermarkt"],
                  answer: 1,
                },
                {
                  prompt: "Warum hatte Gül Demir die Idee?",
                  options: [
                    "Viele Nachbarn haben keinen Balkon.",
                    "Sie wollte Gemüse verkaufen.",
                    "Die Stadt hat sie gefragt.",
                  ],
                  answer: 0,
                },
                {
                  prompt: "Wer hat die Pflanzen bezahlt?",
                  options: ["die Stadt", "Gül Demir allein", "die Nachbarn"],
                  answer: 2,
                },
                {
                  prompt: "Wann gibt es den Workshop für Kinder?",
                  options: ["jeden Samstag", "einmal im Monat im Sommer", "nur im September"],
                  answer: 1,
                },
                {
                  prompt: "Wer darf zum Erntefest kommen?",
                  options: ["nur die Familien mit Beet", "nur die Kinder", "alle Leute"],
                  answer: 2,
                },
              ],
            },
          ],
        },
        {
          title: "Teil 2",
          instructions: "Read the hospital guide. Where do you go? Choose a, b or c.",
          groups: [
            {
              texts: [
                {
                  title: "Klinikum Nord – Wegweiser",
                  body: "4. Stock: Kinderstation · Geburtsstation · Elternzimmer\n\n3. Stock: Chirurgie · Orthopädie · Physiotherapie\n\n2. Stock: Innere Medizin · Kardiologie · Labor\n\n1. Stock: Radiologie (Röntgen, MRT) · Verwaltung · Personalbüro\n\nErdgeschoss: Information · Notaufnahme · Cafeteria · Kiosk · Kapelle\n\nUntergeschoss: Umkleideräume für Mitarbeiter · Wäscherei · Parkhaus",
                },
              ],
              questions: [
                {
                  prompt: "Ihr Bein soll geröntgt werden.",
                  options: ["Erdgeschoss", "1. Stock", "3. Stock"],
                  answer: 1,
                },
                {
                  prompt: "Ihre Schwester hat ein Baby bekommen. Sie möchten sie besuchen.",
                  options: ["2. Stock", "3. Stock", "4. Stock"],
                  answer: 2,
                },
                {
                  prompt: "Sie möchten eine Zeitung kaufen.",
                  options: ["Erdgeschoss", "1. Stock", "Untergeschoss"],
                  answer: 0,
                },
                {
                  prompt:
                    "Sie haben morgen ein Vorstellungsgespräch als Pflegekraft und sollen Ihre Unterlagen abgeben.",
                  options: ["Erdgeschoss", "1. Stock", "2. Stock"],
                  answer: 1,
                },
                {
                  prompt: "Ihr Vater hat nach einer Operation am Knie Termine für Übungen.",
                  options: ["2. Stock", "3. Stock", "Untergeschoss"],
                  answer: 1,
                },
              ],
            },
          ],
        },
        {
          title: "Teil 3",
          instructions: "Read the email and choose the right answer: a, b or c.",
          groups: [
            {
              texts: [
                {
                  title: "E-Mail",
                  body: "Hallo Deepa,\n\nwie geht es dir in der neuen Wohnung? Ich hoffe, der Umzug war nicht zu anstrengend.\n\nIch habe eine Frage: Nächsten Monat fängt bei uns auf Station eine neue Kollegin aus Kerala an. Sie heißt Anu und spricht noch nicht so gut Deutsch. Du hast am Anfang auch viel gelernt und kennst die Probleme. Kannst du ihr in der ersten Woche ein bisschen helfen? Sie arbeitet wie du im Frühdienst.\n\nAußerdem macht unsere Stationsleitung am 15. ein kleines Willkommensfrühstück für Anu, um 9 Uhr im Pausenraum. Jeder bringt etwas mit. Ich backe einen Kuchen. Vielleicht kannst du etwas Indisches mitbringen? Das wäre bestimmt eine schöne Überraschung für sie.\n\nSchreib mir bitte bis Freitag, ob du Zeit hast.\n\nLiebe Grüße\nKatrin",
                },
              ],
              questions: [
                {
                  prompt: "Was hat Deepa vor kurzem gemacht?",
                  options: ["Sie ist umgezogen.", "Sie hat eine neue Stelle.", "Sie war im Urlaub."],
                  answer: 0,
                },
                {
                  prompt: "Wer ist Anu?",
                  options: ["Katrins Schwester", "eine neue Kollegin", "die Stationsleitung"],
                  answer: 1,
                },
                {
                  prompt: "Wobei soll Deepa helfen?",
                  options: ["beim Umzug von Anu", "beim Deutschkurs von Anu", "in Anus erster Arbeitswoche"],
                  answer: 2,
                },
                {
                  prompt: "Was macht Katrin für das Frühstück?",
                  options: ["Sie kauft Brötchen.", "Sie backt einen Kuchen.", "Sie kocht etwas Indisches."],
                  answer: 1,
                },
                {
                  prompt: "Bis wann soll Deepa antworten?",
                  options: ["bis Freitag", "bis zum 15.", "bis nächsten Monat"],
                  answer: 0,
                },
              ],
            },
          ],
        },
        {
          title: "Teil 4",
          instructions:
            "Five people are looking for something on the internet. Read the ads a–f and choose the right ad for each person. One ad is not needed.",
          groups: [
            {
              texts: [
                {
                  label: "a",
                  body: "Nachhilfe in Mathe und Englisch für Schüler der Klassen 5 bis 10. Auch online. 15 € pro Stunde.",
                },
                {
                  label: "b",
                  body: "Gebrauchte Waschmaschine, 4 Jahre alt, funktioniert sehr gut. 90 €. Nur Abholung, 3. Stock ohne Aufzug.",
                },
                {
                  label: "c",
                  body: "Laufgruppe für Anfänger: Wir laufen langsam und zusammen. Dienstag und Donnerstag 18 Uhr am Stadtpark. Kostenlos.",
                },
                {
                  label: "d",
                  body: "Führerschein-Intensivkurs: Theorie in zwei Wochen. Unterricht auch auf Englisch und Arabisch möglich.",
                },
                {
                  label: "e",
                  body: "Zweizimmerwohnung zur Untermiete für drei Monate, möbliert, ab 1. Juni. 650 € warm. Nähe Klinikum.",
                },
                {
                  label: "f",
                  body: "Hundesitter gesucht: Wer geht mit unserem Hund spazieren, wenn wir im Urlaub sind? 10 € pro Tag.",
                },
              ],
              questions: [
                {
                  prompt: "Omar möchte Auto fahren lernen, aber sein Deutsch ist noch nicht so gut.",
                  options: ADS,
                  answer: 3,
                },
                {
                  prompt: "Bianca arbeitet im Sommer drei Monate im Krankenhaus und sucht eine Unterkunft.",
                  options: ADS,
                  answer: 4,
                },
                {
                  prompt: "Herr Lang möchte nach der Arbeit Sport machen, aber nicht allein.",
                  options: ADS,
                  answer: 2,
                },
                { prompt: "Die Tochter von Frau Petrović hat schlechte Noten in Mathematik.", options: ADS, answer: 0 },
                { prompt: "Joseph liebt Tiere und möchte ein bisschen Geld verdienen.", options: ADS, answer: 5 },
              ],
            },
          ],
        },
      ],
    },
    {
      id: "hoeren",
      title: "Listening",
      titleDe: "Hören",
      minutes: 30,
      parts: [
        {
          title: "Teil 1",
          instructions:
            "You will hear five short texts from the radio and the phone. You can play each one twice. Choose a, b or c.",
          groups: [
            {
              audio: {
                plays: 2,
                lines: [
                  {
                    text: "Und jetzt das Wetter für morgen: Am Vormittag ist es noch sonnig, am Nachmittag kommen Wolken und ab 16 Uhr regnet es. Die Temperaturen liegen bei 18 Grad.",
                  },
                ],
              },
              questions: [
                {
                  prompt: "Wie ist das Wetter morgen Nachmittag?",
                  options: ["sonnig", "regnerisch", "es schneit"],
                  answer: 1,
                },
              ],
            },
            {
              audio: {
                plays: 2,
                lines: [
                  {
                    text: "Hallo Mira, hier ist Tobias. Ich kann heute nicht mit dir ins Kino gehen, ich muss länger arbeiten. Wollen wir am Sonntag gehen? Der Film läuft um 17 Uhr.",
                  },
                ],
              },
              questions: [
                {
                  prompt: "Was schlägt Tobias vor?",
                  options: ["heute später ins Kino", "am Sonntag ins Kino", "am Sonntag essen gehen"],
                  answer: 1,
                },
              ],
            },
            {
              audio: {
                plays: 2,
                lines: [
                  {
                    text: "Verkehrsmeldung: Auf der A7 zwischen Kassel und Göttingen gibt es nach einem Unfall zehn Kilometer Stau. Bitte fahren Sie über die B3.",
                  },
                ],
              },
              questions: [
                {
                  prompt: "Warum gibt es Stau auf der A7?",
                  options: ["wegen einer Baustelle", "wegen eines Unfalls", "wegen Schnee"],
                  answer: 1,
                },
              ],
            },
            {
              audio: {
                plays: 2,
                lines: [
                  {
                    text: "Guten Tag, hier ist die Stadtbibliothek. Das Buch, das Sie bestellt haben, ist jetzt da. Sie können es bis nächsten Mittwoch an der Information abholen. Bitte bringen Sie Ihren Ausweis mit.",
                  },
                ],
              },
              questions: [
                {
                  prompt: "Was muss die Person mitbringen?",
                  options: ["ihren Ausweis", "das alte Buch", "Geld"],
                  answer: 0,
                },
              ],
            },
            {
              audio: {
                plays: 2,
                lines: [
                  {
                    text: "Liebe Hörerinnen und Hörer, am Samstag ist wieder Flohmarkt auf dem Marktplatz, von 8 bis 15 Uhr. Wer selbst etwas verkaufen möchte, meldet sich bitte bis Donnerstag im Rathaus an.",
                  },
                ],
              },
              questions: [
                {
                  prompt: "Bis wann muss man sich anmelden, wenn man etwas verkaufen will?",
                  options: ["bis Donnerstag", "bis Samstag", "bis 15 Uhr"],
                  answer: 0,
                },
              ],
            },
          ],
        },
        {
          title: "Teil 2",
          instructions:
            "You will hear a conversation between Sara and her colleague Ben about Sara's weekend trip. You can play it once. What does Sara do on which day?",
          groups: [
            {
              audio: {
                plays: 1,
                lines: [
                  { speaker: "Ben", text: "Hallo Sara! Wie war dein langes Wochenende in München?" },
                  {
                    speaker: "Sara",
                    text: "Super! Am Freitag bin ich mit dem Zug hingefahren und am Abend habe ich meine Cousine besucht.",
                  },
                  { speaker: "Ben", text: "Und am Samstag? Warst du im Museum?" },
                  {
                    speaker: "Sara",
                    text: "Nein, am Samstag war so schönes Wetter. Wir haben eine Radtour an einem See gemacht.",
                  },
                  { speaker: "Ben", text: "Toll. Und am Sonntag?" },
                  {
                    speaker: "Sara",
                    text: "Am Sonntag hat es geregnet. Da waren wir dann im Museum, im Deutschen Museum. Das war sehr interessant.",
                  },
                  { speaker: "Ben", text: "Bist du am Sonntag zurückgefahren?" },
                  {
                    speaker: "Sara",
                    text: "Nein, erst am Montag. Am Montag war ich vormittags noch auf dem Viktualienmarkt einkaufen, und am Nachmittag ging mein Zug.",
                  },
                  { speaker: "Ben", text: "Und heute musst du schon wieder arbeiten." },
                  { speaker: "Sara", text: "Ja, Dienstag, Spätdienst. Aber das ist okay." },
                ],
              },
              questions: [
                { prompt: "Freitag", options: ["Besuch bei der Cousine", "Radtour", "Museum"], answer: 0 },
                { prompt: "Samstag", options: ["Museum", "Radtour", "Markt"], answer: 1 },
                { prompt: "Sonntag", options: ["Rückfahrt", "Markt", "Museum"], answer: 2 },
                { prompt: "Montag", options: ["Markt und Rückfahrt", "Arbeit", "Radtour"], answer: 0 },
                { prompt: "Dienstag", options: ["Museum", "Spätdienst", "Besuch bei der Cousine"], answer: 1 },
              ],
            },
          ],
        },
        {
          title: "Teil 3",
          instructions: "You will hear five short conversations. You can play each one once. Choose a, b or c.",
          groups: [
            {
              audio: {
                plays: 1,
                lines: [
                  { speaker: "Frau", text: "Ich möchte diese Jacke zurückgeben. Sie ist zu klein." },
                  {
                    speaker: "Mann",
                    text: "Haben Sie den Kassenzettel? Dann können Sie die Jacke umtauschen oder Sie bekommen Ihr Geld zurück.",
                  },
                  { speaker: "Frau", text: "Ich nehme lieber eine Nummer größer." },
                ],
              },
              questions: [
                {
                  prompt: "Was möchte die Frau?",
                  options: ["ihr Geld zurück", "eine größere Jacke", "eine andere Farbe"],
                  answer: 1,
                },
              ],
            },
            {
              audio: {
                plays: 1,
                lines: [
                  { speaker: "Mann", text: "Wo treffen wir uns morgen? Am Bahnhof?" },
                  {
                    speaker: "Frau",
                    text: "Am Bahnhof ist es immer so voll. Lass uns direkt vor dem Theater treffen, um Viertel vor acht.",
                  },
                ],
              },
              questions: [
                {
                  prompt: "Wo treffen sie sich?",
                  options: ["am Bahnhof", "im Café", "vor dem Theater"],
                  answer: 2,
                },
              ],
            },
            {
              audio: {
                plays: 1,
                lines: [
                  { speaker: "Pfleger", text: "Frau Berger, wie geht es Ihnen heute?" },
                  {
                    speaker: "Frau Berger",
                    text: "Besser als gestern. Aber ich habe immer noch Kopfschmerzen und kann nicht gut schlafen.",
                  },
                  { speaker: "Pfleger", text: "Ich sage es dem Arzt. Er kommt um elf zur Visite." },
                ],
              },
              questions: [
                {
                  prompt: "Welches Problem hat Frau Berger noch?",
                  options: ["Bauchschmerzen", "Kopfschmerzen", "Fieber"],
                  answer: 1,
                },
              ],
            },
            {
              audio: {
                plays: 1,
                lines: [
                  { speaker: "Frau", text: "Wie viel kostet das Ticket nach Hamburg?" },
                  { speaker: "Mann", text: "Normal 49 Euro. Mit der BahnCard sind es nur 37 Euro." },
                  { speaker: "Frau", text: "Ich habe leider keine BahnCard." },
                ],
              },
              questions: [
                {
                  prompt: "Wie viel bezahlt die Frau?",
                  options: ["37 €", "49 €", "86 €"],
                  answer: 1,
                },
              ],
            },
            {
              audio: {
                plays: 1,
                lines: [
                  { speaker: "Mann", text: "Was hast du deiner Mutter zum Geburtstag geschenkt? Wieder Blumen?" },
                  {
                    speaker: "Frau",
                    text: "Nein, dieses Jahr nicht. Sie liest so gern, deshalb habe ich ihr ein Buch gekauft.",
                  },
                ],
              },
              questions: [
                {
                  prompt: "Was hat die Frau ihrer Mutter geschenkt?",
                  options: ["Blumen", "ein Buch", "einen Schal"],
                  answer: 1,
                },
              ],
            },
          ],
        },
        {
          title: "Teil 4",
          instructions:
            "You will hear a radio interview. You can play it twice. Are the statements right (Ja) or wrong (Nein)?",
          groups: [
            {
              audio: {
                plays: 2,
                lines: [
                  {
                    speaker: "Moderator",
                    text: "Bei uns ist heute Frau Thomas. Frau Thomas, Sie kommen aus Kerala und arbeiten seit einem Jahr als Pflegefachfrau in Stuttgart.",
                  },
                  {
                    speaker: "Frau Thomas",
                    text: "Ja, genau. Ich habe in Indien als Krankenschwester gearbeitet und dort auch Deutsch gelernt, bis B2.",
                  },
                  { speaker: "Moderator", text: "Was war am Anfang am schwierigsten?" },
                  {
                    speaker: "Frau Thomas",
                    text: "Nicht die Arbeit, sondern die Sprache. Die Patienten sprechen oft Dialekt, und am Telefon habe ich wenig verstanden.",
                  },
                  { speaker: "Moderator", text: "Und das Wetter?" },
                  {
                    speaker: "Frau Thomas",
                    text: "Der erste Winter war schon kalt! Aber ich mag den Schnee. Das kannte ich vorher nur aus Filmen.",
                  },
                  { speaker: "Moderator", text: "Fühlen Sie sich wohl in Stuttgart?" },
                  {
                    speaker: "Frau Thomas",
                    text: "Ja, sehr. Meine Kolleginnen sind nett, und in der Stadt gibt es eine große Gruppe von Malayalis. Wir feiern zusammen Onam.",
                  },
                ],
              },
              questions: [
                { prompt: "Frau Thomas arbeitet seit einem Jahr in Stuttgart.", options: JN, answer: J },
                { prompt: "Sie hat in Deutschland mit dem Deutschlernen begonnen.", options: JN, answer: N },
                { prompt: "Am Anfang war die Arbeit für sie das größte Problem.", options: JN, answer: N },
                { prompt: "Sie hatte vor Deutschland noch nie echten Schnee gesehen.", options: JN, answer: J },
                { prompt: "In Stuttgart feiert sie Onam mit anderen Malayalis.", options: JN, answer: J },
              ],
            },
          ],
        },
      ],
    },
    {
      id: "schreiben",
      title: "Writing",
      titleDe: "Schreiben",
      minutes: 30,
      parts: [],
      writing: [
        {
          id: "a2-2-w1",
          title: "Aufgabe 1",
          textType: "short text message to a friend",
          register: "informal",
          situation:
            "Sie wollten heute mit Ihrem Freund Max essen gehen. Sie müssen aber länger arbeiten. Schreiben Sie Max eine SMS.",
          points: [
            "Entschuldigen Sie sich.",
            "Erklären Sie, warum Sie nicht kommen können.",
            "Schlagen Sie einen neuen Termin vor.",
          ],
          words: 30,
          minutes: 12,
        },
        {
          id: "a2-2-w2",
          title: "Aufgabe 2",
          textType: "short formal email to a landlord",
          register: "formal",
          situation:
            "In Ihrer Wohnung funktioniert die Heizung seit zwei Tagen nicht. Schreiben Sie Ihrem Vermieter, Herrn Krause, eine E-Mail.",
          points: [
            "Beschreiben Sie das Problem.",
            "Bitten Sie um einen schnellen Termin für die Reparatur.",
            "Sagen Sie, wann Sie zu Hause sind.",
          ],
          words: 40,
          minutes: 18,
        },
      ],
    },
    {
      id: "sprechen",
      title: "Speaking",
      titleDe: "Sprechen",
      minutes: 15,
      parts: [],
      speaking: [
        {
          id: "a2-2-s1",
          title: "Teil 1",
          kind: "dialogue",
          textType: "answering questions about yourself",
          register: "neutral",
          situation: "Die Prüferin stellt Ihnen Fragen zu Ihrer Person. Antworten Sie in ganzen Sätzen.",
          points: ["Beantworten Sie jede Frage mit zwei oder drei Sätzen.", "Erzählen Sie auch kleine Details."],
          examiner: [
            "Wo wohnen Sie und wie gefällt Ihnen Ihr Wohnort?",
            "Was machen Sie beruflich, oder was möchten Sie später arbeiten?",
            "Wie lernen Sie Deutsch?",
            "Was kochen Sie gern?",
          ],
          seconds: 25,
          minutes: 5,
        },
        {
          id: "a2-2-s2",
          title: "Teil 2",
          kind: "monologue",
          textType: "talking about your life",
          register: "neutral",
          situation: "Erzählen Sie von Ihrem letzten Urlaub oder einer Reise. Sprechen Sie etwa eineinhalb Minuten.",
          points: [
            "Wohin sind Sie gefahren?",
            "Mit wem waren Sie dort?",
            "Was haben Sie gemacht?",
            "Was hat Ihnen besonders gut oder gar nicht gefallen?",
          ],
          seconds: 90,
          minutes: 5,
        },
        {
          id: "a2-2-s3",
          title: "Teil 3",
          kind: "dialogue",
          textType: "planning something together with a friend",
          register: "informal",
          situation:
            "Sie möchten mit Ihrem Freund Can am Wochenende zusammen kochen und Freunde einladen. Planen Sie zusammen das Essen. Can spricht zuerst.",
          points: [
            "Sagen Sie, wann Sie Zeit haben.",
            "Machen Sie einen Vorschlag für das Essen.",
            "Klären Sie, wer was einkauft.",
          ],
          examiner: [
            "Hey! Wollen wir am Samstag zusammen kochen? Wann hast du Zeit?",
            "Gute Idee. Was sollen wir kochen?",
            "Und wie viele Leute laden wir ein?",
            "Okay. Wer kauft was ein?",
          ],
          seconds: 25,
          minutes: 5,
        },
      ],
    },
  ],
};
