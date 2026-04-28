import * as React from 'react';
import { connect } from 'react-redux';
import { Collapse, Container, Navbar, NavbarBrand, NavbarToggler, NavItem, NavLink } from 'reactstrap';
import { Link } from 'react-router-dom';
import './NavMenu.css';

import AstrologExpert from '../components/myComponents/AstrologExpert'
import Break from './myComponents/Break';


class Astrologija extends React.PureComponent {

    Astrologija() {

        var ast = (document.getElementById("ast") as HTMLParagraphElement);
        var dne = (document.getElementById("dne") as HTMLParagraphElement);
        var ned = (document.getElementById("ned") as HTMLParagraphElement);
        var mes = (document.getElementById("mes") as HTMLParagraphElement);

        var skinidnevni = (document.getElementById("skinidnevni") as HTMLAnchorElement);
        var skininedeljni = (document.getElementById("skininedeljni") as HTMLAnchorElement);
        var skinimesecni = (document.getElementById("skinimesecni") as HTMLAnchorElement);

        var nazad = (document.getElementById("nazad") as HTMLParagraphElement);
        var textH = (document.getElementById("text-astro-h") as HTMLHeadingElement);
        var textP = (document.getElementById("text-astro-p") as HTMLParagraphElement);

        textH.innerHTML = "ASTROLOGIJA"
        textP.innerHTML = "Čovek je od davnina gledao u zvezde. Hiljadama godina, naši preci su pratili neverovatne fenomene na nebu, kao što su pomračenja i komete.Vekovima je Astrologija bila srce nauke, medicine, filozofije imagije. "
            + "Astrologija je puno više od proste interpretacije natalne karte; to jejedan od načina za otkrivanje slojeva ličnosti i dubljeg poznavanja života." 
            + "Natalna karta je u stvari slika planeta i znakova na nebu u trenutku vašeg rodjenja, vidjena iz mesta vašeg rodjenja.Ovo je osnova za sve  ostale horoskope."
            + "Karta Tranzita je u stvari sve ono što se u vašem životu dešava u periodu od nekoliko dana ili nekoliko godina. Karta Solarnog povratka služi za analizu perioda od jednog rodjendana do drugog; kako izgleda godina koja je pred vama."
            + "Kada je tema Astrologija, ovo nije kraj.Postoje nebrojene mogućnosti: horoskop nekog dogadjaja, zemlje(države), horoskop preseljenja ili novog posla, horarni horoskop i tako dalje."


        ast.style.display = "none";
        dne.style.display = "none";
        ned.style.display = "none";
        mes.style.display = "none";

        skinidnevni.style.display = "none";
        skininedeljni.style.display = "none";
        skinimesecni.style.display = "none";

        nazad.style.display = "block";
        textH.style.display = "block";
        textP.style.display = "block";
    }

    Dnevni() {
        var ast = (document.getElementById("ast") as HTMLParagraphElement);
        var dne = (document.getElementById("dne") as HTMLParagraphElement);
        var ned = (document.getElementById("ned") as HTMLParagraphElement);
        var mes = (document.getElementById("mes") as HTMLParagraphElement);

        var nazad = (document.getElementById("nazad") as HTMLParagraphElement);
        var textH = (document.getElementById("text-astro-h") as HTMLHeadingElement);
        var textP = (document.getElementById("text-astro-p") as HTMLParagraphElement);

        textH.innerHTML = "DNEVNI HOROSKOP";
        textP.innerHTML = "Ovde možete skinuti dnevni horoskop";

        var skinidnevni = (document.getElementById("skinidnevni") as HTMLAnchorElement);
        var skininedeljni = (document.getElementById("skininedeljni") as HTMLAnchorElement);
        var skinimesecni = (document.getElementById("skinimesecni") as HTMLAnchorElement);

        skinidnevni.style.display = "block";
        skininedeljni.style.display = "none";
        skinimesecni.style.display = "none";

        ast.style.display = "none";
        dne.style.display = "none";
        ned.style.display = "none";
        mes.style.display = "none";

        nazad.style.display = "block";
        textH.style.display = "block";
        textP.style.display = "block";
    }

