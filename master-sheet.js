function updateTier() {
    const activeSs = SpreadsheetApp.getActiveSpreadsheet();
    const lootSheetRaw = "TOGC Loot";
    const sheet = activeSs.getSheetByName(lootSheetRaw);

    const conqName = "T25/TOKEN: Conqueror";
    const protName = "T25/TOKEN: Protector";
    const vanqName = "T25/TOKEN: Vanquisher";

    const tierMap = {
        // Holy Paladin
        "T25/HEAD: Liadrin's Headpiece of Triumph": conqName,
        "T25/SHOULDERS: Liadrin's Spaulders of Triumph": conqName,
        // Ret Paladin
        "T25/HEAD: Liadrin's Helm of Triumph": conqName,
        "T25/SHOULDERS: Liadrin's Shoulderplates of Triumph": conqName,
        "T25/LEGS: Liadrin's Legplates of Triumph": conqName,
        "T25/HANDS: Liadrin's Gauntlets of Triumph": conqName,
        // Prot Paladin
        "T25/HEAD: Liadrin's Faceguard of Triumph": conqName,
        "T25/SHOULDERS: Liadrin's Shoulderguards of Triumph": conqName,
        "T25/LEGS: Liadrin's Legguards of Triumph": conqName,
        "T25/HANDS: Liadrin's Handguards of Triumph": conqName,
        // Hunter
        "T25/HEAD: Windrunner's Headpiece of Triumph": protName,
        "T25/SHOULDERS: Windrunner's Spaulders of Triumph": protName,
        "T25/CHEST: Windrunner's Tunic of Triumph": protName,
        "T25/HANDS: Windrunner's Handguards of Triumph": protName,
        // Mage
        "T25/HEAD: Sunstrider's Hood of Triumph": vanqName,
        "T25/SHOULDERS: Sunstrider's Shoulderpads of Triumph": vanqName,
        "T25/LEGS: Sunstrider's Leggings of Triumph": vanqName,
        "T25/HANDS: Sunstrider's Gauntlets of Triumph": vanqName,
        // Warrior
        "T25/HEAD: Hellscream's Helmet of Triumph": protName,
        "T25/SHOULDERS: Hellscream's Shoulderplates of Triumph": protName,
        "T25/CHEST: Hellscream's Battleplate of Triumph": protName,
        "T25/LEGS: Hellscream's Legplates of Triumph": protName,
        // Warlock
        "T25/HEAD: Gul'dan's Hood of Triumph": conqName,
        "T25/SHOULDERS: Gul'dan's Shoulderpads of Triumph": conqName,
        "T25/CHEST: Gul'dan's Robe of Triumph": conqName,
        "T25/HANDS: Gul'dan's Gloves of Triumph": conqName,
        "T25/LEGS: Gul'dan's Leggings of Triumph": conqName,
        // Rogue
        "T25/HEAD: Garona's Helmet of Triumph": vanqName,
        "T25/SHOULDERS: Garona's Pauldrons of Triumph": vanqName,
        "T25/CHEST: Garona's Breastplate of Triumph": vanqName,
        "T25/HANDS: Garona's Gauntlets of Triumph": vanqName,
        // DK
        "T25/HEAD: Koltira's Helmet of Triumph": vanqName,
        "T25/SHOULDERS: Koltira's Shoulderplates of Triumph": vanqName,
        "T25/CHEST: Koltira's Battleplate of Triumph": vanqName,
        "T25/HANDS: Koltira's Gauntlets of Triumph": vanqName,
        "T25/LEGS: Koltira's Legplates of Triumph": vanqName,
        // Feral Druid
        "T25/HEAD: Runetotem's Headguard of Triumph": vanqName,
        "T25/SHOULDERS: Runetotem's Shoulderpads of Triumph": vanqName,
        "T25/CHEST: Runetotem's Raiments of Triumph": vanqName,
        "T25/HANDS: Runetotem's Handgrips of Triumph": vanqName,
        // Balance Druid
        "T25/HEAD: Runetotem's Cover of Triumph": vanqName,
        "T25/SHOULDERS: Runetotem's Mantle of Triumph": vanqName,
        "T25/CHEST: Runetotem's Vestments of Triumph": vanqName,
        "T25/HANDS: Runetotem's Gloves of Triumph": vanqName,
        // Shaman
        "T25/SHOULDERS: Thrall's Shoulderguards of Triumph": protName,
        "T25/LEGS: Thrall's War-Kilt of Triumph": protName,
        "T25/HANDS: Thrall's Grips of Triumph": protName,
        // Shadow Priest
        "T25/SHOULDERS: Zabra's Mantle of Triumph": conqName,
        "T25/CHEST: Zabra's Raiments of Triumph": conqName,
        "T25/LEGS: Zabra's Pants of Triumph": conqName,
        // Disc Priest
        "T25/CHEST: Zabra's Raiments of Triumph": conqName,
    };

    const lootRange = sheet.getRange("A1:Z39");

    for (let i = 1; i <= lootRange.getNumRows(); i++) {
        const player = lootRange.getCell(i, 1).getValue();
        if (player !== "") {
            for (let j = 2; j <= lootRange.getNumColumns(); j++) {
                const item = lootRange.getCell(i, j).getValue();
                if (item !== "" && tierMap[item]) {
                    lootRange.getCell(i, j).setValue(tierMap[item]);
                }
            }
        }
    }
}

