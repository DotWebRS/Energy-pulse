import * as React from 'react';
import { connect } from 'react-redux';
import { Collapse, Container, Navbar, NavbarBrand, NavbarToggler, NavItem, NavLink } from 'reactstrap';
import { Link } from 'react-router-dom';
import i18next from "i18next";
import { strict } from 'assert';


interface IStateR {
    name: string,
    username: string,
    email: string,
    password: string,
    position: string,
    profileDescription: string
    type: string
}



class Registration extends React.PureComponent<{}, IStateR> {
   

    constructor(props: {}) {
        super(props);

        this.state = {
            name: "",
            username: "",
            email: "",
            password: "",
            position: "",
            profileDescription: "",
            type: "",
           
        };
    }

    handSubmit(e: any): void {
        e.preventDefault();
        console.log(this.state);

        var xhr = new XMLHttpRequest();
        var url = "https://localhost:44373/api/user/register";
        xhr.open("POST", url, true);
        xhr.setRequestHeader("Content-Type", "application/json");
        xhr.onreadystatechange = function () {
            if (xhr.readyState === 4 && xhr.status === 200) {
                var json = JSON.parse(xhr.responseText);
                alert("Uspesno ste se registrovali!");
                window.location.replace("https://localhost:44373/becomeguru");
            }
        };

        this.setState({
           
        })

        var data = JSON.stringify({
            "name": this.state.name,
            "userName": this.state.username,
            "email": this.state.email,
            "password": this.state.password,
            "position": this.state.position,
            "profileDescription": this.state.profileDescription,
            "type": this.state.type
        });
        xhr.send(data);

        
    }

    public render() {
        //console.log(this.state);
        return (
            <React.Fragment>
                <div>
                    <div className="row no-space">
                        <div className="container blurred-2 no-space">
                        </div>
                    </div>
                    <div className="row no-space">
                        <div className="col-md-12 header">
                            <h3>Become a member</h3>
                            <br />
                        </div>
                    </div>
                    <div className="row no-space form">

                        <div className="col-md-6 center">
                            <form onSubmit={(e) => this.handSubmit(e)}>
                                <input
                                    type="text"
                                    name="name"
                                    className="bank-form"
                                    placeholder="Full name"
                                    required onChange={(e) => this.setState({ name: e.target.value })}
                                />

                                <input
                                    type="text"
                                    name="username"
                                    className="bank-form"
                                    placeholder="Username"
                                    required onChange={(e) => this.setState({ username: e.target.value })}
                                />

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

                                <input
                                    type="text"
                                    name="position"
                                    className="bank-form"
                                    placeholder="Position"
                                    required onChange={(e) => this.setState({ position: e.target.value })}
                                />

                                <select id="typeMem" name="type" onChange={(e) => this.setState({ type: e.target.value })}>
                                    <option value="Astrologer">Astrologer</option>
                                    <option value="TarotReader">Tarot Reader</option>
                                    <option value="Reiki">Reiki</option>
                                    <option value="LifeCouch">Life Couch</option>

                                </select>

                                <textarea
                                    id="textarea"
                                    name="profileDescription"
                                    placeholder="Profile description"
                                    onChange={(e) => this.setState({ profileDescription: e.target.value })}
                                >
                                </textarea>

                                <br />
                                <button type="submit">registruj se </button>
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



export default connect()(Registration);