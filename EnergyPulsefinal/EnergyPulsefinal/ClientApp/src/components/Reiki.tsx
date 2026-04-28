import * as React from 'react';
import { connect } from 'react-redux';
import { Collapse, Container, Navbar, NavbarBrand, NavbarToggler, NavItem, NavLink } from 'reactstrap';
import { Link } from 'react-router-dom';
import './NavMenu.css';
import Break from './myComponents/Break'

import ReikiExpert from '../components/myComponents/ReikiExpert'


class Reiki extends React.PureComponent {
    OReikiju() {
        var oreikiju = (document.getElementById("oreikiju") as HTMLParagraphElement);
        var ini = (document.getElementById("ini") as HTMLParagraphElement);
        var kla = (document.getElementById("kla") as HTMLParagraphElement);
        var kun = (document.getElementById("kun") as HTMLParagraphElement);
        var dalj = (document.getElementById("dalj") as HTMLParagraphElement);
        var kri = (document.getElementById("kri") as HTMLParagraphElement);

        var nazad = (document.getElementById("nazad") as HTMLParagraphElement);
        var textH = (document.getElementById("text-astro-h") as HTMLHeadingElement);
        var textP = (document.getElementById("text-astro-p") as HTMLParagraphElement);

        var lifec = (document.getElementById("reikis") as HTMLImageElement);
        lifec.src = "./img/klasicni.png"

        textH.innerHTML = "O REIKIJU";
        textP.innerHTML = "Reiki je metoda energetskog lečenja (najpoznatija metoda energetskog lečenja je bioenergija) i priznat je od strane "
            + " medicinskih autoriteta u svetu i kod nas.Poreklom je iz Japana i "
            + "koristi univerzalnu životnu energiju, za dobrobit onih koji je "
            + " koriste i za sveopšte dobro. "
            + " Sva živa bića su energetska bića.Ova energija se zove različito: či, "
            + "    prana, duša.Energija kruži našim telom sa ciljem da se nadje stanje "
            + "ravnoteže.Razvijeno je mnogo disciplina koje se bave tokovima "
            + "energije u našem telu i imaju za cilj da je ojačaju i uravnoteže: "
            + "Reiki, Tai Či, Či Gun, Feng Shui, meditacija, Yoga. "
            + " Deca instinktivno dolaze da ih majka zagrli kad su uplašena ili "
            + " povredjena, da se & quot; poljubi, da prodje & quot;.Svi smo rodjeni sa "
            + "sposobnošću da se regenerišemo i oporavimo.Moderan,  "
            + "način života, sa fokusom na materijalno, odvaja čoveka od "
            + " samog sebe, ne ostavlja mu vremena da dodje u kontakt sa svojim "
            + "unutrašnjim, energetskim bićem. "
            + "Mi imamo ogroman potencijal, ali, moramo da promenimoo "
            + "fokus.Reiki nije samo metoda lečenja, veći i metoda kojom se "
            + " postiže mentalni i duhovni rast.Reiki pomaže da se opustimo, "
            + " ispunjava nas energijom, smiruje.Reiki ubrzava prirodni "
            + " proces izlečenje i regneracije, detoksikuje telo, pomaže u "
            + " menjanju štetnih navika, jača samopouzdanje i intuiciju, pomaže u "
            + " postavljanju i ispunjenju ciljeva. "
            + " Nema ograničenja za Reiki energiju.Može da se koristi za "
            + "  poboljšanje emotivnih veza, na biljkama i životinjama, na poslu, za "
            + "  poboljšanje finasija, sa kristalima, za rešavanje konflikta, za "
            + " bolji rad tehnike i tehnologije, za prijatniji i ispunjeniji život. "
            + " Reiki energija može da se šalje kroz prostor i vreme. "

            + "Svako može da nauči umetnost Reikija.Nije potrebno nikakvo "
            + " medicinsko predznanje, nema postavljanja dijagnoza i propsivanje "
            + "lekova.Proces izlečenja ne zavisi od osobe koja usmerava Reiki "
            + " energiju; telo osobe koja prima Reiki samo rasporedjuje energiju "
            + "tamo gde je najpotrebnija.Pozitivni efekti Reikija manifestuju se i "
            + "kod osobe koja šalje i kod osobe koja prima Reiki energiju. "
            + " REIKI je pomoćni vid lečenja i obavezno treba i dalje sprovoditi "
            +" terapiju i životne navike propisanu od strane lekara ili drugih "
            +" medicinskih stručnjaka.";

        ini.style.display = "none";
        kla.style.display = "none";
        kun.style.display = "none";
        dalj.style.display = "none";
        kri.style.display = "none";
        oreikiju.style.display = "none";

        nazad.style.display = "block";
        textH.style.display = "block";
        textP.style.display = "block";
    }

