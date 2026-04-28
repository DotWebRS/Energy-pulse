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
var Registration = /** @class */ (function (_super) {
    __extends(Registration, _super);
    function Registration(props) {
        var _this = _super.call(this, props) || this;
        _this.state = {
            name: "",
            username: "",
            email: "",
            password: "",
            position: "",
            profileDescription: "",
            type: "",
        };
        return _this;
    }
    Registration.prototype.handSubmit = function (e) {
        e.preventDefault();
        console.log(this.state);
        var xhr = new XMLHttpRequest();
        var url = "https://localhost:44373/api/user/register";
        xhr.open("POST", url, true);
        xhr.setRequestHeader("Content-Type", "application/json");
        xhr.onreadystatechange = function () {
            if (xhr.readyState === 4 && xhr.status === 200) {
                var json = JSON.parse(xhr.responseText);
                alert("Uspesno ste se registrovali!");
                window.location.replace("https://localhost:44373/becomeguru");
            }
        };
        this.setState({});
        var data = JSON.stringify({
            "name": this.state.name,
            "userName": this.state.username,
            "email": this.state.email,
            "password": this.state.password,
            "position": this.state.position,
            "profileDescription": this.state.profileDescription,
            "type": this.state.type
        });
        xhr.send(data);
    };
    Registration.prototype.render = function () {
        var _this = this;
        //console.log(this.state);
        return (React.createElement(React.Fragment, null,
            React.createElement("div", null,
                React.createElement("div", { className: "row no-space" },
                    React.createElement("div", { className: "container blurred-2 no-space" })),
                React.createElement("div", { className: "row no-space" },
                    React.createElement("div", { className: "col-md-12 header" },
                        React.createElement("h3", null, "Become a member"),
                        React.createElement("br", null))),
                React.createElement("div", { className: "row no-space form" },
                    React.createElement("div", { className: "col-md-6 center" },
                        React.createElement("form", { onSubmit: function (e) { return _this.handSubmit(e); } },
                            React.createElement("input", { type: "text", name: "name", className: "bank-form", placeholder: "Full name", required: true, onChange: function (e) { return _this.setState({ name: e.target.value }); } }),
                            React.createElement("input", { type: "text", name: "username", className: "bank-form", placeholder: "Username", required: true, onChange: function (e) { return _this.setState({ username: e.target.value }); } }),
                            React.createElement("input", { type: "email", name: "email", className: "bank-form", placeholder: "Email", required: true, onChange: function (e) { return _this.setState({ email: e.target.value }); } }),
                            React.createElement("input", { type: "password", name: "password", className: "bank-form", placeholder: "Password", required: true, onChange: function (e) { return _this.setState({ password: e.target.value }); } }),
                            React.createElement("input", { type: "text", name: "position", className: "bank-form", placeholder: "Position", required: true, onChange: function (e) { return _this.setState({ position: e.target.value }); } }),
                            React.createElement("select", { id: "typeMem", name: "type", onChange: function (e) { return _this.setState({ type: e.target.value }); } },
                                React.createElement("option", { value: "Astrologer" }, "Astrologer"),
                                React.createElement("option", { value: "TarotReader" }, "Tarot Reader"),
                                React.createElement("option", { value: "Reiki" }, "Reiki"),
                                React.createElement("option", { value: "LifeCouch" }, "Life Couch")),
                            React.createElement("textarea", { id: "textarea", name: "profileDescription", placeholder: "Profile description", onChange: function (e) { return _this.setState({ profileDescription: e.target.value }); } }),
                            React.createElement("br", null),
                            React.createElement("button", { type: "submit" }, "registruj se ")))),
                React.createElement("div", { className: "col-md-6 no-space" },
                    React.createElement("img", { className: "women-payment", src: "./img/women.png" })))));
    };
    return Registration;
}(React.PureComponent));
exports.default = react_redux_1.connect()(Registration);
//# sourceMappingURL=Registration.js.map