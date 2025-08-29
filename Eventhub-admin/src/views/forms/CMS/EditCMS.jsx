import { useState, useEffect, useRef, useMemo } from "react";
import { useNavigate, Link, useParams } from 'react-router-dom';
import PropTypes from 'prop-types';

// material-ui imports
import {
  Grid,
  TextField,
  Button,
  Box,
  Typography,
  CircularProgress,
  Tab,
  Tabs,
  Skeleton,
} from "@mui/material";
import { useTheme } from "@mui/material/styles";
import SaveAsIcon from '@mui/icons-material/SaveAs';
import ErrorOutlineIcon from '@mui/icons-material/ErrorOutline';

// project-imports
import { getAllLanguages } from "store/slices/languageAction";
import { openSnackbar } from "store/slices/snackbar";
import { addCMS, getCmsDetails, removeCmsDetails } from "store/slices/blogAction"
import MainCard from "ui-component/cards/MainCard";
import { convertToBase64 } from "Helpers/cropImage";

// third-party
import ImageResize from "quill-image-resize-module-react";
import ReactQuill, { Quill } from "react-quill";
import "quill/dist/quill.snow.css";
import { connect, useDispatch } from "react-redux";
import { useFormik } from "formik";

Quill.register("modules/imageResize", ImageResize);

function LanguageTabPanel({ children, value, index, ...other }) {
  return (
    <div role="tabpanel" hidden={value !== index} id={`simple-tabpanel-${index}`} aria-labelledby={`simple-tab-${index}`} {...other}>
      {value === index && <Box sx={{ p: 0 }}>{children}</Box>}
    </div>
  );
}
LanguageTabPanel.propTypes = {
  children: PropTypes.node,
  index: PropTypes.any.isRequired,
  value: PropTypes.any.isRequired,
};

Quill.register("modules/imageResize", ImageResize);

