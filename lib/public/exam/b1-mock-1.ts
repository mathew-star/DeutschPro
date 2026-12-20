import type { MockExam } from "./types";

const RF = ["Richtig", "Falsch"];
const R = 0;
const F = 1;
const ADS = ["a", "b", "c", "d", "e", "f"];

/**
 * Mock exam 1, B1. Original texts and questions written for WortSchicht in the
 * style of common B1 exams; not taken from any official exam paper.
 */
export const B1_MOCK_1: MockExam = {
  slug: "b1-1",
  level: "B1",
  title: "B1 mock exam 1",
  description:
    "Everyday life and work in Germany: a blog, a newspaper article, course ads, phone messages, announcements, a first day at work and a job application email.",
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
                  title: "Mein erstes Jahr in Stuttgart",
                  body:
                    "Hallo zusammen! Vor genau einem Jahr bin ich aus Kochi nach Stuttgart gekommen. Am Anfang war alles neu: das Wetter, das Essen und natürlich die Sprache. In Indien hatte ich schon einen B1-Kurs gemacht, aber am ersten Tag im Supermarkt habe ich fast nichts verstanden, weil viele Leute hier Schwäbisch sprechen.\n\nMeine Kollegin Sabine hat mir dann sehr geholfen. Sie hat mir gezeigt, wie man ein Monatsticket für Bus und Bahn kauft, und mich zu ihrem Sportverein mitgenommen. Dort spiele ich jetzt jeden Donnerstag Badminton.\n\nDas Schwierigste war die Wohnungssuche. Drei Monate habe ich in einem kleinen Zimmer im Wohnheim gewohnt, bis ich endlich eine Zweizimmerwohnung gefunden habe. Sie ist nicht billig, aber sie liegt nur zehn Minuten von meiner Arbeit entfernt.\n\nInzwischen fühle ich mich hier wohl. Nur meine Familie vermisse ich sehr. Im Dezember fliege ich zum ersten Mal nach Hause – ich zähle schon die Tage! Priya",
                },
              ],
              questions: [
                { prompt: "Priya hat schon in Indien Deutsch gelernt.", options: RF, answer: R },
                { prompt: "Im Supermarkt hat Priya am Anfang alles gut verstanden.", options: RF, answer: F },
                { prompt: "Sabine hat Priya beim Kauf eines Tickets geholfen.", options: RF, answer: R },
                { prompt: "Priya spielt am Wochenende Badminton.", options: RF, answer: F },
                { prompt: "Priya hat sofort eine eigene Wohnung gefunden.", options: RF, answer: F },
                { prompt: "Seit sie in Deutschland ist, war Priya noch nicht in Indien.", options: RF, answer: R },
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
                  title: "Sprachpaten helfen neuen Pflegekräften",
                  body:
                    "Immer mehr Krankenhäuser in Deutschland stellen Pflegekräfte aus dem Ausland ein. Viele von ihnen haben eine sehr gute Ausbildung, aber die Sprache ist im Alltag oft das größte Problem. Das Klinikum in Kassel hat deshalb vor zwei Jahren ein Patenprogramm gestartet.\n\nJede neue Kollegin und jeder neue Kollege bekommt für die ersten sechs Monate einen „Sprachpaten“ aus dem Team. Die Paten sind keine Lehrer. Sie treffen sich einmal pro Woche mit den neuen Kollegen, erklären typische Wörter aus dem Stationsalltag und üben zum Beispiel Telefongespräche mit Ärzten. Für diese Treffen bekommen sie eine Stunde Arbeitszeit pro Woche.\n\n„Am Anfang hatten wir Angst, dass das zu viel Zeit kostet“, sagt Pflegedirektorin Martina Krüger. „Aber die neuen Kollegen arbeiten jetzt viel schneller selbstständig, und es gibt weniger Missverständnisse.“ Auch die Paten profitieren: Viele sagen, dass sie durch das Programm andere Kulturen besser kennengelernt haben.\n\nIm nächsten Jahr möchte das Klinikum das Programm auch für neue Ärztinnen und Ärzte anbieten.",
                },
              ],
              questions: [
                {
                  prompt: "Was ist laut Text oft das größte Problem für Pflegekräfte aus dem Ausland?",
                  options: ["ihre Ausbildung", "die Sprache im Alltag", "die Arbeitszeiten"],
                  answer: 1,
                },
                {
                  prompt: "Was machen die Sprachpaten?",
                  options: [
                    "Sie geben offiziellen Deutschunterricht.",
                    "Sie machen mit den neuen Kollegen die Sprachprüfung.",
                    "Sie üben mit den neuen Kollegen Situationen aus dem Stationsalltag.",
                  ],
                  answer: 2,
                },
                {
                  prompt: "Wie findet die Pflegedirektorin das Programm heute?",
                  options: [
                    "Es hat Vorteile für die Arbeit auf der Station.",
                    "Es kostet zu viel Zeit.",
                    "Es ist nur für die Paten interessant.",
                  ],
                  answer: 0,
                },
                {
                  prompt: "Was plant das Klinikum?",
                  options: [
                    "Das Programm soll kürzer werden.",
                    "Die Paten sollen mehr Geld bekommen.",
                    "Auch neue Ärzte sollen Paten bekommen.",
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
                  body: "Abendkurs Deutsch B1–B2: montags und mittwochs 18:30–20:45 Uhr in der Volkshochschule Mitte. Mit Vorbereitung auf die B1-Prüfung. 12 Wochen, 240 €.",
                },
                {
                  label: "b",
                  body: "Fahrschule Schneider: Führerschein Klasse B. Theorieunterricht auch auf Englisch und Türkisch. Intensivkurse in den Schulferien.",
                },
                {
                  label: "c",
                  body: "Erste-Hilfe-Kurs am Samstag, 9–17 Uhr. Wichtig für den Führerschein und für viele Berufe. Anmeldung online, 60 €.",
                },
                {
                  label: "d",
                  body: "Online-Sprachcafé: jeden Sonntag um 11 Uhr, kostenlos. Deutsch sprechen in kleinen Gruppen. Alle Niveaus sind willkommen.",
                },
                {
                  label: "e",
                  body: "Familienzentrum Nord: Betreuungsplätze für Kinder von 1 bis 3 Jahren, Montag bis Freitag 7–16 Uhr. Auch für Eltern im Schichtdienst.",
                },
                {
                  label: "f",
                  body: "Computerkurs für Anfänger: E-Mails schreiben, Online-Formulare ausfüllen, sicher im Internet. Dienstag vormittags, vier Termine.",
                },
              ],
              questions: [
                {
                  prompt: "Ahmed arbeitet tagsüber und möchte sich auf die B1-Prüfung vorbereiten.",
                  options: ADS,
                  answer: 0,
                },
                {
                  prompt: "Olena möchte ohne Kosten mit anderen Deutsch sprechen. Sie hat nur am Wochenende Zeit.",
                  options: ADS,
                  answer: 3,
                },
                {
                  prompt: "Joseph braucht für seine Fahrprüfung noch einen Kurs in Erster Hilfe.",
                  options: ADS,
                  answer: 2,
                },
                {
                  prompt: "Maria sucht jemanden, der auf ihre zweijährige Tochter aufpasst, während sie arbeitet.",
                  options: ADS,
                  answer: 4,
                },
                {
                  prompt: "Tomasz möchte lernen, wie man Formulare von Behörden im Internet ausfüllt.",
                  options: ADS,
                  answer: 5,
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
                    text: "Hallo Frau Okafor, hier ist die Praxis Doktor Berger. Sie haben morgen um 9 Uhr einen Termin bei uns. Leider ist Doktor Berger krank. Wir können Ihnen einen neuen Termin am Freitag um 14 Uhr 30 anbieten. Bitte rufen Sie uns bis heute Abend zurück, damit wir den Termin reservieren können. Vielen Dank und auf Wiederhören.",
                  },
                ],
              },
              questions: [
                { prompt: "Der Termin morgen findet nicht statt.", options: RF, answer: R },
                {
                  prompt: "Wann ist der neue Termin?",
                  options: ["morgen um 9 Uhr", "am Freitag um 14:30 Uhr", "heute Abend"],
                  answer: 1,
                },
              ],
            },
            {
              audio: {
                plays: 2,
                lines: [
                  {
                    text: "Achtung an Gleis 4: Der Regionalexpress nach Ulm, planmäßige Abfahrt 17 Uhr 12, hat heute etwa 20 Minuten Verspätung. Grund ist eine Störung an einem Signal. Reisende nach Göppingen nehmen bitte die S-Bahn auf Gleis 2, Abfahrt 17 Uhr 18. Wir bitten um Entschuldigung.",
                  },
                ],
              },
              questions: [
                { prompt: "Der Zug nach Ulm fällt heute aus.", options: RF, answer: F },
                {
                  prompt: "Was sollen Reisende nach Göppingen tun?",
                  options: ["20 Minuten warten", "einen Bus nehmen", "die S-Bahn auf Gleis 2 nehmen"],
                  answer: 2,
                },
              ],
            },
            {
              audio: {
                plays: 2,
                lines: [
                  {
                    text: "Und jetzt das Wetter für Baden-Württemberg: Am Vormittag ist es noch sonnig, aber ab dem Nachmittag kommen von Westen Wolken und kräftiger Regen. Am Abend sind auch Gewitter möglich. Die Temperaturen liegen zwischen 18 und 23 Grad. Am Wochenende wird es dann wieder trockener, aber kühler.",
                  },
                ],
              },
              questions: [
                { prompt: "Am Nachmittag soll es regnen.", options: RF, answer: R },
                {
                  prompt: "Wie wird das Wetter am Wochenende?",
                  options: ["heiß und sonnig", "trocken, aber kühler", "mit Gewittern"],
                  answer: 1,
                },
              ],
            },
            {
              audio: {
                plays: 2,
                lines: [
                  {
                    text: "Hallo Herr Mensah, hier ist Frau Wolf aus der Personalabteilung. Ihr Arbeitsvertrag ist fertig. Sie können ihn ab Montag bei uns im Büro im zweiten Stock abholen. Bitte bringen Sie Ihren Pass und Ihre Steuer-ID mit. Wenn Sie Fragen haben, erreichen Sie mich unter der Durchwahl 2 1 4.",
                  },
                ],
              },
              questions: [
                { prompt: "Herr Mensah soll den Vertrag per Post schicken.", options: RF, answer: F },
                {
                  prompt: "Was soll Herr Mensah mitbringen?",
                  options: [
                    "seinen Pass und seine Steuer-ID",
                    "ein Foto und seinen Lebenslauf",
                    "seine Versichertenkarte",
                  ],
                  answer: 0,
                },
              ],
            },
          ],
        },
        {
          title: "Teil 2",
          instructions:
            "You will hear a talk on the first day at a new job. You can play it once. Read the questions first, then choose a, b or c.",
          groups: [
            {
              audio: {
                plays: 1,
                lines: [
                  {
                    text: "Guten Morgen und herzlich willkommen im Seniorenzentrum Lindenhof! Mein Name ist Claudia Brandt, ich leite den Wohnbereich 2 und zeige Ihnen heute das Haus. Wir beginnen hier im Erdgeschoss. Rechts sehen Sie die Cafeteria. Sie ist von 8 bis 18 Uhr geöffnet, und für Mitarbeiter ist der Kaffee kostenlos. Im ersten Stock wohnen die Bewohnerinnen und Bewohner, die viel Hilfe brauchen. Dort arbeiten Sie in den ersten Wochen immer zusammen mit einer erfahrenen Kollegin. Die Dienstpläne hängen jeden Monat am 20. im Stationszimmer aus. Wenn Sie einen Dienst tauschen möchten, sprechen Sie bitte zuerst mit der Kollegin und dann mit mir. Ganz wichtig: Wenn Sie krank sind, rufen Sie bitte bis 6 Uhr morgens im Stationszimmer an, nicht per WhatsApp. Und jetzt gehen wir zusammen in den Garten. Dort feiern wir heute um 15 Uhr unser Sommerfest.",
                  },
                ],
              },
              questions: [
                {
                  prompt: "Was bekommen Mitarbeiter in der Cafeteria?",
                  options: ["kostenloses Mittagessen", "kostenlosen Kaffee", "einen Rabatt auf alles"],
                  answer: 1,
                },
                {
                  prompt: "Wie arbeiten neue Mitarbeiter am Anfang im ersten Stock?",
                  options: ["zusammen mit einer erfahrenen Kollegin", "allein", "nur in der Nacht"],
                  answer: 0,
                },
                {
                  prompt: "Wann hängen die Dienstpläne aus?",
                  options: ["jeden Montag", "am 20. jedes Monats", "am Ende jedes Monats"],
                  answer: 1,
                },
                {
                  prompt: "Was soll man tun, wenn man krank ist?",
                  options: [
                    "eine Nachricht per WhatsApp schicken",
                    "den Dienst mit einer Kollegin tauschen",
                    "bis 6 Uhr im Stationszimmer anrufen",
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
            "You will hear a conversation between two colleagues, Jana and Arjun. You can play it once. Are the statements right or wrong?",
          groups: [
            {
              audio: {
                plays: 1,
                lines: [
                  { speaker: "Jana", text: "Hallo Arjun! Wie war dein Wochenende?" },
                  {
                    speaker: "Arjun",
                    text: "Ehrlich gesagt anstrengend. Ich bin am Samstag umgezogen. Endlich habe ich eine Wohnung näher an der Firma.",
                  },
                  { speaker: "Jana", text: "Super! Wie lange brauchst du jetzt zur Arbeit?" },
                  {
                    speaker: "Arjun",
                    text: "Nur noch fünfzehn Minuten mit dem Fahrrad. Früher war ich mit dem Bus fast eine Stunde unterwegs.",
                  },
                  { speaker: "Jana", text: "Und wer hat dir beim Umzug geholfen?" },
                  {
                    speaker: "Arjun",
                    text: "Zwei Freunde aus meinem Deutschkurs. Ein Auto hatte keiner von uns, deshalb haben wir einen Transporter gemietet. Das war gar nicht so teuer.",
                  },
                  { speaker: "Jana", text: "Und die Möbel? Hast du schon alles?" },
                  {
                    speaker: "Arjun",
                    text: "Nein, noch nicht. Ich schlafe noch auf einer Matratze auf dem Boden. Nächste Woche bestelle ich ein Bett im Internet.",
                  },
                  {
                    speaker: "Jana",
                    text: "Du, mein Bruder verkauft gerade sein Sofa und einen Tisch. Fast neu und günstig. Soll ich ihn fragen?",
                  },
                  { speaker: "Arjun", text: "Ja, gern! Kannst du mir Fotos schicken?" },
                  { speaker: "Jana", text: "Klar, ich schreibe ihm heute Abend." },
                ],
              },
              questions: [
                { prompt: "Arjun ist am Samstag in eine neue Wohnung gezogen.", options: RF, answer: R },
                { prompt: "Arjun fährt jetzt mit dem Bus zur Arbeit.", options: RF, answer: F },
                { prompt: "Freunde aus dem Deutschkurs haben Arjun beim Umzug geholfen.", options: RF, answer: R },
                { prompt: "Arjun hat schon ein neues Bett.", options: RF, answer: F },
                { prompt: "Janas Bruder möchte Möbel verkaufen.", options: RF, answer: R },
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
                "Liebe Frau Hoffmann,\n\nvielen Dank für Ihre E-Mail. Ich freue mich sehr, [1] Sie mich zum Vorstellungsgespräch einladen. Leider kann ich am Dienstag nicht kommen, [2] ich an diesem Tag meine Deutschprüfung habe. Wäre es möglich, das Gespräch auf Donnerstag [3] verschieben? Ich könnte am Vormittag [4] auch am Nachmittag kommen.\n\nWie Sie in [5] Lebenslauf sehen, arbeite ich seit drei Jahren als Elektriker. In meiner jetzigen Firma bin ich vor allem [6] die Installation von Solaranlagen zuständig. Ich interessiere mich sehr für Ihre Stelle, [7] ich möchte gern mehr mit Elektromobilität arbeiten.\n\nKönnten Sie mir bitte noch sagen, [8] ich zum Gespräch mitbringen soll? Meine Zeugnisse habe ich schon [9] Deutsche übersetzen lassen.\n\nIch freue mich auf Ihre Antwort.\n\nMit freundlichen [10]\nRahul Nair",
              questions: [
                { prompt: "[1]", options: ["dass", "ob", "wenn"], answer: 0 },
                { prompt: "[2]", options: ["deshalb", "weil", "trotzdem"], answer: 1 },
                { prompt: "[3]", options: ["um", "für", "zu"], answer: 2 },
                { prompt: "[4]", options: ["aber", "oder", "sondern"], answer: 1 },
                { prompt: "[5]", options: ["meinen", "meiner", "meinem"], answer: 2 },
                { prompt: "[6]", options: ["für", "an", "mit"], answer: 0 },
                { prompt: "[7]", options: ["denn", "weil", "deshalb"], answer: 0 },
                { prompt: "[8]", options: ["wer", "was", "wo"], answer: 1 },
                { prompt: "[9]", options: ["im", "am", "ins"], answer: 2 },
                { prompt: "[10]", options: ["Grüße", "Grüßen", "Gruß"], answer: 1 },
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
          id: "b1-1-w1",
          title: "Aufgabe 1",
          textType: "personal email to a friend",
          register: "informal",
          situation:
            "Sie haben letzte Woche mit Ihren Kolleginnen und Kollegen einen Ausflug gemacht. Ihre Freundin Maria konnte nicht mitkommen. Schreiben Sie Maria eine E-Mail.",
          points: [
            "Beschreiben Sie: Wohin sind Sie gefahren und was haben Sie gemacht?",
            "Begründen Sie: Was hat Ihnen besonders gut gefallen?",
            "Machen Sie einen Vorschlag für ein Treffen.",
          ],
          words: 80,
          minutes: 20,
        },
        {
          id: "b1-1-w2",
          title: "Aufgabe 2",
          textType: "opinion post in an online guest book",
          register: "neutral",
          situation:
            "Sie haben im Radio eine Sendung zum Thema „Arbeiten im Schichtdienst“ gehört. Im Online-Gästebuch der Sendung lesen Sie diese Meinung:\n\nLukas: „Ich arbeite seit fünf Jahren im Schichtdienst. Für mich ist das perfekt: Ich habe oft unter der Woche frei und kann Termine leicht machen. Aber für Familien mit Kindern ist es schwierig.“\n\nSchreiben Sie nun Ihre Meinung.",
          points: [
            "Sagen Sie Ihre Meinung zum Arbeiten im Schichtdienst.",
            "Nennen Sie Gründe oder Beispiele.",
          ],
          words: 80,
          minutes: 25,
        },
        {
          id: "b1-1-w3",
          title: "Aufgabe 3",
          textType: "formal email to a doctor's practice",
          register: "formal",
          situation:
            "Sie haben morgen einen Termin bei Ihrer Hausärztin, Frau Dr. Schulze. Sie können aber nicht kommen. Schreiben Sie an die Praxis.",
          points: [
            "Entschuldigen Sie sich höflich.",
            "Schreiben Sie, warum Sie nicht kommen können.",
            "Bitten Sie um einen neuen Termin.",
          ],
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
          id: "b1-1-s1",
          title: "Teil 1",
          kind: "dialogue",
          textType: "planning something together with a colleague",
          register: "informal",
          situation:
            "Ihre Kollegin Anna hat am Freitag Geburtstag. Sie und Ihr Kollege Max möchten eine kleine Feier im Büro organisieren. Max spricht zuerst. Machen Sie Vorschläge und reagieren Sie auf seine Vorschläge.",
          points: ["Wann soll die Feier stattfinden?", "Essen und Getränke", "Geschenk", "Wer macht was?"],
          examiner: [
            "Hallo! Anna hat ja am Freitag Geburtstag. Wollen wir für sie im Büro etwas organisieren?",
            "Schön. Wann passt es dir am besten? Ich finde, in der Mittagspause ist es am einfachsten.",
            "Und was machen wir mit dem Essen? Sollen wir einen Kuchen backen oder etwas bestellen?",
            "Wer kümmert sich um das Geschenk? Ich habe diese Woche leider wenig Zeit.",
            "Okay. Sollen wir die anderen Kollegen auch noch fragen, ob sie mitmachen?",
          ],
          seconds: 30,
          minutes: 7,
        },
        {
          id: "b1-1-s2",
          title: "Teil 2",
          kind: "monologue",
          textType: "short presentation on a topic",
          register: "neutral",
          situation:
            "Präsentieren Sie das Thema „Sollte man im Urlaub für die Arbeit erreichbar sein?“. Sprechen Sie etwa drei Minuten.",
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
          id: "b1-1-s3",
          title: "Teil 3",
          kind: "dialogue",
          textType: "answering questions about your presentation",
          register: "neutral",
          situation:
            "Ihre Prüferin hat Ihre Präsentation gehört und stellt Ihnen Fragen dazu. Antworten Sie ausführlich.",
          points: ["Beantworten Sie die Fragen.", "Begründen Sie Ihre Antworten."],
          examiner: [
            "Vielen Dank für Ihre Präsentation. Lesen Sie selbst im Urlaub berufliche E-Mails? Warum oder warum nicht?",
            "Was könnten Firmen tun, damit Mitarbeiter im Urlaub wirklich eine Pause machen?",
          ],
          seconds: 40,
          minutes: 5,
        },
      ],
    },
  ],
};
