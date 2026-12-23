// Cached JSON loader: local assets/json files are fetched once per page load,
// so switching tabs/headers never re-downloads them (servers/mods/patchnotes/etc.)
const _jsonCache = Object.create(null);
function getJSON(url) {
    if (!_jsonCache[url]) {
        _jsonCache[url] = fetch(url).then((response) => response.json());
    }
    return _jsonCache[url];
}

// The hosted build (GitHub Pages) can't serve the 3.7GB LFS library, so it
// swaps in curated catalogs whose clients live in ./webclients/.
const WEB_CATALOG = {
    "./assets/json/base.json": "./assets/json/web/base.json",
    "./assets/json/modded.json": "./assets/json/web/modded.json",
    "./assets/json/assisted.json": "./assets/json/web/assisted.json",
    "./assets/json/bedrock.json": "./assets/json/web/bedrock.json",
    "./assets/json/clients.json": "./assets/json/web/clients.json",
    "./assets/json/base-downloads.json": "./assets/json/web/base-downloads.json",
    "./assets/json/modded-downloads.json": "./assets/json/web/modded-downloads.json"
};
if (/\.github\.io$/i.test(location.hostname) || new URLSearchParams(location.search).has("web")) {
    const localGetJSON = getJSON;
    getJSON = function (url) {
        return localGetJSON(WEB_CATALOG[url] || url);
    };
}
const IS_WEB_BUILD = /\.github\.io$/i.test(location.hostname) || new URLSearchParams(location.search).has("web");

// Not Added Feature
function dontForgetThePizza(alttext) {
    clearTimeout()
    document.getElementById('sorry').innerHTML = "HEY!"
    if (alttext) {
		document.getElementById('errortext').innerHTML = alttext
	}
	else {
		document.getElementById('errortext').innerHTML = "Don't forget the pizza!"
	}
    document.getElementById('naerror').style.display = 'block';
    setTimeout(function(){
        document.getElementById('naerror').classList.add('zoom-out');
    }, 3000);
    setTimeout(function(){
        document.getElementById('naerror').classList.remove('zoom-out');
        document.getElementById('naerror').style.display = 'none';
		if (alttext) {
			document.getElementById('errortext').innerHTML = alttext
		}
		else {
			document.getElementById('errortext').innerHTML = "Don't forget the pizza!"
		}
    }, 3200);
}

function downloadLua(text, filename) {
  const blob = new Blob([text], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = filename.endsWith(".lua") ? filename : `${filename}.lua`;
  link.click();

  URL.revokeObjectURL(url);
}


dontForgetThePizza()

function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
}

function shuffle2(array) {
  const result = [...array];

  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }

  return result;
}

let musicplaying = false

let gamelink = "./mc/26.3-wasm"



// Last Played Game Option
let selectedGame1 = localStorage.getItem("basegame");
let selectedGame2 = localStorage.getItem("moddedgame");
let selectedGame3 = localStorage.getItem("assisted");
let selectedGame4 = localStorage.getItem("bedrockgame");
let selectedGame5 = localStorage.getItem("clientsgame");
let selectedHeader = localStorage.getItem("header");

let stealthname = localStorage.getItem("stealthname")
if (stealthname) {
	document.getElementById("stealthinput").value = stealthname
}
else {
	document.getElementById("stealthinput").value = "https://docs.google.com"
};
const stealth = localStorage.getItem("stealth")
let mctheme = localStorage.getItem("mcthemed")
let intro = localStorage.getItem("intro")
if (mctheme === "true") {
	document.getElementById("webEaglercraftText").innerHTML = " MINECRAFT : "
	document.getElementById("moddedEaglercraftText").innerHTML = " MINECRAFT : "
	document.getElementById("assistedEaglercraftText").innerHTML = " MINECRAFT : "
	document.getElementById("serverEaglercraftText").innerHTML = " MINECRAFT : "
	document.getElementById("packsEaglercraftText").innerHTML = " MINECRAFT : "
	document.getElementById("bedrockEaglercraftText").innerHTML = " MINECRAFT : "
	document.getElementById("clientsEaglercraftText").innerHTML = " MINECRAFT : "
}
const stealthmodebox = document.getElementById("stealthmode");
document.getElementById("musicbtn").checked = localStorage.getItem("music") === "true"
document.getElementById("mcthemebtn").checked = localStorage.getItem("mcthemed") === "true"
if (document.getElementById("musicbtn").checked === true) {
	document.addEventListener("click", () => {
		if (!musicplaying) {
			if (document.getElementById("musicbtn").checked) {
				startmusic()
			}
		}
	})
}
let modslauncher
if (localStorage.getItem("modslauncher")) {
    modslauncher = JSON.parse(localStorage.getItem("modslauncher"))};
if (!localStorage.getItem("launchnewtab")) {
	localStorage.setItem("music", false);
	localStorage.setItem("mcthemed", false);
    localStorage.setItem("customlaunchers", "[]");
    localStorage.setItem("customlaunchersnumber", 0);
    localStorage.setItem("launcherpresets", true);
    localStorage.setItem("launchnewtab", false);
    localStorage.setItem("launchmode", "same");
    localStorage.setItem("stealth", false);
};
if (!localStorage.getItem("customlaunchers")) { localStorage.setItem("customlaunchers", "[]"); }
if (!localStorage.getItem("customlaunchersnumber")) { localStorage.setItem("customlaunchersnumber", "0"); }
let customlaunchersnumber = String(localStorage.getItem("customlaunchersnumber") || 0).padStart(2, "0");
if (customlaunchersnumber > 99) {
    console.log("%cWell.. You found an easter egg. You broke the launcher. Sure I can easily fix it. But this is a rare bug. Report if you found this bug, then I will. -IRV77", "color: red; font-weight: bold; background-color: rgba(0,0,0,0.5); padding: 1vw;");
};
document.getElementById("musicbtn").checked = localStorage.getItem("music") === "true"


async function setstealth() {
	const url = document.getElementById("stealthinput").value
	const raw = await fetch("https://fetchtitle.eagerlauncher.workers.dev/?url=" + encodeURIComponent(url))
	const result = await raw.json();
	document.querySelector("link[rel*='icon']").href = "https://www.google.com/s2/favicons?domain=" + encodeURIComponent(url) + "&sz=128";
	document.title = result.title
	localStorage.setItem("stealthname", url);
    stealthname = localStorage.getItem("stealthname");
    syncsettings()
}

if (stealthmodebox.checked) {
	document.getElementById("stealthinput").style.display = "flex";
	localStorage.setItem("launchmode", "tab");
	document.getElementById("launchmodecards").classList.add("disabled");
	syncsettings()
	setstealth()
} else {
	document.querySelector("link[rel*='icon']").href = './assets/images/favicon.svg';
   	document.title = "ReClover Launcher";
    document.getElementById("stealthinput").style.display = "none";
	document.getElementById("launchmodecards").classList.remove("disabled");
};

function setmctheme() {
	if (mctheme === "true") {
		mctheme = "false"
		document.getElementById("webEaglercraftText").innerHTML = " EAGLERCRAFT : "
		document.getElementById("moddedEaglercraftText").innerHTML = " EAGLERCRAFT : "
		document.getElementById("assistedEaglercraftText").innerHTML = " EAGLERCRAFT : "
		document.getElementById("serverEaglercraftText").innerHTML = " EAGLERCRAFT : "
		document.getElementById("packsEaglercraftText").innerHTML = " EAGLERCRAFT : "
	} else {
		mctheme = "true"
		document.getElementById("webEaglercraftText").innerHTML = " MINECRAFT : "
		document.getElementById("moddedEaglercraftText").innerHTML = " MINECRAFT : "
		document.getElementById("assistedEaglercraftText").innerHTML = " MINECRAFT : "
		document.getElementById("serverEaglercraftText").innerHTML = " MINECRAFT : "
		document.getElementById("packsEaglercraftText").innerHTML = " MINECRAFT : "
	}
	localStorage.setItem("mcthemed", mctheme)
}

function generateprofile(game) {
    let selectedGame = "";
    let running = false;
    if (!selectedGame1) {
        getJSON("./assets/json/base.json").then((data) => {
            selectedGame1 = JSON.stringify(data[0]); localStorage.setItem("basegame", selectedGame1);
        });
    };
    if (game === 1 && selectedGame1) {selectedGame = JSON.parse(selectedGame1);  running = true;}; 
    if (!selectedGame2) {
        getJSON("./assets/json/modded.json").then((data) => {
            selectedGame2 = JSON.stringify(data[0]); localStorage.setItem("moddedgame", selectedGame2);
        });
    };
    if (game === 2 && selectedGame2) {selectedGame = JSON.parse(selectedGame2);  running = true;}; 
    if (!selectedGame3) {
        getJSON("./assets/json/assisted.json").then((data) => {
            selectedGame3 = JSON.stringify(data[0]); localStorage.setItem("assisted", selectedGame3);
        });
    };
    if (game === 3 && selectedGame3) {selectedGame = JSON.parse(selectedGame3);  running = true;}; 
    if (!selectedGame4) {
        getJSON("./assets/json/bedrock.json").then((data) => {
            selectedGame4 = JSON.stringify(data[0]); localStorage.setItem("bedrockgame", selectedGame4);
        });
    };
    if (game === 4 && selectedGame4) {selectedGame = JSON.parse(selectedGame4);  running = true;}; 
    if (!selectedGame5) {
        getJSON("./assets/json/clients.json").then((data) => {
            selectedGame5 = JSON.stringify(data[0]); localStorage.setItem("clientsgame", selectedGame5);
        });
    };
    if (game === 5 && selectedGame5) {selectedGame = JSON.parse(selectedGame5);  running = true;}; 
    if (running === true) {
    document.getElementById('gametitle').innerHTML = selectedGame.title;
    if (selectedGame.custom) {document.getElementById('gametitle').innerHTML = selectedGame.title.slice(4)};
    document.getElementById('gameversion').innerHTML = selectedGame.version;
    document.getElementById('gameicon').src = selectedGame.icon;
    gamelink = selectedGame.link;
    }
    if (!modslauncher) {
        localStorage.setItem("modslauncher", "");
        modslauncher = [];
    }
};

// Generate Game Options
const dropdown = document.getElementById("dropdn");
function generategames(path) {
    getJSON(path).then((data) => {
        let gamepath;
        if (path === "./assets/json/base.json") {
            if (!localStorage.getItem("basegame")) {localStorage.setItem("basegame", JSON.stringify(data[0]))};
            gamepath = JSON.parse(localStorage.getItem("basegame"));
        };
        if (path === "./assets/json/modded.json") {
            if (!localStorage.getItem("moddedgame")) {localStorage.setItem("moddedgame", JSON.stringify(data[0]))};
            gamepath = JSON.parse(localStorage.getItem("moddedgame"));
        };
        if (path === "./assets/json/assisted.json") {
            if (!localStorage.getItem("assisted")) {localStorage.setItem("assisted", JSON.stringify(data[0]))};
            gamepath = JSON.parse(localStorage.getItem("assisted"));
        };
        if (path === "./assets/json/bedrock.json") {
            if (!localStorage.getItem("bedrockgame")) {localStorage.setItem("bedrockgame", JSON.stringify(data[0]))};
            gamepath = JSON.parse(localStorage.getItem("bedrockgame"));
        };
        if (path === "./assets/json/clients.json") {
            if (!localStorage.getItem("clientsgame")) {localStorage.setItem("clientsgame", JSON.stringify(data[0]))};
            gamepath = JSON.parse(localStorage.getItem("clientsgame"));
        };
        // On the hosted build, a saved build may point at an LFS file from the
        // full catalog - Pages serves those as pointer text, so fall back.
        const catalogKeys = {"./assets/json/base.json": "basegame", "./assets/json/modded.json": "moddedgame", "./assets/json/assisted.json": "assisted", "./assets/json/bedrock.json": "bedrockgame", "./assets/json/clients.json": "clientsgame"};
        const catalogKey = catalogKeys[path];
        if (IS_WEB_BUILD && catalogKey && gamepath && String(gamepath.link || "").startsWith("./mc")) {
            gamepath = data[0];
            localStorage.setItem(catalogKey, JSON.stringify(gamepath));
            if (catalogKey === "basegame") selectedGame1 = JSON.stringify(gamepath);
            if (catalogKey === "moddedgame") selectedGame2 = JSON.stringify(gamepath);
            if (catalogKey === "assisted") selectedGame3 = JSON.stringify(gamepath);
            if (catalogKey === "bedrockgame") selectedGame4 = JSON.stringify(gamepath);
            if (catalogKey === "clientsgame") selectedGame5 = JSON.stringify(gamepath);
        }
        // Keep the hero in sync with the active edition's saved build.
        const profileByPath = {"./assets/json/base.json": "1", "./assets/json/modded.json": "2", "./assets/json/assisted.json": "3", "./assets/json/bedrock.json": "8", "./assets/json/clients.json": "9"};
        if (gamepath && localStorage.getItem("startupprofile") === profileByPath[path]) {
            document.getElementById('gametitle').innerHTML = gamepath.title;
            document.getElementById('gameversion').innerHTML = gamepath.version;
            document.getElementById('gameicon').src = gamepath.icon;
            gamelink = gamepath.link;
        };
        while (dropdown.firstChild) {dropdown.removeChild(dropdown.firstChild)};
        data.forEach((game) => {
			if (mctheme === "true") {
				game.title = game.title.replace("Eaglercraft", "Minecraft");
			}
            generatelauncheroptions(path, game, gamepath);
        });
        if (localStorage.getItem("customlaunchers")) {
            let custompath;
            if (path === "./assets/json/base.json") {custompath = "basegame"};
            if (path === "./assets/json/modded.json") {custompath = "moddedgame"};
            if (path === "./assets/json/assisted.json") {custompath = "assisted"};
            if (path === "./assets/json/bedrock.json") {custompath = "bedrockgame"};
            if (path === "./assets/json/clients.json") {custompath = "clientsgame"};
            JSON.parse(localStorage.getItem("customlaunchers")).forEach((launcher) => {
                let game = JSON.parse(localStorage.getItem("c" + launcher));
                if (game.custom != custompath) {return};
                generatelauncheroptions(path, game, "");
            });
        };
        buildDropdownTools();
        applyDropdownFilter();
    });
};

