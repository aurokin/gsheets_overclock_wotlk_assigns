const isOverclock = true;
const discordUrl = isOverclock
    ? "https://discord.com/api/webhooks/1151402937390739476/wEiB6pHPImQO5JxkGZlipp_YrimZ8Z-DIm8pJkvfRFMsATLoVDBgNhuMPNQkMBtLt-9f"
    : "https://discord.com/api/webhooks/1078815980437901333/-5AD0V3CFu7x4hwvPzUR85cZ8SPfA9iVyx1nu5M8GEvd5AwygngkBl1yZzckpLneoXwV";

const ranges = {
    // Lord Marrowgar
    [845]: {
        base: {
            letter: "B",
            number: 8,
        },
        bonestorm: {
            startLetter: 0,
            startNumber: 6,
            endLetter: 5,
            endNumber: 8,
        },
        markers: {
            startLetter: 0,
            startNumber: 10,
            endLetter: 5,
            endNumber: 11,
        },
        soulstones: {
            startLetter: 0,
            startNumber: 13,
            endLetter: 5,
            endNumber: 16,
        },
        endingMsgs: {
            startLetter: 0,
            startNumber: 18,
            endLetter: 5,
            endNumber: 20,
        },
    },
    // Lady Deathwhisprer
    [846]: {
        base: {
            letter: "J",
            number: 8,
        },
        frostboltVolley: {
            startLetter: 0,
            startNumber: 14,
            endLetter: 5,
            endNumber: 16,
        },
        markers: {
            startLetter: 0,
            startNumber: 18,
            endLetter: 5,
            endNumber: 19,
        },
        soulstones: {
            startLetter: 0,
            startNumber: 21,
            endLetter: 5,
            endNumber: 24,
        },
        endingMsgs: {
            startLetter: 0,
            startNumber: 26,
            endLetter: 5,
            endNumber: 28,
        },
    },
    // Gunship
    [847]: {
        base: {
            letter: "R",
            number: 8,
        },
        markers: {
            startLetter: 0,
            startNumber: 11,
            endLetter: 5,
            endNumber: 12,
        },
        soulstones: {
            startLetter: 0,
            startNumber: 14,
            endLetter: 5,
            endNumber: 17,
        },
        endingMsgs: {
            startLetter: 0,
            startNumber: 19,
            endLetter: 5,
            endNumber: 21,
        },
    },
    // Saurfang
    [848]: {
        base: {
            letter: "B",
            number: 45,
        },
        markers: {
            startLetter: 0,
            startNumber: 21,
            endLetter: 5,
            endNumber: 22,
        },
        soulstones: {
            startLetter: 0,
            startNumber: 24,
            endLetter: 5,
            endNumber: 27,
        },
        endingMsgs: {
            startLetter: 0,
            startNumber: 29,
            endLetter: 5,
            endNumber: 31,
        },
    },
    // Festergut
    [849]: {
        base: {
            letter: "J",
            number: 45,
        },
        markers: {
            startLetter: 0,
            startNumber: 17,
            endLetter: 5,
            endNumber: 18,
        },
        soulstones: {
            startLetter: 0,
            startNumber: 20,
            endLetter: 5,
            endNumber: 23,
        },
        endingMsgs: {
            startLetter: 0,
            startNumber: 25,
            endLetter: 5,
            endNumber: 27,
        },
    },
    // Rotface
    [850]: {
        base: {
            letter: "R",
            number: 45,
        },
        markers: {
            startLetter: 0,
            startNumber: 10,
            endLetter: 5,
            endNumber: 11,
        },
        soulstones: {
            startLetter: 0,
            startNumber: 13,
            endLetter: 5,
            endNumber: 16,
        },
        endingMsgs: {
            startLetter: 0,
            startNumber: 18,
            endLetter: 5,
            endNumber: 20,
        },
    },
    // Putricide
    [851]: {
        base: {
            letter: "B",
            number: 90,
        },
        markers: {
            startLetter: 0,
            startNumber: 15,
            endLetter: 5,
            endNumber: 16,
        },
        soulstones: {
            startLetter: 0,
            startNumber: 18,
            endLetter: 5,
            endNumber: 20,
        },
        endingMsgs: {
            startLetter: 0,
            startNumber: 22,
            endLetter: 5,
            endNumber: 24,
        },
    },
    // Council
    [852]: {
        base: {
            letter: "J",
            number: 90,
        },
        markers: {
            startLetter: 0,
            startNumber: 23,
            endLetter: 5,
            endNumber: 24,
        },
        soulstones: {
            startLetter: 0,
            startNumber: 26,
            endLetter: 5,
            endNumber: 29,
        },
        endingMsgs: {
            startLetter: 0,
            startNumber: 31,
            endLetter: 5,
            endNumber: 33,
        },
    },
    // Blood Queen Lana'thel
    [853]: {
        base: {
            letter: "R",
            number: 90,
        },
        markers: {
            startLetter: 0,
            startNumber: 37,
            endLetter: 5,
            endNumber: 38,
        },
        soulstones: {
            startLetter: 0,
            startNumber: 40,
            endLetter: 5,
            endNumber: 43,
        },
        endingMsgs: {
            startLetter: 0,
            startNumber: 45,
            endLetter: 5,
            endNumber: 47,
        },
    },
    // Dreamwalker
    [854]: {
        base: {
            letter: "B",
            number: 147,
        },
        markers: {
            startLetter: 0,
            startNumber: 11,
            endLetter: 5,
            endNumber: 12,
        },
        soulstones: {
            startLetter: 0,
            startNumber: 14,
            endLetter: 5,
            endNumber: 17,
        },
        endingMsgs: {
            startLetter: 0,
            startNumber: 19,
            endLetter: 5,
            endNumber: 21,
        },
    },
    // Sindragosa
    [855]: {
        base: {
            letter: "J",
            number: 147,
        },
        markers: {
            startLetter: 0,
            startNumber: 26,
            endLetter: 5,
            endNumber: 27,
        },
        soulstones: {
            startLetter: 0,
            startNumber: 29,
            endLetter: 5,
            endNumber: 32,
        },
        endingMsgs: {
            startLetter: 0,
            startNumber: 34,
            endLetter: 5,
            endNumber: 36,
        },
    },
    // Lich King
    [856]: {
        base: {
            letter: "R",
            number: 147,
        },
        markers: {
            startLetter: 0,
            startNumber: 35,
            endLetter: 5,
            endNumber: 36,
        },
        soulstones: {
            startLetter: 0,
            startNumber: 38,
            endLetter: 5,
            endNumber: 41,
        },
        endingMsgs: {
            startLetter: 0,
            startNumber: 43,
            endLetter: 5,
            endNumber: 45,
        },
    },
};

