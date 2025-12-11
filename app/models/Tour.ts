import mongoose from "mongoose";

const TourSchema = new mongoose.Schema({
  _id: { 
    type: String,  // ✅ Must be String, not ObjectId
    required: true 
  },
  title: { 
    type: String, 
    required: true 
  },
  description: { 
    type: String, 
    required: true 
  },
  price: { 
    type: Number, 
    required: true 
  },
  image: { 
    type: String, 
    required: true 
  },
  images: [{ 
    type: String 
  }],
  location: { 
    type: String, 
    required: true 
  },
  category: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Category',
    required: true
  },
  duration: {
    type: Number, // Duration in days
    default: 1
  },
  difficulty: {
    type: String,
    enum: ['Easy', 'Moderate', 'Challenging', 'Difficult'],
    default: 'Easy'
  },
  maxGroupSize: {
    type: Number,
    default: 20
  },
  availableDates: [{
    type: Date
  }]
}, { 
  _id: false  // ✅ Disable auto ObjectId generation
});

const Tour = mongoose.models.Tour || mongoose.model("Tour", TourSchema);

export default Tour;