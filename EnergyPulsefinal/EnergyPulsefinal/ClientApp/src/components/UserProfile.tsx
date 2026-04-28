import * as React from 'react';
import { connect } from 'react-redux';


import Break from './myComponents/Break';


class UserProfile extends React.PureComponent {


    public render() {

        return (
            <React.Fragment>

                <div className="row">
                    <div className="col-md-12  no-space">
                        <h1>MOJ PROFIL</h1>
                    </div>
                </div>
                <div className="white-fixed"></div>
            </React.Fragment>
        );
    }

}

export default connect()(UserProfile);
