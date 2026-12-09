import { Box } from "@mui/material";
import FilterKey from "./FilterKey";
import ModeSelector from "./ModeSelector";
import ScaleSelector from "./ScaleSelector";

const Selector = () => {
	return (
		<Box
			sx={{
				display: "flex",
				alignItems: "center",
				justifyContent: { xs: "center", lg: "flex-start" },
			}}
		>
			<ScaleSelector />
			<ModeSelector />
			<FilterKey />
		</Box>
	);
};

export default Selector;
