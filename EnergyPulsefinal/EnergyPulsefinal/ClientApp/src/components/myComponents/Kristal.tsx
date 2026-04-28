import * as React from 'react';
import { connect } from 'react-redux';
import { Collapse, Container, Navbar, NavbarBrand, NavbarToggler, NavItem, NavLink } from 'reactstrap';
import { Link } from 'react-router-dom';
import Axios from 'axios';


class Kristal extends React.PureComponent {

    public render() {
        return (
            <React.Fragment>

                <Link to={'/DetailsKristal'}  >
                    <div className="col-md-4 library">
                        <img src="./img/kristal.png" width="100%" height="200" />
                        <div className="about no-space">
                            <p> IME KRISTALA </p>
                            <p> $350 </p>
                            <p> Kratak opis kristala u dve recenice najvise</p>
                            <p className="readmore">Saznaj vise</p>
                        </div>
                    </div>
                </Link>

            </React.Fragment>
        );
    }


}



export default connect()(Kristal);