function generatelauncheroptions(path, game, gamepath) {
        if (localStorage.getItem("launcherpresets") === "false" && !game.custom) {localStorage.setItem(game.title, false); if (game.title === gamepath.title) {localStorage.setItem(game.title, true)}};
        if (!localStorage.getItem(game.title) && game.active === false) {localStorage.setItem(game.title, game.active); return};
        if (localStorage.getItem(game.title) === "false") {return};

        const gameoption = document.createElement("div");
        gameoption.className = "dropdownOptions";
        gameoption.dataset.title = game.title;
        gameoption.addEventListener("click", () => {
            document.getElementById('gametitle').innerHTML = game.title;
            if (game.custom) {document.getElementById('gametitle').innerHTML = game.title.slice(4)};
            document.getElementById('gameversion').innerHTML = game.version;
            document.getElementById('gameicon').src = game.icon;
            gamelink = game.link
            if (path === "./assets/json/base.json") {selectedGame1 = JSON.stringify(game); localStorage.setItem("basegame", selectedGame1)};
            if (path === "./assets/json/modded.json") {selectedGame2 = JSON.stringify(game); localStorage.setItem("moddedgame", selectedGame2)};
            if (path === "./assets/json/assisted.json") {selectedGame3 = JSON.stringify(game); localStorage.setItem("assisted", selectedGame3)};
            if (path === "./assets/json/bedrock.json") {selectedGame4 = JSON.stringify(game); localStorage.setItem("bedrockgame", selectedGame4)};
            if (path === "./assets/json/clients.json") {selectedGame5 = JSON.stringify(game); localStorage.setItem("clientsgame", selectedGame5)};
            dropdowntoggle();
        });
        
        const gameoptioninner = document.createElement("div");
        gameoptioninner.className = "dropdownOption";
        const gameoptionicon = document.createElement("img");
        gameoptionicon.src = game.icon;
        
        const gameoptiontext = document.createElement("div");
        gameoptiontext.className = "dropdownOptionText";
        const gameoptiontitle = document.createElement("p");
        gameoptiontitle.className = "bolded";
        gameoptiontitle.innerHTML = game.title;
        if (game.custom) {gameoptiontitle.innerHTML = game.title.slice(4)};
        const gameoptionversion = document.createElement("p");
        gameoptionversion.innerHTML = game.version;
        
        gameoptiontext.appendChild(gameoptiontitle);
        gameoptiontext.appendChild(gameoptionversion);
        gameoptioninner.appendChild(gameoptionicon);
        gameoptioninner.appendChild(gameoptiontext);
        gameoption.appendChild(gameoptioninner);

        const favbutton = document.createElement("span");
        favbutton.className = "dropdownFav bolded";
        favbutton.innerHTML = "★";
        favbutton.title = "Favourite this build";
        if (getFavorites().includes(game.title)) {favbutton.classList.add("active")};
        favbutton.addEventListener("click", (event) => {
            event.stopPropagation();
            toggleFavorite(game.title);
            favbutton.classList.toggle("active");
            applyDropdownFilter();
        });
        gameoption.appendChild(favbutton);

        dropdown.appendChild(gameoption);
};

// ---------------------------------------------------------------
// ReClover additions: search, favourites and random picker
// ---------------------------------------------------------------
let dropdownSearch = "";
let dropdownFavOnly = false;

function getFavorites() {
    try { return JSON.parse(localStorage.getItem("reclover.favorites") || "[]"); } catch (e) { return []; }
}

function toggleFavorite(title) {
    const favs = getFavorites();
    const index = favs.indexOf(title);
    if (index >= 0) { favs.splice(index, 1); } else { favs.push(title); }
    localStorage.setItem("reclover.favorites", JSON.stringify(favs));
}

function buildDropdownTools() {
    const row = document.createElement("div");
    row.className = "dropdownTools";
    const input = document.createElement("input");
    input.id = "dropdownSearchInput";
    input.type = "text";
    input.autocomplete = "off";
    input.placeholder = "Search versions...";
    input.value = dropdownSearch;
    input.addEventListener("input", () => { dropdownSearch = input.value; applyDropdownFilter(); });
    input.addEventListener("keydown", (event) => {
        event.stopPropagation();
        if (event.key === "Enter") {
            const first = Array.from(document.querySelectorAll("#dropdn .dropdownOptions")).find((o) => o.style.display !== "none");
            if (first) first.click();
        }
    });
    const favFilter = document.createElement("span");
    favFilter.id = "dropdownFavFilter";
    favFilter.className = "dropdownToolButton bolded" + (dropdownFavOnly ? " active" : "");
    favFilter.innerHTML = "★";
    favFilter.title = "Show favourites only";
    favFilter.addEventListener("click", () => {
        dropdownFavOnly = !dropdownFavOnly;
        favFilter.classList.toggle("active", dropdownFavOnly);
        applyDropdownFilter();
    });
    const randomButton = document.createElement("span");
    randomButton.className = "dropdownToolButton bolded";
    randomButton.innerHTML = "⚄";
    randomButton.title = "Pick a random build";
    randomButton.addEventListener("click", randommc);
    row.appendChild(input);
    row.appendChild(favFilter);
    row.appendChild(randomButton);
    // The dropdown list is column-reverse, so the first child renders at the
    // bottom - right above the Play button, where the search stays visible.
    dropdown.prepend(row);
}

function applyDropdownFilter() {
    const favs = getFavorites();
    const query = dropdownSearch.trim().toLowerCase();
    document.querySelectorAll("#dropdn .dropdownOptions").forEach((option) => {
        const title = option.dataset.title || option.textContent;
        const matchesSearch = !query || title.toLowerCase().includes(query);
        const matchesFav = !dropdownFavOnly || favs.includes(title);
        option.style.display = matchesSearch && matchesFav ? "" : "none";
    });
}

function randommc() {
    const options = Array.from(document.querySelectorAll("#dropdn .dropdownOptions")).filter((o) => o.style.display !== "none");
    if (!options.length) return;
    options[Math.floor(Math.random() * options.length)].click();
}

// Ctrl/Cmd+K or "/" jumps into the version search.
document.addEventListener("keydown", (event) => {
    const typing = /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName);
    const shortcut = ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") || (event.key === "/" && !typing);
    if (!shortcut) return;
    event.preventDefault();
    if (dropdown.style.visibility !== "visible") dropdowntoggle();
    const input = document.getElementById("dropdownSearchInput");
    if (input) input.focus();
});

const mods = document.getElementById("modsbox");
function generaterinth() {
	document.getElementById("rinthtext").style.display = "block"
	document.getElementById("modsimg").textContent = "Eaglerinth"
	document.getElementById("modstxt").innerHTML = "Eaglerinth mods for 26.2/26.3 Installation."
	mods.replaceChildren()
    fetch("https://gdsexxjdgbkskwxvzcda.supabase.co/rest/v1/mods?select=id%2Cslug%2Ctitle%2Cdescription%2Ccategory%2Cicon%2Cinstalls%2Ccreated_at%2Cupdated_at%2Cpublished_at%2Cauthor_id%2Cauthor%3Aprofiles%21mods_author_id_fkey%28username%2Cavatar_icon%2Cbio%29&status=eq.published&order=published_at.desc&limit=100&apikey=sb_publishable_cIDup8-hLt-7bSfhcttq3g_dHI_tdJQ").then((response) => response.json()).then((data) => {
        data.forEach((mod) => {
            const modoption = document.createElement("div");
            modoption.className = "modoption";
            modoption.addEventListener("click", () => {
				if (localStorage.getItem("modmode") === "download") {
					dontForgetThePizza("Downloading mod code...")
					fetch(`https://gdsexxjdgbkskwxvzcda.supabase.co/rest/v1/mods?select=import_code&id=eq.${mod.id}&status=eq.published&apikey=sb_publishable_cIDup8-hLt-7bSfhcttq3g_dHI_tdJQ`).then((response) => response.json()).then((data) => {
						downloadLua(data[0].import_code, mod.title)
						dontForgetThePizza("Download started!")
					})
				} else {
					dontForgetThePizza("Copying mod code...")
					fetch(`https://gdsexxjdgbkskwxvzcda.supabase.co/rest/v1/mods?select=import_code&id=eq.${mod.id}&status=eq.published&apikey=sb_publishable_cIDup8-hLt-7bSfhcttq3g_dHI_tdJQ`).then((response) => response.json()).then((data) => {
						navigator.clipboard.writeText(data[0].import_code)
						dontForgetThePizza("Mod code copied!")
					})
				}
            });
            if (localStorage.getItem(mod.title) === 'true') {
                modoption.classList.add("selected");
            }
            const modoptionimg = document.createElement("img");
            modoptionimg.src = "./assets/images/mod-icons/" + mod.icon;

            const moddetails = document.createElement("div");
            moddetails.className = "moddetails";
            const moddetailtitle = document.createElement("p");
            moddetailtitle.className = "bolded modtitle";
            moddetailtitle.innerHTML = mod.title;
            const moddetailauthor = document.createElement("p");
            moddetailauthor.className = "modauthor";
            moddetailauthor.innerHTML = mod.author.username;
            const moddetaildesc = document.createElement("p");
            moddetaildesc.innerHTML = mod.description;

            moddetails.appendChild(moddetailtitle);
            moddetails.appendChild(moddetailauthor);
            moddetails.appendChild(moddetaildesc);
            modoption.appendChild(modoptionimg);
            modoption.appendChild(moddetails);
            mods.appendChild(modoption);
        }
        )
    })
};

function generatemods() {
	document.getElementById("rinthtext").style.display = "none"
	document.getElementById("modsimg").textContent = "Modketplace"
	document.getElementById("modstxt").innerHTML = "Community mods for the EaglerForge Installation."
	mods.replaceChildren()
    getJSON("./assets/json/mods.json").then((data) => {
        data.forEach((mod) => {
            const modoption = document.createElement("div");
            modoption.className = "modoption";
            modoption.addEventListener("click", () => {
                if (localStorage.getItem(mod.title) === 'true') {
                    mod.active = false; 
                    localStorage.setItem(mod.title, mod.active); 
                    modoption.classList.remove("selected"); 
                    modslauncher = modslauncher.filter(obj => obj !== mod.link); 
                    localStorage.setItem("modslauncher", JSON.stringify(modslauncher.filter(obj => obj !== mod.link))); 
                }
                else {
                    mod.active = true; 
                    localStorage.setItem(mod.title, mod.active); 
                    modoption.classList.add("selected"); 
                    modslauncher.push(mod.link); 
                    localStorage.setItem("modslauncher", JSON.stringify(modslauncher)); 
				} 
            });
            if (localStorage.getItem(mod.title) === 'true') {
                modoption.classList.add("selected");
            }
            const modoptionimg = document.createElement("img");
            modoptionimg.src = mod.icon;

            const moddetails = document.createElement("div");
            moddetails.className = "moddetails";
            const moddetailtitle = document.createElement("p");
            moddetailtitle.className = "bolded modtitle";
            moddetailtitle.innerHTML = mod.title;
            const moddetailauthor = document.createElement("p");
            moddetailauthor.className = "modauthor";
            moddetailauthor.innerHTML = mod.author;
            const moddetaildesc = document.createElement("p");
            moddetaildesc.innerHTML = mod.description;

            moddetails.appendChild(moddetailtitle);
            moddetails.appendChild(moddetailauthor);
            moddetails.appendChild(moddetaildesc);
            modoption.appendChild(modoptionimg);
            modoption.appendChild(moddetails);
            mods.appendChild(modoption);
        }
        )
    })
};