function organizeLoot() {
    const activeSs = SpreadsheetApp.getActiveSpreadsheet();
    const lootSheetRaw = "TOGC Loot";
    const sheet = activeSs.getSheetByName(lootSheetRaw);

    const lootRange = sheet.getRange("A1:Z39");
    const loot = {};
    for (let i = 1; i <= lootRange.getNumRows(); i++) {
        const player = lootRange.getCell(i, 1).getValue();
        if (player !== "") {
            for (let j = 2; j <= lootRange.getNumColumns(); j++) {
                const item = lootRange.getCell(i, j).getValue();
                if (item !== "") {
                    if (!Array.isArray(loot[item])) {
                        loot[item] = [];
                    }

                    if (
                        typeof loot[item].find((p) => p === player) ===
                        "undefined"
                    ) {
                        loot[item].push(player);
                    }
                }
            }
        }
    }

    const items = [];
    for (const item in loot) {
        items.push(item);
    }

    items.sort();
    console.log(items);

    const offset = 40;
    const headers = sheet.getRange("A40:A300");
    headers.clearContent();
    const outputRange = sheet.getRange("B40:L300");
    outputRange.clearContent();
    outputRange.clearFormat();

    items.forEach((item, itemIndex) => {
        loot[item].sort();
        const itemOffset = itemIndex + offset;
        const itemData = [[item, ...loot[item]]];

        const baseCode = "A".charCodeAt(0);
        const newCode = baseCode + itemData[0].length - 1;
        const offsetLetter = String.fromCharCode(newCode);

        const writeRangeRef = `A${itemOffset}:${offsetLetter}${itemOffset}`;
        const writeRange = sheet.getRange(writeRangeRef);
        console.log(writeRangeRef, itemData);
        writeRange.setValues(itemData);
    });
}

function splitOne() {
    analyzeLoot(["D16:G18", "D20:G30"], "A40:Z200", "B120:D195");
}

function splitTwo() {
    analyzeLoot(["K16:N18", "K20:N30"], "A40:Z200", "I120:K195");
}

function splitThree() {
    analyzeLoot(["R16:N18", "R20:U30"], "A40:Z200", "P120:R195");
}

function splitFour() {
    analyzeLoot(["D45:G47", "D49:G59"], "A40:Z200", "B199:D300");
}

function splitFive() {
    analyzeLoot(["K45:N47", "K49:N59"], "A40:Z200", "I199:K300");
}

function splitSix() {
    analyzeLoot(["R45:N47", "R49:U59"], "A40:Z200", "P199:R300");
}

function analyzeLoot(rosterRangesRaw, lootRangeRaw, outputRangeRaw) {
    const activeSs = SpreadsheetApp.getActiveSpreadsheet();

    const inputSheetRaw = "8/15 Roster";
    const inputSheet = activeSs.getSheetByName(inputSheetRaw);

    const lootSheetRaw = "TOGC Loot";
    const lootSheet = activeSs.getSheetByName(lootSheetRaw);

    const n25mPrefixes = ["T25/", "U25/"];
    const n10Prefixes = ["T10/"];

    // Split 1
    const s1_25m_rosterRanges = rosterRangesRaw.map((r) =>
        inputSheet.getRange(r)
    );

    const s1_25m_lootRange = lootSheet.getRange(lootRangeRaw);

    const s1_25m_outputRange = inputSheet.getRange(outputRangeRaw);

    scanForLoot(
        s1_25m_rosterRanges,
        s1_25m_lootRange,
        n25mPrefixes,
        s1_25m_outputRange
    );
}

