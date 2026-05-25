import {
    DELETE_COUNTRY,
    FETCH_COUNTRIES_ERROR,
    FETCH_COUNTRIES_LOADING,
    FETCH_COUNTRIES_SUCCESS,
} from './actions';
  
  const initialState = {
    countries: [],
    loading: false,
    error: null,
  };
  
  const countriesReducer = (state = initialState, action) => {
    switch (action.type) {
      case FETCH_COUNTRIES_LOADING:
        return { ...state, loading: true, error: null };
      case FETCH_COUNTRIES_SUCCESS:
        return { ...state, loading: false, countries: action.payload };
      case FETCH_COUNTRIES_ERROR:
        return { ...state, loading: false, error: action.payload };
      case DELETE_COUNTRY:
        return { ...state, countries: state.countries.filter((c) => c.cca3 !== action.payload) };
      default:
        return state;
    }
  };
  
  export default countriesReducer;