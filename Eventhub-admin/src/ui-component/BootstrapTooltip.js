// material-ui
import { Tooltip, tooltipClasses, styled, } from '@mui/material';

// ==============================|| BootstrapTooltip ||============================== //
const BootstrapTooltip = styled(({ className, ...props }) => (
    <Tooltip {...props} arrow classes={{ popper: className }} />
))(({ theme }) => ({
    [`& .${tooltipClasses.arrow}`]: {
        color: theme.palette.common.black,
    },
    [`& .${tooltipClasses.tooltip}`]: {
        backgroundColor: theme.palette.common.black,
    },
}));

export default BootstrapTooltip;