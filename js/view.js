import { CATEGORY_OPTIONS } from "./constants.js";

function currency(value) {
  return new Intl.NumberFormat("tr-TR", {
    style: "currency",
    currency: "TRY",
    maximumFractionDigits: 2
  }).format(value);
}

function categoryVisual(category) {
  const map = {
    "Beyaz Esya": "🧊",
    "Elektronik": "🔌",
    "Mutfak": "🍳",
    "Yatak Odasi": "🛏️",
    "Banyo": "🛁",
    "Ev Tekstili": "🧺",
    "Depolama ve Duzen": "🧰",
    "Dekorasyon": "🖼️",
    "Diger": "📦"
  };

  return map[category] || "📦";
}

export function showToast(message, type = "info") {
  const container = document.getElementById("toastContainer");
  if (!container) return;

  const toast = document.createElement("div");
  toast.className = `toast toast-${type}`;
  toast.textContent = message;
  container.appendChild(toast);

  const remove = () => {
    toast.classList.add("toast-out");
    toast.addEventListener("animationend", () => toast.remove(), { once: true });
  };

  const timer = setTimeout(remove, 2800);
  toast.addEventListener("click", () => { clearTimeout(timer); remove(); });
}

export class PlannerView {
  constructor() {
    this.listsRoot = document.getElementById("listsRoot");
    this.stepsRoot = document.getElementById("stepsRoot");
    this.itemTemplate = document.getElementById("itemTemplate");
    this.stepTemplate = document.getElementById("stepTemplate");

    this.progressBar = document.getElementById("progressBar");
    this.progressText = document.getElementById("progressText");
    this.progressMeta = document.getElementById("progressMeta");
    this.progressTrack = document.querySelector(".progress-track");
    this.itemsProgressText = document.getElementById("itemsProgressText");
    this.stepsProgressText = document.getElementById("stepsProgressText");
    this.spentTotalText = document.getElementById("spentTotalText");

    this.newItemNameInput = document.getElementById("newItemName");
    this.newItemListTypeSelect = document.getElementById("newItemListType");
    this.newItemCategorySelect = document.getElementById("newItemCategory");
    this.addItemButton = document.getElementById("addItemButton");
    this.listSearchInput = document.getElementById("listSearchInput");

    this.tabLists = document.getElementById("tabLists");
    this.tabSteps = document.getElementById("tabSteps");

    this.budgetGoalInput = document.getElementById("budgetGoalInput");
    this.budgetGoalStatus = document.getElementById("budgetGoalStatus");
    this.exportBtn = document.getElementById("exportBtn");
  }

  bindGlobalEvents(actions) {
    this.addItemButton.addEventListener("click", () => {
      const name = this.newItemNameInput.value.trim();
      if (!name) return;

      actions.onAddItem({
        name,
        listId: this.newItemListTypeSelect.value,
        category: this.newItemCategorySelect.value
      });

      this.newItemNameInput.value = "";
      this.newItemCategorySelect.value = "Mutfak";
    });

    this.newItemNameInput.addEventListener("keydown", (event) => {
      if (event.key !== "Enter") return;
      event.preventDefault();
      this.addItemButton.click();
    });

    this.tabLists.addEventListener("click", () => {
      actions.onViewChange("lists");
    });

    this.tabSteps.addEventListener("click", () => {
      actions.onViewChange("steps");
    });

    this.listSearchInput.addEventListener("input", () => {
      actions.onSearchChange(this.listSearchInput.value);
    });

    if (this.budgetGoalInput) {
      const savedGoal = localStorage.getItem("dowryBudgetGoal");
      if (savedGoal) this.budgetGoalInput.value = savedGoal;
      this.budgetGoalInput.addEventListener("input", () => {
        localStorage.setItem("dowryBudgetGoal", this.budgetGoalInput.value);
        actions.onBudgetGoalChange(this.budgetGoalInput.value);
      });
    }

    if (this.exportBtn) {
      this.exportBtn.addEventListener("click", () => actions.onExport());
    }
  }

  render(state, stats, actions, uiState = { searchQuery: "" }) {
    this.renderProgress(state, stats);
    this.renderLists(state, actions, uiState.searchQuery);
    this.renderSteps(state, actions);
    this.setView(state.activeView);
  }

