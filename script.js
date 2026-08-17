const giftBox = document.getElementById("giftBox");
const openingScreen = document.getElementById("openingScreen");
const houseScreen = document.getElementById("houseScreen");

giftBox.addEventListener("click", () => {

    // Move the lid upward
    const lid = giftBox.querySelector(".lid");

    lid.style.transform = "translateY(-70px) rotate(-5deg)";

    // Wait for the box-opening animation
    setTimeout(() => {

        openingScreen.classList.add("hidden");

        setTimeout(() => {
            houseScreen.classList.add("visible");
        }, 500);

    }, 700);

});
/* =========================
   ROOM NAVIGATION
========================= */

const bedroomButton = document.querySelector('[data-room="bedroom"]');
const bedroomScreen = document.getElementById("bedroomScreen");
const bedroomBack = document.getElementById("bedroomBack");

bedroomButton.addEventListener("click", () => {

    houseScreen.classList.remove("visible");

    setTimeout(() => {

        bedroomScreen.classList.add("visible");

    }, 300);

});

bedroomBack.addEventListener("click", () => {

    bedroomScreen.classList.remove("visible");

    setTimeout(() => {

        houseScreen.classList.add("visible");

    }, 300);

});
/* =========================
   SAD CARD
========================= */

const sadCard = document.querySelector('[data-card="sad"]');

const sadScreen = document.getElementById("sadScreen");
const sadBack = document.getElementById("sadBack");

const sadLock = document.getElementById("sadLock");
const sadAccess = document.getElementById("sadAccess");
const sadLetter = document.getElementById("sadLetter");

const sadPinDisplay = document.getElementById("sadPinDisplay");
const sadWrongCode = document.getElementById("sadWrongCode");

const SAD_PASSWORD = "1111";

let sadPin = "";


/* OPEN SAD CARD */

sadCard.addEventListener("click", () => {

    bedroomScreen.classList.remove("visible");

    setTimeout(() => {

        sadScreen.classList.add("visible");

    }, 300);

});


/* UPDATE THE FOUR DOTS */

function updateSadPin() {

    const dots = sadPinDisplay.querySelectorAll("span");

    dots.forEach((dot, index) => {

        if (index < sadPin.length) {

            dot.textContent = "●";

        } else {

            dot.textContent = "○";

        }

    });

}


/* NUMBER PAD */

sadScreen
    .querySelectorAll("[data-number]")
    .forEach(button => {

        button.addEventListener("click", () => {

            if (sadPin.length < 4) {

                sadPin += button.dataset.number;

                updateSadPin();

                sadWrongCode.classList.remove("show");

            }

        });

    });


/* DELETE NUMBER */

sadScreen
    .querySelector('[data-action="clear"]')
    .addEventListener("click", () => {

        sadPin = sadPin.slice(0, -1);

        updateSadPin();

        sadWrongCode.classList.remove("show");

    });


/* SUBMIT PASSWORD */

sadScreen
    .querySelector('[data-action="submit"]')
    .addEventListener("click", () => {

        if (sadPin === SAD_PASSWORD) {

            sadWrongCode.classList.remove("show");

            sadLock.classList.add("hide");


            setTimeout(() => {

                sadAccess.classList.add("show");

            }, 450);


            setTimeout(() => {

                sadAccess.classList.remove("show");

            }, 1800);


            setTimeout(() => {

                sadLock.style.display = "none";

                sadLetter.classList.add("show");

            }, 2300);

        }

        else {

            sadWrongCode.classList.add("show");

            sadLock.classList.remove("shake");

            void sadLock.offsetWidth;

            sadLock.classList.add("shake");

            sadPin = "";

            updateSadPin();

        }

    });


/* BACK TO BEDROOM */

sadBack.addEventListener("click", () => {

    sadScreen.classList.remove("visible");

    setTimeout(() => {

        bedroomScreen.classList.add("visible");

    }, 300);

});
/* =========================
   CAN'T SLEEP CARD
========================= */

const sleepCard = document.querySelector('[data-card="sleep"]');

const sleepScreen = document.getElementById("sleepScreen");
const sleepBack = document.getElementById("sleepBack");

const sleepLock = document.getElementById("sleepLock");
const sleepAccess = document.getElementById("sleepAccess");
const sleepLetter = document.getElementById("sleepLetter");

const sleepPinDisplay = document.getElementById("sleepPinDisplay");
const sleepWrongCode = document.getElementById("sleepWrongCode");

const SLEEP_PASSWORD = "7771";

let sleepPin = "";


/* OPEN CAN'T SLEEP CARD */

sleepCard.addEventListener("click", () => {

    bedroomScreen.classList.remove("visible");

    setTimeout(() => {

        sleepScreen.classList.add("visible");

    }, 300);

});


/* UPDATE THE FOUR DOTS */

function updateSleepPin() {

    const dots = sleepPinDisplay.querySelectorAll("span");

    dots.forEach((dot, index) => {

        if (index < sleepPin.length) {

            dot.textContent = "●";

        } else {

            dot.textContent = "○";

        }

    });

}


/* NUMBER PAD */

sleepScreen
    .querySelectorAll("[data-number]")
    .forEach(button => {

        button.addEventListener("click", () => {

            if (sleepPin.length < 4) {

                sleepPin += button.dataset.number;

                updateSleepPin();

                sleepWrongCode.classList.remove("show");

            }

        });

    });


/* DELETE NUMBER */

sleepScreen
    .querySelector('[data-action="clear"]')
    .addEventListener("click", () => {

        sleepPin = sleepPin.slice(0, -1);

        updateSleepPin();

        sleepWrongCode.classList.remove("show");

    });


/* SUBMIT PASSWORD */

sleepScreen
    .querySelector('[data-action="submit"]')
    .addEventListener("click", () => {

        if (sleepPin === SLEEP_PASSWORD) {

            sleepWrongCode.classList.remove("show");

            sleepLock.classList.add("hide");

            setTimeout(() => {

                sleepAccess.classList.add("show");

            }, 450);

            setTimeout(() => {

                sleepAccess.classList.remove("show");

            }, 1800);

            setTimeout(() => {

                sleepLock.style.display = "none";

                sleepLetter.classList.add("show");

            }, 2300);

        }

        else {

            sleepWrongCode.classList.add("show");

            sleepLock.classList.remove("shake");

            void sleepLock.offsetWidth;

            sleepLock.classList.add("shake");

            sleepPin = "";

            updateSleepPin();

        }

    });


/* BACK TO BEDROOM */