function newinstallation(data) {
    const installationscreenheader = document.createElement("div");
    installationscreenheader.className = "bolded notescreenheader";
    installationscreenheader.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" onclick="closenotescreen()"><path stroke="none" d="M0 0h24v24H0z" fill="none" /><path d="M18 6l-12 12" /><path d="M6 6l12 12" /></svg>`
    const installationscreenheadertitle = document.createElement("p");
    installationscreenheadertitle.innerHTML = "Create New Installation";
    const installationscreenhr = document.createElement("hr");
    const installationscreendetails = document.createElement("div");
    installationscreendetails.className = "newinstallationdetails";
    const installationscreenicons = document.createElement("div");
    installationscreenicons.className = "newinstallationicons";
    getJSON("./assets/json/icons.json").then((newicons) => {
        newicons.forEach((newicon) => {
            const newiconimg = document.createElement("img");
            newiconimg.src = newicon;
            newiconimg.className = "icon";
            newiconimg.addEventListener("click", () => {
                if (document.querySelector(".icon.selected")) {document.querySelector(".icon.selected").classList.remove("selected")};
                installationscreenicons.setAttribute("data-icon", newicon);
                newiconimg.classList.add("selected");
            });
            installationscreenicons.appendChild(newiconimg);
        });
        installationscreenicons.setAttribute("data-icon", newicons[0]);
        installationscreenicons.firstChild.classList.add("selected");
    });

    const installationscreennametitle = document.createElement("p");
    installationscreennametitle.className = "bolded newinstallationheader";
    installationscreennametitle.innerHTML = "NAME";
    const installationscreenname = document.createElement("input");
    installationscreenname.autocomplete = "off";
    installationscreenname.type = "text";
    installationscreenname.placeholder = "New Installation";
    installationscreenname.id = "installationscreenname";

    const installationscreenversion = document.createElement("p");
    installationscreenversion.className = "bolded newinstallationheader";
    installationscreenversion.innerHTML = "VERSION";
    const installationscreendropdown = document.createElement("select");
    installationscreendropdown.id = "installationscreendropdown";
    getJSON(data).then((installs) => {
        installs.forEach((install) => {
            const installname = document.createElement("option");
            installname.innerHTML = install.title + "-" +install.version;
            installname.value = install.link;

            installationscreendropdown.appendChild(installname);
        });
    });

    const installationscreenfooter = document.createElement("div");
    installationscreenfooter.className = "newinstallationfooter";
    const installationscreenfooterhr = document.createElement("hr");
    const installationscreenfooterbuttons = document.createElement("div");
    installationscreenfooterbuttons.className = "newinstallationfooterbuttons";
    installationscreenfooterbuttons.innerHTML = `<div id="newinstallationcancel" class="classicbutton" onclick="closenotescreen();"><p class="bolded">Cancel</p></div><div id="newinstallationsave" class="greenbutton classicbutton" onclick="newinstallationsave();"><p class="bolded">Save</p></div>`;

    installationscreenheader.prepend(installationscreenheadertitle);
    installationscreenfooter.appendChild(installationscreenfooterhr);
    installationscreenfooter.appendChild(installationscreenfooterbuttons);
    installationscreendetails.appendChild(installationscreenicons);
    installationscreendetails.appendChild(installationscreennametitle);
    installationscreendetails.appendChild(installationscreenname);
    installationscreendetails.appendChild(installationscreenversion);
    installationscreendetails.appendChild(installationscreendropdown);
    externalmenu.appendChild(installationscreenheader);
    externalmenu.appendChild(installationscreenhr);
    externalmenu.appendChild(installationscreendetails);
    externalmenu.appendChild(installationscreenfooter);
    externalmenu.style.display = "flex";
};

function newpack(data) {
    const installationscreenheader = document.createElement("div");
    installationscreenheader.className = "bolded notescreenheader";
    installationscreenheader.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" onclick="closenotescreen()"><path stroke="none" d="M0 0h24v24H0z" fill="none" /><path d="M18 6l-12 12" /><path d="M6 6l12 12" /></svg>`
    const installationscreenheadertitle = document.createElement("p");
    installationscreenheadertitle.innerHTML = "Add your resource pack";
    const installationscreenhr = document.createElement("hr");
    const installationscreendetails = document.createElement("div");
    installationscreendetails.className = "newinstallationdetails";

    const installationscreennametitle = document.createElement("p");
    installationscreennametitle.className = "bolded newinstallationheader";
    installationscreennametitle.innerHTML = "NAME";
    const installationscreenname = document.createElement("input");
    installationscreenname.autocomplete = "off";
    installationscreenname.type = "text";
    installationscreenname.placeholder = "New Pack";
    installationscreenname.id = "installationscreenname";
    const installationscreenversion = document.createElement("p");
    installationscreenversion.className = "bolded newinstallationheader";
    installationscreenversion.innerHTML = "DESCRIPTION";
	const installationscreendesc = document.createElement("input");
    installationscreendesc.autocomplete = "off";
    installationscreendesc.type = "text";
    installationscreendesc.placeholder = "Pack Description";
    const installationscreenlink = document.createElement("p");
    installationscreenlink.className = "bolded newinstallationheader";
    installationscreenlink.innerHTML = "LINK";
	const installationscreenlinkinput = document.createElement("input");
    installationscreenlinkinput.autocomplete = "off";
    installationscreenlinkinput.type = "text";
    installationscreenlinkinput.placeholder = "Pack Link";
    const installationscreenfooter = document.createElement("div");
    const notetext = document.createElement("p");
    notetext.classList.add("settingsdesc")
    notetext.innerHTML = "Please disclose the version and theme of your texture pack"
    installationscreenfooter.className = "newinstallationfooter";
    const installationscreenfooterhr = document.createElement("hr");
    const installationscreenfooterbuttons = document.createElement("div");
    installationscreenfooterbuttons.className = "newinstallationfooterbuttons";
    installationscreenfooterbuttons.innerHTML = `<div id="newinstallationcancel" class="classicbutton" onclick="closenotescreen();"><p class="bolded">Cancel</p></div><div id="newinstallationsave" class="greenbutton classicbutton"><p class="bolded">Save</p></div>`;
    installationscreenheader.prepend(installationscreenheadertitle);
    installationscreenfooter.appendChild(installationscreenfooterhr);
    installationscreenfooter.appendChild(installationscreenfooterbuttons);
    installationscreendetails.appendChild(installationscreennametitle);
    installationscreendetails.appendChild(installationscreenname);
    installationscreendetails.appendChild(installationscreenversion);
    installationscreendetails.appendChild(installationscreendesc);
    installationscreendetails.appendChild(installationscreenlink);
    installationscreendetails.appendChild(installationscreenlinkinput);
    installationscreendetails.appendChild(notetext);
    externalmenu.appendChild(installationscreenheader);
    externalmenu.appendChild(installationscreenhr);
    externalmenu.appendChild(installationscreendetails);
    externalmenu.appendChild(installationscreenfooter);
    externalmenu.style.display = "flex";
	document.querySelector("#newinstallationsave").addEventListener("click", () => {
		fetchaddpack(installationscreenname.value, installationscreendesc.value, installationscreenlinkinput.value)
	});
};

async function fetchaddpack(pack, desc, links) {
  let link
  if (/^https?:\/\//i.test(links.trim())) {
	link = links.trim()
  } else {
	link = "https://" + links.trim()
  }

  const custom = JSON.parse(localStorage.getItem("custompacks") || "[]");
  custom.push({ resource_pack: pack || "Custom Pack", description: desc || "", links: link });
  localStorage.setItem("custompacks", JSON.stringify(custom));
  closenotescreen();
  generatepacks();
  return { ok: true };
}

function newinstallationsave(notsaving) {
    let customlaunchname = document.getElementById("installationscreenname").value;
    if (!customlaunchname) {customlaunchname = "New Installation";};
    let gamepath;
    if (localStorage.getItem("startupprofile") == 1) {gamepath = "basegame"};
    if (localStorage.getItem("startupprofile") == 2) {gamepath = "moddedgame"};
    if (localStorage.getItem("startupprofile") == 3) {gamepath = "assisted"};
    if (localStorage.getItem("startupprofile") == 8) {gamepath = "bedrockgame"};
    if (localStorage.getItem("startupprofile") == 9) {gamepath = "clientsgame"};
    let customlaunch = {
        "title": customlaunchersnumber + "cl" + customlaunchname,
        "version": document.getElementById("installationscreendropdown").selectedOptions[0].innerText,
        "icon": document.querySelector(".newinstallationicons").getAttribute("data-icon"),
        "link": document.getElementById("installationscreendropdown").value,
        "active": true,
        "custom": gamepath
    };
    let customlaunchers = JSON.parse(localStorage.getItem("customlaunchers"));
    customlaunchers.push(customlaunch.title);
    customlaunchersnumber++
    localStorage.setItem("customlaunchers", JSON.stringify(customlaunchers));
    localStorage.setItem("customlaunchersnumber", customlaunchersnumber);
    localStorage.setItem("c" + customlaunch.title, JSON.stringify(customlaunch));
    generatelauncher(customlaunch, launcher);
    if (!notsaving) {
        while (installations.firstChild) {installations.removeChild(installations.firstChild)};
        generatelaunchers(launcher);
    };
    closenotescreen();
};

function installationedit(data, title) {
    const installationscreenheader = document.createElement("div");
    installationscreenheader.className = "bolded notescreenheader";
    installationscreenheader.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" onclick="closenotescreen()"><path stroke="none" d="M0 0h24v24H0z" fill="none" /><path d="M18 6l-12 12" /><path d="M6 6l12 12" /></svg>`
    const installationscreenheadertitle = document.createElement("p");
    installationscreenheadertitle.innerHTML = "Edit Installation";
    const installationscreenhr = document.createElement("hr");
    const installationscreendetails = document.createElement("div");
    installationscreendetails.className = "newinstallationdetails";
    const installationscreenicons = document.createElement("div");
    installationscreenicons.className = "newinstallationicons";
    getJSON("./assets/json/icons.json").then((newicons) => {
        newicons.forEach((newicon) => {
            const newiconimg = document.createElement("img");
            newiconimg.src = newicon;
            newiconimg.className = "icon";
            newiconimg.addEventListener("click", () => {
                if (document.querySelector(".icon.selected")) {document.querySelector(".icon.selected").classList.remove("selected")};
                installationscreenicons.setAttribute("data-icon", newicon);
                newiconimg.classList.add("selected");
            });
            installationscreenicons.appendChild(newiconimg);
        });
        installationscreenicons.setAttribute("data-icon", JSON.parse(localStorage.getItem("c" + title)).icon);
        installationscreenicons.querySelector("[src='"+ JSON.parse(localStorage.getItem("c" + title)).icon +"']").classList.add("selected");
    });

    const installationscreennametitle = document.createElement("p");
    installationscreennametitle.className = "bolded newinstallationheader";
    installationscreennametitle.innerHTML = "NAME";
    const installationscreenname = document.createElement("input");
    installationscreenname.value = title.slice(4);
    installationscreenname.autocomplete = "off";
    installationscreenname.type = "text";
    installationscreenname.placeholder = "New Installation";
    installationscreenname.id = "installationscreenname";

    const installationscreenversion = document.createElement("p");
    installationscreenversion.className = "bolded newinstallationheader";
    installationscreenversion.innerHTML = "VERSION";
    const installationscreendropdown = document.createElement("select");
    installationscreendropdown.id = "installationscreendropdown";
    getJSON(data).then((installs) => {
        installs.forEach((install) => {
            const installname = document.createElement("option");
            installname.innerHTML = install.title + "-" +install.version;
            installname.value = install.link;

            installationscreendropdown.appendChild(installname);
        });
    }).then(() => {
        installationscreendropdown.value = JSON.parse(localStorage.getItem("c" + title)).link;
    });

    const installationscreenfooter = document.createElement("div");
    installationscreenfooter.className = "newinstallationfooter";
    const installationscreenfooterhr = document.createElement("hr");
    const installationscreenfooterbuttons = document.createElement("div");
    installationscreenfooterbuttons.className = "newinstallationfooterbuttons";
    installationscreenfooterbuttons.innerHTML = `<div id="newinstallationcancel" class="classicbutton" onclick="closenotescreen();"><p class="bolded">Cancel</p></div><div id="newinstallationsave" class="greenbutton classicbutton" onclick="localStorage.removeItem('c` + title + `'); localStorage.removeItem('` + title + `'); localStorage.setItem('customlaunchers', JSON.stringify(JSON.parse(localStorage.getItem('customlaunchers')).filter(item => item !== '` + title + `'))); newinstallationsave(false);"><p class="bolded">Save</p></div>`;

    installationscreenheader.prepend(installationscreenheadertitle);
    installationscreenfooter.appendChild(installationscreenfooterhr);
    installationscreenfooter.appendChild(installationscreenfooterbuttons);
    installationscreendetails.appendChild(installationscreenicons);
    installationscreendetails.appendChild(installationscreennametitle);
    installationscreendetails.appendChild(installationscreenname);
    installationscreendetails.appendChild(installationscreenversion);
    installationscreendetails.appendChild(installationscreendropdown);
    externalmenu.appendChild(installationscreenheader);
    externalmenu.appendChild(installationscreenhr);
    externalmenu.appendChild(installationscreendetails);
    externalmenu.appendChild(installationscreenfooter);
    externalmenu.style.display = "flex";
};

