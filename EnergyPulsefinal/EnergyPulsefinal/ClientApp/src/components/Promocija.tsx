import * as React from 'react';
import { connect } from 'react-redux';
import { Collapse, Container, Navbar, NavbarBrand, NavbarToggler, NavItem, NavLink } from 'reactstrap';
import { Link } from 'react-router-dom';
import Axios from 'axios';


class Promocija extends React.PureComponent {
    state = {
        values: []
    };

    componentDidMount() {
        Axios.get('https://localhost:44373/api/promotions')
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
                    <Link key={value.id} to={`/DetailsPromocija/${value.id}/${value.title}/${value.shortDescription}/${value.description}/${value.price}/${value.image}`}  >
                    <div className="col-md-4 library">
                        <img src="./img/gift.png" width="100%" height="160" />
                        <div className="about no-space">
                                <p> {value.title} </p>
                                <p> ${value.price}</p>
                                <p> {value.shortDescription}</p>
                                <p className="readmore">Saznaj vise</p>
                        </div>
                    </div>
                </Link>
                ))}
            </React.Fragment>
        );
    }

}

export default connect()(Promocija);
