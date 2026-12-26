import { supabase } from '../config/supabaseClient.js';
import { applyPagination, formatPagination } from '../helpers/pagination.js';

export const getComments = async (req, res, next) => {
    try {
        const { id } = req.params;

        let query = supabase
            .from('comments')
            .select('*, users!user_id!inner(username)', { count: 'exact' })
            .eq('model_id', id)
            .order('created_at', { ascending: false });

        const pagination = applyPagination(query, req.query);
        const { data, error, count } = await pagination.query;

        if (error) {
            throw error;
        }

        res.status(200).json({ 
            ok: true,
            data: formatPagination({ results: data, count, ...pagination })
         });
    } catch (error) {
        next(error);
    }
}

export const postComment = async (req, res, next) => {
    try {
        const { uid: user_id } = req.user;
        const { id: model_id } = req.params;
        const { content } = req.body;

        const { data, error } = await supabase
            .from('comments')
            .insert({ user_id, model_id, content })
            .select('*, users!user_id!inner(username)')
            .single();

        if (error) {
            if (error.code === '23503') {
                const findError = new Error(`Model with id ${model_id} not found.`);
                findError.status = 404;
                throw findError;
            }   
            throw error;
        }

        res.status(201).json({ ok: true, data });
    } catch (error) {
        next(error);
    }
}

export const deleteComment = async (req, res, next) => {
    try {
        const { id } = req.params;

        const { data, error } = await supabase
            .from('comments')
            .delete()
            .eq('id', id)
            .select()
            .maybeSingle();

        if (error) {
            throw error;
        }

        if (!data) {
            const findError = new Error(`Comment with id ${id} not found.`);
            findError.status = 404;
            throw findError;
        }

        res.status(200).json({ ok: true, data });
    } catch (error) {
        next(error);
    }
}