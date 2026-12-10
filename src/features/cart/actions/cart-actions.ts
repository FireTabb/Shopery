"use server";

import { createClient } from "@/src/lib/supabase/server";
import { ActionResult } from "@/src/lib/errors/action-result";

export async function addToCartAction(productId: string): Promise<ActionResult> {
  const supabase = await createClient();
  const {error} = await supabase.from("cart_items")
}

export async function increaseCartItemAction() {
    
}
export async function decreaseCartItemAction() {
    
}
export async function removeFromCartAction() {
    
}