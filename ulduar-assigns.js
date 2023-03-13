// Three Scenarios: Spell + CD / Concurrent Spell + CD / Consecutive Spell + CD

async function exportUlduarAssigns() {
    const data = {};
    const sheet = SpreadsheetApp.getActiveSheet();

    const ignisData = ignis(sheet);
    data[745] = ignisData;

    const razorscaleData = razorscale(sheet);
    data[746] = razorscaleData;

    const xtData = xt(sheet);
    data[747] = xtData;

    const koloData = kologarn(sheet);
    data[749] = koloData;

    const algalonData = algalon(sheet);
    data[757] = algalonData;

    const ironCouncilData = ironCouncil(sheet);
    data[748] = ironCouncilData;

    const auriayaData = auriaya(sheet);
    data[750] = auriayaData;

    const hodirData = hodir(sheet);
    data[751] = hodirData;

    const thorimData = thorim(sheet);
    data[752] = thorimData;

    const freyaData = freya(sheet);
    data[753] = freyaData;

    const mimironData = mimiron(sheet);
    data[754] = mimironData;

    const vezaxData = vezax(sheet);
    data[755] = vezaxData;

    const yoggData = yogg(sheet);
    data[756] = yoggData;

    const dataStr = JSON.stringify(data);
    const response = await postToPastebin(dataStr);
    if (response !== null) {
        postMessageToDiscord(response);
    }
}