    Nedeljni() {
        var ast = (document.getElementById("ast") as HTMLParagraphElement);
        var dne = (document.getElementById("dne") as HTMLParagraphElement);
        var ned = (document.getElementById("ned") as HTMLParagraphElement);
        var mes = (document.getElementById("mes") as HTMLParagraphElement);

        var nazad = (document.getElementById("nazad") as HTMLParagraphElement);
        var textH = (document.getElementById("text-astro-h") as HTMLHeadingElement);
        var textP = (document.getElementById("text-astro-p") as HTMLParagraphElement);

        textH.innerHTML = "NEDELJNI HOROSKOP";
        textP.innerHTML = "Ovde možete skinuti nedeljni horoskop";

        var skinidnevni = (document.getElementById("skinidnevni") as HTMLAnchorElement);
        var skininedeljni = (document.getElementById("skininedeljni") as HTMLAnchorElement);
        var skinimesecni = (document.getElementById("skinimesecni") as HTMLAnchorElement);

        skinidnevni.style.display = "none";
        skininedeljni.style.display = "block";
        skinimesecni.style.display = "none";

        ast.style.display = "none";
        dne.style.display = "none";
        ned.style.display = "none";
        mes.style.display = "none";

        nazad.style.display = "block";
        textH.style.display = "block";
        textP.style.display = "block";
    }

    Mesecni() {
        var ast = (document.getElementById("ast") as HTMLParagraphElement);
        var dne = (document.getElementById("dne") as HTMLParagraphElement);
        var ned = (document.getElementById("ned") as HTMLParagraphElement);
        var mes = (document.getElementById("mes") as HTMLParagraphElement);

        var nazad = (document.getElementById("nazad") as HTMLParagraphElement);
        var textH = (document.getElementById("text-astro-h") as HTMLHeadingElement);
        var textP = (document.getElementById("text-astro-p") as HTMLParagraphElement);

        textH.innerHTML = "MESEČNI HOROSKOP";
        textP.innerHTML = "Ovde možete skinuti mesečni horoskop";

        var skinidnevni = (document.getElementById("skinidnevni") as HTMLAnchorElement);
        var skininedeljni = (document.getElementById("skininedeljni") as HTMLAnchorElement);
        var skinimesecni = (document.getElementById("skinimesecni") as HTMLAnchorElement);

        skinidnevni.style.display = "none";
        skininedeljni.style.display = "none";
        skinimesecni.style.display = "block";

        ast.style.display = "none";
        dne.style.display = "none";
        ned.style.display = "none";
        mes.style.display = "none";

        nazad.style.display = "block";
        textH.style.display = "block";
        textP.style.display = "block";
    }

    Nazad(){
        var ast = (document.getElementById("ast") as HTMLParagraphElement);
        var dne = (document.getElementById("dne") as HTMLParagraphElement);
        var ned = (document.getElementById("ned") as HTMLParagraphElement);
        var mes = (document.getElementById("mes") as HTMLParagraphElement);

        var nazad = (document.getElementById("nazad") as HTMLParagraphElement);
        var textH = (document.getElementById("text-astro-h") as HTMLHeadingElement);
        var textP = (document.getElementById("text-astro-p") as HTMLParagraphElement);

        var skinidnevni = (document.getElementById("skinidnevni") as HTMLAnchorElement);
        var skininedeljni = (document.getElementById("skininedeljni") as HTMLAnchorElement);
        var skinimesecni = (document.getElementById("skinimesecni") as HTMLAnchorElement);

        skinidnevni.style.display = "none";
        skininedeljni.style.display = "none";
        skinimesecni.style.display = "none";


        ast.style.display = "block";
        dne.style.display = "block";
        ned.style.display = "block";
        mes.style.display = "block";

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
                            <p id="ast" className="dugm" onClick={this.Astrologija}>O ASTROLOGIJI</p>
                            <p id="dne" className="dugm" onClick={this.Dnevni}>DNEVNI HOROSKOP</p>
                            <p id="ned" className="dugm" onClick={this.Nedeljni}>NEDELJNI HOROSKOP</p>
                            <p id="mes" className="dugm" onClick={this.Mesecni}>MESECNI HOROSKOP</p>
                            
                            <div className="text-astro">
                                <h2 id="text-astro-h">Naslov</h2>
                                <p id="text-astro-p"></p>
                                <a id="skinidnevni" href='./doc/aip.docx' download>Click to download</a>
                                <a id="skininedeljni" href='./doc/aip.docx' download>Click to download</a>
                                <a id="skinimesecni" href='./doc/aip.docx' download>Click to download</a>
                            </div>
                            <p id="nazad" className="dugm" onClick={this.Nazad}>NAZAD</p>
                        </div>
                        <img src="./img/ruke2.png" className="img-response" />
                    </div>
                    <div className="col-md-6 no-space astrologija">
                        <AstrologExpert />
                        <Break />
                        <Break />
                    </div>
                </div>
               
                <div className="white-fixed"></div>
               
            </React.Fragment>
        );
    }

}

export default connect()(Astrologija);
