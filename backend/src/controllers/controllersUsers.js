import bcrypt from 'bcryptjs';
import { supabase } from '../config/supabaseClient.js';
import { clearTokenCookie, makeJWT, sendTokenCookie } from '../helpers/tokens.js';
import { removeStorageFiles } from '../helpers/storage.js';
import { applyPagination, formatPagination } from '../helpers/pagination.js';

const TOKEN_EXPIRATION_MS = 7 * 24 * 60 * 60 * 1000;

export const createUser = async (req, res, next) => {
    try {
        const {username, password} = req.body;
        const password_hash = await bcrypt.hash(password, 10);

        const {data, error} = await supabase
            .from('users')
            .insert({ username, password_hash })
            .select('id, username, role, created_at')
            .single();
        
        if (error) {
            if (error.code === '23505') {
                const dbError = new Error(`User name ${username} already exists.`);
                dbError.status = 409;
                throw dbError;
            }
            throw error;
        }

        const token = await makeJWT({
            uid: data.id,
            role: data.role
        }, TOKEN_EXPIRATION_MS);
        sendTokenCookie(res, token, TOKEN_EXPIRATION_MS);
        
        res.status(201).json({ ok: true, data });
    } catch (error) {
        next(error);
    }
}

export const deleteUser = async (req, res, next) => {
    try {
        const { id } = req.params;
        const { uid, role } = req.user;

        const isDeletingSelf = Number(id) === uid;
        if (!isDeletingSelf && role !== 'admin') {
            const authError = new Error(`You do not have authority to delete user ${id}.`);
            authError.status = 403;
            throw authError;
        }
        
        const { data: modelData, error: modelError } = await supabase
            .from('models')
            .select('glb_url')
            .eq('user_id', id);
        
        if (modelError) {
            throw modelError;
        }

        const { error: storageError } = await removeStorageFiles(modelData.map((model) => model.glb_url), 'models');
        if (storageError) {
            throw storageError;
        }

        const { data, error } = await supabase
            .from('users')
            .delete()
            .eq('id', id)
            .select('id, username, role, created_at')
            .maybeSingle();
        
        if (error) {
            throw error;
        }

        if (!data) {
            const findError = new Error(`User with id ${id} not found.`);
            findError.status = 404;
            throw findError;
        }

        if (isDeletingSelf) {
            clearTokenCookie(res);
        }
        
        res.status(200).json({ ok: true, data });
    } catch (error) {
        next(error);
    }
}

export const loginUser = async (req, res, next) => {
    try {
        const { username, password } = req.body;

        const { data: userData, error } = await supabase
            .from('users')
            .select('id, username, password_hash, role, created_at')
            .eq('username', username)
            .maybeSingle();
        
        if (error) {
            throw error;
        }

        if (!userData || !userData.password_hash) {
            const authError = new Error('Invalid credentials.');
            authError.status = 401;
            throw authError;
        }

        const isPasswordOk = await bcrypt.compare(password, userData.password_hash);
        if (!isPasswordOk) {
            const authError = new Error('Invalid credentials.');
            authError.status = 401;
            throw authError;
        }

        const token = await makeJWT({
            uid: userData.id,
            role: userData.role
        }, TOKEN_EXPIRATION_MS);
        sendTokenCookie(res, token, TOKEN_EXPIRATION_MS);

        const { password_hash, ...data } = userData;

        res.status(200).json({ ok: true, data });
    } catch (error) {
        next(error);
    }
}

export const logoutUser = async (req, res, next) => {
    try {
        clearTokenCookie(res);

        res.status(200).json({ ok: true });
    } catch (error) {
        next(error);
    }
}

export const getCurrentUser = async (req, res, next) => {
    try {
        const { data, error } = await supabase
            .from('users')
            .select('id, username, role, created_at')
            .eq('id', req.user.uid)
            .maybeSingle();
        
        if (error) {
            throw error;
        }

        if (!data) {
            const userError = new Error('User not found');
            userError.status = 404;
            throw userError;
        }

        res.status(200).json({ ok: true, data });
    } catch (error) {
        next(error);
    }
}

export const getUsers = async (req, res, next) => {
    try {
        const { search } = req.query;

        let query = supabase
            .from('users')
            .select('id, username, role, created_at', { count: 'exact' })
            .order('created_at', { ascending: false });
        
        if (search && search.trim()) {
            query = query.ilike('username', `%${search.trim().replace(/^@/, '')}%`);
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