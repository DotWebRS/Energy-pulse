import * as React from 'react';
import { Collapse, Container, Navbar, NavbarBrand, NavbarToggler, NavItem, NavLink } from 'reactstrap';
import { Link } from 'react-router-dom';
import './NavMenu.css';
import { useTranslation } from 'react-i18next';
import i18next from 'i18next';



export default class NavMenu extends React.PureComponent<{}, { isOpen: boolean }> {
    public state = {
        isOpen: false
    };

    componentDidMount() {

        var userProfile = (document.getElementById('userProfile') as HTMLDivElement);
        var t = localStorage.getItem('tokenUser');
        if (t != "") {

            userProfile.style.display = "block";
        }

        if (t == null || t == "") {

            userProfile.style.display = "none";
        }
    }

    public render() {

        return (

            <div>
                <header>
                    <Navbar className="navbar-expand-md navbar-toggleable-md" light>
                    <Container>
                        <NavbarBrand tag={Link} to="/">
                            <img className="logo-nav" src="img/logo-novi.png" width="145" height="60" alt="Energy Pulse" />
                        </NavbarBrand>
                        <NavbarToggler onClick={this.toggle} className="mr-2"/>
                        <Collapse className="d-md-inline-flex flex-md-row-reverse" isOpen={this.state.isOpen} navbar>
                            <ul className="navbar-nav flex-grow">
                                <NavItem>
                                    <NavLink tag={Link} className="text-dark" to="/">HOME</NavLink>
                                </NavItem>
                                <NavItem>
                                    <NavLink tag={Link} className="text-dark" to="/astrologija">ASTROLOGIJA</NavLink>
                                </NavItem>
                                <NavItem>
                                    <NavLink tag={Link} className="text-dark" to="/tarot">TAROT</NavLink>
                                </NavItem>
                                <NavItem>
                                    <NavLink tag={Link} className="text-dark" to="/lifecouch">LIFE COUCH</NavLink>
                                </NavItem>
                                <NavItem>
                                    <NavLink tag={Link} className="text-dark" to="/reiki">REIKI</NavLink>
                                </NavItem>
                                <NavItem>
                                    <NavLink tag={Link} className="text-dark" to="/forum">FORUM</NavLink>
                                </NavItem>
                                <NavItem>
                                    <NavLink tag={Link} className="text-dark" to="/library">LIBRARY</NavLink>
                                </NavItem>
                                <NavItem>
                                    <NavLink tag={Link} className="text-dark" to="/support">SUPPORT</NavLink>
                                </NavItem>
                                <NavItem>
                                    <NavLink tag={Link} className="text-dark nav-guru" to="/becomeguru">BECOME A MEMBER</NavLink>
                                    </NavItem>
                                    <div id="userProfile" style={{ display: "none" }}>
                                 <NavItem>

                                     <NavLink tag={Link} className="text-dark"  to="/profile">Profile</NavLink>
                                        </NavItem>

                                    </div>
                               
                                    
                                 
                            </ul>
                        </Collapse>
                    </Container>
                </Navbar>
                </header>
                </div>
        );

      
    }

    private toggle = () => {
        this.setState({
            isOpen: !this.state.isOpen
        });
    }
}