function scanForLoot(rosterRanges, lootRange, lootPrefixes, outputRange) {
    const roster = [];
    rosterRanges.forEach((range) => {
        for (let i = 1; i <= range.getNumRows(); i++) {
            for (let j = 1; j <= range.getNumColumns(); j++) {
                const player = range.getCell(i, j).getValue();
                if (!roster.includes(player) && player != "") {
                    roster.push(player);
                }
            }
        }
    });

    const loot = {};
    for (let i = 1; i <= lootRange.getNumRows(); i++) {
        const item = lootRange.getCell(i, 1).getValue();
        if (lootPrefixes.find((prefix) => item.includes(prefix))) {
            loot[item] = [];
            for (let j = 2; j <= lootRange.getNumColumns(); j++) {
                const player = lootRange.getCell(i, j).getValue();
                if (roster.includes(player)) {
                    loot[item].push(player);
                }
            }
        }
    }

    console.log(loot);

    const lootArr = [];
    for (const [key, value] of Object.entries(loot)) {
        let name = key;
        const regex = /^\S* /i;
        const trimmedName = name.replace(regex, "");

        lootArr.push({ item: trimmedName, players: value.sort() });
    }

    console.log(lootArr);

    lootArr.sort((a, b) => {
        if (a.item < b.item) {
            return -1;
        }

        if (a.item > b.item) {
            return 1;
        }

        return 0;
    });

    const newLoot = lootArr.map((loot) => [
        loot.item,
        loot.players.join(", "),
        loot.players.length,
    ]);

    console.log(newLoot.length);
    const diff = outputRange.getNumRows() - newLoot.length;
    console.log(diff);
    if (diff > 0) {
        for (let i = 0; i < diff; i++) {
            newLoot.push(["", "", ""]);
        }
    }

    console.log(newLoot);
    console.log(newLoot.length);

    outputRange.clearContent();
    outputRange.clearFormat();
    outputRange.setValues(newLoot);
}

// Survey
function nameOverride(name) {
    const nameMap = {
        ["Bigdumbdkk"]: "Goldzz",
        ["Owlcapwns/Kidzbopp"]: "Kidzbopp",
        ["toughf"]: "Toughfclass",
    };

    return typeof nameMap[name] === "string" ? nameMap[name] : name;
}

