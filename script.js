// INIT: Ambil nama tamu dari parameter URL (?to=Nama)
const parsedUrlParams = new URLSearchParams(window.location.search);
const urlGuestName = parsedUrlParams.get('to');
if (urlGuestName) {
    document.getElementById('guest-name').innerText = urlGuestName.replace(/\+/g, ' ');
    document.getElementById('guest_input_name').value = urlGuestName.replace(/\+/g, ' ');
}

// INIT: Intersection Observer untuk Animasi Scroll Otomatis (DINAMIS)
document.addEventListener("DOMContentLoaded", () => {
    const observerOptions = { root: null, rootMargin: '0px', threshold: 0.1 };
    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('in-view');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.animate-up').forEach((elem) => {
        observer.observe(elem);
    });
    
    setTimeout(() => {
        document.querySelectorAll('#cover-screen .animate-up').forEach(e => e.classList.add('in-view'));
    }, 100);
});

// ACT: Buka Undangan Overlay
function openInvitation() {
    document.getElementById('cover-screen').classList.add('hide');
    document.body.style.overflow = 'auto';
    startMusicSequence();
    
    setTimeout(() => {
        document.querySelectorAll('#main-hero .animate-up').forEach(e => e.classList.add('in-view'));
    }, 800);
}

// ACT: Countdown Timer Engine
const eventExecutionDate = new Date("August 23, 2026 08:00:00").getTime();
const runCountdownClock = setInterval(function() {
    const currentSystemTime = new Date().getTime();
    const timeDifference = eventExecutionDate - currentSystemTime;

    const daysLeft = Math.floor(timeDifference / (1000 * 60 * 60 * 24));
    const hoursLeft = Math.floor((timeDifference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutesLeft = Math.floor((timeDifference % (1000 * 60 * 60)) / (1000 * 60));
    const secondsLeft = Math.floor((timeDifference % (1000 * 60)) / 1000);

    document.getElementById("days").innerText = daysLeft < 10 ? "0" + daysLeft : daysLeft;
    document.getElementById("hours").innerText = hoursLeft < 10 ? "0" + hoursLeft : hoursLeft;
    document.getElementById("minutes").innerText = minutesLeft < 10 ? "0" + minutesLeft : minutesLeft;
    document.getElementById("seconds").innerText = secondsLeft < 10 ? "0" + secondsLeft : secondsLeft;

    if (timeDifference < 0) {
        clearInterval(runCountdownClock);
        document.getElementById("countdown-wrapper").innerHTML = "<h3 style='color:#fff;'>Hari Bahagia Telah Tiba!</h3>";
    }
}, 1000);

// ACT: Accordion Kado Collapse
function triggerGiftAccordion() {
    const accordionBody = document.getElementById('gift-accordion-body');
    if (accordionBody.style.maxHeight) {
        accordionBody.style.maxHeight = null;
    } else {
        accordionBody.style.maxHeight = accordionBody.scrollHeight + "px";
    }
}

// ACT: Fungsi Salin Teks / Alamat
function copyTextData(textString, buttonContext, label) {
    navigator.clipboard.writeText(textString).then(() => {
        const capturedPreviousHTML = buttonContext.innerHTML;
        buttonContext.innerHTML = `<i class="fas fa-check"></i> Tersalin!`;
        setTimeout(() => {
            buttonContext.innerHTML = capturedPreviousHTML;
        }, 2200);
    });
}

// ==========================================================
// ACT: SISTEM RSVP FALLBACK LOKAL / API BACKEND
// ==========================================================
const SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbyUaY1Rp_1GSn7UsRt4UZmFIDswsam5OyTxvbMA-KW-yrKpq4VH3iSetIRofh2reH_asA/exec'; // Opsional: Paste URL Web App Google Script jika Anda memilikinya

const formRsvp = document.getElementById('weddingRsvpForm');
const commentAreaContainer = document.getElementById('konfirmasi-area');

// Fungsi Memuat Komentar (Fallback lokal untuk mencegah error merah)
function loadComments() {
    if(!SCRIPT_URL) return;
    
    fetch(SCRIPT_URL)
        .then(response => response.json())
        .then(data => {
            if (data.length === 0) return;
            commentAreaContainer.innerHTML = '';
            
            data.forEach(item => {
                let badgeClass = "status-badge-modern ";
                let badgeIcon = "";
                
                if (item.status === "Hadir") {
                    badgeClass += "status-hadir";
                    badgeIcon = '<i class="fas fa-check"></i>';
                } else if (item.status === "Tidak Hadir") {
                    badgeClass += "status-tidak";
                    badgeIcon = '<i class="fas fa-times"></i>';
                } else {
                    badgeClass += "status-tentative";
                    badgeIcon = '<i class="fas fa-minus"></i>';
                }

                const dateObj = new Date(item.waktu);
                const formattedDate = dateObj.toLocaleDateString('id-ID', {day: 'numeric', month: 'short', year: 'numeric'});

                const commentElement = document.createElement('div');
                commentElement.className = 'comment-item animate-up in-view';
                
                commentElement.innerHTML = `
                    <div class="comment-name-row">
                        <div class="comment-name">${item.nama}</div>
                        <span class="${badgeClass}">${badgeIcon} ${item.status}</span>
                    </div>
                    <div class="comment-text">${item.ucapan}</div>
                    <div class="comment-meta">
                        <i class="far fa-clock"></i> ${formattedDate} <span class="comment-reply-btn">Reply</span>
                    </div>
                `;
                commentAreaContainer.appendChild(commentElement);
            });
        })
        .catch(error => {
            console.log('API Fetch Error:', error);
        });
}

document.addEventListener("DOMContentLoaded", loadComments);

// Fungsi Mengirim Komentar
formRsvp.addEventListener('submit', function(event) {
    event.preventDefault();
    
    const btnSubmit = this.querySelector('button[type="submit"]');
    const originalBtnText = btnSubmit.innerHTML;
    btnSubmit.innerHTML = 'Mengirim... <i class="fas fa-spinner fa-spin"></i>';
    btnSubmit.disabled = true;

    const formData = {
        nama: document.getElementById('guest_input_name').value,
        status: document.getElementById('guest_input_status').value,
        ucapan: document.getElementById('guest_input_msg').value
    };
    
    let badgeClass = "status-badge-modern ";
    let badgeIcon = "";
    if (formData.status === "Hadir") {
        badgeClass += "status-hadir";
        badgeIcon = '<i class="fas fa-check"></i>';
    } else if (formData.status === "Tidak Hadir") {
        badgeClass += "status-tidak";
        badgeIcon = '<i class="fas fa-times"></i>';
    } else {
        badgeClass += "status-tentative";
        badgeIcon = '<i class="fas fa-minus"></i>';
    }

    // Fungsi lokal tambah ke UI
    const tambahKeUI = () => {
        const commentElement = document.createElement('div');
        commentElement.className = 'comment-item animate-up in-view';
        commentElement.innerHTML = `
            <div class="comment-name-row">
                <div class="comment-name">${formData.nama}</div>
                <span class="${badgeClass}">${badgeIcon} ${formData.status}</span>
            </div>
            <div class="comment-text">${formData.ucapan}</div>
            <div class="comment-meta">
                <i class="far fa-clock"></i> Baru saja <span class="comment-reply-btn">Reply</span>
            </div>
        `;
        commentAreaContainer.insertBefore(commentElement, commentAreaContainer.firstChild);
        formRsvp.reset();
        btnSubmit.innerHTML = originalBtnText;
        btnSubmit.disabled = false;
        alert("Terima kasih atas konfirmasi RSVP dan ucapan doa restu Anda!");
    };

    if(SCRIPT_URL && SCRIPT_URL !== '') {
        fetch(SCRIPT_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'text/plain;charset=utf-8' },
            body: JSON.stringify(formData)
        })
        .then(response => response.json())
        .then(data => {
            tambahKeUI();
        })
        .catch(error => {
            console.error('Error submitting data:', error);
            tambahKeUI(); // Tetap tampilkan secara visual jika error API
        });
    } else {
        setTimeout(tambahKeUI, 800);
    }
});

// ACT: Kontrol Background Musik
const nativeAudioNode = document.getElementById('weddingBgMusic');
const uiMusicTriggerWidget = document.getElementById('music-trigger-btn');
let audioPlayStateStatus = false;

function startMusicSequence() {
    nativeAudioNode.play().then(() => {
        uiMusicTriggerWidget.classList.remove('paused');
        audioPlayStateStatus = true;
    }).catch((error) => {
        console.log("Autoplay restrictions diagnostic:", error);
    });
}

function toggleWeddingMusic() {
    if (audioPlayStateStatus) {
        nativeAudioNode.pause();
        uiMusicTriggerWidget.classList.add('paused');
    } else {
        nativeAudioNode.play();
        uiMusicTriggerWidget.classList.remove('paused');
    }
    audioPlayStateStatus = !audioPlayStateStatus;
}