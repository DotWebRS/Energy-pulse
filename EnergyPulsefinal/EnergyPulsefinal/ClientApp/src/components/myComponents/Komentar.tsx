import * as React from 'react';
import { connect } from 'react-redux';
import { Collapse, Container, Navbar, NavbarBrand, NavbarToggler, NavItem, NavLink } from 'reactstrap';
import { Link, RouteComponentProps } from 'react-router-dom';
import '../NavMenu.css';
import Axios from 'axios';
import Break from './Break'


class Komentar extends React.PureComponent {
    state = {
        values: []
    };

    componentDidMount() {
        Axios.get('https://localhost:44373/api/forumMessages/list/daef15ce-254a-472c-a382-46033198cbd7')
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
                 <div className="row no-space komentar">
                     <div className="col-md-12">
                            <h5>{value.text}</h5>
                            <p>{value.createDate}, {value.authorName} </p>
                     </div>
                    </div>
                ))}
            </React.Fragment>
        );
    }


}


export default connect()(Komentar);