  renderProgress(state, stats) {
    this.progressBar.style.width = `${stats.totalPercent}%`;
    this.progressText.textContent = `%${stats.totalPercent}`;
    this.progressMeta.textContent = `${stats.doneTasks} / ${stats.totalTasks} görev tamamlandı`;
    this.progressTrack.setAttribute("aria-valuenow", String(stats.totalPercent));

    this.itemsProgressText.textContent = `%${stats.itemPercent}`;
    this.stepsProgressText.textContent = `%${stats.stepPercent}`;
    this.spentTotalText.textContent = currency(stats.totalSpent);

    // Budget goal status
    if (this.budgetGoalInput && this.budgetGoalStatus) {
      const goalRaw = parseFloat(this.budgetGoalInput.value);
      if (goalRaw > 0) {
        const remaining = goalRaw - stats.totalSpent;
        const isOver = remaining < 0;
        this.budgetGoalStatus.classList.remove("hidden", "under", "over");
        this.budgetGoalStatus.classList.add(isOver ? "over" : "under");
        this.budgetGoalStatus.textContent = isOver
          ? `Bütçe ${currency(Math.abs(remaining))} aşıldı`
          : `Bütçeden ${currency(remaining)} kaldı`;
      } else {
        this.budgetGoalStatus.classList.add("hidden");
      }
    }
  }

  renderLists(state, actions, searchQuery = "") {
    this.listsRoot.innerHTML = "";

    state.lists.forEach((list) => {
      this.listsRoot.appendChild(this.renderList(list, state, actions, searchQuery));
    });
  }

  renderList(list, state, actions, searchQuery) {
    const section = document.createElement("section");
    section.className = "list-group";

    const headerRow = document.createElement("div");
    headerRow.className = "list-header-row";

    const title = document.createElement("h2");
    title.textContent = list.title;

    const doneItems = list.items.filter((i) => i.purchased).length;
    const countBadge = document.createElement("span");
    countBadge.className = "list-count-badge";
    countBadge.textContent = `${doneItems} / ${list.items.length} tamamlandı`;

    headerRow.append(title, countBadge);

    const caption = document.createElement("p");
    caption.className = "list-caption";
    caption.textContent = list.caption;

    const body = document.createElement("div");
    body.className = "items-grid";

    const grouped = new Map();
    CATEGORY_OPTIONS.forEach((category) => grouped.set(category, []));

    const normalizedQuery = searchQuery.trim().toLocaleLowerCase("tr");
    const filteredItems = !normalizedQuery
      ? list.items
      : list.items.filter((item) => {
        const searchPool = [
          item.name,
          item.category,
          ...(item.options || [])
        ]
          .join(" ")
          .toLocaleLowerCase("tr");

        return searchPool.includes(normalizedQuery);
      });

    filteredItems.forEach((item) => {
      const category = CATEGORY_OPTIONS.includes(item.category) ? item.category : "Diger";
      grouped.get(category).push(item);
    });

    CATEGORY_OPTIONS.forEach((category) => {
      const categoryItems = grouped.get(category);
      if (!categoryItems || categoryItems.length === 0) return;
      const doneCount = categoryItems.filter((item) => item.purchased).length;
      const totalCount = categoryItems.length;
      const categoryPercent = totalCount === 0 ? 0 : Math.round((doneCount / totalCount) * 100);

      const categorySection = document.createElement("section");
      categorySection.className = "category-group";

      const categoryHeader = document.createElement("button");
      categoryHeader.type = "button";
      categoryHeader.className = "category-header";

      const categoryHeaderLeft = document.createElement("div");
      categoryHeaderLeft.className = "category-header-left";

      const categoryIcon = document.createElement("span");
      categoryIcon.className = "category-icon";
      categoryIcon.textContent = categoryVisual(category);
      categoryIcon.setAttribute("aria-label", `${category} ikonu`);

      const categoryTitle = document.createElement("h3");
      categoryTitle.className = "category-title";
      categoryTitle.textContent = category;

      const categoryMeta = document.createElement("span");
      categoryMeta.className = "category-meta";
      categoryMeta.title = `${doneCount}/${totalCount} tamamlandı`;

      const categoryMiniGraph = document.createElement("span");
      categoryMiniGraph.className = "category-mini-graph";

      const categoryMiniFill = document.createElement("span");
      categoryMiniFill.className = "category-mini-fill";
      categoryMiniFill.style.width = `${categoryPercent}%`;
      categoryMiniGraph.appendChild(categoryMiniFill);

      const categoryPercentLabel = document.createElement("span");
      categoryPercentLabel.className = "category-percent";
      categoryPercentLabel.textContent = `%${categoryPercent}`;

      categoryMeta.append(categoryMiniGraph, categoryPercentLabel);

      const categoryChevron = document.createElement("span");
      categoryChevron.className = "category-chevron";
      categoryChevron.textContent = "▾";

      const categoryGrid = document.createElement("div");
      categoryGrid.className = "items-grid category-items";

      const expanded = state.categoryVisibility[`${list.id}::${category}`] !== false;
      categorySection.classList.toggle("is-collapsed", !expanded);
      categoryHeader.setAttribute("aria-expanded", expanded ? "true" : "false");

      categoryHeaderLeft.append(categoryIcon, categoryTitle, categoryMeta);
      categoryHeader.append(categoryHeaderLeft, categoryChevron);
      categoryHeader.addEventListener("click", () => actions.onToggleCategory(list.id, category));

      const orderedItems = [...categoryItems].sort((a, b) => Number(a.purchased) - Number(b.purchased));
      orderedItems.forEach((item) => {
        categoryGrid.appendChild(this.renderItem(item, list.id, state, actions));
      });

      categorySection.append(categoryHeader, categoryGrid);
      body.appendChild(categorySection);
    });

    if (!body.childElementCount) {
      const empty = document.createElement("p");
      empty.className = "empty-list-note";
      empty.textContent = normalizedQuery
        ? "Aramaya uygun kalem bulunamadı."
        : "Bu listede henüz kalem yok.";
      body.appendChild(empty);
    }

    section.append(headerRow, caption, body);
    return section;
  }

