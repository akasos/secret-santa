import React from 'react';
import {shallow} from 'enzyme';
import { GroupCreate } from './GroupCreate';

function renderGroupCreateComponent(args) {
    const defaultProps = {
        groupCreate: jest.fn(),
        history: jest.fn()
    };
    return shallow(<GroupCreate {...{...defaultProps, ...args}}/>)
    }


    describe('Create Groups', () => {

    let component;
    let groupNameInput;
    let participantNameInput;
    let participantEmailInput;
    let historyMock;
    let groupCreate;

    beforeEach(() => {
        historyMock = {push: jest.fn()};
        groupCreate = jest.fn();
        component = renderGroupCreateComponent({history: historyMock, groupCreate});
    });

    it('should set `groupName` to the inputted value',() => {
        groupNameInput = component.find(".group-name-input");
        groupNameInput.simulate('change', { target: {value: "Family 1"}, persist: jest.fn()});
        expect(component.state().groupName).toEqual("Family 1");
    });

    it('should set `participants[0]` name && email to the inputted values', () => {
        participantNameInput = component.find(".participant-name").first();
        participantEmailInput = component.find(".participant-email").first();

        participantNameInput.simulate('change', {target: {value: 'Austin', name: 0}});
        participantEmailInput.simulate('change', {target: {value: '123@gmail.com', name: 0}});

        expect(component.state().participants[0].name).toEqual('Austin');
        expect(component.state().participants[0].email).toEqual('123@gmail.com');

    });

    it('when `add-participant` is clicked, it should add another participant object in state', () => {
        let button = component.find('.add-participant-btn');
        button.simulate('click');
        expect(component.state().participants.length).toEqual(3);
    });

    it('when `remove-participant` is clicked, it should remove a participant object from state', () => {
        let button = component.find('.remove-participant-btn').first();
        button.simulate('click');
        expect(component.state().participants.length).toEqual(1);
    });


    it('should disable `remove-participant` when only two participant objects are in state', () => {
       let button1 = component.find('.remove-participant-btn').first();
       let button2 = component. find('.remove-participant-btn').at(1);
       expect(button1.prop('disabled')).toEqual(true);
       expect(button2.prop('disabled')).toEqual(true);

    });

    it('`remove-participant` should be enabled when more than 2 participant objects are in state', () => {
        const componentState = component.state().participants;
        component.setState({participants: [...componentState, {name: '', email: ''}]});
        let button1 = component.find('.remove-participant-btn').first();
        let button2 = component. find('.remove-participant-btn').at(1);
        expect(button1.prop('disabled')).toEqual(false);
        expect(button2.prop('disabled')).toEqual(false);

    });


    describe('Errors', () => {

        it('should not submit the form no participants are enter', () => {
            groupNameInput = component.find(".group-name-input");
            groupNameInput.simulate('change', { target: {value: "Gucci"}, persist: jest.fn()});
            component.find('form').simulate('submit', { preventDefault: () => {}});
            expect(historyMock.push).not.toHaveBeenCalled()
        });

        it('should generate an error if a participants name is a `      ` string when trying to create a group', () => {
            participantNameInput = component.find(".participant-name").first();
            participantNameInput.simulate('change', {target: {value: '     ', name: 0}});
            component.find('form').simulate('submit', { preventDefault: () => {}});
            expect(component.state().errors[0]).toHaveProperty('name')
        });

        it('should generate an error if an invalid email is entered', () => {
            participantEmailInput = component.find(".participant-email").first();
            participantEmailInput.simulate('change', {target: {value: 'Not An Email', name: 0}});

            participantNameInput = component.find(".participant-name").first();
            participantNameInput.simulate('change', {target: {value: 'Austin', name: 0}});

            component.find('form').simulate('submit', { preventDefault: () => {}});
            expect(component.state().errors[0]).toHaveProperty("email")
        });

        it('should generate an error if an no group name is entered', () => {
            component.find('form').simulate('submit', { preventDefault: () => {}});
            expect(component.state().errors).toHaveProperty('groupName');
        });

        it('should generate an error if an invalid group name is entered', () => {
            groupNameInput = component.find(".group-name-input");
            groupNameInput.simulate('change', { target: {value: "     "}, persist: jest.fn()});
            component.find('form').simulate('submit', { preventDefault: () => {}});
            expect(component.state().errors).toHaveProperty('groupName');
        });
    });

    it("should take you to the home page when a group is create", () => {
        groupNameInput = component.find(".group-name-input");
        groupNameInput.simulate('change', { target: {value: "Family 1"}, persist: jest.fn()});
        participantNameInput = component.find(".participant-name").first();
        participantNameInput.simulate('change', {target: {value: 'Austin', name: 0}});

        component.find('form').simulate('submit', { preventDefault: () => {}});
        expect(groupCreate).toHaveBeenCalled();
        expect(historyMock.push.mock.calls[0][0]).toEqual("/");
    });


});