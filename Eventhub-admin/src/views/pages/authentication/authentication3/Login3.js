import { Navigate } from "react-router-dom";

// material-ui
import { Grid } from "@mui/material";

// project imports
import AuthWrapper1 from "../AuthWrapper1";
import AuthCardWrapper from "../AuthCardWrapper";
import LoginAuth from "../auth-forms/LoginAuth";
import Logo from "ui-component/Logo";
import { DASHBOARD_PATH } from 'config';
import useAuth from 'hooks/useAuth';

// ================================|| AUTH3 - LOGIN ||================================ //

const Login = () => {
  const { isAuthenticated, loading } = useAuth();

  if (isAuthenticated === true && loading === false) {
    return <Navigate replace to={DASHBOARD_PATH} />;
  }

  return (
    <AuthWrapper1>
      <Grid
        container
        direction="column"
        justifyContent="flex-end"
        sx={{ minHeight: "100vh" }}
      >
        <Grid item xs={12}>
          <Grid
            container
            justifyContent="center"
            alignItems="center"
            sx={{ minHeight: "calc(100vh - 68px)" }}
          >
            <Grid item sx={{ m: { xs: 1, sm: 3 }, mb: 0 }}>
              <AuthCardWrapper>
                <Grid
                  container
                  spacing={2}
                  alignItems="center"
                  justifyContent="center"
                >
                  <Grid item sx={{ mb: 1 }}>
                    <Logo width={"170px"} />
                  </Grid>
                  <Grid item xs={12}>
                    <LoginAuth />
                  </Grid>
                </Grid>
              </AuthCardWrapper>
            </Grid>
          </Grid>
        </Grid>
      </Grid>
    </AuthWrapper1>
  );
};

export default Login;
