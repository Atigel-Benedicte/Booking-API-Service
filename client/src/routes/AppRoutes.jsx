import React from 'react';
import { BrowserRouter as Router, Route, Switch } from 'react-router-dom';
import Home from '../pages/Home';
import EventDetails from '../pages/EventDetails';
import MyBookings from '../pages/MyBookings';
const AppRoutes = () => {
    return (
        <Router>
            <Switch>
                <Route exact path="/" component={Home} />
                <Route path="/events/:id" component={EventDetails} />
                <Route path="/bookings" component={MyBookings} />
            </Switch>
        </Router>
    );
};

export default AppRoutes;