function analyzeSurvey() {
    const activeSs = SpreadsheetApp.getActiveSpreadsheet();

    const lootSheetRaw = "Final ICC PTR Week";
    const sheet = activeSs.getSheetByName(lootSheetRaw);
    const surveyrange = sheet.getRange("A2:H52");

    const data = {};

    for (let row = 1; row <= surveyrange.getNumRows(); row++) {
        const timestamp = surveyrange.getCell(row, 1).getValue();
        const player = surveyrange.getCell(row, 2).getValue();
        if (player != "" && timestamp != "") {
            const name = nameOverride(player);
            const mainSurvey = surveyrange.getCell(row, 3).getValue();
            const ptrNotes = surveyrange.getCell(row, 4).getValue();
            const splitNotes = surveyrange.getCell(row, 5).getValue();
            const tuesNotes = surveyrange.getCell(row, 6).getValue();
            const wedsNotes = surveyrange.getCell(row, 7).getValue();
            const thursNotes = surveyrange.getCell(row, 8).getValue();

            const playerObj = {
                name,
                timestamp,
                player,
                mainSurvey,
                ptrNotes,
                splitNotes,
                tuesNotes,
                wedsNotes,
                thursNotes,
            };

            if (typeof data[name] === "object") {
                // Do Timestamp Comparison
                data[name] = playerObj;
            } else {
                data[name] = playerObj;
            }
        }
    }
    const dataArr = Object.values(data);
    console.log(data);

    const determineDay = (dayKey, mainSurvey, dayNotes) => {
        const available = mainSurvey.includes(dayKey);

        if (available) {
            if (dayNotes.includes("Absent")) {
                return "Conflict";
            } else if (dayNotes.includes("5:00 PM")) {
                return "5:00 PM - 2:00 AM";
            } else if (dayNotes.includes("6:00 PM")) {
                return "6:00 PM - 2:00 AM";
            } else if (dayNotes.includes("7:00 PM")) {
                return "7:00 PM - 2:00 AM";
            } else {
                return "8:00 PM - 2:00 AM";
            }
        } else if (!dayNotes.includes("Absent")) {
            return "Conflict";
        } else {
            return "Absent";
        }
    };

    const finalDataArr = dataArr
        .map((player) => ({
            ...player,
            tuesFinal: determineDay(
                "PTR - Tuesday, Sept 26th  (8:00 PM - 2:00 AM)",
                player.mainSurvey,
                player.tuesNotes
            ),
            wedsFinal: determineDay(
                "PTR - Wednesday, Sept 27th  (8:00 PM - 2:00 AM)",
                player.mainSurvey,
                player.wedsNotes
            ),
            thursFinal: determineDay(
                "PTR - Thursday, Sept 28th  (8:00 PM - 2:00 AM)",
                player.mainSurvey,
                player.thursNotes
            ),
            friFinal: player.mainSurvey.includes("Friday") ? "Yes" : "No",
            satFinal: player.mainSurvey.includes("Saturday") ? "Yes" : "No",
            sunFinal: player.mainSurvey.includes("Sunday") ? "Yes" : "No",
        }))
        .sort((a, b) => {
            if (a.name !== b.name) {
                if (a.name > b.name) {
                    return 1;
                } else {
                    return -1;
                }
            }
            return 0;
        });
    console.log(finalDataArr);

    const viewSheetRaw = "Final ICC PTR View";
    const viewSheet = activeSs.getSheetByName(viewSheetRaw);
    const viewRange = viewSheet.getRange("A2:H52");

    viewRange.clearContent();

    const offset = 2;
    finalDataArr.forEach((player, playerIndex) => {
        const playerData = [
            [
                player.name,
                player.tuesFinal,
                player.wedsFinal,
                player.thursFinal,
                player.friFinal,
                player.satFinal,
                player.sunFinal,
            ],
        ];
        const playerOffset = playerIndex + offset;

        const baseCode = "A".charCodeAt(0);
        const newCode = baseCode + playerData[0].length - 1;
        const offsetLetter = String.fromCharCode(newCode);

        const writeRangeRef = `A${playerOffset}:${offsetLetter}${playerOffset}`;
        const writeRange = viewSheet.getRange(writeRangeRef);
        console.log(writeRangeRef, playerData);
        writeRange.setValues(playerData);
    });
}

function analyzeDay1Survey() {
    const activeSs = SpreadsheetApp.getActiveSpreadsheet();

    const day1SheetRaw = "ICC Week Availability";
    const sheet = activeSs.getSheetByName(day1SheetRaw);
    const surveyrange = sheet.getRange("A2:H52");

    const data = {};

    for (let row = 1; row <= surveyrange.getNumRows(); row++) {
        const timestamp = surveyrange.getCell(row, 1).getValue();
        const player = surveyrange.getCell(row, 2).getValue();
        if (player != "" && timestamp != "") {
            const name = nameOverride(player);
            const mainSurvey = surveyrange.getCell(row, 3).getValue();
            const dayOneStart = surveyrange.getCell(row, 4).getValue();

            const playerObj = {
                name,
                timestamp,
                player,
                mainSurvey,
                dayOneStart,
            };

            if (typeof data[name] === "object") {
                // Do Timestamp Comparison
                data[name] = playerObj;
            } else {
                data[name] = playerObj;
            }
        }
    }
    const dataArr = Object.values(data);
    console.log(data);

    const availableForDay = (mainSurvey, key) => {
        return mainSurvey.includes(key) ? "Yes" : "No";
    };

    const dayOneCheck = (mainSurvey, key, dayOneStart) => {
        if (mainSurvey.includes(key)) {
            if (dayOneStart.includes("3:00")) {
                return "3:00";
            } else if (dayOneStart.includes("4:00")) {
                return "4:00";
            } else if (dayOneStart.includes("5:00")) {
                return "5:00";
            } else if (dayOneStart.includes("6:00")) {
                return "6:00";
            } else if (dayOneStart.includes("7:00")) {
                return "7:00";
            } else if (dayOneStart.includes("8:00")) {
                return "8:00";
            }
        } else {
            return "Absent";
        }
    };

    const finalDataArr = dataArr
        .map((player) => ({
            ...player,
            tuesFinal: availableForDay(player.mainSurvey, "Tuesday"),
            wedsFinal: availableForDay(player.mainSurvey, "Wednesday"),
            thursFinal: dayOneCheck(
                player.mainSurvey,
                "Thursday",
                player.dayOneStart
            ),
            friFinal: availableForDay(player.mainSurvey, "Friday"),
            monFinal: availableForDay(player.mainSurvey, "Monday"),
        }))
        .sort((a, b) => {
            if (a.name !== b.name) {
                if (a.name > b.name) {
                    return 1;
                } else {
                    return -1;
                }
            }
            return 0;
        });
    console.log(finalDataArr);

    const viewSheetRaw = "ICC Week One View";
    const viewSheet = activeSs.getSheetByName(viewSheetRaw);
    const viewRange = viewSheet.getRange("A2:H52");

    viewRange.clearContent();

    const offset = 2;
    finalDataArr.forEach((player, playerIndex) => {
        const playerData = [
            [
                player.name,
                player.tuesFinal,
                player.wedsFinal,
                player.thursFinal,
                player.friFinal,
                player.monFinal,
            ],
        ];
        const playerOffset = playerIndex + offset;

        const baseCode = "A".charCodeAt(0);
        const newCode = baseCode + playerData[0].length - 1;
        const offsetLetter = String.fromCharCode(newCode);

        const writeRangeRef = `A${playerOffset}:${offsetLetter}${playerOffset}`;
        const writeRange = viewSheet.getRange(writeRangeRef);
        console.log(writeRangeRef, playerData);
        writeRange.setValues(playerData);
    });
}

