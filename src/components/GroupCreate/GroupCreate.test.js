import React from 'react';
import {shallow} from 'enzyme';
import {GroupCreate} from './GroupCreate';

function renderGroupCreateComponent(args) {
    const defaultProps = {
        groupCreate: jest.fn(),
        history: {push: jest.fn()}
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

    it('should set `groupName` to the inputted value', () => {
        component = renderGroupCreateComponent();
        groupNameInput = component.find(".group-name-input");
        groupNameInput.simulate('change', {target: {value: "Family 1"}, persist: jest.fn()});
        expect(component.state().groupName).toEqual("Family 1");
    });

    it('should set `participants[0]` name && email to the inputted values', () => {
        component = renderGroupCreateComponent();
        participantNameInput = component.find(".participant-name").first();
        participantEmailInput = component.find(".participant-email").first();

        participantNameInput.simulate('change', {target: {value: 'Austin', name: 0}});
        participantEmailInput.simulate('change', {target: {value: '123@gmail.com', name: 0}});

        expect(component.state().participants[0].name).toEqual('Austin');
        expect(component.state().participants[0].email).toEqual('123@gmail.com');

    });

    it('when `add-participant` is clicked, it should add another participant object in state', () => {
        component = renderGroupCreateComponent();
        let button = component.find('.add-participant-btn');
        button.simulate('click');
        expect(component.state().participants.length).toEqual(3);
    });

    it('when `remove-participant` is clicked, it should remove a participant object from state', () => {
        component = renderGroupCreateComponent();
        let button = component.find('.remove-participant-btn').first();
        button.simulate('click');
        expect(component.state().participants.length).toEqual(1);
    });


    it('should disable `remove-participant` when only two participant objects are in state', () => {
        component = renderGroupCreateComponent();
        let button1 = component.find('.remove-participant-btn').first();
        let button2 = component.find('.remove-participant-btn').at(1);
        expect(button1.prop('disabled')).toEqual(true);
        expect(button2.prop('disabled')).toEqual(true);

    });

    it('`remove-participant` should be enabled when more than 2 participant objects are in state', () => {
        component = renderGroupCreateComponent();
        const componentState = component.state().participants;
        component.setState({participants: [...componentState, {name: '', email: ''}]});
        let button1 = component.find('.remove-participant-btn').first();
        let button2 = component.find('.remove-participant-btn').at(1);
        expect(button1.prop('disabled')).toEqual(false);
        expect(button2.prop('disabled')).toEqual(false);

    });

    it('should setState `formSubmitted` to true when the form is submitted', () => {
        component = renderGroupCreateComponent();
        component.find('form').simulate('submit', {
            preventDefault: () => {
            }
        });
        expect(component.state().formSubmitted).toBe(true);
    });


    describe('Errors', () => {

        it('should not submit the form when no participants are entered', () => {
            component = renderGroupCreateComponent();
            groupNameInput = component.find(".group-name-input");
            groupNameInput.simulate('change', {target: {value: "Gucci"}, persist: jest.fn()});
            component.find('form').simulate('submit', {
                preventDefault: () => {
                }
            });
            expect(historyMock.push).not.toHaveBeenCalled()
        });

        it('should generate an error if a participants name is a `      ` string when trying to create a group', () => {
            component = renderGroupCreateComponent();
            participantNameInput = component.find(".participant-name").first();
            participantNameInput.simulate('change', {target: {value: '     ', name: 0}});
            component.find('form').simulate('submit', {
                preventDefault: () => {
                }
            });
            expect(component.state().errors[0]).toHaveProperty('name')
        });

        it('should generate an error if an invalid email is entered', () => {
            component = renderGroupCreateComponent();
            participantEmailInput = component.find(".participant-email").first();
            participantEmailInput.simulate('change', {target: {value: 'Not An Email', name: 0}});

            participantNameInput = component.find(".participant-name").first();
            participantNameInput.simulate('change', {target: {value: 'Austin', name: 0}});

            component.find('form').simulate('submit', {
                preventDefault: () => {
                }
            });
            expect(component.state().errors[0]).toHaveProperty("email")
        });

        it('should generate an error if an no group name is entered', () => {
            component = renderGroupCreateComponent();
            component.find('form').simulate('submit', {
                preventDefault: () => {
                }
            });
            expect(component.state().errors).toHaveProperty('groupName');
        });

        it('should generate an error if an invalid group name is entered', () => {
            component = renderGroupCreateComponent();
            groupNameInput = component.find(".group-name-input");
            groupNameInput.simulate('change', {target: {value: "     "}, persist: jest.fn()});
            component.find('form').simulate('submit', {
                preventDefault: () => {
                }
            });
            expect(component.state().errors).toHaveProperty('groupName');
        });

        it('should not allow duplicate names to be entered', () => {
            const expected = {duplicateNames: true};
            component = renderGroupCreateComponent();
            component.setState({groupName: "Family", participants: [{name: 'Austin', email: ''}, {name: 'Austin', email: ''}]});
            component.find('form').simulate('submit', {
                preventDefault: () => {
                }
            });

            expect(component.state().errors).toMatchObject(expected);

        });

        //test className

        describe('Validate Input After Errors Have Been Generated', () => {

            beforeEach(() => {
                    component = renderGroupCreateComponent();
                    component.find('form').simulate('submit', {
                        preventDefault: () => {
                        }
                    });
                }
            );

            it('should validate group name input and remove `error` from state after onBlur', () => {
                const expected = {"0": {"name": "\"name\" must enter a participant"}};

                jest.spyOn(component.instance(), 'validateGroupNameOnFormFail');
                groupNameInput = component.find(".group-name-input_red");
                groupNameInput.simulate('change', {target: {value: "Family"}, persist: jest.fn()});
                groupNameInput.simulate('blur', "Family1");
                expect(component.instance().validateGroupNameOnFormFail).toHaveBeenCalled();
                expect(component.state().errors).toMatchObject(expected);

            });

            it('should validate participant name input and remove `error` from state after onBlur', () => {
                const expected = {"groupName": "Please enter a group name"};
                jest.spyOn(component.instance(), 'validateParticipantOnFormFail');
                participantNameInput = component.find(".participant-name_red");
                participantNameInput.simulate('change', {target: {value: "Austin"}, persist: jest.fn()});
                participantNameInput.simulate('blur', "Austin");
                expect(component.instance().validateParticipantOnFormFail).toHaveBeenCalled();
                expect(component.state().errors).toMatchObject(expected);

            });

            it('should validate participant email input and remove `error` from state after onBlur', () => {

                jest.spyOn(component.instance(), 'validateEmailOnFormFail');

                groupNameInput = component.find(".group-name-input_red");
                groupNameInput.simulate('change', {target: {value: "Family"}, persist: jest.fn()});

                participantNameInput = component.find(".participant-name_red");
                participantNameInput.simulate('change', {target: {value: "Austin", name: 0}, persist: jest.fn()});

                participantEmailInput = component.find(".participant-email").first();
                participantEmailInput.simulate('change', {target: {value: "bad Email", name: 0}, persist: jest.fn()});

                component.find('form').simulate('submit', {
                    preventDefault: () => {
                    }
                });

                participantEmailInput = component.find(".participant-email_red");
                participantEmailInput.simulate('change', {target: {value: "bad Email"}, persist: jest.fn()});
                participantEmailInput.simulate('blur', "Austin@yahoo.com");
                expect(component.instance().validateEmailOnFormFail).toHaveBeenCalled();
                expect(component.state().errors).toMatchObject({});

            });

        })

    });

    it("should take you to the home page when a group is created", () => {
        groupNameInput = component.find(".group-name-input");
        groupNameInput.simulate('change', {target: {value: "Family 1"}, persist: jest.fn()});
        participantNameInput = component.find(".participant-name").first();
        participantNameInput.simulate('change', {target: {value: 'Austin', name: 0}});

        component.find('form').simulate('submit', {
            preventDefault: () => {
            }
        });
        expect(groupCreate).toHaveBeenCalled();
        expect(historyMock.push.mock.calls[0][0]).toEqual("/");
    });


});