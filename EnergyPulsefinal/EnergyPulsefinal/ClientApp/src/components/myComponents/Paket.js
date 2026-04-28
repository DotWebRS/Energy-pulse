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
require("../NavMenu.css");
var axios_1 = require("axios");
var Paket = /** @class */ (function (_super) {
    __extends(Paket, _super);
    function Paket() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.state = {
            values: []
        };
        return _this;
    }
    Paket.prototype.componentDidMount = function () {
        var _this = this;
        axios_1.default.get('https://localhost:44373/api/specialOffersLC')
            .then(function (response) {
            _this.setState({
                values: response.data
            });
        });
    };
    Paket.prototype.render = function () {
        return (React.createElement(React.Fragment, null, this.state.values.map(function (value) { return (React.createElement(react_router_dom_1.Link, { key: value.id, to: "/DetailsPaketi/" + value.id + "/" + value.title + "/" + value.shortDescription + "/" + value.description + "/" + value.price + "/" + value.image },
            React.createElement("div", { className: "col-md-4 tarotExpert" },
                React.createElement("br", null),
                React.createElement("img", { src: "./img/service.png", width: "150", height: "150" }),
                React.createElement("div", { className: "about no-space" },
                    React.createElement("p", null, " $150 "),
                    React.createElement("p", null,
                        " ",
                        value.title,
                        " "),
                    React.createElement("p", null,
                        " ",
                        value.shortDescription,
                        " "),
                    React.createElement("p", null,
                        " ",
                        value.price,
                        " "),
                    React.createElement("br", null),
                    React.createElement("p", { className: "link" }, "Saznaj vise"))))); })));
    };
    return Paket;
}(React.PureComponent));
exports.default = react_redux_1.connect()(Paket);
//# sourceMappingURL=Paket.js.map