    Inicijalizacija() {

        var oreikiju = (document.getElementById("oreikiju") as HTMLParagraphElement);
        var ini = (document.getElementById("ini") as HTMLParagraphElement);
        var kla = (document.getElementById("kla") as HTMLParagraphElement);
        var kun = (document.getElementById("kun") as HTMLParagraphElement);
        var dalj = (document.getElementById("dalj") as HTMLParagraphElement);
        var kri = (document.getElementById("kri") as HTMLParagraphElement);

        var nazad = (document.getElementById("nazad") as HTMLParagraphElement);
        var textH = (document.getElementById("text-astro-h") as HTMLHeadingElement);
        var textP = (document.getElementById("text-astro-p") as HTMLParagraphElement);

        var lifec = (document.getElementById("reikis") as HTMLImageElement);
        lifec.src = "./img/klasicni.png"

        textH.innerHTML = "INICIJACIJA";
        textP.innerHTML = "Inicijacija (na daljinu) u REIKI nivo I, II i III, "
                            + "REIKI na daljinu, "+ 
                            + "Meditacija - upoznaj svog REIKI vodiča";

        ini.style.display = "none";
        kla.style.display = "none";
        kun.style.display = "none";
        dalj.style.display = "none";
        kri.style.display = "none";
        oreikiju.style.display = "none";

        nazad.style.display = "block";
        textH.style.display = "block";
        textP.style.display = "block";
    }

    Klasicni() {

        var oreikiju = (document.getElementById("oreikiju") as HTMLParagraphElement);
        var ini = (document.getElementById("ini") as HTMLParagraphElement);
        var kla = (document.getElementById("kla") as HTMLParagraphElement);
        var kun = (document.getElementById("kun") as HTMLParagraphElement);
        var dalj = (document.getElementById("dalj") as HTMLParagraphElement);
        var kri = (document.getElementById("kri") as HTMLParagraphElement);

        var nazad = (document.getElementById("nazad") as HTMLParagraphElement);
        var textH = (document.getElementById("text-astro-h") as HTMLHeadingElement);
        var textP = (document.getElementById("text-astro-p") as HTMLParagraphElement);

        var lifec = (document.getElementById("reikis") as HTMLImageElement);
        lifec.src = "./img/klasicni.png"

        textH.innerHTML = "KLASICNI";
        textP.innerHTML = "";

        ini.style.display = "none";
        kla.style.display = "none";
        kun.style.display = "none";
        dalj.style.display = "none";
        kri.style.display = "none";
        oreikiju.style.display = "none";

        nazad.style.display = "block";
        textH.style.display = "block";
        textP.style.display = "block";
    }

    Kundalini() {

        var oreikiju = (document.getElementById("oreikiju") as HTMLParagraphElement);
        var ini = (document.getElementById("ini") as HTMLParagraphElement);
        var kla = (document.getElementById("kla") as HTMLParagraphElement);
        var kun = (document.getElementById("kun") as HTMLParagraphElement);
        var dalj = (document.getElementById("dalj") as HTMLParagraphElement);
        var kri = (document.getElementById("kri") as HTMLParagraphElement);

        var nazad = (document.getElementById("nazad") as HTMLParagraphElement);
        var textH = (document.getElementById("text-astro-h") as HTMLHeadingElement);
        var textP = (document.getElementById("text-astro-p") as HTMLParagraphElement);

        var lifec = (document.getElementById("reikis") as HTMLImageElement);
        lifec.src = "./img/kundalini.png"

        textH.innerHTML = "KUNDALINI";
        textP.innerHTML = "";

        ini.style.display = "none";
        kla.style.display = "none";
        kun.style.display = "none";
        dalj.style.display = "none";
        kri.style.display = "none";
        oreikiju.style.display = "none";

        nazad.style.display = "block";
        textH.style.display = "block";
        textP.style.display = "block";
    }

    Daljina() {

        var oreikiju = (document.getElementById("oreikiju") as HTMLParagraphElement);
        var ini = (document.getElementById("ini") as HTMLParagraphElement);
        var kla = (document.getElementById("kla") as HTMLParagraphElement);
        var kun = (document.getElementById("kun") as HTMLParagraphElement);
        var dalj = (document.getElementById("dalj") as HTMLParagraphElement);
        var kri = (document.getElementById("kri") as HTMLParagraphElement);

        var nazad = (document.getElementById("nazad") as HTMLParagraphElement);
        var textH = (document.getElementById("text-astro-h") as HTMLHeadingElement);
        var textP = (document.getElementById("text-astro-p") as HTMLParagraphElement);

        var lifec = (document.getElementById("reikis") as HTMLImageElement);
        lifec.src = "./img/daljina.png"

        textH.innerHTML = "NA DALJINU";
        textP.innerHTML = "";

        ini.style.display = "none";
        kla.style.display = "none";
        kun.style.display = "none";
        dalj.style.display = "none";
        kri.style.display = "none";
        oreikiju.style.display = "none";

        nazad.style.display = "block";
        textH.style.display = "block";
        textP.style.display = "block";
    }

