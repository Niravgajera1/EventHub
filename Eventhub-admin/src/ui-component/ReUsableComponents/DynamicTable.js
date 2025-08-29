import React, { useState } from "react";
import PropTypes from "prop-types";
import {
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Typography,
    Paper,
    Grid,
    Button,
    Switch,
    Tooltip,
    Pagination,
} from "@mui/material";
import { TableLoader } from "./../cards/Skeleton/TableLoader";
import { StyledTableCell } from "ui-component/StyledTableCell";
import { format } from "date-fns";

const DynamicTable = ({
    headCells,
    rows,
    loading,
    pageLoading,
    page,
    totalPages,
    onPageChange,
    noDataText = "No Records Found",
    showNumColumn,
    enablePagination

}) => {
    const [expandedRows, setExpandedRows] = useState({});
    const toggleReadMore = (rowId, headCellId) => {
        setExpandedRows((prev) => ({
            ...prev,
            [rowId]: {
                ...prev[rowId],
                [headCellId]: !prev[rowId]?.[headCellId],
            },
        }));
    };
    return (
        <Paper>
            <TableContainer>
                <Table sx={{ minWidth: 750 }}>
                    {/* Table Header */}
                    <TableHead>
                        <TableRow>
                            {showNumColumn && <StyledTableCell

                                align={"left"}
                                sx={{ padding: '16px' }}
                            >No.</StyledTableCell>}
                            {headCells.map((headCell) => (
                                <StyledTableCell
                                    colSpan={headCell.colSpan}
                                    key={headCell.id}
                                    align={headCell.align}
                                    sx={{ padding: '16px' }}

                                >
                                    {headCell.label}
                                </StyledTableCell>
                            ))}

                        </TableRow>
                    </TableHead>

                    {/* Table Body */}
                    <TableBody>
                        {loading || pageLoading ? (
                            <TableLoader rows={5} cols={headCells.length + 1} />
                        ) : rows.length === 0 && !loading && !pageLoading ? (
                            <TableRow>
                                <TableCell colSpan={headCells.length}>
                                    <Grid container justifyContent="center">
                                        <Typography sx={{ m: 2 }}>{noDataText}</Typography>
                                    </Grid>
                                </TableCell>
                            </TableRow>
                        ) : (
                            rows.map((row, rowIndex) => (
                                <TableRow key={row._id || rowIndex} hover>
                                    {showNumColumn && <TableCell
                                        align="left"
                                        sx={{
                                            borderBottom: "1px solid #EEEEEE",
                                            fontSize: "12px",
                                        }}
                                    >
                                        {rowIndex + 1} {/* 1-based index */}
                                    </TableCell>}
                                    {headCells.map((headCell, cellIndex) => (
                                        <TableCell
                                            key={headCell.id}
                                            align={headCell.align || "left"}
                                            sx={{
                                                borderBottom: "1px solid #EEEEEE",
                                                fontSize: "12px",
                                                wordBreak: "break-word",
                                                whiteSpace: "normal",
                                                overflow: "hidden",
                                                textOverflow: "ellipsis"
                                            }}
                                        >
                                            {headCell.id === "image" && row.image ? (
                                                <img
                                                    src={row[headCell.id]}
                                                    alt={row.title || "Image"}
                                                    style={{
                                                        width: "35px",
                                                        height: "35px",
                                                        objectFit: "cover",
                                                    }}
                                                />
                                            ) : headCell.id && /date|createdAt|updatedAt/i.test(headCell.id) ? (
                                                row[headCell.id] ? format(new Date(row[headCell.id]), "dd-MMM-yyyy") : "-"
                                            ) : headCell.render ? (
                                                headCell.render(row[headCell.id], row)
                                            ) : (() => {
                                                const text = row[headCell.id];
                                                const isLongText = text && text.length > 100;
                                                const isExpanded = expandedRows[row._id]?.[headCell.id] || false;

                                                return isLongText ? (
                                                    <>
                                                        {isExpanded ? text : `${text.substring(0, 100)}...`}
                                                        <span
                                                            onClick={() => toggleReadMore(row._id, headCell.id)}
                                                            style={{
                                                                color: "blue",
                                                                cursor: "pointer",
                                                                marginLeft: "5px",
                                                            }}
                                                        >
                                                            {isExpanded ? "Read Less" : "Read More"}
                                                        </span>
                                                    </>
                                                ) : (
                                                    text || "-"
                                                );
                                            })()}
                                        </TableCell>

                                    ))}
                                </TableRow>
                            ))
                        )}
                    </TableBody>

                </Table>
            </TableContainer>

            {/* Pagination */}
            {
                <Grid item xs={12} sx={{ p: 3 }}>
                    <Grid container justifyContent="flex-end">
                        {!loading && !enablePagination && <Pagination
                            count={totalPages}
                            color="primary"
                            page={page}
                            onChange={(e, value) => onPageChange(value)}
                        />}
                    </Grid>
                </Grid>
            }
        </Paper >
    );
};

DynamicTable.propTypes = {
    headCells: PropTypes.arrayOf(
        PropTypes.shape({
            id: PropTypes.string.isRequired,
            label: PropTypes.string.isRequired,
            align: PropTypes.string,
            disablePadding: PropTypes.bool,
            colSpan: PropTypes.number,
            render: PropTypes.func,
        })
    ).isRequired,
    rows: PropTypes.array.isRequired,
    loading: PropTypes.bool,
    pageLoading: PropTypes.bool,
    page: PropTypes.number,
    totalPages: PropTypes.number,
    onPageChange: PropTypes.func,
    renderActions: PropTypes.func,
    noDataText: PropTypes.string,
    enablePagination: PropTypes.bool,
    showNumColumn: PropTypes.bool
};

export default DynamicTable;
