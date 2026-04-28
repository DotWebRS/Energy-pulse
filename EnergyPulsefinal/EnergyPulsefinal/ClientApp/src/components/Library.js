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
var Book_1 = require("./myComponents/Book");
var Break_1 = require("./myComponents/Break");
var Library = /** @class */ (function (_super) {
    __extends(Library, _super);
    function Library() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    Library.prototype.render = function () {
        return (React.createElement(React.Fragment, null,
            React.createElement(Break_1.default, null),
            React.createElement(Break_1.default, null),
            React.createElement("div", { className: "row" },
                React.createElement("select", { className: "center" },
                    React.createElement("option", { value: "All" }, "Sve"),
                    React.createElement("option", { value: "Astrology" }, "Astrology"),
                    React.createElement("option", { value: "Tarot" }, "Tarot"),
                    React.createElement("option", { value: "Reiki" }, "Reiki"),
                    React.createElement("option", { value: "LifeCouch" }, "Life Couch"))),
            React.createElement("div", null,
                React.createElement(react_router_dom_1.Link, { to: "" },
                    React.createElement(Book_1.default, null),
                    React.createElement(Book_1.default, null),
                    React.createElement(Book_1.default, null))),
            React.createElement(Break_1.default, null),
            React.createElement("div", { className: "white-fixed" })));
    };
    return Library;
}(React.PureComponent));
exports.default = react_redux_1.connect()(Library);
//# sourceMappingURL=Library.js.map