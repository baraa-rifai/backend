import mongoose from "mongoose";

const categoriesSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        unique: true,
        minlength: 3,
        maxlength: 20,
    },
    description: {
        type: String,
    },
}, {
    timestamps: true,
});

const Categories = mongoose.model("Categories", categoriesSchema);
export default Categories;