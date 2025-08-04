import { useState, useEffect } from 'react';
import propertiesService from '../services/properties';

export const useProperties = () => {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchProperties = async (params = {}) => {
    setLoading(true);
    setError(null);
    try {
      const response = await propertiesService.getAllProperties(params);
      setProperties(response.properties || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProperties();
  }, []);

  return {
    properties,
    loading,
    error,
    refetch: fetchProperties
  };
};

export const useProperty = (id) => {
  const [property, setProperty] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchProperty = async () => {
    if (!id) return;
    
    setLoading(true);
    setError(null);
    try {
      const response = await propertiesService.getPropertyById(id);
      setProperty(response.property);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProperty();
  }, [id]);

  return {
    property,
    loading,
    error,
    refetch: fetchProperty
  };
};

export default useProperties;
