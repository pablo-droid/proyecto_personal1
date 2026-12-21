import crypto from 'crypto';
import { supabase } from "../config/supabaseClient.js";

export const getModels = async (req, res, next) => {
    try {
        const fetchAll = req.query.all === 'true';

        let query = supabase
            .from('models')
            .select('*', { count: 'exact' })
            .order('created_at', { ascending: false });
        
        let page = 1;
        let limit = undefined;

        if (!fetchAll) {
            const MAX_LIMIT = 10;
            page = Math.max(Number(req.query.page) || 1, 1);
            limit = Math.max(Math.min(Number(req.query.limit) || MAX_LIMIT, MAX_LIMIT), 1);
            const from = (page - 1) * limit;
            const to = from + limit - 1;
            query = query.range(from, to);
        }

        const {data, error, count} = await query;
        
        if (error) {
            const dbError = new Error(error.message);
            dbError.status = 500;
            throw dbError;
        }
        
        res.status(200).json({ 
            ok: true,
            data: {
                results: data,
                page,
                limit: fetchAll ? count : limit,
                total: count,
                totalPages: fetchAll ? 1 : Math.ceil(count / limit)
            }
        });
    } catch (error) {
        next(error);
    }
}

export const postModel = async (req, res, next) => {
    try {
        const file = req.file;
        if (!file) {
            const error = new Error('No .glb provided.');
            error.status = 400;
            throw error;
        }

        const fileName = `${crypto.randomUUID()}-${file.originalname}`;
        const {error: uploadError} = await supabase.storage
            .from('models')
            .upload(fileName, file.buffer, {contentType: 'model/gltf-binary'});

        if (uploadError) {
            const dbError = new Error(uploadError.message);
            dbError.status = 500;
            throw dbError;
        }

        const {data: urlData} = supabase.storage
            .from('models')
            .getPublicUrl(fileName);
        
        const newModel = {
            glb_url: urlData.publicUrl
        };

        const {background_color} = req.body;
        if (background_color) {
            newModel.background_color = background_color;
        }

        const {data, error: insertError} = await supabase
            .from('models')
            .insert(newModel)
            .select()
            .single();
        
        if (insertError) {
            await supabase.storage.from('models').remove([fileName]);
            const dbError = new Error(insertError.message);
            dbError.status = 500;
            throw dbError;
        }

        res.status(201).json({ ok: true, data });
    } catch (error) {
        next(error);
    }
}