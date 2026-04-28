import * as React from 'react';
import { connect } from 'react-redux';
import { Collapse, Container, Navbar, NavbarBrand, NavbarToggler, NavItem, NavLink } from 'reactstrap';
import { Link, RouteComponentProps } from 'react-router-dom';
import '../NavMenu.css';
import Axios from 'axios';
import Break from './Break'


interface RouteInfoPromotion {
    id: any
    title: any
    shortDescription: any
    description: any
    price: any
    image: any
}

interface ComponentProps extends RouteComponentProps<RouteInfoPromotion> {

}

class DetailsPromocija extends React.PureComponent<ComponentProps> {

    public render() {
        return (
            <React.Fragment>
                <Break />
                <Break />
                <div className="">
                    <div className="row no-space details">
                        <div className="col-md-3">
                            <br />
                            <img src="./img/gift.png" width="200" height="200" alt="slika knjige" />
                        </div>
                        <div className="col-md-9">
                            <br />
                            <h3>{this.props.match.params.title}</h3>
                            <h5>${this.props.match.params.price}</h5>
                            <hr />
                            <p>{this.props.match.params.description}</p>
                             <br />

                            <NavLink tag={Link} className="readmore" to="">BUY</NavLink>

                        </div>
                    </div>
                </div>
                <Break />
                <Break />
            </React.Fragment>
        );
    }


}


export default connect()(DetailsPromocija);

