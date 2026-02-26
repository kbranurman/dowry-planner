import { showToast } from "./view.js";

export class PlannerController {
  constructor(model, view) {
    this.model = model;
    this.view = view;
    this.searchQuery = "";
  }

  init() {
    this.view.bindGlobalEvents({
      onAddItem: (payload) => {
        this.model.addItem(payload);
        this.refresh();
        showToast(`"${payload.name}" listeye eklendi`, "success");
      },
      onViewChange: (viewName) => {
        this.model.setActiveView(viewName);
        this.refresh();
      },
      onSearchChange: (query) => {
        this.searchQuery = query;
        this.refresh();
      },
      onBudgetGoalChange: () => {
        this.refresh();
      },
      onExport: () => {
        this._exportData();
      }
    });

    this.refresh();
  }

  refresh() {
    const state = this.model.getState();
    const stats = this.model.getStats();

    this.view.render(state, stats, {
      onTogglePurchased: (itemId, purchased) => {
        this.model.toggleItemPurchased(itemId, purchased);
        this.refresh();
        if (purchased) showToast("Kalem satın alındı ✓", "success");
      },
      onToggleExpanded: (itemId) => {
        this.model.toggleItemExpanded(itemId);
        this.refresh();
      },
      onAddOption: (itemId, optionText) => {
        this.model.addOption(itemId, optionText);
        this.refresh();
        showToast("Seçenek eklendi", "info");
      },
      onPriceChange: (itemId, price) => {
        this.model.updateItemPrice(itemId, price);
        this.refresh();
      },
      onDeleteItem: (itemId) => {
        this.model.deleteItem(itemId);
        this.refresh();
        showToast("Kalem silindi", "error");
      },
      onMoveItem: (itemId, targetListId) => {
        const targetList = this.model.getState().lists.find((l) => l.id === targetListId);
        this.model.moveItem(itemId, targetListId);
        this.refresh();
        if (targetList) showToast(`Kalem "${targetList.title}"'e taşındı`, "info");
      },
      onRemoveOption: (itemId, optionIndex) => {
        this.model.removeOption(itemId, optionIndex);
        this.refresh();
      },
      onSelectOption: (itemId, optionIndex) => {
        this.model.selectOption(itemId, optionIndex);
        this.refresh();
      },
      onToggleStep: (stepId, done) => {
        this.model.toggleStep(stepId, done);
        this.refresh();
        if (done) showToast("Adım tamamlandı ✓", "success");
      },
      onToggleCategory: (listId, category) => {
        this.model.toggleCategoryVisibility(listId, category);
        this.refresh();
      },
      onRenameItem: (itemId, newName) => {
        this.model.renameItem(itemId, newName);
        this.refresh();
        showToast("Kalem adı güncellendi", "info");
      }
    }, {
      searchQuery: this.searchQuery
    });
  }

  _exportData() {
    const state = this.model.getState();
    const stats = this.model.getStats();
    const exportPayload = {
      exportedAt: new Date().toISOString(),
      stats,
      lists: state.lists,
      weddingSteps: state.weddingSteps
    };
    const blob = new Blob([JSON.stringify(exportPayload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `ceyiz-planlama-${new Date().toLocaleDateString("tr-TR").replace(/\./g, "-")}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast("Veri dışa aktarıldı 📥", "success");
  }
}
