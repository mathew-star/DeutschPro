import type { MockExam } from "./types";

const RF = ["Richtig", "Falsch"];
const R = 0;
const F = 1;
const AB = ["a", "b"];

/**
 * Mock exam 1, A1. Original texts and questions written for WortSchicht in the
 * format of common A1 exams (reading, listening, writing; speaking comes
 * later); not taken from any official exam paper.
 */
export const A1_MOCK_1: MockExam = {
  slug: "a1-1",
  level: "A1",
  title: "A1 mock exam 1",
  description:
    "First steps in Germany: short notes, signs and ads, announcements at the station, phone messages and a short message to a friend.",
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
                  title: "E-Mail",
                  body:
                    "Liebe Sofia,\n\nam Samstag habe ich Geburtstag. Ich mache eine kleine Party bei mir zu Hause. Sie beginnt um 19 Uhr. Kommst du auch? Mein Bruder Leo kommt aus Hamburg, er bringt seine Gitarre mit. Du musst nichts mitbringen, ich koche Pasta. Meine neue Adresse ist Gartenstraße 12, im dritten Stock.\n\nBis Samstag!\nAnna",
                },
              ],
              questions: [
                { prompt: "Anna hat am Samstag Geburtstag.", options: RF, answer: R },
                { prompt: "Die Party ist in einem Restaurant.", options: RF, answer: F },
                { prompt: "Sofia soll etwas zu essen mitbringen.", options: RF, answer: F },
              ],
            },
            {
              texts: [
                {
                  title: "Zettel an der Tür",
                  body:
                    "Lieber Herr Yilmaz,\n\nich war heute um 10 Uhr bei Ihnen, aber Sie waren nicht da. Ich habe ein Paket für Sie. Es ist bei mir im Erdgeschoss, Wohnung 1. Sie können es heute ab 17 Uhr abholen.\n\nViele Grüße\nPetra Klein",
                },
              ],
              questions: [
                { prompt: "Frau Klein hat ein Paket für Herrn Yilmaz.", options: RF, answer: R },
                { prompt: "Herr Yilmaz kann das Paket am Vormittag abholen.", options: RF, answer: F },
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
                { label: "a", body: "Bäckerei Sommer: Brot und Kuchen. Montag bis Samstag 6–18 Uhr, Sonntag 7–11 Uhr." },
                { label: "b", body: "Supermarkt Frischmarkt: Obst, Gemüse, Getränke. Montag bis Samstag 8–21 Uhr. Sonntag geschlossen." },
              ],
              questions: [{ prompt: "Sie möchten am Sonntagmorgen frische Brötchen kaufen.", options: AB, answer: 0 }],
            },
            {
              texts: [
                { label: "a", body: "Deutschkurs A1 am Abend: Dienstag und Donnerstag, 18–20 Uhr. Volkshochschule, Raum 204." },
                { label: "b", body: "Deutschkurs A1 am Vormittag: Montag bis Freitag, 9–12 Uhr. Mit Kinderbetreuung." },
              ],
              questions: [{ prompt: "Sie arbeiten von 8 bis 16 Uhr und möchten Deutsch lernen.", options: AB, answer: 0 }],
            },
            {
              texts: [
                { label: "a", body: "Zimmer frei! 15 m², möbliert, in einer WG mit zwei Studentinnen. 380 € warm. Nur für Nichtraucher." },
                { label: "b", body: "2-Zimmer-Wohnung, 55 m², mit Balkon und Küche. 720 € kalt. Ab 1. März frei." },
              ],
              questions: [{ prompt: "Sie suchen eine Wohnung für sich und Ihren Mann.", options: AB, answer: 1 }],
            },
            {
              texts: [
                { label: "a", body: "Zahnarztpraxis Dr. Haas: Sprechzeiten Montag bis Freitag 8–12 Uhr, Mittwoch auch 14–18 Uhr." },
                { label: "b", body: "Hausarztpraxis Dr. Becker: Sprechzeiten Montag bis Freitag 8–12 Uhr und 15–18 Uhr." },
              ],
              questions: [{ prompt: "Sie haben Fieber und Halsschmerzen.", options: AB, answer: 1 }],
            },
            {
              texts: [
                { label: "a", body: "Stadtbus Linie 5: vom Hauptbahnhof zum Krankenhaus, alle 20 Minuten." },
                { label: "b", body: "Stadtbus Linie 8: vom Hauptbahnhof zum Flughafen, alle 30 Minuten." },
              ],
              questions: [{ prompt: "Sie möchten vom Bahnhof zum Flughafen fahren.", options: AB, answer: 1 }],
            },
          ],
        },
        {
          title: "Teil 3",
          instructions: "Read the signs and notices. Are the statements right (Richtig) or wrong (Falsch)?",
          groups: [
            {
              texts: [{ body: "Apotheke am Markt\nHeute wegen Krankheit geschlossen.\nNotdienst: Rosen-Apotheke, Bahnhofstraße 3" }],
              questions: [{ prompt: "Die Apotheke am Markt ist heute offen.", options: RF, answer: F }],
            },
            {
              texts: [{ body: "Schwimmbad\nMittwoch: 7–9 Uhr nur für Frauen.\nAb 9 Uhr für alle." }],
              questions: [{ prompt: "Am Mittwoch um 10 Uhr können auch Männer schwimmen.", options: RF, answer: R }],
            },
            {
              texts: [{ body: "Bitte keine Werbung einwerfen!\nFamilie Nowak" }],
              questions: [{ prompt: "Familie Nowak möchte keine Werbung im Briefkasten.", options: RF, answer: R }],
            },
            {
              texts: [{ body: "Bürgeramt\nTermine nur online: www.stadt-musterhausen.de\nOhne Termin keine Beratung." }],
              questions: [{ prompt: "Man kann ohne Termin ins Bürgeramt kommen.", options: RF, answer: F }],
            },
            {
              texts: [{ body: "Café Lena\nFrühstück für 2 Personen nur 15 €\nTäglich von 8 bis 11 Uhr" }],
              questions: [{ prompt: "Das Frühstück kostet 15 € pro Person.", options: RF, answer: F }],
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
                  { speaker: "Frau", text: "Entschuldigung, wie viel kosten die Tomaten?" },
                  { speaker: "Mann", text: "Ein Kilo kostet 2 Euro 50." },
                  { speaker: "Frau", text: "Gut, dann nehme ich zwei Kilo." },
                ],
              },
              questions: [{ prompt: "Wie viel bezahlt die Frau?", options: ["5,00 €", "2,50 €", "2,00 €"], answer: 0 }],
            },
            {
              audio: {
                plays: 2,
                lines: [
                  { speaker: "Mann", text: "Hallo Maria, wann fängt der Film heute an?" },
                  { speaker: "Frau", text: "Um Viertel nach acht. Wir treffen uns um acht vor dem Kino, okay?" },
                  { speaker: "Mann", text: "Okay, bis dann." },
                ],
              },
              questions: [{ prompt: "Wann beginnt der Film?", options: ["um 20:00 Uhr", "um 20:15 Uhr", "um 20:45 Uhr"], answer: 1 }],
            },
            {
              audio: {
                plays: 2,
                lines: [
                  { speaker: "Frau", text: "Guten Tag, ich suche die Toiletten." },
                  { speaker: "Mann", text: "Die Toiletten sind im ersten Stock, neben dem Aufzug." },
                ],
              },
              questions: [
                {
                  prompt: "Wo sind die Toiletten?",
                  options: ["im Erdgeschoss", "im Keller", "im ersten Stock"],
                  answer: 2,
                },
              ],
            },
            {
              audio: {
                plays: 2,
                lines: [
                  { speaker: "Mann", text: "Was möchtest du trinken? Einen Kaffee?" },
                  { speaker: "Frau", text: "Nein danke, Kaffee trinke ich am Abend nicht. Ich nehme einen Tee." },
                ],
              },
              questions: [{ prompt: "Was trinkt die Frau?", options: ["Kaffee", "Tee", "Wasser"], answer: 1 }],
            },
            {
              audio: {
                plays: 2,
                lines: [
                  { speaker: "Frau", text: "Wie kommst du zur Arbeit? Mit dem Auto?" },
                  { speaker: "Mann", text: "Nein, ich habe kein Auto. Im Sommer fahre ich mit dem Fahrrad, im Winter mit dem Bus." },
                  { speaker: "Frau", text: "Und jetzt im Juli?" },
                  { speaker: "Mann", text: "Jetzt natürlich mit dem Fahrrad." },
                ],
              },
              questions: [{ prompt: "Wie fährt der Mann jetzt zur Arbeit?", options: ["mit dem Auto", "mit dem Bus", "mit dem Fahrrad"], answer: 2 }],
            },
            {
              audio: {
                plays: 2,
                lines: [
                  { speaker: "Mann", text: "Wann hast du Zeit? Am Montag?" },
                  { speaker: "Frau", text: "Am Montag und Dienstag arbeite ich lange. Aber am Mittwoch habe ich frei." },
                  { speaker: "Mann", text: "Super, dann am Mittwoch." },
                ],
              },
              questions: [{ prompt: "Wann treffen sie sich?", options: ["am Montag", "am Dienstag", "am Mittwoch"], answer: 2 }],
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
                    text: "Achtung an Gleis 3: Der Zug nach München, Abfahrt 10 Uhr 20, fährt heute von Gleis 5. Ich wiederhole: Der Zug nach München fährt heute von Gleis 5.",
                  },
                ],
              },
              questions: [{ prompt: "Der Zug nach München fährt heute von Gleis 3.", options: RF, answer: F }],
            },
            {
              audio: {
                plays: 1,
                lines: [
                  {
                    text: "Liebe Kundinnen und Kunden, heute sind alle Getränke im Angebot: Sie bekommen 20 Prozent Rabatt. Das Angebot gilt nur heute.",
                  },
                ],
              },
              questions: [{ prompt: "Getränke sind heute billiger.", options: RF, answer: R }],
            },
            {
              audio: {
                plays: 1,
                lines: [
                  {
                    text: "Liebe Fluggäste, der Flug LH 432 nach Istanbul hat 45 Minuten Verspätung. Die neue Abflugzeit ist 14 Uhr 15.",
                  },
                ],
              },
              questions: [{ prompt: "Der Flug nach Istanbul fällt aus.", options: RF, answer: F }],
            },
            {
              audio: {
                plays: 1,
                lines: [
                  {
                    text: "Liebe Besucher, das Museum schließt in 15 Minuten. Bitte gehen Sie langsam zum Ausgang. Morgen sind wir wieder ab 10 Uhr für Sie da.",
                  },
                ],
              },
              questions: [{ prompt: "Das Museum öffnet morgen um 10 Uhr.", options: RF, answer: R }],
            },
          ],
        },
        {
          title: "Teil 3",
          instructions: "You will hear messages on an answering machine. You can play each one twice. Choose a, b or c.",
          groups: [
            {
              audio: {
                plays: 2,
                lines: [
                  {
                    text: "Hallo Tom, hier ist Lisa. Ich kann heute leider nicht zum Fußball kommen. Ich bin krank. Spielen wir am Freitag zusammen? Ruf mich bitte an. Tschüss!",
                  },
                ],
              },
              questions: [
                {
                  prompt: "Warum ruft Lisa an?",
                  options: ["Sie hat am Freitag keine Zeit.", "Sie ist krank.", "Sie hat ihren Ball vergessen."],
                  answer: 1,
                },
              ],
            },
            {
              audio: {
                plays: 2,
                lines: [
                  {
                    text: "Guten Tag, Frau Ahmadi. Hier ist die Praxis Doktor Lang. Ihr Termin am Donnerstag um 9 Uhr geht leider nicht. Können Sie am Donnerstag um 11 Uhr kommen? Bitte rufen Sie uns zurück. Die Nummer ist 0 6 1 1 – 4 5 7 8 2.",
                  },
                ],
              },
              questions: [
                {
                  prompt: "Wann ist der neue Termin?",
                  options: ["am Donnerstag um 9 Uhr", "am Dienstag um 11 Uhr", "am Donnerstag um 11 Uhr"],
                  answer: 2,
                },
              ],
            },
            {
              audio: {
                plays: 2,
                lines: [
                  {
                    text: "Hallo Mama, ich bin's, Jonas. Ich komme heute später nach Hause, so um halb sieben. Ich lerne noch mit Ben für den Test. Bis später!",
                  },
                ],
              },
              questions: [
                {
                  prompt: "Wann kommt Jonas nach Hause?",
                  options: ["um 16:30 Uhr", "um 17:30 Uhr", "um 18:30 Uhr"],
                  answer: 2,
                },
              ],
            },
            {
              audio: {
                plays: 2,
                lines: [
                  {
                    text: "Hallo, hier ist das Autohaus König. Ihr Auto ist fertig. Sie können es heute bis 18 Uhr abholen. Morgen ist Samstag, da haben wir nur bis 12 Uhr geöffnet.",
                  },
                ],
              },
              questions: [
                {
                  prompt: "Bis wann ist das Autohaus am Samstag geöffnet?",
                  options: ["bis 12 Uhr", "bis 18 Uhr", "bis 20 Uhr"],
                  answer: 0,
                },
              ],
            },
            {
              audio: {
                plays: 2,
                lines: [
                  {
                    text: "Hi Carla, hier ist Mehmet. Wir wollen am Sonntag zusammen im Park grillen. Kannst du Salat mitbringen? Getränke und Würstchen haben wir schon. Wir treffen uns um 12 Uhr am Eingang.",
                  },
                ],
              },
              questions: [
                {
                  prompt: "Was soll Carla mitbringen?",
                  options: ["Getränke", "Salat", "Würstchen"],
                  answer: 1,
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
          id: "a1-1-w1",
          title: "Aufgabe 1",
          textType: "short personal email to a friend",
          register: "informal",
          situation:
            "Sie wohnen seit einem Monat in einer neuen Wohnung. Am Samstag machen Sie eine kleine Party. Schreiben Sie Ihrem Freund Paul eine E-Mail.",
          points: [
            "Laden Sie Paul ein.",
            "Wann beginnt die Party?",
            "Was soll Paul mitbringen?",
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
          id: "a1-1-s1",
          title: "Teil 1",
          kind: "monologue",
          textType: "introducing yourself",
          register: "neutral",
          situation: "Stellen Sie sich bitte vor. Sprechen Sie etwa eine Minute.",
          points: ["Name", "Alter", "Land", "Wohnort", "Sprachen", "Beruf", "Hobby"],
          seconds: 60,
          minutes: 5,
        },
        {
          id: "a1-1-s2",
          title: "Teil 2",
          kind: "dialogue",
          textType: "asking and answering simple questions on the topic of shopping",
          register: "neutral",
          situation:
            "Thema: Einkaufen. Ihre Prüferin bittet Sie, Fragen zu stellen, und stellt Ihnen selbst Fragen. Antworten Sie in ganzen Sätzen.",
          points: ["Stellen Sie passende Fragen mit dem genannten Wort.", "Beantworten Sie die Fragen der Prüferin."],
          examiner: [
            "Unser Thema ist Einkaufen. Bitte stellen Sie mir eine Frage mit dem Wort „Obst“.",
            "Danke. Jetzt frage ich Sie: Wo kaufen Sie gern ein?",
            "Stellen Sie mir bitte eine Frage mit dem Wort „Preis“.",
            "Und was kaufen Sie am Wochenende?",
          ],
          seconds: 20,
          minutes: 5,
        },
        {
          id: "a1-1-s3",
          title: "Teil 3",
          kind: "dialogue",
          textType: "making simple requests",
          register: "neutral",
          situation: "Sie hören kurze Situationen. Bitten Sie höflich um etwas oder fragen Sie nach etwas.",
          points: ["Formulieren Sie zu jeder Situation eine höfliche Bitte oder Frage."],
          examiner: [
            "Sie sind im Café und möchten bezahlen. Was sagen Sie?",
            "Das Fenster ist offen und Ihnen ist kalt. Bitten Sie mich um etwas.",
            "Sie brauchen einen Stift. Was sagen Sie?",
            "Sie möchten wissen, wie spät es ist. Fragen Sie mich.",
          ],
          seconds: 15,
          minutes: 5,
        },
      ],
    },
  ],
};
