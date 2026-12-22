/* =========================================================
   BIRTHDAY SCRAPBOOK — FINAL SCRIPT
   ========================================================= */

   const $ = (selector) => document.querySelector(selector);
   const $$ = (selector) => [...document.querySelectorAll(selector)];
   
   
   /* =========================================================
      BASIC ELEMENTS
      ========================================================= */
   
   const welcomeScreen = $("#welcomeScreen");
   const mainSite = $("#mainSite");
   
   const yesBtn = $("#yesBtn");
   const noBtn = $("#noBtn");
   
   const noMessage = $("#noMessage");
   const noBackBtn = $("#noBackBtn");
   const noTryAgainBtn = $("#noTryAgainBtn");
   
   const giftModal = $("#giftModal");
   const closeModal = $("#closeModal");
   const modalBackdrop = giftModal?.querySelector(".modal-backdrop");
   
   const modalArt = $("#modalArt");
   const modalLabel = $("#modalLabel");
   const modalTitle = $("#modalTitle");
   const modalText = $("#modalText");
   const modalAction = $("#modalAction");
   
   const giftCards = $$(".gift-card");
   
   const birthdaySong = $("#birthdaySong");
   const musicButton = $("#musicButton");
   const musicProgress = $("#musicProgress");
   const musicCurrent = $("#musicCurrent");
   const musicDuration = $("#musicDuration");
   
   const birthdaySection = $("#birthday");
   const cake = $("#cake");
   const growCakeBtn = $("#growCakeBtn");
   const blowCandlesBtn = $("#blowCandlesBtn");
   const cakeCandles = $("#cakeCandles");
   
   const letterButton = $("#letterButton");
   const letterContent = $("#letterContent");
   
   const confettiContainer = $("#confettiContainer");
   
   const daysEl = $("#days");
   const hoursEl = $("#hours");
   const minutesEl = $("#minutes");
   const secondsEl = $("#seconds");
   
   const progressDay = $("#progressDay");
   const progressFill = $(".progress-fill");
   
   
   /* =========================================================
      DATE HELPERS
      ========================================================= */
   
   const BIRTHDAY_YEAR = 2026;
   const BIRTHDAY_MONTH = 11; // December = 11
   const BIRTHDAY_DAY = 28;
   
   function getToday() {
     return new Date();
   }
   
   function isBirthday() {
     const now = getToday();
   
     return (
       now.getFullYear() === BIRTHDAY_YEAR &&
       now.getMonth() === BIRTHDAY_MONTH &&
       now.getDate() === BIRTHDAY_DAY
     );
   }
   
   function getBirthdayDate() {
     return new Date(
       BIRTHDAY_YEAR,
       BIRTHDAY_MONTH,
       BIRTHDAY_DAY,
       0,
       0,
       0
     );
   }
   
   
   /* =========================================================
      DAILY GIFT UNLOCK
      Dec 22 = Gift 1
      Dec 23 = Gift 2
      ...
      Dec 28 = all 17
      ========================================================= */
   
   function getUnlockedGiftNumber() {
     const now = getToday();
   
     if (now.getFullYear() !== BIRTHDAY_YEAR) {
       return 0;
     }
   
     if (now.getMonth() !== BIRTHDAY_MONTH) {
       return 0;
     }
   
     const day = now.getDate();
   
     if (day < 22) {
       return 0;
     }
   
     if (day >= 28) {
       return 17;
     }
   
     return Math.min(day - 21, 7);
   }
   
   
   /* =========================================================
      OPENING SCREEN
      ========================================================= */
   
   yesBtn?.addEventListener("click", () => {
     welcomeScreen?.classList.add("hidden");
     mainSite?.classList.remove("hidden");
   
     document.body.classList.add("site-opened");
   
     window.scrollTo({
       top: 0,
       behavior: "smooth"
     });
   
     updateEverything();
   });
   
   
   /* =========================================================
      NO BUTTON
      ========================================================= */
   
   noBtn?.addEventListener("click", () => {
     openModal(noMessage);
   });
   
   noBackBtn?.addEventListener("click", () => {
     closeModalElement(noMessage);
   });
   
   noTryAgainBtn?.addEventListener("click", () => {
     closeModalElement(noMessage);
   
     mainSite?.classList.add("hidden");
     welcomeScreen?.classList.remove("hidden");
   
     window.scrollTo({
       top: 0,
       behavior: "smooth"
     });
   });
   
   
   /* =========================================================
      MODAL SYSTEM
      ========================================================= */
   
   function openModal(modal) {
     if (!modal) return;
   
     modal.classList.add("active");
     modal.setAttribute("aria-hidden", "false");
   
     document.body.style.overflow = "hidden";
   }
   
   function closeModalElement(modal) {
     if (!modal) return;
   
     modal.classList.remove("active");
     modal.setAttribute("aria-hidden", "true");
   
     if (!document.querySelector(".modal.active")) {
       document.body.style.overflow = "";
     }
   }
   
   function closeGiftModal() {
     closeModalElement(giftModal);
   }
   
   closeModal?.addEventListener("click", closeGiftModal);
   
   modalBackdrop?.addEventListener("click", closeGiftModal);
   
   noMessage?.querySelector(".modal-backdrop")?.addEventListener("click", () => {
     closeModalElement(noMessage);
   });
   
   document.addEventListener("keydown", (event) => {
     if (event.key !== "Escape") return;
   
     closeModalElement(giftModal);
     closeModalElement(noMessage);
   });
   
   
   /* =========================================================
      GIFT DATA
      EVERY GIFT HAS A DIFFERENT MESSAGE
      ========================================================= */
   
   const giftData = {
   
     1: {
       art: "assets/chocolate.png",
       label: "little sweet start 🍫",
       title: "something sweet for my motii",
       text: `
         <p>
           journey ka first gift obviously kuch sweet hona chahiye tha.
         </p>
         <p>
           ek chhoti si chocolate, kyunki aap already
           kaafi sweet ho... toh competition tough hai. 🥺
         </p>
       `
     },
   
     2: {
       art: "assets/teddy-plush.png",
       label: "tiny cuddle 🧸",
       title: "a little soft friend",
       text: `
         <p>
           ye raha ek tiny sa cuddle buddy.
         </p>
         <p>
           jab bhi din thoda boring lage,
           isse dekh lena aur yaad rakhna ki
           aaj ka gift specially aapke liye tha. 🎀
         </p>
       `
     },
   
     3: {
       art: "assets/flowers.png",
       label: "pretty little thing 🌷",
       title: "flowers for my flower",
       text: `
         <p>
           kuch flowers aise hote hain jo bas room pretty karte hain.
         </p>
         <p>
           aur kuch log aise hote hain jo poora mood pretty kar dete hain.
           you know which one you are. ♡
         </p>
       `
     },
   
     4: {
       art: "assets/envelope.png",
       label: "birthday only 💌",
       title: "a letter waiting for you",
       text: `
         <p>
           ye wala gift thoda special hai.
         </p>
         <p>
           isko jaldi open karne ki koshish mat karna,
           proper birthday ka wait karna padega, bebu. 🥺
         </p>
       `
     },
   
     5: {
       art: "assets/bracelet.png",
       label: "tiny sparkle ✨",
       title: "something little to keep",
       text: `
         <p>
           ek chhoti si cheez,
           but ek cute little reminder.
         </p>
         <p>
           kuch gifts size mein chhote hote hain,
           par feeling mein bilkul nahi. 🎀
         </p>
       `
     },
   
     6: {
       art: "assets/cookies.png",
       label: "snack time 🍪",
       title: "cookie break!",
       text: `
         <p>
           important announcement:
           cute people require cookies.
         </p>
         <p>
           therefore, today's gift is officially approved
           by the imaginary birthday committee. 😭🍪
         </p>
       `
     },
   
     7: {
       art: "assets/drink.png",
       label: "sip sip 🥤",
       title: "a tiny refreshment",
       text: `
         <p>
           thoda break lo, sip karo,
           aur aaj ka little surprise enjoy karo.
         </p>
         <p>
           journey abhi khatam nahi hui...
           actually abhi toh fun start hua hai. 🎀
         </p>
       `
     },
   
     8: {
       art: "assets/teddy-plush.png",
       label: "another tiny friend 🧸",
       title: "okay one more cuddle",
       text: `
         <p>
           ek teddy already tha...
           lekin apparently ek aur chahiye tha.
         </p>
         <p>
           so here we are.
           no questions. just teddy. 🧸
         </p>
       `
     },
   
     9: {
       art: "assets/song-player.png",
       label: "press play 🎵",
       title: "our little soundtrack",
       text: `
         <p>
           kuch feelings ko words ki zarurat nahi hoti.
         </p>
         <p>
           kabhi kabhi ek song hi kaafi hota hai.
           headphones ready? 🎧
         </p>
       `
     },
   
     10: {
       art: "assets/heart-box.png",
       label: "ten tiny things 💗",
       title: "10 little reasons",
       text: `
         <p>
           reason number 1: aapki smile.
         </p>
         <p>
           reason number 2 se 10 tak...
           honestly, page khatam ho jayega.
           toh bas itna samajh lo:
           <strong>there are many.</strong> ♡
         </p>
       `
     },
   
     11: {
       art: "assets/magic-star-jar.png",
       label: "tiny wishes ✦",
       title: "a jar full of stars",
       text: `
         <p>
           har little star ek wish samajh lo.
         </p>
         <p>
           aur meri wish simple hai:
           aap hamesha khush raho,
           smile karti raho,
           aur apne dreams chase karti raho. ✨
         </p>
       `
     },
   
     12: {
       art: "assets/cupcake.png",
       label: "almost birthday 🧁",
       title: "one tiny birthday bite",
       text: `
         <p>
           okay bebu...
           ab birthday bilkul paas aa gaya.
         </p>
         <p>
           cupcake bhi ready,
           excitement bhi ready,
           bas birthday ka wait hai. 🥺
         </p>
       `
     },
   
     13: {
       art: "assets/heart-box.png",
       label: "from the heart 💗",
       title: "a little heart box",
       text: `
         <p>
           is gift ka naam hi kaafi hai.
         </p>
         <p>
           bas ek reminder:
           aap bohot special ho,
           aur ye little scrapbook bhi
           aapke liye hi hai. ♡
         </p>
       `
     },
   
     14: {
       art: "assets/teddy-plush.png",
       label: "extra fluffy 🧸",
       title: "the giant cuddle",
       text: `
         <p>
           chhota teddy enough nahi tha.
         </p>
         <p>
           isliye ek aur fluffy surprise.
           because apparently
           birthday week mein teddy ki limit nahi hoti. 😭
         </p>
       `
     },
   
     15: {
       art: "assets/gift-box.png",
       label: "little treasure 🎀",
       title: "something hidden",
       text: `
         <p>
           har good scrapbook mein
           ek mystery gift hona chahiye.
         </p>
         <p>
           toh ye raha aapka little treasure.
           bas imagine karo andar kya hai. 👀🎁
         </p>
       `
     },
   
     16: {
       art: "assets/kitty-heart.png",
       label: "almost there 🥺",
       title: "just one more sleep",
       text: `
         <p>
           bassss thoda sa aur wait.
         </p>
         <p>
           candles ready,
           balloons ready,
           cake ready...
           aur birthday girl? hopefully ready. 🎀
         </p>
       `
     },
   
     17: {
       art: "assets/gift-box.png",
       label: "the final little gift 🎁",
       title: "welcome to 17",
       text: `
         <p>
           17 little gifts,
           17 little moments,
           aur ek very special birthday.
         </p>
         <p>
           ab asli finale ke liye
           birthday section mein jaana hai. 🎂✨
         </p>
       `
     }
   
   };
   
   
   /* =========================================================
      LOCKED GIFT MESSAGE
      DIFFERENT BY GIFT
      ========================================================= */
   
   const lockedMessages = {
   
     1: "arre bebu 😭 abhi pehla gift bhi unlock nahi hua... thoda wait karo 🎀",
   
     2: "ye wala teddy bhaag ke nahi jaa raha 🧸 abhi wait karo bebu 🥺",
   
     3: "flowers ko bhi birthday week ka patience sikhna padega 🌷 thoda wait karo.",
   
     4: "ye letter toh birthday wale din hi khulega 💌 abhi nahi babu 🥺",
   
     5: "sparkle thoda baad mein milega ✨ patience rakho meri motii.",
   
     6: "cookies dekh ke turant nahi milengi 😭🍪 thoda wait karo.",
   
     7: "drink ready hai bebu 🥤 bas unlock hone ka wait hai.",
   
     8: "ek aur teddy ke liye itni jaldi? 😭🧸 wait karo.",
   
     9: "song tab chalega jab uska little moment aayega 🎵 abhi nahi.",
   
     10: "10 reasons ke liye thoda patience chahiye madam 😌💗",
   
     11: "stars ko abhi jar mein rehne do ✦ birthday journey follow karo.",
   
     12: "cupcake ko abhi touch nahi karna 🧁 almost there bebu.",
   
     13: "heart box locked hai babu 💗 birthday journey continue karo.",
   
     14: "giant teddy ko bhi thoda dramatic entrance chahiye 🧸 wait karo.",
   
     15: "mystery treasure abhi secret hai 👀🎁 thoda aur wait.",
   
     16: "bas thoda sa aur... 🥺 almost there.",
   
     17: "final gift ke liye final chapter ka wait karo 🎂🎀"
   };
   
   
   /* =========================================================
      OPEN GIFT
      ========================================================= */
   
   function giftIsLocked(number) {
   
     if (number === 4) {
       return !isBirthday();
     }
   
     return number > getUnlockedGiftNumber();
   }
   
   
   function showLockedGift(number) {
   
     const message =
       lockedMessages[number] ||
       "abhi wait karo bebu 🥺🎀";
   
     modalArt.innerHTML = `
       <img src="assets/gift-box.png" alt="">
     `;
   
     modalLabel.textContent = "not yet, bebu 🥺";
   
     modalTitle.textContent = "abhi wait karo 🎀";
   
     modalText.innerHTML = `
       <p>${message}</p>
       <p style="margin-top:12px;">
         har surprise ka apna little moment hota hai. ♡
       </p>
     `;
   
     modalAction.textContent = "theek hai babu 🥺";
   
     modalAction.onclick = closeGiftModal;
   
     openModal(giftModal);
   }
   
   
   function showUnlockedGift(number) {
   
     const gift = giftData[number];
   
     if (!gift) return;
   
     modalArt.innerHTML = `
       <img src="${gift.art}" alt="">
     `;
   
     modalLabel.textContent = gift.label;
   
     modalTitle.textContent = gift.title;
   
     modalText.innerHTML = gift.text;
   
     modalAction.textContent =
       number === 17
         ? "birthday finale →"
         : "aww okayy 🥺";
   
     modalAction.onclick = () => {
   
       closeGiftModal();
   
       if (number === 17 && isBirthday()) {
   
         setTimeout(() => {
           birthdaySection?.scrollIntoView({
             behavior: "smooth",
             block: "start"
           });
         }, 250);
   
       }
     };
   
     openModal(giftModal);
   }
   
   
   giftCards.forEach((card) => {
   
     card.addEventListener("click", () => {
   
       const number = Number(card.dataset.gift);
   
       if (!number) return;
   
       if (giftIsLocked(number)) {
         showLockedGift(number);
         return;
       }
   
       showUnlockedGift(number);
   
     });
   
   });
   
   
   /* =========================================================
      UPDATE GIFT CARDS
      ========================================================= */
   
   function updateGiftCards() {
   
     const unlocked = getUnlockedGiftNumber();
   
     giftCards.forEach((card) => {
   
       const number = Number(card.dataset.gift);
       const status = card.querySelector(".gift-status");
   
       if (!status) return;
   
       if (number === 4) {
   
         if (isBirthday()) {
   
           status.textContent = "unlocked";
           card.classList.add("unlocked");
           card.classList.remove("locked");
   
         } else {
   
           status.textContent = "birthday only";
           card.classList.add("locked");
           card.classList.remove("unlocked");
   
         }
   
         return;
       }
   
       if (number <= unlocked) {
   
         status.textContent = "unlocked";
   
         card.classList.add("unlocked");
         card.classList.remove("locked");
   
       } else {
   
         status.textContent = "locked";
   
         card.classList.add("locked");
         card.classList.remove("unlocked");
   
       }
   
     });
   }
   
   
   /* =========================================================
      COUNTDOWN
      ========================================================= */
   
   function updateCountdown() {
   
     const target = getBirthdayDate();
     const now = new Date();
   
     const difference = target - now;
   
     if (difference <= 0) {
   
       if (daysEl) daysEl.textContent = "00";
       if (hoursEl) hoursEl.textContent = "00";
       if (minutesEl) minutesEl.textContent = "00";
       if (secondsEl) secondsEl.textContent = "00";
   
       return;
     }
   
     const totalSeconds = Math.floor(difference / 1000);
   
     const days = Math.floor(totalSeconds / 86400);
     const hours = Math.floor((totalSeconds % 86400) / 3600);
     const minutes = Math.floor((totalSeconds % 3600) / 60);
     const seconds = totalSeconds % 60;
   
     if (daysEl) {
       daysEl.textContent = String(days).padStart(2, "0");
     }
   
     if (hoursEl) {
       hoursEl.textContent = String(hours).padStart(2, "0");
     }
   
     if (minutesEl) {
       minutesEl.textContent = String(minutes).padStart(2, "0");
     }
   
     if (secondsEl) {
       secondsEl.textContent = String(seconds).padStart(2, "0");
     }
   }
   
   
   /* =========================================================
      PROGRESS
      ========================================================= */
   
   function updateProgress() {
   
     const unlocked = getUnlockedGiftNumber();
   
     if (progressDay) {
       progressDay.textContent = `${unlocked} / 17`;
     }
   
     if (progressFill) {
       progressFill.style.width =
         `${(unlocked / 17) * 100}%`;
     }
   }
   
   
   /* =========================================================
      BIRTHDAY SECTION LOCK
      ========================================================= */
   
   function updateBirthdayLock() {
   
     if (!birthdaySection) return;
   
     const lockCard =
       birthdaySection.querySelector(".birthday-lock-card");
   
     const cakeArea =
       birthdaySection.querySelector(".cake-area");
   
     const balloonsArea =
       birthdaySection.querySelector(".balloons-area");
   
     const letterArea =
       birthdaySection.querySelector(".letter-area");
   
     if (isBirthday()) {
   
       birthdaySection.classList.add("birthday-unlocked");
   
       if (lockCard) {
         lockCard.classList.add("hidden");
       }
   
       cakeArea?.classList.remove("birthday-locked");
       balloonsArea?.classList.remove("birthday-locked");
       letterArea?.classList.remove("birthday-locked");
   
     } else {
   
       birthdaySection.classList.remove("birthday-unlocked");
   
       if (lockCard) {
         lockCard.classList.remove("hidden");
       }
   
       cakeArea?.classList.add("birthday-locked");
       balloonsArea?.classList.add("birthday-locked");
       letterArea?.classList.add("birthday-locked");
   
     }
   }
   
   
   /* =========================================================
      PRE-BIRTHDAY FINALE CLICK PROTECTION
      ========================================================= */
   
   function birthdayNotYet() {
   
     modalArt.innerHTML = `
       <img src="assets/cake.png"
            onerror="this.src='assets/birthday-cake-17.png'"
            alt="">
     `;
   
     modalLabel.textContent = "one more little wait 🎂";
   
     modalTitle.textContent = "abhi wait karo bebu 🥺";
   
     modalText.innerHTML = `
       <p>
         cake, candles aur 17 balloons
         birthday wale din hi milenge.
       </p>
   
       <p style="margin-top:12px;">
         abhi surprise spoil nahi karna,
         okay babu? 🎀
       </p>
     `;
   
     modalAction.textContent = "haan ji, wait karungi 🥺";
   
     modalAction.onclick = closeGiftModal;
   
     openModal(giftModal);
   }
   
   
   cake?.addEventListener("click", () => {
   
     if (!isBirthday()) {
       birthdayNotYet();
     }
   
   });
   
   
   growCakeBtn?.addEventListener("click", () => {
   
     if (!isBirthday()) {
       birthdayNotYet();
       return;
     }
   
     cake?.classList.toggle("grown");
   
   });
   
   
   /* =========================================================
      CANDLES
      ========================================================= */
   
   const candles = $$(".candle");
   
   let candlesBlown = 0;
   
   candles.forEach((candle) => {
   
     candle.addEventListener("click", () => {
   
       if (!isBirthday()) {
         birthdayNotYet();
         return;
       }
   
       if (candle.classList.contains("out")) {
         return;
       }
   
       candle.classList.add("out");
   
       candlesBlown++;
   
       if (candlesBlown >= candles.length) {
         celebrateBirthday();
       }
   
     });
   
   });
   
   
   blowCandlesBtn?.addEventListener("click", () => {
   
     if (!isBirthday()) {
       birthdayNotYet();
       return;
     }
   
     let newlyBlown = 0;
   
     candles.forEach((candle) => {
   
       if (!candle.classList.contains("out")) {
   
         candle.classList.add("out");
         newlyBlown++;
   
       }
   
     });
   
     candlesBlown += newlyBlown;
   
     if (candlesBlown >= candles.length) {
       celebrateBirthday();
     }
   
   });
   
   
   /* =========================================================
      BALLOONS
      ========================================================= */
   
   const balloons = $$(".balloon");
   
   let poppedBalloons = 0;
   
   balloons.forEach((balloon) => {
   
     balloon.addEventListener("click", () => {
   
       if (!isBirthday()) {
         birthdayNotYet();
         return;
       }
   
       if (balloon.classList.contains("popped")) {
         return;
       }
   
       balloon.classList.add("popped");
   
       poppedBalloons++;
   
       createPopParticles(balloon);
   
       if (poppedBalloons === balloons.length) {
   
         setTimeout(() => {
           createConfetti(65);
         }, 250);
   
       }
   
     });
   
   });
   
   
   /* =========================================================
      BALLOON POP PARTICLES
      ========================================================= */
   
   function createPopParticles(element) {
   
     const rect = element.getBoundingClientRect();
   
     for (let i = 0; i < 8; i++) {
   
       const particle = document.createElement("span");
   
       particle.style.position = "fixed";
       particle.style.left =
         `${rect.left + rect.width / 2}px`;
   
       particle.style.top =
         `${rect.top + rect.height / 2}px`;
   
       particle.style.width = "6px";
       particle.style.height = "6px";
       particle.style.borderRadius = "50%";
   
       particle.style.background =
         ["#e9a9b8", "#f3c8a7", "#d9b6cf", "#f2d99a"][i % 4];
   
       particle.style.pointerEvents = "none";
       particle.style.zIndex = "12000";
   
       document.body.appendChild(particle);
   
       const angle =
         (Math.PI * 2 * i) / 8;
   
       const distance = 45 + Math.random() * 35;
   
       particle.animate(
         [
           {
             transform: "translate(-50%, -50%) scale(1)",
             opacity: 1
           },
           {
             transform:
               `translate(
                 calc(-50% + ${Math.cos(angle) * distance}px),
                 calc(-50% + ${Math.sin(angle) * distance}px)
               ) scale(0)`,
             opacity: 0
           }
         ],
         {
           duration: 550,
           easing: "ease-out"
         }
       ).onfinish = () => {
         particle.remove();
       };
   
     }
   }
   
   
   /* =========================================================
      CONFETTI
      ========================================================= */
   
   function createConfetti(amount = 45) {
   
     if (!confettiContainer) return;
   
     confettiContainer.innerHTML = "";
   
     const confettiColors = [
       "#e9a9b8",
       "#f1c7b8",
       "#d6b7cf",
       "#f3d995",
       "#c9d8ca"
     ];
   
     for (let i = 0; i < amount; i++) {
   
       const piece = document.createElement("span");
   
       piece.className = "confetti";
   
       piece.style.left =
         `${Math.random() * 100}%`;
   
       piece.style.background =
         confettiColors[
           Math.floor(Math.random() * confettiColors.length)
         ];
   
       piece.style.animationDelay =
         `${Math.random() * .8}s`;
   
       piece.style.animationDuration =
         `${2.4 + Math.random() * 1.8}s`;
   
       piece.style.transform =
         `rotate(${Math.random() * 360}deg)`;
   
       confettiContainer.appendChild(piece);
   
     }
   
     setTimeout(() => {
       confettiContainer.innerHTML = "";
     }, 5000);
   }
   
   
   /* =========================================================
      BIRTHDAY CELEBRATION
      ========================================================= */
   
   let birthdayCelebrationDone = false;
   
   function celebrateBirthday() {
   
     if (birthdayCelebrationDone) return;
   
     birthdayCelebrationDone = true;
   
     createConfetti(90);
   
     cake?.classList.add("grown");
   
     setTimeout(() => {
   
       birthdaySection?.classList.add("celebrating");
   
     }, 300);
   
   }
   
   
   /* =========================================================
      LETTER
      ========================================================= */
   
   letterButton?.addEventListener("click", () => {
   
     if (!isBirthday()) {
   
       birthdayNotYet();
       return;
   
     }
   
     letterContent?.classList.remove("hidden");
   
     letterButton.textContent =
       "letter opened ♡";
   
     letterButton.disabled = true;
   
     setTimeout(() => {
   
       letterContent?.scrollIntoView({
         behavior: "smooth",
         block: "center"
       });
   
     }, 100);
   
   });
   
   
   /* =========================================================
      MUSIC PLAYER
      ========================================================= */
   
   if (birthdaySong) {
   
     birthdaySong.addEventListener("loadedmetadata", () => {
   
       if (musicDuration) {
         musicDuration.textContent =
           formatTime(birthdaySong.duration);
       }
   
     });
   
     birthdaySong.addEventListener("timeupdate", () => {
   
       if (!birthdaySong.duration) return;
   
       if (musicProgress) {
   
         musicProgress.value =
           (birthdaySong.currentTime / birthdaySong.duration) * 100;
   
       }
   
       if (musicCurrent) {
   
         musicCurrent.textContent =
           formatTime(birthdaySong.currentTime);
   
       }
   
     });
   
     birthdaySong.addEventListener("ended", () => {
   
       if (musicButton) {
         musicButton.textContent = "▶";
       }
   
       if (musicProgress) {
         musicProgress.value = 0;
       }
   
     });
   
   }
   
   
   musicButton?.addEventListener("click", async () => {
   
     if (!birthdaySong) return;
   
     try {
   
       if (birthdaySong.paused) {
   
         await birthdaySong.play();
   
         musicButton.textContent = "❚❚";
   
       } else {
   
         birthdaySong.pause();
   
         musicButton.textContent = "▶";
   
       }
   
     } catch (error) {
   
       console.log("Music could not start:", error);
   
     }
   
   });
   
   
   musicProgress?.addEventListener("input", () => {
   
     if (!birthdaySong?.duration) return;
   
     birthdaySong.currentTime =
       (musicProgress.value / 100) *
       birthdaySong.duration;
   
   });
   
   
   function formatTime(seconds) {
   
     if (!Number.isFinite(seconds)) {
       return "0:00";
     }
   
     const minutes =
       Math.floor(seconds / 60);
   
     const remaining =
       Math.floor(seconds % 60);
   
     return `${minutes}:${String(remaining).padStart(2, "0")}`;
   }
   
   
   /* =========================================================
      POLAROID FOCUS
      ========================================================= */
   
   const polaroids = $$(".polaroid");
   
   polaroids.forEach((photo) => {
   
     photo.addEventListener("click", () => {
   
       photo.classList.toggle("photo-focus");
   
     });
   
   });
   
   
   /* =========================================================
      SCROLL REVEAL
      ========================================================= */
   
   const revealElements = $$(".reveal");
   
   if ("IntersectionObserver" in window) {
   
     const revealObserver =
       new IntersectionObserver(
         (entries, observer) => {
   
           entries.forEach((entry) => {
   
             if (!entry.isIntersecting) return;
   
             entry.target.classList.add("visible");
   
             observer.unobserve(entry.target);
   
           });
   
         },
         {
           threshold: 0.12
         }
       );
   
     revealElements.forEach((element) => {
       revealObserver.observe(element);
     });
   
   } else {
   
     revealElements.forEach((element) => {
       element.classList.add("visible");
     });
   
   }
   
   
   /* =========================================================
      RANDOM DECORATIVE POSITIONING
      ONLY FOR THE FIVE EXISTING CUTOUTS
      ========================================================= */
   
   function addTinyCutoutTilt() {
   
     const decorativeCutouts = [
       ...$$(".welcome-cutout"),
       ...$$(".hero-cutout"),
       ...$$(".story-cutout"),
       ...$$(".board-cutout")
     ];
   
     decorativeCutouts.forEach((cutout) => {
   
       const current =
         getComputedStyle(cutout).transform;
   
       if (!current || current === "none") {
         cutout.style.transform =
           `rotate(${Math.random() * 8 - 4}deg)`;
       }
   
     });
   
   }
   
   
   /* =========================================================
      UPDATE EVERYTHING
      ========================================================= */
   
   function updateEverything() {
   
     updateCountdown();
     updateProgress();
     updateGiftCards();
     updateBirthdayLock();
   
   }
   
   
   /* =========================================================
      START
      ========================================================= */
   
   updateEverything();
   
   addTinyCutoutTilt();
   
   setInterval(updateCountdown, 1000);
   
   
   /* =========================================================
      MIDNIGHT / DATE CHANGE REFRESH
      ========================================================= */
   
   setInterval(() => {
   
     updateEverything();
   
   }, 30000);
   
   
   /* =========================================================
      BIRTHDAY AUTO CELEBRATION CHECK
      ========================================================= */
   
   setInterval(() => {
   
     if (
       isBirthday() &&
       !birthdayCelebrationDone &&
       candlesBlown >= candles.length
     ) {
   
       celebrateBirthday();
   
     }
   
   }, 1000);
   