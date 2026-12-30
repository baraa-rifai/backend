import mongoose from "mongoose";
const productsSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        minlength: 3,
    },
    description: {
        type: String,
    },
    price: {
        type: Number,
        min: 1,
        default: 1,
    },
    quantity: {
        type: Number,
        min: 0,
        default: 0,
    },
    cat: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Categories",
        required: true,
    },
}, {
    timestamps: true,
});
export default mongoose.model("Products", productsSchema)