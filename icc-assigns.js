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
        tanksComp: {
            startLetter: 0,
            startNumber: 18,
            endLetter: 5,
            endNumber: 18,
        },
        healersComp: {
            startLetter: 0,
            startNumber: 20,
            endLetter: 5,
            endNumber: 21,
        },
        meleeComp: {
            startLetter: 0,
            startNumber: 23,
            endLetter: 5,
            endNumber: 24,
        },
        rangedComp: {
            startLetter: 0,
            startNumber: 26,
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
    // Lady Deathwhisprer
    [846]: {
        base: {
            letter: "I",
            number: 8,
        },
        mindControls: {
            startLetter: 0,
            startNumber: 6,
            endLetter: 5,
            endNumber: 8,
        },
        grips: {
            startLetter: 0,
            startNumber: 10,
            endLetter: 5,
            endNumber: 12,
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
            startNumber: 37,
            endLetter: 5,
            endNumber: 39,
        },
    },
    // Gunship
    [847]: {
        base: {
            letter: "P",
            number: 8,
        },
        cannons: {
            startLetter: 0,
            startNumber: 2,
            endLetter: 5,
            endNumber: 3,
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
            startNumber: 30,
            endLetter: 5,
            endNumber: 32,
        },
    },
    // Saurfang
    [848]: {
        base: {
            letter: "B",
            number: 50,
        },
        tanks: {
            startLetter: 0,
            startNumber: 2,
            endLetter: 5,
            endNumber: 2,
        },
        bloodBeastsCCs: {
            startLetter: 0,
            startNumber: 4,
            endLetter: 5,
            endNumber: 5,
        },
        bloodBeastStarfalls: {
            startLetter: 0,
            startNumber: 7,
            endLetter: 5,
            endNumber: 7,
        },
        markHealing: {
            startLetter: 0,
            startNumber: 9,
            endLetter: 5,
            endNumber: 11,
        },
        innervates: {
            startLetter: 0,
            startNumber: 13,
            endLetter: 5,
            endNumber: 14,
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
            startNumber: 41,
            endLetter: 5,
            endNumber: 43,
        },
    },
    // Festergut
    [849]: {
        base: {
            letter: "I",
            number: 50,
        },
        pungentBlight: {
            startLetter: 0,
            startNumber: 9,
            endLetter: 5,
            endNumber: 9,
        },
        sporeExplosion: {
            startLetter: 0,
            startNumber: 11,
            endLetter: 5,
            endNumber: 13,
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
            endNumber: 21,
        },
        endingMsgs: {
            startLetter: 0,
            startNumber: 34,
            endLetter: 5,
            endNumber: 36,
        },
    },
    // Rotface
    [850]: {
        base: {
            letter: "P",
            number: 50,
        },
        starSoakers: {
            startLetter: 1,
            startNumber: 4,
            endLetter: 5,
            endNumber: 5,
        },
        circleSoakers: {
            startLetter: 1,
            startNumber: 6,
            endLetter: 5,
            endNumber: 7,
        },
        slimeSpray: {
            startLetter: 0,
            startNumber: 9,
            endLetter: 5,
            endNumber: 13,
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
            endNumber: 21,
        },
        endingMsgs: {
            startLetter: 0,
            startNumber: 34,
            endLetter: 5,
            endNumber: 36,
        },
    },
    // Putricide
    [851]: {
        base: {
            letter: "B",
            number: 101,
        },
        assigns: {
            startLetter: 0,
            startNumber: 2,
            endLetter: 5,
            endNumber: 3,
        },
        ooze: {
            startLetter: 0,
            startNumber: 5,
            endLetter: 5,
            endNumber: 6,
        },
        mutatedPlague: {
            startLetter: 0,
            startNumber: 8,
            endLetter: 5,
            endNumber: 11,
        },
        mutatedPlagueTanks: {
            startLetter: 0,
            startNumber: 13,
            endLetter: 5,
            endNumber: 17,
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
            startNumber: 38,
            endLetter: 5,
            endNumber: 40,
        },
    },
    // Council
    [852]: {
        base: {
            letter: "I",
            number: 101,
        },
        tanks: {
            startLetter: 0,
            startNumber: 2,
            endLetter: 5,
            endNumber: 2,
        },
        empoweredShockVortex: {
            startLetter: 0,
            startNumber: 19,
            endLetter: 5,
            endNumber: 22,
        },
        markers: {
            startLetter: 0,
            startNumber: 24,
            endLetter: 5,
            endNumber: 25,
        },
        soulstones: {
            startLetter: 0,
            startNumber: 27,
            endLetter: 5,
            endNumber: 30,
        },
        endingMsgs: {
            startLetter: 0,
            startNumber: 33,
            endLetter: 5,
            endNumber: 35,
        },
    },
    // Blood Queen Lana'thel
    [853]: {
        base: {
            letter: "P",
            number: 101,
        },
        tanks: {
            startLetter: 0,
            startNumber: 2,
            endLetter: 5,
            endNumber: 2,
        },
        meleeStar: {
            startLetter: 0,
            startNumber: 4,
            endLetter: 5,
            endNumber: 5,
        },
        meleeTriangle: {
            startLetter: 0,
            startNumber: 6,
            endLetter: 5,
            endNumber: 7,
        },
        spots: {
            startLetter: 0,
            startNumber: 9,
            endLetter: 5,
            endNumber: 17,
        },
        bites: {
            startLetter: 0,
            startNumber: 18,
            endLetter: 5,
            endNumber: 26,
        },
        pact: {
            startLetter: 0,
            startNumber: 28,
            endLetter: 5,
            endNumber: 32,
        },
        whirl: {
            startLetter: 0,
            startNumber: 34,
            endLetter: 5,
            endNumber: 35,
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
            startNumber: 56,
            endLetter: 5,
            endNumber: 58,
        },
    },
    // Dreamwalker
    [854]: {
        base: {
            letter: "B",
            number: 161,
        },
        assigns: {
            startLetter: 0,
            startNumber: 2,
            endLetter: 5,
            endNumber: 2,
        },
        portals: {
            startLetter: 0,
            startNumber: 4,
            endLetter: 5,
            endNumber: 6,
        },
        markers: {
            startLetter: 0,
            startNumber: 8,
            endLetter: 5,
            endNumber: 9,
        },
        soulstones: {
            startLetter: 0,
            startNumber: 11,
            endLetter: 5,
            endNumber: 14,
        },
        endingMsgs: {
            startLetter: 0,
            startNumber: 27,
            endLetter: 5,
            endNumber: 29,
        },
    },
    // Sindragosa
    [855]: {
        base: {
            letter: "I",
            number: 161,
        },
        airPhase: {
            startLetter: 0,
            startNumber: 2,
            endLetter: 5,
            endNumber: 3,
        },
        icyGrip: {
            startLetter: 0,
            startNumber: 5,
            endLetter: 5,
            endNumber: 5,
        },
        p3FrostBeacons: {
            startLetter: 0,
            startNumber: 7,
            endLetter: 5,
            endNumber: 10,
        },
        markers: {
            startLetter: 0,
            startNumber: 12,
            endLetter: 5,
            endNumber: 13,
        },
        soulstones: {
            startLetter: 0,
            startNumber: 15,
            endLetter: 5,
            endNumber: 18,
        },
        endingMsgs: {
            startLetter: 0,
            startNumber: 31,
            endLetter: 5,
            endNumber: 33,
        },
    },
    // Lich King
    [856]: {
        base: {
            letter: "P",
            number: 161,
        },
        tanks: {
            startLetter: 0,
            startNumber: 2,
            endLetter: 5,
            endNumber: 2,
        },
        p1Assigns: {
            startLetter: 0,
            startNumber: 4,
            endLetter: 5,
            endNumber: 5,
        },
        infest: {
            startLetter: 0,
            startNumber: 7,
            endLetter: 5,
            endNumber: 9,
        },
        valkCcs: {
            startLetter: 0,
            startNumber: 25,
            endLetter: 5,
            endNumber: 27,
        },
        soulReaper: {
            startLetter: 0,
            startNumber: 32,
            endLetter: 5,
            endNumber: 38,
        },
        markers: {
            startLetter: 0,
            startNumber: 49,
            endLetter: 5,
            endNumber: 50,
        },
        soulstones: {
            startLetter: 0,
            startNumber: 52,
            endLetter: 5,
            endNumber: 55,
        },
        endingMsgs: {
            startLetter: 0,
            startNumber: 68,
            endLetter: 5,
            endNumber: 70,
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

    console.log("Starting Saurfang Processing");
    const saurfangEId = 848;
    const saurfangRange = parseRange(ranges[saurfangEId]);
    const saurfangData = saurfang(sheet, saurfangRange);
    data[saurfangEId] = saurfangData;
    console.log("Finished Saurfang Processing");

    console.log("Starting Festergut Processing");
    const festergutEId = 849;
    const festergutRange = parseRange(ranges[festergutEId]);
    const festergutData = festergut(sheet, festergutRange);
    data[festergutEId] = festergutData;
    console.log("Finished Festergut Processing");

    console.log("Starting Rotface Processing");
    const rotfaceEId = 850;
    const rotfaceRange = parseRange(ranges[rotfaceEId]);
    const rotfaceData = rotface(sheet, rotfaceRange);
    data[rotfaceEId] = rotfaceData;
    console.log("Finished Rotface Processing");

    console.log("Starting Professor Putricide Processing");
    const putricideEId = 851;
    const putricideRange = parseRange(ranges[putricideEId]);
    const putricideData = putricide(sheet, putricideRange);
    data[putricideEId] = putricideData;
    console.log("Finished Professor Putricide Processing");

    console.log("Starting Blood Council Processing");
    const councilEId = 852;
    const councilRange = parseRange(ranges[councilEId]);
    const councilData = council(sheet, councilRange);
    data[councilEId] = councilData;
    console.log("Finished Blood Council Processing");

    console.log("Starting Lana'thel Processing");
    const lanathelEId = 853;
    const lanathelRange = parseRange(ranges[lanathelEId]);
    const lanathelData = lanathel(sheet, lanathelRange);
    data[lanathelEId] = lanathelData;
    console.log("Finished Lana'thel Processing");

    console.log("Starting Dreamwalker Processing");
    const dreamwalkerEId = 854;
    const dreamwalkerRange = parseRange(ranges[dreamwalkerEId]);
    const dreamwalkerData = dreamwalker(sheet, dreamwalkerRange);
    data[dreamwalkerEId] = dreamwalkerData;
    console.log("Finished Dreamwalker Processing");

    console.log("Starting Sindragosa Processing");
    const sindragosaEId = 855;
    const sindragosaRange = parseRange(ranges[sindragosaEId]);
    const sindragosaData = sindragosa(sheet, sindragosaRange);
    data[sindragosaEId] = sindragosaData;
    console.log("Finished Sindragosa Processing");

    console.log("Starting Lich King Processing");
    const lichKingEId = 856;
    const lichKingRange = parseRange(ranges[lichKingEId]);
    const lichKingData = lichKing(sheet, lichKingRange);
    data[lichKingEId] = lichKingData;
    console.log("Finished Lich King Processing");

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
    ["Starfall"]: 53201,
    ["Typhoon"]: 61384,
    ["Shockwave"]: 46968,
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

    const mindControlsRange = sheet.getRange(deathwhisprerRange.mindControls);
    const gripsRange = sheet.getRange(deathwhisprerRange.grips);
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

    specifics["star"] = mindControlsRange.getCell(1, 2).getValue();
    specifics["circle"] = mindControlsRange.getCell(2, 2).getValue();
    specifics["triangle"] = mindControlsRange.getCell(3, 2).getValue();

    addLabelIfPresent(
        "{rt1} CC",
        [mindControlsRange.getCell(1, 2).getValue()],
        labels
    );
    addLabelIfPresent(
        "{rt2} CC",
        [mindControlsRange.getCell(2, 2).getValue()],
        labels
    );
    addLabelIfPresent(
        "{rt4} CC",
        [mindControlsRange.getCell(3, 2).getValue()],
        labels
    );

    addLabelIfPresent(
        "Left Grip",
        [gripsRange.getCell(1, 2).getValue()],
        labels
    );
    addLabelIfPresent(
        "Right Grip",
        [gripsRange.getCell(2, 2).getValue()],
        labels
    );
    addLabelIfPresent(
        "Right Grip #2",
        [gripsRange.getCell(3, 2).getValue()],
        labels
    );
    addLabelIfPresent(
        "Center Grip",
        [gripsRange.getCell(1, 5).getValue()],
        labels
    );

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

    const cannonsRange = sheet.getRange(gunshipRange.cannons);

    const markersIndex = [
        { marker: { row: 1, column: 1 }, player: { row: 1, column: 2 } },
        { marker: { row: 2, column: 1 }, player: { row: 2, column: 2 } },
        { marker: { row: 1, column: 3 }, player: { row: 1, column: 4 } },
        { marker: { row: 2, column: 3 }, player: { row: 2, column: 4 } },
        { marker: { row: 1, column: 5 }, player: { row: 1, column: 6 } },
        { marker: { row: 2, column: 5 }, player: { row: 2, column: 6 } },
    ];

    addLabelIfPresent(
        "Cannons",
        [
            cannonsRange.getCell(1, 2).getValue(),
            cannonsRange.getCell(2, 2).getValue(),
            cannonsRange.getCell(1, 5).getValue(),
            cannonsRange.getCell(2, 5).getValue(),
        ],
        labels
    );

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

    const tanksRange = sheet.getRange(saurfangRange.tanks);
    const bloodBeastStarfallRange = sheet.getRange(
        saurfangRange.bloodBeastStarfalls
    );
    const markHealingRange = sheet.getRange(saurfangRange.markHealing);

    const markersIndex = [
        { marker: { row: 1, column: 1 }, player: { row: 1, column: 2 } },
        { marker: { row: 2, column: 1 }, player: { row: 2, column: 2 } },
        { marker: { row: 1, column: 3 }, player: { row: 1, column: 4 } },
        { marker: { row: 2, column: 3 }, player: { row: 2, column: 4 } },
        { marker: { row: 1, column: 5 }, player: { row: 1, column: 6 } },
        { marker: { row: 2, column: 5 }, player: { row: 2, column: 6 } },
    ];

    // CCs
    // Starfalls
    const bloodBeastStarfallId = 72172;
    const bloodBeastStarfallIndex = [
        { row: 1, column: 1 },
        { row: 1, column: 4 },
    ];
    const bloodBeastStarfallArr = parseAbility(
        bloodBeastStarfallRange,
        bloodBeastStarfallIndex
    );
    abilities[bloodBeastStarfallId] = bloodBeastStarfallArr;

    // Tanks
    specifics["tankOne"] = tanksRange.getCell(1, 2).getValue();
    specifics["tankTwo"] = tanksRange.getCell(1, 4).getValue();
    // BOPs
    // Labels
    addLabelIfPresent(
        "Mark #1",
        [markHealingRange.getCell(1, 2).getValue()],
        labels
    );
    addLabelIfPresent(
        "Mark #2",
        [markHealingRange.getCell(2, 2).getValue()],
        labels
    );
    addLabelIfPresent(
        "Mark #3",
        [markHealingRange.getCell(3, 2).getValue()],
        labels
    );
    addLabelIfPresent(
        "Mark #4",
        [markHealingRange.getCell(1, 5).getValue()],
        labels
    );
    addLabelIfPresent(
        "Mark #5",
        [markHealingRange.getCell(2, 5).getValue()],
        labels
    );
    addLabelIfPresent(
        "Mark #6",
        [markHealingRange.getCell(3, 5).getValue()],
        labels
    );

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

    const pungentBlightRange = sheet.getRange(festergutRange.pungentBlight);

    // 69195 - Pugent Blight
    const pungentBlightId = 72905;
    const pungentBlightIndex = [
        { row: 1, column: 1 },
        { row: 1, column: 4 },
    ];
    const pungentBlightArr = parseAbility(
        pungentBlightRange,
        pungentBlightIndex
    );
    abilities[pungentBlightId] = pungentBlightArr;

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

    const slimeSprayRange = sheet.getRange(rotfaceRange.slimeSpray);

    // 69508 - Slime Spray
    const slimeSprayId = 69508;
    const slimeSprayIndex = [
        { row: 1, column: 1 },
        { row: 2, column: 1 },
        { row: 3, column: 1 },
        { row: 4, column: 1 },
        { row: 5, column: 1 },
        { row: 1, column: 4 },
        { row: 2, column: 4 },
        { row: 3, column: 4 },
        { row: 4, column: 4 },
        { row: 5, column: 4 },
    ];
    const slimeSprayArr = parseAbility(slimeSprayRange, slimeSprayIndex);
    abilities[slimeSprayId] = slimeSprayArr;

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

    const assignsRange = sheet.getRange(putricideRange.assigns);
    const mutatedPlagueRange = sheet.getRange(putricideRange.mutatedPlague);
    const mutatedPlagueTanksRange = sheet.getRange(
        putricideRange.mutatedPlagueTanks
    );

    const markersIndex = [
        { marker: { row: 1, column: 1 }, player: { row: 1, column: 2 } },
        { marker: { row: 2, column: 1 }, player: { row: 2, column: 2 } },
        { marker: { row: 1, column: 3 }, player: { row: 1, column: 4 } },
        { marker: { row: 2, column: 3 }, player: { row: 2, column: 4 } },
        { marker: { row: 1, column: 5 }, player: { row: 1, column: 6 } },
        { marker: { row: 2, column: 5 }, player: { row: 2, column: 6 } },
    ];

    // 72451 - Mutated Plague
    const mutatedPlagueId = 72451;
    const mutatedPlagueIndex = [
        { row: 1, column: 1 },
        { row: 2, column: 1 },
        { row: 3, column: 1 },
        { row: 4, column: 1 },
        { row: 1, column: 4 },
        { row: 2, column: 4 },
        { row: 3, column: 4 },
        { row: 4, column: 4 },
    ];
    const mutatedPlagueArr = parseAbility(
        mutatedPlagueRange,
        mutatedPlagueIndex
    );
    abilities[mutatedPlagueId] = mutatedPlagueArr;

    specifics["plagueSoak"] = assignsRange.getCell(2, 2).getValue();

    const markers = parseMarkers(markersRange, markersIndex);
    const soulstones = parseSoulstones(soulstonesRange);
    const endingMsgs = parseEndingMsgs(endingMsgsRange);

    addLabelIfPresent(
        "Mutated Plague #1",
        [
            mutatedPlagueTanksRange.getCell(1, 2).getValue(),
            mutatedPlagueTanksRange.getCell(1, 3).getValue(),
        ],
        labels
    );
    addLabelIfPresent(
        "Mutated Plague #2",
        [
            mutatedPlagueTanksRange.getCell(2, 2).getValue(),
            mutatedPlagueTanksRange.getCell(2, 3).getValue(),
        ],
        labels
    );
    addLabelIfPresent(
        "Mutated Plague #3",
        [
            mutatedPlagueTanksRange.getCell(3, 2).getValue(),
            mutatedPlagueTanksRange.getCell(3, 3).getValue(),
        ],
        labels
    );
    addLabelIfPresent(
        "Mutated Plague #4",
        [
            mutatedPlagueTanksRange.getCell(4, 2).getValue(),
            mutatedPlagueTanksRange.getCell(4, 3).getValue(),
        ],
        labels
    );
    addLabelIfPresent(
        "Mutated Plague #5",
        [
            mutatedPlagueTanksRange.getCell(5, 2).getValue(),
            mutatedPlagueTanksRange.getCell(5, 3).getValue(),
        ],
        labels
    );
    addLabelIfPresent(
        "Mutated Plague #6",
        [
            mutatedPlagueTanksRange.getCell(1, 5).getValue(),
            mutatedPlagueTanksRange.getCell(1, 6).getValue(),
        ],
        labels
    );
    addLabelIfPresent(
        "Mutated Plague #7",
        [
            mutatedPlagueTanksRange.getCell(2, 5).getValue(),
            mutatedPlagueTanksRange.getCell(2, 6).getValue(),
        ],
        labels
    );
    addLabelIfPresent(
        "Mutated Plague #8",
        [
            mutatedPlagueTanksRange.getCell(3, 5).getValue(),
            mutatedPlagueTanksRange.getCell(3, 6).getValue(),
        ],
        labels
    );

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

    const empoweredShockVortexRange = sheet.getRange(
        councilRange.empoweredShockVortex
    );

    const markersIndex = [
        { marker: { row: 1, column: 1 }, player: { row: 1, column: 2 } },
        { marker: { row: 2, column: 1 }, player: { row: 2, column: 2 } },
        { marker: { row: 1, column: 3 }, player: { row: 1, column: 4 } },
        { marker: { row: 2, column: 3 }, player: { row: 2, column: 4 } },
        { marker: { row: 1, column: 5 }, player: { row: 1, column: 6 } },
        { marker: { row: 2, column: 5 }, player: { row: 2, column: 6 } },
    ];

    // 72039 - Empowered Shock Vortex
    const empoweredShockVortexId = 72039;
    const empoweredShockVortexIndex = [
        { row: 1, column: 1 },
        { row: 2, column: 1 },
        { row: 3, column: 1 },
        { row: 4, column: 1 },
        { row: 1, column: 4 },
        { row: 2, column: 4 },
    ];
    const empoweredShockVortexArr = parseAbility(
        empoweredShockVortexRange,
        empoweredShockVortexIndex
    );
    abilities[empoweredShockVortexId] = empoweredShockVortexArr;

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

    const bitesRange = sheet.getRange(lanathelRange.bites);
    const pactRange = sheet.getRange(lanathelRange.pact);
    const whirlRange = sheet.getRange(lanathelRange.whirl);

    const markersIndex = [
        { marker: { row: 1, column: 1 }, player: { row: 1, column: 2 } },
        { marker: { row: 2, column: 1 }, player: { row: 2, column: 2 } },
        { marker: { row: 1, column: 3 }, player: { row: 1, column: 4 } },
        { marker: { row: 2, column: 3 }, player: { row: 2, column: 4 } },
        { marker: { row: 1, column: 5 }, player: { row: 1, column: 6 } },
        { marker: { row: 2, column: 5 }, player: { row: 2, column: 6 } },
    ];

    // Bites
    const bitesId = "bites";
    const bitesIndex = [
        { row: 1, column: 2 },
        { row: 2, column: 2 },
        { row: 3, column: 2 },
        { row: 4, column: 2 },
        { row: 4, column: 2 },
        { row: 5, column: 2 },
        { row: 6, column: 2 },
        { row: 7, column: 2 },
        { row: 8, column: 2 },
        { row: 9, column: 2 },
        { row: 1, column: 4 },
        { row: 2, column: 4 },
        { row: 3, column: 4 },
        { row: 4, column: 4 },
        { row: 5, column: 4 },
        { row: 6, column: 4 },
        { row: 7, column: 4 },
        { row: 8, column: 4 },
        { row: 9, column: 4 },
        { row: 1, column: 6 },
        { row: 2, column: 6 },
        { row: 3, column: 6 },
        { row: 4, column: 6 },
        { row: 5, column: 6 },
        { row: 6, column: 6 },
        { row: 7, column: 6 },
    ];
    const bitesArr = bitesIndex.map((index) =>
        bitesRange.getCell(index.row, index.column).getValue()
    );
    specifics[bitesId] = bitesArr;

    // 71336 - Pact of the Darkfallen
    const pactOfTheDarkfallenId = 71336;
    const pactOfTheDarkfallenIndex = [
        { row: 1, column: 1 },
        { row: 2, column: 1 },
        { row: 3, column: 1 },
        { row: 4, column: 1 },
        { row: 5, column: 1 },
        { row: 1, column: 4 },
        { row: 2, column: 4 },
        { row: 3, column: 4 },
        { row: 4, column: 4 },
        { row: 5, column: 4 },
    ];
    const pactOfTheDarkfallenArr = parseAbility(
        pactRange,
        pactOfTheDarkfallenIndex
    );
    abilities[pactOfTheDarkfallenId] = pactOfTheDarkfallenArr;

    // 71772 - Bloodbolt Whirl
    const bloodboltWhirlId = 71772;
    const bloodboltWhirlIndex = [
        { row: 1, column: 1 },
        { row: 2, column: 1 },
        { row: 1, column: 4 },
        { row: 2, column: 4 },
    ];
    const bloodboltWhirlArr = parseAbility(whirlRange, bloodboltWhirlIndex);
    abilities[bloodboltWhirlId] = bloodboltWhirlArr;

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

    const assignsRange = sheet.getRange(dreamwalkerRange.assigns);

    const markersIndex = [
        { marker: { row: 1, column: 1 }, player: { row: 1, column: 2 } },
        { marker: { row: 2, column: 1 }, player: { row: 2, column: 2 } },
        { marker: { row: 1, column: 3 }, player: { row: 1, column: 4 } },
        { marker: { row: 2, column: 3 }, player: { row: 2, column: 4 } },
        { marker: { row: 1, column: 5 }, player: { row: 1, column: 6 } },
        { marker: { row: 2, column: 5 }, player: { row: 2, column: 6 } },
    ];

    specifics["gsOne"] = assignsRange.getCell(1, 2).getValue();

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

    const airPhaseRange = sheet.getRange(sindragosaRange.airPhase);
    const icyGripRange = sheet.getRange(sindragosaRange.icyGrip);
    const frostBeaconRange = sheet.getRange(sindragosaRange.p3FrostBeacons);

    // 12345 - Air Phase (Fake ID)
    const airPhaseId = 12345;
    const airPhaseIndex = [
        { row: 1, column: 1 },
        { row: 2, column: 1 },
        { row: 1, column: 4 },
        { row: 2, column: 4 },
    ];
    const airPhaseArr = parseAbility(airPhaseRange, airPhaseIndex);
    abilities[airPhaseId] = airPhaseArr;

    // 70117 - Icy Grip
    const icyGripId = 70117;
    const icyGripIndex = [
        { row: 1, column: 1 },
        { row: 1, column: 4 },
    ];
    const icyGripArr = parseAbility(icyGripRange, icyGripIndex);
    abilities[icyGripId] = icyGripArr;

    // 69712 - Frost Beacon
    const frostBeaconId = 69712;
    const frostBeaconIndex = [
        { row: 1, column: 1 },
        { row: 2, column: 1 },
        { row: 3, column: 1 },
        { row: 4, column: 1 },
        { row: 1, column: 4 },
        { row: 2, column: 4 },
        { row: 3, column: 4 },
        { row: 4, column: 4 },
    ];
    const frostBeaconArr = parseAbility(frostBeaconRange, frostBeaconIndex);
    abilities[frostBeaconId] = frostBeaconArr;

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

    const p1AssignsRange = sheet.getRange(lichKingRange.p1Assigns);
    const valkCcsRange = sheet.getRange(lichKingRange.valkCcs);
    const infestRange = sheet.getRange(lichKingRange.infest);
    const soulReaperRange = sheet.getRange(lichKingRange.soulReaper);

    const markersIndex = [
        { marker: { row: 1, column: 1 }, player: { row: 1, column: 2 } },
        { marker: { row: 2, column: 1 }, player: { row: 2, column: 2 } },
        { marker: { row: 1, column: 3 }, player: { row: 1, column: 4 } },
        { marker: { row: 2, column: 3 }, player: { row: 2, column: 4 } },
        { marker: { row: 1, column: 5 }, player: { row: 1, column: 6 } },
        { marker: { row: 2, column: 5 }, player: { row: 2, column: 6 } },
    ];

    specifics["p2Leader"] = p1AssignsRange.getCell(2, 2).getValue();
    specifics["discPriest"] = p1AssignsRange.getCell(2, 4).getValue();

    // 70541 - Infest
    const infestId = 70541;
    const infestIndex = [
        { row: 1, column: 1 },
        { row: 2, column: 1 },
        { row: 3, column: 1 },
        { row: 1, column: 4 },
        { row: 2, column: 4 },
        { row: 3, column: 4 },
    ];
    const infestArr = parseAbility(infestRange, infestIndex);
    abilities[infestId] = infestArr;

    // 70541 - Soul Reaper
    const soulReaperId = 69409;
    const soulReaperIndex = [
        { row: 1, column: 1 },
        { row: 2, column: 1 },
        { row: 3, column: 1 },
        { row: 4, column: 1 },
        { row: 5, column: 1 },
        { row: 6, column: 1 },
        { row: 7, column: 1 },
        { row: 1, column: 4 },
        { row: 2, column: 4 },
        { row: 3, column: 4 },
        { row: 4, column: 4 },
        { row: 5, column: 4 },
        { row: 6, column: 4 },
        { row: 7, column: 4 },
    ];
    const soulReaperArr = parseAbility(soulReaperRange, soulReaperIndex);
    abilities[soulReaperId] = soulReaperArr;

    specifics["star"] = [
        valkCcsRange.getCell(1, 2).getValue(),
        valkCcsRange.getCell(1, 3).getValue(),
    ];
    specifics["circle"] = [
        valkCcsRange.getCell(2, 2).getValue(),
        valkCcsRange.getCell(2, 3).getValue(),
    ];
    specifics["triangle"] = [
        valkCcsRange.getCell(3, 2).getValue(),
        valkCcsRange.getCell(3, 3).getValue(),
    ];

    addLabelIfPresent(
        "{rt1} 1st Stun",
        [valkCcsRange.getCell(1, 2).getValue()],
        labels
    );
    addLabelIfPresent(
        "{rt1} 2nd Stun",
        [valkCcsRange.getCell(1, 3).getValue()],
        labels
    );
    addLabelIfPresent(
        "{rt2} 1st Stun",
        [valkCcsRange.getCell(2, 2).getValue()],
        labels
    );
    addLabelIfPresent(
        "{rt2} 2nd Stun",
        [valkCcsRange.getCell(2, 3).getValue()],
        labels
    );
    addLabelIfPresent(
        "{rt4} 1st Stun",
        [valkCcsRange.getCell(3, 2).getValue()],
        labels
    );
    addLabelIfPresent(
        "{rt4} 2nd Stun",
        [valkCcsRange.getCell(3, 3).getValue()],
        labels
    );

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
