import { useState, useEffect } from "react";
import {
  TableBody,
  Typography,
  Dialog,
  DialogTitle,
  DialogContent,
  IconButton,
  Divider,
  Chip,
  Table,
  TableContainer, TableHead, TableCell, TableRow,
} from "@mui/material";
import HighlightOffIcon from '@mui/icons-material/HighlightOff';
import { UserTableLoader5 } from "ui-component/cards/Skeleton/TableLoader";
import { getUserDocument } from "store/slices/userAction";
import { useTheme } from "@mui/material/styles";
import { connect, useSelector } from "react-redux";
import BrokenImage from "assets/images/no-picture-available-icon-1.jpg";
import moment from "moment"
import { StyledTableCell } from "ui-component/StyledTableCell";
import FileOpenIcon from '@mui/icons-material/FileOpen';


const BootstrapDialogTitle = ({ children, onClose, ...other }) => (
  <DialogTitle sx={{ m: 0, p: 2 }} {...other}>
    {children}
    {onClose ? (
      <IconButton
        aria-label="close"
        onClick={onClose}
        sx={{
          position: "absolute",
          right: 10,
          top: 3,
          color: (theme) => theme.palette.grey[500],
        }}
      >
        <HighlightOffIcon sx={{ color: "#FF5A17" }} />
      </IconButton>
    ) : null}
  </DialogTitle>
);

const ViewDocumentHistory = props => {
  const { open, onClose, getUserDocument, id } = props;
  const { userDocuments } = useSelector((state) => state.user)
  const [loading, setLoading] = useState(false);
  const theme = useTheme();

  useEffect(() => {
    setLoading(true)
    getUserDocument(id).then((res) => {
      setLoading(false)
    })
  }, [])

  const imageOnError = (event) => {
    event.currentTarget.src = BrokenImage;
  };
  const isPDF = (url) => {
    return url && url.endsWith('.pdf');
  };

  const handleDocumentClick = (url) => {
    if (url) {
      window.open(url, '_blank');
    }
  };
  return (
    <>
      <Dialog
        fullWidth={true}
        maxWidth="lg"
        open={open}
        onClose={onClose}
        sx={{
          "& .MuiDialog-paper": {
            borderRadius: "20px",
            paddingTop: "6px",
          },
        }}
      >
        <BootstrapDialogTitle
          id="customized-dialog-title"
          onClose={onClose}
          sx={{

            paddingTop: "8px",
            paddingBottom: "8px",
            display: "flex",
            justifyContent: "center",
            flexDirection: "column",
            alignItems: "flex-start",
          }}
        >
          <Typography
            variant="body1"
            component="h6"
            sx={{
              fontSize: "14px",
              fontWeight: "600",
              color: "#212121",
            }}
          >
            Document Verification History
          </Typography>

        </BootstrapDialogTitle>
        <Divider sx={{ width: "100%" }} />
        <DialogContent sx={{ paddingBottom: "0.5rem", paddingX: "10px" }}>
          <TableContainer>
            <Table sx={{ minWidth: 750, overflowX: "auto" }}>
              <TableHead>
                <TableRow>
                  <StyledTableCell sx={{ width: "20%" }}>Document Image</StyledTableCell>
                  <StyledTableCell sx={{ width: "10%" }}>Status</StyledTableCell>
                  <StyledTableCell sx={{ width: "32%" }}>Notes</StyledTableCell>
                  <StyledTableCell sx={{ width: "13%" }}>Verification Date</StyledTableCell>

                </TableRow>
              </TableHead>

              {/* Table Body */}
              <TableBody>
                {!loading && userDocuments?.map((user) => (
                  <TableRow key={user.id} hover >
                    <TableCell>
                      {isPDF(user.document_img) ? (
                        <FileOpenIcon onClick={() => { handleDocumentClick(user.document_img) }} style={{ fontSize: '60px', cursor: "pointer" }} />

                      ) : (
                        <img
                          src={user.document_img}
                          onError={imageOnError}
                          alt="document"
                          width={"auto"}
                          height="202px"
                          style={{ height: "120px", borderRadius: "5px", maxWidth: "100%",cursor:"pointer" }}
                          onClick={() => { handleDocumentClick(user.document_img) }} 
                          
                        />)}

                    </TableCell>

                    <TableCell>  {user?.document_status == 0 && (
                      <Chip
                        label="Pending"
                        size="small"
                        sx={{
                          background: theme.palette.primary.light + 60,
                          color: theme.palette.primary.dark,
                          fontSize: "12px"
                        }}
                      />
                    )}
                      {user?.document_status == 1 && (
                        <Chip
                          label="Approved"
                          size="small"
                          sx={{
                            background: theme.palette.success.light + 60,
                            color: theme.palette.success.dark,
                            fontSize: "12px"
                          }}
                        />
                      )}
                      {user?.document_status == 2 && (
                        <Chip
                          label={"Rejected"}
                          size="small"
                          sx={{
                            background: theme.palette.orange.light + 80,
                            color: theme.palette.orange.dark,
                            fontSize: "12px"
                          }}
                        />
                      )}
                      {user?.document_status == 3 && (
                        <Chip
                          label={"Document not uploaded"}
                          size="small"
                          sx={{
                            background: theme.palette.orange.light + 80,
                            color: theme.palette.orange.dark,
                            fontSize: "12px"
                          }}
                        />
                      )}</TableCell>
                    <TableCell>{user.reason ? user.reason : "N/A"}</TableCell>
                    <TableCell align="end">
                      {user.updatedAt ? moment(user.updatedAt).format("MM/DD/YYYY") : "N/A"}
                    </TableCell>
                  </TableRow>
                ))}
                {loading && <UserTableLoader5 rows={8} />}
                {!loading && userDocuments?.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={7} align="center">
                      <Typography
                        variant="h5"
                        component="h6"
                        sx={{ fontSize: "1rem" }}
                      >
                        No history found
                      </Typography>
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </TableContainer>
        </DialogContent>
      </Dialog>
    </>
  )
}
export default connect(null, { getUserDocument })(ViewDocumentHistory) 