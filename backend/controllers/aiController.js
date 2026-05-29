import ai from "../config/ai.js";
import Resume from "../models/Resume.js";

const PRIMARY_MODEL = 'gemini-2.5-flash';
const FALLBACK_MODEL = 'gemini-2.5-flash-lite';

// Generates content with automatic fallback if primary model is overloaded (503)
const generateWithFallback = async (contents, config = {}) => {
    const tryModel = async (model) => {
        return await ai.models.generateContent({ model, contents, ...config });
    };
    try {
        return await tryModel(PRIMARY_MODEL);
    } catch (err) {
        if (err?.status === 503 || err?.code === 503 || err?.message?.includes('503') || err?.message?.toLowerCase().includes('unavailable')) {
            return await tryModel(FALLBACK_MODEL);
        }
        throw err;
    }
};

// Controller for enhancing resume's professional summary
// POST: /api/ai/enhance-pro-sum
export const enhanceProSum = async (req, res) => {
    try {
        const { summary } = req.body;
        if (!summary) {
            return res.status(400).json({ message: "Summary is required" });
        }

        const prompt = `You are an expert resume writer and career coach. Your task is to rewrite and enhance the following professional summary for a resume.
            Make it professional, polished, and action-oriented. Highlight key skills and value proposition.
            Keep it concise, usually 3-4 sentences maximum.
            Do not include any greeting, intro, outro, conversational text, or explanations. Output ONLY the enhanced summary text directly.

            Original Summary:
            "${summary}"`;

        const response = await generateWithFallback(prompt);

        const enhancedText = response.text.trim();
        return res.status(200).json({ enhancedText });
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
};

// Controller for enhancing job description
// POST: /api/ai/enhance-job-desc
export const enhanceJobDesc = async (req, res) => {
    try {
        const { jobDescription } = req.body;
        if (!jobDescription) {
            return res.status(400).json({ message: "Job description is required" });
        }

        const prompt = `You are an expert resume writer. Your task is to rewrite and enhance the following job description bullet points or job duties for a resume.
            Make it highly professional, using strong action verbs, and emphasizing achievements and results where possible.
            Ensure it is structured in a clear, easy-to-read list format (bullet points).
            Do not include any greeting, intro, outro, conversational text, or explanations. Output ONLY the enhanced bullet points directly.

            Original Job Description:
            "${jobDescription}"`;

        const response = await generateWithFallback(prompt);

        const enhancedText = response.text.trim();
        return res.status(200).json({ enhancedText });
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
};

//Controller for uploading a resume to the database
// POST: /api/ai/upload-resume
export const uploadResume = async (req, res) => {
    try {
        const { resumeText, title } = req.body;
        const userId = req.userId;

        if (!resumeText) {
            return res.status(400).json({ message: "Resume text is required" });
        }

        const prompt = `You are an expert AI Assistant designed to extract structured information from resumes.
            Analyze the following raw resume text and extract the information into a single JSON object conforming strictly to this schema:

            {
              "professional_summary": "string",
              "skills": ["string"],
              "personal_info": {
                "full_name": "string",
                "profession": "string",
                "email": "string",
                "phone": "string",
                "location": "string",
                "linkedin": "string",
                "website": "string"
              },
              "experience": [
                {
                  "company": "string",
                  "position": "string",
                  "start_date": "string",
                  "end_date": "string",
                  "description": "string",
                  "is_current": false
                }
              ],
              "project": [
                {
                  "name": "string",
                  "type": "string",
                  "description": "string"
                }
              ],
              "education": [
                {
                  "institution": "string",
                  "degree": "string",
                  "field": "string",
                  "graduation_date": "string",
                  "gpa": "string"
                }
              ]
            }

            Only return the JSON object. Do not include markdown code fences or explanatory text.

            Raw Resume Text:
            "${resumeText}"`;

        const response = await generateWithFallback(prompt, { config: { responseMimeType: 'application/json' } });

        const extractedData = response.text.trim();
        const parsedData = JSON.parse(extractedData);

        const newResume = await Resume.create({
            userId,
            title: title || 'Untitled Resume',
            ...parsedData
        });

        return res.status(201).json({ message: 'Resume uploaded and parsed successfully', resume: newResume });

    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
}