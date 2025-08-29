import React from "react";
import { TextField, InputAdornment, Button, CircularProgress, IconButton, Grid } from "@mui/material";
import ClearIcon from "@mui/icons-material/Clear";

const SearchBar = ({
    search,
    isLoading,
    handleSearch,
    handleSearchGo,
    handleReset,
    searchLabel = "Search",
    onKeyPress,
}) => {
    return (<>
        <Grid
            container
            alignItems="flex-end" 
            sx={{
                marginBottom: "10px",
                gap: { xs: "10px", md: "0px", lg: " 10px" },
                justifyContent: "flex-end", 
            }}
        >
            <Grid item lg={4.5} md={4.5} sm={6} xs={4} sx={{ pr: { md: 1 } }}>
                <TextField
                    id="demo-simple-text-field"
                    type="text"
                    name="search"
                    label={searchLabel}
                    value={search}
                    onKeyPress={onKeyPress} 
                    onChange={handleSearch} 
                    fullWidth   
                    InputProps={{
                        endAdornment: (
                            <InputAdornment position="end">
                                <>
                                    {search && (
                                        <IconButton
                                            onClick={handleReset}
                                            size="small"
                                        >
                                            <ClearIcon />
                                        </IconButton>
                                    )}
                                    <Button
                                        size="small"
                                        variant="contained"
                                        color="primary"
                                        sx={{
                                            cursor: search.length === 0 ? "not-allowed" : "pointer",
                                            height: "38px",
                                            width: "80px",
                                            borderRadius: "7px",
                                            opacity: 1,
                                            fontSize: "14px",
                                            color: "#ffffff",
                                            zIndex: 2,
                                        }}
                                        onClick={handleSearchGo}
                                        disabled={isLoading}
                                    >
                                        {isLoading ? (
                                            <CircularProgress
                                                sx={{ color: "white" }}
                                                variant="indeterminate"
                                                size={26}
                                            />
                                        ) : (
                                            "Search"
                                        )}
                                    </Button>
                                </>
                            </InputAdornment>
                        ),
                    }}
                    sx={{
                        width: "100%",
                        "& .MuiOutlinedInput-root": { pr: 0 },
                        "& .MuiInputLabel-root": {
                            fontSize: "0.875rem", // Consistent font size
                            top: "0px", // Label positioning
                            "&.Mui-focused": {
                                fontSize: "0.875rem", // Consistent size when focused
                                top: "0px", // Adjusted positioning when focused
                            },
                        },
                    }}
                    size="small"
                    color="primary"
                />
            </Grid>
            {/* <Grid item xs={2} sm={1} md={1.5} lg={1} sx={{ pr: { md: 1 } }}>
                <Button
                    size="small"
                    variant="contained"
                    color="primary"
                    sx={{
                        cursor: search.length === 0 ? "not-allowed" : "pointer",
                        height: "38px",
                        width: "80px",
                        borderRadius: "7px",
                        opacity: 1,
                        fontSize: "14px",
                        color: "#ffffff",
                        zIndex: 2,
                    }}
                    onClick={handleSearchGo}
                    disabled={isLoading}
                >
                    {isLoading ? (
                        <CircularProgress
                            sx={{ color: "white" }}
                            variant="indeterminate"
                            size={26}
                        />
                    ) : (
                        "Search"
                    )}
                </Button>
            </Grid> */}
            <Grid item xs={2} sm={1} md={1.5} lg={1} sx={{ pr: { md: 1 } }}>
                <Button
                    size="small"
                    variant="outlined"
                    color="error"
                    sx={{
                        width: "100%",
                        borderRadius: "10px",
                        padding: "6px 20px",
                        fontSize: "14px",
                    }}
                    onClick={handleReset}
                >
                    Reset
                </Button>
            </Grid>
        </Grid >
    </>
    );
};

export default SearchBar;
