import {groupCreate} from "./index";
import {GROUP_CREATE} from "./types";

describe('Actions Creators', () => {
    it('Group Create', () => {
        const formValues = 'formValues';
        const expected = {
           type: GROUP_CREATE,
           payload: 'formValues'
       };
       expect(groupCreate(formValues)).toEqual(expected)
    });
});