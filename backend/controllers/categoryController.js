const Category = require("../models/Category");


// Create Category

exports.createCategory = async(req,res,next)=>{

    try{

        const category = await Category.create(req.body);


        res.status(201).json({

            success:true,
            category

        });


    }catch(error){

        next(error);

    }

};



// Get Categories

exports.getCategories = async(req,res,next)=>{

    try{

        const categories = await Category.find();


        res.json({

            success:true,
            categories

        });


    }catch(error){

        next(error);

    }

};



// Delete Category

exports.deleteCategory = async(req,res,next)=>{

    try{

        await Category.findByIdAndDelete(
            req.params.id
        );


        res.json({

            success:true,
            message:"Category deleted"

        });


    }catch(error){

        next(error);

    }

};