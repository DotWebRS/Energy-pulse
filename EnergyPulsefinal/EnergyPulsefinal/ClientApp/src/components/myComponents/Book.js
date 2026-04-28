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
var Book = /** @class */ (function (_super) {
    __extends(Book, _super);
    function Book() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    Book.prototype.render = function () {
        return (React.createElement(React.Fragment, null,
            React.createElement(react_router_dom_1.Link, { to: '/DetailsBook' },
                React.createElement("div", { className: "col-md-4 library" },
                    React.createElement("img", { src: "./img/knjiga.png", width: "100%", height: "100%" }),
                    React.createElement("div", { className: "about no-space" },
                        React.createElement("p", null, " NASLOV KNJIGE "),
                        React.createElement("p", { className: "readmore" }, "Saznaj vise"))))));
    };
    return Book;
}(React.PureComponent));
exports.default = react_redux_1.connect()(Book);
//# sourceMappingURL=Book.js.map