import React, { useEffect, useRef, useState } from "react";

import {
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    TableSortLabel,
    TablePagination,
    Paper,
    LinearProgress,
    useTheme,
    useMediaQuery,
    Typography,
    Box,
    CircularProgress
} from "@mui/material";

import { Filter } from "@/shared/components/filter";
import OperationCell from "@/shared/components/operationCell";

import { t } from "i18next";

import { convertToDateStr, useDictionaryTranslation } from "@/lib/utils";

import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import DoNotDisturbAltIcon from "@mui/icons-material/DoNotDisturbAlt";

import {
    onChangeParams,
    ColumnType,
    TableProps,
    FilterValue
} from "@/shared";

export const DataTable = <T,>({
    columns,
    filters = [],
    data,
    operations = [],
    setData,
    onChange
}: TableProps<T>) => {

    const theme = useTheme();

    const translateDictionary = useDictionaryTranslation();

    const isMobile = useMediaQuery(
        theme.breakpoints.down("sm")
    );

    const [pageSize, setPageSize] =
        useState(10);

    const [orderBy, setOrderBy] =
        useState<string | null>(null);

    const [order, setOrder] =
        useState<"asc" | "desc">("asc");

    const [page, setPage] =
        useState(0);

    const [filterValues, setFilterValues] =
        useState<FilterValue[]>([]);

    const [loading, setLoading] = useState(true);
    const previousData = useRef(data);

    useEffect(() => {
        if (previousData.current !== data) {
            previousData.current = data;
            setLoading(false);
        }
    }, [data]);

    const updateData = async (
        paramsObj: onChangeParams
    ) => {

        setLoading(true);
        try {
            const result = await onChange(paramsObj);
            setData(result);
        } finally {
            setLoading(false);
        }
    };

    const handleSort = (
        field: string
    ) => {

        const isAsc =
            orderBy === field &&
            order === "asc";

        const newOrder =
            isAsc ? "desc" : "asc";

        setOrderBy(field);

        setOrder(newOrder);

        updateData({
            page,
            pageSize,
            orderBy: field,
            order: newOrder,
            filters: filterValues
        });
    };

    const handleChangePage = (
        _: any,
        newPage: number
    ) => {

        setPage(newPage);

        updateData({
            page: newPage,
            pageSize,
            orderBy,
            order,
            filters: filterValues
        });
    };

    const handleChangeRowsPerPage = (
        event: React.ChangeEvent<HTMLInputElement>
    ) => {

        const newSize =
            parseInt(event.target.value, 10);

        setPageSize(newSize);

        setPage(0);

        updateData({
            page: 0,
            pageSize: newSize,
            orderBy,
            order,
            filters: filterValues
        });
    };

    const handleFilterChange = (
        newFilters: FilterValue[]
    ) => {

        setFilterValues(newFilters);

        setPage(0);

        updateData({
            page: 0,
            pageSize,
            orderBy,
            order,
            filters: newFilters
        });
    };

    const showData = (
        value: any,
        type: ColumnType,
        dictionary?: string
    ) => {

        switch (type) {

            case ColumnType.Date:
                return convertToDateStr(value);

            case ColumnType.Progress:
                return (
                    <LinearProgress
                        variant="determinate"
                        value={value}
                    />
                );

            case ColumnType.Boolean:
                return value ? (
                    <CheckCircleOutlineIcon color="success" />
                ) : (
                    <DoNotDisturbAltIcon color="error" />
                );

            case ColumnType.Dictionary:
                return value ? translateDictionary(dictionary, value).title : "";

            default:
                return String(value ?? "");
        }
    };

    return (
        <Paper sx={{
            width: "100%",
            minWidth: 0,
            maxWidth: 1200,
            mx: "auto",
            p: isMobile ? 1 : 2,
            borderRadius: 2
        }}>
            <Box sx={{ width: "100%", minWidth: 0 }}>
                {/* FILTERS */}
                {filters.length > 0 && (
                    <Box sx={{ width: "100%", minWidth: 0, overflowX: "hidden" }}>
                        <Filter
                            filters={filters}
                            onChange={handleFilterChange}
                        />
                    </Box>
                )}

                {/* TABLE */}
                <TableContainer
                    sx={{
                        width: "100%",
                        minWidth: 0,
                        overflowX: "auto",
                        WebkitOverflowScrolling:
                            "touch"
                    }}
                >

                    <Table
                        stickyHeader
                        size={
                            isMobile
                                ? "small"
                                : "medium"
                        }
                        sx={{
                            minWidth: isMobile
                                ? 0
                                : 900
                        }}
                    >

                        {/* HEADER */}
                        <TableHead>

                            <TableRow>

                                {columns.map(col => (

                                    <TableCell
                                        key={String(col.field)}
                                        width={col.width}
                                        sx={isMobile ? { px: 0.75, py: 1, whiteSpace: "normal", overflowWrap: "anywhere" } : undefined}
                                    >

                                        {col.sortable ? (

                                            <TableSortLabel
                                                active={
                                                    orderBy ===
                                                    col.field
                                                }
                                                direction={
                                                    orderBy ===
                                                        col.field
                                                        ? order
                                                        : "asc"
                                                }
                                                onClick={() =>
                                                    handleSort(
                                                        String(
                                                            col.field
                                                        )
                                                    )
                                                }
                                            >
                                                {t(col.header)}
                                            </TableSortLabel>

                                        ) : (
                                            t(col.header)
                                        )}

                                    </TableCell>
                                ))}

                                {operations.length > 0 && (
                                    <TableCell />
                                )}

                            </TableRow>

                        </TableHead>

                        {/* BODY */}
                        <TableBody>

                            {data.data?.length > 0 ? (

                                data.data.map(
                                    (row: any, idx) => (

                                        <TableRow
                                            hover
                                            key={
                                                row.id ??
                                                idx
                                            }
                                        >

                                            {columns.map(col => (

                                                <TableCell
                                                    key={String(
                                                        col.field
                                                    )}
                                                    sx={isMobile ? { px: 0.75, py: 1, whiteSpace: "normal", overflowWrap: "anywhere" } : undefined}
                                                >

                                                    {col.render &&
                                                        row[
                                                        col.field
                                                        ] != null
                                                        ? col.render(row)
                                                        : showData(
                                                            row[
                                                            col.field
                                                            ],
                                                            col.type,
                                                            col.dictionary
                                                        )}

                                                </TableCell>
                                            ))}

                                            {operations.length >
                                                0 && (
                                                    <OperationCell
                                                        data={row}
                                                        operations={
                                                            operations
                                                        }
                                                    />
                                                )}

                                        </TableRow>
                                    )
                                )

                            ) : (

                                <TableRow>

                                    <TableCell
                                        align="center"
                                        colSpan={
                                            columns.length +
                                            1
                                        }
                                        sx={{
                                            py: 6
                                        }}
                                    >

                                        {loading ? (
                                            <CircularProgress size={24} />
                                        ) : (
                                            <Typography
                                                variant="body1"
                                                color="text.secondary"
                                            >
                                                {t("no_data")}
                                            </Typography>
                                        )}

                                    </TableCell>

                                </TableRow>

                            )}

                        </TableBody>

                    </Table>

                </TableContainer>

                {/* PAGINATION */}
                <TablePagination
                    component="div"
                    count={data.total}
                    page={page}
                    onPageChange={
                        handleChangePage
                    }
                    rowsPerPage={pageSize}
                    onRowsPerPageChange={
                        handleChangeRowsPerPage
                    }
                    rowsPerPageOptions={
                        isMobile
                            ? [5, 10]
                            : [5, 10, 25, 50]
                    }
                    sx={{
                        mt: 1,
                        "& .MuiTablePagination-toolbar":
                        {
                            flexWrap: isMobile
                                ? "wrap"
                                : "nowrap"
                        }
                    }}
                />
            </Box>
        </Paper>

    );
};
