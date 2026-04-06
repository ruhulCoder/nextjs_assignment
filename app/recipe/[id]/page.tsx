import Link from "next/link";
import Image from "next/image";
import { Metadata } from "next";
import Grid from "@mui/material/Grid";
import Chip from "@mui/material/Chip";
import { getRecipeById } from "@/lib/api";
import Button from "@mui/material/Button";
import Divider from "@mui/material/Divider";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import RestaurantIcon from "@mui/icons-material/Restaurant";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import SoupKitchenIcon from "@mui/icons-material/SoupKitchen";
import LocalFireDepartmentIcon from "@mui/icons-material/LocalFireDepartment";

type Props = {
    params: Promise<{ id: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { id } = await params;
    const recipe = await getRecipeById(id);

    return {
        title: `${recipe.name} Recipe - RecipeHub`,
        description: `Learn how to make ${recipe.name}. Difficulty: ${recipe.difficulty}. Cuisine: ${recipe.cuisine}.`,
        openGraph: {
            title: recipe.name,
            images: [recipe.image],
        },
    };
}

export default async function RecipeDetailPage({ params }: Props) {
    const { id } = await params;
    const recipe = await getRecipeById(id);

    return (
        <Container maxWidth="lg" className="py-12 md:py-16">
            <Link href="/" className="inline-flex no-underline !my-8">
                <Button
                    startIcon={<ArrowBackIcon />}
                    className="!font-bold !text-orange-700 hover:!bg-orange-50 !rounded-full !px-6"
                >
                    Back to all recipes
                </Button>
            </Link>

            <Grid container spacing={6}>
                {/* Left Side: Image and Meta */}
                <Grid size={{ xs: 12, md: 6 }}>
                    <div className="relative w-full h-[450px] rounded-3xl overflow-hidden mb-8 shadow-2xl shadow-slate-200 border border-slate-100">
                        <Image
                            src={recipe.image}
                            alt={recipe.name}
                            fill
                            sizes="(max-width: 768px) 100vw, 50vw"
                            className="object-cover"
                            priority
                            loading="eager"
                        />
                    </div>

                    <div className="!p-8 !my-8 bg-white rounded-3xl shadow-sm border border-slate-100">
                        <Typography variant="h6" component="h2" className="font-black !mb-6 text-slate-800 tracking-tight">Quick Stats</Typography>
                        <div className="grid grid-cols-2 gap-6">
                            <div className="flex items-center gap-3">
                                <div className="p-2 bg-orange-100/50 rounded-xl">
                                    <AccessTimeIcon className="text-orange-700" />
                                </div>
                                <div>
                                    <span className="text-xs text-slate-600 block font-bold uppercase tracking-widest">Prep Time</span>
                                    <span className="text-base font-black text-slate-700">{recipe.prepTimeMinutes} mins</span>
                                </div>
                            </div>
                            <div className="flex items-center gap-3">
                                <div className="p-2 bg-orange-100/50 rounded-xl">
                                    <SoupKitchenIcon className="text-orange-700" />
                                </div>
                                <div>
                                    <span className="text-xs text-slate-600 block font-bold uppercase tracking-widest">Servings</span>
                                    <span className="text-base font-black text-slate-700">{recipe.servings} people</span>
                                </div>
                            </div>
                            <div className="flex items-center gap-3">
                                <div className="p-2 bg-orange-100/50 rounded-xl">
                                    <RestaurantIcon className="text-orange-700" />
                                </div>
                                <div>
                                    <span className="text-xs text-slate-600 block font-bold uppercase tracking-widest">Cuisine</span>
                                    <span className="text-base font-black text-slate-700">{recipe.cuisine}</span>
                                </div>
                            </div>
                            <div className="flex items-center gap-3">
                                <div className="p-2 bg-orange-100/50 rounded-xl">
                                    <LocalFireDepartmentIcon className="text-orange-700" />
                                </div>
                                <div>
                                    <span className="text-xs text-slate-600 block font-bold uppercase tracking-widest">Calories</span>
                                    <span className="text-base font-black text-slate-700">{recipe.caloriesPerServing} kcal</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </Grid>

                {/* Right Side: Details */}
                <Grid size={{ xs: 12, md: 6 }}>
                    <div className="mb-8">
                        <Chip label={recipe.difficulty} className={`font-black mb-4 ${recipe.difficulty === "Easy" ? "!bg-green-100 !text-green-800" :
                            recipe.difficulty === "Medium" ? "!bg-orange-100 !text-orange-800" :
                                "!bg-red-100 !text-red-800"
                            }`} />
                        <Typography variant="h3" component="h1" className="text-4xl md:text-5xl font-black mb-4 text-slate-800 leading-tight">
                            {recipe.name}
                        </Typography>
                        <div className="flex flex-wrap gap-2 mb-8">
                            {recipe.tags.map(tag => (
                                <span key={tag} className="px-3 py-1 bg-slate-100 text-slate-600 text-xs font-bold rounded-full uppercase tracking-wider">
                                    #{tag}
                                </span>
                            ))}
                        </div>
                    </div>

                    <Divider className="!my-10" />

                    <div className="!mb-12">
                        <Typography variant="h5" component="h2" className="font-black !mb-6 text-slate-800 flex items-center">
                            Ingredients
                            <div className="!ml-4 h-px flex-grow bg-slate-200" aria-hidden="true" />
                        </Typography>
                        <ul className="!space-y-4">
                            {recipe.ingredients.map((ingredient, index) => (
                                <li key={index} className="flex items-center gap-3 bg-white !p-3 rounded-2xl border border-slate-50 shadow-sm">
                                    <CheckCircleIcon className="text-green-500" />
                                    <span className="text-slate-700 font-medium">{ingredient}</span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <Typography variant="h5" component="h2" className="font-black !mb-6 text-slate-800 flex items-center">
                            Instructions
                            <div className="!ml-4 h-px flex-grow bg-slate-200" aria-hidden="true" />
                        </Typography>
                        <div className="!space-y-6">
                            {recipe.instructions.map((step, index) => (
                                <div key={index} className="flex gap-4 !p-6 bg-white rounded-3xl border-l-4 border-orange-700 shadow-sm hover:shadow-md transition-shadow">
                                    <span className="text-2xl font-black text-orange-700 tabular-nums">
                                        {(index + 1).toString().padStart(2, '0')}
                                    </span>
                                    <p className="text-slate-600 leading-relaxed font-semibold">
                                        {step}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                </Grid>
            </Grid>
        </Container>
    );
}