function installationdelete(title) {
    document.querySelector('.confrimationmenuscreen').classList.add("deleteinstallation");
    document.getElementById('confirmationmenu').style.display = 'flex';
    document.querySelector(".warningtitle").innerHTML = "Are you sure you want to delete?";
    document.querySelector(".warningdesc").innerHTML = title.slice(4);
    document.querySelector(".warningbutton").setAttribute("onclick", "installationdeleteconfirm('" + title + "')");
};

function installationdeleteconfirm(title) {
    localStorage.removeItem("c" + title);
    localStorage.removeItem(title);
    localStorage.setItem("customlaunchers", JSON.stringify(JSON.parse(localStorage.getItem("customlaunchers")).filter(item => item !== title)));
    while (installations.firstChild) {installations.removeChild(installations.firstChild)};
    generatelaunchers(launcher);
    document.getElementById('confirmationmenu').style.display = "none";
};

const installations = document.getElementById("installationsbox");
function generatelaunchers(path) {
    document.getElementById("newinstallationbutton").setAttribute("onclick", "newinstallation('" + path + "')");
    const gamedividertop = document.createElement("hr");
    installations.appendChild(gamedividertop);
    if (localStorage.getItem("launcherpresets") == "true") {
        getJSON(path).then((data) => {data.forEach((game) => {
            if (mctheme === "true") {
				game.title = game.title.replace("Eaglercraft", "Minecraft");
			}
            generatelauncher(game, path);
        })}).then(() => {generatecustomlaunchers(path)});
    };
    if (localStorage.getItem("launcherpresets") == "false") {
        let gamepath;
        if (path === "./assets/json/base.json") {gamepath = JSON.parse(localStorage.getItem("basegame"))};
        if (path === "./assets/json/modded.json") {gamepath = JSON.parse(localStorage.getItem("moddedgame"))};
        if (path === "./assets/json/assisted.json") {gamepath = JSON.parse(localStorage.getItem("assisted"))};
        if (path === "./assets/json/bedrock.json") {gamepath = JSON.parse(localStorage.getItem("bedrockgame"))};
        if (path === "./assets/json/clients.json") {gamepath = JSON.parse(localStorage.getItem("clientsgame"))};
        generatelauncher(gamepath, path);
        generatecustomlaunchers(path);
    };
};

function generatecustomlaunchers(path) {
    if (localStorage.getItem("customlaunchers")) {
        let gamepath;
        if (path === "./assets/json/base.json") {gamepath = "basegame"};
        if (path === "./assets/json/modded.json") {gamepath = "moddedgame"};
        if (path === "./assets/json/assisted.json") {gamepath = "assisted"};
        if (path === "./assets/json/bedrock.json") {gamepath = "bedrockgame"};
        if (path === "./assets/json/clients.json") {gamepath = "clientsgame"};

        JSON.parse(localStorage.getItem("customlaunchers")).forEach((launcher) => {
            let game = JSON.parse(localStorage.getItem("c" + launcher));
            if (game.custom != gamepath) {return};
            generatelauncher(game, path);
        });
    };
};

function generatelauncher(game, path) {
    let gamepath;
    if (path === "./assets/json/base.json") {gamepath = JSON.parse(localStorage.getItem("basegame"))};
    if (path === "./assets/json/modded.json") {gamepath = JSON.parse(localStorage.getItem("moddedgame"))};
    if (path === "./assets/json/assisted.json") {gamepath = JSON.parse(localStorage.getItem("assisted"))};
    if (path === "./assets/json/bedrock.json") {gamepath = JSON.parse(localStorage.getItem("bedrockgame"))};
    if (path === "./assets/json/clients.json") {gamepath = JSON.parse(localStorage.getItem("clientsgame"))};

    const gameoption = document.createElement("div");
    gameoption.className = "installationOptions";
    const gameoptioninner = document.createElement("div");
    gameoptioninner.className = "installationOption";

    const gameinput = document.createElement("input");
    gameinput.className = "installationBox";
    gameinput.type = "checkbox";
    gameinput.addEventListener("change", () => {
        if (game.title === gamepath.title) {return};
        if (gameinput.checked) {game.active = true; localStorage.setItem(game.title, game.active);} 
        else {game.active = false; localStorage.setItem(game.title, game.active);} 
    });
    if (!localStorage.getItem(game.title)) {localStorage.setItem(game.title, game.active)};
    if (localStorage.getItem(game.title) === 'true') {gameinput.checked = "checked"};

    const gameoptionicon = document.createElement("img");
    gameoptionicon.src = game.icon;
            
    const gameoptiontext = document.createElement("div");
    gameoptiontext.className = "installationOptionText";
    const gameoptiontitle = document.createElement("p");
    gameoptiontitle.className = "bolded";
    gameoptiontitle.innerHTML = game.title;
    if (game.custom) {
        gameoptiontitle.innerHTML = game.title.slice(4);
        const custombuttons = document.createElement("div");
        custombuttons.className = "editbuttons";
        const editbutton = document.createElement("div");
        editbutton.className = "classicbutton";
        editbutton.onclick = function(){installationedit(path, game.title)};
        const editbuttontext = document.createElement("p");
        editbuttontext.className = "bolded";
        editbuttontext.innerHTML = "Edit";
        const deletebutton = document.createElement("div");
        deletebutton.className = "redbutton classicbutton";
        deletebutton.onclick = function(){installationdelete(game.title)};
        const deletebuttontext = document.createElement("p");
        deletebuttontext.className = "bolded";
        deletebuttontext.innerHTML = "Delete";
        
        editbutton.appendChild(editbuttontext);
        deletebutton.appendChild(deletebuttontext);
        custombuttons.appendChild(editbutton);
        custombuttons.appendChild(deletebutton);
        gameoption.appendChild(custombuttons);
    };
    const gameoptionversion = document.createElement("p");
    gameoptionversion.innerHTML = game.version;
    const gamedivider = document.createElement("hr");

    gameoptiontext.appendChild(gameoptiontitle);
    gameoptiontext.appendChild(gameoptionversion);
    gameoptioninner.appendChild(gameinput);
    gameoptioninner.appendChild(gameoptionicon);
    gameoptioninner.appendChild(gameoptiontext);
    gameoption.prepend(gameoptioninner);
    installations.appendChild(gameoption);
    installations.appendChild(gamedivider);
}

const faqs = document.getElementById("faqbox");
function generatefaqs() {
    getJSON("./assets/json/faqs.json").then((data) => {
        data.forEach((game) => {
            const faqoption = document.createElement("div");
            faqoption.className = "faqoption";

            const faqquestion = document.createElement("div");
            faqquestion.className = "bolded faqtext";
            const faqquestionsymbol = document.createElement("p");
            faqquestionsymbol.className = "faqsymbol";
            faqquestionsymbol.innerHTML = "Q";
            const faqquestiontext = document.createElement("p");
            faqquestiontext.innerHTML = game.question;

            const faqanswer = document.createElement("div");
            faqanswer.className = "faqtext";
            const faqanswersymbol = document.createElement("p");
            faqanswersymbol.className = "bolded faqsymbol";
            faqanswersymbol.innerHTML = "A";
            const faqanswertext = document.createElement("p");
            faqanswertext.innerHTML = game.answer;

            faqquestion.appendChild(faqquestionsymbol);
            faqquestion.appendChild(faqquestiontext);
            faqanswer.appendChild(faqanswersymbol);
            faqanswer.appendChild(faqanswertext);
            faqoption.appendChild(faqquestion);
            faqoption.appendChild(faqanswer);
            faqs.appendChild(faqoption);
        }
        )
    })
};

async function getstats() {
	// Local, on-device stats only - this fork sends nothing anywhere.
	const launches = Number(localStorage.getItem("reclover.launches") || 0);
	const byBuild = JSON.parse(localStorage.getItem("reclover.builds") || "{}");
	const custom = JSON.parse(localStorage.getItem("customlaunchers") || "[]");
	const top = Object.entries(byBuild).sort((a, b) => b[1] - a[1])[0];
	document.getElementById("usersnumber").innerHTML = String(launches);
	document.getElementById("lossnumber").innerHTML = String(custom.length);
	document.getElementById("stars").innerHTML = top ? top[0] : "None yet";
	const topList = document.getElementById("topbuildslist");
	if (topList) {
		const entries = Object.entries(byBuild).sort((a, b) => b[1] - a[1]).slice(0, 5);
		topList.innerHTML = entries.length
			? entries.map(([name, count]) => `<p>${name} - ${count} launch${count === 1 ? "" : "es"}</p>`).join("")
			: "<p>No launches yet.</p>";
	}
};

function resetstats() {
	if (!confirm("Reset your local launch stats?")) return;
	localStorage.removeItem("reclover.launches");
	localStorage.removeItem("reclover.builds");
	getstats();
};

// Export / import every launcher setting as a JSON backup.
function exportdata() {
	const storage = {};
	for (let i = 0; i < localStorage.length; i++) {
		const key = localStorage.key(i);
		storage[key] = localStorage.getItem(key);
	}
	const backup = { app: "ReClover Launcher", version: "1.0.0", exported: new Date().toISOString(), storage };
	const blob = new Blob([JSON.stringify(backup, null, 2)], { type: "application/json" });
	const link = document.createElement("a");
	link.href = URL.createObjectURL(blob);
	link.download = "reclover-backup-" + new Date().toISOString().slice(0, 10) + ".json";
	document.body.appendChild(link);
	link.click();
	link.remove();
	setTimeout(() => URL.revokeObjectURL(link.href), 2000);
};

function importdata() {
	document.getElementById("importfile").click();
};

function importdatafile(input) {
	const file = input.files && input.files[0];
	if (!file) return;
	const reader = new FileReader();
	reader.onload = () => {
		try {
			const parsed = JSON.parse(String(reader.result));
			const storage = parsed.storage || parsed;
			if (!storage || typeof storage !== "object" || Array.isArray(storage)) throw new Error("bad backup");
			if (!confirm("Importing a backup overwrites your saved launcher settings. Continue?")) return;
			Object.entries(storage).forEach(([key, value]) => localStorage.setItem(key, value));
			location.reload();
		} catch (e) {
			alert("That file is not a ReClover backup.");
		}
	};
	reader.readAsText(file);
	input.value = "";
};

