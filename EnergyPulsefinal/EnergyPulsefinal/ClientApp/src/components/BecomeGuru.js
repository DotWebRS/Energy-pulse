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
var reactstrap_1 = require("reactstrap");
var react_router_dom_1 = require("react-router-dom");
require("./NavMenu.css");
var Break_1 = require("./myComponents/Break");
var BecomeGuru = /** @class */ (function (_super) {
    __extends(BecomeGuru, _super);
    function BecomeGuru(props) {
        var _this = _super.call(this, props) || this;
        _this.state = {
            email: "",
            password: ""
        };
        return _this;
    }
    BecomeGuru.prototype.handSubmit = function (e) {
        e.preventDefault();
        var errorp = document.getElementById("error");
        var xhr = new XMLHttpRequest();
        var url = "https://localhost:44373/api/user/login";
        xhr.open("POST", url, true);
        xhr.setRequestHeader("Content-Type", "application/json");
        xhr.onreadystatechange = function () {
            if (xhr.readyState === 4 && xhr.status === 200) {
                var json = JSON.parse(xhr.responseText);
                localStorage.setItem('tokenUser', json.token);
                localStorage.setItem('nameUser', json.name);
                localStorage.setItem('profileDescriptionUser', json.profileDescription);
                localStorage.setItem('imageUser', json.image);
                console.log("iz lokalnog srot uzimam opis " + localStorage.getItem('profileDescriptionUser'));
                window.location.replace('/profile/' + json.token + "/" + json.name + "/" + json.profileDescription + "/" + json.image);
            }
            if (xhr.status === 401) {
                errorp.innerHTML = "Pogresili ste email ili sifru!";
            }
        };
        var data = JSON.stringify({
            "email": this.state.email,
            "password": this.state.password
        });
        xhr.send(data);
        this.setState({});
    };
    BecomeGuru.prototype.render = function () {
        var _this = this;
        return (React.createElement(React.Fragment, null,
            React.createElement("div", null,
                React.createElement("div", { className: "row no-space" },
                    React.createElement("div", { className: "container blurred-2 no-space" })),
                React.createElement("div", { className: "row no-space" },
                    React.createElement("div", { className: "col-md-12 header" },
                        React.createElement("h3", null, "Login"),
                        React.createElement("br", null))),
                React.createElement("div", { className: "row no-space form" },
                    React.createElement("div", { className: "col-md-6 center" },
                        React.createElement("form", { onSubmit: function (e) { return _this.handSubmit(e); } },
                            React.createElement("input", { type: "email", name: "email", className: "bank-form", placeholder: "Email", required: true, onChange: function (e) { return _this.setState({ email: e.target.value }); } }),
                            React.createElement("input", { type: "password", name: "password", className: "bank-form", placeholder: "Password", required: true, onChange: function (e) { return _this.setState({ password: e.target.value }); } }),
                            React.createElement("br", null),
                            React.createElement("p", { id: "error" }, " "),
                            React.createElement("button", { type: "submit" }, "Uloguj se "),
                            React.createElement(Break_1.default, null),
                            React.createElement(Break_1.default, null),
                            React.createElement(reactstrap_1.NavLink, { tag: react_router_dom_1.Link, className: "readmore", to: "/registration" }, "REGISTRUJ SE")))),
                React.createElement("div", { className: "col-md-6 no-space" },
                    React.createElement("img", { className: "women-payment", src: "./img/women.png" })))));
    };
    return BecomeGuru;
}(React.PureComponent));
exports.default = react_redux_1.connect()(BecomeGuru);
//# sourceMappingURL=BecomeGuru.js.map