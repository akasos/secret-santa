import React from 'react';
import {Link} from 'react-router-dom'
import {connect} from 'react-redux';
import Group from '../Group/Group'
import Container from "../../styles/container";


export const GroupList = (props) => {

    function renderGroups(props) {
        const {groups} = props;
        return (groups.map(group => <Group key={group.groupName} group={group}/>))

    }

    return (
        <div>
            <Container>
                {renderGroups(props)}
            </Container>
            <Link to="/group/new" className='new-group'>New Link</Link>
        </div>)
};

const mapStateToProps = (state) => ({
    groups: Object.values(state.groups)
});

export default connect(mapStateToProps)(GroupList);