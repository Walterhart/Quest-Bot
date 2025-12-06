import { InferenceClient } from '@huggingface/inference';
const accessToken = import.meta.env.VITE_HF_ACCESS_TOKEN;

const client = new InferenceClient(accessToken);

const SYSTEM_PROMPT = "You are a helpful gaming assistant that provides game recommendations based on user preferences and interests.";

export async function getGameRecommendationsMistral(genrArr) {
    const genreString = genrArr.join(", ");
    
    try {
        const response = await client.chatCompletion({
            model: "meta-llama/Llama-3.2-3B-Instruct",
            messages: [
                    { role: "system", content: SYSTEM_PROMPT },
                    { role: "user", content: `I'm interested in ${genreString}. Please give me some game recommendations based on these interests!` }
            ],
            max_tokens: 1024,
            temperature: 0.7,
        });
        
        return response.choices[0].message.content;
    } catch (err) {
        console.error("Error getting game recommendations:", err.message);
        console.error("Full error:", err);
        throw err;
    }
}