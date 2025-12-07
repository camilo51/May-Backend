const Client = require("../models/Client");
const Pet = require("../models/Pet");

const Index = async (req, res) => {
    try {
        const clients = await Client.findAll();
        res.status(200).json(clients);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}

const Store = async (req, res) => {
    try {
        const { name, email, document, phone, address, age } = req.body;
        const clientExist = await Client.findOne({ where: { document } });
        if (clientExist) {
            res.status(400).json({ message: "Cliente ya registrado" });
        }

        await Client.create({ name, email, document, phone, address, age });
        res.status(201).json({message: "Cliente creado exitosamente"});
    } catch (error) {
        res.status(500).json({ message: "Error interno del servidor" });
    }
}

const Show = async (req, res) => {
    try {
        const client = await Client.findByPk(req.params.id, {
            include: [{
                model: Pet,
                as: 'pets'
            }]
        });
        if (!client) {
            res.status(404).json({ message: "Cliente no encontrado" });
        }
        res.status(200).json(client);
    } catch (error) {
        res.status(500).json({ message: "Error interno del servidor" });
    }
}

const Update = async (req, res) => {
    try {
        const { name, email, document, phone, address, age } = req.body;
        const client = await Client.findByPk(req.params.id);
        if (!client) {
            res.status(404).json({ message: "Cliente no encontrado" });
        }
        await client.update({ name, email, document, phone, address, age });
        res.status(200).json({ message: "Cliente actualizado exitosamente" });
    } catch (error) {
        res.status(500).json({ message: "Error interno del servidor" });
    }
}

const Destroy = async (req, res) => {
    try {
        const client = await Client.findByPk(req.params.id);
        if (!client) {
            res.status(404).json({ message: "Cliente no encontrado" });
        }
        await client.destroy();
        res.status(200).json({ message: "Cliente eliminado exitosamente" });
    } catch (error) {
        res.status(500).json({ message: "Error interno del servidor" });
    }
}

module.exports = { Index, Store, Show, Update, Destroy };