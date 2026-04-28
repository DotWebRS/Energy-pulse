import * as React from 'react';
import { connect } from 'react-redux';
import { Collapse, Container, Navbar, NavbarBrand, NavbarToggler, NavItem, NavLink } from 'reactstrap';
import { Link } from 'react-router-dom';
import '../NavMenu.css';
import Axios from 'axios';


class ReikiExpert extends React.PureComponent {
    state = {
        values: []
    };

    componentDidMount() {
        Axios.get('https://localhost:44373/api/user/list/Reiki')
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
                    <Link to={`/DetailsReiki/${value.id}/${value.name}/${value.position}/${value.profileDescription}/${value.image}`} key={value.id} >
                    <div  className="col-md-4 tarotExpert">
                        <br />
                            <img src={"./img/userProfiles/" + value.image} width="70" height="70" />
                        <br />
                        <br />
                        <div className="about no-space">
                            <p> {value.name} </p>
                            <p> {value.position} </p>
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



export default connect()(ReikiExpert);    


