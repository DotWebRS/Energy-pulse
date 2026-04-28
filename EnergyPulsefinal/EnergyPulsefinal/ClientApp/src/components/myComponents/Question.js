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
var react_collapsible_1 = require("react-collapsible");
var Break_1 = require("./Break");
var Question = /** @class */ (function (_super) {
    __extends(Question, _super);
    function Question(props) {
        var _this = _super.call(this, props) || this;
        _this.state = {
            values: [],
            fullname: "",
            email: "",
            subject: "",
            question: ""
        };
        return _this;
    }
    Question.prototype.handSubmit = function (e) {
        e.preventDefault();
        console.log(this.state);
        var xhr = new XMLHttpRequest();
        var url = "";
        xhr.open("POST", url, true);
        xhr.setRequestHeader("Content-Type", "application/json");
        xhr.onreadystatechange = function () {
            if (xhr.readyState === 4 && xhr.status === 200) {
                var json = JSON.parse(xhr.responseText);
            }
        };
        this.setState({});
        var data = JSON.stringify({
            fullname: this.state.fullname,
            email: this.state.email,
            subject: this.state.subject,
            question: this.state.question,
        });
        xhr.send(data);
    };
    Question.prototype.componentDidMount = function () {
        this.setState({
            values: [
                { id: 1, question: 'Neko pitanje?', answer: 'Contrary to popular belief, Lorem Ipsum is not simply random text. It has roots in a piece of classical Latin literature from 45 BC, making it over 2000 years old. Richard McClintock, a Latin professor at Hampden-Sydney College in Virginia, looked up one of the more obscure Latin words, consectetur, from a Lorem Ipsum passage, and going through the cites of the word in classical literature, discovered the undoubtable source. Lorem Ipsum comes from sections 1.10.32 and 1.10.33 of "de Finibus Bonorum et Malorum" (The Extremes of Good and Evil) by Cicero, written in 45 BC. This book is a treatise on the theory of ethics, very popular during the Renaissance. ' },
                { id: 2, question: 'Neko pitanje?', answer: 'Contrary to popular belief, Lorem Ipsum is not simply random text. It has roots in a piece of classical Latin literature from 45 BC, making it over 2000 years old. Richard McClintock, a Latin professor at Hampden-Sydney College in Virginia, looked up one of the more obscure Latin words, consectetur, from a Lorem Ipsum passage, and going through the cites of the word in classical literature, discovered the undoubtable source. Lorem Ipsum comes from sections 1.10.32 and 1.10.33 of "de Finibus Bonorum et Malorum" (The Extremes of Good and Evil) by Cicero, written in 45 BC. This book is a treatise on the theory of ethics, very popular during the Renaissance. ' },
                { id: 3, question: 'Neko pitanje?', answer: 'Contrary to popular belief, Lorem Ipsum is not simply random text. It has roots in a piece of classical Latin literature from 45 BC, making it over 2000 years old. Richard McClintock, a Latin professor at Hampden-Sydney College in Virginia, looked up one of the more obscure Latin words, consectetur, from a Lorem Ipsum passage, and going through the cites of the word in classical literature, discovered the undoubtable source. Lorem Ipsum comes from sections 1.10.32 and 1.10.33 of "de Finibus Bonorum et Malorum" (The Extremes of Good and Evil) by Cicero, written in 45 BC. This book is a treatise on the theory of ethics, very popular during the Renaissance. ' },
                { id: 4, question: 'Neko pitanje?', answer: 'Contrary to popular belief, Lorem Ipsum is not simply random text. It has roots in a piece of classical Latin literature from 45 BC, making it over 2000 years old. Richard McClintock, a Latin professor at Hampden-Sydney College in Virginia, looked up one of the more obscure Latin words, consectetur, from a Lorem Ipsum passage, and going through the cites of the word in classical literature, discovered the undoubtable source. Lorem Ipsum comes from sections 1.10.32 and 1.10.33 of "de Finibus Bonorum et Malorum" (The Extremes of Good and Evil) by Cicero, written in 45 BC. This book is a treatise on the theory of ethics, very popular during the Renaissance. ' }
            ]
        });
    };
    Question.prototype.render = function () {
        var _this = this;
        console.log(this.state);
        return (React.createElement(React.Fragment, null,
            React.createElement("div", null,
                React.createElement("div", { className: "col-md-8 center" },
                    React.createElement(react_collapsible_1.default, { trigger: "Prvo pitanje" },
                        React.createElement("br", null),
                        React.createElement("p", null, "This is the collapsible content. It can be any element or React component you like.")),
                    React.createElement(react_collapsible_1.default, { trigger: "Drugo Pitanje" },
                        React.createElement("br", null),
                        React.createElement("p", null, "This is the collapsible content. It can be any element or React component you like.")),
                    React.createElement(react_collapsible_1.default, { trigger: "trece pitanje" },
                        React.createElement("br", null),
                        React.createElement("p", null, "This is the collapsible content. It can be any element or React component you like.")),
                    React.createElement(react_collapsible_1.default, { trigger: "cetvrto pitanje" },
                        React.createElement("br", null),
                        React.createElement("p", null, "This is the collapsible content. It can be any element or React component you like."))),
                React.createElement("br", null),
                React.createElement("div", { className: "row center no-space" },
                    React.createElement("h4", { className: "white-quest" }, " Postavi pitanje"),
                    React.createElement("form", { onSubmit: function (e) { return _this.handSubmit(e); } },
                        React.createElement("div", { className: "col-md-6 center" },
                            React.createElement("input", { type: "text", name: "fullname", className: "bank-form", placeholder: "Full name", required: true, onChange: function (e) { return _this.setState({ fullname: e.target.value }); } }),
                            React.createElement("input", { type: "email", name: "email", className: "bank-form", placeholder: "Email", required: true, onChange: function (e) { return _this.setState({ email: e.target.value }); } }),
                            React.createElement("input", { type: "text", name: "subject", className: "bank-form", placeholder: "Subject", required: true, onChange: function (e) { return _this.setState({ subject: e.target.value }); } }),
                            React.createElement("textarea", { id: "textarea", name: "question", placeholder: "Question", onChange: function (e) { return _this.setState({ question: e.target.value }); } }),
                            React.createElement("button", { type: "submit" }, "POSALJI"))),
                    React.createElement(Break_1.default, null),
                    React.createElement(Break_1.default, null),
                    React.createElement(Break_1.default, null)))));
    };
    return Question;
}(React.PureComponent));
exports.default = react_redux_1.connect()(Question);
//# sourceMappingURL=Question.js.map