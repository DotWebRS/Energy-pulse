import * as React from 'react';
import { connect } from 'react-redux';
import { Link } from 'react-router-dom';
import { RouteComponentProps } from 'react-router';
import LifeCouchExpert from './myComponents/LifeCouchExpert';
import Break from './myComponents/Break';
import Paket from './myComponents/Paket';


class LifeCouch extends React.PureComponent {
    Paketi() {
        var paketi = (document.getElementById("paketi") as HTMLParagraphElement);
        var experti = (document.getElementById("experti") as HTMLParagraphElement);

        experti.style.display = "none";
        paketi.style.display = "block";
    }

     Meditacija() {

         var pak = (document.getElementById("pak") as HTMLParagraphElement);
         var med = (document.getElementById("med") as HTMLParagraphElement);
         var hip = (document.getElementById("hip") as HTMLParagraphElement);
         var nlp = (document.getElementById("nlp") as HTMLParagraphElement);

        var nazad = (document.getElementById("nazad") as HTMLParagraphElement);
        var textH = (document.getElementById("text-astro-h") as HTMLHeadingElement);
        var textP = (document.getElementById("text-astro-p") as HTMLParagraphElement);

         var lifec = (document.getElementById("lifec") as HTMLImageElement);
         lifec.src = "./img/meditation.png"

         textH.innerHTML = "Meditacija"
         textP.innerHTML = "";

         med.style.display = "none";
         hip.style.display = "none";
         nlp.style.display = "none";

        nazad.style.display = "block";
        textH.style.display = "block";
        textP.style.display = "block";
    }

    Hipnoza() {
        var med = (document.getElementById("med") as HTMLParagraphElement);
        var hip = (document.getElementById("hip") as HTMLParagraphElement);
        var nlp = (document.getElementById("nlp") as HTMLParagraphElement);

        var lifec = (document.getElementById("lifec") as HTMLImageElement);
        lifec.src = "./img/sat.png"

        var nazad = (document.getElementById("nazad") as HTMLParagraphElement);
        var textH = (document.getElementById("text-astro-h") as HTMLHeadingElement);
        var textP = (document.getElementById("text-astro-p") as HTMLParagraphElement);

        textH.innerHTML = "Hipnoza"
        textP.innerHTML = "Obično se ljudi zbune ili uplaše kad se pomene Hipnoza. "
            + "Hipnoza je u stvari samo jedan od nivoa opuštanja, relaksacije i taj "
            + "nivo može da bude različit.To je blaga promena nivoa svesti, slično "
            + "onom koje se dešava tokom meditacije.Ovakve promene nam se "
            + "dešavaju normalno u toku dana. "
            + "Hipnoza u praksi je potpuno drugačija od onoga što može da se vidi u "
            + "filmovima. "
            + "Hipnotičko stanje je SIGURNO mesto, hipnotisana osoba je sve "
            + "vreme IMA KONTROLU nad situacijom i NEĆE DA URADI ništa "
            + "što nije u skladu sa njenom ličnočću, njenim moralnim i etičkim "

            + "standardima(konkretno: hipnotisana osoba neće da opljačka banku, "
            + "niti će da ubije nekog) "

            + "Postoji mnogo tehnika u radu sa Hipnozom, ali je sigurno "
            + "najinteresantnija REGRESIJA. "
            + "Kao što samo ime kaže, regresija znači put unazad kroz vreme; preko "
            + "prošlih dogadjaja u ovom životu sve do dogadjaja u prošlim životima. "
            + "Tu u stvari tek počinje posao.Regresijom se otkriva problem u "
            + "prošlosti da bi se ispravila i poboljšala sadašnjost i budućnost."





        med.style.display = "none";
        hip.style.display = "none";
        nlp.style.display = "none";

        nazad.style.display = "block";
        textH.style.display = "block";
        textP.style.display = "block";
    }

