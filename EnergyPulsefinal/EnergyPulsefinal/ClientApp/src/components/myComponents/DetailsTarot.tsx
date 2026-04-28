import * as React from 'react';
import { connect } from 'react-redux';
import { Collapse, Container, Navbar, NavbarBrand, NavbarToggler, NavItem, NavLink } from 'reactstrap';
import { Link, RouteComponentProps } from 'react-router-dom';
import '../NavMenu.css';
import Break from './Break';
import ServiceAstolog from './ServiceAstolog';
import ServiceTarot from './ServiceTarot';
import Axios from 'axios';


interface RouteInfo {
    id: any
    name: any
    position: any
    profileDescription: any
    image: any
}

interface ComponentProps extends RouteComponentProps<RouteInfo> {

}


class DetailsTarot extends React.PureComponent<ComponentProps> {

    state = {
        values: []
    };

    newid = this.props.match.params.id;

    componentDidMount() {
        Axios.get('https://localhost:44373/api/employerServices/list/' + this.newid)
            .then((response) => {
                this.setState({
                    values: response.data
                })
            })
    }

    public render() {
        return (
            <React.Fragment>
                <br /><br /><br /><br /><br /><br />
                <div className="row no-space">
                    <div className="col-md-6 no-space ">
                        <div className="row">
                            <div className="col-md-3 round-image no-space kartica">
                                <img src={"./img/userProfiles/" + this.props.match.params.image} width="90" height="90" />
                            </div>
                            <div className="col-md-5 no-space kartica">
                                <h4>{this.props.match.params.name}</h4>
                                <p> {this.props.match.params.position} </p>
                            </div>
                        </div>
                        <div className="row">
                            <div className="col-md-8 kartica-tamna">
                                <p>
                                    {this.props.match.params.profileDescription}
                                </p>
                               
                            </div>
                        </div>
                        <br />
                        <div className="row">
                            <div className="col-md-8 kartica-dugme">
                                <a href="#" className="kartica-dugme-a" >VIDI SVOJU SUDBINU </a>
                            </div>
                        </div>
                        <Break />
                        <Break />
                 
                    </div>
                    <div className="col-md-6 kugla">
                        <h3 className="whitehed">SERVISI</h3>
                        {this.state.values.map((value: any) => (
                            <Link key={value.id} to={`/ServiceTarot/${value.id}/${value.price}/${value.title}/${value.description}`}  >
                                <div className="col-md-4 tarotExpert">
                                    <br />
                                    <img src="./img/service.png" width="150" height="150" />
                                    <div className="about no-space">
                                        <p> {value.price} </p>
                                        <p> {value.title} </p>
                                        <p> {value.shortDescription} </p>
                                        <br />
                                        <p className="link">Saznaj vise</p>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>

            </React.Fragment>
        );
    }

}

export default connect()(DetailsTarot);
