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
var Komentar = /** @class */ (function (_super) {
    __extends(Komentar, _super);
    function Komentar() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.state = {
            values: []
        };
        return _this;
    }
    Komentar.prototype.componentDidMount = function () {
        var _this = this;
        axios_1.default.get('https://localhost:44373/api/forumMessages/list/daef15ce-254a-472c-a382-46033198cbd7')
            .then(function (response) {
            _this.setState({
                values: response.data
            });
        });
    };
    Komentar.prototype.render = function () {
        return (React.createElement(React.Fragment, null, this.state.values.map(function (value) { return (React.createElement("div", { className: "row no-space komentar" },
            React.createElement("div", { className: "col-md-12" },
                React.createElement("h5", null, value.text),
                React.createElement("p", null,
                    value.createDate,
                    ", ",
                    value.authorName,
                    " ")))); })));
    };
    return Komentar;
}(React.PureComponent));
exports.default = react_redux_1.connect()(Komentar);
//# sourceMappingURL=Komentar.js.map