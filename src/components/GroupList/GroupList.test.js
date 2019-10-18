import React from 'react';
import {GroupList} from "./GroupList";
import { Link } from 'react-router-dom';
import {shallow} from 'enzyme'
import Group from "../Group/Group";


function renderGroupListComponent() {
    return shallow(<GroupList/>)
}

describe('GroupList', () => {

    let component;
    beforeEach(() => {
        component = renderGroupListComponent();
    });

    it('`Link` component should contain the path `/group/new`', () => {
        expect(component.find(Link).props().to) .toEqual('/group/new');
    });


    describe('functions', () => {
        it('`renderGroups` should return two `Group` components when pass an array containing two groups', () => {
            const props = { groupsREDUX: [{groupName: "Family1", participants: [{name: "Austin", email:""}]}
            ,{groupName: "Family2", participants: [{name: "Skyler", email:""}]}]};
            component.setProps(props);
            expect(component.find(Group)).toHaveLength(2);
        })
    })

});