function analyzeClassRepData() {
    const activeSs = SpreadsheetApp.getActiveSpreadsheet();
    const day1SheetRaw = "Class Rep Data ICC";
    const sheet = activeSs.getSheetByName(day1SheetRaw);
    const dataRange = sheet.getRange("A2:H361");

    const data = {};
    for (let row = 1; row <= dataRange.getNumRows(); row++) {
        const itemName = dataRange.getCell(row, 5).getValue().trim();
        const dpsGainStr = dataRange.getCell(row, 6).getValue();
        const spec = dataRange.getCell(row, 7).getValue();

        const dpsGain = Number.parseInt(dpsGainStr);

        const item = {
            itemName,
            dpsGain,
            spec,
        };

        if (typeof data[itemName] === "undefined") {
            data[itemName] = item;
        } else if (data[itemName].dpsGain < dpsGain) {
            data[itemName] = item;
        }
    }

    console.log(data);
    const dataArr = [];
    for (const [key, value] of Object.entries(data)) {
        dataArr.push(value);
    }
    const finalDataArr = dataArr.sort((a, b) => {
        if (a.itemName !== b.itemName) {
            if (a.itemName > b.itemName) {
                return 1;
            } else {
                return -1;
            }
        }
        return 0;
    });

    const viewSheetRaw = "Optimized Class Rep Data";
    const viewSheet = activeSs.getSheetByName(viewSheetRaw);
    const viewRange = viewSheet.getRange("A2:C361");

    viewRange.clearContent();

    const offset = 2;
    finalDataArr.forEach((item, itemIndex) => {
        const itemData = [[item.itemName, item.dpsGain, item.spec]];
        const itemOffset = itemIndex + offset;

        const baseCode = "A".charCodeAt(0);
        const newCode = baseCode + itemData[0].length - 1;
        const offsetLetter = String.fromCharCode(newCode);

        const writeRangeRef = `A${itemOffset}:${offsetLetter}${itemOffset}`;
        const writeRange = viewSheet.getRange(writeRangeRef);
        console.log(writeRangeRef, itemData);
        writeRange.setValues(itemData);
    });
}

function duplicateChecker() {
    const activeSs = SpreadsheetApp.getActiveSpreadsheet();
    const day1SheetRaw = "12/5 Rosters";
    const sheet = activeSs.getSheetByName(day1SheetRaw);

    const names = {};
    const values = ["D16:G30", "K16:N30", "R16:U30", "D45:G59", "K45:N59"]
        .map((range) => sheet.getRange(range))
        .forEach((range) => {
            for (let row = 1; row <= range.getNumRows(); row++) {
                for (let col = 1; col <= range.getNumColumns(); col++) {
                    const name = range.getCell(row, col).getValue().trim();

                    if (name && name.length > 0) {
                        if (typeof names[name] !== "undefined") {
                            names[name]++;
                        } else {
                            names[name] = 1;
                        }
                    }
                }
            }
        });

    const exclusions = ["Physical DPS", "Caster DPS", "Stormyeyes"];
    for (const [key, value] of Object.entries(names)) {
        if (value > 1 && !exclusions.includes(key)) {
            console.log(`${key}: ${value}`);
        }
    }
}
