import React from 'react';
import {Link} from 'react-router-dom'

const GroupList = (props) => {

    return (
        <div>
            <Link to="/group/new" className='new-group'>New Link</Link>
        </div>)
};

export default GroupList;