  renderItem(item, sourceListId, state, actions) {
    const fragment = this.itemTemplate.content.cloneNode(true);

    const itemCard = fragment.querySelector(".item-card");
    const itemMain = fragment.querySelector(".item-main");
    const check = fragment.querySelector(".item-check");
    const title = fragment.querySelector(".item-title");
    const status = fragment.querySelector(".item-status");
    const categoryBadge = fragment.querySelector(".item-category");
    const optionsBlock = fragment.querySelector(".options-block");
    const optionsHost = fragment.querySelector(".options-list");
    const selectedOptionText = fragment.querySelector(".selected-option-text");
    const priceInput = fragment.querySelector(".item-price-input");
    const moveSelect = fragment.querySelector(".item-move-select");
    const moveButton = fragment.querySelector(".item-move-btn");
    const optionInput = fragment.querySelector(".option-input");
    const optionAddButton = fragment.querySelector(".option-add-btn");
    const deleteButton = fragment.querySelector(".item-delete-btn");
    const nameInput = fragment.querySelector(".item-name-input");

    title.textContent = item.name;
    categoryBadge.textContent = item.category || "Diger";
    check.checked = item.purchased;
    if (nameInput) nameInput.value = item.name;

    if (item.purchased) {
      status.textContent = "Alındı";
      status.className = "item-status done";
      title.classList.add("line");
    } else {
      status.textContent = "Bekliyor";
      status.className = "item-status pending";
      title.classList.remove("line");
    }

    const optionsList = this.buildOptionsList(item, actions);
    optionsHost.replaceWith(optionsList);

    selectedOptionText.textContent =
      item.selectedOptionIndex !== null && item.options[item.selectedOptionIndex]
        ? item.options[item.selectedOptionIndex]
        : "Henüz seçilmedi";

    priceInput.value = typeof item.price === "number" && Number.isFinite(item.price) ? String(item.price) : "";

    optionsBlock.classList.toggle("is-collapsed", !item.expanded);
    itemCard.classList.toggle("is-expanded", item.expanded);
    itemMain.setAttribute("aria-expanded", item.expanded ? "true" : "false");

    check.addEventListener("change", () => {
      if (check.checked) {
        itemCard.classList.add("just-purchased");
        itemCard.addEventListener("animationend", () => itemCard.classList.remove("just-purchased"), { once: true });
      }
      actions.onTogglePurchased(item.id, check.checked);
    });

    itemMain.addEventListener("click", (event) => {
      if (event.target.closest(".check-row") || event.target.closest(".item-delete-btn")) return;
      actions.onToggleExpanded(item.id);
    });

    itemMain.addEventListener("keydown", (event) => {
      if (event.key !== "Enter" && event.key !== " ") return;
      event.preventDefault();
      actions.onToggleExpanded(item.id);
    });

    optionAddButton.addEventListener("click", () => {
      const value = optionInput.value.trim();
      if (!value) return;
      actions.onAddOption(item.id, value);
    });

    optionInput.addEventListener("keydown", (event) => {
      if (event.key !== "Enter") return;
      event.preventDefault();
      optionAddButton.click();
    });

    priceInput.addEventListener("input", () => actions.onPriceChange(item.id, priceInput.value));

    deleteButton.addEventListener("click", () => {
      actions.onDeleteItem(item.id);
    });

    const availableTargets = state.lists.filter((list) => list.id !== sourceListId);
    moveSelect.innerHTML = "";
    availableTargets.forEach((list) => {
      const option = document.createElement("option");
      option.value = list.id;
      option.textContent = list.title;
      moveSelect.appendChild(option);
    });

    if (!availableTargets.length) {
      moveSelect.disabled = true;
      moveButton.disabled = true;
    }

    moveButton.addEventListener("click", () => {
      if (!moveSelect.value) return;
      actions.onMoveItem(item.id, moveSelect.value);
    });

    if (nameInput) {
      nameInput.addEventListener("change", () => {
        const newName = nameInput.value.trim();
        if (newName && newName !== item.name) {
          actions.onRenameItem(item.id, newName);
        }
      });
    }

    return fragment;
  }

