import { RecipesResponse, Recipe } from "./types";

const BASE_URL = "https://dummyjson.com";

export async function getRecipes(): Promise<RecipesResponse> {
    const res = await fetch(`${BASE_URL}/recipes`, {
        next: { revalidate: 3600 } // Cache for 1 hour
    });
    
    if (!res.ok) {
        throw new Error("Failed to fetch recipes");
    }
    
    return res.json();
}

export async function getRecipeById(id: string): Promise<Recipe> {
    const res = await fetch(`${BASE_URL}/recipes/${id}`, {
        next: { revalidate: 3600 }
    });
    
    if (!res.ok) {
        throw new Error(`Failed to fetch recipe with id: ${id}`);
    }
    
    return res.json();
}
