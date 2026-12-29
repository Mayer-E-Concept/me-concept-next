import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { ContactSection } from "@/components/contact-section";
import { SITE_URL } from "@/lib/site";

type Block =
  | { t: "p"; text: string }
  | { t: "h2"; text: string }
  | { t: "h3"; text: string }
  | { t: "ul"; items: string[] }
  | { t: "callout"; text: string }
  | { t: "table"; headers: string[]; rows: string[][] }
  | { t: "figure"; src: string; alt: string; caption: string };

interface Post {
  slug: string;
  title: string;
  date: string;
  /** Dată ISO pentru JSON-LD Article și Open Graph. Doar când este cunoscută. */
  dateISO?: string;
  /** Text vizibil sub titlu, de forma „Actualizat: 29.12.2026”. */
  updated?: string;
  category: string;
  excerpt: string;
  img: string;
  /** Text alternativ pentru copertă, hero și Open Graph. Implicit, titlul. */
  imgAlt?: string;
  readMin: number;
  blocks: Block[];
  /** FAQ vizibil, emis și ca FAQPage pentru motoarele de răspuns. */
  faqs?: { q: string; a: string }[];
}

const LINK_RE = /\[([^\]]+)\]\(([^)]+)\)/g;

function RichText({ text }: { text: string }) {
  const nodes: ReactNode[] = [];
  let last = 0;
  let match: RegExpExecArray | null;
  const re = new RegExp(LINK_RE);
  while ((match = re.exec(text)) !== null) {
    if (match.index > last) nodes.push(text.slice(last, match.index));
    const href = match[2];
    const label = match[1];
    const external = href.startsWith("http");
    nodes.push(
      external ? (
        <a
          key={`${href}-${match.index}`}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          style={{ color: "#8FE0E8", textDecoration: "underline" }}
        >
          {label}
        </a>
      ) : (
        <Link
          key={`${href}-${match.index}`}
          href={href}
          style={{ color: "#8FE0E8", textDecoration: "underline" }}
        >
          {label}
        </Link>
      ),
    );
    last = match.index + match[0].length;
  }
  if (last < text.length) nodes.push(text.slice(last));
  return <>{nodes}</>;
}

