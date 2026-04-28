import * as React from 'react';
import { connect } from 'react-redux';
import { Collapse, Container, Navbar, NavbarBrand, NavbarToggler, NavItem, NavLink } from 'reactstrap';
import { Link } from 'react-router-dom';
import './NavMenu.css';
import i18next from "i18next";
import { strict } from 'assert';
import Promocija from './Promocija';


class Promocije extends React.PureComponent{

    public render() {
        return (
            <React.Fragment>
                <div>
                    <div className="row no-space">
                        <div className="container blurred-2 no-space">
                        </div>
                    </div>
                    <div className="row no-space">
                        <div className="col-md-12 header">
                            <h3>Promocije</h3>
                            <br />
                            <Promocija />
                        </div>
                    </div>
                 
                   
                </div>
            </React.Fragment>
        );
    }

}

export default connect()(Promocije);