import { userModel } from '../../DB/models/user.model.js';

export const createUser = async (req, res, next) => {
    try {
        const { name, email, password, role } = req.body;
        
        const userExist = await userModel.findOne({ where: { email } });
        if (userExist) {
            return res.status(409).json({ message: "Email already exists" });
        }

        const user = userModel.build({ name, email, password, role });
        await user.save();
       
        return res.status(201).json({ message: "User added successfully", user });
    } catch (error) {
        return res.status(500).json({ message: "Validation or Server Error", error: error.message });
    }
};

export const updateUser = async (req, res, next) => {
    try {
        const { id } = req.params;
        const { name, email, role } = req.body;

        const [user, created] = await userModel.upsert({
            id,
            name,
            email,
            role
        }, { validate: false }); 
        
        if (!name && !email) return res.status(400).json({message: "Data required"});

        return res.status(200).json({ message: created ? "User created" : "User updated", user });

    } catch (error) {
        return res.status(500).json({ message: "Error", error: error.message });
    }
}

export const findUserByEmail = async (req, res, next) => {
    try {
        const { email } = req.query;
        const user = await userModel.findOne({ where: { email } });
        if (!user) {
            return res.status(404).json({ message: "No user found" });
        }
        return res.status(200).json({ user });
    } catch (error) {
        return res.status(500).json({ message: "Error", error: error.message });
    }
}

export const findUserById = async (req, res, next) => {
    try {
        const { id } = req.params;
        const user = await userModel.findByPk(id, {
            attributes: { exclude: ['role'] }
        });

        if (!user) {
            return res.status(404).json({ message: "No user found" });
        }
        return res.status(200).json({ user });
    } catch (error) {
        return res.status(500).json({ message: "Error", error: error.message });
    }
}
