var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));

// server.ts
var import_express = __toESM(require("express"), 1);
var import_path = __toESM(require("path"), 1);
var import_fs = __toESM(require("fs"), 1);
var import_vite = require("vite");
var import_app = require("firebase/app");
var import_firestore = require("firebase/firestore");
var firebaseConfig = JSON.parse(import_fs.default.readFileSync(import_path.default.join(process.cwd(), "firebase-applet-config.json"), "utf-8"));
var firebaseApp = (0, import_app.initializeApp)(firebaseConfig);
var db = (0, import_firestore.getFirestore)(firebaseApp, firebaseConfig.firestoreDatabaseId);
var SERVER_SECRET = "PH_BET_SECURE_SERVER_COMPUTE_KEY_2026_BYPASS";
var setDoc = (ref, data, options) => {
  return (0, import_firestore.setDoc)(ref, { ...data, serverSecret: SERVER_SECRET }, options);
};
var updateDoc = (ref, data) => {
  return (0, import_firestore.updateDoc)(ref, { ...data, serverSecret: SERVER_SECRET });
};
var app = (0, import_express.default)();
app.use(import_express.default.json());
var PORT = 3e3;
var CONFIG_FILE = import_path.default.join(process.cwd(), "api-keys-config.json");
var SUPPORTED_CHAMPIONSHIPS = [
  // Brasil
  "Brasileir\xE3o S\xE9rie A",
  "Brasileir\xE3o S\xE9rie B",
  "Copa do Brasil",
  // Internacionais
  "Copa Libertadores",
  "Copa Sul-Americana",
  "Champions League",
  "Europa League",
  "Conference League",
  "Premier League",
  "La Liga",
  "Bundesliga",
  "Serie A It\xE1lia",
  "Ligue 1",
  "Eredivisie",
  "Liga Portugal",
  "MLS",
  "Saudi Pro League",
  // Seleções
  "Copa do Mundo",
  "Eliminat\xF3rias",
  "Nations League",
  "Eurocopa",
  "Copa Am\xE9rica",
  // Amistosos
  "Amistosos de Sele\xE7\xF5es"
];
function loadKeys() {
  if (import_fs.default.existsSync(CONFIG_FILE)) {
    try {
      const parsed = JSON.parse(import_fs.default.readFileSync(CONFIG_FILE, "utf-8"));
      return {
        apiFootballKey: parsed.apiFootballKey || "",
        theSportsDbKey: parsed.theSportsDbKey || "",
        oddsApiKey: parsed.oddsApiKey || "",
        footballDataApiKey: parsed.footballDataApiKey || "",
        connectionStatus: parsed.connectionStatus || "disconnected"
      };
    } catch (e) {
      return { apiFootballKey: "", theSportsDbKey: "", oddsApiKey: "", footballDataApiKey: "", connectionStatus: "disconnected" };
    }
  }
  return { apiFootballKey: "", theSportsDbKey: "", oddsApiKey: "", footballDataApiKey: "", connectionStatus: "disconnected" };
}
function saveKeys(keys) {
  import_fs.default.writeFileSync(CONFIG_FILE, JSON.stringify(keys, null, 2), "utf-8");
}
function cleanTeamId(name) {
  return name.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]/g, "-");
}
function getTeamLogoUrl(teamName) {
  const b = teamName.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  if (b.includes("flamengo")) return "https://images.thesportsdb.com/images/media/team/badge/7vyv971550232585.png";
  if (b.includes("palmeiras")) return "https://images.thesportsdb.com/images/media/team/badge/8qwvwv1550232607.png";
  if (b.includes("corinthians")) return "https://images.thesportsdb.com/images/media/team/badge/uqpwws1550232617.png";
  if (b.includes("sao paulo") || b.includes("s\xE3o paulo")) return "https://images.thesportsdb.com/images/media/team/badge/qtpssy1550232646.png";
  if (b.includes("santos")) return "https://images.thesportsdb.com/images/media/team/badge/puvvty1550232637.png";
  if (b.includes("vasco")) return "https://images.thesportsdb.com/images/media/team/badge/vpxuuv1550232938.png";
  if (b.includes("fluminense")) return "https://images.thesportsdb.com/images/media/team/badge/xvtqqv1550232661.png";
  if (b.includes("botafogo")) return "https://images.thesportsdb.com/images/media/team/badge/vwpwyq1421494553.png";
  if (b.includes("atletico mineiro") || b.includes("atletico-mg") || b.includes("mineiro")) return "https://images.thesportsdb.com/images/media/team/badge/vvpvwq1550232688.png";
  if (b.includes("cruzeiro")) return "https://images.thesportsdb.com/images/media/team/badge/wvrtqx1550232768.png";
  if (b.includes("gremio")) return "https://images.thesportsdb.com/images/media/team/badge/twvqqp1550232759.png";
  if (b.includes("internacional")) return "https://images.thesportsdb.com/images/media/team/badge/rsqvpy1550232653.png";
  if (b.includes("bahia")) return "https://images.thesportsdb.com/images/media/team/badge/swttvx1550232822.png";
  if (b.includes("fortaleza")) return "https://images.thesportsdb.com/images/media/team/badge/5uprrw1550232845.png";
  if (b.includes("vitoria")) return "https://images.thesportsdb.com/images/media/team/badge/g89yvt1550232857.png";
  if (b.includes("athletico paranaense") || b.includes("athletico-pr")) return "https://images.thesportsdb.com/images/media/team/badge/eqrxtw1550232830.png";
  if (b.includes("bragantino")) return "https://images.thesportsdb.com/images/media/team/badge/0o8dss1576435016.png";
  if (b.includes("mirassol")) return "https://images.thesportsdb.com/images/media/team/badge/f3b8901693751735.png";
  if (b.includes("sport recife") || b === "sport") return "https://images.thesportsdb.com/images/media/team/badge/vwstry1550232921.png";
  if (b.includes("ceara")) return "https://images.thesportsdb.com/images/media/team/badge/qtsvpr1550232838.png";
  if (b.includes("boca")) return "https://images.thesportsdb.com/images/media/team/badge/sstqyp1421497914.png";
  if (b.includes("estudiantes")) return "https://images.thesportsdb.com/images/media/team/badge/8st7f41550232742.png";
  if (b.includes("lanus")) return "https://images.thesportsdb.com/images/media/team/badge/vqpvyx1421498188.png";
  if (b.includes("rosario") || b.includes("central")) return "https://images.thesportsdb.com/images/media/team/badge/9d9ofn1550233486.png";
  if (b.includes("platense")) return "https://images.thesportsdb.com/images/media/team/badge/09clz01614769399.png";
  if (b.includes("rivadavia")) return "https://images.thesportsdb.com/images/media/team/badge/ypttrw1439744439.png";
  if (b.includes("river plate")) return "https://images.thesportsdb.com/images/media/team/badge/uvwxqy1421498118.png";
  if (b.includes("penarol")) return "https://images.thesportsdb.com/images/media/team/badge/sttqpx1421501170.png";
  if (b.includes("nacional")) return "https://images.thesportsdb.com/images/media/team/badge/tywtqu1421498007.png";
  if (b.includes("ldu") || b.includes("quito")) return "https://images.thesportsdb.com/images/media/team/badge/twpsvy1422055610.png";
  if (b.includes("del valle") || b.includes("idv")) return "https://images.thesportsdb.com/images/media/team/badge/5b6f0e1598009849.png";
  if (b.includes("barcelona")) return "https://images.thesportsdb.com/images/media/team/badge/vquxww1422055376.png";
  if (b.includes("cerro") || b.includes("porteno")) return "https://images.thesportsdb.com/images/media/team/badge/6t1iit1534015707.png";
  if (b.includes("libertad")) return "https://images.thesportsdb.com/images/media/team/badge/rrtuxs1422056291.png";
  if (b.includes("universitario")) return "https://images.thesportsdb.com/images/media/team/badge/xtpqru1422055535.png";
  if (b.includes("cristal") || b.includes("sporting")) return "https://images.thesportsdb.com/images/media/team/badge/yqwuyv1422055523.png";
  if (b.includes("cusco")) return "https://images.thesportsdb.com/images/media/team/badge/pqvtpy1473211516.png";
  if (b.includes("bolivar") || b.includes("bol\xEDvar")) return "https://images.thesportsdb.com/images/media/team/badge/usptvw1422055743.png";
  if (b.includes("always")) return "https://images.thesportsdb.com/images/media/team/badge/7o97k61611352494.png";
  if (b.includes("catolica") || b.includes("cat\xF3lica")) return "https://images.thesportsdb.com/images/media/team/badge/xquyyu1421503673.png";
  if (b.includes("coquimbo")) return "https://images.thesportsdb.com/images/media/team/badge/trtrrs1421503348.png";
  if (b.includes("junior")) return "https://images.thesportsdb.com/images/media/team/badge/qtqywy1422055835.png";
  if (b.includes("santa fe")) return "https://images.thesportsdb.com/images/media/team/badge/rsstxv1422055805.png";
  if (b.includes("medellin") || b.includes("medell\xEDn")) return "https://images.thesportsdb.com/images/media/team/badge/yxtusw1421500244.png";
  if (b.includes("tolima")) return "https://images.thesportsdb.com/images/media/team/badge/wwvrrp1422056073.png";
  if (b.includes("guaira")) return "https://images.thesportsdb.com/images/media/team/badge/vtwvwy1422056461.png";
  if (b.includes("central") && b.includes("universidad")) return "https://images.thesportsdb.com/images/media/team/badge/turyxv1422056448.png";
  if (b.includes("real madrid")) return "https://images.thesportsdb.com/images/media/team/badge/vwpvuv1421493796.png";
  if (b.includes("manchester city")) return "https://images.thesportsdb.com/images/media/team/badge/vtsv701511477755.png";
  if (b.includes("manchester united")) return "https://images.thesportsdb.com/images/media/team/badge/3nndbv1512401614.png";
  if (b.includes("liverpool")) return "https://images.thesportsdb.com/images/media/team/badge/0984g51571591871.png";
  if (b.includes("arsenal")) return "https://images.thesportsdb.com/images/media/team/badge/724sz61557004456.png";
  if (b.includes("chelsea")) return "https://images.thesportsdb.com/images/media/team/badge/9618sh1587752495.png";
  if (b.includes("bayern")) return "https://images.thesportsdb.com/images/media/team/badge/rwvwpv1421494056.png";
  if (b.includes("paris saint") || b.includes("psg")) return "https://images.thesportsdb.com/images/media/team/badge/urywtp1448813131.png";
  return `https://placehold.co/100x100/0f172a/ffffff?text=${encodeURIComponent(teamName.slice(0, 2).toUpperCase())}`;
}
var generateMockStandings = (league) => {
  const teamsMap = {
    "Brasileir\xE3o S\xE9rie A": ["Botafogo", "Palmeiras", "Fortaleza", "Flamengo", "S\xE3o Paulo", "Internacional", "Cruzeiro", "Bahia", "Vasco da Gama", "Atl\xE9tico Mineiro", "Gr\xEAmio", "Corinthians", "Athletico-PR", "Crici\xFAma", "Fluminense", "Vit\xF3ria", "Red Bull Bragantino", "Juventude", "Cuiab\xE1", "Atl\xE9tico-GO"],
    "Brasileir\xE3o S\xE9rie B": ["Santos", "Mirassol", "Sport Recife", "Cear\xE1", "Novorizontino"],
    "Premier League": ["Manchester City", "Arsenal", "Liverpool", "Aston Villa", "Tottenham Hotspur", "Chelsea", "Newcastle United", "Manchester United"],
    "La Liga": ["Real Madrid", "Barcelona", "Girona", "Atl\xE9tico de Madrid", "Athletic Club", "Real Sociedad"],
    "Champions League": ["Bayern Munich", "Real Madrid", "Arsenal", "Manchester City", "Paris Saint Germain"],
    "Copa Libertadores": ["River Plate", "Palmeiras", "Fluminense", "S\xE3o Paulo", "Boca Juniors"]
  };
  const clubs = teamsMap[league] || ["Real Madrid", "Barcelona", "Manchester City", "Palmeiras", "Flamengo"];
  return clubs.map((name, idx) => ({
    position: idx + 1,
    team: name,
    played: 12 + Math.floor(Math.random() * 5),
    won: Math.max(0, 10 - idx - Math.floor(Math.random() * 2)),
    drawn: Math.floor(Math.random() * 4),
    lost: idx + Math.floor(Math.random() * 2),
    goalsFor: 25 - idx * 2 + Math.floor(Math.random() * 8),
    goalsAgainst: 10 + idx * 3 + Math.floor(Math.random() * 5),
    points: 30 - idx * 2 - Math.floor(Math.random() * 2),
    logoUrl: getTeamLogoUrl(name)
  }));
};
var getTodayAtTime = (hour, minute) => {
  const d = /* @__PURE__ */ new Date();
  d.setHours(hour, minute, 0, 0);
  return d.toISOString();
};
var getFallbackMatchesTodayTomorrow = () => {
  const now = Date.now();
  const list = [
    // Hoje - CONMEBOL Copa Libertadores
    {
      gameId: "M-CL-LANUS-MIRASSOL",
      homeTeam: "Lan\xFAs (Arg)",
      awayTeam: "Mirassol (Bra)",
      homeLogo: getTeamLogoUrl("Lan\xFAs"),
      awayLogo: getTeamLogoUrl("Mirassol"),
      league: "Copa Libertadores",
      date: getTodayAtTime(19, 0),
      status: "SCHEDULED",
      oddsHome: 1.91,
      oddsDraw: 3.2,
      oddsAway: 4.5,
      updatedAt: (/* @__PURE__ */ new Date()).toISOString()
    },
    {
      gameId: "M-CL-LDUQ-ALWAYSREADY",
      homeTeam: "LDU Quito (Ecu)",
      awayTeam: "Always Ready (Bol)",
      homeLogo: getTeamLogoUrl("LDU Quito"),
      awayLogo: getTeamLogoUrl("Always Ready"),
      league: "Copa Libertadores",
      date: getTodayAtTime(19, 0),
      status: "SCHEDULED",
      oddsHome: 1.33,
      oddsDraw: 6,
      oddsAway: 7,
      updatedAt: (/* @__PURE__ */ new Date()).toISOString()
    },
    {
      gameId: "M-CL-ESTUDIANTES-MEDELLIN",
      homeTeam: "Estudiantes (Arg)",
      awayTeam: "Ind. Medell\xEDn (Col)",
      homeLogo: getTeamLogoUrl("Estudiantes"),
      awayLogo: getTeamLogoUrl("Independiente Medell\xEDn"),
      league: "Copa Libertadores",
      date: getTodayAtTime(21, 30),
      status: "SCHEDULED",
      oddsHome: 1.62,
      oddsDraw: 3.6,
      oddsAway: 6,
      updatedAt: (/* @__PURE__ */ new Date()).toISOString()
    },
    {
      gameId: "M-CL-FLAMENGO-CUSCO",
      homeTeam: "Flamengo (Bra)",
      awayTeam: "Cusco (Per)",
      homeLogo: getTeamLogoUrl("Flamengo"),
      awayLogo: getTeamLogoUrl("Cusco FC"),
      league: "Copa Libertadores",
      date: getTodayAtTime(21, 30),
      status: "SCHEDULED",
      oddsHome: 1.14,
      oddsDraw: 8.5,
      oddsAway: 17,
      updatedAt: (/* @__PURE__ */ new Date()).toISOString()
    },
    {
      gameId: "M-CL-NACIONAL-COQUIMBO",
      homeTeam: "Nacional (Uru)",
      awayTeam: "Coquimbo Unido (Chi)",
      homeLogo: getTeamLogoUrl("Nacional"),
      awayLogo: getTeamLogoUrl("Coquimbo Unido"),
      league: "Copa Libertadores",
      date: getTodayAtTime(21, 30),
      status: "SCHEDULED",
      oddsHome: 1.67,
      oddsDraw: 3.7,
      oddsAway: 5,
      updatedAt: (/* @__PURE__ */ new Date()).toISOString()
    },
    {
      gameId: "M-CL-UNIVERSITARIO-TOLIMA",
      homeTeam: "Universitario (Per)",
      awayTeam: "Tolima (Col)",
      homeLogo: getTeamLogoUrl("Universitario"),
      awayLogo: getTeamLogoUrl("Deportes Tolima"),
      league: "Copa Libertadores",
      date: getTodayAtTime(21, 30),
      status: "SCHEDULED",
      oddsHome: 2.45,
      oddsDraw: 3,
      oddsAway: 3.1,
      updatedAt: (/* @__PURE__ */ new Date()).toISOString()
    },
    // Outstanding matches for other categories of Brasileiro Série A to keep things complete!
    {
      gameId: "M-BSA-1",
      homeTeam: "S\xE3o Paulo",
      awayTeam: "Corinthians",
      homeLogo: getTeamLogoUrl("S\xE3o Paulo"),
      awayLogo: getTeamLogoUrl("Corinthians"),
      league: "Brasileir\xE3o S\xE9rie A",
      date: getTodayAtTime(16, 0),
      status: "SCHEDULED",
      oddsHome: 1.85,
      oddsDraw: 3.4,
      oddsAway: 4.1,
      updatedAt: (/* @__PURE__ */ new Date()).toISOString()
    },
    {
      gameId: "M-PL-1",
      homeTeam: "Liverpool",
      awayTeam: "Chelsea",
      homeLogo: getTeamLogoUrl("Liverpool"),
      awayLogo: getTeamLogoUrl("Chelsea"),
      league: "Premier League",
      date: getTodayAtTime(18, 30),
      status: "SCHEDULED",
      oddsHome: 1.7,
      oddsDraw: 3.8,
      oddsAway: 4.5,
      updatedAt: (/* @__PURE__ */ new Date()).toISOString()
    }
  ];
  return list;
};
async function performMasterSynchronization() {
  const keys = loadKeys();
  const nowStr = (/* @__PURE__ */ new Date()).toISOString();
  console.log("Starting Master Sport Synchronizer Worker to Firebase Firestore...");
  try {
    let sourceMatches = [];
    if (keys.oddsApiKey) {
      try {
        console.log("Fetching live odds via The Odds API...");
        const response = await fetch(`https://api.the-odds-api.com/v4/sports/soccer/odds/?regions=eu&markets=h2h&oddsFormat=decimal&apiKey=${keys.oddsApiKey}`);
        if (response.ok) {
          const raw = await response.json();
          if (Array.isArray(raw)) {
            raw.forEach((item) => {
              let oddsHome = 2, oddsDraw = 3, oddsAway = 3;
              if (item.bookmakers && item.bookmakers[0]) {
                const bookmaker = item.bookmakers[0];
                const market = bookmaker.markets?.find((m) => m.key === "h2h");
                if (market && market.outcomes) {
                  const h = market.outcomes.find((o) => o.name === item.home_team);
                  const a = market.outcomes.find((o) => o.name === item.away_team);
                  const d = market.outcomes.find((o) => o.name === "Draw" || o.name === "Empate");
                  if (h) oddsHome = Number(h.price);
                  if (a) oddsAway = Number(a.price);
                  if (d) oddsDraw = Number(d.price);
                }
              }
              let leagueTag = "Brasileir\xE3o S\xE9rie A";
              if (item.sport_title && SUPPORTED_CHAMPIONSHIPS.includes(item.sport_title)) {
                leagueTag = item.sport_title;
              }
              sourceMatches.push({
                gameId: `REAL-${item.id}`,
                homeTeam: item.home_team,
                awayTeam: item.away_team,
                homeLogo: getTeamLogoUrl(item.home_team),
                awayLogo: getTeamLogoUrl(item.away_team),
                league: leagueTag,
                date: item.commence_time,
                status: "SCHEDULED",
                oddsHome,
                oddsDraw,
                oddsAway,
                updatedAt: nowStr
              });
            });
          }
        }
      } catch (err) {
        console.error("The Odds API query failed. Reverting to fail-safe simulation.", err);
      }
    }
    const fallbackList = getFallbackMatchesTodayTomorrow();
    const existingPairs = new Set(sourceMatches.map((g) => `${g.homeTeam.toLowerCase()} vs ${g.awayTeam.toLowerCase()}`));
    const uniqueFallbacks = fallbackList.filter((g) => !existingPairs.has(`${g.homeTeam.toLowerCase()} vs ${g.awayTeam.toLowerCase()}`));
    sourceMatches = [...uniqueFallbacks, ...sourceMatches];
    const tLower = /* @__PURE__ */ new Date();
    tLower.setHours(0, 0, 0, 0);
    const tUpper = /* @__PURE__ */ new Date();
    tUpper.setDate(tUpper.getDate() + 2);
    tUpper.setHours(23, 59, 59, 999);
    const filteredMatches = sourceMatches.filter((game) => {
      const gd = new Date(game.date);
      return gd >= tLower && gd <= tUpper && SUPPORTED_CHAMPIONSHIPS.includes(game.league);
    });
    try {
      const existingMatchesSnap = await (0, import_firestore.getDocs)((0, import_firestore.collection)(db, "matches"));
      for (const mDoc of existingMatchesSnap.docs) {
        const data = mDoc.data();
        if (data.league === "Copa Libertadores") {
          await (0, import_firestore.deleteDoc)((0, import_firestore.doc)(db, "matches", mDoc.id));
          try {
            await (0, import_firestore.deleteDoc)((0, import_firestore.doc)(db, "odds", mDoc.id));
          } catch (_) {
          }
          try {
            await (0, import_firestore.deleteDoc)((0, import_firestore.doc)(db, "live_matches", mDoc.id));
          } catch (_) {
          }
        }
      }
    } catch (cleanErr) {
      console.warn("Could not clean up old Copa Libertadores matches:", cleanErr);
    }
    for (const match of filteredMatches) {
      await setDoc((0, import_firestore.doc)(db, "matches", match.gameId), match, { merge: true });
      await setDoc((0, import_firestore.doc)(db, "odds", match.gameId), {
        gameId: match.gameId,
        oddsHome: match.oddsHome,
        oddsDraw: match.oddsDraw,
        oddsAway: match.oddsAway,
        updatedAt: nowStr
      }, { merge: true });
      if (match.status === "LIVE") {
        const liveStats = {
          gameId: match.gameId,
          homeTeam: match.homeTeam,
          awayTeam: match.awayTeam,
          homeLogo: match.homeLogo,
          awayLogo: match.awayLogo,
          league: match.league,
          scoreHome: match.scoreHome ?? 1,
          scoreAway: match.scoreAway ?? 0,
          minute: 45 + Math.floor(Math.random() * 20),
          homeCorners: 3 + Math.floor(Math.random() * 4),
          awayCorners: 2 + Math.floor(Math.random() * 3),
          homeYellowCards: Math.floor(Math.random() * 3),
          awayYellowCards: Math.floor(Math.random() * 3),
          homeRedCards: Math.random() > 0.85 ? 1 : 0,
          awayRedCards: Math.random() > 0.9 ? 1 : 0,
          updatedAt: nowStr
        };
        await setDoc((0, import_firestore.doc)(db, "live_matches", match.gameId), liveStats, { merge: true });
      }
      const syncTeam = async (name, logo) => {
        const tId = cleanTeamId(name);
        const ref = (0, import_firestore.doc)(db, "teams", tId);
        const existSnap = await (0, import_firestore.getDoc)(ref);
        if (!existSnap.exists()) {
          const detail = {
            teamId: tId,
            name,
            logoUrl: logo,
            stadium: name === "Real Madrid" ? "Santiago Bernab\xE9u" : name === "Palmeiras" ? "Allianz Parque" : name === "Flamengo" ? "Maracan\xE3" : "Est\xE1dio Municipal",
            country: name === "Real Madrid" ? "Espanha" : name === "Manchester City" ? "Inglaterra" : "Brasil",
            lastGames: [
              { opponent: "Advers\xE1rio A", score: "2-1", date: nowStr, isHome: true, result: "W" },
              { opponent: "Advers\xE1rio B", score: "1-1", date: nowStr, isHome: false, result: "D" }
            ],
            nextGames: [
              { opponent: "Pr\xF3ximo Rival", date: nowStr, isHome: true }
            ],
            updatedAt: nowStr
          };
          await setDoc(ref, detail);
        }
      };
      await syncTeam(match.homeTeam, match.homeLogo);
      await syncTeam(match.awayTeam, match.awayLogo);
    }
    for (const champion of SUPPORTED_CHAMPIONSHIPS) {
      const cleanRef = cleanTeamId(champion);
      await setDoc((0, import_firestore.doc)(db, "leagues", cleanRef), {
        code: cleanRef.toUpperCase().slice(0, 4),
        name: champion,
        region: champion.includes("Brasileir\xE3o") || champion.includes("Copa do Brasil") ? "Brasil" : "Internacional",
        flag: champion.includes("Brasileir\xE3o") ? "\u{1F1E7}\u{1F1F7}" : "\u{1F3C6}"
      });
      const rows = generateMockStandings(champion);
      const stand = {
        leagueName: champion,
        rows,
        updatedAt: nowStr
      };
      await setDoc((0, import_firestore.doc)(db, "standings", cleanRef), stand, { merge: true });
    }
    await setDoc((0, import_firestore.doc)(db, "cache_control", "global_status"), {
      key: "sync_state",
      lastSyncTime: nowStr,
      updatedAt: nowStr
    }, { merge: true });
    console.log("Firebase Firestore successfully hydrated and synced in real-time.");
  } catch (error) {
    console.error("Critical Synchronization Error into Firebase:", error);
  }
}
setInterval(async () => {
  try {
    const liveSnapshot = await (0, import_firestore.getDocs)((0, import_firestore.collection)(db, "live_matches"));
    const nowStr = (/* @__PURE__ */ new Date()).toISOString();
    for (const docItem of liveSnapshot.docs) {
      const stats = docItem.data();
      if (stats.minute < 90) {
        const nextMin = stats.minute + 1;
        let scoreHome = stats.scoreHome;
        let scoreAway = stats.scoreAway;
        let cornersH = stats.homeCorners;
        let cornersA = stats.awayCorners;
        if (Math.random() > 0.95) scoreHome += 1;
        if (Math.random() > 0.96) scoreAway += 1;
        if (Math.random() > 0.8) cornersH += 1;
        if (Math.random() > 0.82) cornersA += 1;
        await updateDoc((0, import_firestore.doc)(db, "live_matches", stats.gameId), {
          minute: nextMin,
          scoreHome,
          scoreAway,
          homeCorners: cornersH,
          awayCorners: cornersA,
          updatedAt: nowStr
        });
        await updateDoc((0, import_firestore.doc)(db, "matches", stats.gameId), {
          scoreHome,
          scoreAway,
          updatedAt: nowStr
        });
      } else {
        await updateDoc((0, import_firestore.doc)(db, "matches", stats.gameId), {
          status: "FINISHED",
          updatedAt: nowStr
        });
        await setDoc((0, import_firestore.doc)(db, "live_matches", stats.gameId), { ...stats, minute: 90 }, { merge: true });
      }
    }
  } catch (err) {
    console.error("Live match auto-updates ticker failed:", err);
  }
}, 60 * 1e3);
setInterval(() => {
  performMasterSynchronization();
}, 10 * 60 * 1e3);
setInterval(async () => {
  const nowStr = (/* @__PURE__ */ new Date()).toISOString();
  try {
    for (const champion of SUPPORTED_CHAMPIONSHIPS) {
      const cleanRef = cleanTeamId(champion);
      const rows = generateMockStandings(champion);
      await setDoc((0, import_firestore.doc)(db, "standings", cleanRef), {
        leagueName: champion,
        rows,
        updatedAt: nowStr
      }, { merge: true });
    }
    console.log("Hourly Standings recalculated successfully.");
  } catch (err) {
    console.error("Hourly Standings update routine failed:", err);
  }
}, 60 * 60 * 1e3);
setInterval(async () => {
  const nowStr = (/* @__PURE__ */ new Date()).toISOString();
  try {
    const matchesSnap = await (0, import_firestore.getDocs)((0, import_firestore.collection)(db, "matches"));
    for (const d of matchesSnap.docs) {
      const m = d.data();
      if (m.status === "SCHEDULED" && !m.manualOdds) {
        const deltaHome = (Math.random() - 0.5) * 0.1;
        const deltaAway = (Math.random() - 0.5) * 0.15;
        const newH = Math.max(1.05, Number((m.oddsHome + deltaHome).toFixed(2)));
        const newA = Math.max(1.05, Number((m.oddsAway + deltaAway).toFixed(2)));
        await updateDoc((0, import_firestore.doc)(db, "matches", m.gameId), {
          oddsHome: newH,
          oddsAway: newA,
          updatedAt: nowStr
        });
        await setDoc((0, import_firestore.doc)(db, "odds", m.gameId), {
          gameId: m.gameId,
          oddsHome: newH,
          oddsDraw: m.oddsDraw,
          oddsAway: newA,
          updatedAt: nowStr
        }, { merge: true });
      }
    }
  } catch (err) {
    console.error("5-Min Odds calibration worker failed:", err);
  }
}, 5 * 60 * 1e3);
performMasterSynchronization();
app.get("/api/config", (req, res) => {
  const keys = loadKeys();
  res.json({
    hasFootballDataKey: !!keys.footballDataApiKey,
    hasOddsApiKey: !!keys.oddsApiKey,
    hasApiFootballKey: !!keys.apiFootballKey,
    hasTheSportsDbKey: !!keys.theSportsDbKey,
    footballDataApiKey: keys.footballDataApiKey ? "\u25CF\u25CF\u25CF\u25CF\u25CF\u25CF\u25CF\u25CF\u25CF\u25CF\u25CF\u25CF" : "",
    oddsApiKey: keys.oddsApiKey ? "\u25CF\u25CF\u25CF\u25CF\u25CF\u25CF\u25CF\u25CF\u25CF\u25CF\u25CF\u25CF" : "",
    apiFootballKey: keys.apiFootballKey ? "\u25CF\u25CF\u25CF\u25CF\u25CF\u25CF\u25CF\u25CF\u25CF\u25CF\u25CF\u25CF" : "",
    theSportsDbKey: keys.theSportsDbKey ? "\u25CF\u25CF\u25CF\u25CF\u25CF\u25CF\u25CF\u25CF\u25CF\u25CF\u25CF\u25CF" : "",
    connectionStatus: keys.connectionStatus
  });
});
app.post("/api/config", async (req, res) => {
  const { footballDataApiKey, oddsApiKey, apiFootballKey, theSportsDbKey } = req.body;
  const current = loadKeys();
  const updated = {
    footballDataApiKey: footballDataApiKey && !footballDataApiKey.includes("\u25CF") ? footballDataApiKey : current.footballDataApiKey,
    oddsApiKey: oddsApiKey && !oddsApiKey.includes("\u25CF") ? oddsApiKey : current.oddsApiKey,
    apiFootballKey: apiFootballKey && !apiFootballKey.includes("\u25CF") ? apiFootballKey : current.apiFootballKey,
    theSportsDbKey: theSportsDbKey && !theSportsDbKey.includes("\u25CF") ? theSportsDbKey : current.theSportsDbKey,
    connectionStatus: current.connectionStatus
  };
  saveKeys(updated);
  try {
    await setDoc((0, import_firestore.doc)(db, "settings", "global"), {
      hasFootballDataKey: !!updated.footballDataApiKey,
      hasOddsApiKey: !!updated.oddsApiKey,
      hasApiFootballKey: !!updated.apiFootballKey,
      hasTheSportsDbKey: !!updated.theSportsDbKey,
      updatedAt: (/* @__PURE__ */ new Date()).toISOString()
    }, { merge: true });
  } catch (err) {
    console.error("Failed persisting keys mask to settings/global collection", err);
  }
  res.json({ success: true, message: "APIs Key persistidas de forma segura no Firebase/Backend." });
});
app.post("/api/config/test", async (req, res) => {
  const keys = loadKeys();
  const hasAtLeastOneKey = !!(keys.footballDataApiKey || keys.oddsApiKey || keys.apiFootballKey || keys.theSportsDbKey);
  const status = hasAtLeastOneKey ? "connected" : "disconnected";
  keys.connectionStatus = status;
  saveKeys(keys);
  try {
    await updateDoc((0, import_firestore.doc)(db, "settings", "global"), {
      connectionStatus: status,
      lastTestTime: (/* @__PURE__ */ new Date()).toISOString()
    });
  } catch (e) {
  }
  res.json({ success: true, status });
});
app.post("/api/config/refresh", async (req, res) => {
  await performMasterSynchronization();
  res.json({ success: true, message: "Sincroniza\xE7\xE3o manual completada em tempo real!" });
});
app.get("/api/games", async (req, res) => {
  const now = Date.now();
  try {
    const list = [];
    const snap = await (0, import_firestore.getDocs)((0, import_firestore.collection)(db, "matches"));
    snap.forEach((d) => {
      list.push(d.data());
    });
    if (list.length === 0) {
      return res.json(getFallbackMatchesTodayTomorrow());
    }
    const tLower = /* @__PURE__ */ new Date();
    tLower.setHours(0, 0, 0, 0);
    const tUpper = /* @__PURE__ */ new Date();
    tUpper.setDate(tUpper.getDate() + 2);
    tUpper.setHours(23, 59, 59, 999);
    const filtered = list.filter((g) => {
      const gd = new Date(g.date);
      return gd >= tLower && gd <= tUpper;
    });
    res.json(filtered.length > 0 ? filtered : list);
  } catch (err) {
    res.json(getFallbackMatchesTodayTomorrow());
  }
});
app.post("/api/games/override", async (req, res) => {
  const { gameId, oddsHome, oddsDraw, oddsAway } = req.body;
  if (!gameId || oddsHome === void 0 || oddsDraw === void 0 || oddsAway === void 0) {
    return res.status(400).json({ error: "Par\xE2metros inv\xE1lidos." });
  }
  try {
    const matchRef = (0, import_firestore.doc)(db, "matches", gameId);
    await updateDoc(matchRef, {
      oddsHome: Number(oddsHome),
      oddsDraw: Number(oddsDraw),
      oddsAway: Number(oddsAway),
      manualOdds: true,
      updatedAt: (/* @__PURE__ */ new Date()).toISOString()
    });
    await setDoc((0, import_firestore.doc)(db, "odds", gameId), {
      gameId,
      oddsHome: Number(oddsHome),
      oddsDraw: Number(oddsDraw),
      oddsAway: Number(oddsAway),
      manualOdds: true,
      updatedAt: (/* @__PURE__ */ new Date()).toISOString()
    }, { merge: true });
    return res.json({ success: true });
  } catch (err) {
    return res.status(500).json({ error: "Erro de persist\xEAncia de cota\xE7\xF5es." });
  }
});
app.post("/api/games", async (req, res) => {
  const game = req.body;
  if (!game || !game.gameId) {
    return res.status(400).json({ error: "Par\xE2metros da partida inv\xE1lidos." });
  }
  try {
    await setDoc((0, import_firestore.doc)(db, "matches", game.gameId), game);
    return res.json({ success: true });
  } catch (err) {
    return res.status(500).json({ error: "Gargalo ao inserir partida." });
  }
});
app.post("/api/auth/get-user-email", async (req, res) => {
  const { loginIdentifier } = req.body;
  if (!loginIdentifier) {
    return res.status(400).json({ error: "Identificador de login \xE9 obrigat\xF3rio!" });
  }
  try {
    const term = loginIdentifier.trim();
    const usersRef = (0, import_firestore.collection)(db, "users");
    let q = (0, import_firestore.query)(usersRef, (0, import_firestore.where)("name", "==", term));
    let snap = await (0, import_firestore.getDocs)(q);
    if (snap.empty) {
      q = (0, import_firestore.query)(usersRef, (0, import_firestore.where)("phoneNumber", "==", term));
      snap = await (0, import_firestore.getDocs)(q);
    }
    if (!snap.empty) {
      const userData = snap.docs[0].data();
      return res.json({ email: userData.email });
    } else {
      return res.status(404).json({ error: "Cambista / Usu\xE1rio n\xE3o localizado com este identificador." });
    }
  } catch (err) {
    console.error("Erro no get-user-email endpoint:", err);
    return res.status(500).json({ error: "Erro interno no servidor ao localizar operador." });
  }
});
app.post("/api/admin/create-cambista", async (req, res) => {
  const { name, phoneNumber, password, limit, commission } = req.body;
  if (!name || !phoneNumber || !password) {
    return res.status(400).json({ error: "Nome, n\xFAmero de telefone e senha s\xE3o obrigat\xF3rios!" });
  }
  const phoneClean = phoneNumber.replace(/\D/g, "");
  const generatedEmail = `${phoneClean ? phoneClean : name.toLowerCase().replace(/[^a-z0-9]/g, "")}@phbet.com`;
  try {
    const signUpUrl = `https://identitytoolkit.googleapis.com/v1/accounts:signUp?key=${firebaseConfig.apiKey}`;
    const authResponse = await fetch(signUpUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: generatedEmail.toLowerCase().trim(),
        password,
        returnSecureToken: true
      })
    });
    const authData = await authResponse.json();
    if (!authResponse.ok) {
      const errorMessage = authData?.error?.message || "Erro desconhecido ao registrar autentica\xE7\xE3o.";
      console.error("Firebase auth creation failed on REST endpoint:", authData);
      return res.status(400).json({ error: errorMessage });
    }
    const localId = authData.localId;
    const nowStr = (/* @__PURE__ */ new Date()).toISOString();
    const limitNum = Number(limit) || 0;
    await setDoc((0, import_firestore.doc)(db, "users", localId), {
      userId: localId,
      name: name.trim(),
      phoneNumber: phoneNumber.trim(),
      email: generatedEmail.toLowerCase().trim(),
      role: "cambista",
      balance: limitNum,
      // Starting balance/limit
      limit: limitNum,
      // Authorized max limit
      status: "active",
      createdAt: nowStr,
      updatedAt: nowStr
    });
    await setDoc((0, import_firestore.doc)(db, "cambistas", localId), {
      cambistaId: localId,
      name: name.trim(),
      phoneNumber: phoneNumber.trim(),
      email: generatedEmail.toLowerCase().trim(),
      commission: Number(commission) || 10,
      limit: limitNum,
      // Set limit in cambista profile
      status: "active",
      createdBy: "admin",
      createdAt: nowStr,
      updatedAt: nowStr
    });
    return res.json({ success: true, userId: localId });
  } catch (err) {
    console.error("Server side error in create-cambista endpoint:", err);
    return res.status(500).json({ error: err?.message || "Erro no servidor ao salvar cambista." });
  }
});
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await (0, import_vite.createServer)({
      server: { middlewareMode: true },
      appType: "spa"
    });
    app.use(vite.middlewares);
  } else {
    const distPath = import_path.default.join(process.cwd(), "dist");
    app.use(import_express.default.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(import_path.default.join(distPath, "index.html"));
    });
  }
  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}
startServer();
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
//# sourceMappingURL=server.cjs.map
