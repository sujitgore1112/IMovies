import Movie  from "../models/Movie.js"
export const addMovie = async (req,res)=>{
    try{
        const movie = await Movie.create(req.body);
        res.status(201).json({
            success:true,
            message:"Movie is addded ",
            data:movie
        });
        
    }
    catch(error){
        res.status(500).json({
            success:false,
            message:message.error
        })
    }
}
export const getAllMovie = async (req,res)=>{
    try {
        const movie = await Movie.find();
        res.status(201).json({
            success:true,
            count:movie.length,
            data:movie
        })
    }
    catch(error){
        res.status(500).json({
            success:false,
            message:error.message
        })
    }
}
export const getMovieId = async(req,res)=>{
    try{
        const movie = await Movie.findById(req.params.id)
        if(!movie){
           res.status(500).json(
            {
                success:false,
                message:"movie is not find"
            }
           )

        }
        res.status(201).json({
            success:true,
            data:movie
        })
    }
    catch{
        res.status(500).json({
            success:false,
            message:error.message       
        })
    }
    
}