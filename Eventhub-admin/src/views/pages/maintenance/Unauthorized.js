import { useNavigate } from 'react-router-dom';

// material-ui
import { useTheme, styled, keyframes } from '@mui/material/styles';
import { Button, Card, CardContent, CardMedia, Grid, Typography } from '@mui/material';

// project imports
import imageBackground from 'assets/images/maintenance/img-error-bg.svg';
import imageDarkBackground from 'assets/images/maintenance/img-error-bg-dark.svg';
import imageBlue from 'assets/images/maintenance/img-error-blue.svg';
import imageText from 'assets/images/maintenance/403-transparent.png';
import imagePurple from 'assets/images/maintenance/img-error-purple.svg';
import { gridSpacing } from 'store/constant';

// styles
const CardMediaWrapper = styled('div')({
    maxWidth: 720,
    margin: '0 auto',
    position: 'relative'
});

const ErrorWrapper = styled('div')({
    maxWidth: 400,
    margin: '0 auto',
    textAlign: 'center'
});

const ErrorCard = styled(Card)({
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center'
});

const bounceSkew = keyframes`
  0%, 100% { transform: skewX(25deg) translateY(0); }
  50% { transform: skewX(25deg) translateY(-20px); }
`;

const CardMediaBlock = styled('img')({
    rotate: '329deg',
    position: 'absolute',
    top: "8%",
    left: "22%",
    width: '50%',
    animation: `${bounceSkew} 3s ease-in-out infinite`
});

const CardMediaBlue = styled('img')({
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    animation: '15s wings ease-in-out infinite'
});

const CardMediaPurple = styled('img')({
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    animation: '12s wings ease-in-out infinite'
});

const Unauthorized = () => {
    const navigate = useNavigate();
    const theme = useTheme();

    const handleGoBack = () => {
        navigate(-1); // Navigate back to the previous page
    };

    return (
        <ErrorCard>
            <CardContent>
                <Grid container justifyContent="center" spacing={gridSpacing}>
                    <Grid item xs={12}>
                        <CardMediaWrapper>
                            <CardMedia
                                component="img"
                                image={theme.palette.mode === 'dark' ? imageDarkBackground : imageBackground}
                                title="Slider5 image"
                            />
                            <CardMediaBlock src={imageText} title="Slider 1 image" />
                            <CardMediaBlue src={imageBlue} title="Slider 2 image" />
                            <CardMediaPurple src={imagePurple} title="Slider 3 image" />
                        </CardMediaWrapper>
                    </Grid>
                    <Grid item xs={12}>
                        <ErrorWrapper>
                            <Typography component="h1" variant="h1">
                                Unauthorized Access
                            </Typography>
                            <Typography variant="body2" sx={{ mt: 2, p: "0 1rem", textAlign: "center" }}>
                                Sorry, you do not have the necessary permissions to access the requested page.
                            </Typography>
                            <Button
                                variant="contained"
                                color="secondary"
                                sx={{ mt: 3, mb: 2 }}
                                onClick={handleGoBack}
                            >
                                Back To Previous
                            </Button>
                        </ErrorWrapper>
                    </Grid>
                </Grid>
            </CardContent>
        </ErrorCard>
    )
}

export default Unauthorized