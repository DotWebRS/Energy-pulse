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
var TarotExpert = /** @class */ (function (_super) {
    __extends(TarotExpert, _super);
    function TarotExpert() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.state = {
            values: []
        };
        return _this;
    }
    TarotExpert.prototype.componentDidMount = function () {
        var _this = this;
        axios_1.default.get('https://localhost:44373/api/user/list/TarotReader')
            .then(function (response) {
            _this.setState({
                values: response.data
            });
        });
    };
    TarotExpert.prototype.render = function () {
        return (React.createElement(React.Fragment, null, this.state.values.map(function (value) { return (React.createElement(react_router_dom_1.Link, { to: "/DetailsTarot/" + value.id + "/" + value.name + "/" + value.position + "/" + value.profileDescription + "/" + value.image, key: value.id },
            React.createElement("div", { className: "col-md-4 tarotExpert" },
                React.createElement("br", null),
                React.createElement("img", { src: "./img/userProfiles/" + value.image, width: "70", height: "70" }),
                React.createElement("br", null),
                React.createElement("br", null),
                React.createElement("div", { className: "about no-space" },
                    React.createElement("p", null,
                        " ",
                        value.name,
                        " "),
                    React.createElement("p", null,
                        " ",
                        value.position,
                        " "),
                    React.createElement("br", null),
                    React.createElement("p", { className: "link" }, "Saznaj vise"))))); })));
    };
    return TarotExpert;
}(React.PureComponent));
exports.default = react_redux_1.connect()(TarotExpert);
//# sourceMappingURL=TarotExpert.js.map