import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteHeaderDe } from "@/components/site-header";
import { SiteFooterDe } from "@/components/site-footer";
import { ContactSectionDe } from "@/components/contact-section";
import { SITE_URL } from "@/lib/site";

type Block =
  | { t: "p"; text: string }
  | { t: "h2"; text: string }
  | { t: "h3"; text: string }
  | { t: "ul"; items: string[] }
  | { t: "callout"; text: string }
  | { t: "table"; caption?: string; headers: string[]; rows: string[][] };

/** Markdown-Links [Text](url) in Absätzen, Listen, Tabellen und Callouts. */
function RichText({ text }: { text: string }) {
  const nodes: ReactNode[] = [];
  const re = /\[([^\]]+)\]\((\/[^)\s]*|https:\/\/[^)\s]+)\)/g;
  let last = 0;
  let match: RegExpExecArray | null;
  let key = 0;
  while ((match = re.exec(text))) {
    if (match.index > last) nodes.push(text.slice(last, match.index));
    const href = match[2];
    const label = match[1];
    const style = { color: "#8FE0E8", textDecoration: "underline" as const };
    if (href.startsWith("/")) {
      nodes.push(
        <Link key={key++} href={href} style={style}>
          {label}
        </Link>,
      );
    } else {
      nodes.push(
        <a key={key++} href={href} target="_blank" rel="noopener noreferrer" style={style}>
          {label}
        </a>,
      );
    }
    last = match.index + match[0].length;
  }
  if (last < text.length) nodes.push(text.slice(last));
  return <>{nodes}</>;
}

interface Post {
  slug: string;
  title: string;
  date: string;
  /** ISO-Datum für Article-JSON-LD und Open Graph. Nur gesetzt, wenn bekannt. */
  dateISO?: string;
  category: string;
  excerpt: string;
  img: string;
  imgAlt?: string;
  readMin: number;
  blocks: Block[];
  /** Sichtbare FAQ, zusätzlich als FAQPage für Answer Engines. */
  faqs?: { q: string; a: string }[];
}