async function postToPastebin(message) {
    message = message || "Hello World!";

    var discordUrl = "https://paste.c-net.org/";

    var params = {
        headers: {},
        method: "POST",
        payload: message,
        muteHttpExceptions: true,
    };

    var response = await UrlFetchApp.fetch(discordUrl, params);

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

    var discordUrl =
        "https://discord.com/api/webhooks/1078949454499024946/ChI3lh-dFDx7T_LoPAAoTVQKIiuevjiTTOO1UC4EXa3RCvDQl1hLblriIEhAGxbHYzbe";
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
            range = "AA9:AB16";
        } else if (id.includes("Healer")) {
            range = "AA19:AB26";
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

function ignis(sheet) {
    const labels = [];
    const bossTankRange = sheet.getRange("D16");
    const bossTank = bossTankRange.getCell(1, 1).getValue();
    labels.push({ label: "Boss Tank", value: [bossTank] });

    const addTankRange = sheet.getRange("G16");
    const addTank = addTankRange.getCell(1, 1).getValue();
    labels.push({ label: "Add Tank", value: [addTank] });

    const soulstones = parseSoulstones(sheet);

    const flameJetsId = 63472;
    const flameJetsRange = sheet.getRange("B18:G21");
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

function razorscale(sheet) {
    const labels = [];
    const tankRange = sheet.getRange("D25:D26");

    const bossTank = tankRange.getCell(1, 1).getValue();
    labels.push({ label: "Boss Tank", value: [bossTank] });

    const addTank = tankRange.getCell(2, 1).getValue();
    labels.push({ label: "Final Add Tank", value: [addTank] });

    const soulstones = parseSoulstones(sheet);

    return { labels, soulstones, markers: {}, abilities: {} };
}

function xt(sheet) {
    const labels = [];
    const tankRange = sheet.getRange("D29");

    const bossTank = tankRange.getCell(1, 1).getValue();
    labels.push({ label: "Boss Tank", value: [bossTank] });

    const soulstones = parseSoulstones(sheet);

    const tantrumId = 62776;
    const tantrumRange = sheet.getRange("B32:G33");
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

function kologarn(sheet) {
    const labels = [];
    const tankRange = sheet.getRange("D36");

    const bossTank = tankRange.getCell(1, 1).getValue();
    labels.push({ label: "Boss Tank", value: [bossTank] });

    const soulstones = parseSoulstones(sheet);

    const shockwaveId = 63982;
    const shockwaveRange = sheet.getRange("B38:G39");
    const shockwaveIndex = [
        { row: 1, column: 1 },
        { row: 2, column: 1 },
        { row: 1, column: 4 },
        { row: 2, column: 4 },
    ];
    const shockwaveArr = parseAbility(shockwaveRange, shockwaveIndex);

    const leftArmId = 32933;
    const leftArmRange = sheet.getRange("G36");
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

function algalon(sheet) {
    const labels = [];
    const labelsRange = sheet.getRange("D43:G44");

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

    const ssLabel = sheet.getRange("B42:G42").getCell(1, 1).getValue();
    const soulstones = parseSoulstones(sheet, ssLabel);

    const blackHoleId = 65108;
    const blackHoleRange = sheet.getRange("B46:G48");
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

function ironCouncil(sheet) {
    const labels = [];
    const labelsRange = sheet.getRange("D53:G54");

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

    const staticDisruptionHealingRange = sheet.getRange("D55:G55");
    const staticDisruptionHealingValues = getValuesFromRange(
        staticDisruptionHealingRange
    );
    labels.push({
        label: "Static Disruption Healing",
        value: staticDisruptionHealingValues,
    });

    const staticDisruptionSoakingRange = sheet.getRange("D56:G56");
    const staticDisruptionSoakingValues = getValuesFromRange(
        staticDisruptionSoakingRange
    );
    labels.push({
        label: "Static Disruption Soakers",
        value: staticDisruptionSoakingValues,
    });

    const ssLabel = sheet.getRange("B52:G52").getCell(1, 1).getValue();
    const soulstones = parseSoulstones(sheet, ssLabel);

    const runeOfDeathId = 63490;
    const runeOfDeathRange = sheet.getRange("B58:G58");
    const runeOfDeathIndex = [
        { row: 1, column: 1 },
        { row: 1, column: 4 },
    ];
    const runeOfDeathArr = parseAbility(runeOfDeathRange, runeOfDeathIndex);

    const runeOfPowerId = 61973;
    const runeOfPowerRange = sheet.getRange("B60:G61");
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

function auriaya(sheet) {
    const labels = [];
    const labelsRange = sheet.getRange("L9");

    const bossTank = labelsRange.getCell(1, 1).getValue();
    labels.push({ label: "Boss Tank", value: [bossTank] });

    const soulstones = parseSoulstones(sheet);

    const pullId = 750;
    const pullRange = sheet.getRange("J11:O11");
    const pullIndex = [
        { row: 1, column: 1 },
        { row: 1, column: 4 },
    ];
    const pullArr = parseAbility(pullRange, pullIndex);

    const screechId = 64688;
    const screechRange = sheet.getRange("J13:O13");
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

function hodir(sheet) {
    const labels = [];
    const labelsRange = sheet.getRange("L16");

    const bossTank = labelsRange.getCell(1, 1).getValue();
    labels.push({ label: "Boss Tank", value: [bossTank] });

    const fireRefreshRange = sheet.getRange("O23");
    const fireRefreshPlayer = fireRefreshRange.getCell(1, 1).getValue();
    labels.push({ label: "Fire Refresh", value: [fireRefreshPlayer] });

    const leftSideRange = sheet.getRange("J25:L27");
    const leftSideValues = getValuesFromRange(leftSideRange);
    labels.push({ label: "Left Side", value: leftSideValues });

    const rightSideRange = sheet.getRange("M25:O27");
    const rightSideValues = getValuesFromRange(rightSideRange);
    labels.push({ label: "Right Side", value: rightSideValues });

    const skullDoomsRange = sheet.getRange("J29:L31");
    const skullDoomsValues = getValuesFromRange(skullDoomsRange);
    labels.push({ label: "{rt8}Dooms", value: skullDoomsValues });

    const crossDoomsRange = sheet.getRange("M29:O31");
    const crossDoomsValues = getValuesFromRange(crossDoomsRange);
    labels.push({ label: "{rt7}Dooms", value: crossDoomsValues });

    const soulstones = parseSoulstones(sheet);

    const markersRange = sheet.getRange("J21:O23");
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
    const frozenBlowsRange = sheet.getRange("J18:O19");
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

function thorim(sheet) {
    const labels = [];
    const labelsRange = sheet.getRange("L35:O35");

    const startingTank = labelsRange.getCell(1, 1).getValue();
    labels.push({ label: "Starting Tank", value: [startingTank] });

    const mcSPriest = labelsRange.getCell(1, 4).getValue();
    labels.push({ label: "Mind Control SPriest", value: [mcSPriest] });

    const hallwayRange = sheet.getRange("J37:L41");
    const hallwayValues = getValuesFromRange(hallwayRange);
    labels.push({ label: "Hallway", value: ["Ranged", ...hallwayValues] });

    const arenaRange = sheet.getRange("M37:O41");
    const arenaValues = getValuesFromRange(arenaRange);
    labels.push({ label: "Arena", value: ["Melee", ...arenaValues] });

    const p2CircleRange = sheet.getRange("K43:O43");
    const p2CircleValues = getValuesFromRange(p2CircleRange);
    labels.push({ label: "P2 {rt2}", value: p2CircleValues });

    const p2DiamondRange = sheet.getRange("K44:O44");
    const p2DiamondValues = getValuesFromRange(p2DiamondRange);
    labels.push({ label: "P2 {rt3}", value: p2DiamondValues });

    const p2SquareRange = sheet.getRange("K45:O45");
    const p2SquareValues = getValuesFromRange(p2SquareRange);
    labels.push({ label: "P2 {rt6}", value: p2SquareValues });

    const p2MoonRange = sheet.getRange("K46:O46");
    const p2MoonValues = getValuesFromRange(p2MoonRange);
    labels.push({ label: "P2 {rt5}", value: p2MoonValues });

    const p2TriangleRange = sheet.getRange("K47:O47");
    const p2TriangleValues = getValuesFromRange(p2TriangleRange);
    labels.push({ label: "P2 {rt4}", value: p2TriangleValues });

    const leftLegRange = sheet.getRange("J49:K50");
    const leftLegValues = getValuesFromRange(leftLegRange);
    labels.push({ label: "Left Leg", value: leftLegValues });

    const middleRange = sheet.getRange("L49:M50");
    const middleValues = getValuesFromRange(middleRange);
    labels.push({ label: "Middle", value: middleValues });

    const rightRange = sheet.getRange("N49:O50");
    const rightValues = getValuesFromRange(rightRange);
    labels.push({ label: "Right", value: rightValues });

    const mc100Range = sheet.getRange("J52:K53");
    const mc100Values = getValuesFromRange(mc100Range);
    // labels.push({ label: "MC Buff 100% - 66%", value: mc100Values });

    const mc66Range = sheet.getRange("L52:M53");
    const mc66Values = getValuesFromRange(mc66Range);
    // labels.push({ label: "MC Buff 66% - 33%", value: mc66Values });

    const mc33Range = sheet.getRange("N52:O53");
    const mc33Values = getValuesFromRange(mc33Range);
    // labels.push({ label: "MC Buff 33% - 0%", value: mc33Values });

    const ssLabel = sheet.getRange("J34:O34").getCell(1, 1).getValue();
    const soulstones = parseSoulstones(sheet, ssLabel);

    const markersRange = sheet.getRange("J43:K47");
    const markersIndex = [
        { marker: { row: 1, column: 1 }, player: { row: 1, column: 2 } },
        { marker: { row: 2, column: 1 }, player: { row: 2, column: 2 } },
        { marker: { row: 3, column: 1 }, player: { row: 3, column: 2 } },
        { marker: { row: 4, column: 1 }, player: { row: 4, column: 2 } },
        { marker: { row: 5, column: 1 }, player: { row: 5, column: 2 } },
    ];
    const markers = parseMarkers(markersRange, markersIndex);

    const lightningChargeId = 62466;
    const lightningChargeRange = sheet.getRange("J55:O58");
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

function freya(sheet) {
    const labels = [];
    const labelsRange = sheet.getRange("L61:O61");

    const freyaTank = labelsRange.getCell(1, 1).getValue();
    labels.push({ label: "Freya Tank", value: [freyaTank] });

    const addsTank = labelsRange.getCell(1, 4).getValue();
    labels.push({ label: "Adds Tank", value: [addsTank] });

    const tidalWaveRange = sheet.getRange("L62:O62");
    const tidalWaveValues = getValuesFromRange(tidalWaveRange);
    labels.push({ label: "Tidal Wave Kicks", value: tidalWaveValues });

    const lightningLashRange = sheet.getRange("L63:O63");
    const lightningLashValues = getValuesFromRange(lightningLashRange);
    labels.push({ label: "Lightning Lash Kicks", value: lightningLashValues });

    const soulstones = parseSoulstones(sheet);
    const markers = {};

    const groundTremorId = 62859;
    const groundTremorRange = sheet.getRange("J65:O67");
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

function mimiron(sheet) {
    const labels = [];
    const labelsRange = sheet.getRange("T10");

    const bossTank = labelsRange.getCell(1, 1).getValue();
    labels.push({ label: "Boss Tank", value: [bossTank] });

    const magneticCoreRange = sheet.getRange("W10");
    const magneticCoreValue = magneticCoreRange.getCell(1, 1).getValue();
    labels.push({ label: "Magnetic Core", value: [magneticCoreValue] });

    const leftSideRange = sheet.getRange("R20:T22");
    const leftSideValues = getValuesFromRange(leftSideRange);
    labels.push({ label: "Left Side", value: leftSideValues });

    const rightSideRange = sheet.getRange("U20:W22");
    const rightSideValues = getValuesFromRange(rightSideRange);
    labels.push({ label: "Right Side", value: rightSideValues });

    const ssLabel = sheet.getRange("R9:W9").getCell(1, 1).getValue();
    const soulstones = parseSoulstones(sheet, ssLabel);

    const markersRange = sheet.getRange("R19:W20");
    const markersIndex = [
        { marker: { row: 1, column: 1 }, player: { row: 2, column: 1 } },
        { marker: { row: 1, column: 4 }, player: { row: 2, column: 4 } },
    ];
    const markers = parseMarkers(markersRange, markersIndex);

    const plasmaBlastId = 64529;
    const plasmaBlastRange = sheet.getRange("R12:W13");
    const plasmaBlastIndex = [
        { row: 1, column: 1 },
        { row: 2, column: 1 },
        { row: 1, column: 4 },
        { row: 2, column: 4 },
    ];
    const plasmaBlastArr = parseAbility(plasmaBlastRange, plasmaBlastIndex);

    const heatWaveId = 64533;
    const heatWaveRange = sheet.getRange("R15:W18");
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

function vezax(sheet) {
    const labels = [];
    const labelsRange = sheet.getRange("T26");

    const bossTank = labelsRange.getCell(1, 1).getValue();
    labels.push({ label: "Boss Tank", value: [bossTank] });

    const leftSideRange = sheet.getRange("R30:T32");
    const leftSideValues = getValuesFromRange(leftSideRange);
    labels.push({ label: "Left Side", value: leftSideValues });

    const rightSideRange = sheet.getRange("U30:W32");
    const rightSideValues = getValuesFromRange(rightSideRange);
    labels.push({ label: "Right Side", value: rightSideValues });

    const soulstones = parseSoulstones(sheet);

    const markersRange = sheet.getRange("R29:W30");
    const markersIndex = [
        { marker: { row: 1, column: 1 }, player: { row: 2, column: 1 } },
        { marker: { row: 1, column: 4 }, player: { row: 2, column: 4 } },
    ];
    const markers = parseMarkers(markersRange, markersIndex);

    const searingFlamesId = 62661;
    const searingFlamesRange = sheet.getRange("R28:W28");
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

function yogg(sheet) {
    const labels = [];
    const labelsRange = sheet.getRange("T38:T40");

    const addTank = labelsRange.getCell(1, 1).getValue();
    labels.push({ label: "Add Tank", value: [addTank] });

    const tauntTank = labelsRange.getCell(2, 1).getValue();
    labels.push({ label: "Taunt Tank", value: [tauntTank] });

    const p1Leader = labelsRange.getCell(3, 1).getValue();
    labels.push({ label: "P1 Leader {rt3}", value: [p1Leader] });

    const p2Range = sheet.getRange("T47");
    const p2Leader = p2Range.getCell(1, 1).getValue();
    labels.push({ label: "P2 Leader {rt6}", value: [p2Leader] });

    const portalsRange = sheet.getRange("R49:W53");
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

    const groupARange = sheet.getRange("R57:T57");
    const groupAValues = getValuesFromRange(groupARange);
    // labels.push({ label: "Brain Group A", value: groupAValues });

    const groupBRange = sheet.getRange("U57:W57");
    const groupBValues = getValuesFromRange(groupBRange);
    // labels.push({ label: "Brain Group B", value: groupBValues });

    const groupCRange = sheet.getRange("R59:T59");
    const groupCValues = getValuesFromRange(groupCRange);
    // labels.push({ label: "Brain Group C", value: groupCValues });

    const groupDRange = sheet.getRange("U59:W59");
    const groupDValues = getValuesFromRange(groupDRange);
    // labels.push({ label: "Brain Group D", value: groupDValues });

    const p3TauntRange = sheet.getRange("R63:W65");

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

    const ssLabel = sheet.getRange("R36:W36").getCell(1, 1).getValue();
    const soulstones = parseSoulstones(sheet, ssLabel);

    const markersRange = sheet.getRange("R40:W47");
    const markersIndex = [
        { marker: { row: 1, column: 1 }, player: { row: 1, column: 3 } },
        { marker: { row: 8, column: 1 }, player: { row: 8, column: 3 } },
    ];
    const markers = parseMarkers(markersRange, markersIndex);

    const guardiansId = 65719;
    const guardiansRange = sheet.getRange("R42:W45");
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
    const deafeningRoarRange = sheet.getRange("R61:W61");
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
