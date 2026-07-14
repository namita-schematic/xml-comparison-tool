function generateComparison(
    oldBom,
    newBom,
    oldPh,
    newPh
) {

    const allPartNumbers = new Set([
        ...Object.keys(oldBom),
        ...Object.keys(newBom),
        ...Object.keys(oldPh),
        ...Object.keys(newPh)
    ]);

    const rows = [];

    for (let pn of allPartNumbers) {

        if (!pn || pn.trim() === "") {
            continue;
        }

        // Skip part numbers starting with "NR"
        if (pn.toUpperCase().startsWith("NR")) {
            continue;
        }

        const oldBomData =
            oldBom[pn] || {};

        const newBomData =
            newBom[pn] || {};

        const oldPhData =
            oldPh[pn] || {};

        const newPhData =
            newPh[pn] || {};

        const oldQty =
            oldBomData.quantity || 0;

        const newQty =
            newBomData.quantity || 0;

        const unitType =
            newBomData.unitType ||
            oldBomData.unitType ||
            "";

        const type =
            newBomData.type ||
            oldBomData.type ||
            "";

        let oldPhQty =
            oldPhData.quantity || 0;

        let newPhQty =
            newPhData.quantity || 0;

        if (
            unitType.toLowerCase() === "length"
        ) {

            oldPhQty =
                oldPhData.length || 0;

            newPhQty =
                newPhData.length || 0;

        }


        let oldMass = 0;
        let newMass = 0;

        const useLinearMass =
            unitType.toLowerCase() === "length" ||
            type.toLowerCase() === "duct";

        if (useLinearMass) {

            oldMass =
                oldPhData.linearMass ||
                oldPhData.mass ||
                0;

            newMass =
                newPhData.linearMass ||
                newPhData.mass ||
                0;

        } else {

            oldMass =
                oldPhData.mass ||
                oldPhData.linearMass ||
                0;

            newMass =
                newPhData.mass ||
                newPhData.linearMass ||
                0;
        }

        const qtyDiff =
            newQty - oldQty;

        const phQtyDiff =
            newPhQty - oldPhQty;

        const oldStatus =
            unitType.toLowerCase() === "length"
                ? "OK"
                : (oldQty === oldPhQty ? "OK" : "NOK");

        const newStatus =
            unitType.toLowerCase() === "length"
                ? "OK"
                : (newQty === newPhQty ? "OK" : "NOK");

        const massDiff =
            newMass - oldMass;

        const phMassStatus = oldMass === newMass ? "OK" : "NOK";

        const oldTotalWeight =
            oldQty * oldMass;

        const newTotalWeight =
            newQty * newMass;

        const weightDiff =
            newTotalWeight -
            oldTotalWeight;

        rows.push({

            "Part Number": pn,

            "Type": type,

            "Unit Type": unitType,

            "Old BOM Qty (Nos.)": oldQty,

            "Old PH Qty (Nos.)": oldPhQty,

            "OLD Status (Old BOM vs PH Qty)": oldStatus,

            "BOM Qty Diff (OLD vs New) (Nos)": qtyDiff,

            "New BOM Qty (Nos.)": newQty,

            "New PH Qty (Nos.)": newPhQty,

            "New Status (New BOM vs PH Qty)": newStatus,

            "PH Qty Diff (OLD vs New) (Nos)": phQtyDiff,



            "Old PH Mass (KG)": Number(
                oldMass.toFixed(6)
            ),

            "New PH Mass (KG)": Number(
                newMass.toFixed(6)
            ),

            "PH Mass Diff (OLD vs New) (KG)": Number(
                massDiff.toFixed(6)
            ),

            "PH Mass Status": phMassStatus,

            "Old PH Total Weight (KG)": Number(
                oldTotalWeight.toFixed(6)
            ),

            "New PH Total Weight (KG)": Number(
                newTotalWeight.toFixed(6)
            ),

            "Weight Diff (OLD vs New) (KG)": Number(
                weightDiff.toFixed(6)
            )
        });
    }

    // rows.sort((a, b) =>
    //     a["Part Number"]
    //         .localeCompare(
    //             b["Part Number"]
    //         )
    // );

    return rows;
}

function generateSingleComparison(
    bom,
    ph
) {
    const allPartNumbers = new Set([
        ...Object.keys(bom),
        ...Object.keys(ph)
    ]);

    const rows = [];

    for (let pn of allPartNumbers) {

        if (!pn || pn.trim() === "") {
            continue;
        }

        // Skip part numbers starting with "NR"
        if (pn.toUpperCase().startsWith("NR")) {
            continue;
        }

        const bomData =
            bom[pn] || {};

        const phData =
            ph[pn] || {};

        const bomQty = bomData.quantity || 0;

        const unitType =
            bomData.unitType || "";

        const type =
            bomData.type || "";

        let phQty = phData.quantity || 0;

        if (unitType.toLowerCase() === "length") {
            phQty = phData.length || 0;
        }


        let mass = 0;

        const useLinearMass =
            unitType.toLowerCase() === "length" ||
            type.toLowerCase() === "duct";

        if (useLinearMass) {

            mass =
                phData.linearMass ||
                phData.mass ||
                0;

        } else {

            mass =
                phData.mass ||
                phData.linearMass ||
                0;
        }

        const bomStatus =
            unitType.toLowerCase() === "length"
                ? "OK"
                : (bomQty === phQty ? "OK" : "NOK");

        const bomTotalWeight =
            bomQty * mass;

        const phTotalWeight =
            phQty * mass;

        const weightDiff =
            phTotalWeight -
            bomTotalWeight;

        const status =
            Number(bomTotalWeight.toFixed(6)) ===
                Number(phTotalWeight.toFixed(6))
                ? "OK"
                : "NOK";

        rows.push({

            "Part Number": pn,

            "Type": type,

            "Unit Type": unitType,

            "BOM Qty (Nos.)": bomQty,

            "PH Qty (Nos.)": phQty,

            "BOM Status": bomStatus,

            "PH Mass (KG)": Number(
                mass.toFixed(6)
            ),

            "Total Weight - BOM Qty (KG)": Number(
                bomTotalWeight.toFixed(6)
            ),

            "Total Weight - PH Qty (KG)": Number(
                phTotalWeight.toFixed(6)
            ),

            "Weight Diff (KG)": Number(
                weightDiff.toFixed(6)
            ),

            "Status": status

        });
    }

    return rows;
}