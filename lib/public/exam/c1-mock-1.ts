import type { MockExam } from "./types";

const RF = ["Richtig", "Falsch"];
const R = 0;
const F = 1;
const TEXTS = ["Text A", "Text B", "Text C", "Text D"];

/**
 * Mock exam 1, C1. Original texts and questions written for WortSchicht in the
 * format of common C1 exams; not taken from any official exam paper.
 */
export const C1_MOCK_1: MockExam = {
  slug: "c1-1",
  level: "C1",
  title: "C1 mock exam 1",
  description:
    "Science, work and society: an essay on artificial intelligence at work, four views on cities and cars, a report on sleep research, a lecture, an interview, academic gap texts and two writing tasks.",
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
                  title: "Die Maschine als Kollegin",
                  body:
                    "Kaum eine technische Entwicklung hat die öffentliche Debatte in so kurzer Zeit so stark geprägt wie die generative künstliche Intelligenz. Während die einen das Ende ganzer Berufsgruppen prophezeien, sehen andere darin lediglich ein weiteres Werkzeug, vergleichbar mit der Tabellenkalkulation. Beide Positionen greifen zu kurz.\n\nZunächst ist festzuhalten, dass Automatisierung historisch betrachtet selten zum vollständigen Verschwinden von Berufen geführt hat. Weitaus häufiger hat sie Tätigkeiten innerhalb eines Berufs verschoben. Buchhalter etwa rechnen heute kaum noch von Hand, sind aber nicht überflüssig geworden; ihr Schwerpunkt hat sich hin zu Beratung und Kontrolle verlagert. Ähnliches ist für viele wissensbasierte Tätigkeiten zu erwarten.\n\nNeu ist allerdings die Geschwindigkeit des Wandels. Frühere Umbrüche erstreckten sich über Jahrzehnte und ließen einer Generation Zeit, sich anzupassen. Heute verändern sich Anforderungen innerhalb weniger Jahre. Damit wächst die Bedeutung der Weiterbildung – und zwar nicht als einmalige Maßnahme, sondern als fester Bestandteil des Arbeitslebens.\n\nHinzu kommt eine Frage, die in der Euphorie oft untergeht: die der Verantwortung. Wenn ein System einen Vertragsentwurf erstellt oder eine Diagnose vorschlägt, muss ein Mensch das Ergebnis prüfen und dafür einstehen. Das setzt voraus, dass dieser Mensch das Fachgebiet beherrscht. Paradoxerweise könnte gerade der Einsatz von KI dazu führen, dass Berufseinsteiger jene Routineaufgaben nicht mehr übernehmen, an denen sie bislang ihr Handwerk gelernt haben.\n\nUnternehmen und Bildungseinrichtungen stehen daher vor einer doppelten Aufgabe: Sie müssen den produktiven Umgang mit den neuen Werkzeugen vermitteln und zugleich sicherstellen, dass grundlegende Fachkompetenz nicht verkümmert.",
                },
              ],
              questions: [
                {
                  prompt: "Wie beurteilt der Autor die beiden Positionen im ersten Absatz?",
                  options: [
                    "Er hält beide für zu einseitig.",
                    "Er stimmt der ersten Position zu.",
                    "Er hält die zweite für realistisch.",
                  ],
                  answer: 0,
                },
                {
                  prompt: "Was lehrt laut Text die Geschichte der Automatisierung?",
                  options: [
                    "Berufe verschwinden meist vollständig.",
                    "Die Aufgaben innerhalb eines Berufs verändern sich.",
                    "Wissensbasierte Berufe sind nicht betroffen.",
                  ],
                  answer: 1,
                },
                {
                  prompt: "Was unterscheidet den heutigen Wandel von früheren?",
                  options: ["sein Umfang", "sein Tempo", "seine Kosten"],
                  answer: 1,
                },
                {
                  prompt: "Welche Folgerung zieht der Autor für die Weiterbildung?",
                  options: [
                    "Sie muss das ganze Berufsleben begleiten.",
                    "Sie sollte vor allem am Berufsanfang stattfinden.",
                    "Sie wird durch KI überflüssig.",
                  ],
                  answer: 0,
                },
                {
                  prompt: "Worin sieht der Autor ein Paradox?",
                  options: [
                    "KI macht Fehler, obwohl sie schnell arbeitet.",
                    "Menschen vertrauen der KI mehr als Kollegen.",
                    "Gerade die Übungsaufgaben für Anfänger könnten wegfallen.",
                  ],
                  answer: 2,
                },
                {
                  prompt: "Welche Absicht verfolgt der Text insgesamt?",
                  options: [
                    "vor dem Einsatz von KI zu warnen",
                    "eine differenzierte Einschätzung zu geben",
                    "für ein bestimmtes Produkt zu werben",
                  ],
                  answer: 1,
                },
              ],
            },
          ],
        },
        {
          title: "Teil 2",
          instructions:
            "Read four short texts on car-free city centres. Which text matches each statement? Choose Text A, B, C or D.",
          groups: [
            {
              texts: [
                {
                  label: "Text A",
                  body:
                    "Als Einzelhändlerin in der Altstadt habe ich die Sperrung für Autos zunächst mit Sorge gesehen. Meine Befürchtung, die Kundschaft bleibe aus, hat sich nicht bestätigt. Im Gegenteil: Die Menschen halten sich länger in der Innenstadt auf. Entscheidend war, dass die Stadt gleichzeitig Park-and-ride-Plätze und häufigere Busverbindungen geschaffen hat.",
                },
                {
                  label: "Text B",
                  body:
                    "Die Debatte wird fast ausschließlich aus der Perspektive gesunder Erwachsener geführt. Für Menschen mit Gehbehinderung kann eine autofreie Zone zur unüberwindbaren Hürde werden, wenn Haltestellen weit entfernt liegen. Ich bin nicht grundsätzlich dagegen, verlange aber, dass Barrierefreiheit von Anfang an mitgedacht wird – nicht als nachträgliche Korrektur.",
                },
                {
                  label: "Text C",
                  body:
                    "Messdaten aus mehreren europäischen Städten belegen, dass die Stickstoffdioxidwerte in verkehrsberuhigten Zonen deutlich sinken. Allerdings verlagert sich ein Teil des Verkehrs in angrenzende Wohnviertel. Wer nur das Zentrum betrachtet, zeichnet daher ein zu positives Bild. Eine seriöse Bewertung muss die gesamte Region einbeziehen.",
                },
                {
                  label: "Text D",
                  body:
                    "Ich wohne am Stadtrand und arbeite im Schichtdienst. Wenn meine Schicht um fünf Uhr morgens beginnt, fährt noch kein Bus. Für mich bedeutet die neue Regelung schlicht, dass ich einen weiten Fußweg vom Parkplatz zurücklegen muss. Solange der Nahverkehr nicht rund um die Uhr funktioniert, halte ich das Konzept für unausgereift.",
                },
              ],
              questions: [
                { prompt: "Eine anfängliche Befürchtung hat sich als unbegründet erwiesen.", options: TEXTS, answer: 0 },
                { prompt: "Die Interessen einer bestimmten Gruppe werden bisher zu wenig berücksichtigt.", options: TEXTS, answer: 1 },
                { prompt: "Die positiven Effekte könnten überschätzt werden.", options: TEXTS, answer: 2 },
                { prompt: "Fehlende Verbindungen zu bestimmten Uhrzeiten sind ein Problem.", options: TEXTS, answer: 3 },
                { prompt: "Begleitende Maßnahmen haben zum Erfolg beigetragen.", options: TEXTS, answer: 0 },
                { prompt: "Die Person argumentiert mit wissenschaftlichen Daten.", options: TEXTS, answer: 2 },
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
                  title: "Das unterschätzte Drittel",
                  body:
                    "Rund ein Drittel seines Lebens verbringt der Mensch im Schlaf. Lange galt diese Zeit als verlorene Zeit, in der der Körper lediglich ruht. Die Schlafforschung der letzten Jahrzehnte hat dieses Bild grundlegend verändert. Heute weiß man, dass im Schlaf Erinnerungen gefestigt, Stoffwechselprodukte aus dem Gehirn abtransportiert und Prozesse des Immunsystems reguliert werden.\n\nBesonders aufschlussreich sind Experimente zum Lernen. Versuchspersonen, die nach dem Einprägen von Vokabeln schliefen, konnten sich am nächsten Tag signifikant besser erinnern als jene, die dieselbe Zeit wach verbrachten. Dabei scheint nicht allein die Dauer, sondern auch die Abfolge der Schlafphasen eine Rolle zu spielen.\n\nUmso bedenklicher ist, dass ein beträchtlicher Teil der Bevölkerung regelmäßig zu wenig schläft. Als Ursachen nennen Fachleute unter anderem Schichtarbeit, die Nutzung von Bildschirmen bis spät in die Nacht sowie Stress. Während sich gelegentlicher Schlafmangel rasch ausgleichen lässt, wird chronischer Mangel mit einem erhöhten Risiko für Herz-Kreislauf-Erkrankungen in Verbindung gebracht.\n\nDie Empfehlungen der Fachgesellschaften sind dabei weniger streng, als man vermuten könnte. Feste Schlafenszeiten, ein abgedunkeltes Schlafzimmer und der Verzicht auf schwere Mahlzeiten am Abend zählen zu den wirksamsten Maßnahmen. Von Schlafmitteln raten die meisten Experten hingegen ab, sofern sie nicht ärztlich verordnet und zeitlich begrenzt eingenommen werden.",
                },
              ],
              questions: [
                { prompt: "Nach heutigem Wissen ist das Gehirn im Schlaf aktiv.", options: RF, answer: R },
                { prompt: "In den Experimenten war nur die Schlafdauer entscheidend.", options: RF, answer: F },
                { prompt: "Schichtarbeit wird als eine Ursache für Schlafmangel genannt.", options: RF, answer: R },
                { prompt: "Auch gelegentlicher Schlafmangel schadet dauerhaft dem Herzen.", options: RF, answer: F },
                { prompt: "Die empfohlenen Maßnahmen sind relativ einfach umzusetzen.", options: RF, answer: R },
                { prompt: "Experten empfehlen Schlafmittel als erste Maßnahme.", options: RF, answer: F },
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
                    text: "Meine Damen und Herren, in der heutigen Sitzung beschäftigen wir uns mit der Frage, wie Mehrsprachigkeit das Denken beeinflusst. Lange Zeit ging man davon aus, dass Kinder, die mit zwei Sprachen aufwachsen, im Nachteil seien. Man befürchtete, sie würden beide Sprachen nur unvollständig lernen. Diese Annahme gilt heute als widerlegt. Zwar beginnen zweisprachige Kinder manchmal etwas später zu sprechen, doch diesen Rückstand holen sie in der Regel bis zum Schulalter auf. Interessanter ist ein anderer Befund: Mehrsprachige Menschen schneiden in Aufgaben, bei denen man zwischen Regeln wechseln oder Ablenkungen ignorieren muss, häufig besser ab. Man erklärt das damit, dass das Gehirn ständig entscheiden muss, welche Sprache gerade aktiv ist. Ich möchte allerdings betonen, dass diese Vorteile in neueren Studien kleiner ausfallen als ursprünglich angenommen. Einige Forschende bezweifeln sie sogar ganz. Unbestritten ist hingegen der praktische Nutzen: Wer mehrere Sprachen spricht, hat schlicht mehr Zugang zu Menschen, Texten und Kulturen. In der nächsten Woche werden wir uns dann mit dem Spracherwerb im Erwachsenenalter befassen.",
                  },
                ],
              },
              questions: [
                {
                  prompt: "Was nahm man früher über zweisprachige Kinder an?",
                  options: [
                    "Sie lernen schneller lesen.",
                    "Sie beherrschen keine Sprache richtig.",
                    "Sie sprechen früher als andere Kinder.",
                  ],
                  answer: 1,
                },
                {
                  prompt: "Was gilt für den späteren Sprechbeginn?",
                  options: [
                    "Er bleibt ein dauerhafter Nachteil.",
                    "Er wird meist bis zur Schule ausgeglichen.",
                    "Er tritt nur bei Jungen auf.",
                  ],
                  answer: 1,
                },
                {
                  prompt: "Wie erklärt man die besseren Leistungen bei bestimmten Aufgaben?",
                  options: [
                    "durch die ständige Auswahl der aktiven Sprache",
                    "durch eine höhere Intelligenz",
                    "durch mehr Unterricht in der Schule",
                  ],
                  answer: 0,
                },
                {
                  prompt: "Welche Einschränkung macht die Dozentin?",
                  options: [
                    "Die Vorteile gelten nur für Kinder.",
                    "Neuere Studien finden kleinere Effekte.",
                    "Die Studien wurden nur in Europa gemacht.",
                  ],
                  answer: 1,
                },
                {
                  prompt: "Worum geht es in der nächsten Sitzung?",
                  options: [
                    "um Sprachenlernen bei Erwachsenen",
                    "um Dialekte",
                    "um Gebärdensprache",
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
            "You will hear an interview with the founder of a social business. You can play it twice. Choose a, b or c.",
          groups: [
            {
              audio: {
                plays: 2,
                lines: [
                  {
                    speaker: "Moderatorin",
                    text: "Herr Brenner, Sie haben vor sechs Jahren ein Unternehmen gegründet, das gebrauchte Laptops aufbereitet und an Schulen weitergibt. Wie kam es dazu?",
                  },
                  {
                    speaker: "Herr Brenner",
                    text: "Ich habe damals in der IT-Abteilung einer Versicherung gearbeitet. Alle drei Jahre wurden dort Hunderte Geräte ausgemustert, die technisch völlig in Ordnung waren. Gleichzeitig hat mir meine Schwester, die Lehrerin ist, erzählt, dass viele ihrer Schüler zu Hause keinen Computer haben. Die beiden Dinge zusammenzubringen, lag eigentlich auf der Hand.",
                  },
                  { speaker: "Moderatorin", text: "Das klingt einfach. War es das auch?" },
                  {
                    speaker: "Herr Brenner",
                    text: "Überhaupt nicht. Die größte Hürde war nicht die Technik, sondern der Datenschutz. Unternehmen geben ihre Geräte nur ab, wenn sie absolut sicher sein können, dass alle Daten gelöscht sind. Wir mussten erst ein zertifiziertes Verfahren aufbauen, bevor uns die ersten großen Firmen vertraut haben.",
                  },
                  { speaker: "Moderatorin", text: "Wie finanzieren Sie sich?" },
                  {
                    speaker: "Herr Brenner",
                    text: "Zum einen bezahlen uns die Unternehmen für die sichere Löschung, das ist für sie günstiger als die Entsorgung. Zum anderen verkaufen wir einen Teil der Geräte zu fairen Preisen an Privatleute. Mit diesem Geld können wir die Laptops für Schulen kostenlos abgeben. Spenden machen nur einen kleinen Teil aus.",
                  },
                  { speaker: "Moderatorin", text: "Was haben Sie in diesen sechs Jahren gelernt?" },
                  {
                    speaker: "Herr Brenner",
                    text: "Dass ein Gerät allein wenig bewirkt. Am Anfang haben wir die Laptops einfach verteilt. Dann haben wir gemerkt, dass viele Familien Unterstützung beim Einrichten brauchen und manche Lehrkräfte gar nicht wissen, wie sie digitale Werkzeuge im Unterricht einsetzen sollen. Inzwischen bieten wir deshalb auch Workshops an.",
                  },
                ],
              },
              questions: [
                {
                  prompt: "Was brachte Herrn Brenner auf die Geschäftsidee?",
                  options: [
                    "ein Wettbewerb für Gründer",
                    "eine Beobachtung im Job und ein Gespräch mit seiner Schwester",
                    "ein Zeitungsartikel über Schulen",
                  ],
                  answer: 1,
                },
                {
                  prompt: "Was war die größte Schwierigkeit am Anfang?",
                  options: ["die Reparatur der Geräte", "das Vertrauen beim Datenschutz", "die Suche nach Schulen"],
                  answer: 1,
                },
                {
                  prompt: "Wodurch finanziert sich das Unternehmen hauptsächlich?",
                  options: [
                    "durch Spenden",
                    "durch staatliche Förderung",
                    "durch Dienstleistungen für Firmen und Verkäufe",
                  ],
                  answer: 2,
                },
                {
                  prompt: "Warum ist die Abgabe für Unternehmen attraktiv?",
                  options: [
                    "Sie ist billiger als die Entsorgung.",
                    "Sie bekommen dafür Steuervorteile.",
                    "Sie erhalten neue Geräte im Tausch.",
                  ],
                  answer: 0,
                },
                {
                  prompt: "Was hat Herr Brenner im Laufe der Zeit erkannt?",
                  options: [
                    "Schulen brauchen vor allem Tablets.",
                    "Neben Geräten ist auch Begleitung nötig.",
                    "Privatleute kaufen keine gebrauchten Laptops.",
                  ],
                  answer: 1,
                },
              ],
            },
          ],
        },
        {
          title: "Teil 3",
          instructions: "You will hear a radio feature. You can play it once. Are the statements right (Richtig) or wrong (Falsch)?",
          groups: [
            {
              audio: {
                plays: 1,
                lines: [
                  {
                    text: "Sie stehen in vielen Wohnzimmern und gelten als Symbol eines nachhaltigen Lebensstils: Zimmerpflanzen. Auf Social Media werden sie gern als natürliche Luftreiniger angepriesen. Doch was ist dran? Die Behauptung geht im Wesentlichen auf eine Untersuchung aus den Achtzigerjahren zurück, bei der Pflanzen in kleinen, geschlossenen Kammern tatsächlich Schadstoffe aus der Luft filterten. Spätere Berechnungen zeigen jedoch, dass man in einer normalen Wohnung Hunderte von Pflanzen bräuchte, um eine vergleichbare Wirkung zu erzielen. Regelmäßiges Lüften ist um ein Vielfaches effektiver. Ganz nutzlos sind Pflanzen dennoch nicht. Mehrere Studien deuten darauf hin, dass Grün im Raum das Wohlbefinden steigern und Stress reduzieren kann. Die Psychologin Anja Feld rät allerdings zu realistischen Erwartungen: Eine Pflanze ersetze weder frische Luft noch eine Pause im Freien.",
                  },
                ],
              },
              questions: [
                { prompt: "Die Idee der Luft reinigenden Pflanzen stammt aus einer Studie unter Laborbedingungen.", options: RF, answer: R },
                { prompt: "In einer Wohnung reichen wenige Pflanzen, um die Luft deutlich zu verbessern.", options: RF, answer: F },
                { prompt: "Lüften wirkt viel stärker als Pflanzen.", options: RF, answer: R },
                { prompt: "Pflanzen haben laut dem Beitrag keinerlei positive Wirkung.", options: RF, answer: F },
                { prompt: "Anja Feld empfiehlt Pflanzen als Ersatz für Pausen im Freien.", options: RF, answer: F },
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
                "Die Digitalisierung der Verwaltung kommt in Deutschland nur schleppend voran. [1] zahlreicher Förderprogramme können Bürgerinnen und Bürger viele Anträge noch immer nicht online stellen. Fachleute führen dies vor allem [2] zurück, dass Zuständigkeiten auf Bund, Länder und Kommunen verteilt sind.\n\nJede Ebene hat in der Vergangenheit eigene Systeme entwickelt, die nur bedingt miteinander kompatibel sind. [3] ein Antrag in einer Stadt digital möglich ist, heißt das noch lange nicht, dass dies auch in der Nachbargemeinde der Fall ist.\n\nHinzu kommt der Fachkräftemangel. Viele Behörden haben Schwierigkeiten, IT-Expertinnen und -Experten zu gewinnen, [4] die Privatwirtschaft meist höhere Gehälter bietet. [5] diesem Grund setzen einige Kommunen inzwischen auf Kooperationen: Sie entwickeln Lösungen gemeinsam und stellen sie [6] Gemeinden kostenlos zur Verfügung.\n\nKritiker bemängeln, dass bei der Digitalisierung zu oft bestehende Papierprozesse lediglich [7] Bildschirm übertragen werden. Ein Formular, das bisher drei Seiten umfasste, wird so [8] digitalen Formular mit drei Seiten. Ein echter Fortschritt wäre es erst, wenn Behörden bereits vorhandene Daten untereinander austauschen dürften, [9] die Bürger dieselben Angaben nicht immer wieder machen müssten.\n\nOb das ehrgeizige Ziel, bis Ende des Jahrzehnts alle wichtigen Leistungen digital anzubieten, erreicht wird, [10] derzeit als fraglich.",
              questions: [
                { prompt: "[1]", options: ["Trotz", "Wegen", "Statt"], answer: 0 },
                { prompt: "[2]", options: ["darauf", "dazu", "daran"], answer: 0 },
                { prompt: "[3]", options: ["Obwohl", "Nur weil", "Damit"], answer: 1 },
                { prompt: "[4]", options: ["da", "sodass", "damit"], answer: 0 },
                { prompt: "[5]", options: ["Mit", "Aus", "Von"], answer: 1 },
                { prompt: "[6]", options: ["anderen", "andere", "anderer"], answer: 0 },
                { prompt: "[7]", options: ["am", "auf den", "im"], answer: 1 },
                { prompt: "[8]", options: ["zu einem", "in einem", "aus einem"], answer: 0 },
                { prompt: "[9]", options: ["sodass", "obgleich", "indem"], answer: 0 },
                { prompt: "[10]", options: ["gilt", "steht", "bleibt"], answer: 0 },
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
                "Sehr geehrte Frau Professorin Engel,\n\nich wende mich an Sie, [1] ich mich für einen Platz in Ihrem Masterstudiengang „Interkulturelle Kommunikation“ zum kommenden Wintersemester interessiere.\n\nMein Bachelorstudium der Germanistik habe ich im Juni an der Universität Sarajevo [2] Erfolg abgeschlossen. Während des Studiums habe ich ein Semester in Wien verbracht, [3] ich meine Sprachkenntnisse erheblich vertiefen konnte. Darüber hinaus habe ich zwei Jahre lang als Übersetzerin für eine Nichtregierungsorganisation gearbeitet, was mein Interesse [4] Fragen der Verständigung zwischen Kulturen geweckt hat.\n\nIn der Studienordnung habe ich gelesen, dass Bewerberinnen und Bewerber Kenntnisse auf dem Niveau C1 [5] müssen. Ich verfüge über ein entsprechendes Zertifikat, das ich meiner Bewerbung beifügen werde. Unklar ist mir jedoch, [6] auch Leistungen aus meinem Auslandssemester angerechnet werden können.\n\nFerner würde ich gern wissen, ob es die Möglichkeit gibt, das Studium in Teilzeit zu absolvieren, da ich [7] meines Studiums weiterhin teilweise berufstätig sein möchte.\n\nFür eine kurze Rückmeldung wäre ich Ihnen sehr [8]. Selbstverständlich stehe ich Ihnen auch für ein persönliches Gespräch [9] Verfügung.\n\nMit freundlichen Grüßen\nAmra Hodžić\n\nP.S. [10] Sie weitere Unterlagen benötigen, lassen Sie es mich bitte wissen.",
              questions: [
                { prompt: "[1]", options: ["damit", "da", "obwohl"], answer: 1 },
                { prompt: "[2]", options: ["durch", "mit", "bei"], answer: 1 },
                { prompt: "[3]", options: ["wohin", "woher", "wo"], answer: 2 },
                { prompt: "[4]", options: ["an", "auf", "über"], answer: 0 },
                { prompt: "[5]", options: ["erweisen", "nachweisen", "verweisen"], answer: 1 },
                { prompt: "[6]", options: ["dass", "ob", "wenn"], answer: 1 },
                { prompt: "[7]", options: ["während", "neben", "trotz"], answer: 0 },
                { prompt: "[8]", options: ["dankbar", "verbunden gern", "danke"], answer: 0 },
                { prompt: "[9]", options: ["in", "zur", "für"], answer: 1 },
                { prompt: "[10]", options: ["Ob", "Sofern", "Wann"], answer: 1 },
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
          id: "c1-1-w1",
          title: "Aufgabe 1",
          textType: "argumentative essay (Erörterung) for a magazine",
          register: "formal",
          situation:
            "Eine Zeitschrift sucht Beiträge zum Thema „Sollte ein soziales Pflichtjahr für alle jungen Erwachsenen eingeführt werden?“. Schreiben Sie einen Beitrag, in dem Sie das Thema erörtern.",
          points: [
            "Stellen Sie dar, welche Ziele mit einem sozialen Pflichtjahr verfolgt werden.",
            "Erörtern Sie Argumente dafür und dagegen.",
            "Gehen Sie auf mögliche Auswirkungen für die Gesellschaft ein.",
            "Nehmen Sie begründet Stellung.",
          ],
          words: 230,
          minutes: 55,
        },
        {
          id: "c1-1-w2",
          title: "Aufgabe 2",
          textType: "formal letter of complaint to a language school",
          register: "formal",
          situation:
            "Sie haben bei einer privaten Sprachschule einen Intensivkurs gebucht. Der Kurs entsprach jedoch nicht der Beschreibung im Prospekt: Die Gruppe war doppelt so groß wie angegeben, und die Lehrkraft hat mehrmals gewechselt. Schreiben Sie an die Leitung der Sprachschule.",
          points: [
            "Schildern Sie den Sachverhalt.",
            "Erläutern Sie, welche Folgen das für Ihr Lernen hatte.",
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
          id: "c1-1-s1",
          title: "Teil 1",
          kind: "monologue",
          textType: "presentation (Vortrag)",
          register: "formal",
          situation:
            "Halten Sie einen Vortrag zur Frage: „Sollte der Staat gesunde Ernährung stärker fördern, zum Beispiel durch eine Zuckersteuer?“. Sprechen Sie etwa vier Minuten.",
          points: [
            "Erläutern Sie die Ausgangslage.",
            "Stellen Sie verschiedene Maßnahmen vor.",
            "Wägen Sie Vor- und Nachteile dieser Maßnahmen ab.",
            "Beziehen Sie begründet Stellung.",
          ],
          seconds: 240,
          minutes: 15,
        },
        {
          id: "c1-1-s2",
          title: "Teil 2",
          kind: "dialogue",
          textType: "discussion with a partner",
          register: "formal",
          situation:
            "Diskutieren Sie mit Ihrem Gesprächspartner über die Frage: „Sollten wir in Zukunft bis 70 arbeiten?“. Er spricht zuerst. Vertreten Sie Ihre Position, gehen Sie auf seine Argumente ein und versuchen Sie, zu einem Ergebnis zu kommen.",
          points: [
            "Vertreten Sie Ihre Position mit Argumenten.",
            "Gehen Sie auf die Argumente Ihres Partners ein.",
            "Entwickeln Sie einen Lösungsvorschlag.",
          ],
          examiner: [
            "Viele Fachleute sagen, dass wir künftig länger arbeiten müssen, weil die Gesellschaft altert. Halten Sie ein höheres Rentenalter für gerecht?",
            "Man könnte aber einwenden, dass ein Dachdecker mit 67 körperlich kaum noch arbeiten kann, während eine Juristin problemlos weitermachen könnte. Wäre ein flexibles Rentenalter je nach Beruf eine Lösung?",
            "Und welche Rolle sollten Zuwanderung und Weiterbildung dabei spielen?",
            "Wenn Sie eine Reform gestalten dürften – was wäre Ihr wichtigster Punkt?",
          ],
          seconds: 50,
          minutes: 10,
        },
      ],
    },
  ],
};
