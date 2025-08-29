// material-ui
import { TableCell, TableRow, styled, tableCellClasses } from "@mui/material";

export const StyledTableRow = styled(TableRow)(({ theme }) => ({
  "&:nth-of-type(odd)": {
    backgroundColor: theme.palette.secondary.light,
  },
  // hide last border
  "&:last-child td, &:last-child th": {
    border: 0,
  },
}));

export const StyledTableCell = styled(TableCell)(({ theme }) => ({
 
  [`&.${tableCellClasses.head}`]: {
    backgroundColor: "#FFF0EA",
    color: "#FF5A17",
    fontWeight: 500,
    lineHeight: "18px",
    fontSize: "14px",
    borderTop: "1px solid #eeeeee",
  },
  [`&.${tableCellClasses.body}`]: {
    fontSize: 12,
  },
}));

export const TopTableStyle = styled(TableCell)(({ theme }) => ({
  [`&.${tableCellClasses.head}`]: {
    backgroundColor: theme.palette.paper,
    color: "#212121",
    fontWeight: 500,
    lineHeight: "18px",
    fontSize: "11px",
    borderTop: "1px solid #eeeeee", // Top border with desired color and width
    borderBottom: "none", // Remove bottom border for header cells
    padding: 0, // Remove padding for header cells
  },
  [`&.${tableCellClasses.body}`]: {
    fontSize: "12px",
    borderBottom: "1px solid #eeeeee", // Optional: Bottom border for body cells
    padding: 0, // Remove padding for body cells
  },
}));
