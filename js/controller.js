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
      },
      onViewChange: (viewName) => {
        this.model.setActiveView(viewName);
        this.refresh();
      },
      onSearchChange: (query) => {
        this.searchQuery = query;
        this.refresh();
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
      },
      onToggleExpanded: (itemId) => {
        this.model.toggleItemExpanded(itemId);
        this.refresh();
      },
      onAddOption: (itemId, optionText) => {
        this.model.addOption(itemId, optionText);
        this.refresh();
      },
      onPriceChange: (itemId, price) => {
        this.model.updateItemPrice(itemId, price);
        this.refresh();
      },
      onDeleteItem: (itemId) => {
        this.model.deleteItem(itemId);
        this.refresh();
      },
      onMoveItem: (itemId, targetListId) => {
        this.model.moveItem(itemId, targetListId);
        this.refresh();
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
      },
      onToggleCategory: (listId, category) => {
        this.model.toggleCategoryVisibility(listId, category);
        this.refresh();
      }
    }, {
      searchQuery: this.searchQuery
    });
  }
}
