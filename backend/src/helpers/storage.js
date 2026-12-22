import { supabase } from '../config/supabaseClient.js';

export const removeStorageFiles = async (urls, bucket) => {
    try {
        if (urls.length <= 0) {
            return { data: [], error: null };
        }

        const fileNames = urls.map((url) => url.split('/').pop());

        const { data, error } = await supabase.storage
            .from(bucket)
            .remove(fileNames);
        
        if (error) {
            return { data: null, error };
        }

        return { data, error: null };
    } catch (error) {
        return { data: null, error };
    }
}