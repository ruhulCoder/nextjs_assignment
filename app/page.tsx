import Grid from "@mui/material/Grid";
import { getRecipes } from "@/lib/api";
import Container from "@mui/material/Container";
import RecipeCard from "@/components/RecipeCard";
import Typography from "@mui/material/Typography";

export default async function Home() {
    const { recipes } = await getRecipes();

    return (
        <Container maxWidth="lg" className="py-12 md:py-20">
            {/* Hero Section */}
            <div className="mb-16 text-center">
                <Typography variant="h2" component="h1" gutterBottom
                    className="text-4xl md:text-6xl font-black !my-4 bg-gradient-to-r from-orange-600 to-orange-400 bg-clip-text text-transparent leading-tight"
                >
                    Discover Your Next Favorite Meal
                </Typography>
                <p className="text-lg md:text-xl text-slate-600 font-semibold leading-relaxed text-center">
                    Explore over 100+ delicious recipes from around the world,
                    curated for every taste and occasion.
                </p>
            </div>

            {/* Recipe Grid */}
            <div className="flex items-center !my-8">
                <Typography variant="h5" component="h2" className="font-extrabold text-slate-800 whitespace-nowrap">
                    Trending Recipes
                </Typography>
                <div className="!ml-6 h-px flex-grow bg-slate-200" aria-hidden="true" />
            </div>

            <Grid container spacing={4}>
                {recipes.map((recipe) => (
                    <Grid key={recipe.id} size={{ xs: 12, sm: 6, lg: 4 }}>
                        <RecipeCard recipe={recipe} />
                    </Grid>
                ))}
            </Grid>
        </Container>
    );
}