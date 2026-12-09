import { Switch, Typography } from "@mui/material";
import { useContext } from "react";
import { ModeContext } from "./Context";

const ModeSelector = () => {
	const [mode, setMode] = useContext(ModeContext);

	const handleChange = () => {
		setMode(mode === "minor" ? "major" : "minor");
	};

	return (
		<div style={{ display: "flex", alignItems: "center" }}>
			<Typography variant="body1">{mode}</Typography>
			<Switch
				onChange={handleChange}
				checked={mode === "major"}
				slotProps={{ input: { "aria-label": "Toggle major and minor mode" } }}
			/>
		</div>
	);
};

export default ModeSelector;
