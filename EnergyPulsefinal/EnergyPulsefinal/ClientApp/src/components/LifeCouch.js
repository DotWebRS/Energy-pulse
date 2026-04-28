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
var LifeCouchExpert_1 = require("./myComponents/LifeCouchExpert");
var Break_1 = require("./myComponents/Break");
var Paket_1 = require("./myComponents/Paket");
var LifeCouch = /** @class */ (function (_super) {
    __extends(LifeCouch, _super);
    function LifeCouch() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    LifeCouch.prototype.Paketi = function () {
        var paketi = document.getElementById("paketi");
        var experti = document.getElementById("experti");
        experti.style.display = "none";
        paketi.style.display = "block";
    };
    LifeCouch.prototype.Meditacija = function () {
        var pak = document.getElementById("pak");
        var med = document.getElementById("med");
        var hip = document.getElementById("hip");
        var nlp = document.getElementById("nlp");
        var nazad = document.getElementById("nazad");
        var textH = document.getElementById("text-astro-h");
        var textP = document.getElementById("text-astro-p");
        var lifec = document.getElementById("lifec");
        lifec.src = "./img/meditation.png";
        textH.innerHTML = "Meditacija";
        textP.innerHTML = "";
        med.style.display = "none";
        hip.style.display = "none";
        nlp.style.display = "none";
        nazad.style.display = "block";
        textH.style.display = "block";
        textP.style.display = "block";
    };
    LifeCouch.prototype.Hipnoza = function () {
        var med = document.getElementById("med");
        var hip = document.getElementById("hip");
        var nlp = document.getElementById("nlp");
        var lifec = document.getElementById("lifec");
        lifec.src = "./img/sat.png";
        var nazad = document.getElementById("nazad");
        var textH = document.getElementById("text-astro-h");
        var textP = document.getElementById("text-astro-p");
        textH.innerHTML = "Hipnoza";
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
            + "prošlosti da bi se ispravila i poboljšala sadašnjost i budućnost.";
        med.style.display = "none";
        hip.style.display = "none";
        nlp.style.display = "none";
        nazad.style.display = "block";
        textH.style.display = "block";
        textP.style.display = "block";
    };
    LifeCouch.prototype.NLP = function () {
        var med = document.getElementById("med");
        var hip = document.getElementById("hip");
        var nlp = document.getElementById("nlp");
        var lifec = document.getElementById("lifec");
        lifec.src = "./img/books.png";
        var nazad = document.getElementById("nazad");
        var textH = document.getElementById("text-astro-h");
        var textP = document.getElementById("text-astro-p");
        textH.innerHTML = "NLP";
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
            + "koriste slušalice, sluša svakodnevno, nekoliko dana za redom)";
        med.style.display = "none";
        hip.style.display = "none";
        nlp.style.display = "none";
        nazad.style.display = "block";
        textH.style.display = "block";
        textP.style.display = "block";
    };
    LifeCouch.prototype.Nazad = function () {
        var med = document.getElementById("med");
        var hip = document.getElementById("hip");
        var nlp = document.getElementById("nlp");
        var nazad = document.getElementById("nazad");
        var textH = document.getElementById("text-astro-h");
        var textP = document.getElementById("text-astro-p");
        med.style.display = "block";
        hip.style.display = "block";
        nlp.style.display = "block";
        nazad.style.display = "none";
        textH.style.display = "none";
        textP.style.display = "none";
    };
    LifeCouch.prototype.render = function () {
        return (React.createElement(React.Fragment, null,
            React.createElement("div", { className: "row" },
                React.createElement("div", { className: "col-md-6 no-space" },
                    React.createElement("div", { className: "dugmici-astro" },
                        React.createElement("p", { id: "pak", className: "dugm", onClick: this.Paketi }, "POSEBNI PAKETI"),
                        React.createElement("p", { id: "med", className: "dugm brown", onClick: this.Meditacija }, "MEDITACIJA"),
                        React.createElement("p", { id: "hip", className: "dugm brown", onClick: this.Hipnoza }, "HIPNOZA"),
                        React.createElement("p", { id: "nlp", className: "dugm brown", onClick: this.NLP }, "NLP"),
                        React.createElement("div", { className: "text-astro" },
                            React.createElement("h2", { id: "text-astro-h" }, "Naslov"),
                            React.createElement("p", { id: "text-astro-p" })),
                        React.createElement("p", { id: "nazad", className: "dugm", onClick: this.Nazad }, "NAZAD")),
                    React.createElement("img", { src: "./img/meditation.png", className: "img-response", id: "lifec" })),
                React.createElement("div", { id: "experti", className: "col-md-6 no-space astrologija" },
                    React.createElement(LifeCouchExpert_1.default, null),
                    React.createElement(Break_1.default, null),
                    React.createElement(Break_1.default, null)),
                React.createElement("div", { id: "paketi", className: "col-md-6 no-space astrologija" },
                    React.createElement(Paket_1.default, null),
                    React.createElement(Break_1.default, null),
                    React.createElement(Break_1.default, null))),
            React.createElement("div", { className: "white-fixed" })));
    };
    return LifeCouch;
}(React.PureComponent));
exports.default = react_redux_1.connect()(LifeCouch);
//# sourceMappingURL=LifeCouch.js.map