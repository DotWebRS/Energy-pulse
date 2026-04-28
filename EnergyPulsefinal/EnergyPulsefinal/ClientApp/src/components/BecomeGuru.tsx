import * as React from 'react';
import { connect } from 'react-redux';
import { Collapse, Container, Navbar, NavbarBrand, NavbarToggler, NavItem, NavLink } from 'reactstrap';
import { Link } from 'react-router-dom';
import './NavMenu.css';
import i18next from "i18next";
import { strict } from 'assert';
import Break from './myComponents/Break';


interface IStateL {
    
    email: string,
    password: string
}

class BecomeGuru extends React.PureComponent<{}, IStateL> {

    constructor(props: {}) {
        super(props);

        this.state = {
            email: "",
            password: ""   
        };
    }

    

    handSubmit(e: any): void {
        e.preventDefault();

        var errorp = (document.getElementById("error") as HTMLParagraphElement);

        var xhr = new XMLHttpRequest();
        var url = "https://localhost:44373/api/user/login";
        xhr.open("POST", url, true);
        xhr.setRequestHeader("Content-Type", "application/json");
        
        xhr.onreadystatechange = function () {
            if (xhr.readyState === 4 && xhr.status === 200) {
                var json = JSON.parse(xhr.responseText);


                localStorage.setItem('tokenUser', json.token);
                localStorage.setItem('nameUser', json.name);
                localStorage.setItem('profileDescriptionUser', json.profileDescription);
                localStorage.setItem('imageUser', json.image);

                console.log("iz lokalnog srot uzimam opis " + localStorage.getItem('profileDescriptionUser'));


                window.location.replace('/profile/' + json.token + "/" + json.name + "/" + json.profileDescription + "/" + json.image);
                
            }

            if (xhr.status === 401) {

                errorp.innerHTML = "Pogresili ste email ili sifru!";
            }
        };
        var data = JSON.stringify({
            "email": this.state.email,
            "password": this.state.password
            
        });
        xhr.send(data);

        this.setState({

        })
    }
   
    public render() {
        return (
            <React.Fragment>
            <div>
                <div className="row no-space">
                    <div className="container blurred-2 no-space">
                    </div>
                </div>
                <div className="row no-space">
                    <div className="col-md-12 header">
                        <h3>Login</h3>
                        <br/>
                    </div>
                </div>
                <div className="row no-space form">

                    <div className="col-md-6 center">
                        <form onSubmit={(e) => this.handSubmit(e)}>   
                                <input
                                    type="email"
                                    name="email"
                                    className="bank-form"
                                    placeholder="Email"
                                    required onChange={(e) => this.setState({ email: e.target.value })}
                                />
                                <input
                                    type="password"
                                    name="password"
                                    className="bank-form"
                                    placeholder="Password"
                                    required onChange={(e) => this.setState({ password: e.target.value })}
                                />  
                                <br />
                                
                                <p id="error"> </p>
                                <button type="submit">Uloguj se </button>
                                <Break />
                                <Break /> 
                                <NavLink tag={Link} className="readmore" to="/registration">REGISTRUJ SE</NavLink>
                        </form>
                    </div>

                   
                </div>
                <div className="col-md-6 no-space">
                    <img className="women-payment" src="./img/women.png" />
                </div>
            </div>
            </React.Fragment>
        );
    }

}

export default connect()(BecomeGuru);