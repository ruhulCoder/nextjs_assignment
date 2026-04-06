"use client";

import Link from "next/link";
import Image from "next/image";
import { Recipe } from "@/lib/types";
import Card from "@mui/material/Card";
import Chip from "@mui/material/Chip";
import Button from "@mui/material/Button";
import Rating from "@mui/material/Rating";
import StarIcon from "@mui/icons-material/Star";
import Typography from "@mui/material/Typography";
import CardContent from "@mui/material/CardContent";
import CardActions from "@mui/material/CardActions";
import AccessTimeIcon from "@mui/icons-material/AccessTime";

interface RecipeCardProps {
    recipe: Recipe;
}

export default function RecipeCard({ recipe }: RecipeCardProps) {
    return (
        <Card className="h-full flex flex-col rounded-2xl overflow-hidden border-none shadow-lg hover:shadow-2xl transition-all duration-300 group bg-white">
            <div className="relative h-64 overflow-hidden">
                <Image
                    src={recipe.image}
                    alt={recipe.name}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="group-hover:scale-110 transition-transform duration-700 object-cover"
                />
                <div className="absolute top-4 right-4">
                    <Chip
                        label={recipe.difficulty}
                        size="small"
                        className={`font-bold scale-110 ${recipe.difficulty === "Easy" ? "!bg-green-100 !text-green-800" :
                            recipe.difficulty === "Medium" ? "!bg-orange-100 !text-orange-800" :
                                "!bg-red-100 !text-red-800"
                            }`}
                    />
                </div>
            </div>
            <CardContent className="flex flex-col flex-grow p-5">
                <div className="flex justify-between items-center mb-3">
                    <Typography variant="caption" className="uppercase font-bold tracking-widest text-slate-600">
                        {recipe.cuisine} • {recipe.mealType[0]}
                    </Typography>
                    <div className="flex items-center gap-1" aria-label={`Rating: ${recipe.rating} out of 5 stars`}>
                        <Rating value={recipe.rating} readOnly size="small" precision={0.5} emptyIcon={<StarIcon style={{ opacity: 0.55 }} fontSize="inherit" />} />
                        <span className="text-xs text-slate-600 font-semibold ml-1">({recipe.reviewCount})</span>
                    </div>
                </div>
                <Typography gutterBottom variant="h6" component="h3" className="font-bold text-slate-800 line-clamp-1 text-lg leading-tight mb-2">
                    {recipe.name}
                </Typography>
                <div className="flex items-center gap-2 mt-auto text-slate-600">
                    <AccessTimeIcon className="text-sm text-orange-600" />
                    <span className="text-sm font-semibold">{recipe.prepTimeMinutes + recipe.cookTimeMinutes} mins</span>
                </div>
            </CardContent>
            <CardActions className="p-5 pt-0">
                <Link href={`/recipe/${recipe.id}`} className="no-underline w-full">
                    <Button
                        size="medium"
                        variant="contained"
                        fullWidth
                        className="!py-2.5 !rounded-xl !bg-orange-700 hover:!bg-orange-800 !font-bold transition-colors shadow-lg shadow-orange-100"
                    >
                        View Full Recipe
                    </Button>
                </Link>
            </CardActions>
        </Card>
    );
}
