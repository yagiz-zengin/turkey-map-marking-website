document.addEventListener("DOMContentLoaded", () => {
    // 1. DÜZENLEME: Haritadaki tüm il sınırlarını (path etiketlerini) seçiyoruz
    const cityPaths = document.querySelectorAll("svg path");
    const modal = document.getElementById("city-modal");
    const closeModalBtn = document.getElementById("close-modal");
    const saveBtn = document.getElementById("save-btn");
    const modalCityName = document.getElementById("modal-city-name");
    const notesInput = document.getElementById("city-notes");
    const statusRadios = document.getElementsByName("status");

    let currentCityId = null;

    // 2. DÜZENLEME: SVG dosyasında "class" olmadığı için, CSS kodlarımızın (renk değişimleri) 
    // çalışması adına tüm illere JavaScript ile otomatik olarak "city-path" sınıfını ekliyoruz.
    cityPaths.forEach(city => {
        city.classList.add("city-path");
    });

    // Sayfa yüklendiğinde hafızadaki verileri oku ve haritayı boya
    function loadMapData() {
        cityPaths.forEach(city => {
            const cityId = city.id; // Örn: "TR-65"
            if (!cityId) return; // ID'si olmayan fazlalık çizgiler varsa atla

            const savedData = JSON.parse(localStorage.getItem(cityId));
            city.classList.remove("visited", "cross");

            if (savedData && savedData.status) {
                if (savedData.status === "visited") {
                    city.classList.add("visited");
                } else if (savedData.status === "cross") {
                    city.classList.add("cross");
                }
            }
        });
    }

    // Şehirlere tıklama olayını ekle
    cityPaths.forEach(city => {
        city.addEventListener("click", () => {
            currentCityId = city.id;
            if (!currentCityId) return;

            // 3. DÜZENLEME: Şehir adını senin SVG dosyandaki "title" özelliğinden alıyoruz
            const cityName = city.getAttribute("title") || "Bilinmeyen Şehir";
            
            modalCityName.textContent = cityName;

            const savedData = JSON.parse(localStorage.getItem(currentCityId)) || { status: "none", notes: "" };

            notesInput.value = savedData.notes;
            
            statusRadios.forEach(radio => {
                radio.checked = (radio.value === savedData.status);
            });

            modal.classList.remove("hidden");
        });
    });

    // Paneli kapatma
    closeModalBtn.addEventListener("click", () => {
        modal.classList.add("hidden");
    });

    // Kaydet butonuna basıldığında
    saveBtn.addEventListener("click", () => {
        if (!currentCityId) return;

        let selectedStatus = "none";
        statusRadios.forEach(radio => {
            if (radio.checked) {
                selectedStatus = radio.value;
            }
        });

        const notes = notesInput.value;
        const cityData = {
            status: selectedStatus,
            notes: notes
        };

        // Veriyi hafızaya yaz (Örn: "TR-65" anahtarıyla)
        localStorage.setItem(currentCityId, JSON.stringify(cityData));

        // Haritadaki rengi anında güncelle
        const activeCity = document.getElementById(currentCityId);
        activeCity.classList.remove("visited", "cross");
        if (selectedStatus === "visited") {
            activeCity.classList.add("visited");
        } else if (selectedStatus === "cross") {
            activeCity.classList.add("cross");
        }

        modal.classList.add("hidden");
    });

    // Başlangıçta kayıtlı verileri yükle
    loadMapData();
});