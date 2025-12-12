import { supabase } from "./supabaseClient";

// Obtener todas las suscripciones del usuario
export async function getSubscriptions(userId: string) {
    const { data, error } = await supabase
        .from("subscriptions")
        .select("*")
        .eq("user_id", userId);

    if (error) throw error;
    return data;
}

// Crear nueva suscripción
export async function addSubscription(userId: string, subscription: any) {
    const { data, error } = await supabase
        .from("subscriptions")
        .insert([{ ...subscription, user_id: userId }]);

    if (error) throw error;
    return data;
}

// Actualizar suscripción
export async function updateSubscription(id: string, subscription: any) {
    const { data, error } = await supabase
        .from("subscriptions")
        .update(subscription)
        .eq("id", id);

    if (error) throw error;
    return data;
}

// Eliminar suscripción
export async function deleteSubscription(id: string) {
    const { data, error } = await supabase
        .from("subscriptions")
        .delete()
        .eq("id", id);

    if (error) throw error;
    return data;
}

