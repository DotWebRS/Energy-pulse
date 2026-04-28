import * as React from 'react';
import { connect } from 'react-redux';
import { Collapse, Container, Navbar, NavbarBrand, NavbarToggler, NavItem, NavLink } from 'reactstrap';
import { Link } from 'react-router-dom';
import '../NavMenu.css';
import Axios from 'axios';


class Paket extends React.PureComponent {
    state = {
        values: []
    };

    componentDidMount() {
        Axios.get('https://localhost:44373/api/specialOffersLC')
            .then((response) => {
                this.setState({
                    values: response.data
                })
            })
    }

    public render() {
        return (
            <React.Fragment>
                {this.state.values.map((value: any) => (
                    <Link key={value.id} to={`/DetailsPaketi/${value.id}/${value.title}/${value.shortDescription}/${value.description}/${value.price}/${value.image}`}  >
                        <div className="col-md-4 tarotExpert">
                            <br />
                            <img src="./img/service.png" width="150" height="150" />
                            <div className="about no-space">
                                <p> $150 </p>
                                <p> {value.title} </p>
                                <p> {value.shortDescription} </p>
                                <p> {value.price} </p>
                                
                                <br />
                                <p className="link">Saznaj vise</p>
                            </div>
                        </div>
                    </Link>
                ))}
            </React.Fragment>
        );
    }


}


export default connect()(Paket);
