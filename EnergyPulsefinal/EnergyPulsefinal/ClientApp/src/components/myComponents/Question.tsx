import * as React from 'react';
import { connect } from 'react-redux';
import { Collapse, Container, Navbar, NavbarBrand, NavbarToggler, NavItem, NavLink } from 'reactstrap';
import { Link } from 'react-router-dom';
import i18next from "i18next";
import Collapsible from 'react-collapsible';
import Break from './Break';


interface IStateS {
    fullname: string
    email: string
    subject: string
    question: string
    values: any
}

class Question extends React.PureComponent<{}, IStateS> {


    constructor(props: {}) {
        super(props);

        this.state = {
            values: [],
            fullname: "",
            email: "",
            subject: "",
            question: ""
        };
    }

    handSubmit(e: any): void {
        e.preventDefault();
        console.log(this.state);

        var xhr = new XMLHttpRequest();
        var url = "";
        xhr.open("POST", url, true);
        xhr.setRequestHeader("Content-Type", "application/json");
        xhr.onreadystatechange = function () {
            if (xhr.readyState === 4 && xhr.status === 200) {
                var json = JSON.parse(xhr.responseText);
            }
        };

        this.setState({

        })

        var data = JSON.stringify({
            fullname: this.state.fullname,
            email: this.state.email,
            subject: this.state.subject,
            question: this.state.question,
        });
        xhr.send(data);


    }
  
    
    componentDidMount() {

        this.setState({
            values: [     
                    { id: 1, question: 'Neko pitanje?', answer: 'Contrary to popular belief, Lorem Ipsum is not simply random text. It has roots in a piece of classical Latin literature from 45 BC, making it over 2000 years old. Richard McClintock, a Latin professor at Hampden-Sydney College in Virginia, looked up one of the more obscure Latin words, consectetur, from a Lorem Ipsum passage, and going through the cites of the word in classical literature, discovered the undoubtable source. Lorem Ipsum comes from sections 1.10.32 and 1.10.33 of "de Finibus Bonorum et Malorum" (The Extremes of Good and Evil) by Cicero, written in 45 BC. This book is a treatise on the theory of ethics, very popular during the Renaissance. ' },
                    { id: 2, question: 'Neko pitanje?', answer: 'Contrary to popular belief, Lorem Ipsum is not simply random text. It has roots in a piece of classical Latin literature from 45 BC, making it over 2000 years old. Richard McClintock, a Latin professor at Hampden-Sydney College in Virginia, looked up one of the more obscure Latin words, consectetur, from a Lorem Ipsum passage, and going through the cites of the word in classical literature, discovered the undoubtable source. Lorem Ipsum comes from sections 1.10.32 and 1.10.33 of "de Finibus Bonorum et Malorum" (The Extremes of Good and Evil) by Cicero, written in 45 BC. This book is a treatise on the theory of ethics, very popular during the Renaissance. ' },
                    { id: 3, question: 'Neko pitanje?', answer: 'Contrary to popular belief, Lorem Ipsum is not simply random text. It has roots in a piece of classical Latin literature from 45 BC, making it over 2000 years old. Richard McClintock, a Latin professor at Hampden-Sydney College in Virginia, looked up one of the more obscure Latin words, consectetur, from a Lorem Ipsum passage, and going through the cites of the word in classical literature, discovered the undoubtable source. Lorem Ipsum comes from sections 1.10.32 and 1.10.33 of "de Finibus Bonorum et Malorum" (The Extremes of Good and Evil) by Cicero, written in 45 BC. This book is a treatise on the theory of ethics, very popular during the Renaissance. ' },
                    { id: 4, question: 'Neko pitanje?', answer: 'Contrary to popular belief, Lorem Ipsum is not simply random text. It has roots in a piece of classical Latin literature from 45 BC, making it over 2000 years old. Richard McClintock, a Latin professor at Hampden-Sydney College in Virginia, looked up one of the more obscure Latin words, consectetur, from a Lorem Ipsum passage, and going through the cites of the word in classical literature, discovered the undoubtable source. Lorem Ipsum comes from sections 1.10.32 and 1.10.33 of "de Finibus Bonorum et Malorum" (The Extremes of Good and Evil) by Cicero, written in 45 BC. This book is a treatise on the theory of ethics, very popular during the Renaissance. ' }
            ]
        })
    }

    public render() {
        console.log(this.state);
        return (
            <React.Fragment>
                <div>  
                    <div className="col-md-8 center">
                    <Collapsible trigger="Prvo pitanje" >
                       <br />
                       <p>This is the collapsible content. It can be any element or React component you like.</p>
                    </Collapsible>
                    <Collapsible trigger="Drugo Pitanje">
                       <br />
                       <p>This is the collapsible content. It can be any element or React component you like.</p>
                    </Collapsible>
                    <Collapsible trigger="trece pitanje">
                       <br />
                       <p>This is the collapsible content. It can be any element or React component you like.</p>
                    </Collapsible>
                    <Collapsible trigger="cetvrto pitanje">
                       <br />
                       <p>This is the collapsible content. It can be any element or React component you like.</p>
                        </Collapsible>
                    </div>
                    <br />
                    <div className="row center no-space">
                        <h4 className="white-quest"> Postavi pitanje</h4>
                        <form onSubmit={(e) => this.handSubmit(e)}>
                            <div className="col-md-6 center">
                                <input
                                    type="text"
                                    name="fullname"
                                    className="bank-form"
                                    placeholder="Full name"
                                    required onChange={(e) => this.setState({ fullname: e.target.value })}
                                />
                                <input
                                    type="email"
                                    name="email"
                                    className="bank-form"
                                    placeholder="Email"
                                    required onChange={(e) => this.setState({ email: e.target.value })}
                                />
                                <input
                                    type="text"
                                    name="subject"
                                    className="bank-form"
                                    placeholder="Subject"
                                    required onChange={(e) => this.setState({ subject: e.target.value })}
                                />
                                <textarea
                                    id="textarea"
                                    name="question"
                                    placeholder="Question"
                                    onChange={(e) => this.setState({ question: e.target.value })}
                                >
                                </textarea>
                                <button type="submit">POSALJI</button>
                            </div>
                        </form>
                        <Break />
                        <Break />
                        <Break />
                    </div>
                </div>
            </React.Fragment>
        );
    }
    

}

export default connect()(Question);
