// Three Scenarios: Spell + CD / Concurrent Spell + CD / Consecutive Spell + CD

const discordUrl =
    "https://discord.com/api/webhooks/1078949454499024946/ChI3lh-dFDx7T_LoPAAoTVQKIiuevjiTTOO1UC4EXa3RCvDQl1hLblriIEhAGxbHYzbe";

const ranges = {
    // Flame Leviathan
    [744]: {},
    // Ignis
    [745]: {
        bossTank: "D16",
        addTank: "G16",
        flameJets: "B18:G21",
    },
    // Razorscale
    [746]: {
        tanks: "D25:D26",
    },
    // XT
    [747]: {
        tanks: "D29",
        tantrum: "B32:G33",
    },
    // Iron Council
    [748]: {
        labels: "D53:G54",
        staticDisruptionHealing: "D55:G55",
        staticDisruptionSoakers: "D56:G56",
        soulstones: "B52:G52",
        runeOfDeath: "B58:G58",
        runeOfPower: "B60:G61",
    },
    // Kologarn
    [749]: {
        tanks: "D36",
        shockwave: "B38:G39",
        leftArm: "G36",
    },
    // Auriaya
    [750]: {
        labels: "L9",
        pull: "J11:O11",
        screech: "J13:O13",
    },
    // Hodir
    [751]: {
        labels: "L16",
        fireRefresh: "O23",
        leftSide: "J25:L27",
        rightSide: "M25:O27",
        skullDooms: "J29:L31",
        crossDooms: "M29:O31",
        markers: "J21:O23",
        frozenBlows: "J18:O19",
    },
    // Thorim
    [752]: {
        labels: "L35:O35",
        hallway: "J37:L41",
        arena: "M37:O41",
        circle: "K43:O43",
        diamond: "K44:O44",
        square: "K45:O45",
        moon: "K46:O46",
        triangle: "K47:O47",
        leftLeg: "J49:K50",
        middle: "L49:M50",
        rightLeg: "N49:O50",
        soulstones: "J34:O34",
        markers: "J43:K47",
        lightningCharge: "J55:O58",
    },
    // Freya
    [753]: {
        labels: "L61:O61",
        tidalWave: "L62:O62",
        lightningLash: "L63:O63",
        groundTremor: "J65:O67",
    },
    // Mimiron
    [754]: {
        labels: "T10",
        magneticCore: "W10",
        leftSide: "R20:T22",
        rightSide: "U20:W22",
        soulstones: "R9:W9",
        markers: "R19:W20",
        plasmaBlast: "R12:W13",
        heatWave: "R15:W18",
    },
    // Vezax
    [755]: {
        labels: "T26",
        leftSide: "R30:T32",
        rightSide: "U30:W32",
        markers: "R29:W30",
        searingFlames: "R28:W28",
    },
    // Yogg
    [756]: {
        labels: "T38:T40",
        portals: "R49:W53",
        p3Taunt: "R63:W65",
        soulstones: "R36:W36",
        markers: "R40:W47",
        guardians: "R42:W45",
        deafeningRoar: "R61:W61",
    },
    // Algalon
    [757]: {
        labels: "D43:G44",
        soulstones: "B42:G42",
        blackHole: "B46:G48",
    },
    // Soulstones
    ["soulstones"]: {
        tank: "AA9:AB16",
        healer: "AA19:AB26",
    },
};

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

function ignis(sheet) {
    const encounterId = 745;
    const ignisRange = ranges[encounterId];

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

function razorscale(sheet) {
    const encounterId = 746;
    const razorscaleRange = ranges[encounterId];

    const labels = [];
    const tankRange = sheet.getRange(razorscaleRange.tanks);

    const bossTank = tankRange.getCell(1, 1).getValue();
    labels.push({ label: "Boss Tank", value: [bossTank] });

    const addTank = tankRange.getCell(2, 1).getValue();
    labels.push({ label: "Final Add Tank", value: [addTank] });

    const soulstones = parseSoulstones(sheet);

    return { labels, soulstones, markers: {}, abilities: {} };
}

function xt(sheet) {
    const encounterId = 747;
    const xtRange = ranges[encounterId];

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

function kologarn(sheet) {
    const encounterId = 749;
    const kologarnRange = ranges[encounterId];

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

function algalon(sheet) {
    const encounterId = 757;
    const algalonRange = ranges[encounterId];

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

function ironCouncil(sheet) {
    const encounterId = 748;
    const icRange = ranges[encounterId];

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

function auriaya(sheet) {
    const encounterId = 750;
    const auriayaRange = ranges[encounterId];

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

function hodir(sheet) {
    const encounterId = 751;
    const hodirRange = ranges[encounterId];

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

function thorim(sheet) {
    const encounterId = 752;
    const thorimRange = ranges[encounterId];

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

function freya(sheet) {
    const encounterId = 753;
    const freyaRange = ranges[encounterId];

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

function mimiron(sheet) {
    const encounterId = 754;
    const mimironRange = ranges[encounterId];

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

function vezax(sheet) {
    const encounterId = 755;
    const vezaxRange = ranges[encounterId];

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

function yogg(sheet) {
    const encounterId = 756;
    const yoggRange = ranges[encounterId];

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
