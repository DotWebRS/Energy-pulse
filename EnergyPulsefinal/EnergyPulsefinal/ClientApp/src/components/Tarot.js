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
var TarotExpert_1 = require("../components/myComponents/TarotExpert");
var Break_1 = require("./myComponents/Break");
var Tarot = /** @class */ (function (_super) {
    __extends(Tarot, _super);
    function Tarot() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    Tarot.prototype.imageClick = function () {
        var number = Math.round(Math.random() * (77 - 0) + 0);
        var path = document.getElementById("karta");
        path.src = "./img/karte/" + number + ".png";
        var description = document.getElementById("opis");
        description.style.display = "block";
    };
    Tarot.prototype.Tarot = function () {
        var otarotu = document.getElementById("otarotu");
        var nazad = document.getElementById("nazad");
        var textH = document.getElementById("text-astro-h");
        var textP = document.getElementById("text-astro-p");
        otarotu.style.display = "none";
        nazad.style.display = "block";
        textH.style.display = "block";
        textP.style.display = "block";
    };
    Tarot.prototype.Nazad = function () {
        var otarotu = document.getElementById("otarotu");
        var nazad = document.getElementById("nazad");
        var textH = document.getElementById("text-astro-h");
        var textP = document.getElementById("text-astro-p");
        otarotu.style.display = "block";
        nazad.style.display = "none";
        textH.style.display = "none";
        textP.style.display = "none";
    };
    Tarot.prototype.render = function () {
        return (React.createElement(React.Fragment, null,
            React.createElement("div", { className: "row" },
                React.createElement("div", { className: "col-md-6  no-space" },
                    React.createElement("div", { className: "dugmici-astro" },
                        React.createElement("p", { id: "otarotu", className: "dugm", onClick: this.Tarot }, "O TAROTU"),
                        React.createElement("p", { className: "open-card dugm", onClick: this.imageClick, id: "img1" }, "OPEN CARD"),
                        React.createElement("div", { className: "text-astro" },
                            React.createElement("h2", { id: "text-astro-h" }, "TAROT"),
                            React.createElement("p", { id: "text-astro-p" }, "Stotinama godina TAROT izaziva misteriju i fascinaciju svojim misti\u010Dnim i enigmatskim slikama i simbolima. Niko ne zna pouzdano odakle poti\u010De i kako i za\u0161to radi. TAROT je veza sa ose\u0107anjima, sa podsve\u0161\u0107u. Reflektuje na\u0161e psiholo\u0161ko i emotivno stanje, kao i ljude i dogadjaje u na\u0161em \u017Eivotu. Pojedine TAROT karte su povezane sa planetama i horoskopskim znacima, imaju svoju numeri\u010Dku vrednost za numerolo\u0161ku analizu. Danas, TAROT mo\u017Ee da slu\u017Ei: da se dobije savet za najbolji kurs akcije, da se dobije uvid u \u017Eivotne lekcije, kao pomo\u0107 tokom otkrivanja sebe i li\u010Dnog rasta, kao pomo\u0107no sredstvo tokom meditacije, da oja\u010Da intuiciju i kreativnost. Kurs Otkrijte misti\u010Dni svet TAROT karata. Nau\u010Dite kako da odaberete svoj TAROT \u0161pil i kako da brinete o njemu. kako da postavite pitanje koja su zna\u010Denja karat i kako da ih uspe\u0161no interpretirate.")),
                        React.createElement("p", { id: "nazad", className: "dugm", onClick: this.Nazad }, "NAZAD")),
                    React.createElement("div", { className: "opis-karte", id: "opis" },
                        React.createElement("h5", null, "Naslov karte"),
                        React.createElement("p", null, "\u041D\u0430\u0441\u0443\u043F\u0440\u043E\u0442\u0420\u0438\u0447\u0430\u0440\u0434 \u041C\u0430\u043A\u043B\u0438\u043D\u0442\u043E\u043A, \u043F\u0440\u043E\u0444\u0435\u0441\u043E\u0440 \u043B\u0430\u0442\u0438\u043D\u0441\u043A\u043E\u0433 \u043D\u0430 \u0425\u0430\u043C\u043F\u0434\u0435\u043D-\u0421\u0438\u0434\u043D\u0438 \u043A\u043E\u043B\u0435\u045F\u0443 \u0443 \u0412\u0438\u0440\u045F\u0438\u043D\u0438\u0458\u0438, \u0430\u0458\u0443\u045B\u0438 \u0434\u0435\u043B\u043E\u0432\u0435 \u0440\u0435\u0447\u0438 \u0443 \u043A\u043B\u0430\u0441\u0438\u0447\u043D\u043E\u0458 \u043A\u045A\u0438\u0436\u0435\u0432\u043D\u043E\u0441\u0442\u0438 \u043E\u0442\u043A\u0440\u0438\u043E \u0430\u0443\u0442\u0435\u043D\u0442\u0438\u0447\u0430\u043D \u0438\u0437\u0432\u043E\u0440. Lorem Ipsum \u0434\u043E\u043B\u0430\u0437\u0438 \u0438\u0437 \u043F\u043E\u0433\u043B\u0430\u0432\u0459\u0430 1.10.32 \u0438 1.10.33 \u043A\u045A\u0438\u0433\u0435 de Finibus Bonorum et Malorum (\u0415\u043A\u0441\u0442\u0440\u0435\u043C\u0438 \u0411\u043E\u0433\u0430 \u0438 \u0437\u043B\u0430) \u043A\u043E\u0458\u0443 \u0458\u0435 \u043D\u0430\u043F\u0438\u0441\u0430\u043E \u0426\u0438\u0446\u0435\u0440\u043E\u043D 45. \u0433\u043E\u0434\u0438\u043D\u0435 \u043F. \u043D. \u0435..")),
                    React.createElement("img", { src: "./img/karte/spil.png", alt: "Spil", width: "620", height: "550", className: "spil" }),
                    React.createElement("img", { src: './img/karte/poledjina.png', alt: "karta", width: "250", height: "430", className: "karta", id: "karta" })),
                React.createElement("div", { className: "col-md-6 no-space astrologija" },
                    React.createElement(TarotExpert_1.default, null),
                    React.createElement(Break_1.default, null),
                    React.createElement(Break_1.default, null))),
            React.createElement("div", { className: "white-fixed" })));
    };
    return Tarot;
}(React.PureComponent));
exports.default = react_redux_1.connect()(Tarot);
//# sourceMappingURL=Tarot.js.map