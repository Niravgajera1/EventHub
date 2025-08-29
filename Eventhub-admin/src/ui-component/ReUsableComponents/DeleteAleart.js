import React, { useState } from 'react';
import { Dialog, DialogActions, DialogContent, DialogTitle, Button, CircularProgress } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { dispatch } from 'store';
import { openSnackbar } from 'store/slices/snackbar';

const DeleteConfirmationDialog = ({ open, onClose, onDelete, itemId, message, goBack, callMe, flag }) => {
    

    const navigate = useNavigate()
    const [buttonLoading, setButtonLoading] = useState(false)

    // Handle confirm delete
    const handleConfirmDelete = () => {
        if (itemId) {
            setButtonLoading(true)

            const deleteUrl = flag ? onDelete(itemId, {flag:3}) : onDelete(itemId)

            deleteUrl.then((res) => {
                dispatch(
                    openSnackbar({
                        open: true,
                        message: res?.data?.message,
                        variant: "alert",
                        alert: {
                            color: "success",
                        },
                        transition: "Fade",
                        anchorOrigin: { vertical: "top", horizontal: "right" },
                    })
                );
            })
                .catch((err) => {
                    dispatch(
                        openSnackbar({
                            open: true,
                            message: err?.response?.data?.message,
                            variant: "alert",
                            alert: {
                                color: "error",
                            },
                            transition: "Fade",
                            anchorOrigin: { vertical: "top", horizontal: "right" },
                        })
                    );
                })
                .finally(() => {
                    navigate(goBack);
                    callMe()

                    setTimeout(() => {
                        onClose();
                    }, 100);
                    setButtonLoading(false)

                    onClose();
                })
        }
    };

    return (
        <Dialog open={open} onClose={onClose} aria-labelledby="delete-dialog-title">
            <DialogTitle id="delete-dialog-title">Confirm Deletion</DialogTitle>
            <DialogContent>{message}</DialogContent>
            <DialogActions>
                <Button onClick={onClose} color="primary">Cancel</Button>

                <Button
                    disableElevation

                    size="medium"
                    variant="contained"
                    color="error"
                    disabled={buttonLoading}
                    onClick={handleConfirmDelete}
                >
                    {buttonLoading ? (
                        <CircularProgress size={24} color="inherit" />
                    ) : (
                        "Delete"
                    )}
                </Button>
            </DialogActions>
        </Dialog>
    );
};

export default DeleteConfirmationDialog;
