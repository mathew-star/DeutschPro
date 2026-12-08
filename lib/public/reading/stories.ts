import type { ReadingProfession } from "./types";

/**
 * Reading practice pilot: workplace stories with comprehension questions.
 * Stored as content in code for the pilot (no database change); the reviewed
 * source is the "DeutschPro Reading Practice: Pilot Stories" doc.
 */

const TF = ["Richtig", "Falsch"];
const RICHTIG = 0;
const FALSCH = 1;

export const READING_PROFESSIONS: ReadingProfession[] = [
  {
    slug: "nurse",
    nameEn: "Nurse",
    nameDe: "Pflegefachkraft",
    category: "healthcare",
    intro:
      "Five situations from a hospital ward in Germany: a shift handover, a new patient, a night shift, a call from a relative and a patient fall.",
    stories: [
      {
        slug: "uebergabe-am-morgen",
        level: "A2",
        title: "Übergabe am Morgen",
        titleEn: "Morning handover",
        text: "Schwester Anna beendet ihren Nachtdienst um 6 Uhr. Sie gibt die Informationen an Pfleger Tom weiter. Herr Becker in Zimmer 12 hatte in der Nacht Fieber: 38,5 Grad. Er hat um 2 Uhr eine Tablette gegen Fieber bekommen. Jetzt geht es ihm besser. Frau Schmidt in Zimmer 14 darf heute nichts essen, weil sie um 10 Uhr operiert wird. Ihr Blutdruck ist normal. Tom soll den Arzt anrufen, wenn Herr Becker wieder Fieber bekommt.",
        textEn:
          "Nurse Anna finishes her night shift at 6 a.m. She passes the information on to nurse Tom. Mr Becker in room 12 had a fever in the night: 38.5 degrees. At 2 a.m. he was given a tablet for the fever. Now he is feeling better. Mrs Schmidt in room 14 must not eat anything today because she is having surgery at 10 a.m. Her blood pressure is normal. Tom should call the doctor if Mr Becker gets a fever again.",
        questions: [
          { prompt: "Wann endet Annas Nachtdienst?", options: ["um 2 Uhr", "um 6 Uhr", "um 10 Uhr"], answer: 1 },
          { prompt: "Herr Becker hatte in der Nacht Fieber.", options: TF, answer: RICHTIG, reason: "He had 38.5 degrees." },
          {
            prompt: "Warum darf Frau Schmidt heute nichts essen?",
            options: ["Sie wird um 10 Uhr operiert.", "Ihr Blutdruck ist zu hoch.", "Sie hat Fieber."],
            answer: 0,
            reason: "Her blood pressure is normal; she is having surgery.",
          },
          {
            prompt: "Was soll Tom tun, wenn Herr Becker wieder Fieber bekommt?",
            options: ["eine Tablette geben", "den Arzt anrufen", "Anna anrufen"],
            answer: 1,
          },
          { prompt: "Was bedeutet „die Übergabe“?", options: ["operation", "night shift", "handover"], answer: 2 },
        ],
        keyWords: [
          { de: "der Nachtdienst", en: "night shift" },
          { de: "weitergeben", en: "pass on" },
          { de: "das Fieber", en: "fever" },
          { de: "operiert werden", en: "have surgery" },
          { de: "der Blutdruck", en: "blood pressure" },
        ],
      },
      {
        slug: "ein-neuer-patient",
        level: "A2",
        title: "Ein neuer Patient",
        titleEn: "A new patient",
        text: "Um 14 Uhr kommt ein neuer Patient auf Station 3. Er heißt Karl Weber und ist 78 Jahre alt. Er ist gestern zu Hause gefallen und hat Schmerzen im rechten Bein. Pflegerin Maria misst seinen Blutdruck und seinen Puls. Dann fragt sie: „Haben Sie Allergien?“ Herr Weber sagt: „Ja, ich vertrage kein Penicillin.“ Maria schreibt das sofort in die Patientenakte. Herr Weber hat Durst. Maria bringt ihm ein Glas Wasser.",
        textEn:
          "At 2 p.m. a new patient arrives on ward 3. His name is Karl Weber and he is 78 years old. He fell at home yesterday and has pain in his right leg. Nurse Maria measures his blood pressure and his pulse. Then she asks: “Do you have any allergies?” Mr Weber says: “Yes, I can't tolerate penicillin.” Maria writes this in the patient file straight away. Mr Weber is thirsty. Maria brings him a glass of water.",
        questions: [
          { prompt: "Wie alt ist Herr Weber?", options: ["68", "78", "87"], answer: 1 },
          {
            prompt: "Wo hat Herr Weber Schmerzen?",
            options: ["im rechten Bein", "im Rücken", "im linken Arm"],
            answer: 0,
          },
          { prompt: "Herr Weber ist zu Hause gefallen.", options: TF, answer: RICHTIG, reason: "He fell at home." },
          {
            prompt: "Was schreibt Maria in die Patientenakte?",
            options: ["seine Adresse", "seine Allergie gegen Penicillin", "seine Telefonnummer"],
            answer: 1,
          },
          {
            prompt: "„Ich vertrage kein Penicillin“ bedeutet:",
            options: ["I need penicillin.", "I don't like penicillin.", "My body reacts badly to penicillin."],
            answer: 2,
          },
        ],
        keyWords: [
          { de: "die Station", en: "ward" },
          { de: "Schmerzen haben", en: "to be in pain" },
          { de: "den Puls messen", en: "take the pulse" },
          { de: "die Allergie", en: "allergy" },
          { de: "die Patientenakte", en: "patient file" },
        ],
      },
      {
        slug: "ein-schwieriger-nachtdienst",
        level: "B1",
        title: "Ein schwieriger Nachtdienst",
        titleEn: "A difficult night shift",
        text: "Im Nachtdienst ist Pfleger Ali allein für 20 Patienten zuständig. Um 3 Uhr klingelt Frau Yilmaz in Zimmer 7. Sie ist verwirrt und möchte nach Hause gehen. Ali bleibt ruhig, setzt sich zu ihr und erklärt ihr, dass sie im Krankenhaus ist und dass es mitten in der Nacht ist. Nach zehn Minuten schläft sie wieder ein. Kurz danach bemerkt Ali, dass Herr Klein in Zimmer 9 sehr schnell atmet. Seine Sauerstoffsättigung liegt nur bei 88 Prozent. Ali gibt ihm Sauerstoff, wie es in der ärztlichen Anordnung steht, und informiert sofort die Ärztin im Bereitschaftsdienst. Am Morgen dokumentiert er beide Ereignisse genau in der Pflegedokumentation.",
        textEn:
          "On the night shift, nurse Ali is responsible for 20 patients on his own. At 3 a.m. Mrs Yilmaz in room 7 rings the bell. She is confused and wants to go home. Ali stays calm, sits down with her and explains that she is in hospital and that it is the middle of the night. After ten minutes she falls asleep again. Shortly afterwards Ali notices that Mr Klein in room 9 is breathing very fast. His oxygen saturation is only 88 percent. Ali gives him oxygen, as the doctor's order says, and immediately informs the on-call doctor. In the morning he documents both events carefully in the nursing records.",
        questions: [
          { prompt: "Für wie viele Patienten ist Ali zuständig?", options: ["7", "9", "20"], answer: 2 },
          {
            prompt: "Warum klingelt Frau Yilmaz?",
            options: ["Sie ist verwirrt und möchte nach Hause.", "Sie hat Durst.", "Sie hat Schmerzen."],
            answer: 0,
          },
          {
            prompt: "Wie reagiert Ali bei Frau Yilmaz?",
            options: ["Er ruft die Ärztin.", "Er bleibt ruhig und erklärt ihr die Situation.", "Er gibt ihr eine Schlaftablette."],
            answer: 1,
          },
          {
            prompt: "Ali gibt Herrn Klein Sauerstoff nach ärztlicher Anordnung.",
            options: TF,
            answer: RICHTIG,
            reason: "He gives oxygen as the doctor's order says.",
          },
          {
            prompt: "Was bedeutet „der Bereitschaftsdienst“?",
            options: ["day off", "ward round", "on-call duty"],
            answer: 2,
          },
        ],
        keyWords: [
          { de: "zuständig sein für", en: "be responsible for" },
          { de: "verwirrt", en: "confused" },
          { de: "die Sauerstoffsättigung", en: "oxygen saturation" },
          { de: "die ärztliche Anordnung", en: "doctor's order" },
          { de: "die Pflegedokumentation", en: "nursing records" },
        ],
      },
      {
        slug: "ein-anruf-von-der-tochter",
        level: "B1",
        title: "Ein Anruf von der Tochter",
        titleEn: "A call from the daughter",
        text: "Die Tochter von Frau Hoffmann ruft auf der Station an. Sie möchte wissen, wie es ihrer Mutter nach der Operation geht. Pflegerin Sara darf am Telefon keine genauen medizinischen Informationen geben, weil sie nicht sicher weiß, wer wirklich am Telefon ist. Deshalb sagt sie freundlich: „Ihrer Mutter geht es den Umständen entsprechend gut. Für genauere Informationen sprechen Sie bitte mit der Ärztin. Sie ist morgen zwischen 14 und 16 Uhr auf der Station.“ Die Tochter ist zuerst etwas verärgert, versteht es aber am Ende. Sara notiert den Anruf und informiert die Ärztin.",
        textEn:
          "Mrs Hoffmann's daughter calls the ward. She wants to know how her mother is after the operation. Nurse Sara is not allowed to give detailed medical information on the phone because she does not know for sure who is really calling. So she says kindly: “Your mother is doing as well as can be expected. For more detailed information, please speak to the doctor. She is on the ward tomorrow between 2 and 4 p.m.” At first the daughter is a little annoyed, but in the end she understands. Sara writes down the call and informs the doctor.",
        questions: [
          {
            prompt: "Wer ruft auf der Station an?",
            options: ["die Tochter von Frau Hoffmann", "Frau Hoffmann", "die Ärztin"],
            answer: 0,
          },
          {
            prompt: "Warum gibt Sara keine genauen Informationen?",
            options: ["Sie hat keine Zeit.", "Sie weiß nicht sicher, wer am Telefon ist.", "Sie kennt die Patientin nicht."],
            answer: 1,
          },
          {
            prompt: "Wann kann die Tochter mit der Ärztin sprechen?",
            options: ["nächste Woche", "heute Abend", "morgen zwischen 14 und 16 Uhr"],
            answer: 2,
          },
          {
            prompt: "Die Tochter ist am Ende immer noch sehr verärgert.",
            options: TF,
            answer: FALSCH,
            reason: "She understands in the end.",
          },
          {
            prompt: "„Den Umständen entsprechend gut“ bedeutet:",
            options: ["as well as can be expected", "very bad", "completely healthy"],
            answer: 0,
          },
        ],
        keyWords: [
          { de: "anrufen", en: "to call" },
          { de: "genau", en: "exact, detailed" },
          { de: "verärgert", en: "annoyed" },
          { de: "notieren", en: "write down" },
          { de: "die Schweigepflicht", en: "duty of confidentiality" },
        ],
      },
      {
        slug: "ein-sturz-in-der-nacht",
        level: "B1",
        title: "Ein Sturz in der Nacht",
        titleEn: "A fall at night",
        text: "Herr Schulz ist 85 Jahre alt und möchte nachts allein zur Toilette gehen. Dabei stürzt er neben seinem Bett. Pflegerin Lena findet ihn auf dem Boden. Zuerst fragt sie ihn, ob er Schmerzen hat, und prüft, ob er bei Bewusstsein ist. Er hat eine kleine Wunde am Kopf. Lena ruft eine Kollegin, und zusammen helfen sie ihm vorsichtig ins Bett. Danach informiert Lena den Arzt und füllt ein Sturzprotokoll aus. Damit so etwas nicht wieder passiert, stellt das Team ein Nachtlicht auf und legt die Klingel direkt neben seine Hand.",
        textEn:
          "Mr Schulz is 85 years old and wants to go to the toilet alone at night. On the way he falls next to his bed. Nurse Lena finds him on the floor. First she asks him whether he is in pain and checks whether he is conscious. He has a small wound on his head. Lena calls a colleague, and together they carefully help him back into bed. Then Lena informs the doctor and fills in a fall report. So that this does not happen again, the team puts in a night light and places the call bell right next to his hand.",
        questions: [
          { prompt: "Wann stürzt Herr Schulz?", options: ["mittags", "nachts", "morgens"], answer: 1 },
          {
            prompt: "Was macht Lena zuerst?",
            options: ["Sie füllt das Sturzprotokoll aus.", "Sie ruft den Arzt.", "Sie fragt nach Schmerzen und prüft das Bewusstsein."],
            answer: 2,
          },
          {
            prompt: "Lena und eine Kollegin helfen Herrn Schulz zusammen ins Bett.",
            options: TF,
            answer: RICHTIG,
            reason: "A colleague helps her.",
          },
          {
            prompt: "Was macht das Team, damit es nicht wieder passiert?",
            options: [
              "Es stellt ein Nachtlicht auf und legt die Klingel neben seine Hand.",
              "Es verlegt ihn in ein anderes Zimmer.",
              "Es gibt ihm ein Schlafmittel.",
            ],
            answer: 0,
          },
          { prompt: "Was bedeutet „stürzen“?", options: ["to ring", "to fall", "to sleep"], answer: 1 },
        ],
        keyWords: [
          { de: "stürzen", en: "to fall" },
          { de: "bei Bewusstsein", en: "conscious" },
          { de: "die Wunde", en: "wound" },
          { de: "das Sturzprotokoll", en: "fall report" },
          { de: "die Klingel", en: "call bell" },
        ],
      },
    ],
  },
  {
    slug: "electrician",
    nameEn: "Electrician",
    nameDe: "Elektriker",
    category: "trades",
    intro:
      "Five situations from electrical work in Germany: the first day, a repair at a customer's home, the five safety rules, a wallbox quote and fault finding.",
    stories: [
      {
        slug: "der-erste-arbeitstag",
        level: "A2",
        title: "Der erste Arbeitstag",
        titleEn: "The first day at work",
        text: "Ravi beginnt heute seine Arbeit bei der Firma Elektro Braun. Sein Chef, Herr Braun, zeigt ihm die Werkstatt. „Hier sind die Werkzeuge: Schraubendreher, Zangen und das Messgerät“, sagt er. „Die Arbeitskleidung und die Sicherheitsschuhe bekommst du im Lager.“ Heute arbeitet Ravi mit seinem Kollegen Jonas zusammen. Sie fahren um 8 Uhr zu einer Kundin. Dort müssen sie neue Steckdosen in der Küche einbauen. Die Arbeit dauert ungefähr drei Stunden.",
        textEn:
          "Ravi starts his job at the company Elektro Braun today. His boss, Mr Braun, shows him the workshop. “Here are the tools: screwdrivers, pliers and the measuring device,” he says. “You get your work clothes and safety shoes in the stockroom.” Today Ravi works together with his colleague Jonas. At 8 a.m. they drive to a customer. There they have to install new sockets in the kitchen. The job takes about three hours.",
        questions: [
          { prompt: "Wie heißt Ravis Chef?", options: ["Herr Elektro", "Jonas", "Herr Braun"], answer: 2 },
          {
            prompt: "Wo bekommt Ravi die Sicherheitsschuhe?",
            options: ["im Lager", "bei der Kundin", "in der Werkstatt"],
            answer: 0,
          },
          { prompt: "Ravi arbeitet heute mit Jonas zusammen.", options: TF, answer: RICHTIG, reason: "He works with Jonas." },
          {
            prompt: "Was müssen sie bei der Kundin machen?",
            options: ["Lampen reparieren", "neue Steckdosen in der Küche einbauen", "Kabel kaufen"],
            answer: 1,
          },
          { prompt: "Was bedeutet „die Steckdose“?", options: ["switch", "cable", "socket"], answer: 2 },
        ],
        keyWords: [
          { de: "die Werkstatt", en: "workshop" },
          { de: "der Schraubendreher", en: "screwdriver" },
          { de: "die Zange", en: "pliers" },
          { de: "das Messgerät", en: "measuring device" },
          { de: "einbauen", en: "install" },
        ],
      },
      {
        slug: "das-licht-geht-nicht",
        level: "A2",
        title: "Das Licht geht nicht",
        titleEn: "The light doesn't work",
        text: "Frau Koch ruft bei der Firma an. Im Badezimmer geht das Licht nicht mehr. Der Elektriker Tim kommt am Nachmittag. Zuerst prüft er die Lampe. Die Lampe ist in Ordnung. Dann geht er zum Sicherungskasten im Keller. Eine Sicherung ist herausgesprungen. Tim fragt: „Haben Sie heute einen Föhn benutzt?“ Frau Koch sagt: „Ja, heute Morgen.“ Der Föhn ist kaputt. Tim schaltet die Sicherung wieder ein, und das Licht funktioniert wieder. Er sagt: „Bitte benutzen Sie diesen Föhn nicht mehr.“",
        textEn:
          "Mrs Koch calls the company. The light in the bathroom does not work any more. The electrician Tim comes in the afternoon. First he checks the lamp. The lamp is fine. Then he goes to the fuse box in the basement. A fuse has tripped. Tim asks: “Did you use a hairdryer today?” Mrs Koch says: “Yes, this morning.” The hairdryer is broken. Tim switches the fuse back on, and the light works again. He says: “Please don't use this hairdryer any more.”",
        questions: [
          {
            prompt: "Wo geht das Licht nicht?",
            options: ["im Badezimmer", "im Keller", "in der Küche"],
            answer: 0,
          },
          { prompt: "Die Lampe ist kaputt.", options: TF, answer: FALSCH, reason: "The lamp is fine." },
          {
            prompt: "Wo ist der Sicherungskasten?",
            options: ["im Badezimmer", "im Keller", "in der Küche"],
            answer: 1,
          },
          {
            prompt: "Was ist das Problem?",
            options: ["Das Kabel ist zu alt.", "Die Lampe ist zu hell.", "Der Föhn ist kaputt."],
            answer: 2,
          },
          { prompt: "Was bedeutet „die Sicherung“?", options: ["fuse", "plug", "lamp"], answer: 0 },
        ],
        keyWords: [
          { de: "prüfen", en: "check" },
          { de: "der Sicherungskasten", en: "fuse box" },
          { de: "der Keller", en: "basement" },
          { de: "herausspringen", en: "trip (of a fuse)" },
          { de: "einschalten", en: "switch on" },
        ],
      },
      {
        slug: "sicherheit-zuerst",
        level: "B1",
        title: "Sicherheit zuerst",
        titleEn: "Safety first",
        text: "Bevor Elektriker an einer Anlage arbeiten, müssen sie die fünf Sicherheitsregeln beachten. Erstens: freischalten, also den Strom abschalten. Zweitens: gegen Wiedereinschalten sichern, zum Beispiel mit einem Schloss und einem Warnschild. Drittens: Spannungsfreiheit feststellen, das heißt mit einem Prüfgerät messen, dass wirklich keine Spannung mehr da ist. Viertens: erden und kurzschließen. Fünftens: benachbarte Teile, die unter Spannung stehen, abdecken oder abschranken. Viele Unfälle passieren, weil jemand denkt, dass eine Leitung schon abgeschaltet ist, und nicht misst. Deshalb gilt: erst messen, dann arbeiten.",
        textEn:
          "Before electricians work on an installation, they must follow the five safety rules. First: disconnect, that is, switch off the power. Second: secure against reconnection, for example with a lock and a warning sign. Third: verify that it is dead, that is, measure with a tester that there really is no voltage any more. Fourth: earth and short-circuit. Fifth: cover or fence off nearby parts that are live. Many accidents happen because someone thinks a line is already switched off and does not measure. That is why the rule is: measure first, then work.",
        questions: [
          { prompt: "Wie viele Sicherheitsregeln gibt es?", options: ["drei", "fünf", "sieben"], answer: 1 },
          {
            prompt: "Was bedeutet „freischalten“?",
            options: ["ein Warnschild aufhängen", "ein Kabel verlegen", "den Strom abschalten"],
            answer: 2,
          },
          {
            prompt: "Wozu benutzt man ein Schloss und ein Warnschild?",
            options: ["damit niemand den Strom wieder einschaltet", "damit man besser sieht", "damit die Kundin bezahlt"],
            answer: 0,
          },
          {
            prompt: "Warum passieren viele Unfälle?",
            options: [
              "Die Werkzeuge sind alt.",
              "Jemand misst nicht, ob die Leitung wirklich spannungsfrei ist.",
              "Die Elektriker arbeiten zu langsam.",
            ],
            answer: 1,
          },
          {
            prompt: "Was bedeutet „die Spannung“ hier?",
            options: ["stress at work", "payment", "voltage"],
            answer: 2,
            reason: "In everyday German, Spannung can also mean tension or suspense.",
          },
        ],
        keyWords: [
          { de: "die Anlage", en: "installation" },
          { de: "freischalten", en: "disconnect" },
          { de: "spannungsfrei", en: "dead, no voltage" },
          { de: "erden", en: "earth, ground" },
          { de: "unter Spannung stehen", en: "be live" },
        ],
      },
      {
        slug: "eine-wallbox-fuer-das-elektroauto",
        level: "B1",
        title: "Eine Wallbox für das Elektroauto",
        titleEn: "A wallbox for the electric car",
        text: "Herr Neumann möchte in seinem Haus eine Ladestation für sein neues Elektroauto installieren lassen. Die Elektrikerin Nina schaut sich zuerst den Hausanschluss und den Zählerschrank an. Sie erklärt: „Ihr Zählerschrank ist ziemlich alt. Bevor wir die Wallbox installieren, müssen wir ihn modernisieren. Außerdem müssen wir die Wallbox beim Netzbetreiber anmelden.“ Herr Neumann fragt, wie lange das dauert. Nina antwortet: „Die Arbeit selbst dauert etwa zwei Tage. Die Anmeldung kann aber zwei bis drei Wochen dauern.“ Am Ende verspricht sie, ihm bis Freitag ein schriftliches Angebot zu schicken.",
        textEn:
          "Mr Neumann wants to have a charging station for his new electric car installed at his house. The electrician Nina first looks at the house connection and the meter cabinet. She explains: “Your meter cabinet is quite old. Before we install the wallbox, we have to modernise it. We also have to register the wallbox with the grid operator.” Mr Neumann asks how long that will take. Nina answers: “The work itself takes about two days. But the registration can take two to three weeks.” At the end she promises to send him a written quote by Friday.",
        questions: [
          {
            prompt: "Was möchte Herr Neumann?",
            options: ["eine Ladestation für sein Elektroauto", "neue Lampen im Garten", "eine neue Küche"],
            answer: 0,
          },
          {
            prompt: "Warum muss der Zählerschrank modernisiert werden?",
            options: ["Herr Neumann möchte eine neue Farbe.", "Er ist ziemlich alt.", "Er ist zu klein für das Auto."],
            answer: 1,
          },
          {
            prompt: "Bei wem muss die Wallbox angemeldet werden?",
            options: ["bei den Nachbarn", "bei der Polizei", "beim Netzbetreiber"],
            answer: 2,
          },
          {
            prompt: "Die ganze Sache, mit Anmeldung, dauert nur zwei Tage.",
            options: TF,
            answer: FALSCH,
            reason: "The work takes two days; the registration two to three weeks.",
          },
          { prompt: "Was bedeutet „das Angebot“ hier?", options: ["quote", "invoice", "contract"], answer: 0 },
        ],
        keyWords: [
          { de: "die Ladestation", en: "charging station" },
          { de: "der Zählerschrank", en: "meter cabinet" },
          { de: "der Netzbetreiber", en: "grid operator" },
          { de: "anmelden", en: "register" },
          { de: "das Angebot", en: "quote" },
        ],
      },
      {
        slug: "fehlersuche-in-der-werkhalle",
        level: "B1",
        title: "Fehlersuche in der Werkhalle",
        titleEn: "Fault finding in the factory hall",
        text: "In einer Werkhalle fällt in einem Bereich immer wieder der Strom aus. Der Fehlerstromschutzschalter, kurz FI, löst jedes Mal aus, wenn die große Maschine eingeschaltet wird. Elektriker Marco prüft zuerst die Maschine, findet aber keinen Fehler. Dann misst er den Isolationswiderstand der Leitungen. Bei einem Kabel ist der Wert viel zu niedrig. Das Kabel liegt in der Nähe eines Fensters, und durch Regenwasser ist Feuchtigkeit eingedrungen. Marco tauscht das beschädigte Kabel aus und dokumentiert die Messwerte in einem Prüfprotokoll. Seitdem gibt es keine Ausfälle mehr.",
        textEn:
          "In a factory hall the power keeps going off in one area. The residual-current device, the RCD (FI in German), trips every time the big machine is switched on. Electrician Marco first checks the machine but finds no fault. Then he measures the insulation resistance of the lines. On one cable the value is far too low. The cable runs near a window, and rainwater has let moisture get in. Marco replaces the damaged cable and records the measurements in a test report. Since then there have been no more outages.",
        questions: [
          {
            prompt: "Wann löst der FI aus?",
            options: ["jeden Abend", "wenn die große Maschine eingeschaltet wird", "wenn das Fenster offen ist"],
            answer: 1,
          },
          {
            prompt: "Marco findet den Fehler in der Maschine.",
            options: TF,
            answer: FALSCH,
            reason: "The machine has no fault; a cable does.",
          },
          {
            prompt: "Was ist die Ursache für das Problem?",
            options: ["ein kaputter Schalter", "zu viele Maschinen", "Feuchtigkeit im Kabel"],
            answer: 2,
          },
          {
            prompt: "Was macht Marco am Ende?",
            options: [
              "Er tauscht das Kabel aus und schreibt ein Prüfprotokoll.",
              "Er schließt das Fenster.",
              "Er kauft eine neue Maschine.",
            ],
            answer: 0,
          },
          {
            prompt: "„Der FI löst aus“ bedeutet:",
            options: ["The RCD is switched on.", "The RCD trips.", "The RCD is installed."],
            answer: 1,
          },
        ],
        keyWords: [
          { de: "der Fehlerstromschutzschalter (FI)", en: "RCD, residual-current device" },
          { de: "auslösen", en: "trip" },
          { de: "der Isolationswiderstand", en: "insulation resistance" },
          { de: "die Feuchtigkeit", en: "moisture" },
          { de: "das Prüfprotokoll", en: "test report" },
        ],
      },
    ],
  },
  {
    slug: "chef",
    nameEn: "Chef",
    nameDe: "Koch",
    category: "services",
    intro:
      "Five situations from restaurant and hotel kitchens in Germany: preparation, ordering from a supplier, hygiene rules, a busy Saturday and a guest with an allergy.",
    stories: [
      {
        slug: "vorbereitung-in-der-kueche",
        level: "A2",
        title: "Vorbereitung in der Küche",
        titleEn: "Preparing in the kitchen",
        text: "Es ist 10 Uhr. Das Restaurant öffnet um 12 Uhr. Koch Arjun bereitet alles vor. Er schneidet Zwiebeln und Karotten und wäscht den Salat. Die Souschefin Petra sagt: „Arjun, wir brauchen heute zwanzig Portionen Kartoffelsuppe. Bitte schäl zuerst die Kartoffeln.“ Arjun holt einen Sack Kartoffeln aus dem Lager. Um 11:30 Uhr ist die Suppe fertig. Petra probiert sie und sagt: „Sehr gut, nur ein bisschen mehr Salz.“",
        textEn:
          "It is 10 a.m. The restaurant opens at 12. Chef Arjun is preparing everything. He cuts onions and carrots and washes the lettuce. The sous-chef Petra says: “Arjun, we need twenty portions of potato soup today. Please peel the potatoes first.” Arjun fetches a sack of potatoes from the storeroom. At 11:30 the soup is ready. Petra tastes it and says: “Very good, just a little more salt.”",
        questions: [
          { prompt: "Wann öffnet das Restaurant?", options: ["um 10 Uhr", "um 11:30 Uhr", "um 12 Uhr"], answer: 2 },
          { prompt: "Wie viele Portionen Suppe brauchen sie?", options: ["12", "20", "30"], answer: 1 },
          {
            prompt: "Woher holt Arjun die Kartoffeln?",
            options: ["vom Markt", "aus dem Kühlschrank", "aus dem Lager"],
            answer: 2,
          },
          {
            prompt: "Petra findet die Suppe sehr gut, aber sie möchte mehr Salz.",
            options: TF,
            answer: RICHTIG,
            reason: "Very good, just a little more salt.",
          },
          { prompt: "Was bedeutet „schälen“?", options: ["to peel", "to cut", "to cook"], answer: 0 },
        ],
        keyWords: [
          { de: "vorbereiten", en: "prepare" },
          { de: "schneiden", en: "cut" },
          { de: "schälen", en: "peel" },
          { de: "das Lager", en: "storeroom" },
          { de: "probieren", en: "taste" },
        ],
      },
      {
        slug: "eine-bestellung-beim-lieferanten",
        level: "A2",
        title: "Eine Bestellung beim Lieferanten",
        titleEn: "An order from the supplier",
        text: "Am Montag bestellt Köchin Mira Lebensmittel beim Lieferanten. Sie telefoniert mit Herrn Fischer. „Ich brauche für Mittwoch zehn Kilo Hähnchenbrust, fünf Kilo Tomaten und drei Liter Sahne“, sagt sie. Herr Fischer antwortet: „Tomaten und Sahne habe ich, aber die Hähnchenbrust kann ich erst am Donnerstag liefern.“ Mira braucht das Fleisch aber für ein Fest am Mittwochabend. Darum bestellt sie das Hähnchen bei einem anderen Lieferanten. Die Tomaten und die Sahne bestellt sie bei Herrn Fischer.",
        textEn:
          "On Monday the chef Mira orders food from the supplier. She is on the phone with Mr Fischer. “For Wednesday I need ten kilos of chicken breast, five kilos of tomatoes and three litres of cream,” she says. Mr Fischer answers: “I have tomatoes and cream, but I can't deliver the chicken breast until Thursday.” But Mira needs the meat for a party on Wednesday evening. So she orders the chicken from another supplier. She orders the tomatoes and the cream from Mr Fischer.",
        questions: [
          {
            prompt: "Was bestellt Mira?",
            options: ["Brot und Käse", "Hähnchenbrust, Tomaten und Sahne", "Fisch und Kartoffeln"],
            answer: 1,
          },
          {
            prompt: "Wann kann Herr Fischer die Hähnchenbrust liefern?",
            options: ["am Montag", "am Mittwoch", "am Donnerstag"],
            answer: 2,
          },
          {
            prompt: "Warum braucht Mira das Fleisch am Mittwoch?",
            options: ["für ein Fest am Mittwochabend", "für das Mittagessen des Personals", "für die Speisekarte am Wochenende"],
            answer: 0,
          },
          {
            prompt: "Mira bestellt alles bei Herrn Fischer.",
            options: TF,
            answer: FALSCH,
            reason: "The chicken comes from another supplier.",
          },
          { prompt: "Was bedeutet „der Lieferant“?", options: ["waiter", "supplier", "customer"], answer: 1 },
        ],
        keyWords: [
          { de: "bestellen", en: "order" },
          { de: "die Lebensmittel", en: "food, groceries" },
          { de: "die Hähnchenbrust", en: "chicken breast" },
          { de: "die Sahne", en: "cream" },
          { de: "liefern", en: "deliver" },
        ],
      },
      {
        slug: "hygiene-in-der-kueche",
        level: "B1",
        title: "Hygiene in der Küche",
        titleEn: "Hygiene in the kitchen",
        text: "In der Küche des Hotels Sonne gibt es strenge Hygieneregeln. Jeden Morgen kontrolliert der Küchenchef die Temperaturen der Kühlschränke und schreibt sie in eine Liste. Frisches Fleisch muss bei höchstens 4 Grad gelagert werden. Für rohes Fleisch und für Gemüse benutzt man verschiedene Schneidebretter, damit keine Bakterien übertragen werden. Wer Fieber oder Durchfall hat, darf nicht in der Küche arbeiten und muss das sofort melden. Letzte Woche kam eine Kontrolle von der Lebensmittelüberwachung. Die Kontrolleurin war zufrieden, nur ein paar Lebensmittel im Lager hatten kein Datum. Seitdem werden alle Behälter mit einem Etikett beschriftet.",
        textEn:
          "In the kitchen of the Hotel Sonne there are strict hygiene rules. Every morning the head chef checks the temperatures of the fridges and writes them on a list. Fresh meat must be stored at 4 degrees or below. Different chopping boards are used for raw meat and for vegetables, so that no bacteria are passed on. Anyone with a fever or diarrhoea must not work in the kitchen and has to report it immediately. Last week there was an inspection by the food safety authority. The inspector was satisfied; only a few items in the storeroom had no date. Since then all containers have been labelled.",
        questions: [
          {
            prompt: "Was kontrolliert der Küchenchef jeden Morgen?",
            options: ["die Arbeitszeiten", "die Preise", "die Temperaturen der Kühlschränke"],
            answer: 2,
          },
          {
            prompt: "Warum benutzt man verschiedene Schneidebretter?",
            options: ["damit keine Bakterien übertragen werden", "weil sie schöner aussehen", "weil es schneller geht"],
            answer: 0,
          },
          {
            prompt: "Ein Koch mit Fieber darf arbeiten, wenn er Handschuhe trägt.",
            options: TF,
            answer: FALSCH,
            reason: "With a fever or diarrhoea you may not work in the kitchen.",
          },
          {
            prompt: "Welches Problem hat die Kontrolle gefunden?",
            options: ["Ein Kühlschrank war zu warm.", "Einige Lebensmittel hatten kein Datum.", "Die Küche war schmutzig."],
            answer: 1,
          },
          { prompt: "Was bedeutet „lagern“?", options: ["to cook", "to wash", "to store"], answer: 2 },
        ],
        keyWords: [
          { de: "die Hygieneregel", en: "hygiene rule" },
          { de: "lagern", en: "store" },
          { de: "das Schneidebrett", en: "chopping board" },
          { de: "die Lebensmittelüberwachung", en: "food safety inspection" },
          { de: "beschriften", en: "label" },
        ],
      },
      {
        slug: "samstagabend-im-restaurant",
        level: "B1",
        title: "Samstagabend im Restaurant",
        titleEn: "Saturday evening in the restaurant",
        text: "Am Samstagabend ist das Restaurant voll. Um 20 Uhr kommen 40 Bestellungen fast gleichzeitig. Der Küchenchef ruft die Bestellungen laut aus, und jeder Koch arbeitet an seinem Posten. Da merkt Koch Daniel, dass das Lammfleisch fast ausverkauft ist. Er informiert sofort den Service, damit die Kellner es nicht mehr anbieten. Kurz danach reklamiert ein Gast, dass sein Steak zu durch ist, obwohl er es medium bestellt hat. Der Küchenchef bleibt ruhig und lässt sofort ein neues Steak braten. Nach dem Service besprechen alle im Team, was gut gelaufen ist und was sie beim nächsten Mal besser machen können.",
        textEn:
          "On Saturday evening the restaurant is full. At 8 p.m. 40 orders come in almost at the same time. The head chef calls out the orders, and each cook works at their station. Then the cook Daniel notices that the lamb is almost sold out. He tells the front-of-house team at once, so that the waiters stop offering it. Shortly afterwards a guest complains that his steak is overcooked, although he ordered it medium. The head chef stays calm and has a new steak cooked straight away. After service the whole team talks about what went well and what they can do better next time.",
        questions: [
          { prompt: "Wie viele Bestellungen kommen um 20 Uhr?", options: ["14", "20", "40"], answer: 2 },
          {
            prompt: "Warum informiert Daniel den Service?",
            options: ["Das Lammfleisch ist fast ausverkauft.", "Ein Gast ist krank.", "Die Küche schließt früher."],
            answer: 0,
          },
          { prompt: "Wie wollte der Gast sein Steak?", options: ["gut durch", "medium", "roh"], answer: 1 },
          {
            prompt: "Der Küchenchef bleibt ruhig.",
            options: TF,
            answer: RICHTIG,
            reason: "He stays calm.",
          },
          { prompt: "Was bedeutet „reklamieren“?", options: ["to recommend", "to order", "to complain"], answer: 2 },
        ],
        keyWords: [
          { de: "die Bestellung", en: "order" },
          { de: "der Posten", en: "kitchen station" },
          { de: "ausverkauft", en: "sold out" },
          { de: "reklamieren", en: "complain" },
          { de: "durch", en: "well done" },
        ],
      },
      {
        slug: "ein-gast-mit-nussallergie",
        level: "B1",
        title: "Ein Gast mit Nussallergie",
        titleEn: "A guest with a nut allergy",
        text: "Eine Kellnerin kommt in die Küche: „Der Gast an Tisch 5 hat eine Nussallergie. Ist im Dessert etwas mit Nüssen?“ Köchin Fatima prüft das Rezept. Im Schokoladenkuchen sind gemahlene Haselnüsse. Deshalb schlägt sie ein anderes Dessert vor: Obstsalat mit Vanilleeis. Vorher wäscht sie ihre Hände und benutzt saubere Schüsseln und ein sauberes Messer, damit keine Nussreste in das Essen kommen. In Deutschland müssen Restaurants über 14 wichtige Allergene informieren, zum Beispiel Nüsse, Milch, Eier und Gluten. Deshalb gibt es im Restaurant eine Allergenliste, die jeder Gast sehen kann.",
        textEn:
          "A waitress comes into the kitchen: “The guest at table 5 has a nut allergy. Is there anything with nuts in the dessert?” The chef Fatima checks the recipe. The chocolate cake contains ground hazelnuts. So she suggests a different dessert: fruit salad with vanilla ice cream. First she washes her hands and uses clean bowls and a clean knife, so that no traces of nuts get into the food. In Germany, restaurants must give information on 14 main allergens, for example nuts, milk, eggs and gluten. That is why the restaurant has an allergen list that every guest can see.",
        questions: [
          {
            prompt: "Welche Allergie hat der Gast?",
            options: ["eine Nussallergie", "eine Glutenallergie", "eine Milchallergie"],
            answer: 0,
          },
          {
            prompt: "Warum kann der Gast den Schokoladenkuchen nicht essen?",
            options: ["Er ist zu süß.", "Er enthält Haselnüsse.", "Er ist nicht frisch."],
            answer: 1,
          },
          {
            prompt: "Was schlägt Fatima vor?",
            options: ["Käsekuchen", "Schokoladeneis", "Obstsalat mit Vanilleeis"],
            answer: 2,
          },
          {
            prompt: "Über wie viele wichtige Allergene müssen Restaurants in Deutschland informieren?",
            options: ["4", "10", "14"],
            answer: 2,
          },
          { prompt: "Was bedeutet „gemahlen“?", options: ["ground", "fresh", "roasted"], answer: 0 },
        ],
        keyWords: [
          { de: "die Allergie", en: "allergy" },
          { de: "das Rezept", en: "recipe" },
          { de: "vorschlagen", en: "suggest" },
          { de: "die Schüssel", en: "bowl" },
          { de: "das Allergen", en: "allergen" },
        ],
      },
    ],
  },
];