function addLetter(baseLetter, offset) {
    const baseCode = baseLetter.charCodeAt(0);
    const newCode = baseCode + offset;
    return String.fromCharCode(newCode);
}

function parseRange(data) {
    const base = data.base;
    const range = {};
    for (const property in data) {
        if (property !== "base") {
            const currentData = data[property];
            const startRange = `${addLetter(
                base.letter,
                currentData.startLetter
            )}${base.number + currentData.startNumber}`;
            let endRange = null;

            if (
                currentData.endLetter !== null &&
                currentData.endNumber !== null
            ) {
                endRange = `${addLetter(base.letter, currentData.endLetter)}${
                    base.number + currentData.endNumber
                }`;
            }

            if (endRange !== null) {
                range[property] = `${startRange}:${endRange}`;
            } else {
                range[property] = startRange;
            }
        }
    }
    return range;
}

async function exportICCAssigns() {
    const data = {};
    const sheet = SpreadsheetApp.getActiveSheet();

    console.log("Starting ICC Processing");

    console.log("Building General");
    const generalData = general(sheet);

    console.log("Starting Marrowgar Processing");
    const marrowgarEId = 845;
    const marrowgarRange = parseRange(ranges[marrowgarEId]);
    const marrowgarData = marrowgar(sheet, marrowgarRange);
    data[marrowgarEId] = marrowgarData;
    console.log("Finished Marrowgar Processing");

    console.log("Starting Lady Deathwhisprer Processing");
    const deathwhisprerEId = 846;
    const deathwhisprerRange = parseRange(ranges[deathwhisprerEId]);
    const deathwhisprerData = deathwhisprer(sheet, deathwhisprerRange);
    data[deathwhisprerEId] = deathwhisprerData;
    console.log("Finished Lady Deathwhisprer Processing");

    console.log("Starting Gunship Processing");
    const gunshipEId = 847;
    const gunshipRange = parseRange(ranges[gunshipEId]);
    const gunshipData = gunship(sheet, gunshipRange);
    data[gunshipEId] = gunshipData;
    console.log("Finished Gunship Processing");

    // console.log("Starting Saurfang Processing");
    // const saurfangEId = 848;
    // const saurfangRange = parseRange(ranges[saurfangEId]);
    // const saurfangData = saurfang(sheet, saurfangRange);
    // data[saurfangEId] = saurfangData;
    // console.log("Finished Saurfang Processing");

    // console.log("Starting Festergut Processing");
    // const festergutEId = 849;
    // const festergutRange = parseRange(ranges[festergutEId]);
    // const festergutData = festergut(sheet, festergutRange);
    // data[festergutEId] = festergutData;
    // console.log("Finished Festergut Processing");

    // console.log("Starting Rotface Processing");
    // const rotfaceEId = 850;
    // const rotfaceRange = parseRange(ranges[rotfaceEId]);
    // const rotfaceData = rotface(sheet, rotfaceRange);
    // data[rotfaceEId] = rotfaceData;
    // console.log("Finished Rotface Processing");

    // console.log("Starting Professor Putricide Processing");
    // const putricideEId = 851;
    // const putricideRange = parseRange(ranges[putricideEId]);
    // const putricideData = putricide(sheet, putricideRange);
    // data[putricideEId] = putricideData;
    // console.log("Finished Professor Putricide Processing");

    // console.log("Starting Blood Council Processing");
    // const councilEId = 852;
    // const councilRange = parseRange(ranges[councilEId]);
    // const councilData = council(sheet, councilRange);
    // data[councilEId] = councilData;
    // console.log("Finished Blood Council Processing");

    // console.log("Starting Lana'thel Processing");
    // const lanathelEId = 853;
    // const lanathelRange = parseRange(ranges[lanathelEId]);
    // const lanathelData = lanathel(sheet, lanathelRange);
    // data[lanathelEId] = lanathelData;
    // console.log("Finished Lana'thel Processing");

    // console.log("Starting Dreamwalker Processing");
    // const dreamwalkerEId = 854;
    // const dreamwalkerRange = parseRange(ranges[dreamwalkerEId]);
    // const dreamwalkerData = dreamwalker(sheet, dreamwalkerRange);
    // data[dreamwalkerEId] = dreamwalkerData;
    // console.log("Finished Dreamwalker Processing");

    // console.log("Starting Sindragosa Processing");
    // const sindragosaEId = 855;
    // const sindragosaRange = parseRange(ranges[sindragosaEId]);
    // const sindragosaData = sindragosa(sheet, sindragosaRange);
    // data[sindragosaEId] = sindragosaData;
    // console.log("Finished Sindragosa Processing");

    // console.log("Starting Lich King Processing");
    // const lichKingEId = 856;
    // const lichKingRange = parseRange(ranges[lichKingEId]);
    // const lichKingData = lichKing(sheet, lichKingRange);
    // data[lichKingEId] = lichKingData;
    // console.log("Finished Lich King Processing");

    console.log("Starting General Data Processing");
    for (const property in data) {
        data[property] = { ...data[property], general: generalData };
    }
    console.log("Finished General Data Processing");

    console.log("Stringify Data");
    const dataStr = JSON.stringify(data);
    console.log("Post To Paste-C");
    console.log(dataStr);
    const response = await postToPastebin(dataStr);
    if (response !== null) {
        console.log("Post To Discord");
        postMessageToDiscord(response);
    }
}