sleepBack.addEventListener("click", () => {

    sleepScreen.classList.remove("visible");

    setTimeout(() => {

        bedroomScreen.classList.add("visible");

    }, 300);

});
/* =========================
   OVERTHINKING CARD
========================= */

const overthinkingCard = document.querySelector('[data-card="overthinking"]');

const overthinkingScreen = document.getElementById("overthinkingScreen");
const overthinkingBack = document.getElementById("overthinkingBack");

const overthinkingLock = document.getElementById("overthinkingLock");
const overthinkingAccess = document.getElementById("overthinkingAccess");
const overthinkingLetter = document.getElementById("overthinkingLetter");

const overthinkingPinDisplay = document.getElementById("overthinkingPinDisplay");
const overthinkingWrongCode = document.getElementById("overthinkingWrongCode");

const OVERTHINKING_PASSWORD = "8365";

let overthinkingPin = "";


/* OPEN OVERTHINKING CARD */

overthinkingCard.addEventListener("click", () => {

    bedroomScreen.classList.remove("visible");

    setTimeout(() => {

        overthinkingScreen.classList.add("visible");

    }, 300);

});


/* UPDATE THE FOUR DOTS */

function updateOverthinkingPin() {

    const dots = overthinkingPinDisplay.querySelectorAll("span");

    dots.forEach((dot, index) => {

        if (index < overthinkingPin.length) {

            dot.textContent = "●";

        } else {

            dot.textContent = "○";

        }

    });

}


/* NUMBER PAD */

overthinkingScreen
    .querySelectorAll("[data-number]")
    .forEach(button => {

        button.addEventListener("click", () => {

            if (overthinkingPin.length < 4) {

                overthinkingPin += button.dataset.number;

                updateOverthinkingPin();

                overthinkingWrongCode.classList.remove("show");

            }

        });

    });


/* DELETE NUMBER */

overthinkingScreen
    .querySelector('[data-action="clear"]')
    .addEventListener("click", () => {

        overthinkingPin = overthinkingPin.slice(0, -1);

        updateOverthinkingPin();

        overthinkingWrongCode.classList.remove("show");

    });


/* SUBMIT PASSWORD */

overthinkingScreen
    .querySelector('[data-action="submit"]')
    .addEventListener("click", () => {

        if (overthinkingPin === OVERTHINKING_PASSWORD) {

            overthinkingWrongCode.classList.remove("show");

            overthinkingLock.classList.add("hide");

            setTimeout(() => {

                overthinkingAccess.classList.add("show");

            }, 450);

            setTimeout(() => {

                overthinkingAccess.classList.remove("show");

            }, 1800);

            setTimeout(() => {

                overthinkingLock.style.display = "none";

                overthinkingLetter.classList.add("show");

            }, 2300);

        }

        else {

            overthinkingWrongCode.classList.add("show");

            overthinkingLock.classList.remove("shake");

            void overthinkingLock.offsetWidth;

            overthinkingLock.classList.add("shake");

            overthinkingPin = "";

            updateOverthinkingPin();

        }

    });


/* BACK TO BEDROOM */

overthinkingBack.addEventListener("click", () => {

    overthinkingScreen.classList.remove("visible");

    setTimeout(() => {

        bedroomScreen.classList.add("visible");

    }, 300);

});
/* =========================
   FINAL CARD
========================= */

const finalCard = document.querySelector('[data-card="finalcard"]');

const finalCardScreen = document.getElementById("finalCardScreen");
const finalCardBack = document.getElementById("finalCardBack");

const finalCardLock = document.getElementById("finalCardLock");
const finalCardAccess = document.getElementById("finalCardAccess");
const finalCardLetter = document.getElementById("finalCardLetter");

const finalCardPinDisplay = document.getElementById("finalCardPinDisplay");
const finalCardWrongCode = document.getElementById("finalCardWrongCode");

const FINAL_CARD_PASSWORD = "9976";

let finalCardPin = "";


/* OPEN FINAL CARD */

finalCard.addEventListener("click", () => {

    bedroomScreen.classList.remove("visible");

    setTimeout(() => {

        finalCardScreen.classList.add("visible");

    }, 300);

});


/* UPDATE PIN DOTS */

function updateFinalCardPin() {

    const dots = finalCardPinDisplay.querySelectorAll("span");

    dots.forEach((dot, index) => {

        if (index < finalCardPin.length) {

            dot.textContent = "●";

        } else {

            dot.textContent = "○";

        }

    });

}


/* NUMBER PAD */

finalCardScreen
    .querySelectorAll("[data-number]")
    .forEach(button => {

        button.addEventListener("click", () => {

            if (finalCardPin.length < 4) {

                finalCardPin += button.dataset.number;

                updateFinalCardPin();

                finalCardWrongCode.classList.remove("show");

            }

        });

    });


/* DELETE NUMBER */

finalCardScreen
    .querySelector('[data-action="clear"]')
    .addEventListener("click", () => {

        finalCardPin = finalCardPin.slice(0, -1);

        updateFinalCardPin();

        finalCardWrongCode.classList.remove("show");

    });


/* SUBMIT PASSWORD */

finalCardScreen
    .querySelector('[data-action="submit"]')
    .addEventListener("click", () => {

        if (finalCardPin === FINAL_CARD_PASSWORD) {

            finalCardWrongCode.classList.remove("show");

            finalCardLock.classList.add("hide");

            setTimeout(() => {

                finalCardAccess.classList.add("show");

            }, 450);

            setTimeout(() => {

                finalCardAccess.classList.remove("show");

            }, 1800);

            setTimeout(() => {

                finalCardLock.style.display = "none";

                finalCardLetter.classList.add("show");

            }, 2300);

        }

        else {

            finalCardWrongCode.classList.add("show");

            finalCardLock.classList.remove("shake");

            void finalCardLock.offsetWidth;

            finalCardLock.classList.add("shake");

            finalCardPin = "";

            updateFinalCardPin();

        }

    });


/* BACK TO BEDROOM */

finalCardBack.addEventListener("click", () => {

    finalCardScreen.classList.remove("visible");

    setTimeout(() => {

        bedroomScreen.classList.add("visible");

    }, 300);

});
/* =========================
   LETTERBOX NAVIGATION
========================= */

const letterboxButton = document.querySelector(".house-room.letterbox");
const letterboxScreen = document.getElementById("letterboxScreen");
const letterboxBack = document.getElementById("letterboxBack");

if (letterboxButton && letterboxScreen) {

    letterboxButton.addEventListener("click", () => {

        houseScreen.classList.remove("visible");

        setTimeout(() => {

            letterboxScreen.classList.add("visible");

        }, 300);

    });

}

