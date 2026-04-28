import * as React from 'react';
import { connect } from 'react-redux';
import { Collapse, Container, Navbar, NavbarBrand, NavbarToggler, NavItem, NavLink } from 'reactstrap';
import { Link } from 'react-router-dom';
import './NavMenu.css';
import i18next from "i18next";
import Break from './myComponents/Break';
import Question from './myComponents/Question';




class Support extends React.PureComponent {
    

    public render() {
        return (
            <React.Fragment>
                <Break />
                <Break />
                <h3 className="white-quest"> Cesto postavljna pitanja </h3>
                <Question />
                <Break />
                <Break />
                <div className="white-fixed"></div>
            </React.Fragment>
        );
    }

}

export default connect()(Support);