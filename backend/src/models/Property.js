class Property {
  constructor(data) {
    this.id = data.id;
    this.name = data.name;
    this.address = data.address;
    this.coordinates = data.coordinates;
    this.description = data.description;
    this.price = data.price;
    this.currency = data.currency || 'EUR';
    this.bedrooms = data.bedrooms;
    this.bathrooms = data.bathrooms;
    this.area = data.area;
    this.image = data.image;
    this.amenities = data.amenities || [];
    this.available = data.available !== undefined ? data.available : true;
    this.rating = data.rating || 0;
    this.reviews = data.reviews || 0;
  }

  isAvailable() {
    return this.available;
  }

  getSummary() {
    return {
      id: this.id,
      name: this.name,
      address: this.address,
      price: this.price,
      currency: this.currency,
      bedrooms: this.bedrooms,
      bathrooms: this.bathrooms,
      rating: this.rating,
      available: this.available
    };
  }

  getDetails() {
    return {
      id: this.id,
      name: this.name,
      address: this.address,
      coordinates: this.coordinates,
      description: this.description,
      price: this.price,
      currency: this.currency,
      bedrooms: this.bedrooms,
      bathrooms: this.bathrooms,
      area: this.area,
      image: this.image,
      amenities: this.amenities,
      available: this.available,
      rating: this.rating,
      reviews: this.reviews
    };
  }
}

module.exports = Property;
