"use strict";
var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (b.hasOwnProperty(p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
var React = require("react");
var react_redux_1 = require("react-redux");
var react_router_dom_1 = require("react-router-dom");
require("./NavMenu.css");
var Break_1 = require("./myComponents/Break");
var ReikiExpert_1 = require("../components/myComponents/ReikiExpert");
var Reiki = /** @class */ (function (_super) {
    __extends(Reiki, _super);
    function Reiki() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    Reiki.prototype.OReikiju = function () {
        var oreikiju = document.getElementById("oreikiju");
        var ini = document.getElementById("ini");
        var kla = document.getElementById("kla");
        var kun = document.getElementById("kun");
        var dalj = document.getElementById("dalj");
        var kri = document.getElementById("kri");
        var nazad = document.getElementById("nazad");
        var textH = document.getElementById("text-astro-h");
        var textP = document.getElementById("text-astro-p");
        var lifec = document.getElementById("reikis");
        lifec.src = "./img/klasicni.png";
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
            + " terapiju i životne navike propisanu od strane lekara ili drugih "
            + " medicinskih stručnjaka.";
        ini.style.display = "none";
        kla.style.display = "none";
        kun.style.display = "none";
        dalj.style.display = "none";
        kri.style.display = "none";
        oreikiju.style.display = "none";
        nazad.style.display = "block";
        textH.style.display = "block";
        textP.style.display = "block";
    };
    Reiki.prototype.Inicijalizacija = function () {
        var oreikiju = document.getElementById("oreikiju");
        var ini = document.getElementById("ini");
        var kla = document.getElementById("kla");
        var kun = document.getElementById("kun");
        var dalj = document.getElementById("dalj");
        var kri = document.getElementById("kri");
        var nazad = document.getElementById("nazad");
        var textH = document.getElementById("text-astro-h");
        var textP = document.getElementById("text-astro-p");
        var lifec = document.getElementById("reikis");
        lifec.src = "./img/klasicni.png";
        textH.innerHTML = "INICIJACIJA";
        textP.innerHTML = "Inicijacija (na daljinu) u REIKI nivo I, II i III, "
            + "REIKI na daljinu, " +
            +"Meditacija - upoznaj svog REIKI vodiča";
        ini.style.display = "none";
        kla.style.display = "none";
        kun.style.display = "none";
        dalj.style.display = "none";
        kri.style.display = "none";
        oreikiju.style.display = "none";
        nazad.style.display = "block";
        textH.style.display = "block";
        textP.style.display = "block";
    };
    Reiki.prototype.Klasicni = function () {
        var oreikiju = document.getElementById("oreikiju");
        var ini = document.getElementById("ini");
        var kla = document.getElementById("kla");
        var kun = document.getElementById("kun");
        var dalj = document.getElementById("dalj");
        var kri = document.getElementById("kri");
        var nazad = document.getElementById("nazad");
        var textH = document.getElementById("text-astro-h");
        var textP = document.getElementById("text-astro-p");
        var lifec = document.getElementById("reikis");
        lifec.src = "./img/klasicni.png";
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
    };
    Reiki.prototype.Kundalini = function () {
        var oreikiju = document.getElementById("oreikiju");
        var ini = document.getElementById("ini");
        var kla = document.getElementById("kla");
        var kun = document.getElementById("kun");
        var dalj = document.getElementById("dalj");
        var kri = document.getElementById("kri");
        var nazad = document.getElementById("nazad");
        var textH = document.getElementById("text-astro-h");
        var textP = document.getElementById("text-astro-p");
        var lifec = document.getElementById("reikis");
        lifec.src = "./img/kundalini.png";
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
    };
    Reiki.prototype.Daljina = function () {
        var oreikiju = document.getElementById("oreikiju");
        var ini = document.getElementById("ini");
        var kla = document.getElementById("kla");
        var kun = document.getElementById("kun");
        var dalj = document.getElementById("dalj");
        var kri = document.getElementById("kri");
        var nazad = document.getElementById("nazad");
        var textH = document.getElementById("text-astro-h");
        var textP = document.getElementById("text-astro-p");
        var lifec = document.getElementById("reikis");
        lifec.src = "./img/daljina.png";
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
    };
    Reiki.prototype.Kristali = function () {
        var oreikiju = document.getElementById("oreikiju");
        var ini = document.getElementById("ini");
        var kla = document.getElementById("kla");
        var kun = document.getElementById("kun");
        var dalj = document.getElementById("dalj");
        var kri = document.getElementById("kri");
        var nazad = document.getElementById("nazad");
        var textH = document.getElementById("text-astro-h");
        var textP = document.getElementById("text-astro-p");
        var poruci = document.getElementById("poruci");
        poruci.style.display = "block";
        textH.innerHTML = "KRISTALI";
        textP.innerHTML = "Svaki kristal ima svoju unutrašnju vibraciju, svoju posebnu energiju. Kombinacijom univerzalne životne REIKI energije i energije samog kristala dobija se moćno sredstvo za pomoć sebi i drugima."
            + " Kristali se vekovima koriste u svrhe lečenja, povećanja svesti, meditacije.Svaki kristal se posebno bira u zavisnosti od svojih svojstava i frekvecije. Ovo je jedinstvena prilika da naručite svoj poludragi kamen, koji"
            + "odgovara vašem horoskopskom znaku, ispunjen REIKI energijom. „Kad je učenik spreman, nadje se učitelj“ Budistička poslovica";
        var lifec = document.getElementById("reikis");
        lifec.src = "./img/kristali.png";
        ini.style.display = "none";
        kla.style.display = "none";
        kun.style.display = "none";
        dalj.style.display = "none";
        kri.style.display = "none";
        oreikiju.style.display = "none";
        nazad.style.display = "block";
        textH.style.display = "block";
        textP.style.display = "block";
    };
    Reiki.prototype.Nazad = function () {
        var oreikiju = document.getElementById("oreikiju");
        var ini = document.getElementById("ini");
        var kla = document.getElementById("kla");
        var kun = document.getElementById("kun");
        var dalj = document.getElementById("dalj");
        var kri = document.getElementById("kri");
        var nazad = document.getElementById("nazad");
        var textH = document.getElementById("text-astro-h");
        var textP = document.getElementById("text-astro-p");
        var poruci = document.getElementById("poruci");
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
    };
    Reiki.prototype.render = function () {
        return (React.createElement(React.Fragment, null,
            React.createElement("div", { className: "row" },
                React.createElement("div", { className: "col-md-6 no-space" },
                    React.createElement("div", { className: "dugmici-astro" },
                        React.createElement("p", { id: "ini", className: "dugm", onClick: this.Inicijalizacija }, "INICIJALIZACIJA"),
                        React.createElement("p", { id: "oreikiju", className: "dugm", onClick: this.OReikiju }, "O REIKIJU"),
                        React.createElement("p", { id: "kla", className: "dugm", onClick: this.Klasicni }, "KLASICNI"),
                        React.createElement("p", { id: "kun", className: "dugm", onClick: this.Kundalini }, "KUNDALINI"),
                        React.createElement("p", { id: "dalj", className: "dugm", onClick: this.Daljina }, "NA DALJINU"),
                        React.createElement("p", { id: "kri", className: "dugm", onClick: this.Kristali }, "KRISTALNI"),
                        React.createElement("div", { className: "text-astro" },
                            React.createElement("h2", { id: "text-astro-h" }, "Naslov"),
                            React.createElement("p", { id: "text-astro-p" }, "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.")),
                        React.createElement(react_router_dom_1.Link, { to: "/Kristali" },
                            React.createElement("h4", { id: "poruci", className: "readmore2" }, "PORU\u010CI KRISTAL ")),
                        React.createElement("p", { id: "nazad", className: "dugm", onClick: this.Nazad }, "NAZAD")),
                    React.createElement("img", { src: "./img/klasicni.png", className: "img-response", id: "reikis" })),
                React.createElement("div", { className: "col-md-6 no-space astrologija" },
                    React.createElement(ReikiExpert_1.default, null),
                    React.createElement(Break_1.default, null),
                    React.createElement(Break_1.default, null)),
                React.createElement(Break_1.default, null),
                React.createElement("div", { className: "white-fixed" }))));
    };
    return Reiki;
}(React.PureComponent));
exports.default = react_redux_1.connect()(Reiki);
//# sourceMappingURL=Reiki.js.map