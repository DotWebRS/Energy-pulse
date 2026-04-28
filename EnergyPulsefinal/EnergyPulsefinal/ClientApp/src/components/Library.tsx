import * as React from 'react';
import { connect } from 'react-redux';
import { Collapse, Container, Navbar, NavbarBrand, NavbarToggler, NavItem, NavLink } from 'reactstrap';
import { Link } from 'react-router-dom';
import Axios from 'axios';
import Book from './myComponents/Book';
import Break from './myComponents/Break';


class Library extends React.PureComponent {
    
    public render() {
        return (
            <React.Fragment>
                <Break />
                <Break />
                <div className="row">
                    <select className="center">
                        <option value="All">Sve</option>
                        <option value="Astrology">Astrology</option>
                        <option value="Tarot">Tarot</option>
                        <option value="Reiki">Reiki</option>
                        <option value="LifeCouch">Life Couch</option>
                    </select>
                </div>
                <div>
                    <Link to={``}  >
                        <Book />  
                        <Book />  
                        <Book />  
                    </Link>
                </div>
                <Break />
                <div className="white-fixed"></div>
            </React.Fragment>
        );
    }


}



export default connect()(Library);


