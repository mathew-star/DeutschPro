import type { MockExam } from "./types";

const RF = ["Richtig", "Falsch"];
const R = 0;
const F = 1;
const PEOPLE = ["Anjali", "Marek", "Lucía", "Jens"];
const SPEAKERS = ["Moderator", "Prof. Hartmann", "Frau Yıldız"];

/**
 * Mock exam 2, B2. Original texts and questions written for WortSchicht in the
 * format of common B2 exams; not taken from any official exam paper.
 */
export const B2_MOCK_2: MockExam = {
  slug: "b2-2",
  level: "B2",
  title: "B2 mock exam 2",
  description:
    "Work, care and technology: four views on working abroad, an article on robots in care, a report on volunteering, radio texts, an interview with a trainer, a panel on AI in medicine and two writing tasks.",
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
            "Four people write about moving abroad for work. Read their posts. Which person says what? Choose the right name for each statement.",
          groups: [
            {
              texts: [
                {
                  label: "Anjali",
                  body: "Bevor ich als Pflegefachfrau nach Hannover kam, habe ich zwei Jahre lang neben meinem Job Deutsch gelernt. Fachlich fühlte ich mich gut vorbereitet, aber niemand hatte mir gesagt, wie viel Bürokratie mich erwartet: Anerkennung, Ausländerbehörde, Krankenkasse, Steuer-ID. In den ersten drei Monaten habe ich mehr Formulare ausgefüllt als in meinem ganzen Leben davor. Heute lache ich darüber, damals hätte ich fast aufgegeben.",
                },
                {
                  label: "Marek",
                  body: "Ich arbeite als Elektriker in Norwegen und fahre alle sechs Wochen nach Hause zu meiner Familie in Polen. Das Geld ist gut, keine Frage. Aber meine Tochter wird bald zehn, und ich habe viele ihrer Geburtstage verpasst. Wer über Arbeit im Ausland spricht, redet immer über Gehälter. Über den Preis, den die Familie zahlt, spricht kaum jemand.",
                },
                {
                  label: "Lucía",
                  body: "Für mich war der Umzug nach Deutschland vor allem eine Chance, beruflich weiterzukommen. In Spanien hatte ich als Ingenieurin nur befristete Verträge. Hier habe ich nach einem Jahr eine unbefristete Stelle bekommen. Was ich unterschätzt habe: Freundschaften entstehen hier langsamer. Ohne meinen Sportverein wäre ich im ersten Winter ziemlich einsam gewesen.",
                },
                {
                  label: "Jens",
                  body: "Ich habe als deutscher Arzt fünf Jahre in Kanada gearbeitet und bin letztes Jahr zurückgekommen. Erstaunlicherweise war die Rückkehr schwieriger als der Weggang. Ich hatte mich verändert, meine Freunde auch, und vieles, was mir früher normal vorkam, wirkte plötzlich fremd. Niemand bereitet einen auf diesen umgekehrten Kulturschock vor.",
                },
              ],
              questions: [
                { prompt: "Die Behördengänge waren am Anfang eine große Belastung.", options: PEOPLE, answer: 0 },
                {
                  prompt: "Die Person kritisiert, dass über die Folgen für Angehörige zu wenig gesprochen wird.",
                  options: PEOPLE,
                  answer: 1,
                },
                { prompt: "Die Arbeit im Ausland brachte mehr berufliche Sicherheit.", options: PEOPLE, answer: 2 },
                { prompt: "Das Zurückkommen in die Heimat fiel schwerer als erwartet.", options: PEOPLE, answer: 3 },
                { prompt: "Ein Hobby hat geholfen, sich nicht allein zu fühlen.", options: PEOPLE, answer: 2 },
                {
                  prompt: "Die Person hat sich lange vor dem Umzug sprachlich vorbereitet.",
                  options: PEOPLE,
                  answer: 0,
                },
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
                  title: "Roboter in der Pflege: Hilfe oder Ersatz?",
                  body: "Im Seniorenzentrum „Am Mühlbach“ rollt seit einem Jahr ein etwa ein Meter großer Roboter über die Flure. Er bringt Getränke, erinnert an Termine und spielt mit den Bewohnerinnen und Bewohnern Gedächtnisspiele. Das Projekt wird vom Land gefördert und wissenschaftlich begleitet. Die erste Bilanz fällt gemischt aus.\n\nDie Pflegekräfte schätzen vor allem, dass der Roboter ihnen Laufwege abnimmt. „Früher bin ich in einer Schicht bestimmt zwanzigmal nur wegen Wasserflaschen hin- und hergelaufen“, sagt Pflegefachkraft Ivana Horvat. Die gewonnene Zeit nutze sie für Gespräche mit den Bewohnern – genau das, wofür im Alltag sonst kaum Raum bleibe.\n\nBei den Bewohnern selbst sind die Reaktionen unterschiedlich. Einige freuen sich jeden Tag auf die Spiele, andere lehnen den Roboter ab oder haben sogar Angst vor ihm. Besonders Menschen mit Demenz reagieren manchmal verwirrt, wenn eine Maschine sie anspricht. Die Einrichtung hat deshalb entschieden, dass niemand mit dem Roboter interagieren muss.\n\nFachleute warnen davor, Roboter als Lösung für den Personalmangel zu sehen. „Kein Gerät kann einen Menschen waschen, trösten oder eine Veränderung im Gesundheitszustand bemerken“, sagt die Pflegewissenschaftlerin Prof. Dr. Anke Sommer. Technik könne Pflegekräfte entlasten, aber nur, wenn genug Personal da sei, das die gewonnene Zeit sinnvoll nutze. Sonst bestehe die Gefahr, dass Einrichtungen Stellen einsparen.\n\nOb der Roboter nach Ende der Förderung bleibt, ist offen. Ein Gerät kostet rund 40.000 Euro – Geld, das viele Heime lieber in zusätzliches Personal investieren würden.",
                },
              ],
              questions: [
                {
                  prompt: "Welche Aufgabe übernimmt der Roboter im Seniorenzentrum?",
                  options: [
                    "Er misst den Blutdruck.",
                    "Er bringt Getränke und spielt Spiele.",
                    "Er hilft beim Waschen.",
                  ],
                  answer: 1,
                },
                {
                  prompt: "Was sagt Ivana Horvat über den Roboter?",
                  options: [
                    "Sie hat dadurch mehr Zeit für Gespräche.",
                    "Sie muss jetzt mehr dokumentieren.",
                    "Sie hat Angst, ihre Stelle zu verlieren.",
                  ],
                  answer: 0,
                },
                {
                  prompt: "Wie reagieren die Bewohner auf den Roboter?",
                  options: [
                    "Alle sind begeistert.",
                    "Die meisten ignorieren ihn.",
                    "Die Reaktionen sind sehr verschieden.",
                  ],
                  answer: 2,
                },
                {
                  prompt: "Was hat die Einrichtung entschieden?",
                  options: [
                    "Menschen mit Demenz dürfen den Roboter nicht sehen.",
                    "Niemand ist gezwungen, mit dem Roboter zu sprechen.",
                    "Der Roboter arbeitet nur nachts.",
                  ],
                  answer: 1,
                },
                {
                  prompt: "Wovor warnt Prof. Dr. Sommer?",
                  options: [
                    "Dass Roboter Pflegepersonal ersetzen sollen.",
                    "Dass die Technik zu kompliziert ist.",
                    "Dass Roboter gefährlich für Patienten sind.",
                  ],
                  answer: 0,
                },
                {
                  prompt: "Was ist über die Zukunft des Projekts bekannt?",
                  options: [
                    "Das Heim kauft weitere Roboter.",
                    "Das Projekt wird sicher beendet.",
                    "Es ist noch nicht entschieden.",
                  ],
                  answer: 2,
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
                  title: "Ehrenamt im Wandel",
                  body: "Knapp 29 Millionen Menschen in Deutschland engagieren sich freiwillig – im Sportverein, bei der Feuerwehr, in der Flüchtlingshilfe oder im Hospiz. Doch die Art, wie sie sich engagieren, verändert sich. Das zeigt eine neue Studie eines Forschungsinstituts für Zivilgesellschaft.\n\nImmer weniger Menschen wollen sich langfristig an einen Verein binden. Ämter wie Kassenwart oder Vorsitzende sind schwer zu besetzen, weil sie viel Verantwortung und regelmäßige Termine bedeuten. Gefragt sind dagegen Projekte mit klarem Anfang und Ende: einen Nachmittag beim Stadtfest helfen, für drei Monate Nachhilfe geben, einmalig bei einer Aufräumaktion mitmachen.\n\nAuffällig ist auch, dass das digitale Ehrenamt wächst. Menschen übersetzen online Dokumente für Hilfsorganisationen, moderieren Foren oder beraten per Video. Besonders Berufstätige mit wenig Zeit schätzen diese Flexibilität. Die Autorinnen der Studie betonen jedoch, dass persönliche Begegnungen dadurch nicht ersetzt werden können – gerade in der Begleitung kranker oder einsamer Menschen.\n\nVereine reagieren unterschiedlich auf den Wandel. Manche teilen große Ämter in kleinere Aufgaben auf, andere bieten Schnuppertage an. Die Studie empfiehlt außerdem, Ehrenamtliche stärker anzuerkennen, etwa durch Fortbildungen oder Ermäßigungen bei öffentlichen Einrichtungen.",
                },
              ],
              questions: [
                { prompt: "Die Zahl der Ehrenamtlichen ist laut Studie stark gesunken.", options: RF, answer: F },
                {
                  prompt: "Viele Menschen möchten keine langfristigen Verpflichtungen übernehmen.",
                  options: RF,
                  answer: R,
                },
                { prompt: "Kurze Projekte sind bei Freiwilligen weniger beliebt.", options: RF, answer: F },
                { prompt: "Das digitale Ehrenamt ist vor allem für Berufstätige attraktiv.", options: RF, answer: R },
                {
                  prompt: "Laut Studie kann Online-Engagement persönliche Begleitung vollständig ersetzen.",
                  options: RF,
                  answer: F,
                },
                { prompt: "Die Studie schlägt vor, Ehrenamtliche besser zu würdigen.", options: RF, answer: R },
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
          instructions:
            "You will hear four short texts. You can play each text once. Answer two questions for each text.",
          groups: [
            {
              audio: {
                plays: 1,
                lines: [
                  {
                    text: "Guten Tag, hier ist die Ausländerbehörde der Stadt Dortmund, Frau Kessler. Ihr Antrag auf Verlängerung der Aufenthaltserlaubnis liegt uns vor. Für die Bearbeitung benötigen wir noch eine aktuelle Bescheinigung Ihres Arbeitgebers, die nicht älter als vier Wochen ist. Sie können die Unterlage über unser Online-Portal hochladen; ein persönlicher Termin ist dafür nicht nötig. Ihre bisherige Erlaubnis bleibt bis zur Entscheidung gültig.",
                  },
                ],
              },
              questions: [
                { prompt: "Die Person muss persönlich bei der Behörde erscheinen.", options: RF, answer: F },
                {
                  prompt: "Welche Unterlage fehlt noch?",
                  options: ["ein Mietvertrag", "eine aktuelle Bescheinigung des Arbeitgebers", "ein neues Passfoto"],
                  answer: 1,
                },
              ],
            },
            {
              audio: {
                plays: 1,
                lines: [
                  {
                    text: "Und nun zu unserem Gesundheitstipp: Viele Menschen trinken im Winter zu wenig, weil sie keinen Durst verspüren. Dabei verliert der Körper durch trockene Heizungsluft sogar mehr Flüssigkeit. Ärztinnen empfehlen, auch im Winter etwa anderthalb Liter am Tag zu trinken – am besten Wasser oder ungesüßten Tee. Wer ständig müde ist oder Kopfschmerzen hat, sollte zuerst prüfen, ob er genug trinkt.",
                  },
                ],
              },
              questions: [
                { prompt: "Im Winter braucht der Körper weniger Flüssigkeit.", options: RF, answer: F },
                {
                  prompt: "Was wird empfohlen, wenn man oft müde ist?",
                  options: ["mehr Kaffee trinken", "prüfen, ob man genug trinkt", "früher schlafen gehen"],
                  answer: 1,
                },
              ],
            },
            {
              audio: {
                plays: 1,
                lines: [
                  {
                    text: "Liebe Kolleginnen und Kollegen, eine kurze Info aus der Pflegedirektion: Ab dem 1. April stellen wir die Übergabe zwischen Früh- und Spätdienst um. Sie findet dann nicht mehr im Stationszimmer statt, sondern direkt am Bett der Patientinnen und Patienten. Ziel ist, dass die Patienten besser informiert sind und Fragen stellen können. In der Woche vorher gibt es kurze Schulungen auf jeder Station. Bitte tragen Sie sich in die Listen ein.",
                  },
                ],
              },
              questions: [
                { prompt: "Die Übergabe soll in Zukunft am Patientenbett stattfinden.", options: RF, answer: R },
                {
                  prompt: "Warum wird die Übergabe geändert?",
                  options: [
                    "Um Zeit zu sparen.",
                    "Damit die Patienten besser einbezogen werden.",
                    "Weil das Stationszimmer renoviert wird.",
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
                    text: "Hallo Herr Varghese, hier spricht Tanja Roth von der Sprachschule Lingua. Sie hatten sich für den Vorbereitungskurs auf die B2-Prüfung im Mai angemeldet. Leider haben sich zu wenige Teilnehmer gefunden, deshalb kann der Kurs nicht stattfinden. Wir können Ihnen zwei Alternativen anbieten: einen Online-Kurs mit dem gleichen Inhalt oder den Präsenzkurs im Juni. Die Kursgebühr bleibt gleich. Bitte melden Sie sich, für welche Variante Sie sich entscheiden.",
                  },
                ],
              },
              questions: [
                { prompt: "Der Kurs im Mai fällt aus.", options: RF, answer: R },
                {
                  prompt: "Was bietet die Sprachschule an?",
                  options: ["Geld zurück", "einen günstigeren Kurs", "einen Online-Kurs oder einen späteren Kurs"],
                  answer: 2,
                },
              ],
            },
          ],
        },
        {
          title: "Teil 2",
          instructions:
            "You will hear a radio interview with a trainer who prepares hospital teams for working with colleagues from abroad. You can play it once. Choose a, b or c.",
          groups: [
            {
              audio: {
                plays: 1,
                lines: [
                  {
                    speaker: "Moderatorin",
                    text: "Herr Brandt, Sie bieten Workshops für Krankenhausteams an, die internationale Pflegekräfte aufnehmen. Warum brauchen die Teams so etwas?",
                  },
                  {
                    speaker: "Herr Brandt",
                    text: "Viele Kliniken investieren viel Geld in die Anwerbung, aber kaum etwas in die Teams vor Ort. Die neuen Kolleginnen kommen hoch motiviert an, und nach einem halben Jahr sind manche frustriert und kündigen. Meistens liegt es nicht an der Fachlichkeit, sondern daran, dass sich niemand richtig um die Integration gekümmert hat.",
                  },
                  { speaker: "Moderatorin", text: "Was passiert in Ihren Workshops konkret?" },
                  {
                    speaker: "Herr Brandt",
                    text: "Wir sprechen zum Beispiel darüber, dass Pflege in anderen Ländern anders organisiert ist. In Indien oder auf den Philippinen übernehmen Angehörige oft die Körperpflege, die Pflegekräfte sind stärker medizinisch tätig. Wenn eine erfahrene Kollegin hier dann vor allem waschen soll, fühlt sie sich manchmal nicht wertgeschätzt. Wenn das Team das weiß, kann es anders reagieren.",
                  },
                  { speaker: "Moderatorin", text: "Und die Sprache?" },
                  {
                    speaker: "Herr Brandt",
                    text: "Die Sprache ist natürlich wichtig. Aber ich sage den Teams immer: Sprecht langsam, nicht lauter. Und vermeidet Abkürzungen, wenigstens am Anfang. Auf vielen Stationen gibt es Dutzende Abkürzungen, die nirgendwo im Sprachkurs vorkommen.",
                  },
                  { speaker: "Moderatorin", text: "Was ist Ihr wichtigster Rat?" },
                  {
                    speaker: "Herr Brandt",
                    text: "Feste Ansprechpartner. Jede neue Kollegin sollte für die ersten Monate eine Person haben, die sie alles fragen kann – auch Dinge, die nichts mit der Arbeit zu tun haben, wie Wohnungssuche oder Arzttermine.",
                  },
                ],
              },
              questions: [
                {
                  prompt: "Warum kündigen laut Herrn Brandt manche internationale Pflegekräfte?",
                  options: [
                    "Weil sie fachlich überfordert sind.",
                    "Weil ihre Integration vernachlässigt wurde.",
                    "Weil sie zu wenig verdienen.",
                  ],
                  answer: 1,
                },
                {
                  prompt: "Was ist in manchen Herkunftsländern anders?",
                  options: [
                    "Angehörige übernehmen oft die Körperpflege.",
                    "Pflegekräfte arbeiten nur nachts.",
                    "Es gibt keine Ausbildung für Pflege.",
                  ],
                  answer: 0,
                },
                {
                  prompt: "Warum fühlen sich manche Kolleginnen nicht wertgeschätzt?",
                  options: [
                    "Weil sie keine eigenen Patienten haben.",
                    "Weil ihre Erfahrung in Deutschland nicht anerkannt wird.",
                    "Weil sie vor allem Grundpflege machen sollen.",
                  ],
                  answer: 2,
                },
                {
                  prompt: "Welchen Rat gibt Herr Brandt zur Sprache?",
                  options: ["lauter sprechen", "langsam sprechen und Abkürzungen vermeiden", "nur Englisch sprechen"],
                  answer: 1,
                },
                {
                  prompt: "Was ist sein wichtigster Rat?",
                  options: ["feste Ansprechpartner für neue Kolleginnen", "mehr Sprachkurse", "kürzere Arbeitszeiten"],
                  answer: 0,
                },
              ],
            },
          ],
        },
        {
          title: "Teil 3",
          instructions:
            "You will hear a panel discussion on artificial intelligence in medicine. You can play it twice. Who says what: the presenter, Prof. Hartmann or Ms. Yıldız?",
          groups: [
            {
              audio: {
                plays: 2,
                lines: [
                  {
                    speaker: "Moderator",
                    text: "Willkommen zu unserer Diskussion. Künstliche Intelligenz kann heute Röntgenbilder auswerten und Arztbriefe schreiben. Ich frage mich, ob Patienten in Zukunft überhaupt noch einen Menschen sehen. Herr Professor Hartmann, Sie leiten eine radiologische Klinik.",
                  },
                  {
                    speaker: "Prof. Hartmann",
                    text: "Bei uns prüft eine Software jedes Röntgenbild der Lunge, bevor ein Arzt es sieht. Sie markiert verdächtige Stellen. Das macht uns schneller und wir übersehen weniger. Die Entscheidung trifft aber immer ein Mensch, und das muss auch so bleiben.",
                  },
                  {
                    speaker: "Frau Yıldız",
                    text: "Als Pflegefachfrau sehe ich vor allem die Dokumentation. Wir verbringen bis zu einem Drittel der Schicht am Computer. Wenn eine KI aus unseren gesprochenen Notizen einen Bericht macht, hätten wir endlich mehr Zeit für die Patienten.",
                  },
                  {
                    speaker: "Moderator",
                    text: "Klingt verlockend. Aber was ist mit dem Datenschutz? Viele Menschen haben Angst, dass ihre Gesundheitsdaten in falsche Hände geraten.",
                  },
                  {
                    speaker: "Prof. Hartmann",
                    text: "Diese Sorge nehme ich sehr ernst. Unsere Systeme laufen deshalb nur auf Servern im Krankenhaus, keine Daten gehen ins Internet. Das kostet mehr, ist aber notwendig.",
                  },
                  {
                    speaker: "Frau Yıldız",
                    text: "Ich habe eher die Sorge, dass die gewonnene Zeit nicht bei den Patienten ankommt, sondern dass man einfach Personal einspart. Dann hätten wir nichts gewonnen.",
                  },
                  {
                    speaker: "Moderator",
                    text: "Zum Schluss eine persönliche Frage: Würden Sie selbst sich von einer KI behandeln lassen?",
                  },
                  {
                    speaker: "Prof. Hartmann",
                    text: "Von einer KI allein nicht. Von einem Arzt, der eine gute KI nutzt – jederzeit.",
                  },
                ],
              },
              questions: [
                {
                  prompt: "Wer fragt, ob Patienten künftig noch von Menschen behandelt werden?",
                  options: SPEAKERS,
                  answer: 0,
                },
                { prompt: "Wer sagt, dass am Ende immer ein Mensch entscheiden muss?", options: SPEAKERS, answer: 1 },
                { prompt: "Wer hofft auf weniger Zeit am Computer?", options: SPEAKERS, answer: 2 },
                { prompt: "Wer spricht die Ängste wegen des Datenschutzes an?", options: SPEAKERS, answer: 0 },
                { prompt: "Wer befürchtet, dass Stellen gestrichen werden?", options: SPEAKERS, answer: 2 },
                {
                  prompt: "Wer erklärt, dass die Daten das Krankenhaus nicht verlassen?",
                  options: SPEAKERS,
                  answer: 1,
                },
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
                "Sehr geehrte Frau Neumann,\n\nim Mitarbeitergespräch letzte Woche haben Sie mich ermutigt, mich [1] eine Weiterbildung zu informieren. Inzwischen habe ich ein passendes Angebot gefunden: die Fachweiterbildung Intensivpflege an der Akademie des Universitätsklinikums.\n\nDie Weiterbildung dauert zwei Jahre und findet berufsbegleitend statt. [2] Theorieblöcken von jeweils zwei Wochen arbeite ich weiterhin auf unserer Station. Da ich bereits seit drei Jahren auf der Intensivstation tätig bin, erfülle ich alle Voraussetzungen, [3] die Akademie verlangt.\n\nIch möchte Sie fragen, [4] das Klinikum die Kosten in Höhe von 4.800 Euro übernehmen könnte. Mir ist bewusst, dass solche Vereinbarungen meist mit einer Bindungsfrist verbunden sind. Dazu wäre ich selbstverständlich [5].\n\nDie Bewerbungsfrist [6] am 31. Mai. Es wäre daher sehr hilfreich, [7] wir bis Mitte Mai über die Finanzierung sprechen könnten. Gern stelle ich Ihnen weitere Informationen zur Verfügung, [8] Sie diese benötigen.\n\nIch bin überzeugt, [9] die Weiterbildung nicht nur mir, sondern auch unserem Team zugutekommen würde.\n\nVielen Dank im Voraus [10] Ihre Unterstützung.\n\nMit freundlichen Grüßen\nRiya Mathew",
              questions: [
                { prompt: "[1]", options: ["über", "für", "an"], answer: 0 },
                { prompt: "[2]", options: ["Zwischen", "Während", "Seit"], answer: 0 },
                { prompt: "[3]", options: ["die", "denen", "deren"], answer: 0 },
                { prompt: "[4]", options: ["dass", "ob", "wenn"], answer: 1 },
                { prompt: "[5]", options: ["bereit", "fertig", "gewohnt"], answer: 0 },
                { prompt: "[6]", options: ["endet", "beendet", "schließt"], answer: 0 },
                { prompt: "[7]", options: ["ob", "wenn", "als"], answer: 1 },
                { prompt: "[8]", options: ["obwohl", "falls", "damit"], answer: 1 },
                { prompt: "[9]", options: ["ob", "wenn", "dass"], answer: 2 },
                { prompt: "[10]", options: ["für", "über", "auf"], answer: 0 },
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
                "Bargeld ist in Deutschland noch immer beliebt, doch seine Bedeutung nimmt ab. Während vor zehn Jahren noch fast 80 Prozent aller Einkäufe im Laden bar bezahlt wurden, ist es heute nur noch [1] die Hälfte. Vor allem jüngere Menschen zahlen lieber mit Karte oder Smartphone [2] mit Münzen und Scheinen.\n\nBefürworter einer bargeldlosen Gesellschaft verweisen [3] die Vorteile: Bezahlen geht schneller, Geschäfte sparen Kosten für die Bargeldverwaltung, und Schwarzarbeit wird erschwert. Kritiker halten dagegen, dass Bargeld ein Stück Freiheit bedeute. Wer bar bezahlt, hinterlässt [4] Datenspuren.\n\nHinzu kommt ein soziales Argument. Ältere Menschen und Personen ohne eigenes Konto wären [5] einer Abschaffung besonders betroffen. Auch [6] Stromausfällen oder technischen Störungen funktioniert Bargeld weiterhin, digitale Zahlungen dagegen nicht.\n\nDie Bundesbank hat sich deshalb klar [7] ausgesprochen, Bargeld abzuschaffen. Sie betont, dass die Menschen selbst entscheiden sollen, [8] sie bezahlen. Gleichzeitig arbeitet die Europäische Zentralbank an einem digitalen Euro, [9] Bargeld ergänzen, aber nicht ersetzen soll.\n\nOb Münzen und Scheine in zwanzig Jahren noch eine Rolle spielen, ist offen. Sicher ist nur, dass die Diskussion [10] lange nicht beendet ist.",
              questions: [
                { prompt: "[1]", options: ["etwa", "eher", "sogar"], answer: 0 },
                { prompt: "[2]", options: ["als", "wie", "dann"], answer: 0 },
                { prompt: "[3]", options: ["an", "auf", "über"], answer: 1 },
                { prompt: "[4]", options: ["keine", "nicht", "kein"], answer: 0 },
                { prompt: "[5]", options: ["mit", "von", "bei"], answer: 1 },
                { prompt: "[6]", options: ["bei", "mit", "um"], answer: 0 },
                { prompt: "[7]", options: ["darauf", "dagegen", "davon"], answer: 1 },
                { prompt: "[8]", options: ["wie", "was", "wo"], answer: 0 },
                { prompt: "[9]", options: ["das", "der", "den"], answer: 1 },
                { prompt: "[10]", options: ["noch", "schon", "erst"], answer: 0 },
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
          id: "b2-2-w1",
          title: "Aufgabe 1",
          textType: "opinion post in an online forum",
          register: "neutral",
          situation:
            "In einem Online-Forum wird diskutiert: „Sollte es für junge Menschen ein verpflichtendes soziales Jahr geben, zum Beispiel in Krankenhäusern oder Pflegeheimen?“ Schreiben Sie Ihre Meinung in das Forum.",
          points: [
            "Äußern Sie Ihre Meinung zu einem verpflichtenden sozialen Jahr.",
            "Nennen Sie Vorteile für die jungen Menschen und die Gesellschaft.",
            "Nennen Sie mögliche Nachteile oder Probleme.",
            "Beschreiben Sie, ob es so etwas in Ihrem Heimatland gibt.",
          ],
          words: 150,
          minutes: 50,
        },
        {
          id: "b2-2-w2",
          title: "Aufgabe 2",
          textType: "formal email to a team leader",
          register: "formal",
          situation:
            "Sie arbeiten in einem Krankenhaus. Ihre Teamleitung, Herr Becker, plant, dass alle Teammitglieder ab nächstem Monat auch regelmäßig Nachtdienste machen. Sie haben dabei ein Problem. Schreiben Sie Herrn Becker eine E-Mail.",
          points: [
            "Zeigen Sie Verständnis für die Planung.",
            "Erklären Sie Ihre Situation.",
            "Machen Sie einen Vorschlag für eine Lösung.",
            "Bitten Sie um ein Gespräch.",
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
          id: "b2-2-s1",
          title: "Teil 1",
          kind: "monologue",
          textType: "presentation (Vortrag)",
          register: "formal",
          situation:
            "Halten Sie einen Vortrag zum Thema „Lebenslanges Lernen im Beruf“. Sprechen Sie etwa vier Minuten.",
          points: [
            "Beschreiben Sie verschiedene Möglichkeiten, sich im Beruf weiterzubilden.",
            "Erläutern Sie eine dieser Möglichkeiten genauer.",
            "Nennen Sie Vor- und Nachteile und bewerten Sie diese.",
            "Beschreiben Sie, wie es in Ihrem Heimatland aussieht.",
            "Fassen Sie zusammen und sagen Sie Ihre Meinung.",
          ],
          seconds: 240,
          minutes: 15,
        },
        {
          id: "b2-2-s2",
          title: "Teil 2",
          kind: "dialogue",
          textType: "discussion with a partner",
          register: "neutral",
          situation:
            "Diskutieren Sie mit Ihrem Gesprächspartner über die Frage: „Sollten Geschäfte auch am Sonntag öffnen dürfen?“. Er spricht zuerst. Begründen Sie Ihre Meinung und gehen Sie auf seine Argumente ein.",
          points: [
            "Äußern Sie Ihre Meinung und begründen Sie sie.",
            "Reagieren Sie auf die Argumente Ihres Partners.",
            "Schlagen Sie eine Lösung vor.",
          ],
          examiner: [
            "Ich finde, Geschäfte sollten auch sonntags öffnen. Viele Menschen arbeiten unter der Woche lange und haben sonst keine Zeit zum Einkaufen. Wie sehen Sie das?",
            "Aber in Krankenhäusern und Restaurants wird doch auch am Sonntag gearbeitet. Warum sollte das im Handel anders sein?",
            "Wäre es denn eine Lösung, wenn nur Mitarbeiter am Sonntag arbeiten, die das freiwillig wollen?",
            "Was würden Sie also vorschlagen?",
          ],
          seconds: 45,
          minutes: 10,
        },
      ],
    },
  ],
};
