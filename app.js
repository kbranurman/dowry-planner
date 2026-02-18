const STORAGE_KEY = "ceyizPlannerStateV2";

function uid() {
  if (window.crypto && typeof window.crypto.randomUUID === "function") {
    return window.crypto.randomUUID();
  }

  return `id-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function makeItem(name, options = []) {
  return { id: uid(), name, purchased: false, options, expanded: false, selectedOptionIndex: null, price: null };
}

function makeStep(title, description, tag) {
  return { id: uid(), title, description, tag, done: false };
}

function createDefaultState() {
  return {
    activeView: "lists",
    lists: [
      {
        id: "required",
        title: "Zorunlu Liste",
        caption: "Temel çeyiz ihtiyaçları (evin ilk gününden kullanılacak)",
        items: [
          makeItem("Tencere seti", ["Çelik 7 parça", "Granit set"]),
          makeItem("Tava seti", ["Döküm", "Yapışmaz granit"]),
          makeItem("Çatal-kaşık-bıçak seti", ["84 parça", "12 kişilik"]),
          makeItem("Yemek takımı", ["6 kişilik", "12 kişilik"]),
          makeItem("Kahvaltı takımı", ["6 kişilik", "Porselen sade set"]),
          makeItem("Çaydanlık veya çay makinesi", ["Çelik çaydanlık", "Elektrikli çay makinesi"]),
          makeItem("Su ısıtıcısı (kettle)", ["Cam gövdeli", "Paslanmaz çelik"]),
          makeItem("Tost makinesi", ["Karaca Future", "Arzum AR2034"]),
          makeItem("Türk kahvesi makinesi", ["Arzum Okka", "Fakir Kaave"]),
          makeItem("Elektrikli süpürge", ["Dikey", "Toz torbalı"]),
          makeItem("Ütü ve ütü masası", ["Kazanlı ütü", "Buharlı ütü"]),
          makeItem("Nevresim takımı (en az 2)", ["Pamuk saten", "Ranforce"]),
          makeItem("Yorgan-yastık seti", ["Mikrofiber", "Doğal pamuk"]),
          makeItem("Havlu seti", ["Banyo havlusu", "El-yüz havlusu"]),
          makeItem("Bornoz seti", ["2'li set", "4 mevsim pamuk"]),
          makeItem("Saklama kabı seti", ["Cam kapaklı", "Vakumlu"]),
          makeItem("Temizlik seti", ["Kova-paspas", "Mikrofiber set"])
        ]
      },
      {
        id: "detailed",
        title: "Detaylı Liste",
        caption: "Konfor ve düzen artıran tamamlayıcı kalemler",
        items: [
          makeItem("Blender seti", ["El blenderı", "Çırpıcılı set"]),
          makeItem("Mutfak şefi", ["Stand mikser", "Hamur yoğurma aparatlı"]),
          makeItem("Airfryer / fritöz", ["5L", "8L çift hazne"]),
          makeItem("Filtre kahve makinesi", ["Termos hazneli", "Programlanabilir"]),
          makeItem("Mikrodalga", ["20L", "Izgara özellikli"]),
          makeItem("Kek-börek kalıpları", ["Kelepçeli", "Silikon set"]),
          makeItem("Sunum tabakları", ["Stoneware", "Porselen oval"]),
          makeItem("Misafir yemek takımı", ["12 kişilik", "İnce porselen"]),
          makeItem("Runner ve masa tekstili", ["Leke tutmaz", "Keten"]),
          makeItem("Yatak örtüsü", ["Çift kişilik", "Pike seti"]),
          makeItem("Yastık-kırlent seti", ["Dekoratif", "Ortopedik destek"]),
          makeItem("Çekmece içi düzenleyici", ["Modüler", "Bölmeli"]),
          makeItem("Banyo organizerleri", ["Duş rafı", "Kirli sepeti"]),
          makeItem("Valiz seti", ["3'lü hardcase", "Kumaş valiz"]),
          makeItem("Dikiş/onarım seti", ["Mini set", "Geniş aksesuar seti"]),
          makeItem("Dekoratif aydınlatma", ["Abajur", "LED ışık zinciri"])
        ]
      }
    ],
    weddingSteps: [
      makeStep(
        "Nikah dairesi ve tarih planı oluştur",
        "İlçe belediyesinin evlendirme biriminden uygun tarihleri öğrenip ön plan yap.",
        "Yasal"
      ),
      makeStep(
        "Kimlik ve fotoğraf evraklarını hazırla",
        "T.C. kimlik kartı, fotokopi ve belediyenin istediği sayıda vesikalık fotoğrafı tamamla.",
        "Yasal"
      ),
      makeStep(
        "Sağlık raporlarını al",
        "Aile hekiminden evlilik için sağlık raporlarını al; bazı belediyeler süre sınırı uygular.",
        "Yasal"
      ),
      makeStep(
        "Başvuruyu birlikte yap",
        "Tarafların birlikte başvurması beklenir; birlikte gidemiyorsan noter onaylı vekalet koşulunu kontrol et.",
        "Yasal"
      ),
      makeStep(
        "İkamet dışı nikah için izin belgesini kontrol et",
        "Farklı belediyede nikah kıyacaksan evlenme izin belgesi gerekliliğini teyit et.",
        "Yasal"
      ),
      makeStep(
        "Yaş ve medeni durum koşullarını doğrula",
        "Yaş sınırları ve özel durumlarda gerekli ebeveyn/mahkeme onayı şartlarını belediye ile netleştir.",
        "Yasal"
      ),
      makeStep(
        "Söz/nişan ve aile organizasyon takvimini netleştir",
        "Aile toplantısı, nişan ve nikah günlerini tek takvimde toplayıp çakışmaları kapat.",
        "Organizasyon"
      ),
      makeStep(
        "Düğün mekanı ve hizmet sağlayıcıları seç",
        "Mekan, foto-video, müzik ve gelinlik/damatlık gibi ana hizmetleri tarihleriyle kesinleştir.",
        "Organizasyon"
      ),
      makeStep(
        "Misafir listesi, davetiye ve oturma planını hazırla",
        "Önce ana listeyi çıkar, sonra davetiye süreci ve masa düzenini adım adım tamamla.",
        "Organizasyon"
      ),
      makeStep(
        "Son 1 ay kontrol listesi yap",
        "Evrakların geçerliliği, ödeme planları, prova ve teslim tarihlerini son kez doğrula.",
        "Kontrol"
      )
    ],
    sources: [
      {
        title: "Karaca - Çeyiz Listesi",
        url: "https://www.karaca.com/blog/ceyiz-listesi/"
      },
      {
        title: "Evidea - Çeyiz Listesi",
        url: "https://evidea.com/blog/ceyiz-listesi-nasil-hazirlanir/"
      },
      {
        title: "Ankara Çankaya - Nikah Evrakları",
        url: "https://www.cankaya.bel.tr/pages/467/Nikah-Islemleri-Icin-Gerekli-Belgeler/"
      },
      {
        title: "Rize Belediyesi - Nikah İşlemleri",
        url: "https://www.rize.bel.tr/sayfalar/nikah-islemleri"
      },
      {
        title: "dugun.com - Evlilik Hazırlık Rehberi",
        url: "https://dugun.com/evlilik-hazirliklari/"
      }
    ]
  };
}

function loadState() {
  const defaults = createDefaultState();

  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaults;

    const parsed = JSON.parse(raw);
    if (!parsed || !Array.isArray(parsed.lists) || !Array.isArray(parsed.weddingSteps)) {
      return defaults;
    }

    const normalizedLists = parsed.lists.map((list) => ({
      ...list,
      items: Array.isArray(list.items)
        ? list.items.map((item) => ({
          ...item,
          options: Array.isArray(item.options) ? item.options : [],
          expanded: Boolean(item.expanded),
          selectedOptionIndex: Number.isInteger(item.selectedOptionIndex) ? item.selectedOptionIndex : null,
          price: typeof item.price === "number" && Number.isFinite(item.price) ? item.price : null
        }))
        : []
    }));

    return {
      activeView: parsed.activeView === "steps" ? "steps" : "lists",
      lists: normalizedLists,
      weddingSteps: parsed.weddingSteps,
      sources: Array.isArray(parsed.sources) && parsed.sources.length > 0 ? parsed.sources : defaults.sources
    };
  } catch (_) {
    return defaults;
  }
}

const state = loadState();

const listsRoot = document.getElementById("listsRoot");
const stepsRoot = document.getElementById("stepsRoot");
const itemTemplate = document.getElementById("itemTemplate");
const stepTemplate = document.getElementById("stepTemplate");

const progressBar = document.getElementById("progressBar");
const progressText = document.getElementById("progressText");
const progressMeta = document.getElementById("progressMeta");
const progressTrack = document.querySelector(".progress-track");
const itemsProgressText = document.getElementById("itemsProgressText");
const stepsProgressText = document.getElementById("stepsProgressText");
const spentTotalText = document.getElementById("spentTotalText");

const newItemNameInput = document.getElementById("newItemName");
const newItemListTypeSelect = document.getElementById("newItemListType");
const addItemButton = document.getElementById("addItemButton");

const tabLists = document.getElementById("tabLists");
const tabSteps = document.getElementById("tabSteps");

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function computeProgress(total, done) {
  if (total === 0) return 0;
  return Math.round((done / total) * 100);
}

function countStats() {
  const allItems = state.lists.flatMap((list) => list.items);
  const purchasedItems = allItems.filter((item) => item.purchased).length;
  const totalSpent = allItems.reduce((sum, item) => {
    if (typeof item.price !== "number" || !Number.isFinite(item.price) || item.price <= 0) return sum;
    return sum + item.price;
  }, 0);

  const totalSteps = state.weddingSteps.length;
  const doneSteps = state.weddingSteps.filter((step) => step.done).length;

  const totalTasks = allItems.length + totalSteps;
  const doneTasks = purchasedItems + doneSteps;

  return {
    itemsTotal: allItems.length,
    itemsDone: purchasedItems,
    stepsTotal: totalSteps,
    stepsDone: doneSteps,
    totalSpent,
    totalTasks,
    doneTasks,
    totalPercent: computeProgress(totalTasks, doneTasks),
    itemPercent: computeProgress(allItems.length, purchasedItems),
    stepPercent: computeProgress(totalSteps, doneSteps)
  };
}

function updateProgress() {
  const stats = countStats();

  progressBar.style.width = `${stats.totalPercent}%`;
  progressText.textContent = `%${stats.totalPercent}`;
  progressMeta.textContent = `${stats.doneTasks} / ${stats.totalTasks} görev tamamlandı`;
  progressTrack.setAttribute("aria-valuenow", String(stats.totalPercent));

  itemsProgressText.textContent = `%${stats.itemPercent}`;
  stepsProgressText.textContent = `%${stats.stepPercent}`;
  spentTotalText.textContent = new Intl.NumberFormat("tr-TR", {
    style: "currency",
    currency: "TRY",
    maximumFractionDigits: 2
  }).format(stats.totalSpent);
}

function createOptionList(item) {
  const ul = document.createElement("ul");
  ul.className = "options-list";

  if (item.options.length === 0) {
    const li = document.createElement("li");
    li.className = "muted-item";
    li.textContent = "Henüz seçenek eklenmedi";
    ul.appendChild(li);
    return ul;
  }

  item.options.forEach((optionText, index) => {
    const li = document.createElement("li");
    li.className = "option-row";

    const text = document.createElement("span");
    text.textContent = optionText;

    const removeBtn = document.createElement("button");
    removeBtn.type = "button";
    removeBtn.className = "option-remove-btn";
    removeBtn.textContent = "Sil";
    removeBtn.addEventListener("click", () => {
      item.options.splice(index, 1);
      if (item.selectedOptionIndex === index) {
        item.selectedOptionIndex = null;
      } else if (item.selectedOptionIndex !== null && item.selectedOptionIndex > index) {
        item.selectedOptionIndex -= 1;
      }
      saveState();
      render();
    });

    const selectBtn = document.createElement("button");
    selectBtn.type = "button";
    selectBtn.className = `option-select-btn${item.selectedOptionIndex === index ? " active" : ""}`;
    selectBtn.textContent = item.selectedOptionIndex === index ? "Seçildi" : "Seç";
    selectBtn.addEventListener("click", () => {
      item.selectedOptionIndex = index;
      saveState();
      render();
    });

    const actions = document.createElement("div");
    actions.className = "option-row-actions";
    actions.append(selectBtn, removeBtn);

    li.append(text, actions);
    ul.appendChild(li);
  });

  return ul;
}

function renderItem(item) {
  const fragment = itemTemplate.content.cloneNode(true);
  const itemCard = fragment.querySelector(".item-card");
  const itemMain = fragment.querySelector(".item-main");
  const check = fragment.querySelector(".item-check");
  const title = fragment.querySelector(".item-title");
  const status = fragment.querySelector(".item-status");
  const optionsBlock = fragment.querySelector(".options-block");
  const optionsHost = fragment.querySelector(".options-list");
  const selectedOptionText = fragment.querySelector(".selected-option-text");
  const priceInput = fragment.querySelector(".item-price-input");
  const optionInput = fragment.querySelector(".option-input");
  const optionAddButton = fragment.querySelector(".option-add-btn");

  title.textContent = item.name;
  check.checked = item.purchased;

  const setStatus = () => {
    if (item.purchased) {
      status.textContent = "Alındı";
      status.className = "item-status done";
      title.classList.add("line");
    } else {
      status.textContent = "Bekliyor";
      status.className = "item-status pending";
      title.classList.remove("line");
    }
  };

  setStatus();

  const builtOptions = createOptionList(item);
  optionsHost.replaceWith(builtOptions);
  selectedOptionText.textContent =
    item.selectedOptionIndex !== null && item.options[item.selectedOptionIndex]
      ? item.options[item.selectedOptionIndex]
      : "Henüz seçilmedi";
  priceInput.value = typeof item.price === "number" && Number.isFinite(item.price) ? String(item.price) : "";

  const setExpanded = () => {
    optionsBlock.classList.toggle("is-collapsed", !item.expanded);
    itemCard.classList.toggle("is-expanded", item.expanded);
    itemMain.setAttribute("aria-expanded", item.expanded ? "true" : "false");
  };

  setExpanded();

  check.addEventListener("change", () => {
    item.purchased = check.checked;
    setStatus();
    saveState();
    render();
  });

  const toggleExpanded = () => {
    const willOpen = !item.expanded;
    state.lists.forEach((listEntry) => {
      listEntry.items.forEach((entry) => {
        entry.expanded = false;
      });
    });

    item.expanded = willOpen;
    saveState();
    render();
  };

  itemMain.addEventListener("click", (event) => {
    if (event.target.closest(".check-row")) return;
    toggleExpanded();
  });

  itemMain.addEventListener("keydown", (event) => {
    if (event.key !== "Enter" && event.key !== " ") return;
    event.preventDefault();
    toggleExpanded();
  });

  optionAddButton.addEventListener("click", () => {
    const value = optionInput.value.trim();
    if (!value) return;

    item.options.push(value);
    saveState();
    render();
  });

  priceInput.addEventListener("input", () => {
    const raw = priceInput.value.trim();
    if (!raw) {
      item.price = null;
      saveState();
      updateProgress();
      return;
    }

    const parsed = Number(raw);
    if (!Number.isFinite(parsed) || parsed < 0) return;
    item.price = parsed;
    if (!item.purchased) item.purchased = true;
    setStatus();
    saveState();
    updateProgress();
  });

  optionInput.addEventListener("keydown", (event) => {
    if (event.key !== "Enter") return;
    event.preventDefault();
    optionAddButton.click();
  });

  return fragment;
}

function renderList(list) {
  const section = document.createElement("section");
  section.className = "list-group";

  const title = document.createElement("h2");
  title.textContent = list.title;

  const caption = document.createElement("p");
  caption.className = "list-caption";
  caption.textContent = list.caption;

  const grid = document.createElement("div");
  grid.className = "items-grid";

  const orderedItems = [...list.items].sort((a, b) => Number(a.purchased) - Number(b.purchased));

  orderedItems.forEach((item) => {
    grid.appendChild(renderItem(item));
  });

  section.append(title, caption, grid);
  return section;
}

function renderStep(step) {
  const fragment = stepTemplate.content.cloneNode(true);
  const check = fragment.querySelector(".step-check");
  const title = fragment.querySelector(".step-title");
  const desc = fragment.querySelector(".step-desc");
  const tag = fragment.querySelector(".step-tag");

  check.checked = step.done;
  title.textContent = step.title;
  desc.textContent = step.description;
  tag.textContent = step.tag;

  if (step.done) {
    title.classList.add("line");
  }

  check.addEventListener("change", () => {
    step.done = check.checked;
    saveState();
    render();
  });

  return fragment;
}

function renderSteps() {
  stepsRoot.innerHTML = "";

  const wrapper = document.createElement("section");
  wrapper.className = "step-group";

  const title = document.createElement("h2");
  title.textContent = "Evlilik Aşamaları Kontrol Listesi";

  const caption = document.createElement("p");
  caption.className = "list-caption";
  caption.textContent = "Yasal başvuru adımları + düğün planlama süreci birleştirilmiştir.";

  const grid = document.createElement("div");
  grid.className = "steps-grid";

  state.weddingSteps.forEach((step) => {
    grid.appendChild(renderStep(step));
  });

  wrapper.append(title, caption, grid);
  stepsRoot.appendChild(wrapper);
}

function setView(view) {
  state.activeView = view;
  saveState();

  const showLists = view === "lists";

  listsRoot.classList.toggle("hidden", !showLists);
  stepsRoot.classList.toggle("hidden", showLists);
  tabLists.classList.toggle("active", showLists);
  tabSteps.classList.toggle("active", !showLists);
}

function render() {
  listsRoot.innerHTML = "";
  state.lists.forEach((list) => {
    listsRoot.appendChild(renderList(list));
  });

  renderSteps();
  setView(state.activeView);
  updateProgress();
}

addItemButton.addEventListener("click", () => {
  const name = newItemNameInput.value.trim();
  if (!name) return;

  const list = state.lists.find((entry) => entry.id === newItemListTypeSelect.value);
  if (!list) return;

  list.items.unshift(makeItem(name));
  newItemNameInput.value = "";
  saveState();
  render();
});

tabLists.addEventListener("click", () => {
  setView("lists");
});

tabSteps.addEventListener("click", () => {
  setView("steps");
});

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  });
}

render();
