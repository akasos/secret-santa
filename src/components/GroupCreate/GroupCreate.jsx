import React from 'react';
import Joi from 'joi';
import _ from 'lodash'
import {connect} from 'react-redux'
import {groupCreate} from "../../actions";
import './GroupCreate.scss';

export class GroupCreate extends React.Component {

    state = {
        groupName: '',
        participants: [{name: '', email: ''}, {name: '', email: ''}],
        errors: {},
        duplicateIndexes: {},
        formSubmitted: false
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

        const temp = participants.filter(participant => participant.name !== '' || participant.email !== '');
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


    checkForDuplicates(participants, errors, ) {

        const names = {};
        const emails = {};

        let namesArray = [];
        let emailsArray = [];

        let duplicateNames = [];
        let duplicateEmails = [];

        for (let i = 0; i < participants.length; i++) {
            if (participants[i].name !== "") {
                if (i in errors) {
                    if (!errors[i].hasOwnProperty("name"))
                        names[i] = {name: participants[i].name, index: i};
                }
                else
                    names[i] = {name: participants[i].name, index: i};
            }

        }

        for (let i = 0; i < participants.length; i++) {
            if (participants[i].email !== "") {
                if (i in errors) {
                    if (!errors[i].hasOwnProperty("email"))
                        emails[i] = {email: participants[i].email, index: i};
                }
                else
                    emails[i] = {email: participants[i].email, index: i};
            }

        }

        if(!(_.isEmpty(names))){
             namesArray = Object.values(names);
             duplicateNames = Object.values(namesArray.reduce((c, v) => {
                 let k = v.name.toLowerCase();
                 c[k] = c[k] || [];
                 c[k].push(v);
                 return c;
             }, {})).reduce((c, v) => v.length > 1 ? c.concat(v) : c, []);

        }

        if(!(_.isEmpty(emails))){
            emailsArray = Object.values(emails);
            duplicateEmails = Object.values(emailsArray.reduce((c, v) => {
                let k = v.email.toLowerCase();
                c[k] = c[k] || [];
                c[k].push(v);
                return c;
            }, {})).reduce((c, v) => v.length > 1 ? c.concat(v) : c, []);

        }
        return {name:duplicateNames.map(duplicateName => duplicateName.index), email: duplicateEmails.map(duplicateEmail => duplicateEmail.index)};
    };


    validateGroupNameOnFormFail = (value) => {
        const {formSubmitted, errors} = this.state;
        if (formSubmitted) {
            if (!(/.*\S.*/.test(value))) {
                errors.groupName = 'Please enter a group name';
                this.setState({errors})
            } else {
                delete errors.groupName;
                this.setState({errors})
            }
        }
    };

    validateParticipantOnFormFail = (value, index) => {
        const {formSubmitted, errors, participants} = this.state;
        if (formSubmitted) {
            if ((index in errors) && errors[index].hasOwnProperty('name') && (/.*\S.*/.test(value))) {
                delete errors[index].name;
                this.setState({errors});
                return
            }
            participants[index].name = value;
            const temp = this.checkForDuplicates(participants, errors);
            if ("name" in temp && !temp["name"].includes(index)) {
                const result = temp.name.filter(t => t !== index);
                this.setState({duplicateIndexes: {...temp, name: result}});
            }
        }
    };

    validateEmailOnFormFail = (value, index) => {
        const {formSubmitted, errors, participants} = this.state;
        if (formSubmitted) {
            if ((index in errors) && errors[index].hasOwnProperty('email') && (/[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,3}/.test(value))) {
                delete errors[index].email;
                this.setState({errors});
                return;
            }
            participants[index].email = value;
            const temp = this.checkForDuplicates(participants, errors);
            if ("email" in temp && !temp["email"].includes(index)) {
                const result = temp.email.filter(t => t !== index);
                this.setState({duplicateIndexes: {...temp, email: result}});
            }
        }
    };


    hasError = (property, index) => {
        const {errors, duplicateIndexes} = this.state;
        if (errors[index]) {
            if (index === 'groupName' || errors[index].hasOwnProperty(property)) {
                return '_red';
            }
        }
        if(property === 'name' && property in duplicateIndexes && duplicateIndexes[property].includes(index)){
            return "_blue";
        }

        if(property === 'email' && property in duplicateIndexes && duplicateIndexes[property].includes(index)){
            return "_blue";
        }
        return "";
    };

    onGroupNameChange = (event) => {
        //event.persist()
        // this.setState(prevState => ({group: {...prevState.group, groupName: event.target.value}}));
        this.setState({groupName: event.target.value});
    };

    onParticipantsChange = (event, property) => {
        let index = event.target.name;
        let participants = [...this.state.participants];
        participants[index] = {...participants[index], [property]: event.target.value};
        this.setState({participants})
    };

    handleSubmit = (event) => {
        event.preventDefault();
        const {participants, groupName} = this.state;
        const errors = this.validateInputs(groupName, participants);
        const duplicateIndexes = this.checkForDuplicates(participants, errors);
        this.setState({errors: errors || {}, duplicateIndexes: duplicateIndexes || {}, formSubmitted: true});
        if (!_.isEmpty(errors) || duplicateIndexes.name.length >= 1 || duplicateIndexes.email.length >=1) return;
        this.doSubmit();

    };

    //TODO - write test that check that certain properties are stripped
    doSubmit = () => {
        const formValues = {...this.state}
        delete formValues.errors;
        delete formValues.formSubmitted;

        formValues.participants = _.remove(formValues.participants, function (participant) {
            return participant.name !== "";
        });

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
                               onBlur={(groupName) => this.validateGroupNameOnFormFail(groupName)}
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
                                               onChange={(event) => this.onParticipantsChange(event, 'name')}
                                               onBlur={() => this.validateParticipantOnFormFail(value.name, index)}
                                               type="text" value={value.name}/></td>
                                    <td><input autoComplete="off"
                                               className={`participant-email${this.hasError("email", index)}`}
                                               name={index}
                                               onChange={(event) => this.onParticipantsChange(event, 'email')}
                                               onBlur={() => this.validateEmailOnFormFail(value.email, index)}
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

export default connect(null, {groupCreate})(GroupCreate);