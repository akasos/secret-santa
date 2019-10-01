import GroupReducer from './groupReducer'
import { combineReducers } from "redux";

export default combineReducers({
   groups: GroupReducer
});