if (letterboxBack) {

    letterboxBack.addEventListener("click", () => {

        letterboxScreen.classList.remove("visible");

        setTimeout(() => {

            houseScreen.classList.add("visible");

        }, 300);

    });

}
/* =========================
   HUG CARD
========================= */

const hugCard = document.querySelector('[data-card="hug"]');

const hugScreen = document.getElementById("hugScreen");
const hugBack = document.getElementById("hugBack");

const hugLock = document.getElementById("hugLock");
const hugAccess = document.getElementById("hugAccess");
const hugLetter = document.getElementById("hugLetter");

const hugPinDisplay = document.getElementById("hugPinDisplay");
const hugWrongCode = document.getElementById("hugWrongCode");

const hugReceivedButton = document.getElementById("hugReceivedButton");
const hugAfterMessage = document.getElementById("hugAfterMessage");
const teddyContainer = document.getElementById("teddyContainer");

const HUG_PASSWORD = "2121";

let hugPin = "";


/* OPEN HUG CARD */

hugCard.addEventListener("click", () => {

    letterboxScreen.classList.remove("visible");

    setTimeout(() => {

        hugScreen.classList.add("visible");

    }, 300);

});


/* UPDATE PIN */

function updateHugPin() {

    const dots = hugPinDisplay.querySelectorAll("span");

    dots.forEach((dot, index) => {

        dot.textContent =
            index < hugPin.length ? "●" : "○";

    });

}


/* NUMBER PAD */

hugScreen
    .querySelectorAll("[data-number]")
    .forEach(button => {

        button.addEventListener("click", () => {

            if (hugPin.length < 4) {

                hugPin += button.dataset.number;

                updateHugPin();

                hugWrongCode.classList.remove("show");

            }

        });

    });


/* DELETE */

hugScreen
    .querySelector('[data-action="clear"]')
    .addEventListener("click", () => {

        hugPin = hugPin.slice(0, -1);

        updateHugPin();

        hugWrongCode.classList.remove("show");

    });


/* SUBMIT */

hugScreen
    .querySelector('[data-action="submit"]')
    .addEventListener("click", () => {

        if (hugPin === HUG_PASSWORD) {

            hugWrongCode.classList.remove("show");

            hugLock.classList.add("hide");

            setTimeout(() => {

                hugAccess.classList.add("show");

            }, 450);

            setTimeout(() => {

                hugAccess.classList.remove("show");

            }, 1800);

            setTimeout(() => {

                hugLock.style.display = "none";

                hugLetter.classList.add("show");

            }, 2300);

        }

        else {

            hugWrongCode.classList.add("show");

            hugLock.classList.remove("shake");

            void hugLock.offsetWidth;

            hugLock.classList.add("shake");

            hugPin = "";

            updateHugPin();

        }

    });


/* =========================
   TEDDY BEAR HUG
========================= */

hugReceivedButton.addEventListener("click", () => {

    hugAfterMessage.classList.add("show");

    for (let i = 0; i < 18; i++) {

        const teddy = document.createElement("span");

        teddy.classList.add("flying-teddy");

        teddy.textContent = "🧸";

        teddy.style.left =
            Math.random() * 95 + "%";

        teddy.style.animationDelay =
            Math.random() * 1.2 + "s";

        teddy.style.fontSize =
            (28 + Math.random() * 35) + "px";

        teddyContainer.appendChild(teddy);

        setTimeout(() => {

            teddy.remove();

        }, 5000);

    }

});


/* BACK TO LETTERBOX */

hugBack.addEventListener("click", () => {

    hugScreen.classList.remove("visible");

    setTimeout(() => {

        letterboxScreen.classList.add("visible");

    }, 300);

});
/* =========================
   MISS ME CARD
========================= */

const missCard = document.querySelector('[data-card="missme"]');

const missScreen = document.getElementById("missScreen");
const missBack = document.getElementById("missBack");

const missQuestion = document.getElementById("missQuestion");
const missOptions = document.querySelectorAll(".miss-option");
const missResponse = document.getElementById("missResponse");

const missLock = document.getElementById("missLock");
const missAccess = document.getElementById("missAccess");
const missLetter = document.getElementById("missLetter");

const missPinDisplay = document.getElementById("missPinDisplay");
const missWrongCode = document.getElementById("missWrongCode");

const MISS_PASSWORD = "3311";

let missPin = "";


/* OPEN */

missCard.addEventListener("click", () => {

    letterboxScreen.classList.remove("visible");

    setTimeout(() => {
        missScreen.classList.add("visible");
    }, 300);

});


/* QUESTION */

missOptions.forEach((button, index) => {

    button.addEventListener("click", () => {

        const responses = [
            "A LITTLE??? suspicious 🤨",
            "okayyy that's more believable ♡",
            "HAHA I KNEW IT 😭",
            "absolutely not. I miss u more."
        ];

        missResponse.textContent = responses[index];

        setTimeout(() => {

            missQuestion.style.display = "none";
            missLock.classList.add("show");

        }, 900);

    });

});


/* PIN */

function updateMissPin() {

    const dots = missPinDisplay.querySelectorAll("span");

    dots.forEach((dot, index) => {
        dot.textContent = index < missPin.length ? "●" : "○";
    });

}


missScreen
    .querySelectorAll("[data-number]")
    .forEach(button => {

        button.addEventListener("click", () => {

            if (missPin.length < 4) {

                missPin += button.dataset.number;
                updateMissPin();
                missWrongCode.classList.remove("show");

            }

        });

    });


missScreen
    .querySelector('[data-action="clear"]')
    .addEventListener("click", () => {

        missPin = missPin.slice(0, -1);
        updateMissPin();

    });


missScreen
    .querySelector('[data-action="submit"]')
    .addEventListener("click", () => {

        if (missPin === MISS_PASSWORD) {

            missWrongCode.classList.remove("show");
            missLock.classList.add("hide");

            setTimeout(() => {
                missAccess.classList.add("show");
            }, 450);

            setTimeout(() => {
                missAccess.classList.remove("show");
            }, 1800);

            setTimeout(() => {

                missLock.style.display = "none";
                missLetter.classList.add("show");

            }, 2300);

        } else {

            missWrongCode.classList.add("show");

            missLock.classList.remove("shake");
            void missLock.offsetWidth;
            missLock.classList.add("shake");

            missPin = "";
            updateMissPin();

        }

    });


/* BACK */

