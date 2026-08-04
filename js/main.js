/* ==========================================================================
   MAIN APPLICATION LOGIC
   Handles Niharika's Birthday Site, Teasing Question, Quiz,
   Pop-a-Wish Birthday Board, Cat Memes, Soundboard & Love Letter
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  // Global Audio / Stage Elements
  const questionContainer = document.getElementById('questionContainer');
  const yesBtn = document.getElementById('yesBtn');
  const noBtn = document.getElementById('noBtn');
  const speechBubble = document.getElementById('speechBubble');
  const noCountSpan = document.getElementById('noCount');
  const soundToggleBtn = document.getElementById('soundToggleBtn');
  const soundIcon = document.getElementById('soundIcon');

  const heartLoader = document.getElementById('heartLoader');
  const loaderPercent = document.getElementById('loaderPercent');
  const resultContainer = document.getElementById('resultContainer');
  const goToMemeBtn = document.getElementById('goToMemeBtn');

  // Meme & Wish Studio Elements
  const memeStudioContainer = document.getElementById('memeStudioContainer');
  const wishesOpenedCount = document.getElementById('wishesOpenedCount');
  const memeTopText = document.getElementById('memeTopText');
  const memeBottomText = document.getElementById('memeBottomText');
  const memeCatAvatar = document.getElementById('memeCatAvatar');
  const memeBgDecor = document.getElementById('memeBgDecor');
  const memeCardDisplay = document.getElementById('memeCardDisplay');
  const randomMemeBtn = document.getElementById('randomMemeBtn');
  const memeToCakeBtn = document.getElementById('memeToCakeBtn');

  // Cake & Letter Elements
  const cakeContainer = document.getElementById('cakeContainer');
  const blowCandlesBtn = document.getElementById('blowCandlesBtn');
  const wishGrantedMsg = document.getElementById('wishGrantedMsg');
  const openLetterBtn = document.getElementById('openLetterBtn');
  const openLetterFromMemeBtn = document.getElementById('openLetterFromMemeBtn');

  const letterModal = document.getElementById('letterModal');
  const closeModalBtn = document.getElementById('closeModalBtn');
  const envelope = document.getElementById('envelope');
  const letterBody = document.getElementById('letterBody');
  const typewriterText = document.getElementById('typewriterText');
  const replayBtn = document.getElementById('replayBtn');

  let noAttempts = 0;
  let openedWishes = 0;

  // Calm Background Music (BGM) Initialization & Toggle Button
  const bgmMuteBtn = document.getElementById('bgmMuteBtn');
  const bgmText = document.getElementById('bgmText');

  const initCalmBGM = () => {
    if (typeof soundFx !== 'undefined' && soundFx.startCalmBGM) {
      soundFx.startCalmBGM();
    }
  };
  document.body.addEventListener('click', initCalmBGM, { once: true });
  document.body.addEventListener('touchstart', initCalmBGM, { once: true });

  if (bgmMuteBtn) {
    bgmMuteBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      if (typeof soundFx !== 'undefined') {
        soundFx.playPop();
        const isNowPlaying = soundFx.toggleBGM();
        if (isNowPlaying) {
          bgmMuteBtn.classList.remove('bgm-off');
          if (bgmText) bgmText.textContent = 'BGM: ON 🔊';
        } else {
          bgmMuteBtn.classList.add('bgm-off');
          if (bgmText) bgmText.textContent = 'BGM: OFF 🔇';
        }
      }
    });
  }

  /* ==========================================================================
     1. THE ELUSIVE DODGING "NOT ME" BUTTON LOGIC (FOR NIHARIKA)
     ========================================================================== */
  
  const funnySpeechTexts = [
    "Nice try Niharika! 😹 You know it's Meeeee!",
    "Too slow Niharika! 🐾 'Meeeee' is your only choice!",
    "Why are you trying to click 'Not me' Niharika?! You ARE my good girl! 💖",
    "Nope! My cuteness detector says you're my good girl! 💖",
    "Give up Niharika! Click 'Meeeee!' 😻",
    "Clicking 'Meeeee!' is your only destiny Niharika! 💕"
  ];

  const dodgeNoButton = (e) => {
    if (e) e.preventDefault();
    noAttempts++;
    if (noCountSpan) noCountSpan.textContent = noAttempts;

    if (typeof soundFx !== 'undefined' && soundFx.playPop) {
      soundFx.playPop();
    }

    noBtn.style.position = 'absolute';
    noBtn.style.zIndex = '5';
    if (yesBtn) yesBtn.style.zIndex = '10';

    const containerRect = questionContainer.getBoundingClientRect();
    const btnRect = noBtn.getBoundingClientRect();
    const yesRect = yesBtn ? yesBtn.getBoundingClientRect() : null;

    const btnGroup = document.getElementById('btnGroup');
    const btnGroupRect = btnGroup ? btnGroup.getBoundingClientRect() : null;

    const padding = 15;
    const maxX = Math.max(padding, containerRect.width - btnRect.width - padding);
    
    // Constrain minY to stay inside button area (below cat photo, title, and speech bubble)
    let minY = padding;
    if (btnGroupRect) {
      minY = Math.max(padding, Math.floor(btnGroupRect.top - containerRect.top - 15));
    } else if (yesRect) {
      minY = Math.max(padding, Math.floor(yesRect.top - containerRect.top - 35));
    }
    const maxY = Math.max(minY, Math.floor(containerRect.height - btnRect.height - padding));

    let newX, newY;
    let attempts = 0;
    const buffer = 18; // Safety distance around Yes button

    // Calculate Yes button position relative to questionContainer
    let yesLeft = 0, yesTop = 0, yesRight = 0, yesBottom = 0;
    if (yesRect) {
      yesLeft = yesRect.left - containerRect.left;
      yesTop = yesRect.top - containerRect.top;
      yesRight = yesLeft + yesRect.width;
      yesBottom = yesTop + yesRect.height;
    }

    do {
      newX = Math.max(padding, Math.floor(Math.random() * maxX));
      newY = Math.max(minY, Math.floor(minY + Math.random() * (maxY - minY + 1)));

      attempts++;

      // Check collision with yesBtn rectangle
      const overlapsYes = yesRect && (
        newX + btnRect.width + buffer > yesLeft &&
        newX - buffer < yesRight &&
        newY + btnRect.height + buffer > yesTop &&
        newY - buffer < yesBottom
      );

      if (!overlapsYes || attempts > 30) {
        break;
      }
    } while (attempts <= 30);

    noBtn.style.left = `${newX}px`;
    noBtn.style.top = `${newY}px`;

    const speechIndex = Math.min(noAttempts - 1, funnySpeechTexts.length - 1);
    if (speechBubble) speechBubble.textContent = funnySpeechTexts[speechIndex];
  };

  noBtn.addEventListener('mouseover', dodgeNoButton);
  noBtn.addEventListener('mouseenter', dodgeNoButton);
  noBtn.addEventListener('touchstart', dodgeNoButton);
  noBtn.addEventListener('click', dodgeNoButton);

  /* ==========================================================================
     2. "MEEEEE!" BUTTON CLICK & HEART LOADER TRANSITION (TO CAKE STAGE)
     ========================================================================== */
  
  yesBtn.addEventListener('click', () => {
    soundFx.playPop();

    questionContainer.classList.remove('active-stage');
    questionContainer.style.display = 'none';

    heartLoader.style.display = 'flex';

    let percent = 0;
    const interval = setInterval(() => {
      percent += 5;
      loaderPercent.textContent = `${percent}%`;
      if (percent >= 100) {
        clearInterval(interval);

        setTimeout(() => {
          heartLoader.style.display = 'none';
          if (cakeContainer) {
            cakeContainer.style.display = 'flex';
            cakeContainer.classList.add('active-stage');
          }

          if (particleEngine) particleEngine.triggerConfetti();
          soundFx.playFanfare();
        }, 500);
      }
    }, 80);
  });

  if (goToMemeBtn) {
    goToMemeBtn.addEventListener('click', () => {
      soundFx.playPop();
      if (cakeContainer) {
        cakeContainer.classList.remove('active-stage');
        cakeContainer.style.display = 'none';
      }

      if (memeStudioContainer) {
        memeStudioContainer.style.display = 'flex';
        memeStudioContainer.classList.add('active-stage');
      }
      if (particleEngine) particleEngine.triggerConfetti();
    });
  }

  /* ==========================================================================
     4. POP-A-WISH BIRTHDAY BALLOONS BOARD
     ========================================================================== */
  
  window.popWishBalloon = (cardEl, wishText) => {
    if (cardEl.classList.contains('popped')) return;

    cardEl.classList.add('popped');
    const revealedEl = cardEl.querySelector('.wish-revealed-text');
    revealedEl.textContent = wishText;

    openedWishes++;
    wishesOpenedCount.textContent = openedWishes;

    soundFx.playPop();
    soundFx.playChirp();
    if (particleEngine) particleEngine.triggerConfetti();

    if (openedWishes === 6) {
      setTimeout(() => {
        soundFx.playFanfare();
        soundFx.playBirthdayTune();
        if (particleEngine) particleEngine.triggerConfetti();
      }, 300);
    }
  };

  /* ==========================================================================
     5. RELATABLE MEME GENERATOR
     ========================================================================== */
  
  const niharikaMemes = [
    { top: 'WHEN NIHARIKA SAYS "DO WHATEVER YOU WANT"', bottom: "DON'T DO IT 🚨", emoji: '🙀', imgUrl: 'https://i.ibb.co/zHWC1c3h/Cute-cat-wallpapers.jpg', decor: '⚡' },
    { top: 'NIHARIKA AT 2 AM:', bottom: 'I NEED HUGS, SWEETS, AND ALL THE LOVE RIGHT NOW 💖', emoji: '😸', imgUrl: 'https://i.ibb.co/0ppRCf3y/T3-Xa-Da-R-on-Tik-Tok.jpg', decor: '✨' },
    { top: 'ME LOOKING AT NIHARIKA ON AUG 10TH', bottom: 'HOW DID I GET SO LUCKY? 💖👑', emoji: '😻', imgUrl: 'https://i.ibb.co/35sFLwqQ/Pookie-Me.jpg', decor: '💖' },
    { top: 'WHEN NIHARIKA GIVES THAT CUTE SMILE:', bottom: 'MY HEART MELTS INSTANTLY 💖✨', emoji: '🥰', imgUrl: 'https://i.ibb.co/Rpgcn3hb/download-1.jpg', decor: '🌸' },
    { top: "NIHARIKA'S BIRTHDAY MODE:", bottom: 'UNLIMITED CAKE & 1000% CUTENESS 🎂✨', emoji: '🥳', imgUrl: 'https://i.ibb.co/hRLWh1gq/download-2.jpg', decor: '🎉' },
    { top: 'WHEN NIHARIKA HEARS THE FOOD IS READY', bottom: 'MAX SPEED REACHED: 1000 MPH 🍕💨', emoji: '😸', imgUrl: 'https://i.ibb.co/4HrCtP3/Shargia-Alieva-Just-a-chill-girl-Tt-meoomaiman-Instagram.jpg', decor: '💨' },
    { top: 'NIHARIKA BEING MAD AT ME', bottom: 'STILL 10/10 ABSOLUTE CUTIE 💖', emoji: '🥺', imgUrl: 'https://i.ibb.co/38VbbNm/Mad-cat.jpg', decor: '🌸' },
    { top: "NIHARIKA'S PLAN FOR AUGUST 10TH", bottom: 'EAT CAKE, BE CUTE, REPEAT 🎂✨', emoji: '😻', imgUrl: 'https://i.ibb.co/xqdvdC1b/Birthday-cat.jpg', decor: '👑' }
  ];

  let memeIndex = 0;

  const updateMemeAvatar = (imgUrl, fallbackEmoji) => {
    if (!memeCatAvatar) return;
    if (imgUrl && imgUrl.trim() !== '') {
      memeCatAvatar.innerHTML = `<img src="${imgUrl}" alt="Meme Image" class="meme-cat-img">`;
    } else {
      memeCatAvatar.textContent = fallbackEmoji || '😸';
    }
  };

  if (randomMemeBtn) {
    randomMemeBtn.addEventListener('click', () => {
      soundFx.playChirp();
      memeIndex = (memeIndex + 1) % niharikaMemes.length;
      const current = niharikaMemes[memeIndex];

      if (memeTopText) memeTopText.textContent = current.top;
      if (memeBottomText) memeBottomText.textContent = current.bottom;
      if (memeBgDecor) memeBgDecor.textContent = current.decor;
      updateMemeAvatar(current.imgUrl, current.emoji);

      if (memeCardDisplay) {
        memeCardDisplay.style.transform = 'scale(0.95)';
        setTimeout(() => {
          memeCardDisplay.style.transform = 'scale(1)';
        }, 150);
      }
    });
  }

  /* ==========================================================================
     6. MOOD SWITCHER
     ========================================================================== */
  
  const moodMap = {
    dramatic: { emoji: '🎭', catEmoji: '😾', sound: 'yowl', top: 'NIHARIKA WHEN DISHES ARE NOT DONE', bottom: 'DRAMA LEVEL: MAXIMUM! 🚨', imgUrl: 'https://i.ibb.co/zHWC1c3h/Cute-cat-wallpapers.jpg' },
    inLove: { emoji: '💖', catEmoji: '😻', sound: 'purr', top: 'NIHARIKA LOOKING AT VINAY', bottom: 'PURE LOVE & CUTE SMILES 💕', imgUrl: 'https://i.ibb.co/chZKBjd5/I-LOVE-CAT.jpg' },
    hungry: { emoji: '🍕', catEmoji: '😼', sound: 'meow', top: 'NIHARIKA 5 MINS BEFORE LUNCH', bottom: 'FEED ME NOW OR FACE WRATH 😾', imgUrl: 'https://i.ibb.co/7tnh6mPv/funny-cat-image.jpg' },
    stylish: { emoji: '👑', catEmoji: '😸', sound: 'chirp', top: 'NIHARIKA IN HER QUEEN OUTFIT', bottom: 'ELEGANCE LEVEL 1000% 👑✨', imgUrl: 'https://i.ibb.co/DDr8h7hP/download-3.jpg' },
    party: { emoji: '🎉', catEmoji: '🥳', sound: 'birthdayTune', top: 'AUGUST 10TH CELEBRATION MODE', bottom: 'HAPPY BIRTHDAY NIHARIKA! 🎂🎉', imgUrl: 'https://i.ibb.co/Nd2c0RnG/download-4.jpg' }
  };

  document.querySelectorAll('.mood-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const moodKey = btn.dataset.mood;
      const moodData = moodMap[moodKey];
      if (!moodData) return;

      document.querySelectorAll('.mood-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      if (memeTopText) memeTopText.textContent = moodData.top;
      if (memeBottomText) memeBottomText.textContent = moodData.bottom;
      if (memeBgDecor) memeBgDecor.textContent = moodData.emoji;
      updateMemeAvatar(moodData.imgUrl, moodData.catEmoji);

      if (moodData.sound === 'yowl') soundFx.playYowl();
      else if (moodData.sound === 'purr') soundFx.playPurr();
      else if (moodData.sound === 'meow') soundFx.playPop();
      else if (moodData.sound === 'chirp') soundFx.playChirp();
      else if (moodData.sound === 'birthdayTune') soundFx.playBirthdayTune();
    });
  });

  /* ==========================================================================
     7. BIRTHDAY CAKE & CANDLE BLOWING LOGIC
     ========================================================================== */
  
  let candlesLit = 3;

  window.blowCandle = (index) => {
    const candle = document.getElementById(`candle${index}`);
    if (!candle) return;
    const flame = candle.querySelector('.flame');
    if (flame && !flame.classList.contains('extinguished')) {
      flame.classList.add('extinguished');
      candlesLit--;
      soundFx.playPop();
      if (candlesLit <= 0) {
        triggerWishGranted();
      }
    }
  };

  if (blowCandlesBtn) {
    blowCandlesBtn.addEventListener('click', () => {
      document.querySelectorAll('.flame').forEach(f => f.classList.add('extinguished'));
      candlesLit = 0;
      triggerWishGranted();
    });
  }

  const triggerWishGranted = () => {
    if (particleEngine) particleEngine.triggerConfetti();
    soundFx.playFanfare();
    if (blowCandlesBtn) blowCandlesBtn.style.display = 'none';
    if (wishGrantedMsg) wishGrantedMsg.style.display = 'block';
  };

  /* ==========================================================================
     8. WAX SEAL LOVE LETTER MODAL & TYPEWRITER ANIMATION
     ========================================================================== */
  
  /* ==========================================================================
     8. WAX SEAL LOVE LETTER MODAL & TYPEWRITER ANIMATION
     ========================================================================== */
  
  const letterMessage = `Happy Birthday Darling, naa Loveee 🫶❣️💘💝

August 10, Ee roju naaku chaala special day, endhukante ee rojuna naa princess puttindhi. Nuvvu naa jeevithamlo chaala special person💘

Nuvvu naa life lo vachinappati nundi naa jeevitham motham maaripoyindi. Nenu baadha lo unnappudu nannu navvinchavu. Naaku emi cheyyalo ardham kaakapoyinappudu naaku hope ichhavu. Nenu eppudu uhinchalenantha prema ni naaku chupinchavu. nitho gadipina prathi kshanam naaku chaala andhamina memory. Manam kalisi create chesina memories anni naa manasulo eppatiki untay , avi asalu manam marchipoye memories aah, life lo manam inkaa chaala memories create cheskochuu 💓💌💗💖💘❣️

Naaku girlfriend aina, bestie aina, wife aina, naa supporter anni nuvvey. Nuvvu eppudu nannu happy ga unchadanike chusthavuu. Nuvve naa peace, naa home. Naa life lo jarigina the most beautiful dhi emina undhi ante adhi nuvveyyy. Naa prathi step lo nannu support chesthune untavuu. Naa life motham nitho kalisi gadapalanukuntunnanu. Nuvve naa prema. Ninnu pelli cheskovali ani anukuntunnanu.

Nuvvu ela untavo alane naaku chaala istam. Nee antha manchi dhanini nen assala chudaledhu. nuvvu bangaaraniveyyy ❣️💘. Nee navvu choosthe naa baadha antha marchipothanu. Nuvvu naa prathi rojuni andamga marchesthavu. Nv Naa life loki ravadam naa adrustamm.  Nuvvu naa life ni inka andamga chesavu ❣️💘💌💗.

Nee puttina rojuna nenu korukunedhi okkate... nuvvu eppudu ilaane happy ga undali. Nee kalalu anni nijam avvali. Nee face meeda eppudu aa navvu undali. Ee year niku anandham, success, manchi health tho nindipovali. Nuvvu chaala santoshamga undali, endhukante nuvvu ee prapanchamlo unna prema mothaniki arhuralivi 🫶💌💗💘

Em jarigina nenu eppudu nee pakkane untanu. Ninnu eppatiki premistune untanu. Nee prati adugulo nenu niku support ga untanu 🫶. Happy Birthday naa Prema 🫶. Ee roju nee birthday ni manam santoshamga celebrate cheddam 😁. Ilaanti enno birthdays ni kalisi celebrate cheddam 🫶😁

I love you so much. Happy Birthday, Naa Bangaraammm. ❤️`;

  if (openLetterBtn) {
    openLetterBtn.addEventListener('click', () => {
      soundFx.playPop();
      if (letterModal) letterModal.style.display = 'flex';
    });
  }

  if (openLetterFromMemeBtn) {
    openLetterFromMemeBtn.addEventListener('click', () => {
      soundFx.playPop();
      if (letterModal) letterModal.style.display = 'flex';
    });
  }

  closeModalBtn.addEventListener('click', () => {
    letterModal.style.display = 'none';
  });

  envelope.addEventListener('click', () => {
    soundFx.playPop();
    soundFx.playFanfare();
    envelope.style.display = 'none';
    letterBody.style.display = 'block';

    typewriterText.textContent = '';
    let i = 0;
    const typeInterval = setInterval(() => {
      typewriterText.textContent += letterMessage.charAt(i);
      i++;
      if (i >= letterMessage.length) {
        clearInterval(typeInterval);
        if (particleEngine) particleEngine.triggerConfetti();
      }
    }, 18);
  });

  replayBtn.addEventListener('click', () => {
    window.location.reload();
  });

  /* ==========================================================================
     9. SECRET BIRTHDAY SONG PASSWORD VAULT & VINYL MUSIC PLAYER LOGIC
     ========================================================================== */

  const songVaultBtn = document.getElementById('songVaultBtn');
  const openSongModalBtn = document.getElementById('openSongModalBtn');
  const songModal = document.getElementById('songModal');
  const closeSongModalBtn = document.getElementById('closeSongModalBtn');

  const songLockedState = document.getElementById('songLockedState');
  const songUnlockedState = document.getElementById('songUnlockedState');
  const songPasscodeInput = document.getElementById('songPasscodeInput');
  const submitPasscodeBtn = document.getElementById('submitPasscodeBtn');
  const passcodeError = document.getElementById('passcodeError');

  const specialSongAudio = document.getElementById('specialSongAudio');
  const vinylDisk = document.getElementById('vinylDisk');
  const equalizerVisualizer = document.getElementById('equalizerVisualizer');
  const songPlayPauseBtn = document.getElementById('songPlayPauseBtn');
  const playPauseIcon = document.getElementById('playPauseIcon');
  const songProgressBar = document.getElementById('songProgressBar');
  const currentTimeSpan = document.getElementById('currentTime');
  const totalDurationSpan = document.getElementById('totalDuration');
  const songRewindBtn = document.getElementById('songRewindBtn');
  const songForwardBtn = document.getElementById('songForwardBtn');
  const songMuteBtn = document.getElementById('songMuteBtn');
  const songVolumeSlider = document.getElementById('songVolumeSlider');

  let isSongUnlocked = false;

  const validPasscodes = ['viha1710', 'viha 1710'];

  const openSongModal = () => {
    soundFx.playPop();
    songModal.style.display = 'flex';
    if (!isSongUnlocked && songPasscodeInput) {
      songPasscodeInput.focus();
    }
  };

  const closeSongModal = () => {
    songModal.style.display = 'none';
  };

  if (songVaultBtn) songVaultBtn.addEventListener('click', openSongModal);
  if (openSongModalBtn) openSongModalBtn.addEventListener('click', openSongModal);
  if (closeSongModalBtn) closeSongModalBtn.addEventListener('click', closeSongModal);

  if (songModal) {
    songModal.addEventListener('click', (e) => {
      if (e.target === songModal) {
        closeSongModal();
      }
    });
  }

  // Passcode Unlock Logic
  const handlePasscodeUnlock = () => {
    const rawVal = songPasscodeInput.value.trim().toLowerCase();
    const cleanVal = rawVal.replace(/[^a-z0-9]/g, '');
    
    if (validPasscodes.includes(cleanVal) || validPasscodes.includes(rawVal) || cleanVal === 'viha1710') {
      // Success!
      isSongUnlocked = true;
      passcodeError.textContent = '';
      soundFx.playFanfare();
      if (particleEngine) particleEngine.triggerConfetti();

      songLockedState.style.display = 'none';
      songUnlockedState.style.display = 'flex';

      // Play song ONLY upon correct password entry!
      setTimeout(() => {
        togglePlayPause();
      }, 400);

    } else {
      // Incorrect Passcode!
      soundFx.playPop();
      songPasscodeInput.classList.add('shake-input');
      passcodeError.textContent = 'Incorrect passcode! Try again 🔒';
      
      setTimeout(() => {
        songPasscodeInput.classList.remove('shake-input');
      }, 500);
    }
  };

  if (submitPasscodeBtn) submitPasscodeBtn.addEventListener('click', handlePasscodeUnlock);
  if (songPasscodeInput) {
    songPasscodeInput.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') handlePasscodeUnlock();
    });
  }

  // Audio Play / Pause Handler
  const updatePlayStateUI = (isPlaying) => {
    if (isPlaying) {
      playPauseIcon.textContent = '❚❚';
      if (vinylDisk) vinylDisk.classList.add('spinning-vinyl');
      if (equalizerVisualizer) equalizerVisualizer.classList.add('playing');
      if (typeof soundFx !== 'undefined' && soundFx.stopCalmBGM) {
        soundFx.stopCalmBGM();
      }
    } else {
      playPauseIcon.textContent = '▶';
      if (vinylDisk) vinylDisk.classList.remove('spinning-vinyl');
      if (equalizerVisualizer) equalizerVisualizer.classList.remove('playing');
      if (typeof soundFx !== 'undefined' && soundFx.startCalmBGM) {
        soundFx.startCalmBGM();
      }
    }
  };

  const togglePlayPause = () => {
    if (!specialSongAudio) return;

    if (specialSongAudio.paused) {
      specialSongAudio.play().then(() => {
        updatePlayStateUI(true);
      }).catch(err => {
        console.log('Autoplay prevented or direct audio error:', err);
        updatePlayStateUI(false);
      });
    } else {
      specialSongAudio.pause();
      updatePlayStateUI(false);
    }
  };

  if (songPlayPauseBtn) {
    songPlayPauseBtn.addEventListener('click', () => {
      soundFx.playPop();
      togglePlayPause();
    });
  }

  // Time & Progress Formatting
  const formatTime = (seconds) => {
    if (isNaN(seconds)) return '0:00';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  if (specialSongAudio) {
    specialSongAudio.addEventListener('play', () => {
      if (typeof soundFx !== 'undefined' && soundFx.stopCalmBGM) {
        soundFx.stopCalmBGM();
      }
    });

    specialSongAudio.addEventListener('pause', () => {
      if (typeof soundFx !== 'undefined' && soundFx.startCalmBGM) {
        soundFx.startCalmBGM();
      }
    });

    specialSongAudio.addEventListener('loadedmetadata', () => {
      if (totalDurationSpan) totalDurationSpan.textContent = formatTime(specialSongAudio.duration);
    });

    specialSongAudio.addEventListener('timeupdate', () => {
      if (specialSongAudio.duration) {
        const pct = (specialSongAudio.currentTime / specialSongAudio.duration) * 100;
        if (songProgressBar) songProgressBar.value = pct;
        if (currentTimeSpan) currentTimeSpan.textContent = formatTime(specialSongAudio.currentTime);
        if (totalDurationSpan) totalDurationSpan.textContent = formatTime(specialSongAudio.duration);
      }
    });

    specialSongAudio.addEventListener('ended', () => {
      updatePlayStateUI(false);
      if (songProgressBar) songProgressBar.value = 0;
      if (currentTimeSpan) currentTimeSpan.textContent = '0:00';
      if (typeof soundFx !== 'undefined' && soundFx.startCalmBGM) {
        soundFx.startCalmBGM();
      }
    });
  }

  // Seek / Scrubber
  if (songProgressBar) {
    songProgressBar.addEventListener('input', () => {
      if (specialSongAudio && specialSongAudio.duration) {
        const seekTime = (songProgressBar.value / 100) * specialSongAudio.duration;
        specialSongAudio.currentTime = seekTime;
      }
    });
  }

  // Rewind / Forward 10s
  if (songRewindBtn) {
    songRewindBtn.addEventListener('click', () => {
      soundFx.playPop();
      if (specialSongAudio) specialSongAudio.currentTime = Math.max(0, specialSongAudio.currentTime - 10);
    });
  }

  if (songForwardBtn) {
    songForwardBtn.addEventListener('click', () => {
      soundFx.playPop();
      if (specialSongAudio) specialSongAudio.currentTime = Math.min(specialSongAudio.duration || 0, specialSongAudio.currentTime + 10);
    });
  }

  // Volume & Mute
  if (songVolumeSlider && specialSongAudio) {
    songVolumeSlider.addEventListener('input', () => {
      specialSongAudio.volume = songVolumeSlider.value;
      if (songMuteBtn) {
        songMuteBtn.textContent = specialSongAudio.volume == 0 ? '🔇' : (specialSongAudio.volume < 0.5 ? '🔉' : '🔊');
      }
    });
  }

  if (songMuteBtn && specialSongAudio) {
    songMuteBtn.addEventListener('click', () => {
      if (specialSongAudio.volume > 0) {
        specialSongAudio.volume = 0;
        if (songVolumeSlider) songVolumeSlider.value = 0;
        songMuteBtn.textContent = '🔇';
      } else {
        specialSongAudio.volume = 1;
        if (songVolumeSlider) songVolumeSlider.value = 1;
        songMuteBtn.textContent = '🔊';
      }
    });
  }

});
