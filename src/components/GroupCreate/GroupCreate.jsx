import React from 'react';
import Joi from 'joi';
import _ from 'lodash'
import { connect } from 'react-redux'
import { groupCreate } from "../../actions";
import './GroupCreate.scss';

export class GroupCreate extends React.Component {

    state = {
        groupName: '',
        participants: [{name: '', email: ''}, {name: '', email: ''}],
        errors: {},
    };

    schema = Joi.object({
        name: Joi.string().regex(/.*\S.*/).required(),
        email: Joi.string().email().allow('')
    });


    validateInputs = (groupName, participants) => {
        const errors = {};
        const options = {abortEarly: false};
        if (groupName === '' || !(/.*\S.*/.test(groupName)))
            errors.groupName = 'Please enter a group name';

        const temp = participants.filter(participants => participants.name !== '');
        if (temp.length === 0) {
            errors[0] = {name: `"name" must enter a participant`};
            return errors;
        }

        participants.forEach((participant, index) => {
            if (participant.name !== '' || participant.email !== '') {
                const error = {};
                const {error: allErrors} = this.schema.validate(participant, options);
                if (!allErrors) return;
                // eslint-disable-next-line no-unused-vars
                for (let item of allErrors.details) {
                    error[item.path[0]] = item.message;
                }
                errors[index] = error;
            }
        });
        return errors;
    };

    hasError = (property, index) => {
        const {errors} = this.state;
        if (errors[index]) {
            if (index === 'groupName' || errors[index].hasOwnProperty(property)) {
                return '_red';
            }
        }
        return "";
    };

    onGroupNameChange = (event) => {
        //event.persist()
        // this.setState(prevState => ({group: {...prevState.group, groupName: event.target.value}}));
        this.setState({groupName: event.target.value});
    };

    onParticipantsChange = (property, event) => {
        let index = event.target.name;
        let participants = [...this.state.participants];
        participants[index] = {...participants[index], [property]: event.target.value};
        this.setState({participants})


    };

    //maybe move to form class
    handleSubmit = (event) => {
        event.preventDefault();
        const {participants, groupName} = this.state;
        const errors = this.validateInputs(groupName, participants);
        this.setState({errors: errors || {}});
        if (!_.isEmpty(errors)) return;
        this.doSubmit();

    };

    doSubmit = () => {
        const formValues = {...this.state}
        delete formValues.errors;
        this.props.groupCreate(formValues);
        this.props.history.push("/");
    };

    addPerson = () => {
        let participants = [...this.state.participants, {name: '', email: ''}];
        this.setState({participants})
    };

    removePerson = (index) => {
        let participants = [...this.state.participants];
        participants.splice(index, 1);
        this.setState({participants})
    };


    render() {
        const {participants, groupName} = this.state;
        return (
            <div>
                <h3>GroupCreate</h3>
                <form onSubmit={this.handleSubmit}>
                    <label>
                        Group Name:
                        <input className={`group-name-input${this.hasError(null, "groupName")}`}
                               onChange={this.onGroupNameChange} type="text"
                               value={groupName}/>
                    </label>
                    <table className="table">

                        <thead>
                        <tr>
                            <th>#</th>
                            <th>Participants</th>
                            <th>Email</th>
                        </tr>
                        </thead>
                        <tbody>
                        {participants.map((value, index) => {
                            return (
                                <tr key={index}>
                                    <td>{index + 1}</td>
                                    <td><input autoComplete="off"
                                               className={`participant-name${this.hasError("name", index)}`}
                                               name={index}
                                               onChange={(event) => this.onParticipantsChange("name", event)}
                                               type="text" value={value.name}/></td>
                                    <td><input autoComplete="off"
                                               className={`participant-email${this.hasError("email", index)}`}
                                               name={index}
                                               onChange={(event) => this.onParticipantsChange("email", event)}
                                               type="text" value={value.email}/></td>
                                    <td>
                                        <button disabled={participants.length <= 2} className="remove-participant-btn"
                                                onClick={() => this.removePerson(index)} type="button">Remove
                                        </button>
                                    </td>
                                </tr>
                            );
                        })}
                        </tbody>
                    </table>
                    <div>
                        <button className="add-participant-btn" onClick={this.addPerson} type="button">Add Person
                        </button>
                        <button className="create-group-btn" type="submit">Create Group</button>
                    </div>
                </form>
            </div>
        )
    }
}



export default connect(null, { groupCreate })(GroupCreate);