    NLP() {
        var med = (document.getElementById("med") as HTMLParagraphElement);
        var hip = (document.getElementById("hip") as HTMLParagraphElement);
        var nlp = (document.getElementById("nlp") as HTMLParagraphElement);

        var lifec = (document.getElementById("lifec") as HTMLImageElement);
        lifec.src = "./img/books.png"


        var nazad = (document.getElementById("nazad") as HTMLParagraphElement);
        var textH = (document.getElementById("text-astro-h") as HTMLHeadingElement);
        var textP = (document.getElementById("text-astro-p") as HTMLParagraphElement);

        textH.innerHTML = "NLP"
        textP.innerHTML = "NLP je skraćenica od Neuro-Lingvističko-Programiranje.Neuro - odnosi se neurologiju i mozak.Lingvističko - na jezik i reči koje koristimo u komunikaciji.Programiranje - dolazi iz nauka koje se bave kompjuterom, odnosi se na ideju da su naše misli, osećanja slične kompjuterskom programu(softver)."
            + "Kada se ovaj program promeni, kao kada se promeni kompjuterski "
            + "softver, mi dobijamo pozitivne promene u svom životu.Ove pozitivne "
            + "promene ogledaju se u načinu mišljenja, pozitivnim emocijama i "
            + "pozitivnim akcijama. "
            + "Kako NLP može da pomogne ? "
            + "U rešavanju problema, jačanju kreativnosti, boljoj komunikaciji i "
            + "interakciji sa ljudima, pomoć u fokusiranju i koncentraciji, osnaženim "
            + "osećanjima, bolje samopouzdanje, prihvatanju pozitivne promene. "
            + "NLP može da se koristi za sastavljanje afirmacija.To je rečenica, "
            + "osmišljena tako da se um usmeri prema željenom cilju. "

            + "Evo jedne, dobro poznate, afirmacije: "
            + "“Svakoga dana u svakom pogledu sve više napredujem” "

            + "Afirmacije mogu da se ponavljaju, zapisuju ili da se snime u obliku "
            + "subliminalne poruke, poruke koju naše uvo ne čuje. "

            + "Kako to izgleda konkretno ? "
            + "Odvojite desetak minuta da poslušate opuštajući zvuk morskih talasa. "
            + " U ovaj snimak ubačene subliminalne poruke, one se na snimku ne "
            + "čuju, a njihov cilj je opuštanje i uklanjanje stresa. "
            + "Subliminalne poruke u ovom snimku su: "
            + "Moje telo je relaksirano "
            + "Stres se smanjuje i gubi "
            + "Moje misli usporavaju "
            + "Moj um usporava "
            + "Moj um je čist i opušten "
            + "Opuštenost je moje prirodno  "
            + "Opuštanje je lako i jednostavno "
            + "Uvek nalazim vremena za opuštanje "
            + "(Nekada efekat nije momentalan.Najbolji efekat se postiže ako se "
            +"koriste slušalice, sluša svakodnevno, nekoliko dana za redom)"

        med.style.display = "none";
        hip.style.display = "none";
        nlp.style.display = "none";

        nazad.style.display = "block";
        textH.style.display = "block";
        textP.style.display = "block";
    }


    Nazad() {
        var med = (document.getElementById("med") as HTMLParagraphElement);
        var hip = (document.getElementById("hip") as HTMLParagraphElement);
        var nlp = (document.getElementById("nlp") as HTMLParagraphElement);

        var nazad = (document.getElementById("nazad") as HTMLParagraphElement);
        var textH = (document.getElementById("text-astro-h") as HTMLHeadingElement);
        var textP = (document.getElementById("text-astro-p") as HTMLParagraphElement);


        med.style.display = "block";
        hip.style.display = "block";
        nlp.style.display = "block";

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
                            <p id="pak" className="dugm" onClick={this.Paketi}>POSEBNI PAKETI</p>
                            <p id="med" className="dugm brown" onClick={this.Meditacija}>MEDITACIJA</p>
                            <p id="hip" className="dugm brown" onClick={this.Hipnoza}>HIPNOZA</p>
                            <p id="nlp" className="dugm brown" onClick={this.NLP}>NLP</p>
                            <div className="text-astro">
                                <h2 id="text-astro-h">Naslov</h2>
                                <p id="text-astro-p"></p>
                            </div>
                            <p id="nazad" className="dugm" onClick={this.Nazad}>NAZAD</p>
                        </div>
                        <img src="./img/meditation.png" className="img-response" id="lifec"/>
                    </div>
                    <div id="experti" className="col-md-6 no-space astrologija">
                        <LifeCouchExpert />
                        <Break />
                        <Break />
                    </div>
                    <div id="paketi" className="col-md-6 no-space astrologija">
                        <Paket />
                        <Break />
                        <Break />
                    </div>
                </div>

                <div className="white-fixed"></div>
            
            </React.Fragment>
        );
    }

}

export default connect()(LifeCouch);
