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
var Break_1 = require("./Break");
var axios_1 = require("axios");
var DetailsTarot = /** @class */ (function (_super) {
    __extends(DetailsTarot, _super);
    function DetailsTarot() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.state = {
            values: []
        };
        _this.newid = _this.props.match.params.id;
        return _this;
    }
    DetailsTarot.prototype.componentDidMount = function () {
        var _this = this;
        axios_1.default.get('https://localhost:44373/api/employerServices/list/' + this.newid)
            .then(function (response) {
            _this.setState({
                values: response.data
            });
        });
    };
    DetailsTarot.prototype.render = function () {
        return (React.createElement(React.Fragment, null,
            React.createElement("br", null),
            React.createElement("br", null),
            React.createElement("br", null),
            React.createElement("br", null),
            React.createElement("br", null),
            React.createElement("br", null),
            React.createElement("div", { className: "row no-space" },
                React.createElement("div", { className: "col-md-6 no-space " },
                    React.createElement("div", { className: "row" },
                        React.createElement("div", { className: "col-md-3 round-image no-space kartica" },
                            React.createElement("img", { src: "./img/userProfiles/" + this.props.match.params.image, width: "90", height: "90" })),
                        React.createElement("div", { className: "col-md-5 no-space kartica" },
                            React.createElement("h4", null, this.props.match.params.name),
                            React.createElement("p", null,
                                " ",
                                this.props.match.params.position,
                                " "))),
                    React.createElement("div", { className: "row" },
                        React.createElement("div", { className: "col-md-8 kartica-tamna" },
                            React.createElement("p", null, this.props.match.params.profileDescription))),
                    React.createElement("br", null),
                    React.createElement("div", { className: "row" },
                        React.createElement("div", { className: "col-md-8 kartica-dugme" },
                            React.createElement("a", { href: "#", className: "kartica-dugme-a" }, "VIDI SVOJU SUDBINU "))),
                    React.createElement(Break_1.default, null),
                    React.createElement(Break_1.default, null)),
                React.createElement("div", { className: "col-md-6 kugla" },
                    React.createElement("h3", { className: "whitehed" }, "SERVISI"),
                    this.state.values.map(function (value) { return (React.createElement(react_router_dom_1.Link, { key: value.id, to: "/ServiceTarot/" + value.id + "/" + value.price + "/" + value.title + "/" + value.description },
                        React.createElement("div", { className: "col-md-4 tarotExpert" },
                            React.createElement("br", null),
                            React.createElement("img", { src: "./img/service.png", width: "150", height: "150" }),
                            React.createElement("div", { className: "about no-space" },
                                React.createElement("p", null,
                                    " ",
                                    value.price,
                                    " "),
                                React.createElement("p", null,
                                    " ",
                                    value.title,
                                    " "),
                                React.createElement("p", null,
                                    " ",
                                    value.shortDescription,
                                    " "),
                                React.createElement("br", null),
                                React.createElement("p", { className: "link" }, "Saznaj vise"))))); })))));
    };
    return DetailsTarot;
}(React.PureComponent));
exports.default = react_redux_1.connect()(DetailsTarot);
//# sourceMappingURL=DetailsTarot.js.map