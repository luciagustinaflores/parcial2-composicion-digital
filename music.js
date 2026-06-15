const tracks = [
            "Here We Go Again", "Lights Out", "Nowhere Fast", "Hold The Line", "Static", "The Long Way Home",
            "Broken Bones", "Dark To Light", "Imposter", "Sanity", "Jump The Gun", "Lucid", "The Observer", "The Answer",
            "All These Skies", "Send Me Under", "Side by Side", "The Spark", "Sleepwalking", "Looks Like Lucy", "Save Me Time"
        ];
        const VISIBLE_TRACKS = 6; 

        const tl = document.getElementById("tracklist");
        const moreBtn = document.getElementById("moreTracksBtn");

        if (tl) {
            tracks.forEach((name, i) => {
                const li = document.createElement("li");
                if (i >= VISIBLE_TRACKS) li.classList.add("track-hidden");
                li.innerHTML = `<span class="track-num">${String(i + 1).padStart(2, "0")}</span><span class="track-name">${name}</span>`;
                tl.appendChild(li);
            });

            if (moreBtn) {
                if (tracks.length <= VISIBLE_TRACKS) {
                    moreBtn.style.display = "none";
                } else {
                    moreBtn.addEventListener("click", () => {
                        const expanded = tl.classList.toggle("show-all");
                        moreBtn.classList.toggle("open", expanded);
                        moreBtn.querySelector(".more-label").textContent = expanded ? "Less tracks" : "More tracks";
                    });
                }
            }
        }

        const releases = [
            { year: 2020, title: "Walls", desc: "Su debut en solitario.", tracks: 12, digital: 8, vinyl: 28, m: "walls-mobile.png", d: "walls-desktop.png" },
            { year: 2022, title: "Faith in the Future", desc: "Su segundo álbum de estudio.", tracks: 16, digital: 10, vinyl: 30, m: "fitf-mobile.png", d: "fitf-desktop.png" },
            { year: 2024, title: "How Did I Get Here? (Deluxe)", desc: "Edición deluxe con bonus tracks.", tracks: 18, digital: 9, vinyl: 32, m: "hdigh-deluxe-mobile.png", d: "hdigh-deluxe-desktop.png" }
        ];

        const grid = document.getElementById("discoGrid");
        const count = document.getElementById("discoCount");

        if (grid) {
            count.textContent = `${releases.length} releases`;

            releases.forEach(r => {
                const card = document.createElement("article");
                card.className = "disco-card";
                card.innerHTML = `
                    <div class="disco-cover">
                        <img src="./assets/imagenes/${r.m}" alt="${r.title}" class="d-block d-md-none">
                        <img src="./assets/imagenes/${r.d}" alt="${r.title}" class="d-none d-md-block">
                        <span class="disco-year">${r.year}</span>
                    </div>
                    <h3 class="disco-title">${r.title}</h3>
                    <p class="disco-desc">${r.desc}</p>
                    <p class="disco-tracks">${r.tracks} Tracks <i class="fa-solid fa-arrow-down-long"></i></p>
                    <div class="disco-buttons">
                        <a href="#" class="btn-buy sm">Digital $${r.digital}</a>
                        <a href="#" class="btn-vinyl sm">Vinyl $${r.vinyl}</a>
                    </div>
                `;
                grid.appendChild(card);
            });
        }