async function postToPastebin(message) {
    message = message || "Hello World!";

    var pastebinUrl = "https://paste.c-net.org/";

    var params = {
        headers: {},
        method: "POST",
        payload: message,
        muteHttpExceptions: true,
    };

    var response = await UrlFetchApp.fetch(pastebinUrl, params);

    if (response.getResponseCode() == 200) {
        const text = response.getContentText();
        const regex = /[:a-zA-Z/.-]*(?=<)/g;
        const urlArray = text.match(regex);
        const url = urlArray.find((a) => a !== "");
        return url;
    } else {
        return null;
    }
}

function postMessageToDiscord(message) {
    message = message || "Hello World!";
    var params = {
        method: "POST",
        payload: { content: message },
    };

    var response = UrlFetchApp.fetch(discordUrl, params);
}

const cooldownsMap = {
    ["Fire AM"]: 48947,
    ["Shad AM"]: 48943,
    ["Conc AM"]: 19746,
    ["Devo AM"]: 48942,
    ["Frost AM"]: 48945,
    ["AM"]: 31821,
    ["DSac"]: 64205,
    ["PSupp"]: 33206,
    ["GS"]: 47788,
    ["Wall"]: 498,
    ["Kick"]: 1766,
    ["Fear Ward"]: 6346,
    ["LStand"]: 12975,
    ["SWall"]: 871,
    ["HymnHope"]: 64901,
    ["HOJ"]: 10308,
    ["Barkskin"]: 22812,
    ["SI"]: 61336,
    ["HSac"]: 6940,
    ["BOP"]: 10278,
    ["DGrip"]: 49576,
    ["Deterrence"]: 19263,
    ["Dispersion"]: 47585,
    ["IBlock"]: 45438,
    ["IBF"]: 48792,
    ["VB"]: 55233,
    ["AMS"]: 48707,
};

