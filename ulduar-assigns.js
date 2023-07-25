// Three Scenarios: Spell + CD / Concurrent Spell + CD / Consecutive Spell + CD

const discordUrl =
    "https://discord.com/api/webhooks/1078949454499024946/ChI3lh-dFDx7T_LoPAAoTVQKIiuevjiTTOO1UC4EXa3RCvDQl1hLblriIEhAGxbHYzbe";

const ranges = {
    // Trash
    [1]: {
        base: {
            letter: "B",
            number: 8,
        },
        labels: {
            startLetter: 0,
            startNumber: 1,
            endLetter: 5,
            endNumber: 9,
        },
        markers: {
            startLetter: 0,
            startNumber: 11,
            endLetter: 5,
            endNumber: 12,
        },
    },
    // Flame Leviathan
    [744]: {
        base: {
            letter: "B",
            number: 22,
        },
        teleport: {
            startLetter: 3,
            startNumber: 0,
            endLetter: 6,
            endNumber: 0,
        },
        sieges: {
            startLetter: 1,
            startNumber: 1,
            endLetter: 5,
            endNumber: 2,
        },
        demos: {
            startLetter: 1,
            startNumber: 3,
            endLetter: 5,
            endNumber: 6,
        },
        markers: {
            startLetter: 0,
            startNumber: 8,
            endLetter: 5,
            endNumber: 10,
        },
        endingMsgs: {
            startLetter: 0,
            startNumber: 12,
            endLetter: 5,
            endNumber: 14,
        },
    },
    // Ignis
    [745]: {
        base: {
            letter: "B",
            number: 38,
        },
        teleport: {
            startLetter: 3,
            startNumber: 0,
            endLetter: 6,
            endNumber: 0,
        },
        bossTank: {
            startLetter: 2,
            startNumber: 1,
            endLetter: null,
            endNumber: null,
        },
        armorDebuff: {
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
        markers: {
            startLetter: 0,
            startNumber: 8,
            endLetter: 5,
            endNumber: 9,
        },
        endingMsgs: {
            startLetter: 0,
            startNumber: 11,
            endLetter: 5,
            endNumber: 13,
        },
    },
    // Razorscale
    [746]: {
        base: {
            letter: "B",
            number: 53,
        },
        teleport: {
            startLetter: 3,
            startNumber: 0,
            endLetter: 6,
            endNumber: 0,
        },
        tanks: {
            startLetter: 2,
            startNumber: 2,
            endLetter: 2,
            endNumber: 3,
        },
        armorDebuff: {
            startLetter: 5,
            startNumber: 2,
            endLetter: null,
            endNumber: null,
        },
        bops: {
            startLetter: 0,
            startNumber: 5,
            endLetter: 5,
            endNumber: 7,
        },
        markers: {
            startLetter: 0,
            startNumber: 9,
            endLetter: 5,
            endNumber: 10,
        },
        endingMsgs: {
            startLetter: 0,
            startNumber: 12,
            endLetter: 5,
            endNumber: 14,
        },
    },
    // XT
    [747]: {
        base: {
            letter: "B",
            number: 69,
        },
        teleport: {
            startLetter: 3,
            startNumber: 0,
            endLetter: 6,
            endNumber: 0,
        },
        labels: {
            startLetter: 2,
            startNumber: 1,
            endLetter: 5,
            endNumber: 2,
        },
        tantrum: {
            startLetter: 0,
            startNumber: 4,
            endLetter: 5,
            endNumber: 5,
        },
        markers: {
            startLetter: 0,
            startNumber: 7,
            endLetter: 5,
            endNumber: 8,
        },
        endingMsgs: {
            startLetter: 0,
            startNumber: 10,
            endLetter: 5,
            endNumber: 12,
        },
    },
    // Iron Council
    [748]: {
        base: {
            letter: "B",
            number: 83,
        },
        teleport: {
            startLetter: 3,
            startNumber: 0,
            endLetter: 6,
            endNumber: 0,
        },
        labels: {
            startLetter: 2,
            startNumber: 3,
            endLetter: 5,
            endNumber: 6,
        },
        staticDisruptionHealing: {
            startLetter: 2,
            startNumber: 7,
            endLetter: 5,
            endNumber: 7,
        },
        staticDisruptionSoakers: {
            startLetter: 2,
            startNumber: 8,
            endLetter: 5,
            endNumber: 8,
        },
        soulstones: {
            startLetter: 0,
            startNumber: 2,
            endLetter: 5,
            endNumber: 2,
        },
        runeOfDeath: {
            startLetter: 0,
            startNumber: 10,
            endLetter: 5,
            endNumber: 10,
        },
        runeOfPower: {
            startLetter: 0,
            startNumber: 12,
            endLetter: 5,
            endNumber: 13,
        },
        markers: {
            startLetter: 0,
            startNumber: 15,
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
    // Kologarn
    [749]: {
        base: {
            letter: "J",
            number: 25,
        },
        teleport: {
            startLetter: 3,
            startNumber: 0,
            endLetter: 6,
            endNumber: 0,
        },
        labels: {
            startLetter: 2,
            startNumber: 1,
            endLetter: 5,
            endNumber: 7,
        },
        shockwave: {
            startLetter: 0,
            startNumber: 9,
            endLetter: 5,
            endNumber: 10,
        },
        markers: {
            startLetter: 0,
            startNumber: 12,
            endLetter: 5,
            endNumber: 13,
        },
        endingMsgs: {
            startLetter: 0,
            startNumber: 15,
            endLetter: 5,
            endNumber: 17,
        },
    },
    // Auriaya
    [750]: {
        base: {
            letter: "J",
            number: 44,
        },

        teleport: {
            startLetter: 3,
            startNumber: 0,
            endLetter: 6,
            endNumber: 0,
        },
        labels: {
            startLetter: 2,
            startNumber: 1,
            endLetter: null,
            endNumber: null,
        },
        armorDebuff: {
            startLetter: 5,
            startNumber: 1,
            endLetter: null,
            endNumber: null,
        },
        fearWard: {
            startLetter: 0,
            startNumber: 3,
            endLetter: 5,
            endNumber: 3,
        },
        pull: {
            startLetter: 0,
            startNumber: 5,
            endLetter: 5,
            endNumber: 5,
        },
        screech: {
            startLetter: 0,
            startNumber: 7,
            endLetter: 5,
            endNumber: 7,
        },
        feralDefender: {
            startLetter: 0,
            startNumber: 9,
            endLetter: 5,
            endNumber: 10,
        },
        markers: {
            startLetter: 0,
            startNumber: 12,
            endLetter: 5,
            endNumber: 13,
        },
        endingMsgs: {
            startLetter: 0,
            startNumber: 15,
            endLetter: 5,
            endNumber: 17,
        },
    },
    // Hodir
    [751]: {
        base: {
            letter: "J",
            number: 63,
        },
        teleport: {
            startLetter: 3,
            startNumber: 0,
            endLetter: 6,
            endNumber: 0,
        },
        labels: {
            startLetter: 2,
            startNumber: 1,
            endLetter: null,
            endNumber: null,
        },
        armorDebuff: {
            startLetter: 5,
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
        frozenBlows: {
            startLetter: 0,
            startNumber: 3,
            endLetter: 5,
            endNumber: 4,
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
        markers: {
            startLetter: 0,
            startNumber: 6,
            endLetter: 5,
            endNumber: 8,
        },
        endingMsgs: {
            startLetter: 0,
            startNumber: 14,
            endLetter: 5,
            endNumber: 16,
        },
    },
    // Thorim
    [752]: {
        base: {
            letter: "J",
            number: 81,
        },
        teleport: {
            startLetter: 3,
            startNumber: 0,
            endLetter: 6,
            endNumber: 0,
        },
        labels: {
            startLetter: 2,
            startNumber: 2,
            endLetter: 5,
            endNumber: 4,
        },
        hallway: {
            startLetter: 0,
            startNumber: 6,
            endLetter: 2,
            endNumber: 10,
        },
        arena: {
            startLetter: 3,
            startNumber: 6,
            endLetter: 5,
            endNumber: 10,
        },
        circle: {
            startLetter: 1,
            startNumber: 12,
            endLetter: 5,
            endNumber: 12,
        },
        diamond: {
            startLetter: 1,
            startNumber: 13,
            endLetter: 5,
            endNumber: 13,
        },
        square: {
            startLetter: 1,
            startNumber: 14,
            endLetter: 5,
            endNumber: 14,
        },
        moon: {
            startLetter: 1,
            startNumber: 15,
            endLetter: 5,
            endNumber: 15,
        },
        triangle: {
            startLetter: 1,
            startNumber: 16,
            endLetter: 5,
            endNumber: 16,
        },
        leftLeg: {
            startLetter: 0,
            startNumber: 18,
            endLetter: 1,
            endNumber: 19,
        },
        middle: {
            startLetter: 2,
            startNumber: 18,
            endLetter: 3,
            endNumber: 19,
        },
        rightLeg: {
            startLetter: 4,
            startNumber: 18,
            endLetter: 5,
            endNumber: 19,
        },
        lightningCharge: {
            startLetter: 0,
            startNumber: 21,
            endLetter: 5,
            endNumber: 24,
        },
        soulstones: {
            startLetter: 0,
            startNumber: 1,
            endLetter: 5,
            endNumber: 1,
        },
        markers: {
            startLetter: 0,
            startNumber: 12,
            endLetter: 1,
            endNumber: 16,
        },
        endingMsgs: {
            startLetter: 0,
            startNumber: 26,
            endLetter: 5,
            endNumber: 28,
        },
    },
    // Freya
    [753]: {
        base: {
            letter: "R",
            number: 8,
        },
        teleport: {
            startLetter: 3,
            startNumber: 0,
            endLetter: 6,
            endNumber: 0,
        },
        labels: {
            startLetter: 2,
            startNumber: 1,
            endLetter: 5,
            endNumber: 3,
        },
        tidalWave: {
            startLetter: 1,
            startNumber: 4,
            endLetter: 5,
            endNumber: 4,
        },
        lightningLash: {
            startLetter: 1,
            startNumber: 5,
            endLetter: 5,
            endNumber: 5,
        },
        lasherCc: {
            startLetter: 1,
            startNumber: 6,
            endLetter: 5,
            endNumber: 6,
        },
        lasherCcTwo: {
            startLetter: 1,
            startNumber: 7,
            endLetter: 5,
            endNumber: 7,
        },
        eonars: {
            startLetter: 2,
            startNumber: 3,
            endLetter: 2,
            endNumber: 3,
        },
        groundTremor: {
            startLetter: 0,
            startNumber: 9,
            endLetter: 5,
            endNumber: 10,
        },
        groundTremorAMs: {
            startLetter: 0,
            startNumber: 12,
            endLetter: 5,
            endNumber: 12,
        },
        markers: {
            startLetter: 0,
            startNumber: 14,
            endLetter: 5,
            endNumber: 15,
        },
        endingMsgs: {
            startLetter: 0,
            startNumber: 17,
            endLetter: 5,
            endNumber: 19,
        },
    },
    // Mimiron
    [754]: {
        base: {
            letter: "R",
            number: 29,
        },
        teleport: {
            startLetter: 3,
            startNumber: 0,
            endLetter: 6,
            endNumber: 0,
        },
        labels: {
            startLetter: 2,
            startNumber: 2,
            endLetter: 5,
            endNumber: 9,
        },
        plasmaBlast: {
            startLetter: 0,
            startNumber: 11,
            endLetter: 5,
            endNumber: 12,
        },
        heatWave: {
            startLetter: 0,
            startNumber: 14,
            endLetter: 5,
            endNumber: 17,
        },
        leftSide: {
            startLetter: 0,
            startNumber: 19,
            endLetter: 2,
            endNumber: 21,
        },
        rightSide: {
            startLetter: 3,
            startNumber: 19,
            endLetter: 5,
            endNumber: 21,
        },
        soulstones: {
            startLetter: 0,
            startNumber: 1,
            endLetter: 5,
            endNumber: 1,
        },
        markers: {
            startLetter: 0,
            startNumber: 23,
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
    // Vezax
    [755]: {
        base: {
            letter: "R",
            number: 59,
        },
        teleport: {
            startLetter: 3,
            startNumber: 0,
            endLetter: 6,
            endNumber: 0,
        },
        labels: {
            startLetter: 2,
            startNumber: 1,
            endLetter: 5,
            endNumber: 3,
        },
        searingFlames: {
            startLetter: 0,
            startNumber: 5,
            endLetter: 5,
            endNumber: 5,
        },
        leftSide: {
            startLetter: 0,
            startNumber: 7,
            endLetter: 2,
            endNumber: 9,
        },
        rightSide: {
            startLetter: 3,
            startNumber: 7,
            endLetter: 5,
            endNumber: 9,
        },
        markers: {
            startLetter: 0,
            startNumber: 11,
            endLetter: 5,
            endNumber: 12,
        },
        endingMsgs: {
            startLetter: 0,
            startNumber: 14,
            endLetter: 5,
            endNumber: 16,
        },
    },
    // Yogg
    [756]: {
        base: {
            letter: "R",
            number: 77,
        },
        teleport: {
            startLetter: 3,
            startNumber: 0,
            endLetter: 6,
            endNumber: 0,
        },
        labels: {
            startLetter: 2,
            startNumber: 3,
            endLetter: 5,
            endNumber: 5,
        },
        guardians: {
            startLetter: 0,
            startNumber: 7,
            endLetter: 5,
            endNumber: 10,
        },
        portals: {
            startLetter: 0,
            startNumber: 12,
            endLetter: 5,
            endNumber: 16,
        },
        bops: {
            startLetter: 0,
            startNumber: 18,
            endLetter: 5,
            endNumber: 18,
        },
        deafeningRoar: {
            startLetter: 0,
            startNumber: 20,
            endLetter: 5,
            endNumber: 20,
        },
        beaconCds: {
            startLetter: 0,
            startNumber: 22,
            endLetter: 5,
            endNumber: 27,
        },
        soulstones: {
            startLetter: 0,
            startNumber: 2,
            endLetter: 5,
            endNumber: 2,
        },
        markers: {
            startLetter: 0,
            startNumber: 29,
            endLetter: 5,
            endNumber: 30,
        },
        endingMsgs: {
            startLetter: 0,
            startNumber: 32,
            endLetter: 5,
            endNumber: 34,
        },
    },
    // Algalon
    [757]: {
        base: {
            letter: "J",
            number: 8,
        },
        teleport: {
            startLetter: 3,
            startNumber: 0,
            endLetter: 6,
            endNumber: 0,
        },
        labels: {
            startLetter: 2,
            startNumber: 2,
            endLetter: 5,
            endNumber: 4,
        },
        soulstones: {
            startLetter: 0,
            startNumber: 1,
            endLetter: 5,
            endNumber: 1,
        },
        blackHole: {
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
        endingMsgs: {
            startLetter: 0,
            startNumber: 13,
            endLetter: 5,
            endNumber: 15,
        },
    },
    // Soulstones
    ["soulstones"]: {
        tank: "AA9:AB16",
        healer: "AA19:AB26",
    },
    ["general"]: {
        markers: "B19:G20",
        automator: "AA37",
        groupSwap: "AA38",
    },
    ["interrupts"]: {
        core: "B114:H131",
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

    const generalData = general(sheet);

    console.log("Start");

    const trashEId = 1;
    const trashRange = parseRange(ranges[trashEId]);
    const trashData = trash(sheet, trashRange);
    data[trashEId] = trashData;

    const flEId = 744;
    const flRange = parseRange(ranges[flEId]);
    const flData = flameLeviathan(sheet, flRange);
    data[flEId] = flData;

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

    console.log("IC");

    const ironCouncilEId = 748;
    const icRange = parseRange(ranges[ironCouncilEId]);
    const ironCouncilData = ironCouncil(sheet, icRange);
    data[ironCouncilEId] = ironCouncilData;

    console.log("Kolo");

    const koloEId = 749;
    const kologarnRange = parseRange(ranges[koloEId]);
    const koloData = kologarn(sheet, kologarnRange);
    data[koloEId] = koloData;

    console.log("Auriaya");

    const auriayaEId = 750;
    const auriayaRange = parseRange(ranges[auriayaEId]);
    const auriayaData = auriaya(sheet, auriayaRange);
    data[auriayaEId] = auriayaData;

    console.log("Hodir");

    const hodirEId = 751;
    const hodirRange = parseRange(ranges[hodirEId]);
    const hodirData = hodir(sheet, hodirRange);
    data[hodirEId] = hodirData;

    console.log("Thorim");

    const thorimEId = 752;
    const thorimRange = parseRange(ranges[thorimEId]);
    const thorimData = thorim(sheet, thorimRange);
    data[thorimEId] = thorimData;

    console.log("Freya");

    const freyaEId = 753;
    const freyaRange = parseRange(ranges[freyaEId]);
    const freyaData = freya(sheet, freyaRange);
    data[freyaEId] = freyaData;

    console.log("Mimiron");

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

    const algalonEId = 757;
    const algalonRange = parseRange(ranges[algalonEId]);
    const algalonData = algalon(sheet, algalonRange);
    data[algalonEId] = algalonData;

    for (const property in data) {
        data[property] = { ...data[property], general: generalData };
    }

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

const teleportMap = {
    ["Teleport to the Prison of Yogg-Saron."]: 94190,
    ["Teleport to the Spark of Imagination."]: 94192,
    ["Teleport to the Conservatory of Life."]: 94194,
    ["Teleport to the Shattered Walkway."]: 94196,
    ["Teleport to the Antechamber of Ulduar."]: 94197,
    ["Teleport to the Scrapyard."]: 94198,
    ["Teleport to the Colossal Forge."]: 94199,
    ["Teleport to the Formation Grounds."]: 94200,
    ["Teleport to the Expedition Base Camp."]: 94201,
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

function getTeleportId(id) {
    const tele = teleportMap[id];
    if (typeof tele === "undefined") {
        return 0;
    }

    return tele;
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

function general(sheet) {
    const markersRange = sheet.getRange(ranges.general.markers);
    const automatorRange = sheet.getRange(ranges.general.automator);
    const groupSwapRange = sheet.getRange(ranges.general.groupSwap);

    const markersIndex = [
        { marker: { row: 1, column: 1 }, player: { row: 1, column: 2 } },
        { marker: { row: 2, column: 1 }, player: { row: 2, column: 2 } },
        { marker: { row: 1, column: 3 }, player: { row: 1, column: 4 } },
        { marker: { row: 2, column: 3 }, player: { row: 2, column: 4 } },
        { marker: { row: 1, column: 5 }, player: { row: 1, column: 6 } },
        { marker: { row: 2, column: 5 }, player: { row: 2, column: 6 } },
    ];
    const markers = parseMarkers(markersRange, markersIndex);
    const automator = automatorRange.getCell(1, 1).getValue();
    const groupSwap = groupSwapRange.getCell(1, 1).getValue();
    return {
        markers,
        automator,
        groupSwap,
    };
}

function trash(sheet, trashRange) {
    const labelsRange = sheet.getRange(trashRange.labels);
    const markersRange = sheet.getRange(trashRange.markers);

    const labels = [];
    for (i = 1; i <= labelsRange.getNumRows(); i++) {
        const labelName = labelsRange.getCell(i, 1).getValue();
        const labelValues = [
            labelsRange.getCell(i, 3).getValue(),
            labelsRange.getCell(i, 4).getValue(),
            labelsRange.getCell(i, 5).getValue(),
            labelsRange.getCell(i, 6).getValue(),
        ];
        const filteredLabelValues = labelValues.filter(
            (v) => v !== null && v !== ""
        );

        if (filteredLabelValues.length > 0) {
            labels.push({ label: labelName, value: filteredLabelValues });
        }
    }

    const markersIndex = [
        { marker: { row: 1, column: 1 }, player: { row: 1, column: 2 } },
        { marker: { row: 2, column: 1 }, player: { row: 2, column: 2 } },
        { marker: { row: 1, column: 3 }, player: { row: 1, column: 4 } },
        { marker: { row: 2, column: 3 }, player: { row: 2, column: 4 } },
        { marker: { row: 1, column: 5 }, player: { row: 1, column: 6 } },
        { marker: { row: 2, column: 5 }, player: { row: 2, column: 6 } },
    ];
    const markers = parseMarkers(markersRange, markersIndex);

    const soulstones = parseSoulstones(sheet);
    const endingMsgs = [];

    return {
        labels,
        soulstones,
        markers,
        abilities: {},
        teleport: 0,
        endingMsgs,
    };
}

function flameLeviathan(sheet, flRange) {
    const labels = [];

    const teleportRange = sheet.getRange(flRange.teleport);
    const siegeRange = sheet.getRange(flRange.sieges);
    const demoRange = sheet.getRange(flRange.demos);
    const markersRange = sheet.getRange(flRange.markers);
    const endingMsgsRange = sheet.getRange(flRange.endingMsgs);

    const teleport = getTeleportId(teleportRange.getCell(1, 1).getValue());

    const buildSiegeString = function (siege, turret) {
        if (siege !== "") {
            if (turret !== "") {
                return `${siege} (${turret})`;
            } else {
                return `${siege}`;
            }
        }
        return "";
    };

    labels.push({
        label: "Siege #1",
        value: [
            buildSiegeString(
                siegeRange.getCell(1, 1).getValue(),
                siegeRange.getCell(2, 1).getValue()
            ),
        ],
    });

    labels.push({
        label: "Siege #2",
        value: [
            buildSiegeString(
                siegeRange.getCell(1, 2).getValue(),
                siegeRange.getCell(2, 2).getValue()
            ),
        ],
    });

    labels.push({
        label: "Siege #3",
        value: [
            buildSiegeString(
                siegeRange.getCell(1, 3).getValue(),
                siegeRange.getCell(2, 3).getValue()
            ),
        ],
    });

    labels.push({
        label: "Siege #4",
        value: [
            buildSiegeString(
                siegeRange.getCell(1, 4).getValue(),
                siegeRange.getCell(2, 4).getValue()
            ),
        ],
    });

    labels.push({
        label: "Siege #5",
        value: [
            buildSiegeString(
                siegeRange.getCell(1, 5).getValue(),
                siegeRange.getCell(2, 5).getValue()
            ),
        ],
    });

    const buildDemoString = function (demo, mech1, mech2, chopper) {
        if (demo !== "") {
            if (mech1 !== "" && mech2 !== "" && chopper !== "") {
                return `${demo} (${mech1}/${mech2}) - ${chopper}`;
            } else if (mech1 !== "" && mech2 !== "") {
                return `${demo} (${mech1}/${mech2})`;
            } else if (mech1 !== "" && chopper !== "") {
                return `${demo} (${mech1}) - ${chopper}`;
            } else if (mech1 !== "") {
                return `${demo} (${mech1})`;
            } else {
                return demo;
            }
        }
    };

    labels.push({
        label: "Demo #1",
        value: [
            buildDemoString(
                demoRange.getCell(1, 1).getValue(),
                demoRange.getCell(2, 1).getValue(),
                demoRange.getCell(3, 1).getValue(),
                demoRange.getCell(4, 1).getValue()
            ),
        ],
    });
    labels.push({
        label: "Demo #2",
        value: [
            buildDemoString(
                demoRange.getCell(1, 2).getValue(),
                demoRange.getCell(2, 2).getValue(),
                demoRange.getCell(3, 2).getValue(),
                demoRange.getCell(4, 2).getValue()
            ),
        ],
    });
    labels.push({
        label: "Demo #3",
        value: [
            buildDemoString(
                demoRange.getCell(1, 3).getValue(),
                demoRange.getCell(2, 3).getValue(),
                demoRange.getCell(3, 3).getValue(),
                demoRange.getCell(4, 3).getValue()
            ),
        ],
    });
    labels.push({
        label: "Demo #4",
        value: [
            buildDemoString(
                demoRange.getCell(1, 4).getValue(),
                demoRange.getCell(2, 4).getValue(),
                demoRange.getCell(3, 4).getValue(),
                demoRange.getCell(4, 4).getValue()
            ),
        ],
    });
    labels.push({
        label: "Demo #5",
        value: [
            buildDemoString(
                demoRange.getCell(1, 5).getValue(),
                demoRange.getCell(2, 5).getValue(),
                demoRange.getCell(3, 5).getValue(),
                demoRange.getCell(4, 5).getValue()
            ),
        ],
    });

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

    const soulstones = parseSoulstones(sheet);

    const endingMsgs = parseEndingMsgs(endingMsgsRange);

    return {
        teleport,
        labels,
        soulstones,
        markers,
        abilities: {},
        endingMsgs,
    };
}

function ignis(sheet, ignisRange) {
    const labels = [];
    const teleportRange = sheet.getRange(ignisRange.teleport);
    const bossTankRange = sheet.getRange(ignisRange.bossTank);
    const armorDebuffRange = sheet.getRange(ignisRange.armorDebuff);
    const flameJetsRange = sheet.getRange(ignisRange.flameJets);
    const markersRange = sheet.getRange(ignisRange.markers);
    const endingMsgsRange = sheet.getRange(ignisRange.endingMsgs);

    const teleport = getTeleportId(teleportRange.getCell(1, 1).getValue());

    const bossTank = bossTankRange.getCell(1, 1).getValue();
    labels.push({ label: "Tank", value: [bossTank] });

    addLabelIfPresent(
        "Armor Debuff",
        [armorDebuffRange.getCell(1, 1).getValue()],
        labels
    );

    const soulstones = parseSoulstones(sheet);

    const flameJetsId = 63472;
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

    const markersIndex = [
        { marker: { row: 1, column: 1 }, player: { row: 1, column: 2 } },
        { marker: { row: 2, column: 1 }, player: { row: 2, column: 2 } },
        { marker: { row: 1, column: 3 }, player: { row: 1, column: 4 } },
        { marker: { row: 2, column: 3 }, player: { row: 2, column: 4 } },
        { marker: { row: 1, column: 5 }, player: { row: 1, column: 6 } },
        { marker: { row: 2, column: 5 }, player: { row: 2, column: 6 } },
    ];

    const markers = parseMarkers(markersRange, markersIndex);
    const endingMsgs = parseEndingMsgs(endingMsgsRange);

    return {
        teleport,
        labels,
        soulstones,
        markers,
        abilities: {
            [flameJetsId]: flameJetsArr,
        },
        endingMsgs,
    };
}

function razorscale(sheet, razorscaleRange) {
    const labels = [];
    const teleportRange = sheet.getRange(razorscaleRange.teleport);
    const tankRange = sheet.getRange(razorscaleRange.tanks);
    const armorDebuffRange = sheet.getRange(razorscaleRange.armorDebuff);
    const wingBuffetRange = sheet.getRange(razorscaleRange.bops);
    const markersRange = sheet.getRange(razorscaleRange.markers);
    const endingMsgsRange = sheet.getRange(razorscaleRange.endingMsgs);

    const teleport = getTeleportId(teleportRange.getCell(1, 1).getValue());

    const bossTank = tankRange.getCell(1, 1).getValue();
    labels.push({ label: "Boss Tank", value: [bossTank] });

    const addTank = tankRange.getCell(2, 1).getValue();
    labels.push({ label: "Final Add Tank", value: [addTank] });

    addLabelIfPresent(
        "Armor Debuff",
        [armorDebuffRange.getCell(1, 1).getValue()],
        labels
    );

    const wingBuffetLabels = [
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
    wingBuffetLabels.forEach((label) => labels.push(label));

    const soulstones = parseSoulstones(sheet);

    const markersIndex = [
        { marker: { row: 1, column: 1 }, player: { row: 1, column: 2 } },
        { marker: { row: 2, column: 1 }, player: { row: 2, column: 2 } },
        { marker: { row: 1, column: 3 }, player: { row: 1, column: 4 } },
        { marker: { row: 2, column: 3 }, player: { row: 2, column: 4 } },
        { marker: { row: 1, column: 5 }, player: { row: 1, column: 6 } },
        { marker: { row: 2, column: 5 }, player: { row: 2, column: 6 } },
    ];

    const markers = parseMarkers(markersRange, markersIndex);
    const endingMsgs = parseEndingMsgs(endingMsgsRange);

    return { teleport, labels, soulstones, markers, abilities: {}, endingMsgs };
}

function xt(sheet, xtRange) {
    const labels = [];
    const teleportRange = sheet.getRange(xtRange.teleport);
    const labelsRange = sheet.getRange(xtRange.labels);
    const tantrumRange = sheet.getRange(xtRange.tantrum);
    const markersRange = sheet.getRange(xtRange.markers);
    const endingMsgsRange = sheet.getRange(xtRange.endingMsgs);

    const teleport = getTeleportId(teleportRange.getCell(1, 1).getValue());

    const bossTank = labelsRange.getCell(1, 1).getValue();
    labels.push({ label: "Boss Tank", value: [bossTank] });

    addLabelIfPresent(
        "Nature Resistance Totem",
        [labelsRange.getCell(1, 4).getValue()],
        labels
    );

    addLabelIfPresent(
        "Armor Debuff XT",
        [labelsRange.getCell(2, 1).getValue()],
        labels
    );

    addLabelIfPresent(
        "Armor Debuff Heart",
        [labelsRange.getCell(2, 4).getValue()],
        labels
    );

    const soulstones = parseSoulstones(sheet);

    const tantrumId = 62776;
    const tantrumIndex = [
        { row: 1, column: 1 },
        { row: 2, column: 1 },
        { row: 1, column: 4 },
        { row: 2, column: 4 },
    ];
    const tantrumArr = parseAbility(tantrumRange, tantrumIndex);

    const markersIndex = [
        { marker: { row: 1, column: 1 }, player: { row: 1, column: 2 } },
        { marker: { row: 2, column: 1 }, player: { row: 2, column: 2 } },
        { marker: { row: 1, column: 3 }, player: { row: 1, column: 4 } },
        { marker: { row: 2, column: 3 }, player: { row: 2, column: 4 } },
        { marker: { row: 1, column: 5 }, player: { row: 1, column: 6 } },
        { marker: { row: 2, column: 5 }, player: { row: 2, column: 6 } },
    ];
    const markers = parseMarkers(markersRange, markersIndex);

    const endingMsgs = parseEndingMsgs(endingMsgsRange);

    return {
        teleport,
        labels,
        soulstones,
        markers,
        abilities: {
            [tantrumId]: tantrumArr,
        },
        endingMsgs,
    };
}

function ironCouncil(sheet, icRange) {
    const labels = [];
    const teleportRange = sheet.getRange(icRange.teleport);
    const labelsRange = sheet.getRange(icRange.labels);
    const runeOfDeathRange = sheet.getRange(icRange.runeOfDeath);
    const runeOfPowerRange = sheet.getRange(icRange.runeOfPower);
    const markersRange = sheet.getRange(icRange.markers);
    const endingMsgsRange = sheet.getRange(icRange.endingMsgs);

    const teleport = getTeleportId(teleportRange.getCell(1, 1).getValue());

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

    addLabelIfPresent(
        "Nature Resistance Totem",
        [labelsRange.getCell(4, 4).getValue()],
        labels
    );

    addLabelIfPresent(
        "Armor Debuff Stormcaller",
        [labelsRange.getCell(3, 1).getValue()],
        labels
    );

    addLabelIfPresent(
        "Armor Debuff Runemaster",
        [labelsRange.getCell(4, 1).getValue()],
        labels
    );

    addLabelIfPresent(
        "Armor Debuff Steelbreaker",
        [labelsRange.getCell(3, 4).getValue()],
        labels
    );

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
    const runeOfDeathIndex = [
        { row: 1, column: 1 },
        { row: 1, column: 4 },
    ];
    const runeOfDeathArr = parseAbility(runeOfDeathRange, runeOfDeathIndex);

    const runeOfPowerId = 61973;
    const runeOfPowerIndex = [
        { row: 1, column: 1 },
        { row: 2, column: 1 },
        { row: 1, column: 4 },
        { row: 2, column: 4 },
    ];
    const runeOfPowerArr = parseAbility(runeOfPowerRange, runeOfPowerIndex);

    const markersIndex = [
        { marker: { row: 1, column: 1 }, player: { row: 1, column: 2 } },
        { marker: { row: 2, column: 1 }, player: { row: 2, column: 2 } },
        { marker: { row: 1, column: 3 }, player: { row: 1, column: 4 } },
        { marker: { row: 2, column: 3 }, player: { row: 2, column: 4 } },
        { marker: { row: 1, column: 5 }, player: { row: 1, column: 6 } },
        { marker: { row: 2, column: 5 }, player: { row: 2, column: 6 } },
    ];
    const markers = parseMarkers(markersRange, markersIndex);

    const endingMsgs = parseEndingMsgs(endingMsgsRange);

    return {
        teleport,
        labels,
        soulstones,
        markers,
        abilities: {
            [runeOfDeathId]: runeOfDeathArr,
            [runeOfPowerId]: runeOfPowerArr,
        },
        endingMsgs,
    };
}

function kologarn(sheet, kologarnRange) {
    const labels = [];
    const teleportRange = sheet.getRange(kologarnRange.teleport);
    const labelsRange = sheet.getRange(kologarnRange.labels);
    const shockwaveRange = sheet.getRange(kologarnRange.shockwave);
    const markersRange = sheet.getRange(kologarnRange.markers);
    const endingMsgsRange = sheet.getRange(kologarnRange.endingMsgs);

    const teleport = getTeleportId(teleportRange.getCell(1, 1).getValue());

    const bossTank = labelsRange.getCell(1, 1).getValue();
    labels.push({ label: "Boss Tank", value: [bossTank] });

    const addTaunt = labelsRange.getCell(2, 1).getValue();
    labels.push({ label: "Adds AOE Taunt (EOF)", value: [addTaunt] });

    const addTankBop = labelsRange.getCell(3, 1).getValue();
    labels.push({ label: "Add Tank BOP (EOF)", value: [addTankBop] });

    const csHealer = labelsRange.getCell(4, 1).getValue();
    labels.push({ label: "AOE Taunt Healer (EOF)", value: [csHealer] });

    addLabelIfPresent(
        "Armor Debuff Body",
        [labelsRange.getCell(2, 4).getValue()],
        labels
    );

    addLabelIfPresent(
        "Armor Debuff Left",
        [labelsRange.getCell(3, 4).getValue()],
        labels
    );

    addLabelIfPresent(
        "Armor Debuff Right",
        [labelsRange.getCell(4, 4).getValue()],
        labels
    );

    addLabelIfPresent(
        "Left Arm Shadow Bolt",
        [labelsRange.getCell(5, 1).getValue()],
        labels
    );

    addLabelIfPresent(
        "Right Arm Shadow Bolt",
        [labelsRange.getCell(5, 4).getValue()],
        labels
    );

    addLabelIfPresent(
        "Left Arm Targeters",
        [1, 2, 3, 4].map((col) => labelsRange.getCell(6, col).getValue()),
        labels
    );

    addLabelIfPresent(
        "Right Arm Targeters",
        [1, 2, 3, 4].map((col) => labelsRange.getCell(7, col).getValue()),
        labels
    );

    const soulstones = parseSoulstones(sheet);

    const shockwaveId = 63982;
    const shockwaveIndex = [
        { row: 1, column: 1 },
        { row: 2, column: 1 },
        { row: 1, column: 4 },
        { row: 2, column: 4 },
    ];
    const shockwaveArr = parseAbility(shockwaveRange, shockwaveIndex);

    const leftArmId = 32933;
    const leftArmArr = [
        {
            number: 1,
            count: 1,
            type: "SINGLE",
            cooldowns: [
                {
                    player: labelsRange.getCell(1, 4).getValue(),
                    cooldown: getCooldownId("DSac"),
                },
            ],
            phrase: "",
        },
    ];

    const markersIndex = [
        { marker: { row: 1, column: 1 }, player: { row: 1, column: 2 } },
        { marker: { row: 2, column: 1 }, player: { row: 2, column: 2 } },
        { marker: { row: 1, column: 3 }, player: { row: 1, column: 4 } },
        { marker: { row: 2, column: 3 }, player: { row: 2, column: 4 } },
        { marker: { row: 1, column: 5 }, player: { row: 1, column: 6 } },
        { marker: { row: 2, column: 5 }, player: { row: 2, column: 6 } },
    ];
    const markers = parseMarkers(markersRange, markersIndex);

    const endingMsgs = parseEndingMsgs(endingMsgsRange);

    return {
        teleport,
        labels,
        soulstones,
        markers,
        abilities: {
            [shockwaveId]: shockwaveArr,
            [leftArmId]: leftArmArr,
        },
        endingMsgs,
    };
}

function auriaya(sheet, auriayaRange) {
    const labels = [];
    const teleportRange = sheet.getRange(auriayaRange.teleport);
    const labelsRange = sheet.getRange(auriayaRange.labels);
    const armorDebuffRange = sheet.getRange(auriayaRange.armorDebuff);
    const pullRange = sheet.getRange(auriayaRange.pull);
    const screechRange = sheet.getRange(auriayaRange.screech);
    const feralDefenderRange = sheet.getRange(auriayaRange.feralDefender);
    const markersRange = sheet.getRange(auriayaRange.markers);
    const endingMsgsRange = sheet.getRange(auriayaRange.endingMsgs);

    const teleport = getTeleportId(teleportRange.getCell(1, 1).getValue());

    const bossTank = labelsRange.getCell(1, 1).getValue();
    labels.push({ label: "Boss Tank", value: [bossTank] });

    addLabelIfPresent(
        "Armor Debuff",
        [armorDebuffRange.getCell(1, 1).getValue()],
        labels
    );

    const soulstones = parseSoulstones(sheet);

    const terrifyingScreechId = 64386;
    const terrifyingScreechRange = sheet.getRange(auriayaRange.fearWard);
    const terrifyingScreechArr = [
        {
            number: 1,
            count: 1,
            type: "SINGLE",
            cooldowns: [
                {
                    player: terrifyingScreechRange.getCell(1, 2).getValue(),
                    cooldown: getCooldownId("Fear Ward"),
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
                    player: terrifyingScreechRange.getCell(1, 4).getValue(),
                    cooldown: getCooldownId("Fear Ward"),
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
                    player: terrifyingScreechRange.getCell(1, 6).getValue(),
                    cooldown: getCooldownId("Fear Ward"),
                },
            ],
            phrase: "",
        },
    ].filter(
        (ts) =>
            ts.cooldowns[0].player !== "" && ts.cooldowns[0].player !== "SKIP"
    );

    const pullId = 750;
    const pullIndex = [
        { row: 1, column: 1 },
        { row: 1, column: 4 },
    ];
    const pullArr = parseAbility(pullRange, pullIndex);

    const screechId = 64688;
    const screechIndex = [
        { row: 1, column: 1 },
        { row: 1, column: 4 },
    ];
    const screechArr = parseAbility(screechRange, screechIndex);

    const feralDefenderId = 64449;
    const feralDefenderIndex = [
        { row: 1, column: 1 },
        { row: 2, column: 1 },
        { row: 1, column: 4 },
        { row: 2, column: 4 },
    ];
    const feralDefenderArr = parseAbility(
        feralDefenderRange,
        feralDefenderIndex
    );

    const markersIndex = [
        { marker: { row: 1, column: 1 }, player: { row: 1, column: 2 } },
        { marker: { row: 2, column: 1 }, player: { row: 2, column: 2 } },
        { marker: { row: 1, column: 3 }, player: { row: 1, column: 4 } },
        { marker: { row: 2, column: 3 }, player: { row: 2, column: 4 } },
        { marker: { row: 1, column: 5 }, player: { row: 1, column: 6 } },
        { marker: { row: 2, column: 5 }, player: { row: 2, column: 6 } },
    ];
    const markers = parseMarkers(markersRange, markersIndex);

    const endingMsgs = parseEndingMsgs(endingMsgsRange);

    return {
        teleport,
        labels,
        soulstones,
        markers,
        abilities: {
            [terrifyingScreechId]: terrifyingScreechArr,
            [pullId]: pullArr,
            [screechId]: screechArr,
            [feralDefenderId]: feralDefenderArr,
        },
        endingMsgs,
    };
}

function hodir(sheet, hodirRange) {
    const labels = [];
    const teleportRange = sheet.getRange(hodirRange.teleport);
    const labelsRange = sheet.getRange(hodirRange.labels);
    const armorDebuffRange = sheet.getRange(hodirRange.armorDebuff);
    const fireRefreshRange = sheet.getRange(hodirRange.fireRefresh);
    const leftSideRange = sheet.getRange(hodirRange.leftSide);
    const rightSideRange = sheet.getRange(hodirRange.rightSide);
    const markersRange = sheet.getRange(hodirRange.markers);
    const endingMsgsRange = sheet.getRange(hodirRange.endingMsgs);

    const teleport = getTeleportId(teleportRange.getCell(1, 1).getValue());

    const bossTank = labelsRange.getCell(1, 1).getValue();
    labels.push({ label: "Boss Tank", value: [bossTank] });

    addLabelIfPresent(
        "Armor Debuff",
        [armorDebuffRange.getCell(1, 1).getValue()],
        labels
    );

    const fireRefreshPlayer = fireRefreshRange.getCell(1, 1).getValue();
    labels.push({ label: "Fire Refresh", value: [fireRefreshPlayer] });

    const leftSideValues = getValuesFromRange(leftSideRange);
    labels.push({ label: "Left Side", value: leftSideValues });

    const rightSideValues = getValuesFromRange(rightSideRange);
    labels.push({ label: "Right Side", value: rightSideValues });

    const soulstones = parseSoulstones(sheet);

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

    const endingMsgs = parseEndingMsgs(endingMsgsRange);

    return {
        teleport,
        labels,
        soulstones,
        markers,
        abilities: {
            [frozenBlowsId]: frozenBlowsArr,
        },
        endingMsgs,
    };
}

function thorim(sheet, thorimRange) {
    const labels = [];
    const teleportRange = sheet.getRange(thorimRange.teleport);
    const labelsRange = sheet.getRange(thorimRange.labels);
    const hallwayRange = sheet.getRange(thorimRange.hallway);
    const arenaRange = sheet.getRange(thorimRange.arena);
    const p2CircleRange = sheet.getRange(thorimRange.circle);
    const p2DiamondRange = sheet.getRange(thorimRange.diamond);
    const p2SquareRange = sheet.getRange(thorimRange.square);
    const p2MoonRange = sheet.getRange(thorimRange.moon);
    const p2TriangleRange = sheet.getRange(thorimRange.triangle);
    const leftLegRange = sheet.getRange(thorimRange.leftLeg);
    const middleRange = sheet.getRange(thorimRange.middle);
    const rightRange = sheet.getRange(thorimRange.rightLeg);
    const lightningChargeRange = sheet.getRange(thorimRange.lightningCharge);
    const markersRange = sheet.getRange(thorimRange.markers);
    const endingMsgsRange = sheet.getRange(thorimRange.endingMsgs);

    const teleport = getTeleportId(teleportRange.getCell(1, 1).getValue());

    const startingTank = labelsRange.getCell(1, 1).getValue();
    labels.push({ label: "Starting Tank", value: [startingTank] });

    addLabelIfPresent(
        "Nature Resistance Totem",
        [labelsRange.getCell(2, 4).getValue()],
        labels
    );

    addLabelIfPresent(
        "Armor Debuff",
        [labelsRange.getCell(1, 4).getValue()],
        labels
    );

    addLabelIfPresent(
        "Front Hallway MD",
        [labelsRange.getCell(2, 1).getValue()],
        labels
    );

    addLabelIfPresent(
        "Back Hallway MD",
        [labelsRange.getCell(3, 1).getValue()],
        labels
    );

    const hallwayValues = getValuesFromRange(hallwayRange);
    labels.push({ label: "Hallway", value: ["Ranged", ...hallwayValues] });

    const arenaValues = getValuesFromRange(arenaRange);
    labels.push({ label: "Arena", value: ["Melee", ...arenaValues] });

    const p2CircleValues = getValuesFromRange(p2CircleRange);
    labels.push({ label: "P2 {rt2}", value: p2CircleValues });

    const p2DiamondValues = getValuesFromRange(p2DiamondRange);
    labels.push({ label: "P2 {rt3}", value: p2DiamondValues });

    const p2SquareValues = getValuesFromRange(p2SquareRange);
    labels.push({ label: "P2 {rt6}", value: p2SquareValues });

    const p2MoonValues = getValuesFromRange(p2MoonRange);
    labels.push({ label: "P2 {rt5}", value: p2MoonValues });

    const p2TriangleValues = getValuesFromRange(p2TriangleRange);
    labels.push({ label: "P2 {rt4}", value: p2TriangleValues });

    const leftLegValues = getValuesFromRange(leftLegRange);
    labels.push({ label: "Left Leg", value: leftLegValues });

    const middleValues = getValuesFromRange(middleRange);
    labels.push({ label: "Middle", value: middleValues });

    const rightValues = getValuesFromRange(rightRange);
    labels.push({ label: "Right", value: rightValues });

    const ssLabel = sheet
        .getRange(thorimRange.soulstones)
        .getCell(1, 1)
        .getValue();
    const soulstones = parseSoulstones(sheet, ssLabel);

    const lightningChargeId = 62466;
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

    const markersIndex = [
        { marker: { row: 1, column: 1 }, player: { row: 1, column: 2 } },
        { marker: { row: 2, column: 1 }, player: { row: 2, column: 2 } },
        { marker: { row: 3, column: 1 }, player: { row: 3, column: 2 } },
        { marker: { row: 4, column: 1 }, player: { row: 4, column: 2 } },
        { marker: { row: 5, column: 1 }, player: { row: 5, column: 2 } },
    ];
    const markers = parseMarkers(markersRange, markersIndex);

    const endingMsgs = parseEndingMsgs(endingMsgsRange);

    return {
        teleport,
        labels,
        soulstones,
        markers,
        abilities: {
            [lightningChargeId]: lightningChargeArr,
        },
        endingMsgs,
    };
}

function freya(sheet, freyaRange) {
    const labels = [];
    const teleportRange = sheet.getRange(freyaRange.teleport);
    const labelsRange = sheet.getRange(freyaRange.labels);
    const tidalWaveRange = sheet.getRange(freyaRange.tidalWave);
    const lightningLashRange = sheet.getRange(freyaRange.lightningLash);
    const lasherCcRange = sheet.getRange(freyaRange.lasherCc);
    const lasherCcTwoRange = sheet.getRange(freyaRange.lasherCcTwo);
    const eonarsRange = sheet.getRange(freyaRange.eonars);
    const groundTremorRange = sheet.getRange(freyaRange.groundTremor);
    const groundTremorAMRange = sheet.getRange(freyaRange.groundTremorAMs);
    const markersRange = sheet.getRange(freyaRange.markers);
    const endingMsgsRange = sheet.getRange(freyaRange.endingMsgs);

    const teleport = getTeleportId(teleportRange.getCell(1, 1).getValue());

    const freyaTank = labelsRange.getCell(1, 1).getValue();
    labels.push({ label: "Tank", value: [freyaTank] });

    const mortalStrike = labelsRange.getCell(2, 1).getValue();
    labels.push({ label: "Mortal Strike", value: [mortalStrike] });

    addLabelIfPresent(
        "Nature Resistance Totem",
        [labelsRange.getCell(3, 4).getValue()],
        labels
    );

    addLabelIfPresent(
        "Armor Debuff Freya",
        [labelsRange.getCell(1, 4).getValue()],
        labels
    );

    addLabelIfPresent(
        "Armor Debuff Conservator",
        [labelsRange.getCell(2, 4).getValue()],
        labels
    );

    const tidalWaveValues = getValuesFromRange(tidalWaveRange);
    labels.push({ label: "Tidal Wave Kicks", value: tidalWaveValues });

    const lightningLashValues = getValuesFromRange(lightningLashRange);
    labels.push({ label: "Lightning Lash Kicks", value: lightningLashValues });

    const lasherCcValues = getValuesFromRange(lasherCcRange);
    labels.push({ label: "Lasher CC #1", value: lasherCcValues });

    const lasherCcTwoValues = getValuesFromRange(lasherCcTwoRange);
    labels.push({ label: "Lasher CC #2", value: lasherCcTwoValues });

    const eonarsValues = getValuesFromRange(eonarsRange);
    labels.push({ label: "Eonar's Gift Killers", value: eonarsValues });

    const soulstones = parseSoulstones(sheet);

    const groundTremorId = 62859;
    const groundTremorIndex = [
        { row: 1, column: 1 },
        { row: 2, column: 1 },
        { row: 1, column: 4 },
        { row: 2, column: 4 },
    ];
    const groundTremorArr = parseAbility(groundTremorRange, groundTremorIndex);

    const groundTremorAMId = 62437;
    const groundTremorAMIndex = [
        { row: 1, column: 1 },
        { row: 1, column: 4 },
    ];
    const groundTremorAMArr = parseAbility(
        groundTremorAMRange,
        groundTremorAMIndex
    );

    const markersIndex = [
        { marker: { row: 1, column: 1 }, player: { row: 1, column: 2 } },
        { marker: { row: 2, column: 1 }, player: { row: 2, column: 2 } },
        { marker: { row: 1, column: 3 }, player: { row: 1, column: 4 } },
        { marker: { row: 2, column: 3 }, player: { row: 2, column: 4 } },
        { marker: { row: 1, column: 5 }, player: { row: 1, column: 6 } },
        { marker: { row: 2, column: 5 }, player: { row: 2, column: 6 } },
    ];
    const markers = parseMarkers(markersRange, markersIndex);

    const endingMsgs = parseEndingMsgs(endingMsgsRange);

    return {
        teleport,
        labels,
        soulstones,
        markers,
        abilities: {
            [groundTremorId]: groundTremorArr,
            [groundTremorAMId]: groundTremorAMArr,
        },
        endingMsgs,
    };
}

function mimiron(sheet, mimironRange) {
    const labels = [];
    const teleportRange = sheet.getRange(mimironRange.teleport);
    const labelsRange = sheet.getRange(mimironRange.labels);
    const leftSideRange = sheet.getRange(mimironRange.leftSide);
    const rightSideRange = sheet.getRange(mimironRange.rightSide);
    const plasmaBlastRange = sheet.getRange(mimironRange.plasmaBlast);
    const heatWaveRange = sheet.getRange(mimironRange.heatWave);
    const markersRange = sheet.getRange(mimironRange.markers);
    const endingMsgsRange = sheet.getRange(mimironRange.endingMsgs);

    const teleport = getTeleportId(teleportRange.getCell(1, 1).getValue());

    const bossTank = labelsRange.getCell(1, 1).getValue();
    labels.push({ label: "Boss Tank", value: [bossTank] });

    const headTank = labelsRange.getCell(2, 1).getValue();
    labels.push({ label: "P3 Head Tank", value: [headTank] });

    addLabelIfPresent(
        "Top Targeters",
        [1, 2, 3, 4].map((col) => labelsRange.getCell(6, col).getValue()),
        labels
    );

    addLabelIfPresent(
        "Center Targeters",
        [1, 2, 3, 4].map((col) => labelsRange.getCell(7, col).getValue()),
        labels
    );

    addLabelIfPresent(
        "Bottom Targeters",
        [1, 2, 3, 4].map((col) => labelsRange.getCell(8, col).getValue()),
        labels
    );

    const p1FireKiterValue = labelsRange.getCell(1, 4).getValue();
    labels.push({ label: "P1 Fire Kiter", value: [p1FireKiterValue] });

    const magneticCoreValue = labelsRange.getCell(2, 4).getValue();
    labels.push({ label: "Magnetic Core", value: [magneticCoreValue] });

    const leftSideValues = getValuesFromRange(leftSideRange);
    labels.push({ label: "Left Side", value: leftSideValues });

    const rightSideValues = getValuesFromRange(rightSideRange);
    labels.push({ label: "Right Side", value: rightSideValues });

    addLabelIfPresent(
        "Armor Debuff P1",
        [labelsRange.getCell(3, 1).getValue()],
        labels
    );

    addLabelIfPresent(
        "Armor Debuff P2",
        [labelsRange.getCell(3, 4).getValue()],
        labels
    );

    addLabelIfPresent(
        "Armor Debuff P3 Head Down",
        [labelsRange.getCell(4, 1).getValue()],
        labels
    );

    addLabelIfPresent(
        "Armor Debuff P4 Center",
        [labelsRange.getCell(4, 4).getValue()],
        labels
    );

    addLabelIfPresent(
        "Armor Debuff P4 Bottom",
        [labelsRange.getCell(5, 1).getValue()],
        labels
    );

    const ssLabel = sheet
        .getRange(mimironRange.soulstones)
        .getCell(1, 1)
        .getValue();
    const soulstones = parseSoulstones(sheet, ssLabel);

    const plasmaBlastId = 64529;
    const plasmaBlastIndex = [
        { row: 1, column: 1 },
        { row: 2, column: 1 },
        { row: 1, column: 4 },
        { row: 2, column: 4 },
    ];
    const plasmaBlastArr = parseAbility(plasmaBlastRange, plasmaBlastIndex);

    const heatWaveId = 64533;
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

    const markersIndex = [
        { marker: { row: 1, column: 1 }, player: { row: 1, column: 2 } },
        { marker: { row: 2, column: 1 }, player: { row: 2, column: 2 } },
        { marker: { row: 1, column: 3 }, player: { row: 1, column: 4 } },
        { marker: { row: 2, column: 3 }, player: { row: 2, column: 4 } },
        { marker: { row: 1, column: 5 }, player: { row: 1, column: 6 } },
        { marker: { row: 2, column: 5 }, player: { row: 2, column: 6 } },
    ];
    const markers = parseMarkers(markersRange, markersIndex);

    const endingMsgs = parseEndingMsgs(endingMsgsRange);

    return {
        teleport,
        labels,
        soulstones,
        markers,
        abilities: {
            [plasmaBlastId]: plasmaBlastArr,
            [heatWaveId]: heatWaveArr,
        },
        endingMsgs,
    };
}

function vezax(sheet, vezaxRange) {
    const labels = [];
    const teleportRange = sheet.getRange(vezaxRange.teleport);
    const labelsRange = sheet.getRange(vezaxRange.labels);
    const leftSideRange = sheet.getRange(vezaxRange.leftSide);
    const rightSideRange = sheet.getRange(vezaxRange.rightSide);
    const markersRange = sheet.getRange(vezaxRange.markers);
    const endingMsgsRange = sheet.getRange(vezaxRange.endingMsgs);

    const teleport = getTeleportId(teleportRange.getCell(1, 1).getValue());

    const bossTank = labelsRange.getCell(1, 1).getValue();
    labels.push({ label: "Boss Tank", value: [bossTank] });

    addLabelIfPresent(
        "Mortal Strike",
        [labelsRange.getCell(2, 1).getValue()],
        labels
    );

    addLabelIfPresent(
        "Vezax Armor Debuff",
        [labelsRange.getCell(1, 4).getValue()],
        labels
    );

    addLabelIfPresent(
        "Animus Armor Debuff",
        [labelsRange.getCell(2, 4).getValue()],
        labels
    );

    addLabelIfPresent(
        "Vezax Targeters",
        [1, 2, 3, 4].map((col) => labelsRange.getCell(3, col).getValue()),
        labels
    );

    const leftSideValues = getValuesFromRange(leftSideRange);
    labels.push({ label: "Left Side", value: leftSideValues });

    const rightSideValues = getValuesFromRange(rightSideRange);
    labels.push({ label: "Right Side", value: rightSideValues });

    const soulstones = parseSoulstones(sheet);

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

    const markersIndex = [
        { marker: { row: 1, column: 1 }, player: { row: 1, column: 2 } },
        { marker: { row: 2, column: 1 }, player: { row: 2, column: 2 } },
        { marker: { row: 1, column: 3 }, player: { row: 1, column: 4 } },
        { marker: { row: 2, column: 3 }, player: { row: 2, column: 4 } },
        { marker: { row: 1, column: 5 }, player: { row: 1, column: 6 } },
        { marker: { row: 2, column: 5 }, player: { row: 2, column: 6 } },
    ];
    const markers = parseMarkers(markersRange, markersIndex);

    const endingMsgs = parseEndingMsgs(endingMsgsRange);

    return {
        teleport,
        labels,
        soulstones,
        markers,
        abilities: {
            [searingFlamesId]: searingFlamesArr,
        },
        endingMsgs,
    };
}

function yogg(sheet, yoggRange) {
    const labels = [];
    const teleportRange = sheet.getRange(yoggRange.teleport);
    const labelsRange = sheet.getRange(yoggRange.labels);
    const portalsRange = sheet.getRange(yoggRange.portals);
    const bopsRange = sheet.getRange(yoggRange.bops);
    const guardiansRange = sheet.getRange(yoggRange.guardians);
    const markersRange = sheet.getRange(yoggRange.markers);
    const deafeningRoarRange = sheet.getRange(yoggRange.deafeningRoar);
    const endingMsgsRange = sheet.getRange(yoggRange.endingMsgs);

    const teleport = getTeleportId(teleportRange.getCell(1, 1).getValue());

    const tank = labelsRange.getCell(1, 1).getValue();
    labels.push({ label: "Tank", value: [tank] });

    const tauntTank = labelsRange.getCell(2, 1).getValue();
    labels.push({ label: "P3 AOE Taunt", value: [tauntTank] });

    addLabelIfPresent(
        "Brain Armor Debuff",
        [labelsRange.getCell(1, 4).getValue()],
        labels
    );

    addLabelIfPresent(
        "Yogg Armor Debuff",
        [labelsRange.getCell(2, 4).getValue()],
        labels
    );

    addLabelIfPresent(
        "Sara Targeters",
        [1, 2, 3, 4].map((col) => labelsRange.getCell(3, col).getValue()),
        labels
    );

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

    const p2LeftBOPs = [
        bopsRange.getCell(1, 2).getValue(),
        bopsRange.getCell(1, 3).getValue(),
    ].filter((v) => v !== null && v !== "");

    if (p2LeftBOPs.length > 0) {
        labels.push({ label: "P2 Left Side BOPs", value: p2LeftBOPs });
    }

    const p2RightBOPs = [
        bopsRange.getCell(1, 5).getValue(),
        bopsRange.getCell(1, 6).getValue(),
    ].filter((v) => v !== null && v !== "");

    if (p2RightBOPs.length > 0) {
        labels.push({ label: "P2 Right Side BOPs", value: p2RightBOPs });
    }

    const ssLabel = sheet
        .getRange(yoggRange.soulstones)
        .getCell(1, 1)
        .getValue();
    const soulstones = parseSoulstones(sheet, ssLabel);

    const guardiansId = 65719;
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
    const deafeningRoarIndex = [
        { row: 1, column: 1 },
        { row: 1, column: 4 },
    ];
    const deafeningRoarArr = parseAbility(
        deafeningRoarRange,
        deafeningRoarIndex
    );

    const markersIndex = [
        { marker: { row: 1, column: 1 }, player: { row: 1, column: 2 } },
        { marker: { row: 2, column: 1 }, player: { row: 2, column: 2 } },
        { marker: { row: 1, column: 3 }, player: { row: 1, column: 4 } },
        { marker: { row: 2, column: 3 }, player: { row: 2, column: 4 } },
        { marker: { row: 1, column: 5 }, player: { row: 1, column: 6 } },
        { marker: { row: 2, column: 5 }, player: { row: 2, column: 6 } },
    ];
    const markers = parseMarkers(markersRange, markersIndex);

    const endingMsgs = parseEndingMsgs(endingMsgsRange);

    return {
        teleport,
        labels,
        soulstones,
        markers,
        abilities: {
            [guardiansId]: guardiansArr,
            [deafeningRoarId]: deafeningRoarArr,
        },
        endingMsgs,
    };
}

function algalon(sheet, algalonRange) {
    const labels = [];
    const teleportRange = sheet.getRange(algalonRange.teleport);
    const labelsRange = sheet.getRange(algalonRange.labels);
    const markersRange = sheet.getRange(algalonRange.markers);
    const endingMsgsRange = sheet.getRange(algalonRange.endingMsgs);

    const teleport = getTeleportId(teleportRange.getCell(1, 1).getValue());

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

    addLabelIfPresent(
        "Armor Debuff",
        [labelsRange.getCell(3, 1).getValue()],
        labels
    );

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

    const markersIndex = [
        { marker: { row: 1, column: 1 }, player: { row: 1, column: 2 } },
        { marker: { row: 2, column: 1 }, player: { row: 2, column: 2 } },
        { marker: { row: 1, column: 3 }, player: { row: 1, column: 4 } },
        { marker: { row: 2, column: 3 }, player: { row: 2, column: 4 } },
        { marker: { row: 1, column: 5 }, player: { row: 1, column: 6 } },
        { marker: { row: 2, column: 5 }, player: { row: 2, column: 6 } },
    ];
    const markers = parseMarkers(markersRange, markersIndex);

    const endingMsgs = parseEndingMsgs(endingMsgsRange);

    return {
        teleport,
        labels,
        soulstones,
        markers,
        abilities: {
            [blackHoleId]: blackHoleArr,
        },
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

    const outputRange = sheet.getRange("Z51");
    outputRange.setValue(mrtStr);
}
