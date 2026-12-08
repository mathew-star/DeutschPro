import type { ReadingProfession } from "./types";

/**
 * Listening practice: stories made to be heard, separate from the reading
 * stories so learners never meet the same text twice. Most are things you
 * hear at work rather than read: phone calls, voicemails, briefings and
 * spoken instructions. Same professions and slugs as reading practice.
 */

const TF = ["Richtig", "Falsch"];
const RICHTIG = 0;
const FALSCH = 1;

export const LISTENING_PROFESSIONS: ReadingProfession[] = [
  {
    slug: "nurse",
    nameEn: "Nurse",
    nameDe: "Pflegefachkraft",
    category: "healthcare",
    intro:
      "Five things you hear on a ward in Germany: a voicemail about your shift, a talk with a patient, the doctor's round, a team meeting and a patient going home.",
    stories: [
      {
        slug: "eine-nachricht-von-der-stationsleitung",
        level: "A2",
        title: "Eine Nachricht von der Stationsleitung",
        titleEn: "A message from the ward manager",
        text: "Hallo Maria, hier ist Sabine Krüger von Station 4. Ich habe eine Frage zum Dienstplan. Kannst du am Samstag den Frühdienst machen, also von 6 bis 14 Uhr? Julia ist krank und kann nicht kommen. Dafür hast du am Sonntag frei. Bitte ruf mich bis 16 Uhr zurück. Meine Nummer ist 0751 23 45 67. Danke und bis bald!",
        textEn:
          "Hello Maria, this is Sabine Krüger from ward 4. I have a question about the shift plan. Can you do the early shift on Saturday, that is from 6 a.m. to 2 p.m.? Julia is ill and can't come. In return you have Sunday off. Please call me back by 4 p.m. My number is 0751 23 45 67. Thanks and see you soon!",
        questions: [
          {
            prompt: "Warum ruft Frau Krüger an?",
            options: ["Sie hat eine Frage zum Dienstplan.", "Maria ist krank.", "Ein Patient hat Fieber."],
            answer: 0,
          },
          {
            prompt: "Wann ist der Frühdienst am Samstag?",
            options: ["von 14 bis 22 Uhr", "von 6 bis 14 Uhr", "von 22 bis 6 Uhr"],
            answer: 1,
          },
          { prompt: "Maria hat am Sonntag frei.", options: TF, answer: RICHTIG, reason: "She has Sunday off in return." },
          {
            prompt: "Bis wann soll Maria zurückrufen?",
            options: ["bis 14 Uhr", "bis morgen", "bis 16 Uhr"],
            answer: 2,
          },
          { prompt: "Was bedeutet „der Frühdienst“?", options: ["night shift", "early shift", "day off"], answer: 1 },
        ],
        keyWords: [
          { de: "die Stationsleitung", en: "ward manager" },
          { de: "der Dienstplan", en: "shift plan, rota" },
          { de: "der Frühdienst", en: "early shift" },
          { de: "frei haben", en: "to have the day off" },
          { de: "zurückrufen", en: "to call back" },
        ],
      },
      {
        slug: "haben-sie-schmerzen",
        level: "A2",
        title: "Haben Sie Schmerzen?",
        titleEn: "Are you in pain?",
        text: "Pfleger Jonas kommt ins Zimmer 8 und sagt: „Guten Morgen, Herr Hoffmann. Wie geht es Ihnen heute?“ Herr Hoffmann antwortet: „Nicht so gut. Mein Bauch tut weh.“ Jonas fragt: „Wie stark sind die Schmerzen, von 0 bis 10?“ Herr Hoffmann sagt: „Ungefähr 6.“ Jonas gibt ihm eine Schmerztablette, so wie es der Arzt angeordnet hat. Herr Hoffmann möchte einen Kaffee. Jonas sagt: „Den bekommen Sie zum Frühstück, in einer halben Stunde.“ Dann legt er ihm die Klingel neben die Hand.",
        textEn:
          "Nurse Jonas comes into room 8 and says: \"Good morning, Mr Hoffmann. How are you today?\" Mr Hoffmann answers: \"Not so good. My stomach hurts.\" Jonas asks: \"How bad is the pain, from 0 to 10?\" Mr Hoffmann says: \"About 6.\" Jonas gives him a painkiller, as the doctor ordered. Mr Hoffmann would like a coffee. Jonas says: \"You'll get it with breakfast, in half an hour.\" Then he puts the call bell next to his hand.",
        questions: [
          {
            prompt: "Wo hat Herr Hoffmann Schmerzen?",
            options: ["im Kopf", "im Bein", "im Bauch"],
            answer: 2,
          },
          {
            prompt: "Wie stark sind die Schmerzen?",
            options: ["ungefähr 6", "ungefähr 3", "ungefähr 10"],
            answer: 0,
          },
          {
            prompt: "Jonas gibt die Tablette ohne Anordnung vom Arzt.",
            options: TF,
            answer: FALSCH,
            reason: "He gives it as the doctor ordered.",
          },
          {
            prompt: "Wann bekommt Herr Hoffmann seinen Kaffee?",
            options: ["sofort", "zum Frühstück", "am Nachmittag"],
            answer: 1,
          },
          { prompt: "Was bedeutet „die Klingel“?", options: ["the pillow", "the call bell", "the blanket"], answer: 1 },
        ],
        keyWords: [
          { de: "Wie geht es Ihnen?", en: "How are you?" },
          { de: "wehtun", en: "to hurt" },
          { de: "die Schmerztablette", en: "painkiller" },
          { de: "anordnen", en: "to order, prescribe" },
          { de: "die Klingel", en: "call bell" },
        ],
      },
      {
        slug: "die-visite",
        level: "B1",
        title: "Die Visite",
        titleEn: "The doctor's round",
        text: "Um 9 Uhr beginnt die Visite. Die Ärztin, Frau Neumann, und Pflegerin Lena gehen zu Frau Klein in Zimmer 5. Frau Klein hat vor zwei Tagen eine neue Hüfte bekommen. Die Ärztin sagt: „Die Wunde sieht gut aus. Ab morgen sollen Sie mit der Physiotherapeutin die ersten Schritte gehen.“ Frau Klein hat nachts noch Schmerzen. Deshalb bekommt sie abends eine stärkere Schmerztablette. Morgen früh wird Blut abgenommen, deshalb darf Frau Klein vorher nicht frühstücken. Lena notiert alles in der Pflegedokumentation.",
        textEn:
          "The doctor's round starts at 9 a.m. The doctor, Dr Neumann, and nurse Lena go to Mrs Klein in room 5. Mrs Klein had a hip replacement two days ago. The doctor says: \"The wound looks good. From tomorrow you should take your first steps with the physiotherapist.\" Mrs Klein still has pain at night. So she gets a stronger painkiller in the evening. Tomorrow morning blood will be taken, so Mrs Klein must not have breakfast before that. Lena writes everything down in the nursing records.",
        questions: [
          {
            prompt: "Warum ist Frau Klein im Krankenhaus?",
            options: ["Sie hat Fieber.", "Sie hat eine neue Hüfte bekommen.", "Sie ist gestürzt."],
            answer: 1,
          },
          { prompt: "Die Wunde sieht nicht gut aus.", options: TF, answer: FALSCH, reason: "The doctor says it looks good." },
          {
            prompt: "Was macht Frau Klein ab morgen?",
            options: ["Sie geht nach Hause.", "Sie bekommt eine Operation.", "Sie geht mit der Physiotherapeutin."],
            answer: 2,
          },
          {
            prompt: "Warum darf Frau Klein morgen früh nicht frühstücken?",
            options: ["Ihr wird Blut abgenommen.", "Sie wird operiert.", "Sie hat Bauchschmerzen."],
            answer: 0,
          },
          {
            prompt: "Was bedeutet „die Visite“?",
            options: ["the visiting hours", "the doctor's round", "the operation"],
            answer: 1,
          },
        ],
        keyWords: [
          { de: "die Visite", en: "doctor's round" },
          { de: "die Hüfte", en: "hip" },
          { de: "die Wunde", en: "wound" },
          { de: "Blut abnehmen", en: "to take blood" },
          { de: "die Pflegedokumentation", en: "nursing records" },
        ],
      },
      {
        slug: "die-teambesprechung",
        level: "B1",
        title: "Die Teambesprechung",
        titleEn: "The team meeting",
        text: "Jeden Mittwoch um 13:30 Uhr gibt es eine kurze Teambesprechung auf Station 2. Die Stationsleitung, Herr Becker, hat heute drei Themen. Erstens: Ab nächster Woche hängt an jeder Zimmertür ein neues Desinfektionsmittel. Alle sollen vor und nach jedem Patientenkontakt die Hände desinfizieren. Zweitens: Am Montag beginnt eine neue Kollegin aus Indien. Sie heißt Priya, und Tom wird sie in den ersten zwei Wochen einarbeiten. Drittens: Wer im Sommer Urlaub machen möchte, soll sich bis Ende des Monats in die Liste eintragen.",
        textEn:
          "Every Wednesday at 1:30 p.m. there is a short team meeting on ward 2. The ward manager, Mr Becker, has three topics today. First: from next week there will be a new disinfectant on every room door. Everyone should disinfect their hands before and after every patient contact. Second: on Monday a new colleague from India starts. Her name is Priya, and Tom will train her for the first two weeks. Third: anyone who wants to take holiday in summer should put their name on the list by the end of the month.",
        questions: [
          {
            prompt: "Wann ist die Teambesprechung?",
            options: ["jeden Montag um 13:30 Uhr", "jeden Mittwoch um 13:30 Uhr", "jeden Freitag um 6 Uhr"],
            answer: 1,
          },
          {
            prompt: "Wann sollen alle die Hände desinfizieren?",
            options: ["nur am Morgen", "nach der Pause", "vor und nach jedem Patientenkontakt"],
            answer: 2,
          },
          {
            prompt: "Die neue Kollegin beginnt am Montag.",
            options: TF,
            answer: RICHTIG,
            reason: "Priya starts on Monday.",
          },
          {
            prompt: "Wer arbeitet Priya ein?",
            options: ["Tom", "Herr Becker", "die Ärztin"],
            answer: 0,
          },
          {
            prompt: "Was bedeutet „einarbeiten“?",
            options: ["to train a new colleague", "to work overtime", "to clean the ward"],
            answer: 0,
          },
        ],
        keyWords: [
          { de: "die Teambesprechung", en: "team meeting" },
          { de: "das Desinfektionsmittel", en: "disinfectant" },
          { de: "die Hände desinfizieren", en: "to disinfect your hands" },
          { de: "einarbeiten", en: "to train a new colleague" },
          { de: "sich eintragen", en: "to put your name down" },
        ],
      },
      {
        slug: "herr-yilmaz-geht-nach-hause",
        level: "B1",
        title: "Herr Yilmaz geht nach Hause",
        titleEn: "Mr Yilmaz goes home",
        text: "Heute wird Herr Yilmaz entlassen. Pflegerin Sara erklärt ihm, was er zu Hause beachten muss. „Bitte nehmen Sie diese Tabletten morgens und abends, immer nach dem Essen.“ Der Verband muss alle zwei Tage gewechselt werden. Das macht der Pflegedienst, der zu ihm nach Hause kommt. In einer Woche hat Herr Yilmaz einen Termin bei seinem Hausarzt. Bis dahin darf er nichts Schweres tragen. Herr Yilmaz fragt, ob er Auto fahren darf. Sara sagt: „Das besprechen Sie bitte mit Ihrem Hausarzt.“",
        textEn:
          "Today Mr Yilmaz is being discharged. Nurse Sara explains to him what he needs to pay attention to at home. \"Please take these tablets morning and evening, always after meals.\" The dressing has to be changed every two days. The home care service, which comes to his house, does that. In one week Mr Yilmaz has an appointment with his family doctor. Until then he must not carry anything heavy. Mr Yilmaz asks whether he is allowed to drive. Sara says: \"Please discuss that with your family doctor.\"",
        questions: [
          {
            prompt: "Wann soll Herr Yilmaz die Tabletten nehmen?",
            options: ["nur abends", "morgens und abends nach dem Essen", "vor dem Frühstück"],
            answer: 1,
          },
          {
            prompt: "Wer wechselt den Verband zu Hause?",
            options: ["seine Frau", "Sara", "der Pflegedienst"],
            answer: 2,
          },
          {
            prompt: "Herr Yilmaz darf bis zum Termin nichts Schweres tragen.",
            options: TF,
            answer: RICHTIG,
            reason: "Until the appointment he must not carry anything heavy.",
          },
          {
            prompt: "Sara sagt, Herr Yilmaz darf sofort Auto fahren.",
            options: TF,
            answer: FALSCH,
            reason: "She tells him to ask his family doctor.",
          },
          {
            prompt: "Was bedeutet „entlassen werden“?",
            options: ["to be discharged", "to be admitted", "to be operated on"],
            answer: 0,
          },
        ],
        keyWords: [
          { de: "entlassen werden", en: "to be discharged" },
          { de: "der Verband", en: "dressing, bandage" },
          { de: "der Pflegedienst", en: "home care service" },
          { de: "der Hausarzt", en: "family doctor, GP" },
          { de: "etwas Schweres tragen", en: "to carry something heavy" },
        ],
      },
    ],
  },
  {
    slug: "electrician",
    nameEn: "Electrician",
    nameDe: "Elektriker/in",
    category: "trades",
    intro:
      "Five things you hear at work as an electrician: a customer on the phone, an order at the wholesaler, the safety rules, the plan on a building site and a talk with a customer.",
    stories: [
      {
        slug: "ein-anruf-von-frau-lange",
        level: "A2",
        title: "Ein Anruf von Frau Lange",
        titleEn: "A call from Mrs Lange",
        text: "Guten Tag, hier ist Petra Lange. Ich habe ein Problem im Badezimmer. Immer wenn ich den Föhn einschalte, fliegt die Sicherung raus. Dann ist im ganzen Bad das Licht aus. Können Sie bitte vorbeikommen? Am besten am Donnerstag um 9 Uhr, dann bin ich zu Hause. Meine Adresse ist Gartenstraße 12 in Ravensburg. Sie erreichen mich unter 0170 55 66 77. Vielen Dank!",
        textEn:
          "Hello, this is Petra Lange. I have a problem in the bathroom. Every time I switch on the hairdryer, the fuse trips. Then the light goes out in the whole bathroom. Could you please come round? Thursday at 9 a.m. would be best, I'll be at home then. My address is Gartenstraße 12 in Ravensburg. You can reach me on 0170 55 66 77. Thank you very much!",
        questions: [
          {
            prompt: "Wo hat Frau Lange ein Problem?",
            options: ["in der Küche", "im Badezimmer", "im Keller"],
            answer: 1,
          },
          {
            prompt: "Wann fliegt die Sicherung raus?",
            options: ["wenn sie den Föhn einschaltet", "jeden Morgen", "wenn es regnet"],
            answer: 0,
          },
          {
            prompt: "Wann soll der Elektriker kommen?",
            options: ["am Montag um 14 Uhr", "heute Abend", "am Donnerstag um 9 Uhr"],
            answer: 2,
          },
          { prompt: "Frau Lange wohnt in der Gartenstraße 12.", options: TF, answer: RICHTIG, reason: "Gartenstraße 12 in Ravensburg." },
          {
            prompt: "Was bedeutet „Die Sicherung fliegt raus“?",
            options: ["The fuse trips.", "The light is broken.", "The socket is loose."],
            answer: 0,
          },
        ],
        keyWords: [
          { de: "der Föhn", en: "hairdryer" },
          { de: "einschalten", en: "to switch on" },
          { de: "die Sicherung fliegt raus", en: "the fuse trips" },
          { de: "vorbeikommen", en: "to come round" },
          { de: "erreichen", en: "to reach (by phone)" },
        ],
      },
      {
        slug: "eine-bestellung-beim-grosshandel",
        level: "A2",
        title: "Eine Bestellung beim Großhandel",
        titleEn: "An order at the wholesaler",
        text: "Ravi ruft beim Elektro-Großhandel an. „Guten Morgen, hier ist Ravi von der Firma Elektro Braun. Ich möchte etwas bestellen.“ Er braucht drei Rollen Kabel, je 100 Meter, außerdem 20 Steckdosen und 10 Lichtschalter in Weiß. Der Mitarbeiter sagt: „Die Steckdosen haben wir da, aber die Schalter kommen erst am Freitag.“ Ravi fragt, ob sie das Material liefern können. „Ja, morgen früh bis 8 Uhr auf die Baustelle.“ Ravi gibt die Adresse der Baustelle durch und bedankt sich.",
        textEn:
          "Ravi calls the electrical wholesaler. \"Good morning, this is Ravi from Elektro Braun. I would like to order something.\" He needs three rolls of cable, 100 metres each, plus 20 sockets and 10 light switches in white. The employee says: \"We have the sockets in stock, but the switches won't arrive until Friday.\" Ravi asks whether they can deliver the material. \"Yes, to the building site by 8 a.m. tomorrow morning.\" Ravi gives the address of the building site and says thank you.",
        questions: [
          {
            prompt: "Wie viele Rollen Kabel braucht Ravi?",
            options: ["eine Rolle", "zehn Rollen", "drei Rollen"],
            answer: 2,
          },
          {
            prompt: "Die Lichtschalter sind sofort da.",
            options: TF,
            answer: FALSCH,
            reason: "The switches only arrive on Friday.",
          },
          {
            prompt: "Wann wird das Material geliefert?",
            options: ["morgen früh bis 8 Uhr", "am Freitagabend", "heute Nachmittag"],
            answer: 0,
          },
          {
            prompt: "Wohin wird das Material geliefert?",
            options: ["in die Werkstatt", "auf die Baustelle", "zu Ravi nach Hause"],
            answer: 1,
          },
          {
            prompt: "Was bedeutet „der Großhandel“?",
            options: ["the building site", "the customer", "the wholesaler"],
            answer: 2,
          },
        ],
        keyWords: [
          { de: "der Großhandel", en: "wholesaler" },
          { de: "bestellen", en: "to order" },
          { de: "die Rolle Kabel", en: "roll of cable" },
          { de: "der Lichtschalter", en: "light switch" },
          { de: "liefern", en: "to deliver" },
        ],
      },
      {
        slug: "die-fuenf-sicherheitsregeln",
        level: "B1",
        title: "Die fünf Sicherheitsregeln",
        titleEn: "The five safety rules",
        text: "Meister Schulz erklärt dem neuen Lehrling Amir die fünf Sicherheitsregeln. „Bevor du an einer Anlage arbeitest, schaltest du sie zuerst frei. Dann sicherst du sie gegen Wiedereinschalten, zum Beispiel mit einem Schloss und einem Schild. Danach stellst du mit dem Spannungsprüfer fest, dass wirklich keine Spannung mehr da ist.“ Amir fragt: „Und die Regeln vier und fünf?“ Schulz antwortet: „Erden und kurzschließen, und benachbarte Teile, die unter Spannung stehen, abdecken. Diese Regeln gelten immer, auch wenn du es eilig hast.“",
        textEn:
          "Master electrician Schulz explains the five safety rules to the new apprentice Amir. \"Before you work on an installation, you first disconnect it. Then you secure it against being switched back on, for example with a lock and a sign. After that you check with the voltage tester that there really is no voltage left.\" Amir asks: \"And rules four and five?\" Schulz answers: \"Earth and short-circuit it, and cover neighbouring parts that are live. These rules always apply, even when you are in a hurry.\"",
        questions: [
          {
            prompt: "Was macht man zuerst?",
            options: ["die Anlage freischalten", "die Anlage erden", "den Kunden anrufen"],
            answer: 0,
          },
          {
            prompt: "Womit sichert man die Anlage gegen Wiedereinschalten?",
            options: ["mit einem Kabel", "mit einem Schloss und einem Schild", "mit Isolierband"],
            answer: 1,
          },
          {
            prompt: "Womit prüft man, dass keine Spannung da ist?",
            options: ["mit der Zange", "mit dem Schraubendreher", "mit dem Spannungsprüfer"],
            answer: 2,
          },
          {
            prompt: "Wenn man es eilig hat, darf man die Regeln vergessen.",
            options: TF,
            answer: FALSCH,
            reason: "The rules always apply, even in a hurry.",
          },
          {
            prompt: "Was bedeutet „freischalten“?",
            options: ["to disconnect", "to switch on", "to repair"],
            answer: 0,
          },
        ],
        keyWords: [
          { de: "freischalten", en: "to disconnect (isolate)" },
          { de: "gegen Wiedereinschalten sichern", en: "to secure against switching back on" },
          { de: "der Spannungsprüfer", en: "voltage tester" },
          { de: "erden und kurzschließen", en: "to earth and short-circuit" },
          { de: "abdecken", en: "to cover" },
        ],
      },
      {
        slug: "der-plan-fuer-heute",
        level: "B1",
        title: "Der Plan für heute",
        titleEn: "Today's plan",
        text: "Um 7 Uhr treffen sich alle auf der Baustelle in der Bergstraße. Vorarbeiter Klaus erklärt den Plan für heute. „Ravi und Jonas, ihr arbeitet im zweiten Stock. Ihr verlegt die Kabel in den Leerrohren für alle vier Wohnungen.“ In jeder Küche braucht der Herd einen eigenen Stromkreis. „Vergesst das bitte nicht, das hat beim letzten Mal gefehlt“, sagt Klaus. Um 10 Uhr kommt der Kran mit neuem Material, dann sollen alle helfen. Mittagspause ist um 12 Uhr.",
        textEn:
          "At 7 a.m. everyone meets at the building site on Bergstraße. Foreman Klaus explains today's plan. \"Ravi and Jonas, you're working on the second floor. You're laying the cables in the conduits for all four flats.\" In every kitchen the cooker needs its own circuit. \"Please don't forget that, it was missing last time,\" says Klaus. At 10 a.m. the crane arrives with new material, and then everyone should help. The lunch break is at 12 noon.",
        questions: [
          {
            prompt: "Wo arbeiten Ravi und Jonas heute?",
            options: ["im Keller", "im zweiten Stock", "auf dem Dach"],
            answer: 1,
          },
          {
            prompt: "Was braucht der Herd in jeder Küche?",
            options: ["einen eigenen Stromkreis", "eine neue Steckdose", "ein längeres Kabel"],
            answer: 0,
          },
          {
            prompt: "Beim letzten Mal hat der eigene Stromkreis für den Herd gefehlt.",
            options: TF,
            answer: RICHTIG,
            reason: "Klaus says it was missing last time.",
          },
          {
            prompt: "Was passiert um 10 Uhr?",
            options: ["Die Mittagspause beginnt.", "Der Kunde kommt.", "Der Kran kommt mit neuem Material."],
            answer: 2,
          },
          {
            prompt: "Was bedeutet „das Leerrohr“?",
            options: ["the water pipe", "the cable conduit", "the fuse box"],
            answer: 1,
          },
        ],
        keyWords: [
          { de: "der Vorarbeiter", en: "foreman" },
          { de: "Kabel verlegen", en: "to lay cables" },
          { de: "das Leerrohr", en: "conduit" },
          { de: "der Stromkreis", en: "circuit" },
          { de: "der Herd", en: "cooker, stove" },
        ],
      },
      {
        slug: "die-arbeit-ist-fertig",
        level: "B1",
        title: "Die Arbeit ist fertig",
        titleEn: "The job is done",
        text: "Jonas hat bei Familie Wagner einen neuen Sicherungskasten eingebaut. Jetzt erklärt er Herrn Wagner, was neu ist. „Hier ist der FI-Schalter. Er schaltet den Strom ab, wenn ein Fehler passiert, und schützt Sie so vor einem Stromschlag.“ Herr Wagner soll zweimal im Jahr auf die Prüftaste drücken. „Wenn der Schalter dann nicht auslöst, rufen Sie uns bitte an.“ Jonas gibt ihm das Prüfprotokoll. Die Rechnung kommt in den nächsten Tagen per E-Mail.",
        textEn:
          "Jonas has installed a new fuse box for the Wagner family. Now he explains to Mr Wagner what is new. \"Here is the residual-current device. It switches off the power when a fault happens and so protects you from an electric shock.\" Mr Wagner should press the test button twice a year. \"If the switch doesn't trip then, please call us.\" Jonas gives him the test report. The invoice will come by email in the next few days.",
        questions: [
          {
            prompt: "Was hat Jonas eingebaut?",
            options: ["eine neue Lampe", "einen neuen Sicherungskasten", "eine Wallbox"],
            answer: 1,
          },
          {
            prompt: "Wovor schützt der FI-Schalter?",
            options: ["vor einem Stromschlag", "vor Wasser", "vor hohen Stromkosten"],
            answer: 0,
          },
          {
            prompt: "Wie oft soll Herr Wagner auf die Prüftaste drücken?",
            options: ["jeden Tag", "einmal im Monat", "zweimal im Jahr"],
            answer: 2,
          },
          {
            prompt: "Herr Wagner bekommt die Rechnung sofort auf Papier.",
            options: TF,
            answer: FALSCH,
            reason: "The invoice comes by email in the next few days.",
          },
          {
            prompt: "Was bedeutet „das Prüfprotokoll“?",
            options: ["the invoice", "the instruction manual", "the test report"],
            answer: 2,
          },
        ],
        keyWords: [
          { de: "der Sicherungskasten", en: "fuse box" },
          { de: "der FI-Schalter", en: "residual-current device (RCD)" },
          { de: "der Stromschlag", en: "electric shock" },
          { de: "die Prüftaste", en: "test button" },
          { de: "das Prüfprotokoll", en: "test report" },
        ],
      },
    ],
  },
  {
    slug: "chef",
    nameEn: "Chef",
    nameDe: "Koch/Köchin",
    category: "services",
    intro:
      "Five things you hear in a German kitchen: a message about your shifts, your first day, the briefing before service, a delivery at the back door and a visit from the food inspector.",
    stories: [
      {
        slug: "der-neue-dienstplan",
        level: "A2",
        title: "Der neue Dienstplan",
        titleEn: "The new rota",
        text: "Hallo Arjun, hier ist Michael, dein Küchenchef. Ich rufe wegen des Dienstplans für nächste Woche an. Am Dienstag hast du frei. Am Freitag arbeitest du im Spätdienst, von 15 bis 23 Uhr. Am Samstag haben wir eine Hochzeit mit 80 Gästen, da brauchen wir dich schon ab 10 Uhr. Dafür kannst du am Sonntag ausschlafen, da hast du auch frei. Bis morgen!",
        textEn:
          "Hello Arjun, this is Michael, your head chef. I'm calling about the rota for next week. On Tuesday you have the day off. On Friday you're on the late shift, from 3 p.m. to 11 p.m. On Saturday we have a wedding with 80 guests, so we need you from 10 a.m. In return you can sleep in on Sunday, you have that day off too. See you tomorrow!",
        questions: [
          {
            prompt: "Wer ruft Arjun an?",
            options: ["sein Küchenchef", "ein Gast", "der Lieferant"],
            answer: 0,
          },
          {
            prompt: "Wann arbeitet Arjun am Freitag?",
            options: ["von 6 bis 14 Uhr", "von 15 bis 23 Uhr", "von 10 bis 18 Uhr"],
            answer: 1,
          },
          {
            prompt: "Was ist am Samstag?",
            options: ["ein Geburtstag", "eine Weihnachtsfeier", "eine Hochzeit mit 80 Gästen"],
            answer: 2,
          },
          { prompt: "Arjun hat am Sonntag frei.", options: TF, answer: RICHTIG, reason: "He has Sunday off too." },
          { prompt: "Was bedeutet „der Spätdienst“?", options: ["late shift", "early shift", "day off"], answer: 0 },
        ],
        keyWords: [
          { de: "der Küchenchef", en: "head chef" },
          { de: "der Dienstplan", en: "rota, shift plan" },
          { de: "der Spätdienst", en: "late shift" },
          { de: "die Hochzeit", en: "wedding" },
          { de: "ausschlafen", en: "to sleep in" },
        ],
      },
      {
        slug: "der-erste-tag-in-der-kueche",
        level: "A2",
        title: "Der erste Tag in der Küche",
        titleEn: "The first day in the kitchen",
        text: "Heute ist Fatimas erster Tag als Auszubildende im Hotel Seeblick. Die Souschefin Petra zeigt ihr die Küche und erklärt die wichtigsten Regeln. „Du trägst immer Sicherheitsschuhe und ein Haarnetz.“ Messer legt man nie in die Spüle, weil sich dort jemand schneiden kann. Man wäscht sie sofort ab und legt sie zurück an den Platz. „Am Ende der Schicht putzt jeder seinen Arbeitsplatz“, sagt Petra. Dann bekommt Fatima ihre erste Aufgabe: Sie soll Kartoffeln schälen.",
        textEn:
          "Today is Fatima's first day as a trainee at the Hotel Seeblick. The sous-chef Petra shows her the kitchen and explains the most important rules. \"You always wear safety shoes and a hairnet.\" You never put knives in the sink, because someone could cut themselves there. You wash them straight away and put them back in their place. \"At the end of the shift everyone cleans their own workstation,\" says Petra. Then Fatima gets her first task: she is to peel potatoes.",
        questions: [
          {
            prompt: "Was trägt man in der Küche immer?",
            options: ["Sicherheitsschuhe und ein Haarnetz", "Handschuhe und eine Brille", "eine Mütze und Sandalen"],
            answer: 0,
          },
          {
            prompt: "Messer darf man in die Spüle legen.",
            options: TF,
            answer: FALSCH,
            reason: "Never: someone could cut themselves.",
          },
          {
            prompt: "Wer putzt am Ende der Schicht den Arbeitsplatz?",
            options: ["die Putzfrau", "jeder seinen eigenen", "nur die Auszubildenden"],
            answer: 1,
          },
          {
            prompt: "Was ist Fatimas erste Aufgabe?",
            options: ["Salat waschen", "Zwiebeln schneiden", "Kartoffeln schälen"],
            answer: 2,
          },
          {
            prompt: "Was bedeutet „die Auszubildende“?",
            options: ["the guest", "the trainee", "the head chef"],
            answer: 1,
          },
        ],
        keyWords: [
          { de: "die Auszubildende", en: "trainee, apprentice" },
          { de: "das Haarnetz", en: "hairnet" },
          { de: "die Spüle", en: "sink" },
          { de: "der Arbeitsplatz", en: "workstation" },
          { de: "schälen", en: "to peel" },
        ],
      },
      {
        slug: "kurz-vor-dem-service",
        level: "B1",
        title: "Kurz vor dem Service",
        titleEn: "Just before service",
        text: "Es ist 17:30 Uhr, in einer halben Stunde beginnt der Service. Küchenchef Michael erklärt dem Team die Tageskarte. „Heute gibt es Kürbissuppe, Schnitzel mit Kartoffelsalat und ein veganes Gemüsecurry.“ Für heute Abend gibt es 45 Reservierungen. Um 19 Uhr kommt eine Gruppe von zwölf Personen, und zwei Gäste in der Gruppe essen vegan. „Vom Apfelstrudel haben wir nur noch zwanzig Portionen. Wenn er weg ist, bieten wir Schokoladenmousse an.“ Zum Schluss fragt Michael: „Gibt es noch Fragen?“",
        textEn:
          "It's 5:30 p.m.; service starts in half an hour. Head chef Michael explains the menu of the day to the team. \"Today we have pumpkin soup, schnitzel with potato salad and a vegan vegetable curry.\" There are 45 reservations for tonight. At 7 p.m. a group of twelve people is coming, and two guests in the group eat vegan. \"We only have twenty portions of apple strudel left. When it's gone, we'll offer chocolate mousse.\" Finally Michael asks: \"Are there any more questions?\"",
        questions: [
          {
            prompt: "Wann beginnt der Service?",
            options: ["um 17:30 Uhr", "um 18 Uhr", "um 19 Uhr"],
            answer: 1,
          },
          {
            prompt: "Welches Gericht ist vegan?",
            options: ["die Kürbissuppe", "das Schnitzel", "das Gemüsecurry"],
            answer: 2,
          },
          {
            prompt: "In der Gruppe essen alle zwölf Personen vegan.",
            options: TF,
            answer: FALSCH,
            reason: "Only two guests in the group eat vegan.",
          },
          {
            prompt: "Was gibt es, wenn der Apfelstrudel weg ist?",
            options: ["Schokoladenmousse", "Eis", "Obstsalat"],
            answer: 0,
          },
          {
            prompt: "Was bedeutet „die Tageskarte“?",
            options: ["the menu of the day", "the bill", "the reservation list"],
            answer: 0,
          },
        ],
        keyWords: [
          { de: "der Service", en: "service (when guests are served)" },
          { de: "die Tageskarte", en: "menu of the day" },
          { de: "die Reservierung", en: "reservation" },
          { de: "vegan essen", en: "to eat vegan" },
          { de: "anbieten", en: "to offer" },
        ],
      },
      {
        slug: "die-lieferung-kommt",
        level: "B1",
        title: "Die Lieferung kommt",
        titleEn: "The delivery arrives",
        text: "Um 8 Uhr klingelt der Fahrer vom Lieferanten an der Hintertür. Koch Arjun nimmt die Ware an. Zuerst misst er die Temperatur vom Fisch: 2 Grad, das ist in Ordnung. Dann vergleicht er die Ware mit dem Lieferschein. „Hier stehen zwei Kisten Tomaten, aber ich sehe nur eine“, sagt Arjun. Der Fahrer entschuldigt sich und schreibt es auf den Lieferschein. Die fehlende Kiste kommt morgen. Danach räumt Arjun den Fisch sofort in die Kühlung.",
        textEn:
          "At 8 a.m. the supplier's driver rings at the back door. Cook Arjun receives the goods. First he measures the temperature of the fish: 2 degrees, that's fine. Then he compares the goods with the delivery note. \"It says two boxes of tomatoes here, but I only see one,\" says Arjun. The driver apologises and writes it on the delivery note. The missing box will come tomorrow. After that Arjun puts the fish straight into the cold room.",
        questions: [
          {
            prompt: "Was misst Arjun zuerst?",
            options: ["das Gewicht vom Fleisch", "die Temperatur vom Fisch", "die Größe der Kisten"],
            answer: 1,
          },
          { prompt: "Die Temperatur vom Fisch ist in Ordnung.", options: TF, answer: RICHTIG, reason: "2 degrees is fine." },
          {
            prompt: "Was fehlt bei der Lieferung?",
            options: ["eine Kiste Tomaten", "der Fisch", "der Lieferschein"],
            answer: 0,
          },
          {
            prompt: "Wann kommt die fehlende Ware?",
            options: ["heute Abend", "nächste Woche", "morgen"],
            answer: 2,
          },
          {
            prompt: "Was bedeutet „der Lieferschein“?",
            options: ["the invoice", "the delivery note", "the shopping list"],
            answer: 1,
          },
        ],
        keyWords: [
          { de: "die Ware annehmen", en: "to receive goods" },
          { de: "die Hintertür", en: "back door" },
          { de: "der Lieferschein", en: "delivery note" },
          { de: "die Kiste", en: "box, crate" },
          { de: "die Kühlung", en: "cold room, fridge" },
        ],
      },
      {
        slug: "besuch-von-der-lebensmittelkontrolle",
        level: "B1",
        title: "Besuch von der Lebensmittelkontrolle",
        titleEn: "A visit from the food inspector",
        text: "Am Dienstagvormittag kommt ohne Anmeldung eine Lebensmittelkontrolleurin ins Restaurant. Sie schaut sich die Küche genau an. Die Kühlschränke sind kalt genug, und der Boden ist sauber. Aber im Kühlhaus findet sie einen Behälter mit Soße ohne Datum. „Jedes Lebensmittel, das Sie öffnen oder vorbereiten, braucht ein Etikett mit dem Datum“, erklärt sie. Der Küchenchef wirft die Soße sofort weg. Die Kontrolleurin schreibt einen kurzen Bericht und sagt, dass sie in drei Monaten wiederkommt.",
        textEn:
          "On Tuesday morning a food inspector comes into the restaurant without notice. She looks at the kitchen closely. The fridges are cold enough and the floor is clean. But in the cold room she finds a tub of sauce without a date. \"Every food that you open or prepare needs a label with the date,\" she explains. The head chef throws the sauce away straight away. The inspector writes a short report and says that she will come back in three months.",
        questions: [
          {
            prompt: "Die Kontrolleurin hat ihren Besuch vorher angekündigt.",
            options: TF,
            answer: FALSCH,
            reason: "She comes without notice.",
          },
          {
            prompt: "Was findet die Kontrolleurin im Kühlhaus?",
            options: ["einen Behälter mit Soße ohne Datum", "verdorbenes Fleisch", "einen schmutzigen Boden"],
            answer: 0,
          },
          {
            prompt: "Was braucht jedes geöffnete Lebensmittel?",
            options: ["einen Deckel", "ein Etikett mit dem Datum", "einen Preis"],
            answer: 1,
          },
          {
            prompt: "Wann kommt die Kontrolleurin wieder?",
            options: ["morgen", "in einer Woche", "in drei Monaten"],
            answer: 2,
          },
          {
            prompt: "Was bedeutet „ohne Anmeldung“?",
            options: ["without notice", "without a uniform", "without a report"],
            answer: 0,
          },
        ],
        keyWords: [
          { de: "die Lebensmittelkontrolle", en: "food inspection" },
          { de: "ohne Anmeldung", en: "without notice" },
          { de: "das Kühlhaus", en: "cold room" },
          { de: "das Etikett", en: "label" },
          { de: "der Bericht", en: "report" },
        ],
      },
    ],
  },
];
