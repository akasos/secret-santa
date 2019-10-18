import React, {useEffect} from 'react';
import {Link} from 'react-router-dom'
import {connect} from 'react-redux';
import Group from '../Group/Group'
import {groupCreate} from "../../actions";
import styled from "@emotion/styled";


const GroupRow = styled.div`
display: flex;
justify-content: space-around;
background-color: turquoise;
`;



export const GroupList = (props) => {

    useEffect(() => {
        props.groupCreate({
            groupName: "Family1",
            participants: [{name: "Austin", email: ""}, {name: "Skyler", email: ""}, {
                name: "Zac",
                email: ""
            }, {name: "Dad", email: ""}]
        });
        props.groupCreate({
            groupName: "Family2",
            participants: [{name: "Dennise", email: ""}, {name: "Bill", email: ""}, {
                name: "Kennely",
                email: ""
            }, {name: "Kaitlyn", email: ""}]
        });
    }, []);


    function renderGroups(props) {
        const {groupsREDUX} = props;
        if(!(groupsREDUX == null))
        return (groupsREDUX.map(group => <Group key={group.groupName} group={group}/>))

    }

    return (
        <div style={{"border": "1px solid red"}}>
            <Link to="/group/new" className='new-group'>New Link</Link>
            <GroupRow>
                {renderGroups(props)}
            </GroupRow>
        </div>)
};

const mapStateToProps = (state) => ({
    groupsREDUX: Object.values(state.groups)
});

export default connect(mapStateToProps, {groupCreate})(GroupList);