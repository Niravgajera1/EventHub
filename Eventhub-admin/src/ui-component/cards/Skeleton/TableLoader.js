import { Grid, Skeleton, TableCell, TableRow } from "@mui/material";
import React from "react";


export function TableLoader({ rows, cols }) {
  return [...Array(rows)].map((_, index) => (
    <TableRow hover tabIndex={-1} key={index}>
      {Array.from({ length: cols }).map((_, colIndex) => (
        <TableCell key={colIndex} align="left">
          <Skeleton variant="rectangular" sx={{ my: 1.5 }} />
        </TableCell>
      ))}
    </TableRow>
  ));
}


export function UserTableLoader1({ rows }) {
  return [...Array(rows)].map((elementInArray, index) => (
    <TableRow hover tabIndex={-1} key={index}>
      <TableCell align="left">
        <Skeleton variant="rectangular" sx={{ my: 1.5 }} />
      </TableCell>
    </TableRow>
  ));
}

export function UserTableLoader2({ rows }) {
  return [...Array(rows)].map((elementInArray, index) => (
    <TableRow hover tabIndex={-1} key={index}>
      <TableCell align="left">
        <Skeleton variant="rectangular" sx={{ my: 1.5 }} />
      </TableCell>
      <TableCell align="left">
        <Skeleton variant="rectangular" sx={{ my: 1.5 }} />
      </TableCell>
    </TableRow>
  ));
}

export function UserTableLoader3({ rows }) {
  return [...Array(rows)].map((elementInArray, index) => (
    <TableRow hover tabIndex={-1} key={index}>
      <TableCell align="left">
        <Skeleton variant="rectangular" sx={{ my: 1.5 }} />
      </TableCell>
      <TableCell align="left">
        <Skeleton variant="rectangular" sx={{ my: 1.5 }} />
      </TableCell>
      <TableCell align="left">
        <Skeleton variant="rectangular" sx={{ my: 1.5 }} />
      </TableCell>
    </TableRow>
  ));
}

export function UserTableLoader4({ rows }) {
  return [...Array(rows)].map((elementInArray, index) => (
    <TableRow hover tabIndex={-1} key={index}>
      <TableCell align="left">
        <Skeleton variant="rectangular" sx={{ my: 1.5 }} />
      </TableCell>
      <TableCell align="left">
        <Skeleton variant="rectangular" sx={{ my: 1.5 }} />
      </TableCell>
      <TableCell align="left">
        <Skeleton variant="rectangular" sx={{ my: 1.5 }} />
      </TableCell>
      <TableCell align="left">
        <Skeleton variant="rectangular" sx={{ my: 1.5 }} />
      </TableCell>
    </TableRow>
  ));
}

export function UserTableLoader5({ rows }) {
  return [...Array(rows)].map((elementInArray, index) => (
    <TableRow hover tabIndex={-1} key={index}>
      <TableCell align="left">
        <Skeleton variant="rectangular" sx={{ my: 1.5 }} />
      </TableCell>
      <TableCell align="left">
        <Skeleton variant="rectangular" sx={{ my: 1.5 }} />
      </TableCell>
      <TableCell align="left">
        <Skeleton variant="rectangular" sx={{ my: 1.5 }} />
      </TableCell>
      <TableCell align="left">
        <Skeleton variant="rectangular" sx={{ my: 1.5 }} />
      </TableCell>
      <TableCell align="left">
        <Skeleton variant="rectangular" sx={{ my: 1.5 }} />
      </TableCell>
      <TableCell align="left">
        <Skeleton variant="rectangular" sx={{ my: 1.5 }} />
      </TableCell>
    </TableRow>
  ));
}

export function UserTableLoader6({ rows }) {
  return [...Array(rows)].map((elementInArray, index) => (
    <TableRow hover tabIndex={-1} key={index}>
      <TableCell align="left">
        <Skeleton variant="rectangular" sx={{ my: 1.5 }} />
      </TableCell>
      <TableCell align="left">
        <Skeleton variant="rectangular" sx={{ my: 1.5 }} />
      </TableCell>
      <TableCell align="left">
        <Skeleton variant="rectangular" sx={{ my: 1.5 }} />
      </TableCell>
      <TableCell align="left">
        <Skeleton variant="rectangular" sx={{ my: 1.5 }} />
      </TableCell>
      <TableCell align="left">
        <Skeleton variant="rectangular" sx={{ my: 1.5 }} />
      </TableCell>
      <TableCell align="left">
        <Skeleton variant="rectangular" sx={{ my: 1.5 }} />
      </TableCell>
      <TableCell align="left">
        <Skeleton variant="rectangular" sx={{ my: 1.5 }} />
      </TableCell>
    </TableRow>
  ));
}

export function UserTableLoader7({ rows }) {
  return [...Array(rows)].map((elementInArray, index) => (
    <TableRow hover tabIndex={-1} key={index}>
      <TableCell align="left">
        <Skeleton variant="rectangular" sx={{ my: 1.5 }} />
      </TableCell>
      <TableCell align="left">
        <Skeleton variant="rectangular" sx={{ my: 1.5 }} />
      </TableCell>
      <TableCell align="left">
        <Skeleton variant="rectangular" sx={{ my: 1.5 }} />
      </TableCell>
      <TableCell align="left">
        <Skeleton variant="rectangular" sx={{ my: 1.5 }} />
      </TableCell>
      <TableCell align="left">
        <Skeleton variant="rectangular" sx={{ my: 1.5 }} />
      </TableCell>
      <TableCell align="left">
        <Skeleton variant="rectangular" sx={{ my: 1.5 }} />
      </TableCell>
      <TableCell align="left">
        <Skeleton variant="rectangular" sx={{ my: 1.5 }} />
      </TableCell>
    </TableRow>
  ));
}

