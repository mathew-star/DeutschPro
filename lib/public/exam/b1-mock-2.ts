import type { MockExam } from "./types";

const RF = ["Richtig", "Falsch"];
const R = 0;
const F = 1;
const ADS = ["a", "b", "c", "d", "e", "f"];

/**
 * Mock exam 2, B1. Original texts and questions written for WortSchicht in the
 * style of common B1 exams; not taken from any official exam paper.
 */
export const B1_MOCK_2: MockExam = {
  slug: "b1-2",
  level: "B1",
  title: "B1 mock exam 2",
  description:
    "Health, neighbours and work: a blog about a first winter in Germany, an article on repair cafés, ads, phone messages, a talk at a care home, a conversation between colleagues and a complaint email.",
  sections: [
    {
      id: "lesen",
      title: "Reading",
      titleDe: "Lesen",
      minutes: 30,
      parts: [
        {
          title: "Teil 1",
          instructions: "Read the blog post. Are the statements right (Richtig) or wrong (Falsch)?",
          groups: [
            {
              texts: [
                {
                  title: "Mein erster Winter in Deutschland",
                  body: "Hallo zusammen! Seit acht Monaten lebe ich jetzt in Leipzig und arbeite als Pflegefachkraft in einem Seniorenheim. Viele von euch haben mich gefragt, wie mein erster Winter war. Hier also mein ehrlicher Bericht.\n\nIm Oktober fand ich das Wetter noch romantisch: bunte Blätter, Nebel am Morgen, heißer Tee. Aber im Dezember wurde es um vier Uhr nachmittags dunkel, und wenn ich vom Frühdienst nach Hause kam, war ich oft müde und schlecht gelaunt. Eine Kollegin hat mir dann den Tipp gegeben, Vitamin D zu nehmen und in der Mittagspause kurz spazieren zu gehen. Das hat wirklich geholfen.\n\nDas Beste am Winter waren für mich die Weihnachtsmärkte. Ich war mit meinen Kolleginnen auf drei verschiedenen Märkten und habe zum ersten Mal Glühwein ohne Alkohol probiert. Weihnachten selbst war schwierig, weil ich meine Familie in Kochi sehr vermisst habe. Wir haben aber lange per Video telefoniert, und ein Kollege hat mich zum Essen mit seiner Familie eingeladen.\n\nMein Tipp für alle, die bald kommen: Kauft eure Winterjacke und gute Schuhe erst hier. In Indien findet man selten Kleidung, die wirklich warm genug ist. Und lernt die Wörter für Glatteis und Streusalz – die braucht man!",
                },
              ],
              questions: [
                { prompt: "Die Autorin arbeitet in einem Krankenhaus in Leipzig.", options: RF, answer: F },
                { prompt: "Im Oktober gefiel ihr das Wetter noch.", options: RF, answer: R },
                { prompt: "Eine Kollegin hat ihr gegen die schlechte Laune geholfen.", options: RF, answer: R },
                { prompt: "Auf dem Weihnachtsmarkt hat sie Glühwein mit Alkohol getrunken.", options: RF, answer: F },
                { prompt: "Weihnachten hat sie bei ihrer Familie in Indien verbracht.", options: RF, answer: F },
                { prompt: "Sie empfiehlt, warme Kleidung in Deutschland zu kaufen.", options: RF, answer: R },
              ],
            },
          ],
        },
        {
          title: "Teil 2",
          instructions: "Read the newspaper article and choose the right answer: a, b or c.",
          groups: [
            {
              texts: [
                {
                  title: "Reparieren statt wegwerfen",
                  body: "Jeden ersten Samstag im Monat ist das Gemeindezentrum in Kassel-Nord voll: Menschen bringen kaputte Toaster, Lampen, Fahrräder und Kleidung mit. Im Repair-Café helfen ehrenamtliche Helferinnen und Helfer dabei, die Sachen wieder in Ordnung zu bringen. Bezahlen muss man nichts, aber viele lassen eine kleine Spende da.\n\n„Wir reparieren nicht für die Leute, sondern mit ihnen“, erklärt Organisator Helmut Fischer, ein pensionierter Elektriker. Die Besucher sollen selbst lernen, wie man ein Gerät öffnet oder einen Knopf annäht. So können sie beim nächsten Mal vielleicht allein reparieren.\n\nNicht alles lässt sich retten. Ungefähr zwei Drittel der Geräte funktionieren nach dem Besuch wieder. Bei manchen neuen Produkten ist es schwierig, weil die Hersteller keine Ersatzteile verkaufen. Fischer findet das ärgerlich: „Ein Wasserkocher, der nach zwei Jahren kaputtgeht, gehört nicht in den Müll.“\n\nDas Repair-Café sucht weitere Helfer, besonders Leute, die nähen können oder sich mit Handys auskennen. Wer mitmachen möchte, kann einfach an einem der Samstage vorbeikommen.",
                },
              ],
              questions: [
                {
                  prompt: "Was ist ein Repair-Café?",
                  options: [
                    "Ein Geschäft, das alte Geräte verkauft.",
                    "Ein Treffpunkt, an dem man kaputte Dinge gemeinsam repariert.",
                    "Ein Café, in dem Elektriker arbeiten.",
                  ],
                  answer: 1,
                },
                {
                  prompt: "Was ist Helmut Fischer wichtig?",
                  options: [
                    "Dass die Besucher selbst etwas lernen.",
                    "Dass alle eine Spende geben.",
                    "Dass nur Elektrogeräte repariert werden.",
                  ],
                  answer: 0,
                },
                {
                  prompt: "Warum kann man manche neue Geräte schlecht reparieren?",
                  options: [
                    "Weil sie zu teuer sind.",
                    "Weil es keine Ersatzteile gibt.",
                    "Weil die Helfer keine Zeit haben.",
                  ],
                  answer: 1,
                },
                {
                  prompt: "Wen sucht das Repair-Café?",
                  options: [
                    "Leute, die kaputte Handys spenden.",
                    "Einen neuen Organisator.",
                    "Helfer, die nähen können oder Handys kennen.",
                  ],
                  answer: 2,
                },
              ],
            },
          ],
        },
        {
          title: "Teil 3",
          instructions:
            "Five people are looking for something. Read the ads a–f and choose the right ad for each person. One ad is not needed.",
          groups: [
            {
              texts: [
                {
                  label: "a",
                  body: "Fachsprachkurs Pflege B1–B2: Übergabe, Dokumentation und Gespräche mit Patienten üben. Abends online, 2× pro Woche. Kann vom Arbeitgeber bezahlt werden.",
                },
                {
                  label: "b",
                  body: "Erste-Hilfe-Kurs für den Führerschein: ein Samstag, 9–17 Uhr. Mit Bescheinigung. Anmeldung beim Roten Kreuz.",
                },
                {
                  label: "c",
                  body: "Mieterverein Süd: Probleme mit dem Vermieter? Wir beraten Mitglieder kostenlos, auch zu Nebenkosten und Kaution. Termine dienstags und donnerstags.",
                },
                {
                  label: "d",
                  body: "Kinderbetreuung am Wochenende: Unsere Kita „Sonnenschein“ betreut Kinder von Eltern im Schichtdienst auch samstags und sonntags, 6–20 Uhr.",
                },
                {
                  label: "e",
                  body: "Lauftreff „Schritt für Schritt“: Für Menschen nach einer Krankheit oder Operation. Mit Physiotherapeutin, langsames Tempo, Mittwoch 17 Uhr.",
                },
                {
                  label: "f",
                  body: "Steuererklärung leicht gemacht: Workshop für Arbeitnehmer, die zum ersten Mal in Deutschland eine Steuererklärung machen. Auch auf Englisch.",
                },
              ],
              questions: [
                {
                  prompt: "Jomon arbeitet seit Januar in Deutschland und möchte Geld vom Finanzamt zurückbekommen.",
                  options: ADS,
                  answer: 5,
                },
                {
                  prompt: "Svenja ist Krankenpflegerin, arbeitet oft am Wochenende und hat einen kleinen Sohn.",
                  options: ADS,
                  answer: 3,
                },
                {
                  prompt: "Herr Ali hatte eine Knie-Operation und möchte wieder vorsichtig Sport machen.",
                  options: ADS,
                  answer: 4,
                },
                {
                  prompt: "Frau Kovač soll für ihre Wohnung 400 € Nebenkosten nachzahlen und findet das zu viel.",
                  options: ADS,
                  answer: 2,
                },
                {
                  prompt: "Ann Mary versteht ihre Patienten gut, hat aber Probleme bei der Übergabe im Team.",
                  options: ADS,
                  answer: 0,
                },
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
      minutes: 25,
      parts: [
        {
          title: "Teil 1",
          instructions:
            "You will hear four short texts. You can play each text twice. Answer two questions for each text.",
          groups: [
            {
              audio: {
                plays: 2,
                lines: [
                  {
                    text: "Guten Tag, hier spricht Frau Möller vom Personalbüro des Klinikums. Ihre Unterlagen für die Anerkennung sind fast vollständig. Es fehlt nur noch die Kopie Ihres Sprachzertifikats. Bitte schicken Sie sie uns bis Ende der Woche per E-Mail. Ihren ersten Arbeitstag haben wir auf den 1. März gelegt. Bei Fragen erreichen Sie mich vormittags unter der Durchwahl 214.",
                  },
                ],
              },
              questions: [
                { prompt: "Alle Unterlagen sind schon vollständig.", options: RF, answer: F },
                {
                  prompt: "Was soll die Person schicken?",
                  options: ["ihren Arbeitsvertrag", "eine Kopie des Sprachzertifikats", "ein Foto"],
                  answer: 1,
                },
              ],
            },
            {
              audio: {
                plays: 2,
                lines: [
                  {
                    text: "Liebe Fahrgäste, wegen Bauarbeiten fährt die Straßenbahnlinie 3 vom 10. bis 24. Juli nur bis zur Haltestelle Marktplatz. Zwischen Marktplatz und Klinikum fahren Ersatzbusse alle zehn Minuten. Bitte planen Sie etwa fünfzehn Minuten mehr Zeit ein.",
                  },
                ],
              },
              questions: [
                { prompt: "Die Linie 3 fährt im Juli nicht bis zum Klinikum.", options: RF, answer: R },
                {
                  prompt: "Wie oft fahren die Ersatzbusse?",
                  options: ["alle 5 Minuten", "alle 10 Minuten", "alle 15 Minuten"],
                  answer: 1,
                },
              ],
            },
            {
              audio: {
                plays: 2,
                lines: [
                  {
                    text: "Hi Lisa, hier ist Kerem. Du, ich habe gerade gesehen, dass ich am Samstag doch Dienst habe. Wir wollten ja zusammen zum Konzert. Meine Karte möchte ich nicht verfallen lassen – vielleicht hat deine Schwester Lust mitzugehen? Dann kann sie die Karte einfach haben, sie muss nichts bezahlen. Sag mir bis morgen Bescheid, sonst verkaufe ich sie im Internet.",
                  },
                ],
              },
              questions: [
                { prompt: "Kerem kann am Samstag nicht zum Konzert gehen.", options: RF, answer: R },
                {
                  prompt: "Was möchte Kerem mit seiner Karte machen?",
                  options: [
                    "Er will sie Lisas Schwester schenken.",
                    "Er will sie zurückgeben.",
                    "Er will sie Lisa verkaufen.",
                  ],
                  answer: 0,
                },
              ],
            },
            {
              audio: {
                plays: 2,
                lines: [
                  {
                    text: "Und nun der Veranstaltungstipp für das Wochenende: Am Sonntag lädt das Klinikum Süd von 11 bis 16 Uhr zum Tag der offenen Tür ein. Besucher können den Rettungshubschrauber besichtigen und an kostenlosen Gesundheitschecks teilnehmen. Für Kinder gibt es ein Teddybär-Krankenhaus. Der Eintritt ist frei, Parkplätze gibt es allerdings nur wenige. Nehmen Sie also am besten den Bus.",
                  },
                ],
              },
              questions: [
                { prompt: "Der Eintritt zum Tag der offenen Tür kostet etwas.", options: RF, answer: F },
                {
                  prompt: "Was wird den Besuchern empfohlen?",
                  options: ["früh zu kommen", "mit dem Bus zu fahren", "sich vorher anzumelden"],
                  answer: 1,
                },
              ],
            },
          ],
        },
        {
          title: "Teil 2",
          instructions:
            "You will hear a talk on the first day at a care home. You can play it once. Read the questions first, then choose a, b or c.",
          groups: [
            {
              audio: {
                plays: 1,
                lines: [
                  {
                    speaker: "Frau Weber",
                    text: "Herzlich willkommen im Haus Lindenhof! Ich bin Sabine Weber, die Pflegedienstleitung. Schön, dass Sie heute zu dritt bei uns anfangen. Ich erkläre Ihnen kurz das Wichtigste für die ersten Wochen.",
                  },
                  {
                    speaker: "Frau Weber",
                    text: "Wir haben 80 Bewohnerinnen und Bewohner auf drei Wohnbereichen. Sie arbeiten in den ersten vier Wochen immer zusammen mit einer Mentorin oder einem Mentor. Ihr Mentor zeigt Ihnen die Abläufe und ist Ihr erster Ansprechpartner, wenn Sie Fragen haben.",
                  },
                  {
                    speaker: "Frau Weber",
                    text: "Die Dokumentation machen wir am Tablet. Bitte schreiben Sie alles direkt nach der Pflege ein und nicht erst am Ende der Schicht. Eine Schulung für das Programm bekommen Sie am Donnerstag.",
                  },
                  {
                    speaker: "Frau Weber",
                    text: "Ihre Dienstkleidung holen Sie bitte heute noch in der Wäscherei im Keller ab. Schuhe bringen Sie selbst mit. Und noch etwas: Den Dienstplan für den nächsten Monat hängen wir immer am 20. aus. Wünsche für freie Tage müssen Sie bis zum 10. eintragen.",
                  },
                ],
              },
              questions: [
                {
                  prompt: "Mit wem arbeiten die neuen Mitarbeiter in den ersten Wochen?",
                  options: ["allein", "mit einer Mentorin oder einem Mentor", "mit der Pflegedienstleitung"],
                  answer: 1,
                },
                {
                  prompt: "Wann soll man die Pflege dokumentieren?",
                  options: ["am Ende der Schicht", "am Donnerstag", "direkt nach der Pflege"],
                  answer: 2,
                },
                {
                  prompt: "Was müssen die neuen Mitarbeiter selbst mitbringen?",
                  options: ["Dienstkleidung", "Schuhe", "ein Tablet"],
                  answer: 1,
                },
                {
                  prompt: "Bis wann muss man Wünsche für freie Tage eintragen?",
                  options: ["bis zum 10.", "bis zum 20.", "bis Donnerstag"],
                  answer: 0,
                },
              ],
            },
          ],
        },
        {
          title: "Teil 3",
          instructions:
            "You will hear a conversation between two colleagues, Nina and Thomas. You can play it once. Are the statements right or wrong?",
          groups: [
            {
              audio: {
                plays: 1,
                lines: [
                  { speaker: "Nina", text: "Thomas, hast du kurz Zeit? Ich habe eine Frage wegen des Dienstplans." },
                  { speaker: "Thomas", text: "Klar. Was gibt's?" },
                  {
                    speaker: "Nina",
                    text: "Meine Eltern kommen im August aus Indien zu Besuch. Ich habe vergessen, rechtzeitig Urlaub einzutragen, und jetzt habe ich in der zweiten Augustwoche fünf Nachtdienste.",
                  },
                  {
                    speaker: "Thomas",
                    text: "Oh, das ist blöd. Aber ich könnte vielleicht tauschen. Ich habe in der dritten Augustwoche Nachtdienst. Wann kommen deine Eltern genau?",
                  },
                  { speaker: "Nina", text: "Am 9. August, und sie bleiben drei Wochen." },
                  {
                    speaker: "Thomas",
                    text: "Dann passt das doch. Du machst meine Nachtdienste in der dritten Woche, und ich übernehme deine in der zweiten. Wir müssen es aber mit Frau Brandt besprechen.",
                  },
                  {
                    speaker: "Nina",
                    text: "Natürlich. Ich schreibe ihr heute noch eine E-Mail. Vielen Dank, Thomas! Darf ich dich als Dankeschön mal zu einem Kerala-Essen einladen?",
                  },
                  { speaker: "Thomas", text: "Sehr gern! Aber bitte nicht zu scharf." },
                ],
              },
              questions: [
                { prompt: "Ninas Eltern kommen im August zu Besuch.", options: RF, answer: R },
                { prompt: "Nina hat schon Urlaub für August eingetragen.", options: RF, answer: F },
                { prompt: "Thomas hat in der dritten Augustwoche Nachtdienst.", options: RF, answer: R },
                { prompt: "Nina und Thomas dürfen den Dienst ohne Erlaubnis tauschen.", options: RF, answer: F },
                { prompt: "Nina möchte Thomas zum Essen einladen.", options: RF, answer: R },
              ],
            },
          ],
        },
      ],
    },
    {
      id: "sprachbausteine",
      title: "Grammar",
      titleDe: "Sprachbausteine",
      minutes: 15,
      parts: [
        {
          title: "Teil 1",
          instructions: "Read the email. Choose the right word for each gap [1]–[10].",
          groups: [
            {
              gapText:
                "Sehr geehrte Damen und Herren,\n\nich wohne seit März in der Wohnung im zweiten Stock, Lessingstraße 14. Leider muss ich mich heute über ein Problem beschweren, [1] schon seit drei Wochen besteht.\n\nIn meinem Badezimmer ist die Decke feucht, und es [2] sich langsam Schimmel. Ich habe den Hausmeister schon zweimal angerufen, [3] bis jetzt ist niemand gekommen. Da ich [4] Pflegekraft im Schichtdienst arbeite, schlafe ich oft am Tag. Der Geruch stört mich sehr, und ich mache mir Sorgen [5] meine Gesundheit.\n\nIch bitte Sie deshalb, das Problem so schnell [6] möglich zu lösen. [7] ein Handwerker kommen soll, bin ich am Montag und Dienstag den ganzen Tag zu Hause. An den anderen Tagen können Sie den Schlüssel bei meiner Nachbarin, Frau Ilić, [8].\n\nSollte das Problem bis Ende des Monats nicht gelöst [9], werde ich mich an den Mieterverein wenden. Ich hoffe aber, dass wir eine gute Lösung finden.\n\nIch [10] mich über eine schnelle Antwort.\n\nMit freundlichen Grüßen\nLiya Joseph",
              questions: [
                { prompt: "[1]", options: ["das", "dass", "was"], answer: 0 },
                { prompt: "[2]", options: ["bildet", "macht", "wird"], answer: 0 },
                { prompt: "[3]", options: ["denn", "aber", "oder"], answer: 1 },
                { prompt: "[4]", options: ["wie", "als", "für"], answer: 1 },
                { prompt: "[5]", options: ["über", "für", "um"], answer: 2 },
                { prompt: "[6]", options: ["als", "wie", "dass"], answer: 1 },
                { prompt: "[7]", options: ["Falls", "Ob", "Damit"], answer: 0 },
                { prompt: "[8]", options: ["abholen", "abgeholt", "abzuholen"], answer: 0 },
                { prompt: "[9]", options: ["haben", "werden", "sein"], answer: 1 },
                { prompt: "[10]", options: ["freue", "freuen", "freut"], answer: 0 },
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
      minutes: 60,
      parts: [],
      writing: [
        {
          id: "b1-2-w1",
          title: "Aufgabe 1",
          textType: "personal email to a friend",
          register: "informal",
          situation:
            "Sie haben vor kurzem eine neue Stelle angefangen. Ihre Freundin Clara möchte wissen, wie es Ihnen geht. Schreiben Sie Clara eine E-Mail.",
          points: [
            "Beschreiben Sie Ihre neue Arbeit.",
            "Erzählen Sie, was am Anfang schwierig war.",
            "Schlagen Sie ein Treffen vor.",
          ],
          words: 80,
          minutes: 20,
        },
        {
          id: "b1-2-w2",
          title: "Aufgabe 2",
          textType: "opinion post in an online guest book",
          register: "neutral",
          situation:
            "Sie haben in einer Sendung im Fernsehen eine Diskussion zum Thema „Sollte man Bargeld abschaffen und nur noch mit Karte bezahlen?“ gesehen. Im Online-Gästebuch der Sendung schreiben Zuschauer ihre Meinung. Schreiben Sie Ihre Meinung.",
          points: ["Sagen Sie Ihre Meinung und begründen Sie sie.", "Nennen Sie ein Beispiel aus Ihrer Erfahrung."],
          words: 80,
          minutes: 25,
        },
        {
          id: "b1-2-w3",
          title: "Aufgabe 3",
          textType: "formal email to a course leader",
          register: "formal",
          situation:
            "Sie haben sich für einen Deutschkurs am Abend angemeldet. Wegen eines neuen Dienstplans können Sie nächste Woche nicht teilnehmen. Schreiben Sie Ihrer Kursleiterin, Frau Engel.",
          points: ["Entschuldigen Sie sich höflich.", "Erklären Sie den Grund.", "Fragen Sie nach den Materialien."],
          words: 40,
          minutes: 15,
        },
      ],
    },
    {
      id: "sprechen",
      title: "Speaking",
      titleDe: "Sprechen",
      minutes: 20,
      parts: [],
      speaking: [
        {
          id: "b1-2-s1",
          title: "Teil 1",
          kind: "dialogue",
          textType: "planning something together with a colleague",
          register: "informal",
          situation:
            "Eine neue Kollegin aus dem Ausland beginnt nächste Woche auf Ihrer Station. Sie und Ihre Kollegin Jana möchten ihr den Start erleichtern. Jana spricht zuerst. Machen Sie Vorschläge und reagieren Sie auf ihre Vorschläge.",
          points: [
            "Begrüßung am ersten Tag",
            "Hilfe bei Formularen und Behörden",
            "gemeinsame Freizeit",
            "Wer macht was?",
          ],
          examiner: [
            "Hallo! Nächste Woche kommt ja die neue Kollegin. Was können wir für sie tun?",
            "Gute Idee. Wie sollen wir sie am ersten Tag begrüßen?",
            "Sie muss bestimmt noch viele Formulare ausfüllen. Wie können wir ihr dabei helfen?",
            "Sollen wir auch in der Freizeit etwas mit ihr unternehmen? Was schlägst du vor?",
            "Okay, und wer kümmert sich um was?",
          ],
          seconds: 30,
          minutes: 7,
        },
        {
          id: "b1-2-s2",
          title: "Teil 2",
          kind: "monologue",
          textType: "short presentation on a topic",
          register: "neutral",
          situation: "Präsentieren Sie das Thema „Sollte man im Ausland arbeiten?“. Sprechen Sie etwa drei Minuten.",
          points: [
            "Stellen Sie Ihr Thema vor und erklären Sie, wie Ihre Präsentation aufgebaut ist.",
            "Berichten Sie von Ihrer Situation oder einem Erlebnis.",
            "Beschreiben Sie, wie es in Ihrem Heimatland ist.",
            "Nennen Sie Vor- und Nachteile und sagen Sie Ihre Meinung.",
            "Beenden Sie Ihre Präsentation und bedanken Sie sich.",
          ],
          seconds: 180,
          minutes: 8,
        },
        {
          id: "b1-2-s3",
          title: "Teil 3",
          kind: "dialogue",
          textType: "answering questions about your presentation",
          register: "neutral",
          situation:
            "Ihre Prüferin hat Ihre Präsentation gehört und stellt Ihnen Fragen dazu. Antworten Sie ausführlich.",
          points: ["Beantworten Sie die Fragen.", "Begründen Sie Ihre Antworten."],
          examiner: [
            "Vielen Dank für Ihre Präsentation. Was vermissen Sie am meisten, wenn Sie nicht in Ihrem Heimatland sind?",
            "Welche Tipps würden Sie jemandem geben, der bald im Ausland anfängt?",
          ],
          seconds: 40,
          minutes: 5,
        },
      ],
    },
  ],
};
