
const initialState = {
    selectedYear: localStorage.getItem('selectedYear') || new Date().getFullYear(),
  }
  
  const financialYearReducer = (state = initialState, action) => {
    switch (action.type) {
      case 'SET_FINANCIAL_YEAR':
        // const firstYear = action.year.split('-')[0];
        localStorage.setItem('selectedYear', action.year);
        return { ...state, selectedYear: action.year };
      default:
        return state;
    }
  }
  
  export default financialYearReducer;
  