missBack.addEventListener("click", () => {

    missScreen.classList.remove("visible");

    setTimeout(() => {
        letterboxScreen.classList.add("visible");
    }, 300);

});
/* =========================
   WE FOUGHT CARD
========================= */

const fightCard = document.querySelector('[data-card="fight"]');

const fightScreen = document.getElementById("fightScreen");
const fightBack = document.getElementById("fightBack");

const fightLock = document.getElementById("fightLock");
const fightAccess = document.getElementById("fightAccess");
const fightLetter = document.getElementById("fightLetter");

const fightPinDisplay = document.getElementById("fightPinDisplay");
const fightWrongCode = document.getElementById("fightWrongCode");

const FIGHT_PASSWORD = "4564";

let fightPin = "";


/* OPEN FIGHT CARD */

fightCard.addEventListener("click", () => {

    letterboxScreen.classList.remove("visible");

    setTimeout(() => {

        fightScreen.classList.add("visible");

    }, 300);

});


/* UPDATE PIN */

function updateFightPin() {

    const dots = fightPinDisplay.querySelectorAll("span");

    dots.forEach((dot, index) => {

        dot.textContent =
            index < fightPin.length ? "●" : "○";

    });

}


/* NUMBER PAD */

fightScreen
    .querySelectorAll("[data-number]")
    .forEach(button => {

        button.addEventListener("click", () => {

            if (fightPin.length < 4) {

                fightPin += button.dataset.number;

                updateFightPin();

                fightWrongCode.classList.remove("show");

            }

        });

    });


/* DELETE */

fightScreen
    .querySelector('[data-action="clear"]')
    .addEventListener("click", () => {

        fightPin = fightPin.slice(0, -1);

        updateFightPin();

        fightWrongCode.classList.remove("show");

    });


/* SUBMIT */

fightScreen
    .querySelector('[data-action="submit"]')
    .addEventListener("click", () => {

        if (fightPin === FIGHT_PASSWORD) {

            fightWrongCode.classList.remove("show");

            fightLock.classList.add("hide");

            setTimeout(() => {

                fightAccess.classList.add("show");

            }, 450);

            setTimeout(() => {

                fightAccess.classList.remove("show");

            }, 1800);

            setTimeout(() => {

                fightLock.style.display = "none";

                fightLetter.classList.add("show");

            }, 2300);

        }

        else {

            fightWrongCode.classList.add("show");

            fightLock.classList.remove("shake");

            void fightLock.offsetWidth;

            fightLock.classList.add("shake");

            fightPin = "";

            updateFightPin();

        }

    });


/* BACK TO LETTERBOX */

fightBack.addEventListener("click", () => {

    fightScreen.classList.remove("visible");

    setTimeout(() => {

        letterboxScreen.classList.add("visible");

    }, 300);

});
/* =========================
   I WON'T LEAVE YOU CARD
========================= */

const reassuranceCard =
    document.querySelector('[data-card="reassurance"]');

const reassuranceScreen =
    document.getElementById("reassuranceScreen");

const reassuranceBack =
    document.getElementById("reassuranceBack");

const reassuranceLock =
    document.getElementById("reassuranceLock");

const reassuranceAccess =
    document.getElementById("reassuranceAccess");

const reassuranceLetter =
    document.getElementById("reassuranceLetter");

const reassurancePinDisplay =
    document.getElementById("reassurancePinDisplay");

const reassuranceWrongCode =
    document.getElementById("reassuranceWrongCode");

const REASSURANCE_PASSWORD = "5678";

let reassurancePin = "";


/* OPEN CARD */

reassuranceCard.addEventListener("click", () => {

    letterboxScreen.classList.remove("visible");

    setTimeout(() => {

        reassuranceScreen.classList.add("visible");

    }, 300);

});


/* UPDATE PIN */

function updateReassurancePin() {

    const dots =
        reassurancePinDisplay.querySelectorAll("span");

    dots.forEach((dot, index) => {

        dot.textContent =
            index < reassurancePin.length ? "●" : "○";

    });

}


/* NUMBER PAD */

reassuranceScreen
    .querySelectorAll("[data-number]")
    .forEach(button => {

        button.addEventListener("click", () => {

            if (reassurancePin.length < 4) {

                reassurancePin += button.dataset.number;

                updateReassurancePin();

                reassuranceWrongCode.classList.remove("show");

            }

        });

    });


/* DELETE */

reassuranceScreen
    .querySelector('[data-action="clear"]')
    .addEventListener("click", () => {

        reassurancePin =
            reassurancePin.slice(0, -1);

        updateReassurancePin();

        reassuranceWrongCode.classList.remove("show");

    });


/* SUBMIT */

reassuranceScreen
    .querySelector('[data-action="submit"]')
    .addEventListener("click", () => {

        if (reassurancePin === REASSURANCE_PASSWORD) {

            reassuranceWrongCode.classList.remove("show");

            reassuranceLock.classList.add("hide");


            setTimeout(() => {

                reassuranceAccess.classList.add("show");

            }, 450);


            setTimeout(() => {

                reassuranceAccess.classList.remove("show");

            }, 1800);


            setTimeout(() => {

                reassuranceLock.style.display = "none";

                reassuranceLetter.classList.add("show");

            }, 2300);

        }

        else {

            reassuranceWrongCode.classList.add("show");

            reassuranceLock.classList.remove("shake");

            void reassuranceLock.offsetWidth;

            reassuranceLock.classList.add("shake");

            reassurancePin = "";

            updateReassurancePin();

        }

    });


/* BACK TO LETTERBOX */

reassuranceBack.addEventListener("click", () => {

    reassuranceScreen.classList.remove("visible");

    setTimeout(() => {

        letterboxScreen.classList.add("visible");

    }, 300);

});
/* =========================
   CRICKET CORNER NAVIGATION
========================= */

const cricketButton = document.querySelector('[data-room="cricket"]');
const cricketScreen = document.getElementById("cricketScreen");
const cricketBack = document.getElementById("cricketBack");

if (cricketButton) {
    cricketButton.addEventListener("click", () => {

        houseScreen.classList.remove("visible");

        setTimeout(() => {
            cricketScreen.classList.add("visible");
        }, 300);

    });
}

if (cricketBack) {
    cricketBack.addEventListener("click", () => {

        cricketScreen.classList.remove("visible");

        setTimeout(() => {
            houseScreen.classList.add("visible");
        }, 300);

    });
}


/* =========================
   BAD CRICKET CARD
========================= */

const badCricketCard =
    document.querySelector('[data-card="badcricket"]');

const badCricketScreen =
    document.getElementById("badCricketScreen");

const badCricketBack =
    document.getElementById("badCricketBack");