const POSTS: Post[] = [
  {
    slug: "e-move-ro-proiect-tehnic-instalatii-electrice",
    title: "e-MOVE RO: proiect tehnic, ATR, încărcare, PV și stocare",
    date: "29 decembrie 2026",
    dateISO: "2026-12-29",
    updated: "Actualizat: 29.12.2026",
    // Production redeploy marker, 2026-12-29.
    category: "Ghid",
    excerpt:
      "Ce include partea electrică a dosarului e-MOVE RO: ATR, post de transformare, încărcare, fotovoltaice și stocare. Compară SM1, SM2 și SM3.",
    img: "/uploads/e-move-ro-ladepark-foto.jpg",
    imgAlt: "Parc de încărcare cu stații DC, carport fotovoltaic, stocare și post de transformare",
    readMin: 11,
    faqs: [
      {
        q: "Ce trebuie să conțină partea electrică a dosarului e-MOVE RO?",
        a: "Dosarul e-MOVE RO trebuie să descrie în analiza de oportunitate puterea punctelor de încărcare, soluția de racordare, instalația de utilizare și, pentru SM2 și SM3, producția de energie regenerabilă și stocarea. La depunere se atașează studiul de soluție, fișa de soluție sau ATR-ul ori, în condițiile fiecărui ghid, dovada transmiterii documentației către operatorul de distribuție, iar bugetul trebuie să separe costurile eligibile de cele neeligibile.",
      },
      {
        q: "Ce diferență există între e-MOVE RO SM2 și SM3 la fotovoltaice și stocare?",
        a: "În e-MOVE RO SM2, destinată exclusiv flotei proprii, puterea instalației regenerabile nu poate depăși puterea maximă utilă nominală a infrastructurii de încărcare, iar în SM3, destinată încărcării publice, o poate depăși cu cel mult 40 %. În ambele submăsuri, stocarea se dimensionează pentru 2–4 ore raportat la puterea regenerabilă, bateria trebuie să preia anual cel puțin 75 % din energie de la instalația regenerabilă conectată direct, iar injectarea energiei în rețea este interzisă.",
      },
      {
        q: "Finanțează e-MOVE RO proiectarea și consultanța?",
        a: "Nu: ghidurile finale e-MOVE RO pentru SM1, SM2 și SM3 includ proiectarea, consultanța, analiza de oportunitate, studiul sau fișa de soluție și costurile pentru ATR printre cheltuielile neeligibile, pe care le suportă solicitantul. Aceste lucrări pregătitoare pot fi făcute înainte de depunere, în timp ce începerea construcției sau o comandă obligatorie pentru echipamente înaintea cererii de finanțare face proiectul neeligibil.",
      },
      {
        q: "Am nevoie de ATR înainte să depun cererea e-MOVE RO?",
        a: "Nu întotdeauna. Ghidurile acceptă studiul de soluție, fișa de soluție, ATR-ul sau ATR-ul actualizat. Dacă la depunere nu aveți încă documentul tehnic de racordare, se poate accepta dovada transmiterii documentației către operatorul de rețea, iar documentul tehnic se prezintă la contractare. În ghidul SM1 publicat, această transmitere trebuie să fi fost făcută înainte de lansarea apelului. Pentru SM3, comunicatul MTI din 7 decembrie 2026 anunță că transmiterea după lansare este suficientă dacă are loc înainte de cererea de finanțare. Verificați ghidul actual din MySMIS înainte de depunere.",
      },
      {
        q: "Două puncte DC de 150 kW cer un racord de 300 kW?",
        a: "Nu automat. În SM3, partajarea dinamică a puterii este permisă dacă fiecare dintre cele două puncte poate furniza singur cel puțin 150 kW, fără obligația ca ambele să primească simultan această putere. Dacă puterea instalată depășește puterea maximă absorbită simultan aprobată la racordare, limitarea automată este obligatorie. La evaluare, ajutorul pentru încărcare se raportează la puterea disponibilă simultan, nu la suma puterilor nominale. Regula din SM3 nu se copiază automat în SM1.",
      },
    ],
    blocks: [
      {
        t: "p",
        text: "Partea electrică a dosarului e-MOVE RO trebuie să spună, în analiza de oportunitate, ce putere au punctele de încărcare, cum se face racordarea, ce cuprinde instalația de utilizare și, la SM2 și SM3, ce producție regenerabilă și ce stocare intră în proiect. Aceleași valori trebuie să stea în ATR, în ofertă și în buget. Cererea nu cere un proiect tehnic complet ca anexă separată: analiza de oportunitate este baza tehnică a depunerii, iar proiectul tehnic de execuție se construiește pe aceleași cifre. Termenele apelurilor deschise sunt strânse într-o secțiune datată, mai jos.",
      },
      {
        t: "p",
        text: "Ce trebuie să conțină partea electrică a dosarului e-MOVE RO? Dosarul trebuie să descrie în analiza de oportunitate puterea punctelor de încărcare, soluția de racordare, instalația de utilizare și, pentru SM2 și SM3, producția de energie regenerabilă și stocarea. La depunere se atașează studiul de soluție, fișa de soluție sau ATR-ul ori, în condițiile fiecărui ghid, dovada transmiterii documentației către operatorul de distribuție, iar bugetul trebuie să separe costurile eligibile de cele neeligibile.",
      },
      {
        t: "p",
        text: "Ordinea de lucru este cea a proiectantului: submăsura, racordul, postul de transformare, punctele de încărcare, managementul puterii, apoi fotovoltaicele și stocarea, pe aceeași schemă. Aceleași cifre trebuie să stea în analiza de oportunitate, în ATR, în ofertă și în buget. e-MOVE RO nu este programul e-Mobility RO, destinat rețelei de drumuri din harta acelei scheme.",
      },
      { t: "h2", text: "Greșeli tehnice care duc la respingerea proiectului e-MOVE RO" },
      {
        t: "p",
        text: "Unele greșeli resping proiectul. Altele scot doar o parte din costuri din finanțare. Consecința din tabel este cea din ghid. Restul articolului arată cum se verifică fiecare punct înainte de depunere.",
      },
      {
        t: "table",
        headers: ["Greșeală", "Submăsură", "Urmare, potrivit ghidului", "Ce se verifică"],
        rows: [
          ["Lipsesc documente obligatorii", "SM1, SM2, SM3", "Proiectul se respinge.", "Cerere, buget, analiză, racordare, mediu, DNSH."],
          ["Racordarea nu acoperă puterea sau componentele", "SM1, SM2, SM3", "ATR-ul existent se acceptă doar dacă acoperă puterea și toate componentele.", "Puterea din ATR. La SM1, data transmiterii."],
          ["Plafonul SM3 de producție este mutat în SM2", "SM2", "În SM2, producția nu poate depăși puterea maximă utilă nominală a încărcării.", "Puterea panourilor pe textul submăsurii alese."],
          ["Lipsește încărcarea, producția sau stocarea", "SM2, SM3", "Proiectul fără cele trei componente integrate nu este eligibil.", "Analiză, buget și oferte."],
          ["Extindere de PV dependentă de instalația existentă", "SM2, SM3", "Nu sunt eligibile modernizarea existentului și extinderea care nu se contorizează separat.", "Contor separat pe producția nouă."],
          ["Puterea instalată depășește racordul, fără limitare", "SM3", "Limitarea automată este obligatorie.", "Descrierea în analiză și în cerere."],
          ["Soluția permite injectarea", "SM1, SM2, SM3, dacă există producție", "Energia de pe amplasament nu se injectează în rețea.", "Punctul de delimitare și măsurile tehnice."],
          ["Comandă fermă sau șantier înainte de depunere", "SM1, SM2, SM3", "Întregul proiect devine neeligibil.", "Proiectarea rămâne permisă."],
          ["Mai multe locații într-o cerere", "SM1, SM2, SM3", "Un proiect pe locație. Locația nu se mai schimbă.", "Trei locații înseamnă trei proiecte."],
          ["Costurile comune de racord trecute integral la încărcare", "SM1, SM2, SM3", "Eligibilă este doar partea proporțională cu puterea încărcării.", "Exemplul 1.000 / 600 / 400 kW."],
        ],
      },
      { t: "h2", text: "SM1, SM2 sau SM3: ce submăsură e-MOVE RO se potrivește locației tale?" },
      {
        t: "p",
        text: "Submăsura se alege după cine încarcă pe amplasament. SM1 acoperă flota proprie, infrastructura publică sau varianta mixtă. SM2 este doar pentru flota sau echipamentele proprii, fără acces public, și cere producție și stocare pe locație. SM3 este încărcare publică, cu minimum două puncte DC de 150 kW, și poate include puncte separate pentru flota proprie.",
      },
      {
        t: "table",
        headers: ["Criteriu", "SM1", "SM2", "SM3"],
        rows: [
          [
            "Cine încarcă",
            "Flotă proprie, acces public sau mixt. Comunicatul de lansare descrie SM1 pe scurt ca flotă; OMTI 1335 și ghidul numesc toate cele trei variante.",
            "Doar infrastructură neaccesibilă publicului, pentru flota sau echipamentele proprii.",
            "Acces public. Punctele pentru flota proprie se evidențiază separat.",
          ],
          [
            "Puncte de încărcare",
            "Flota se dimensionează după număr, categorie, caracteristici și necesarul de încărcare. Punctele publice: minimum 2 × 150 kW DC; punctul de 350 kW este opțional.",
            "Ghidul definește punctul de la 22 kW. Dimensionarea pornește din inventarul flotei, energia zilnică și ferestrele de încărcare. Nu am găsit o obligație de 150 kW DC.",
            "Minimum 2 × 150 kW DC pe locație. Un punct de cel puțin 350 kW DC este opțional și se justifică.",
          ],
          [
            "Fotovoltaice și stocare",
            "Producția nu face parte din activitățile finanțate. Energia regenerabilă aduce 5 puncte din 100.",
            "Producție nouă, cel mult egală cu puterea maximă utilă nominală a încărcării. Stocare obligatorie, 2–4 ore.",
            "Producție nouă, până la 140 % din puterea maximă utilă nominală a încărcării. Stocare obligatorie, 2–4 ore.",
          ],
          [
            "Evaluare",
            "95 de puncte pentru ajutorul pe kW instalat; 5 puncte pentru energie regenerabilă.",
            "100 de puncte: ajutorul, inclusiv producția și stocarea, pe kW instalat de încărcare.",
            "Două criterii: încărcarea, în euro/kW, și producția cu stocarea, în euro/MW. La partajarea puterii, încărcarea se raportează la puterea disponibilă simultan.",
          ],
        ],
      },
      {
        t: "p",
        text: "Ajutorul poate acoperi până la 100 % din costurile eligibile, în procedură concurențială. Bugetele și calendarul apelurilor deschise la 29.12.2026 sunt în secțiunea de termene.",
      },
      { t: "h3", text: "Încărcarea propriei flote: când alegi SM1 și când SM2" },
      {
        t: "p",
        text: "Punctul de plecare este inventarul flotei: vehicule sau echipamente, categorie, necesar zilnic de energie și ferestrele în care stau la încărcat. Din aceste date iese puterea, nu din numărul de locuri de parcare. Aceeași listă intră în analiza de oportunitate.",
      },
      {
        t: "p",
        text: "SM1 finanțează încărcarea și racordarea, fără producție și fără stocare în activitățile submăsurii. SM2 este un proiect integrat: încărcare, producție nouă și stocare. Dacă lipsește una dintre cele trei componente, proiectul SM2 nu este eligibil. Un depozit care vrea doar stații se uită la SM1.",
      },
      {
        t: "p",
        text: "Exemplu ipotetic, nu un proiect real: 10 puncte de 22 kW însumează 220 kW. În SM1, aceeași încărcare poate fi depusă fără fotovoltaice și fără stocare finanțate. În SM2, cele 220 kW devin și plafonul de producție, cu rezerva de mai jos despre „puterea maximă utilă nominală”.",
      },
      { t: "h3", text: "Parcări și stații publice: SM3 sau puncte publice prin SM1" },
      {
        t: "p",
        text: "O parcare de supermarket sau de hotel intră, de regulă, în SM3: minimum două puncte DC de cel puțin 150 kW, acces 24/7, plată electronică și încărcare inteligentă. Punctul de 350 kW se pune doar dacă analiza de oportunitate îl justifică. SM1 permite și infrastructură exclusiv publică, cu aceeași cerință de minimum 2 × 150 kW DC, dar fără producție și stocare finanțate.",
      },
      {
        t: "p",
        text: "Dacă încarcă și flota firmei, punctele de flotă se scriu separat și nu primesc terminal de plată. În SM3, raportul dintre punctele publice și cele de flotă nu se schimbă pe durata de durabilitate. Pentru montajul la firmă, vedeți [stații de încărcare pentru firme în Sibiu](/statii-de-incarcare-sibiu).",
      },
      { t: "h2", text: "Racordarea la rețea: ce document depui și ce verifici în ATR" },
      {
        t: "p",
        text: "La depunere nu este obligatoriu să aveți deja ATR-ul, dar trebuie să aveți unul dintre documentele pe care ghidul le acceptă. Se verifică dacă puterea și componentele acoperă încărcarea și, la SM2 și SM3, producția și stocarea, și dacă soluția oprește injectarea în rețea.",
      },
      {
        t: "table",
        headers: ["Submăsură", "La depunere", "La contractare", "Punct de verificat"],
        rows: [
          [
            "SM1",
            "Studiu de soluție, fișă de soluție, ATR sau ATR actualizat. Dacă lipsește documentul tehnic, ghidul publicat acceptă dovada transmiterii către operator, cu condiția ca transmiterea să fi fost făcută înainte de lansarea apelului.",
            "Documentul tehnic de racordare, dacă la depunere ați pus doar dovada transmiterii.",
            "Formularea „anterior datei lansării” este încă în ghidul SM1. Nu am găsit o corectură MTI pentru SM1. Fără ATR, clarificați punctul cu MTI și verificați ghidul din MySMIS.",
          ],
          [
            "SM2",
            "Aceleași documente. În textul SM2 nu apare condiția ca transmiterea să fi fost făcută înainte de lansare.",
            "Documentul tehnic, dacă la depunere ați pus doar dovada transmiterii.",
            "Puterea trebuie să acopere încărcarea, producția și stocarea.",
          ],
          [
            "SM3",
            "Ghidul publicat încă leagă dovada transmiterii de data lansării. Comunicatul MTI din 7 decembrie 2026 anunță că transmiterea după lansare este suficientă dacă are loc înainte de cerere.",
            "Documentul tehnic de racordare.",
            "Nu tratați comunicatul ca înlocuitor al ghidului. Verificați forma din MySMIS înainte de depunere.",
          ],
        ],
      },
      {
        t: "callout",
        text: "Pentru SM1, o transmitere făcută după lansarea apelului nu poate fi tratată, pe textul publicat, ca suficientă. Punctul rămâne de verificat în ghidul curent și, dacă este cazul, cu MTI.",
      },
      { t: "h3", text: "ATR existent sau ATR pe numele proprietarului clădirii" },
      {
        t: "p",
        text: "Un ATR valabil este suficient dacă asigură puterea necesară și include toate componentele propuse, iar soluția avizată corespunde investiției. Un ATR pe numele altei societăți, de exemplu proprietarul halei sau al parcării închiriate, se acceptă dacă solicitantul dovedește contractual dreptul de a folosi puterea, prezintă acordul expres al titularului și demonstrează că soluția permite funcționarea tuturor componentelor. Ghidurile nu cer ca titularul să fie din același grup de firme.",
      },
      {
        t: "p",
        text: "La un ATR existent, solicitantul își asumă că energia produsă pe amplasament rămâne pentru consum propriu, fără injectare în rețeaua publică. Soluția trebuie să arate măsurile tehnice care opresc injectarea. Acestea se scriu în analiza de oportunitate și în cerere.",
      },
      { t: "h3", text: "Post de transformare și punctul de delimitare: ce plătește finanțarea" },
      {
        t: "p",
        text: "Pot fi eligibile postul de transformare, inclusiv montajul, cablurile, tablourile, protecțiile, măsura, împământarea, rețelele interioare până la stații, stațiile, legăturile OCPP sau EMS integrate în infrastructura electrică și adaptările terestre strict necesare, dacă rămân în proprietatea solicitantului pe toată durata de durabilitate. Nu este eligibilă legătura către stația de transformare aflată în amonte de punctul de racordare și nici ce nu rămâne în proprietatea beneficiarului.",
      },
      {
        t: "p",
        text: "Dacă același racord alimentează și hala, costurile comune se împart după putere. Exemplul oficial din ghidul SM1: ATR de 1.000 kW, din care 600 kW pentru încărcare și 400 kW pentru alți consumatori, face eligibile 60 % din costurile comune. Procentul se scrie în analiza de oportunitate. Tabloul se dimensionează pe aceste circuite; vedeți [tablouri electrice pentru firme](/tablouri-electrice-sibiu).",
      },
      {
        t: "figure",
        src: "/uploads/e-move-schema-monofilara.svg",
        alt: "Schemă monofilară de principiu pentru racord, încărcare, fotovoltaice și stocare",
        caption: "Schemă de principiu, nu un proiect executat. Arată punctul de delimitare, contoarele și limita dintre rețea și instalația solicitantului. Schema monofilară este o recomandare de proiectare, nu o anexă obligatorie la depunere.",
      },
      { t: "h2", text: "Cum dimensionezi încărcarea și managementul puterii" },
      {
        t: "p",
        text: "Trei puteri trebuie ținute separat: puterea nominală a punctelor, puterea disponibilă simultan și puterea aprobată la racord. Dacă le amestecați, analiza de oportunitate, ATR-ul și punctajul nu mai spun același lucru.",
      },
      {
        t: "table",
        headers: ["Putere", "Ce măsoară", "Unde trebuie să coincidă"],
        rows: [
          ["Nominală instalată", "Suma puterilor punctelor, de exemplu 2 × 150 kW = 300 kW.", "Analiza de oportunitate, oferta stațiilor, indicatorul de putere instalată."],
          ["Disponibilă simultan", "Cât pot absorbi punctele în același timp, după racord și după managementul puterii.", "Documentația de racordare, descrierea managementului, evaluarea SM3 la partajare."],
          ["Aprobată la racord", "Puterea din ATR sau din documentul de racordare, inclusiv partea pentru alți consumatori.", "ATR, analiza de oportunitate, procentul de costuri comune."],
        ],
      },
      { t: "h3", text: "Două puncte DC de 150 kW: ai nevoie de un racord de 300 kW?" },
      {
        t: "p",
        text: "În SM3, nu este obligatoriu un racord de 300 kW doar pentru că ați instalat două puncte de 150 kW. Partajarea dinamică este permisă dacă fiecare punct poate furniza singur cel puțin 150 kW. Dacă puterea instalată depășește puterea maximă absorbită simultan din documentația de racordare, managementul cererii trebuie să limiteze automat consumul. Funcționarea se descrie în analiza de oportunitate și în cerere.",
      },
      {
        t: "p",
        text: "Ghidul SM3 dă două exemple oficiale. Trei stații cu câte două puncte de 150 kW însumează 900 kW; dacă racordul aprobă 600 kW absorbiți simultan, managementul limitează încărcarea la 600 kW. Două puncte de 150 kW cu 200 kW disponibili simultan se evaluează pe 200 kW, nu pe 300 kW. Regula este scrisă pentru SM3 și nu se mută automat în SM1. În SM1, analiza cere descrierea controlului și a măsurii; instalația tot nu poate cere rețelei mai mult decât s-a aprobat.",
      },
      { t: "h3", text: "Puncte de încărcare pentru flota proprie, de la 22 kW" },
      {
        t: "p",
        text: "În SM2 și SM3, ghidul definește punctul de încărcare de la 22 kW. Pentru flotă, analiza de oportunitate cere numărul și tipul vehiculelor, necesarul zilnic, ferestrele de încărcare și puterea rezultată. Se compară cel puțin două scenarii, sau se justifică lipsa alternativei. Puterea aleasă trebuie să fie aceeași în ofertă, în ATR și în buget. La SM2, accesul se descrie ca exclusiv pentru flota proprie.",
      },
      { t: "h2", text: "Fotovoltaice și stocare: limitele din SM2 și SM3" },
      {
        t: "p",
        text: "În SM2, producția nouă nu poate depăși puterea maximă utilă nominală a încărcării. În SM3, o poate depăși cu cel mult 40 %. În ambele, stocarea se dimensionează pentru 2–4 ore raportat la puterea de producție. SM1 nu finanțează producția și stocarea. Ghidurile nu definesc separat „puterea maximă utilă nominală”. Exemplele de mai jos sunt ipotetice și presupun că această putere este egală cu suma puterilor nominale. La partajare dinamică, nu este clar dacă plafonul se raportează la suma puterilor sau la puterea limitată. Verificați interpretarea în ghidul din MySMIS.",
      },
      {
        t: "table",
        headers: ["Exemplu ipotetic", "Încărcare", "Plafon producție", "Stocare la plafon"],
        rows: [
          ["SM3", "2 × 150 kW = 300 kW", "Cel mult 420 kW", "840–1.680 kWh. La o producție mai mică, stocarea scade proporțional."],
          ["SM2", "10 × 22 kW = 220 kW", "Cel mult 220 kW", "440–880 kWh. La o producție mai mică, stocarea scade proporțional."],
        ],
      },
      {
        t: "p",
        text: "Pentru acoperișul și racordul unei clădiri existente, vedeți [sisteme fotovoltaice pentru firme](/panouri-fotovoltaice-sibiu) și [verificarea tabloului electric și a ATR pentru panouri fotovoltaice](/blog/panouri-fotovoltaice-tablou-electric-vechi-prosumator). Față de un prosumator clasic, în e-MOVE RO energia produsă și cea stocată nu se injectează în rețea.",
      },
      { t: "h3", text: "PV existent, contorizare separată și interzicerea injecției în rețea" },
      {
        t: "p",
        text: "Dacă pe amplasament există deja panouri sau baterii, SM2 și SM3 nu finanțează înlocuirea sau modernizarea lor și nici extinderea care depinde de instalația existentă și nu poate fi contorizată și monitorizată separat. Bateria trebuie să preia anual cel puțin 75 % din energia sa de la instalația regenerabilă conectată direct. Dovada se urmărește pe contoare, nu pe o estimare din ofertă.",
      },
      {
        t: "p",
        text: "Injectarea este interzisă. În SM2, energia produsă și cea stocată sunt destinate exclusiv activităților finanțate. În SM3, energia nu poate trece de punctul de delimitare; surplusul temporar pe care încărcarea și bateria nu îl preiau poate acoperi consumul propriu din aceeași incintă. Ca recomandare de proiectare: contoare separate pe producție, stocare și încărcare, măsură la punctul de delimitare și o regulă scrisă pentru căderea comunicației managementului de putere.",
      },
      { t: "h2", text: "Ce documente electrice intră în dosar, la depunere și la contractare" },
      {
        t: "p",
        text: "La depunere intră cererea, bugetul, analiza de oportunitate, documentul de racordare sau dovada transmiterii, notificarea de mediu și declarațiile DNSH. Lipsa unui document obligatoriu duce la respingere. Proiectul tehnic complet nu apare, la punctul 3.1.7, ca anexă obligatorie separată.",
      },
      {
        t: "ul",
        items: [
          "Analiza de oportunitate: puterile, racordarea, instalația de utilizare, controlul și măsura, iar la SM2 și SM3 producția, stocarea, cei 75 % și oprirea injectării. Valorile se corelează cu cererea, ofertele, ATR-ul și bugetul.",
          "Documentul de racordare, în condițiile din tabelul de mai sus.",
          "Bugetul: costurile eligibile separate de proiectare, consultanță, analiză de oportunitate, studiu sau fișă de soluție, costuri ATR, TVA și operare.",
          "Ofertele: aceleași puteri ca în analiză.",
          "La contractare: documentul tehnic de racordare, dacă la depunere ați pus doar dovada transmiterii.",
        ],
      },
      {
        t: "p",
        text: "Schema monofilară este o recomandare ME-CONCEPT, nu o anexă obligatorie. Ea ține aceleași cifre într-un singur loc. Ordinea de lucru este descrisă în [etapele unui proiect de instalații electrice](/blog/proiectare-instalatii-electrice). Pentru partea de proiectare, vedeți [proiectare instalații electrice](/proiectare-instalatii-electrice).",
      },
      { t: "h2", text: "Cine plătește proiectarea și când poți începe" },
      {
        t: "p",
        text: "Proiectarea, consultanța, analiza de oportunitate, studiile, studiul sau fișa de soluție, costurile ATR, avizele, managementul de proiect, TVA-ul și operarea sunt cheltuieli neeligibile și le suportă solicitantul. ME-CONCEPT nu poate prezenta proiectarea ca finanțată prin e-MOVE RO. Rolul ei, înainte de depunere, este să aleagă submăsura, să despartă costurile de racord și să lase aceleași valori în toate documentele.",
      },
      {
        t: "p",
        text: "Avizele, autorizațiile, analiza de oportunitate și proiectarea nu sunt considerate demararea lucrărilor. Puteți proiecta înainte de cerere. Nu puteți începe construcția și nu puteți face o comandă fermă de echipamente înainte de depunere: întregul proiect devine neeligibil. Lucrați cu consultantul de finanțare. Nimeni nu poate promite aprobarea.",
      },
      { t: "h2", text: "Termene apeluri deschise – actualizat 29.12.2026" },
      {
        t: "p",
        text: "Secțiunea privește doar apelurile deschise la data actualizării. Cerințele electrice din restul articolului rămân cele din ghidurile finale, și după închiderea acestor apeluri.",
      },
      {
        t: "ul",
        items: [
          "SM3: depunere extinsă până la 15.02.2027, ora 23:59, prin OMTI 1297/2026.",
          "SM1 și SM2: depunere 30.12.2026 – 26.02.2027, prin OMTI 1335/2026. Pentru 26.02.2027, comunicatul MTI dă data, nu ora; ora se verifică în MySMIS 2021.",
          "Bugetele acestor apeluri: SM1, 58.146.000 euro pentru infrastructura de încărcare și 7.854.000 euro pentru apelul separat de unități de alimentare la sol; SM2, 92 milioane euro; SM3, 77 milioane euro.",
          "Pentru SM1 și SM2, calendarul publicat prevede evaluarea tehnico-economică între 01.03 și 01.04.2027, contractarea între 23.04 și 28.05.2027 și semnarea între 23 și 30.06.2027.",
        ],
      },
      {
        t: "p",
        text: "Ghidurile cer ca investiția să se încadreze în perioada de eligibilitate a cheltuielilor, nu mai târziu de 30.06.2030. Aceasta este limita de finalizare a proiectului, nu un termen de depunere. Aceleași ghiduri vorbesc de apeluri anuale, unul sau mai multe, și prevăd că, dacă bugetul unei sesiuni nu este consumat integral, MTI reia procedura pentru suma rămasă. La 29.12.2026 nu există un calendar publicat pentru apeluri ulterioare; verificați comunicatele MTI și MySMIS.",
      },
      { t: "h2", text: "Întrebări frecvente" },
      { t: "h3", text: "Ce trebuie să conțină partea electrică a dosarului e-MOVE RO?" },
      {
        t: "p",
        text: "Dosarul e-MOVE RO trebuie să descrie în analiza de oportunitate puterea punctelor de încărcare, soluția de racordare, instalația de utilizare și, pentru SM2 și SM3, producția de energie regenerabilă și stocarea. La depunere se atașează studiul de soluție, fișa de soluție sau ATR-ul ori, în condițiile fiecărui ghid, dovada transmiterii documentației către operatorul de distribuție, iar bugetul trebuie să separe costurile eligibile de cele neeligibile.",
      },
      { t: "h3", text: "Ce diferență există între e-MOVE RO SM2 și SM3 la fotovoltaice și stocare?" },
      {
        t: "p",
        text: "În e-MOVE RO SM2, destinată exclusiv flotei proprii, puterea instalației regenerabile nu poate depăși puterea maximă utilă nominală a infrastructurii de încărcare, iar în SM3, destinată încărcării publice, o poate depăși cu cel mult 40 %. În ambele submăsuri, stocarea se dimensionează pentru 2–4 ore raportat la puterea regenerabilă, bateria trebuie să preia anual cel puțin 75 % din energie de la instalația regenerabilă conectată direct, iar injectarea energiei în rețea este interzisă.",
      },
      { t: "h3", text: "Finanțează e-MOVE RO proiectarea și consultanța?" },
      {
        t: "p",
        text: "Nu: ghidurile finale e-MOVE RO pentru SM1, SM2 și SM3 includ proiectarea, consultanța, analiza de oportunitate, studiul sau fișa de soluție și costurile pentru ATR printre cheltuielile neeligibile, pe care le suportă solicitantul. Aceste lucrări pregătitoare pot fi făcute înainte de depunere, în timp ce începerea construcției sau o comandă obligatorie pentru echipamente înaintea cererii de finanțare face proiectul neeligibil.",
      },
      { t: "h3", text: "Am nevoie de ATR înainte să depun cererea e-MOVE RO?" },
      {
        t: "p",
        text: "Nu întotdeauna. Ghidurile acceptă studiul de soluție, fișa de soluție, ATR-ul sau ATR-ul actualizat. Dacă la depunere nu aveți încă documentul tehnic de racordare, se poate accepta dovada transmiterii documentației către operatorul de rețea, iar documentul tehnic se prezintă la contractare. În ghidul SM1 publicat, această transmitere trebuie să fi fost făcută înainte de lansarea apelului. Pentru SM3, comunicatul MTI din 7 decembrie 2026 anunță că transmiterea după lansare este suficientă dacă are loc înainte de cererea de finanțare. Verificați ghidul actual din MySMIS înainte de depunere.",
      },
      { t: "h3", text: "Două puncte DC de 150 kW cer un racord de 300 kW?" },
      {
        t: "p",
        text: "Nu automat. În SM3, partajarea dinamică a puterii este permisă dacă fiecare dintre cele două puncte poate furniza singur cel puțin 150 kW, fără obligația ca ambele să primească simultan această putere. Dacă puterea instalată depășește puterea maximă absorbită simultan aprobată la racordare, limitarea automată este obligatorie. La evaluare, ajutorul pentru încărcare se raportează la puterea disponibilă simultan, nu la suma puterilor nominale. Regula din SM3 nu se copiază automat în SM1.",
      },
      { t: "h2", text: "Verificarea părții electrice înainte de depunere" },
      {
        t: "p",
        text: "Înainte de depunere se pot verifica, pe aceleași cifre, submăsura, racordul, punctele de încărcare, managementul puterii și, la SM2 și SM3, producția și stocarea. ME-CONCEPT, proiectant de instalații electrice cu atestat ANRE, poate face această verificare tehnică. Nu este o confirmare de finanțare.",
      },
      {
        t: "p",
        text: "Trimiteți datele locației: adresa și dreptul de folosință, ATR-ul sau datele de racord, lista flotei, ofertele stațiilor și, dacă există, datele instalației fotovoltaice actuale. Pentru proiectare, vedeți [proiectare instalații electrice](/proiectare-instalatii-electrice). Lucrările executate se văd în [portofoliul ME-CONCEPT](/portofoliu). Pentru verificare, [trimite datele locației](/#contact).",
      },
      { t: "h2", text: "Surse oficiale" },
      {
        t: "ul",
        items: [
          "[Ghidul SM1, OMTI 1293/2026, Monitorul Oficial 1048/23.12.2026](https://fonduri.mt.ro/documente/FM/1048bis-2026_pdf_.pdf)",
          "[Ghidul SM2, OMTI 1292/2026, Monitorul Oficial 1045/22.12.2026](https://fonduri.mt.ro/documente/FM/Monitorul-Oficial--PI--1045-1045_nbis-2026_1.pdf)",
          "[Ghidul SM3, OMTI 1207/2026, Monitorul Oficial 990 bis/27.11.2026](https://fonduri.mt.ro/documente/Monitorul_oficial_nr._990_si_bis.pdf)",
          "[OMTI 1335/23.12.2026, lansarea apelurilor SM1 și SM2](https://mt.ro/documente/organism%20intermediar/fond_modernizare/comunicate/2026/omti_1335_apel_ghid_e_move_1_si_2.pdf)",
          "[Comunicat MTI, 28.12.2026, calendarul SM1 și SM2](https://www.mt.ro/spatiul-media/comunicate-de-presa/fm-comunicate/fm28122026-2)",
          "[Comunicat MTI, 21.12.2026, prelungirea SM3 până la 15.02.2027, ora 23:59](https://www.mt.ro/spatiul-media/comunicate-de-presa/fm-comunicate/fm21122026)",
          "[Comunicat MTI, 07.12.2026, racordarea la SM3](https://www.mt.ro/spatiul-media/comunicate-de-presa/fm-comunicate/fm07122026)",
          "[Schema de ajutor de stat 5, e-MOVE RO](https://fonduri.mt.ro/documente-si-publicatii/finantari-fm/scheme-de-ajutor-de-stat/schema-de-ajutor-de-stat-5)",
        ],
      },
      {
        t: "p",
        text: "Ghidurile și termenele se pot modifica. Înainte de depunere, verificați forma din MySMIS 2021 și comunicatele MTI din ziua respectivă.",
      },
    ],
  },
  {
    slug: "panouri-fotovoltaice-tablou-electric-vechi-prosumator",
    title: "Panouri fotovoltaice pe o clădire existentă: când devine tabloul electric vechi o cheltuială neprevăzută",
    date: "17 decembrie 2026",
    dateISO: "2026-12-17",
    category: "Practică",
    excerpt:
      "Panourile sunt în ofertă, tabloul nu l-a deschis nimeni. La dosarul de prosumator contează puterea din ATR, branșamentul, locul din tablou și buletinul PRAM. Ce se verifică înainte de avans, ca racordarea să nu se blocheze.",
    img: "/uploads/pv-zaehlerschrank-wechselrichter.jpg",
    readMin: 8,
    faqs: [
      {
        q: "Trebuie schimbat tabloul electric vechi când instalez panouri fotovoltaice?",
        a: "Nu întotdeauna. Se schimbă când nu are loc pentru întreruptorul invertorului, pentru descărcător și pentru măsura cerută de operator, când conductorii sunt de aluminiu oxidat sau subdimensionați pentru un curent care circulă ore în șir, sau când schema nu permite protecția diferențială cerută. Dacă tabloul are șină liberă, conductori de cupru sănătoși și o priză de pământ reală, de multe ori se completează. Concluzia se dă cu ușa deschisă, nu din ofertă.",
      },
      {
        q: "Ce verifică operatorul de distribuție la dosarul de prosumator?",
        a: "Concordanța cu ATR-ul: puterea aprobată, monofazat sau trifazat, punctul de delimitare, schema monofilară, protecțiile, contorul — de regulă bidirecțional —, datele invertorului și măsurătorile, inclusiv buletinul PRAM. Certificatul de racordare vine după execuție și după montarea contorului. Ce este în dosar și nu se potrivește cu ce este în perete se întoarce.",
      },
      {
        q: "Când este nevoie de spor de putere sau trecere de la monofazat la trifazat?",
        a: "Când puterea invertorului sau a instalației depășește puterea aprobată în ATR și în certificatul de racordare existente, sau când condițiile operatorului nu acceptă injecția pe branșamentul monofazat pe care îl aveți. Sporul de putere și trecerea la trifazat sunt o lucrare de branșament, cu aviz, nu o punte în tablou. Se cer înainte de alegerea invertorului.",
      },
      {
        q: "De ce contează priza de pământ și buletinul PRAM pentru fotovoltaice?",
        a: "Descărcătorul și carcasa invertorului descarcă defectul în pământ. Buletinul PRAM măsoară rezistența prizei, continuitatea PE, izolația și declanșarea diferențialului. Fără electrod, sau cu PE întrerupt între tablou și invertor, buletinul nu iese, iar operatorul nu finalizează racordarea. Valoarea admisă nu este un număr universal: o stabilește proiectul, după schema de protecție. Lipsa prizei se vede și fără aparat.",
      },
    ],
    blocks: [
      {
        t: "p",
        text: "Omul semnează pentru panouri și invertor. Nimeni nu deschide tabloul. Peste câteva săptămâni, operatorul de distribuție se uită la dosarul de prosumator și nu racordează: branșament monofazat cu puterea aprobată depășită, tablou fără loc de întreruptor, priză de pământ care nu trece buletinul PRAM. Panourile sunt deja pe acoperiș.",
      },
      { t: "h2", text: "Prosumator înseamnă racord, nu doar acoperiș" },
      {
        t: "p",
        text: "Nu puneți doar module pe o șarpantă. Schimbați legătura cu rețeaua. Operatorul nu citește broșura. Se uită la avizul tehnic de racordare, la puterea aprobată, la numărul de faze, la contor și la faptul că instalația din teren este cea din proiect.",
      },
      {
        t: "p",
        text: "Ordinea reală este asta. Înainte de lucrări cereți un ATR care acoperă și producția, nu doar consumul vechi. În ATR stau puterea și condițiile. Proiectul — memoriu, schemă monofilară, tablou — trebuie să fie același lucru, nu o variantă mai frumoasă. După execuție vin măsurătorile, operatorul montează contorul bidirecțional, și abia apoi certificatul de racordare închide racordarea. Dosarul se blochează exact unde casa veche nu a fost văzută: tablou, branșament, priză de pământ.",
      },
      {
        t: "callout",
        text: "În Sibiu operatorul este DEER. În altă localitate este altul. Condițiile din ATR nu se copiază de la vecin. Se citesc pe avizul dumneavoastră, înainte de avansul pentru panouri.",
      },
      { t: "h2", text: "Ce este în tablou, când îl desfaci" },
      {
        t: "ul",
        items: [
          "Siguranțe fuzibile, riglete arse, zero loc pe șină. Invertorul are nevoie de întreruptor propriu. Dacă ușa nu se închide cu el montat, nu este înghesuială acceptabilă: este tablou nou sau un cofret suplimentar legat corect. Asta se desenează înainte, nu se improviză în pod.",
          "Aluminiu din anii ’70–’80, cleme oxidate, conductori care s-au încălzit deja la aragaz. Un invertor împinge curent ore în șir, nu un vârf de câteva minute. Pe aluminiu oxidat, îmbinarea cedează. „Merge și așa“ nu este o soluție de racordare.",
          "Niciun loc pentru contorul cerut de operator, pentru transformatoare de curent sau pentru descărcătoare. La puterile la care măsura se face prin transformatoare de curent, clemele nu se lipesc de capac. Descărcătorul de pe partea de curent alternativ stă în tablou, cu legătură scurtă la pământ. Fără șină și fără PE, nu ai unde să-l pui. Pe curent continuu, descărcătorul ține de invertor și de stringuri — și tot trebuie să încapă undeva, nu în buzunarul ofertantului.",
          "Priză de pământ lipsă sau mâncată. La casă veche găsim un țăruș ruginit sau, mai rău, o sârmă verde-galben care se oprește în tencuială. Buletinul PRAM măsoară rezistența prizei, continuitatea PE, izolația și declanșarea diferențialului. Fără electrod, sau dacă PE nu ajunge la invertor și la descărcător, buletinul nu iese și operatorul nu închide racordarea. Nu există o valoare unică în ohmi pentru orice casă: o stabilește proiectul, după schema de protecție. Fără electrod nu ai ce măsura.",
          "Diferențial lipsă, sau un diferențial tip AC pus pe toată casa. Invertorul produce curenți de fugă. Manualul spune ce protecție acceptă — de regulă tip A, la unele echipamente tip B. Un tip AC vechi fie nu vede defectul, fie declanșează fără motiv, și apoi cineva îl șuntează. NP-I7 cere protecție diferențială pe circuitele de persoane. Circuitul invertorului se protejează cum spun proiectul și manualul, nu cu ce a mai rămas pe șină.",
          "Proiectul care desenează doar stringurile și scrie „tabloul existent se păstrează“, fără ca cineva să fi deschis ușa. NP-I7 acoperă secțiunile, protecțiile, împământarea și felul în care instalația nouă se leagă de cea veche. O ștampilă pe un memoriu care nu a văzut tabloul nu este proiect.",
        ],
      },
      { t: "h2", text: "Puterea din ATR nu se negociază în ofertă" },
      {
        t: "p",
        text: "Pe certificatul de racordare vechi, sau pe factură, scrie ce v-a aprobat operatorul pentru consum: putere și monofazat sau trifazat. ATR-ul de prosumator nu vă mărește singur puterea și nu vă trece dintr-o fază în trei. Dacă invertorul, casa și o eventuală stație de încărcare depășesc puterea aprobată, sau dacă operatorul nu acceptă injecția pe branșamentul monofazat pe care îl aveți, urmează spor de putere sau trecere la trifazat. Asta este branșament nou, cu aviz, nu o punte în tablou.",
      },
      {
        t: "p",
        text: "Invertorul se alege după puterea și fazele din ATR, nu invers. Cine cumpără întâi echipamentul și abia apoi întreabă operatorul plătește de două ori: o dată panourile, a doua oară branșamentul pe care oferta nu-l avea în preț.",
      },
      { t: "h2", text: "Cine semnează, ca dosarul să treacă" },
      {
        t: "p",
        text: "Operatorul verifică coerența. Putere și faze ca în ATR, schemă, protecții, punct de măsură, buletin PRAM, invertorul din dosar și nu altul. Nu este obligat să inventeze o soluție pentru un tablou cu siguranțe din 1978. Proiectarea o face cineva cu atestat ANRE tip A, pe ce este în perete, nu pe o poză de pe internet. Execuția o face cineva cu atestat ANRE tip B, aceeași documentație, nu varianta stabilită la telefon după ce panourile au ajuns.",
      },
      {
        t: "p",
        text: "Mayer E-Concept, în Sibiu, are ambele atestate, A pentru proiectare și B pentru execuție, și este certificată ISO 9001:2015. În Sibiu și împrejurimi executăm și instalația, inclusiv fotovoltaice și wallbox. Atestatul dă dreptul. ISO nu ține loc de măsurătoare. Nici unul nu înlocuiește tabloul deschis înainte de contract.",
      },
      { t: "h2", text: "Cinci verificări înainte de avans" },
      {
        t: "ul",
        items: [
          "1. Fotografiați tabloul deschis, contorul și branșamentul. Notați monofazat sau trifazat.",
          "2. Scoateți puterea aprobată din certificatul de racordare sau din factură. Puneți lângă ea puterea invertorului din ofertă. Dacă a doua este mai mare, întâi spor de putere.",
          "3. Uitați-vă la conductori: cupru sau aluminiu, cleme înnegrite, loc liber pe șină pentru întreruptorul invertorului și pentru un descărcător.",
          "4. Căutați priza de pământ. Dacă nimeni nu poate arăta electrodul și bara de PE, buletinul PRAM nu are ce confirma.",
          "5. Cereți ca proiectul, făcut de un proiectant cu atestat ANRE tip A, să spună în scris: tabloul se păstrează, se completează sau se înlocuiește. Înainte de comanda de panouri. Execuția o face cineva cu atestat tip B.",
        ],
      },
      {
        t: "p",
        text: "Cine are aceste cinci răspunsuri înainte de avans știe dacă tabloul este o completare sau cheltuiala care lipsea din ofertă. Consultanța inițială este fără obligații. Tabloul îl deschidem înainte să apară în deviz ca „existent, corespunzător“.",
      },
      { t: "h2", text: "Întrebări frecvente" },
      { t: "h3", text: "Trebuie schimbat tabloul electric vechi când instalez panouri fotovoltaice?" },
      {
        t: "p",
        text: "Nu întotdeauna. Se schimbă când nu are loc pentru întreruptorul invertorului, pentru descărcător și pentru măsura cerută de operator, când conductorii sunt de aluminiu oxidat sau subdimensionați pentru un curent care circulă ore în șir, sau când schema nu permite protecția diferențială cerută. Dacă tabloul are șină liberă, conductori de cupru sănătoși și o priză de pământ reală, de multe ori se completează. Concluzia se dă cu ușa deschisă, nu din ofertă.",
      },
      { t: "h3", text: "Ce verifică operatorul de distribuție la dosarul de prosumator?" },
      {
        t: "p",
        text: "Concordanța cu ATR-ul: puterea aprobată, monofazat sau trifazat, punctul de delimitare, schema monofilară, protecțiile, contorul — de regulă bidirecțional —, datele invertorului și măsurătorile, inclusiv buletinul PRAM. Certificatul de racordare vine după execuție și după montarea contorului. Ce este în dosar și nu se potrivește cu ce este în perete se întoarce.",
      },
      { t: "h3", text: "Când este nevoie de spor de putere sau trecere de la monofazat la trifazat?" },
      {
        t: "p",
        text: "Când puterea invertorului sau a instalației depășește puterea aprobată în ATR și în certificatul de racordare existente, sau când condițiile operatorului nu acceptă injecția pe branșamentul monofazat pe care îl aveți. Sporul de putere și trecerea la trifazat sunt o lucrare de branșament, cu aviz, nu o punte în tablou. Se cer înainte de alegerea invertorului.",
      },
      { t: "h3", text: "De ce contează priza de pământ și buletinul PRAM pentru fotovoltaice?" },
      {
        t: "p",
        text: "Descărcătorul și carcasa invertorului descarcă defectul în pământ. Buletinul PRAM măsoară rezistența prizei, continuitatea PE, izolația și declanșarea diferențialului. Fără electrod, sau cu PE întrerupt între tablou și invertor, buletinul nu iese, iar operatorul nu finalizează racordarea. Valoarea admisă nu este un număr universal: o stabilește proiectul, după schema de protecție. Lipsa prizei se vede și fără aparat.",
      },
    ],
  },
  {
    slug: "proiectare-instalatii-electrice",
    title: "Proiectare instalații electrice — Ce trebuie să știi?",
    date: "18 octombrie 2024",
    category: "Blog",
    excerpt:
      "De ce este important să alegi un proiectant certificat? Legislația în domeniul construcțiilor impune respectarea unor standarde stricte. Descoperă pașii esențiali și ce înseamnă un proiect electric bine realizat.",
    img: "/uploads/blog-general.jpg",
    readMin: 6,
    blocks: [
      {
        t: "p",
        text: "Proiectarea instalațiilor electrice reprezintă fundația oricărei construcții moderne. Indiferent că vorbim de o casă, un bloc de apartamente sau o clădire comercială, un proiect electric bine realizat garantează siguranța ocupanților, eficiența energetică și conformitatea cu legislația în vigoare.",
      },
      { t: "h2", text: "Ce înseamnă proiectarea instalațiilor electrice?" },
      {
        t: "p",
        text: "Proiectarea instalațiilor electrice cuprinde întregul ansamblu de documente tehnice necesare pentru realizarea sistemului electric al unei clădiri: planuri de amplasare a corpurilor de iluminat, trasee de cabluri, scheme electrice, calcule de dimensionare, memorii tehnice și liste de materiale.",
      },
      {
        t: "p",
        text: "Un proiect electric complet include minimum: schema monofilară a tabloului de distribuție, planul de iluminat, planul de prize și circuite, planul branșamentului electric și, după caz, proiectul de instalații de protecție (paratrăsnet, împământare).",
      },
      { t: "h2", text: "Etapele unui proiect electric" },
      {
        t: "ul",
        items: [
          "Faza SF — studiu de fezabilitate",
          "Faza DTAC — documentația tehnică pentru autorizarea construirii",
          "Faza PTh+DE — proiect tehnic de execuție și detalii de execuție",
          "Documentație pentru obținerea avizelor (DEER, DSP, ISU etc.)",
          "Asistență tehnică pe șantier",
        ],
      },
      { t: "h2", text: "Standarde și legislație aplicabilă" },
      {
        t: "p",
        text: "În România, proiectarea instalațiilor electrice trebuie să respecte normativele NTE 007/08/00 și I7/2011 (Normativul pentru proiectarea și executarea instalațiilor electrice cu tensiuni până la 1000 V c.a.). Suplimentar, standardele SR EN 60364 stabilesc cerințele europene armonizate.",
      },
      {
        t: "callout",
        text: "Proiectantul de instalații electrice trebuie să fie atestat ANRE și înscris în Registrul Urbaniștilor sau la Ordinul Arhitecților, în funcție de tipul proiectului.",
      },
      { t: "h2", text: "De ce este important un proiectant certificat?" },
      {
        t: "p",
        text: "Legislația impune că orice branșament sau instalație electrică nouă trebuie realizată pe baza unui proiect semnat de un inginer atestat. Un proiect realizat fără respectarea normelor poate duce la refuzul recepției lucrării, amenzi sau, în cazuri grave, accidente electrice.",
      },
      {
        t: "ul",
        items: [
          "Garantează conformitatea cu normativele în vigoare",
          "Previne supraîncărcările și pericolele de incendiu",
          "Asigură o distribuție eficientă a energiei electrice",
          "Facilitează obținerea autorizațiilor și avizelor",
          "Reduce costurile de întreținere pe termen lung",
        ],
      },
      { t: "h2", text: "Greșeli comune de evitat" },
      {
        t: "p",
        text: 'Una dintre cele mai frecvente greșeli este realizarea instalației fără proiect sau pe baza unor „schițe" informale. O altă problemă comună este subdimensionarea cablurilor și a siguranțelor, care poate genera avarii costisitoare sau incendii.',
      },
      {
        t: "p",
        text: "De asemenea, lipsa unui proiect de împământare și paratrăsnet la clădirile care necesită aceste sisteme reprezintă atât un risc de securitate, cât și o neconformitate legală.",
      },
      { t: "h2", text: "Concluzie" },
      {
        t: "p",
        text: "Investiția într-un proiect electric profesionist realizat de un inginer atestat nu este un cost suplimentar — este o garanție că instalația va funcționa în siguranță pentru zeci de ani. La Mayer E-Concept, realizăm proiecte complete pentru construcții rezidențiale și comerciale, cu respectarea tuturor normativelor în vigoare.",
      },
    ],
  },
  {
    slug: "avantajele-colaborarii-cu-un-proiectant-local",
    title: "Avantajele colaborării cu un proiectant local",
    date: "9 decembrie 2024",
    category: "Sfaturi",
    excerpt:
      "Dacă proiectul tău se desfășoară într-o zonă specifică, cum ar fi Sibiu, este util să colaborezi cu un specialist în proiectare instalații electrice. Un proiectant local cunoaște bine specificațiile regiunii, furnizorii locali de materiale și condițiile de execuție.",
    img: "/uploads/blog-sfaturi.jpg",
    readMin: 5,
    blocks: [
      {
        t: "p",
        text: "Dacă proiectul tău se desfășoară într-o zonă specifică, cum ar fi Sibiu, este util să colaborezi cu un specialist în proiectare instalații electrice din aceeași regiune. Un proiectant local cunoaște bine specificațiile zonei, furnizorii locali de materiale și condițiile specifice de instalare, ceea ce poate reduce semnificativ costurile și timpul de execuție.",
      },
      {
        t: "h2",
        text: "Cunoașterea specificului local — un avantaj real",
      },
      {
        t: "p",
        text: "Fiecare regiune din România are particularitățile sale: operatorul de distribuție (în Sibiu este DEER — Distribuție Energie Electrică România, din grupul Electrica), normele locale de avizare, condițiile de teren și chiar practicile constructive locale. Un proiectant care activează în Sibiu știe deja cum să pregătească documentația pentru avizul DEER, ce termene sunt realiste și care sunt cerințele specifice ale inspectoratelor locale.",
      },
      { t: "h2", text: "Disponibilitate și comunicare" },
      {
        t: "p",
        text: "Colaborarea cu un proiectant local înseamnă posibilitatea de a programa întâlniri față în față, vizite pe șantier și consultații rapide. Comunicarea directă reduce riscul de neînțelegeri și permite ajustări rapide pe parcursul proiectului.",
      },
      {
        t: "callout",
        text: "Un proiectant local poate vizita șantierul și poate verifica condițiile reale, adaptând proiectul la specificul construcției — detaliu imposibil de gestionat de la distanță.",
      },
      { t: "h2", text: "Rețeaua locală de furnizori și executanți" },
      {
        t: "p",
        text: "Un proiectant cu experiență în zona Sibiu cunoaște distribuitorii locali de materiale electrice, know-how-ul constructorilor locali și poate recomanda electricieni verificați pentru execuție. Această rețea se traduce în economii de timp și costuri pentru beneficiar.",
      },
      {
        t: "ul",
        items: [
          "Acces rapid la furnizorii locali de materiale la prețuri competitive",
          "Recomandări de echipe de execuție verificate și cunoscute",
          "Cunoașterea timpilor reali de livrare și aprovizionare din zonă",
          "Relație directă cu operatorul de distribuție pentru avizare rapidă",
        ],
      },
      { t: "h2", text: "Asistență tehnică pe șantier" },
      {
        t: "p",
        text: "Asistența tehnică din partea proiectantului este obligatorie legal în fazele importante ale execuției. Un proiectant local poate fi prezent la faza de traseu, la verificarea montajului tabloului de distribuție și la recepția lucrărilor, fără costuri suplimentare de deplasare.",
      },
      { t: "h2", text: "Concluzie" },
      {
        t: "p",
        text: "Alegerea unui proiectant local pentru instalații electrice nu înseamnă un compromis față de calitate — dimpotrivă, poate adăuga valoare reală prin cunoașterea contextului local, disponibilitate și eficiență. Dacă proiectul tău se află în Sibiu sau în zona Transilvaniei, echipa Mayer E-Concept este la dispoziția ta pentru o consultanță gratuită.",
      },
    ],
  },
  {
    slug: "cum-sa-gasesti-un-proiectant-de-instalatii-electrice-potrivit",
    title: "Cum să găsești un proiectant de instalații electrice potrivit?",
    date: "9 decembrie 2024",
    category: "Ghid",
    excerpt:
      "Alegerea unui proiectant certificat este esențială. În România, legislația impune respectarea unor standarde stricte pentru instalațiile electrice. Un proiectant de calitate garantează conformitatea, siguranța și eficiența energetică a proiectului tău.",
    img: "/uploads/blog-ghid.jpg",
    readMin: 7,
    blocks: [
      {
        t: "p",
        text: "Alegerea proiectantului de instalații electrice este una dintre deciziile cheie în orice proiect de construcție sau renovare. Un proiectant calificat nu doar că desenează scheme — el garantează siguranța instalației, conformitatea cu normele în vigoare și eficiența energetică a clădirii tale.",
      },
      { t: "h2", text: "1. Verifică atestările și certificările" },
      {
        t: "p",
        text: "În România, proiectantul de instalații electrice trebuie să fie atestat de ANRE (Autoritatea Națională de Reglementare în domeniul Energiei) pentru proiectare. Verifică dacă proiectantul este înscris în registrul public ANRE și dacă atestatul este valabil.",
      },
      {
        t: "ul",
        items: [
          "Atestat ANRE tip A (proiectare instalații electrice)",
          "Înscrierea în registrul public pe site-ul ANRE",
          "Certificare ISO 9001 — semnalează procese de calitate verificate",
          "Membru al asociațiilor profesionale (AIIR, AGIR etc.)",
        ],
      },
      { t: "h2", text: "2. Analizează experiența și portofoliul" },
      {
        t: "p",
        text: "Experiența în tipul de proiect dorit contează enorm. Un proiectant specializat în construcții rezidențiale poate să nu aibă expertiza necesară pentru o clădire industrială sau un spațiu comercial cu cerințe speciale. Cere exemple de proiecte similare și referințe de la beneficiari anteriori.",
      },
      {
        t: "callout",
        text: "Întreabă proiectantul câte proiecte similare cu al tău a realizat în ultimii 3 ani. Experiența recentă în tipul de construcție dorit este mai valoroasă decât experiența generală de decenii.",
      },
      { t: "h2", text: "3. Evaluează capacitatea de comunicare" },
      {
        t: "p",
        text: "Un proiectant bun trebuie să fie capabil să explice soluțiile tehnice în termeni accesibili, să răspundă prompt la întrebări și să fie transparent în privința costurilor și termenelor. Prima întâlnire sau consultanță gratuită îți oferă o imagine clară asupra stilului de colaborare.",
      },
      { t: "h2", text: "4. Înțelege ce include oferta" },
      {
        t: "p",
        text: "Înainte de a semna contractul, asigură-te că știi exact ce livrează proiectantul: câte planuri, ce faze (SF, DTAC, PTh+DE), dacă include memoriu tehnic, liste de cantități și asistență tehnică pe șantier. Ofertele aparent mai ieftine pot ascunde costuri suplimentare pentru fiecare modificare.",
      },
      {
        t: "ul",
        items: [
          "Plan de iluminat și prize (toate etajele)",
          "Schema electrică a tabloului de distribuție",
          "Plan branșament electric",
          "Proiect împământare și paratrăsnet (dacă e necesar)",
          "Memoriu tehnic și liste de materiale",
          "Asistență tehnică pe faze de execuție",
        ],
      },
      { t: "h2", text: "5. Raportul calitate-preț" },
      {
        t: "p",
        text: "Costul unui proiect electric variază în funcție de suprafața construcției, complexitatea instalației și zona geografică. Un proiect prea ieftin poate semnala lipsă de experiență sau utilizarea unor șabloane neadaptate la specificul construcției tale.",
      },
      { t: "h2", text: "Ce să eviți" },
      {
        t: "ul",
        items: [
          "Proiectanți fără atestat ANRE valid",
          "Lipsa unui contract scris cu livrabile clare",
          "Proiectanți care refuză vizita pe șantier",
          "Oferte fără detalierea fazelor și livrabilelor",
          "Proiectanți care promit termene irealist de scurte",
        ],
      },
      { t: "h2", text: "Concluzie" },
      {
        t: "p",
        text: "Găsirea proiectantului potrivit necesită timp, dar investiția merită. Un proiect electric bine realizat înseamnă economii pe termen lung, siguranță pentru locuitorii clădirii și zero probleme la recepție sau la inspecțiile autorităților. Mayer E-Concept oferă consultanță gratuită pentru a înțelege nevoile proiectului tău înainte de a propune o soluție.",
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
      locale: "ro_RO",
      siteName: "Mayer E-Concept",
      ...(post.dateISO ? { publishedTime: post.dateISO } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.excerpt,
      images: [`${baseUrl}${post.img}`],
    },
  };
}

export default async function BlogPostPage({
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
      <SiteHeader />
      <main>
        {/* Hero */}
        <section
          style={{
            position: "relative",
            background: "#0C4244",
            overflow: "hidden",
          }}
        >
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
                Acasă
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
                · {post.readMin} min citire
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
            {post.updated ? (
              <p
                style={{
                  fontFamily: "var(--font-plex-mono)",
                  fontSize: 13,
                  color: "rgba(169,201,204,0.7)",
                  marginTop: 16,
                  marginBottom: 0,
                }}
              >
                {post.updated}
              </p>
            ) : null}
          </div>
        </section>

        {/* Featured image */}
        <div style={{ background: "#0A2E3A", lineHeight: 0 }}>
          <div style={{ maxWidth: "1240px", margin: "0 auto", padding: "0 clamp(20px, 5vw, 60px)" }}>
            <div
              style={{
                borderRadius: "0 0 12px 12px",
                overflow: "hidden",
                aspectRatio: "21/8",
                maxHeight: 420,
              }}
            >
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
            className="article-layout"
          >
            <style>{`
              @media (max-width: 900px) {
                .article-layout { grid-template-columns: minmax(0, 1fr) !important; }
                .article-layout article { min-width: 0; max-width: 100%; }
              }
            `}</style>

            {/* Main article */}
            <article style={{ minWidth: 0, maxWidth: "100%" }}>
              {post.blocks.map((block, i) => {
                if (block.t === "p") {
                  return (
                    <p
                      key={i}
                      style={{
                        fontFamily: "var(--font-barlow)",
                        fontSize: "clamp(15px, 1.1vw, 17px)",
                        lineHeight: 1.75,
                        color: "#A9C9CC",
                        marginBottom: 24,
                      }}
                    >
                      <RichText text={block.text} />
                    </p>
                  );
                }
                if (block.t === "h2") {
                  return (
                    <h2
                      key={i}
                      style={{
                        fontFamily: "var(--font-barlow)",
                        fontSize: "clamp(20px, 1.8vw, 26px)",
                        fontWeight: 700,
                        letterSpacing: "-0.015em",
                        color: "#F2FBFC",
                        marginTop: 48,
                        marginBottom: 16,
                      }}
                    >
                      {block.text}
                    </h2>
                  );
                }
                if (block.t === "h3") {
                  return (
                    <h3
                      key={i}
                      style={{
                        fontFamily: "var(--font-barlow)",
                        fontSize: "clamp(17px, 1.4vw, 20px)",
                        fontWeight: 700,
                        color: "#F2FBFC",
                        marginTop: 32,
                        marginBottom: 12,
                      }}
                    >
                      {block.text}
                    </h3>
                  );
                }
                if (block.t === "ul") {
                  return (
                    <ul
                      key={i}
                      style={{
                        paddingLeft: 0,
                        listStyle: "none",
                        marginBottom: 24,
                      }}
                    >
                      {block.items.map((item, j) => (
                        <li
                          key={j}
                          style={{
                            fontFamily: "var(--font-barlow)",
                            fontSize: "clamp(14px, 1.05vw, 16px)",
                            lineHeight: 1.65,
                            color: "#A9C9CC",
                            paddingLeft: 24,
                            marginBottom: 10,
                            position: "relative",
                          }}
                        >
                          <span
                            style={{
                              position: "absolute",
                              left: 0,
                              top: "0.55em",
                              width: 6,
                              height: 6,
                              borderRadius: "50%",
                              background: "#5AC9D4",
                              display: "inline-block",
                            }}
                          />
                          <RichText text={item} />
                        </li>
                      ))}
                    </ul>
                  );
                }
                if (block.t === "callout") {
                  return (
                    <div
                      key={i}
                      style={{
                        background: "rgba(143,224,232,0.07)",
                        borderLeft: "3px solid #8FE0E8",
                        borderRadius: "0 8px 8px 0",
                        padding: "16px 20px",
                        marginBottom: 24,
                        marginTop: 8,
                      }}
                    >
                      <p
                        style={{
                          fontFamily: "var(--font-barlow)",
                          fontSize: "clamp(14px, 1.05vw, 16px)",
                          lineHeight: 1.65,
                          color: "#8FE0E8",
                          fontStyle: "italic",
                          margin: 0,
                        }}
                      >
                        <RichText text={block.text} />
                      </p>
                    </div>
                  );
                }
                if (block.t === "table") {
                  return (
                    <div key={i} style={{ overflowX: "auto", maxWidth: "100%", marginBottom: 28 }}>
                      <table
                        style={{
                          width: "100%",
                          borderCollapse: "collapse",
                          fontFamily: "var(--font-barlow)",
                          fontSize: "clamp(13px, 1vw, 15px)",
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
                                  verticalAlign: "top",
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
                                    lineHeight: 1.5,
                                  }}
                                >
                                  <RichText text={cell} />
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  );
                }
                if (block.t === "figure") {
                  return (
                    <figure key={i} style={{ margin: "8px 0 28px" }}>
                      <Image
                        src={block.src}
                        alt={block.alt}
                        width={1240}
                        height={700}
                        style={{ width: "100%", height: "auto", display: "block", borderRadius: 8 }}
                      />
                      <figcaption
                        style={{
                          fontFamily: "var(--font-barlow)",
                          fontSize: 13,
                          lineHeight: 1.5,
                          color: "#7FA2A6",
                          marginTop: 10,
                        }}
                      >
                        {block.caption}
                      </figcaption>
                    </figure>
                  );
                }
                return null;
              })}

              {/* Author */}
              <div
                style={{
                  marginTop: 56,
                  paddingTop: 32,
                  borderTop: "1px solid rgba(143,224,232,0.12)",
                  display: "flex",
                  alignItems: "center",
                  gap: 16,
                }}
              >
                <div
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: "50%",
                    background: "#8FE0E8",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  <span style={{ fontFamily: "var(--font-sans)", fontSize: 16, fontWeight: 700, color: "#072327" }}>
                    M
                  </span>
                </div>
                <div>
                  <p style={{ fontFamily: "var(--font-barlow)", fontSize: 13, fontWeight: 700, color: "#F2FBFC", margin: 0 }}>
                    Mayer E-Concept
                  </p>
                  <p style={{ fontFamily: "var(--font-barlow)", fontSize: 12, color: "#7FA2A6", margin: "2px 0 0" }}>
                    Proiectare instalații electrice · Sibiu & Germania
                  </p>
                </div>
              </div>
            </article>

            {/* Sidebar */}
            <aside>
              {/* Back to blog */}
              <div
                style={{
                  background: "#155B5C",
                  border: "1px solid rgba(143,224,232,0.12)",
                  borderRadius: 12,
                  padding: "24px 24px 20px",
                  marginBottom: 24,
                }}
              >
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
                  Înapoi la Blog
                </Link>
                <p
                  style={{
                    fontFamily: "var(--font-barlow)",
                    fontSize: 13,
                    lineHeight: 1.6,
                    color: "#7FA2A6",
                    margin: 0,
                  }}
                >
                  Publicat pe {post.date} · {post.readMin} min citire
                </p>
              </div>

              {/* Related posts */}
              {related.length > 0 && (
                <div
                  style={{
                    background: "#155B5C",
                    border: "1px solid rgba(143,224,232,0.12)",
                    borderRadius: 12,
                    padding: "24px",
                    marginBottom: 24,
                  }}
                >
                  <p
                    style={{
                      fontFamily: "var(--font-plex-mono)",
                      fontSize: "11px",
                      fontWeight: 700,
                      letterSpacing: "0.14em",
                      textTransform: "uppercase",
                      color: "#7FA2A6",
                      marginBottom: 16,
                    }}
                  >
                    Articole similare
                  </p>
                  <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                    {related.map((r) => (
                      <Link
                        key={r.slug}
                        href={`/blog/${r.slug}`}
                        style={{ textDecoration: "none" }}
                      >
                        <div
                          style={{
                            display: "grid",
                            gridTemplateColumns: "72px 1fr",
                            gap: 12,
                            alignItems: "start",
                          }}
                        >
                          <div style={{ borderRadius: 6, overflow: "hidden", aspectRatio: "1", flexShrink: 0 }}>
                            <Image
                              src={r.img}
                              alt={r.title}
                              width={72}
                              height={72}
                              style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                            />
                          </div>
                          <div>
                            <p
                              style={{
                                fontFamily: "var(--font-barlow)",
                                fontSize: 13,
                                fontWeight: 700,
                                color: "#F2FBFC",
                                lineHeight: 1.35,
                                margin: "0 0 4px",
                              }}
                            >
                              {r.title}
                            </p>
                            <p style={{ fontFamily: "var(--font-plex-mono)", fontSize: 11, color: "#7FA2A6", margin: 0 }}>
                              {r.date}
                            </p>
                          </div>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {/* CTA card */}
              <div
                style={{
                  background: "#155B5C",
                  borderRadius: 12,
                  padding: "28px 24px",
                }}
              >
                <p
                  style={{
                    fontFamily: "var(--font-barlow)",
                    fontSize: "15px",
                    fontWeight: 700,
                    color: "#F2FBFC",
                    lineHeight: 1.4,
                    marginBottom: 10,
                  }}
                >
                  Ai nevoie de un proiect electric?
                </p>
                <p
                  style={{
                    fontFamily: "var(--font-barlow)",
                    fontSize: 13,
                    lineHeight: 1.6,
                    color: "#A9C9CC",
                    marginBottom: 20,
                  }}
                >
                  Contactează-ne pentru o consultanță gratuită. Proiectăm instalații electrice pentru construcții rezidențiale și comerciale.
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
                  Contactează-ne
                </Link>
              </div>
            </aside>
          </div>
        </section>

        <ContactSection />
      </main>
      <SiteFooter />
    </>
  );
}
