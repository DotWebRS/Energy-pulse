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
var Break_1 = require("../myComponents/Break");
var Kristal_1 = require("./Kristal");
var Kristali = /** @class */ (function (_super) {
    __extends(Kristali, _super);
    function Kristali() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    Kristali.prototype.render = function () {
        return (React.createElement(React.Fragment, null,
            React.createElement(Break_1.default, null),
            React.createElement(Break_1.default, null),
            React.createElement("div", null,
                React.createElement(react_router_dom_1.Link, { to: "" },
                    React.createElement(Kristal_1.default, null),
                    React.createElement(Kristal_1.default, null),
                    React.createElement(Kristal_1.default, null))),
            React.createElement(Break_1.default, null),
            React.createElement("div", { className: "white-fixed" })));
    };
    return Kristali;
}(React.PureComponent));
exports.default = react_redux_1.connect()(Kristali);
//# sourceMappingURL=Kristali.js.map