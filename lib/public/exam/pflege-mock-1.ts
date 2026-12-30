import type { MockExam } from "./types";

const RF = ["Richtig", "Falsch"];
const R = 0;
const F = 1;

/**
 * Pflege mock exam 1, B1·B2. Original texts and questions written for WortSchicht
 * in the style of German exams for nursing professionals (B1·B2 Pflege); not taken
 * from any official exam paper and not affiliated with any exam provider.
 */
export const PFLEGE_MOCK_1: MockExam = {
  slug: "pflege-1",
  level: "B2",
  title: "Pflege B1·B2 mock exam 1",
  description:
    "German for nursing professionals, in the format of B1·B2 Pflege exams: emails, a care plan, ward notices, voicemails, handovers, a team meeting, an admission report and a talk with a colleague.",
  sections: [
    {
      id: "lesen",
      title: "Reading",
      titleDe: "Lesen",
      minutes: 40,
      parts: [
        {
          title: "Teil 1",
          instructions:
            "Read the four emails. Which subject line (a–f) fits each email? Two subject lines are not needed.",
          groups: [
            {
              texts: [
                { label: "a", body: "Neue Regeln für die Medikamentenbestellung" },
                { label: "b", body: "Einladung: Fortbildung Wundversorgung" },
                { label: "c", body: "Ihr Antrag auf Urlaub im August" },
                { label: "d", body: "Fundsache: Brille im Aufenthaltsraum" },
                { label: "e", body: "Tausch: Spätdienst am Samstag" },
                { label: "f", body: "Ausfall des Aufzugs in Haus C" },
              ],
              questions: [
                {
                  prompt:
                    "E-Mail 1: „Liebe Kolleginnen und Kollegen, am 14. März bieten wir von 13 bis 16 Uhr einen Kurs zu modernen Verbänden bei chronischen Wunden an. Die Teilnahme gilt als Arbeitszeit. Bitte meldet euch bis Freitag bei mir an. Viele Grüße, Anke (Wundmanagement)“",
                  options: ["a", "b", "c", "d", "e", "f"],
                  answer: 1,
                },
                {
                  prompt:
                    "E-Mail 2: „Hallo Deepa, ich habe am Samstag Spätdienst, aber meine Schwester heiratet. Könntest du mit mir tauschen? Ich würde dafür deinen Frühdienst am Dienstag übernehmen. Sag mir bitte bis morgen Bescheid. Danke! Lukas“",
                  options: ["a", "b", "c", "d", "e", "f"],
                  answer: 4,
                },
                {
                  prompt:
                    "E-Mail 3: „Sehr geehrte Frau Thomas, leider kann ich Ihren Wunsch für die Wochen 32 und 33 nicht genehmigen, da in diesem Zeitraum bereits drei Kolleginnen frei haben. Die Wochen 35 und 36 wären möglich. Bitte melden Sie sich bei mir. Mit freundlichen Grüßen, M. Berger, Stationsleitung“",
                  options: ["a", "b", "c", "d", "e", "f"],
                  answer: 2,
                },
                {
                  prompt:
                    "E-Mail 4: „Ab dem 1. April bestellen die Stationen Arzneimittel nur noch über das neue Programm. Papierformulare nimmt die Apotheke dann nicht mehr an. Eine kurze Anleitung finden Sie im Intranet. Ihre Krankenhausapotheke“",
                  options: ["a", "b", "c", "d", "e", "f"],
                  answer: 0,
                },
              ],
            },
          ],
        },
        {
          title: "Teil 2",
          instructions:
            "Read the care plan for Mr Albrecht. Which measure (a–f) belongs to each problem? One measure is not needed.",
          groups: [
            {
              texts: [
                {
                  title: "Pflegeplanung: Herr Walter Albrecht, 82 Jahre, Zimmer 12",
                  body: "Herr Albrecht wurde nach einem Schlaganfall aufgenommen. Die rechte Körperhälfte ist geschwächt. Er ist zeitweise verwirrt, trägt eine Brille und ein Hörgerät links. Er isst langsam und verschluckt sich manchmal bei Flüssigkeiten.",
                },
                {
                  label: "a",
                  body: "Getränke andicken, beim Essen aufrecht sitzen lassen, nach jedem Schluck kurz warten",
                },
                { label: "b", body: "alle zwei Stunden umlagern, Haut an Steiß und Fersen täglich kontrollieren" },
                {
                  label: "c",
                  body: "Klingel und Brille immer in Reichweite links ablegen, Bett in niedrigste Position stellen",
                },
                { label: "d", body: "Blutzucker vor jeder Mahlzeit messen und dokumentieren" },
                {
                  label: "e",
                  body: "von links ansprechen, langsam und in kurzen Sätzen sprechen, Hörgerät morgens einsetzen",
                },
                {
                  label: "f",
                  body: "Ein- und Ausfuhr dokumentieren, mindestens 1,5 Liter Flüssigkeit am Tag anbieten",
                },
              ],
              questions: [
                {
                  prompt: "Gefahr, sich beim Trinken zu verschlucken",
                  options: ["a", "b", "c", "d", "e", "f"],
                  answer: 0,
                },
                {
                  prompt: "Dekubitusgefahr durch geringe Bewegung im Bett",
                  options: ["a", "b", "c", "d", "e", "f"],
                  answer: 1,
                },
                {
                  prompt: "Sturzgefahr beim Aufstehen in der Nacht",
                  options: ["a", "b", "c", "d", "e", "f"],
                  answer: 2,
                },
                {
                  prompt: "Schwierigkeiten, Gespräche zu verstehen",
                  options: ["a", "b", "c", "d", "e", "f"],
                  answer: 4,
                },
                { prompt: "Gefahr, zu wenig zu trinken", options: ["a", "b", "c", "d", "e", "f"], answer: 5 },
              ],
            },
          ],
        },
        {
          title: "Teil 3",
          instructions: "Read the notices from the ward. Choose the right answer: a, b or c.",
          groups: [
            {
              texts: [
                {
                  title: "Aushang im Stationszimmer",
                  body: "Liebes Team, wegen Bauarbeiten ist der Haupteingang vom 3. bis 21. Juni geschlossen. Patientinnen und Patienten, die zur Röntgenabteilung müssen, bringt ihr bitte über den Eingang an der Notaufnahme. Der Hol- und Bringdienst fährt in dieser Zeit nur bis 18 Uhr. Transporte nach 18 Uhr übernimmt die Station selbst. Bitte plant das bei der Dienstübergabe ein.",
                },
              ],
              questions: [
                {
                  prompt: "Was ändert sich während der Bauarbeiten?",
                  options: [
                    "Die Röntgenabteilung zieht in ein anderes Gebäude.",
                    "Patienten werden über einen anderen Eingang gebracht.",
                    "Die Notaufnahme ist geschlossen.",
                  ],
                  answer: 1,
                },
                {
                  prompt: "Wer bringt Patienten am Abend zum Röntgen?",
                  options: ["der Hol- und Bringdienst", "die Röntgenabteilung", "das Personal der Station"],
                  answer: 2,
                },
              ],
            },
            {
              texts: [
                {
                  title: "Information der Hygienebeauftragten",
                  body: "Auf unserer Station wurde bei einem Patienten ein multiresistenter Keim (MRSA) nachgewiesen. Der Patient liegt ab sofort allein in Zimmer 7. Vor dem Betreten des Zimmers ziehen alle Schutzkittel, Handschuhe und Mund-Nasen-Schutz an. Die Schutzkleidung wird im Zimmer entsorgt. Besucher melden sich bitte vorher im Stationszimmer. Blutdruckmessgerät und Stethoskop bleiben im Zimmer und werden nicht für andere Patienten benutzt.",
                },
              ],
              questions: [
                {
                  prompt: "Wo soll man die Schutzkleidung ablegen?",
                  options: ["im Zimmer des Patienten", "im Stationszimmer", "vor der Tür"],
                  answer: 0,
                },
                {
                  prompt: "Was gilt für die Geräte im Zimmer 7?",
                  options: [
                    "Sie werden nach jeder Benutzung zur Reinigung gebracht.",
                    "Sie werden nur für diesen Patienten verwendet.",
                    "Besucher dürfen sie nicht berühren.",
                  ],
                  answer: 1,
                },
              ],
            },
            {
              texts: [
                {
                  title: "Neu im Dienstplan",
                  body: "Ab Juli könnt ihr eure Dienstwünsche nicht mehr in das Wunschbuch schreiben, sondern nur noch in der Dienstplan-App eintragen. Wünsche für den Folgemonat müssen bis zum 10. eingetragen sein. Pro Monat sind drei Wünsche möglich, bei Fortbildungen oder Arztterminen auch mehr. Wer Fragen zur App hat, kann jeden Mittwoch von 14 bis 15 Uhr zur Sprechstunde von Herrn Yilmaz kommen.",
                },
              ],
              questions: [
                {
                  prompt: "Wie trägt man ab Juli seine Dienstwünsche ein?",
                  options: ["im Wunschbuch", "in einer App", "bei Herrn Yilmaz"],
                  answer: 1,
                },
                {
                  prompt: "Wann darf man mehr als drei Wünsche eintragen?",
                  options: ["wenn man Urlaub hat", "wenn man bis zum 10. einträgt", "wenn man einen Arzttermin hat"],
                  answer: 2,
                },
              ],
            },
          ],
        },
        {
          title: "Teil 4",
          instructions: "Read the information text. Are the statements right (Richtig) or wrong (Falsch)?",
          groups: [
            {
              texts: [
                {
                  title: "Händedesinfektion: Was Pflegekräfte wissen sollten",
                  body: "Die meisten Krankenhausinfektionen werden über die Hände übertragen. Deshalb gehört die Händedesinfektion zu den wichtigsten Aufgaben im Pflegealltag. Sie ist nötig vor jedem Patientenkontakt, vor sauberen Tätigkeiten wie dem Vorbereiten von Infusionen, nach dem Kontakt mit Körperflüssigkeiten, nach jedem Patientenkontakt und nach dem Berühren der direkten Umgebung des Patienten.\n\nDas Desinfektionsmittel muss mindestens 30 Sekunden auf den Händen bleiben. Die Hände sollen in dieser Zeit vollständig feucht sein. Händewaschen mit Seife ersetzt die Desinfektion nicht, denn es entfernt zwar Schmutz, tötet aber nicht genug Keime. Waschen sollte man die Hände vor allem bei sichtbarer Verschmutzung und zu Dienstbeginn.\n\nSchmuck an Händen und Unterarmen, auch Eheringe, ist im Patientenkontakt nicht erlaubt, weil sich darunter Keime sammeln. Künstliche Fingernägel sind aus demselben Grund verboten.",
                },
              ],
              questions: [
                {
                  prompt: "Man soll die Hände auch nach dem Berühren des Patientenbettes desinfizieren.",
                  options: RF,
                  answer: R,
                },
                {
                  prompt: "Gründliches Händewaschen mit Seife ist genauso wirksam wie Desinfektion.",
                  options: RF,
                  answer: F,
                },
                { prompt: "Pflegekräfte dürfen bei der Arbeit ihren Ehering tragen.", options: RF, answer: F },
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
            "You will hear four messages on the ward's answering machine. You can play each message twice. Choose the right answer: a, b or c.",
          groups: [
            {
              audio: {
                plays: 2,
                lines: [
                  {
                    text: "Guten Morgen, hier ist Petra Hansen, die Tochter von Frau Hansen in Zimmer 4. Ich wollte heute Nachmittag um drei mit meiner Mutter zum Friseur im Erdgeschoss. Leider ist mein Zug ausgefallen, ich schaffe es erst gegen fünf. Könnten Sie bitte beim Friseur Bescheid sagen, dass wir heute nicht kommen? Ich rufe morgen selbst an und mache einen neuen Termin. Vielen Dank!",
                  },
                ],
              },
              questions: [
                {
                  prompt: "Worum bittet Frau Hansen die Station?",
                  options: [
                    "einen neuen Friseurtermin zu machen",
                    "den Friseurtermin abzusagen",
                    "ihre Mutter um fünf Uhr zum Friseur zu bringen",
                  ],
                  answer: 1,
                },
              ],
            },
            {
              audio: {
                plays: 2,
                lines: [
                  {
                    text: "Hallo, hier ist das Labor, Schmitz am Apparat. Es geht um die Blutprobe von Herrn Kowalski, die heute um acht Uhr bei uns angekommen ist. Das Röhrchen war leider nicht beschriftet, deshalb können wir die Probe nicht untersuchen. Bitte nehmen Sie noch einmal Blut ab und schicken Sie es mit einem Etikett. Die Werte sind für die Visite morgen wichtig.",
                  },
                ],
              },
              questions: [
                {
                  prompt: "Warum ruft das Labor an?",
                  options: [
                    "Die Blutwerte von Herrn Kowalski sind schlecht.",
                    "Die Probe ist zu spät angekommen.",
                    "Auf der Probe fehlte der Name des Patienten.",
                  ],
                  answer: 2,
                },
              ],
            },
            {
              audio: {
                plays: 2,
                lines: [
                  {
                    text: "Guten Tag, Physiotherapie, Wagner hier. Ich bin heute krank, deshalb fällt die Gangschule für Ihre Patienten am Vormittag aus. Meine Kollegin Frau Lenz kommt aber am Nachmittag gegen vierzehn Uhr und übernimmt die Patienten nach der Hüftoperation. Die anderen Termine holen wir morgen nach. Bitte informieren Sie die Patienten.",
                  },
                ],
              },
              questions: [
                {
                  prompt: "Was passiert heute mit der Physiotherapie?",
                  options: [
                    "Ein Teil der Patienten wird am Nachmittag behandelt.",
                    "Alle Termine finden erst morgen statt.",
                    "Frau Lenz übernimmt alle Patienten am Vormittag.",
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
                    text: "Hallo, hier ist Jonas aus dem Nachtdienst. Ich habe vorhin bei der Übergabe vergessen zu sagen, dass Frau Demir in Zimmer 9 seit heute früh starke Kopfschmerzen hat. Der Blutdruck war um sechs Uhr bei 170 zu 100. Ich habe den Arzt noch nicht informiert. Bitte messt gleich noch einmal und ruft dann den Stationsarzt an. Danke!",
                  },
                ],
              },
              questions: [
                {
                  prompt: "Was soll der Frühdienst zuerst tun?",
                  options: [
                    "Frau Demir ein Schmerzmittel geben",
                    "den Blutdruck von Frau Demir kontrollieren",
                    "den Nachtdienst zurückrufen",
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
            "You will hear five short conversations from the ward. You can play each conversation once. For each one, decide whether the statement is right or wrong, then choose the right answer: a, b or c.",
          groups: [
            {
              audio: {
                plays: 1,
                lines: [
                  { speaker: "Pflegekraft", text: "Guten Morgen, Herr Fischer. Wie haben Sie geschlafen?" },
                  {
                    speaker: "Patient",
                    text: "Ehrlich gesagt schlecht. Mein Zimmernachbar hat die ganze Nacht ferngesehen, und mein Bein hat auch wieder wehgetan.",
                  },
                  {
                    speaker: "Pflegekraft",
                    text: "Das tut mir leid. Wie stark sind die Schmerzen jetzt, auf einer Skala von null bis zehn?",
                  },
                  { speaker: "Patient", text: "Jetzt vielleicht eine Drei. In der Nacht war es eher eine Sieben." },
                  {
                    speaker: "Pflegekraft",
                    text: "Gut, ich sage es der Ärztin bei der Visite. Und wegen des Fernsehers spreche ich mit Ihrem Nachbarn. Es gibt auch Kopfhörer.",
                  },
                ],
              },
              questions: [
                { prompt: "Herr Fischer hat im Moment starke Schmerzen.", options: RF, answer: F },
                {
                  prompt: "Was will die Pflegekraft tun?",
                  options: [
                    "Herrn Fischer in ein anderes Zimmer verlegen",
                    "Herrn Fischer sofort ein Schmerzmittel geben",
                    "mit der Ärztin und dem Zimmernachbarn sprechen",
                  ],
                  answer: 2,
                },
              ],
            },
            {
              audio: {
                plays: 1,
                lines: [
                  {
                    speaker: "Kollegin",
                    text: "Kannst du mir kurz bei Frau Roth helfen? Ich möchte sie an die Bettkante setzen, aber allein schaffe ich das nicht.",
                  },
                  { speaker: "Kollege", text: "Klar. Hat sie heute schon gestanden?" },
                  {
                    speaker: "Kollegin",
                    text: "Nein, noch nicht. Gestern ist ihr beim Aufstehen schwindelig geworden. Deshalb will ich erst einmal nur sitzen und den Blutdruck messen.",
                  },
                  { speaker: "Kollege", text: "Gute Idee. Ich hole noch schnell den Rollstuhl, falls es gut geht." },
                ],
              },
              questions: [
                { prompt: "Frau Roth hatte gestern Probleme mit dem Kreislauf.", options: RF, answer: R },
                {
                  prompt: "Was möchte die Kollegin zuerst machen?",
                  options: [
                    "mit Frau Roth zur Toilette gehen",
                    "Frau Roth aufsetzen und den Blutdruck messen",
                    "Frau Roth in den Rollstuhl setzen",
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
                    speaker: "Angehöriger",
                    text: "Entschuldigung, ich suche meinen Vater, Herrn Becker. Er war gestern noch in Zimmer 15.",
                  },
                  {
                    speaker: "Pflegekraft",
                    text: "Ja, Herr Becker wurde heute Morgen auf die Intensivstation verlegt. Sein Zustand ist stabil, aber die Ärzte möchten ihn besser überwachen.",
                  },
                  { speaker: "Angehöriger", text: "Oh! Warum hat mich niemand angerufen?" },
                  {
                    speaker: "Pflegekraft",
                    text: "Wir haben es zweimal versucht, aber niemand ist rangegangen. Die Intensivstation ist im zweiten Stock. Klingeln Sie dort bitte, Besuch ist bis 19 Uhr möglich.",
                  },
                ],
              },
              questions: [
                { prompt: "Die Station hat den Sohn von Herrn Becker nicht erreicht.", options: RF, answer: R },
                {
                  prompt: "Warum ist Herr Becker auf der Intensivstation?",
                  options: [
                    "Er muss operiert werden.",
                    "Die Ärzte wollen ihn genauer beobachten.",
                    "Auf der Station war kein Bett mehr frei.",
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
                    speaker: "Ärztin",
                    text: "Frau Okafor, bei Herrn Lang setzen wir das Antibiotikum ab morgen ab. Das Fieber ist seit zwei Tagen weg.",
                  },
                  { speaker: "Pflegekraft", text: "Gut. Soll der Zugang dann auch raus?" },
                  {
                    speaker: "Ärztin",
                    text: "Nein, lassen Sie ihn bitte noch bis übermorgen drin. Er bekommt noch Infusionen. Und bitte morgen früh noch einmal Blut abnehmen, kleines Blutbild und CRP.",
                  },
                  { speaker: "Pflegekraft", text: "In Ordnung, ich trage es gleich in die Kurve ein." },
                ],
              },
              questions: [
                { prompt: "Herr Lang hat noch Fieber.", options: RF, answer: F },
                {
                  prompt: "Was passiert mit dem Zugang von Herrn Lang?",
                  options: ["Er wird heute entfernt.", "Er wird morgen früh entfernt.", "Er bleibt noch zwei Tage."],
                  answer: 2,
                },
              ],
            },
            {
              audio: {
                plays: 1,
                lines: [
                  {
                    speaker: "Patientin",
                    text: "Schwester, darf ich heute Abend etwas essen? Ich habe solchen Hunger.",
                  },
                  {
                    speaker: "Pflegekraft",
                    text: "Bis zweiundzwanzig Uhr dürfen Sie noch eine Kleinigkeit essen, danach bitte nichts mehr. Morgen früh ist ja Ihre Magenspiegelung.",
                  },
                  { speaker: "Patientin", text: "Und Wasser? Darf ich in der Nacht trinken?" },
                  {
                    speaker: "Pflegekraft",
                    text: "Klares Wasser bis sechs Uhr morgens, in kleinen Schlucken. Kaffee oder Saft leider nicht.",
                  },
                ],
              },
              questions: [
                { prompt: "Die Patientin darf nach 22 Uhr nichts mehr essen.", options: RF, answer: R },
                {
                  prompt: "Was darf die Patientin bis sechs Uhr trinken?",
                  options: ["Kaffee", "Wasser", "Saft"],
                  answer: 1,
                },
              ],
            },
          ],
        },
        {
          title: "Teil 3",
          instructions:
            "You will hear part of a team meeting on the ward. You can play it twice. Choose the right answer: a, b or c.",
          groups: [
            {
              audio: {
                plays: 2,
                lines: [
                  {
                    speaker: "Stationsleitung",
                    text: "Guten Morgen zusammen. Ich habe heute drei Themen. Erstens: Ab nächstem Montag haben wir zwei neue Kolleginnen aus Kerala, Frau Nair und Frau Joseph. Beide haben schon mehrere Jahre als Krankenschwester gearbeitet und haben B2. Jede bekommt für die ersten vier Wochen eine feste Mentorin. Ich suche noch zwei Freiwillige.",
                  },
                  { speaker: "Kollegin", text: "Ich mache das gern. Bekommen die Mentorinnen dafür Zeit?" },
                  {
                    speaker: "Stationsleitung",
                    text: "Ja, zwei Stunden pro Woche, und in der ersten Woche arbeitet ihr immer im selben Dienst. Zweitens: Die Stürze. Wir hatten im letzten Monat sechs Stürze, fünf davon in der Nacht, fast alle auf dem Weg zur Toilette. Ich möchte, dass wir bei allen Patienten über siebzig abends fragen, ob sie Hilfe beim Toilettengang brauchen, und das Nachtlicht anlassen.",
                  },
                  {
                    speaker: "Kollege",
                    text: "Können wir nicht auch mehr Sensormatten bestellen? Wir haben nur zwei.",
                  },
                  {
                    speaker: "Stationsleitung",
                    text: "Ich habe vier neue beantragt, die kommen Ende des Monats. Drittens, und das ist mir wichtig: die Dokumentation. Bei der letzten Prüfung fehlten oft die Uhrzeiten bei den Bedarfsmedikamenten. Bitte schreibt immer auf, wann und warum ihr ein Medikament gegeben habt und wie es gewirkt hat.",
                  },
                  { speaker: "Kollegin", text: "Gibt es dazu eine Schulung?" },
                  {
                    speaker: "Stationsleitung",
                    text: "Ja, am 20. um vierzehn Uhr im Seminarraum. Für alle, die da Dienst haben, ist sie Pflicht. Die anderen können die Folien im Intranet lesen.",
                  },
                ],
              },
              questions: [
                {
                  prompt: "Was sucht die Stationsleitung für die neuen Kolleginnen?",
                  options: ["eine Wohnung", "Mentorinnen aus dem Team", "einen Deutschkurs"],
                  answer: 1,
                },
                {
                  prompt: "Was gilt für die Mentorinnen in der ersten Woche?",
                  options: [
                    "Sie arbeiten in denselben Diensten wie die neue Kollegin.",
                    "Sie arbeiten nur im Frühdienst.",
                    "Sie bekommen eine Woche frei.",
                  ],
                  answer: 0,
                },
                {
                  prompt: "Wann sind die meisten Stürze passiert?",
                  options: ["beim Essen", "in der Nacht", "bei der Körperpflege"],
                  answer: 1,
                },
                {
                  prompt: "Was sollen die Pflegekräfte bei älteren Patienten am Abend tun?",
                  options: [
                    "die Patienten fragen, ob sie Hilfe auf dem Weg zur Toilette brauchen",
                    "allen eine Sensormatte ins Bett legen",
                    "das Licht im Zimmer ausschalten",
                  ],
                  answer: 0,
                },
                {
                  prompt: "Was fehlte bei der letzten Prüfung oft in der Dokumentation?",
                  options: [
                    "die Namen der Medikamente",
                    "die Unterschrift des Arztes",
                    "die Uhrzeit, wann ein Bedarfsmedikament gegeben wurde",
                  ],
                  answer: 2,
                },
                {
                  prompt: "Wer muss an der Schulung teilnehmen?",
                  options: [
                    "alle Pflegekräfte der Station",
                    "alle, die an dem Tag arbeiten",
                    "nur die neuen Kolleginnen",
                  ],
                  answer: 1,
                },
              ],
            },
          ],
        },
        {
          title: "Teil 4",
          instructions:
            "You will hear two nurses, Jana and Tobias, talking about twelve-hour shifts. You can play it twice. Who says what: Jana, Tobias or both?",
          groups: [
            {
              audio: {
                plays: 2,
                lines: [
                  {
                    speaker: "Jana",
                    text: "Hast du gehört? Die Klinik überlegt, auf unserer Station Zwölf-Stunden-Schichten einzuführen. Ich finde das eigentlich gut. Dann hätte ich mehr freie Tage am Stück und müsste nicht so oft zur Arbeit fahren. Ich brauche ja über eine Stunde.",
                  },
                  {
                    speaker: "Tobias",
                    text: "Na ja, das verstehe ich. Aber zwölf Stunden sind wirklich lang. Nach acht Stunden bin ich oft schon so müde, dass ich mich schlecht konzentrieren kann. Und bei Medikamenten darf man keine Fehler machen.",
                  },
                  {
                    speaker: "Jana",
                    text: "Das stimmt natürlich, die Pausen müssten dann auch wirklich eingehalten werden. Im Moment arbeiten wir ja oft ohne richtige Pause durch.",
                  },
                  {
                    speaker: "Tobias",
                    text: "Genau, das ist ein Problem, egal wie lang die Schicht ist. Für mich kommt noch dazu: Ich habe zwei kleine Kinder. Wenn ich bis zwanzig Uhr arbeite, sehe ich sie an diesem Tag gar nicht.",
                  },
                  {
                    speaker: "Jana",
                    text: "Vielleicht könnte man es freiwillig machen. Wer möchte, arbeitet zwölf Stunden, die anderen bleiben bei acht.",
                  },
                  {
                    speaker: "Tobias",
                    text: "Das wäre ein Kompromiss. Aber ob das mit dem Dienstplan funktioniert, bezweifle ich.",
                  },
                ],
              },
              questions: [
                {
                  prompt: "Mit längeren Schichten müsste ich seltener zur Arbeit fahren.",
                  options: ["Jana", "Tobias", "beide"],
                  answer: 0,
                },
                {
                  prompt: "Die Pausen werden im Moment oft nicht eingehalten.",
                  options: ["Jana", "Tobias", "beide"],
                  answer: 2,
                },
                {
                  prompt: "Lange Dienste passen schlecht zu meiner Familie.",
                  options: ["Jana", "Tobias", "beide"],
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
      title: "Grammar and vocabulary",
      titleDe: "Sprachbausteine",
      minutes: 20,
      parts: [
        {
          title: "Teil 1",
          instructions:
            "Read the handover report. Choose the right word for each gap. Each word fits only once; in each part, two words are not needed.",
          groups: [
            {
              gapText:
                "Übergabebericht Frühdienst, Zimmer 3, Frau Ilse Marquardt, 76 Jahre, 2. Tag nach Knie-OP rechts\n\nFrau Marquardt war die ganze Schicht wach und orientiert, ihr [1] war klar. Sie klagte morgens über [2] im rechten Knie (Stärke 5 von 10) und bekam um 8 Uhr ihr Schmerzmittel nach Plan. Danach ging es ihr besser. Der [3] am Knie ist trocken und sauber, er wird morgen gewechselt. Die Temperatur war normal, kein [4].",
              questions: [
                {
                  prompt: "[1]",
                  options: ["Verband", "Visite", "Bewusstsein", "Fieber", "Rezept", "Schmerzen"],
                  answer: 2,
                },
                {
                  prompt: "[2]",
                  options: ["Verband", "Visite", "Bewusstsein", "Fieber", "Rezept", "Schmerzen"],
                  answer: 5,
                },
                {
                  prompt: "[3]",
                  options: ["Verband", "Visite", "Bewusstsein", "Fieber", "Rezept", "Schmerzen"],
                  answer: 0,
                },
                {
                  prompt: "[4]",
                  options: ["Verband", "Visite", "Bewusstsein", "Fieber", "Rezept", "Schmerzen"],
                  answer: 3,
                },
              ],
            },
            {
              gapText:
                "Zum Frühstück hat sie nur eine halbe Scheibe Brot gegessen, sie hat wenig [1]. Bitte bieten Sie ihr am Nachmittag Joghurt an. Mit der Physiotherapeutin war sie um 10 Uhr zur ersten [2] am Rollator auf dem Flur. Der venöse [3] am linken Arm ist ohne Befund. Die [4] ist unauffällig, sie war zweimal mit Hilfe auf der Toilette.",
              questions: [
                {
                  prompt: "[1]",
                  options: ["Zugang", "Appetit", "Termin", "Ausscheidung", "Mobilisation", "Sauerstoff"],
                  answer: 1,
                },
                {
                  prompt: "[2]",
                  options: ["Zugang", "Appetit", "Termin", "Ausscheidung", "Mobilisation", "Sauerstoff"],
                  answer: 4,
                },
                {
                  prompt: "[3]",
                  options: ["Zugang", "Appetit", "Termin", "Ausscheidung", "Mobilisation", "Sauerstoff"],
                  answer: 0,
                },
                {
                  prompt: "[4]",
                  options: ["Zugang", "Appetit", "Termin", "Ausscheidung", "Mobilisation", "Sauerstoff"],
                  answer: 3,
                },
              ],
            },
          ],
        },
        {
          title: "Teil 2",
          instructions: "Read the email. Choose the right word for each gap [1]–[10].",
          groups: [
            {
              gapText:
                "Liebe Frau Kraus,\n\nvielen Dank für Ihre Nachricht. Gern beantworte ich Ihre Fragen zur Anerkennung, [1] Sie im Mai bei uns anfangen.\n\nBis zur Anerkennung arbeiten Sie bei uns als Pflegehilfskraft. In dieser Zeit dürfen Sie noch keine Medikamente selbstständig [2], aber Sie arbeiten im Team mit und lernen die Abläufe kennen. [3] Sie die Kenntnisprüfung bestanden haben, werden Sie als Pflegefachkraft eingesetzt und bezahlt.\n\nFür die Prüfung bieten wir einen Vorbereitungskurs an. Er findet zweimal pro Woche statt, [4] während der Arbeitszeit. Die Kosten [5] von der Klinik übernommen. Außerdem bekommen Sie eine Mentorin, [6] Sie bei allen Fragen unterstützt.\n\nWegen der Wohnung müssen Sie sich keine Sorgen machen. Für die ersten sechs Monate können Sie ein Zimmer in unserem Wohnheim mieten, [7] nur zehn Minuten von der Klinik entfernt ist. Danach helfen wir Ihnen gern [8] der Suche nach einer eigenen Wohnung.\n\nBitte schicken Sie uns noch eine Kopie Ihres Sprachzertifikats. Falls Sie weitere Fragen haben, können Sie mich [9] anrufen.\n\nWir freuen uns [10] Sie!\n\nMit freundlichen Grüßen\nSabine Hoffmann\nPersonalabteilung",
              questions: [
                { prompt: "[1]", options: ["bevor", "nachdem", "seit"], answer: 0 },
                { prompt: "[2]", options: ["verabreichen", "verschreiben", "verlangen"], answer: 0 },
                { prompt: "[3]", options: ["Als", "Sobald", "Während"], answer: 1 },
                { prompt: "[4]", options: ["und zwar", "sondern", "trotzdem"], answer: 0 },
                { prompt: "[5]", options: ["haben", "werden", "sind"], answer: 1 },
                { prompt: "[6]", options: ["die", "der", "deren"], answer: 0 },
                { prompt: "[7]", options: ["wo", "das", "was"], answer: 1 },
                { prompt: "[8]", options: ["mit", "bei", "für"], answer: 1 },
                { prompt: "[9]", options: ["jederzeit", "niemals", "kaum"], answer: 0 },
                { prompt: "[10]", options: ["über", "auf", "an"], answer: 1 },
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
          id: "pflege-1-w1",
          title: "Aufgabe",
          textType: "nursing admission report (Aufnahmebericht) for the care documentation",
          register: "neutral",
          situation:
            "Sie arbeiten im Spätdienst auf einer internistischen Station. Um 16 Uhr wurde Herr Günter Pohl, 79 Jahre, aus der Notaufnahme aufgenommen. Er hat seit drei Tagen Fieber und Husten, die Ärztin vermutet eine Lungenentzündung. Er lebt allein, seine Tochter kommt zweimal pro Woche. Er läuft mit einem Gehstock, ist etwas schwerhörig und hat Diabetes. Schreiben Sie einen Aufnahmebericht für die Pflegedokumentation.",
          points: [
            "Beschreiben Sie, warum Herr Pohl aufgenommen wurde und wie es ihm bei der Aufnahme geht.",
            "Beschreiben Sie, was Herr Pohl selbst kann und wobei er Hilfe braucht.",
            "Nennen Sie Risiken, auf die das Team achten soll.",
            "Schreiben Sie, welche Maßnahmen Sie schon durchgeführt haben und was als Nächstes zu tun ist.",
          ],
          words: 150,
          minutes: 30,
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
          id: "pflege-1-s1",
          title: "Teil 1",
          kind: "dialogue",
          textType: "describing a care situation in a picture and answering the examiner's questions",
          register: "neutral",
          situation:
            "Auf dem Bild sehen Sie Folgendes: Eine Pflegekraft hilft einer älteren Frau im Krankenhausbett beim Essen. Die Frau hat einen Arm in einer Schiene. Auf dem Nachttisch stehen ein Teller mit Suppe, ein Glas Wasser und eine Brille. Neben dem Bett steht ein Rollator. Beschreiben Sie die Situation und beantworten Sie die Fragen der Prüferin.",
          points: [
            "Beschreiben Sie, was Sie auf dem Bild sehen.",
            "Sagen Sie, was in dieser Situation wichtig ist.",
            "Erzählen Sie von Ihren eigenen Erfahrungen.",
          ],
          examiner: [
            "Beschreiben Sie bitte, was Sie auf dem Bild sehen.",
            "Worauf achten Sie, wenn Sie einer Patientin beim Essen helfen?",
            "Was machen Sie, wenn eine Patientin nicht essen möchte?",
            "Wie war das in Ihrem Heimatland: Haben Angehörige bei der Pflege geholfen?",
          ],
          seconds: 45,
          minutes: 6,
        },
        {
          id: "pflege-1-s2",
          title: "Teil 2",
          kind: "monologue",
          textType: "short presentation (Kurzvortrag)",
          register: "formal",
          situation:
            "Halten Sie einen kurzen Vortrag zum Thema „Sturzprophylaxe im Krankenhaus“. Sprechen Sie etwa zwei Minuten.",
          points: [
            "Erklären Sie, warum ältere Patienten oft stürzen.",
            "Nennen Sie Maßnahmen, mit denen man Stürze verhindern kann.",
            "Sagen Sie, was nach einem Sturz zu tun ist.",
            "Beschreiben Sie, wie man in Ihrem Heimatland mit diesem Thema umgeht.",
          ],
          seconds: 120,
          minutes: 7,
        },
        {
          id: "pflege-1-s3",
          title: "Teil 3",
          kind: "dialogue",
          textType: "discussion with a colleague, agreeing on a solution",
          register: "informal",
          situation:
            "Auf Ihrer Station gibt es oft Konflikte mit Angehörigen, die außerhalb der Besuchszeiten kommen und lange bleiben. Ihr Kollege und Sie sollen dem Team eine Lösung vorschlagen. Ihr Kollege spricht zuerst. Sagen Sie Ihre Meinung, gehen Sie auf seine Argumente ein und einigen Sie sich auf einen Vorschlag.",
          points: [
            "Sagen Sie Ihre Meinung und begründen Sie sie.",
            "Reagieren Sie auf die Vorschläge Ihres Kollegen.",
            "Einigen Sie sich auf eine Lösung.",
          ],
          examiner: [
            "Ich finde, wir sollten die Besuchszeiten streng kontrollieren. Viele Angehörige bleiben bis spät abends, und wir können die Patienten nicht in Ruhe versorgen. Was meinst du?",
            "Aber manche Angehörige können nur abends kommen, weil sie arbeiten. Und für viele Patienten ist der Besuch sehr wichtig.",
            "Was ist mit Patienten in Mehrbettzimmern? Die Nachbarn möchten auch ihre Ruhe haben.",
            "Okay. Was schlagen wir also dem Team vor?",
          ],
          seconds: 45,
          minutes: 7,
        },
      ],
    },
  ],
};
