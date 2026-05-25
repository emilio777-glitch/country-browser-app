export const FETCH_COUNTRIES_LOADING = 'FETCH_COUNTRIES_LOADING';
export const FETCH_COUNTRIES_SUCCESS = 'FETCH_COUNTRIES_SUCCESS';
export const FETCH_COUNTRIES_ERROR   = 'FETCH_COUNTRIES_ERROR';
export const DELETE_COUNTRY          = 'DELETE_COUNTRY';

export const fetchCountries = () => async (dispatch) => {
  dispatch({ type: FETCH_COUNTRIES_LOADING });
  try {
    const response = await fetch('https://restcountries.com/v3.1/all?fields=name,flags,region,cca3');
    if (!response.ok) throw new Error('Failed to fetch countries');
    const data = await response.json();
    dispatch({ type: FETCH_COUNTRIES_SUCCESS, payload: data });
  } catch (error) {
    dispatch({ type: FETCH_COUNTRIES_ERROR, payload: error.message });
  }
};

export const deleteCountry = (cca3) => ({
  type: DELETE_COUNTRY,
  payload: cca3,
});