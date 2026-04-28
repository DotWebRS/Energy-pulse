import * as React from 'react';
import { connect } from 'react-redux';
import { Collapse, Container, Navbar, NavbarBrand, NavbarToggler, NavItem, NavLink } from 'reactstrap';
import { Link, RouteComponentProps } from 'react-router-dom';
import '../NavMenu.css';
import Axios from 'axios';
import Break from './Break'

interface RouteInfo {
    id: any
    name: any
    position: any
    profileDescription: any
}

interface ComponentProps extends RouteComponentProps<RouteInfo> {

}

class DetailsBook extends React.PureComponent<ComponentProps>{

    trebami = this.props.match.params.id;
    public render() {
        return (
            <React.Fragment>
                <Break />
                <Break />
                <div className="">
                    <div className="row no-space details">
                        <div className="col-md-3">
                            <br />
                            <img src="./img/knjiga.png" width="200" height="300" alt="slika knjige" />    
                        </div>
                        <div className="col-md-9">
                            <br />
                            <h3>NASLOV</h3>
                            <h5>AUTOR</h5>
                            <hr />
                            <p>Contrary to popular belief, Lorem Ipsum is not simply random text. It has roots in a piece of classical Latin literature from 45 BC, making it over 2000 years old. ested. Sections 1.10.32 and 1.10.33 from "de Finibus Bonorum et Malorum" by Cicero are also reproduced in their exact original form, accompanied by English versions from the 1914 translation by H. Rackham.</p>
                            <br />
                            
                                <NavLink tag={Link} className="readmore" to="">DOWNLOAD</NavLink>
                            
                        </div>
                    </div>
                </div>
                <Break />
                <Break />
            </React.Fragment>
        );
    }


}


export default connect()(DetailsBook);

