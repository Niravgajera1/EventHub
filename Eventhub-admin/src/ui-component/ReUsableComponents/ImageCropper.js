import React, { useState, useCallback } from 'react';
import Cropper from 'react-easy-crop';
import { Button, Box, Dialog, DialogContent, DialogActions } from '@mui/material';
import { getCroppedImg } from './getCroppedImage'; // Utility function for cropping image

const ImageCropper = ({ imageSrc, onCropComplete, cropDialog, onClose }) => {
    const [crop, setCrop] = useState({ x: 0, y: 0 });
    const [zoom, setZoom] = useState(1);
    const [croppedAreaPixels, setCroppedAreaPixels] = useState(null);

    const handleCropComplete = useCallback((_, croppedAreaPixels) => {
        setCroppedAreaPixels(croppedAreaPixels);
    }, []);

    const handleCropSave = async () => {
        const croppedImage = await getCroppedImg(imageSrc, croppedAreaPixels);
        onCropComplete(croppedImage);
        onClose()
    };

    return (
        <Dialog
            open={cropDialog}
            onClose={onClose}
            maxWidth={false} 
            sx={{
                '& .MuiDialog-paper': {
                    width: '50vw', 
                    height: '50vh', 
                    padding: 0, 
                },
            }}
        >
            <DialogContent
                sx={{
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    padding: 0, 
                    overflow: 'hidden', 
                }}>
                <Box>
                    <Cropper
                        image={imageSrc}
                        crop={crop}
                        zoom={zoom}
                        aspect={1}
                        onCropChange={setCrop}
                        onZoomChange={setZoom}
                        onCropComplete={handleCropComplete}
                        style={{
                            containerStyle: {
                                width: '100%',
                                height: '85%',
                                backgroundColor: '#fff',
                            },
                            mediaStyle: {
                                maxWidth: '100%',
                                maxHeight: '100%',
                                objectFit: 'contain',
                            },
                        }}
                    />


                </Box>
            </DialogContent>
            <DialogActions>
                <Button onClick={handleCropSave}>Save</Button>
                <Button onClick={onClose}>Cancel</Button>
            </DialogActions>
        </Dialog>
    );
};

export default ImageCropper;
