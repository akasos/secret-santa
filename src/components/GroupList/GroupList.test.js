import React from 'react';
import {shallow} from 'enzyme';
import GroupList from "./GroupList";


function renderGroupListComponent() {
    return shallow(<GroupList/>)
}

describe('GroupList', () => {

    let component;
    beforeEach(() => {
        component = renderGroupListComponent();
    });

    it('should navigate to `/group/new` when the `add-group` link is clicked', () => {
        global.window = {location: {pathname: null}};
        component.find(".new-group").simulate('click');
        expect(global.window.location.pathname).toEqual('/group/new');
    });

});