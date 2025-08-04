import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { useProperty } from '../hooks/useProperty';
import Layout from '../components/layout/Layout';
import Card from '../components/ui/Card';
import LoadingSpinner from '../components/ui/LoadingSpinner';
import WeatherWidget from '../components/weather/WeatherWidget';

import miamiHouseImage from '../assets/miami-house-rental.webp';
import barcelonaApartment from '../assets/barcelona-apartment.jpg';
import valenciaHouse from '../assets/valencia-house.jpg';
import sevillaApartment from '../assets/sevilla-apartment.jpg';
import bilbaoLoft from '../assets/bilbao-loft.jpg';

const imageMap = {
  'miami-house-rental.webp': miamiHouseImage,
  '/images/apartment1.jpg': barcelonaApartment,
  '/images/house1.jpg': valenciaHouse,
  '/images/traditional1.jpg': sevillaApartment,
  '/images/loft1.jpg': bilbaoLoft,
  'barcelona-apartment.jpg': barcelonaApartment,
  'valencia-house.jpg': valenciaHouse,
  'sevilla-apartment.jpg': sevillaApartment,
  'bilbao-loft.jpg': bilbaoLoft,
};

const PropertyDetails = () => {
  const { id } = useParams();
  const { property, loading, error, refetch } = useProperty(id);

  if (loading) {
    return (
      <Layout>
        <div className="flex justify-center items-center py-12">
          <LoadingSpinner size="lg" />
        </div>
      </Layout>
    );
  }

  if (error) {
    return (
      <Layout>
        <Card className="text-center py-12">
          <div className="text-red-600 mb-4">
            <span className="text-4xl">⚠️</span>
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            Error loading property
          </h3>
          <p className="text-gray-600 mb-4">{error}</p>
          <div className="space-x-3">
            <button
              onClick={refetch}
              className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-primary-600 hover:bg-primary-700"
            >
              Retry
            </button>
            <Link
              to="/properties"
              className="inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50"
            >
              Back to Properties
            </Link>
          </div>
        </Card>
      </Layout>
    );
  }

  if (!property) {
    return (
      <Layout>
        <Card className="text-center py-12">
          <div className="text-gray-400 mb-4">
            <span className="text-4xl">🏠</span>
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            Property not found
          </h3>
          <p className="text-gray-600 mb-4">
            The property you're looking for doesn't exist.
          </p>
          <Link
            to="/properties"
            className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-primary-600 hover:bg-primary-700"
          >
            Back to Properties
          </Link>
        </Card>
      </Layout>
    );
  }

  const getImageSrc = (imagePath) => {
    return imageMap[imagePath] || miamiHouseImage;
  };

  const getCityFromAddress = (address) => {
    const parts = address.split(',');
    return parts[1]?.trim() || 'Unknown';
  };

  return (
    <Layout>
      <div className="space-y-6">
        {/* Breadcrumb */}
        <nav className="flex" aria-label="Breadcrumb">
          <ol className="inline-flex items-center space-x-1 md:space-x-3">
            <li className="inline-flex items-center">
              <Link
                to="/properties"
                className="inline-flex items-center text-sm font-medium text-gray-700 hover:text-blue-600"
              >
                <span className="mr-2">🏘️</span>
                Properties
              </Link>
            </li>
            <li>
              <div className="flex items-center">
                <span className="mx-2 text-gray-400">/</span>
                <span className="text-sm font-medium text-gray-500">
                  {property.name}
                </span>
              </div>
            </li>
          </ol>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Property Header */}
            <Card>
              <div className="space-y-4">
                <div className="flex items-start justify-between">
                  <div>
                    <h1 className="text-3xl font-bold text-gray-900">
                      {property.name}
                    </h1>
                    <p className="text-lg text-gray-600 mt-1">
                      📍 {property.address}
                    </p>
                  </div>
                  <div className={`px-3 py-1 rounded-full text-sm font-medium ${
                    property.available 
                      ? 'bg-green-100 text-green-800' 
                      : 'bg-red-100 text-red-800'
                  }`}>
                    {property.available ? 'Available' : 'Not available'}
                  </div>
                </div>

                <div className="flex items-center space-x-6">
                  <div className="text-3xl font-bold text-blue-600">
                    €{property.price.toLocaleString()}
                    <span className="text-lg font-normal text-gray-500">/{property.currency}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <span className="text-yellow-400 text-xl">⭐</span>
                    <span className="text-lg font-medium text-gray-900">{property.rating}</span>
                    <span className="text-gray-500">({property.reviews} reviews)</span>
                  </div>
                </div>
              </div>
            </Card>

            {/* Property Image */}
            <Card>
              <div className="aspect-w-16 aspect-h-9">
                <img
                  src={getImageSrc(property.image)}
                  alt={property.name}
                  className="w-full h-96 object-cover rounded-lg"
                />
              </div>
            </Card>

            {/* Property Details */}
            <Card>
              <h2 className="text-xl font-semibold text-gray-900 mb-4">
                Property Details
              </h2>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <div className="text-2xl mb-2">🛏️</div>
                  <div className="text-lg font-semibold text-gray-900">{property.bedrooms}</div>
                  <div className="text-sm text-gray-600">Bedrooms</div>
                </div>
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <div className="text-2xl mb-2">🚿</div>
                  <div className="text-lg font-semibold text-gray-900">{property.bathrooms}</div>
                  <div className="text-sm text-gray-600">Bathrooms</div>
                </div>
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <div className="text-2xl mb-2">📐</div>
                  <div className="text-lg font-semibold text-gray-900">{property.area}</div>
                  <div className="text-sm text-gray-600">m²</div>
                </div>
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <div className="text-2xl mb-2">⭐</div>
                  <div className="text-lg font-semibold text-gray-900">{property.rating}</div>
                  <div className="text-sm text-gray-600">Rating</div>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-medium text-gray-900 mb-3">Description</h3>
                <p className="text-gray-700 leading-relaxed">
                  {property.description}
                </p>
              </div>
            </Card>

            {/* Amenities */}
            <Card>
              <h2 className="text-xl font-semibold text-gray-900 mb-4">
                Amenities
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {property.amenities?.map((amenity, index) => (
                  <div key={index} className="flex items-center space-x-2 p-2 bg-gray-50 rounded-lg">
                    <span className="text-green-500">✅</span>
                    <span className="text-sm text-gray-700">{amenity}</span>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Weather Widget */}
            <WeatherWidget 
              coordinates={property.coordinates}
              locationName={getCityFromAddress(property.address)}
            />

            {/* Quick Info */}
            <Card>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Quick Info
              </h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">Property ID:</span>
                  <span className="font-medium">#{property.id}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Type:</span>
                  <span className="font-medium">
                    {property.bedrooms > 2 ? 'House' : 'Apartment'}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Status:</span>
                  <span className={`font-medium ${
                    property.available ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {property.available ? 'Available' : 'Occupied'}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Reviews:</span>
                  <span className="font-medium">{property.reviews} reviews</span>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default PropertyDetails;
