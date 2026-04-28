import * as React from 'react';
import { connect } from 'react-redux';
import { Collapse, Container, Navbar, NavbarBrand, NavbarToggler, NavItem, NavLink } from 'reactstrap';
import { Link } from 'react-router-dom';
import Axios from 'axios';
import Break from './myComponents/Break';
import Topic from './myComponents/Topic';

interface IStateForum {

    title: string
    ownerName: string
    category: string
    zeljena: string
}

class Forum extends React.PureComponent<{}, IStateForum> {

    constructor(props: {}) {
        super(props);

        this.state = {
            title: "",
            ownerName: "",
            category: "",
            zeljena: ""
        };
    }

    FormShow(): void {
        var pravljenjeTeme = (document.getElementById("pravljenjeTeme") as HTMLDivElement);
        var dugm = (document.getElementById("dugm") as HTMLHeadingElement);
        pravljenjeTeme.style.visibility = "visible";
        dugm.style.display = "none";
    }

    handSubmit(e: any): void {
        e.preventDefault();
        var xhr = new XMLHttpRequest();
        var url = "https://localhost:44373/api/forumTheme";
        xhr.open("POST", url, true);
        xhr.setRequestHeader("Content-Type", "application/json");
        xhr.onreadystatechange = function () {
            if (xhr.readyState === 4 && xhr.status === 200) {
                var json = JSON.parse(xhr.responseText);
                window.location.reload(false);
            }

        };
        var data = JSON.stringify({
            "title": this.state.title,
            "ownerName": this.state.ownerName,
            "category": this.state.category
        });
        console.log(data);
        xhr.send(data);

        this.setState({

        })
    }

    public render() {
        return (
            <React.Fragment>

                <Break />
                <Break />
                <h3 className="readmore" onClick={this.FormShow} id="dugm">Napravi novu temu</h3>
                <div className="row no-space center pravljenjeTeme" id="pravljenjeTeme">
                    <form onSubmit={(e) => this.handSubmit(e)}>
                        <input
                            type="text"
                            name="title"
                            className="bank-form"
                            placeholder="Topic"
                            required onChange={(e) => this.setState({ title: e.target.value })}
                        />
                        <input
                            type="text"
                            name="ownerName"
                            className="bank-form"
                            placeholder="Name"
                            required onChange={(e) => this.setState({ ownerName: e.target.value })}
                        />
                        <select placeholder="Izaberi" className="center category" name="category" onChange={(e) => this.setState({ category: e.target.value })}>  
                            <option value="Other">Other</option>
                            <option value="Astrology">Astrology</option>
                            <option value="Tarot">Tarot</option>
                            <option value="Reiki">Reiki</option>
                            <option value="LifeCouch">Life Couch</option>
                        </select>
                        <button type="submit">Napravi </button>
                    </form>
                </div>   
                <Break />
    
                <div className="center category" ></div>
                <select className="" name="zeljena" onChange={(e) => this.setState({ zeljena: e.target.value })}> >
                    <option value="All">All</option>
                    <option value="Astrology">Astrology</option>
                    <option value="Tarot">Tarot</option>
                    <option value="Reiki">Reiki</option>
                    <option value="LifeCouch">Life Couch</option>
                    <option value="Other">Other</option>
                </select>
                <Break />
                <Topic />
                <Break />
                <Break />
                
            </React.Fragment>
        );
    }
    
  
}

export default connect()(Forum);