const notes = document.getElementById("patchnotesbox");
const externalmenu = document.getElementById("externalmenu");
function generatenotes() {
	document.getElementById("p").parentElement.innerHTML = "<input class=\"versionBox\" type=\"checkbox\" onchange=\"sortnote('game')\" checked><p id=\"gameselect\">Game Releases</p><input class=\"versionBox\" type=\"checkbox\" onchange=\"sortnote('site')\" checked><p id=\"siteselect\" >Site Releases</p><input id=\"hotfixselect\" class=\"versionBox\" type=\"checkbox\" onchange=\"sortnote('hotfix')\" checked><p id=\"p\">Hotfixes</p>";
    getJSON("./assets/json/patchnotes.json").then((data) => {
        while (notes.firstChild) {notes.removeChild(notes.firstChild)};
        data.forEach((note) => {
            const patchnote = document.createElement("div");
            patchnote.className = "patchnote";
            patchnote.setAttribute('data-note-type', note.type);
            patchnote.addEventListener("click", () => {
                const notescreenheader = document.createElement("div");
                notescreenheader.className = "bolded notescreenheader";
                notescreenheader.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" onclick="closenotescreen()"><path stroke="none" d="M0 0h24v24H0z" fill="none" /><path d="M18 6l-12 12" /><path d="M6 6l12 12" /></svg>`
                const notescreenheadertitle = document.createElement("p");
                notescreenheadertitle.innerHTML = "Patch Notes " + note.title + " " + note.version;
                const notescreenhr = document.createElement("hr");

                const notescreendetails = document.createElement("div");
                notescreendetails.className = "notescreendetails";
                const notescreendate = document.createElement("p");
                notescreendate.className = "date";
                notescreendate.innerHTML = note.date;
                const notescreendescription = document.createElement("p");
                notescreendescription.className = "bolded notescreenheader";
                notescreendescription.innerHTML = note.description;

                const notescreenlist = document.createElement("ul");
                note.notes.forEach((item) => {
                    const noteitem = document.createElement("li");
                    noteitem.innerHTML = item;
                    notescreenlist.appendChild(noteitem);
                });

                notescreenheader.prepend(notescreenheadertitle);
                notescreendetails.appendChild(notescreendate);
                notescreendetails.appendChild(notescreendescription);
                notescreendetails.appendChild(notescreenlist);
                externalmenu.appendChild(notescreenheader);
                externalmenu.appendChild(notescreenhr);
                externalmenu.appendChild(notescreendetails);
                externalmenu.style.display = "flex";
            });

            const patchnoteimg = document.createElement("img");
            patchnoteimg.src = "./assets/images/" + note.icon;

            const patchnotedetails = document.createElement("div");
            patchnotedetails.className = "bolded patchnotedetails";
            const notedetailtitle = document.createElement("p");
            notedetailtitle.innerHTML = note.title;
            const notedetailversion = document.createElement("p");
            notedetailversion.innerHTML = note.version;

            patchnotedetails.appendChild(notedetailtitle);
            patchnotedetails.appendChild(notedetailversion);
            patchnote.appendChild(patchnoteimg);
            patchnote.appendChild(patchnotedetails);
            notes.appendChild(patchnote);
        });
        if (gamenote == false) { document.querySelectorAll('[data-note-type="game"]').forEach(element => {element.style.display = 'none'})};
        if (sitenote == false) { document.querySelectorAll('[data-note-type="site"]').forEach(element => {element.style.display = 'none'})};
        if (hotfixnote == false) { document.querySelectorAll('[data-note-type="hotfix"]').forEach(element => {element.style.display = 'none'})};
    });
};

function generatedownloads() {
	let jsonedition = "";
    if (launcher === "./assets/json/base.json") {
        jsonedition = "./assets/json/base-downloads.json";
    } else {
        jsonedition = "./assets/json/modded-downloads.json";
    }
    const jssort = document.getElementById("gameselect");
    const wasmsort = document.getElementById("siteselect");
    const removesort = document.getElementById("hotfixselect");
    const jsparent = jssort.parentElement;
    jsparent.innerHTML =  "<input class=\"versionBox\" type=\"checkbox\" onchange=\"sortdownload('js')\" checked><p id=\"gameselect\">Javascript</p><input class=\"versionBox\" type=\"checkbox\" onchange=\"sortdownload('wasm')\" checked><p id=\"siteselect\" >WASM-GC</p><input id=\"hotfixselect\" style=\"display: none\" class=\"versionBox\" type=\"checkbox\" onchange=\"sortnote('hotfix')\" checked><p id=\"p\" style=\"display: none;\">Hotfixes</p>";
    document.getElementById("p").style.display = "none";
    removesort.style.display = "none";
    getJSON(jsonedition).then((data) => {
        while (notes.firstChild) {notes.removeChild(notes.firstChild)};
        data.forEach((note) => {
            const patchnote = document.createElement("div");
            patchnote.className = "patchnote";
            patchnote.setAttribute('data-download-type', note.type);
            patchnote.addEventListener("click", () => {
				const link = document.createElement('a'); 
				link.href = /\.html?$/i.test(note.link) ? note.link : note.link + "index.html";
				if (note.link.startsWith("https://")) {
					window.open(note.link, "_blank")
					return
				}
				link.download = note.title + " " + note.version + '.html'; // Forces download
				document.body.appendChild(link);
				link.click();
				document.body.removeChild(link);
            });

            const patchnoteimg = document.createElement("img");
            patchnoteimg.src = note.icon;

            const patchnotedetails = document.createElement("div");
            patchnotedetails.className = "bolded patchnotedetails";
            const notedetailtitle = document.createElement("p");
            notedetailtitle.innerHTML = note.title;
            const notedetailversion = document.createElement("p");
            notedetailversion.innerHTML = note.version;
            const downloadlink = document.createElement("a")
            downloadlink.href = note.link
            downloadlink.download = note.title + " " + note.version

            patchnotedetails.appendChild(notedetailtitle);
            patchnotedetails.appendChild(notedetailversion);
            patchnote.appendChild(patchnoteimg);
            patchnote.appendChild(patchnotedetails);
            notes.appendChild(patchnote);
            patchnoteimg.appendChild(downloadlink);
        });
        if (wasmdownload == false) { document.querySelectorAll('[data-download-type="wasm"]').forEach(element => {element.style.display = 'none'})};
        if (jsdownload == false) { document.querySelectorAll('[data-download-type="js"]').forEach(element => {element.style.display = 'none'})};
    });
};


const servers = document.getElementById("serversbox");
let serversRenderToken = 0;
function generateservers() {
	const token = ++serversRenderToken;
	document.getElementById("versionsremove").style.display = "flex";
	document.getElementById("addpack").style.display = "none";
	document.getElementById("hidebr").style.display = "none";
	while (servers.firstChild) {servers.removeChild(servers.firstChild)};
    getJSON("./assets/json/servers.json").then((data) => {
        if (token !== serversRenderToken) return;
    	shuffle(data)
        data.forEach((server) => {
            const serverdiv = document.createElement("div");
            serverdiv.className = "server";
            serverdiv.setAttribute('data-server-type', server.type);
            serverdiv.addEventListener("click", () => {
                const serverscreenheader = document.createElement("div");
                serverscreenheader.className = "bolded serverscreenheader";
                serverscreenheader.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" onclick="closeserverscreen()"><path stroke="none" d="M0 0h24v24H0z" fill="none" /><path d="M18 6l-12 12" /><path d="M6 6l12 12" /></svg>`
                const serverscreenheadertitle = document.createElement("p");
                serverscreenheadertitle.innerHTML = "Server " + server.title + " for " + server.version;
                const serverscreenhr = document.createElement("hr");

                const serverscreendetails = document.createElement("div");
                serverscreendetails.className = "serverscreendetails";
                const serverscreendescription = document.createElement("p");
                serverscreendescription.className = "bolded serverscreenheader";
                serverscreendescription.innerHTML = server.description;
				const copyipbutton = document.createElement("div");
				copyipbutton.className = "copyipbutton";
				copyipbutton.onclick = () => navigator.clipboard.writeText(server.ip);
                const text = document.createElement("p");
                text.className = "bolded";
                text.innerHTML = "Copy IP";
                const logoimgdiv = document.createElement("div");
                logoimgdiv.className = "logoimgdiv";
                const logoimg = document.createElement("img");
                logoimg.className = "logoimg"
                logoimg.src = "./assets/images/" + server.icon

                const serverscreenlist = document.createElement("ul");
                server.notes.forEach((item) => {
                    const noteitem = document.createElement("li");
                    noteitem.innerHTML = item;
                    serverscreenlist.appendChild(noteitem);
                });
                serverscreenheader.prepend(serverscreenheadertitle);
                serverscreendetails.appendChild(serverscreendescription);
                serverscreendetails.appendChild(serverscreenlist);
                copyipbutton.appendChild(text);
                logoimgdiv.appendChild(logoimg);
                externalmenu.appendChild(serverscreenheader);
                externalmenu.appendChild(copyipbutton);
                externalmenu.appendChild(logoimgdiv);
                externalmenu.appendChild(serverscreenhr);
                externalmenu.appendChild(serverscreendetails);
                externalmenu.style.display = "flex";
            });

            const serverimg = document.createElement("img");
            serverimg.src = "./assets/images/" + server.icon;

            const serverdetails = document.createElement("div");
            serverdetails.className = "bolded serverdetails";
            const serverdetailtitle = document.createElement("p");
            serverdetailtitle.innerHTML = server.title;
            const serverdetailversion = document.createElement("p");
            serverdetailversion.innerHTML = server.version;

            serverdetails.appendChild(serverdetailtitle);
            serverdetails.appendChild(serverdetailversion);
            serverdiv.appendChild(serverimg);
            serverdiv.appendChild(serverdetails);
            servers.appendChild(serverdiv);
        });
        if (onepointeight == false) { document.querySelectorAll('[data-server-type="1.8.8"]').forEach(element => {element.style.display = 'none'})};
        if (onepointtwelve == false) { document.querySelectorAll('[data-server-type="1.12.2"]').forEach(element => {element.style.display = 'none'})};
        if (other == false) { document.querySelectorAll('[data-server-type="other"]').forEach(element => {element.style.display = 'none'})};
    });
};
function generatepacks() {
	const token = ++serversRenderToken;
	while (servers.firstChild) {servers.removeChild(servers.firstChild)};
	document.getElementById("versionsremove").style.display = "none";
	document.getElementById("addpack").style.display = "flex";
	document.getElementById("hidebr").style.display = "flex";
    getJSON("./assets/json/packs.json").then((localPacks) => {
        const data = localPacks.concat(JSON.parse(localStorage.getItem("custompacks") || "[]"));
        if (token !== serversRenderToken) return;
    	shuffle(data)
        data.forEach((server) => {
            const serverdiv = document.createElement("div");
            serverdiv.className = "server";
            serverdiv.addEventListener("click", () => {
                const serverscreenheader = document.createElement("div");
                serverscreenheader.className = "bolded serverscreenheader";
                serverscreenheader.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" onclick="closeserverscreen()"><path stroke="none" d="M0 0h24v24H0z" fill="none" /><path d="M18 6l-12 12" /><path d="M6 6l12 12" /></svg>`
                const serverscreenheadertitle = document.createElement("p");
                serverscreenheadertitle.innerHTML = "Resource Pack " + server.resource_pack
                const serverscreenhr = document.createElement("hr");

                const serverscreendetails = document.createElement("div");
                serverscreendetails.className = "serverscreendetails";
                const serverscreendescription = document.createElement("p");
                serverscreendescription.className = "bolded serverscreenheader";
                serverscreendescription.innerHTML = server.description;
				const copyipbutton = document.createElement("div");
				copyipbutton.className = "copyipbutton";
				copyipbutton.onclick = () => window.open(server.links, "_blank", "noopener,noreferrer")
                const text = document.createElement("p");
                text.className = "bolded";
                text.innerHTML = "Download";
                let colors = ["archyverse.png", "carrotcraft.png", "clans.png", "galacticpvp.png", "heartsmp.png", "jaxxmc.png", "skeletonmc.png", "vanilla.png"]
                const logoimgdiv = document.createElement("div");
                logoimgdiv.className = "logoimgdiv";
                const logoimg = document.createElement("img");
                logoimg.className = "logoimg"
                logoimg.src = "./assets/images/pack-icons/" + shuffle2(colors)[1]

                serverscreenheader.prepend(serverscreenheadertitle);
                serverscreendetails.appendChild(serverscreendescription);
                copyipbutton.appendChild(text);
                logoimgdiv.appendChild(logoimg);
                externalmenu.appendChild(serverscreenheader);
                externalmenu.appendChild(copyipbutton);
                externalmenu.appendChild(serverscreenhr);
                externalmenu.appendChild(serverscreendetails);
                externalmenu.style.display = "flex";
            });
			let colors = ["archyverse.png", "carrotcraft.png", "clans.png", "galacticpvp.png", "heartsmp.png", "jaxxmc.png", "skeletonmc.png", "vanilla.png"]
            const serverimg = document.createElement("img");
            serverimg.src = "./assets/images/pack-icons/" + shuffle2(colors)[1];

            const serverdetails = document.createElement("div");
            serverdetails.className = "bolded serverdetails";
            const serverdetailtitle = document.createElement("p");
            serverdetailtitle.innerHTML = server.resource_pack;
			
			
            serverdiv.appendChild(serverimg);
            serverdetails.appendChild(serverdetailtitle);
            serverdiv.appendChild(serverdetails);
            servers.appendChild(serverdiv);
            
            
        });
        if (onepointeight == false) { document.querySelectorAll('[data-server-type="1.8.8"]').forEach(element => {element.style.display = 'none'})};
        if (onepointtwelve == false) { document.querySelectorAll('[data-server-type="1.12.2"]').forEach(element => {element.style.display = 'none'})};
        if (other == false) { document.querySelectorAll('[data-server-type="other"]').forEach(element => {element.style.display = 'none'})};
    });
};

