import * as React from 'react';
import { connect } from 'react-redux';


const Footer = () => (
    <div>
        <div className="row footer">
            <div className="col-md-7"></div>
            <div className="col-md-2 social">
                <img className="icon" src="./img/fb.png" alt="facebook" />
                <img className="icon" src="./img/insta.png" alt="instagram" />
            </div>
            <div className="col-md-3">
                <p className="niplusplus">POWERED BY</p>
                <img className="niplusplus" src="./img/ni.png" alt="Ni plus plus" width="114" height="50"/>
            </div>
        </div>
    </div>
);

export default connect()(Footer);