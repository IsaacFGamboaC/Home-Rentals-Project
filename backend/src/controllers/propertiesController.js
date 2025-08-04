const fs = require('fs').promises;
const path = require('path');
const Property = require('../models/Property');

// Load properties data
const loadProperties = async () => {
  try {
    const dataPath = path.join(__dirname, '../data/properties.json');
    const data = await fs.readFile(dataPath, 'utf8');
    const propertiesData = JSON.parse(data);
    return propertiesData.map(propertyData => new Property(propertyData));
  } catch (error) {
    console.error('Error loading properties:', error);
    return [];
  }
};

// Get all properties
const getAllProperties = async (req, res) => {
  try {
    const properties = await loadProperties();
    
    // Optional filtering by availability
    const { available } = req.query;
    let filteredProperties = properties;
    
    if (available !== undefined) {
      const isAvailable = available.toLowerCase() === 'true';
      filteredProperties = properties.filter(property => property.available === isAvailable);
    }

    // Return summary view for list
    const propertiesSummary = filteredProperties.map(property => property.getSummary());

    res.status(200).json({
      message: 'Properties retrieved successfully',
      count: propertiesSummary.length,
      properties: propertiesSummary
    });

  } catch (error) {
    console.error('Get properties error:', error);
    res.status(500).json({
      error: 'Internal server error',
      message: 'Something went wrong while fetching properties'
    });
  }
};

// Get property by ID
const getPropertyById = async (req, res) => {
  try {
    const { id } = req.params;
    const propertyId = parseInt(id);

    if (isNaN(propertyId)) {
      return res.status(400).json({
        error: 'Invalid property ID',
        message: 'Property ID must be a valid number'
      });
    }

    const properties = await loadProperties();
    const property = properties.find(p => p.id === propertyId);

    if (!property) {
      return res.status(404).json({
        error: 'Property not found',
        message: `Property with ID ${propertyId} does not exist`
      });
    }

    res.status(200).json({
      message: 'Property retrieved successfully',
      property: property.getDetails()
    });

  } catch (error) {
    console.error('Get property by ID error:', error);
    res.status(500).json({
      error: 'Internal server error',
      message: 'Something went wrong while fetching the property'
    });
  }
};

// Get properties statistics
const getPropertiesStats = async (req, res) => {
  try {
    const properties = await loadProperties();
    
    const stats = {
      total: properties.length,
      available: properties.filter(p => p.available).length,
      unavailable: properties.filter(p => !p.available).length,
      averagePrice: properties.reduce((sum, p) => sum + p.price, 0) / properties.length,
      priceRange: {
        min: Math.min(...properties.map(p => p.price)),
        max: Math.max(...properties.map(p => p.price))
      },
      cities: [...new Set(properties.map(p => p.address.split(',')[1]?.trim()))],
      totalBedrooms: properties.reduce((sum, p) => sum + p.bedrooms, 0),
      averageRating: properties.reduce((sum, p) => sum + p.rating, 0) / properties.length
    };

    res.status(200).json({
      message: 'Properties statistics retrieved successfully',
      stats
    });

  } catch (error) {
    console.error('Get properties stats error:', error);
    res.status(500).json({
      error: 'Internal server error',
      message: 'Something went wrong while fetching properties statistics'
    });
  }
};

module.exports = {
  getAllProperties,
  getPropertyById,
  getPropertiesStats
};
