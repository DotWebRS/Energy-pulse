import * as React from 'react';
import { connect } from 'react-redux';
import { Collapse, Container, Navbar, NavbarBrand, NavbarToggler, NavItem, NavLink } from 'reactstrap';
import { Link, RouteComponentProps } from 'react-router-dom';
import './NavMenu.css';
import i18next from "i18next";
import Axios from 'axios';
import Break from './myComponents/Break';

interface RouteInfo {
    token: any
    name: any
    profileDescription: any
    title: any
    description: any
    shortDescription: any
    subType: any
    price: any
    image: any
}

interface ComponentProps extends RouteComponentProps<RouteInfo> {

}


class Profile extends React.PureComponent<ComponentProps>{
    //token = this.props.match.params.token;
    token = localStorage.getItem('tokenUser');
    
    state = {   
        title: "",
        description: "",
        shortDescription: "",
        subType: "",
        price: "",
        profileName: "",
        file: ''
    }


   
    handSubmit(e: any): void {
        e.preventDefault();
        console.log(this.state);

        var xhr = new XMLHttpRequest();
        var url = "https://localhost:44373/api/employerServices/";
        xhr.open("POST", url, true);
        xhr.setRequestHeader("Content-Type", "application/json");
        xhr.setRequestHeader('Authorization', 'Bearer ' + this.token);
        xhr.onreadystatechange = function () {
            if (xhr.readyState === 4 && xhr.status === 200) {
                var json = JSON.parse(xhr.responseText);
                alert("Uspesno ste dodali servis!");    
            }
        };

        this.setState({

        })

        var data = JSON.stringify({
            "title": this.state.title,
            "description": this.state.description,
            "shortDescription": this.state.shortDescription,
            "subType": this.state.subType,
            "price": this.state.price
            
        });
        console.log(data);
        xhr.send(data);


    }

    handSubmitProfile(e: any): void {
        e.preventDefault();
        console.log(this.state);

        var xhr = new XMLHttpRequest();
        var url = "https://localhost:44373/api/user/";
        xhr.open("PUT", url, true);
        xhr.setRequestHeader("Content-Type", "application/json");
        xhr.setRequestHeader('Authorization', 'Bearer ' + this.token);
        xhr.onreadystatechange = function () {
            if (xhr.readyState === 4 && xhr.status === 200) {
                var json = JSON.parse(xhr.responseText);
                alert("Uspesno ste sacuvali promene!");
            }
        };

        this.setState({

        })

        var data = JSON.stringify({
            "name": this.state.profileName,
            "profileDescription": this.state.description
        });
        xhr.send(data);


    }

    handleFile(e: any): void {
        console.log(e.target.files, "$$$$");
        console.log(e.target.files[0], "$$$$");

        let file = e.target.files[0]
        this.setState({
            file: file
        })

    }

    handleUpload(e: any): void {
        //console.log(this.state, "THE STATE");

        let file = this.state.file;
        let formdata = new FormData();


        formdata.append('image', file);

        Axios({
            url: 'https://localhost:44373/api/user/photo',
            method: "PUT",
            headers: {
                authorization: 'Bearer ' + this.token
            },
            data: formdata
            
        }).then((res) => {

        })
        
    }

    Logout(): void {
        localStorage.setItem('tokenUser', "");
        localStorage.setItem('nameUser', "");
        localStorage.setItem('profileDescriptionUser', "");
        localStorage.setItem('imageUser', "");

        console.log("novi token " + localStorage.getItem('tokenUser'));
        window.location.replace('/becomeguru');
    }
  

    public render() {
        
        return (
            <React.Fragment>
              
                <div>
                    <div className="row no-space">
                        <div className="container blurred no-space">
                        </div>
                    </div>
                    
                    <div className="row home-text no-space">
                        <div className="col-md-1 no-space"></div>
                        <div className="col-md-3 no-space">
                            
                            <h3 className="text-center">PROFIL</h3> 
                            <br />
                            <img className="center" src={"img/userProfiles/" + localStorage.getItem('imageUser')} width="150" height="150" />
                            <br />
                            <br />
                            <form>
                                <input type="file" name="file" onChange={(e) => this.handleFile(e)} />
                                <button type="button" onClick={(e) => this.handleUpload(e)}>UPLOAD</button>
                           </form>
                            <br />
                            <hr />
                            <form onSubmit={(e) => this.handSubmitProfile(e)}>
                            <input
                                type="text"
                                name="profileName"
                                className="bank-form"
                                placeholder="Unesi novo ime"
                                //value={this.props.match.params.name}
                                required onChange={(e) => this.setState({ name: e.target.value })}
                            />
                            <textarea
                                id="textarea"
                                name="description"
                                //value={this.props.match.params.profileDescription}
                                placeholder="Unesi novi opis"
                                onChange={(e) => this.setState({ description: e.target.value })}
                            >
                                </textarea>
                            <button type="submit">SACUVAj</button>
                            </form >

                         </div> 
                        
                        <div className="col-md-1 no-space"></div>
                        <div className="col-md-3 no-space">
                            <button type="submit" onClick={this.Logout}>Logout</button>
                            <h3 className="text-center">Dodaj SERVIS</h3> 
                            <Break/>
                            <Break/>
                            <form onSubmit={(e) => this.handSubmit(e)}>
                                <input
                                    type="text"
                                    name="title"
                                    className="bank-form"
                                    placeholder="Title"
                                    required onChange={(e) => this.setState({ title: e.target.value })}
                                />

                                <input
                                    type="text"
                                    name="subType"
                                    className="bank-form"
                                    placeholder="SubType"
                                    required onChange={(e) => this.setState({ subType: e.target.value })}
                                />

                                <input
                                    type="text"
                                    name="price"
                                    className="bank-form"
                                    placeholder="Price"
                                    required onChange={(e) => this.setState({ price: e.target.value })}
                                />

                                <input
                                    type="text"
                                    name="shortDescription"
                                    className="bank-form"
                                    placeholder="Short Description"
                                    required onChange={(e) => this.setState({ shortDescription: e.target.value })}
                                />

                                <textarea
                                    id="textarea"
                                    name="description"
                                    placeholder="Description"
                                    onChange={(e) => this.setState({ description: e.target.value })}
                                >
                                </textarea>

                                <br />
                                <button type="submit">DODAJ </button>
                            </form>
                        </div>
                    </div>
                    <Break />
                    <Break />
                    
                </div>
            
            </React.Fragment>
        );
    }

}

export default connect()(Profile);
