import Categories from "../model/categories.Model.js";
import Products from "../model/products.Model.js";

export const createProduct = async (req, res) => {
    try {
        const { name, description, price, quantity, cat } = req.body;

        const category = await Categories.findById(cat);
        if (!category) {
            return res.status(404).json({ message: "catgoery not found!" });
        }

        if (!name || !cat) {
            return res
                .status(400)
                .json({ message: "please add name and choose category" });
        }
        if (name.length < 3) {
            return res
                .status(400)
                .json({ message: "name must ne more than 3 letters" });
        }
        if (price <= 0 || quantity < 0) {
            return res
                .status(400)
                .json({ message: "price and quantity must be valid positive number" });
        }

        const product = await Products.create({
            name,
            description,
            price,
            quantity,
            cat,
        });
        if (!product) {
            return res.status(400).json({ message: "something went wrong!" });
        }
        return res
            .status(201)
            .json({ message: "product created successfully", product });
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "internal server error" });
    }
};

export const getAllProducts = async (req, res) => {
    try {
        const products = await Products.find();
        if (products.length === 0) {
            return res.status(200).json({ message: "no products yet", products: [] });
        }
        return res.status(200).json({ message: "gets", products });
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "internal server error" });
    }
};

export const getProductById = async (req, res) => {
    try {
        const { id } = req.params;
        if (!id) {
            return res.status(400).json({ message: "no id provided" });
        }
        const product = await Products.findById(id);
        if (!product) {
            return res
                .status(404)
                .json({ message: "product you selected is not found!" });
        }
        return res.status(200).json({ message: "gets", product });
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "internal server error" });
    }
};

export const deleteProduct = async (req, res) => {
    try {
        const { id } = req.params;
        if (!id) {
            return res.status(400).json({ message: "no id provided" });
        }
        const product = await Products.findByIdAndDelete(id);
        if (!product) {
            return res
                .status(404)
                .json({ message: "product you selected is not found!" });
        }
        return res.status(200).json({ message: "product deleted", product });
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "internal server error" });
    }
};

export const updateProduct = async (req, res) => {
    try {
        const { id } = req.params;
        const { name, description, price, quantity, cat } = req.body;

        if (name) {
            if (name.length < 3) {
                return res
                    .status(400)
                    .json({ message: "name must ne more than 3 letters" });
            }
        }
        if (cat) {
            const category = await Categories.findById(cat);
            if (!category) {
                return res.status(404).json({ message: "catgoery not found!" });
            }
        }
        if (price) {
            if (price <= 0) {
                return res
                    .status(400)
                    .json({ message: "price must be valid positive number" });
            }
        }

        if (quantity) {
            if (quantity <= 0) {
                return res
                    .status(400)
                    .json({ message: "quantity must be valid positive number" });
            }
        }

        const isExist = await Products.findById(id);
        if (!isExist) {
            return res.status(404).json({ message: "not exist!" });
        }
        const product = await Products.findByIdAndUpdate(
            id,
            {
                name: name || isExist.name,
                description: description || isExist.description,
                price: price || isExist.price,
                quantity: quantity || isExist.quantity,
                cat: cat || isExist.cat,
            },
            {
                new: true,
                runValidators: true,
                timestamps: true,
            },
        );
        if (!product) {
            return res.status(400).json({ message: "soething went wrong" });
        }
        return res.status(200).json({
            message: "update done",
            product,
        });
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "internal server error" });
    }
};