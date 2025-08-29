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
    Pagination,
} from "@mui/material";
import { DragDropContext, Draggable, Droppable } from "react-beautiful-dnd";
import { TableLoader } from "./../cards/Skeleton/TableLoader";
import { StyledTableCell } from "./../StyledTableCell";

const DragableTable = ({
    headCells,
    rows,
    setRows,
    loading,
    pageLoading,
    page,
    totalPages,
    onPageChange,
    noDataText = "No Records Found",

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

    // console.log('expandedRows', expandedRows);

    const onDragEnd = (result) => {
        const { source, destination } = result;

        if (!destination) return; // If dropped outside the list

        const updatedRows = Array.from(rows);
        const [movedRow] = updatedRows.splice(source.index, 1);
        updatedRows.splice(destination.index, 0, movedRow);

        setRows(updatedRows);
    };

    return (
        <Paper>
            <TableContainer>
                <DragDropContext onDragEnd={onDragEnd}>
                    <Droppable droppableId="table-body">
                        {(provided) => (
                            <Table
                                sx={{ minWidth: 750 }}
                                {...provided.droppableProps}
                                ref={provided.innerRef}                               
                            >
                                {/* Table Header */}
                                <TableHead>
                                    <TableRow>
                                        {/* Add an extra column for the drag handle */}
                                        <StyledTableCell align="center" sx={{ width: '40px' }}>
                                        </StyledTableCell>
                                        {headCells
                                            .map((headCell) => (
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
                                    {!loading &&
                                        !pageLoading &&
                                        rows?.length > 0 &&
                                        rows.map((row, index) => (
                                            <Draggable
                                                key={row._id || index}
                                                draggableId={row._id.toString()}
                                                index={index}
                                            >
                                                {(provided) => (
                                                    <TableRow
                                                        hover
                                                        ref={provided.innerRef}
                                                        {...provided.draggableProps}
                                                        {...provided.dragHandleProps}
                                                    >

                                                        {/* Drag Handle Column */}
                                                        <TableCell
                                                            align="center"
                                                            {...provided.dragHandleProps}
                                                            sx={{
                                                                cursor: 'grab',
                                                                width: '40px',
                                                            }}
                                                        >
                                                            {/* Use a drag handle icon or two lines */}
                                                            <span style={{ display: 'block', lineHeight: '8px' }}>
                                                                &#x2630; {/* Unicode for a drag handle icon */}
                                                            </span>
                                                        </TableCell>
                                                        {headCells.map((headCell) => (
                                                            <TableCell
                                                                key={headCell.id}
                                                                align={headCell.align || "left"}
                                                                sx={{
                                                                    borderBottom: "1px solid #EEEEEE",
                                                                    fontSize: "12px",
                                                                    borderBottom: "1px solid #EEEEEE",
                                                                    fontSize: "12px",
                                                                    wordBreak: "break-word",
                                                                    whiteSpace: "normal",
                                                                    overflow: "hidden",
                                                                    textOverflow: "ellipsis",
                                                                    // borderBottom: "1px solid #EEEEEE",
                                                                    // fontSize: "12px",
                                                                    // wordBreak: "break-word",
                                                                    // whiteSpace: "normal",
                                                                    // overflow: "hidden",
                                                                    // minWidth: "100px", 


                                                                }}
                                                            >
                                                                {/* Render image inline if headCell.id is 'image' */}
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
                                                                ) : (
                                                                    (() => {
                                                                        const text = row[headCell.id];
                                                                        const isLongText = text && text.length > 100;
                                                                        const isExpanded =
                                                                            expandedRows[row._id]?.[headCell.id] || false;

                                                                        return headCell.render ? (
                                                                            headCell.render(text, row)
                                                                        ) : isLongText ? (
                                                                            <>
                                                                                {isExpanded
                                                                                    ? text
                                                                                    : `${text.substring(0, 100)}...`}
                                                                                <span
                                                                                    onClick={() =>
                                                                                        toggleReadMore(row._id, headCell.id)
                                                                                    }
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
                                                                    })()
                                                                )}


                                                            </TableCell>
                                                        ))}
                                                    </TableRow>
                                                )}
                                            </Draggable>
                                        ))}

                                    {/* Loading State */}
                                    {(loading || pageLoading) && <TableLoader rows={5} cols={headCells.length + 1} />}

                                    {/* Empty State */}
                                    {!loading && rows.length === 0 && (
                                        <TableRow>
                                            <TableCell colSpan={headCells.length}>
                                                <Grid container justifyContent="center">
                                                    <Typography sx={{ m: 2 }}>{noDataText}</Typography>
                                                </Grid>
                                            </TableCell>
                                        </TableRow>
                                    )}

                                    {provided.placeholder}
                                </TableBody>
                            </Table>
                        )}
                    </Droppable>
                </DragDropContext>
            </TableContainer>

            {/* Pagination */}
            <Grid item xs={12} sx={{ p: 3 }}>
                <Grid container justifyContent="flex-end">
                    {!loading && (
                        <Pagination
                            count={totalPages}
                            color="primary"
                            page={page}
                            onChange={(e, value) => onPageChange(value)}
                        />
                    )}
                </Grid>
            </Grid>
        </Paper>
    );
};

DragableTable.propTypes = {
    headCells: PropTypes.arrayOf(
        PropTypes.shape({
            id: PropTypes.string.isRequired,
            label: PropTypes.string.isRequired,
            align: PropTypes.string,
            colSpan: PropTypes.number,
            render: PropTypes.func,
        })
    ).isRequired,
    rows: PropTypes.array.isRequired,
    setRows: PropTypes.func.isRequired,
    loading: PropTypes.bool,
    pageLoading: PropTypes.bool,
    page: PropTypes.number,
    totalPages: PropTypes.number,
    onPageChange: PropTypes.func,
    noDataText: PropTypes.string,
};

export default DragableTable;
