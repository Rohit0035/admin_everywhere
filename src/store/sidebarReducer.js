const initialState = {
    sidebarShow: true, // Ensure this is a boolean
    sidebarUnfoldable: false,
  }
  
  const sidebarReducer = (state = initialState, action) => {
    //console.log('Reducer action:', action)
    switch (action.type) {
      case 'set':
        //console.log('Setting sidebarShow to:', action.sidebarShow)
        return { ...state, sidebarShow: action.sidebarShow }
      default:
        return state
    }
  }
  
  export default sidebarReducer
  