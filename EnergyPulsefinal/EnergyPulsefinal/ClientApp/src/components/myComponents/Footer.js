"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var React = require("react");
var react_redux_1 = require("react-redux");
var Footer = function () { return (React.createElement("div", null,
    React.createElement("div", { className: "row footer" },
        React.createElement("div", { className: "col-md-7" }),
        React.createElement("div", { className: "col-md-2 social" },
            React.createElement("img", { className: "icon", src: "./img/fb.png", alt: "facebook" }),
            React.createElement("img", { className: "icon", src: "./img/insta.png", alt: "instagram" })),
        React.createElement("div", { className: "col-md-3" },
            React.createElement("p", { className: "niplusplus" }, "POWERED BY"),
            React.createElement("img", { className: "niplusplus", src: "./img/ni.png", alt: "Ni plus plus", width: "114", height: "50" }))))); };
exports.default = react_redux_1.connect()(Footer);
//# sourceMappingURL=Footer.js.map