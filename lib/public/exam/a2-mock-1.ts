import type { MockExam } from "./types";

const JN = ["Ja", "Nein"];
const J = 0;
const N = 1;
const ADS = ["a", "b", "c", "d", "e", "f"];

/**
 * Mock exam 1, A2. Original texts and questions written for WortSchicht in the
 * format of common A2 exams (reading, listening, writing; speaking comes
 * later); not taken from any official exam paper.
 */
export const A2_MOCK_1: MockExam = {
  slug: "a2-1",
  level: "A2",
  title: "A2 mock exam 1",
  description:
    "Daily life in Germany: a local newspaper story, a store guide, an email from a friend, small ads, radio news, a conversation about the week and a short interview.",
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
                  title: "Ein Café, in dem man reparieren kann",
                  body:
                    "Jeden ersten Samstag im Monat ist im Gemeindehaus in Bielefeld-Mitte viel los. Dann gibt es dort das „Reparatur-Café“. Die Idee ist einfach: Man bringt ein kaputtes Gerät mit, zum Beispiel einen Toaster, eine Lampe oder ein Fahrrad, und repariert es zusammen mit einem Helfer.\n\nDie Helfer sind keine Profis, aber sie haben viel Erfahrung. Klaus Meier ist 68 Jahre alt und war früher Elektriker. „Ich habe jetzt viel Zeit, und es macht mir Spaß, anderen Leuten zu helfen“, sagt er.\n\nDie Reparatur kostet nichts. Wer möchte, kann aber etwas Geld in eine Kasse geben. Davon kaufen die Helfer Werkzeug und Ersatzteile. Es gibt auch Kaffee und Kuchen, den die Besucher oft selbst backen.\n\nIm letzten Jahr haben die Helfer fast 400 Geräte repariert. Nur bei etwa jedem fünften Gerät hat es nicht geklappt.",
                },
              ],
              questions: [
                {
                  prompt: "Wann gibt es das Reparatur-Café?",
                  options: ["jeden Samstag", "einmal im Monat", "nur im Sommer"],
                  answer: 1,
                },
                {
                  prompt: "Was macht man im Reparatur-Café?",
                  options: [
                    "Man kauft gebrauchte Geräte.",
                    "Man bringt kaputte Geräte zum Profi.",
                    "Man repariert seine Sachen zusammen mit einem Helfer.",
                  ],
                  answer: 2,
                },
                {
                  prompt: "Klaus Meier …",
                  options: ["arbeitet heute noch als Elektriker.", "hilft gern anderen Menschen.", "verkauft Werkzeug."],
                  answer: 1,
                },
                {
                  prompt: "Was kostet eine Reparatur?",
                  options: ["Sie ist kostenlos.", "Fünf Euro.", "Das hängt vom Gerät ab."],
                  answer: 0,
                },
                {
                  prompt: "Wie viele Geräte konnten die Helfer im letzten Jahr nicht reparieren?",
                  options: ["fast 400", "etwa 80", "etwa 20"],
                  answer: 1,
                },
              ],
            },
          ],
        },
        {
          title: "Teil 2",
          instructions: "Read the store guide. Which floor do you go to? Choose a, b or c.",
          groups: [
            {
              texts: [
                {
                  title: "Kaufhaus Stern – Wegweiser",
                  body:
                    "4. Stock: Restaurant · Kundentoilette · Kundenservice · Fundbüro\n\n3. Stock: Möbel · Lampen · Teppiche · Betten und Bettwäsche\n\n2. Stock: Elektronik · Handys · Computer · Fernseher · Haushaltsgeräte\n\n1. Stock: Damenmode · Herrenmode · Kinderkleidung · Schuhe\n\nErdgeschoss: Parfüm · Schmuck · Taschen · Zeitschriften · Café\n\nUntergeschoss: Lebensmittel · Getränke · Haushaltswaren · Spielwaren",
                },
              ],
              questions: [
                {
                  prompt: "Sie möchten ein Ladekabel für Ihr Handy kaufen.",
                  options: ["Erdgeschoss", "2. Stock", "4. Stock"],
                  answer: 1,
                },
                {
                  prompt: "Ihr Sohn möchte ein neues Spiel.",
                  options: ["Untergeschoss", "1. Stock", "3. Stock"],
                  answer: 0,
                },
                {
                  prompt: "Sie haben gestern Ihren Schirm im Kaufhaus vergessen.",
                  options: ["Erdgeschoss", "3. Stock", "4. Stock"],
                  answer: 2,
                },
                {
                  prompt: "Sie brauchen eine neue Decke für Ihr Bett.",
                  options: ["1. Stock", "3. Stock", "Untergeschoss"],
                  answer: 1,
                },
                {
                  prompt: "Sie suchen ein Geschenk: eine schöne Kette für Ihre Mutter.",
                  options: ["Erdgeschoss", "1. Stock", "2. Stock"],
                  answer: 0,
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
                  title: "Neue Nachricht",
                  body:
                    "Hallo Deniz,\n\nwie geht es dir? Ich habe lange nichts von dir gehört! Bei mir gibt es große Neuigkeiten: Ich habe seit zwei Wochen eine neue Stelle in einem Hotel in Freiburg. Ich arbeite an der Rezeption. Die Arbeit gefällt mir sehr, weil ich jeden Tag Gäste aus vielen Ländern kennenlerne. Nur die Arbeitszeiten sind nicht so toll: Manchmal muss ich am Wochenende arbeiten.\n\nFreiburg ist eine schöne Stadt, aber eine Wohnung zu finden ist sehr schwer. Im Moment wohne ich noch bei meiner Tante. Sie ist sehr nett, aber ich möchte gern bald eine eigene Wohnung haben.\n\nIm Mai habe ich eine Woche Urlaub. Hast du Lust, mich zu besuchen? Du kannst bei meiner Tante im Gästezimmer schlafen, das hat sie schon gesagt. Wir können zusammen in den Schwarzwald fahren und wandern.\n\nSchreib mir bald!\nViele Grüße\nElena",
                },
              ],
              questions: [
                {
                  prompt: "Elena arbeitet seit zwei Wochen …",
                  options: ["in einem Restaurant.", "in einem Hotel.", "in einem Reisebüro."],
                  answer: 1,
                },
                {
                  prompt: "Was gefällt Elena an ihrer Arbeit?",
                  options: ["die Arbeitszeiten", "das Gehalt", "die Gäste aus vielen Ländern"],
                  answer: 2,
                },
                {
                  prompt: "Wo wohnt Elena im Moment?",
                  options: ["bei ihrer Tante", "in einer eigenen Wohnung", "in einer WG"],
                  answer: 0,
                },
                {
                  prompt: "Was möchte Elena im Mai machen?",
                  options: ["umziehen", "mit Deniz wandern", "eine neue Stelle suchen"],
                  answer: 1,
                },
                {
                  prompt: "Wo kann Deniz schlafen?",
                  options: ["in einem Hotel", "bei Elenas Tante", "auf einem Campingplatz"],
                  answer: 1,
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
                { label: "a", body: "Gebrauchtes Kinderfahrrad, 20 Zoll, blau, sehr guter Zustand. 60 €. Abholung in Köln-Ehrenfeld." },
                { label: "b", body: "Schwimmkurs für Erwachsene ohne Vorkenntnisse: 8 Termine, immer montags 19 Uhr im Hallenbad Süd." },
                { label: "c", body: "Suche Babysitter für zwei Kinder (4 und 7 Jahre), zweimal pro Woche nachmittags. 13 € pro Stunde." },
                { label: "d", body: "Kochkurs „Schnell und gesund“: Gerichte in 30 Minuten. Samstag 10–14 Uhr, inklusive Essen." },
                { label: "e", body: "Umzugshelfer mit Transporter: Wir helfen Ihnen beim Umzug, auch am Wochenende. Günstige Preise." },
                { label: "f", body: "Tandempartner gesucht: Ich spreche Spanisch und möchte mein Deutsch verbessern. Treffen im Café." },
              ],
              questions: [
                { prompt: "Mira ist 35 und kann nicht schwimmen. Sie möchte es endlich lernen.", options: ADS, answer: 1 },
                { prompt: "Karim zieht nächsten Monat um und hat kein Auto.", options: ADS, answer: 4 },
                { prompt: "Svetlana studiert und sucht einen Job am Nachmittag.", options: ADS, answer: 2 },
                { prompt: "Familie Braun sucht ein Geschenk für ihre Tochter. Sie wird sechs.", options: ADS, answer: 0 },
                { prompt: "Lukas möchte Spanisch lernen.", options: ADS, answer: 5 },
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
          instructions: "You will hear five short texts from the radio and the phone. You can play each one twice. Choose a, b or c.",
          groups: [
            {
              audio: {
                plays: 2,
                lines: [
                  {
                    text: "Und nun das Wetter: Heute bleibt es den ganzen Tag bewölkt, am Abend kann es etwas regnen. Morgen scheint dann wieder die Sonne, und es wird warm, bis 26 Grad.",
                  },
                ],
              },
              questions: [{ prompt: "Wie wird das Wetter morgen?", options: ["regnerisch", "bewölkt", "sonnig und warm"], answer: 2 }],
            },
            {
              audio: {
                plays: 2,
                lines: [
                  {
                    text: "Hallo Frau Celik, hier ist Herr Brandt von der Sprachschule. Ihr Kurs beginnt nicht am 3., sondern erst am 10. September. Die Uhrzeit bleibt gleich: 18 Uhr. Bis bald!",
                  },
                ],
              },
              questions: [
                {
                  prompt: "Wann beginnt der Kurs?",
                  options: ["am 3. September", "am 10. September", "am 18. September"],
                  answer: 1,
                },
              ],
            },
            {
              audio: {
                plays: 2,
                lines: [
                  {
                    text: "Verkehrsmeldung: Auf der A3 zwischen Würzburg und Nürnberg gibt es nach einem Unfall zehn Kilometer Stau. Fahren Sie bitte über die B8. Die Polizei rechnet mit zwei Stunden Wartezeit.",
                  },
                ],
              },
              questions: [
                {
                  prompt: "Was ist auf der A3 passiert?",
                  options: ["Es gibt eine Baustelle.", "Es hat einen Unfall gegeben.", "Die Straße ist wegen Schnee gesperrt."],
                  answer: 1,
                },
              ],
            },
            {
              audio: {
                plays: 2,
                lines: [
                  {
                    text: "Hi Sara, hier ist Ben. Ich stehe vor dem Kino, aber der Film ist leider ausverkauft. Wollen wir stattdessen essen gehen? Ich warte im Restaurant gegenüber auf dich.",
                  },
                ],
              },
              questions: [
                {
                  prompt: "Wo wartet Ben?",
                  options: ["vor dem Kino", "im Restaurant", "an der Bushaltestelle"],
                  answer: 1,
                },
              ],
            },
            {
              audio: {
                plays: 2,
                lines: [
                  {
                    text: "Liebe Hörerinnen und Hörer, gewinnen Sie zwei Karten für das Konzert am Samstag in der Stadthalle! Rufen Sie einfach bis Freitag um 12 Uhr bei uns an: 0 8 0 0 – 2 2 3 3 4.",
                  },
                ],
              },
              questions: [
                {
                  prompt: "Bis wann kann man anrufen?",
                  options: ["bis Freitagmittag", "bis Samstagabend", "bis Freitagabend"],
                  answer: 0,
                },
              ],
            },
          ],
        },
        {
          title: "Teil 2",
          instructions:
            "You will hear a conversation between Jan and his friend Aylin about Jan's week. You can play it once. What does Jan do on which day?",
          groups: [
            {
              audio: {
                plays: 1,
                lines: [
                  { speaker: "Aylin", text: "Hallo Jan! Wollen wir diese Woche mal zusammen kochen?" },
                  { speaker: "Jan", text: "Gern, aber meine Woche ist ziemlich voll. Am Montag habe ich nach der Arbeit Deutschkurs." },
                  { speaker: "Aylin", text: "Und am Dienstag?" },
                  { speaker: "Jan", text: "Dienstag gehe ich mit meinem Kollegen ins Fitnessstudio. Das machen wir jede Woche." },
                  { speaker: "Aylin", text: "Und Mittwoch?" },
                  { speaker: "Jan", text: "Am Mittwoch muss ich zum Zahnarzt, um halb fünf. Danach habe ich bestimmt keine Lust zu kochen." },
                  { speaker: "Aylin", text: "Das verstehe ich. Donnerstag?" },
                  { speaker: "Jan", text: "Donnerstag kommt meine Schwester zu Besuch, sie bleibt eine Nacht. Aber Freitag habe ich Zeit!" },
                  { speaker: "Aylin", text: "Am Freitag bin ich auf einer Geburtstagsparty. Und Samstag?" },
                  { speaker: "Jan", text: "Samstag helfe ich meinem Freund Tim beim Umzug. Das dauert sicher den ganzen Tag." },
                  { speaker: "Aylin", text: "Dann also nächste Woche." },
                ],
              },
              questions: [
                { prompt: "Montag", options: ["Deutschkurs", "Fitnessstudio", "Zahnarzt"], answer: 0 },
                { prompt: "Dienstag", options: ["Umzug", "Fitnessstudio", "Party"], answer: 1 },
                { prompt: "Mittwoch", options: ["Besuch", "Deutschkurs", "Zahnarzt"], answer: 2 },
                { prompt: "Donnerstag", options: ["Besuch von der Schwester", "Kochen mit Aylin", "Fitnessstudio"], answer: 0 },
                { prompt: "Samstag", options: ["Party", "Umzug", "Kochen mit Aylin"], answer: 1 },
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
                  { speaker: "Frau", text: "Guten Tag, ich möchte diese Hose zurückgeben. Sie ist mir zu klein." },
                  { speaker: "Verkäufer", text: "Haben Sie den Kassenbon dabei?" },
                  { speaker: "Frau", text: "Ja, hier. Kann ich die Hose eine Nummer größer bekommen?" },
                  { speaker: "Verkäufer", text: "Leider nicht in Blau, nur in Schwarz." },
                  { speaker: "Frau", text: "Dann nehme ich die schwarze." },
                ],
              },
              questions: [
                {
                  prompt: "Was macht die Frau?",
                  options: ["Sie bekommt ihr Geld zurück.", "Sie nimmt eine schwarze Hose.", "Sie kauft eine blaue Hose."],
                  answer: 1,
                },
              ],
            },
            {
              audio: {
                plays: 1,
                lines: [
                  { speaker: "Mann", text: "Entschuldigung, fährt dieser Bus zum Hauptbahnhof?" },
                  { speaker: "Frau", text: "Nein, das ist die Linie 12. Sie brauchen die 7. Die fährt da drüben, auf der anderen Straßenseite." },
                ],
              },
              questions: [
                {
                  prompt: "Welchen Bus muss der Mann nehmen?",
                  options: ["die Linie 12", "die Linie 7", "die Linie 17"],
                  answer: 1,
                },
              ],
            },
            {
              audio: {
                plays: 1,
                lines: [
                  { speaker: "Ärztin", text: "Was fehlt Ihnen denn?" },
                  { speaker: "Mann", text: "Mein Rücken tut seit einer Woche weh. Ich sitze den ganzen Tag am Computer." },
                  { speaker: "Ärztin", text: "Ich schreibe Ihnen Krankengymnastik auf. Und machen Sie in der Pause einen kurzen Spaziergang." },
                ],
              },
              questions: [
                {
                  prompt: "Was hat der Mann?",
                  options: ["Kopfschmerzen", "Rückenschmerzen", "Bauchschmerzen"],
                  answer: 1,
                },
              ],
            },
            {
              audio: {
                plays: 1,
                lines: [
                  { speaker: "Frau", text: "Wie war dein Urlaub in Spanien?" },
                  { speaker: "Mann", text: "Das Hotel war toll und das Essen auch. Aber leider hat es fast jeden Tag geregnet." },
                ],
              },
              questions: [
                {
                  prompt: "Was hat dem Mann im Urlaub nicht gefallen?",
                  options: ["das Hotel", "das Essen", "das Wetter"],
                  answer: 2,
                },
              ],
            },
            {
              audio: {
                plays: 1,
                lines: [
                  { speaker: "Mann", text: "Ich möchte gern ein Konto eröffnen. Was brauche ich dafür?" },
                  { speaker: "Bankangestellte", text: "Ihren Pass und Ihre Meldebescheinigung. Machen Sie am besten online einen Termin." },
                ],
              },
              questions: [
                {
                  prompt: "Was soll der Mann machen?",
                  options: ["online einen Termin machen", "sofort ein Formular ausfüllen", "morgen wiederkommen"],
                  answer: 0,
                },
              ],
            },
          ],
        },
        {
          title: "Teil 4",
          instructions: "You will hear a radio interview. You can play it twice. Are the statements right (Ja) or wrong (Nein)?",
          groups: [
            {
              audio: {
                plays: 2,
                lines: [
                  { speaker: "Moderatorin", text: "Heute ist Herr Diallo bei uns im Studio. Herr Diallo, Sie fahren jeden Tag mit dem Fahrrad zur Arbeit, richtig?" },
                  { speaker: "Herr Diallo", text: "Ja, seit drei Jahren. Vorher bin ich mit dem Auto gefahren, aber ich stand jeden Tag im Stau." },
                  { speaker: "Moderatorin", text: "Wie weit ist Ihr Weg?" },
                  { speaker: "Herr Diallo", text: "Elf Kilometer. Mit dem Fahrrad brauche ich ungefähr 35 Minuten, mit dem Auto waren es oft 45." },
                  { speaker: "Moderatorin", text: "Und im Winter? Fahren Sie dann auch?" },
                  { speaker: "Herr Diallo", text: "Meistens ja. Nur wenn Schnee liegt, nehme ich die Straßenbahn." },
                  { speaker: "Moderatorin", text: "Was sagen Ihre Kollegen dazu?" },
                  { speaker: "Herr Diallo", text: "Am Anfang haben sie gelacht. Aber jetzt fahren schon vier Kollegen mit dem Rad. Unsere Firma hat sogar Duschen eingebaut." },
                ],
              },
              questions: [
                { prompt: "Herr Diallo fährt seit drei Jahren mit dem Fahrrad zur Arbeit.", options: JN, answer: J },
                { prompt: "Mit dem Auto war er schneller.", options: JN, answer: N },
                { prompt: "Im Winter fährt er immer mit dem Auto.", options: JN, answer: N },
                { prompt: "Inzwischen fahren auch Kollegen mit dem Fahrrad.", options: JN, answer: J },
                { prompt: "In der Firma kann man jetzt duschen.", options: JN, answer: J },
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
          id: "a2-1-w1",
          title: "Aufgabe 1",
          textType: "short text message to a friend",
          register: "informal",
          situation:
            "Sie wollten heute Abend mit Ihrer Freundin Julia ins Kino gehen. Sie können aber nicht. Schreiben Sie Julia eine Nachricht.",
          points: [
            "Entschuldigen Sie sich.",
            "Warum können Sie nicht kommen?",
            "Machen Sie einen neuen Vorschlag.",
          ],
          words: 30,
          minutes: 12,
        },
        {
          id: "a2-1-w2",
          title: "Aufgabe 2",
          textType: "short formal email to a teacher",
          register: "formal",
          situation:
            "Ihr Deutschlehrer, Herr Wagner, macht am Freitag einen Ausflug mit dem Kurs. Sie möchten mitkommen, haben aber Fragen. Schreiben Sie Herrn Wagner eine E-Mail.",
          points: [
            "Bedanken Sie sich für die Einladung.",
            "Fragen Sie, wann und wo Sie sich treffen.",
            "Fragen Sie, was Sie mitbringen sollen.",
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
          id: "a2-1-s1",
          title: "Teil 1",
          kind: "dialogue",
          textType: "answering questions about yourself",
          register: "neutral",
          situation:
            "Ihre Prüferin stellt Ihnen Fragen zu Ihrer Person. Antworten Sie ausführlich, mit zwei oder drei Sätzen.",
          points: ["Beantworten Sie jede Frage.", "Geben Sie kurze Gründe oder Beispiele."],
          examiner: [
            "Wo wohnen Sie und wie gefällt es Ihnen dort?",
            "Was machen Sie beruflich, oder was möchten Sie gern machen?",
            "Was machen Sie gern in Ihrer Freizeit?",
            "Wohin möchten Sie gern einmal reisen? Warum?",
          ],
          seconds: 25,
          minutes: 5,
        },
        {
          id: "a2-1-s2",
          title: "Teil 2",
          kind: "monologue",
          textType: "talking about your life",
          register: "neutral",
          situation: "Erzählen Sie etwas über ein Fest, das Sie gern feiern. Sprechen Sie etwa eineinhalb Minuten.",
          points: [
            "Welches Fest feiern Sie gern?",
            "Mit wem feiern Sie?",
            "Was essen oder trinken Sie?",
            "Was gefällt Ihnen an diesem Fest besonders?",
          ],
          seconds: 90,
          minutes: 5,
        },
        {
          id: "a2-1-s3",
          title: "Teil 3",
          kind: "dialogue",
          textType: "planning something together with a friend",
          register: "informal",
          situation:
            "Sie möchten mit Ihrer Freundin Lea am Samstag ein Geschenk für einen Kollegen kaufen. Finden Sie zusammen eine Zeit und planen Sie den Einkauf. Lea spricht zuerst.",
          points: [
            "Sagen Sie, wann Sie Zeit haben.",
            "Machen Sie einen Vorschlag für das Geschenk.",
            "Schlagen Sie einen Treffpunkt vor.",
          ],
          examiner: [
            "Hallo! Wann hast du am Samstag Zeit? Ich muss bis 11 Uhr arbeiten.",
            "Ich habe am Nachmittag Zeit, ab 14 Uhr. Passt dir das?",
            "Prima. Und was kaufen wir? Hast du eine Idee?",
            "Gute Idee! Wo treffen wir uns?",
          ],
          seconds: 25,
          minutes: 5,
        },
      ],
    },
  ],
};