const badCricketLock =
    document.getElementById("badCricketLock");

const badCricketAccess =
    document.getElementById("badCricketAccess");

const badCricketLetter =
    document.getElementById("badCricketLetter");

const badCricketPinDisplay =
    document.getElementById("badCricketPinDisplay");

const badCricketWrongCode =
    document.getElementById("badCricketWrongCode");

const BAD_CRICKET_PASSWORD = "9858";

let badCricketPin = "";


/* OPEN BAD CRICKET CARD */

if (badCricketCard) {
    badCricketCard.addEventListener("click", () => {

        cricketScreen.classList.remove("visible");

        setTimeout(() => {
            badCricketScreen.classList.add("visible");
        }, 300);

    });
}


/* UPDATE PIN */

function updateBadCricketPin() {

    const dots =
        badCricketPinDisplay.querySelectorAll("span");

    dots.forEach((dot, index) => {

        dot.textContent =
            index < badCricketPin.length ? "●" : "○";

    });

}


/* NUMBER PAD */

if (badCricketScreen) {

    badCricketScreen
        .querySelectorAll("[data-number]")
        .forEach(button => {

            button.addEventListener("click", () => {

                if (badCricketPin.length < 4) {

                    badCricketPin += button.dataset.number;

                    updateBadCricketPin();

                    badCricketWrongCode.classList.remove("show");

                }

            });

        });


    /* DELETE */

    badCricketScreen
        .querySelector('[data-action="clear"]')
        .addEventListener("click", () => {

            badCricketPin =
                badCricketPin.slice(0, -1);

            updateBadCricketPin();

            badCricketWrongCode.classList.remove("show");

        });


    /* SUBMIT */

    badCricketScreen
        .querySelector('[data-action="submit"]')
        .addEventListener("click", () => {

            if (badCricketPin === BAD_CRICKET_PASSWORD) {

                badCricketWrongCode.classList.remove("show");

                badCricketLock.classList.add("hide");

                setTimeout(() => {

                    badCricketAccess.classList.add("show");

                }, 450);

                setTimeout(() => {

                    badCricketAccess.classList.remove("show");

                }, 1800);

                setTimeout(() => {

                    badCricketLock.style.display = "none";

                    badCricketLetter.classList.add("show");

                }, 2300);

            }

            else {

                badCricketWrongCode.classList.add("show");

                badCricketLock.classList.remove("shake");

                void badCricketLock.offsetWidth;

                badCricketLock.classList.add("shake");

                badCricketPin = "";

                updateBadCricketPin();

            }

        });

}


/* BACK TO CRICKET CORNER */

if (badCricketBack) {
    badCricketBack.addEventListener("click", () => {

        badCricketScreen.classList.remove("visible");

        setTimeout(() => {
            cricketScreen.classList.add("visible");
        }, 300);

    });
}
/* =========================
   GOOD CRICKET CARD
========================= */

const goodCricketCard =
    document.querySelector('[data-card="goodcricket"]');

const goodCricketScreen =
    document.getElementById("goodCricketScreen");

const goodCricketBack =
    document.getElementById("goodCricketBack");

const goodCricketLock =
    document.getElementById("goodCricketLock");

const goodCricketAccess =
    document.getElementById("goodCricketAccess");

const goodCricketLetter =
    document.getElementById("goodCricketLetter");

const goodCricketPinDisplay =
    document.getElementById("goodCricketPinDisplay");

const goodCricketWrongCode =
    document.getElementById("goodCricketWrongCode");

const GOOD_CRICKET_PASSWORD = "8888";

let goodCricketPin = "";


/* OPEN GOOD CRICKET CARD */

if (goodCricketCard) {

    goodCricketCard.addEventListener("click", () => {

        cricketScreen.classList.remove("visible");

        setTimeout(() => {

            goodCricketScreen.classList.add("visible");

        }, 300);

    });

}


/* UPDATE PIN */

function updateGoodCricketPin() {

    const dots =
        goodCricketPinDisplay.querySelectorAll("span");

    dots.forEach((dot, index) => {

        dot.textContent =
            index < goodCricketPin.length ? "●" : "○";

    });

}


/* NUMBER PAD */

if (goodCricketScreen) {

    goodCricketScreen
        .querySelectorAll("[data-number]")
        .forEach(button => {

            button.addEventListener("click", () => {

                if (goodCricketPin.length < 4) {

                    goodCricketPin += button.dataset.number;

                    updateGoodCricketPin();

                    goodCricketWrongCode.classList.remove("show");

                }

            });

        });


    /* DELETE */

    goodCricketScreen
        .querySelector('[data-action="clear"]')
        .addEventListener("click", () => {

            goodCricketPin =
                goodCricketPin.slice(0, -1);

            updateGoodCricketPin();

            goodCricketWrongCode.classList.remove("show");

        });


    /* SUBMIT */

    goodCricketScreen
        .querySelector('[data-action="submit"]')
        .addEventListener("click", () => {

            if (goodCricketPin === GOOD_CRICKET_PASSWORD) {

                goodCricketWrongCode.classList.remove("show");

                goodCricketLock.classList.add("hide");

                setTimeout(() => {

                    goodCricketAccess.classList.add("show");

                }, 450);

                setTimeout(() => {

                    goodCricketAccess.classList.remove("show");

                }, 1800);

                setTimeout(() => {

                    goodCricketLock.style.display = "none";

                    goodCricketLetter.classList.add("show");

                }, 2300);

            }

            else {

                goodCricketWrongCode.classList.add("show");

                goodCricketLock.classList.remove("shake");

                void goodCricketLock.offsetWidth;

                goodCricketLock.classList.add("shake");

                goodCricketPin = "";

                updateGoodCricketPin();

            }

        });

}


/* BACK TO CRICKET CORNER */

if (goodCricketBack) {

    goodCricketBack.addEventListener("click", () => {

        goodCricketScreen.classList.remove("visible");

        setTimeout(() => {

            cricketScreen.classList.add("visible");

        }, 300);

    });

}
/* =========================
   FAN CHANT
========================= */

const fanChantCard =
    document.getElementById("fanChantCard");

const fanChantScreen =
    document.getElementById("fanChantScreen");

const fanChantBack =
    document.getElementById("fanChantBack");

const playChantButton =
    document.getElementById("playChantButton");

const fanChantAudio =
    document.getElementById("fanChantAudio");

const chantStatus =
    document.getElementById("chantStatus");

const stadiumCrowd =
    document.getElementById("stadiumCrowd");


/* OPEN FAN CHANT */