const POSTS: Post[] = [
  {
    slug: "geig-2027-mehrfamilienhaus-stellplaetze",
    title: "GEIG 2027 im Mehrfamilienhaus: Wie viele Stellplätze bei Neubau und Sanierung vorbereitet werden müssen",
    date: "29. Dezember 2026",
    dateISO: "2026-12-29",
    category: "Praxis",
    excerpt:
      "GEIG 2027: Ab vier Stellplätzen müssen Wohnhäuser Ladeinfrastruktur vorbereiten. Rechenbeispiele für Neubau und Sanierung im Mehrfamilienhaus.",
    img: "/uploads/geig-tiefgarage-wallbox-foto.jpg",
    imgAlt:
      "Tiefgarage eines Mehrfamilienhauses mit Wallboxen, Kabeltrasse und vorbereiteten Stellplätzen",
    readMin: 11,
    faqs: [
      {
        q: "Ab wann gilt das neue GEIG?",
        a: "Die geänderten Vorschriften treten am 1. Januar 2027 in Kraft. Sie wurden bereits am 28. Juli 2026 im Bundesgesetzblatt verkündet. Wurde der Bauantrag oder die Bauanzeige bis einschließlich 31. Dezember 2026 gestellt, gelten für Neubau und größere Renovierung weiterhin die bisherigen Anforderungen der §§ 6 bis 9 GEIG. Bei verfahrensfreien Vorhaben zählt der Beginn der Bauausführung.",
      },
      {
        q: "Braucht ab 2027 jeder Stellplatz im Mehrfamilienhaus eine Wallbox?",
        a: "Nein. Bei einem neuen Wohngebäude mit mehr als drei Stellplätzen muss mindestens die Hälfte der Stellplätze vorverkabelt werden, die übrigen brauchen Leitungsinfrastruktur, etwa Leerrohre. Zusätzlich ist mindestens ein Ladepunkt vorgeschrieben. Bei einer größeren Renovierung eines Wohngebäudes gelten dieselben Vorgaben für Vorverkabelung und Leitungsinfrastruktur, ein Ladepunkt ist dort nicht vorgeschrieben.",
      },
      {
        q: "Muss eine WEG in einer bestehenden Tiefgarage ohne Sanierung nachrüsten?",
        a: "Nein. Für bestehende Wohngebäude sieht das GEIG keine allgemeine Nachrüstpflicht vor. Die Pflichten entstehen bei einer größeren Renovierung, wenn mehr als 25 Prozent der Gebäudehülle renoviert werden und die Arbeiten den Parkplatz oder die elektrische Infrastruktur umfassen. Einzelne Wohnungseigentümer können unabhängig davon nach § 20 WEG angemessene bauliche Veränderungen zum Laden verlangen.",
      },
      {
        q: "Wann entfällt die Pflicht bei einer Sanierung wegen zu hoher Kosten?",
        a: "Ab 2027 entfallen die Pflichten bei einer größeren Renovierung, wenn die Kosten für Lade- und Leitungsinfrastruktur mehr als 10 Prozent der Gesamtkosten der größeren Renovierung betragen. Bis Ende 2026 liegt diese Grenze bei mehr als 7 Prozent. Für Neubauten gilt diese Kostenausnahme nicht.",
      },
      {
        q: "Werden Stellplätze in der Tiefgarage und auf dem Hof zusammengezählt?",
        a: "Nein. Stellplätze innerhalb des Gebäudes und angrenzende Stellplätze außerhalb werden getrennt betrachtet. Hat ein neues Wohnhaus drei Stellplätze in der Tiefgarage und drei draußen, wird in keinem der beiden Bereiche die Schwelle von mehr als drei Stellplätzen überschritten.",
      },
    ],
    blocks: [
      {
        t: "p",
        text: "Ab dem 1. Januar 2027 muss ein Wohngebäude mit mehr als drei Stellplätzen mindestens die Hälfte dieser Stellplätze vorverkabeln. Die übrigen Stellplätze brauchen Leitungsinfrastruktur. Im Neubau kommt mindestens ein Ladepunkt hinzu. Eine Wallbox an jedem Stellplatz schreibt das Gesetz nicht vor. Welches Recht gilt, entscheidet der Zeitpunkt des Bauantrags, nicht die Fertigstellung und nicht das Datum der Baugenehmigung.",
      },
      {
        t: "p",
        text: "Stand: 29.12.2026. Die Änderung ist verkündetes Recht. Bundestag und Bundesrat haben das Änderungsgesetz am 10. Juli 2026 beschlossen. Ausgefertigt am 23. Juli 2026, verkündet am 28. Juli 2026 im [Bundesgesetzblatt 2026 I Nr. 226](https://www.recht.bund.de/bgbl/1/2026/226/VO.html). Artikel 7 ändert das GEIG und tritt am 1. Januar 2027 in Kraft. Heute gilt noch die [Fassung von 2021](https://www.gesetze-im-internet.de/geig/BJNR035400021.html).",
      },
      { t: "h2", text: "Welche GEIG-Regeln gelten für mein Vorhaben?" },
      { t: "h3", text: "Stichtag Bauantrag: bis 31.12.2026 oder ab 01.01.2027" },
      {
        t: "p",
        text: "Wurde der Bauantrag, der Antrag auf bauaufsichtliche Zustimmung oder die Bauanzeige ab dem 18. März 2021 bis einschließlich 31. Dezember 2026 gestellt, gelten die §§ 6 bis 9 in der bis dahin geltenden Fassung weiter. Für Vorhaben, die der Behörde zur Kenntnis zu geben sind, zählt der Eingang der Kenntnisgabe. Für sonstige nicht genehmigungsbedürftige, insbesondere verfahrensfreie Vorhaben zählt der Beginn der Bauausführung. Anträge vor dem 18. März 2021 fallen nicht unter das GEIG.",
      },
      {
        t: "p",
        text: "Ein Mehrfamilienhaus, dessen Bauantrag im Dezember 2026 eingeht und das 2027 gebaut wird, bleibt bei den bisherigen Schwellen: Leitungsinfrastruktur statt Vorverkabelung, im Wohnungsneubau kein vorgeschriebener Ladepunkt. Ob für eine solche Sanierung ab 2027 noch mehr als 7 Prozent oder schon mehr als 10 Prozent Kostenanteil gelten, sagt der Übergangstext nicht ausdrücklich. Ebenso wenig befreit er einen 2027 errichteten Ladepunkt von der Pflicht zum intelligenten Laden nach § 5 neuer Fassung.",
      },
      { t: "h3", text: "Alte und neue Anforderungen im Überblick" },
      {
        t: "table",
        caption: "Wohngebäude im Vergleich. „Bis 31.12.2026“ meint die heute geltende Fassung; für Vorhaben mit Antrag bis zu diesem Tag gelten die §§ 6 bis 9 in dieser Fassung weiter.",
        headers: ["Fall", "Bis 31.12.2026", "Ab 01.01.2027"],
        rows: [
          [
            "Wohngebäude, Neubau (§ 6)",
            "Mehr als 5 Stellplätze: jeder Stellplatz Leitungsinfrastruktur; kein Ladepunkt vorgeschrieben",
            "Mehr als 3 Stellplätze: mindestens jeweils 50 % der barrierefreien und der nicht barrierefreien Stellplätze Vorverkabelung, übrige Leitungsinfrastruktur, mindestens 1 Ladepunkt",
          ],
          [
            "Wohngebäude, größere Renovierung (§ 8)",
            "Mehr als 10 Stellplätze: jeder Stellplatz Leitungsinfrastruktur",
            "Mehr als 3 Stellplätze: mindestens jeweils 50 % je Gruppe Vorverkabelung, übrige Leitungsinfrastruktur; kein Ladepunkt vorgeschrieben",
          ],
          [
            "Wohngebäude, Bestand ohne größere Renovierung",
            "Keine eigene Nachrüstpflicht",
            "Weiterhin keine eigene Nachrüstpflicht. § 10 betrifft nur Nichtwohngebäude",
          ],
        ],
      },
      {
        t: "p",
        text: "Ohne größere Renovierung müssen bestehende Mehrfamilienhäuser auch ab 2027 nicht nachrüsten. Davon getrennt kann ein Wohnungseigentümer nach [§ 20 Abs. 2 Nr. 2 WEG](https://www.gesetze-im-internet.de/woeigg/__20.html) angemessene Ladevorrichtungen verlangen; Mieter nach [§ 554 Abs. 1 BGB](https://www.gesetze-im-internet.de/bgb/__554.html), soweit zumutbar.",
      },
      { t: "h2", text: "Welche Stellplätze werden gezählt?" },
      {
        t: "p",
        text: "Wohngebäude dient nach seiner Zweckbestimmung überwiegend dem Wohnen, einschließlich Wohn-, Alten- und Pflegeheimen. Stellplatz ist ab 2027 eine Fläche zum Abstellen eines Pkw oder leichten Nutzfahrzeugs der Klasse M1 oder N1 außerhalb öffentlicher Verkehrsflächen. Ausstellungs-, Verkaufs-, Werk- und Lagerräume zählen nicht. Fahrradstellplätze übernimmt die Novelle nicht ins GEIG.",
      },
      { t: "h3", text: "Stellplätze im Gebäude und angrenzende Stellplätze getrennt zählen" },
      {
        t: "p",
        text: "Stellplätze im Gebäude und angrenzende Stellplätze werden nicht addiert. Angrenzend heißt: gleicher Eigentümer, überwiegende Nutzung durch Bewohner oder Nutzer, ab 2027 Lage auf dem Grundstück oder in unmittelbarer Nähe. Bisher war eine physische oder technische Verbindung zum Gebäude nötig.",
      },
      {
        t: "p",
        text: "Neubau mit drei Stellplätzen in der Tiefgarage und drei angrenzenden Außenstellplätzen: Beide Bereiche werden getrennt gezählt. Keiner hat mehr als drei Stellplätze. Nach § 6 neuer Fassung entsteht keine Pflicht.",
      },
      {
        t: "p",
        text: "Neubau mit vier Innen- und vier angrenzenden Außenstellplätzen: Nach dem Wortlaut von § 6 Abs. 1 und Abs. 2 neuer Fassung gelten beide Absätze. Dann wären je Bereich zwei Stellplätze vorzuverkabeln, zwei mit Leitungsinfrastruktur auszustatten und mindestens ein Ladepunkt zu errichten. Das ist die Lesart des Wortlauts, keine behördliche Entscheidung für Ihren Einzelfall.",
      },
      {
        t: "p",
        text: "Die 50 Prozent gelten getrennt für barrierefreie und für nicht barrierefreie Stellplätze. Daraus entsteht keine neue Pflicht, barrierefreie Stellplätze zu schaffen. Eine ausdrückliche Rundungsregel enthält das Gesetz nicht. Bei „mindestens 50 Prozent“ folgt das Aufrunden auf volle Stellplätze aus dem Wortlaut. Deshalb kann die Summe bei gemischten Stellplätzen höher liegen als bei gleichartigen.",
      },
      { t: "h3", text: "Gemischt genutzte Gebäude mit Läden oder Praxen" },
      {
        t: "p",
        text: "§ 11 zu gemischt genutzten Gebäuden wurde nicht geändert. Maßgeblich ist grundsätzlich die überwiegende Nutzung. Die dort genannten Schwellen von mehr als zehn beziehungsweise mehr als fünf oder sechs Stellplätzen wurden nicht an die neuen §§ 6 bis 9 angepasst. Das Zusammenspiel ist im Text nicht klar geregelt und sollte vor dem Bauantrag gesondert geprüft werden.",
      },
      { t: "h2", text: "Leitungsinfrastruktur, Vorverkabelung und Ladepunkt – der Unterschied" },
      {
        t: "p",
        text: "Leitungsinfrastruktur sind alle Leitungsführungen für Elektro- und Datenleitungen vom Stellplatz über den Zählpunkt bis zu den Schutzelementen, etwa Leerrohre, Kabelschutzrohre oder Kabelpritschen. Dazu gehört der Raum für Zählerplatz, intelligente Messsysteme für ein Lademanagement und die Schutzelemente. Schon bisher war das mehr als ein leeres Rohr.",
      },
      {
        t: "p",
        text: "Vorverkabelung ist die elektrische Vorbereitung für die spätere Ladeeinrichtung, einschließlich Datenübertragung, Kabel, Kabelwege und, soweit erforderlich, Stromzähler. Am Stellplatz muss ein anschlussfähiger Endpunkt da sein, etwa Anschlusskasten, Abzweigung oder einzelne Zuleitung. Montage der Wallbox und die Leitung vom Abzweig dorthin dürfen später folgen. Nicht ausreichend sind Hauptzuleitung, Stromschiene oder zentraler Verteiler ohne individuelle Abzweigung sowie reine Leerrohre. Ab 2027 reicht das Leerrohr nur noch für höchstens die Hälfte der Stellplätze.",
      },
      {
        t: "p",
        text: "Ladepunkt ist die Schnittstelle, an der zur gleichen Zeit nur ein Elektrofahrzeug geladen werden kann. Ausgenommen sind Vorrichtungen mit höchstens 3,7 kW, deren Hauptzweck nicht das Laden von Elektrofahrzeugen ist. Eine normale Haushaltssteckdose in der Tiefgarage erfüllt die Ladepunktpflicht deshalb in der Regel nicht. Eine Doppelladestation mit zwei gleichzeitig nutzbaren Anschlüssen zählt folgerichtig als zwei Ladepunkte.",
      },
      {
        t: "p",
        text: "Ladepunkte, die ab dem 1. Januar 2027 errichtet oder ersetzt werden, müssen intelligentes Laden über nichtproprietäre, diskriminierungsfreie und interoperable Kommunikationsprotokolle ermöglichen. Bidirektionales Laden schreibt das GEIG nicht vor.",
      },
      {
        t: "callout",
        text: "Ob der Stellplatz mit dem vorgeschriebenen Ladepunkt zugleich auf die 50-Prozent-Quote der Vorverkabelung angerechnet wird, sagt das Gesetz nicht ausdrücklich. Praktisch liegt es nahe, den Ladepunkt auf einen bereits vorverkabelten Stellplatz zu setzen. Das ist eine Planungsempfehlung. Die Wallbox an diesem Stellplatz ist kein zusätzlicher Stellplatz in der Bilanz.",
      },
      { t: "h2", text: "Wann löst eine Sanierung die GEIG-Pflichten aus?" },
      { t: "h3", text: "Mehr als 25 Prozent der Gebäudehülle und Arbeiten am Parkplatz oder an der Elektrik" },
      {
        t: "p",
        text: "Eine größere Renovierung liegt vor, wenn mehr als 25 Prozent der Oberfläche der Gebäudehülle renoviert werden. Diese Definition bleibt unverändert. Zusätzlich muss die Renovierung umfassen: bei Innenstellplätzen den Parkplatz oder die elektrische Infrastruktur des Gebäudes; bei angrenzenden Stellplätzen den Parkplatz oder die elektrische Infrastruktur des Parkplatzes. Die elektrische Infrastruktur ist im Gesetz weit gefasst.",
      },
      {
        t: "p",
        text: "Sanierung der Fassade und des Dachs, bei der mehr als 25 Prozent der Gebäudehülle renoviert werden, ohne Arbeiten an Parkplatz oder elektrischer Infrastruktur des Gebäudes: keine Pflicht nach § 8. Ebenso keine Pflicht, wenn nur genau 25 Prozent oder weniger der Gebäudehülle renoviert werden, auch wenn die Elektrik erneuert wird.",
      },
      {
        t: "p",
        text: "Greift § 8, gilt bei mehr als drei Stellplätzen die 50-Prozent-Vorverkabelung. Ein Ladepunkt ist bei der Wohngebäude-Renovierung nicht vorgeschrieben. Bisher: mehr als zehn Stellplätze und Leitungsinfrastruktur an jedem Stellplatz.",
      },
      { t: "h2", text: "Rechenbeispiele für Mehrfamilienhäuser mit 4, 12, 15 und 30 Stellplätzen" },
      {
        t: "p",
        text: "Konstruierte Rechenbeispiele, keine ausgeführten Projekte. Reines Wohngebäude, alle Stellplätze im Gebäude, keine barrierefreien Stellplätze, keine Ausnahme, keine Quartierslösung. Sanierung: größere Renovierung mit Tiefgarage oder elektrischer Infrastruktur. Die neue Spalte gilt für Antrag oder Baubeginn ab 2027.",
      },
      {
        t: "table",
        caption: "Ladepunkt: Empfehlung, einen vorverkabelten Stellplatz zu nutzen. Die gesetzliche Anrechnung auf die 50-Prozent-Quote ist nicht ausdrücklich geregelt.",
        headers: ["Beispiel", "Ab 01.01.2027", "Bisheriges Recht, Antrag bis 31.12.2026"],
        rows: [
          [
            "Neubau, 4 Stellplätze",
            "§ 6 n. F.: 2 Vorverkabelung + 2 Leitungsinfrastruktur + 1 Ladepunkt",
            "Keine Pflicht, weil nicht mehr als 5 Stellplätze",
          ],
          [
            "Neubau, 12 Stellplätze",
            "§ 6 n. F.: 6 Vorverkabelung + 6 Leitungsinfrastruktur + 1 Ladepunkt",
            "§ 6 a. F.: alle 12 mit Leitungsinfrastruktur, kein Ladepunkt vorgeschrieben",
          ],
          [
            "Neubau, 30 Stellplätze",
            "§ 6 n. F.: 15 Vorverkabelung + 15 Leitungsinfrastruktur + 1 Ladepunkt",
            "§ 6 a. F.: alle 30 mit Leitungsinfrastruktur, kein Ladepunkt vorgeschrieben",
          ],
          [
            "Größere Renovierung, Tiefgarage mit 15 Stellplätzen",
            "§ 8 n. F.: 8 Vorverkabelung + 7 Leitungsinfrastruktur, kein Ladepunkt vorgeschrieben. 50 % von 15 = 7,5; 7 Stellplätze wären weniger als die Hälfte",
            "§ 8 a. F.: alle 15 mit Leitungsinfrastruktur, kein Ladepunkt vorgeschrieben",
          ],
        ],
      },
      {
        t: "p",
        text: "Beim Neubau mit 4 Stellplätzen greift bisher keine Pflicht, weil die alte Schwelle bei mehr als fünf lag. Ab 2027 sind es 2 Vorverkabelung, 2 Leitungsinfrastruktur und 1 Ladepunkt. Bei 12 und 30 Stellplätzen war bisher jeder Stellplatz mit Leitungsinfrastruktur auszustatten, ohne Ladepunkt. Neu ist die Hälfte vorverkabelt, der Rest mit Leitungsinfrastruktur, plus ein Ladepunkt. Wer für einen Antrag ab 2027 nur Leerrohre ausschreibt, plant zu knapp.",
      },
      {
        t: "p",
        text: "Bei der Tiefgarage mit 15 Stellplätzen sind 50 Prozent 7,5. Sieben vorverkabelte Stellplätze wären weniger als die Hälfte, deshalb 8 Vorverkabelung und 7 Leitungsinfrastruktur. Ein Ladepunkt ist bei dieser Wohngebäude-Renovierung nicht vorgeschrieben. Bisher mussten alle 15 Stellplätze Leitungsinfrastruktur erhalten.",
      },
      {
        t: "p",
        text: "Weitere Sanierungsfälle: Bei 8 Stellplätzen verlangt das neue Recht 4 Vorverkabelung und 4 Leitungsinfrastruktur. Nach altem Recht bestand keine Pflicht, weil § 8 erst bei mehr als zehn Stellplätzen griff.",
      },
      {
        t: "p",
        text: "Barrierefreie Stellplätze, Neubau mit 12 Stellplätzen, davon 1 barrierefrei und 11 nicht barrierefrei: 50 Prozent von 1 ergibt 0,5, aufgerundet 1. 50 Prozent von 11 ergibt 5,5, aufgerundet 6. Ergebnis: 7 Vorverkabelung, 5 Leitungsinfrastruktur und 1 Ladepunkt. Das ist mehr als bei 12 gleichartigen Stellplätzen, weil jede Gruppe einzeln gerechnet und auf volle Stellplätze aufgerundet wird.",
      },
      { t: "h2", text: "Zum Vergleich: Was gilt für Nichtwohngebäude?" },
      {
        t: "p",
        text: "Nichtwohngebäude ist jedes andere Gebäude. Ab 2027 greifen Neubau und größere Renovierung bei mehr als fünf Stellplätzen: 50 Prozent Vorverkabelung, Rest Leitungsinfrastruktur, mindestens ein Ladepunkt für jeden fünften Stellplatz. Bei überwiegender Büronutzung ist es ein Ladepunkt für jeden zweiten Stellplatz. Bisher lag die Neubauschwelle bei mehr als sechs: mindestens jeder dritte Stellplatz Leitungsinfrastruktur plus mindestens ein Ladepunkt.",
      },
      {
        t: "p",
        text: "Neues Nichtwohngebäude mit 10 Stellplätzen: 5 Vorverkabelung, 5 Leitungsinfrastruktur und 2 Ladepunkte; als Büro 5 Ladepunkte. Bisher bei 10 Stellplätzen: mindestens jeder dritte Stellplatz Leitungsinfrastruktur und 1 Ladepunkt. Bei 12 Stellplätzen wäre „jeder fünfte“ 2,4; eine Rundungsregel fehlt, deshalb das Beispiel mit 10.",
      },
      {
        t: "p",
        text: "Im Bestand gilt § 10 nur für Nichtwohngebäude mit mehr als 20 Stellplätzen: ab 2027 ein Ladepunkt für jeden zehnten Stellplatz oder mindestens jeweils 50 Prozent je Gruppe mit Leitungsinfrastruktur. Für Wohngebäude gibt es diese Bestandsregel nicht.",
      },
      { t: "h2", text: "Ausnahmen und Quartierslösungen" },
      {
        t: "p",
        text: "Bei einer größeren Renovierung entfallen die Pflichten der §§ 8 bis 10, wenn die Kosten für Lade- und Leitungsinfrastruktur einen Anteil der Gesamtkosten überschreiten. Bisher mehr als 7 Prozent, ab 1. Januar 2027 mehr als 10 Prozent. Bei genau 10 Prozent greift die Ausnahme nach dem Wortlaut nicht. Für Neubauten gibt es diese Kostenausnahme nicht.",
      },
      {
        t: "p",
        text: "Hypothetisch, ohne Eurobeträge: Machen die Kosten für Lade- und Leitungsinfrastruktur 8 Prozent der Gesamtkosten einer größeren Renovierung aus, wäre nach altem Recht die Ausnahme erfüllt, nach neuem Recht nicht. Für die 10-Prozent-Prüfung sollte der Kostenvergleich dokumentiert werden.",
      },
      {
        t: "p",
        text: "Weitere Ausnahmen: öffentliche Gebäude mit bereits vergleichbaren Anforderungen nach der AFIR-Verordnung (EU) 2023/1804; isoliertes Kleinstnetz mit erheblichen Problemen für Netzbetrieb oder Netzstabilität; Gebäude der Landes- und Bündnisverteidigung. Die Ausnahme für selbst genutzte Nichtwohngebäude kleiner und mittlerer Unternehmen gilt nicht für Wohngebäude.",
      },
      {
        t: "p",
        text: "Die zusätzlichen Anforderungen an Dimensionierung und Berücksichtigung eines Lademanagements entfallen, soweit sie technisch unmöglich oder wirtschaftlich unzumutbar sind oder anderen öffentlich-rechtlichen Vorschriften widersprechen. Das befreit nicht pauschal von der Ausstattungspflicht.",
      },
      {
        t: "p",
        text: "Quartierslösungen nach § 12 bleiben unverändert. Eigentümer von Gebäuden in räumlichem Zusammenhang können schriftlich gemeinsame Leitungsinfrastruktur oder gemeinsame Ladepunkte vereinbaren. Dritte, etwa Energieversorger, können beteiligt werden. Die Vereinbarung ist der Behörde auf Verlangen vorzulegen; bei einem einzigen Eigentümer reicht eine schriftliche Dokumentation.",
      },
      { t: "h2", text: "Wer ist verantwortlich – Bauherr, Eigentümer oder WEG?" },
      {
        t: "p",
        text: "Im Neubau trifft die Pflicht denjenigen, der das Gebäude errichtet. Bei der Renovierung den Eigentümer, bei der WEG die Gemeinschaft. Die Hausverwaltung ist kein eigener Pflichtadressat.",
      },
      {
        t: "p",
        text: "Ausführende Firmen müssen dem Eigentümer nach Abschluss der Arbeiten schriftlich oder elektronisch bestätigen, dass ihre Arbeiten dem Gesetz entsprechen. Der Eigentümer bewahrt die Unternehmererklärung mindestens fünf Jahre auf. Vorsätzliche oder leichtfertige Verstöße können mit einem Bußgeld bis zu 10.000 Euro geahndet werden. Der Höchstbetrag bleibt unverändert.",
      },
      { t: "h2", text: "Was die Elektroplanung vor dem Bauantrag prüfen sollte" },
      {
        t: "p",
        text: "Die Vorverkabelung holt Hausanschluss, Zählerplatz und Datenleitungen früher in die Planung als ein reines Leerrohrkonzept. Wie eine [Elektroplanung](/blog/elektroplanung-was-sie-wissen-muessen) über die Leistungsphasen läuft, steht im Grundlagenartikel. Für Wohn- und Gewerbebauten planen wir die elektrische Anlage in der [BIM-Elektroplanung](/elektroplanung).",
      },
      { t: "h3", text: "Hausanschluss und Lastmanagement" },
      {
        t: "p",
        text: "Leitungsinfrastruktur und Vorverkabelung müssen so dimensioniert sein, dass die vorgeschriebene Anzahl von Ladepunkten gleichzeitig und effizient genutzt werden kann. Bei nicht öffentlich zugänglichen Stellplätzen ist bei der Vorverkabelung die Installation eines Lademanagementsystems zu berücksichtigen. Das Gesetz schreibt nicht vor, dass sofort überall ein Lademanagement installiert sein muss.",
      },
      {
        t: "p",
        text: "Jede Ladeeinrichtung ist dem Netzbetreiber vor Inbetriebnahme mitzuteilen. Übersteigt die Summen-Bemessungsleistung 12 kVA je elektrischer Anlage, ist die vorherige Zustimmung des Netzbetreibers nötig; dieser muss sich innerhalb von zwei Monaten äußern ([§ 19 Abs. 2 NAV](https://www.gesetze-im-internet.de/nav/__19.html)).",
      },
      {
        t: "ul",
        items: [
          "Stellplatzplan früh festlegen: innen, außen und barrierefrei getrennt markieren, Anzahl je Ausbaustufe eintragen.",
          "Leistung des Hausanschlusses beim Netzbetreiber abfragen und Wohnungen, Wärmepumpen, Aufzüge und Laden gemeinsam bilanzieren. Trassen für den späteren Ausbau vorsehen.",
          "Je vorverkabeltem Stellplatz eine Abzweigung und die Datenleitung für das Lastmanagement planen.",
          "Bei Sanierung Hauptleitungen, Zähleranlage und Durchbrüche aufnehmen, bevor die Elektroarbeiten vergeben werden.",
          "Im Neubau die Anforderungen vor dem Bauantrag in Entwurf und Ausführung festschreiben.",
        ],
      },
      { t: "h3", text: "Zählerschrank nach VDE-AR-N 4100 und Messkonzept" },
      {
        t: "p",
        text: "VDE-AR-N 4100 ist der nationale Standard für den Netzanschluss von Kundenanlagen in der Niederspannung. Die überarbeitete Fassung VDE-AR-N 4100:2026-04 gilt seit 6. März 2026 ([VDE FNN](https://www.vde.com/de/fnn/themen/tar/tar-niederspannung/tar-niederspannung-vde-ar-n-4100)). Ergänzend gelten die Technischen Anschlussbedingungen des jeweiligen Netzbetreibers. Was am Zählerplatz passiert, wenn PV, Speicher oder Wallbox den Schrank in den Dauerbetrieb bringen, steht im Beitrag [PV-Anlage am Bestandsgebäude](/blog/pv-anlage-alter-zaehlerschrank-bestandsgebaeude).",
      },
      {
        t: "p",
        text: "Zum Messkonzept gehört die Festlegung, ob Ladepunkte über einzelne Wohnungszähler oder über einen eigenen Zähler für die Ladeinfrastruktur mit Unterzählern laufen. Platz für intelligente Messsysteme und Steuerung ist vorzuhalten. Die Leitungsinfrastruktur verlangt diesen Raum schon heute.",
      },
      { t: "h3", text: "§ 14a EnWG und Meldung beim Netzbetreiber" },
      {
        t: "p",
        text: "Nicht öffentlich zugängliche Ladepunkte sind steuerbare Verbrauchseinrichtungen; nach Einbau eines intelligenten Messsystems steuert der Netzbetreiber über ein Smart-Meter-Gateway ([§ 14a EnWG](https://www.gesetze-im-internet.de/enwg_2005/__14a.html)). Laut [Bundesnetzagentur](https://www.bundesnetzagentur.de/DE/Vportal/Energie/SteuerbareVBE/start.html) betrifft das seit 2024 in Betrieb genommene private Wallboxen über 4,2 kW. Bei drohender Überlastung darf der Netzbetreiber temporär dimmen, bei Direktansteuerung grundsätzlich auf 4,2 kW. Haushaltsstrom bleibt unberührt.",
      },
      {
        t: "p",
        text: "Die Steuerungsvorgabe des Netzbetreibers nach § 14a ist nicht dasselbe wie das gebäudeinterne Lastmanagement am Hausanschluss. Das eine begrenzt die Netzbelastung von außen. Das andere verteilt die verfügbare Leistung im Haus auf Wohnungen, Wärmepumpen, Aufzüge und Ladepunkte.",
      },
      { t: "h3", text: "Leitungswege und Brandschutz in der Tiefgarage" },
      {
        t: "p",
        text: "Laut Deutschem Feuerwehrverband (22. Februar 2021) widerspricht Laden mit zertifizierten Ladeeinrichtungen in einer baurechtskonformen Garage nicht dem Bauordnungsrecht; eine Sperrung für Elektroautos ist brandschutztechnisch nicht angezeigt ([Stellungnahme](https://www.feuerwehrverband.de/keine-erhoehte-brandgefahr-durch-in-tiefgaragen-abgestellte-elektrofahrzeuge/)). Maßgeblich bleibt die Garagenverordnung des Landes. Leitungswege und Abschottungen gehören in denselben Plan wie die Stellplätze.",
      },
      { t: "h2", text: "Häufige Fragen zum GEIG 2027" },
      { t: "h3", text: "Ab wann gilt das neue GEIG?" },
      {
        t: "p",
        text: "Die geänderten Vorschriften treten am 1. Januar 2027 in Kraft. Sie wurden bereits am 28. Juli 2026 im Bundesgesetzblatt verkündet. Wurde der Bauantrag oder die Bauanzeige bis einschließlich 31. Dezember 2026 gestellt, gelten für Neubau und größere Renovierung weiterhin die bisherigen Anforderungen der §§ 6 bis 9 GEIG. Bei verfahrensfreien Vorhaben zählt der Beginn der Bauausführung.",
      },
      { t: "h3", text: "Braucht ab 2027 jeder Stellplatz im Mehrfamilienhaus eine Wallbox?" },
      {
        t: "p",
        text: "Nein. Bei einem neuen Wohngebäude mit mehr als drei Stellplätzen muss mindestens die Hälfte der Stellplätze vorverkabelt werden, die übrigen brauchen Leitungsinfrastruktur, etwa Leerrohre. Zusätzlich ist mindestens ein Ladepunkt vorgeschrieben. Bei einer größeren Renovierung eines Wohngebäudes gelten dieselben Vorgaben für Vorverkabelung und Leitungsinfrastruktur, ein Ladepunkt ist dort nicht vorgeschrieben.",
      },
      { t: "h3", text: "Muss eine WEG in einer bestehenden Tiefgarage ohne Sanierung nachrüsten?" },
      {
        t: "p",
        text: "Nein. Für bestehende Wohngebäude sieht das GEIG keine allgemeine Nachrüstpflicht vor. Die Pflichten entstehen bei einer größeren Renovierung, wenn mehr als 25 Prozent der Gebäudehülle renoviert werden und die Arbeiten den Parkplatz oder die elektrische Infrastruktur umfassen. Einzelne Wohnungseigentümer können unabhängig davon nach § 20 WEG angemessene bauliche Veränderungen zum Laden verlangen.",
      },
      { t: "h3", text: "Wann entfällt die Pflicht bei einer Sanierung wegen zu hoher Kosten?" },
      {
        t: "p",
        text: "Ab 2027 entfallen die Pflichten bei einer größeren Renovierung, wenn die Kosten für Lade- und Leitungsinfrastruktur mehr als 10 Prozent der Gesamtkosten der größeren Renovierung betragen. Bis Ende 2026 liegt diese Grenze bei mehr als 7 Prozent. Für Neubauten gilt diese Kostenausnahme nicht.",
      },
      { t: "h3", text: "Werden Stellplätze in der Tiefgarage und auf dem Hof zusammengezählt?" },
      {
        t: "p",
        text: "Nein. Stellplätze innerhalb des Gebäudes und angrenzende Stellplätze außerhalb werden getrennt betrachtet. Hat ein neues Wohnhaus drei Stellplätze in der Tiefgarage und drei draußen, wird in keinem der beiden Bereiche die Schwelle von mehr als drei Stellplätzen überschritten.",
      },
      { t: "h2", text: "Stand und Quellen" },
      {
        t: "p",
        text: "Stand: 29.12.2026. Dieser Beitrag erläutert den verkündeten Rechtsstand für die Planung. Er ersetzt keine Rechtsberatung im Einzelfall. Zusätzliche Anforderungen aus Landesbauordnungen, Stellplatzsatzungen oder Garagenverordnungen der Länder sind hier nicht geprüft.",
      },
      {
        t: "ul",
        items: [
          "[GEIG, am 29.12.2026 geltende Fassung](https://www.gesetze-im-internet.de/geig/BJNR035400021.html), insbesondere [§ 6](https://www.gesetze-im-internet.de/geig/__6.html), [§ 8](https://www.gesetze-im-internet.de/geig/__8.html), [§ 14](https://www.gesetze-im-internet.de/geig/__14.html) und [§ 16](https://www.gesetze-im-internet.de/geig/__16.html)",
          "[Änderungsgesetz vom 23.07.2026, BGBl. 2026 I Nr. 226](https://www.recht.bund.de/bgbl/1/2026/226/VO.html), Artikel 7 und 9; [Regelungstext als PDF](https://www.recht.bund.de/bgbl/1/2026/226/regelungstext.pdf?__blob=publicationFile)",
          "[Richtlinie (EU) 2024/1275](https://eur-lex.europa.eu/eli/dir/2024/1275/oj/deu), Artikel 14",
          "[GModG-Infoportal, Chronologie](https://www.gmodg.bund.de/GModG/DE/Home/startseite/GModG_News/GModG_Chronologie.html)",
          "[Regierungsentwurf, BT-Drs. 21/6278](https://dserver.bundestag.de/btd/21/062/2106278.pdf) und [Ausschussempfehlung, BT-Drs. 21/7009](https://dserver.bundestag.de/btd/21/070/2107009.pdf)",
          "[§ 19 NAV](https://www.gesetze-im-internet.de/nav/__19.html), [§ 14a EnWG](https://www.gesetze-im-internet.de/enwg_2005/__14a.html), [Bundesnetzagentur zu steuerbaren Verbrauchseinrichtungen](https://www.bundesnetzagentur.de/DE/Vportal/Energie/SteuerbareVBE/start.html)",
          "[§ 20 WEG](https://www.gesetze-im-internet.de/woeigg/__20.html), [§ 554 BGB](https://www.gesetze-im-internet.de/bgb/__554.html)",
        ],
      },
      {
        t: "p",
        text: "Wenn Sie den Bauantrag für ein Mehrfamilienhaus vorbereiten oder in der Eigentümerversammlung über eine Sanierung mit Tiefgarage beschließen: Lassen Sie die Stellplatzzahl, den Hausanschluss und das Messkonzept prüfen, bevor die Ausschreibung nur Leerrohre vorsieht. [Ladeinfrastruktur für Ihr Wohngebäude planen lassen](/#contact).",
      },
    ],
  },
  {
    slug: "pv-anlage-alter-zaehlerschrank-bestandsgebaeude",
    title: "PV-Anlage am Bestandsgebäude: Wann der alte Zählerschrank zum Kostentreiber wird",
    date: "17. Dezember 2026",
    dateISO: "2026-12-17",
    category: "Praxis",
    excerpt:
      "PV, Speicher und Wallbox machen aus dem alten Zählerschrank Dauerbetrieb. Dann endet der Bestandsschutz, und es gelten VDE-AR-N 4100 und die TAB — nicht der Stand von damals. Woran Sie den Umbau erkennen, bevor der Vertrag zu ist.",
    img: "/uploads/pv-zaehlerschrank-wechselrichter.jpg",
    readMin: 8,
    faqs: [
      {
        q: "Wann verliert ein alter Zählerschrank bei einer PV-Anlage den Bestandsschutz?",
        a: "Sobald die Zähleranlage für die Einspeisung wesentlich geändert wird. Ein unangetasteter Schrank darf im Bestand bleiben. Werden Verdrahtung, Schutzorgane, Messkonzept oder die Betriebsart angefasst — Dauerbetrieb durch Wechselrichter, Speicher oder Wallbox —, gilt für diesen Teil VDE-AR-N 4100 zusammen mit der TAB des Netzbetreibers. Die übrige, unveränderte Hausinstallation verliert den Bestandsschutz damit nicht automatisch.",
      },
      {
        q: "Was ändert sich durch den Dauerbetrieb nach VDE-AR-N 4100?",
        a: "Der Zählerplatz muss seinen Bemessungsstrom dauerhaft führen, nicht nur kurze Einschaltspitzen. Wechselrichter und Speicher laufen stundenlang, eine Wallbox ebenfalls. Die alte Auslegung für Aussetzbetrieb — typisch 10 mm² in der Zählerverdrahtung — ist dafür nicht gebaut. Im Dauerbetrieb wird der Hauptstrompfad eines direkt messenden Platzes mit 16 mm² Kupfer verdrahtet, und der Schrank muss diese Wärme abführen können.",
      },
      {
        q: "Sind SLS-Schalter und Überspannungsschutz bei PV immer Pflicht?",
        a: "Der SLS-Schalter ja, sobald der Zählerplatz neu errichtet oder wesentlich erneuert wird. VDE-AR-N 4100 setzt den selektiven Hauptleitungsschutzschalter in den plombierbaren Vorzählerbereich. Überspannungsschutz ist für diese geänderte Anlage nach DIN VDE 0100-443 der Regelfall. Typ 2 am Zählerplatz reicht meist. Typ 1 oder Typ 1+2 wird fällig, wenn eine äußere Blitzschutzanlage vorhanden ist oder die TAB das verlangt. Immer Typ 1+2 steht so nicht in der Norm.",
      },
      {
        q: "Lässt sich ein alter Zählerschrank nachrüsten oder muss er immer komplett neu?",
        a: "Nachrüsten geht, wenn der Kasten Platz für SLS, Überspannungsschutz und den Raum für Zusatzanwendungen hergibt, die Zählerverdrahtung auf den Querschnitt für Dauerbetrieb gebracht werden kann, PE und N sich trennen lassen und die TAB den umgebauten Schrank akzeptiert. Neu wird er, wenn er zugeklebt, ausgeschäumt oder zu klein ist, oder wenn der Netzbetreiber einen Zählerplatz nach aktueller VDE-AR-N 4100 als Bedingung der Einspeisung nennt. Das steht in der TAB und lässt sich klären, bevor der PV-Vertrag unterschrieben ist.",
      },
    ],
    blocks: [
      {
        t: "p",
        text: "Die Module sind verkauft, das Gerüst ist bestellt, und dann macht jemand den Zählerschrank auf. Baujahr irgendwo zwischen 1975 und 1995: nichts Plombierbares vor dem Zähler, kein Überspannungsschutz, ein PEN, Adern mit 10 mm², die Hutschiene voll. Ab hier wird die Anlage teuer. Nicht wegen der Module.",
      },
      { t: "h2", text: "Aus Aussetzbetrieb wird Dauerbetrieb" },
      {
        t: "p",
        text: "Der Schrank hat jahrzehntelang gehalten, weil der Haushalt in Stößen zieht. Herd an, Herd aus, Waschmaschine eine Stunde, danach Ruhe. Das ist Aussetzbetrieb. Das Kupfer kühlt in den Pausen ab. Ein Wechselrichter speist über Stunden am Stück ein. Ein Speicher lädt und entlädt über Stunden. Eine Wallbox zieht, solange das Auto hängt. Dieselben Klemmen, dieselben Adern, keine Pause.",
      },
      {
        t: "p",
        text: "VDE-AR-N 4100 legt den Zählerplatz auf Dauerbetrieb aus. Er muss seinen Bemessungsstrom halten, nicht nur einen kurzen Einschaltstoß. Die alte Auslegung für Aussetzbetrieb ist genau dafür nicht gebaut. Wer dort einen Zweirichtungszähler, eine Steuerbox und neue Abgänge hineinsetzt, ändert die Betriebsart des Schranks.",
      },
      {
        t: "h2",
        text: "Wann der Bestandsschutz aufhört",
      },
      {
        t: "p",
        text: "Bestandsschutz heißt: Was damals regelkonform errichtet wurde und heute noch sicher ist, darf bleiben, solange es nicht wesentlich geändert wird. Eine PV-Anlage ändert die Zähleranlage. Die Energie fließt in zwei Richtungen, aus der Stoßlast wird Dauerlast, aus dem Bezugszähler wird ein Zweirichtungszähler. Das ist eine wesentliche Änderung dieses Teils. Für den Zählerschrank und die Schnittstelle zum Netz gelten dann VDE-AR-N 4100 und die Technischen Anschlussbedingungen des Netzbetreibers, nicht der Stand von 1985.",
      },
      {
        t: "p",
        text: "Die übrige Hausinstallation werfen Sie damit nicht automatisch um. Unangetastete Stromkreise bleiben Bestand. Angefasst wird, was angefasst werden muss: der Zählerplatz. Die Erzeugungsanlage selbst — Wechselrichter, Schutz, Einspeisegrenzen — hängt zusätzlich an VDE-AR-N 4105. Der Schrank ist das Thema der 4100 und der TAB. Wer beides in einen Topf wirft, plant am eigentlichen Konflikt vorbei.",
      },
      {
        t: "callout",
        text: "Der Satz „Zählerschrank bauseits vorhanden“ im PV-Vertrag ist die Stelle, an der der Nachtrag entsteht. Die TAB Ihres Netzbetreibers ist öffentlich. Lesen Sie sie, bevor Sie unterschreiben, nicht wenn der Monteur mit dem Zweirichtungszähler vor der Tür steht.",
      },
      { t: "h2", text: "Was im alten Schrank konkret nicht mehr reicht" },
      {
        t: "ul",
        items: [
          "Kein SLS im Vorzählerbereich. Der selektive Hauptleitungsschutzschalter sitzt vor dem Zähler, ist plombierbar und trennt die Anlage, ohne dass der Netzbetreiber die Hausanschlusssicherung ziehen muss. Fehlt er, ist der Schrank nach VDE-AR-N 4100 kein fertiger Zählerplatz — sobald Sie ihn für die PV anfassen.",
          "Kein Überspannungsschutz, oder ein SPD irgendwo in der Unterverteilung, mit einem halben Meter Leitung bis zum PE. Für die geänderte Anlage ist Schutz nach DIN VDE 0100-443 der Regelfall. Typ 2 am Zählerplatz ist der Normalfall. Typ 1 oder Typ 1+2 wird fällig, wenn eine äußere Blitzschutzanlage da ist oder die TAB sie verlangt. Nicht, weil es auf dem Angebot steht.",
          "Kein APZ und kein Raum für Zusatzanwendungen (RfZ). Smart-Meter-Gateway und Steuerbox brauchen einen definierten, plombierbaren Platz. Eine Zählerplatte mit sechs Automaten darunter hat den nicht. Eine Steuerbox auf die Tür kleben ist keine Lösung, die der Netzbetreiber plombiert.",
          "Zählerverdrahtung 10 mm², manchmal weniger, ausgelegt für Aussetzbetrieb. Im Dauerbetrieb führt der Platz seinen Bemessungsstrom über Stunden. Der Hauptstrompfad eines direkt messenden Platzes wird dann mit 16 mm² Kupfer verdrahtet. Steht 10 mm² auf der Ader und ist der Schrank ausgeschäumt, sehen Sie einen Tausch, keine kleine Ergänzung.",
          "TN-C bis hinter den Zähler: ein PEN, keine getrennte PE- und N-Schiene. Wechselrichter, SPD und FI brauchen die Aufteilung an einer definierten Stelle und danach keine Brücke mehr. Eine PEN-Brücke hinter dem FI macht den FI blind.",
          "Erdung, die nur eine grün-gelbe Ader ist. Keine Haupterdungsschiene, kein auffindbarer Erder, Modulgestell nicht im Potentialausgleich. Ein SPD kann nur ableiten, was die Erdung auch annimmt. Gibt es eine äußere Blitzschutzanlage, muss das Gestell dazu passen: getrennt oder eingebunden, nicht irgendwie mit verbunden.",
          "Keine Reserve. Wechselrichter, Speicher und Wallbox sind eigene Abgänge, beschriftet, mit Wärme. Eine volle Hutschiene ist kein Reservefeld. Wer die Geräte trotzdem hineinzwängt, drückt die Tür gegen die Klemmen.",
        ],
      },
      { t: "h2", text: "Nachrüsten geht. Manchmal. Oft nicht." },
      {
        t: "p",
        text: "Eine Nachrüstung im bestehenden Gehäuse ist ein ehrlicher Weg, wenn alle diese Punkte zutreffen: Platz für den SLS im Vorzählerbereich, für den SPD und für ein RfZ, das sich so plombieren lässt, wie die TAB es will. Die Hauptleiter lassen sich auf den Querschnitt für Dauerbetrieb tauschen, ohne den Kasten zu zerstören. PE und N lassen sich auf einer richtigen Schiene trennen. Die Erdung ist vorhanden und nachweisbar. Und der Netzbetreiber nimmt einen umgebauten Schrank ab, nicht nur einen neuen Zählerplatz nach heutigem Standard.",
      },
      {
        t: "p",
        text: "Ein kompletter Tausch ist fällig, wenn der Schrank ein kleines Einzelfeld ist oder eingeputzt, ohne oberen und unteren Anschlussraum. Wenn die Adern ausgeschäumt, aus Aluminium oder bereits verfärbt sind. Wenn sich kein plombierbarer Vorzählerbereich bauen lässt. Oder wenn die TAB eine Erzeugungsanlage nur mit einem Zählerplatz nach VDE-AR-N 4100 akzeptiert. Dann ist das Geld für eine halbe Nachrüstung verloren: Sie zahlen den Umbau und fallen bei der Plombierung trotzdem durch.",
      },
      {
        t: "p",
        text: "Welcher der beiden Wege gilt, steht nicht im Moduldatenblatt. Es steht in der TAB und im offenen Schrank. Beides lässt sich klären, bevor Anzahlung und Liefertermin feststehen. Danach wird aus derselben Klärung ein Nachtrag, und der Netzbetreiber kommt ein zweites Mal, weil die erste Plombierung nicht hält.",
      },
      { t: "h2", text: "Fünf Punkte, bevor die Anzahlung rausgeht" },
      {
        t: "ul",
        items: [
          "1. Schrank zu und auf fotografieren: Vorzählerbereich, Zählerfeld, Verteilung. Ist ein SLS da, ist ein SPD da, gibt es ein Feld für APZ und RfZ oder nur eine Zählerplatte.",
          "2. Aufdruck auf der Zählerverdrahtung lesen. 10 mm² oder 16 mm². Und notieren, ob ein PEN ankommt oder PE und N schon getrennt sind.",
          "3. Haupterdungsschiene und Erder suchen. Eine einzelne grün-gelbe Ader ohne Klemmstelle und ohne Verbindung zur Haupterdung ist keine Erdung.",
          "4. Freie Teilungseinheiten zählen, dann die Tür schließen. Passt ein Abgang für den Wechselrichter, einer für den Speicher, einer für die Wallbox, plus SPD, ohne dass die Tür auf den Geräten liegt.",
          "5. TAB des Netzbetreibers zur Erzeugungsanlage besorgen und eine Frage schriftlich klären: Wird der vorhandene Schrank nach Nachrüstung von SLS, SPD und RfZ abgenommen, oder ist ein neuer Zählerplatz nach VDE-AR-N 4100 Bedingung der Einspeisezusage.",
        ],
      },
      {
        t: "p",
        text: "Wer diese fünf Punkte vor dem Vertrag hat, weiß, ob der Schrank eine Ergänzung ist oder der eigentliche Posten. Mayer E-Concept prüft genau diese Schnittstelle — Zählerplatz, VDE-AR-N 4100, TAB —, bevor im Angebot „Bestand ausreichend“ steht. Die Erstberatung ist unverbindlich.",
      },
      { t: "h2", text: "Häufige Fragen" },
      { t: "h3", text: "Wann verliert ein alter Zählerschrank bei einer PV-Anlage den Bestandsschutz?" },
      {
        t: "p",
        text: "Sobald die Zähleranlage für die Einspeisung wesentlich geändert wird. Ein unangetasteter Schrank darf im Bestand bleiben. Werden Verdrahtung, Schutzorgane, Messkonzept oder die Betriebsart angefasst — Dauerbetrieb durch Wechselrichter, Speicher oder Wallbox —, gilt für diesen Teil VDE-AR-N 4100 zusammen mit der TAB des Netzbetreibers. Die übrige, unveränderte Hausinstallation verliert den Bestandsschutz damit nicht automatisch.",
      },
      { t: "h3", text: "Was ändert sich durch den Dauerbetrieb nach VDE-AR-N 4100?" },
      {
        t: "p",
        text: "Der Zählerplatz muss seinen Bemessungsstrom dauerhaft führen, nicht nur kurze Einschaltspitzen. Wechselrichter und Speicher laufen stundenlang, eine Wallbox ebenfalls. Die alte Auslegung für Aussetzbetrieb — typisch 10 mm² in der Zählerverdrahtung — ist dafür nicht gebaut. Im Dauerbetrieb wird der Hauptstrompfad eines direkt messenden Platzes mit 16 mm² Kupfer verdrahtet, und der Schrank muss diese Wärme abführen können.",
      },
      { t: "h3", text: "Sind SLS-Schalter und Überspannungsschutz bei PV immer Pflicht?" },
      {
        t: "p",
        text: "Der SLS-Schalter ja, sobald der Zählerplatz neu errichtet oder wesentlich erneuert wird. VDE-AR-N 4100 setzt den selektiven Hauptleitungsschutzschalter in den plombierbaren Vorzählerbereich. Überspannungsschutz ist für diese geänderte Anlage nach DIN VDE 0100-443 der Regelfall. Typ 2 am Zählerplatz reicht meist. Typ 1 oder Typ 1+2 wird fällig, wenn eine äußere Blitzschutzanlage vorhanden ist oder die TAB das verlangt. Immer Typ 1+2 steht so nicht in der Norm.",
      },
      { t: "h3", text: "Lässt sich ein alter Zählerschrank nachrüsten oder muss er immer komplett neu?" },
      {
        t: "p",
        text: "Nachrüsten geht, wenn der Kasten Platz für SLS, Überspannungsschutz und den Raum für Zusatzanwendungen hergibt, die Zählerverdrahtung auf den Querschnitt für Dauerbetrieb gebracht werden kann, PE und N sich trennen lassen und die TAB den umgebauten Schrank akzeptiert. Neu wird er, wenn er zugeklebt, ausgeschäumt oder zu klein ist, oder wenn der Netzbetreiber einen Zählerplatz nach aktueller VDE-AR-N 4100 als Bedingung der Einspeisung nennt. Das steht in der TAB und lässt sich klären, bevor der PV-Vertrag unterschrieben ist.",
      },
    ],
  },
  {
    slug: "elektroplanung-was-sie-wissen-muessen",
    title: "Elektroplanung – Was Sie wissen müssen",
    date: "18. Oktober 2024",
    category: "Blog",
    excerpt:
      "Warum ist ein zertifizierter Elektroingenieur so wichtig? Die Baugesetzgebung schreibt strenge Normen vor. Erfahren Sie die wesentlichen Schritte und was ein professionelles Elektroprojekt auszeichnet.",
    img: "/uploads/blog-general.jpg",
    readMin: 6,
    blocks: [
      {
        t: "p",
        text: "Die Elektroplanung bildet das Fundament jedes modernen Bauwerks. Ob Einfamilienhaus, Mehrfamilienhaus oder Gewerbegebäude – ein professionell erstelltes Elektroprojekt garantiert die Sicherheit der Nutzer, Energieeffizienz und die Einhaltung der gesetzlichen Vorschriften.",
      },
      { t: "h2", text: "Was umfasst die Elektroplanung?" },
      {
        t: "p",
        text: "Die Elektroplanung umfasst alle technischen Unterlagen, die für die Realisierung des elektrischen Systems eines Gebäudes erforderlich sind: Leuchten- und Steckdosenpläne, Kabeltrassen, Einlinienschemas, Dimensionierungsberechnungen, technische Erläuterungen und Materiallisten.",
      },
      {
        t: "p",
        text: "Ein vollständiges Elektroprojekt beinhaltet mindestens: das Einlinienschema des Verteilers, den Beleuchtungsplan, den Steckdosen- und Stromkreisplan, den Hausanschlussplan sowie je nach Bedarf das Blitzschutz- und Erdungsprojekt.",
      },
      { t: "h2", text: "Leistungsphasen nach HOAI" },
      {
        t: "ul",
        items: [
          "LP 1 – Grundlagenermittlung: Anforderungen und Bedarfsplanung",
          "LP 2 – Vorplanung: erste Konzepte und Machbarkeitsnachweis",
          "LP 3 – Entwurfsplanung: detaillierte technische Lösung",
          "LP 4 – Genehmigungsplanung: Unterlagen für Behörden und Netzbetreiber",
          "LP 5 – Ausführungsplanung: maßstabsgerechte Ausführungspläne",
          "LP 6–9 – Vorbereitung und Mitwirkung bei der Vergabe, Bauleitung, Projektsteuerung",
        ],
      },
      { t: "h2", text: "Geltende Normen und Vorschriften" },
      {
        t: "p",
        text: "In Deutschland muss die Elektroplanung die Normen der DIN VDE-Reihe (insbesondere DIN VDE 0100) sowie die Technischen Anschlussbedingungen (TAB) des jeweiligen Netzbetreibers einhalten. Ergänzend gelten die europäisch harmonisierten Normen der EN 60364-Reihe.",
      },
      {
        t: "callout",
        text: "Elektroplanungen müssen von einem eingetragenen Ingenieur oder einem zugelassenen Ingenieurbüro erstellt und unterzeichnet werden. Die Eintragung in die jeweilige Ingenieurkammer ist Voraussetzung für die Planvorlageberechtigung.",
      },
      { t: "h2", text: "Warum ist ein zertifizierter Planer so wichtig?" },
      {
        t: "p",
        text: "Die Gesetzgebung schreibt vor, dass jeder neue Hausanschluss oder jede neue Elektroinstallation auf Basis eines von einem zugelassenen Ingenieur unterzeichneten Plans realisiert werden muss. Ein Plan ohne Normenkonformität kann zur Ablehnung der Bauabnahme, zu Bußgeldern oder im schlimmsten Fall zu Elektrounfällen führen.",
      },
      {
        t: "ul",
        items: [
          "Gewährleistet die Konformität mit den geltenden Normen",
          "Verhindert Überlastungen und Brandgefahren",
          "Sichert eine effiziente Stromverteilung",
          "Erleichtert die Erlangung von Genehmigungen und Anschlusszusagen",
          "Reduziert die Wartungskosten langfristig",
        ],
      },
      { t: "h2", text: "Häufige Fehler, die vermieden werden sollten" },
      {
        t: "p",
        text: "Einer der häufigsten Fehler ist die Ausführung der Anlage ohne formellen Plan oder auf Basis informeller Skizzen. Ein weiteres verbreitetes Problem ist die Unterdimensionierung von Kabeln und Sicherungen, die zu kostspieligen Störungen oder Bränden führen kann.",
      },
      { t: "h2", text: "Fazit" },
      {
        t: "p",
        text: "Die Investition in ein professionelles Elektroprojekt, erstellt von einem zugelassenen Ingenieur, ist kein zusätzlicher Kostenfaktor – sie ist eine Garantie dafür, dass die Anlage jahrzehntelang sicher funktioniert. Bei Mayer E-Concept erstellen wir vollständige Projekte für Wohn- und Gewerbebauten unter Einhaltung aller geltenden Vorschriften.",
      },
    ],
  },
  {
    slug: "vorteile-lokaler-elektroingenieur",
    title: "Vorteile der Zusammenarbeit mit einem lokalen Elektroingenieur",
    date: "9. Dezember 2024",
    category: "Ratgeber",
    excerpt:
      "Ein lokaler Elektroingenieur kennt die regionalen Besonderheiten, lokale Lieferanten und die spezifischen Ausführungsbedingungen. Das spart Zeit, Kosten und verhindert Missverständnisse.",
    img: "/uploads/blog-sfaturi.jpg",
    readMin: 5,
    blocks: [
      {
        t: "p",
        text: "Wenn Ihr Projekt in einer bestimmten Region realisiert wird, lohnt es sich, mit einem lokalen Spezialisten für Elektroplanung zusammenzuarbeiten. Ein lokaler Planer kennt die regionalen Besonderheiten, die lokalen Lieferanten und die spezifischen Ausführungsbedingungen – was Zeit und Kosten erheblich reduzieren kann.",
      },
      { t: "h2", text: "Kenntnis der lokalen Gegebenheiten – ein echter Vorteil" },
      {
        t: "p",
        text: "Jede Region in Deutschland hat ihre Eigenheiten: den zuständigen Netzbetreiber, die lokalen Genehmigungsanforderungen, die Bodenverhältnisse und sogar die regionalen Bautraditionen. Ein Planer, der vor Ort tätig ist, weiß, wie die Unterlagen für den Netzanschluss aufzubereiten sind, welche Fristen realistisch sind und welche spezifischen Anforderungen die lokalen Behörden stellen.",
      },
      { t: "h2", text: "Verfügbarkeit und Kommunikation" },
      {
        t: "p",
        text: "Die Zusammenarbeit mit einem lokalen Planer ermöglicht persönliche Treffen, Baustellenbegehungen und schnelle Rücksprachen. Die direkte Kommunikation reduziert das Risiko von Missverständnissen und ermöglicht rasche Anpassungen im Projektverlauf.",
      },
      {
        t: "callout",
        text: "Ein lokaler Planer kann die Baustelle besuchen und die realen Bedingungen prüfen – und das Projekt entsprechend anpassen. Das ist aus der Ferne nicht möglich.",
      },
      { t: "h2", text: "Netzwerk lokaler Lieferanten und Ausführender" },
      {
        t: "p",
        text: "Ein erfahrener Planer kennt die lokalen Elektromaterialhändler, das Know-how der regionalen Handwerker und kann bewährte Elektriker für die Ausführung empfehlen. Dieses Netzwerk schlägt sich für den Auftraggeber direkt in Zeit- und Kostenersparnis nieder.",
      },
      {
        t: "ul",
        items: [
          "Schneller Zugang zu lokalen Lieferanten mit wettbewerbsfähigen Preisen",
          "Empfehlungen geprüfter und bekannter Ausführungsteams",
          "Kenntnis realer Liefer- und Beschaffungszeiten in der Region",
          "Direkte Beziehung zum Netzbetreiber für eine schnelle Anschlusszusage",
        ],
      },
      { t: "h2", text: "Technische Baubegleitung vor Ort" },
      {
        t: "p",
        text: "Die technische Begleitung durch den Planer ist in wichtigen Ausführungsphasen gesetzlich vorgeschrieben. Ein lokaler Planer kann bei der Trassenlegung, der Überprüfung der Verteilermontage und der Abnahme anwesend sein – ohne zusätzliche Reisekosten.",
      },
      { t: "h2", text: "Fazit" },
      {
        t: "p",
        text: "Die Wahl eines lokalen Elektroplaners bedeutet keinen Qualitätskompromiss – im Gegenteil, sie kann durch Kenntnis des lokalen Kontexts, Verfügbarkeit und Effizienz echten Mehrwert bringen. Das Team von Mayer E-Concept steht Ihnen für eine kostenlose Erstberatung zur Verfügung.",
      },
    ],
  },
  {
    slug: "richtigen-elektroingenieur-finden",
    title: "Wie finden Sie den richtigen Elektroingenieur?",
    date: "9. Dezember 2024",
    category: "Leitfaden",
    excerpt:
      "Die Wahl eines zertifizierten Ingenieurs ist entscheidend. In Deutschland schreiben HOAI und DIN VDE strenge Standards vor. Ein qualifizierter Planer garantiert Normkonformität, Sicherheit und Energieeffizienz.",
    img: "/uploads/blog-ghid.jpg",
    readMin: 7,
    blocks: [
      {
        t: "p",
        text: "Die Wahl des richtigen Elektroingenieurs ist eine der wichtigsten Entscheidungen in jedem Bau- oder Sanierungsprojekt. Ein qualifizierter Planer zeichnet nicht nur Schaltpläne – er garantiert die Sicherheit der Anlage, die Einhaltung der geltenden Normen und die Energieeffizienz Ihres Gebäudes.",
      },
      { t: "h2", text: "1. Überprüfen Sie Zulassungen und Zertifizierungen" },
      {
        t: "p",
        text: "In Deutschland muss der Elektroingenieur in der zuständigen Ingenieurkammer eingetragen sein und die Planvorlageberechtigung besitzen. Prüfen Sie, ob der Planer im öffentlichen Ingenieurregister verzeichnet ist und ob seine Zulassung aktuell ist.",
      },
      {
        t: "ul",
        items: [
          "Eintragung in der Ingenieurkammer mit Planvorlageberechtigung",
          "Nachgewiesene Fachkunde in der Elektrotechnik (z. B. VDE-Mitgliedschaft)",
          "ISO 9001-Zertifizierung – ein Zeichen für geprüfte Qualitätsprozesse",
          "Mitgliedschaft in Fachverbänden (VDE, VDMA, ZVEH etc.)",
        ],
      },
      { t: "h2", text: "2. Analysieren Sie Erfahrung und Portfolio" },
      {
        t: "p",
        text: "Erfahrung im gewünschten Projekttyp ist entscheidend. Ein auf Wohngebäude spezialisierter Planer verfügt möglicherweise nicht über die erforderliche Expertise für ein Industriegebäude oder einen Gewerberaum mit besonderen Anforderungen. Verlangen Sie Beispiele ähnlicher Projekte und Referenzen früherer Auftraggeber.",
      },
      {
        t: "callout",
        text: "Fragen Sie den Planer, wie viele Projekte ähnlich Ihrem er in den letzten 3 Jahren realisiert hat. Aktuelle Erfahrung im gewünschten Gebäudetyp ist wertvoller als jahrzehntelange Allgemeinerfahrung.",
      },
      { t: "h2", text: "3. Bewerten Sie die Kommunikationsfähigkeit" },
      {
        t: "p",
        text: "Ein guter Planer muss technische Lösungen verständlich erklären können, auf Fragen prompte Antworten geben und bezüglich Kosten und Terminen transparent sein. Das erste Treffen oder eine kostenlose Erstberatung gibt Ihnen einen klaren Eindruck vom Arbeitsstil.",
      },
      { t: "h2", text: "4. Verstehen Sie, was das Angebot beinhaltet" },
      {
        t: "p",
        text: "Bevor Sie den Vertrag unterzeichnen, stellen Sie sicher, dass Sie genau wissen, was der Planer liefert: wie viele Pläne, welche Leistungsphasen (LP 1–9 nach HOAI), ob technischer Bericht, Massenermittlungen und Baubegleitung enthalten sind. Scheinbar günstigere Angebote können versteckte Zusatzkosten für jede Änderung beinhalten.",
      },
      {
        t: "ul",
        items: [
          "Beleuchtungs- und Steckdosenplan (alle Geschosse)",
          "Einlinienschema des Verteilers",
          "Hausanschlussplan",
          "Blitzschutz- und Erdungsprojekt (falls erforderlich)",
          "Technischer Bericht und Materiallisten",
          "Technische Baubegleitung in den Ausführungsphasen",
        ],
      },
      { t: "h2", text: "5. Das Preis-Leistungs-Verhältnis" },
      {
        t: "p",
        text: "Die Kosten eines Elektroprojekts variieren je nach Gebäudefläche, Komplexität der Anlage und Region. Ein zu günstiges Angebot kann auf mangelnde Erfahrung oder die Verwendung nicht angepasster Standardvorlagen hinweisen.",
      },
      { t: "h2", text: "Was Sie vermeiden sollten" },
      {
        t: "ul",
        items: [
          "Planer ohne gültige Ingenieurkammermitgliedschaft",
          "Fehlen eines schriftlichen Vertrags mit klaren Leistungszielen",
          "Planer, die Baustellenbegehungen ablehnen",
          "Angebote ohne detaillierte Leistungsphasen und Liefergegenstände",
          "Planer, die unrealistisch kurze Termine versprechen",
        ],
      },
      { t: "h2", text: "Fazit" },
      {
        t: "p",
        text: "Die Suche nach dem richtigen Planer erfordert Zeit, aber die Investition lohnt sich. Ein professionell erstelltes Elektroprojekt bedeutet langfristige Einsparungen, Sicherheit für die Gebäudenutzer und keinerlei Probleme bei der Bauabnahme oder bei Behördenprüfungen. Mayer E-Concept bietet eine kostenlose Erstberatung, um Ihre Projektanforderungen zu verstehen, bevor eine Lösung vorgeschlagen wird.",
      },
    ],
  },
];

