const Client = require("../models/Client");
const Pet = require("../models/Pet");

const Index = async (req, res) => {
    try {
        const pets = await Pet.findAll({
            include: [{
                model: Client,
                as: 'client',
                attributes: ['name']
            }]
        });
        res.status(200).json(pets);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}

const Store = async (req, res) => {
    try {
        const { name, species, age, description, clientDocument } = req.body;
        const client = await Client.findOne({ where: { document: clientDocument } });
        if (!client) {
            res.status(404).json({ message: "Cliente no encontrado" });
        }
        await Pet.create({ name, species, age, description, clientId: client.id });
        res.status(201).json({message: "Mascota creada exitosamente"});
    } catch (error) {
        res.status(500).json({ message: "Error interno del servidor" });
    }
}

const Show = async (req, res) => {
    try {
        const pet = await Pet.findByPk(req.params.id, {
            include: [{
                model: Client,
                as: 'client',
            }]
        });
        
        if (!pet) {
            res.status(404).json({ message: "Mascota no encontrada" });
        }
        res.status(200).json(pet);
    } catch (error) {
        res.status(500).json({ message: "Error interno del servidor" });
    }
}

const Update = async (req, res) => {
    try {
        const { name, species, age, description, clientDocument } = req.body;
        const pet = await Pet.findByPk(req.params.id);
        if (!pet) {
            res.status(404).json({ message: "Mascota no encontrada" });
        }
        const client = await Client.findOne({ where: { document: clientDocument } });
        if (!client) {
            res.status(404).json({ message: "Cliente no encontrado" });
        }
        
        await pet.update({ name, species, age, description, clientId: client.id });
        res.status(200).json({ message: "Mascota actualizada exitosamente" });
    } catch (error) {
        res.status(500).json({ message: "Error interno del servidor" });
    }
}

const Destroy = async (req, res) => {
    try {
        const client = await Pet.findByPk(req.params.id);
        if (!client) {
            res.status(404).json({ message: "Macota no encontrada" });
        }
        await client.destroy();
        res.status(200).json({ message: "Mascota eliminada exitosamente" });
    } catch (error) {
        res.status(500).json({ message: "Error interno del servidor" });
    }
}

module.exports = { Index, Store, Show, Update, Destroy };