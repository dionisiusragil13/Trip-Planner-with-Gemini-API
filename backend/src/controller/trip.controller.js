import { generateTripPlan } from "../service/gemini.service.js";

export const planner = async (req, res) => {
    const { place, day, budget, preference, notes } = req.body;

    // Validasi input sederhana
    if (!place || !day || !budget) {
        return res.status(400).json({ 
            message: "Parameter place, day, dan budget wajib diisi." 
        });
    }

    try {
        const itinerary = await generateTripPlan({
            place,
            day,
            budget,
            preference,
            notes
        });

        res.status(200).json({
            status: "success",
            data: itinerary
        });
    } catch (error) {
        console.error("Gemini Error:", error);
        res.status(500).json({
            status: "error",
            message: "Gagal membuat rencana perjalanan. Silakan coba lagi nanti."
        });
    }
};