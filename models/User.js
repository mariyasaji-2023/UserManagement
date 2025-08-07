const mongoose = require('mongoose');

// Address schema
const addressSchema = new mongoose.Schema({
  street: {
    type: String,
    required: [true, 'Street is required'],
    trim: true
  },
  city: {
    type: String,
    required: [true, 'City is required'],
    trim: true
  },
  zipcode: {
    type: String,
    required: [true, 'Zipcode is required'],
    trim: true,
    match: [/^[0-9]{5}(-[0-9]{4})?$/, 'Please enter a valid zipcode']
  },
  geo: {
    lat: {
      type: Number,
      required: [true, 'Latitude is required'],
      min: [-90, 'Latitude must be between -90 and 90'],
      max: [90, 'Latitude must be between -90 and 90']
    },
    lng: {
      type: Number,
      required: [true, 'Longitude is required'],
      min: [-180, 'Longitude must be between -180 and 180'],
      max: [180, 'Longitude must be between -180 and 180']
    }
  }
}, { _id: false });

// User schema
const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Name is required'],
    trim: true,
    minlength: [2, 'Name must be at least 2 characters long'],
    maxlength: [50, 'Name cannot exceed 50 characters']
  },
  email: {
    type: String,
    required: [true, 'Email is required'],
    unique: true,
    trim: true,
    lowercase: true,
    match: [
      /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/,
      'Please enter a valid email address'
    ]
  },
  phone: {
    type: String,
    required: [true, 'Phone number is required'],
    trim: true,
    match: [
      /^(\+\d{1,3}[- ]?)?\d{10}$/,
      'Please enter a valid phone number'
    ]
  },
  company: {
    type: String,
    required: [true, 'Company is required'],
    trim: true,
    maxlength: [100, 'Company name cannot exceed 100 characters']
  },
  address: {
    type: addressSchema,
    required: [true, 'Address is required']
  }
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Index for better query performance
// Remove this line: userSchema.index({ email: 1 });
userSchema.index({ name: 1 });
userSchema.index({ 'address.city': 1 }); // Consider adding this for the findByCity method

// Pre-save middleware for additional validation
userSchema.pre('save', function(next) {
  // Capitalize first letter of name
  if (this.name) {
    this.name = this.name.split(' ')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
      .join(' ');
  }
  next();
});

// Instance method to get user's full address
userSchema.methods.getFullAddress = function() {
  return `${this.address.street}, ${this.address.city} ${this.address.zipcode}`;
};

// Static method to find users by city
userSchema.statics.findByCity = function(city) {
  return this.find({ 'address.city': new RegExp(city, 'i') });
};

module.exports = mongoose.model('User', userSchema);