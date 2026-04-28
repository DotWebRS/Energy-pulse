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
require("./NavMenu.css");
var AstrologExpert_1 = require("../components/myComponents/AstrologExpert");
var Break_1 = require("./myComponents/Break");
var Astrologija = /** @class */ (function (_super) {
    __extends(Astrologija, _super);
    function Astrologija() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    Astrologija.prototype.Astrologija = function () {
        var ast = document.getElementById("ast");
        var dne = document.getElementById("dne");
        var ned = document.getElementById("ned");
        var mes = document.getElementById("mes");
        var skinidnevni = document.getElementById("skinidnevni");
        var skininedeljni = document.getElementById("skininedeljni");
        var skinimesecni = document.getElementById("skinimesecni");
        var nazad = document.getElementById("nazad");
        var textH = document.getElementById("text-astro-h");
        var textP = document.getElementById("text-astro-p");
        textH.innerHTML = "ASTROLOGIJA";
        textP.innerHTML = "Čovek je od davnina gledao u zvezde. Hiljadama godina, naši preci su pratili neverovatne fenomene na nebu, kao što su pomračenja i komete.Vekovima je Astrologija bila srce nauke, medicine, filozofije imagije. "
            + "Astrologija je puno više od proste interpretacije natalne karte; to jejedan od načina za otkrivanje slojeva ličnosti i dubljeg poznavanja života."
            + "Natalna karta je u stvari slika planeta i znakova na nebu u trenutku vašeg rodjenja, vidjena iz mesta vašeg rodjenja.Ovo je osnova za sve  ostale horoskope."
            + "Karta Tranzita je u stvari sve ono što se u vašem životu dešava u periodu od nekoliko dana ili nekoliko godina. Karta Solarnog povratka služi za analizu perioda od jednog rodjendana do drugog; kako izgleda godina koja je pred vama."
            + "Kada je tema Astrologija, ovo nije kraj.Postoje nebrojene mogućnosti: horoskop nekog dogadjaja, zemlje(države), horoskop preseljenja ili novog posla, horarni horoskop i tako dalje.";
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
    };
    Astrologija.prototype.Dnevni = function () {
        var ast = document.getElementById("ast");
        var dne = document.getElementById("dne");
        var ned = document.getElementById("ned");
        var mes = document.getElementById("mes");
        var nazad = document.getElementById("nazad");
        var textH = document.getElementById("text-astro-h");
        var textP = document.getElementById("text-astro-p");
        textH.innerHTML = "DNEVNI HOROSKOP";
        textP.innerHTML = "Ovde možete skinuti dnevni horoskop";
        var skinidnevni = document.getElementById("skinidnevni");
        var skininedeljni = document.getElementById("skininedeljni");
        var skinimesecni = document.getElementById("skinimesecni");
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
    };
    Astrologija.prototype.Nedeljni = function () {
        var ast = document.getElementById("ast");
        var dne = document.getElementById("dne");
        var ned = document.getElementById("ned");
        var mes = document.getElementById("mes");
        var nazad = document.getElementById("nazad");
        var textH = document.getElementById("text-astro-h");
        var textP = document.getElementById("text-astro-p");
        textH.innerHTML = "NEDELJNI HOROSKOP";
        textP.innerHTML = "Ovde možete skinuti nedeljni horoskop";
        var skinidnevni = document.getElementById("skinidnevni");
        var skininedeljni = document.getElementById("skininedeljni");
        var skinimesecni = document.getElementById("skinimesecni");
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
    };
    Astrologija.prototype.Mesecni = function () {
        var ast = document.getElementById("ast");
        var dne = document.getElementById("dne");
        var ned = document.getElementById("ned");
        var mes = document.getElementById("mes");
        var nazad = document.getElementById("nazad");
        var textH = document.getElementById("text-astro-h");
        var textP = document.getElementById("text-astro-p");
        textH.innerHTML = "MESEČNI HOROSKOP";
        textP.innerHTML = "Ovde možete skinuti mesečni horoskop";
        var skinidnevni = document.getElementById("skinidnevni");
        var skininedeljni = document.getElementById("skininedeljni");
        var skinimesecni = document.getElementById("skinimesecni");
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
    };
    Astrologija.prototype.Nazad = function () {
        var ast = document.getElementById("ast");
        var dne = document.getElementById("dne");
        var ned = document.getElementById("ned");
        var mes = document.getElementById("mes");
        var nazad = document.getElementById("nazad");
        var textH = document.getElementById("text-astro-h");
        var textP = document.getElementById("text-astro-p");
        var skinidnevni = document.getElementById("skinidnevni");
        var skininedeljni = document.getElementById("skininedeljni");
        var skinimesecni = document.getElementById("skinimesecni");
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
    };
    Astrologija.prototype.render = function () {
        return (React.createElement(React.Fragment, null,
            React.createElement("div", { className: "row" },
                React.createElement("div", { className: "col-md-6 no-space" },
                    React.createElement("div", { className: "dugmici-astro" },
                        React.createElement("p", { id: "ast", className: "dugm", onClick: this.Astrologija }, "O ASTROLOGIJI"),
                        React.createElement("p", { id: "dne", className: "dugm", onClick: this.Dnevni }, "DNEVNI HOROSKOP"),
                        React.createElement("p", { id: "ned", className: "dugm", onClick: this.Nedeljni }, "NEDELJNI HOROSKOP"),
                        React.createElement("p", { id: "mes", className: "dugm", onClick: this.Mesecni }, "MESECNI HOROSKOP"),
                        React.createElement("div", { className: "text-astro" },
                            React.createElement("h2", { id: "text-astro-h" }, "Naslov"),
                            React.createElement("p", { id: "text-astro-p" }),
                            React.createElement("a", { id: "skinidnevni", href: './doc/aip.docx', download: true }, "Click to download"),
                            React.createElement("a", { id: "skininedeljni", href: './doc/aip.docx', download: true }, "Click to download"),
                            React.createElement("a", { id: "skinimesecni", href: './doc/aip.docx', download: true }, "Click to download")),
                        React.createElement("p", { id: "nazad", className: "dugm", onClick: this.Nazad }, "NAZAD")),
                    React.createElement("img", { src: "./img/ruke2.png", className: "img-response" })),
                React.createElement("div", { className: "col-md-6 no-space astrologija" },
                    React.createElement(AstrologExpert_1.default, null),
                    React.createElement(Break_1.default, null),
                    React.createElement(Break_1.default, null))),
            React.createElement("div", { className: "white-fixed" })));
    };
    return Astrologija;
}(React.PureComponent));
exports.default = react_redux_1.connect()(Astrologija);
//# sourceMappingURL=Astrologija.js.map