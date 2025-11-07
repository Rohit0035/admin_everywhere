// reducers/index.js

import { combineReducers } from 'redux';
import authReducer from './authReducer'; 
import sidebarReducer from './sidebarReducer'
import financialYearReducer from './financialYearReducer'

const rootReducer = combineReducers({
  auth: authReducer,
  sidebarShow: sidebarReducer,
  financialYear: financialYearReducer,
});

export default rootReducer;
