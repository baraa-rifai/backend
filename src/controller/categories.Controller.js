
import Category from "../model/categories.Model.js"
export const createCategory = async (req, res) => {
    try {
        const { name, description } = req.body
        if (!name) {
            return res.status(400).json({ message: "Please Add A name for category" })
        }
        if (name.length < 3 || name.length > 20) {
            return res.status(400).json({ message: "name must be between 3 and 20 letters" })
        }
        const isExist = await Category.findOne({ name })
        if (isExist) {
            return res.status(409).json({ message: "name is already exist, create new one!" })
        }
        const category = await Category.create({ name, description })
        if (!category) {
            return res.status(400).json({ message: "someting went wrong, try again later" })
        }
        return res.status(201).json({ message: "category craete successfully", category })
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "internal server error" });
    }
}

export const getAllCategories = async (req, res) => {
    try {
        const categories = await Category.find(); 
        if (categories.length === 0) {
            return res
                .status(200)
                .json({
                    message: "there is no categories in our store yet. ",
                    categories: [],
                });
        }
        return res.status(200).json({ message: "categories fetch", categories });
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "internal server error" });
    }
};

export const getCategoryById = async (req, res) => {
    try {
        const { id } = req.params   
        if (!id) {
            return res.status(400).json({ message: "no item selected!" })
        }
        const category = await Category.findById(id)
        if (!category) {
            return res.status(404).json({ message: "item not found" })
        }
        return res.status(200).json({ message: "found", category })
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "internal server error" });
    }
}

export const getCategoryByName = async (req, res) => {
    try {
        const { name } = req.body; 
        if (!name) {
            return res.status(400).json({ message: "pleaes enter a name" })
        }
        const category = await Category.find({ name })
        if (!category) {
            return res.status(404).json({ message: "item with this name is not found" })
        }
        return res.status(200).json({ message: "found", category })
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "internal server error" });
    }
}

export const updateCategory = async (req, res) => {
    try {
        const { name, description } = req.body;
        const { id } = req.params 
        if (!id) {
            return res.status(400).json({ message: "item not seleteced!" })
        }
        const isExist = await Category.findOne({ name, _id: { $ne: id } }) 
        if (isExist) { 
            return res.status(409).json({ message: "this category name is already exist!" })
        }
        const category = await Category.findByIdAndUpdate(
            id,
            { name, description },
            {
                new: true,
                runValidators: true,
                timestamps: true 
            }
        )
        if (!category) {
            return res.status(404).json({ message: "something went wrong while updating! item not found" })
        }
        return res.status(200).json({ message: "updated successfully", category })

    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "internal server error" });
    }
}

export const deleteCategory = async (req, res) => {
    try {
        const { id } = req.params   
        if (!id) {
            return res.status(400).json({ message: "no item selected!" })
        }
        const category = await Category.findByIdAndDelete(id)
        if (!category) {
            return res.status(404).json({ message: "item not found" })
        }
        return res.status(200).json({ message: "deleted" })
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "internal server error" });
    }
}