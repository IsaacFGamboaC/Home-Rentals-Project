import React from 'react';
import { useProperties } from '../../hooks/useProperties';
import PropertyCard from './PropertyCard';
import LoadingSpinner from '../ui/LoadingSpinner';
import Card from '../ui/Card';

const PropertyList = () => {
  const { properties, loading, error, refetch } = useProperties();

  if (loading) {
    return (
      <div className="flex justify-center items-center py-12">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  if (error) {
    return (
      <Card className="text-center py-12">
        <div className="text-red-600 mb-4">
          <span className="text-4xl">⚠️</span>
        </div>
        <h3 className="text-lg font-medium text-gray-900 mb-2">
          Error loading properties
        </h3>
        <p className="text-gray-600 mb-4">{error}</p>
        <button
          onClick={refetch}
          className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
        >
          Retry
        </button>
      </Card>
    );
  }

  if (!properties.length) {
    return (
      <Card className="text-center py-12">
        <div className="text-gray-400 mb-4">
          <span className="text-4xl">🏠</span>
        </div>
        <h3 className="text-lg font-medium text-gray-900 mb-2">
          No properties available
        </h3>
        <p className="text-gray-600">
          No properties found at this time.
        </p>
      </Card>
    );
  }

  return (
    <div>
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900">
          Properties
        </h2>
        <p className="text-gray-600">
          {properties.length} {properties.length === 1 ? 'property found' : 'properties found'}
        </p>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {properties.map((property) => (
          <PropertyCard key={property.id} property={property} />
        ))}
      </div>
    </div>
  );
};

export default PropertyList;
