import type { MockExam } from "./types";

const RF = ["Richtig", "Falsch"];
const R = 0;
const F = 1;
const TEXTS = ["Text A", "Text B", "Text C", "Text D"];

/**
 * Mock exam 2, C1. Original texts and questions written for WortSchicht in the
 * format of common C1 exams; not taken from any official exam paper.
 */
export const C1_MOCK_2: MockExam = {
  slug: "c1-2",
  level: "C1",
  title: "C1 mock exam 2",
  description:
    "Work, health and society: an essay on constant availability, four views on recruiting nurses from abroad, a report on urban biodiversity, a lecture on multilingualism, an interview on telemedicine, a feature on night work and two writing tasks.",
  sections: [
    {
      id: "lesen",
      title: "Reading",
      titleDe: "Lesen",
      minutes: 70,
      parts: [
        {
          title: "Teil 1",
          instructions: "Read the essay and choose the right answer: a, b or c.",
          groups: [
            {
              texts: [
                {
                  title: "Das Recht, nicht erreichbar zu sein",
                  body: "Es gehört inzwischen zu den Ritualen des modernen Berufslebens: Kurz vor dem Schlafengehen noch ein Blick aufs Diensthandy, nur um sicherzugehen, dass nichts Dringendes passiert ist. Meist ist nichts passiert. Und doch reicht eine einzige unbeantwortete Nachricht, um das Gedankenkarussell in Gang zu setzen. Die ständige Erreichbarkeit, einst als Zeichen von Flexibilität gefeiert, hat sich für viele zu einer unsichtbaren Fessel entwickelt.\n\nArbeitsmedizinerinnen weisen seit Jahren darauf hin, dass nicht die tatsächliche Arbeit nach Feierabend das Hauptproblem ist, sondern die bloße Möglichkeit, kontaktiert zu werden. Wer innerlich stets auf Abruf bleibt, kann sich nicht vollständig erholen. Das Nervensystem schaltet gewissermaßen nie ganz ab. Langfristig, so die Befunde, steigt das Risiko für Schlafstörungen und Erschöpfungszustände deutlich.\n\nEinige Länder haben darauf reagiert. In Frankreich etwa sind größere Unternehmen verpflichtet, mit ihren Beschäftigten Regeln zur Nichterreichbarkeit auszuhandeln. Kritiker monieren, solche Vorgaben seien praxisfern und ließen sich in global agierenden Firmen kaum umsetzen – schließlich beginne der Arbeitstag in Bangalore, wenn er in Berlin ende. Doch dieses Argument greift zu kurz. Es geht nicht darum, Kommunikation zu verbieten, sondern darum, Erwartungen zu klären: Wer muss wann antworten, und wer darf guten Gewissens schweigen?\n\nBemerkenswert ist, dass die stärksten Widerstände gegen klare Regeln oft nicht von Arbeitgebern kommen, sondern von den Beschäftigten selbst. Viele fürchten, als weniger engagiert zu gelten, wenn sie abends nicht reagieren. Hier zeigt sich, dass das Problem kulturell verankert ist. Gesetze können einen Rahmen schaffen; ob sie wirken, hängt davon ab, ob Führungskräfte das Abschalten vorleben.\n\nVielleicht braucht es also weniger technische Lösungen als ein neues Verständnis von Professionalität. Professionell wäre demnach nicht, wer jederzeit antwortet, sondern wer seine Kräfte so einteilt, dass er während der Arbeitszeit wirklich präsent ist.",
                },
              ],
              questions: [
                {
                  prompt: "Was ist laut Arbeitsmedizinerinnen das Hauptproblem?",
                  options: [
                    "die Menge an Arbeit nach Feierabend",
                    "das ständige Bewusstsein, erreichbar sein zu müssen",
                    "zu lange Arbeitszeiten im Büro",
                  ],
                  answer: 1,
                },
                {
                  prompt: "Welche Folge der ständigen Erreichbarkeit nennt der Text?",
                  options: [
                    "ein höheres Risiko für Schlafprobleme",
                    "weniger Konflikte im Team",
                    "eine höhere Produktivität",
                  ],
                  answer: 0,
                },
                {
                  prompt: "Was kritisieren Gegner der französischen Regelung?",
                  options: [
                    "Sie sei zu teuer für kleine Firmen.",
                    "Sie verbiete jede Kommunikation nach Feierabend.",
                    "Sie passe nicht zu international tätigen Unternehmen.",
                  ],
                  answer: 2,
                },
                {
                  prompt: "Wie bewertet der Autor dieses Argument der Kritiker?",
                  options: [
                    "Er hält es für überzeugend.",
                    "Er findet, es übersehe das eigentliche Ziel solcher Regeln.",
                    "Er äußert sich nicht dazu.",
                  ],
                  answer: 1,
                },
                {
                  prompt: "Warum wehren sich manche Beschäftigte gegen klare Regeln?",
                  options: [
                    "Sie wollen mehr Überstunden bezahlt bekommen.",
                    "Sie arbeiten lieber abends.",
                    "Sie befürchten, als wenig engagiert zu gelten.",
                  ],
                  answer: 2,
                },
                {
                  prompt: "Was schlägt der Autor am Ende vor?",
                  options: [
                    "ein neues Verständnis davon, was professionell ist",
                    "ein generelles Verbot von Diensthandys",
                    "kürzere Arbeitszeiten für alle",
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
            "Read four short texts on recruiting nurses from abroad. Which text matches each statement? Choose Text A, B, C or D.",
          groups: [
            {
              texts: [
                {
                  label: "Text A",
                  body: "Aus Sicht der Krankenhäuser ist die Rechnung einfach: Ohne Pflegekräfte aus dem Ausland müssten schon heute ganze Stationen schließen. Die Anwerbung ist jedoch teuer. Sprachkurse, Anerkennungsverfahren und Unterkunft kosten pro Person schnell über 10.000 Euro. Diese Investition lohnt sich nur, wenn die Kolleginnen langfristig bleiben – und genau daran hapert es, wenn die Integration am Arbeitsplatz vernachlässigt wird.",
                },
                {
                  label: "Text B",
                  body: "Die Weltgesundheitsorganisation führt eine Liste von Ländern, in denen selbst ein gravierender Mangel an Gesundheitspersonal herrscht. Aus diesen Staaten soll nicht aktiv angeworben werden. Kritische Stimmen weisen darauf hin, dass Rekrutierung auch aus Ländern ohne offiziellen Mangel lokale Probleme verschärfen kann, etwa wenn ländliche Regionen ihre erfahrensten Fachkräfte verlieren.",
                },
                {
                  label: "Text C",
                  body: "Ich habe in Kerala als Krankenschwester gearbeitet und bin vor vier Jahren nach Deutschland gekommen. Mein Gehalt ermöglicht es meinen Geschwistern zu studieren. Wenn Menschen hier von Abwanderung sprechen, vergessen sie oft, dass wir unsere Familien unterstützen und viele später mit neuen Erfahrungen zurückkehren. Für mich ist Migration kein Verlust, sondern ein Austausch.",
                },
                {
                  label: "Text D",
                  body: "Anwerbung im Ausland darf keine Ausrede sein, die Arbeitsbedingungen hierzulande nicht zu verbessern. Tausende ausgebildete Pflegekräfte in Deutschland haben ihren Beruf verlassen, weil sie die Belastung nicht mehr tragen wollten. Würde nur ein Teil von ihnen zurückkehren, wäre viel gewonnen. Dafür braucht es verlässliche Dienstpläne, eine bessere Bezahlung und mehr Personal pro Schicht.",
                },
              ],
              questions: [
                {
                  prompt: "Der Text betont die Vorteile für Familien in den Herkunftsländern.",
                  options: TEXTS,
                  answer: 2,
                },
                { prompt: "Der Text nennt internationale Regeln für die Anwerbung.", options: TEXTS, answer: 1 },
                {
                  prompt: "Der Text fordert, auch einheimische Pflegekräfte zurückzugewinnen.",
                  options: TEXTS,
                  answer: 3,
                },
                { prompt: "Der Text weist auf die hohen Kosten der Anwerbung hin.", options: TEXTS, answer: 0 },
                { prompt: "Der Text beschreibt Migration als Austausch zwischen Ländern.", options: TEXTS, answer: 2 },
                {
                  prompt: "Der Text warnt vor Folgen für bestimmte Regionen der Herkunftsländer.",
                  options: TEXTS,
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
                  title: "Artenvielfalt in der Stadt",
                  body: "Städte gelten gemeinhin als Feinde der Natur. Neuere Untersuchungen zeichnen jedoch ein differenzierteres Bild: In vielen Großstädten leben mehr Pflanzen- und Insektenarten als in der intensiv bewirtschafteten Agrarlandschaft, die sie umgibt. Der Grund liegt in der Vielfalt der städtischen Lebensräume – Parks, Friedhöfe, Bahndämme, Brachflächen und private Gärten bilden ein Mosaik, das auf dem Land vielerorts verschwunden ist.\n\nAllerdings profitieren nicht alle Arten gleichermaßen. Anpassungsfähige Generalisten wie Amseln oder Füchse finden in Städten ideale Bedingungen, während spezialisierte Arten, die auf ungestörte Lebensräume angewiesen sind, weiter zurückgehen. Biologen warnen daher davor, Städte vorschnell als Rettungsinseln der Natur zu bezeichnen.\n\nEin wesentlicher Faktor ist die Pflege öffentlicher Grünflächen. Wo Rasen seltener gemäht wird und heimische Pflanzen stehen bleiben dürfen, steigt die Zahl der Wildbienen nachweislich. Mehrere Kommunen haben ihre Pflegepläne entsprechend angepasst und dabei sogar Kosten gespart. Auf Widerstand stößt dies mitunter bei Anwohnern, die hohe Wiesen als ungepflegt empfinden.\n\nBesonders unterschätzt werden private Gärten, die in deutschen Städten zusammengenommen eine größere Fläche einnehmen als alle öffentlichen Parks. Der Trend zu sogenannten Schottergärten, also mit Steinen bedeckten Flächen, gilt deshalb als ökologisches Problem. Einige Bundesländer haben solche Gärten bei Neubauten inzwischen untersagt.",
                },
              ],
              questions: [
                {
                  prompt: "In manchen Städten gibt es mehr Arten als im umliegenden Ackerland.",
                  options: RF,
                  answer: R,
                },
                { prompt: "Alle Tierarten profitieren gleichermaßen vom Leben in der Stadt.", options: RF, answer: F },
                {
                  prompt: "Biologen bezeichnen Städte uneingeschränkt als Rettungsinseln der Natur.",
                  options: RF,
                  answer: F,
                },
                { prompt: "Seltener gemähte Flächen führen zu mehr Wildbienen.", options: RF, answer: R },
                {
                  prompt: "Die Umstellung der Grünflächenpflege hat die Kommunen mehr Geld gekostet.",
                  options: RF,
                  answer: F,
                },
                {
                  prompt: "Private Gärten nehmen in Städten insgesamt mehr Fläche ein als öffentliche Parks.",
                  options: RF,
                  answer: R,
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
      minutes: 40,
      parts: [
        {
          title: "Teil 1",
          instructions: "You will hear part of a lecture. You can play it once. Choose a, b or c.",
          groups: [
            {
              audio: {
                plays: 1,
                lines: [
                  {
                    speaker: "Dozentin",
                    text: "Meine Damen und Herren, in der heutigen Sitzung geht es um die Frage, wie sich Mehrsprachigkeit auf das Gehirn auswirkt. Lange Zeit galt es als problematisch, Kinder mit zwei Sprachen aufwachsen zu lassen. Man befürchtete, sie würden beide Sprachen nur unvollständig lernen. Diese Annahme ist inzwischen widerlegt.",
                  },
                  {
                    speaker: "Dozentin",
                    text: "Mehrsprachige Menschen müssen ständig eine Sprache aktivieren und die andere unterdrücken. Dieses permanente Umschalten trainiert offenbar die sogenannten exekutiven Funktionen, also die Fähigkeit, die Aufmerksamkeit zu steuern und zwischen Aufgaben zu wechseln. In einigen Studien schneiden Mehrsprachige bei solchen Tests besser ab.",
                  },
                  {
                    speaker: "Dozentin",
                    text: "Ich möchte allerdings vor übertriebenen Erwartungen warnen. Neuere Studien mit sehr großen Stichproben finden diese Vorteile oft nicht oder nur in geringem Maße. Es ist gut möglich, dass frühere Ergebnisse durch andere Faktoren beeinflusst wurden, etwa durch den Bildungshintergrund der Teilnehmenden.",
                  },
                  {
                    speaker: "Dozentin",
                    text: "Relativ gut belegt ist hingegen ein anderer Befund: Bei Menschen, die ihr Leben lang mehrere Sprachen nutzen, treten die Symptome einer Demenz im Durchschnitt einige Jahre später auf. Die Krankheit selbst wird dadurch nicht verhindert, aber das Gehirn kann Schäden offenbar länger ausgleichen.",
                  },
                  {
                    speaker: "Dozentin",
                    text: "Für Sie als zukünftige Lehrkräfte bedeutet das vor allem eines: Die Herkunftssprachen Ihrer Schülerinnen und Schüler sind keine Hindernisse, sondern Ressourcen. Bitte lesen Sie für nächste Woche den Aufsatz von Bialystok, den ich auf die Lernplattform gestellt habe.",
                  },
                ],
              },
              questions: [
                {
                  prompt: "Was befürchtete man früher bei mehrsprachigen Kindern?",
                  options: [
                    "dass sie keine Sprache richtig lernen",
                    "dass sie in der Schule schneller lernen",
                    "dass sie ihre Muttersprache vergessen",
                  ],
                  answer: 0,
                },
                {
                  prompt: "Was trainiert das Umschalten zwischen Sprachen laut der Dozentin?",
                  options: ["das Langzeitgedächtnis", "die Steuerung der Aufmerksamkeit", "die Aussprache"],
                  answer: 1,
                },
                {
                  prompt: "Wie beurteilt die Dozentin die Ergebnisse zu diesen Vorteilen?",
                  options: [
                    "Sie hält sie für eindeutig bewiesen.",
                    "Sie hält sie für völlig falsch.",
                    "Sie mahnt zur Vorsicht.",
                  ],
                  answer: 2,
                },
                {
                  prompt: "Was gilt als relativ gut belegt?",
                  options: [
                    "Mehrsprachigkeit verhindert Demenz.",
                    "Demenzsymptome zeigen sich bei Mehrsprachigen später.",
                    "Mehrsprachige haben einen höheren IQ.",
                  ],
                  answer: 1,
                },
                {
                  prompt: "An wen richtet sich die Vorlesung?",
                  options: ["an zukünftige Lehrkräfte", "an Ärztinnen und Ärzte", "an Eltern"],
                  answer: 0,
                },
              ],
            },
          ],
        },
        {
          title: "Teil 2",
          instructions:
            "You will hear an interview with the founder of a telemedicine service for rural areas. You can play it twice. Choose a, b or c.",
          groups: [
            {
              audio: {
                plays: 2,
                lines: [
                  {
                    speaker: "Moderator",
                    text: "Frau Dr. Lehmann, Sie haben vor drei Jahren einen telemedizinischen Dienst für Dörfer in Brandenburg gegründet. Wie kam es dazu?",
                  },
                  {
                    speaker: "Dr. Lehmann",
                    text: "Ich war Hausärztin auf dem Land, und als ich meine Praxis abgeben wollte, fand ich keinen Nachfolger. Gleichzeitig wusste ich, dass viele meiner älteren Patienten keinen Führerschein mehr haben. Die nächste Praxis war 30 Kilometer entfernt. Da habe ich überlegt, wie man die Versorgung anders organisieren kann.",
                  },
                  { speaker: "Moderator", text: "Und wie funktioniert Ihr Modell?" },
                  {
                    speaker: "Dr. Lehmann",
                    text: "Speziell ausgebildete Pflegefachkräfte besuchen die Patienten zu Hause. Sie messen Blutdruck, machen ein EKG oder schauen sich Wunden an. Bei Bedarf schalten sie per Tablet eine Ärztin dazu. Die Patienten müssen also nicht selbst mit Technik umgehen können – das war mir besonders wichtig.",
                  },
                  { speaker: "Moderator", text: "Gab es Widerstände?" },
                  {
                    speaker: "Dr. Lehmann",
                    text: "Am Anfang vor allem von Kollegen, die befürchteten, die Qualität würde leiden. Inzwischen zeigen unsere Daten, dass wir viele unnötige Krankenhauseinweisungen vermeiden. Das größere Problem war ehrlich gesagt die Abrechnung. Die Krankenkassen hatten für solche Leistungen lange keine passenden Ziffern.",
                  },
                  { speaker: "Moderator", text: "Wie geht es weiter?" },
                  {
                    speaker: "Dr. Lehmann",
                    text: "Wir möchten das Modell in weitere Landkreise bringen. Dafür brauchen wir vor allem mehr Pflegefachkräfte, die bereit sind, mehr Verantwortung zu übernehmen. Viele würden das gern tun, wenn man sie lässt.",
                  },
                ],
              },
              questions: [
                {
                  prompt: "Warum hat Dr. Lehmann den Dienst gegründet?",
                  options: [
                    "Sie wollte in die Stadt ziehen.",
                    "Sie fand keinen Nachfolger für ihre Praxis.",
                    "Ein Krankenhaus hatte sie darum gebeten.",
                  ],
                  answer: 1,
                },
                {
                  prompt: "Wer besucht die Patienten zu Hause?",
                  options: ["Ärztinnen", "Angehörige", "speziell ausgebildete Pflegefachkräfte"],
                  answer: 2,
                },
                {
                  prompt: "Was war Dr. Lehmann besonders wichtig?",
                  options: [
                    "dass die Patienten keine Technik bedienen müssen",
                    "dass alle Patienten ein Tablet bekommen",
                    "dass die Besuche kostenlos sind",
                  ],
                  answer: 0,
                },
                {
                  prompt: "Was war laut Dr. Lehmann das größere Problem?",
                  options: ["die Qualität", "die Abrechnung mit den Krankenkassen", "die Internetverbindung"],
                  answer: 1,
                },
                {
                  prompt: "Was braucht sie für die Zukunft vor allem?",
                  options: [
                    "mehr Geld vom Staat",
                    "mehr Ärztinnen in den Dörfern",
                    "mehr Pflegefachkräfte, die Verantwortung übernehmen",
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
            "You will hear a radio feature. You can play it once. Are the statements right (Richtig) or wrong (Falsch)?",
          groups: [
            {
              audio: {
                plays: 1,
                lines: [
                  {
                    speaker: "Sprecherin",
                    text: "Etwa jeder sechste Beschäftigte in Deutschland arbeitet zumindest gelegentlich nachts – in Krankenhäusern, bei der Polizei, in Fabriken oder in der Logistik. Was für die Gesellschaft unverzichtbar ist, hat für die Betroffenen einen Preis.",
                  },
                  {
                    speaker: "Sprecherin",
                    text: "Der Körper folgt einem inneren Rhythmus, der sich am Tageslicht orientiert. Wer nachts arbeitet und tagsüber schläft, lebt gegen diese innere Uhr. Selbst nach Jahren im Nachtdienst passt sich der Körper nur teilweise an. Der Schlaf am Tag ist im Durchschnitt kürzer und weniger erholsam.",
                  },
                  {
                    speaker: "Sprecherin",
                    text: "Langzeitstudien bringen Nachtarbeit mit einem erhöhten Risiko für Herz-Kreislauf-Erkrankungen und Stoffwechselstörungen in Verbindung. Ein Grund dafür ist auch das Essverhalten: Wer nachts arbeitet, greift häufiger zu Süßigkeiten und Fast Food.",
                  },
                  {
                    speaker: "Sprecherin",
                    text: "Arbeitsmediziner empfehlen, Schichten möglichst vorwärts rotieren zu lassen – also vom Früh- zum Spät- und dann zum Nachtdienst. Außerdem sollten nicht mehr als drei Nachtdienste hintereinander geplant werden. Ein dunkles, ruhiges Schlafzimmer und eine leichte Mahlzeit vor dem Schlafen helfen zusätzlich.",
                  },
                  {
                    speaker: "Sprecherin",
                    text: "Manche Beschäftigte arbeiten allerdings bewusst gern nachts. Sie schätzen die ruhigere Atmosphäre, die Zuschläge und die Möglichkeit, tagsüber Zeit für Familie oder Studium zu haben.",
                  },
                ],
              },
              questions: [
                {
                  prompt: "Nach einigen Jahren passt sich der Körper vollständig an die Nachtarbeit an.",
                  options: RF,
                  answer: F,
                },
                { prompt: "Schlaf am Tag ist meist weniger erholsam als Schlaf in der Nacht.", options: RF, answer: R },
                { prompt: "Auch die Ernährung trägt zu den Gesundheitsrisiken bei.", options: RF, answer: R },
                {
                  prompt: "Experten empfehlen, Schichten vom Nacht- zum Frühdienst zu wechseln.",
                  options: RF,
                  answer: F,
                },
                { prompt: "Manche Menschen arbeiten freiwillig und gern nachts.", options: RF, answer: R },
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
          instructions: "Read the text. Choose the right word for each gap [1]–[10].",
          groups: [
            {
              gapText:
                "Gewohnheiten bestimmen einen erheblichen Teil unseres Alltags. Schätzungen [1] laufen rund 40 Prozent unserer täglichen Handlungen weitgehend automatisch ab. Das ist keineswegs ein Mangel, [2] eine Entlastung für das Gehirn, das sich so auf neue Aufgaben konzentrieren kann.\n\nProblematisch wird es erst, wenn sich ungünstige Gewohnheiten verfestigen. Wer jahrelang abends vor dem Fernseher Süßigkeiten isst, wird dieses Verhalten kaum [3] Willenskraft ändern können. Erfolgversprechender ist es, die Auslöser zu verändern, [4] das Verhalten in Gang setzen.\n\nPsychologinnen empfehlen, neue Gewohnheiten an bestehende Routinen zu koppeln. [5] man etwa nach dem Zähneputzen jeden Abend fünf Minuten Vokabeln wiederholt, verknüpft das Gehirn beide Handlungen allmählich miteinander. Entscheidend ist dabei weniger die Dauer [6] die Regelmäßigkeit.\n\nWie lange es dauert, bis eine Handlung zur Gewohnheit wird, ist umstritten. Die oft zitierten 21 Tage [7] sich wissenschaftlich nicht belegen. In einer Untersuchung schwankte der Zeitraum je [8] Person und Verhalten zwischen 18 und über 250 Tagen.\n\nRückschläge gehören übrigens dazu. Wer einmal eine Übung auslässt, muss nicht von vorn beginnen – vorausgesetzt, er nimmt sie am nächsten Tag [9] auf. Entscheidend ist, sich [10] einzelne Ausrutscher nicht entmutigen zu lassen.",
              questions: [
                { prompt: "[1]", options: ["zufolge", "laut", "wegen"], answer: 0 },
                { prompt: "[2]", options: ["aber", "sondern", "doch"], answer: 1 },
                { prompt: "[3]", options: ["allein durch", "trotz", "wegen"], answer: 0 },
                { prompt: "[4]", options: ["die", "welches", "deren"], answer: 0 },
                { prompt: "[5]", options: ["Wenn", "Ob", "Damit"], answer: 0 },
                { prompt: "[6]", options: ["wie", "als", "dass"], answer: 1 },
                { prompt: "[7]", options: ["lassen", "können", "werden"], answer: 0 },
                { prompt: "[8]", options: ["nach", "von", "für"], answer: 0 },
                { prompt: "[9]", options: ["wieder", "wider", "weiter"], answer: 0 },
                { prompt: "[10]", options: ["von", "durch", "mit"], answer: 1 },
              ],
            },
          ],
        },
        {
          title: "Teil 2",
          instructions: "Read the letter. Choose the right word for each gap [1]–[10].",
          groups: [
            {
              gapText:
                "Sehr geehrte Damen und Herren,\n\nim Namen des Vereins „Brücken e. V.“ wende ich mich mit einem Antrag auf Förderung [1] Sie. Unser Verein unterstützt seit 2019 internationale Pflegekräfte, die neu in unsere Stadt kommen, bei Behördengängen, Wohnungssuche und Sprachpraxis.\n\nIm vergangenen Jahr haben wir über 120 Personen begleitet. Die Nachfrage ist jedoch [2] gestiegen, dass wir sie mit unseren ehrenamtlichen Kräften kaum noch bewältigen können. Wir beantragen daher Mittel für eine halbe Koordinationsstelle, [3] die Arbeit der Ehrenamtlichen organisieren und neue Freiwillige gewinnen soll.\n\nDie beantragte Summe beläuft sich [4] 28.000 Euro pro Jahr. Einen detaillierten Finanzplan finden Sie in der Anlage. Ein Teil der Kosten wird [5] Mitgliedsbeiträge und Spenden gedeckt; zudem haben zwei örtliche Kliniken eine Beteiligung in Aussicht [6].\n\nWir sind überzeugt, dass sich die Investition für die Stadt auszahlt. Pflegekräfte, die sich gut aufgenommen fühlen, bleiben [7] länger und tragen so zur Sicherung der Gesundheitsversorgung bei.\n\n[8] Sie Rückfragen haben, stehe ich Ihnen jederzeit gern zur Verfügung. Über eine Einladung zu einem persönlichen Gespräch [9] wir uns sehr freuen.\n\nMit freundlichen Grüßen\n\nDr. Elisabeth Kraus\nVorsitzende [10] Vereins",
              questions: [
                { prompt: "[1]", options: ["an", "zu", "bei"], answer: 0 },
                { prompt: "[2]", options: ["so stark", "sehr", "zu stark"], answer: 0 },
                { prompt: "[3]", options: ["die", "der", "welcher"], answer: 0 },
                { prompt: "[4]", options: ["auf", "über", "um"], answer: 0 },
                { prompt: "[5]", options: ["mit", "durch", "von"], answer: 1 },
                { prompt: "[6]", options: ["gestellt", "gegeben", "gesetzt"], answer: 0 },
                { prompt: "[7]", options: ["erfahrungsgemäß", "versehentlich", "keineswegs"], answer: 0 },
                { prompt: "[8]", options: ["Sollten", "Würden", "Möchten"], answer: 0 },
                { prompt: "[9]", options: ["würden", "wären", "hätten"], answer: 0 },
                { prompt: "[10]", options: ["des", "dem", "der"], answer: 0 },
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
      minutes: 80,
      parts: [],
      writing: [
        {
          id: "c1-2-w1",
          title: "Aufgabe 1",
          textType: "argumentative essay (Erörterung) for a magazine",
          register: "formal",
          situation:
            "Ein Magazin bittet seine Leserinnen und Leser um Beiträge zur Frage: „Sollte die Anwerbung von Pflegekräften aus dem Ausland staatlich gefördert werden?“ Schreiben Sie eine Erörterung.",
          points: [
            "Erläutern Sie die Ausgangslage.",
            "Stellen Sie Argumente dafür und dagegen dar.",
            "Berücksichtigen Sie die Perspektive der Herkunftsländer.",
            "Formulieren Sie eine begründete eigene Position.",
          ],
          words: 230,
          minutes: 55,
        },
        {
          id: "c1-2-w2",
          title: "Aufgabe 2",
          textType: "formal letter of complaint to a moving company",
          register: "formal",
          situation:
            "Sie sind kürzlich umgezogen und haben dafür ein Umzugsunternehmen beauftragt. Die Möbelpacker kamen drei Stunden zu spät, und einige Möbel wurden beschädigt. Schreiben Sie an die Geschäftsführung.",
          points: [
            "Schildern Sie den Ablauf und die Schäden sachlich.",
            "Beziehen Sie sich auf die vereinbarten Leistungen.",
            "Formulieren Sie eine konkrete Forderung.",
          ],
          words: 120,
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
          id: "c1-2-s1",
          title: "Teil 1",
          kind: "monologue",
          textType: "presentation (Vortrag)",
          register: "formal",
          situation:
            "Halten Sie einen Vortrag zum Thema „Teilzeitarbeit als neues Normalmodell?“. Sprechen Sie etwa vier Minuten.",
          points: [
            "Beschreiben Sie die aktuelle Entwicklung.",
            "Erläutern Sie Chancen und Risiken für Beschäftigte und Unternehmen.",
            "Vergleichen Sie mit der Situation in Ihrem Heimatland.",
            "Ziehen Sie ein begründetes Fazit.",
          ],
          seconds: 240,
          minutes: 15,
        },
        {
          id: "c1-2-s2",
          title: "Teil 2",
          kind: "dialogue",
          textType: "discussion with a partner",
          register: "formal",
          situation:
            "Diskutieren Sie mit Ihrer Gesprächspartnerin über die Frage: „Sollte jeder Mensch automatisch Organspender sein, wenn er nicht ausdrücklich widerspricht?“. Sie spricht zuerst. Argumentieren Sie differenziert und gehen Sie auf ihre Argumente ein.",
          points: [
            "Vertreten Sie eine begründete Position.",
            "Gehen Sie auf Gegenargumente ein.",
            "Suchen Sie gemeinsam nach einem Kompromiss.",
          ],
          examiner: [
            "Ich bin für die Widerspruchslösung. In Deutschland warten Tausende Menschen auf ein Organ, und viele sterben, bevor sie eins bekommen. Wie stehen Sie dazu?",
            "Aber ist es nicht ein Eingriff in die persönliche Freiheit, wenn der Staat davon ausgeht, dass man zustimmt?",
            "Viele Menschen beschäftigen sich nie mit dem Thema. Reicht es dann wirklich, nur besser zu informieren?",
            "Welchen Kompromiss könnten Sie sich vorstellen?",
          ],
          seconds: 50,
          minutes: 10,
        },
      ],
    },
  ],
};
