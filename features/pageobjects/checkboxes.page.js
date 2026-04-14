class CheckboxesPage {
  get elements() {
    return {
      header: () => $("h3"),
      checkbox: (num) => $(`(//input[@type="checkbox"])[${num}]`),
    };
  }

  async select(num) {
    const checkbox = await this.elements.checkbox(num);
     const isSelected = await checkbox.isSelected();
     if (!isSelected) {
    await checkbox.click();
     }
  }
}

export default new CheckboxesPage();