export function generateStaticParams() {
  return POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = POSTS.find((p) => p.slug === slug);
  if (!post) return {};
  const baseUrl = SITE_URL;
  return {
    title: `${post.title} — Mayer E-Concept`,
    description: post.excerpt,
    alternates: { canonical: `${baseUrl}/blog/${post.slug}` },
    openGraph: {
      title: post.title,
      description: post.excerpt,
      url: `${baseUrl}/blog/${post.slug}`,
      images: [{ url: `${baseUrl}${post.img}`, width: 1200, height: 630, alt: post.imgAlt ?? post.title }],
      type: "article",
      locale: "de_DE",
      siteName: "Mayer E-Concept",
      ...(post.dateISO ? { publishedTime: post.dateISO } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.excerpt,
      images: [{ url: `${baseUrl}${post.img}`, alt: post.imgAlt ?? post.title }],
    },
  };
}

export default async function BlogPostPageDe({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = POSTS.find((p) => p.slug === slug);
  if (!post) notFound();

  const related = POSTS.filter((p) => p.slug !== slug).slice(0, 2);

  const articleLd: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    image: `${SITE_URL}${post.img}`,
    author: { "@type": "Organization", name: "Mayer E-Concept", url: SITE_URL },
    publisher: { "@type": "Organization", name: "Mayer E-Concept" },
    url: `${SITE_URL}/blog/${post.slug}`,
  };
  if (post.dateISO) {
    articleLd.datePublished = post.dateISO;
    articleLd.dateModified = post.dateISO;
  }

  const jsonLd = post.faqs?.length
    ? [
        articleLd,
        {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: post.faqs.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        },
      ]
    : articleLd;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <SiteHeaderDe />
      <main>
        {/* Hero */}
        <section style={{ position: "relative", background: "#0C4244", overflow: "hidden" }}>
          <div
            aria-hidden
            style={{
              position: "absolute",
              inset: 0,
              backgroundImage: 'url("/assets/circuit-pattern.svg")',
              backgroundSize: "240px 240px",
              opacity: 0.07,
              filter: "invert(1)",
              pointerEvents: "none",
            }}
          />
          <div
            style={{
              position: "relative",
              zIndex: 1,
              maxWidth: "1240px",
              margin: "0 auto",
              padding: "0 clamp(20px, 5vw, 60px)",
              paddingTop: "clamp(130px, 16vh, 200px)",
              paddingBottom: "clamp(56px, 7vw, 88px)",
            }}
          >
            {/* Breadcrumb */}
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 24, flexWrap: "wrap" }}>
              <Link
                href="/"
                style={{
                  fontFamily: "var(--font-plex-mono)",
                  fontSize: "12px",
                  fontWeight: 600,
                  letterSpacing: "0.14em",
                  textTransform: "uppercase",
                  color: "rgba(169,201,204,0.45)",
                  textDecoration: "none",
                }}
              >
                Startseite
              </Link>
              <span style={{ color: "rgba(169,201,204,0.3)", fontSize: 12 }}>›</span>
              <Link
                href="/blog"
                style={{
                  fontFamily: "var(--font-plex-mono)",
                  fontSize: "12px",
                  fontWeight: 600,
                  letterSpacing: "0.14em",
                  textTransform: "uppercase",
                  color: "rgba(169,201,204,0.45)",
                  textDecoration: "none",
                }}
              >
                Blog
              </Link>
              <span style={{ color: "rgba(169,201,204,0.3)", fontSize: 12 }}>›</span>
              <span
                style={{
                  fontFamily: "var(--font-plex-mono)",
                  fontSize: "12px",
                  fontWeight: 600,
                  letterSpacing: "0.14em",
                  textTransform: "uppercase",
                  color: "#8FE0E8",
                }}
              >
                {post.category}
              </span>
            </div>

            {/* Meta row */}
            <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 20, flexWrap: "wrap" }}>
              <span
                style={{
                  fontFamily: "var(--font-plex-mono)",
                  fontSize: "11px",
                  fontWeight: 700,
                  letterSpacing: "0.14em",
                  textTransform: "uppercase",
                  color: "#8FE0E8",
                  background: "rgba(143,224,232,0.15)",
                  borderRadius: 4,
                  padding: "4px 10px",
                }}
              >
                {post.category}
              </span>
              <span style={{ fontFamily: "var(--font-plex-mono)", fontSize: 13, color: "rgba(169,201,204,0.45)" }}>
                {post.date}
              </span>
              <span style={{ fontFamily: "var(--font-plex-mono)", fontSize: 13, color: "rgba(169,201,204,0.35)" }}>
                · {post.readMin} Min. Lesezeit
              </span>
            </div>

            <h1
              style={{
                fontFamily: "var(--font-barlow)",
                fontSize: "clamp(28px, 4vw, 56px)",
                fontWeight: 800,
                letterSpacing: "-0.025em",
                lineHeight: 1.1,
                color: "#F2FBFC",
                maxWidth: "22ch",
                marginBottom: 0,
              }}
            >
              {post.title}
            </h1>
          </div>
        </section>

        {/* Featured image */}
        <div style={{ background: "#0A2E3A", lineHeight: 0 }}>
          <div style={{ maxWidth: "1240px", margin: "0 auto", padding: "0 clamp(20px, 5vw, 60px)" }}>
            <div style={{ borderRadius: "0 0 12px 12px", overflow: "hidden", aspectRatio: "21/8", maxHeight: 420 }}>
              <Image
                src={post.img}
                alt={post.imgAlt ?? post.title}
                width={1240}
                height={420}
                style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                priority
              />
            </div>
          </div>
        </div>

        {/* Article body */}
        <section style={{ paddingTop: "clamp(56px, 7vw, 96px)", paddingBottom: "clamp(72px, 9vw, 120px)" }}>
          <div
            style={{
              maxWidth: "1240px",
              margin: "0 auto",
              padding: "0 clamp(20px, 5vw, 60px)",
              display: "grid",
              gridTemplateColumns: "minmax(0, 1fr) 320px",
              gap: "clamp(40px, 6vw, 80px)",
              alignItems: "start",
            }}
            className="article-layout-de"
          >
            <style>{`
              @media (max-width: 900px) {
                .article-layout-de { grid-template-columns: minmax(0, 1fr) !important; }
              }
            `}</style>

            {/* Main article */}
            <article style={{ minWidth: 0, maxWidth: "100%" }}>
              {post.blocks.map((block, i) => {
                if (block.t === "p") {
                  return (
                    <p key={i} style={{ fontFamily: "var(--font-barlow)", fontSize: "clamp(15px, 1.1vw, 17px)", lineHeight: 1.75, color: "#A9C9CC", marginBottom: 24 }}>
                      <RichText text={block.text} />
                    </p>
                  );
                }
                if (block.t === "h2") {
                  return (
                    <h2 key={i} style={{ fontFamily: "var(--font-barlow)", fontSize: "clamp(20px, 1.8vw, 26px)", fontWeight: 700, letterSpacing: "-0.015em", color: "#F2FBFC", marginTop: 48, marginBottom: 16 }}>
                      {block.text}
                    </h2>
                  );
                }
                if (block.t === "h3") {
                  return (
                    <h3 key={i} style={{ fontFamily: "var(--font-barlow)", fontSize: "clamp(17px, 1.4vw, 20px)", fontWeight: 700, color: "#F2FBFC", marginTop: 32, marginBottom: 12 }}>
                      {block.text}
                    </h3>
                  );
                }
                if (block.t === "ul") {
                  return (
                    <ul key={i} style={{ paddingLeft: 0, listStyle: "none", marginBottom: 24 }}>
                      {block.items.map((item, j) => (
                        <li key={j} style={{ fontFamily: "var(--font-barlow)", fontSize: "clamp(14px, 1.05vw, 16px)", lineHeight: 1.65, color: "#A9C9CC", paddingLeft: 24, marginBottom: 10, position: "relative" }}>
                          <span style={{ position: "absolute", left: 0, top: "0.55em", width: 6, height: 6, borderRadius: "50%", background: "#5AC9D4", display: "inline-block" }} />
                          <RichText text={item} />
                        </li>
                      ))}
                    </ul>
                  );
                }
                if (block.t === "callout") {
                  return (
                    <div key={i} style={{ background: "rgba(143,224,232,0.07)", borderLeft: "3px solid #8FE0E8", borderRadius: "0 8px 8px 0", padding: "16px 20px", marginBottom: 24, marginTop: 8 }}>
                      <p style={{ fontFamily: "var(--font-barlow)", fontSize: "clamp(14px, 1.05vw, 16px)", lineHeight: 1.65, color: "#8FE0E8", fontStyle: "italic", margin: 0 }}>
                        <RichText text={block.text} />
                      </p>
                    </div>
                  );
                }
                if (block.t === "table") {
                  return (
                    <figure key={i} style={{ margin: "0 0 28px", maxWidth: "100%", overflowX: "auto" }}>
                      <table
                        style={{
                          width: "100%",
                          minWidth: 560,
                          borderCollapse: "collapse",
                          fontFamily: "var(--font-barlow)",
                          fontSize: "clamp(13px, 1vw, 15px)",
                          lineHeight: 1.5,
                          color: "#A9C9CC",
                        }}
                      >
                        <thead>
                          <tr>
                            {block.headers.map((header) => (
                              <th
                                key={header}
                                style={{
                                  textAlign: "left",
                                  padding: "10px 12px",
                                  borderBottom: "1px solid rgba(143,224,232,0.28)",
                                  color: "#F2FBFC",
                                  fontWeight: 700,
                                  verticalAlign: "bottom",
                                }}
                              >
                                {header}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {block.rows.map((row, ri) => (
                            <tr key={ri}>
                              {row.map((cell, ci) => (
                                <td
                                  key={ci}
                                  style={{
                                    padding: "10px 12px",
                                    borderBottom: "1px solid rgba(143,224,232,0.12)",
                                    verticalAlign: "top",
                                    color: ci === 0 ? "#F2FBFC" : "#A9C9CC",
                                    fontWeight: ci === 0 ? 700 : 400,
                                  }}
                                >
                                  <RichText text={cell} />
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                      {block.caption ? (
                        <figcaption
                          style={{
                            fontFamily: "var(--font-barlow)",
                            fontSize: 13,
                            lineHeight: 1.5,
                            color: "#7FA2A6",
                            marginTop: 10,
                          }}
                        >
                          <RichText text={block.caption} />
                        </figcaption>
                      ) : null}
                    </figure>
                  );
                }
                return null;
              })}

              {/* Author */}
              <div style={{ marginTop: 56, paddingTop: 32, borderTop: "1px solid rgba(143,224,232,0.12)", display: "flex", alignItems: "center", gap: 16 }}>
                <div style={{ width: 44, height: 44, borderRadius: "50%", background: "#8FE0E8", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <span style={{ fontFamily: "var(--font-sans)", fontSize: 16, fontWeight: 700, color: "#072327" }}>M</span>
                </div>
                <div>
                  <p style={{ fontFamily: "var(--font-barlow)", fontSize: 13, fontWeight: 700, color: "#F2FBFC", margin: 0 }}>Mayer E-Concept</p>
                  <p style={{ fontFamily: "var(--font-barlow)", fontSize: 12, color: "#7FA2A6", margin: "2px 0 0" }}>Elektroplanung · Sibiu & Deutschland</p>
                </div>
              </div>
            </article>

            {/* Sidebar */}
            <aside>
              <div style={{ background: "#155B5C", border: "1px solid rgba(143,224,232,0.12)", borderRadius: 12, padding: "24px 24px 20px", marginBottom: 24 }}>
                <Link
                  href="/blog"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 8,
                    fontFamily: "var(--font-plex-mono)",
                    fontSize: "12px",
                    fontWeight: 700,
                    letterSpacing: "0.12em",
                    textTransform: "uppercase",
                    color: "#8FE0E8",
                    textDecoration: "none",
                    marginBottom: 20,
                  }}
                >
                  <span style={{ fontSize: 14 }}>←</span>
                  Zurück zum Blog
                </Link>
                <p style={{ fontFamily: "var(--font-barlow)", fontSize: 13, lineHeight: 1.6, color: "#7FA2A6", margin: 0 }}>
                  Veröffentlicht am {post.date} · {post.readMin} Min. Lesezeit
                </p>
              </div>

              {related.length > 0 && (
                <div style={{ background: "#155B5C", border: "1px solid rgba(143,224,232,0.12)", borderRadius: 12, padding: "24px", marginBottom: 24 }}>
                  <p style={{ fontFamily: "var(--font-plex-mono)", fontSize: "11px", fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase", color: "#7FA2A6", marginBottom: 16 }}>
                    Ähnliche Artikel
                  </p>
                  <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                    {related.map((r) => (
                      <Link key={r.slug} href={`/blog/${r.slug}`} style={{ textDecoration: "none" }}>
                        <div style={{ display: "grid", gridTemplateColumns: "72px 1fr", gap: 12, alignItems: "start" }}>
                          <div style={{ borderRadius: 6, overflow: "hidden", aspectRatio: "1", flexShrink: 0 }}>
                            <Image src={r.img} alt={r.imgAlt ?? r.title} width={72} height={72} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                          </div>
                          <div>
                            <p style={{ fontFamily: "var(--font-barlow)", fontSize: 13, fontWeight: 700, color: "#F2FBFC", lineHeight: 1.35, margin: "0 0 4px" }}>{r.title}</p>
                            <p style={{ fontFamily: "var(--font-plex-mono)", fontSize: 11, color: "#7FA2A6", margin: 0 }}>{r.date}</p>
                          </div>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {/* CTA card */}
              <div style={{ background: "#155B5C", borderRadius: 12, padding: "28px 24px" }}>
                <p style={{ fontFamily: "var(--font-barlow)", fontSize: "15px", fontWeight: 700, color: "#F2FBFC", lineHeight: 1.4, marginBottom: 10 }}>
                  Benötigen Sie ein Elektroprojekt?
                </p>
                <p style={{ fontFamily: "var(--font-barlow)", fontSize: 13, lineHeight: 1.6, color: "#A9C9CC", marginBottom: 20 }}>
                  Kontaktieren Sie uns für eine kostenlose Erstberatung. Wir planen Elektroinstallationen für Wohn- und Gewerbebauten.
                </p>
                <Link
                  href="/#contact"
                  style={{
                    display: "inline-block",
                    background: "#8FE0E8",
                    color: "#072327",
                    fontFamily: "var(--font-plex-mono)",
                    fontSize: "12px",
                    fontWeight: 700,
                    letterSpacing: "0.10em",
                    textTransform: "uppercase",
                    textDecoration: "none",
                    padding: "12px 20px",
                    borderRadius: 6,
                  }}
                >
                  Kontakt aufnehmen
                </Link>
              </div>
            </aside>
          </div>
        </section>

        <ContactSectionDe />
      </main>
      <SiteFooterDe />
    </>
  );
}
