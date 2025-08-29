import React, { useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";

// material-ui
import { useTheme } from "@mui/material/styles";
import {
  Button,
  Skeleton,
  Table,
  TableBody,
  TableContainer,
  Typography,
} from "@mui/material";

// project imports
import MainCard from "ui-component/cards/MainCard";
import { StyledTableRow, StyledTableCell } from "ui-component/StyledTableCell";
import {
  getProductView,
  removeProductDetail,
} from "store/slices/productAction";
import { openSnackbar } from "store/slices/snackbar";

// third-party
import { connect, useDispatch, useSelector } from "react-redux";
import { Box } from "@mui/system";
import KeyboardArrowLeftOutlinedIcon from '@mui/icons-material/KeyboardArrowLeftOutlined';
import ReactQuill from 'react-quill';
import { Quill } from 'react-quill';

const ProductDetails = (props) => {
  const { getProductView, removeProductDetail } = props;
  const theme = useTheme();
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const ProductView = useSelector((state) => state.productReducer);
  const { product_view, product_detail_loading } = ProductView;

  useEffect(() => {
    getProductView(id)
      .then((res) => { })
      .catch((err) => {
        navigate(`/products`);
        dispatch(
          openSnackbar({
            open: true,
            message: err?.response?.data?.message,
            variant: "alert",
            alert: {
              color: "error",
              severity: "error",
            },
            transition: "Fade",
            anchorOrigin: { vertical: "top", horizontal: "right" },
          })
        );
      });
  }, [dispatch, id, navigate, getProductView]);
  const deltaToHtml = (delta) => {
    let deltaObj;

    if (typeof delta === 'string') {
      try {
        // Try to parse as JSON first
        deltaObj = JSON.parse(delta);

        // Additional check in case JSON string is just a regular string
        if (typeof deltaObj === 'string') {

          return deltaObj;
        }
      } catch (e) {
        // If parsing fails, treat as plain string
        return delta;
      }
    } else {
      deltaObj = delta;
    }

    if (!deltaObj || typeof deltaObj === 'string') {
      return deltaObj || '';
    }

    // Handle the delta conversion (Quill or custom implementation)
    const quill = new Quill(document.createElement('div'));
    try {
      quill.setContents(deltaObj);
      return quill.root.innerHTML;
    } catch (error) {
      console.error('Error converting delta to HTML:', error);
      return '';
    }
  };
  return (
    <>
      <MainCard
        content={false}
        title={
          <Typography sx={{ color: "#212121", fontSize: "14px", fontWeight: 600 }}
            variant="h5">
            Product Details
          </Typography>
        }
        secondary={
          <Box
            sx={{ textAlign: "right" }}>

            <Button
              startIcon={<KeyboardArrowLeftOutlinedIcon />}
              variant="outlined"
              sx={{
                float: "right",
                borderRadius: "10px",
                ml: 1,
                fontSize: "13px",

                borderColor: 'gray',
                color: 'gray',
                '&:hover': {
                  borderColor: 'darkgray',
                },
              }}
              onClick={() => {
                navigate(`/products`);
                removeProductDetail();
              }}
            >
              Back
            </Button>

          </Box>

        }
      >
        <TableContainer sx={{ p: 0, pb: 0 }}>
          <Table sx={{ minWidth: 650 }} size="small">
            <TableBody>
              {/* Name */}
              <StyledTableRow>
                <StyledTableCell height="50px" width="25%">
                  <Typography
                    sx={{
                      fontWeight: 600,
                      fontSize: "12px",
                      color: theme.palette.secondary.main,
                    }}
                  >
                    Name
                  </Typography>
                </StyledTableCell>
                <StyledTableCell>
                  <Typography>
                    {product_detail_loading ? (
                      <Skeleton animation="wave" sx={{ ml: 1 }} />
                    ) : (
                      <span
                        style={{
                          color: "#212121",
                          fontWeight: "500",
                          fontSize: "12px",
                        }}
                      >
                        {product_view?.name ? product_view?.name : "N/A"}
                      </span>
                    )}
                  </Typography>
                </StyledTableCell>
              </StyledTableRow>

              {/* Description */}
              <StyledTableRow>
                <StyledTableCell height="50px" width="25%">
                  <Typography
                    sx={{
                      fontWeight: 600,
                      fontSize: "12px",
                      color: theme.palette.secondary.main,
                    }}
                  >
                    Description
                  </Typography>
                </StyledTableCell>
                <StyledTableCell>
                  <Typography>
                    {product_detail_loading ? (
                      <Skeleton animation="wave" sx={{ ml: 1 }} />
                    ) : (
                      <div
                        style={{
                          color: "#212121",
                          fontWeight: "500",
                          fontSize: "12px",
                        }}
                        dangerouslySetInnerHTML={{
                          __html: deltaToHtml(product_view.description),
                        }}
                      />
                    )}
                  </Typography>
                </StyledTableCell>
              </StyledTableRow>

              {/* Price */}
              <StyledTableRow>
                <StyledTableCell height="50px" width="25%">
                  <Typography
                    sx={{
                      fontWeight: 600,
                      fontSize: "12px",
                      color: theme.palette.secondary.main,
                    }}
                  >
                    Price
                  </Typography>
                </StyledTableCell>
                <StyledTableCell>
                  <Typography>
                    {product_detail_loading ? (
                      <Skeleton animation="wave" sx={{ ml: 1 }} />
                    ) : (
                      <span
                        style={{
                          color: "#212121",
                          fontWeight: "500",
                          fontSize: "12px",
                        }}
                      >
                        {product_view?.price ? product_view?.price : "N/A"}
                      </span>
                    )}
                  </Typography>
                </StyledTableCell>
              </StyledTableRow>


              {/* Category Name */}
              <StyledTableRow>
                <StyledTableCell height="50px" width="25%">
                  <Typography
                    sx={{
                      fontWeight: 600,
                      fontSize: "12px",
                      color: theme.palette.secondary.main,
                    }}
                  >
                    Category Name
                  </Typography>
                </StyledTableCell>
                <StyledTableCell>
                  <Typography>
                    {product_detail_loading ? (
                      <Skeleton animation="wave" sx={{ ml: 1 }} />
                    ) : (
                      <span
                        style={{
                          color: "#212121",
                          fontWeight: "500",
                          fontSize: "12px",
                        }}
                      >
                        {product_view?.category ? product_view?.category : "N/A"}
                      </span>
                    )}
                  </Typography>
                </StyledTableCell>
              </StyledTableRow>
              <StyledTableRow>
                <StyledTableCell height="50px" width="25%">
                  <Typography
                    sx={{
                      fontWeight: 600,
                      fontSize: "12px",
                      color: theme.palette.secondary.main,
                    }}
                  >
                    Sub Category Name
                  </Typography>
                </StyledTableCell>
                <StyledTableCell>
                  <Typography>
                    {product_detail_loading ? (
                      <Skeleton animation="wave" sx={{ ml: 1 }} />
                    ) : (
                      <span
                        style={{
                          color: "#212121",
                          fontWeight: "500",
                          fontSize: "12px",
                        }}
                      >
                        {product_view?.sub_category ? product_view?.sub_category : "N/A"}
                      </span>
                    )}
                  </Typography>
                </StyledTableCell>
              </StyledTableRow>
              <StyledTableRow>
                <StyledTableCell height="50px" width="25%">
                  <Typography
                    sx={{
                      fontWeight: 600,
                      fontSize: "12px",
                      color: theme.palette.secondary.main,
                    }}
                  >
                    Published By
                  </Typography>
                </StyledTableCell>
                <StyledTableCell>
                  <Typography>
                    {product_detail_loading ? (
                      <Skeleton animation="wave" sx={{ ml: 1 }} />
                    ) : (
                      <span
                        style={{
                          color: "#212121",
                          fontWeight: "500",
                          fontSize: "12px",
                        }}
                      >
                        {product_view?.published_by ? product_view?.published_by : "N/A"}
                      </span>
                    )}
                  </Typography>
                </StyledTableCell>
              </StyledTableRow>

              <StyledTableRow>
                <StyledTableCell height="50px" width="25%">
                  <Typography
                    sx={{
                      fontWeight: 600,
                      fontSize: "12px",
                      color: theme.palette.secondary.main,
                    }}
                  >
                    Images
                  </Typography>
                </StyledTableCell>
                <StyledTableCell>
                  <Typography>
                    {product_detail_loading ? (
                      <Skeleton animation="wave" sx={{ ml: 1 }} />
                    ) : product_view?.images &&
                      product_view.images.length > 0 ? (
                      product_view.images.map((photo, index) => (
                        <img
                          key={index} // Assuming each photo has a unique identifier
                          src={photo}
                          alt={`Product Photo ${index + 1}`} // Alt text should describe the image content
                          style={{
                            maxWidth: "150px",
                            maxHeight: "150px",
                            marginRight: "10px",
                            borderRadius: "7px"
                          }}
                        />
                      ))
                    ) : (
                      "N/A"
                    )}
                  </Typography>
                </StyledTableCell>
              </StyledTableRow>
            </TableBody>
          </Table>
        </TableContainer>
      </MainCard>
    </>
  );
};

const mapStateToProps = (state) => ({
  auth: state.auth,
});
export default connect(mapStateToProps, {
  getProductView,
  removeProductDetail,
})(ProductDetails);
