import React, { useEffect } from 'react';
import { connect } from 'react-redux';
import { deleteCountry, fetchCountries } from '../redux/actions';
import CountryListScreen from './CountryListScreen';

const CountryListContainer = ({ countries, loading, error, fetchCountries, deleteCountry }) => {
  useEffect(() => {
    fetchCountries();
  }, []);

  return (
    <CountryListScreen
      countries={countries}
      loading={loading}
      error={error}
      onFetch={fetchCountries}
      onDelete={deleteCountry}
    />
  );
};

const mapStateToProps = (state) => ({
  countries: state.countries,
  loading: state.loading,
  error: state.error,
});

const mapDispatchToProps = {
  fetchCountries,
  deleteCountry,
};

export default connect(mapStateToProps, mapDispatchToProps)(CountryListContainer);