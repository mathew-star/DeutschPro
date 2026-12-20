import type { MockExam } from "./types";

const RF = ["Richtig", "Falsch"];
const R = 0;
const F = 1;
const PEOPLE = ["Nadine", "Viktor", "Sema", "Thomas"];
const SPEAKERS = ["Moderatorin", "Frau Dr. Albers", "Herr Kowalski"];

/**
 * Mock exam 1, B2. Original texts and questions written for WortSchicht in the
 * format of common B2 exams; not taken from any official exam paper.
 */
export const B2_MOCK_1: MockExam = {
  slug: "b2-1",
  level: "B2",
  title: "B2 mock exam 1",
  description:
    "Work and society: opinions on the four-day week, an article on skilled workers from abroad, a report on loneliness, radio texts, an interview, a panel discussion and two writing tasks.",
  sections: [
    {
      id: "lesen",
      title: "Reading",
      titleDe: "Lesen",
      minutes: 65,
      parts: [
        {
          title: "Teil 1",
          instructions:
            "Four people write about the four-day working week. Read their posts. Which person says what? Choose the right name for each statement.",
          groups: [
            {
              texts: [
                {
                  label: "Nadine",
                  body:
                    "Unsere Agentur hat die Vier-Tage-Woche vor einem Jahr eingeführt, bei gleichem Gehalt. Ich war skeptisch, weil ich dachte, wir schaffen die Arbeit nicht. Das Gegenteil ist passiert: Die Besprechungen sind kürzer, und jeder überlegt sich genau, was wirklich wichtig ist. Am freien Freitag erledige ich Arzttermine und Behördengänge, für die ich früher Urlaub nehmen musste.",
                },
                {
                  label: "Viktor",
                  body:
                    "Ich bin Busfahrer. Für Leute wie mich klingt die Debatte manchmal absurd. Der Bus muss sechs Tage die Woche fahren, ob ich vier oder fünf Tage arbeite. Weniger Tage pro Person heißt also: Man braucht mehr Fahrer, und die gibt es schon heute nicht. Solange dieses Problem nicht gelöst ist, bleibt die Vier-Tage-Woche ein Modell für Büros.",
                },
                {
                  label: "Sema",
                  body:
                    "Bei uns gibt es die Vier-Tage-Woche nur mit zehn Stunden pro Tag. Am Anfang fand ich das super, drei Tage Wochenende! Inzwischen sehe ich es anders. Nach zehn Stunden in der Produktion bin ich so müde, dass ich abends nichts mehr mit meinen Kindern unternehmen kann. Für junge Kollegen ohne Familie mag das passen, für mich nicht.",
                },
                {
                  label: "Thomas",
                  body:
                    "Als Inhaber eines kleinen Handwerksbetriebs habe ich lange gezögert. Dann habe ich gemerkt, dass ich ohne attraktive Angebote keine Auszubildenden mehr finde. Seit wir die Vier-Tage-Woche anbieten, bekomme ich wieder Bewerbungen. Die Kunden mussten sich daran gewöhnen, dass wir freitags nicht kommen, aber beschwert hat sich bisher kaum jemand.",
                },
              ],
              questions: [
                { prompt: "Die Arbeitszeit ist effizienter geworden.", options: PEOPLE, answer: 0 },
                { prompt: "In manchen Berufen fehlt das Personal für dieses Modell.", options: PEOPLE, answer: 1 },
                { prompt: "Lange Arbeitstage passen schlecht zum Familienleben.", options: PEOPLE, answer: 2 },
                { prompt: "Das Modell hilft dabei, Nachwuchs zu gewinnen.", options: PEOPLE, answer: 3 },
                { prompt: "Die Person befürchtete am Anfang, dass die Arbeit nicht zu schaffen ist.", options: PEOPLE, answer: 0 },
                { prompt: "Die Person hat ihre Meinung mit der Zeit geändert – zum Negativen.", options: PEOPLE, answer: 2 },
              ],
            },
          ],
        },
        {
          title: "Teil 2",
          instructions: "Read the article and choose the right answer: a, b or c.",
          groups: [
            {
              texts: [
                {
                  title: "Willkommen – und dann?",
                  body:
                    "Deutschland wirbt seit Jahren um Fachkräfte aus dem Ausland. Pflegekräfte aus Indien, IT-Spezialisten aus Brasilien, Elektrikerinnen aus der Türkei: Ohne sie könnten viele Betriebe offene Stellen nicht mehr besetzen. Doch eine aktuelle Studie zeigt, dass ein erheblicher Teil der Zugewanderten das Land nach wenigen Jahren wieder verlässt.\n\nDie Gründe liegen seltener im Beruf als im Alltag. Viele Befragte berichten von einer langwierigen Wohnungssuche, von Formularen, die selbst Muttersprachler kaum verstehen, und vom Gefühl, außerhalb der Arbeit keinen Anschluss zu finden. „Am Arbeitsplatz klappt die Integration oft gut“, sagt die Migrationsforscherin Dr. Lena Hartwig. „Problematisch wird es nach Feierabend.“\n\nEinige Unternehmen haben darauf reagiert. Ein Klinikverbund in Niedersachsen stellt neuen Mitarbeitenden für das erste Jahr möblierte Wohnungen zur Verfügung und organisiert Stammtische, bei denen Einheimische und Neuankömmlinge zusammenkommen. Ein Softwarehaus in Leipzig bezahlt den Deutschkurs auch für die Partner seiner ausländischen Angestellten. „Wenn sich die Familie nicht wohlfühlt, verlieren wir auch den Mitarbeiter“, erklärt die Personalchefin.\n\nHartwig begrüßt solche Initiativen, warnt aber davor, die Verantwortung allein bei den Firmen zu sehen. Gerade kleine Betriebe hätten weder Zeit noch Geld für eigene Programme. Hier seien die Kommunen gefragt: mit mehrsprachigen Beratungsstellen, schnelleren Verfahren bei der Anerkennung von Abschlüssen und mehr bezahlbarem Wohnraum.",
                },
              ],
              questions: [
                {
                  prompt: "Was zeigt die Studie?",
                  options: [
                    "Die meisten Fachkräfte sind mit ihrer Arbeit unzufrieden.",
                    "Viele Fachkräfte gehen nach kurzer Zeit wieder weg.",
                    "Es kommen immer weniger Fachkräfte nach Deutschland.",
                  ],
                  answer: 1,
                },
                {
                  prompt: "Die Probleme der Zugewanderten liegen laut Text vor allem …",
                  options: ["in der Bezahlung.", "im Verhältnis zu Kollegen.", "im Leben außerhalb der Arbeit."],
                  answer: 2,
                },
                {
                  prompt: "Was bietet der Klinikverbund in Niedersachsen an?",
                  options: [
                    "Wohnungen und Treffen mit Einheimischen",
                    "einen höheren Lohn im ersten Jahr",
                    "kostenlose Deutschkurse für die ganze Familie",
                  ],
                  answer: 0,
                },
                {
                  prompt: "Warum bezahlt das Leipziger Softwarehaus Kurse für die Partner?",
                  options: [
                    "Weil die Partner dort auch arbeiten sollen.",
                    "Weil die Zufriedenheit der Familie wichtig für den Verbleib ist.",
                    "Weil das Gesetz es vorschreibt.",
                  ],
                  answer: 1,
                },
                {
                  prompt: "Was meint Dr. Hartwig zur Rolle der Firmen?",
                  options: [
                    "Die Firmen tun bereits genug.",
                    "Nur große Firmen sollten Programme anbieten.",
                    "Auch die Städte und Gemeinden müssen handeln.",
                  ],
                  answer: 2,
                },
                {
                  prompt: "Welche Maßnahme nennt Dr. Hartwig nicht?",
                  options: [
                    "schnellere Anerkennung von Abschlüssen",
                    "Steuervorteile für Zugewanderte",
                    "Beratung in mehreren Sprachen",
                  ],
                  answer: 1,
                },
              ],
            },
          ],
        },
        {
          title: "Teil 3",
          instructions: "Read the report. Are the statements right (Richtig) or wrong (Falsch)?",
          groups: [
            {
              texts: [
                {
                  title: "Allein unter vielen",
                  body:
                    "Einsamkeit galt lange als Problem älterer Menschen. Neuere Umfragen zeichnen ein anderes Bild: Besonders häufig fühlen sich junge Erwachsene zwischen 18 und 29 Jahren einsam – obwohl sie über soziale Medien ständig mit anderen verbunden sind. Fachleute sehen darin keinen Widerspruch. Online-Kontakte könnten echte Begegnungen ergänzen, aber nicht ersetzen.\n\nEinsamkeit ist nicht dasselbe wie Alleinsein. Wer gern allein ist, leidet nicht darunter. Einsam ist, wer sich mehr oder engere Beziehungen wünscht, als er hat. Hält dieser Zustand lange an, kann er krank machen: Studien bringen chronische Einsamkeit mit Schlafstörungen, Bluthochdruck und Depressionen in Verbindung.\n\nIn Großbritannien gibt es seit einigen Jahren eine eigene Ministerin für Einsamkeit. In Deutschland setzt man eher auf lokale Projekte. In Hamburg etwa vermittelt ein Verein „Zeitspenden“: Freiwillige gehen regelmäßig mit Menschen spazieren, die sonst kaum jemanden treffen. Die Nachfrage ist so groß, dass der Verein eine Warteliste führen muss.",
                },
              ],
              questions: [
                { prompt: "Nach neueren Umfragen sind junge Erwachsene besonders oft einsam.", options: RF, answer: R },
                { prompt: "Laut Fachleuten können soziale Medien persönliche Treffen vollständig ersetzen.", options: RF, answer: F },
                { prompt: "Wer viel allein ist, ist automatisch einsam.", options: RF, answer: F },
                { prompt: "Lang andauernde Einsamkeit kann der Gesundheit schaden.", options: RF, answer: R },
                { prompt: "Deutschland hat ebenfalls ein Ministerium für Einsamkeit.", options: RF, answer: F },
                { prompt: "Der Hamburger Verein hat mehr Interessenten, als er sofort betreuen kann.", options: RF, answer: R },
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
      minutes: 40,
      parts: [
        {
          title: "Teil 1",
          instructions: "You will hear four short texts. You can play each text once. Answer two questions for each text.",
          groups: [
            {
              audio: {
                plays: 1,
                lines: [
                  {
                    text: "Guten Tag, hier spricht Kerstin Vogel von der Wohnungsbaugenossenschaft Nord. Es geht um Ihre Anfrage wegen der Heizung. Ein Techniker kommt am Mittwoch zwischen acht und zwölf Uhr. Falls Sie da nicht zu Hause sind, können Sie den Schlüssel beim Hausmeister abgeben. Bitte geben Sie uns bis morgen Bescheid, welche Lösung Ihnen lieber ist.",
                  },
                ],
              },
              questions: [
                { prompt: "Der Techniker kommt am Mittwochnachmittag.", options: RF, answer: F },
                {
                  prompt: "Was soll der Mieter tun?",
                  options: [
                    "sich bis morgen melden",
                    "die Heizung selbst prüfen",
                    "einen neuen Termin vorschlagen",
                  ],
                  answer: 0,
                },
              ],
            },
            {
              audio: {
                plays: 1,
                lines: [
                  {
                    text: "Und nun zu den Nachrichten aus der Region: Die Stadt Leverkusen will bis 2030 alle städtischen Gebäude mit Solaranlagen ausstatten. Der Stadtrat hat das Programm gestern mit großer Mehrheit beschlossen. Kritik kam von der Opposition, die die Kosten von rund 40 Millionen Euro für zu hoch hält. Die Stadt rechnet damit, dass sich die Investition in etwa 15 Jahren durch niedrigere Energiekosten bezahlt macht.",
                  },
                ],
              },
              questions: [
                { prompt: "Der Stadtrat hat das Solarprogramm abgelehnt.", options: RF, answer: F },
                {
                  prompt: "Was kritisiert die Opposition?",
                  options: ["den Zeitplan", "die hohen Kosten", "die Technik"],
                  answer: 1,
                },
              ],
            },
            {
              audio: {
                plays: 1,
                lines: [
                  {
                    text: "Hallo Herr Osei, hier ist Frau Lindner aus der Personalabteilung. Ich habe gute Nachrichten: Ihr Antrag auf Weiterbildung ist genehmigt. Die Firma übernimmt die Kursgebühren komplett. Allerdings findet der Kurs teilweise samstags statt, und diese Stunden gelten nicht als Arbeitszeit. Bitte unterschreiben Sie dazu noch eine Vereinbarung, die ich Ihnen per Hauspost schicke.",
                  },
                ],
              },
              questions: [
                { prompt: "Herr Osei muss einen Teil der Kursgebühren selbst zahlen.", options: RF, answer: F },
                {
                  prompt: "Was gilt für die Kursstunden am Samstag?",
                  options: [
                    "Sie werden extra bezahlt.",
                    "Sie zählen nicht als Arbeitszeit.",
                    "Sie sind freiwillig.",
                  ],
                  answer: 1,
                },
              ],
            },
            {
              audio: {
                plays: 1,
                lines: [
                  {
                    text: "Liebe Fahrgäste, wegen Bauarbeiten ist die Strecke zwischen Hauptbahnhof und Messe ab Montag für drei Wochen gesperrt. Zwischen diesen Haltestellen fahren Ersatzbusse im Zehn-Minuten-Takt. Bitte planen Sie etwa fünfzehn Minuten mehr Fahrzeit ein. Informationen zu den Haltestellen der Ersatzbusse finden Sie in unserer App.",
                  },
                ],
              },
              questions: [
                { prompt: "Die Bauarbeiten dauern drei Wochen.", options: RF, answer: R },
                {
                  prompt: "Wo findet man Informationen zu den Ersatzbussen?",
                  options: ["am Fahrkartenautomaten", "in der App", "beim Busfahrer"],
                  answer: 1,
                },
              ],
            },
          ],
        },
        {
          title: "Teil 2",
          instructions:
            "You will hear a radio interview with a nurse who trains new colleagues. You can play it once. Choose a, b or c.",
          groups: [
            {
              audio: {
                plays: 1,
                lines: [
                  { speaker: "Moderator", text: "Frau Rao, Sie sind Praxisanleiterin in einer Klinik in Mainz. Was genau machen Sie?" },
                  {
                    speaker: "Frau Rao",
                    text: "Ich begleite neue Pflegekräfte in ihren ersten Monaten. Viele kommen aus dem Ausland, so wie ich vor neun Jahren. Ich zeige ihnen die Abläufe auf der Station, aber ich bin auch Ansprechpartnerin, wenn es mal nicht so gut läuft.",
                  },
                  { speaker: "Moderator", text: "Was ist für die neuen Kolleginnen und Kollegen am schwierigsten?" },
                  {
                    speaker: "Frau Rao",
                    text: "Erstaunlicherweise nicht die Fachsprache. Die lernen sie schnell, weil sie die Inhalte ja schon kennen. Schwieriger sind Dialekt und die vielen Abkürzungen, die im Klinikalltag benutzt werden. Und die Dokumentation – in Deutschland wird sehr viel aufgeschrieben, das kennen viele aus ihren Heimatländern so nicht.",
                  },
                  { speaker: "Moderator", text: "Wie bereiten Sie die Leute darauf vor?" },
                  {
                    speaker: "Frau Rao",
                    text: "Wir haben eine Liste mit den häufigsten Abkürzungen erstellt, und in den ersten Wochen dokumentieren die Neuen immer gemeinsam mit einer erfahrenen Kraft. Außerdem treffen wir uns einmal im Monat in kleiner Runde, um über Probleme zu sprechen. Da geht es oft gar nicht um die Arbeit, sondern um Heimweh oder um Ärger mit dem Vermieter.",
                  },
                  { speaker: "Moderator", text: "Was würden Sie sich von der Politik wünschen?" },
                  {
                    speaker: "Frau Rao",
                    text: "Dass die Anerkennung der Abschlüsse schneller geht. Manche Kolleginnen warten über ein Jahr und dürfen in dieser Zeit nur als Hilfskraft arbeiten. Das ist frustrierend – für sie und für uns, weil wir dringend ausgebildete Leute brauchen.",
                  },
                ],
              },
              questions: [
                {
                  prompt: "Frau Rao …",
                  options: [
                    "leitet die Klinik in Mainz.",
                    "unterstützt neue Pflegekräfte am Anfang.",
                    "ist erst seit kurzem in Deutschland.",
                  ],
                  answer: 1,
                },
                {
                  prompt: "Was ist für neue Kolleginnen laut Frau Rao am schwierigsten?",
                  options: [
                    "die medizinischen Fachbegriffe",
                    "Dialekt, Abkürzungen und Dokumentation",
                    "die Zusammenarbeit mit Ärzten",
                  ],
                  answer: 1,
                },
                {
                  prompt: "Wie lernen die Neuen das Dokumentieren?",
                  options: [
                    "in einem Online-Kurs",
                    "aus einem Handbuch",
                    "zusammen mit einer erfahrenen Kraft",
                  ],
                  answer: 2,
                },
                {
                  prompt: "Worum geht es bei den monatlichen Treffen oft?",
                  options: ["um private Probleme", "um neue Dienstpläne", "um Prüfungen"],
                  answer: 0,
                },
                {
                  prompt: "Was wünscht sich Frau Rao von der Politik?",
                  options: [
                    "mehr Geld für Praxisanleiter",
                    "schnellere Anerkennungsverfahren",
                    "mehr Deutschkurse im Ausland",
                  ],
                  answer: 1,
                },
              ],
            },
          ],
        },
        {
          title: "Teil 3",
          instructions:
            "You will hear a panel discussion on working from home. You can play it twice. Who says what: the presenter, Dr. Albers or Mr. Kowalski?",
          groups: [
            {
              audio: {
                plays: 2,
                lines: [
                  {
                    speaker: "Moderatorin",
                    text: "Herzlich willkommen zu unserer Diskussion über das Homeoffice. Seit der Pandemie arbeiten viele Menschen zumindest teilweise von zu Hause. Jetzt holen manche Unternehmen ihre Leute zurück ins Büro. Ich frage mich: Ist das ein Rückschritt? Frau Dr. Albers, Sie sind Arbeitspsychologin.",
                  },
                  {
                    speaker: "Frau Dr. Albers",
                    text: "Die Forschung zeigt, dass viele Menschen zu Hause konzentrierter arbeiten. Sie werden seltener unterbrochen und sparen den Arbeitsweg. Allerdings fällt es vielen schwer, Arbeit und Freizeit zu trennen. Wer am Küchentisch arbeitet, hört oft abends nicht richtig auf.",
                  },
                  {
                    speaker: "Herr Kowalski",
                    text: "Als Geschäftsführer sehe ich vor allem, was verloren geht. Neue Mitarbeiter lernen am meisten, wenn sie erfahrenen Kollegen über die Schulter schauen. Das klappt per Videokonferenz einfach nicht. Deshalb wollen wir, dass alle mindestens drei Tage im Büro sind.",
                  },
                  {
                    speaker: "Moderatorin",
                    text: "Gibt es dafür nicht auch ganz praktische Gründe? Bürofläche ist teuer, und viele Schreibtische stehen leer.",
                  },
                  {
                    speaker: "Herr Kowalski",
                    text: "Ehrlich gesagt: Die Kosten spielen bei uns keine große Rolle. Uns geht es um den Zusammenhalt im Team.",
                  },
                  {
                    speaker: "Frau Dr. Albers",
                    text: "Den Zusammenhalt kann man auch anders stärken, zum Beispiel mit festen Teamtagen, an denen wirklich alle da sind. Pflicht für alle an drei Tagen halte ich für wenig sinnvoll. Die Leute sollten mitentscheiden dürfen, sonst sinkt die Motivation.",
                  },
                ],
              },
              questions: [
                { prompt: "Diese Person fragt, ob die Rückkehr ins Büro ein Schritt zurück ist.", options: SPEAKERS, answer: 0 },
                { prompt: "Diese Person sagt, dass viele zu Hause besser konzentriert sind.", options: SPEAKERS, answer: 1 },
                { prompt: "Für diese Person ist das Lernen von Kollegen vor Ort besonders wichtig.", options: SPEAKERS, answer: 2 },
                { prompt: "Diese Person vermutet, dass auch Geld eine Rolle spielt.", options: SPEAKERS, answer: 0 },
                { prompt: "Diese Person schlägt gemeinsame Teamtage vor.", options: SPEAKERS, answer: 1 },
                { prompt: "Diese Person möchte eine feste Zahl an Bürotagen für alle.", options: SPEAKERS, answer: 2 },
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
      minutes: 20,
      parts: [
        {
          title: "Teil 1",
          instructions: "Read the email. Choose the right word for each gap [1]–[10].",
          groups: [
            {
              gapText:
                "Sehr geehrte Damen und Herren,\n\nseit dem 1. Juni bin ich Kundin Ihres Internetanbieters. Leider bin ich mit Ihrem Service sehr unzufrieden, [1] ich Ihnen hiermit schreibe.\n\nBei Vertragsabschluss wurde mir eine Geschwindigkeit von 250 Mbit/s zugesagt. Tatsächlich erreiche ich jedoch selten mehr als 50 Mbit/s. [2] ich die Messung mehrmals zu verschiedenen Tageszeiten durchgeführt habe, kann ich einen Zufall ausschließen. Da ich im Homeoffice arbeite, [3] ich auf eine stabile Verbindung angewiesen.\n\nIch habe mich bereits zweimal an Ihre Hotline gewandt. Beide Male wurde mir versprochen, [4] sich ein Techniker innerhalb von drei Tagen bei mir meldet. Das ist bis heute nicht [5].\n\nIch fordere Sie daher auf, das Problem bis zum 30. September zu beheben. [6] dies nicht möglich sein, bitte ich um eine Reduzierung der monatlichen Gebühr, [7] die vereinbarte Leistung nicht erbracht wird. Andernfalls sehe ich mich gezwungen, den Vertrag [8] kündigen.\n\nIch erwarte Ihre Antwort [9] von zwei Wochen. Vielen Dank [10] Ihr Verständnis.\n\nMit freundlichen Grüßen\nIvana Petrović",
              questions: [
                { prompt: "[1]", options: ["obwohl", "damit", "weshalb"], answer: 2 },
                { prompt: "[2]", options: ["Da", "Obwohl", "Damit"], answer: 0 },
                { prompt: "[3]", options: ["habe", "werde", "bin"], answer: 2 },
                { prompt: "[4]", options: ["dass", "ob", "wenn"], answer: 0 },
                { prompt: "[5]", options: ["getan", "geschehen", "gemacht"], answer: 1 },
                { prompt: "[6]", options: ["Wenn", "Sollte", "Falls"], answer: 1 },
                { prompt: "[7]", options: ["da", "denn", "deshalb"], answer: 0 },
                { prompt: "[8]", options: ["um", "zu", "für"], answer: 1 },
                { prompt: "[9]", options: ["während", "innerhalb", "binnen"], answer: 1 },
                { prompt: "[10]", options: ["über", "auf", "für"], answer: 2 },
              ],
            },
          ],
        },
        {
          title: "Teil 2",
          instructions: "Read the text. Choose the right word for each gap [1]–[10].",
          groups: [
            {
              gapText:
                "Immer mehr Städte in Deutschland richten sogenannte Gemeinschaftsgärten ein. Auf Brachflächen, Dächern oder in Hinterhöfen bauen Anwohner gemeinsam Gemüse, Kräuter und Blumen [1]. Die Idee stammt ursprünglich aus New York, [2] in den Siebzigerjahren leere Grundstücke in Gärten verwandelt wurden.\n\nFür viele Teilnehmende steht nicht die Ernte im Vordergrund, [3] die Gemeinschaft. „Hier treffe ich Leute, mit [4] ich sonst nie ins Gespräch gekommen wäre“, erzählt eine Gärtnerin aus Berlin-Neukölln. Besonders für Familien ohne eigenen Garten sind die Flächen wertvoll, [5] Kinder dort lernen, woher Lebensmittel kommen.\n\nAllerdings ist die Zukunft vieler Gärten unsicher. Oft [6] die Flächen nur vorübergehend zur Verfügung gestellt, bis ein Investor sie bebaut. Initiativen fordern deshalb, Gemeinschaftsgärten [7] fest in die Stadtplanung aufzunehmen. Einige Städte sind diesem Wunsch bereits [8]: München etwa hat mehrere Flächen langfristig gesichert.\n\nWer mitmachen möchte, braucht [9] Vorkenntnisse. Die meisten Gärten freuen sich über jede helfende Hand – [10] man nur einmal im Monat Zeit hat.",
              questions: [
                { prompt: "[1]", options: ["auf", "ab", "an"], answer: 2 },
                { prompt: "[2]", options: ["wann", "wo", "wohin"], answer: 1 },
                { prompt: "[3]", options: ["aber", "sondern", "doch"], answer: 1 },
                { prompt: "[4]", options: ["die", "deren", "denen"], answer: 2 },
                { prompt: "[5]", options: ["deshalb", "trotzdem", "weil"], answer: 2 },
                { prompt: "[6]", options: ["werden", "haben", "sind"], answer: 0 },
                { prompt: "[7]", options: ["stark", "dauerhaft", "kaum"], answer: 1 },
                { prompt: "[8]", options: ["angekommen", "nachgekommen", "mitgekommen"], answer: 1 },
                { prompt: "[9]", options: ["nicht", "keine", "kein"], answer: 1 },
                { prompt: "[10]", options: ["selbst wenn", "weil", "damit"], answer: 0 },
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
      minutes: 75,
      parts: [],
      writing: [
        {
          id: "b2-1-w1",
          title: "Aufgabe 1",
          textType: "opinion post in an online forum",
          register: "neutral",
          situation:
            "Sie haben in einem Online-Forum einen Beitrag zum Thema „Sollen Handys an Schulen verboten werden?“ gelesen. Schreiben Sie nun Ihre Meinung in das Forum.",
          points: [
            "Äußern Sie Ihre Meinung zu einem Handyverbot an Schulen.",
            "Nennen Sie Vorteile eines Verbots.",
            "Nennen Sie Nachteile eines Verbots.",
            "Beschreiben Sie, wie man in Ihrem Heimatland mit diesem Thema umgeht.",
          ],
          words: 150,
          minutes: 50,
        },
        {
          id: "b2-1-w2",
          title: "Aufgabe 2",
          textType: "formal email to a manager",
          register: "formal",
          situation:
            "Sie arbeiten in einem Unternehmen. Ihre Abteilungsleiterin, Frau Schmitt, hat Sie gebeten, nächste Woche eine wichtige Präsentation vor Kunden zu halten. An diesem Tag haben Sie aber einen lange geplanten Termin. Schreiben Sie Frau Schmitt eine E-Mail.",
          points: [
            "Bedanken Sie sich für das Vertrauen.",
            "Erklären Sie, warum Sie an dem Tag nicht können.",
            "Machen Sie einen Vorschlag, wie die Präsentation trotzdem stattfinden kann.",
            "Bieten Sie Ihre Hilfe bei der Vorbereitung an.",
          ],
          words: 100,
          minutes: 25,
        },
      ],
    },
    {
      id: "sprechen",
      title: "Speaking",
      titleDe: "Sprechen",
      minutes: 25,
      parts: [],
      speaking: [
        {
          id: "b2-1-s1",
          title: "Teil 1",
          kind: "monologue",
          textType: "presentation (Vortrag)",
          register: "formal",
          situation:
            "Halten Sie einen Vortrag zum Thema „Online-Unterricht an Schulen“. Sprechen Sie etwa vier Minuten.",
          points: [
            "Beschreiben Sie verschiedene Formen von Online-Unterricht.",
            "Erläutern Sie eine dieser Formen genauer.",
            "Nennen Sie Vor- und Nachteile und bewerten Sie diese.",
            "Beschreiben Sie, wie es in Ihrem Heimatland aussieht.",
            "Fassen Sie zusammen und sagen Sie Ihre Meinung.",
          ],
          seconds: 240,
          minutes: 15,
        },
        {
          id: "b2-1-s2",
          title: "Teil 2",
          kind: "dialogue",
          textType: "discussion with a partner",
          register: "neutral",
          situation:
            "Diskutieren Sie mit Ihrer Gesprächspartnerin über die Frage: „Sollten Autos aus den Innenstädten verbannt werden?“. Sie spricht zuerst. Begründen Sie Ihre Meinung und gehen Sie auf ihre Argumente ein.",
          points: [
            "Äußern Sie Ihre Meinung und begründen Sie sie.",
            "Reagieren Sie auf die Argumente Ihrer Partnerin.",
            "Schlagen Sie eine Lösung vor.",
          ],
          examiner: [
            "Ich finde, Autos sollten aus der Innenstadt verschwinden. Die Luft wäre besser, und man hätte mehr Platz für Menschen. Wie sehen Sie das?",
            "Aber was ist mit Menschen, die schlecht zu Fuß sind, oder mit Handwerkern? Die brauchen doch ihr Auto.",
            "Das stimmt. Glauben Sie, dass der öffentliche Nahverkehr in den meisten Städten gut genug dafür ist?",
            "Welche Lösung würden Sie also vorschlagen?",
          ],
          seconds: 45,
          minutes: 10,
        },
      ],
    },
  ],
};