const markersMap = {
    ["Star"]: 1,
    ["Circle"]: 2,
    ["Diamond"]: 3,
    ["Triangle"]: 4,
    ["Moon"]: 5,
    ["Square"]: 6,
    ["Cross"]: 7,
    ["Skull"]: 8,
};

function addLabelIfPresent(label, content, labels) {
    const value = content.filter((v) => v !== null && v !== "");
    if (value.length > 0) {
        labels.push({ label, value });
    }
}

function getCooldownId(id) {
    const cd = cooldownsMap[id];
    if (typeof cd === "undefined") {
        return 0;
    }

    return cd;
}

function getMarkerId(id) {
    for (const property in markersMap) {
        if (id.includes(property)) {
            return markersMap[property];
        }
    }

    return 0;
}

function getValuesFromRange(range) {
    const arr = [];
    for (let i = 1; i <= range.getNumRows(); i++) {
        for (let j = 1; j <= range.getNumColumns(); j++) {
            const v = range.getCell(i, j).getValue();
            if (typeof v == "string" && v != "") {
                arr.push(v);
            }
        }
    }

    return arr;
}

function parseAbility(range, index) {
    const abilityArr = [];
    const abilityCount = {};
    index.forEach((ind, i) => {
        const cell = range.getCell(ind.row, ind.column);
        const value = cell.getValue();
        const numberStr = value.replace("#", "");
        const number = parseInt(numberStr);
        const numberFloat = parseFloat(numberStr);

        if (typeof abilityCount[number] !== "undefined") {
            abilityCount[number].count++;
            abilityCount[number].indexs.push(i);

            if (number < numberFloat) {
                abilityCount[number].type = "CONSECUTIVE";
            } else {
                abilityCount[number].type = "CONCURRENT";
            }
        } else {
            abilityCount[number] = {
                count: 1,
                number: number,
                indexs: [i],
                type: "SINGLE",
            };
        }
    });

    for (const property in abilityCount) {
        const abilityProp = abilityCount[property];
        const assign = {
            number: abilityProp.number,
            count: abilityProp.count,
            type: abilityProp.type,
            cooldowns: [],
            phrase: "",
        };

        abilityProp.indexs.forEach((ind) => {
            const cellPointer = index[ind];
            const player = range
                .getCell(cellPointer.row, cellPointer.column + 1)
                .getValue();
            const cooldown = range
                .getCell(cellPointer.row, cellPointer.column + 2)
                .getValue();

            if (player == "SKIP" || player == "AVOID") {
                assign.phrase = player;
            } else {
                const cooldownId = getCooldownId(cooldown);
                assign.cooldowns.push({ player: player, cooldown: cooldownId });
            }
        });

        abilityArr.push(assign);
    }

    return abilityArr;
}

function parseMarkers(range, indexs) {
    const markers = {
        ["1"]: "",
        ["2"]: "",
        ["3"]: "",
        ["4"]: "",
        ["5"]: "",
        ["6"]: "",
        ["7"]: "",
        ["8"]: "",
    };

    indexs.forEach((ind) => {
        const markerIndex = ind.marker;
        const playerIndex = ind.player;

        const markerValue = range
            .getCell(markerIndex.row, markerIndex.column)
            .getValue();
        const marker = getMarkerId(markerValue);
        const player = range
            .getCell(playerIndex.row, playerIndex.column)
            .getValue();

        markers[marker] = player;
    });

    return markers;
}

function parseSoulstones(ssRange) {
    const soulstones = [];

    for (let i = 1; i <= ssRange.getNumRows(); i++) {
        const warlock = ssRange.getCell(i, 2).getValue();
        const target = ssRange.getCell(i, 3).getValue();

        if (warlock != "" && target != "") {
            soulstones.push({ warlock, target });
        } else {
            break;
        }
    }

    for (let i = 1; i <= ssRange.getNumRows(); i++) {
        const warlock = ssRange.getCell(i, 5).getValue();
        const target = ssRange.getCell(i, 6).getValue();

        if (warlock != "" && target != "") {
            soulstones.push({ warlock, target });
        } else {
            break;
        }
    }

    return soulstones;
}

