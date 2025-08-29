import React from "react";
import { Stack, Tooltip, Button } from "@mui/material";
import { Zoom } from "@mui/material";
// import EditIcon from "@mui/icons-material/Edit";
// import DeleteIcon from "@mui/icons-material/Delete";
import VisibilityIcon from "@mui/icons-material/Visibility";
import DeleteIcon from "assets/images/icons/deleteicon.svg";
import EditIcon from "assets/images/icons/editicon.svg";

const ActionButtons = ({
  onEdit,
  onDelete,
  onView,
  showEdit = true,
  showDelete = true,
  showView = true,
  editTooltip = "Edit",
  deleteTooltip = "Delete",
  viewTooltip = "View"
}) => (
  <Stack direction="row" justifyContent="flex-end" alignItems="center" spacing={1}>
    {showEdit && (
      <Tooltip title={editTooltip} TransitionComponent={Zoom} placement="top" arrow>
        <Button
          onClick={(e) => {
            e.preventDefault();
            onEdit();
          }}
          sx={{ minWidth: "30px", minHeight: "30px", p: 0 }}
        >
          <img src={EditIcon} alt="Edit" />
        </Button>
      </Tooltip>
    )}

    {showDelete && (
      <Tooltip title={deleteTooltip} TransitionComponent={Zoom} placement="top" arrow>
        <Button
          sx={{ minWidth: "30px", minHeight: "30px", p: 0 }}
          onClick={(e) => {
            e.preventDefault();
            onDelete();
          }}
        >
          <img src={DeleteIcon} alt="Delete" />
        </Button>
      </Tooltip>
    )}

    {showView && (
      <Tooltip title={viewTooltip} TransitionComponent={Zoom} placement="top" arrow>
        <Button
          sx={{ minWidth: "30px", minHeight: "30px", p: 0 }}
          onClick={(e) => {
            e.preventDefault();
            onView();
          }}
        >
          <VisibilityIcon />
        </Button>
      </Tooltip>
    )}
  </Stack>
);

export default ActionButtons;
