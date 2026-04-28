import * as React from 'react';
import { connect } from 'react-redux';
import { Collapse, Container, Navbar, NavbarBrand, NavbarToggler, NavItem, NavLink } from 'reactstrap';
import { Link, RouteComponentProps } from 'react-router-dom';
import '../NavMenu.css';
import Break from './Break';
import ServiceAstrolog from './ServiceAstolog';
import Axios from 'axios';


interface RouteInfo {
    id: any
    name: any
    position: any
    profileDescription: any
    newid: any
    image: any
}

interface ComponentProps extends RouteComponentProps<RouteInfo> {

}


class DetailsAstrolog extends React.PureComponent<ComponentProps> {
    //id koji mi treba this.props.match.params.id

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
                <Break />
                <Break />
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
                        
                        <Break />
                        <Break />
                       
                    </div>
                    <div className="col-md-6 kugla">
                        <h3 className="whitehed">SERVISI</h3>
                        {this.state.values.map((value: any) => (
                            <Link key={value.id} to={`/ServiceAstrolog/${value.id}/${value.price}/${value.title}/${value.description}`}  >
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

export default connect()(DetailsAstrolog);
