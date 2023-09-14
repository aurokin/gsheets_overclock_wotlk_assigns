const isOverclock = true;
const discordUrl = isOverclock
    ? "https://discord.com/api/webhooks/1148030255215431770/B73V-3bWaV3-QCUzRcMopLfx3PMNX8sYhUQBLAMmM82GiFG_ba34Ji3H7d3-I8Kdj4RW"
    : "https://discord.com/api/webhooks/1078815980437901333/-5AD0V3CFu7x4hwvPzUR85cZ8SPfA9iVyx1nu5M8GEvd5AwygngkBl1yZzckpLneoXwV";

const ranges = {
    // Northrend Beasts
    [629]: {
        base: {
            letter: "B",
            number: 8,
        },
        firstTank: {
            startLetter: 1,
            startNumber: 2,
            endLetter: 1,
            endNumber: 2,
        },
        secondTank: {
            startLetter: 3,
            startNumber: 2,
            endLetter: 3,
            endNumber: 2,
        },
        tauntStacks: {
            startLetter: 5,
            startNumber: 2,
            endLetter: 5,
            endNumber: 2,
        },
        stomp: {
            startLetter: 0,
            startNumber: 4,
            endLetter: 5,
            endNumber: 5,
        },
        acidmawTank: {
            startLetter: 2,
            startNumber: 7,
            endLetter: 2,
            endNumber: 7,
        },
        dreadscaleTank: {
            startLetter: 5,
            startNumber: 8,
            endLetter: 5,
            endNumber: 8,
        },
        dreadscaleTankCd: {
            startLetter: 4,
            startNumber: 8,
            endLetter: 5,
            endNumber: 8,
        },
        p2Spray: {
            startLetter: 0,
            startNumber: 10,
            endLetter: 5,
            endNumber: 11,
        },
        p2Enrage: {
            startLetter: 0,
            startNumber: 13,
            endLetter: 5,
            endNumber: 13,
        },
        p3TankToDI: {
            startLetter: 2,
            startNumber: 15,
            endLetter: 2,
            endNumber: 15,
        },
        p3PaladinUsingDI: {
            startLetter: 5,
            startNumber: 15,
            endLetter: 5,
            endNumber: 15,
        },
        p3IcehowlTank: {
            startLetter: 2,
            startNumber: 17,
            endLetter: 2,
            endNumber: 17,
        },
        p3IcehowlTankCD: {
            startLetter: 4,
            startNumber: 17,
            endLetter: 5,
            endNumber: 17,
        },
        p3ArcticBreath: {
            startLetter: 0,
            startNumber: 19,
            endLetter: 5,
            endNumber: 20,
        },
        p3MassiveCrash: {
            startLetter: 0,
            startNumber: 22,
            endLetter: 5,
            endNumber: 23,
        },
        p3MassiveCrashTankCD: {
            startLetter: 0,
            startNumber: 25,
            endLetter: 5,
            endNumber: 25,
        },
        markers: {
            startLetter: 0,
            startNumber: 27,
            endLetter: 5,
            endNumber: 28,
        },
        soulstones: {
            startLetter: 0,
            startNumber: 30,
            endLetter: 5,
            endNumber: 33,
        },
        endingMsgs: {
            startLetter: 0,
            startNumber: 35,
            endLetter: 5,
            endNumber: 37,
        },
    },
    // Lord Jaraxxus
    [633]: {
        base: {
            letter: "B",
            number: 47,
        },
        tank: {
            startLetter: 1,
            startNumber: 2,
            endLetter: 1,
            endNumber: 2,
        },
        spinningPainSpike: {
            startLetter: 0,
            startNumber: 4,
            endLetter: 5,
            endNumber: 5,
        },
        mistressKiss: {
            startLetter: 0,
            startNumber: 10,
            endLetter: 5,
            endNumber: 11,
        },
        infernalGrips: {
            startLetter: 0,
            startNumber: 10,
            endLetter: 5,
            endNumber: 11,
        },
        felInferno: {
            startLetter: 0,
            startNumber: 13,
            endLetter: 5,
            endNumber: 14,
        },
        markers: {
            startLetter: 0,
            startNumber: 19,
            endLetter: 5,
            endNumber: 20,
        },
        soulstones: {
            startLetter: 0,
            startNumber: 22,
            endLetter: 5,
            endNumber: 25,
        },
        endingMsgs: {
            startLetter: 0,
            startNumber: 27,
            endLetter: 5,
            endNumber: 29,
        },
    },
    // Faction Champions
    [637]: {
        base: {
            letter: "J",
            number: 8,
        },
        killOrder: {
            startLetter: 0,
            startNumber: 2,
            endLetter: 5,
            endNumber: 5,
        },
        onPullConcAMs: {
            startLetter: 0,
            startNumber: 7,
            endLetter: 5,
            endNumber: 8,
        },
        petHitter: {
            startLetter: 2,
            startNumber: 10,
            endLetter: 2,
            endNumber: 10,
        },
        petGrip: {
            startLetter: 5,
            startNumber: 10,
            endLetter: 5,
            endNumber: 10,
        },
        deathGrips: {
            startLetter: 0,
            startNumber: 12,
            endLetter: 5,
            endNumber: 14,
        },
        cotAssigns: {
            startLetter: 0,
            startNumber: 16,
            endLetter: 5,
            endNumber: 17,
        },
        dsacs: {
            startLetter: 0,
            startNumber: 19,
            endLetter: 5,
            endNumber: 20,
        },
        markers: {
            startLetter: 0,
            startNumber: 22,
            endLetter: 5,
            endNumber: 23,
        },
        soulstones: {
            startLetter: 0,
            startNumber: 25,
            endLetter: 5,
            endNumber: 28,
        },
        endingMsgs: {
            startLetter: 0,
            startNumber: 30,
            endLetter: 5,
            endNumber: 32,
        },
    },
    // Twin Valk'yrs
    [641]: {
        base: {
            letter: "J",
            number: 42,
        },
        tank: {
            startLetter: 1,
            startNumber: 2,
            endLetter: 1,
            endNumber: 2,
        },
        startingColor: {
            startLetter: 3,
            startNumber: 2,
            endLetter: 3,
            endNumber: 2,
        },
        soakerColor: {
            startLetter: 5,
            startNumber: 2,
            endLetter: 5,
            endNumber: 2,
        },
        starSoaker: {
            startLetter: 2,
            startNumber: 4,
            endLetter: 2,
            endNumber: 4,
        },
        circleSoaker: {
            startLetter: 2,
            startNumber: 5,
            endLetter: 2,
            endNumber: 5,
        },
        diamondSoaker: {
            startLetter: 5,
            startNumber: 4,
            endLetter: 5,
            endNumber: 4,
        },
        moonSoaker: {
            startLetter: 5,
            startNumber: 5,
            endLetter: 5,
            endNumber: 5,
        },
        starSoakerRotation: {
            startLetter: 0,
            startNumber: 7,
            endLetter: 5,
            endNumber: 7,
        },
        circleSoakerRotation: {
            startLetter: 0,
            startNumber: 9,
            endLetter: 5,
            endNumber: 9,
        },
        diamondSoakerRotation: {
            startLetter: 0,
            startNumber: 11,
            endLetter: 5,
            endNumber: 11,
        },
        moonSoakerRotation: {
            startLetter: 0,
            startNumber: 13,
            endLetter: 5,
            endNumber: 13,
        },
        dsacRotation: {
            startLetter: 0,
            startNumber: 15,
            endLetter: 5,
            endNumber: 16,
        },
        amRotation: {
            startLetter: 0,
            startNumber: 18,
            endLetter: 5,
            endNumber: 19,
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
    // Anub'arak
    [645]: {
        base: {
            letter: "R",
            number: 8,
        },
        anubTank: {
            startLetter: 1,
            startNumber: 2,
            endLetter: 1,
            endNumber: 2,
        },
        p2OrbKiller: {
            startLetter: 3,
            startNumber: 2,
            endLetter: 3,
            endNumber: 2,
        },
        mortalStrike: {
            startLetter: 5,
            startNumber: 2,
            endLetter: 5,
            endNumber: 2,
        },
        nrTotem: {
            startLetter: 1,
            startNumber: 3,
            endLetter: 1,
            endNumber: 3,
        },
        moonTriangleTank: {
            startLetter: 2,
            startNumber: 5,
            endLetter: 2,
            endNumber: 5,
        },
        moonTriangleHealer: {
            startLetter: 2,
            startNumber: 6,
            endLetter: 2,
            endNumber: 6,
        },
        triangleMD: {
            startLetter: 2,
            startNumber: 7,
            endLetter: 2,
            endNumber: 7,
        },
        moonMD: {
            startLetter: 2,
            startNumber: 8,
            endLetter: 2,
            endNumber: 8,
        },
        squareGrip: {
            startLetter: 2,
            startNumber: 9,
            endLetter: 2,
            endNumber: 9,
        },
        starCircleTank: {
            startLetter: 5,
            startNumber: 5,
            endLetter: 5,
            endNumber: 5,
        },
        starCircleHealer: {
            startLetter: 5,
            startNumber: 6,
            endLetter: 5,
            endNumber: 6,
        },
        starMD: {
            startLetter: 5,
            startNumber: 7,
            endLetter: 5,
            endNumber: 7,
        },
        circleMD: {
            startLetter: 5,
            startNumber: 8,
            endLetter: 5,
            endNumber: 8,
        },
        diamondGrip: {
            startLetter: 5,
            startNumber: 9,
            endLetter: 5,
            endNumber: 9,
        },
        p2Bops: {
            startLetter: 0,
            startNumber: 11,
            endLetter: 5,
            endNumber: 12,
        },
        moonTriangleTankAddCDs: {
            startLetter: 0,
            startNumber: 14,
            endLetter: 5,
            endNumber: 16,
        },
        starCircleTankAddCDs: {
            startLetter: 0,
            startNumber: 18,
            endLetter: 5,
            endNumber: 20,
        },
        p3FrozenSlash: {
            startLetter: 0,
            startNumber: 22,
            endLetter: 5,
            endNumber: 23,
        },
        p3PenetratingCold: {
            startLetter: 0,
            startNumber: 25,
            endLetter: 5,
            endNumber: 28,
        },
        markers: {
            startLetter: 0,
            startNumber: 30,
            endLetter: 5,
            endNumber: 31,
        },
        soulstones: {
            startLetter: 0,
            startNumber: 33,
            endLetter: 5,
            endNumber: 36,
        },
        endingMsgs: {
            startLetter: 0,
            startNumber: 38,
            endLetter: 5,
            endNumber: 40,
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

async function exportTogcAssigns() {
    const data = {};
    const sheet = SpreadsheetApp.getActiveSheet();

    console.log("Starting TOGC Processing");

    console.log("Building General");
    const generalData = general(sheet);

    console.log("Starting Northrend Beasts Processing");
    const northrendBeastsEId = 629;
    const northrendBeastsRange = parseRange(ranges[northrendBeastsEId]);
    const northrendBeastsData = northrendBeasts(sheet, northrendBeastsRange);
    data[northrendBeastsEId] = northrendBeastsData;
    console.log("Finished Northrend Beasts Processing");

    console.log("Starting Lord Jaraxxus Processing");
    const lordJaraxxusEId = 633;
    const lordJaraxxusRange = parseRange(ranges[lordJaraxxusEId]);
    const lordJaraxxusData = lordJaraxxus(sheet, lordJaraxxusRange);
    data[lordJaraxxusEId] = lordJaraxxusData;
    console.log("Finished Lord Jaraxxus Processing");

    console.log("Starting Faction Champions Processing");
    const factionChampionsEId = 637;
    const factionChampionsRange = parseRange(ranges[factionChampionsEId]);
    const factionChampionsData = factionChampions(sheet, factionChampionsRange);
    data[factionChampionsEId] = factionChampionsData;
    console.log("Finished Faction Champions Processing");

    console.log("Starting Twin Valkyrs Processing");
    const twinValkyrsEId = 641;
    const twinValkyrsRange = parseRange(ranges[twinValkyrsEId]);
    const twinValkyrsData = twinValkyrs(sheet, twinValkyrsRange);
    data[twinValkyrsEId] = twinValkyrsData;
    console.log("Finished Twin Valkyrs Processing");

    console.log("Starting Anub'arak Processing");
    const anubArakEId = 645;
    const anubArakRange = parseRange(ranges[anubArakEId]);
    const anubArakData = anubArak(sheet, anubArakRange);
    data[anubArakEId] = anubArakData;
    console.log("Finished Anub'arak Processing");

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
    const dsacRange = sheet.getRange("X2:X4");
    const amRange = sheet.getRange("Z2:Z4");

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

function northrendBeasts(sheet, northrendBeastsRange) {
    const labels = [];
    const specifics = {};
    const abilities = {};

    const dreadscaleTankRange = sheet.getRange(
        northrendBeastsRange.dreadscaleTank
    );
    const dreadscaleTankCdRange = sheet.getRange(
        northrendBeastsRange.dreadscaleTankCd
    );

    const stompRange = sheet.getRange(northrendBeastsRange.stomp);
    const sprayRange = sheet.getRange(northrendBeastsRange.p2Spray);
    const arcticBreathRange = sheet.getRange(
        northrendBeastsRange.p3ArcticBreath
    );

    const markersRange = sheet.getRange(northrendBeastsRange.markers);
    const soulstonesRange = sheet.getRange(northrendBeastsRange.soulstones);
    const endingMsgsRange = sheet.getRange(northrendBeastsRange.endingMsgs);

    const markersIndex = [
        { marker: { row: 1, column: 1 }, player: { row: 1, column: 2 } },
        { marker: { row: 2, column: 1 }, player: { row: 2, column: 2 } },
        { marker: { row: 1, column: 3 }, player: { row: 1, column: 4 } },
        { marker: { row: 2, column: 3 }, player: { row: 2, column: 4 } },
        { marker: { row: 1, column: 5 }, player: { row: 1, column: 6 } },
        { marker: { row: 2, column: 5 }, player: { row: 2, column: 6 } },
    ];

    /*     const wingBuffetLabels = [
        { row: 1, column: 2 },
        { row: 2, column: 2 },
        { row: 3, column: 2 },
        { row: 1, column: 5 },
        { row: 2, column: 5 },
        { row: 3, column: 5 },
    ]
        .map((coord, i) => {
            const paladin = wingBuffetRange
                .getCell(coord.row, coord.column)
                .getValue();
            const target = wingBuffetRange
                .getCell(coord.row, coord.column + 1)
                .getValue();

            if (paladin !== "" && target !== "") {
                return { label: `BOP #${i + 1}`, value: [paladin, target] };
            } else {
                return null;
            }
        })
        .filter((label) => label !== null);
    wingBuffetLabels.forEach((label) => labels.push(label)); */

    const dreadscaleTank = dreadscaleTankRange.getCell(1, 1).getValue();
    const dreadscaleTankCdSource = dreadscaleTankCdRange
        .getCell(1, 1)
        .getValue();
    const dreadscaleTankCdCooldown = dreadscaleTankCdRange
        .getCell(1, 2)
        .getValue();
    parseSpecificCd(
        specifics,
        "dreadscaleTank",
        dreadscaleTankCdSource,
        dreadscaleTank,
        dreadscaleTankCdCooldown
    );

    const stompId = 66330;
    const stompIndex = [
        { row: 1, column: 1 },
        { row: 2, column: 1 },
        { row: 1, column: 4 },
        { row: 2, column: 4 },
    ];
    const stompArr = parseAbility(stompRange, stompIndex);
    abilities[stompId] = stompArr;

    const sprayId = 66901;
    const sprayIndex = [
        { row: 1, column: 1 },
        { row: 2, column: 1 },
        { row: 1, column: 4 },
        { row: 2, column: 4 },
    ];
    const sprayArr = parseAbility(sprayRange, sprayIndex);
    abilities[sprayId] = sprayArr;

    const arcticBreathId = 66689;
    const arcticBreathIndex = [
        { row: 1, column: 1 },
        { row: 2, column: 1 },
        { row: 1, column: 4 },
        { row: 2, column: 4 },
    ];
    const arcticBreathArr = parseAbility(arcticBreathRange, arcticBreathIndex);
    abilities[arcticBreathId] = arcticBreathArr;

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

function lordJaraxxus(sheet, lordJaraxxusRange) {
    const labels = [];
    const specifics = {};
    const abilities = {};

    const mistressKissRange = sheet.getRange(lordJaraxxusRange.mistressKiss);
    const spinningPainSpikeRange = sheet.getRange(
        lordJaraxxusRange.spinningPainSpike
    );

    const markersRange = sheet.getRange(lordJaraxxusRange.markers);
    const soulstonesRange = sheet.getRange(lordJaraxxusRange.soulstones);
    const endingMsgsRange = sheet.getRange(lordJaraxxusRange.endingMsgs);

    const mistressKissId = 66334;
    const mistressKissIndex = [
        { row: 1, column: 1 },
        { row: 2, column: 1 },
        { row: 1, column: 4 },
        { row: 2, column: 4 },
    ];
    const mistressKissData = parseAbility(mistressKissRange, mistressKissIndex);
    abilities[mistressKissId] = mistressKissData;

    const spinningPainSpikeId = 66283;
    const spinningPainSpikeIndex = [
        { row: 1, column: 1 },
        { row: 2, column: 1 },
        { row: 1, column: 4 },
        { row: 2, column: 4 },
    ];
    const spinningPainSpikeData = parseAbility(
        spinningPainSpikeRange,
        spinningPainSpikeIndex
    );
    abilities[spinningPainSpikeId] = spinningPainSpikeData;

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

function factionChampions(sheet, factionChampionsRange) {
    const labels = [];
    const specifics = {};
    const abilities = {};

    const deathGripRange = sheet.getRange(factionChampionsRange.deathGrips);

    const markersRange = sheet.getRange(factionChampionsRange.markers);
    const soulstonesRange = sheet.getRange(factionChampionsRange.soulstones);
    const endingMsgsRange = sheet.getRange(factionChampionsRange.endingMsgs);

    const deathGripId = 49576;
    const deathGripIndex = [
        { row: 1, column: 1 },
        { row: 2, column: 1 },
        { row: 3, column: 1 },
        { row: 1, column: 4 },
        { row: 2, column: 4 },
        { row: 3, column: 4 },
    ];
    const deathGripData = parseAbility(deathGripRange, deathGripIndex);
    abilities[deathGripId] = deathGripData;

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

function twinValkyrs(sheet, twinValkyrsRange) {
    const labels = [];
    const specifics = {};
    const abilities = {};

    const dsacRange = sheet.getRange(twinValkyrsRange.dsacRotation);
    const amRange = sheet.getRange(twinValkyrsRange.amRotation);

    const dsacId = 64205;
    const dsacIndex = [
        { row: 1, column: 1 },
        { row: 2, column: 1 },
        { row: 1, column: 4 },
        { row: 2, column: 4 },
    ];
    const dsacData = parseAbility(dsacRange, dsacIndex);
    abilities[dsacId] = dsacData;

    const amId = 31821;
    const amIndex = [
        { row: 1, column: 1 },
        { row: 2, column: 1 },
        { row: 1, column: 4 },
        { row: 2, column: 4 },
    ];
    const amData = parseAbility(amRange, amIndex);
    abilities[amId] = amData;

    const markersRange = sheet.getRange(twinValkyrsRange.markers);
    const soulstonesRange = sheet.getRange(twinValkyrsRange.soulstones);
    const endingMsgsRange = sheet.getRange(twinValkyrsRange.endingMsgs);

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

function anubArak(sheet, anubArakRange) {
    const labels = [];
    const specifics = {};
    const abilities = {};

    const anubTankRange = sheet.getRange(anubArakRange.anubTank);
    const mortalStrikeRange = sheet.getRange(anubArakRange.mortalStrike);
    const pursuedRange = sheet.getRange(anubArakRange.p2Bops);
    const frozenSlashRange = sheet.getRange(anubArakRange.p3FrozenSlash);
    const penColdRange = sheet.getRange(anubArakRange.p3PenetratingCold);

    const markersRange = sheet.getRange(anubArakRange.markers);
    const soulstonesRange = sheet.getRange(anubArakRange.soulstones);
    const endingMsgsRange = sheet.getRange(anubArakRange.endingMsgs);

    specifics["anubTank"] = anubTankRange.getCell(1, 1).getValue();
    specifics["mortalStrike"] = mortalStrikeRange.getCell(1, 1).getValue();

    const pursuedId = 67574;
    const pursuedIndex = [
        { row: 1, column: 1 },
        { row: 2, column: 1 },
        { row: 1, column: 4 },
        { row: 2, column: 4 },
    ];
    const pursuedData = parseAbility(pursuedRange, pursuedIndex);
    abilities[pursuedId] = pursuedData;

    const frozenSlashId = 66012;
    const frozenSlashIndex = [
        { row: 1, column: 1 },
        { row: 2, column: 1 },
        { row: 1, column: 4 },
        { row: 2, column: 4 },
    ];
    const frozenSlashData = parseAbility(frozenSlashRange, frozenSlashIndex);
    abilities[frozenSlashId] = frozenSlashData;

    const penColdId = 66013;
    const penColdIndex = [
        { row: 1, column: 1 },
        { row: 2, column: 1 },
        { row: 3, column: 1 },
        { row: 4, column: 1 },
        { row: 1, column: 4 },
        { row: 2, column: 4 },
    ];
    const penColdData = parseAbility(penColdRange, penColdIndex);
    abilities[penColdId] = penColdData;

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