function generaterecentnote() {
    getJSON("./assets/json/patchnotes.json").then((data) => {
        const note = data[0];
            const notescreenheader = document.createElement("div");
            notescreenheader.className = "bolded notescreenheader";
            notescreenheader.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" onclick="closenotescreen()"><path stroke="none" d="M0 0h24v24H0z" fill="none" /><path d="M18 6l-12 12" /><path d="M6 6l12 12" /></svg>`
            const notescreenheadertitle = document.createElement("p");
            notescreenheadertitle.innerHTML = "Patch Notes " + note.title + " " + note.version;
            const notescreenhr = document.createElement("hr");

            const notescreendetails = document.createElement("div");
            notescreendetails.className = "notescreendetails";
            const notescreendate = document.createElement("p");
            notescreendate.className = "date";
            notescreendate.innerHTML = note.date;
            const notescreendescription = document.createElement("p");
            notescreendescription.className = "bolded notescreenheader";
            notescreendescription.innerHTML = note.description;

            const notescreenlist = document.createElement("ul");
            note.notes.forEach((item) => {
                const noteitem = document.createElement("li");
                noteitem.innerHTML = item;
                notescreenlist.appendChild(noteitem);
            });

            notescreenheader.prepend(notescreenheadertitle);
            notescreendetails.appendChild(notescreendate);
            notescreendetails.appendChild(notescreendescription);
            notescreendetails.appendChild(notescreenlist);
            externalmenu.appendChild(notescreenheader);
            externalmenu.appendChild(notescreenhr);
            externalmenu.appendChild(notescreendetails);
            externalmenu.style.display = "flex";
    })
};

// Patchnote Functions

let gamenote = true
let sitenote = true
let hotfixnote = true
function sortnote(type) {
    if (type === "site") {
        if (sitenote == true) { document.querySelectorAll('[data-note-type="site"]').forEach(element => {element.style.display = 'none';}); sitenote = false;}
        else if (sitenote == false) { document.querySelectorAll('[data-note-type="site"]').forEach(element => {element.style.display = 'flex';}); sitenote = true;}
    };
    if (type === "game") {
        if (gamenote == true) { document.querySelectorAll('[data-note-type="game"]').forEach(element => {element.style.display = 'none';}); gamenote = false; }
        else if (gamenote == false) { document.querySelectorAll('[data-note-type="game"]').forEach(element => {element.style.display = 'flex';}); gamenote = true; }
    };
    if (type === "hotfix") {
        if (hotfixnote == true) { document.querySelectorAll('[data-note-type="hotfix"]').forEach(element => {element.style.display = 'none';}); hotfixnote = false; }
        else if (hotfixnote == false) { document.querySelectorAll('[data-note-type="hotfix"]').forEach(element => {element.style.display = 'flex';}); hotfixnote = true; }
    };
}

let jsdownload = true
let wasmdownload = true
function sortdownload(type) {
    if (type === "wasm") {
        if (wasmdownload == true) { document.querySelectorAll('[data-download-type="wasm"]').forEach(element => {element.style.display = 'none';}); wasmdownload = false;}
        else if (wasmdownload == false) { document.querySelectorAll('[data-download-type="wasm"]').forEach(element => {element.style.display = 'flex';}); wasmdownload = true;}
    };
    if (type === "js") {
        if (jsdownload == true) { document.querySelectorAll('[data-download-type="js"]').forEach(element => {element.style.display = 'none';}); jsdownload = false; }
        else if (jsdownload == false) { document.querySelectorAll('[data-download-type="js"]').forEach(element => {element.style.display = 'flex';}); jsdownload = true; }
    };
}


let onepointeight = onepointtwelve = other = true;
function sortserver(type) {
    if (type === "1.8.8") {
        if (onepointeight == true) { document.querySelectorAll('[data-server-type="1.8.8"]').forEach(element => {element.style.display = 'none';}); onepointeight = false;}
        else if (onepointeight == false) { document.querySelectorAll('[data-server-type="1.8.8"]').forEach(element => {element.style.display = 'flex';}); onepointeight = true;}
    };
    if (type === "1.12.2") {
        if (onepointtwelve == true) { document.querySelectorAll('[data-server-type="1.12.2"]').forEach(element => {element.style.display = 'none';}); onepointtwelve = false; }
        else if (onepointtwelve == false) { document.querySelectorAll('[data-server-type="1.12.2"]').forEach(element => {element.style.display = 'flex';}); onepointtwelve = true; }
    };
    if (type === "other") {
        if (other == true) { document.querySelectorAll('[data-server-type="other"]').forEach(element => {element.style.display = 'none';}); other = false; }
        else if (other == false) { document.querySelectorAll('[data-server-type="other"]').forEach(element => {element.style.display = 'flex';}); other = true; }
    };
}

function closenotescreen() {
    externalmenu.style.display = "none";
    while (externalmenu.firstChild) {externalmenu.removeChild(externalmenu.firstChild)};
}
function closeserverscreen() {
    externalmenu.style.display = "none";
    while (externalmenu.firstChild) {externalmenu.removeChild(externalmenu.firstChild)};
}
function closedownloadsscreen() {
    externalmenu.style.display = "none";
    while (externalmenu.firstChild) {externalmenu.removeChild(externalmenu.firstChild)};
}

// ---------------------------------------------------------------
// Launcher background customisation
// ---------------------------------------------------------------
const BACKGROUND_PRESETS = [
    { id: "web", name: "Web Edition", path: "./assets/images/web-edition1.gif" },
    { id: "modded", name: "Modded", path: "./assets/images/modded-edition.jpg" },
    { id: "controls", name: "Controller", path: "./assets/images/controls-edition.jpg" },
    { id: "meadow", name: "Meadow", path: "./assets/images/web-edition.png" }
];
let editionBackground = "./assets/images/web-edition1.gif";

function setLauncherBackground(defaultPath) {
    editionBackground = defaultPath || editionBackground;
    const element = document.getElementById("game-bg");
    if (!element) return;
    const custom = localStorage.getItem("launcherbackground");
    element.style.backgroundImage = "url(" + (custom || editionBackground) + ")";
}

function generatebackgroundoptions() {
    const grid = document.getElementById("backgroundgrid");
    if (!grid) return;
    const custom = localStorage.getItem("launcherbackground");
    const items = [{ id: "default", name: "Edition default", path: null }].concat(BACKGROUND_PRESETS);
    if (custom && !BACKGROUND_PRESETS.some((preset) => preset.path === custom)) {
        items.push({ id: "custom", name: "Your image", path: custom });
    }
    const isSelected = (item) => (item.path ? custom === item.path : !custom);
    grid.innerHTML = items.map((item) => `
        <button class="backgroundcard ${isSelected(item) ? "selected" : ""}" data-bg-id="${item.id}" type="button">
            ${item.path ? `<img src="${item.path}" alt="" loading="lazy">` : `<span class="backgroundcard__default">Edition art</span>`}
            <p>${item.name}${isSelected(item) ? " ✓" : ""}</p>
        </button>`).join("");
    items.forEach((item) => {
        const card = grid.querySelector(`[data-bg-id="${item.id}"]`);
        if (card) card.addEventListener("click", () => setbackground(item.path));
    });
}

function setbackground(path) {
    if (path) localStorage.setItem("launcherbackground", path);
    else localStorage.removeItem("launcherbackground");
    setLauncherBackground(editionBackground);
    generatebackgroundoptions();
}

function resetbackground() {
    setbackground(null);
}

function uploadbackground(input) {
    const file = input.files && input.files[0];
    input.value = "";
    if (file) applybackgroundfile(file);
}

