# XML BOM Comparator

## Overview

XML BOM Comparator is a browser-based tool that compares two BOM (Bill of Materials) XML files and their corresponding PH XML files and generates an Excel report showing:

* Quantity differences
* Mass differences
* Total weight differences
* Highlighted changes

The tool is completely client-side and does not require a backend server.

---

## Project Structure

```text
project/
│
├── index.html
├── style.css
├── app.js
├── parser.js
├── compare.js
├── excel.js
└── README.md
```

### File Responsibilities

#### index.html

Provides the user interface for uploading:

* Old BOM XML
* New BOM XML
* Old PH XML
* New PH XML

and starts the comparison process.

---

#### app.js

Main application entry point.

Responsibilities:

* Read uploaded XML files
* Parse BOM and PH files
* Generate comparison data
* Export results to Excel

Flow:

```text
Compare Button
      ↓
compareFiles()
      ↓
readFile()
      ↓
parseBom()
parsePh()
      ↓
generateComparison()
      ↓
exportExcel()
```

---

#### parser.js

Contains XML parsing logic.

##### parseBom()

Extracts:

* PartNumber
* Quantity
* UnitType

Example output:

```javascript
{
  "DTR0000232738": {
    quantity: 2,
    unitType: "Unit"
  }
}
```

Duplicate part numbers are aggregated by summing quantities.

---

##### parsePh()

Scans the entire PH XML document.

Extracts:

* PartNumber
* Mass
* LinearMass

Example output:

```javascript
{
  "DTR0000232738": {
    mass: 0.15,
    linearMass: 0
  }
}
```

The parser searches every node containing a PartNumber attribute and is not limited to specific tags such as ConnectiveDevice.

---

#### compare.js

Generates comparison data between:

* Old BOM
* New BOM
* Old PH
* New PH

Calculates:

* Old Quantity
* New Quantity
* Quantity Difference
* Old Mass
* New Mass
* Mass Difference
* Old Total Weight
* New Total Weight
* Weight Difference

---

#### excel.js

Creates and downloads an Excel report.

Features:

* Auto-sized columns
* Yellow highlighting for differences
* XLSX export

Output:

```text
comparison-result.xlsx
```

---

## Weight Calculation Logic

### Unit-Based Parts

If:

```text
UnitType = Unit
```

Then:

```text
Total Weight = Quantity × Mass
```

Example:

```text
Quantity = 4
Mass = 0.75 kg

Total Weight = 3 kg
```

---

### Length-Based Parts

If:

```text
UnitType = Length
```

Then:

```text
Total Weight = Quantity × LinearMass
```

Example:

```text
Quantity = 65960 mm
LinearMass = 0.000041 kg/mm

Total Weight
= 65960 × 0.000041
= 2.70436 kg
```

---

## Excel Columns

The generated report contains:

| Column           |
| ---------------- |
| Part Number      |
| Unit Type        |
| Old Qty          |
| New Qty          |
| Qty Diff         |
| Old Mass         |
| New Mass         |
| Mass Diff        |
| Old Total Weight |
| New Total Weight |
| Weight Diff      |

---

## Highlighting Rules

Cells are highlighted yellow when:

```text
Qty Diff ≠ 0
Mass Diff ≠ 0
Weight Diff ≠ 0
```

This helps quickly identify BOM changes.

---

## Supported XML Data

### BOM XML

Expected attributes:

```xml
<BOM
    PartNumber="ABC123"
    Quantity="10"
    UnitType="Unit"
/>
```

---

### PH XML

Expected attributes:

```xml
<ConnectiveDevice
    PartNumber="ABC123"
    Mass="0.25"
/>
```

or

```xml
<WireHarness
    PartNumber="ABC123"
    LinearMass="0.000041"
/>
```

The parser scans all nodes for matching PartNumber values.

---

## Running the Application

Simply open:

```text
index.html
```

in a browser.

No installation or backend server is required.

---

## Dependencies

Excel generation uses:

```html
https://cdnjs.cloudflare.com/ajax/libs/xlsx-js-style/1.2.0/xlsx.bundle.js
```

This library enables:

* Excel export
* Cell styling
* Difference highlighting

---

## Future Enhancements

Potential improvements:

* Summary sheet
* Total BOM weight comparison
* Missing part report
* Added/Removed part categorization
* Drag-and-drop file upload
* Progress indicator for large XML files
* Filtering by part type

