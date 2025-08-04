import React from 'react';
import { Link } from 'react-router-dom';
import Card from '../ui/Card';

// Importar múltiples imágenes desde assets
import miamiHouseImage from '../../assets/miami-house-rental.webp';
import barcelonaApartment from '../../assets/barcelona-apartment.jpg';
import valenciaHouse from '../../assets/valencia-house.jpg';
import sevillaApartment from '../../assets/sevilla-apartment.jpg';
import bilbaoLoft from '../../assets/bilbao-loft.jpg';

// Mapeo de nombres de archivo a imágenes importadas
const imageMap = {
  'miami-house-rental.webp': miamiHouseImage,
  'barcelona-apartment.jpg': barcelonaApartment,
  'valencia-house.jpg': valenciaHouse,
  'sevilla-apartment.jpg': sevillaApartment,
  'bilbao-loft.jpg': bilbaoLoft,
};

const PropertyCard = ({ property }) => {
  const {
    id,
    name,
    address,
    price,
    currency,
    bedrooms,
    bathrooms,
    rating,
    available,
    image
  } = property;

  return (
    <Link to={`/properties/${id}`}>
      <Card hover className="h-full">
        <div className="aspect-w-16 aspect-h-9 mb-4">
          <img
            src={imageMap[image] || miamiHouseImage}
            alt={name}
            className="w-full h-48 object-cover rounded-md"
          />
        </div>
        
        <div className="space-y-3">
          <div className="flex items-start justify-between">
            <h3 className="text-lg font-semibold text-gray-900 line-clamp-2">
              {name}
            </h3>
            <div className={`px-2 py-1 rounded-full text-xs font-medium ${
              available 
                ? 'bg-green-100 text-green-800' 
                : 'bg-red-100 text-red-800'
            }`}>
              {available ? 'Available' : 'Not available'}
            </div>
          </div>
          
          <p className="text-sm text-gray-600 line-clamp-2">
            📍 {address}
          </p>
          
          <div className="flex items-center justify-between">
            <div className="text-2xl font-bold text-primary-600">
              €{price.toLocaleString()}
              <span className="text-sm font-normal text-gray-500">/{currency}</span>
            </div>
            
            <div className="flex items-center space-x-1">
              <span className="text-yellow-400">⭐</span>
              <span className="text-sm text-gray-600">{rating}</span>
            </div>
          </div>
          
          <div className="flex items-center space-x-4 text-sm text-gray-600">
            <div className="flex items-center">
              <span className="mr-1">🛏️</span>
              {bedrooms} beds
            </div>
            <div className="flex items-center">
              <span className="mr-1">🚿</span>
              {bathrooms} baths
            </div>
          </div>
        </div>
      </Card>
    </Link>
  );
};

export default PropertyCard;
