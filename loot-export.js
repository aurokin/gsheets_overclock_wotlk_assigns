function lootExport() {
    const activeSs = SpreadsheetApp.getActiveSpreadsheet();
    const day1SheetRaw = "ICC 25m Loot";
    const sheet = activeSs.getSheetByName(day1SheetRaw);
    const dataRange = sheet.getRange("A2:H129");

    const data = [];
    for (let row = 1; row <= dataRange.getNumRows(); row++) {
        const itemIdStr = dataRange.getCell(row, 2).getValue();
        const target = dataRange.getCell(row, 8).getValue();

        if (itemIdStr != "" && target != "") {
            data.push({ itemIdStr, target });
        }
    }

    const textExport = data
        .map((item) => `${item.itemIdStr},${item.target.trim()}`)
        .join("\n");
    const outputRange = sheet.getRange("J2");
    outputRange.setValue(textExport);
}
