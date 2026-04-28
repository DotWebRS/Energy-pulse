import * as React from 'react';
import { connect } from 'react-redux';
import { Collapse, Container, Navbar, NavbarBrand, NavbarToggler, NavItem, NavLink } from 'reactstrap';
import { Link } from 'react-router-dom';
import Axios from 'axios';



class Topic extends React.PureComponent {
    state = {
        values: []
    };


    componentDidMount() {
        Axios.get('https://localhost:44373/api/forumTheme/list/all')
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
                    <Link to={`/TopicDetails/${value.id}`} style={{ textDecoration: 'none' }} key={value.id} >
                    <div className="row no-space topic">
                        <div className="col-md-10">
                            <h3>{value.title}</h3> 
                            <p>{value.ownerName } </p>
                        </div>
                        <div className="col-md-1 komentari">
                                <img src="./img/chat.png"/>
                        </div>
                        <div className="col-md-1 komentari">
                                <h5>{value.numberOfMessages}</h5>   
                         </div>
                    </div>
                </Link>
                ))}
            </React.Fragment>
        );
        
    }


}



export default connect()(Topic);


