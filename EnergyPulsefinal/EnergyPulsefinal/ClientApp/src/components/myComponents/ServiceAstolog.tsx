import * as React from 'react';
import { connect } from 'react-redux';
import { Collapse, Container, Navbar, NavbarBrand, NavbarToggler, NavItem, NavLink } from 'reactstrap';
import { Link, RouteComponentProps } from 'react-router-dom';
import '../NavMenu.css';
import Axios from 'axios';
import Break from './Break';

interface RouteInfo {
    id: any
    price: any
    title: any
    description: any
}

interface ComponentProps extends RouteComponentProps<RouteInfo> {

}

class ServiceAstrolog extends React.PureComponent<ComponentProps> {
   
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
                            <img src="./img/service.png" width="200" height="200" alt="slika servisa" />
                        </div>
                        <div className="col-md-9">
                            <br />
                            <h5>{this.props.match.params.title}</h5>
                            <h3>${this.props.match.params.price}</h3>
                            <hr />
                            <p>{this.props.match.params.description}</p>
                            <br />
                        </div>
                    </div>
                </div>
                <Break />
                <Break />
            </React.Fragment>
        );
    }



}


export default connect()(ServiceAstrolog);
