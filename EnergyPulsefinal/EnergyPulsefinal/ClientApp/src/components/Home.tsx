import * as React from 'react';
import { connect } from 'react-redux';
import { Collapse, Container, Navbar, NavbarBrand, NavbarToggler, NavItem, NavLink } from 'reactstrap';
import { Link } from 'react-router-dom';
import './NavMenu.css';
import i18next from "i18next";

export interface IStateTranslate {
    aboutH: string
    aboutP: string
}


class Home extends React.PureComponent<{}, IStateTranslate> {


    constructor(props: any) {
        super(props);
        this.state = {
            aboutH: i18next.t('Pages.home.aboutH'),
            aboutP: i18next.t('Pages.home.aboutP')
        };
    }

    componentDidMount() {

    }
    componentDidUpdate() {

    }
    componentWillUnmount() {

    }
    changeLang(lang: string): any {
        i18next.changeLanguage(lang).then(() => {
            i18next.options.lng = lang;
            i18next.t('key');
            this.setState({
                aboutH: i18next.t('Pages.home.aboutH'),
                aboutP: i18next.t('Pages.home.aboutP')
            });
        });

    }

    public render() {
        return (
            <React.Fragment>
                <div>
                    <img src="./img/eng.png" className="zastave-1" onClick={() => { this.changeLang('en') }}></img>
                    <img src="./img/srb.png" className="zastave-2" onClick={() => { this.changeLang('fr') }}></img>
                    <div className="row no-space">
                        <div className="container blurred no-space">
                        </div>
                    </div>
                    <div className="row home-text no-space">
                        <div className="col-md-1 no-space"></div>
                        <div className="col-md-4 no-space">
                            <br />
                            <br />
                            <h3>{this.state.aboutH}</h3>
                            
                            <p>{this.state.aboutP}  </p>

                            <br />

                            <Link to={`/promocije`} className=" open-card" >PROMOCIJE </Link>
                        </div>
                    </div>
                    <div className="col-md-6 no-space">
                        <img className="women" src="./img/women.png" />
                    </div>
                </div>
            </React.Fragment>
        );
    }

}

export default connect()(Home);
