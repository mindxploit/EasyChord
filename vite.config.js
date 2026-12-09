import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// GitHub Pages serves the app from https://mindxploit.github.io/EasyChord/,
// so production assets need that prefix. The dev server stays at the root.
export default defineConfig(({ mode }) => ({
	base: mode === "production" ? "/EasyChord/" : "/",
	plugins: [react()],
	build: {
		outDir: "dist",
	},
}));
