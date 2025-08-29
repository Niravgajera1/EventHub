import PropTypes from "prop-types";

// material-ui
import { useTheme, styled } from "@mui/material/styles";
import {
  Avatar,
  Box,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
  Typography,Skeleton
} from "@mui/material";

// project imports
import MainCard from "ui-component/cards/MainCard";

// assets

// styles
const CardWrapper = styled(MainCard)(({ theme }) => ({
  overflow: "hidden",
  position: "relative",
  "&:after": {
    content: '""',
    position: "absolute",
    width: 210,
    height: 210,
    background: ` #FF5A17 `,
    borderRadius: "50%",
    top: -30,
    right: -180,
  },
  "&:before": {
    content: '""',
    position: "absolute",
    width: 210,
    height: 210,
    background: ` #FF5A17 `,
    borderRadius: "50%",
    top: -160,
    right: -130,
  },
}));

// ==============================|| DASHBOARD - TOTAL INCOME LIGHT CARD ||============================== //

const TotalIncomeDarkCard = ({ isLoading, totalIncome, data, icon,color }) => {
  const theme = useTheme();

  return (
    <>
      {isLoading ? (
           <Skeleton variant="rectangular" width={'100%'} height={80} sx={{borderRadius:"10px"}}/>
      ) : ( 
        <CardWrapper
          border={false}
          content={false}
          sx={{
            border:"1px solid  #FF5A17",
            backgroundColor: '#FFF0EA',
            "&:hover": {
              background: theme.palette.warning.yellow,
            },
          }}
        >
          <Box sx={{ p: 2 }}>
            <List sx={{ py: 0 }}>
              <ListItem alignItems="center" disableGutters sx={{ py: 0 }}>
                <ListItemAvatar>
                  <Avatar
                    variant="rounded"
                    sx={{
                      ...theme.typography.commonAvatar,
                      ...theme.typography.largeAvatar,
                      background:
                       "#FF5A17",
                      color:
                       "#ffffff",
                    }}
                  >
                    {icon}
                    {/*  */}
                  </Avatar>
                </ListItemAvatar>
                <ListItemText
                  sx={{
                    py: 0,
                    mt: 0.45,
                    mb: 0.45,
                  }}
                  primary={<Typography variant="h4" sx={{color:"#FF5A17"}}>{data || 0}</Typography>}
                  secondary={
                    <Typography
                      variant="h6"
                      sx={{
                        mt: 0.4,
                        color:"#FF5A17"
                      }}
                    >
                      {totalIncome}
                    </Typography>
                  }
                />
              </ListItem>
            </List>
          </Box>
        </CardWrapper>
   )} 
    </>
  );
};

TotalIncomeDarkCard.propTypes = {
  isLoading: PropTypes.bool,
};

export default TotalIncomeDarkCard;
