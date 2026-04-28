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
require("./NavMenu.css");
var axios_1 = require("axios");
var Break_1 = require("./myComponents/Break");
var Profile = /** @class */ (function (_super) {
    __extends(Profile, _super);
    function Profile() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        //token = this.props.match.params.token;
        _this.token = localStorage.getItem('tokenUser');
        _this.state = {
            title: "",
            description: "",
            shortDescription: "",
            subType: "",
            price: "",
            profileName: "",
            file: ''
        };
        return _this;
    }
    Profile.prototype.handSubmit = function (e) {
        e.preventDefault();
        console.log(this.state);
        var xhr = new XMLHttpRequest();
        var url = "https://localhost:44373/api/employerServices/";
        xhr.open("POST", url, true);
        xhr.setRequestHeader("Content-Type", "application/json");
        xhr.setRequestHeader('Authorization', 'Bearer ' + this.token);
        xhr.onreadystatechange = function () {
            if (xhr.readyState === 4 && xhr.status === 200) {
                var json = JSON.parse(xhr.responseText);
                alert("Uspesno ste dodali servis!");
            }
        };
        this.setState({});
        var data = JSON.stringify({
            "title": this.state.title,
            "description": this.state.description,
            "shortDescription": this.state.shortDescription,
            "subType": this.state.subType,
            "price": this.state.price
        });
        console.log(data);
        xhr.send(data);
    };
    Profile.prototype.handSubmitProfile = function (e) {
        e.preventDefault();
        console.log(this.state);
        var xhr = new XMLHttpRequest();
        var url = "https://localhost:44373/api/user/";
        xhr.open("PUT", url, true);
        xhr.setRequestHeader("Content-Type", "application/json");
        xhr.setRequestHeader('Authorization', 'Bearer ' + this.token);
        xhr.onreadystatechange = function () {
            if (xhr.readyState === 4 && xhr.status === 200) {
                var json = JSON.parse(xhr.responseText);
                alert("Uspesno ste sacuvali promene!");
            }
        };
        this.setState({});
        var data = JSON.stringify({
            "name": this.state.profileName,
            "profileDescription": this.state.description
        });
        xhr.send(data);
    };
    Profile.prototype.handleFile = function (e) {
        console.log(e.target.files, "$$$$");
        console.log(e.target.files[0], "$$$$");
        var file = e.target.files[0];
        this.setState({
            file: file
        });
    };
    Profile.prototype.handleUpload = function (e) {
        //console.log(this.state, "THE STATE");
        var file = this.state.file;
        var formdata = new FormData();
        formdata.append('image', file);
        axios_1.default({
            url: 'https://localhost:44373/api/user/photo',
            method: "PUT",
            headers: {
                authorization: 'Bearer ' + this.token
            },
            data: formdata
        }).then(function (res) {
        });
    };
    Profile.prototype.Logout = function () {
        localStorage.setItem('tokenUser', "");
        localStorage.setItem('nameUser', "");
        localStorage.setItem('profileDescriptionUser', "");
        localStorage.setItem('imageUser', "");
        console.log("novi token " + localStorage.getItem('tokenUser'));
        window.location.replace('/becomeguru');
    };
    Profile.prototype.render = function () {
        var _this = this;
        return (React.createElement(React.Fragment, null,
            React.createElement("div", null,
                React.createElement("div", { className: "row no-space" },
                    React.createElement("div", { className: "container blurred no-space" })),
                React.createElement("div", { className: "row home-text no-space" },
                    React.createElement("div", { className: "col-md-1 no-space" }),
                    React.createElement("div", { className: "col-md-3 no-space" },
                        React.createElement("h3", { className: "text-center" }, "PROFIL"),
                        React.createElement("br", null),
                        React.createElement("img", { className: "center", src: "img/userProfiles/" + localStorage.getItem('imageUser'), width: "150", height: "150" }),
                        React.createElement("br", null),
                        React.createElement("br", null),
                        React.createElement("form", null,
                            React.createElement("input", { type: "file", name: "file", onChange: function (e) { return _this.handleFile(e); } }),
                            React.createElement("button", { type: "button", onClick: function (e) { return _this.handleUpload(e); } }, "UPLOAD")),
                        React.createElement("br", null),
                        React.createElement("hr", null),
                        React.createElement("form", { onSubmit: function (e) { return _this.handSubmitProfile(e); } },
                            React.createElement("input", { type: "text", name: "profileName", className: "bank-form", placeholder: "Unesi novo ime", 
                                //value={this.props.match.params.name}
                                required: true, onChange: function (e) { return _this.setState({ name: e.target.value }); } }),
                            React.createElement("textarea", { id: "textarea", name: "description", 
                                //value={this.props.match.params.profileDescription}
                                placeholder: "Unesi novi opis", onChange: function (e) { return _this.setState({ description: e.target.value }); } }),
                            React.createElement("button", { type: "submit" }, "SACUVAj"))),
                    React.createElement("div", { className: "col-md-1 no-space" }),
                    React.createElement("div", { className: "col-md-3 no-space" },
                        React.createElement("button", { type: "submit", onClick: this.Logout }, "Logout"),
                        React.createElement("h3", { className: "text-center" }, "Dodaj SERVIS"),
                        React.createElement(Break_1.default, null),
                        React.createElement(Break_1.default, null),
                        React.createElement("form", { onSubmit: function (e) { return _this.handSubmit(e); } },
                            React.createElement("input", { type: "text", name: "title", className: "bank-form", placeholder: "Title", required: true, onChange: function (e) { return _this.setState({ title: e.target.value }); } }),
                            React.createElement("input", { type: "text", name: "subType", className: "bank-form", placeholder: "SubType", required: true, onChange: function (e) { return _this.setState({ subType: e.target.value }); } }),
                            React.createElement("input", { type: "text", name: "price", className: "bank-form", placeholder: "Price", required: true, onChange: function (e) { return _this.setState({ price: e.target.value }); } }),
                            React.createElement("input", { type: "text", name: "shortDescription", className: "bank-form", placeholder: "Short Description", required: true, onChange: function (e) { return _this.setState({ shortDescription: e.target.value }); } }),
                            React.createElement("textarea", { id: "textarea", name: "description", placeholder: "Description", onChange: function (e) { return _this.setState({ description: e.target.value }); } }),
                            React.createElement("br", null),
                            React.createElement("button", { type: "submit" }, "DODAJ ")))),
                React.createElement(Break_1.default, null),
                React.createElement(Break_1.default, null))));
    };
    return Profile;
}(React.PureComponent));
exports.default = react_redux_1.connect()(Profile);
//# sourceMappingURL=Profile.js.map