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
require("../NavMenu.css");
var Break_1 = require("./Break");
var ServiceLifeCouch = /** @class */ (function (_super) {
    __extends(ServiceLifeCouch, _super);
    function ServiceLifeCouch() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.trebami = _this.props.match.params.id;
        return _this;
    }
    ServiceLifeCouch.prototype.render = function () {
        return (React.createElement(React.Fragment, null,
            React.createElement(Break_1.default, null),
            React.createElement(Break_1.default, null),
            React.createElement("div", { className: "" },
                React.createElement("div", { className: "row no-space details" },
                    React.createElement("div", { className: "col-md-3" },
                        React.createElement("br", null),
                        React.createElement("img", { src: "./img/service.png", width: "200", height: "200", alt: "slika servisa" })),
                    React.createElement("div", { className: "col-md-9" },
                        React.createElement("br", null),
                        React.createElement("h5", null, this.props.match.params.title),
                        React.createElement("h3", null,
                            "$",
                            this.props.match.params.price),
                        React.createElement("hr", null),
                        React.createElement("p", null, this.props.match.params.description),
                        React.createElement("br", null)))),
            React.createElement(Break_1.default, null),
            React.createElement(Break_1.default, null)));
    };
    return ServiceLifeCouch;
}(React.PureComponent));
exports.default = react_redux_1.connect()(ServiceLifeCouch);
//# sourceMappingURL=ServiceLifeCouch.js.map