import {Route} from "react-router-dom";
import React from "react";
import GroupCreate from "../GroupCreate/GroupCreate";
import GroupList from "../GroupList/GroupList";

const Routes = () => {
    return (<div>
            <Route exact path="/" component={GroupList}/>
            <Route path="/group/new" component={GroupCreate}/>
        </div>
    );
};


export default Routes;