function applybackgroundfile(file) {
    if (!file || !/^image\//.test(file.type)) { alert("Pick an image file."); return; }
    const reader = new FileReader();
    reader.onload = () => {
        const img = new Image();
        img.onload = () => {
            const maxW = 1280, maxH = 720;
            const scale = Math.min(1, maxW / img.width, maxH / img.height);
            const canvas = document.createElement("canvas");
            canvas.width = Math.max(1, Math.round(img.width * scale));
            canvas.height = Math.max(1, Math.round(img.height * scale));
            const context = canvas.getContext("2d");
            context.drawImage(img, 0, 0, canvas.width, canvas.height);
            let data;
            try { data = canvas.toDataURL("image/jpeg", 0.8); } catch (e) { alert("Couldn't read that image."); return; }
            if (data.length > 2.5 * 1024 * 1024) { alert("That image is too big to save. Try a smaller one."); return; }
            try { localStorage.setItem("launcherbackground", data); } catch (e) { alert("Not enough browser storage for that image."); return; }
            setLauncherBackground(editionBackground);
            generatebackgroundoptions();
        };
        img.onerror = () => alert("Couldn't read that image.");
        img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
}

generatebackgroundoptions();

// Game Edition Selected
let launcher = "./assets/json/base.json";
if (!localStorage.getItem("startupprofile")) {
    localStorage.setItem("startupprofile", "1");
}

if (localStorage.getItem("startupprofile") === "1") {webedition()};
if (localStorage.getItem("startupprofile") === "2") {moddededition()};
if (localStorage.getItem("startupprofile") === "3") {eaglercontrols()};
if (localStorage.getItem("startupprofile") === "6") {serversmenu()};
if (localStorage.getItem("startupprofile") === "4") {creditsmenu()};
if (localStorage.getItem("startupprofile") === "5") {settingsmenu()};
if (localStorage.getItem("startupprofile") === "7") {packsmenu()};
if (localStorage.getItem("startupprofile") === "8") {bedrockedition()};
if (localStorage.getItem("startupprofile") === "9") {clientsedition()};


function webedition(){
    launcher = "./assets/json/base.json";
    localStorage.setItem("startupprofile", "1");
    resetTabSelected();
    generateprofile(1);
    generatelaunchers(launcher);
    setLauncherBackground('./assets/images/web-edition1.gif');
    if (mctheme === "true") {
		document.getElementById('game-title').src = './assets/images/mc-web-title.png';	
		document.getElementById('gameedition').innerHTML = 'MINECRAFT JAVA EDITION';
	} else if (mctheme === "false") {
		document.getElementById('game-title').src = './assets/images/web-title.png';
		document.getElementById('gameedition').innerHTML = 'EAGLERCRAFT WEB EDITION';
	}
	document.getElementById("game-vid").style.display = "flex"
    document.getElementById('header7').style.display = 'none';
    document.getElementById('header8').style.display = 'none';
    document.getElementById('header9').style.display = 'none';
    document.getElementById('header10').style.display = 'none';
    document.getElementById('header11').style.display = 'none';
    document.getElementById('header14').style.display = 'none';
    document.getElementById('gtabs2').classList.add('selected');
    playheader();
}
function moddededition(){
    launcher = "./assets/json/modded.json";
    localStorage.setItem("startupprofile", "2");
    resetTabSelected();
    generateprofile(2);
    generatelaunchers(launcher);
    setLauncherBackground('./assets/images/modded-edition.jpg');
    if (mctheme === "true") {
		document.getElementById('game-title').src = './assets/images/mc-modded-title.png';	
		document.getElementById('gameedition').innerHTML = 'MINECRAFT MODDED EDITION';
	} else {
		document.getElementById('game-title').src = './assets/images/modded-title.png';
		document.getElementById('gameedition').innerHTML = 'EAGLERCRAFT MODDED EDITION';
	}
	document.getElementById("game-vid").style.display = "none"
    document.getElementById('header7').style.display = 'none';
    document.getElementById('header8').style.display = 'none';
    document.getElementById('header9').style.display = 'none';
    document.getElementById('header10').style.display = 'none';
    document.getElementById('header11').style.display = 'none';
    document.getElementById('header14').style.display = 'none';
    document.getElementById('gtabs3').classList.add('selected');
    playheader();
}
function eaglercontrols(){
    launcher = "./assets/json/assisted.json";
    localStorage.setItem("startupprofile", "3");
    resetTabSelected();
    generateprofile(3);
    generatelaunchers(launcher);
    setLauncherBackground('./assets/images/controls-edition.jpg');
    if (mctheme === "true") {
		document.getElementById('game-title').src = './assets/images/mc-controls-title.png';	
		document.getElementById('gameedition').innerHTML = 'MINECRAFT MOBILE/CONTROLLER';
	} else {
		document.getElementById('game-title').src = './assets/images/controls-title.png';
		document.getElementById('gameedition').innerHTML = 'EAGLERCRAFT MOBILE/CONTROLLER';
	}
	document.getElementById("game-vid").style.display = "none"
    document.getElementById('header2').style.display = 'none';
    document.getElementById('header7').style.display = 'none';
    document.getElementById('header8').style.display = 'none';
    document.getElementById('header9').style.display = 'none';
    document.getElementById('header10').style.display = 'none';
    document.getElementById('header11').style.display = 'none';
    document.getElementById('header12').style.display = 'none';
    document.getElementById('header14').style.display = 'none';
    document.getElementById('gtabs4').classList.add('selected');
    playheader();
}
function bedrockedition(){
    launcher = "./assets/json/bedrock.json";
    localStorage.setItem("startupprofile", "8");
    resetTabSelected();
    generateprofile(4);
    generatelaunchers(launcher);
    setLauncherBackground('./assets/images/modded-edition.jpg');
    document.getElementById('game-title').src = './assets/images/web-title.png';
    document.getElementById('gameedition').innerHTML = mctheme === "true" ? 'MINECRAFT BEDROCK EDITION' : 'EAGLERCRAFT BEDROCK EDITION';
    document.getElementById("game-vid").style.display = "none"
    document.getElementById('header7').style.display = 'none';
    document.getElementById('header8').style.display = 'none';
    document.getElementById('header9').style.display = 'none';
    document.getElementById('header10').style.display = 'none';
    document.getElementById('header11').style.display = 'none';
    document.getElementById('header14').style.display = 'none';
    document.getElementById('gtabs1').classList.add('selected');
    playheader();
}
function clientsedition(){
    launcher = "./assets/json/clients.json";
    localStorage.setItem("startupprofile", "9");
    resetTabSelected();
    generateprofile(5);
    generatelaunchers(launcher);
    setLauncherBackground('./assets/images/web-edition1.gif');
    document.getElementById('game-title').src = './assets/images/modded-title.png';
    document.getElementById('gameedition').innerHTML = mctheme === "true" ? 'MINECRAFT CLIENTS' : 'EAGLERCRAFT CLIENTS';
    document.getElementById("game-vid").style.display = "none"
    document.getElementById('header7').style.display = 'none';
    document.getElementById('header8').style.display = 'none';
    document.getElementById('header9').style.display = 'none';
    document.getElementById('header10').style.display = 'none';
    document.getElementById('header11').style.display = 'none';
    document.getElementById('header14').style.display = 'none';
    document.getElementById('gtabs9').classList.add('selected');
    playheader();
}
function serversmenu(){
    localStorage.setItem("startupprofile", "6");
    resetTabSelected();
    document.getElementById('gameedition').innerHTML = 'Servers';
    document.getElementById('header1').style.display = 'none';
    document.getElementById('header2').style.display = 'none';
    document.getElementById('header3').style.display = 'none';
    document.getElementById('header4').style.display = 'none';
    document.getElementById('header5').style.display = 'none';
    document.getElementById('header6').style.display = 'none';
    document.getElementById('header7').style.display = 'none';
    document.getElementById('header8').style.display = 'none';
    document.getElementById('header9').style.display = 'none';
    document.getElementById('header10').style.display = 'none';
    document.getElementById('header12').style.display = 'none';
    document.getElementById('header13').style.display = 'none';
    document.getElementById('header14').style.display = 'none';
    document.getElementById('gtabs7').classList.add('selected');
    serversheader();
}
function packsmenu(){
    localStorage.setItem("startupprofile", "7");
    resetTabSelected();
    document.getElementById('gameedition').innerHTML = 'Packs';
    document.getElementById('header1').style.display = 'none';
    document.getElementById('header2').style.display = 'none';
    document.getElementById('header3').style.display = 'none';
    document.getElementById('header4').style.display = 'none';
    document.getElementById('header5').style.display = 'none';
    document.getElementById('header6').style.display = 'none';
    document.getElementById('header7').style.display = 'none';
    document.getElementById('header8').style.display = 'none';
    document.getElementById('header9').style.display = 'none';
    document.getElementById('header10').style.display = 'none';
    document.getElementById('header11').style.display = 'none';
    document.getElementById('header12').style.display = 'none';
    document.getElementById('header13').style.display = 'none';
    document.getElementById('gtabs8').classList.add('selected');
    packsheader();
}
function creditsmenu(){
    localStorage.setItem("startupprofile", "4");
    resetTabSelected();
    document.getElementById('gameedition').innerHTML = 'CREDITS/CONTRIBUTORS';
    document.getElementById('header1').style.display = 'none';
    document.getElementById('header2').style.display = 'none';
    document.getElementById('header3').style.display = 'none';
    document.getElementById('header4').style.display = 'none';
    document.getElementById('header5').style.display = 'none';
    document.getElementById('header6').style.display = 'none';
    document.getElementById('header9').style.display = 'none';
    document.getElementById('header10').style.display = 'none';
    document.getElementById('header12').style.display = 'none';
    document.getElementById('header11').style.display = 'none';
    document.getElementById('header13').style.display = 'none';
    document.getElementById('header14').style.display = 'none';
    document.getElementById('gtabs5').classList.add('selected');
    contributorsheader();
}
function settingsmenu(){
    localStorage.setItem("startupprofile", "5");
    resetTabSelected();
    document.getElementById('gameedition').innerHTML = 'SETTINGS';
    document.getElementById('header1').style.display = 'none';
    document.getElementById('header2').style.display = 'none';
    document.getElementById('header3').style.display = 'none';
    document.getElementById('header4').style.display = 'none';
    document.getElementById('header5').style.display = 'none';
    document.getElementById('header6').style.display = 'none';
    document.getElementById('header7').style.display = 'none';
    document.getElementById('header12').style.display = 'none';
    document.getElementById('header13').style.display = 'none';
    document.getElementById('header8').style.display = 'none';
    document.getElementById('header11').style.display = 'none';
    document.getElementById('header14').style.display = 'none';
    document.getElementById('gtabs6').classList.add('selected');
    generalsettingsheader();
}

// Header Options
function playheader(){
	localStorage.setItem("header", "play")
    resetHeaderSelected();
    generategames(launcher);
    document.getElementById('game-bg').style.display = "flex";
    document.getElementById('gameSelection').style.display = "flex";
    document.getElementById('header1').classList.add('selected');
}
function modsheader(){
	localStorage.setItem("header", "mods")
    resetHeaderSelected();
    if (localStorage.getItem("startupprofile") === "1") {
		generaterinth()
	} else {
    generatemods();	
	}
    document.getElementById('mods').style.display = "flex";
    document.getElementById('header2').classList.add('selected');
}
function faqsheader(){
	localStorage.setItem("header", "faqs")
    resetHeaderSelected();
    document.getElementById('faq').style.display = "flex";
    document.getElementById('header3').classList.add('selected');
}
function statsheader(){
	localStorage.setItem("header", "stats")
    resetHeaderSelected();
    document.getElementById('stats').style.display = "flex";
    document.getElementById('header13').classList.add('selected');
    getstats();
}
function installationheader(){
	localStorage.setItem("header", "installation")
    resetHeaderSelected();
    document.getElementById('installations').style.display = "flex";
    document.getElementById('header4').classList.add('selected');
}
function skinsheader(){
	localStorage.setItem("header", "skins")
    resetHeaderSelected();
    document.getElementById('skineditor').style.display = "flex";
    document.getElementById("skinsiframe").style.display = "flex";
    document.getElementById('header5').classList.add('selected');
    document.getElementById("skinsiframe").src = "./skineditor";
}
function patchnotesheader(){
	localStorage.setItem("header", "patchnotes")
    resetHeaderSelected();
    generatenotes();
    document.getElementById('patchNotes').style.display = "flex";
    document.getElementById('header6').classList.add('selected');
}
function serversheader(){
	localStorage.setItem("header", "servers")
    resetHeaderSelected();
    generateservers();
    document.getElementById('servers').style.display = "flex";
    document.getElementById('header11').classList.add('selected');
}
function packsheader(){
	localStorage.setItem("header", "packs")
    resetHeaderSelected();
	generatepacks();
    document.getElementById('servers').style.display = "flex";
    document.getElementById('header14').style.display = "flex";
    document.getElementById('header14').classList.add('selected');
}
function contributorsheader(){
	localStorage.setItem("header", "contributors")
    resetHeaderSelected();
    document.getElementById('contributors').style.display = "flex";
    document.getElementById('header7').classList.add('selected');
}
function creditsheader(){
	localStorage.setItem("header", "credits")
    resetHeaderSelected();
    document.getElementById('credits').style.display = "flex";
    document.getElementById('header8').classList.add('selected');
}
function generalsettingsheader(){
	localStorage.setItem("header", "generalsettings")
    resetHeaderSelected();
    document.getElementById('settings').style.display = "flex";
    document.getElementById('generalsettings').style.display = "block";
    document.getElementById('header9').classList.add('selected');
}
function aboutsettingsheader(){
	localStorage.setItem("header", "aboutsettings")
    resetHeaderSelected();
    document.getElementById('settings').style.display = "flex";
    document.getElementById('aboutsettings').style.display = "block";
    document.getElementById('header10').classList.add('selected');
}

function downloadsheader(){
	localStorage.setItem("header", "downloads")
    resetHeaderSelected();
    document.getElementById('patchNotes').style.display = "flex";
    generatedownloads("./assets/json/base.json");
    document.getElementById('header12').classList.add('selected');
}

// Dropdown game options toggle
function dropdowntoggle(){
    if (dropdown.style.visibility === 'hidden') {
        dropdown.style.visibility = 'visible';
        document.getElementById('dropdownuparrow').innerHTML = '<svg  xmlns="http://www.w3.org/2000/svg"  width="24"  height="24"  viewBox="0 0 20 20"  fill="none"  stroke="currentColor"  stroke-width="2"  stroke-linecap="round"  stroke-linejoin="round"  class="dropdownIcon"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M6 15l6 -6l6 6" /></svg>';
    } else {
        dropdown.style.visibility = 'hidden'; 
        document.getElementById('dropdownuparrow').innerHTML = '<svg  xmlns="http://www.w3.org/2000/svg"  width="24"  height="24"  viewBox="0 0 20 20"  fill="none"  stroke="currentColor"  stroke-width="2"  stroke-linecap="round"  stroke-linejoin="round"  class="dropdownIcon"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M6 9l6 6l6 -6" /></svg>';
    }
}

// Resets certain UI aspects 
function resetTabSelected() {
    while (dropdown.firstChild) {dropdown.removeChild(dropdown.firstChild)};
    while (installations.firstChild) {installations.removeChild(installations.firstChild)};
    for (var i = 1; i < 10; i++) { 
        let gtabs = document.getElementById('gtabs' + [i]);
        if (gtabs) gtabs.classList.remove('selected');
    };
    for (var i = 1; i < 14; i++) { 
        let headers = document.getElementById('header' + [i]);
        if (headers) headers.style.display = "block";
    };
    document.getElementById('settings').style.display = "none";
    document.getElementById('servers').style.display = "none";
    document.getElementById('externalmenu').style.display = "none";
}

function resetHeaderSelected() {
    while (dropdown.firstChild) {dropdown.removeChild(dropdown.firstChild)};
    while (mods.firstChild) {mods.removeChild(mods.firstChild)};
    while (notes.firstChild) {notes.removeChild(notes.firstChild)};
    for (var i = 1; i < 15; i++) { 
        let headers = document.getElementById('header' + [i]);
        headers.classList.remove('selected'); 
    };
    document.getElementById('game-bg').style.display = "none";
    document.getElementById('gameSelection').style.display = "none";
    document.getElementById('mods').style.display = "none";
    document.getElementById('faq').style.display = "none";
    document.getElementById('stats').style.display = "none";
    document.getElementById('installations').style.display = "none";
    document.getElementById('patchNotes').style.display = "none";
    document.getElementById('credits').style.display = "none";
    document.getElementById('contributors').style.display = "none";
    document.getElementById('generalsettings').style.display = "none";
    document.getElementById('aboutsettings').style.display = "none";
    document.getElementById("skineditor").style.display = "none";
    document.getElementById("skinsiframe").src = "about:blank";
}

// Prevents touchscreen move (but lets real scroll containers scroll)
window.addEventListener("scroll", preventMotion, false);
window.addEventListener("touchmove", preventMotion, false);

function preventMotion(event)
{
    if (event.target.closest && event.target.closest("#settings, #mods, #faq, #installations, #patchNotes, #servers, #contributors, #credits")) return;
    window.scrollTo(0, 0);
    event.preventDefault();
    event.stopPropagation();
}

// Basic Settings
const presetscheckbox = document.getElementById("launcherpresets");
const launchmodecards = document.getElementById("launchmodecards");
// The old "Launch game in new window" checkbox is now the Launch Mode setting
if (!localStorage.getItem("launchmode") && localStorage.getItem("launchnewtab") == 'true') {localStorage.setItem("launchmode", "tab")};
if (localStorage.getItem("launcherpresets") == 'true') {
    presetscheckbox.checked = true;
}
else if (localStorage.getItem("launcherpresets") == 'false') {
    presetscheckbox.checked = false;
}

// Launch/Mod Mode, Theme
function setlaunchmode(mode) {
    localStorage.setItem("launchmode", mode);
    syncsettings();
};

function setmodmode(mode) {
    localStorage.setItem("modmode", mode);
    syncsettings();
};

function settheme(name) {
    if (name === "default") {localStorage.removeItem("theme")} else {localStorage.setItem("theme", name)};
    syncsettings();
};

// Applies the saved settings to the page and marks the selected options
function syncsettings() {
    const root = document.documentElement;
    const mode = localStorage.getItem("launchmode") || "same";
    const mod = localStorage.getItem("modmode") || "copy";
    const theme = localStorage.getItem("theme") || "default";
    if (theme === "default") {delete root.dataset.theme} else {root.dataset.theme = theme};
    document.querySelectorAll("[data-launchmode]").forEach((card) => card.classList.toggle("selected", card.dataset.launchmode === mode));
    document.querySelectorAll("[data-modmode]").forEach((card) => card.classList.toggle("selected", card.dataset.modmode === mod));
    document.querySelectorAll("[data-themename]").forEach((card) => card.classList.toggle("selected", card.dataset.themename === theme));
};
syncsettings();

function writepage(win, html) {
    win.document.open();
    win.document.write(html);
    win.document.close();
};

function cloakpage(href) {
    return '<!DOCTYPE html><html><head><meta charset="UTF-8"><title>ReClover Launcher</title><style>html,body,iframe{margin:0;padding:0;border:0;width:100%;height:100%;overflow:hidden;background:#000}</style></head><body><iframe src="' + href + '" allowfullscreen allow="fullscreen; autoplay; clipboard-write; gamepad"></iframe></body></html>';
};

// --- Self-hosted Cronus: opened like any other version, the worker's own
// loader page handles COI/fullscreen (top-level windows only) ---
const CRONUS_HOST = "cronus.dutchducksdevelopment.workers.dev";

async function openmc() {		
	// GitHub Pages serves LFS files as pointer text - never launch those.
	if (IS_WEB_BUILD && String(gamelink || "").startsWith("./mc")) {
		dontForgetThePizza("That version isn't bundled on the website. Pick another build from the list.");
		return;
	}
	// Local launch tracking (no network calls in this fork).
	try {
		const launchTitle = document.getElementById("gametitle").innerHTML;
		const byBuild = JSON.parse(localStorage.getItem("reclover.builds") || "{}");
		byBuild[launchTitle] = (byBuild[launchTitle] || 0) + 1;
		localStorage.setItem("reclover.builds", JSON.stringify(byBuild));
		localStorage.setItem("reclover.launches", String(Number(localStorage.getItem("reclover.launches") || 0) + 1));
	} catch (e) {}
	const mode = localStorage.getItem("launchmode") || "same";
	const popupfeatures = "popup,width=1280,height=720";
	let w = null;
	if (mode === "same") {
		location.href = gamelink;
		return;
	};
	if (mode === "tab" || (mode === "popup" && (gamelink.indexOf("eaglercraft.com/play") !== -1 || gamelink.indexOf(CRONUS_HOST) !== -1))) {
		// eaglercraft.com sends X-Frame-Options: DENY, so the popup/stealth
		// cloak iframe gets blocked; the Cronus worker needs a top-level
		// window for crossOriginIsolated — open both as real windows instead
		w = window.open(gamelink, "_blank");
		if (w && stealthmodebox.checked) {
			w.addEventListener('load', ()=> {
				w.document.title = document.title;
				w.document.querySelector("link[rel*='icon']").href = document.querySelector("link[rel*='icon']").href;
			});
		};
		return;
	};
	w = window.open("about:blank", "_blank", mode === "popup" ? popupfeatures : undefined);
	if (!w) {
		if (stealthmodebox.checked) {location.href = gamelink; return};
		w = window.open(gamelink, "_blank");
		return;
	};
	writepage(w, cloakpage(gamelink));
};
function presetlaunchers() {
    if (presetscheckbox.checked) {
        localStorage.setItem("launcherpresets", true);
        getJSON("./assets/json/base.json").then((data) => {data.forEach((game) => {
            if (game.active == true) {localStorage.setItem(game.title, true)};
        })});
        getJSON("./assets/json/modded.json").then((data) => {data.forEach((game) => {
            if (game.active == true) {localStorage.setItem(game.title, true)};
        })});
        getJSON("./assets/json/assisted.json").then((data) => {data.forEach((game) => {
            if (game.active == true) {localStorage.setItem(game.title, true)};
        })});
        getJSON("./assets/json/bedrock.json").then((data) => {data.forEach((game) => {
            if (game.active == true) {localStorage.setItem(game.title, true)};
        })});
        getJSON("./assets/json/clients.json").then((data) => {data.forEach((game) => {
            if (game.active == true) {localStorage.setItem(game.title, true)};
        })});
        return
    }
    else {
        localStorage.setItem("launcherpresets", false);
        getJSON("./assets/json/base.json").then((data) => {data.forEach((game) => {
            if (game.title === JSON.parse(localStorage.getItem("basegame")).title) {return};
            localStorage.setItem(game.title, false);
        })});
        getJSON("./assets/json/modded.json").then((data) => {data.forEach((game) => {
            if (game.title === JSON.parse(localStorage.getItem("moddedgame")).title) {return};
            localStorage.setItem(game.title, false);
        })});
        getJSON("./assets/json/assisted.json").then((data) => {data.forEach((game) => {
            if (game.title === JSON.parse(localStorage.getItem("assisted")).title) {return};
            localStorage.setItem(game.title, false);
        })});
        getJSON("./assets/json/bedrock.json").then((data) => {data.forEach((game) => {
            const saved = localStorage.getItem("bedrockgame");
            if (saved && game.title === JSON.parse(saved).title) {return};
            localStorage.setItem(game.title, false);
        })});
        getJSON("./assets/json/clients.json").then((data) => {data.forEach((game) => {
            const saved = localStorage.getItem("clientsgame");
            if (saved && game.title === JSON.parse(saved).title) {return};
            localStorage.setItem(game.title, false);
        })});
    };
};

//stealth mode function

function stealthmode() {
  	if (stealthmodebox && stealthmodebox.checked) {
  		localStorage.setItem("launchmode", "tab");
  		document.getElementById("launchmodecards").classList.add("disabled");
  		syncsettings();
  		document.getElementById("stealthinput").style.display = "flex";
		setstealth()
    	localStorage.setItem("stealth", true)
  	} else {
  		document.getElementById("stealthinput").style.display = "none";
  		document.getElementById("launchmodecards").classList.remove("disabled");
   		document.querySelector("link[rel*='icon']").href = './assets/images/favicon.svg';
   		document.title = "ReClover Launcher";
   		localStorage.setItem("stealth", false)
  	}
}

function stealthnamechange() {
    localStorage.setItem("stealthname", document.getElementById("stealthinput").value);
    stealthname = localStorage.getItem("stealthname");
    stealthmode();
};

async function stopmusic() {
	document.querySelectorAll("audio").forEach((audio) => {
		audio.pause();
		audio.remove();
	});
}

function togglemusic() {
	const musicbox = document.getElementById("musicbtn")
	if (musicbox.checked === true) {
		playingmusic = false
		localStorage.setItem("music", true)
		startmusic();
	} else {
		playingmusic = true
		localStorage.setItem("music", false)
		stopmusic()
	}
}


async function startmusic() {
	musicplaying = true
    let pl = shuffle2(["aria-math.mp3", "minecraft.mp3", "moog-city-2.mp3", "subwoofer-lullaby.mp3", "sweden.mp3", "wet-hands.mp3"])
	const player = document.createElement("audio");
	document.body.append(player)
	let counter = 0
	async function playNext() {
		player.volume = 0.01
		player.src = "./assets/audio/mc-audio/" + pl[counter]
		await player.play()
		player.volume = 0.01
		counter = counter + 1
		if (counter > 6) {
			counter = 0
		}
	}
    player.addEventListener("ended", playNext);
    player.src = "./assets/audio/mc-audio/" + pl[counter]
    await player.play()
    player.volume = 0.01
	counter = counter + 1
}

// Username Generator
let username = document.getElementById('username');
let userchosen = false;
if (userchosen === false && !localStorage.getItem("username")) {
    fetch("https://genr8rs.com/api/Content/Fun/XboxNameGenerator?genr8rsUserId=1748114452.233968321c14391c2&_sGameGenre=any").then((response) => response.json()).then((data) => {
        if (!data) {return};
        username.innerHTML = data._sResult;
        document.getElementById("usernameinput").value = data._sResult;
        localStorage.setItem("username", data._sResult);
        userchosen = true;
    })
}
else {
    username.innerHTML = localStorage.getItem("username");
    document.getElementById("usernameinput").value = localStorage.getItem("username");
};

function usernamechange() {
    localStorage.setItem("username", document.getElementById("usernameinput").value);
    username.innerHTML = localStorage.getItem("username");
    // Keep the signed-in profile in sync with the LAUNCHER USERNAME field.
    try {
        const profile = JSON.parse(localStorage.getItem("reclover.profile") || "null");
        if (profile) {
            const oldKey = String(profile.email || profile.name || "").toLowerCase();
            profile.name = localStorage.getItem("username");
            localStorage.setItem("reclover.profile", JSON.stringify(profile));
            const profiles = JSON.parse(localStorage.getItem("reclover.profiles") || "[]");
            if (Array.isArray(profiles)) {
                const index = profiles.findIndex((p) => String(p.email || p.name || "").toLowerCase() === oldKey);
                if (index >= 0) {
                    profiles[index].name = profile.name;
                    localStorage.setItem("reclover.profiles", JSON.stringify(profiles));
                }
            }
        }
    } catch (e) {}
};

// Clear Local Storage

function clearlocalstorage() {
    document.querySelector('.confrimationmenuscreen').classList.remove("deleteinstallation");
    document.getElementById('confirmationmenu').style.display = 'flex';
    document.querySelector(".warningtitle").innerHTML = "Clear Local Storage";
    document.querySelector(".warningdesc").innerHTML = "This will delete all of your local storage data of the website. This will reset saved settings and installations. Continue?";
    document.querySelector(".warningbutton").setAttribute("onclick", "clearlocalstorageconfirm()");
};
function confirmationcancel() {
    document.getElementById('confirmationmenu').style.display = "none";
};
function clearlocalstorageconfirm() {
    document.getElementById('confirmationmenu').style.display = "none";
    localStorage.clear();
    localStorage.setItem("notfirstrun", true);
    location.reload();
};
function signout() {
    localStorage.removeItem("reclover.profile");
    location.href = "./signin.html";
};

if (selectedHeader) {
	const name = selectedHeader + "header"
	window[name]();
}

closenotescreen();
closeserverscreen();
closedownloadsscreen();
generatefaqs();
