"use client";

import Link from "next/link";
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import RestaurantIcon from "@mui/icons-material/Restaurant";

export default function Navbar() {
    return (
        <div className="flex-grow">
            <AppBar position="static" elevation={0} className="!bg-white !text-slate-900 border-b border-slate-200 px-4 lg:px-24">
                <Toolbar disableGutters className="!mx-16">
                    <div className="flex items-center">
                        <RestaurantIcon className="hidden md:flex mr-2 !text-orange-600" />
                        <Typography
                            noWrap
                            variant="h6"
                            component="div"
                            className="flex-grow font-extrabold tracking-widest text-slate-800"
                        >
                            <Link href="/" className="text-inherit no-underline">
                                RECIPE<span className="text-orange-700 font-black">HUB</span>
                            </Link>
                        </Typography>
                    </div>
                </Toolbar>
            </AppBar>
        </div>
    );
}
