import { GROUP_CREATE } from '../actions/types'
import GroupReducer from './groupReducer'

describe('Group Reducer', () => {
    it('should add a new group', () => {
        const expected = { 'Family 1': { groupName: 'Family 1', participants: [{ name: 'Austin', email: ''}, { name: '', email: ''}]}};
        const action = {
            type: GROUP_CREATE,
            payload:  {groupName: 'Family 1', participants: [{name: 'Austin', email: ''}, {name: '', email: ''}]}
        };
        expect(GroupReducer({}, action)).toEqual(expected)
    })
});