import { GROUP_CREATE} from '../actions/types';


export default (state = {}, action) =>{

    switch(action.type){
        case GROUP_CREATE:
        return {...state, [action.payload.groupName]: action.payload}
        default:
            return state;
    }
}