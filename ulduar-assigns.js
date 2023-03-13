// Three Scenarios: Spell + CD / Concurrent Spell + CD / Consecutive Spell + CD

const discordUrl =
    "https://discord.com/api/webhooks/1078949454499024946/ChI3lh-dFDx7T_LoPAAoTVQKIiuevjiTTOO1UC4EXa3RCvDQl1hLblriIEhAGxbHYzbe";

const ranges = {
    // Flame Leviathan
    [744]: {
        base: {
            letter: "B",
            number: 8,
        },
    },
    // Ignis
    [745]: {
        base: {
            letter: "B",
            number: 15,
        },
        bossTank: {
            startLetter: 2,
            startNumber: 1,
            endLetter: null,
            endNumber: null,
        },
        addTank: {
            startLetter: 5,
            startNumber: 1,
            endLetter: null,
            endNumber: null,
        },
        flameJets: {
            startLetter: 0,
            startNumber: 3,
            endLetter: 5,
            endNumber: 6,
        },
    },
    // Razorscale
    [746]: {
        base: {
            letter: "B",
            number: 23,
        },
        tanks: {
            startLetter: 2,
            startNumber: 2,
            endLetter: 2,
            endNumber: 3,
        },
    },
    // XT
    [747]: {
        base: {
            letter: "B",
            number: 28,
        },
        tanks: {
            startLetter: 2,
            startNumber: 1,
            endLetter: null,
            endNumber: null,
        },
        tantrum: {
            startLetter: 0,
            startNumber: 4,
            endLetter: 5,
            endNumber: 5,
        },
    },
    // Iron Council
    [748]: {
        base: {
            letter: "B",
            number: 50,
        },
        labels: {
            startLetter: 2,
            startNumber: 3,
            endLetter: 5,
            endNumber: 4,
        },
        staticDisruptionHealing: {
            startLetter: 2,
            startNumber: 5,
            endLetter: 5,
            endNumber: 5,
        },
        staticDisruptionSoakers: {
            startLetter: 2,
            startNumber: 6,
            endLetter: 5,
            endNumber: 6,
        },
        soulstones: {
            startLetter: 0,
            startNumber: 2,
            endLetter: 5,
            endNumber: 2,
        },
        runeOfDeath: {
            startLetter: 0,
            startNumber: 8,
            endLetter: 5,
            endNumber: 8,
        },
        runeOfPower: {
            startLetter: 0,
            startNumber: 10,
            endLetter: 5,
            endNumber: 11,
        },
    },
    // Kologarn
    [749]: {
        base: {
            letter: "B",
            number: 35,
        },
        tanks: {
            startLetter: 2,
            startNumber: 1,
            endLetter: null,
            endNumber: null,
        },
        shockwave: {
            startLetter: 0,
            startNumber: 3,
            endLetter: 5,
            endNumber: 4,
        },
        leftArm: {
            startLetter: 5,
            startNumber: 1,
            endLetter: null,
            endNumber: null,
        },
    },
    // Auriaya
    [750]: {
        base: {
            letter: "J",
            number: 8,
        },
        labels: {
            startLetter: 2,
            startNumber: 1,
            endLetter: null,
            endNumber: null,
        },
        pull: {
            startLetter: 0,
            startNumber: 3,
            endLetter: 5,
            endNumber: 3,
        },
        screech: {
            startLetter: 0,
            startNumber: 5,
            endLetter: 5,
            endNumber: 5,
        },
    },
    // Hodir
    [751]: {
        base: {
            letter: "J",
            number: 15,
        },
        labels: {
            startLetter: 2,
            startNumber: 1,
            endLetter: null,
            endNumber: null,
        },
        fireRefresh: {
            startLetter: 5,
            startNumber: 8,
            endLetter: null,
            endNumber: null,
        },
        leftSide: {
            startLetter: 0,
            startNumber: 10,
            endLetter: 2,
            endNumber: 12,
        },
        rightSide: {
            startLetter: 3,
            startNumber: 10,
            endLetter: 5,
            endNumber: 12,
        },
        skullDooms: {
            startLetter: 0,
            startNumber: 14,
            endLetter: 2,
            endNumber: 16,
        },
        crossDooms: {
            startLetter: 3,
            startNumber: 14,
            endLetter: 5,
            endNumber: 16,
        },
        markers: {
            startLetter: 0,
            startNumber: 6,
            endLetter: 5,
            endNumber: 8,
        },
        frozenBlows: {
            startLetter: 0,
            startNumber: 3,
            endLetter: 5,
            endNumber: 4,
        },
    },
    // Thorim
    [752]: {
        base: {
            letter: "J",
            number: 33,
        },
        labels: {
            startLetter: 2,
            startNumber: 2,
            endLetter: 5,
            endNumber: 2,
        },
        hallway: {
            startLetter: 0,
            startNumber: 4,
            endLetter: 2,
            endNumber: 8,
        },
        arena: {
            startLetter: 3,
            startNumber: 4,
            endLetter: 5,
            endNumber: 8,
        },
        circle: {
            startLetter: 1,
            startNumber: 10,
            endLetter: 5,
            endNumber: 10,
        },
        diamond: {
            startLetter: 1,
            startNumber: 11,
            endLetter: 5,
            endNumber: 11,
        },
        square: {
            startLetter: 1,
            startNumber: 12,
            endLetter: 5,
            endNumber: 12,
        },
        moon: {
            startLetter: 1,
            startNumber: 13,
            endLetter: 5,
            endNumber: 13,
        },
        triangle: {
            startLetter: 1,
            startNumber: 14,
            endLetter: 5,
            endNumber: 14,
        },
        leftLeg: {
            startLetter: 0,
            startNumber: 16,
            endLetter: 1,
            endNumber: 17,
        },
        middle: {
            startLetter: 2,
            startNumber: 16,
            endLetter: 3,
            endNumber: 17,
        },
        rightLeg: {
            startLetter: 4,
            startNumber: 16,
            endLetter: 5,
            endNumber: 17,
        },
        soulstones: {
            startLetter: 0,
            startNumber: 1,
            endLetter: 5,
            endNumber: 1,
        },
        markers: {
            startLetter: 0,
            startNumber: 10,
            endLetter: 1,
            endNumber: 14,
        },
        lightningCharge: {
            startLetter: 0,
            startNumber: 22,
            endLetter: 5,
            endNumber: 25,
        },
    },
    // Freya
    [753]: {
        base: {
            letter: "J",
            number: 60,
        },
        labels: {
            startLetter: 2,
            startNumber: 1,
            endLetter: 5,
            endNumber: 1,
        },
        tidalWave: {
            startLetter: 1,
            startNumber: 2,
            endLetter: 5,
            endNumber: 2,
        },
        lightningLash: {
            startLetter: 1,
            startNumber: 3,
            endLetter: 5,
            endNumber: 3,
        },
        groundTremor: {
            startLetter: 0,
            startNumber: 5,
            endLetter: 5,
            endNumber: 7,
        },
    },
    // Mimiron
    [754]: {
        base: {
            letter: "R",
            number: 8,
        },
        labels: {
            startLetter: 2,
            startNumber: 2,
            endLetter: null,
            endNumber: null,
        },
        magneticCore: {
            startLetter: 5,
            startNumber: 2,
            endLetter: null,
            endNumber: null,
        },
        leftSide: {
            startLetter: 0,
            startNumber: 12,
            endLetter: 2,
            endNumber: 14,
        },
        rightSide: {
            startLetter: 3,
            startNumber: 12,
            endLetter: 5,
            endNumber: 14,
        },
        soulstones: {
            startLetter: 0,
            startNumber: 1,
            endLetter: 5,
            endNumber: 1,
        },
        markers: {
            startLetter: 0,
            startNumber: 11,
            endLetter: 5,
            endNumber: 12,
        },
        plasmaBlast: {
            startLetter: 0,
            startNumber: 4,
            endLetter: 5,
            endNumber: 5,
        },
        heatWave: {
            startLetter: 0,
            startNumber: 7,
            endLetter: 5,
            endNumber: 10,
        },
    },
    // Vezax
    [755]: {
        base: {
            letter: "R",
            number: 24,
        },
        labels: {
            startLetter: 2,
            startNumber: 2,
            endLetter: null,
            endNumber: null,
        },
        leftSide: {
            startLetter: 0,
            startNumber: 6,
            endLetter: 2,
            endNumber: 8,
        },
        rightSide: {
            startLetter: 3,
            startNumber: 6,
            endLetter: 5,
            endNumber: 8,
        },
        markers: {
            startLetter: 0,
            startNumber: 5,
            endLetter: 5,
            endNumber: 6,
        },
        searingFlames: {
            startLetter: 0,
            startNumber: 4,
            endLetter: 5,
            endNumber: 4,
        },
    },
    // Yogg
    [756]: {
        base: {
            letter: "R",
            number: 34,
        },
        labels: {
            startLetter: 2,
            startNumber: 4,
            endLetter: 2,
            endNumber: 6,
        },
        portals: {
            startLetter: 0,
            startNumber: 15,
            endLetter: 5,
            endNumber: 19,
        },
        p3Taunt: {
            startLetter: 0,
            startNumber: 29,
            endLetter: 5,
            endNumber: 32,
        },
        soulstones: {
            startLetter: 0,
            startNumber: 2,
            endLetter: 5,
            endNumber: 2,
        },
        markers: {
            startLetter: 0,
            startNumber: 6,
            endLetter: 5,
            endNumber: 13,
        },
        guardians: {
            startLetter: 0,
            startNumber: 8,
            endLetter: 5,
            endNumber: 11,
        },
        deafeningRoar: {
            startLetter: 0,
            startNumber: 27,
            endLetter: 5,
            endNumber: 27,
        },
    },
    // Algalon
    [757]: {
        base: {
            letter: "B",
            number: 41,
        },
        labels: {
            startLetter: 2,
            startNumber: 2,
            endLetter: 5,
            endNumber: 3,
        },
        soulstones: {
            startLetter: 0,
            startNumber: 1,
            endLetter: 5,
            endNumber: 1,
        },
        blackHole: {
            startLetter: 0,
            startNumber: 5,
            endLetter: 5,
            endNumber: 7,
        },
    },
    // Soulstones
    ["soulstones"]: {
        tank: "AA9:AB16",
        healer: "AA19:AB26",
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

async function exportUlduarAssigns() {
    const data = {};
    const sheet = SpreadsheetApp.getActiveSheet();

    const ignisEId = 745;
    const ignisRange = parseRange(ranges[ignisEId]);
    const ignisData = ignis(sheet, ignisRange);
    data[ignisEId] = ignisData;

    const razorscaleEId = 746;
    const razorscaleRange = parseRange(ranges[razorscaleEId]);
    const razorscaleData = razorscale(sheet, razorscaleRange);
    data[razorscaleEId] = razorscaleData;

    const xtEId = 747;
    const xtRange = parseRange(ranges[xtEId]);
    const xtData = xt(sheet, xtRange);
    data[xtEId] = xtData;

    const koloEId = 749;
    const kologarnRange = parseRange(ranges[koloEId]);
    const koloData = kologarn(sheet, kologarnRange);
    data[koloEId] = koloData;

    const algalonEId = 757;
    const algalonRange = parseRange(ranges[algalonEId]);
    const algalonData = algalon(sheet, algalonRange);
    data[algalonEId] = algalonData;

    const ironCouncilEId = 748;
    const icRange = parseRange(ranges[ironCouncilEId]);
    const ironCouncilData = ironCouncil(sheet, icRange);
    data[ironCouncilEId] = ironCouncilData;

    const auriayaEId = 750;
    const auriayaRange = parseRange(ranges[auriayaEId]);
    const auriayaData = auriaya(sheet, auriayaRange);
    data[auriayaEId] = auriayaData;

    const hodirEId = 751;
    const hodirRange = parseRange(ranges[hodirEId]);
    const hodirData = hodir(sheet, hodirRange);
    data[hodirEId] = hodirData;

    const thorimEId = 752;
    const thorimRange = parseRange(ranges[thorimEId]);
    const thorimData = thorim(sheet, thorimRange);
    data[thorimEId] = thorimData;

    const freyaEId = 753;
    const freyaRange = parseRange(ranges[freyaEId]);
    const freyaData = freya(sheet, freyaRange);
    data[freyaEId] = freyaData;

    const mimironEId = 754;
    const mimironRange = parseRange(ranges[mimironEId]);
    const mimironData = mimiron(sheet, mimironRange);
    data[mimironEId] = mimironData;

    const vezaxEId = 755;
    const vezaxRange = parseRange(ranges[vezaxEId]);
    const vezaxData = vezax(sheet, vezaxRange);
    data[vezaxEId] = vezaxData;

    const yoggEId = 756;
    const yoggRange = parseRange(ranges[yoggEId]);
    const yoggData = yogg(sheet, yoggRange);
    data[yoggEId] = yoggData;

    const dataStr = JSON.stringify(data);
    const response = await postToPastebin(dataStr);
    if (response !== null) {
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
    ["Fire AM"]: 31821,
    ["Shad AM"]: 31821,
    ["Conc AM"]: 31821,
    ["DSac"]: 64205,
    ["PSupp"]: 33206,
    ["Wall"]: 498,
    ["Kick"]: 1766,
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
    const markers = {};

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

function parseSoulstones(sheet, id) {
    const soulstones = [];
    if (typeof id === "string") {
        let range = "";

        if (id.includes("Tank")) {
            range = ranges.soulstones.tank;
        } else if (id.includes("Healer")) {
            range = ranges.soulstones.healer;
        }

        if (range != "") {
            const ssRange = sheet.getRange(range);
            for (let i = 1; i <= ssRange.getNumRows(); i++) {
                const warlock = ssRange.getCell(i, 1).getValue();
                const target = ssRange.getCell(i, 2).getValue();

                if (warlock != "" && target != "") {
                    soulstones.push({ warlock, target });
                } else {
                    break;
                }
            }
        }
    }

    return soulstones;
}

function ignis(sheet, ignisRange) {
    const labels = [];
    const bossTankRange = sheet.getRange(ignisRange.bossTank);
    const bossTank = bossTankRange.getCell(1, 1).getValue();
    labels.push({ label: "Boss Tank", value: [bossTank] });

    const addTankRange = sheet.getRange(ignisRange.addTank);
    const addTank = addTankRange.getCell(1, 1).getValue();
    labels.push({ label: "Add Tank", value: [addTank] });

    const soulstones = parseSoulstones(sheet);

    const flameJetsId = 63472;
    const flameJetsRange = sheet.getRange(ignisRange.flameJets);
    const flameJetsIndex = [
        { row: 1, column: 1 },
        { row: 2, column: 1 },
        { row: 3, column: 1 },
        { row: 4, column: 1 },
        { row: 1, column: 4 },
        { row: 2, column: 4 },
        { row: 3, column: 4 },
        { row: 4, column: 4 },
    ];
    const flameJetsArr = parseAbility(flameJetsRange, flameJetsIndex);

    return {
        labels,
        soulstones,
        markers: {},
        abilities: {
            [flameJetsId]: flameJetsArr,
        },
    };
}

function razorscale(sheet, razorscaleRange) {
    const labels = [];
    const tankRange = sheet.getRange(razorscaleRange.tanks);

    const bossTank = tankRange.getCell(1, 1).getValue();
    labels.push({ label: "Boss Tank", value: [bossTank] });

    const addTank = tankRange.getCell(2, 1).getValue();
    labels.push({ label: "Final Add Tank", value: [addTank] });

    const soulstones = parseSoulstones(sheet);

    return { labels, soulstones, markers: {}, abilities: {} };
}

function xt(sheet, xtRange) {
    const labels = [];
    const tankRange = sheet.getRange(xtRange.tanks);

    const bossTank = tankRange.getCell(1, 1).getValue();
    labels.push({ label: "Boss Tank", value: [bossTank] });

    const soulstones = parseSoulstones(sheet);

    const tantrumId = 62776;
    const tantrumRange = sheet.getRange(xtRange.tantrum);
    const tantrumIndex = [
        { row: 1, column: 1 },
        { row: 2, column: 1 },
        { row: 1, column: 4 },
        { row: 2, column: 4 },
    ];
    const tantrumArr = parseAbility(tantrumRange, tantrumIndex);

    return {
        labels,
        soulstones,
        markers: {},
        abilities: {
            [tantrumId]: tantrumArr,
        },
    };
}

function kologarn(sheet, kologarnRange) {
    const labels = [];
    const tankRange = sheet.getRange(kologarnRange.tanks);

    const bossTank = tankRange.getCell(1, 1).getValue();
    labels.push({ label: "Boss Tank", value: [bossTank] });

    const soulstones = parseSoulstones(sheet);

    const shockwaveId = 63982;
    const shockwaveRange = sheet.getRange(kologarnRange.shockwave);
    const shockwaveIndex = [
        { row: 1, column: 1 },
        { row: 2, column: 1 },
        { row: 1, column: 4 },
        { row: 2, column: 4 },
    ];
    const shockwaveArr = parseAbility(shockwaveRange, shockwaveIndex);

    const leftArmId = 32933;
    const leftArmRange = sheet.getRange(kologarnRange.leftArm);
    const leftArmArr = [
        {
            number: 1,
            count: 1,
            type: "SINGLE",
            cooldowns: [
                {
                    player: leftArmRange.getCell(1, 1).getValue(),
                    cooldown: getCooldownId("DSac"),
                },
            ],
            phrase: "",
        },
    ];

    return {
        labels,
        soulstones,
        markers: {},
        abilities: {
            [shockwaveId]: shockwaveArr,
            [leftArmId]: leftArmArr,
        },
    };
}

function algalon(sheet, algalonRange) {
    const labels = [];
    const labelsRange = sheet.getRange(algalonRange.labels);

    const firstTank = labelsRange.getCell(1, 1).getValue();
    labels.push({ label: "1st Tank", value: [firstTank] });

    const secondTank = labelsRange.getCell(2, 1).getValue();
    labels.push({ label: "2nd Tank", value: [secondTank] });

    const bigBankSoaker = labelsRange.getCell(1, 4).getValue();
    labels.push({ label: "Big Bang Soaker", value: [bigBankSoaker] });

    const collapsingStarKiller = labelsRange.getCell(2, 4).getValue();
    labels.push({
        label: "Collapsing Star Killer",
        value: [collapsingStarKiller],
    });

    const ssLabel = sheet
        .getRange(algalonRange.soulstones)
        .getCell(1, 1)
        .getValue();
    const soulstones = parseSoulstones(sheet, ssLabel);

    const blackHoleId = 65108;
    const blackHoleRange = sheet.getRange(algalonRange.blackHole);
    const blackHoleIndex = [
        { row: 1, column: 1 },
        { row: 2, column: 1 },
        { row: 3, column: 1 },
        { row: 1, column: 4 },
        { row: 2, column: 4 },
        { row: 3, column: 4 },
    ];
    const blackHoleArr = parseAbility(blackHoleRange, blackHoleIndex);

    return {
        labels,
        soulstones,
        markers: {},
        abilities: {
            [blackHoleId]: blackHoleArr,
        },
    };
}

function ironCouncil(sheet, icRange) {
    const labels = [];
    const labelsRange = sheet.getRange(icRange.labels);

    const stormRuneTank = labelsRange.getCell(1, 1).getValue();
    labels.push({ label: "Storm/Rune Tank", value: [stormRuneTank] });

    const steelbreakerTank = labelsRange.getCell(2, 1).getValue();
    labels.push({ label: "Steelbreaker Tank", value: [steelbreakerTank] });

    const shieldOfRunesDispel = labelsRange.getCell(1, 4).getValue();
    labels.push({
        label: "Shield of Runes Dispel",
        value: [shieldOfRunesDispel],
    });

    const mortalStrike = labelsRange.getCell(2, 4).getValue();
    labels.push({ label: "P3 Mortal Strike", value: [mortalStrike] });

    const staticDisruptionHealingRange = sheet.getRange(
        icRange.staticDisruptionHealing
    );
    const staticDisruptionHealingValues = getValuesFromRange(
        staticDisruptionHealingRange
    );
    labels.push({
        label: "Static Disruption Healing",
        value: staticDisruptionHealingValues,
    });

    const staticDisruptionSoakingRange = sheet.getRange(
        icRange.staticDisruptionSoakers
    );
    const staticDisruptionSoakingValues = getValuesFromRange(
        staticDisruptionSoakingRange
    );
    labels.push({
        label: "Static Disruption Soakers",
        value: staticDisruptionSoakingValues,
    });

    const ssLabel = sheet.getRange(icRange.soulstones).getCell(1, 1).getValue();
    const soulstones = parseSoulstones(sheet, ssLabel);

    const runeOfDeathId = 63490;
    const runeOfDeathRange = sheet.getRange(icRange.runeOfDeath);
    const runeOfDeathIndex = [
        { row: 1, column: 1 },
        { row: 1, column: 4 },
    ];
    const runeOfDeathArr = parseAbility(runeOfDeathRange, runeOfDeathIndex);

    const runeOfPowerId = 61973;
    const runeOfPowerRange = sheet.getRange(icRange.runeOfPower);
    const runeOfPowerIndex = [
        { row: 1, column: 1 },
        { row: 2, column: 1 },
        { row: 1, column: 4 },
        { row: 2, column: 4 },
    ];
    const runeOfPowerArr = parseAbility(runeOfPowerRange, runeOfPowerIndex);

    return {
        labels,
        soulstones,
        markers: {},
        abilities: {
            [runeOfDeathId]: runeOfDeathArr,
            [runeOfPowerId]: runeOfPowerArr,
        },
    };
}

function auriaya(sheet, auriayaRange) {
    const labels = [];
    const labelsRange = sheet.getRange(auriayaRange.labels);

    const bossTank = labelsRange.getCell(1, 1).getValue();
    labels.push({ label: "Boss Tank", value: [bossTank] });

    const soulstones = parseSoulstones(sheet);

    const pullId = 750;
    const pullRange = sheet.getRange(auriayaRange.pull);
    const pullIndex = [
        { row: 1, column: 1 },
        { row: 1, column: 4 },
    ];
    const pullArr = parseAbility(pullRange, pullIndex);

    const screechId = 64688;
    const screechRange = sheet.getRange(auriayaRange.screech);
    const screechIndex = [
        { row: 1, column: 1 },
        { row: 1, column: 4 },
    ];
    const screechArr = parseAbility(screechRange, screechIndex);

    return {
        labels,
        soulstones,
        markers: {},
        abilities: {
            [pullId]: pullArr,
            [screechId]: screechArr,
        },
    };
}

function hodir(sheet, hodirRange) {
    const labels = [];
    const labelsRange = sheet.getRange(hodirRange.labels);

    const bossTank = labelsRange.getCell(1, 1).getValue();
    labels.push({ label: "Boss Tank", value: [bossTank] });

    const fireRefreshRange = sheet.getRange(hodirRange.fireRefresh);
    const fireRefreshPlayer = fireRefreshRange.getCell(1, 1).getValue();
    labels.push({ label: "Fire Refresh", value: [fireRefreshPlayer] });

    const leftSideRange = sheet.getRange(hodirRange.leftSide);
    const leftSideValues = getValuesFromRange(leftSideRange);
    labels.push({ label: "Left Side", value: leftSideValues });

    const rightSideRange = sheet.getRange(hodirRange.rightSide);
    const rightSideValues = getValuesFromRange(rightSideRange);
    labels.push({ label: "Right Side", value: rightSideValues });

    const skullDoomsRange = sheet.getRange(hodirRange.skullDooms);
    const skullDoomsValues = getValuesFromRange(skullDoomsRange);
    labels.push({ label: "{rt8}Dooms", value: skullDoomsValues });

    const crossDoomsRange = sheet.getRange(hodirRange.crossDooms);
    const crossDoomsValues = getValuesFromRange(crossDoomsRange);
    labels.push({ label: "{rt7}Dooms", value: crossDoomsValues });

    const soulstones = parseSoulstones(sheet);

    const markersRange = sheet.getRange(hodirRange.markers);
    const markersIndex = [
        { marker: { row: 1, column: 1 }, player: { row: 1, column: 2 } },
        { marker: { row: 2, column: 1 }, player: { row: 2, column: 2 } },
        { marker: { row: 3, column: 1 }, player: { row: 3, column: 2 } },
        { marker: { row: 1, column: 3 }, player: { row: 1, column: 4 } },
        { marker: { row: 2, column: 3 }, player: { row: 2, column: 4 } },
        { marker: { row: 3, column: 3 }, player: { row: 3, column: 4 } },
        { marker: { row: 1, column: 5 }, player: { row: 1, column: 6 } },
        { marker: { row: 2, column: 5 }, player: { row: 2, column: 6 } },
    ];
    const markers = parseMarkers(markersRange, markersIndex);

    const stormPowerValues = [];
    for (const property in markers) {
        const markerProp = markers[property];
        stormPowerValues.push(`{rt${property}} ${markerProp}`);
    }
    labels.push({ label: "Storm Power", value: stormPowerValues });

    const frozenBlowsId = 63512;
    const frozenBlowsRange = sheet.getRange(hodirRange.frozenBlows);
    const frozenBlowsIndex = [
        { row: 1, column: 1 },
        { row: 2, column: 1 },
        { row: 1, column: 4 },
        { row: 2, column: 4 },
    ];
    const frozenBlowsArr = parseAbility(frozenBlowsRange, frozenBlowsIndex);

    return {
        labels,
        soulstones,
        markers,
        abilities: {
            [frozenBlowsId]: frozenBlowsArr,
        },
    };
}

function thorim(sheet, thorimRange) {
    const labels = [];
    const labelsRange = sheet.getRange(thorimRange.labels);

    const startingTank = labelsRange.getCell(1, 1).getValue();
    labels.push({ label: "Starting Tank", value: [startingTank] });

    const mcSPriest = labelsRange.getCell(1, 4).getValue();
    labels.push({ label: "Mind Control SPriest", value: [mcSPriest] });

    const hallwayRange = sheet.getRange(thorimRange.hallway);
    const hallwayValues = getValuesFromRange(hallwayRange);
    labels.push({ label: "Hallway", value: ["Ranged", ...hallwayValues] });

    const arenaRange = sheet.getRange(thorimRange.arena);
    const arenaValues = getValuesFromRange(arenaRange);
    labels.push({ label: "Arena", value: ["Melee", ...arenaValues] });

    const p2CircleRange = sheet.getRange(thorimRange.circle);
    const p2CircleValues = getValuesFromRange(p2CircleRange);
    labels.push({ label: "P2 {rt2}", value: p2CircleValues });

    const p2DiamondRange = sheet.getRange(thorimRange.diamond);
    const p2DiamondValues = getValuesFromRange(p2DiamondRange);
    labels.push({ label: "P2 {rt3}", value: p2DiamondValues });

    const p2SquareRange = sheet.getRange(thorimRange.square);
    const p2SquareValues = getValuesFromRange(p2SquareRange);
    labels.push({ label: "P2 {rt6}", value: p2SquareValues });

    const p2MoonRange = sheet.getRange(thorimRange.moon);
    const p2MoonValues = getValuesFromRange(p2MoonRange);
    labels.push({ label: "P2 {rt5}", value: p2MoonValues });

    const p2TriangleRange = sheet.getRange(thorimRange.triangle);
    const p2TriangleValues = getValuesFromRange(p2TriangleRange);
    labels.push({ label: "P2 {rt4}", value: p2TriangleValues });

    const leftLegRange = sheet.getRange(thorimRange.leftLeg);
    const leftLegValues = getValuesFromRange(leftLegRange);
    labels.push({ label: "Left Leg", value: leftLegValues });

    const middleRange = sheet.getRange(thorimRange.middle);
    const middleValues = getValuesFromRange(middleRange);
    labels.push({ label: "Middle", value: middleValues });

    const rightRange = sheet.getRange(thorimRange.rightLeg);
    const rightValues = getValuesFromRange(rightRange);
    labels.push({ label: "Right", value: rightValues });

    const ssLabel = sheet
        .getRange(thorimRange.soulstones)
        .getCell(1, 1)
        .getValue();
    const soulstones = parseSoulstones(sheet, ssLabel);

    const markersRange = sheet.getRange(thorimRange.markers);
    const markersIndex = [
        { marker: { row: 1, column: 1 }, player: { row: 1, column: 2 } },
        { marker: { row: 2, column: 1 }, player: { row: 2, column: 2 } },
        { marker: { row: 3, column: 1 }, player: { row: 3, column: 2 } },
        { marker: { row: 4, column: 1 }, player: { row: 4, column: 2 } },
        { marker: { row: 5, column: 1 }, player: { row: 5, column: 2 } },
    ];
    const markers = parseMarkers(markersRange, markersIndex);

    const lightningChargeId = 62466;
    const lightningChargeRange = sheet.getRange(thorimRange.lightningCharge);
    const lightningChargeIndex = [
        { row: 1, column: 1 },
        { row: 2, column: 1 },
        { row: 3, column: 1 },
        { row: 4, column: 1 },
        { row: 1, column: 4 },
        { row: 2, column: 4 },
        { row: 3, column: 4 },
        { row: 4, column: 4 },
    ];
    const lightningChargeArr = parseAbility(
        lightningChargeRange,
        lightningChargeIndex
    );

    return {
        labels,
        soulstones,
        markers,
        abilities: {
            [lightningChargeId]: lightningChargeArr,
        },
    };
}

function freya(sheet, freyaRange) {
    const labels = [];
    const labelsRange = sheet.getRange(freyaRange.labels);

    const freyaTank = labelsRange.getCell(1, 1).getValue();
    labels.push({ label: "Freya Tank", value: [freyaTank] });

    const addsTank = labelsRange.getCell(1, 4).getValue();
    labels.push({ label: "Adds Tank", value: [addsTank] });

    const tidalWaveRange = sheet.getRange(freyaRange.tidalWave);
    const tidalWaveValues = getValuesFromRange(tidalWaveRange);
    labels.push({ label: "Tidal Wave Kicks", value: tidalWaveValues });

    const lightningLashRange = sheet.getRange(freyaRange.lightningLash);
    const lightningLashValues = getValuesFromRange(lightningLashRange);
    labels.push({ label: "Lightning Lash Kicks", value: lightningLashValues });

    const soulstones = parseSoulstones(sheet);
    const markers = {};

    const groundTremorId = 62859;
    const groundTremorRange = sheet.getRange(freyaRange.groundTremor);
    const groundTremorIndex = [
        { row: 1, column: 1 },
        { row: 2, column: 1 },
        { row: 3, column: 1 },
        { row: 1, column: 4 },
        { row: 2, column: 4 },
        { row: 3, column: 4 },
    ];
    const groundTremorArr = parseAbility(groundTremorRange, groundTremorIndex);

    return {
        labels,
        soulstones,
        markers,
        abilities: {
            [groundTremorId]: groundTremorArr,
        },
    };
}

function mimiron(sheet, mimironRange) {
    const labels = [];
    const labelsRange = sheet.getRange(mimironRange.labels);

    const bossTank = labelsRange.getCell(1, 1).getValue();
    labels.push({ label: "Boss Tank", value: [bossTank] });

    const magneticCoreRange = sheet.getRange(mimironRange.magneticCore);
    const magneticCoreValue = magneticCoreRange.getCell(1, 1).getValue();
    labels.push({ label: "Magnetic Core", value: [magneticCoreValue] });

    const leftSideRange = sheet.getRange(mimironRange.leftSide);
    const leftSideValues = getValuesFromRange(leftSideRange);
    labels.push({ label: "Left Side", value: leftSideValues });

    const rightSideRange = sheet.getRange(mimironRange.rightSide);
    const rightSideValues = getValuesFromRange(rightSideRange);
    labels.push({ label: "Right Side", value: rightSideValues });

    const ssLabel = sheet
        .getRange(mimironRange.soulstones)
        .getCell(1, 1)
        .getValue();
    const soulstones = parseSoulstones(sheet, ssLabel);

    const markersRange = sheet.getRange(mimironRange.markers);
    const markersIndex = [
        { marker: { row: 1, column: 1 }, player: { row: 2, column: 1 } },
        { marker: { row: 1, column: 4 }, player: { row: 2, column: 4 } },
    ];
    const markers = parseMarkers(markersRange, markersIndex);

    const plasmaBlastId = 64529;
    const plasmaBlastRange = sheet.getRange(mimironRange.plasmaBlast);
    const plasmaBlastIndex = [
        { row: 1, column: 1 },
        { row: 2, column: 1 },
        { row: 1, column: 4 },
        { row: 2, column: 4 },
    ];
    const plasmaBlastArr = parseAbility(plasmaBlastRange, plasmaBlastIndex);

    const heatWaveId = 64533;
    const heatWaveRange = sheet.getRange(mimironRange.heatWave);
    const heatWaveIndex = [
        { row: 1, column: 1 },
        { row: 2, column: 1 },
        { row: 3, column: 1 },
        { row: 4, column: 1 },
        { row: 1, column: 4 },
        { row: 2, column: 4 },
        { row: 3, column: 4 },
        { row: 4, column: 4 },
    ];
    const heatWaveArr = parseAbility(heatWaveRange, heatWaveIndex);

    return {
        labels,
        soulstones,
        markers,
        abilities: {
            [plasmaBlastId]: plasmaBlastArr,
            [heatWaveId]: heatWaveArr,
        },
    };
}

function vezax(sheet, vezaxRange) {
    const labels = [];
    const labelsRange = sheet.getRange(vezaxRange.labels);

    const bossTank = labelsRange.getCell(1, 1).getValue();
    labels.push({ label: "Boss Tank", value: [bossTank] });

    const leftSideRange = sheet.getRange(vezaxRange.leftSide);
    const leftSideValues = getValuesFromRange(leftSideRange);
    labels.push({ label: "Left Side", value: leftSideValues });

    const rightSideRange = sheet.getRange(vezaxRange.rightSide);
    const rightSideValues = getValuesFromRange(rightSideRange);
    labels.push({ label: "Right Side", value: rightSideValues });

    const soulstones = parseSoulstones(sheet);

    const markersRange = sheet.getRange(vezaxRange.markers);
    const markersIndex = [
        { marker: { row: 1, column: 1 }, player: { row: 2, column: 1 } },
        { marker: { row: 1, column: 4 }, player: { row: 2, column: 4 } },
    ];
    const markers = parseMarkers(markersRange, markersIndex);

    const searingFlamesId = 62661;
    const searingFlamesRange = sheet.getRange(vezaxRange.searingFlames);
    const searingFlamesArr = [
        {
            number: 1,
            count: 1,
            type: "SINGLE",
            cooldowns: [
                {
                    player: searingFlamesRange.getCell(1, 2).getValue(),
                    cooldown: getCooldownId("Kick"),
                },
            ],
            phrase: "",
        },
        {
            number: 2,
            count: 1,
            type: "SINGLE",
            cooldowns: [
                {
                    player: searingFlamesRange.getCell(1, 4).getValue(),
                    cooldown: getCooldownId("Kick"),
                },
            ],
            phrase: "",
        },
        {
            number: 3,
            count: 1,
            type: "SINGLE",
            cooldowns: [
                {
                    player: searingFlamesRange.getCell(1, 6).getValue(),
                    cooldown: getCooldownId("Kick"),
                },
            ],
            phrase: "",
        },
    ];

    return {
        labels,
        soulstones,
        markers,
        abilities: {
            [searingFlamesId]: searingFlamesArr,
        },
    };
}

function yogg(sheet, yoggRange) {
    const labels = [];
    const labelsRange = sheet.getRange(yoggRange.labels);

    const addTank = labelsRange.getCell(1, 1).getValue();
    labels.push({ label: "Add Tank", value: [addTank] });

    const tauntTank = labelsRange.getCell(2, 1).getValue();
    labels.push({ label: "Taunt Tank", value: [tauntTank] });

    const p1Leader = labelsRange.getCell(3, 1).getValue();
    labels.push({ label: "P1 Leader {rt3}", value: [p1Leader] });

    const portalsRange = sheet.getRange(yoggRange.portals);
    const portals1Value = [
        portalsRange.getCell(1, 3).getValue(),
        portalsRange.getCell(2, 3).getValue(),
        portalsRange.getCell(3, 3).getValue(),
        portalsRange.getCell(4, 3).getValue(),
        portalsRange.getCell(5, 3).getValue(),
    ];
    const portals2Value = [
        portalsRange.getCell(1, 6).getValue(),
        portalsRange.getCell(2, 6).getValue(),
        portalsRange.getCell(3, 6).getValue(),
        portalsRange.getCell(4, 6).getValue(),
        portalsRange.getCell(5, 6).getValue(),
    ];
    labels.push({ label: "Portals #1-#5", value: portals1Value });
    labels.push({ label: "Portals #6-#10", value: portals2Value });

    const p3TauntRange = sheet.getRange(yoggRange.p3Taunt);

    const p3Star = p3TauntRange.getCell(1, 3).getValue();
    const p3StarFormat = `{rt1}${p3Star}`;

    const p3Circle = p3TauntRange.getCell(2, 3).getValue();
    const p3CircleFormat = `{rt2}${p3Circle}`;

    const p3Square = p3TauntRange.getCell(3, 3).getValue();
    const p3SquareFormat = `{rt6}${p3Square}`;

    const p3Triangle = p3TauntRange.getCell(1, 6).getValue();
    const p3TriangleFormat = `{rt4}${p3Triangle}`;

    const p3Moon = p3TauntRange.getCell(2, 6).getValue();
    const p3MoonFormat = `{rt5}${p3Moon}`;

    labels.push({
        label: "P3 Taunts",
        value: [
            p3StarFormat,
            p3CircleFormat,
            p3SquareFormat,
            p3TriangleFormat,
            p3MoonFormat,
        ],
    });

    const ssLabel = sheet
        .getRange(yoggRange.soulstones)
        .getCell(1, 1)
        .getValue();
    const soulstones = parseSoulstones(sheet, ssLabel);

    const markersRange = sheet.getRange(yoggRange.markers);
    const markersIndex = [
        { marker: { row: 1, column: 1 }, player: { row: 1, column: 3 } },
        { marker: { row: 8, column: 1 }, player: { row: 8, column: 3 } },
    ];
    const markers = parseMarkers(markersRange, markersIndex);

    const guardiansId = 65719;
    const guardiansRange = sheet.getRange(yoggRange.guardians);
    const guardiansIndex = [
        { row: 1, column: 1 },
        { row: 2, column: 1 },
        { row: 3, column: 1 },
        { row: 4, column: 1 },
        { row: 1, column: 4 },
        { row: 2, column: 4 },
        { row: 3, column: 4 },
        { row: 4, column: 4 },
    ];
    const guardiansArr = parseAbility(guardiansRange, guardiansIndex);

    const deafeningRoarId = 64189;
    const deafeningRoarRange = sheet.getRange(yoggRange.deafeningRoar);
    const deafeningRoarIndex = [
        { row: 1, column: 1 },
        { row: 1, column: 4 },
    ];
    const deafeningRoarArr = parseAbility(
        deafeningRoarRange,
        deafeningRoarIndex
    );

    return {
        labels,
        soulstones,
        markers,
        abilities: {
            [guardiansId]: guardiansArr,
            [deafeningRoarId]: deafeningRoarArr,
        },
    };
}
