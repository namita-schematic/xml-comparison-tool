function exportExcel(data) {

    const worksheet =
        XLSX.utils.json_to_sheet(data);

    const workbook =
        XLSX.utils.book_new();

    XLSX.utils.book_append_sheet(
        workbook,
        worksheet,
        "Comparison"
    );

    const headers =
        data.length
            ? Object.keys(data[0])
            : [];

    // -----------------------------
    // Header Styling
    // -----------------------------

    for (let col = 0; col < headers.length; col++) {

        const cellAddress =
            XLSX.utils.encode_cell({
                r: 0,
                c: col
            });

        if (!worksheet[cellAddress])
            continue;

        worksheet[cellAddress].s = {

            font: {
                bold: true,
                color: {
                    rgb: "FFFFFF"
                }
            },

            fill: {
                patternType: "solid",
                fgColor: {
                    rgb: "1F4E78"
                }
            },

            alignment: {
                horizontal: "center",
                vertical: "center"
            },

            border: {
                top: { style: "thin" },
                bottom: { style: "thin" },
                left: { style: "thin" },
                right: { style: "thin" }
            }

        };

    }

    // -----------------------------
    // Column Colors
    // -----------------------------

    headers.forEach((header, col) => {

        let columnColor = null;

        if (header.startsWith("Old")) {

            columnColor = "E2F0D9";

        } else if (header.startsWith("New")) {

            columnColor = "D9EAF7";

        } else if (header.includes("BOM Qty")) {

            columnColor = "E2F0D9";

        } else if (header.includes("PH Qty")) {

            columnColor = "D9EAF7";

        } else if (
            header.includes("Mass") &&
            !header.includes("Status")
        ) {

            columnColor = "E4DFEC";

        } else if (
            header.includes("Total Weight")
        ) {

            columnColor = "FCE4D6";

        } else if (
            header.includes("Diff")
        ) {

            columnColor = "F8CBAD";

        } else if (
            header.includes("Status")
        ) {

            columnColor = "FFF2CC";

        }

        if (!columnColor)
            return;

        for (
            let row = 1;
            row <= data.length;
            row++
        ) {

            const address =
                XLSX.utils.encode_cell({
                    r: row,
                    c: col
                });

            const cell =
                worksheet[address];

            if (!cell)
                continue;

            cell.s =
                cell.s || {};

            cell.s.fill = {
                patternType: "solid",
                fgColor: {
                    rgb: columnColor
                }
            };

            cell.s.border = {
                top: { style: "thin" },
                bottom: { style: "thin" },
                left: { style: "thin" },
                right: { style: "thin" }
            };

        }

    });

    // -----------------------------
    // Highlight Diff Columns
    // -----------------------------

    headers.forEach((header, col) => {

        if (!header.includes("Diff"))
            return;

        for (
            let row = 1;
            row <= data.length;
            row++
        ) {

            const address =
                XLSX.utils.encode_cell({
                    r: row,
                    c: col
                });

            const cell =
                worksheet[address];

            if (!cell)
                continue;

            if (
                !isNaN(Number(cell.v)) &&
                Math.abs(Number(cell.v)) > 0.000001
            ) {

                cell.s.fill = {
                    patternType: "solid",
                    fgColor: {
                        rgb: "FFFF00"
                    }
                };

                cell.s.font = {
                    bold: true
                };

            }

        }

    });

    // -----------------------------
    // Highlight Status Columns
    // -----------------------------

    headers.forEach((header, col) => {

        if (!header.includes("Status"))
            return;

        for (
            let row = 1;
            row <= data.length;
            row++
        ) {

            const address =
                XLSX.utils.encode_cell({
                    r: row,
                    c: col
                });

            const cell =
                worksheet[address];

            if (!cell)
                continue;

            const value =
                String(cell.v)
                    .trim()
                    .toUpperCase();

            if (value === "OK") {

                cell.s.fill = {
                    patternType: "solid",
                    fgColor: {
                        rgb: "92D050"
                    }
                };

                cell.s.font = {
                    bold: true,
                    color: {
                        rgb: "000000"
                    }
                };

            } else if (value === "NOK") {

                cell.s.fill = {
                    patternType: "solid",
                    fgColor: {
                        rgb: "FF0000"
                    }
                };

                cell.s.font = {
                    bold: true,
                    color: {
                        rgb: "FFFFFF"
                    }
                };

            }

        }

    });

    // -----------------------------
    // Borders
    // -----------------------------

    const range =
        XLSX.utils.decode_range(
            worksheet["!ref"]
        );

    for (
        let row = range.s.r;
        row <= range.e.r;
        row++
    ) {

        for (
            let col = range.s.c;
            col <= range.e.c;
            col++
        ) {

            const address =
                XLSX.utils.encode_cell({
                    r: row,
                    c: col
                });

            const cell =
                worksheet[address];

            if (!cell)
                continue;

            cell.s =
                cell.s || {};

            cell.s.border = {
                top: { style: "thin" },
                bottom: { style: "thin" },
                left: { style: "thin" },
                right: { style: "thin" }
            };

        }

    }


    // -----------------------------
    // Auto Fit Columns
    // -----------------------------

    worksheet["!cols"] = headers.map((header, colIndex) => {

        let maxLength = header.length;

        data.forEach(row => {

            const value = row[header];

            if (value !== undefined && value !== null) {

                const length =
                    String(value).length;

                if (length > maxLength) {
                    maxLength = length;
                }

            }

        });

        return {
            wch: Math.min(maxLength + 3, 35)
        };

    });

    XLSX.writeFile(
        workbook,
        "comparison-result.xlsx"
    );

}