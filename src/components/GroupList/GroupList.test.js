import React from 'react';
import GroupList from "./GroupList";
import { Link } from 'react-router-dom';
import {shallow} from 'enzyme'


function renderGroupListComponent() {
    return shallow(<GroupList/>)
}

describe('GroupList', () => {

    let component;
    beforeEach(() => {
        component = renderGroupListComponent();
    });

    it('should navigate to `/group/new` when the `add-group` link is clicked', () => {
        expect(component.find(Link).props().to) .toEqual('/group/new');
    });

});