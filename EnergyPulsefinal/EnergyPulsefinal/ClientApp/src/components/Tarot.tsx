import * as React from 'react';
import { connect } from 'react-redux';
import { Collapse, Container, Navbar, NavbarBrand, NavbarToggler, NavItem, NavLink } from 'reactstrap';
import { Link } from 'react-router-dom';
import './NavMenu.css';

import TarotExpert from '../components/myComponents/TarotExpert'
import Break from './myComponents/Break';


class Tarot extends React.PureComponent {

    imageClick() {

        var number = Math.round(Math.random() * (77 - 0) + 0);
        var path = (document.getElementById("karta") as HTMLImageElement);
        path.src = "./img/karte/" + number +".png" ;
        var description = (document.getElementById("opis") as HTMLDivElement);
        description.style.display = "block";

    }


    Tarot() {
        var otarotu = (document.getElementById("otarotu") as HTMLParagraphElement);

        var nazad = (document.getElementById("nazad") as HTMLParagraphElement);
        var textH = (document.getElementById("text-astro-h") as HTMLHeadingElement);
        var textP = (document.getElementById("text-astro-p") as HTMLParagraphElement);

        otarotu.style.display = "none";

        nazad.style.display = "block";
        textH.style.display = "block";
        textP.style.display = "block";
    }

    Nazad() {
        var otarotu = (document.getElementById("otarotu") as HTMLParagraphElement);
        
        var nazad = (document.getElementById("nazad") as HTMLParagraphElement);
        var textH = (document.getElementById("text-astro-h") as HTMLHeadingElement);
        var textP = (document.getElementById("text-astro-p") as HTMLParagraphElement);

        otarotu.style.display = "block";

        nazad.style.display = "none";
        textH.style.display = "none";
        textP.style.display = "none";
    }

    public render() {
        
        return (
            <React.Fragment>

                <div className="row">
                    <div className="col-md-6  no-space">
                        <div className="dugmici-astro">
                            <p id="otarotu" className="dugm" onClick={this.Tarot}>O TAROTU</p>
                            <p className="open-card dugm" onClick={this.imageClick} id="img1">OPEN CARD</p>
                                 <div className="text-astro">
                                        <h2 id="text-astro-h">TAROT</h2>
                                        <p id="text-astro-p">
                                            Stotinama godina TAROT izaziva misteriju i fascinaciju svojim
                                            mističnim i enigmatskim slikama i simbolima. Niko ne zna pouzdano
                                            odakle potiče i kako i zašto radi.
                                            TAROT je veza sa osećanjima, sa podsvešću. Reflektuje naše
                                            psihološko i emotivno stanje, kao i ljude i dogadjaje u našem životu.

                                            Pojedine TAROT karte su povezane sa planetama i horoskopskim
                                            znacima, imaju svoju numeričku vrednost za numerološku analizu.

                                            Danas, TAROT može da služi:

                                            da se dobije savet za najbolji kurs akcije, 
                                            da se dobije uvid u životne lekcije, 
                                            kao pomoć tokom otkrivanja sebe i ličnog rasta,
                                            kao pomoćno sredstvo tokom meditacije,
                                            da ojača intuiciju i kreativnost.

                                            Kurs
                                            Otkrijte mistični svet TAROT karata.

                                            Naučite
                                            kako da odaberete svoj TAROT špil i kako da brinete o njemu.
                                            kako da postavite pitanje
                                            koja su značenja karat i kako da ih uspešno interpretirate.
                                        </p>
                                 </div>
                                <p id="nazad" className="dugm" onClick={this.Nazad}>NAZAD</p>    
                        </div>
                        <div className="opis-karte" id="opis">
                        <h5>Naslov karte</h5>
                            <p>НасупротРичард Маклинток, професор латинског на Хампден-Сидни колеџу у Вирџинији, ајући делове речи у класичној књижевности открио аутентичан извор. Lorem Ipsum долази из поглавља 1.10.32 и 1.10.33 књиге de Finibus Bonorum et Malorum (Екстреми Бога и зла) коју је написао Цицерон 45. године 
                            п. н. е..
                            </p>
                        </div>
                        <img src="./img/karte/spil.png" alt="Spil" width="620" height="550" className="spil" />
                        <img src='./img/karte/poledjina.png' alt="karta" width="250" height="430" className="karta" id="karta"  />
                    </div>
                    <div className="col-md-6 no-space astrologija">
                        <TarotExpert />
                        <Break />
                        <Break />
                    </div>
                </div>
                <div className="white-fixed"></div>
            </React.Fragment>
        );
    }

}

export default connect()(Tarot);
