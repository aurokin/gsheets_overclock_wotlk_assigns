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
    analyzeLoot(["D45:G47", "D49:G59"], "A40:Z200", "B198:D300");
}

function splitFive() {
    analyzeLoot(["K45:N47", "K49:N59"], "A40:Z200", "I198:K300");
}

function splitSix() {
    analyzeLoot(["R45:N47", "R49:U59"], "A40:Z200", "P198:R300");
}

function analyzeLoot(rosterRangesRaw, lootRangeRaw, outputRangeRaw) {
    const activeSs = SpreadsheetApp.getActiveSpreadsheet();

    const inputSheetRaw = "7/18 Roster";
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
