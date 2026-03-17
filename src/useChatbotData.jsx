// src/hooks/useChatbotData.js
import { useState, useEffect } from 'react';

const useChatbotData = () => {
    const [dataset, setDataset] = useState([]);

    useEffect(() => {
        fetch('/data/ieeeDataset.json')
            .then((response) => response.json())
            .then((data) => setDataset(data))
            .catch((error) => console.error("Erreur de chargement :", error));
    }, []);

    // Trouver une réponse par intention
    const getResponse = (userInput) => {
        const inputLower = userInput.toLowerCase();
        const matchedIntent = dataset.find((item) =>
            item.patterns.some((pattern) => inputLower.includes(pattern.toLowerCase()))
        );
        return matchedIntent ? matchedIntent.responses[0] : "Désolé, je ne comprends pas.";
    };

    return { getResponse };
};

export default useChatbotData;