function parseEndingMsgs(range) {
    const parseMsg = function (target, icon, msg) {
        if (target !== "" && icon !== "" && msg !== "") {
            return {
                target,
                icon,
                msg,
            };
        } else {
            return null;
        }
    };

    const endingMsgs = [];
    for (i = 1; i <= range.getNumRows(); i++) {
        endingMsgs.push(
            parseMsg(
                range.getCell(i, 1).getValue(),
                range.getCell(i, 2).getValue(),
                range.getCell(i, 3).getValue()
            )
        );
        endingMsgs.push(
            parseMsg(
                range.getCell(i, 4).getValue(),
                range.getCell(i, 5).getValue(),
                range.getCell(i, 6).getValue()
            )
        );
    }
    return endingMsgs.filter((endingMsg) => endingMsg !== null);
}

function parseSpecificCd(specifics, key, source, target, cooldown) {
    const cooldownId = getCooldownId(cooldown);
    if (source && target && cooldownId) {
        specifics[key] = {
            source,
            target,
            cooldown: cooldownId,
        };
    }
}

function general(sheet) {
    const automatorRange = sheet.getRange("AB2");
    const groupSwapRange = sheet.getRange("AB3");
    const dsacRange = sheet.getRange("X2:X5");
    const amRange = sheet.getRange("Z2:Z5");

    const automator = automatorRange.getCell(1, 1).getValue();
    const groupSwap = groupSwapRange.getCell(1, 1).getValue();

    const dsacRotation = [];
    for (let i = 1; i <= dsacRange.getNumRows(); i++) {
        const paladin = dsacRange.getCell(i, 1).getValue();
        if (paladin !== "") {
            dsacRotation.push(paladin);
        }
    }

    const amRotation = [];
    for (let i = 1; i <= amRange.getNumRows(); i++) {
        const paladin = amRange.getCell(i, 1).getValue();
        if (paladin !== "") {
            amRotation.push(paladin);
        }
    }

    return {
        automator,
        groupSwap,
        dsacRotation,
        amRotation,
    };
}

function marrowgar(sheet, marrowgarRange) {
    // Lord Marrowgar
    const labels = [];
    const specifics = {};
    const abilities = {};

    const markersRange = sheet.getRange(marrowgarRange.markers);
    const soulstonesRange = sheet.getRange(marrowgarRange.soulstones);
    const endingMsgsRange = sheet.getRange(marrowgarRange.endingMsgs);

    const bonestormRange = sheet.getRange(marrowgarRange.bonestorm);

    const markersIndex = [
        { marker: { row: 1, column: 1 }, player: { row: 1, column: 2 } },
        { marker: { row: 2, column: 1 }, player: { row: 2, column: 2 } },
        { marker: { row: 1, column: 3 }, player: { row: 1, column: 4 } },
        { marker: { row: 2, column: 3 }, player: { row: 2, column: 4 } },
        { marker: { row: 1, column: 5 }, player: { row: 1, column: 6 } },
        { marker: { row: 2, column: 5 }, player: { row: 2, column: 6 } },
    ];

    const bonestormId = 69076;
    const bonestormIndex = [
        { row: 1, column: 1 },
        { row: 2, column: 1 },
        { row: 3, column: 1 },
        { row: 1, column: 4 },
        { row: 2, column: 4 },
        { row: 3, column: 4 },
    ];
    const bonestormArr = parseAbility(bonestormRange, bonestormIndex);
    abilities[bonestormId] = bonestormArr;

    const markers = parseMarkers(markersRange, markersIndex);
    const soulstones = parseSoulstones(soulstonesRange);
    const endingMsgs = parseEndingMsgs(endingMsgsRange);

    return {
        labels,
        specifics,
        abilities,
        markers,
        soulstones,
        endingMsgs,
    };
}

function deathwhisprer(sheet, deathwhisprerRange) {
    // Lady Deathwhisprer
    const labels = [];
    const specifics = {};
    const abilities = {};

    const markersRange = sheet.getRange(deathwhisprerRange.markers);
    const soulstonesRange = sheet.getRange(deathwhisprerRange.soulstones);
    const endingMsgsRange = sheet.getRange(deathwhisprerRange.endingMsgs);

    const frostboltVolleyRange = sheet.getRange(
        deathwhisprerRange.frostboltVolley
    );

    const markersIndex = [
        { marker: { row: 1, column: 1 }, player: { row: 1, column: 2 } },
        { marker: { row: 2, column: 1 }, player: { row: 2, column: 2 } },
        { marker: { row: 1, column: 3 }, player: { row: 1, column: 4 } },
        { marker: { row: 2, column: 3 }, player: { row: 2, column: 4 } },
        { marker: { row: 1, column: 5 }, player: { row: 1, column: 6 } },
        { marker: { row: 2, column: 5 }, player: { row: 2, column: 6 } },
    ];

    const frostboltVolleyId = 72905;
    const frostboltVolleyIndex = [
        { row: 1, column: 1 },
        { row: 2, column: 1 },
        { row: 3, column: 1 },
        { row: 1, column: 4 },
        { row: 2, column: 4 },
        { row: 3, column: 4 },
    ];
    const frostboltVolleyArr = parseAbility(
        frostboltVolleyRange,
        frostboltVolleyIndex
    );
    abilities[frostboltVolleyId] = frostboltVolleyArr;

    const markers = parseMarkers(markersRange, markersIndex);
    const soulstones = parseSoulstones(soulstonesRange);
    const endingMsgs = parseEndingMsgs(endingMsgsRange);

    return {
        labels,
        specifics,
        abilities,
        markers,
        soulstones,
        endingMsgs,
    };
}