if (fanChantCard) {

    fanChantCard.addEventListener("click", () => {

        cricketScreen.classList.remove("visible");

        setTimeout(() => {

            fanChantScreen.classList.add("visible");

        }, 300);

    });

}


/* PLAY / PAUSE CHANT */

if (playChantButton && fanChantAudio) {

    playChantButton.addEventListener("click", () => {

        if (fanChantAudio.paused) {

            fanChantAudio.play();

            playChantButton.textContent = "❚❚ PAUSE THE CROWD";

            chantStatus.textContent =
                "SEE??? they know what's up 📣";

            stadiumCrowd.classList.add("cheering");

        }

        else {

            fanChantAudio.pause();

            playChantButton.textContent = "▶ PLAY THE CROWD";

            chantStatus.textContent =
                "the crowd is waiting ♡";

            stadiumCrowd.classList.remove("cheering");

        }

    });


    fanChantAudio.addEventListener("ended", () => {

        playChantButton.textContent =
            "▶ PLAY IT AGAIN";

        chantStatus.textContent =
            "exactly. point proven. 🏏";

        stadiumCrowd.classList.remove("cheering");

    });

}


/* BACK */

if (fanChantBack) {

    fanChantBack.addEventListener("click", () => {

        fanChantAudio.pause();

        fanChantAudio.currentTime = 0;

        stadiumCrowd.classList.remove("cheering");

        playChantButton.textContent =
            "▶ PLAY THE CROWD";

        fanChantScreen.classList.remove("visible");

        setTimeout(() => {

            cricketScreen.classList.add("visible");

        }, 300);

    });

}
/* =========================
   MEMORY WALL NAVIGATION
========================= */

const memoriesButton =
    document.querySelector('[data-room="memories"]');

const memoriesScreen =
    document.getElementById("memoriesScreen");

const memoriesBack =
    document.getElementById("memoriesBack");


if (memoriesButton) {

    memoriesButton.addEventListener("click", () => {

        houseScreen.classList.remove("visible");

        setTimeout(() => {

            memoriesScreen.classList.add("visible");

        }, 300);

    });

}


if (memoriesBack) {

    memoriesBack.addEventListener("click", () => {

        memoriesScreen.classList.remove("visible");

        setTimeout(() => {

            houseScreen.classList.add("visible");

        }, 300);

    });

}


/* =========================
   REMEMBER US
========================= */

const rememberUsCard =
    document.querySelector('[data-card="rememberus"]');

const rememberUsScreen =
    document.getElementById("rememberUsScreen");

const rememberUsBack =
    document.getElementById("rememberUsBack");

const rememberUsLock =
    document.getElementById("rememberUsLock");

const rememberUsAccess =
    document.getElementById("rememberUsAccess");

const rememberUsGallery =
    document.getElementById("rememberUsGallery");

const rememberUsPinDisplay =
    document.getElementById("rememberUsPinDisplay");

const rememberUsWrongCode =
    document.getElementById("rememberUsWrongCode");

const REMEMBER_US_PASSWORD = "9382";

let rememberUsPin = "";


/* OPEN */

if (rememberUsCard) {

    rememberUsCard.addEventListener("click", () => {

        memoriesScreen.classList.remove("visible");

        setTimeout(() => {

            rememberUsScreen.classList.add("visible");

        }, 300);

    });

}


/* UPDATE PIN */

function updateRememberUsPin() {

    const dots =
        rememberUsPinDisplay.querySelectorAll("span");

    dots.forEach((dot, index) => {

        dot.textContent =
            index < rememberUsPin.length ? "●" : "○";

    });

}


/* NUMBERS */

if (rememberUsScreen) {

    rememberUsScreen
        .querySelectorAll("[data-number]")
        .forEach(button => {

            button.addEventListener("click", () => {

                if (rememberUsPin.length < 4) {

                    rememberUsPin +=
                        button.dataset.number;

                    updateRememberUsPin();

                    rememberUsWrongCode
                        .classList.remove("show");

                }

            });

        });


    /* DELETE */

    rememberUsScreen
        .querySelector('[data-action="clear"]')
        .addEventListener("click", () => {

            rememberUsPin =
                rememberUsPin.slice(0, -1);

            updateRememberUsPin();

        });


    /* SUBMIT */

    rememberUsScreen
        .querySelector('[data-action="submit"]')
        .addEventListener("click", () => {

            if (
                rememberUsPin ===
                REMEMBER_US_PASSWORD
            ) {

                rememberUsWrongCode
                    .classList.remove("show");

                rememberUsLock
                    .classList.add("hide");


                setTimeout(() => {

                    rememberUsAccess
                        .classList.add("show");

                }, 450);


                setTimeout(() => {

                    rememberUsAccess
                        .classList.remove("show");

                }, 1800);


                setTimeout(() => {

                    rememberUsLock.style.display =
                        "none";

                    rememberUsGallery
                        .classList.add("show");

                }, 2300);

            }

            else {

                rememberUsWrongCode
                    .classList.add("show");

                rememberUsLock
                    .classList.remove("shake");

                void rememberUsLock.offsetWidth;

                rememberUsLock
                    .classList.add("shake");

                rememberUsPin = "";

                updateRememberUsPin();

            }

        });

}


/* BACK */

if (rememberUsBack) {

    rememberUsBack.addEventListener("click", () => {

        rememberUsScreen.classList.remove("visible");

        setTimeout(() => {

            memoriesScreen.classList.add("visible");

        }, 300);

    });

}


/* =========================
   PHOTO POPUP
========================= */

const polaroids =
    document.querySelectorAll(".polaroid");

const photoPopup =
    document.getElementById("photoPopup");

const popupImage =
    document.getElementById("popupImage");

const closePhoto =
    document.getElementById("closePhoto");


polaroids.forEach(polaroid => {

    polaroid.addEventListener("click", () => {

        const image =
            polaroid.querySelector("img");

        popupImage.src = image.src;

        photoPopup.classList.add("show");

    });

});


if (closePhoto) {

    closePhoto.addEventListener("click", () => {

        photoPopup.classList.remove("show");

    });

}


if (photoPopup) {

    photoPopup.addEventListener("click", event => {

        if (event.target === photoPopup) {

            photoPopup.classList.remove("show");

        }

    });

}
/* =========================
   COMFORT CORNER NAVIGATION
========================= */

const comfortButton =
    document.querySelector('[data-room="comfort"]');

const comfortScreen =
    document.getElementById("comfortScreen");

const comfortBack =
    document.getElementById("comfortBack");


