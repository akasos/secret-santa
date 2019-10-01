import React from "react";
import {mount} from "enzyme";
import {Provider} from 'react-redux'
import {MemoryRouter} from "react-router";
import configureMockStore from "redux-mock-store";
import Routes from "./routes";
import GroupList from "../GroupList/GroupList";
import GroupCreate from "../GroupCreate/GroupCreate";


const mockStore = configureMockStore();
const store = mockStore({});

const renderRoutesComponents = path =>
    mount(
        <Provider store={store}>
            <MemoryRouter initialEntries={[path]}>
                <Routes/>
            </MemoryRouter>
        </Provider>
    );
describe("#routes", () => {
    it("renders home page on initial route", () => {
        const component = renderRoutesComponents("/");
        expect(component.find(GroupList)).toHaveLength(1);
    });

    it("renders about page for about", () => {
        const component = renderRoutesComponents("/group/new");
        expect(component.find(GroupCreate)).toHaveLength(1);
    });

});