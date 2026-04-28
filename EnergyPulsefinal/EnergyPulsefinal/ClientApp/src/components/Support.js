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
var Break_1 = require("./myComponents/Break");
var Question_1 = require("./myComponents/Question");
var Support = /** @class */ (function (_super) {
    __extends(Support, _super);
    function Support() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    Support.prototype.render = function () {
        return (React.createElement(React.Fragment, null,
            React.createElement(Break_1.default, null),
            React.createElement(Break_1.default, null),
            React.createElement("h3", { className: "white-quest" }, " Cesto postavljna pitanja "),
            React.createElement(Question_1.default, null),
            React.createElement(Break_1.default, null),
            React.createElement(Break_1.default, null),
            React.createElement("div", { className: "white-fixed" })));
    };
    return Support;
}(React.PureComponent));
exports.default = react_redux_1.connect()(Support);
//# sourceMappingURL=Support.js.map