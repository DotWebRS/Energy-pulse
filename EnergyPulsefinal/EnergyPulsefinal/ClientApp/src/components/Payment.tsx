import * as React from 'react';
import { connect } from 'react-redux';


class Payment extends React.PureComponent {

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
                            <h3>Payment</h3>
                            <p>Choose payment method below</p>
                        </div>
                    </div>
                    <div className="row no-space center">
                        <div className="col-md-4 pay-rectangle">
                            <h1>PayPal</h1>
                        </div>
                        <br />
                    </div>
                    <div className="row no-space form">
                        
                        <div className="col-md-6 center">
                            <form>
                                <p className="gold-text">Client info</p>
                                <input type="text" className="bank-form" placeholder="Full name" />
                                <input type="text" className="bank-form" placeholder="Address" />
                                <input type="text" className="bank-form" placeholder="Full name" />
                                <input type="text" className="bank-form" placeholder="Address" />
                            
                                <p className="gold-text">Client info</p>
                                <input type="text" className="bank-form" placeholder="Full name" />
                                <input type="text" className="bank-form" placeholder="Address" />
                                <input type="text" className="bank-form" placeholder="Full name" />
                                <input type="text" className="bank-form" placeholder="Address" />
                                <input type="submit" value="Submit" />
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

export default Payment;