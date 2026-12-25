import { supabase } from '../config/supabaseClient.js';
import { applyPagination, formatPagination } from '../helpers/pagination.js';

export const getFavorites = async (req, res, next) => {
    try {
        const { uid: user_id } = req.user;

        let query = supabase
            .from('favorites')
            .select('models!inner(*, users!user_id!inner(username)), created_at', { count: 'exact' })
            .eq('user_id', user_id)
            .order('created_at', { ascending: false });
        
        const pagination = applyPagination(query, req.query);
        const {data, error, count} = await pagination.query;

        if (error) {
            throw error;
        }

        res.status(200).json({ 
            ok: true,
            data: formatPagination({ results: data.map((element) => element.models), count, ...pagination })
        });
    } catch (error) {
        next(error);
    }
}

export const getFavoriteIds = async (req, res, next) => {
    try {
        const { uid: user_id } = req.user;

        const { data, error } = await supabase
            .from('favorites')
            .select('model_id')
            .eq('user_id', user_id);

        if (error) {
            throw error;
        }
        
        const ids = data.map((element) => element.model_id);
        res.status(200).json({ ok: true, data: ids });
    } catch (error) {
        next(error);
    }
}

export const toggleFavorite = async (req, res, next) => {
    try {
        const { uid: user_id } = req.user;
        const { id: model_id } = req.params;

        const { data: favoriteData, error: findError } = await supabase
            .from('favorites')
            .select('model_id')
            .eq('user_id', user_id)
            .eq('model_id', model_id)
            .maybeSingle();
        
        if (findError) {
            throw findError;
        }

        const isFavorited = Boolean(favoriteData);
        if (isFavorited) {
            const { error } = await supabase
                .from('favorites')
                .delete()
                .eq('user_id', user_id)
                .eq('model_id', model_id);
            
            if (error) {
                throw error;
            }
            
            res.status(200).json({ ok: true, data: { model_id, favorited: false }});
        } else {
            const { error } = await supabase
                .from('favorites')
                .insert({ user_id, model_id });
            
            if (error) {
                if (error.code === '23503') {
                    const findError = new Error(`Model with id ${model_id} not found.`);
                    findError.status = 404;
                    throw findError;
                }
                throw error;
            }

            res.status(201).json({ ok: true, data: { model_id, favorited: true }});
        }
    } catch (error) {
        next(error);
    }
}