import React from 'react';
import styled from "@emotion/styled";

const GroupContainer = styled.div`
display: flex;
flex-direction: column;
border: 1px solid blue;
width: 500px;
`;

const GroupName = styled.h3``;

const Ul = styled.ul`
  list-style-type: none;
  padding: 0px;
  li {
  border: 1px solid red;
  }
`;

const Group = props => {

    function renderParticipants(props) {
        const {participants, groupName} = props.group;
        return (
            <React.Fragment>
                <GroupName>{groupName}</GroupName>
                <Ul>
                    {participants.map(participant => <li key={participant.name}>{participant.name}</li>)}
                </Ul>

            </React.Fragment>

        );
    }

    return (
        <GroupContainer>
            {renderParticipants(props)}
        </GroupContainer>
    )

};

export default Group;