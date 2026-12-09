import { keyframes, styled } from "@mui/material/styles";

const fadeIn = keyframes`
	from { opacity: 0; }
	to { opacity: 1; }
`;

const fadeUp = keyframes`
	from {
		opacity: 0;
		transform: translate3d(0, 24px, 0);
	}
	to {
		opacity: 1;
		transform: none;
	}
`;

// Small stand-in for react-reveal (unmaintained and incompatible with React 19).
const FadeRoot = styled("div", {
	shouldForwardProp: (prop) => !["delay", "duration", "up"].includes(prop),
})(({ delay = 0, duration = 1000, up = false }) => ({
	animation: `${up ? fadeUp : fadeIn} ${duration}ms ease-out ${delay}ms both`,
	"@media (prefers-reduced-motion: reduce)": {
		animation: "none",
	},
}));

const Fade = ({ children, ...props }) => <FadeRoot {...props}>{children}</FadeRoot>;

export default Fade;
