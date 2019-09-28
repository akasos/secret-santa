import React from 'react';
import Joi from 'joi';
import './GroupCreate.css';

class GroupCreate extends React.Component {

    state = {
        groupName: '',
        participants: [{name: '', email: ''}, {name: '', email: ''}],
        errors: [],
    };

    schema = Joi.object({
        name: Joi.string().regex(/.*\S.*/).required(),
        email: Joi.string().email().allow('')
    });


    validateInputs = (participants) => {
        const errors = [];
        const options = {abortEarly: false};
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
        if (errors.length && errors[index]) {
            if (errors[index].hasOwnProperty(property)) {
                return 'red';
            }
        }
    };

    onGroupNameChange = (event) => {
        this.setState({groupName: event.target.value})
    };

    onParticipantsChange = (property, event) => {
        const {formBeenSubmitted, errors} = this.state;
        let index = event.target.name;
        let participants = [...this.state.participants];
        participants[index] = {...participants[index], [property]: event.target.value};
        this.setState({participants, formBeenSubmitted: false});

    };

    //maybe move to form class
    handleSubmit = (event) => {
        event.preventDefault();
        const {participants, groupName} = this.state;

        const errors = this.validateInputs(participants);
        this.setState({errors: errors || [], formBeenSubmitted: true});
        if (errors.length) return;
        this.doSubmit();

    };

    doSubmit = () => {
        this.props.history.push("/");
    };

    addPerson = () => {
        let participants = [...this.state.participants, {name: '', email: ''}];
        this.setState({participants});
    };

    removePerson = (index) => {
        let participants = [...this.state.participants];
        participants.splice(index, 1);
        this.setState({participants});
    };


    render() {
        const {participants, groupName} = this.state
        return (
            <div>
                <h3>GroupCreate</h3>
                <form onSubmit={this.handleSubmit}>
                    <label>
                        Group Name:
                        <input className="group-name-input" onChange={this.onGroupNameChange} type="text"
                               value={groupName}/>
                    </label>
                    <table>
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
                                               className={`participant-name ${this.hasError("name", index)}`}
                                               name={index}
                                               onChange={(event) => this.onParticipantsChange("name", event)}
                                               type="text" value={value.name}/></td>
                                    <td><input autoComplete="off"
                                               className={`participant-email ${this.hasError("email", index)}`}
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

export default GroupCreate;