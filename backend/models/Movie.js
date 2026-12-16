import { request } from "express";
import mongoose  from "mongoose";
const movieSchema = new mongoose.Schema({
    title:{
        type :String,
        request:true
    }
    ,
    decription:{
        type :String,
        request:true
    },
    genre:{
        type:String,
        request:true
    },
      duration: {
        type: Number,
        required: true
    },
    releaseDate: {
        type: Date
    },
    posterUrl: {
        type: String
    },
    trailerUrl: {
        type: String
    },
    rating: {
        type: Number,
        default: 0
    },
    isActive: {
        type: Boolean,
        default: true
    }
}, {
    timestamps: true
});

const Movie = mongoose.model("Movie", movieSchema);

export default Movie;
