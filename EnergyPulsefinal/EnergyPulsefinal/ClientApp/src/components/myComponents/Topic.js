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
var axios_1 = require("axios");
var Topic = /** @class */ (function (_super) {
    __extends(Topic, _super);
    function Topic() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.state = {
            values: []
        };
        return _this;
    }
    Topic.prototype.componentDidMount = function () {
        var _this = this;
        axios_1.default.get('https://localhost:44373/api/forumTheme/list/all')
            .then(function (response) {
            _this.setState({
                values: response.data
            });
        });
    };
    Topic.prototype.render = function () {
        return (React.createElement(React.Fragment, null, this.state.values.map(function (value) { return (React.createElement(react_router_dom_1.Link, { to: "/TopicDetails/" + value.id, style: { textDecoration: 'none' }, key: value.id },
            React.createElement("div", { className: "row no-space topic" },
                React.createElement("div", { className: "col-md-10" },
                    React.createElement("h3", null, value.title),
                    React.createElement("p", null,
                        value.ownerName,
                        " ")),
                React.createElement("div", { className: "col-md-1 komentari" },
                    React.createElement("img", { src: "./img/chat.png" })),
                React.createElement("div", { className: "col-md-1 komentari" },
                    React.createElement("h5", null, value.numberOfMessages))))); })));
    };
    return Topic;
}(React.PureComponent));
exports.default = react_redux_1.connect()(Topic);
//# sourceMappingURL=Topic.js.map