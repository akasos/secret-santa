import React from "react";
import { mount } from "enzyme";
import { MemoryRouter } from "react-router";
import Routes from "./routes";
import GroupList from "../GroupList/GroupList";
import GroupCreate from "../GroupCreate/GroupCreate";

const renderRoutesComponents = path =>
    mount(
        <MemoryRouter initialEntries={[path]}>
                <Routes />
        </MemoryRouter>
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