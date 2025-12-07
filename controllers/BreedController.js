

const Index = async (req, res) => {
    try {
        const page = req.query.page || 1;
        const response = await fetch(`https://api.thecatapi.com/v1/breeds?limit=9&page=${page-1}`);
        const result = await response.json();

        const data = await Promise.all(
            result.map(async (element) => {
                const resp = await fetch(`https://api.thecatapi.com/v1/images/search?breed_ids=${element.id}`);
                const img = await resp.json();
                
                return {
                    id: element.id,
                    name: element.name,
                    description: element.description,
                    temperament: element.temperament,
                    origin: element.origin,
                    life_span: element.life_span,
                    weight: element.weight.metric,
                    image: img[0]?.url || null
                };
            })
        );
        
        return res.status(200).json(data);
    } catch (error) {
        res.status(500).json({ message: "Error interno del servidor" });
    }
}

module.exports = {
    Index
};