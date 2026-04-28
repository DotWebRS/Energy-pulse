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
var reactstrap_1 = require("reactstrap");
var react_router_dom_1 = require("react-router-dom");
require("../NavMenu.css");
var Break_1 = require("./Break");
var DetailsBook = /** @class */ (function (_super) {
    __extends(DetailsBook, _super);
    function DetailsBook() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.trebami = _this.props.match.params.id;
        return _this;
    }
    DetailsBook.prototype.render = function () {
        return (React.createElement(React.Fragment, null,
            React.createElement(Break_1.default, null),
            React.createElement(Break_1.default, null),
            React.createElement("div", { className: "" },
                React.createElement("div", { className: "row no-space details" },
                    React.createElement("div", { className: "col-md-3" },
                        React.createElement("br", null),
                        React.createElement("img", { src: "./img/knjiga.png", width: "200", height: "300", alt: "slika knjige" })),
                    React.createElement("div", { className: "col-md-9" },
                        React.createElement("br", null),
                        React.createElement("h3", null, "NASLOV"),
                        React.createElement("h5", null, "AUTOR"),
                        React.createElement("hr", null),
                        React.createElement("p", null, "Contrary to popular belief, Lorem Ipsum is not simply random text. It has roots in a piece of classical Latin literature from 45 BC, making it over 2000 years old. ested. Sections 1.10.32 and 1.10.33 from \"de Finibus Bonorum et Malorum\" by Cicero are also reproduced in their exact original form, accompanied by English versions from the 1914 translation by H. Rackham."),
                        React.createElement("br", null),
                        React.createElement(reactstrap_1.NavLink, { tag: react_router_dom_1.Link, className: "readmore", to: "" }, "DOWNLOAD")))),
            React.createElement(Break_1.default, null),
            React.createElement(Break_1.default, null)));
    };
    return DetailsBook;
}(React.PureComponent));
exports.default = react_redux_1.connect()(DetailsBook);
//# sourceMappingURL=DetailsBook.js.map