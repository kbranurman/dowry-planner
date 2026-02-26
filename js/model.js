import {
  STORAGE_KEY,
  CATEGORY_OPTIONS,
  LIST_DEFINITIONS,
  REQUIRED_ITEMS,
  DETAILED_ITEMS,
  DEFAULT_STEPS
} from "./constants.js";

function createId() {
  if (window.crypto && typeof window.crypto.randomUUID === "function") {
    return window.crypto.randomUUID();
  }

  return `id-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function inferCategoryFromName(name) {
  const value = String(name || "").toLocaleLowerCase("tr");

  if (/buzdolabi|çamaşır|camasir|bulaşık|bulasik|fırın|firin|ankastre/.test(value)) return "Beyaz Esya";
  if (/süpürge|supurge|ütü|utu|airfryer|kahve|tost|kettle|blender|mikrodalga|mikser|mixer/.test(value)) return "Elektronik";
  if (/tencere|tava|çatal|catal|kaşık|kasik|bıçak|bicak|yemek|kahvaltı|kahvalti|saklama|mutfak|kalıp|kalip|sunum/.test(value)) return "Mutfak";
  if (/nevresim|yorgan|yastık|yastik|yatak örtüsü|yatak ortusu|pike/.test(value)) return "Yatak Odasi";
  if (/havlu|bornoz|duş|dus|banyo/.test(value)) return "Banyo";
  if (/runner|tekstil/.test(value)) return "Ev Tekstili";
  if (/düzenleyici|duzenleyici|organizer|sepet/.test(value)) return "Depolama ve Duzen";
  if (/abajur|dekor/.test(value)) return "Dekorasyon";
  return "Diger";
}

function makeItem(name, options = [], category = null) {
  return {
    id: createId(),
    name,
    category: category || inferCategoryFromName(name),
    purchased: false,
    options,
    expanded: false,
    selectedOptionIndex: null,
    price: null
  };
}

function makeStep(title, description, tag) {
  return {
    id: createId(),
    title,
    description,
    tag,
    done: false
  };
}

function createDefaultState() {
  return {
    activeView: "lists",
    categoryVisibility: {},
    lists: [
      {
        ...LIST_DEFINITIONS[0],
        items: REQUIRED_ITEMS.map(([name, options]) => makeItem(name, options))
      },
      {
        ...LIST_DEFINITIONS[1],
        items: DETAILED_ITEMS.map(([name, options]) => makeItem(name, options))
      }
    ],
    weddingSteps: DEFAULT_STEPS.map(([title, description, tag]) => makeStep(title, description, tag))
  };
}

function normalizeItem(item) {
  return {
    id: item.id || createId(),
    name: item.name || "Adsiz Kalem",
    category: CATEGORY_OPTIONS.includes(item.category) ? item.category : inferCategoryFromName(item.name),
    purchased: Boolean(item.purchased),
    options: Array.isArray(item.options) ? item.options.filter(Boolean) : [],
    expanded: Boolean(item.expanded),
    selectedOptionIndex: Number.isInteger(item.selectedOptionIndex) ? item.selectedOptionIndex : null,
    price: typeof item.price === "number" && Number.isFinite(item.price) ? item.price : null
  };
}

function normalizeState(rawState) {
  const defaults = createDefaultState();
  if (!rawState || !Array.isArray(rawState.lists) || !Array.isArray(rawState.weddingSteps)) {
    return defaults;
  }

  const normalizedLists = LIST_DEFINITIONS.map((listDef) => {
    const incoming = rawState.lists.find((list) => list.id === listDef.id);
    return {
      ...listDef,
      items: Array.isArray(incoming?.items) ? incoming.items.map(normalizeItem) : []
    };
  });

  const normalizedSteps = rawState.weddingSteps.map((step) => ({
    id: step.id || createId(),
    title: step.title || "Adsiz Adim",
    description: step.description || "",
    tag: step.tag || "Diger",
    done: Boolean(step.done)
  }));

  return {
    activeView: rawState.activeView === "steps" ? "steps" : "lists",
    categoryVisibility:
      rawState.categoryVisibility && typeof rawState.categoryVisibility === "object"
        ? rawState.categoryVisibility
        : {},
    lists: normalizedLists,
    weddingSteps: normalizedSteps
  };
}

function getCategoryKey(listId, category) {
  return `${listId}::${category}`;
}

export class PlannerModel {
  constructor() {
    this.state = this.loadState();
  }

  loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return createDefaultState();
      return normalizeState(JSON.parse(raw));
    } catch {
      return createDefaultState();
    }
  }

  saveState() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(this.state));
  }

  getState() {
    return this.state;
  }

  getStats() {
    const allItems = this.state.lists.flatMap((list) => list.items);
    const itemsDone = allItems.filter((item) => item.purchased).length;
    const stepsDone = this.state.weddingSteps.filter((step) => step.done).length;

    const totalSpent = allItems.reduce((sum, item) => {
      if (!item.purchased) return sum;
      if (typeof item.price !== "number" || !Number.isFinite(item.price) || item.price <= 0) return sum;
      return sum + item.price;
    }, 0);

    const itemsTotal = allItems.length;
    const stepsTotal = this.state.weddingSteps.length;
    const totalTasks = itemsTotal + stepsTotal;
    const doneTasks = itemsDone + stepsDone;

    return {
      itemsTotal,
      itemsDone,
      stepsTotal,
      stepsDone,
      totalTasks,
      doneTasks,
      totalSpent,
      itemPercent: this.computePercent(itemsDone, itemsTotal),
      stepPercent: this.computePercent(stepsDone, stepsTotal),
      totalPercent: this.computePercent(doneTasks, totalTasks)
    };
  }

  computePercent(done, total) {
    if (total === 0) return 0;
    return Math.round((done / total) * 100);
  }

  setActiveView(view) {
    this.state.activeView = view === "steps" ? "steps" : "lists";
    this.saveState();
  }

  addItem({ listId, name, category }) {
    const list = this.state.lists.find((entry) => entry.id === listId);
    if (!list) return;

    list.items.unshift(makeItem(name, [], category));
    this.saveState();
  }

  toggleItemPurchased(itemId, value) {
    const context = this.findItemContext(itemId);
    if (!context) return;

    context.item.purchased = Boolean(value);
    this.saveState();
  }

  updateItemPrice(itemId, rawValue) {
    const context = this.findItemContext(itemId);
    if (!context) return;

    const value = String(rawValue ?? "").trim();
    if (!value) {
      context.item.price = null;
      this.saveState();
      return;
    }

    const parsed = Number(value);
    if (!Number.isFinite(parsed) || parsed < 0) return;
    context.item.price = parsed;
    this.saveState();
  }

  addOption(itemId, optionText) {
    const context = this.findItemContext(itemId);
    if (!context) return;

    context.item.options.push(optionText);
    this.saveState();
  }

  removeOption(itemId, optionIndex) {
    const context = this.findItemContext(itemId);
    if (!context) return;

    context.item.options.splice(optionIndex, 1);
    if (context.item.selectedOptionIndex === optionIndex) {
      context.item.selectedOptionIndex = null;
    } else if (context.item.selectedOptionIndex !== null && context.item.selectedOptionIndex > optionIndex) {
      context.item.selectedOptionIndex -= 1;
    }

    this.saveState();
  }

  selectOption(itemId, optionIndex) {
    const context = this.findItemContext(itemId);
    if (!context) return;

    context.item.selectedOptionIndex = optionIndex;
    this.saveState();
  }

  toggleItemExpanded(itemId) {
    const context = this.findItemContext(itemId);
    if (!context) return;

    const willOpen = !context.item.expanded;
    this.state.lists.forEach((list) => {
      list.items.forEach((item) => {
        item.expanded = false;
      });
    });

    context.item.expanded = willOpen;
    this.saveState();
  }

  renameItem(itemId, newName) {
    const context = this.findItemContext(itemId);
    if (!context) return;
    context.item.name = newName;
    this.saveState();
  }

  deleteItem(itemId) {
    this.state.lists.forEach((list) => {
      list.items = list.items.filter((item) => item.id !== itemId);
    });

    this.saveState();
  }

  moveItem(itemId, targetListId) {
    const context = this.findItemContext(itemId);
    if (!context) return;

    const targetList = this.state.lists.find((list) => list.id === targetListId);
    if (!targetList || targetList.id === context.list.id) return;

    context.list.items = context.list.items.filter((item) => item.id !== itemId);
    context.item.expanded = false;
    targetList.items.unshift(context.item);
    this.saveState();
  }

  toggleStep(stepId, doneValue) {
    const step = this.state.weddingSteps.find((entry) => entry.id === stepId);
    if (!step) return;

    step.done = Boolean(doneValue);
    this.saveState();
  }

  toggleCategoryVisibility(listId, category) {
    const key = getCategoryKey(listId, category);
    const current = this.state.categoryVisibility[key] !== false;
    this.state.categoryVisibility[key] = !current;
    this.saveState();
  }

  isCategoryExpanded(listId, category) {
    const key = getCategoryKey(listId, category);
    return this.state.categoryVisibility[key] !== false;
  }

  findItemContext(itemId) {
    for (const list of this.state.lists) {
      const index = list.items.findIndex((item) => item.id === itemId);
      if (index !== -1) {
        return {
          list,
          index,
          item: list.items[index]
        };
      }
    }

    return null;
  }
}
