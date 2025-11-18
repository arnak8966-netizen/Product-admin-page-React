import { GET_USERS, DELETE_USER } from "./Type";

const initialState = [];

function reducer(state = initialState, action) {
  switch (action.type) {
    case GET_USERS:
      return action.payload;
    case DELETE_USER:
      return state.filter(user => user.id !== action.payload);
    default:
      return state;
  }
}

export default reducer;
