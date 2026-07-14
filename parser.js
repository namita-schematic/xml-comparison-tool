function parseBom(xmlText) {

    const parser = new DOMParser();

    const xml =
        parser.parseFromString(
            xmlText,
            "text/xml"
        );

    const bomList =
        xml.getElementsByTagName("BOM");

    const result = {};

    for (let bom of bomList) {

        const partNumber =
            bom.getAttribute(
                "PartNumber"
            );

        if (
            !partNumber ||
            partNumber.trim() === ""
        ) {
            continue;
        }

        const quantity =
            parseFloat(
                bom.getAttribute(
                    "Quantity"
                ) || 0
            );

        const unitType =
            bom.getAttribute(
                "UnitType"
            ) || "Unit";

        const type =
            bom.getAttribute(
                "Type"
            ) || "";

        if (!result[partNumber]) {

            result[partNumber] = {
                quantity,
                unitType,
                type
            };

        } else {

            result[partNumber].quantity +=
                quantity;
        }
    }

    return result;
}



function parsePh(xmlText) {

    const parser = new DOMParser();
    const xml = parser.parseFromString(xmlText, "text/xml");

    const result = {};

    const allNodes = xml.getElementsByTagName("*");

    for (let node of allNodes) {

        const partNumber =
            node.getAttribute("PartNumber");

        if (!partNumber || partNumber.trim() === "") {
            continue;
        }

        const mass =
            parseFloat(node.getAttribute("Mass") || 0);

        const linearMass =
            parseFloat(node.getAttribute("LinearMass") || 0);

        if (!result[partNumber]) {

            result[partNumber] = {
                mass: mass,
                linearMass: linearMass,
                quantity: 1,
                length: parseFloat(
                    node.getAttribute("Length") || 0
                )
            };

        } else {
            result[partNumber].quantity++;

            result[partNumber].length +=
                parseFloat(
                    node.getAttribute("Length") || 0
                );
            // Keep first non-zero value found

            if (
                result[partNumber].mass === 0 &&
                mass > 0
            ) {
                result[partNumber].mass = mass;
            }

            if (
                result[partNumber].linearMass === 0 &&
                linearMass > 0
            ) {
                result[partNumber].linearMass = linearMass;
            }
        }
    }

    return result;
}