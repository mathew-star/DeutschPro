import type { MockExam } from "./types";

const RF = ["Richtig", "Falsch"];
const R = 0;
const F = 1;
const AB = ["a", "b"];

/**
 * Mock exam 2, A1. Original texts and questions written for WortSchicht in the
 * format of common A1 exams; not taken from any official exam paper.
 */
export const A1_MOCK_2: MockExam = {
  slug: "a1-2",
  level: "A1",
  title: "A1 mock exam 2",
  description:
    "Work and free time: a message from a colleague, signs in a hospital, ads, announcements in the supermarket and on the train, phone messages and a short email.",
  sections: [
    {
      id: "lesen",
      title: "Reading",
      titleDe: "Lesen",
      minutes: 25,
      parts: [
        {
          title: "Teil 1",
          instructions: "Read the two short texts. Are the statements right (Richtig) or wrong (Falsch)?",
          groups: [
            {
              texts: [
                {
                  title: "Nachricht",
                  body: "Hallo Ravi,\n\nich bin heute krank und kann nicht zur Arbeit kommen. Kannst du bitte meinen Dienst am Nachmittag machen? Der Dienst beginnt um 14 Uhr und endet um 22 Uhr. Am Freitag mache ich dann deinen Frühdienst. Bitte ruf mich kurz an.\n\nDanke!\nMarta",
                },
              ],
              questions: [
                { prompt: "Marta ist heute krank.", options: RF, answer: R },
                { prompt: "Der Dienst beginnt am Vormittag.", options: RF, answer: F },
                { prompt: "Marta möchte am Freitag für Ravi arbeiten.", options: RF, answer: R },
              ],
            },
            {
              texts: [
                {
                  title: "E-Mail",
                  body: "Liebe Frau Schulz,\n\nvielen Dank für die Einladung zum Sommerfest. Leider kann ich am Samstag nicht kommen, meine Eltern besuchen mich aus Indien. Sie bleiben zwei Wochen. Ich wünsche Ihnen ein schönes Fest!\n\nViele Grüße\nPriya Nair",
                },
              ],
              questions: [
                { prompt: "Priya kommt am Samstag zum Sommerfest.", options: RF, answer: F },
                { prompt: "Priyas Eltern bleiben zwei Wochen.", options: RF, answer: R },
              ],
            },
          ],
        },
        {
          title: "Teil 2",
          instructions: "Read the situations and the two texts. Where can you find the information: a or b?",
          groups: [
            {
              texts: [
                {
                  label: "a",
                  body: "Fitnessstudio Aktiv: Montag bis Freitag 6–23 Uhr, Samstag und Sonntag 9–20 Uhr. 25 € im Monat.",
                },
                { label: "b", body: "Yoga im Park: jeden Samstag 10–11 Uhr. Kostenlos. Bei Regen kein Kurs." },
              ],
              questions: [{ prompt: "Sie möchten am Sonntagabend Sport machen.", options: AB, answer: 0 }],
            },
            {
              texts: [
                { label: "a", body: "Fahrrad zu verkaufen: Damenrad, blau, 3 Jahre alt. 120 €. Telefon 0171 223344." },
                {
                  label: "b",
                  body: "Kinderfahrrad zu verschenken! Für Kinder von 4 bis 6 Jahren. Bitte abholen: Lindenweg 8.",
                },
              ],
              questions: [
                { prompt: "Ihre Tochter ist fünf Jahre alt und braucht ein Fahrrad.", options: AB, answer: 1 },
              ],
            },
            {
              texts: [
                {
                  label: "a",
                  body: "Restaurant Bella: Pizza und Pasta. Täglich 12–23 Uhr. Wir liefern auch nach Hause!",
                },
                {
                  label: "b",
                  body: "Kantine im Krankenhaus: Mittagessen für Mitarbeiter 4,50 €. Montag bis Freitag 11:30–14 Uhr.",
                },
              ],
              questions: [{ prompt: "Sie sind krank und möchten zu Hause Pizza essen.", options: AB, answer: 0 }],
            },
            {
              texts: [
                {
                  label: "a",
                  body: "Stadtbibliothek: Bücher, Filme und Deutschkurse am Computer. Dienstag bis Samstag 10–19 Uhr.",
                },
                {
                  label: "b",
                  body: "Buchhandlung Seitenweise: neue Bücher und Kalender. Montag bis Samstag 9–20 Uhr.",
                },
              ],
              questions: [{ prompt: "Sie möchten ein Buch kaufen. Heute ist Montag.", options: AB, answer: 1 }],
            },
            {
              texts: [
                {
                  label: "a",
                  body: "Wäscherei Blitz: Hemden waschen und bügeln, 2,50 € pro Stück. Fertig in 2 Tagen.",
                },
                {
                  label: "b",
                  body: "Schneiderei Atelier Mode: Hosen kürzer machen, Reißverschluss neu. Fertig in 1 Woche.",
                },
              ],
              questions: [{ prompt: "Ihre neue Hose ist zu lang.", options: AB, answer: 1 }],
            },
          ],
        },
        {
          title: "Teil 3",
          instructions: "Read the signs and notices. Are the statements right (Richtig) or wrong (Falsch)?",
          groups: [
            {
              texts: [
                {
                  body: "Krankenhaus St. Marien\nBesuchszeit: täglich 14–19 Uhr\nBitte nicht mehr als zwei Besucher pro Patient.",
                },
              ],
              questions: [{ prompt: "Man kann um 11 Uhr Patienten besuchen.", options: RF, answer: F }],
            },
            {
              texts: [{ body: "Achtung!\nAufzug defekt.\nBitte die Treppe benutzen." }],
              questions: [{ prompt: "Man kann heute nicht mit dem Aufzug fahren.", options: RF, answer: R }],
            },
            {
              texts: [{ body: "Bäckerei Krone\nNeu: Wir haben jetzt auch am Sonntag geöffnet!\nSonntag 7–12 Uhr" }],
              questions: [{ prompt: "Die Bäckerei ist am Sonntag den ganzen Tag offen.", options: RF, answer: F }],
            },
            {
              texts: [{ body: "Parkplatz nur für Mitarbeiter.\nBesucher parken bitte im Parkhaus gegenüber." }],
              questions: [{ prompt: "Besucher können auf diesem Parkplatz parken.", options: RF, answer: F }],
            },
            {
              texts: [{ body: "Deutschkurs A1 – Raum 12\nHeute ist der Kurs in Raum 15.\nDie Lehrerin" }],
              questions: [{ prompt: "Der Kurs ist heute in einem anderen Raum.", options: RF, answer: R }],
            },
          ],
        },
      ],
    },
    {
      id: "hoeren",
      title: "Listening",
      titleDe: "Hören",
      minutes: 20,
      parts: [
        {
          title: "Teil 1",
          instructions: "You will hear short conversations. You can play each one twice. Choose a, b or c.",
          groups: [
            {
              audio: {
                plays: 2,
                lines: [
                  { speaker: "Mann", text: "Guten Morgen, ich möchte einen Termin beim Arzt." },
                  { speaker: "Frau", text: "Am Donnerstag um zehn Uhr geht es. Oder lieber am Freitag um neun?" },
                  { speaker: "Mann", text: "Freitag um neun ist gut." },
                ],
              },
              questions: [
                {
                  prompt: "Wann hat der Mann den Termin?",
                  options: ["Donnerstag, 10 Uhr", "Freitag, 9 Uhr", "Freitag, 10 Uhr"],
                  answer: 1,
                },
              ],
            },
            {
              audio: {
                plays: 2,
                lines: [
                  { speaker: "Frau", text: "Was möchten Sie trinken?" },
                  { speaker: "Mann", text: "Einen Kaffee, bitte. Nein, warten Sie, lieber einen Tee mit Zitrone." },
                ],
              },
              questions: [{ prompt: "Was trinkt der Mann?", options: ["Kaffee", "Tee", "Wasser"], answer: 1 }],
            },
            {
              audio: {
                plays: 2,
                lines: [
                  { speaker: "Mann", text: "Entschuldigung, wo ist hier die Post?" },
                  {
                    speaker: "Frau",
                    text: "Gehen Sie hier geradeaus und dann die zweite Straße links. Die Post ist neben der Apotheke.",
                  },
                ],
              },
              questions: [
                {
                  prompt: "Wo ist die Post?",
                  options: ["neben der Apotheke", "neben dem Bahnhof", "gegenüber der Bank"],
                  answer: 0,
                },
              ],
            },
            {
              audio: {
                plays: 2,
                lines: [
                  { speaker: "Frau", text: "Wie viele Personen kommen am Sonntag zum Essen?" },
                  { speaker: "Mann", text: "Meine Eltern, meine Schwester und ihr Mann. Und wir zwei natürlich." },
                ],
              },
              questions: [
                {
                  prompt: "Wie viele Personen essen am Sonntag zusammen?",
                  options: ["vier", "fünf", "sechs"],
                  answer: 2,
                },
              ],
            },
            {
              audio: {
                plays: 2,
                lines: [
                  { speaker: "Mann", text: "Wie kommst du morgen zur Arbeit? Mit dem Bus?" },
                  { speaker: "Frau", text: "Nein, der Bus fährt morgen nicht. Ich fahre mit dem Fahrrad." },
                ],
              },
              questions: [
                {
                  prompt: "Wie fährt die Frau morgen zur Arbeit?",
                  options: ["mit dem Bus", "mit dem Auto", "mit dem Fahrrad"],
                  answer: 2,
                },
              ],
            },
            {
              audio: {
                plays: 2,
                lines: [
                  { speaker: "Frau", text: "Ich hätte gern ein Brot und sechs Brötchen." },
                  { speaker: "Mann", text: "Das macht zusammen 5 Euro 40." },
                ],
              },
              questions: [
                { prompt: "Wie viel kostet alles zusammen?", options: ["4,50 €", "5,40 €", "6,40 €"], answer: 1 },
              ],
            },
          ],
        },
        {
          title: "Teil 2",
          instructions: "You will hear announcements. You can play each one once. Are the statements right or wrong?",
          groups: [
            {
              audio: {
                plays: 1,
                lines: [
                  {
                    text: "Liebe Kundinnen und Kunden, heute im Angebot: Äpfel aus der Region, das Kilo nur 1 Euro 99. Sie finden die Äpfel am Eingang.",
                  },
                ],
              },
              questions: [{ prompt: "Die Äpfel sind am Eingang.", options: RF, answer: R }],
            },
            {
              audio: {
                plays: 1,
                lines: [
                  {
                    text: "Achtung am Gleis 4: Der Regionalexpress nach Köln hat heute zehn Minuten Verspätung. Abfahrt jetzt 15 Uhr 25.",
                  },
                ],
              },
              questions: [{ prompt: "Der Zug nach Köln fährt pünktlich.", options: RF, answer: F }],
            },
            {
              audio: {
                plays: 1,
                lines: [
                  {
                    text: "Liebe Besucher, das Museum schließt in fünfzehn Minuten. Bitte gehen Sie langsam zum Ausgang. Morgen sind wir ab zehn Uhr wieder für Sie da.",
                  },
                ],
              },
              questions: [{ prompt: "Das Museum öffnet morgen um 10 Uhr.", options: RF, answer: R }],
            },
            {
              audio: {
                plays: 1,
                lines: [
                  {
                    text: "Liebe Fahrgäste, nächste Haltestelle: Rathaus. Hier können Sie in die U-Bahn-Linie 2 umsteigen. Ausstieg rechts.",
                  },
                ],
              },
              questions: [{ prompt: "An der Haltestelle Rathaus steigt man links aus.", options: RF, answer: F }],
            },
          ],
        },
        {
          title: "Teil 3",
          instructions:
            "You will hear messages on an answering machine. You can play each one twice. Choose a, b or c.",
          groups: [
            {
              audio: {
                plays: 2,
                lines: [
                  {
                    text: "Hallo Anil, hier ist Sven. Wir spielen heute Abend Fußball, aber nicht um sechs, sondern um sieben. Kommst du? Ruf mich bitte an. Tschüss!",
                  },
                ],
              },
              questions: [
                { prompt: "Wann spielen sie Fußball?", options: ["um 6 Uhr", "um 7 Uhr", "um 8 Uhr"], answer: 1 },
              ],
            },
            {
              audio: {
                plays: 2,
                lines: [
                  {
                    text: "Guten Tag, hier ist die Praxis Dr. Wolf. Ihr Termin am Mittwoch ist leider nicht möglich. Bitte rufen Sie uns zurück. Unsere Nummer ist 0 6 1 1 – 4 7 3 8 2.",
                  },
                ],
              },
              questions: [
                {
                  prompt: "Was soll die Person machen?",
                  options: ["am Mittwoch kommen", "die Praxis anrufen", "eine E-Mail schreiben"],
                  answer: 1,
                },
              ],
            },
            {
              audio: {
                plays: 2,
                lines: [
                  {
                    text: "Hallo Schatz, ich bin noch im Supermarkt. Haben wir noch Milch zu Hause? Und brauchen wir Eier? Schreib mir schnell eine Nachricht. Bis gleich!",
                  },
                ],
              },
              questions: [
                {
                  prompt: "Wo ist die Person jetzt?",
                  options: ["zu Hause", "im Supermarkt", "bei der Arbeit"],
                  answer: 1,
                },
              ],
            },
            {
              audio: {
                plays: 2,
                lines: [
                  {
                    text: "Hallo, hier ist Lena aus der Wohnung oben. Mein Schlüssel ist weg! Hast du vielleicht meinen Zweitschlüssel? Ich warte vor dem Haus. Danke!",
                  },
                ],
              },
              questions: [
                { prompt: "Was sucht Lena?", options: ["ihr Handy", "ihren Schlüssel", "ihre Tasche"], answer: 1 },
              ],
            },
            {
              audio: {
                plays: 2,
                lines: [
                  {
                    text: "Guten Tag, hier ist das Autohaus Berger. Ihr Auto ist fertig. Sie können es heute bis 18 Uhr oder morgen ab 8 Uhr abholen.",
                  },
                ],
              },
              questions: [
                {
                  prompt: "Wann kann man das Auto heute abholen?",
                  options: ["bis 8 Uhr", "bis 16 Uhr", "bis 18 Uhr"],
                  answer: 2,
                },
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
      minutes: 20,
      parts: [],
      writing: [
        {
          id: "a1-2-w1",
          title: "Aufgabe 1",
          textType: "short personal email to a colleague",
          register: "informal",
          situation:
            "Ihre Kollegin Julia hat am Freitag Geburtstag. Sie können nicht zur Feier kommen. Schreiben Sie Julia eine E-Mail.",
          points: [
            "Gratulieren Sie Julia.",
            "Warum können Sie nicht kommen?",
            "Schlagen Sie ein Treffen am Wochenende vor.",
          ],
          words: 30,
          minutes: 20,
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
          id: "a1-2-s1",
          title: "Teil 1",
          kind: "monologue",
          textType: "introducing yourself",
          register: "neutral",
          situation: "Stellen Sie sich bitte vor. Sprechen Sie etwa eine Minute.",
          points: ["Name", "Alter", "Land", "Wohnort", "Sprachen", "Beruf", "Familie"],
          seconds: 60,
          minutes: 5,
        },
        {
          id: "a1-2-s2",
          title: "Teil 2",
          kind: "dialogue",
          textType: "asking and answering simple questions on the topic of free time",
          register: "neutral",
          situation:
            "Thema: Freizeit. Ihre Prüferin bittet Sie, Fragen zu stellen, und stellt Ihnen selbst Fragen. Antworten Sie in ganzen Sätzen.",
          points: ["Stellen Sie passende Fragen mit dem genannten Wort.", "Beantworten Sie die Fragen der Prüferin."],
          examiner: [
            "Unser Thema ist Freizeit. Bitte stellen Sie mir eine Frage mit dem Wort „Sport“.",
            "Danke. Jetzt frage ich Sie: Was machen Sie gern am Wochenende?",
            "Stellen Sie mir bitte eine Frage mit dem Wort „Kino“.",
            "Und mit wem treffen Sie sich in Ihrer Freizeit?",
          ],
          seconds: 20,
          minutes: 5,
        },
        {
          id: "a1-2-s3",
          title: "Teil 3",
          kind: "dialogue",
          textType: "making simple requests",
          register: "neutral",
          situation: "Sie hören kurze Situationen. Bitten Sie höflich um etwas oder fragen Sie nach etwas.",
          points: ["Formulieren Sie zu jeder Situation eine höfliche Bitte oder Frage."],
          examiner: [
            "Sie sind im Bahnhof und brauchen eine Fahrkarte nach Berlin. Was sagen Sie?",
            "Sie verstehen ein Wort nicht. Bitten Sie mich um Hilfe.",
            "Sie möchten das Fenster öffnen. Fragen Sie mich.",
            "Sie suchen die Toilette. Was fragen Sie?",
          ],
          seconds: 15,
          minutes: 5,
        },
      ],
    },
  ],
};