  buildOptionsList(item, actions) {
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

      const actionsWrap = document.createElement("div");
      actionsWrap.className = "option-row-actions";

      const selectBtn = document.createElement("button");
      selectBtn.type = "button";
      selectBtn.className = `option-select-btn${item.selectedOptionIndex === index ? " active" : ""}`;
      selectBtn.textContent = item.selectedOptionIndex === index ? "Seçildi" : "Seç";
      selectBtn.addEventListener("click", () => actions.onSelectOption(item.id, index));

      const removeBtn = document.createElement("button");
      removeBtn.type = "button";
      removeBtn.className = "option-remove-btn";
      removeBtn.textContent = "Sil";
      removeBtn.addEventListener("click", () => actions.onRemoveOption(item.id, index));

      actionsWrap.append(selectBtn, removeBtn);
      li.append(text, actionsWrap);
      ul.appendChild(li);
    });

    return ul;
  }

  renderSteps(state, actions) {
    this.stepsRoot.innerHTML = "";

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
      grid.appendChild(this.renderStep(step, actions));
    });

    wrapper.append(title, caption, grid);
    this.stepsRoot.appendChild(wrapper);
  }

  renderStep(step, actions) {
    const fragment = this.stepTemplate.content.cloneNode(true);
    const check = fragment.querySelector(".step-check");
    const title = fragment.querySelector(".step-title");
    const desc = fragment.querySelector(".step-desc");
    const tag = fragment.querySelector(".step-tag");

    check.checked = step.done;
    title.textContent = step.title;
    desc.textContent = step.description;
    tag.textContent = step.tag;
    title.classList.toggle("line", step.done);

    check.addEventListener("change", () => {
      actions.onToggleStep(step.id, check.checked);
    });

    return fragment;
  }

  setView(view) {
    const showLists = view === "lists";
    this.listsRoot.classList.toggle("hidden", !showLists);
    this.stepsRoot.classList.toggle("hidden", showLists);
    this.tabLists.classList.toggle("active", showLists);
    this.tabSteps.classList.toggle("active", !showLists);
  }
}