function gunship(sheet, gunshipRange) {
    // Gunship
    const labels = [];
    const specifics = {};
    const abilities = {};

    const markersRange = sheet.getRange(gunshipRange.markers);
    const soulstonesRange = sheet.getRange(gunshipRange.soulstones);
    const endingMsgsRange = sheet.getRange(gunshipRange.endingMsgs);

    const markersIndex = [
        { marker: { row: 1, column: 1 }, player: { row: 1, column: 2 } },
        { marker: { row: 2, column: 1 }, player: { row: 2, column: 2 } },
        { marker: { row: 1, column: 3 }, player: { row: 1, column: 4 } },
        { marker: { row: 2, column: 3 }, player: { row: 2, column: 4 } },
        { marker: { row: 1, column: 5 }, player: { row: 1, column: 6 } },
        { marker: { row: 2, column: 5 }, player: { row: 2, column: 6 } },
    ];

    const markers = parseMarkers(markersRange, markersIndex);
    const soulstones = parseSoulstones(soulstonesRange);
    const endingMsgs = parseEndingMsgs(endingMsgsRange);

    return {
        labels,
        specifics,
        abilities,
        markers,
        soulstones,
        endingMsgs,
    };
}

function saurfang(sheet, saurfangRange) {
    // Saurfang
    const labels = [];
    const specifics = {};
    const abilities = {};

    const markersRange = sheet.getRange(saurfangRange.markers);
    const soulstonesRange = sheet.getRange(saurfangRange.soulstones);
    const endingMsgsRange = sheet.getRange(saurfangRange.endingMsgs);

    const markersIndex = [
        { marker: { row: 1, column: 1 }, player: { row: 1, column: 2 } },
        { marker: { row: 2, column: 1 }, player: { row: 2, column: 2 } },
        { marker: { row: 1, column: 3 }, player: { row: 1, column: 4 } },
        { marker: { row: 2, column: 3 }, player: { row: 2, column: 4 } },
        { marker: { row: 1, column: 5 }, player: { row: 1, column: 6 } },
        { marker: { row: 2, column: 5 }, player: { row: 2, column: 6 } },
    ];

    const markers = parseMarkers(markersRange, markersIndex);
    const soulstones = parseSoulstones(soulstonesRange);
    const endingMsgs = parseEndingMsgs(endingMsgsRange);

    return {
        labels,
        specifics,
        abilities,
        markers,
        soulstones,
        endingMsgs,
    };
}

function festergut(sheet, festergutRange) {
    // Festergut
    const labels = [];
    const specifics = {};
    const abilities = {};

    const markersRange = sheet.getRange(festergutRange.markers);
    const soulstonesRange = sheet.getRange(festergutRange.soulstones);
    const endingMsgsRange = sheet.getRange(festergutRange.endingMsgs);

    const markersIndex = [
        { marker: { row: 1, column: 1 }, player: { row: 1, column: 2 } },
        { marker: { row: 2, column: 1 }, player: { row: 2, column: 2 } },
        { marker: { row: 1, column: 3 }, player: { row: 1, column: 4 } },
        { marker: { row: 2, column: 3 }, player: { row: 2, column: 4 } },
        { marker: { row: 1, column: 5 }, player: { row: 1, column: 6 } },
        { marker: { row: 2, column: 5 }, player: { row: 2, column: 6 } },
    ];

    const markers = parseMarkers(markersRange, markersIndex);
    const soulstones = parseSoulstones(soulstonesRange);
    const endingMsgs = parseEndingMsgs(endingMsgsRange);

    return {
        labels,
        specifics,
        abilities,
        markers,
        soulstones,
        endingMsgs,
    };
}

