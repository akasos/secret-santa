/** @jsx jsx */
import {jsx} from '@emotion/core'


const Group = props => {

    function renderParticipants(props) {
        const {participants} = props.group;
        return participants.map(participant => <li key={participant.name}>{participant.name}</li>)
    }

    return (
        <div>
            <ul>
                {renderParticipants(props)}
            </ul>
        </div>
    )

};

export default Group;