if (comfortButton) {

    comfortButton.addEventListener("click", () => {

        houseScreen.classList.remove("visible");

        setTimeout(() => {

            comfortScreen.classList.add("visible");

        }, 300);

    });

}


if (comfortBack) {

    comfortBack.addEventListener("click", () => {

        comfortScreen.classList.remove("visible");

        setTimeout(() => {

            houseScreen.classList.add("visible");

        }, 300);

    });

}


/* =========================
   10 THINGS I LOVE ABOUT YOU
========================= */

const loveListCard =
    document.getElementById("loveListCard");

const loveListScreen =
    document.getElementById("loveListScreen");

const loveListBack =
    document.getElementById("loveListBack");

const loveNumber =
    document.getElementById("loveNumber");

const loveText =
    document.getElementById("loveText");

const nextLoveButton =
    document.getElementById("nextLoveButton");

const loveCard =
    document.getElementById("loveCard");

const loveEnding =
    document.getElementById("loveEnding");


const loveThings = [

    "your amazing smile which is the most genuine thing I have ever seen",

    ".  you hot aahhh shoulders which take my breath away",

    "Your fluffiest hairrr",

    "The cute gap between your teeth",

    "your sweat that stays on me reminding me who I belong to",

    "the way u respect all girls like u respect me",

    "the literal fact that you are a cricket player",

    "the way u treat me like a princess",

    "you being the stupidest and funniest person I know",

    "you.. my best friend"

];

let loveIndex = 0;


/* OPEN */

if (loveListCard) {

    loveListCard.addEventListener("click", () => {

        comfortScreen.classList.remove("visible");

        setTimeout(() => {

            loveListScreen.classList.add("visible");

        }, 300);

    });

}


/* NEXT */

if (nextLoveButton) {

    nextLoveButton.addEventListener("click", () => {

        loveCard.classList.add("change");

        setTimeout(() => {

            loveIndex++;

            if (loveIndex >= loveThings.length) {

                loveIndex = 0;

                loveEnding.classList.add("show");

                nextLoveButton.textContent =
                    "start again ♡";

            }

            else {

                loveEnding.classList.remove("show");

                nextLoveButton.textContent =
                    loveIndex === loveThings.length - 1
                    ? "one last one ♡"
                    : "next ♡";

            }

            loveNumber.textContent =
                (loveIndex + 1) + " / 10";

            loveText.textContent =
                loveThings[loveIndex];

            loveCard.classList.remove("change");

        }, 300);

    });

}


/* BACK */

if (loveListBack) {

    loveListBack.addEventListener("click", () => {

        loveListScreen.classList.remove("visible");

        setTimeout(() => {

            comfortScreen.classList.add("visible");

        }, 300);

    });

}
/* =========================
   EMERGENCY ME
========================= */

const emergencyCard =
    document.getElementById("emergencyCard");

const emergencyMeScreen =
    document.getElementById("emergencyMeScreen");

const emergencyMeBack =
    document.getElementById("emergencyMeBack");

const emergencyMessageBox =
    document.getElementById("emergencyMessageBox");

const emergencyMessageIcon =
    document.getElementById("emergencyMessageIcon");

const emergencyMessageTitle =
    document.getElementById("emergencyMessageTitle");

const emergencyMessageText =
    document.getElementById("emergencyMessageText");

const emergencyClose =
    document.getElementById("emergencyClose");

const emergencyExtraButton =
    document.getElementById("emergencyExtraButton");


/* OPEN EMERGENCY ME */

if (emergencyCard) {

    emergencyCard.addEventListener("click", () => {

        comfortScreen.classList.remove("visible");

        setTimeout(() => {

            emergencyMeScreen.classList.add("visible");

        }, 300);

    });

}


/* BACK */

if (emergencyMeBack) {

    emergencyMeBack.addEventListener("click", () => {

        emergencyMessageBox.classList.remove("show");

        emergencyMeScreen.classList.remove("visible");

        setTimeout(() => {

            comfortScreen.classList.add("visible");

        }, 300);

    });

}


/* DAD JOKES */

const dadJokes = [

    "Why don't eggs tell jokes? Because they'd crack each other up.",

    "What do you call fake spaghetti? An impasta.",

    "Why did the bicycle fall over? Because it was two tired.",

    "What do you call cheese that isn't yours? Nacho cheese.",

    "Why don't skeletons fight each other? They don't have the guts.",

    "What did one wall say to the other wall? I'll meet you at the corner.",

    "Why did the maths book look sad? Because it had too many problems.",

    "What kind of shoes do ninjas wear? Sneakers."

];


/* DISTRACTIONS */

const distractions = [

    "Go drink some water. Yes rn. This website is judging u.",

    "Go find the ugliest photo of me in your gallery 😭",

    "Open our Memory Wall and pick your favourite picture of us.",

    "Hug your bat. I am being completely serious. Go hug her.",

    "Look around and name five things u can see.",

    "Text me the most random thought currently inside your brain.",

    "Get up, stretch for ten seconds and come back.",

    "Go find a photo of us that u completely forgot existed."

];


/* SHOW MESSAGE */

function showEmergencyMessage(
    icon,
    title,
    text,
    buttonText = ""
) {

    emergencyMessageIcon.textContent = icon;

    emergencyMessageTitle.textContent = title;

    emergencyMessageText.textContent = text;


    emergencyExtraButton.classList.remove("show");

    emergencyExtraButton.onclick = null;


    if (buttonText) {

        emergencyExtraButton.textContent =
            buttonText;

        emergencyExtraButton.classList.add("show");

    }


    emergencyMessageBox.classList.add("show");

}


/* BUTTONS */

