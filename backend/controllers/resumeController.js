import Resume from "../models/Resume.js"
import imageKit from "../config/imageKit.js";
import fs from 'fs';

// Controller for creating a new resume
// POST: /api/resumes/create
export const createResume = async (req, res) => {
    try {
        const userId = req.userId;
        const { title } = req.body;
        const newResume = await Resume.create({ userId, title });
        return res.status(201).json({ message: 'Resume created successfully', resume: newResume });
    } catch (error) {
        return res.status(400).json({ message: error.message })
    }
}

// Controller for deleting a resume
// DELETE: /api/resumes/delete
export const deleteResume = async (req, res) => {
    try {
        const userId = req.userId;
        const { resumeId } = req.params;
        await Resume.findOneAndDelete({ userId, _id: resumeId });
        return res.status(200).json({ message: 'Resume deleted successfully' });
    } catch (error) {
        return res.status(400).json({ message: error.message })
    }
}

// Get user resume by ID
// GET: /api/resumes/get
export const getResumeById = async (req, res) => {
    try {
        const userId = req.userId;
        const { resumeId } = req.params;
        const resume = await Resume.findOne({ userId, _id: resumeId });
        if (!resume) {
            return res.status(404).json({ message: "Resume not found" });
        }
        resume.__v = undefined;
        resume.createdAt = undefined;
        resume.updatedAt = undefined;
        return res.status(200).json({ resume });
    } catch (error) {
        return res.status(400).json({ message: error.message })
    }
}

// Get resume by ID public
// GET: /api/resumes/public
export const getPublicResumeById = async (req, res) => {
    try {
        const { resumeId } = req.params;
        const resume = await Resume.findOne({ public: true, _id: resumeId });
        if (!resume) {
            return res.status(404).json({ message: "Resume not found" });
        }
        return res.status(200).json({ resume });
    } catch (error) {
        return res.status(400).json({ message: error.message })
    }
}

// Controller for updating a resume
// PUT: /api/resumes/update
export const updateResume = async (req, res) => {
    try {
        const userId = req.userId;
        const { resumeId, resumeData, removeBackground } = req.body;
        const image = req.file;
        // resumeData is a string when sent via multipart/form-data (with image upload),
        // but already an object when sent via application/json (e.g. editing title only)
        let resumeDataCopy;
        if (typeof resumeData === 'string') {
            resumeDataCopy = await JSON.parse(resumeData)
        } else {
            resumeDataCopy = structuredClone(resumeData)
        }

        if (image) {
            // New file uploaded — read as base64 to ensure successful upload in ImageKit v7
            const base64File = fs.readFileSync(image.path, { encoding: 'base64' });
            const response = await imageKit.files.upload({
                file: base64File,
                fileName: 'resume.png',
                folder: 'user-resumes',
                transformation: {
                    pre: 'w-300,h-300,fo-face,z-0.75'
                }
            });
            resumeDataCopy.personal_info.image = response.url + (removeBackground ? '?bgremove=true' : '');
        } else if (removeBackground && resumeDataCopy.personal_info?.image) {
            // Flag existing image URL with bgremove query param
            const cleanUrl = resumeDataCopy.personal_info.image.split('?')[0];
            resumeDataCopy.personal_info.image = `${cleanUrl}?bgremove=true`;
        }

        // Build a flat $set object to avoid overwriting fields not included in the payload
        const flatUpdate = {}
        const flatten = (obj, prefix = '') => {
            for (const key of Object.keys(obj)) {
                const fullKey = prefix ? `${prefix}.${key}` : key
                const val = obj[key]
                if (val !== null && typeof val === 'object' && !Array.isArray(val)) {
                    flatten(val, fullKey)
                } else {
                    flatUpdate[fullKey] = val
                }
            }
        }
        flatten(resumeDataCopy)

        const resume = await Resume.findOneAndUpdate({ userId, _id: resumeId }, { $set: flatUpdate }, { new: true });
        return res.status(200).json({ message: "Saved successfully", resume });
    } catch (error) {
        return res.status(400).json({ message: error.message })
    }
}