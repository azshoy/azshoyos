import {thesisUrl} from "./en.ts"
import type {ServicePage} from "./servicePages.ts"

// The text of the Finnish service pages (/fi/<slug>); see util/servicePages.ts.
//
// Every fact here is a translation of something the portfolio API or util/site.ts
// already says in English. When a number changes there, change it here too.
// No city or keyword variants: near-copies of these pages count as spam.

const languageAnswer = "Suomeksi tai englanniksi, kumpi tiimillenne sopii paremmin. Olemme Oulussa ja Helsingissä."

export const fiPages: ServicePage[] = [
  {
    lang: "fi",
    slug: "testiautomaatio",
    topic: "Test automation and quality assurance",
    name: "Testiautomaatio",
    title: "Testiautomaatio ja laadunvarmistus · az.sh",
    description: "Rakennamme Playwright-testit ja laatuportit, jotka ajetaan jokaiseen pull requestiin. Testiautomaatiota Oulusta ja Helsingistä.",
    h1: "Testiautomaatio, joka pysäyttää virheet ennen julkaisua",
    lede: "Rakennamme web-palveluunne automaattiset testit, jotka ajetaan jokaisen muutoksen yhteydessä. Kehittäjä näkee heti, jos jokin meni rikki, eikä asiakkaan tarvitse kertoa siitä.",
    sections: [
      {
        heading: "Milloin testiautomaatiosta on hyötyä",
        list: [
          "Julkaisua edeltää aina sama käsin tehtävä testauskierros, tai se jää kiireessä tekemättä.",
          "Korjaus yhdessä paikassa rikkoo jotain toisaalla, ja se huomataan vasta tuotannossa.",
          "Testejä on, mutta niihin ei luoteta: ne kaatuvat satunnaisesti tai niitä ei ajeta.",
          "Koodia syntyy nopeammin kuin sitä ehditään tarkistaa, esimerkiksi tekoälyn avulla.",
        ],
      },
      {
        heading: "Mitä teemme",
        list: [
          "Selaintestit Playwrightilla: lomakkeet, linkit, PDF-tiedostojen sisältö, rajapintakutsut ja sivujen vakaus.",
          "Yksikkö-, savu- ja rajapintatestit esimerkiksi Pytestillä ja Go-kielellä.",
          "Laatuportti CI-putkeen: muutosta ei yhdistetä, ennen kuin testit menevät läpi.",
          "Manuaalinen testaus ja virheraportit, joiden perusteella kehittäjä pääsee suoraan korjaamaan.",
          "Dokumentaatio, jonka avulla tiimi ylläpitää testejä itse.",
        ],
      },
      {
        heading: "Miten testit kannattaa jakaa",
        text: [
          "Kaikkea ei kannata ajaa joka kerta. Nopeat savutestit kehittäjä ajaa omalla koneellaan yhdellä komennolla. Pull requestissa ajetaan valittu joukko selaintestejä juuri sitä koodia vasten, jota ollaan yhdistämässä. Koko testisarja ajetaan yhdistämisen jälkeen julkaistua sivustoa vasten.",
          "Näin palaute tulee nopeasti, ja hitaammatkin testit ajetaan aina.",
        ],
      },
    ],
    proof: {
      heading: "Esimerkki: tiedot.info",
      text: [
        "Tiedot Yhtiöt Oy:n tiedot.info on autokaupan verkkopalvelu. Testattavana on kaksi koodivarastoa, noin 180 000 riviä koodia ja lähes 280 rajapintaa sekä useita ulkoisia integraatioita ja kieliversioita. Kun aloitimme, automaattista selaintarkistusta ei ollut.",
      ],
      list: [
        "Jokainen pull request käy nyt läpi automaattisen selaintarkistuksen ennen yhdistämistä.",
        "Olemme raportoineet työn aikana noin 90 virhettä.",
        "Testien ratkaisut ja niiden perustelut on dokumentoitu, jotta testit jäävät käyttöön työn päätyttyäkin.",
      ],
      source: {project: "Tiedotwebsitedesignandtestingqualityassurance"},
      linkLabel: "Lue koko referenssi (englanniksi)",
    },
    faq: [
      {q: "Voiko testiautomaation lisätä vanhaan järjestelmään?", a: "Voi. Selaintestit käyttävät palvelua samalla tavalla kuin ihminen, joten koodia ei tarvitse ensin kirjoittaa uusiksi. Myös tiedot.info-palvelussa selaintestit lisättiin olemassa olevaan koodiin."},
      {q: "Mistä kannattaa aloittaa?", a: "Niistä poluista, joiden rikkoutuminen maksaa eniten: kirjautuminen, tilaaminen, maksaminen tai laskutus. Muutama luotettava testi pull requestissa on hyödyllisempi kuin laaja testisarja, jota kukaan ei aja."},
      {q: "Kuka ylläpitää testejä työn jälkeen?", a: "Oma tiiminne. Testit ovat omassa koodivarastossanne, ja dokumentoimme, miten ne toimivat ja miksi ne on tehty niin."},
      {q: "Millä kielellä työskentelette?", a: languageAnswer},
    ],
  },
  {
    lang: "fi",
    slug: "ohjelmistokehitys",
    topic: "Fullstack product development",
    name: "Ohjelmistokehitys",
    title: "Ohjelmistokehitys Oulussa ja Helsingissä · az.sh",
    description: "Ohjelmistotalo Oulusta ja Helsingistä: SaaS-palvelut Go:lla, TypeScriptillä ja Next.js:llä, pilvi-infrastruktuuri ja käyttöliittymäsuunnittelu.",
    h1: "Ohjelmistokehitystä ensimmäisestä koodirivistä tuotantoon",
    lede: "Olemme ohjelmistotalo Oulusta ja Helsingistä. Suunnittelemme, rakennamme ja ylläpidämme verkkopalveluita: koko tuotteen tai sen osan, jolle omassa tiimissä ei ole tekijää.",
    sections: [
      {
        heading: "Milloin meistä on apua",
        list: [
          "Teillä on idea tai prototyyppi, ja siitä pitäisi tulla palvelu, josta asiakkaat maksavat.",
          "Palvelu on tuotannossa, mutta sen tekijä on lähtenyt tai aika ei riitä kehittämiseen.",
          "Käyttäjiä tai dataa on enemmän kuin nykyinen toteutus kestää.",
          "Tarvitsette tiimiin kokeneen tekijän, joka ottaa kokonaisuudesta vastuun.",
        ],
      },
      {
        heading: "Sovelluskehitys",
        text: [
          "Taustajärjestelmät teemme useimmiten Go:lla ja PostgreSQL:llä, käyttöliittymät TypeScriptillä, Reactilla ja Next.js:llä. Olemme tehneet reaaliaikaisia palveluita, ajastettuja taustatöitä, maksamisen ja verotuksen logiikkaa sekä integraatioita ulkoisiin rajapintoihin.",
        ],
      },
      {
        heading: "Pilvi ja DevOps",
        text: [
          "Infrastruktuuri kirjoitetaan koodiksi, joten ympäristön voi pystyttää uudelleen eikä se ole yhden ihmisen muistissa. Käytämme Kubernetesia ja Pulumia. Kehityshaaralle saa oman esikatseluympäristön, varmuuskopiot otetaan automaattisesti, ja lokeista ja mittareista näkee, mitä palvelussa tapahtuu.",
        ],
      },
      {
        heading: "Käyttöliittymä ja brändi",
        text: [
          "Samasta tiimistä saa myös suunnittelun: visuaalisen ilmeen, verkkosivut ja tuotteen käyttöliittymän. Tiedot Yhtiöt Oy:lle suunnittelimme logon, värit, typografian ja verkkosivut sekä yhtiön oman työkalun käyttöliittymän.",
        ],
      },
    ],
    proof: {
      heading: "Esimerkki: Huudot",
      text: [
        "Huudot on ajoneuvojen verkkohuutokauppa. Myyjä ilmoittaa tarkastetun ajoneuvon, ostajat huutavat reaaliajassa, ja palvelu hoitaa kaupan huudosta maksuun ja kuljetusarvioon asti.",
      ],
      list: [
        "Huudot päivittyvät reaaliajassa kaikille, jotka seuraavat samaa kohdetta.",
        "Arvonlisävero lasketaan Suomen ja EU:n sääntöjen mukaan, myös marginaaliverotuksessa ja ulkomaisille ostajille.",
        "Palvelu toimii suomalaisen UpCloudin Kubernetes-alustalla. Varmuuskopiot otetaan automaattisesti, ja tietokannan voi palauttaa haluttuun ajanhetkeen.",
      ],
      source: {project: "HuudotOnlineVehicleAuctionPlatform"},
      linkLabel: "Lue koko referenssi (englanniksi)",
    },
    faq: [
      {q: "Voitteko jatkaa järjestelmää, jonka joku muu on tehnyt?", a: "Voimme. Laajin referenssimme alkoi juuri niin: otimme haltuun tuotannossa olevan järjestelmän, jonka avaimista ja riippuvuuksista osaa ei ollut koskaan luovutettu asiakkaalle. Olemme vastanneet siitä vuodesta 2024."},
      {q: "Ketkä työn tekevät?", a: "Samat ihmiset, jotka näette tiimisivullamme. Kun projekti vaatii erityisosaamista, otamme mukaan asiantuntijoita verkostostamme."},
      {q: "Mitä ensimmäiseen viestiin kannattaa kirjoittaa?", a: "Mitä olette rakentamassa, missä vaiheessa se on (idea, kehityksessä vai tuotannossa) ja milloin tarvitsette apua. Valmista määrittelyä ei tarvita."},
      {q: "Millä kielellä työskentelette?", a: languageAnswer},
    ],
  },
  {
    lang: "fi",
    slug: "tekoalyavusteinen-ohjelmistokehitys",
    topic: "AI-assisted delivery and agent-ready software",
    name: "Tekoälyavusteinen ohjelmistokehitys",
    title: "Tekoälyavusteinen ohjelmistokehitys · az.sh",
    description: "Tekoälyagentit koodaavat, ihminen katselmoi ja automaattiset testit vahtivat. Autamme myös omaa tiimiänne ottamaan koodausagentit käyttöön.",
    h1: "Tekoäly koodaa, ihminen vastaa lopputuloksesta",
    lede: "Käytämme koodausagentteja joka päivä. Ihminen katselmoi muutokset, ja automaattiset tarkistukset ajetaan ennen kuin mitään julkaistaan. Teemme työn puolestanne tai autamme omaa tiimiänne pääsemään samaan.",
    sections: [
      {
        heading: "Milloin meistä on apua",
        list: [
          "Kehittäjät käyttävät jo tekoälyä, mutta yhteisiä pelisääntöjä ei ole.",
          "Agentti tuottaa koodia nopeasti, ja katselmoinnista on tullut pullonkaula.",
          "Agentti ei ymmärrä koodipohjaa, koska ohjeet ja testit puuttuvat.",
          "Haluatte, että tekoälyhaut ja -avustajat osaavat lukea verkkosivunne oikein.",
        ],
      },
      {
        heading: "Miten pidämme laadun hallinnassa",
        list: [
          "Agentti saa kirjalliset ohjeet: mitä koodissa saa muuttaa, mitä ei ja miten muutos tarkistetaan.",
          "Tyypitys, yksikkötestit, tuotantokäännös ja selaintarkistus ajetaan jokaiseen pull requestiin.",
          "Ihminen lukee muutoksen ja päättää, julkaistaanko se.",
          "Salaisuudet pidetään poissa koodivarastosta.",
        ],
      },
      {
        heading: "Mitä voimme tehdä teille",
        list: [
          "Kehitystyö koodausagenttien avulla omassa koodivarastossanne, teidän käytännöillänne.",
          "Koodipohjan valmistelu agenteille: AGENTS.md-ohjeet, dokumentaatio ja puuttuvat testit.",
          "Laatuportit CI-putkeen, jotta nopeampi tahti ei tuo lisää virheitä.",
          "Verkkosivut, joita tekoälyavustajat osaavat lukea: llms.txt, Markdown-versiot ja rakenteinen data.",
        ],
      },
    ],
    proof: {
      heading: "Esimerkki: tämä sivusto",
      text: [
        "azsh.fi on tehty näin, ja sen koodi on julkinen. Voitte katsoa itse, millaiset ohjeet agentti saa ja mitkä tarkistukset muutoksen on läpäistävä.",
      ],
      list: [
        "AGENTS.md kertoo agentille sivuston rakenteen, säännöt ja tarkistukset.",
        "Jokainen pull request tarkistetaan automaattisesti: tyypit, testit, tuotantokäännös ja se, mitä hakukoneet ja tekoälyavustajat sivuilta lukevat.",
        "Portfolion sivuista on Markdown-versio, ja llms.txt toimii sivuston hakemistona tekoälylle.",
      ],
      source: {url: "https://github.com/azshoy/azshoyos"},
      linkLabel: "Katso lähdekoodi GitHubissa",
    },
    faq: [
      {q: "Kuka vastaa tekoälyn kirjoittamasta koodista?", a: "Me vastaamme siitä, mitä toimitamme, kirjoittipa koodin ihminen tai agentti. Siksi ihminen katselmoi muutokset ja samat tarkistukset koskevat kaikkea koodia."},
      {q: "Näkeekö tekoälypalvelu koodimme?", a: "Koodausagentti lähettää käsittelemänsä koodin mallin tarjoajalle. Siksi työkaluista ja siitä, mitä niille saa näyttää, kannattaa sopia ennen aloitusta. Noudatamme teidän linjaustanne."},
      {q: "Voiko agentteja käyttää vanhassa koodipohjassa?", a: "Voi, mutta ensin kannattaa kirjoittaa ohjeet ja lisätä testit tärkeimpiin kohtiin. Ilman niitä kukaan ei huomaa, jos agentti rikkoo jotain."},
      {q: "Millä kielellä työskentelette?", a: languageAnswer},
    ],
  },
  {
    lang: "fi",
    slug: "sulautetut-jarjestelmat",
    twin: "embedded-systems",
    topic: "Embedded systems",
    name: "Sulautetut järjestelmät",
    title: "Sulautetut järjestelmät ja FPGA-suunnittelu · az.sh",
    description: "Sulautettujen järjestelmien ohjelmistokehitystä Oulusta: C ja C++, sulautettu Linux Yoctolla ja FPGA-suunnittelu VHDL:llä Xilinx/AMD-piireille.",
    h1: "Sulautetut järjestelmät ja FPGA-suunnittelu laitteesta pilveen",
    lede: "az.sh on ohjelmistotalo Oulusta ja Helsingistä. Teemme laitteenne ohjelmiston ja FPGA-logiikan: sulautetut ohjelmistot C:llä ja C++:lla, sulautetun Linuxin Yoctolla ja FPGA-suunnittelun VHDL:llä. Sama tiimi voi rakentaa myös laitteen taustajärjestelmän, käyttöliittymän ja testit.",
    sections: [
      {
        heading: "Milloin meistä on apua",
        list: [
          "Tuotteenne vaatii sulautettujen järjestelmien tai FPGA-suunnittelun osaamista, jota omassa tiimissä ei ole tai on liian vähän.",
          "FPGA on täynnä, tai sen toiminnan vaihtaminen vaatii koko järjestelmän uudelleenkäynnistyksen.",
          "Laitteen Linux-levykuvaa on vaikea rakentaa uudelleen, ja vain yksi ihminen osaa sen.",
          "Laite toimii, mutta siltä puuttuu vielä pilvipalvelu tai käyttöliittymä.",
        ],
      },
      {
        heading: "Sulautetut ohjelmistot C:llä ja C++:lla",
        text: ["Teemme laiteohjelmiston (firmware), joka ohjaa laitteistoa, ja sovellukset, jotka toimivat sen päällä. Voimme aloittaa alusta tai jatkaa koodia, jonka joku muu on kirjoittanut."],
      },
      {
        heading: "Sulautettu Linux Yoctolla",
        text: ["Rakennamme laitteen Linux-levykuvan Yoctolla: ytimen, kirjastot ja oman ohjelmistonne. Dokumentoimme työvaiheet, jotta tiiminne voi rakentaa levykuvan uudelleen ilman meitä. Voimme myös automatisoida sen käännöspalvelimelle."],
      },
      {
        heading: "FPGA-suunnittelu VHDL:llä",
        text: ["Suunnittelemme FPGA-logiikan VHDL:llä ja toteutamme sen Vivadolla Xilinx/AMD-piireille. Teemme myös osittaista uudelleenohjelmointia (partial reconfiguration, AMD:n nykyisellä nimellä Dynamic Function eXchange eli DFX): osa piiristä saa uuden logiikan, ja muu piiri jatkaa toimintaansa."],
      },
      {
        heading: "Testit ja ohjelmistot laitteen ympärille",
        list: [
          "Laiteohjelmiston automaattiset käännökset ja testit.",
          "Taustajärjestelmät Go-kielellä ja käyttöliittymät TypeScriptillä ja Reactilla.",
          "Pilvi-infrastruktuuri Kubernetesilla, koodina määriteltynä.",
        ],
      },
      {
        heading: "Ohjelmisto, FPGA vai oma piiri?",
        text: [
          "Prosessorilla ajettavaa ohjelmistoa on helpointa muuttaa. FPGA sopii työhön, johon prosessori on liian hidas, ja sen logiikkaa voi muuttaa myöhemminkin. Oma piiri (ASIC) kuluttaa samassa työssä yleensä vähemmän energiaa, mutta sen suunnittelu maksaa paljon enemmän eikä valmista piiriä voi enää muuttaa.",
          "Monessa tuotteessa näitä käytetään rinnakkain. Kannattaa päättää varhain, mitä tehdään ohjelmistolla ja mitä laitteistolla, koska työnjakoa on kallista muuttaa myöhemmin.",
        ],
      },
    ],
    proof: {
      heading: "Esimerkki: radion aaltomuoto vaihtuu sekunneissa",
      text: [
        "Ohjelmistoradion piti vaihtaa aaltomuotoa nopeasti niin, ettei kaikkia aaltomuotoja tarvitsisi pitää FPGA-piirillä yhtä aikaa. Visa Seppänen teki aiemmassa työssään, osana radiotuotteen kehitystä, toimivan kokeiluversion (proof of concept), jossa Xilinxin Zynq UltraScale+ -piiri ohjelmoidaan osittain uudelleen, ja kirjoitti aiheesta julkisen diplomityön (Oulun yliopisto, 2019).",
        "Tulokset ovat kehitysvaiheen testeistä, eivät valmiista tuotteesta:",
      ],
      list: [
        "Aaltomuoto vaihtui muutamassa sekunnissa. Aiemmissa versioissa koko järjestelmä piti käynnistää uudelleen, mikä saattoi kestää minuutteja.",
        "Kun aaltomuotoja oli kolme ja niistä kaksi käytössä yhtä aikaa, FPGA:n ohjelmointitiedostot veivät yhteensä 47 megatavua. Ilman osittaista uudelleenohjelmointia ne veivät 85 megatavua.",
        "Yhteys FPGA-piiriin säilyi vaihdon ajan. Vaihdettava aaltomuoto oli hetken poissa käytöstä.",
      ],
      source: {url: thesisUrl},
      linkLabel: "Lue diplomityö (Oulun yliopisto, englanniksi)",
    },
    person: {
      role: "Embedded",
      heading: "Kuka työn tekee",
      text: ["Sulautettujen järjestelmien asiantuntijamme on Visa Seppänen. Visa on työskennellyt laitteiden parissa vuodesta 2017 sekä tuoteyrityksissä että konsulttina:"],
      list: [
        "Radiolaitteet: FPGA-kehitystä ja tuotetestausta.",
        "Optiset mittalaitteet: kehitystyötä laitteistosta sitä ohjaavaan ohjelmistoon.",
        "Konsultointi: sulautettujen järjestelmien kehitystä asiakasyrityksille.",
        "Diplomi-insinööri, sulautetut järjestelmät, Oulun yliopisto.",
      ],
      linkLabel: "Visan profiili (englanniksi)",
    },
    faq: [
      {q: "Millä laitteistolla työskentelette?", a: "FPGA-kokemuksemme on AMD:n Xilinx-piireistä, kuten Zynq UltraScale+ -piiristä, jossa prosessorit ja FPGA ovat samalla piirillä. Jos käytätte jotain muuta, kertokaa mitä, niin sanomme suoraan, olemmeko oikeita tekijöitä."},
      {q: "Voitteko tulla mukaan käynnissä olevaan projektiin?", a: "Voimme. Otamme vastuun yhdestä osasta, kuten FPGA-logiikasta tai Yocto-ympäristöstä, tai työskentelemme osana omaa tiimiänne."},
      {q: "Mikä on hyvä ensimmäinen projekti?", a: "Pieni, selvästi rajattu työ, jonka tuloksen voitte tarkistaa itse. Esimerkiksi dokumentoitu Yocto-ympäristö, jota oma tiiminne osaa käyttää, yksi FPGA-lohko testeineen tai arvio siitä, mitä kannattaa tehdä ohjelmistolla ja mitä FPGA:lla. Sen jälkeen tiedätte, miten työskentelemme, ja voitte päättää jatkosta."},
      {q: "Voitteko tehdä myös laitteen pilvipalvelun?", a: "Voimme. Tiimimme rakentaa ja ylläpitää taustajärjestelmiä, käyttöliittymiä ja Kubernetes-ympäristöjä, esimerkiksi ajoneuvojen verkkohuutokauppa Huudoille. Laitteen ohjelmisto ja sen taustalla toimiva palvelu voivat tulla samalta tiimiltä."},
      {q: "Mitä ensimmäiseen viestiin kannattaa kirjoittaa?", a: "Mitä laite tekee, missä vaiheessa se on (idea, kehityksessä vai jo käytössä) ja milloin tarvitsette apua. Jos tiedätte prosessorin tai FPGA-piirin mallin, mainitkaa sekin. Valmista määrittelyä ei tarvita."},
      {q: "Millä kielellä työskentelette?", a: languageAnswer},
    ],
  },
]