export function UserTableLoader8({ rows }) {
  return [...Array(rows)].map((elementInArray, index) => (
    <TableRow hover tabIndex={-1} key={index}>
      <TableCell align="left">
        <Skeleton variant="rectangular" sx={{ my: 1.5 }} />
      </TableCell>
      <TableCell align="left">
        <Skeleton variant="rectangular" sx={{ my: 1.5 }} />
      </TableCell>
      <TableCell align="left">
        <Skeleton variant="rectangular" sx={{ my: 1.5 }} />
      </TableCell>
      <TableCell align="left">
        <Skeleton variant="rectangular" sx={{ my: 1.5 }} />
      </TableCell>
      <TableCell align="left">
        <Skeleton variant="rectangular" sx={{ my: 1.5 }} />
      </TableCell>
      <TableCell align="left">
        <Skeleton variant="rectangular" sx={{ my: 1.5 }} />
      </TableCell>
      <TableCell align="left">
        <Skeleton variant="rectangular" sx={{ my: 1.5 }} />
      </TableCell>
      <TableCell align="left">
        <Skeleton variant="rectangular" sx={{ my: 1.5 }} />
      </TableCell>
    </TableRow>
  ));
}

export function UserTableLoader9({ rows }) {
  return [...Array(rows)].map((elementInArray, index) => (
    <TableRow hover tabIndex={-1} key={index}>
      <TableCell align="left">
        <Skeleton variant="rectangular" sx={{ my: 1.5 }} />
      </TableCell>
      <TableCell align="left">
        <Skeleton variant="rectangular" sx={{ my: 1.5 }} />
      </TableCell>
      <TableCell align="left">
        <Skeleton variant="rectangular" sx={{ my: 1.5 }} />
      </TableCell>
      <TableCell align="left">
        <Skeleton variant="rectangular" sx={{ my: 1.5 }} />
      </TableCell>
      <TableCell align="left">
        <Skeleton variant="rectangular" sx={{ my: 1.5 }} />
      </TableCell>
      <TableCell align="left">
        <Skeleton variant="rectangular" sx={{ my: 1.5 }} />
      </TableCell>
      <TableCell align="left">
        <Skeleton variant="rectangular" sx={{ my: 1.5 }} />
      </TableCell>
      <TableCell align="left">
        <Skeleton variant="rectangular" sx={{ my: 1.5 }} />
      </TableCell>
      <TableCell align="left">
        <Skeleton variant="rectangular" sx={{ my: 1.5 }} />
      </TableCell>
    </TableRow>
  ));
}

export function UserTableLoader10({ rows }) {
  return [...Array(rows)].map((elementInArray, index) => (
    <TableRow hover tabIndex={-1} key={index}>
      <TableCell align="left">
        <Skeleton variant="rectangular" sx={{ my: 1.5 }} />
      </TableCell>
      <TableCell align="left">
        <Skeleton variant="rectangular" sx={{ my: 1.5 }} />
      </TableCell>
      <TableCell align="left">
        <Skeleton variant="rectangular" sx={{ my: 1.5 }} />
      </TableCell>
      <TableCell align="left">
        <Skeleton variant="rectangular" sx={{ my: 1.5 }} />
      </TableCell>
      <TableCell align="left">
        <Skeleton variant="rectangular" sx={{ my: 1.5 }} />
      </TableCell>
      <TableCell align="left">
        <Skeleton variant="rectangular" sx={{ my: 1.5 }} />
      </TableCell>
      <TableCell align="left">
        <Skeleton variant="rectangular" sx={{ my: 1.5 }} />
      </TableCell>
      <TableCell align="left">
        <Skeleton variant="rectangular" sx={{ my: 1.5 }} />
      </TableCell>
      <TableCell align="left">
        <Skeleton variant="rectangular" sx={{ my: 1.5 }} />
      </TableCell>
      <TableCell align="left">
        <Skeleton variant="rectangular" sx={{ my: 1.5 }} />
      </TableCell>
    </TableRow>
  ));
}

export function PrimaryTableLoader({ rows }) {
  return [...Array(rows)].map((elementInArray, index) => (
    <TableRow hover tabIndex={-1} key={index}>
      <TableCell align="left">
        <Skeleton variant="rectangular" sx={{ my: 1.5 }} />
      </TableCell>
      <TableCell align="left">
        <Skeleton variant="rectangular" sx={{ my: 1.5 }} />
      </TableCell>
      <TableCell align="left">
        <Skeleton variant="rectangular" sx={{ my: 1.5 }} />
      </TableCell>
      <TableCell align="left">
        <Skeleton variant="rectangular" sx={{ my: 1.5 }} />
      </TableCell>
    </TableRow>
  ));
}

export function NotesDataLoader({ rows }) {
  return [...Array(rows)].map((elementInArray, index) => (
    <>
      <Grid item lg={12} md={12} sm={12} xs={12}>
        <Grid container key={index}>
          <Grid item lg={12} md={12} sm={12} xs={12}>
            <Skeleton variant="rectangular" sx={{ height: "40px" }} />
          </Grid>
        </Grid>
      </Grid>
    </>
  ));
}
