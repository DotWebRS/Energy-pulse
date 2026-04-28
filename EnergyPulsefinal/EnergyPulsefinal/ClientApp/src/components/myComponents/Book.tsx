import * as React from 'react';
import { connect } from 'react-redux';
import { Collapse, Container, Navbar, NavbarBrand, NavbarToggler, NavItem, NavLink } from 'reactstrap';
import { Link } from 'react-router-dom';
import Axios from 'axios';


class Book extends React.PureComponent {

    public render() {
        return (
            <React.Fragment>

                <Link to={'/DetailsBook'}  >
                    <div className="col-md-4 library">
                        <img src="./img/knjiga.png" width="100%" height="100%" />
                        <div className="about no-space">
                            <p> NASLOV KNJIGE </p>
                            <p className="readmore">Saznaj vise</p>          
                        </div>
                    </div>
                </Link>

            </React.Fragment>
        );
    }


}



export default connect()(Book);


