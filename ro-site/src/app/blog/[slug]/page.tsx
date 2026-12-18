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
  | { t: "callout"; text: string };

interface Post {
  slug: string;
  title: string;
  date: string;
  /** Dată ISO pentru JSON-LD Article și Open Graph. Doar când este cunoscută. */
  dateISO?: string;
  category: string;
  excerpt: string;
  img: string;
  readMin: number;
  blocks: Block[];
  /** FAQ vizibil, emis și ca FAQPage pentru motoarele de răspuns. */
  faqs?: { q: string; a: string }[];
}

const POSTS: Post[] = [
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
      images: [{ url: `${baseUrl}${post.img}`, width: 1200, height: 630, alt: post.title }],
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
                alt={post.title}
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
                .article-layout { grid-template-columns: 1fr !important; }
              }
            `}</style>

            {/* Main article */}
            <article>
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
                      {block.text}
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
                          {item}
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
                        {block.text}
                      </p>
                    </div>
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
