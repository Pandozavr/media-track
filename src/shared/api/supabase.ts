import { createClient } from '@supabase/supabase-js';
import type { Database } from '../../database.types.ts';
import type { TCreatePayload, TUpdatePayload } from '../types/media-types.ts';

const supabase = createClient<Database>(
    import.meta.env.VITE_SUPABASE_URL,
    import.meta.env.VITE_SUPABASE_ANON_KEY,
);

const fetchData = async () => await supabase.from('watched_items').select('*');

const createData = async (payload: TCreatePayload) =>
    await supabase.from('watched_items').insert(payload);

const deleteData = async (id: number) => await supabase.from('watched_items').delete().eq('id', id);

const updateData = async (id: number, payload: TUpdatePayload) =>
    await supabase.from('watched_items').update(payload).eq('id', id);

const SupabaseApiService = {
    fetchData,
    createData,
    deleteData,
    updateData,
};

export default SupabaseApiService;
