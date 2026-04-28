import * as React from 'react';
import { Route } from 'react-router';

import axios from 'axios';

import Layout from './components/Layout';
import Home from './components/Home';

import './custom.css'
import Astrologija from './components/Astrologija';
import Tarot from './components/Tarot';
import LifeCouch from './components/LifeCouch';
import Reiki from './components/Reiki';
import Promocije from './components/Promocije';
import Forum from './components/Forum';
import Library from './components/Library';
import Support from './components/Support';
import BecomeGuru from './components/BecomeGuru';

import Payment from './components/Payment'


import { BrowserRouter} from 'react-router-dom';
import DetailsReiki from './components/myComponents/DetailsReiki';
import DetailsTarot from './components/myComponents/DetailsTarot';
import DetailsLifeCouch from './components/myComponents/DetailsLifeCouch';
import DetailsAstrolog from './components/myComponents/DetailsAstrolog';
import DetailsPromocija from './components/myComponents/DetailsPromocija';

import Registration from './components/myComponents/Registration';
import Profile from './components/Profile';
import DetailsBook from './components/myComponents/DetailsBook';
import DetailsKristal from './components/myComponents/DetailsKristal';
import Kristali from './components/myComponents/Kristali';
import TopicDetails from './components/myComponents/TopicDetails';

import ServiceAstrolog from './components/myComponents/ServiceAstolog';
import ServiceReiki from './components/myComponents/ServiceReiki';
import ServiceTarot from './components/myComponents/ServiceTarot';
import ServiceLifeCouch from './components/myComponents/ServiceLifeCouch';
import DetailsPaketi from './components/myComponents/DetailsPaketi';
import UserProfile from './components/UserProfile';



export default () => (

    <Layout>
        <Route exact path='/' component={Home} />

        <Route path='/astrologija' component={Astrologija} />
        <Route path='/tarot' component={Tarot} />
        <Route path='/lifecouch' component={LifeCouch} />
        <Route path='/reiki' component={Reiki} />
        <Route path='/promocije' component={Promocije} />
        <Route path='/forum' component={Forum} />
        <Route path='/library' component={Library} />
        <Route path='/support' component={Support} />
        <Route path='/becomeguru' component={BecomeGuru} />
        <Route path='/registration' component={Registration} />

        <Route path='/profile' component={Profile} />
        <Route path='/userProfile' component={UserProfile} />

        <Route path='/payment' component={Payment} />

        <Route path="/DetailsReiki/:id/:name/:position/:profileDescription/:image" component={DetailsReiki} />
        <Route path="/DetailsTarot/:id/:name/:position/:profileDescription/:image" component={DetailsTarot} />
        <Route path="/DetailsLifeCouch/:id/:name/:position/:profileDescription/:image" component={DetailsLifeCouch} />
        <Route path="/DetailsAstrolog/:id/:name/:position/:profileDescription/:image" component={DetailsAstrolog} />

        <Route path="/DetailsBook/" component={DetailsBook} />
        <Route path="/DetailsPromocija/:id/:title/:shortDescription/:description/:price/:image" component={DetailsPromocija} />
        <Route path="/DetailsKristal/" component={DetailsKristal} />
        <Route path="/DetailsPaketi/:id/:title/:shortDescription/:description/:price/:image" component={DetailsPaketi} />

        <Route path="/TopicDetails/:id" component={TopicDetails} />


        <Route path="/ServiceAstrolog/:id/:price/:title/:description" component={ServiceAstrolog} />
        <Route path="/ServiceReiki/:id/:price/:title/:description" component={ServiceReiki} />
        <Route path="/ServiceTarot/:id/:price/:title/:description" component={ServiceTarot} />
        <Route path="/ServiceLifeCouch/:id/:price/:title/:description" component={ServiceLifeCouch} />

        <Route path="/Kristali" component={Kristali} />
        
    </Layout>
);

