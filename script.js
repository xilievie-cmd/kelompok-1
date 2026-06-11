const members = [
    { 
        nama: "Eka Putra R", 
        peran: "Ketua Kelompok", 
        emoji: "👨‍💼", 
        hobi: "Fotografi & Editing",
        kataMutiara: "Memimpin dengan contoh, bukan dengan perintah." 
    },
    { 
        nama: "Niken Syakila", 
        peran: "Anggota", 
        emoji: "👩‍🎨", 
        hobi: "Melukis Digital",
        kataMutiara: "Detail adalah segalanya. Rapi itu harus." 
    },
    { 
        nama: "Livi Aulia R", 
        peran: "Anggota", 
        emoji: "👩‍🍳", 
        hobi: "Eksperimen Resep",
        kataMutiara: "Setiap rupiah harus dihitung dengan tepat." 
    },
    { 
        nama: "Azkhanza Tsabita H", 
        peran: "Anggota", 
        emoji: "🎨", 
        hobi: "Desain UI/UX",
        kataMutiara: "Desain yang baik adalah desain yang solutif." 
    },
    { 
        nama: "Alfiah Aulia H", 
        peran: "Anggota", 
        emoji: "🎮", 
        hobi: "Bermain Game",
        kataMutiara: "Makan, tidur, ngoding, ulangi." 
    },
    { 
        nama: "Khalis Ijlal", 
        peran: "Anggota", 
        emoji: "🏀", 
        hobi: "Olahraga Basket",
        kataMutiara: "Membangun jembatan komunikasi antar tim." 
    }
];

const container = document.getElementById('team-container');

members.forEach((m) => {
    const card = document.createElement('div');
    card.className = 'card';

    card.innerHTML = `
        <div class="emoji-wrapper">
            <span class="emoji-avatar">${m.emoji}</span>
        </div>
        <h3>${m.nama}</h3>
        <span class="role" style="color: #00cec9; display: block; margin-bottom: 15px; font-size: 0.9rem;">${m.peran}</span>
        <div class="bio-info">
            <p class="hobi-text">Hobi: <span>${m.hobi}</span></p>
            <p class="quote">"${m.kataMutiara}"</p>
        </div>
    `;

    container.appendChild(card);
});