const EditCMS = ({ addCMS, getCmsDetails, removeCmsDetails, getAllLanguages }) => {

  const navigate = useNavigate();
  const quillRef = useRef();
  const dispatch = useDispatch();
  const theme = useTheme();

  const { id } = useParams();

  const [activeLang, setActiveLang] = useState([]);

  const [tabValue, setTabValue] = useState(0);

  const [submitBtnLoader, setSubmitBtnLoader] = useState(false);

  const [dataContent, setDataContent] = useState([]);

  const [errors, setErrors] = useState({});

  const [uiLoading, setUiLoading] = useState(true);

  useEffect(() => {
    getAllLanguages().then((langRes) => {
      // console.log("Languages fetched : ", response);
      let filterActiveLang = langRes?.data?.result && langRes?.data?.result?.length > 0 ? langRes.data.result.filter(lang => lang.status === 1) : '';
      setActiveLang(filterActiveLang);

      langRes?.data?.result.map((lang) => {
        return setDataContent((prev) => [
          ...prev,
          {
            [lang.language_code]: {
              title: "",
              sub_title: "",
              content: "",
              banner_image: "",
            },
          },
        ]);
      });

      if (id) {
        getCmsDetails(id).then((detailRes) => {
          // console.log("getCmsDetails ~ res:", detailRes);

          if (detailRes?.data) {
            formik.setFieldValue("pageTitle", detailRes?.page_title);

            let modifiedArray = [];
            let originalDetailsResArray = [...detailRes?.data];
            // console.log("OriginalDetailsResArray:", originalDetailsResArray)

            // check if key is present in the originalDetailsResArray
            let checkKeyPresentInResArray = key => originalDetailsResArray.some((item) => Object.keys(item).toString() === key);

            for (let i = 0; i < langRes.data.result.length; i++) {
              var isKeyPresent = checkKeyPresentInResArray(langRes.data.result[i].language_code)
              // console.log(checkKeyPresentInResArray(langRes.data.result[i].language_code))
              if (!isKeyPresent) {
                // console.log(langRes.data.result[i].language_code, "🚀 ~ getCmsDetails ~ isKeyPresent:", isKeyPresent, !isKeyPresent)
                let obj = {};
                obj[langRes.data.result[i].language_code] = {
                  title: "",
                  sub_title: "",
                  banner_image: "",
                  content: "",
                };
                modifiedArray.push(obj);
              }
            }
            // console.log(originalDetailsResArray, 'originalDetailsResArray', modifiedArray)
            const newMergedArray = langRes.data.result.map((lang) => {

              const original = originalDetailsResArray.find((item) => Object.keys(item).toString() === lang.language_code);
              const modified = modifiedArray.find((item) => Object.keys(item).toString() === lang.language_code);

              return {
                [lang.language_code]: {
                  ...original ? original[lang.language_code] : {},
                  ...modified ? modified[lang.language_code] : {}
                }
              }
            });
            // console.log("NewArray:", newMergedArray)
            setDataContent(newMergedArray);
          }
          setUiLoading(false);
        });
      }

    }).catch((err) => {
      console.log("Error fetching languages", err);
      if (!id || id === null || id === undefined) {
        setUiLoading(false);
      };
    });

    return () => {
      removeCmsDetails();
      setDataContent([]);
      setErrors({});
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [getAllLanguages, getCmsDetails, id, removeCmsDetails])

  const onSubmit = (values) => {
    //  console.log("formik values", values);

    let validationFlag = true; // true = validation pass, false = validation fail
    let newErrors = {};  // newErrors object to store errors

    if (!values.pageTitle) {
      validationFlag = false;
      newErrors.pageTitle = "Page title is required";
    } else if (values.pageTitle.length < 3) {
      validationFlag = false;
      newErrors.pageTitle = "Minimum 3 characters allowed";
    } else if (values.pageTitle.length > 52) {
      validationFlag = false;
      newErrors.pageTitle = "Maximum 52 characters allowed";
    }else if (!/^(?=.*[A-Za-z])[\w\s!@#$%^&*(),.?":{}|<>-]+$/.test(values.pageTitle)) {
      validationFlag = false;
      newErrors.pageTitle = "Page title must contain at least one letter";
    }

    activeLang.forEach((language, index) => {
      const languageCode = language.language_code;
      const languageContent = dataContent.find((content) => content[languageCode]);

      if (languageContent) {
        const { title, sub_title, content, banner_image } = languageContent[languageCode];
        newErrors[languageCode] = {};

        if (!title) {
          validationFlag = false;
          newErrors[languageCode].title = "Title is required";
        } else if (title.length > 52 || title.length < 3) {
          validationFlag = false;
          newErrors[languageCode].title = "Title must be between 3 to 52 characters";
        }

        if (sub_title.length > 150 || (sub_title !== "" && sub_title.length < 3)) {
          validationFlag = false;
          newErrors[languageCode].sub_title = "Sub title must be between 3 to 150 characters";
        }
        const parser = new DOMParser();
        const doc = parser.parseFromString(content, 'text/html');
        const hasContent = doc.body.textContent.trim().length > 0;

        if (!hasContent) {
          validationFlag = false;
          newErrors[languageCode].content = "Content is required";
        }

        if (!banner_image || banner_image === "") {
          validationFlag = false;
          newErrors[languageCode].banner_image = "Banner image is required";
        }
      }
    });
    setErrors(newErrors);

    if (validationFlag) {
      setSubmitBtnLoader(true)

      // Ensure all banner_images have the proper data:image/png;base64 prefix
      dataContent.forEach(item => {
        const languageCode = Object.keys(item)[0];
        if (item[languageCode].banner_image && !item[languageCode].banner_image.startsWith('data:')) {
          item[languageCode].banner_image = `data:image/png;base64,${item[languageCode].banner_image}`;
        }
      });

      let apiObj = {
        page_title: values.pageTitle,
        cmsId: id,
        data: dataContent,
      };
      // console.log("apiObj:", apiObj)

      addCMS(apiObj).then((res) => {
        setSubmitBtnLoader(false)
        navigate("/cms", { replace: true });
        dispatch(
          openSnackbar({
            open: true,
            message: res.data.message,
            variant: "alert",
            alert: {
              color: "success",
            },
            transition: "Fade",
            anchorOrigin: { vertical: "top", horizontal: "right" },
          })
        );
      }).catch((err) => {
        setSubmitBtnLoader(false)
        dispatch(
          openSnackbar({
            open: true,
            message: err.response.data.message,
            variant: "alert",
            alert: {
              color: "error",
            },
            transition: "Fade",
            anchorOrigin: { vertical: "top", horizontal: "right" },
          })
        );
      });
    }
  };

  const formik = useFormik({
    enableReinitialize: true,
    initialValues: {
      pageTitle: '',
    },
    onSubmit,
  });

  const modules = useMemo(
    () => ({
      toolbar: {
        container: [
          ["bold", "italic", "underline", "strike", "blockquote"],
          [{ header: 1 }, { header: 2 }],
          [{ header: [1, 2, 3, 4, 5, 6, false] }],
          [{ font: [] }],
          ["link"],
          ["image"],
          [
            { list: "ordered" },
            { list: "bullet" },
            { indent: "-1" },
            { indent: "+1" },
          ],
          [{ direction: "rtl" }, { align: [] }],
          [{ color: [] }, { background: [] }],
          ["clean"],
        ],
      },
      imageResize: {
        modules: ["Resize", "DisplaySize"],
      },
    }),
    []
  );

  // Params : event, index, language_code, fieldname
  // Handle Title & Sub-title Change
  const handleChange = (event, language_code, fieldname) => {
    let tempArray = [...dataContent];

    if (fieldname === "content") {
      tempArray.filter((e) => e[language_code])[0][language_code][fieldname] = event;
    } else {
      tempArray.filter((e) => e[language_code])[0][language_code][fieldname] = event.target.value;
    }

    setDataContent(tempArray);
  };

  const imageHandler = async (event, language_code, fieldname) => {
    event.preventDefault();

    if (event.target.files.length) {
      const file = event.target.files[0];

      let imageSize = file.size / 1024 / 1024; // in MB
      if (imageSize > 10) {
        setErrors({
          ...errors,
          [language_code]: {
            ...errors[language_code],
            [fieldname]: "File size should not exceed 10 MB.",
          },
        });
        return;
      } else if (!file.name.match(/\.(jpg|jpeg|png|JPG|JPEG|PNG|GIF|GIF)$/)) {
        setErrors({
          ...errors,
          [language_code]: {
            ...errors[language_code],
            [fieldname]: "Only JPEG, JPG, PNG, and GIF file formats are allowed.",
          },
        });
        return;
      } else {
        setErrors({
          ...errors,
          [language_code]: {
            ...errors[language_code],
            [fieldname]: "",
          },
        });

        let tempArray = [...dataContent];
        // console.log("imageHandler ~ tempArray:", tempArray)
        if (fieldname === "banner_image") {
          tempArray.filter((e) => e[language_code])[0][language_code][fieldname] = await convertToBase64(file);
        }
        setDataContent(tempArray);
      };
    }
  };

  // console.log("dataContent: ", dataContent, "uiLoading : ", uiLoading);
  return (
    <MainCard
      title={
        <Typography sx={{ color: "#212121", fontSize: "14px" }} variant="h5">
          Edit CMS
        </Typography>
      }
      content={true}
      contentSX={{ paddingBottom: "14px !important", borderTop: "1px solid", borderColor: "#eeeeee" }}
    >
      <form
        noValidate={true}
        onSubmit={(e) => {
          e.preventDefault();
          formik.handleSubmit(e);
        }}
      >
        <Grid container spacing={2}>

          {/* Page Title */}
          {uiLoading === false ? (
            <Grid item xs={12} sm={12} md={12} lg={12}>
              <Typography variant="h5" gutterBottom>
                Page Title<span style={{ color: "red" }}>*</span>
              </Typography>
              <TextField
                type="text"
                id="pageTitle"
                name="pageTitle"
                size="small"
                value={formik.values.pageTitle || ""}
                onChange={formik.handleChange}
                placeholder="Page Title"
                error={formik.touched.pageTitle && Boolean(errors.pageTitle)}
                fullWidth
              />
              {errors?.pageTitle && (
                <Typography component="p" variant="caption" sx={{ color: "red" }} className="invalid-text">
                  {errors.pageTitle}
                </Typography>
              )}
            </Grid>
          ) : (
            <>
              <Grid item xs={12} sm={12}>
                <Skeleton variant="rectangular" width={"100%"} height={35} />
              </Grid>
            </>
          )}

          {/* Main Content */}
          <Grid item xs={12} sx={{ pt: "4px !important" }}>
            {activeLang?.length > 1 && (
              <>
                <Tabs
                  value={tabValue}
                  indicatorColor={uiLoading ? "none" : "secondary"}
                  textColor="secondary"
                  onChange={(e, newTabValue) => setTabValue(newTabValue)}
                  variant="scrollable"
                  aria-label="language tabs"
                  sx={{
                    "& a": {
                      minHeight: "auto",
                      px: 1,
                      pb: 2,
                      mr: 2.25,
                      mt: 1, // Reduced margin-top for tabs
                      color: theme.palette.grey[600],
                      display: "flex",
                      flexDirection: "row",
                      alignItems: "center",
                      justifyContent: "center",
                    },
                    mb: 2,
                  }}
                >
                  {activeLang?.length > 0 ? (
                    activeLang?.map((lang, i) => {

                      const hasError = errors[lang.language_code] && (
                        errors[lang.language_code].title ||
                        errors[lang.language_code].sub_title ||
                        errors[lang.language_code].banner_image ||
                        errors[lang.language_code].content
                      );

                      return (
                        <Tab
                          icon={hasError ? (<ErrorOutlineIcon sx={{ color: 'red', mb: 0 }} />) : null}
                          label={uiLoading === false ? (
                            <>
                              {lang.language_name}
                            </>
                          ) : (
                            <Skeleton variant="rectangular" width={275} height={35} />
                          )}
                          key={i}
                          component={Link}
                          to="#"
                          iconPosition="end"
                          sx={{
                            '&.MuiTab-labelIcon': {
                              color: hasError ? 'red' : 'inherit',
                            }
                          }}
                        />
                      )
                    })
                  ) : null}
                </Tabs>

                {activeLang.length > 0 ? (
                  activeLang.map((lang, i) => (
                    <LanguageTabPanel value={tabValue} key={i} index={i}>
                      <Grid item xs={12}>
                        <Grid container spacing={1}>

                          {/* Title */}
                          {uiLoading === false ? (
                            <Grid item xs={12} sm={6}>
                              <Typography variant="h5" sx={{ textTransform: "capitalize" }} gutterBottom>
                                {lang.language_name} Title<span style={{ color: "red" }}>*</span>
                              </Typography>
                              <TextField
                                type="text"
                                id={lang.language_code}
                                name={lang.language_code}
                                color="secondary"
                                size="small"
                                placeholder="Title"
                                value={dataContent[i]?.[lang.language_code]?.title}
                                onChange={e => handleChange(e, lang.language_code, "title")}
                                error={!!errors[lang.language_code]?.title}
                                helperText={errors[lang.language_code]?.title}
                                sx={{ "& .MuiFormHelperText-root": { marginLeft: "0px" } }}
                                fullWidth
                              />
                            </Grid>
                          ) : (
                            <>
                              <Grid item xs={12} sm={6}>
                                <Skeleton variant="rectangular" width={"90%"} height={45} />
                              </Grid>
                            </>
                          )}

                          {/* Sub Title */}
                          {uiLoading === false ? (
                            <Grid item xs={12} sm={6}>
                              <Typography variant="h5" sx={{ textTransform: "capitalize" }} gutterBottom>
                                {lang.language_name} Sub Title
                              </Typography>
                              <TextField
                                type="text"
                                id={lang.language_code}
                                name={lang.language_code}
                                color="secondary"
                                size="small"
                                placeholder="Sub Title"
                                value={dataContent[i]?.[lang.language_code]?.sub_title}
                                onChange={e => handleChange(e, lang.language_code, "sub_title")}
                                error={!!errors[lang.language_code]?.sub_title}
                                helperText={errors[lang.language_code]?.sub_title}
                                sx={{ "& .MuiFormHelperText-root": { marginLeft: "0px" } }}
                                fullWidth
                              />
                            </Grid>
                          ) : (
                            <>
                              <Grid item xs={12} sm={6}>
                                <Skeleton variant="rectangular" width={"90%"} height={45} />
                              </Grid>
                            </>
                          )}

                          {/* Banner Image */}
                          {uiLoading === false ? (
                            <Grid item xs={12} sm={6}>
                              <Typography variant="h5" sx={{ textTransform: "capitalize" }} gutterBottom>
                                {lang.language_name} Banner Image<span style={{ color: "red" }}>*</span>
                              </Typography>
                              <TextField
                                type="file"
                                id={lang.language_code}
                                name={lang.language_code}
                                color="secondary"
                                size="small"
                                inputProps={{ accept: "image/*" }}
                                // value={dataContent[i]?.[lang.language_code]?.banner_image}
                                onChange={e => imageHandler(e, lang.language_code, "banner_image")}
                                error={!!errors[lang.language_code]?.banner_image}
                                helperText={"(Note: Only JPEG, JPG, PNG, and GIF file formats are allowed, with a maximum file size of 10 MB.)"}
                                sx={{ "& .MuiFormHelperText-root": { marginLeft: "0px", "&.Mui-error": { color: "#9e9e9e !important" } } }}
                                fullWidth
                              />
                              {errors[lang.language_code]?.banner_image && (
                                <Typography component="p" variant="caption" sx={{ color: "red" }} className="invalid-text">
                                  {errors[lang.language_code].banner_image}
                                </Typography>
                              )}

                              {/* Preview Image */}
                              <Box sx={{ mt: 2 }}>
                                {dataContent[i]?.[lang.language_code]?.banner_image && (
                                  <img
                                    src={`data:image/png;base64,${dataContent[i]?.[lang.language_code]?.banner_image}`}
                                    alt="banner-img"
                                    style={{ width: "250px", height: "250px", borderRadius: "5px" }}
                                  />
                                )}
                              </Box>
                            </Grid>
                          ) : (
                            <>
                              <Grid item xs={12} sm={6} sx={{ mt: 1 }}>
                                <Skeleton variant="rectangular" width={"90%"} height={45} />
                              </Grid>
                            </>
                          )}

                          {/* Content */}
                          {uiLoading === false ? (
                            <Grid item xs={12} sm={12}>
                              <Typography variant="h5" sx={{ textTransform: "capitalize" }} gutterBottom>
                                {lang.language_name} Content<span style={{ color: "red" }}>*</span>
                              </Typography>
                              <ReactQuill
                                placeholder="Enter content"
                                modules={modules}
                                ref={quillRef}
                                style={{ insetInlineStart: "10", marginBottom: "5px", }}
                                name="content"
                                onChange={(event) => handleChange(event, lang.language_code, "content")}
                                value={dataContent[i]?.[lang.language_code]?.content}
                                className={errors[lang.language_code]?.content ? "ql-error" : ""}
                              />
                              {errors[lang.language_code]?.content && (
                                <Typography component="p" variant="caption" sx={{ color: "red" }} className="invalid-text">
                                  {errors[lang.language_code].content}
                                </Typography>
                              )}
                            </Grid>
                          ) : (
                            <>
                              <Grid item xs={12} sm={12} sx={{ mt: 1 }}>
                                <Skeleton variant="rectangular" width={"100%"} height={250} />
                              </Grid>
                            </>
                          )}

                        </Grid>
                      </Grid>
                    </LanguageTabPanel>
                  ))
                ) : null}
              </>
            )}
          </Grid>

          <Grid item lg={12} sx={{ display: "flex", justifyContent: "center" }}>
            <Box>

              <Button
               
                href="#/cms"
                size="smaill"
                type="submit"
                variant="outlined"
                disabled={submitBtnLoader}
                sx={{
                  minHeight: "35px",
                 
                  ml: 2,
                  borderColor: 'gray',
                  color: 'gray',
                  '&:hover': {
                    borderColor: 'darkgray',
                    color: 'gray',
                  },
                  fontSize: "13px"
                }}
              >
                Cancel
              </Button>

              <Button
                startIcon={!submitBtnLoader && <SaveAsIcon />}
                size="smaill"
                type="submit"
                variant="contained"
                color="secondary"
                sx={{
                  minWidth: "100px",
                  minHeight: "35px",
                  fontSize: "13px",
                  ml: 1.5
                }}
                disabled={submitBtnLoader}
              >
                {submitBtnLoader ? (<CircularProgress sx={{ color: "#fff" }} variant="indeterminate" size={26} />) : "Update"}
              </Button>

            </Box>
          </Grid>

        </Grid>
      </form>
    </MainCard>
  );
};



export default connect(null, { addCMS, getCmsDetails, removeCmsDetails, getAllLanguages })(EditCMS);
