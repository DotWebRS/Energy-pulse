import * as React from 'react';
import { connect } from 'react-redux';
import { Collapse, Container, Navbar, NavbarBrand, NavbarToggler, NavItem, NavLink } from 'reactstrap';
import { Link } from 'react-router-dom';
import Axios from 'axios';
import Book from '../myComponents/Book';
import Break from '../myComponents/Break';
import Kristal from './Kristal';


class Kristali extends React.PureComponent {

    public render() {
        return (
            <React.Fragment>
                <Break />
                <Break />
                
                <div>
                    <Link to={``}  >
                        <Kristal />
                        <Kristal />
                        <Kristal />
                    </Link>
                </div>
                <Break />
                <div className="white-fixed"></div>
            </React.Fragment>
        );
    }

}


export default connect()(Kristali);