function rotface(sheet, rotfaceRange) {
    // Rotface
    const labels = [];
    const specifics = {};
    const abilities = {};

    const markersRange = sheet.getRange(rotfaceRange.markers);
    const soulstonesRange = sheet.getRange(rotfaceRange.soulstones);
    const endingMsgsRange = sheet.getRange(rotfaceRange.endingMsgs);

    const markersIndex = [
        { marker: { row: 1, column: 1 }, player: { row: 1, column: 2 } },
        { marker: { row: 2, column: 1 }, player: { row: 2, column: 2 } },
        { marker: { row: 1, column: 3 }, player: { row: 1, column: 4 } },
        { marker: { row: 2, column: 3 }, player: { row: 2, column: 4 } },
        { marker: { row: 1, column: 5 }, player: { row: 1, column: 6 } },
        { marker: { row: 2, column: 5 }, player: { row: 2, column: 6 } },
    ];

    const markers = parseMarkers(markersRange, markersIndex);
    const soulstones = parseSoulstones(soulstonesRange);
    const endingMsgs = parseEndingMsgs(endingMsgsRange);

    return {
        labels,
        specifics,
        abilities,
        markers,
        soulstones,
        endingMsgs,
    };
}

function putricide(sheet, putricideRange) {
    // Putricide
    const labels = [];
    const specifics = {};
    const abilities = {};

    const markersRange = sheet.getRange(putricideRange.markers);
    const soulstonesRange = sheet.getRange(putricideRange.soulstones);
    const endingMsgsRange = sheet.getRange(putricideRange.endingMsgs);

    const markersIndex = [
        { marker: { row: 1, column: 1 }, player: { row: 1, column: 2 } },
        { marker: { row: 2, column: 1 }, player: { row: 2, column: 2 } },
        { marker: { row: 1, column: 3 }, player: { row: 1, column: 4 } },
        { marker: { row: 2, column: 3 }, player: { row: 2, column: 4 } },
        { marker: { row: 1, column: 5 }, player: { row: 1, column: 6 } },
        { marker: { row: 2, column: 5 }, player: { row: 2, column: 6 } },
    ];

    const markers = parseMarkers(markersRange, markersIndex);
    const soulstones = parseSoulstones(soulstonesRange);
    const endingMsgs = parseEndingMsgs(endingMsgsRange);

    return {
        labels,
        specifics,
        abilities,
        markers,
        soulstones,
        endingMsgs,
    };
}

function council(sheet, councilRange) {
    // Council
    const labels = [];
    const specifics = {};
    const abilities = {};

    const markersRange = sheet.getRange(councilRange.markers);
    const soulstonesRange = sheet.getRange(councilRange.soulstones);
    const endingMsgsRange = sheet.getRange(councilRange.endingMsgs);

    const markersIndex = [
        { marker: { row: 1, column: 1 }, player: { row: 1, column: 2 } },
        { marker: { row: 2, column: 1 }, player: { row: 2, column: 2 } },
        { marker: { row: 1, column: 3 }, player: { row: 1, column: 4 } },
        { marker: { row: 2, column: 3 }, player: { row: 2, column: 4 } },
        { marker: { row: 1, column: 5 }, player: { row: 1, column: 6 } },
        { marker: { row: 2, column: 5 }, player: { row: 2, column: 6 } },
    ];

    const markers = parseMarkers(markersRange, markersIndex);
    const soulstones = parseSoulstones(soulstonesRange);
    const endingMsgs = parseEndingMsgs(endingMsgsRange);

    return {
        labels,
        specifics,
        abilities,
        markers,
        soulstones,
        endingMsgs,
    };
}

function lanathel(sheet, lanathelRange) {
    // Blood Queen Lana'thel
    const labels = [];
    const specifics = {};
    const abilities = {};

    const markersRange = sheet.getRange(lanathelRange.markers);
    const soulstonesRange = sheet.getRange(lanathelRange.soulstones);
    const endingMsgsRange = sheet.getRange(lanathelRange.endingMsgs);

    const markersIndex = [
        { marker: { row: 1, column: 1 }, player: { row: 1, column: 2 } },
        { marker: { row: 2, column: 1 }, player: { row: 2, column: 2 } },
        { marker: { row: 1, column: 3 }, player: { row: 1, column: 4 } },
        { marker: { row: 2, column: 3 }, player: { row: 2, column: 4 } },
        { marker: { row: 1, column: 5 }, player: { row: 1, column: 6 } },
        { marker: { row: 2, column: 5 }, player: { row: 2, column: 6 } },
    ];

    const markers = parseMarkers(markersRange, markersIndex);
    const soulstones = parseSoulstones(soulstonesRange);
    const endingMsgs = parseEndingMsgs(endingMsgsRange);

    return {
        labels,
        specifics,
        abilities,
        markers,
        soulstones,
        endingMsgs,
    };
}

