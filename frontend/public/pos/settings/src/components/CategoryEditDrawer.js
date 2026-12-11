import { CATEGORY_IMAGE_PRESETS } from "../data/seed.js";
import { icons } from "./icons.js";
import { Drawer } from "./Drawer.js";

export function openCategoryEditDrawer({
  drawer,
  category = null,
  isMobileSim,
  onSave,
  onDelete = null,
}) {
  const isNew = !category;
  let draftName = category ? category.name : "";
  let draftImage = category
    ? category.image
    : CATEGORY_IMAGE_PRESETS[0].src;
  let draftSubcategories = category
    ? category.subcategories.map((s) => ({ ...s }))
    : [];
  let draftImageFile = null;
  let draftClearImage = false;

  const container = document.createElement("div");
  container.className = "settings-column";

  // 1. Category Name
  const nameField = document.createElement("div");
  nameField.className = "form-field";
  nameField.innerHTML = `
    <label class="form-label" for="cat-name-input">Category Name</label>
    <input id="cat-name-input" class="form-input" type="text" maxlength="40" placeholder="e.g. Cold Drinks" />
    <p class="form-error is-hidden" id="cat-name-error">Category name is required.</p>
  `;
  const nameInput = nameField.querySelector("#cat-name-input");
  const nameError = nameField.querySelector("#cat-name-error");
  nameInput.value = draftName;
  nameInput.addEventListener("input", (e) => {
    draftName = e.target.value;
    if (draftName.trim()) nameError.classList.add("is-hidden");
  });

  // 2. Category Image Management
  const imgField = document.createElement("div");
  imgField.className = "form-field";
  imgField.innerHTML = `<span class="form-label">Category Image</span>`;

  const uploadRow = document.createElement("div");
  uploadRow.className = "upload-row";
  uploadRow.innerHTML = `
    <img class="upload-row__preview" alt="Selected category preview" />
    <div style="flex: 1; min-width: 0;">
      <div style="font-size: 13px; font-weight: 600;">Custom category image</div>
      <div style="font-size: 12px; color: var(--color-text-muted);">Used in Image Custom display style</div>
    </div>
    <label class="btn btn--secondary btn--sm">
      ${icons.upload}
      <span>Upload</span>
      <input type="file" accept="image/jpeg,image/png,image/webp" class="sr-only" id="cat-img-upload" />
    </label>
  `;
  const previewImg = uploadRow.querySelector(".upload-row__preview");
  previewImg.src = draftImage;

  const presetGrid = document.createElement("div");
  presetGrid.className = "preset-grid";

  const renderPresets = () => {
    presetGrid.innerHTML = "";
    CATEGORY_IMAGE_PRESETS.forEach((preset) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `preset-tile${draftImage === preset.src ? " is-selected" : ""}`;
      btn.innerHTML = `
        <img src="${preset.src}" alt="${preset.label}" />
        <span style="font-size: 11px; font-weight: 600;">${preset.label}</span>
      `;
      btn.addEventListener("click", () => {
        draftImage = preset.src;
        draftImageFile = null;
        draftClearImage = true;
        draftClearImage = Boolean(category?.image?.startsWith('/api/media/'));
        previewImg.src = draftImage;
        renderPresets();
      });
      presetGrid.appendChild(btn);
    });
  };
  renderPresets();

  const fileInput = uploadRow.querySelector("#cat-img-upload");
  fileInput.addEventListener("change", (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    draftImageFile = file;
    draftClearImage = false;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        draftImage = reader.result;
        previewImg.src = draftImage;
        renderPresets();
      }
    };
    reader.readAsDataURL(file);
  });

  imgField.append(uploadRow, presetGrid);

  // 3. Subcategory Management
  const subField = document.createElement("div");
  subField.className = "form-field";
  subField.innerHTML = `<span class="form-label">Subcategories (${draftSubcategories.length})</span>`;
  const subLabel = subField.querySelector(".form-label");

  const subAddRow = document.createElement("div");
  subAddRow.className = "subcat-add-row";
  subAddRow.innerHTML = `
    <input id="subcat-add-input" class="form-input" type="text" maxlength="32" placeholder="Add subcategory (e.g. Matcha)" />
    <button type="button" class="btn btn--secondary btn--sm" id="subcat-add-btn">
      ${icons.plus}
      <span>Add</span>
    </button>
  `;
  const subAddInput = subAddRow.querySelector("#subcat-add-input");
  const subAddBtn = subAddRow.querySelector("#subcat-add-btn");

  const subListEl = document.createElement("div");
  subListEl.className = "subcat-list";

  const addSubcategory = () => {
    const val = subAddInput.value.trim();
    if (!val) return;
    draftSubcategories.push({
      id: `sub-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      name: val,
    });
    subAddInput.value = "";
    renderSubcategories();
    subAddInput.focus();
  };

  subAddBtn.addEventListener("click", addSubcategory);
  subAddInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      addSubcategory();
    }
  });

  const renderSubcategories = () => {
    subLabel.textContent = `Subcategories (${draftSubcategories.length})`;
    subListEl.innerHTML = "";

    if (draftSubcategories.length === 0) {
      const empty = document.createElement("p");
      empty.style.margin = "0";
      empty.style.fontSize = "12px";
      empty.style.color = "var(--color-text-muted)";
      empty.textContent = "No subcategories yet. Add one above.";
      subListEl.appendChild(empty);
      return;
    }

    const openSubcategoryEditor = (sub) => {
      const backdrop = document.createElement("div");
      backdrop.className = "drawer-backdrop";
      backdrop.style.zIndex = "1100";
      const drawerEl = document.createElement("aside");
      drawerEl.className = "drawer";
      drawerEl.style.zIndex = "1101";
      drawerEl.setAttribute("role", "dialog");
      drawerEl.setAttribute("aria-modal", "true");
      drawerEl.setAttribute("aria-hidden", "true");
      document.body.append(backdrop, drawerEl);
      const subDrawer = new Drawer(backdrop, drawerEl);
      const body = document.createElement("div");
      body.className = "settings-column";
      const field = document.createElement("div");
      field.className = "form-field";
      field.innerHTML = '<label class="form-label" for="subcategory-name-edit">Subcategory Name</label><input id="subcategory-name-edit" class="form-input" type="text" maxlength="32" />';
      const input = field.querySelector("input");
      input.value = sub.name;
      body.appendChild(field);
      const footer = document.createElement("div");
      footer.style.display = "flex";
      footer.style.justifyContent = "flex-end";
      footer.style.gap = "10px";
      const cancel = document.createElement("button");
      cancel.type = "button";
      cancel.className = "btn btn--secondary";
      cancel.textContent = "Cancel";
      cancel.addEventListener("click", () => subDrawer.close());
      const save = document.createElement("button");
      save.type = "button";
      save.className = "btn btn--primary";
      save.textContent = "Save Changes";
      save.addEventListener("click", () => {
        const nextName = input.value.trim();
        if (!nextName) { input.focus(); return; }
        sub.name = nextName;
        subDrawer.close();
        renderSubcategories();
      });
      footer.append(cancel, save);
      subDrawer.open({
        title: `Edit "${sub.name}"`,
        bodyEl: body,
        footerEl: footer,
        isMobileSim,
        onClose: () => { backdrop.remove(); drawerEl.remove(); },
      });
    };

    draftSubcategories.forEach((sub, idx) => {
      const row = document.createElement("div");
      row.className = "subcat-item";
      const nameSpan = document.createElement("span");
      nameSpan.className = "subcat-item__name";
      nameSpan.textContent = sub.name;
      const actions = document.createElement("div");
      actions.className = "subcat-item__actions";

      const upBtn = document.createElement("button");
      upBtn.type = "button";
      upBtn.className = "icon-btn";
      upBtn.disabled = idx === 0;
      upBtn.setAttribute("aria-label", `Move ${sub.name} up`);
      upBtn.innerHTML = icons.arrowUp;
      upBtn.addEventListener("click", () => {
        const [moved] = draftSubcategories.splice(idx, 1);
        draftSubcategories.splice(idx - 1, 0, moved);
        renderSubcategories();
      });

      const downBtn = document.createElement("button");
      downBtn.type = "button";
      downBtn.className = "icon-btn";
      downBtn.disabled = idx === draftSubcategories.length - 1;
      downBtn.setAttribute("aria-label", `Move ${sub.name} down`);
      downBtn.innerHTML = icons.arrowDown;
      downBtn.addEventListener("click", () => {
        const [moved] = draftSubcategories.splice(idx, 1);
        draftSubcategories.splice(idx + 1, 0, moved);
        renderSubcategories();
      });

      const editBtn = document.createElement("button");
      editBtn.type = "button";
      editBtn.className = "icon-btn";
      editBtn.setAttribute("aria-label", `Edit subcategory ${sub.name}`);
      editBtn.innerHTML = icons.pencil;
      editBtn.addEventListener("click", () => openSubcategoryEditor(sub));

      const delBtn = document.createElement("button");
      delBtn.type = "button";
      delBtn.className = "icon-btn icon-btn--danger";
      delBtn.setAttribute("aria-label", `Delete subcategory ${sub.name}`);
      delBtn.innerHTML = icons.trash;
      delBtn.addEventListener("click", () => {
        draftSubcategories = draftSubcategories.filter((item) => item.id !== sub.id);
        renderSubcategories();
      });

      actions.append(upBtn, downBtn, editBtn, delBtn);
      row.append(nameSpan, actions);
      subListEl.appendChild(row);
    });
  };

  renderSubcategories();
  subField.append(subAddRow, subListEl);

  container.append(nameField, imgField, subField);

  // Footer
  const footer = document.createElement("div");
  footer.style.display = "flex";
  footer.style.alignItems = "center";
  footer.style.justifyContent = isNew ? "flex-end" : "space-between";
  footer.style.width = "100%";
  footer.style.gap = "10px";

  if (!isNew && typeof onDelete === "function") {
    const deleteBtn = document.createElement("button");
    deleteBtn.type = "button";
    deleteBtn.className = "btn btn--danger btn--sm";
    deleteBtn.innerHTML = `${icons.trash}<span>Delete</span>`;
    deleteBtn.addEventListener("click", () => {
      onDelete(category.id);
      drawer.close();
    });
    footer.appendChild(deleteBtn);
  }

  const rightGroup = document.createElement("div");
  rightGroup.style.display = "flex";
  rightGroup.style.gap = "10px";

  const cancelBtn = document.createElement("button");
  cancelBtn.type = "button";
  cancelBtn.className = "btn btn--secondary";
  cancelBtn.textContent = "Cancel";
  cancelBtn.addEventListener("click", () => drawer.close());

  const saveBtn = document.createElement("button");
  saveBtn.type = "button";
  saveBtn.className = "btn btn--primary";
  saveBtn.textContent = isNew ? "Create Category" : "Save Changes";
  saveBtn.addEventListener("click", () => {
    if (!draftName.trim()) {
      nameError.classList.remove("is-hidden");
      nameInput.focus();
      return;
    }
    onSave({
      name: draftName.trim(),
      image: draftImage,
      imageFile: draftImageFile,
      clearImage: draftClearImage,
      subcategories: draftSubcategories,
    });
    drawer.close();
  });

  rightGroup.append(cancelBtn, saveBtn);
  footer.appendChild(rightGroup);

  drawer.open({
    title: isNew ? "Add Category" : `Edit "${category.name}"`,
    bodyEl: container,
    footerEl: footer,
    isMobileSim,
  });
}
