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
var Payment = /** @class */ (function (_super) {
    __extends(Payment, _super);
    function Payment() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    Payment.prototype.render = function () {
        return (React.createElement(React.Fragment, null,
            React.createElement("div", null,
                React.createElement("div", { className: "row no-space" },
                    React.createElement("div", { className: "container blurred-2 no-space" })),
                React.createElement("div", { className: "row no-space" },
                    React.createElement("div", { className: "col-md-12 header" },
                        React.createElement("h3", null, "Payment"),
                        React.createElement("p", null, "Choose payment method below"))),
                React.createElement("div", { className: "row no-space center" },
                    React.createElement("div", { className: "col-md-4 pay-rectangle" },
                        React.createElement("h1", null, "PayPal")),
                    React.createElement("br", null)),
                React.createElement("div", { className: "row no-space form" },
                    React.createElement("div", { className: "col-md-6 center" },
                        React.createElement("form", null,
                            React.createElement("p", { className: "gold-text" }, "Client info"),
                            React.createElement("input", { type: "text", className: "bank-form", placeholder: "Full name" }),
                            React.createElement("input", { type: "text", className: "bank-form", placeholder: "Address" }),
                            React.createElement("input", { type: "text", className: "bank-form", placeholder: "Full name" }),
                            React.createElement("input", { type: "text", className: "bank-form", placeholder: "Address" }),
                            React.createElement("p", { className: "gold-text" }, "Client info"),
                            React.createElement("input", { type: "text", className: "bank-form", placeholder: "Full name" }),
                            React.createElement("input", { type: "text", className: "bank-form", placeholder: "Address" }),
                            React.createElement("input", { type: "text", className: "bank-form", placeholder: "Full name" }),
                            React.createElement("input", { type: "text", className: "bank-form", placeholder: "Address" }),
                            React.createElement("input", { type: "submit", value: "Submit" })))),
                React.createElement("div", { className: "col-md-6 no-space" },
                    React.createElement("img", { className: "women-payment", src: "./img/women.png" })))));
    };
    return Payment;
}(React.PureComponent));
exports.default = Payment;
//# sourceMappingURL=Payment.js.map