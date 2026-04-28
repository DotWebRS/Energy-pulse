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
var Break_1 = require("./myComponents/Break");
var Topic_1 = require("./myComponents/Topic");
var Forum = /** @class */ (function (_super) {
    __extends(Forum, _super);
    function Forum(props) {
        var _this = _super.call(this, props) || this;
        _this.state = {
            title: "",
            ownerName: "",
            category: "",
            zeljena: ""
        };
        return _this;
    }
    Forum.prototype.FormShow = function () {
        var pravljenjeTeme = document.getElementById("pravljenjeTeme");
        var dugm = document.getElementById("dugm");
        pravljenjeTeme.style.visibility = "visible";
        dugm.style.display = "none";
    };
    Forum.prototype.handSubmit = function (e) {
        e.preventDefault();
        var xhr = new XMLHttpRequest();
        var url = "https://localhost:44373/api/forumTheme";
        xhr.open("POST", url, true);
        xhr.setRequestHeader("Content-Type", "application/json");
        xhr.onreadystatechange = function () {
            if (xhr.readyState === 4 && xhr.status === 200) {
                var json = JSON.parse(xhr.responseText);
                window.location.reload(false);
            }
        };
        var data = JSON.stringify({
            "title": this.state.title,
            "ownerName": this.state.ownerName,
            "category": this.state.category
        });
        console.log(data);
        xhr.send(data);
        this.setState({});
    };
    Forum.prototype.render = function () {
        var _this = this;
        return (React.createElement(React.Fragment, null,
            React.createElement(Break_1.default, null),
            React.createElement(Break_1.default, null),
            React.createElement("h3", { className: "readmore", onClick: this.FormShow, id: "dugm" }, "Napravi novu temu"),
            React.createElement("div", { className: "row no-space center pravljenjeTeme", id: "pravljenjeTeme" },
                React.createElement("form", { onSubmit: function (e) { return _this.handSubmit(e); } },
                    React.createElement("input", { type: "text", name: "title", className: "bank-form", placeholder: "Topic", required: true, onChange: function (e) { return _this.setState({ title: e.target.value }); } }),
                    React.createElement("input", { type: "text", name: "ownerName", className: "bank-form", placeholder: "Name", required: true, onChange: function (e) { return _this.setState({ ownerName: e.target.value }); } }),
                    React.createElement("select", { placeholder: "Izaberi", className: "center category", name: "category", onChange: function (e) { return _this.setState({ category: e.target.value }); } },
                        React.createElement("option", { value: "Other" }, "Other"),
                        React.createElement("option", { value: "Astrology" }, "Astrology"),
                        React.createElement("option", { value: "Tarot" }, "Tarot"),
                        React.createElement("option", { value: "Reiki" }, "Reiki"),
                        React.createElement("option", { value: "LifeCouch" }, "Life Couch")),
                    React.createElement("button", { type: "submit" }, "Napravi "))),
            React.createElement(Break_1.default, null),
            React.createElement("div", { className: "center category" }),
            React.createElement("select", { className: "", name: "zeljena", onChange: function (e) { return _this.setState({ zeljena: e.target.value }); } },
                " >",
                React.createElement("option", { value: "All" }, "All"),
                React.createElement("option", { value: "Astrology" }, "Astrology"),
                React.createElement("option", { value: "Tarot" }, "Tarot"),
                React.createElement("option", { value: "Reiki" }, "Reiki"),
                React.createElement("option", { value: "LifeCouch" }, "Life Couch"),
                React.createElement("option", { value: "Other" }, "Other")),
            React.createElement(Break_1.default, null),
            React.createElement(Topic_1.default, null),
            React.createElement(Break_1.default, null),
            React.createElement(Break_1.default, null)));
    };
    return Forum;
}(React.PureComponent));
exports.default = react_redux_1.connect()(Forum);
//# sourceMappingURL=Forum.js.map