import crypto from 'crypto';
import { supabase } from '../config/supabaseClient.js';
import { removeStorageFiles } from '../helpers/storage.js';
import { parseTags } from '../helpers/tags.js';
import { applyPagination, formatPagination } from '../helpers/pagination.js';

export const getModels = async (req, res, next) => {
    try {
        const { search, user_id } = req.query;

        const searchWords = search ? search.trim().split(/\s+/).filter(Boolean) : [];
        
        const searchUsers = searchWords
            .filter((word) => word.startsWith('@'))
            .map((word) => word.slice(1))
            .filter(Boolean);
        
        const searchTags = searchWords
            .filter((word) => !word.startsWith('@'))
            .map((word) => word.replace(/^#/, '').toLowerCase())
            .filter(Boolean);

        let query = supabase
            .from('models')
            .select('*, users!user_id!inner(username)', { count: 'exact' })
            .order('created_at', { ascending: false });
        
        if (user_id) {
            query = query.eq('user_id', user_id);
        } else if (searchUsers.length > 0) {
            const orFilter = searchUsers
                .map((username) => `username.ilike.${username}`)
                .join(',');
            query = query.or(orFilter, { referencedTable: 'users' });
        }

        if (searchTags.length > 0) {
            query = query.contains('tags', searchTags);
        }
        
        const pagination = applyPagination(query, req.query);
        const { data, error, count } = await pagination.query;
        
        if (error) {
            throw error;
        }
        
        res.status(200).json({ 
            ok: true,
            data: formatPagination({ results: data, count, ...pagination})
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
            .upload(fileName, file.buffer, { contentType: 'model/gltf-binary' });

        if (uploadError) {
            throw uploadError;
        }

        const {data: urlData} = supabase.storage
            .from('models')
            .getPublicUrl(fileName);
        
        const { background_color, tags } = req.body;
        
        const newModel = {
            user_id: req.user.uid,
            glb_url: urlData.publicUrl,
            tags: parseTags(tags)
        };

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
            throw insertError;
        }

        res.status(201).json({ ok: true, data });
    } catch (error) {
        next(error);
    }
}

export const deleteModel = async (req, res, next) => {
    try {
        const { id } = req.params;
        const { uid, role } = req.user;

        const { data: modelData, error: modelError } = await supabase
            .from('models')
            .select('*')
            .eq('id', id)
            .maybeSingle();
        
        if (modelError) {
            throw modelError;
        }

        if (!modelData) {
            const findError = new Error(`Model with id ${id} not found.`);
            findError.status = 404;
            throw findError;
        }

        if (modelData.user_id !== uid && role !== 'admin') {
            const authError = new Error(`You do not have authority to delete model ${id}.`);
            authError.status = 403;
            throw authError;
        }

        const { error: storageError } = await removeStorageFiles([modelData.glb_url], 'models');
        if (storageError) {
            throw storageError;
        }
        
        const { data, error } = await supabase
            .from('models')
            .delete()
            .eq('id', id)
            .select()
            .maybeSingle();
        
        if (error) {
            throw error;
        }

        res.status(200).json({ ok: true, data });
    } catch (error) {
        next(error);
    }
}

export const updateModel = async (req, res, next) => {
    try {
        const { id } = req.params;
        const { uid, role } = req.user;
        const { background_color } = req.body;

        const { data: modelData, error: modelError } = await supabase
            .from('models')
            .select('user_id')
            .eq('id', id)
            .maybeSingle();
        
        if (modelError) {
            throw modelError;
        }

        if (!modelData) {
            const findError = new Error(`Model with id ${id} not found.`);
            findError.status = 404;
            throw findError;
        }

        if (modelData.user_id !== uid && role !== 'admin') {
            const authError = new Error(`You do not have authority to update model ${id}.`);
            authError.status = 403;
            throw authError;
        }

        const tags = parseTags(req.body.tags);

        const { data, error } = await supabase
            .from('models')
            .update({ background_color, tags })
            .eq('id', id)
            .select('*, users!user_id!inner(username)')
            .maybeSingle();
        
        if (error) {
            throw error;
        }

        res.status(200).json({ ok: true, data });
    } catch (error) {
        next(error);
    }
}