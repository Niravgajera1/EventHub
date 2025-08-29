import { useState, useCallback, useEffect } from 'react';
import { alpha, styled } from '@mui/material/styles';
import { Box, Paper, Button, IconButton, Typography } from '@mui/material';
import { useDropzone } from 'react-dropzone';
import CancelIcon from '@mui/icons-material/Cancel';
import AddRoundedIcon from '@mui/icons-material/AddRounded';

// Styled component for the drop zone area
const DropZoneStyle = styled('div')(({ theme }) => ({
    width: 64,
    height: 64,
    fontSize: 24,
    display: 'flex',
    cursor: 'pointer',
    alignItems: 'center',
    justifyContent: 'center',
    margin: theme.spacing(0.5),
    borderRadius: theme.shape.borderRadius,
    '&:hover': { opacity: 0.72 }
}));

function UploadFile({ attachments, setFieldValue, setFieldError, name, detail_loading,setHandleFormReset,handleResetForm }) {
    const [files, setFiles] = useState(attachments || []);
    const [typeError, setTypeError] = useState(false)
  
    useEffect(()=>{
        if (handleResetForm) {
            setFiles([]);
            setFieldValue(name, []);
            setTypeError(false);
            setHandleFormReset(false); // Ensure this is a function
          }
    },[handleResetForm])

    const handleRemove = (fileToRemove) => {
        const updatedFiles = files.filter(({ preview }) => preview !== fileToRemove.preview);
        setFiles(updatedFiles);
        setFieldValue(name, updatedFiles);
    };

    useEffect(() => {
        
        if (attachments && typeof attachments === 'string') {
            const preSelectedFiles = Array.isArray(attachments) ? attachments : [attachments];

            const fileObjects = preSelectedFiles.map((url) => ({
                file: url, // Dummy file object to handle removing
                preview: url,
            }));
            setFiles(fileObjects);
        }
    
    }, [attachments]);



    const handleDrop = useCallback(
        // FOR TWO BINDING 

        (acceptedFiles) => {
            // Filter files based on allowed types
            const validFiles = acceptedFiles.filter(file => ACCEPTED_FILE_TYPES.includes(file.type));

            if (validFiles.length === 0) {
                setTypeError(true);
                return;
            } else {
                setTypeError(false);
            }

            const newFiles = validFiles.map((file) => ({
                file,
                preview: URL.createObjectURL(file),
            }));

            const updatedFiles = [...newFiles];
            setFiles(updatedFiles);
            setFieldValue(name, updatedFiles);
            setFieldError(name, '');
        },
        [files, name, setFieldValue]

    );
    const ACCEPTED_FILE_TYPES = ['image/jpeg', 'image/png', 'image/svg+xml'];
    const { getRootProps, getInputProps, isDragActive } = useDropzone({
        onDrop: handleDrop,
        multiple: false,
        accept: ACCEPTED_FILE_TYPES.join(',')
    });

    console.log("files :", files);

    return (
        <>
            <Box sx={{ display: 'flex', flexDirection: 'row', alignItems: 'flex-start' }}>
                {Array.isArray(files) && files.length > 0 && files.map((fileObj, index) => {
                    const {preview } = fileObj;

                    return (
                        <Box
                            key={index}
                            sx={{
                                p: 0,
                                m: 0.5,
                                width: 74,
                                height: 74,
                                borderRadius: 0.25,
                                overflow: 'hidden',
                                position: 'relative'
                            }}
                        >
                            <Paper
                                variant="outlined"
                                component="img"
                                src={preview}
                                sx={{ width: '100%', height: '100%', objectFit: 'cover', position: 'absolute', borderRadius: 1 }}
                            />
                            <Box sx={{ top: 6, right: 6, position: 'absolute' }}>
                                <IconButton
                                    size="small"
                                    onClick={() => handleRemove(fileObj)}
                                    sx={{
                                        p: '1px',
                                        color: 'common.white',
                                        bgcolor: (theme) => alpha(theme.palette.grey[900], 0.72),
                                        '&:hover': {
                                            bgcolor: (theme) => alpha(theme.palette.grey[900], 0.48)
                                        }
                                    }}
                                >
                                    <CancelIcon />
                                </IconButton>
                            </Box>
                        </Box>
                    );
                })}

                <DropZoneStyle
                    {...getRootProps()}
                // sx={{
                //     ...(isDragActive && { opacity: 0.72 })
                // }}
                >
                    {files.length === 0 && (<><input {...getInputProps()} />
                        <Button variant="outlined" size="large" sx={{ p: 2.25 }}>
                            <AddRoundedIcon />
                        </Button></>)}
                </DropZoneStyle>


            </Box>

            {!detail_loading && (
                <>
                    {files.length === 0 && !typeError && (
                        <Typography variant="body1" color="error">
                            A valid image file (jpg, jpeg, png, or svg) is required
                        </Typography>
                    )}
                    {typeError && (
                        <Typography variant="body1" color="error">
                            A valid image file (jpg, jpeg, png, or svg) is required
                        </Typography>
                    )}
                </>
            )}

        </>
    );

    //  
}

export default UploadFile;
