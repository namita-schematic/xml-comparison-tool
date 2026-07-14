document.getElementById("compareBtn")
    .addEventListener("click", compareFiles);

document.getElementById("singleCompareBtn")
    .addEventListener("click", compareSingleBaseline);

async function compareFiles() {

    try {

        const oldBomFile =
            document.getElementById("oldBom").files[0];

        const newBomFile =
            document.getElementById("newBom").files[0];

        const oldPhFile =
            document.getElementById("oldPh").files[0];

        const newPhFile =
            document.getElementById("newPh").files[0];

        if (
            !oldBomFile ||
            !newBomFile ||
            !oldPhFile ||
            !newPhFile
        ) {
            alert("Please upload all 4 XML files");
            return;
        }

        const [
            oldBomXml,
            newBomXml,
            oldPhXml,
            newPhXml
        ] = await Promise.all([
            readFile(oldBomFile),
            readFile(newBomFile),
            readFile(oldPhFile),
            readFile(newPhFile)
        ]);

        const oldBomData =
            parseBom(oldBomXml);

        const newBomData =
            parseBom(newBomXml);

        const oldPhData =
            parsePh(oldPhXml);

        const newPhData =
            parsePh(newPhXml);

        console.log("Old BOM", oldBomData);
        console.log("New BOM", newBomData);

        console.log("Old PH", oldPhData);
        console.log("New PH", newPhData);

        const result =
            generateComparison(
                oldBomData,
                newBomData,
                oldPhData,
                newPhData
            );

        exportExcel(result);

        alert(
            `Comparison completed. ${result.length} rows exported.`
        );

    } catch (err) {

        console.error(err);

        alert(
            "Error processing XML files. Check console."
        );
    }
}

async function compareSingleBaseline() {
    const bomFile =
        document.getElementById("singleBom").files[0];

    const phFile =
        document.getElementById("singlePh").files[0];

    if (!bomFile || !phFile) {

        alert("Please upload both XML files.");

        return;
    }

    const [
        bomXml,
        phXml
    ] = await Promise.all([
        readFile(bomFile),
        readFile(phFile)
    ]);

    const bomData =
        parseBom(bomXml);

    const phData =
        parsePh(phXml);

    const result =
        generateSingleComparison(
            bomData,
            phData
        );

    exportExcel(result);

    alert(
        `Comparison completed. ${result.length} rows exported.`
    );
}

function readFile(file) {
    return new Promise((resolve, reject) => {

        const reader = new FileReader();

        reader.onload = e => resolve(e.target.result);

        reader.onerror = reject;

        reader.readAsText(file);
    });
}

const radios =
    document.querySelectorAll(
        'input[name="baselineType"]'
    );

const singleSection =
    document.getElementById(
        "singleBaselineSection"
    );

const multipleSection =
    document.getElementById(
        "multipleBaselineSection"
    );

radios.forEach(radio => {

    radio.addEventListener(
        "change",
        function () {

            if (this.value === "single") {

                singleSection.style.display =
                    "block";

                multipleSection.style.display =
                    "none";

            } else {

                singleSection.style.display =
                    "none";

                multipleSection.style.display =
                    "block";

            }

        }
    );

});