const User = require("../models/User");
const bcrypt = require("bcryptjs");
const { generateToken, getCookieOptions } = require("../utils/jwt");
const Role = require("../models/Roles");

const Login = async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await User.findOne({ where: { email } });
        if (!user) {
            res.status(404).json({ message: "Usuario no encontrado" });
        }

        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) {
            res.status(401).json({ message: "Contraseña incorrecta" });
        }

        const token = generateToken(user.id);
        res.cookie("token", token, getCookieOptions());

        const { password: _, ...userData } = user.toJSON();
        res.status(200).json({
            message: "Inicio de sesión exitoso",
            user: userData,
        });
    } catch (error) {
        res.status(500).json({ message: "Error interno del servidor" });
    }
};
const Register = async (req, res) => {
    try {
        const { name, email, password, confirmPassword, roleId } = req.body;
        const existUser = await User.findOne({ where: { email } });
        if (existUser) {
            res.status(400).json({ message: "El usuario ya existe" });
        }

        if (password !== confirmPassword) {
            res.status(400).json({ message: "Las contraseñas no coinciden" });
        }
        const hashedPassword = await bcrypt.hash(password, 10);
        const user = await User.create({
            name,
            email,
            password: hashedPassword,
            roleId,
        });

        const token = generateToken(user.id);
        res.cookie("token", token, getCookieOptions());

        const { password: _, ...userData } = user.toJSON();

        res.status(201).json({
            message: "Usuario registrado exitosamente",
            user: userData,
        });
    } catch (error) {
        res.status(500).json({ message: "Error interno del servidor" });
    }
};
const Logout = (req, res) => {
    try {
        res.clearCookie('token', getCookieOptions());
        res.status(200).json({message: 'Usuario desconectado exitosamente'});
    } catch (error) {
        res.status(500).json({ message: "Error interno del servidor" });
    }
}

const getUser = async (req, res) => {
    try {
        const user = await User.findByPk(req.user.id, {
            include: [
                {
                    model: Role,
                    as: "role",
                    attributes: ["id", "name"]
                },
            ],
        });
        if (!user) {
            res.status(404).json({ message: "Usuario no encontrado" });
        }
        const { password: _, ...userData } = user.toJSON();
        res.status(200).json({ user: userData });
    } catch (error) {
        res.status(500).json({ message: "Error interno del servidor" });
    }
};

module.exports = {
    Login,
    Register,
    Logout,
    getUser,
};
