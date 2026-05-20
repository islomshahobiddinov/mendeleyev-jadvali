// Interaction Logic for Mendeleev Periodic Table App

document.addEventListener("DOMContentLoaded", () => {
  // App State
  let currentLang = "uz";
  let hoveredElement = null;
  let lockedElement = null;
  let activeBlockFilter = null;

  // DOM Elements
  const gridContainer = document.getElementById("periodic-grid");
  const searchInput = document.getElementById("search-input");
  const searchClear = document.getElementById("search-clear");
  const langButtons = document.querySelectorAll(".lang-btn");
  
  // Inspector DOM
  const inspectorPanel = document.getElementById("inspector-panel");
  const inspectorPlaceholder = document.getElementById("inspector-placeholder");
  const inspectorDetails = document.getElementById("inspector-details");
  const lockBadge = document.getElementById("lock-badge");
  
  const detailNumber = document.getElementById("detail-number");
  const detailBlockBadge = document.getElementById("detail-block-badge");
  const detailSymbol = document.getElementById("detail-symbol");
  const detailName = document.getElementById("detail-name");
  const detailWeight = document.getElementById("detail-weight");
  
  const detailState = document.getElementById("detail-state");
  const detailGroup = document.getElementById("detail-group");
  const detailPeriod = document.getElementById("detail-period");
  const detailRowVal = document.getElementById("detail-row-num");
  const detailElectronegativity = document.getElementById("detail-electronegativity");
  const detailMelting = document.getElementById("detail-melting");
  const detailBoiling = document.getElementById("detail-boiling");
  const detailDensity = document.getElementById("detail-density");
  const detailConfig = document.getElementById("detail-config");
  const detailShells = document.getElementById("detail-shells");
  const detailDesc = document.getElementById("detail-desc");

  // Drawer DOM
  const seriesDrawer = document.getElementById("series-drawer");
  const drawerOverlay = document.getElementById("drawer-overlay");
  const drawerTitle = document.getElementById("drawer-title");
  const drawerClose = document.getElementById("drawer-close");
  const seriesElementsGrid = document.getElementById("series-elements-grid");

  // INITIALIZE APP
  init();

  function init() {
    renderTableGrid();
    setupEventListeners();
    updateUIStrings();
  }

  // RENDER MAIN PERIODIC TABLE GRID
  function renderTableGrid() {
    gridContainer.innerHTML = "";

    // 1. Render Left Column Headers (Period & Row)
    const periodHeader = document.createElement("div");
    periodHeader.className = "grid-cell label-cell period-header";
    periodHeader.id = "hdr-periods";
    periodHeader.textContent = "Периоды";
    gridContainer.appendChild(periodHeader);

    const rowHeader = document.createElement("div");
    rowHeader.className = "grid-cell label-cell row-header";
    rowHeader.id = "hdr-rows";
    rowHeader.textContent = "Ряды";
    gridContainer.appendChild(rowHeader);

    // 2. Render Group Headers (I to VIII)
    // Col starts at 3, I-VII take 2 cols each, VIII takes 4 cols.
    const groupNumerals = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII"];
    groupNumerals.forEach((num, index) => {
      const groupHdr = document.createElement("div");
      groupHdr.className = "grid-cell label-cell group-header-main";
      groupHdr.textContent = num;
      
      const startCol = 3 + index * 2;
      if (index === 7) {
        // Group VIII spans 4 columns: 3 for transition metals, 1 for noble gases
        groupHdr.style.gridColumn = `${startCol} / span 4`;
      } else {
        groupHdr.style.gridColumn = `${startCol} / span 2`;
      }
      groupHdr.style.gridRow = "1";
      gridContainer.appendChild(groupHdr);
    });

    // 3. Render Subgroup Labels (a, б)
    for (let i = 0; i < 7; i++) {
      const labelA = document.createElement("div");
      labelA.className = "grid-cell label-cell subgroup-label";
      labelA.textContent = "а";
      labelA.style.gridColumn = `${3 + i * 2}`;
      labelA.style.gridRow = "2";
      gridContainer.appendChild(labelA);

      const labelB = document.createElement("div");
      labelB.className = "grid-cell label-cell subgroup-label";
      labelB.textContent = "б";
      labelB.style.gridColumn = `${4 + i * 2}`;
      labelB.style.gridRow = "2";
      gridContainer.appendChild(labelB);
    }
    
    // Group VIII Subgroups (б spanning cols 17-19, а spanning col 20)
    const labelVIIIb = document.createElement("div");
    labelVIIIb.className = "grid-cell label-cell subgroup-label";
    labelVIIIb.textContent = "б";
    labelVIIIb.style.gridColumn = "17 / span 3";
    labelVIIIb.style.gridRow = "2";
    gridContainer.appendChild(labelVIIIb);

    const labelVIIIa = document.createElement("div");
    labelVIIIa.className = "grid-cell label-cell subgroup-label";
    labelVIIIa.textContent = "а";
    labelVIIIa.style.gridColumn = "20";
    labelVIIIa.style.gridRow = "2";
    gridContainer.appendChild(labelVIIIa);

    // 4. Render Right-side Energy Levels Header
    const energyHdr = document.createElement("div");
    energyHdr.className = "grid-cell label-cell energy-header";
    energyHdr.id = "hdr-energy";
    energyHdr.innerHTML = "Энерг.<br>уровни";
    gridContainer.appendChild(energyHdr);

    // 5. Render Vertical Period Labels (Periods 1-7, matching row spans)
    const periods = [
      { num: 1, startRow: 3, span: 1 },
      { num: 2, startRow: 4, span: 1 },
      { num: 3, startRow: 5, span: 1 },
      { num: 4, startRow: 6, span: 2 },
      { num: 5, startRow: 8, span: 2 },
      { num: 6, startRow: 10, span: 2 },
      { num: 7, startRow: 12, span: 1 }
    ];

    periods.forEach(p => {
      const cell = document.createElement("div");
      cell.className = "grid-cell period-num-cell";
      cell.textContent = p.num;
      cell.style.gridColumn = "1";
      cell.style.gridRow = `${p.startRow} / span ${p.span}`;
      gridContainer.appendChild(cell);
    });

    // 6. Render Vertical Row Labels (Rows 1-10)
    for (let r = 1; r <= 10; r++) {
      const cell = document.createElement("div");
      cell.className = "grid-cell row-num-cell";
      cell.textContent = r;
      cell.style.gridColumn = "2";
      cell.style.gridRow = `${r + 2}`;
      gridContainer.appendChild(cell);
    }

    // 7. Render Energy Shell levels (right side)
    const energyShells = [
      { shells: ["K"], row: 3 },
      { shells: ["L", "K"], row: 4 },
      { shells: ["M", "L", "K"], row: 5 },
      { shells: ["N", "M", "L", "K"], row: 6 },
      { shells: ["N", "M", "L", "K"], row: 7 },
      { shells: ["O", "N", "M", "L", "K"], row: 8 },
      { shells: ["O", "N", "M", "L", "K"], row: 9 },
      { shells: ["P", "O", "N", "M", "L", "K"], row: 10 },
      { shells: ["P", "O", "N", "M", "L", "K"], row: 11 },
      { shells: ["Q", "P", "O", "N", "M", "L", "K"], row: 12 }
    ];

    energyShells.forEach(es => {
      const cell = document.createElement("div");
      cell.className = "grid-cell energy-shell-cell";
      cell.style.gridColumn = "21";
      cell.style.gridRow = `${es.row}`;
      
      es.shells.forEach(s => {
        const span = document.createElement("span");
        span.textContent = s;
        cell.appendChild(span);
      });
      gridContainer.appendChild(cell);
    });

    // 8. Draw Empty Spacers (Background Grid) for aesthetics
    // We populate cells with `.empty-cell` where there are no elements to create a uniform grid layout.
    const elementPositions = new Map();
    PERIODIC_TABLE_DATA.elements.forEach(el => {
      let col;
      if (el.isSeriesCard) {
        col = 7; // Group III 'a'
      } else if (el.group === 8 && el.subCol) {
        col = 16 + el.subCol;
      } else if (el.group === 8 && el.subgroup === "a") {
        col = 20;
      } else {
        col = 2 + (el.group - 1) * 2 + (el.subgroup === "a" ? 1 : 2);
      }
      const row = el.row + 2;
      elementPositions.set(`${col},${row}`, el);
    });

    // Run through columns 3-20, rows 3-12 and put either element or empty cell
    for (let r = 3; r <= 12; r++) {
      for (let c = 3; c <= 20; c++) {
        // Skip rendering multiple cells if it's Group VIII transition block (cols 17-19) on rows that don't have transition metals
        // In rows 3, 4, 5, 7, 9, columns 17-19 are merged or empty. Let's see:
        // Period 1 (Row 3): VIII 'б' (17,18,19) are empty.
        // Period 2 (Row 4): VIII 'б' are empty.
        // Period 3 (Row 5): VIII 'б' are empty.
        // Period 4, Row 5 (Row 7): VIII 'б' are empty.
        // Period 5, Row 7 (Row 9): VIII 'б' are empty.
        
        const posKey = `${c},${r}`;
        if (elementPositions.has(posKey)) {
          const el = elementPositions.get(posKey);
          renderElementCard(el, c, r);
        } else {
          // Check if we should render an empty cell spacer
          const emptyCell = document.createElement("div");
          emptyCell.className = "grid-cell empty-cell";
          emptyCell.style.gridColumn = `${c}`;
          emptyCell.style.gridRow = `${r}`;
          gridContainer.appendChild(emptyCell);
        }
      }
    }

    // 9. Render Lower Oxides & Hydrides Rows at the bottom (Rows 13 and 14)
    // Left Label cell for Oxides
    const oxidesLabel = document.createElement("div");
    oxidesLabel.className = "grid-cell bottom-label-cell";
    oxidesLabel.id = "lbl-oxides-row";
    oxidesLabel.style.gridColumn = "1 / span 2";
    oxidesLabel.style.gridRow = "13";
    oxidesLabel.textContent = "высшие оксиды";
    gridContainer.appendChild(oxidesLabel);

    // Left Label cell for Hydrides
    const hydridesLabel = document.createElement("div");
    hydridesLabel.className = "grid-cell bottom-label-cell";
    hydridesLabel.id = "lbl-hydrides-row";
    hydridesLabel.style.gridColumn = "1 / span 2";
    hydridesLabel.style.gridRow = "14";
    hydridesLabel.textContent = "летучие водородные соединения";
    gridContainer.appendChild(hydridesLabel);

    // Render Oxide & Hydride values matching each group
    PERIODIC_TABLE_DATA.groups.forEach((g, idx) => {
      // Oxides
      const oxideCell = document.createElement("div");
      oxideCell.className = "grid-cell formula-cell";
      oxideCell.innerHTML = g.oxide ? g.oxide : "";
      oxideCell.dataset.group = idx + 1;
      oxideCell.dataset.type = "oxide";
      
      const startCol = 3 + idx * 2;
      if (idx === 7) {
        oxideCell.style.gridColumn = `${startCol} / span 4`;
      } else {
        oxideCell.style.gridColumn = `${startCol} / span 2`;
      }
      oxideCell.style.gridRow = "13";
      gridContainer.appendChild(oxideCell);

      // Hydrides
      const hydrideCell = document.createElement("div");
      hydrideCell.className = "grid-cell formula-cell";
      hydrideCell.innerHTML = g.hydride ? g.hydride : "";
      hydrideCell.dataset.group = idx + 1;
      hydrideCell.dataset.type = "hydride";
      
      if (idx === 7) {
        hydrideCell.style.gridColumn = `${startCol} / span 4`;
      } else {
        hydrideCell.style.gridColumn = `${startCol} / span 2`;
      }
      hydrideCell.style.gridRow = "14";
      gridContainer.appendChild(hydrideCell);
    });

    // Render final blank cell in right corner of oxides/hydrides rows
    const cornerCell1 = document.createElement("div");
    cornerCell1.className = "grid-cell empty-cell";
    cornerCell1.style.gridColumn = "21";
    cornerCell1.style.gridRow = "13";
    gridContainer.appendChild(cornerCell1);

    const cornerCell2 = document.createElement("div");
    cornerCell2.className = "grid-cell empty-cell";
    cornerCell2.style.gridColumn = "21";
    cornerCell2.style.gridRow = "14";
    gridContainer.appendChild(cornerCell2);
  }

  // RENDER SINGLE ELEMENT CARD
  function renderElementCard(el, col, row) {
    const card = document.createElement("div");
    
    if (el.isSeriesCard) {
      card.className = "grid-cell element-card f-block";
      card.dataset.series = el.seriesType;
    } else {
      card.className = `grid-cell element-card ${el.block}-block`;
      card.dataset.number = el.number;
    }

    card.style.gridColumn = `${col}`;
    card.style.gridRow = `${row}`;
    card.id = `el-${el.number}`;

    // Elements layouts
    const numSpan = document.createElement("span");
    numSpan.className = "card-number";
    numSpan.textContent = el.number;
    card.appendChild(numSpan);

    const symSpan = document.createElement("span");
    symSpan.className = "card-symbol";
    symSpan.textContent = el.symbol;
    card.appendChild(symSpan);

    const nameSpan = document.createElement("span");
    nameSpan.className = "card-name";
    nameSpan.textContent = el.name[currentLang];
    card.appendChild(nameSpan);

    const weightSpan = document.createElement("span");
    weightSpan.className = "card-weight";
    weightSpan.textContent = el.weight;
    card.appendChild(weightSpan);

    // Shell occupancies rendered on the right border
    if (el.shells && el.shells.length > 0) {
      const shellsDiv = document.createElement("div");
      shellsDiv.className = "card-shells";
      // We render only the outer shells or last few to look clean, or all. Since cards are small, we print them stack-like.
      el.shells.forEach(s => {
        const shellNum = document.createElement("span");
        shellNum.textContent = s;
        shellsDiv.appendChild(shellNum);
      });
      card.appendChild(shellsDiv);
    }

    // Set dataset properties for easy hover lookup
    card.dataset.block = el.block;
    card.dataset.group = el.group;
    card.dataset.rowNum = el.row;

    gridContainer.appendChild(card);
  }

  // EVENT LISTENERS
  function setupEventListeners() {
    // 1. Elements hover & click (Delegated)
    gridContainer.addEventListener("mouseover", handleTableMouseOver);
    gridContainer.addEventListener("mouseout", handleTableMouseOut);
    gridContainer.addEventListener("click", handleTableClick);

    // 2. Search box
    searchInput.addEventListener("input", handleSearchInput);
    searchClear.addEventListener("click", () => {
      searchInput.value = "";
      handleSearchInput();
      searchInput.focus();
    });

    // 3. Language toggling
    langButtons.forEach(btn => {
      btn.addEventListener("click", (e) => {
        langButtons.forEach(b => b.classList.remove("active"));
        e.target.classList.add("active");
        currentLang = e.target.dataset.lang;
        updateUIStrings();
        
        // Re-render element names inside grid
        document.querySelectorAll(".element-card").forEach(card => {
          const num = card.dataset.number;
          if (num) {
            const el = PERIODIC_TABLE_DATA.elements.find(item => item.number == num || item.number === num);
            if (el) {
              card.querySelector(".card-name").textContent = el.name[currentLang];
            }
          } else if (card.dataset.series) {
            const type = card.dataset.series;
            const cardData = PERIODIC_TABLE_DATA.elements.find(item => item.seriesType === type);
            if (cardData) {
              card.querySelector(".card-name").textContent = cardData.name[currentLang];
            }
          }
        });

        // Re-render active inspector
        if (hoveredElement) {
          updateInspector(hoveredElement);
        } else if (lockedElement) {
          updateInspector(lockedElement);
        }

        // Re-render drawer if open
        if (seriesDrawer.classList.contains("open")) {
          const type = seriesDrawer.dataset.currentSeries;
          openSeriesDrawer(type);
        }
      });
    });

    // 4. Legend filters hover
    document.querySelectorAll(".legend-item").forEach(item => {
      item.addEventListener("mouseenter", (e) => {
        const block = e.currentTarget.dataset.block;
        highlightBlock(block);
      });
      item.addEventListener("mouseleave", () => {
        clearBlockHighlight();
      });
      item.addEventListener("click", (e) => {
        const block = e.currentTarget.dataset.block;
        if (activeBlockFilter === block) {
          activeBlockFilter = null;
          document.querySelectorAll(".legend-item").forEach(li => li.style.transform = "");
          clearBlockHighlight();
        } else {
          activeBlockFilter = block;
          document.querySelectorAll(".legend-item").forEach(li => li.style.transform = "");
          e.currentTarget.style.transform = "scale(1.05) translateY(-2px)";
          highlightBlock(block, true);
        }
      });
    });

    // 5. Inspector Pin/Lock Toggle
    lockBadge.addEventListener("click", toggleLockElement);

    // 6. Drawer close
    drawerClose.addEventListener("click", closeSeriesDrawer);
    drawerOverlay.addEventListener("click", closeSeriesDrawer);
  }

  // TABLE MOUSEOVER HANDLER
  function handleTableMouseOver(e) {
    const card = e.target.closest(".element-card");
    const formulaCell = e.target.closest(".formula-cell");

    if (card) {
      const num = card.dataset.number;
      if (num) {
        const el = PERIODIC_TABLE_DATA.elements.find(item => item.number == num);
        if (el) {
          hoveredElement = el;
          updateInspector(el);
          highlightGroupAndRow(el.group, el.row, el.number);
        }
      } else if (card.dataset.series) {
        // Series card hovered (Lanthanides/Actinides)
        const type = card.dataset.series;
        const el = PERIODIC_TABLE_DATA.elements.find(item => item.seriesType === type);
        hoveredElement = el;
        updateInspector(el);
      }
    } else if (formulaCell) {
      const groupNum = parseInt(formulaCell.dataset.group);
      highlightGroupOnly(groupNum);
    }
  }

  // TABLE MOUSEOUT HANDLER
  function handleTableMouseOut(e) {
    const card = e.target.closest(".element-card");
    const formulaCell = e.target.closest(".formula-cell");

    if (card || formulaCell) {
      hoveredElement = null;
      
      // Revert inspector to locked element if exists, otherwise placeholder
      if (lockedElement) {
        updateInspector(lockedElement);
      } else {
        clearInspector();
      }

      if (!activeBlockFilter) {
        gridContainer.classList.remove("dimmed");
        document.querySelectorAll(".element-card").forEach(c => {
          c.classList.remove("highlighted");
        });
        document.querySelectorAll(".formula-cell").forEach(fc => {
          fc.classList.remove("highlighted");
        });
      } else {
        highlightBlock(activeBlockFilter, true);
      }
    }
  }

  // TABLE CLICK HANDLER
  function handleTableClick(e) {
    const card = e.target.closest(".element-card");
    if (card) {
      if (card.dataset.series) {
        openSeriesDrawer(card.dataset.series);
      } else {
        const num = parseInt(card.dataset.number);
        const el = PERIODIC_TABLE_DATA.elements.find(item => item.number === num);
        if (el) {
          if (lockedElement && lockedElement.number === el.number) {
            // Unlock
            lockedElement = null;
            inspectorPanel.classList.remove("pinned");
          } else {
            // Lock new
            lockedElement = el;
            inspectorPanel.classList.add("pinned");
          }
          updateInspector(el);
        }
      }
    }
  }

  // HIGHLIGHTING LOGIC
  function highlightGroupAndRow(group, row, activeNum) {
    gridContainer.classList.add("dimmed");
    
    document.querySelectorAll(".element-card").forEach(card => {
      const isMatch = (card.dataset.group == group || card.dataset.rowNum == row) || (card.dataset.number == activeNum);
      if (isMatch) {
        card.classList.add("highlighted");
      } else {
        card.classList.remove("highlighted");
      }
    });

    // Highlight bottom formula cells corresponding to the group
    document.querySelectorAll(".formula-cell").forEach(fc => {
      if (fc.dataset.group == group) {
        fc.classList.add("highlighted");
      } else {
        fc.classList.remove("highlighted");
      }
    });
  }

  function highlightGroupOnly(group) {
    gridContainer.classList.add("dimmed");
    document.querySelectorAll(".element-card").forEach(card => {
      if (card.dataset.group == group) {
        card.classList.add("highlighted");
      } else {
        card.classList.remove("highlighted");
      }
    });
    document.querySelectorAll(".formula-cell").forEach(fc => {
      if (fc.dataset.group == group) {
        fc.classList.add("highlighted");
      } else {
        fc.classList.remove("highlighted");
      }
    });
  }

  function highlightBlock(block, persistent = false) {
    if (!persistent && activeBlockFilter) return; // ignore hover highlights if persistent filter is on
    
    gridContainer.classList.add("dimmed");
    document.querySelectorAll(".element-card").forEach(card => {
      if (card.dataset.block === block) {
        card.classList.add("highlighted");
      } else {
        card.classList.remove("highlighted");
      }
    });
  }

  function clearBlockHighlight() {
    if (activeBlockFilter) {
      highlightBlock(activeBlockFilter, true);
      return;
    }
    gridContainer.classList.remove("dimmed");
    document.querySelectorAll(".element-card").forEach(card => {
      card.classList.remove("highlighted");
    });
  }

  // PIN / LOCK ELEMENT
  function toggleLockElement() {
    if (hoveredElement) {
      if (lockedElement && lockedElement.number === hoveredElement.number) {
        lockedElement = null;
        inspectorPanel.classList.remove("pinned");
      } else {
        lockedElement = hoveredElement;
        inspectorPanel.classList.add("pinned");
      }
    } else if (lockedElement) {
      lockedElement = null;
      inspectorPanel.classList.remove("pinned");
      clearInspector();
    }
  }

  // UPDATE INSPECTOR CONTENT
  function updateInspector(el) {
    if (!el) return;

    inspectorPlaceholder.classList.add("hidden");
    inspectorDetails.classList.remove("hidden");

    // Check lock state
    if (lockedElement && lockedElement.number === el.number) {
      inspectorPanel.classList.add("pinned");
    } else {
      inspectorPanel.classList.remove("pinned");
    }

    // Set card visual colors
    const largeCard = document.getElementById("large-card");
    largeCard.className = `element-card-large ${el.block}-block`;

    detailNumber.textContent = el.number;
    detailBlockBadge.textContent = `${el.block}-block`;
    detailSymbol.textContent = el.symbol;
    detailName.textContent = el.name[currentLang];
    
    if (el.isSeriesCard) {
      detailWeight.textContent = el.weight;
      detailState.textContent = PERIODIC_TABLE_DATA.translations[el.state][currentLang];
      detailGroup.textContent = "III";
      detailPeriod.textContent = el.period;
      detailRowVal.textContent = el.row;
      
      detailElectronegativity.textContent = "-";
      detailMelting.textContent = "-";
      detailBoiling.textContent = "-";
      detailDensity.textContent = "-";
      detailConfig.textContent = "-";
      detailShells.innerHTML = "-";
      detailDesc.textContent = el.desc[currentLang];
      return;
    }

    detailWeight.textContent = el.weight;

    // Properties list
    detailState.textContent = el.state ? PERIODIC_TABLE_DATA.translations[el.state][currentLang] : "-";
    
    // Group converting to Roman numeral
    const romanGroups = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII"];
    const subLabel = el.subgroup === "a" ? "a (главная)" : "б (побочная)";
    const subLabelMapped = el.subgroup === "a" ? "a" : "b";
    detailGroup.textContent = `${romanGroups[el.group - 1]} ${subLabelMapped}`;
    
    detailPeriod.textContent = el.period;
    detailRowVal.textContent = el.row;
    
    detailElectronegativity.textContent = el.electronegativity !== null ? el.electronegativity : "-";
    detailMelting.textContent = el.meltingPoint !== null ? `${el.meltingPoint} °C` : "-";
    detailBoiling.textContent = el.boilingPoint !== null ? `${el.boilingPoint} °C` : "-";
    detailDensity.textContent = el.density ? el.density : "-";
    
    // Configurations
    detailConfig.innerHTML = formatConfigSubscripts(el.config);
    
    // Shell displays
    detailShells.innerHTML = "";
    const shellLetters = ["K", "L", "M", "N", "O", "P", "Q"];
    if (el.shells) {
      el.shells.forEach((count, index) => {
        const ring = document.createElement("div");
        ring.className = "shell-ring";
        
        const letter = document.createElement("span");
        letter.className = "shell-letter";
        letter.textContent = shellLetters[index];
        
        const val = document.createElement("span");
        val.className = "shell-count";
        val.textContent = count;
        
        ring.appendChild(letter);
        ring.appendChild(val);
        detailShells.appendChild(ring);
      });
    }

    // Description text
    detailDesc.textContent = el.desc ? el.desc[currentLang] : "";
  }

  // Format electron config superscript indices
  function formatConfigSubscripts(configStr) {
    if (!configStr) return "-";
    return configStr.replace(/([spdf])(\d+)/g, "$1<sup>$2</sup>");
  }

  // CLEAR INSPECTOR TO DEFAULT STATE
  function clearInspector() {
    if (lockedElement) {
      updateInspector(lockedElement);
      return;
    }
    inspectorPlaceholder.classList.remove("hidden");
    inspectorDetails.classList.add("hidden");
    inspectorPanel.classList.remove("pinned");
  }

  // REALTIME SEARCH HANDLER
  function handleSearchInput() {
    const val = searchInput.value.trim().toLowerCase();
    
    if (val === "") {
      searchClear.classList.remove("active");
      gridContainer.classList.remove("dimmed");
      document.querySelectorAll(".element-card").forEach(c => {
        c.classList.remove("highlighted");
      });
      clearInspector();
      return;
    }

    searchClear.classList.add("active");
    gridContainer.classList.add("dimmed");

    let matches = [];

    document.querySelectorAll(".element-card").forEach(card => {
      const num = card.dataset.number;
      const series = card.dataset.series;
      
      let isMatch = false;

      if (num) {
        const el = PERIODIC_TABLE_DATA.elements.find(item => item.number == num);
        if (el) {
          const sym = el.symbol.toLowerCase();
          const name = el.name[currentLang].toLowerCase();
          const numStr = el.number.toString();
          
          if (sym.includes(val) || name.includes(val) || numStr === val) {
            isMatch = true;
            matches.push(el);
          }
        }
      } else if (series) {
        const seriesData = PERIODIC_TABLE_DATA.elements.find(item => item.seriesType === series);
        if (seriesData) {
          const name = seriesData.name[currentLang].toLowerCase();
          if (name.includes(val) || series.includes(val)) {
            isMatch = true;
          }
        }
      }

      if (isMatch) {
        card.classList.add("highlighted");
      } else {
        card.classList.remove("highlighted");
      }
    });

    // If exactly 1 element matches, show details in the sidebar inspector
    if (matches.length === 1) {
      updateInspector(matches[0]);
    }
  }

  // OPEN LANTHANIDE / ACTINIDE DRAWER
  function openSeriesDrawer(seriesType) {
    seriesDrawer.dataset.currentSeries = seriesType;
    
    const elementsList = PERIODIC_TABLE_DATA[seriesType];
    const trans = PERIODIC_TABLE_DATA.translations;
    
    drawerTitle.textContent = seriesType === "lanthanides" 
      ? trans.lanthanidesTitle[currentLang] 
      : trans.actinidesTitle[currentLang];
      
    seriesElementsGrid.innerHTML = "";

    elementsList.forEach(el => {
      const card = document.createElement("div");
      card.className = `series-element-card ${el.block}-block`;
      card.dataset.number = el.number;
      
      card.innerHTML = `
        <span class="card-number">${el.number}</span>
        <span class="card-symbol">${el.symbol}</span>
        <span class="card-name">${el.name[currentLang]}</span>
        <span class="card-weight">${el.weight}</span>
      `;
      
      // Handle drawer elements click to view details in inspector
      card.addEventListener("click", () => {
        // Expand the full properties from the standard periodic table elements if exists
        // Wait, lanthanides/actinides elements are not all in standard elements array (only the series card is).
        // Let's create a temp object or add them to data.js fully if needed. Since they are simple, we populate details in the inspector.
        // We will build a complete details object for the clicked lanthanide/actinide:
        const fullEl = {
          number: el.number,
          symbol: el.symbol,
          weight: el.weight,
          block: el.block,
          period: seriesType === "lanthanides" ? 6 : 7,
          row: seriesType === "lanthanides" ? 8 : 10,
          group: 3,
          subgroup: "a",
          shells: getSeriesShells(el.number),
          config: getSeriesConfig(el.number),
          state: el.state || "solid",
          electronegativity: getSeriesElectronegativity(el.number),
          meltingPoint: getSeriesMelting(el.number),
          boilingPoint: getSeriesBoiling(el.number),
          density: getSeriesDensity(el.number),
          name: el.name,
          desc: getSeriesDesc(el.number, el.name)
        };
        
        lockedElement = fullEl;
        updateInspector(fullEl);
        inspectorPanel.classList.add("pinned");
        
        // Flash animation to show inspector updated
        inspectorPanel.style.transform = "scale(1.02)";
        setTimeout(() => {
          inspectorPanel.style.transform = "";
        }, 150);
      });

      seriesElementsGrid.appendChild(card);
    });

    seriesDrawer.classList.add("open");
    drawerOverlay.classList.add("open");
  }

  function closeSeriesDrawer() {
    seriesDrawer.classList.remove("open");
    drawerOverlay.classList.remove("open");
  }

  // TRANSLATE INTERFACE STRINGS
  function updateUIStrings() {
    const trans = PERIODIC_TABLE_DATA.translations;
    
    // Headers
    document.title = currentLang === "uz" ? "Mendeleyev Davriy Jadvali | Interaktiv" : currentLang === "ru" ? "Таблица Менделеева | Интерактивная" : "Mendeleev Periodic Table | Interactive";
    document.getElementById("app-title").textContent = trans.title[currentLang];
    document.getElementById("app-subtitle").textContent = trans.subtitle[currentLang];
    
    // Placeholders
    searchInput.placeholder = trans.searchPlaceholder[currentLang];
    document.getElementById("legend-text").textContent = trans.legend[currentLang];
    
    // Blocks
    document.getElementById("label-s").textContent = trans.sBlock[currentLang];
    document.getElementById("label-p").textContent = trans.pBlock[currentLang];
    document.getElementById("label-d").textContent = trans.dBlock[currentLang];
    document.getElementById("label-f").textContent = trans.fBlock[currentLang];
    
    // Grid static labels
    const periodHeader = document.getElementById("hdr-periods");
    if (periodHeader) periodHeader.textContent = trans.periodsCol[currentLang];
    
    const rowHeader = document.getElementById("hdr-rows");
    if (rowHeader) rowHeader.textContent = trans.rowsCol[currentLang];
    
    const energyHeader = document.getElementById("hdr-energy");
    if (energyHeader) {
      energyHeader.innerHTML = currentLang === "uz" ? "Energ.<br>qobiqlar" : currentLang === "ru" ? "Энерг.<br>уровни" : "Energy<br>shells";
    }

    const oxRow = document.getElementById("lbl-oxides-row");
    if (oxRow) oxRow.textContent = trans.oxidesRow[currentLang];

    const hydRow = document.getElementById("lbl-hydrides-row");
    if (hydRow) hydRow.textContent = trans.hydridesRow[currentLang];

    // Inspector Labels
    document.getElementById("inspector-title").textContent = trans.detailsTitle[currentLang];
    document.getElementById("inspector-prompt").textContent = trans.detailsHoverPrompt[currentLang];
    
    document.getElementById("lbl-state").textContent = trans.stateLabel[currentLang];
    document.getElementById("lbl-group").textContent = trans.groupLabel[currentLang];
    document.getElementById("lbl-period").textContent = trans.periodLabel[currentLang];
    document.getElementById("lbl-row").textContent = trans.rowLabel[currentLang];
    document.getElementById("lbl-electronegativity").textContent = trans.electronegativityLabel[currentLang];
    document.getElementById("lbl-melting").textContent = trans.meltingPointLabel[currentLang];
    document.getElementById("lbl-boiling").textContent = trans.boilingPointLabel[currentLang];
    document.getElementById("lbl-density").textContent = trans.densityLabel[currentLang];
    document.getElementById("lbl-config").textContent = trans.configLabel[currentLang];
    document.getElementById("lbl-shells").textContent = trans.shellsLabel[currentLang];
  }

  // HELPER DATA RETRIEVER FOR LANTHANIDES & ACTINIDES DETAILED VIEW
  function getSeriesShells(num) {
    // Return approximate shells for series elements
    if (num >= 57 && num <= 71) {
      const base = [2, 8, 18];
      const diff = num - 57;
      // Lanthanides shell 4 (N) builds up from 18 to 32, shell 5 (O) is mostly 9 or 8, shell 6 (P) is 2
      if (num === 57) return [2, 8, 18, 18, 9, 2];
      if (num === 71) return [2, 8, 18, 32, 9, 2];
      return [2, 8, 18, 18 + diff, 8, 2];
    } else {
      const diff = num - 89;
      if (num === 89) return [2, 8, 18, 32, 18, 9, 2];
      if (num === 103) return [2, 8, 18, 32, 32, 9, 2];
      return [2, 8, 18, 32, 18 + diff, 8, 2];
    }
  }

  function getSeriesConfig(num) {
    if (num === 57) return "[Xe] 5d¹ 6s²";
    if (num === 58) return "[Xe] 4f¹ 5d¹ 6s²";
    if (num === 60) return "[Xe] 4f⁴ 6s²";
    if (num === 71) return "[Xe] 4f¹⁴ 5d¹ 6s²";
    if (num === 89) return "[Rn] 6d¹ 7s²";
    if (num === 90) return "[Rn] 6d² 7s²";
    if (num === 92) return "[Rn] 5f³ 6d¹ 7s²";
    return "[Xe] f-orbital transition";
  }

  function getSeriesElectronegativity(num) {
    if (num === 57) return 1.1;
    if (num === 58) return 1.12;
    if (num === 92) return 1.38;
    return 1.1 - 1.3;
  }

  function getSeriesMelting(num) {
    if (num === 57) return 920;
    if (num === 58) return 795;
    if (num === 92) return 1132;
    return 800 - 1500;
  }

  function getSeriesBoiling(num) {
    if (num === 57) return 3464;
    if (num === 58) return 3443;
    if (num === 92) return 4131;
    return 3000;
  }

  function getSeriesDensity(num) {
    if (num === 57) return "6.15 g/cm³";
    if (num === 58) return "6.77 g/cm³";
    if (num === 92) return "19.1 g/cm³";
    return "6.5 - 10.0 g/cm³";
  }

  function getSeriesDesc(num, nameObj) {
    const uzName = nameObj.uz;
    const ruName = nameObj.ru;
    const enName = nameObj.en;
    
    return {
      uz: `${uzName} - Lantanoidlar/Aktinoidlar oilasiga kiruvchi noyob va o'ta faol radioaktiv/metall element.`,
      ru: `${ruName} - редкоземельный/радиоактивный металл, принадлежащий к семейству лантаноидов/актиноидов.`,
      en: `${enName} - a rare-earth/radioactive metal belonging to the lanthanide/actinide family.`
    };
  }
});