document
    .querySelectorAll("[data-emergency]")
    .forEach(button => {

        button.addEventListener("click", () => {

            const type =
                button.dataset.emergency;


            /* 1 — REASSURANCE */

            if (type === "reassurance") {

                showEmergencyMessage(

                    "♡",

                    "I'm right here.",

                    "heyy baby it's ok I am here... I love u soo much... u r the smartest most handsome guy I have ever seen... don't think about what others tell u... to me u are perfect"

                );

            }


            /* 2 — BRAIN WON'T SHUT UP */

            if (type === "brain") {

                showEmergencyMessage(

                    "☁️",

                    "One thing at a time.",

                    "okok now calm down drink water and relax... breath... u don't need to solve everything right now... everything can wait... we'll sort it out together... call me"

                );

            }


            /* 3 — NOT GOOD ENOUGH */

            if (type === "enough") {

                showEmergencyMessage(

                    "✦",

                    "Excuse me???",

                    "YOU ARE MORE THAN ENOUGH... u are literally soo special to me... u are the best boyfriend a girl can ever ask for... there is nothing more a girl could ever want... u are literally sooo handsome and I loveee your smeellll and everything about u and U ARE THE BEST CRICKETER IN THE WHOLE WORLD TO MEE"

                );

            }


            /* 4 — I NEED YOU RN */

            if (type === "need") {

                showEmergencyMessage(

                    "🧸",

                    "Then come get me.",

                    "text me. call me. send me literally one \".\" if u don't know what to say. u don't have to explain anything. just come to me ♡"

                );

            }


            /* 5 — DISTRACT ME */

            if (type === "distract") {

                const randomDistraction =
                    distractions[
                        Math.floor(
                            Math.random() *
                            distractions.length
                        )
                    ];

                showEmergencyMessage(

                    "🎀",

                    "Okay. Distraction mission.",

                    randomDistraction,

                    "give me another one"

                );


                emergencyExtraButton.onclick = () => {

                    const next =
                        distractions[
                            Math.floor(
                                Math.random() *
                                distractions.length
                            )
                        ];

                    emergencyMessageText.textContent =
                        next;

                };

            }


            /* 6 — TELL ME YOU LOVE ME */

            if (type === "love") {

                showEmergencyMessage(

                    "💗",

                    "I LOVE YOUUUUUUU",

                    "I LOVEE U SOO MUCH SQUIRRELLL ♡♡♡♡♡♡♡♡♡♡\n\nlike an absolutely ridiculous amount. more than this tiny website button could ever fit."

                );

            }


            /* 7 — VIRTUAL HUG */

            if (type === "hug") {

                showEmergencyMessage(

                    "🫂",

                    "Emergency hug delivered.",

                    "🧸 ♡ squeezing u very very very tight rn ♡ 🧸\n\nNo expiration date. Keep it for as long as u need.",

                    "I NEED A BIGGER ONE"

                );


                emergencyExtraButton.onclick = () => {

                    emergencyMessageBox
                        .classList.remove("show");

                    emergencyMeScreen
                        .classList.remove("visible");

                    setTimeout(() => {

                        letterboxScreen
                            .classList.add("visible");

                    }, 300);

                };

            }


            /* 8 — MAKE ME SMILE */

            if (type === "smile") {

                const joke =
                    dadJokes[
                        Math.floor(
                            Math.random() *
                            dadJokes.length
                        )
                    ];

                showEmergencyMessage(

                    "☀️",

                    "Prepare for comedy.",

                    joke,

                    "another terrible joke"

                );


                emergencyExtraButton.onclick = () => {

                    const nextJoke =
                        dadJokes[
                            Math.floor(
                                Math.random() *
                                dadJokes.length
                            )
                        ];

                    emergencyMessageText.textContent =
                        nextJoke;

                };

            }


            /* 9 — JUST NEED YOU */

            if (type === "justyou") {

                showEmergencyMessage(

                    "♡",

                    "Okay then. No website.",

                    "Come talk to me. ♡\n\nCall me. Text me. Send me a dot. Send me a random sticker. I don't care. You don't have to know what to say.",

                    "GO TEXT YOUR GIRLFRIEND →"

                );


                emergencyExtraButton.onclick = () => {

                    emergencyMessageText.textContent =
                        "YES. GO. I'll be waiting ♡";

                    emergencyExtraButton
                        .classList.remove("show");

                };

            }

        });

    });


/* CLOSE POPUP */

if (emergencyClose) {

    emergencyClose.addEventListener("click", () => {

        emergencyMessageBox
            .classList.remove("show");

    });

}
/* =========================
   SECRET DRAWER
========================= */

const secretButton =
    document.querySelector('[data-room="secret"]');

const secretScreen =
    document.getElementById("secretScreen");

const secretBack =
    document.getElementById("secretBack");

const secretContent =
    document.querySelector(".secret-content");

const secretPinDisplay =
    document.getElementById("secretPinDisplay");

const secretWrongCode =
    document.getElementById("secretWrongCode");

const secretFound =
    document.getElementById("secretFound");

const openSecretButton =
    document.getElementById("openSecretButton");

const secretVideoSection =
    document.getElementById("secretVideoSection");


const SECRET_PASSWORD = "0307";

let secretPin = "";


/* OPEN SECRET DRAWER */

if (secretButton) {

    secretButton.addEventListener("click", () => {

        houseScreen.classList.remove("visible");

        setTimeout(() => {

            secretScreen.classList.add("visible");

        }, 300);

    });

}


/* UPDATE PIN */

function updateSecretPin() {

    const dots =
        secretPinDisplay.querySelectorAll("span");

    dots.forEach((dot, index) => {

        dot.textContent =
            index < secretPin.length ? "●" : "○";

    });

}


/* NUMBERS */

if (secretScreen) {

    secretScreen
        .querySelectorAll("[data-number]")
        .forEach(button => {

            button.addEventListener("click", () => {

                if (secretPin.length < 4) {

                    secretPin +=
                        button.dataset.number;

                    updateSecretPin();

                    secretWrongCode
                        .classList.remove("show");

                }

            });

        });


    /* DELETE */

    secretScreen
        .querySelector('[data-action="clear"]')
        .addEventListener("click", () => {

            secretPin =
                secretPin.slice(0, -1);

            updateSecretPin();

            secretWrongCode
                .classList.remove("show");

        });


    /* SUBMIT */

    secretScreen
        .querySelector('[data-action="submit"]')
        .addEventListener("click", () => {

            if (secretPin === SECRET_PASSWORD) {

                secretWrongCode
                    .classList.remove("show");

                secretContent.style.opacity = "0";

                secretContent.style.pointerEvents =
                    "none";


                setTimeout(() => {

                    secretContent.style.display =
                        "none";

                    secretFound
                        .classList.add("show");

                }, 500);

            }

            else {

                secretWrongCode
                    .classList.add("show");

                secretContent
                    .classList.remove("shake");

                void secretContent.offsetWidth;

                secretContent
                    .classList.add("shake");

                secretPin = "";

                updateSecretPin();

            }

        });

}


/* OPEN THE SECRET */

if (openSecretButton) {

    openSecretButton.addEventListener("click", () => {

        secretFound.classList.remove("show");

        setTimeout(() => {

            secretVideoSection
                .classList.add("show");

        }, 400);

    });

}


/* BACK */

if (secretBack) {

    secretBack.addEventListener("click", () => {

        secretScreen.classList.remove("visible");

        setTimeout(() => {

            houseScreen.classList.add("visible");

        }, 300);

    });

}