function dreamwalker(sheet, dreamwalkerRange) {
    // Dreamwalker
    const labels = [];
    const specifics = {};
    const abilities = {};

    const markersRange = sheet.getRange(dreamwalkerRange.markers);
    const soulstonesRange = sheet.getRange(dreamwalkerRange.soulstones);
    const endingMsgsRange = sheet.getRange(dreamwalkerRange.endingMsgs);

    const markersIndex = [
        { marker: { row: 1, column: 1 }, player: { row: 1, column: 2 } },
        { marker: { row: 2, column: 1 }, player: { row: 2, column: 2 } },
        { marker: { row: 1, column: 3 }, player: { row: 1, column: 4 } },
        { marker: { row: 2, column: 3 }, player: { row: 2, column: 4 } },
        { marker: { row: 1, column: 5 }, player: { row: 1, column: 6 } },
        { marker: { row: 2, column: 5 }, player: { row: 2, column: 6 } },
    ];

    const markers = parseMarkers(markersRange, markersIndex);
    const soulstones = parseSoulstones(soulstonesRange);
    const endingMsgs = parseEndingMsgs(endingMsgsRange);

    return {
        labels,
        specifics,
        abilities,
        markers,
        soulstones,
        endingMsgs,
    };
}

function sindragosa(sheet, sindragosaRange) {
    // Sindragosa
    const labels = [];
    const specifics = {};
    const abilities = {};

    const markersRange = sheet.getRange(sindragosaRange.markers);
    const soulstonesRange = sheet.getRange(sindragosaRange.soulstones);
    const endingMsgsRange = sheet.getRange(sindragosaRange.endingMsgs);

    const markersIndex = [
        { marker: { row: 1, column: 1 }, player: { row: 1, column: 2 } },
        { marker: { row: 2, column: 1 }, player: { row: 2, column: 2 } },
        { marker: { row: 1, column: 3 }, player: { row: 1, column: 4 } },
        { marker: { row: 2, column: 3 }, player: { row: 2, column: 4 } },
        { marker: { row: 1, column: 5 }, player: { row: 1, column: 6 } },
        { marker: { row: 2, column: 5 }, player: { row: 2, column: 6 } },
    ];

    const markers = parseMarkers(markersRange, markersIndex);
    const soulstones = parseSoulstones(soulstonesRange);
    const endingMsgs = parseEndingMsgs(endingMsgsRange);

    return {
        labels,
        specifics,
        abilities,
        markers,
        soulstones,
        endingMsgs,
    };
}

function lichKing(sheet, lichKingRange) {
    // Lich King
    const labels = [];
    const specifics = {};
    const abilities = {};

    const markersRange = sheet.getRange(lichKingRange.markers);
    const soulstonesRange = sheet.getRange(lichKingRange.soulstones);
    const endingMsgsRange = sheet.getRange(lichKingRange.endingMsgs);

    const markersIndex = [
        { marker: { row: 1, column: 1 }, player: { row: 1, column: 2 } },
        { marker: { row: 2, column: 1 }, player: { row: 2, column: 2 } },
        { marker: { row: 1, column: 3 }, player: { row: 1, column: 4 } },
        { marker: { row: 2, column: 3 }, player: { row: 2, column: 4 } },
        { marker: { row: 1, column: 5 }, player: { row: 1, column: 6 } },
        { marker: { row: 2, column: 5 }, player: { row: 2, column: 6 } },
    ];

    const markers = parseMarkers(markersRange, markersIndex);
    const soulstones = parseSoulstones(soulstonesRange);
    const endingMsgs = parseEndingMsgs(endingMsgsRange);

    return {
        labels,
        specifics,
        abilities,
        markers,
        soulstones,
        endingMsgs,
    };
}

function exportRaidMRT() {
    const sheet = SpreadsheetApp.getActiveSheet();

    const range = sheet.getRange("B2:F6");

    const mrt = [];
    for (let i = 1; i <= range.getNumRows(); i++) {
        for (let j = 1; j <= range.getNumColumns(); j++) {
            const name = range.getCell(i, j).getValue();
            mrt.push(`${name} `);
        }
        mrt.push("\n");
    }

    const mrtStr = mrt.join("");

    const outputRange = sheet.getRange("Z19");
    outputRange.setValue(mrtStr);
}
