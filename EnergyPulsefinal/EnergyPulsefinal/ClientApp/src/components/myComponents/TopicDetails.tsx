import * as React from 'react';
import { connect } from 'react-redux';
import { Collapse, Container, Navbar, NavbarBrand, NavbarToggler, NavItem, NavLink } from 'reactstrap';
import { Link, RouteComponentProps } from 'react-router-dom';
import '../NavMenu.css';
import Axios from 'axios';
import Break from './Break'
import Komentar from './Komentar';

interface RouteInfo {
    id: any
    nick: string
    comm: string
}

interface ComponentProps extends RouteComponentProps<RouteInfo> {

}

class TopicDetails extends React.PureComponent<ComponentProps>{

    newid = this.props.match.params.id;

    state = {
        values: [],
        nick: "",
        comm: ""

    };
   
    componentDidMount() {
        console.log(this.newid);
        Axios.get('https://localhost:44373/api/forumMessages/list/' + this.newid)
            
            .then((response) => {
                this.setState({
                    values: response.data
                    
                })
            })
    }



    handSubmit(e: any): void {
        e.preventDefault();
        console.log(this.state);

        var xhr = new XMLHttpRequest();
        var url = "https://localhost:44373/api/forumMessages/";
        xhr.open("POST", url, true);
        xhr.setRequestHeader("Content-Type", "application/json");
        xhr.onreadystatechange = function () {
            if (xhr.readyState === 4 && xhr.status === 200) {
                var json = JSON.parse(xhr.responseText);
                window.location.reload(false);
            }
        };

        this.setState({

        })

        var data = JSON.stringify({
            "forumThemeId": this.newid,
            "authorName": this.state.nick,
            "text": this.state.comm
            
        });
        console.log(data);
        xhr.send(data);

    }

    public render() {


        return (
            <React.Fragment>
                
                <Break />
                <Break />
                <h2 className="white-naslov"> Naslov teme </h2>
                {this.state.values.map((value: any) => (
                    
                    <div className="" key={value.id}>
                    <div className="row no-space">
                        <div className="col-md-12">
                            <br />
                            <div className="row no-space komentar">
                                 <div className="col-md-12">
                                        <h5>{value.text}</h5>
                                        <p>
                                            {value.createDate.slice(0, 10)}, &nbsp; {value.authorName}
                                        </p>
                                       
                                 </div>
                             </div>
                            
                        </div>
                    </div>
                    </div>
                       ))}
                <div className="row no-space">
                    <div className="col-md-6 center">
                        <Break />
                        <form onSubmit={(e) => this.handSubmit(e)}>
                            <input
                                type="text"
                                name="nick"
                                className="bank-form"
                                placeholder="Nick"
                                required onChange={(e) => this.setState({ nick: e.target.value })}
                            />

                            <textarea
                                id="textarea"
                                name="comm"
                                placeholder="komentar upisi ovde"
                                onChange={(e) => this.setState({ comm: e.target.value })}
                            >
                            </textarea>

                            <br />
                            <button type="submit">Postavi komentar </button>
                        </form>
                    </div>
                </div>
                <Break />     
                <Break />     
            </React.Fragment>
        );
    }


}


export default connect()(TopicDetails);

