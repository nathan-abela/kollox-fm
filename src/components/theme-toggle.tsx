"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";

import { Button } from "@/components/ui/button";

export function ThemeToggle() {
	const { theme, setTheme } = useTheme();

	return (
		<Button
			variant="outline"
			size="icon"
			onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
			title="Toggle theme"
			aria-label="Toggle theme"
			className="size-10 shrink-0 cursor-pointer"
		>
			<Sun className="h-[1.2rem] w-[1.2rem] scale-120 rotate-0 transition-transform dark:scale-0 dark:-rotate-90" />
			<Moon className="absolute h-[1.2rem] w-[1.2rem] scale-0 rotate-90 transition-transform dark:scale-120 dark:rotate-0" />
			<span className="sr-only">Toggle theme</span>
		</Button>
	);
}
