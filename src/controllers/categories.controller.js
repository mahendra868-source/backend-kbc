import categoryModel from "../models/categories.model.js";

export const createCategory = async(req,res) =>{
    let {categorie } = req.body;
    try{
        const category = await categoryModel.create({categorie});
        res.status(200).json({
            success : true,
            message : "category Create successfull",
            data : category
        })
    }catch(error){
        res.status(400).json({
            success : false,
            message : "some error check console",
           error: error.message,
        })
    }
}

export const getAllCategory = async(req,res) =>{
    try{
        const categories = await categoryModel.find()
        res.status(200).json({
            success : true,
            message : "Find all categoriess",
            data : categories
        })
    }catch(error){
        res.status(500).json({
            success : false,
            error: error.message,
        })
    }
}

export const deleteCategory = async(req,res)=>{
    const {id} = req.params;
    try{
        const deleteCategory = await categoryModel.findByIdAndDelete(id);
        res.status(200).json({
            success :true,
            message : "Delete successfull",
            data : deleteCategory
        })
    }catch(error){
        res.status(500).json({
            success : false,
            error : error.message
        })
    }
}