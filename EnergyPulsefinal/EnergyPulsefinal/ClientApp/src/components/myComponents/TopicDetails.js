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
var axios_1 = require("axios");
var Break_1 = require("./Break");
var TopicDetails = /** @class */ (function (_super) {
    __extends(TopicDetails, _super);
    function TopicDetails() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.newid = _this.props.match.params.id;
        _this.state = {
            values: [],
            nick: "",
            comm: ""
        };
        return _this;
    }
    TopicDetails.prototype.componentDidMount = function () {
        var _this = this;
        console.log(this.newid);
        axios_1.default.get('https://localhost:44373/api/forumMessages/list/' + this.newid)
            .then(function (response) {
            _this.setState({
                values: response.data
            });
        });
    };
    TopicDetails.prototype.handSubmit = function (e) {
        e.preventDefault();
        console.log(this.state);
        var xhr = new XMLHttpRequest();
        var url = "https://localhost:44373/api/forumMessages/";
        xhr.open("POST", url, true);
        xhr.setRequestHeader("Content-Type", "application/json");
        xhr.onreadystatechange = function () {
            if (xhr.readyState === 4 && xhr.status === 200) {
                var json = JSON.parse(xhr.responseText);
                window.location.reload(false);
            }
        };
        this.setState({});
        var data = JSON.stringify({
            "forumThemeId": this.newid,
            "authorName": this.state.nick,
            "text": this.state.comm
        });
        console.log(data);
        xhr.send(data);
    };
    TopicDetails.prototype.render = function () {
        var _this = this;
        return (React.createElement(React.Fragment, null,
            React.createElement(Break_1.default, null),
            React.createElement(Break_1.default, null),
            React.createElement("h2", { className: "white-naslov" }, " Naslov teme "),
            this.state.values.map(function (value) { return (React.createElement("div", { className: "", key: value.id },
                React.createElement("div", { className: "row no-space" },
                    React.createElement("div", { className: "col-md-12" },
                        React.createElement("br", null),
                        React.createElement("div", { className: "row no-space komentar" },
                            React.createElement("div", { className: "col-md-12" },
                                React.createElement("h5", null, value.text),
                                React.createElement("p", null,
                                    value.createDate.slice(0, 10),
                                    ", \u00A0 ",
                                    value.authorName))))))); }),
            React.createElement("div", { className: "row no-space" },
                React.createElement("div", { className: "col-md-6 center" },
                    React.createElement(Break_1.default, null),
                    React.createElement("form", { onSubmit: function (e) { return _this.handSubmit(e); } },
                        React.createElement("input", { type: "text", name: "nick", className: "bank-form", placeholder: "Nick", required: true, onChange: function (e) { return _this.setState({ nick: e.target.value }); } }),
                        React.createElement("textarea", { id: "textarea", name: "comm", placeholder: "komentar upisi ovde", onChange: function (e) { return _this.setState({ comm: e.target.value }); } }),
                        React.createElement("br", null),
                        React.createElement("button", { type: "submit" }, "Postavi komentar ")))),
            React.createElement(Break_1.default, null),
            React.createElement(Break_1.default, null)));
    };
    return TopicDetails;
}(React.PureComponent));
exports.default = react_redux_1.connect()(TopicDetails);
//# sourceMappingURL=TopicDetails.js.map