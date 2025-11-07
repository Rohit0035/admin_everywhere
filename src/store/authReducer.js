export const LOGIN_SUCCESS = 'LOGIN_SUCCESS'; // Define LOGIN_SUCCESS action type
export const LOGOUT = 'LOGOUT'; // Define LOGOUT action type

const initialState = {
  isAuthenticated: false,
  user: null,
  loginTime: null,
};

const authReducer = (state = initialState, action) => {
  switch (action.type) {
    case LOGIN_SUCCESS: // Use LOGIN_SUCCESS constant in your switch case
      return {
        ...state,
        isAuthenticated: true,
        user: action.payload,
        loginTime: Date.now(), // Store the login time
      };
    case LOGOUT: // Use LOGOUT constant in your switch case
      return {
        ...state,
        isAuthenticated: false,
        user: null,
        loginTime: null,
      };
    default:
      return state;
  }
};

export default authReducer;