    Kristali() {

        var oreikiju = (document.getElementById("oreikiju") as HTMLParagraphElement);
        var ini = (document.getElementById("ini") as HTMLParagraphElement);
        var kla = (document.getElementById("kla") as HTMLParagraphElement);
        var kun = (document.getElementById("kun") as HTMLParagraphElement);
        var dalj = (document.getElementById("dalj") as HTMLParagraphElement);
        var kri = (document.getElementById("kri") as HTMLParagraphElement);

        var nazad = (document.getElementById("nazad") as HTMLParagraphElement);
        var textH = (document.getElementById("text-astro-h") as HTMLHeadingElement);
        var textP = (document.getElementById("text-astro-p") as HTMLParagraphElement);

        var poruci = (document.getElementById("poruci") as HTMLHeadingElement);
        poruci.style.display = "block";

        textH.innerHTML = "KRISTALI";
        textP.innerHTML = "Svaki kristal ima svoju unutrašnju vibraciju, svoju posebnu energiju. Kombinacijom univerzalne životne REIKI energije i energije samog kristala dobija se moćno sredstvo za pomoć sebi i drugima."
        +" Kristali se vekovima koriste u svrhe lečenja, povećanja svesti, meditacije.Svaki kristal se posebno bira u zavisnosti od svojih svojstava i frekvecije. Ovo je jedinstvena prilika da naručite svoj poludragi kamen, koji"
        +"odgovara vašem horoskopskom znaku, ispunjen REIKI energijom. „Kad je učenik spreman, nadje se učitelj“ Budistička poslovica";

        var lifec = (document.getElementById("reikis") as HTMLImageElement);
        lifec.src = "./img/kristali.png"

        ini.style.display = "none";
        kla.style.display = "none";
        kun.style.display = "none";
        dalj.style.display = "none";
        kri.style.display = "none";
        oreikiju.style.display = "none";

        nazad.style.display = "block";
        textH.style.display = "block";
        textP.style.display = "block";
    }

    Nazad() {

        var oreikiju = (document.getElementById("oreikiju") as HTMLParagraphElement);
        var ini = (document.getElementById("ini") as HTMLParagraphElement);
        var kla = (document.getElementById("kla") as HTMLParagraphElement);
        var kun = (document.getElementById("kun") as HTMLParagraphElement);
        var dalj = (document.getElementById("dalj") as HTMLParagraphElement);
        var kri = (document.getElementById("kri") as HTMLParagraphElement);

        var nazad = (document.getElementById("nazad") as HTMLParagraphElement);
        var textH = (document.getElementById("text-astro-h") as HTMLHeadingElement);
        var textP = (document.getElementById("text-astro-p") as HTMLParagraphElement);

        var poruci = (document.getElementById("poruci") as HTMLHeadingElement);
        poruci.style.display = "none";

        kla.style.display = "block";
        oreikiju.style.display = "block";
        kun.style.display = "block";
        dalj.style.display = "block";
        kri.style.display = "block";
        ini.style.display = "block";

        nazad.style.display = "none";
        textH.style.display = "none";
        textP.style.display = "none";
    }

    public render() {
        return (
            <React.Fragment>
                <div className="row">
                    <div className="col-md-6 no-space">
                        <div className="dugmici-astro">
                            <p id="ini" className="dugm" onClick={this.Inicijalizacija}>INICIJALIZACIJA</p>
                            <p id="oreikiju" className="dugm" onClick={this.OReikiju}>O REIKIJU</p>
                            <p id="kla" className="dugm" onClick={this.Klasicni}>KLASICNI</p>
                            <p id="kun" className="dugm" onClick={this.Kundalini}>KUNDALINI</p>
                            <p id="dalj" className="dugm" onClick={this.Daljina}>NA DALJINU</p>
                            <p id="kri" className="dugm" onClick={this.Kristali}>KRISTALNI</p>
                            <div className="text-astro">
                                <h2 id="text-astro-h">Naslov</h2>
                                <p id="text-astro-p">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed
                                do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
                                enim ad minim veniam, quis nostrud exercitation ullamco laboris
                                nisi ut aliquip ex ea commodo consequat.
                                </p>
                            </div>
                            <Link to={`/Kristali`}>
                                <h4 id="poruci" className="readmore2">PORUČI KRISTAL </h4>
                            </Link>
                            <p id="nazad" className="dugm" onClick={this.Nazad}>NAZAD</p>
                            
                        </div>
                        <img src="./img/klasicni.png" className="img-response" id="reikis" />
                    </div>
                    <div className="col-md-6 no-space astrologija">
                        <ReikiExpert />
                        <Break />
                        <Break />
                    </div>
                    <Break />
                    <div className="white-fixed"></div>
                </div>
            </React.Fragment>
        );
    }

}

export default connect()(Reiki);