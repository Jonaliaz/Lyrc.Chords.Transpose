/**
 * LyrChords Transposer - Lógica de la Aplicación
 */

(function () {
  'use strict';

  // Referencias a elementos del DOM
  const elements = {
    // Transposición
    btnTransposeDown: document.getElementById('btnTransposeDown'),
    btnTransposeUp: document.getElementById('btnTransposeUp'),
    btnResetTranspose: document.getElementById('btnResetTranspose'),
    transposeDisplay: document.getElementById('transposeDisplay'),
    targetKeySelect: document.getElementById('targetKeySelect'),
    capoSelect: document.getElementById('capoSelect'),
    btnNotationEnglish: document.getElementById('btnNotationEnglish'),
    btnNotationLatin: document.getElementById('btnNotationLatin'),
    btnAccidentalSharp: document.getElementById('btnAccidentalSharp'),
    btnAccidentalFlat: document.getElementById('btnAccidentalFlat'),

    // Editor
    songInput: document.getElementById('songInput'),
    singerInput: document.getElementById('singerInput'),
    btnClearSinger: document.getElementById('btnClearSinger'),
    btnFormatTwoLines: document.getElementById('btnFormatTwoLines'),
    btnOpenInsertModal: document.getElementById('btnOpenInsertModal'),
    quickChordContainer: document.getElementById('quickChordContainer'),
    charCountDisplay: document.getElementById('charCountDisplay'),
    activeProjectBadge: document.getElementById('activeProjectBadge'),
    unsavedChangesBadge: document.getElementById('unsavedChangesBadge'),

    // Visor / Partitura
    songSheet: document.getElementById('songSheet'),
    sheetContainerWrapper: document.getElementById('sheetContainerWrapper'),
    sheetBody: document.getElementById('sheetBody'),
    sheetSongTitle: document.getElementById('sheetSongTitle'),
    sheetSongArtist: document.getElementById('sheetSongArtist'),
    sheetKeyBadge: document.getElementById('sheetKeyBadge'),
    sheetCapoBadge: document.getElementById('sheetCapoBadge'),
    sheetTransposeBadge: document.getElementById('sheetTransposeBadge'),
    sheetSingerBadge: document.getElementById('sheetSingerBadge'),
    sheetSingerText: document.getElementById('sheetSingerText'),
    sheetSingerInlineEdit: document.getElementById('sheetSingerInlineEdit'),
    sheetSingerInlineInput: document.getElementById('sheetSingerInlineInput'),
    btnSheetSingerConfirm: document.getElementById('btnSheetSingerConfirm'),

    // Visor Controles
    btnViewerTransposeDown: document.getElementById('btnViewerTransposeDown'),
    btnViewerTransposeUp: document.getElementById('btnViewerTransposeUp'),
    btnViewerResetTranspose: document.getElementById('btnViewerResetTranspose'),
    viewerTransposeDisplay: document.getElementById('viewerTransposeDisplay'),
    viewerKeyDisplay: document.getElementById('viewerKeyDisplay'),
    btnFontDec: document.getElementById('btnFontDec'),
    btnFontInc: document.getElementById('btnFontInc'),
    fontSizeDisplay: document.getElementById('fontSizeDisplay'),
    btnAutoScroll: document.getElementById('btnAutoScroll'),
    scrollSpeedRange: document.getElementById('scrollSpeedRange'),
    btnToggleFullscreen: document.getElementById('btnToggleFullscreen'),
    viewerPanel: document.getElementById('viewerPanel'),

    // Acompañamiento por Tempo & Metrónomo
    btnToggleTempoCompanion: document.getElementById('btnToggleTempoCompanion'),
    tempoCompanionBar: document.getElementById('tempoCompanionBar'),
    btnTempoPlayPause: document.getElementById('btnTempoPlayPause'),
    btnTempoStop: document.getElementById('btnTempoStop'),
    btnTempoPrev: document.getElementById('btnTempoPrev'),
    btnTempoNext: document.getElementById('btnTempoNext'),
    bpmDisplay: document.getElementById('bpmDisplay'),
    bpmSlider: document.getElementById('bpmSlider'),
    btnBpmDec: document.getElementById('btnBpmDec'),
    btnBpmInc: document.getElementById('btnBpmInc'),
    btnTapTempo: document.getElementById('btnTapTempo'),
    timeSignatureSelect: document.getElementById('timeSignatureSelect'),
    beatsPerChordSelect: document.getElementById('beatsPerChordSelect'),
    btnToggleSound: document.getElementById('btnToggleSound'),
    btnToggleCountIn: document.getElementById('btnToggleCountIn'),
    beatLedsContainer: document.getElementById('beatLedsContainer'),
    tempoCountInIndicator: document.getElementById('tempoCountInIndicator'),
    btnCloseTempoBar: document.getElementById('btnCloseTempoBar'),

    // Acciones Generales & Proyectos
    btnProjectMenu: document.getElementById('btnProjectMenu'),
    projectDropdownMenu: document.getElementById('projectDropdownMenu'),
    projectSelector: document.getElementById('projectSelector'),
    groupUserProjects: document.getElementById('groupUserProjects'),
    btnOpenProjects: document.getElementById('btnOpenProjects'),
    btnSaveProject: document.getElementById('btnSaveProject'),
    btnSaveAsProject: document.getElementById('btnSaveAsProject'),
    btnNewSong: document.getElementById('btnNewSong'),
    btnExportPdf: document.getElementById('btnExportPdf'),
    btnPrint: document.getElementById('btnPrint'),
    btnToggleTheme: document.getElementById('btnToggleTheme'),

    // Modal de Acordes
    chordModal: document.getElementById('chordModal'),
    btnCloseModal: document.getElementById('btnCloseModal'),
    btnCancelModal: document.getElementById('btnCancelModal'),
    btnConfirmInsertChord: document.getElementById('btnConfirmInsertChord'),
    modalRootNote: document.getElementById('modalRootNote'),
    modalChordQuality: document.getElementById('modalChordQuality'),
    modalBassNote: document.getElementById('modalBassNote'),
    modalChordPreview: document.getElementById('modalChordPreview'),

    // Modal Gestor de Proyectos
    projectsModal: document.getElementById('projectsModal'),
    btnCloseProjectsModal: document.getElementById('btnCloseProjectsModal'),
    btnModalCloseOnly: document.getElementById('btnModalCloseOnly'),
    btnModalNewSong: document.getElementById('btnModalNewSong'),
    btnEmptyNewProject: document.getElementById('btnEmptyNewProject'),
    projectSearchInput: document.getElementById('projectSearchInput'),
    userProjectsList: document.getElementById('userProjectsList'),
    emptyProjectsView: document.getElementById('emptyProjectsView'),
    userProjectsCountBadge: document.getElementById('userProjectsCountBadge'),
    btnExportAllBackup: document.getElementById('btnExportAllBackup'),
    btnTriggerImportFile: document.getElementById('btnTriggerImportFile'),
    importFileInput: document.getElementById('importFileInput'),
    chkStartupModal: document.getElementById('chkStartupModal'),

    // Modal Guardar Proyecto
    saveProjectModal: document.getElementById('saveProjectModal'),
    saveProjectModalTitle: document.getElementById('saveProjectModalTitle'),
    saveProjectForm: document.getElementById('saveProjectForm'),
    btnCloseSaveModal: document.getElementById('btnCloseSaveModal'),
    btnCancelSaveModal: document.getElementById('btnCancelSaveModal'),
    saveProjTitle: document.getElementById('saveProjTitle'),
    saveProjArtist: document.getElementById('saveProjArtist'),
    saveProjSinger: document.getElementById('saveProjSinger'),
    saveProjKey: document.getElementById('saveProjKey'),
    saveProjCapo: document.getElementById('saveProjCapo'),

    // Modal Confirmación de Cambios Sin Guardar
    confirmUnsavedModal: document.getElementById('confirmUnsavedModal'),
    btnCloseUnsavedModal: document.getElementById('btnCloseUnsavedModal'),
    btnCancelUnsavedAction: document.getElementById('btnCancelUnsavedAction'),
    btnDiscardUnsavedAction: document.getElementById('btnDiscardUnsavedAction'),
    btnSaveUnsavedAction: document.getElementById('btnSaveUnsavedAction'),
    unsavedProjectTitle: document.getElementById('unsavedProjectTitle'),

    // Workspace & Vista
    workspaceContainer: document.getElementById('workspaceContainer'),
    workspaceResizer: document.getElementById('workspaceResizer'),
    btnToggleEditor: document.getElementById('btnToggleEditor'),
    btnHideEditor: document.getElementById('btnHideEditor'),
    btnShowEditor: document.getElementById('btnShowEditor'),
    toggleEditorIcon: document.getElementById('toggleEditorIcon'),
    toggleEditorText: document.getElementById('toggleEditorText'),

    // Acciones Móviles & Menú Adaptativo
    btnMenuToggleTheme: document.getElementById('btnMenuToggleTheme'),
    btnMenuNotation: document.getElementById('btnMenuNotation'),
    menuNotationLabel: document.getElementById('menuNotationLabel'),
    btnMenuAccidental: document.getElementById('btnMenuAccidental'),
    menuAccidentalLabel: document.getElementById('menuAccidentalLabel'),
    btnMenuWakeLock: document.getElementById('btnMenuWakeLock'),
    menuWakeLockLabel: document.getElementById('menuWakeLockLabel'),

    // Navegación Móvil Inferior (Android & Smartphones)
    mobileNavBar: document.getElementById('mobileNavBar'),
    btnMobileTabSheet: document.getElementById('btnMobileTabSheet'),
    btnMobileTabEditor: document.getElementById('btnMobileTabEditor'),
    btnMobileTabTempo: document.getElementById('btnMobileTabTempo'),
    btnMobileTabFullscreen: document.getElementById('btnMobileTabFullscreen'),
    themeColorMeta: document.getElementById('themeColorMeta'),

    // Toast
    toastNotification: document.getElementById('toastNotification')
  };

  // Estado de la aplicación
  const state = {
    semitones: 0,
    capo: 0,
    notation: 'english', // 'english' | 'latin'
    preferSharps: true,
    fontSize: 17,
    autoScrollRunning: false,
    autoScrollInterval: null,
    currentKey: 'C',
    originalKey: 'C',
    mobileView: 'sheet', // 'sheet' | 'editor'

    // Estado de Proyectos
    currentProjectId: null,
    cleanSnapshot: '', // Contenido de referencia para detectar si hay cambios sin guardar
    saveModalMode: 'save', // 'save' | 'saveAs'
    pendingAction: null // Acción a ejecutar tras guardar o descartar
  };

  // Lista de tonalidades estándar para los selectores
  const ALL_KEYS = [
    { eng: 'C', lat: 'Do' },
    { eng: 'C#', lat: 'Do#' },
    { eng: 'Db', lat: 'Reb' },
    { eng: 'D', lat: 'Re' },
    { eng: 'D#', lat: 'Re#' },
    { eng: 'Eb', lat: 'Mib' },
    { eng: 'E', lat: 'Mi' },
    { eng: 'F', lat: 'Fa' },
    { eng: 'F#', lat: 'Fa#' },
    { eng: 'Gb', lat: 'Solb' },
    { eng: 'G', lat: 'Sol' },
    { eng: 'Ab', lat: 'Lab' },
    { eng: 'A', lat: 'La' },
    { eng: 'A#', lat: 'La#' },
    { eng: 'Bb', lat: 'Sib' },
    { eng: 'B', lat: 'Si' },
    // Menores comunes
    { eng: 'Am', lat: 'Lam' },
    { eng: 'Bm', lat: 'Sim' },
    { eng: 'Cm', lat: 'Dom' },
    { eng: 'Dm', lat: 'Rem' },
    { eng: 'Em', lat: 'Mim' },
    { eng: 'Fm', lat: 'Fam' },
    { eng: 'Gm', lat: 'Solm' },
    { eng: 'F#m', lat: 'Fa#m' }
  ];

  /**
   * Muestra un mensaje toast flotante en pantalla
   */
  let toastTimeout = null;
  function showToast(message, type = 'success', duration = 3000) {
    if (!elements.toastNotification) return;
    clearTimeout(toastTimeout);

    let alertClass = 'alert-info';
    if (type === 'success') alertClass = 'alert-success';
    if (type === 'warning') alertClass = 'alert-warning';
    if (type === 'error') alertClass = 'alert-error';

    elements.toastNotification.innerHTML = `<div class="alert ${alertClass} shadow-xl text-sm font-semibold py-2 px-4 border border-base-content/15"><span>${escapeHtml(message)}</span></div>`;
    elements.toastNotification.style.display = 'block';

    toastTimeout = setTimeout(() => {
      elements.toastNotification.innerHTML = '';
      elements.toastNotification.style.display = 'none';
    }, duration);
  }

  /**
   * Comprueba si el contenido actual tiene cambios sin guardar respecto a la última versión limpia
   */
  function isDirty() {
    const currentText = elements.songInput.value;
    return currentText !== state.cleanSnapshot;
  }

  /**
   * Actualiza los indicadores visuales de estado del proyecto (nombre y cambios sin guardar)
   */
  function updateProjectStatusUI() {
    const dirty = isDirty();
    if (elements.unsavedChangesBadge) {
      elements.unsavedChangesBadge.style.display = dirty ? 'inline-flex' : 'none';
    }

    if (elements.activeProjectBadge) {
      if (state.currentProjectId) {
        const proj = ProjectsManager.getById(state.currentProjectId);
        if (proj) {
          elements.activeProjectBadge.textContent = proj.title;
          elements.activeProjectBadge.title = `Proyecto guardado: ${proj.title} (ID: ${proj.id})`;
        } else {
          elements.activeProjectBadge.textContent = 'Sin Guardar';
          elements.activeProjectBadge.title = 'Canción no guardada como proyecto';
        }
      } else {
        elements.activeProjectBadge.textContent = 'Sin Guardar';
        elements.activeProjectBadge.title = 'Canción no guardada como proyecto';
      }
    }
  }

  /**
   * Inicialización del programa
   */
  function init() {
    populateKeySelector();
    populateSaveModalKeySelector();
    populateProjectSelector();
    bindEvents();
    bindProjectEvents();
    initWorkspaceResizer();
    initTempoCompanion();

    // Cargar tema guardado
    try {
      const savedTheme = localStorage.getItem('lyrchords_theme');
      if (savedTheme === 'light') {
        document.body.classList.add('light-theme');
        document.documentElement.setAttribute('data-theme', 'light');
      } else {
        document.documentElement.setAttribute('data-theme', 'dark');
      }
    } catch (e) {}

    // Cargar opciones guardadas
    const settings = ProjectsManager.getSettings();
    if (elements.chkStartupModal) {
      elements.chkStartupModal.checked = settings.showStartupModal !== false;
    }

    // Comprobar si había un proyecto activo previamente
    const lastProjId = ProjectsManager.getCurrentProjectId();
    let loaded = false;
    if (lastProjId) {
      const proj = ProjectsManager.getById(lastProjId);
      if (proj) {
        loadProject(proj.id, true);
        loaded = true;
      }
    }

    if (!loaded) {
      const savedSong = localStorage.getItem('lyrchords_current_song');
      if (savedSong && savedSong.trim().length > 0) {
        elements.songInput.value = savedSong;
        state.cleanSnapshot = savedSong;
        state.currentProjectId = null;
        render();
      } else {
        loadBlankSong(true);
      }
    }

    // Si está habilitado mostrar el gestor al abrir la app, abrirlo
    if (settings.showStartupModal !== false) {
      setTimeout(() => {
        openProjectsModal('tab-user-projects');
      }, 150);
    }

    // Inicialización adaptativa para pantallas móviles (Android / Smartphones)
    if (window.innerWidth <= 640) {
      state.fontSize = 15;
      if (elements.fontSizeDisplay) elements.fontSizeDisplay.textContent = '15px';
      if (elements.songSheet) elements.songSheet.style.fontSize = '15px';
    }

    // Manejo de teclado virtual en Android para evitar que la barra inferior tape el editor
    if (window.visualViewport) {
      window.visualViewport.addEventListener('resize', () => {
        const isKeyboardOpen = window.visualViewport.height < window.innerHeight * 0.75;
        if (elements.mobileNavBar) {
          elements.mobileNavBar.style.display = (isKeyboardOpen && state.mobileView === 'editor') ? 'none' : '';
        }
      });
    }

    // Inicializar iconos de Lucide
    if (typeof lucide !== 'undefined') {
      lucide.createIcons();
    }
  }

  /**
   * Llena las opciones del selector de tonalidad principal
   */
  function populateKeySelector() {
    elements.targetKeySelect.innerHTML = '';
    const optGroupMajor = document.createElement('optgroup');
    optGroupMajor.label = 'Tonalidades Mayores';
    const optGroupMinor = document.createElement('optgroup');
    optGroupMinor.label = 'Tonalidades Menores';

    ALL_KEYS.forEach(k => {
      const option = document.createElement('option');
      option.value = k.eng;
      const label = state.notation === 'latin' ? `${k.lat} (${k.eng})` : `${k.eng} (${k.lat})`;
      option.textContent = label;

      if (k.eng.endsWith('m')) {
        optGroupMinor.appendChild(option);
      } else {
        optGroupMajor.appendChild(option);
      }
    });

    elements.targetKeySelect.appendChild(optGroupMajor);
    elements.targetKeySelect.appendChild(optGroupMinor);
  }

  /**
   * Llena las opciones del selector de tonalidad en el modal de guardado
   */
  function populateSaveModalKeySelector() {
    if (!elements.saveProjKey) return;
    elements.saveProjKey.innerHTML = '';
    ALL_KEYS.forEach(k => {
      const option = document.createElement('option');
      option.value = k.eng;
      option.textContent = `${k.eng} (${k.lat})`;
      elements.saveProjKey.appendChild(option);
    });
  }

  /**
   * Llena las opciones del selector dropdown en el header (proyectos guardados)
   */
  function populateProjectSelector() {
    if (!elements.projectSelector || !elements.groupUserProjects) return;

    // Proyectos de usuario
    elements.groupUserProjects.innerHTML = '';
    const projects = ProjectsManager.getAll();
    if (projects.length === 0) {
      const opt = document.createElement('option');
      opt.disabled = true;
      opt.textContent = '(Sin proyectos guardados aún)';
      elements.groupUserProjects.appendChild(opt);
    } else {
      projects.forEach(p => {
        const opt = document.createElement('option');
        opt.value = `project:${p.id}`;
        const baseLabel = p.artist ? `${p.title} - ${p.artist}` : p.title;
        opt.textContent = p.singer ? `${baseLabel} (Canta: ${p.singer})` : baseLabel;
        if (state.currentProjectId === p.id) {
          opt.selected = true;
        }
        elements.groupUserProjects.appendChild(opt);
      });
    }

    if (elements.userProjectsCountBadge) {
      elements.userProjectsCountBadge.textContent = projects.length;
    }
  }

  /**
   * Enlaza todos los escuchadores de eventos principales
   */
  function bindEvents() {
    let handledByPasteEvent = false;

    // Entrada de texto en el editor
    elements.songInput.addEventListener('input', (e) => {
      if (!handledByPasteEvent && e && e.inputType === 'insertFromPaste') {
        const currentText = elements.songInput.value;
        if (ChordTransposer.hasChordsAboveLyrics(currentText)) {
          const converted = ChordTransposer.formatPastedChordsAboveLyrics(currentText);
          elements.songInput.value = converted;
          showToast('¡Acordes detectados arriba y alineados automáticamente!', 'success', 3500);
        }
      }
      handledByPasteEvent = false;
      localStorage.setItem('lyrchords_current_song', elements.songInput.value);
      updateSongStats();
      updateProjectStatusUI();
      render();
    });

    // Entrada de nombre de cantante en el editor
    if (elements.singerInput) {
      elements.singerInput.addEventListener('input', () => {
        applySingerChange(elements.singerInput.value);
      });
    }

    if (elements.btnClearSinger) {
      elements.btnClearSinger.addEventListener('click', () => {
        if (elements.singerInput) {
          elements.singerInput.value = '';
          elements.singerInput.focus();
        }
        applySingerChange('');
      });
    }

    // Edición rápida en línea del cantante desde el encabezado de la partitura
    if (elements.sheetSingerBadge && elements.sheetSingerInlineEdit && elements.sheetSingerInlineInput) {
      let cancelingInlineSinger = false;

      const closeInlineSingerUI = () => {
        elements.sheetSingerInlineEdit.style.display = 'none';
        elements.sheetSingerBadge.style.display = '';
      };

      const commitInlineSinger = () => {
        if (cancelingInlineSinger) {
          cancelingInlineSinger = false;
          return;
        }
        if (elements.sheetSingerInlineEdit.style.display === 'none') return;
        const val = elements.sheetSingerInlineInput.value.trim();
        closeInlineSingerUI();
        applySingerChange(val);
      };

      elements.sheetSingerBadge.addEventListener('click', () => {
        const meta = extractMetadata(elements.songInput.value);
        elements.sheetSingerInlineInput.value = meta.singer || '';
        elements.sheetSingerBadge.style.display = 'none';
        elements.sheetSingerInlineEdit.style.display = 'inline-flex';
        elements.sheetSingerInlineInput.focus();
        elements.sheetSingerInlineInput.select();
      });

      if (elements.btnSheetSingerConfirm) {
        elements.btnSheetSingerConfirm.addEventListener('mousedown', (e) => {
          e.preventDefault();
        });
        elements.btnSheetSingerConfirm.addEventListener('click', () => {
          commitInlineSinger();
        });
      }

      elements.sheetSingerInlineInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          commitInlineSinger();
        } else if (e.key === 'Escape') {
          e.preventDefault();
          e.stopPropagation();
          cancelingInlineSinger = true;
          closeInlineSingerUI();
          setTimeout(() => { cancelingInlineSinger = false; }, 0);
        }
      });

      elements.sheetSingerInlineInput.addEventListener('blur', () => {
        commitInlineSinger();
      });
    }

    // Detección y corrección automática al pegar letras con acordes en la línea superior
    elements.songInput.addEventListener('paste', (e) => {
      const clipboardData = e.clipboardData || window.clipboardData;
      if (!clipboardData) return;
      const pastedText = clipboardData.getData('text/plain') || clipboardData.getData('text');
      if (!pastedText) return;

      if (ChordTransposer.hasChordsAboveLyrics(pastedText)) {
        e.preventDefault();
        handledByPasteEvent = true;
        const converted = ChordTransposer.formatPastedChordsAboveLyrics(pastedText);
        const textarea = elements.songInput;
        const startPos = textarea.selectionStart;
        const endPos = textarea.selectionEnd;
        const currentVal = textarea.value;

        textarea.value = currentVal.substring(0, startPos) + converted + currentVal.substring(endPos);
        const newCursorPos = startPos + converted.length;
        textarea.selectionStart = newCursorPos;
        textarea.selectionEnd = newCursorPos;

        localStorage.setItem('lyrchords_current_song', textarea.value);
        updateSongStats();
        updateProjectStatusUI();
        render();
        showToast('¡Acordes detectados arriba y alineados automáticamente!', 'success', 3500);
        setTimeout(() => { handledByPasteEvent = false; }, 0);
      }
    });

    // Botones de transposición
    elements.btnTransposeUp.addEventListener('click', () => changeTranspose(1));
    elements.btnTransposeDown.addEventListener('click', () => changeTranspose(-1));
    elements.btnResetTranspose.addEventListener('click', () => resetTranspose());

    // Cambio en selector de tono directo
    elements.targetKeySelect.addEventListener('change', (e) => {
      const selectedKey = e.target.value;
      const origKeyClean = state.originalKey.replace(/m$/, '');
      const targetClean = selectedKey.replace(/m$/, '');
      
      const origSemi = ChordTransposer.getSemitone(origKeyClean);
      const targetSemi = ChordTransposer.getSemitone(targetClean);

      if (origSemi !== -1 && targetSemi !== -1) {
        let diff = (targetSemi - origSemi) % 12;
        if (diff > 6) diff -= 12;
        if (diff < -5) diff += 12;
        setTranspose(diff);
      }
    });

    // Selector de Cejilla / Capo (si está presente)
    if (elements.capoSelect) {
      elements.capoSelect.addEventListener('change', (e) => {
        state.capo = parseInt(e.target.value, 10) || 0;
        updateCapoBadge();
      });
    }

    // Notación (Inglés vs Latino)
    if (elements.btnNotationEnglish) {
      elements.btnNotationEnglish.addEventListener('click', () => setNotation('english'));
    }
    if (elements.btnNotationLatin) {
      elements.btnNotationLatin.addEventListener('click', () => setNotation('latin'));
    }

    // Alteraciones (# vs b)
    if (elements.btnAccidentalSharp) {
      elements.btnAccidentalSharp.addEventListener('click', () => setAccidental(true));
    }
    if (elements.btnAccidentalFlat) {
      elements.btnAccidentalFlat.addEventListener('click', () => setAccidental(false));
    }

    // Formatear dos líneas de acordes clásicos
    elements.btnFormatTwoLines.addEventListener('click', () => {
      const text = elements.songInput.value;
      const converted = ChordTransposer.formatPastedChordsAboveLyrics(text);
      elements.songInput.value = converted;
      localStorage.setItem('lyrchords_current_song', converted);
      updateSongStats();
      render();
      updateProjectStatusUI();
      showToast('¡Listo! Acordes alineados sobre la letra');
    });

    // Zoom de fuente
    elements.btnFontInc.addEventListener('click', () => adjustFontSize(1));
    elements.btnFontDec.addEventListener('click', () => adjustFontSize(-1));

    // Auto-Scroll
    elements.btnAutoScroll.addEventListener('click', toggleAutoScroll);

    // Pantalla completa / Modo escenario
    elements.btnToggleFullscreen.addEventListener('click', toggleFullscreen);

    // Exportar / Descargar PDF de la partitura
    if (elements.btnExportPdf) {
      elements.btnExportPdf.addEventListener('click', downloadSheetAsPdf);
    }

    // Imprimir
    elements.btnPrint.addEventListener('click', () => window.print());

    // Tema Claro / Oscuro
    if (elements.btnToggleTheme) {
      elements.btnToggleTheme.addEventListener('click', toggleTheme);
    }

    // Alternar vista del editor / maximizar letra (Desktop)
    if (elements.btnToggleEditor) {
      elements.btnToggleEditor.addEventListener('click', () => toggleEditorView());
    }
    if (elements.btnHideEditor) {
      elements.btnHideEditor.addEventListener('click', () => toggleEditorView(true));
    }
    if (elements.btnShowEditor) {
      elements.btnShowEditor.addEventListener('click', () => toggleEditorView(false));
    }

    // Pestañas de Navegación Móvil Inferior (Android & Smartphones)
    if (elements.btnMobileTabSheet) {
      elements.btnMobileTabSheet.addEventListener('click', () => switchMobileView('sheet'));
    }
    if (elements.btnMobileTabEditor) {
      elements.btnMobileTabEditor.addEventListener('click', () => switchMobileView('editor'));
    }
    if (elements.btnMobileTabTempo) {
      elements.btnMobileTabTempo.addEventListener('click', () => {
        switchMobileView('sheet');
        if (typeof TempoCompanion !== 'undefined') {
          TempoCompanion.toggleCompanionBar();
        }
      });
    }
    if (elements.btnMobileTabFullscreen) {
      elements.btnMobileTabFullscreen.addEventListener('click', () => toggleFullscreen());
    }

    // Opciones del Menú Adaptativo (Móvil)
    if (elements.btnMenuToggleTheme) {
      elements.btnMenuToggleTheme.addEventListener('click', toggleTheme);
    }
    if (elements.btnMenuNotation) {
      elements.btnMenuNotation.addEventListener('click', () => {
        setNotation(state.notation === 'english' ? 'latin' : 'english');
      });
    }
    if (elements.btnMenuAccidental) {
      elements.btnMenuAccidental.addEventListener('click', () => {
        setAccidental(!state.preferSharps);
      });
    }
    if (elements.btnMenuWakeLock) {
      elements.btnMenuWakeLock.addEventListener('click', async () => {
        if (wakeLockSentinel !== null) {
          isWakeLockManualOn = false;
          releaseWakeLock();
          showToast('Pantalla activa: Automática', 'info', 1500);
        } else {
          isWakeLockManualOn = true;
          await requestWakeLock('manual');
          showToast('Pantalla siempre encendida activada', 'success', 1500);
        }
        updateWakeLockUI();
      });
    }

    // Botones de transposición rápida en el visor
    if (elements.btnViewerTransposeUp) {
      elements.btnViewerTransposeUp.addEventListener('click', () => changeTranspose(1));
    }
    if (elements.btnViewerTransposeDown) {
      elements.btnViewerTransposeDown.addEventListener('click', () => changeTranspose(-1));
    }
    if (elements.btnViewerResetTranspose) {
      elements.btnViewerResetTranspose.addEventListener('click', () => resetTranspose());
    }

    // Salir de pantalla completa con tecla Escape
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && elements.viewerPanel.classList.contains('fullscreen-viewer')) {
        toggleFullscreen();
      }
    });

    // Modal de inserción de acordes
    elements.btnOpenInsertModal.addEventListener('click', openChordModal);
    elements.btnCloseModal.addEventListener('click', closeChordModal);
    elements.btnCancelModal.addEventListener('click', closeChordModal);
    elements.btnConfirmInsertChord.addEventListener('click', confirmInsertChord);

    // Actualizar vista previa en el modal al cambiar sus campos
    elements.modalRootNote.addEventListener('change', updateModalPreview);
    elements.modalChordQuality.addEventListener('change', updateModalPreview);
    elements.modalBassNote.addEventListener('change', updateModalPreview);
  }

  /**
   * Enlaza eventos de gestión de proyectos, atajos de teclado y confirmación al salir
   */
  function bindProjectEvents() {
    // Selector principal de proyectos / ejemplos
    elements.projectSelector.addEventListener('change', (e) => {
      const val = e.target.value;
      if (!val) return;

      if (val === '__open_manager__') {
        openProjectsModal('tab-user-projects');
        e.target.value = '';
        return;
      }

      if (val === 'plantilla-vacia') {
        createNewSongWithCheck();
        e.target.value = '';
        return;
      }

      if (val.startsWith('project:')) {
        const id = val.replace('project:', '');
        promptIfDirty(() => loadProject(id));
      }

      e.target.value = '';
    });

    // Menú desplegable unificado de opciones / hamburguesa
    if (elements.btnProjectMenu && elements.projectDropdownMenu) {
      elements.btnProjectMenu.addEventListener('click', (e) => {
        e.stopPropagation();
        elements.projectDropdownMenu.classList.toggle('open');
      });

      document.addEventListener('click', (e) => {
        if (!elements.projectDropdownMenu.contains(e.target) && e.target !== elements.btnProjectMenu) {
          elements.projectDropdownMenu.classList.remove('open');
        }
      });

      elements.projectDropdownMenu.querySelectorAll('.dropdown-item').forEach(item => {
        item.addEventListener('click', () => {
          elements.projectDropdownMenu.classList.remove('open');
        });
      });
    }

    // Botones de la barra superior / menú de acciones
    elements.btnOpenProjects.addEventListener('click', () => openProjectsModal('tab-user-projects'));
    elements.btnSaveProject.addEventListener('click', () => quickSaveProject());
    elements.btnSaveAsProject.addEventListener('click', () => openSaveModal('saveAs'));
    elements.btnNewSong.addEventListener('click', () => createNewSongWithCheck());

    // Botones del Modal de Proyectos
    elements.btnCloseProjectsModal.addEventListener('click', closeProjectsModal);
    elements.btnModalCloseOnly.addEventListener('click', closeProjectsModal);
    elements.btnModalNewSong.addEventListener('click', () => {
      closeProjectsModal();
      createNewSongWithCheck();
    });
    if (elements.btnEmptyNewProject) {
      elements.btnEmptyNewProject.addEventListener('click', () => {
        closeProjectsModal();
        createNewSongWithCheck();
      });
    }

    // Buscador en el modal de proyectos
    elements.projectSearchInput.addEventListener('input', (e) => {
      renderProjectsList(e.target.value);
    });

    // Pestañas del modal de proyectos
    const tabButtons = elements.projectsModal.querySelectorAll('.tab-btn');
    tabButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        const targetTab = btn.getAttribute('data-tab');
        tabButtons.forEach(b => {
          b.classList.remove('active');
          b.classList.remove('tab-active');
        });
        elements.projectsModal.querySelectorAll('.tab-content').forEach(tc => tc.classList.remove('active'));
        btn.classList.add('active');
        btn.classList.add('tab-active');
        const content = document.getElementById(targetTab);
        if (content) content.classList.add('active');
      });
    });

    // Checkbox de inicio
    if (elements.chkStartupModal) {
      elements.chkStartupModal.addEventListener('change', (e) => {
        ProjectsManager.saveSettings({ showStartupModal: e.target.checked });
        showToast(e.target.checked ? 'Gestor activado al iniciar' : 'Gestor desactivado al iniciar', 'info');
      });
    }

    // Respaldo e Importación
    if (elements.btnExportAllBackup) {
      elements.btnExportAllBackup.addEventListener('click', () => {
        ProjectsManager.exportAllProjectsJson();
        showToast('Respaldo de canciones exportado');
      });
    }

    if (elements.btnTriggerImportFile && elements.importFileInput) {
      elements.btnTriggerImportFile.addEventListener('click', () => {
        elements.importFileInput.click();
      });

      elements.importFileInput.addEventListener('change', (e) => {
        const file = e.target.files && e.target.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (evt) => {
          try {
            const content = evt.target.result;
            if (file.name.endsWith('.json')) {
              const res = ProjectsManager.importFromJson(content);
              showToast(`Se importaron ${res.imported} proyectos exitosamente`);
            } else {
              // Archivo de texto/chordpro individual
              const meta = extractMetadata(content);
              const nameWithoutExt = file.name.replace(/\.[^/.]+$/, '');
              const newProj = ProjectsManager.save({
                title: meta.title !== 'Canción Sin Título' ? meta.title : nameWithoutExt,
                artist: meta.artist || '',
                singer: meta.singer || '',
                key: meta.key || 'C',
                capo: 0,
                semitones: 0,
                content: content
              });
              showToast(`Canción "${newProj.title}" importada`);
            }
            populateProjectSelector();
            renderProjectsList();
          } catch (err) {
            console.error('Error importando:', err);
            alert('Error al importar el archivo: ' + err.message);
          }
        };
        reader.readAsText(file, 'utf-8');
        elements.importFileInput.value = '';
      });
    }

    // Modal de Guardar
    elements.btnCloseSaveModal.addEventListener('click', closeSaveModal);
    elements.btnCancelSaveModal.addEventListener('click', closeSaveModal);
    elements.saveProjectForm.addEventListener('submit', (e) => {
      e.preventDefault();
      confirmSaveProjectFromModal();
    });

    // Modal de Confirmación de Cambios Sin Guardar
    elements.btnCloseUnsavedModal.addEventListener('click', closeConfirmUnsavedModal);
    elements.btnCancelUnsavedAction.addEventListener('click', closeConfirmUnsavedModal);
    
    elements.btnDiscardUnsavedAction.addEventListener('click', () => {
      closeConfirmUnsavedModal();
      if (typeof state.pendingAction === 'function') {
        const act = state.pendingAction;
        state.pendingAction = null;
        act();
      }
    });

    elements.btnSaveUnsavedAction.addEventListener('click', () => {
      closeConfirmUnsavedModal();
      quickSaveProject(() => {
        if (typeof state.pendingAction === 'function') {
          const act = state.pendingAction;
          state.pendingAction = null;
          act();
        }
      });
    });

    // Cierre de modales por clic en fondo oscuro (backdrop)
    [elements.saveProjectModal, elements.projectsModal, elements.chordModal, elements.confirmUnsavedModal].forEach(modalEl => {
      if (!modalEl) return;
      modalEl.addEventListener('click', (e) => {
        if (e.target === modalEl) {
          modalEl.classList.remove('open', 'modal-open');
        }
      });
    });

    // Atajos de Teclado
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        [elements.saveProjectModal, elements.projectsModal, elements.chordModal, elements.confirmUnsavedModal].forEach(modalEl => {
          if (modalEl && modalEl.classList.contains('open')) {
            modalEl.classList.remove('open', 'modal-open');
          }
        });
        if (elements.projectDropdownMenu) elements.projectDropdownMenu.classList.remove('open');
      } else if ((e.ctrlKey || e.metaKey) && e.key === 's') {
        e.preventDefault();
        quickSaveProject();
      } else if ((e.ctrlKey || e.metaKey) && e.key === 'o') {
        e.preventDefault();
        openProjectsModal('tab-user-projects');
      } else if ((e.ctrlKey || e.metaKey) && e.key === 'n') {
        e.preventDefault();
        createNewSongWithCheck();
      }
    });

    // Control al cerrar la aplicación (Web y Tauri)
    window.addEventListener('beforeunload', (e) => {
      if (isDirty()) {
        e.preventDefault();
        e.returnValue = 'Tienes cambios sin guardar en tu canción. ¿Deseas salir?';
        return e.returnValue;
      }
    });
  }

  /**
   * Ejecuta una acción comprobando primero si hay cambios sin guardar
   */
  function promptIfDirty(onProceed) {
    if (!isDirty()) {
      onProceed();
      return;
    }

    state.pendingAction = onProceed;
    const meta = extractMetadata(elements.songInput.value);
    let title = meta.title || 'Canción Sin Título';
    if (state.currentProjectId) {
      const p = ProjectsManager.getById(state.currentProjectId);
      if (p) title = p.title;
    }

    if (elements.unsavedProjectTitle) {
      elements.unsavedProjectTitle.textContent = `"${title}"`;
    }

    elements.confirmUnsavedModal.classList.add('open', 'modal-open');
    if (typeof lucide !== 'undefined') lucide.createIcons();
  }

  /**
   * Cierra el modal de cambios sin guardar
   */
  function closeConfirmUnsavedModal() {
    elements.confirmUnsavedModal.classList.remove('open', 'modal-open');
  }

  /**
   * Acción para crear nueva canción pidiendo confirmación si está modificada
   */
  function createNewSongWithCheck() {
    promptIfDirty(() => {
      loadBlankSong(true);
      showToast('Nueva canción en blanco lista para editar');
    });
  }

  /**
   * Guardado rápido del proyecto actual o apertura del diálogo si es nuevo
   */
  function quickSaveProject(onSuccess) {
    if (state.currentProjectId) {
      // Proyecto existente -> actualizar directamente
      const currentText = elements.songInput.value;
      const meta = extractMetadata(currentText);
      const existing = ProjectsManager.getById(state.currentProjectId);

      const saved = ProjectsManager.save({
        id: state.currentProjectId,
        title: meta.title !== 'Canción Sin Título' ? meta.title : (existing ? existing.title : 'Mi Canción'),
        artist: meta.artist || (existing ? existing.artist : ''),
        singer: meta.singer || '',
        key: state.originalKey,
        capo: state.capo,
        semitones: state.semitones,
        content: currentText
      });

      state.cleanSnapshot = currentText;
      updateProjectStatusUI();
      populateProjectSelector();
      showToast(`Proyecto "${saved.title}" guardado correctamente`);
      if (typeof onSuccess === 'function') onSuccess(saved);
    } else {
      // Canción nueva -> abrir modal para pedir título
      openSaveModal('save', onSuccess);
    }
  }

  /**
   * Abre el modal para guardar o guardar como
   */
  function openSaveModal(mode = 'save', onSuccess) {
    state.saveModalMode = mode;
    state.pendingSaveSuccess = onSuccess;

    const rawText = elements.songInput.value;
    const meta = extractMetadata(rawText);

    let defaultTitle = meta.title || '';
    let defaultArtist = meta.artist || '';
    let defaultSinger = meta.singer || '';
    let defaultKey = state.originalKey || meta.key || 'C';
    let defaultCapo = state.capo || 0;

    if (mode === 'saveAs' && state.currentProjectId) {
      const proj = ProjectsManager.getById(state.currentProjectId);
      if (proj) {
        defaultTitle = `${proj.title} (Copia)`;
        defaultArtist = proj.artist;
        defaultSinger = meta.singer || proj.singer || '';
        defaultKey = proj.key;
        defaultCapo = proj.capo;
      }
    }

    elements.saveProjTitle.value = defaultTitle !== 'Canción Sin Título' ? defaultTitle : '';
    elements.saveProjArtist.value = defaultArtist;
    if (elements.saveProjSinger) elements.saveProjSinger.value = defaultSinger;
    elements.saveProjKey.value = defaultKey;
    elements.saveProjCapo.value = defaultCapo.toString();

    elements.saveProjectModalTitle.textContent = mode === 'saveAs' ? 'Guardar Como Nuevo Proyecto' : 'Guardar Proyecto';
    elements.saveProjectModal.classList.add('open', 'modal-open');
    if (typeof lucide !== 'undefined') lucide.createIcons();
    elements.saveProjTitle.focus();
  }

  /**
   * Cierra el modal de guardar
   */
  function closeSaveModal() {
    elements.saveProjectModal.classList.remove('open', 'modal-open');
  }

  /**
   * Procesa el guardado desde el formulario del modal
   */
  function confirmSaveProjectFromModal() {
    const title = elements.saveProjTitle.value.trim() || 'Mi Canción';
    const artist = elements.saveProjArtist.value.trim();
    const singer = elements.saveProjSinger ? elements.saveProjSinger.value.trim() : '';
    const key = elements.saveProjKey.value;
    const capo = parseInt(elements.saveProjCapo.value, 10) || 0;

    let content = elements.songInput.value;

    // Sincronizar directivas {title: ...}, {artist: ...}, {singer: ...}, {key: ...} en el texto
    if (/^\{title:\s*.*?\}/m.test(content)) {
      content = content.replace(/^\{title:\s*.*?\}/m, `{title: ${title}}`);
    } else {
      content = `{title: ${title}}\n` + content;
    }

    if (/^\{artist:\s*.*?\}/m.test(content)) {
      content = content.replace(/^\{artist:\s*.*?\}/m, `{artist: ${artist}}`);
    } else if (artist) {
      content = content.replace(/(\{title:\s*.*?\})/, `$1\n{artist: ${artist}}`);
    }

    content = syncSingerDirectiveInText(content, singer);

    if (/^\{key:\s*.*?\}/m.test(content)) {
      content = content.replace(/^\{key:\s*.*?\}/m, `{key: ${key}}`);
    } else if (key) {
      content = content.replace(/(\{title:\s*.*?\})/, `$1\n{key: ${key}}`);
    }

    elements.songInput.value = content;
    state.originalKey = key;
    state.capo = capo;
    if (elements.capoSelect) elements.capoSelect.value = capo.toString();
    updateCapoBadge();

    const projIdToUse = state.saveModalMode === 'saveAs' ? null : state.currentProjectId;

    const saved = ProjectsManager.save({
      id: projIdToUse,
      title,
      artist,
      singer,
      key,
      capo,
      semitones: state.semitones,
      content
    });

    state.currentProjectId = saved.id;
    state.cleanSnapshot = content;

    closeSaveModal();
    updateProjectStatusUI();
    populateProjectSelector();
    render();

    showToast(`Proyecto "${saved.title}" guardado exitosamente`);

    if (typeof state.pendingSaveSuccess === 'function') {
      const cb = state.pendingSaveSuccess;
      state.pendingSaveSuccess = null;
      cb(saved);
    }
  }

  /**
   * Abre el modal del Gestor de Proyectos
   */
  function openProjectsModal(defaultTab = 'tab-user-projects') {
    elements.projectsModal.classList.add('open', 'modal-open');
    if (typeof lucide !== 'undefined') lucide.createIcons();
    elements.projectSearchInput.value = '';

    // Activar pestaña solicitada
    const tabBtn = elements.projectsModal.querySelector(`.tab-btn[data-tab="${defaultTab}"]`);
    if (tabBtn) tabBtn.click();

    renderProjectsList();
  }

  /**
   * Cierra el modal del Gestor de Proyectos
   */
  function closeProjectsModal() {
    elements.projectsModal.classList.remove('open', 'modal-open');
  }

  /**
   * Renderiza la lista de proyectos del usuario en el modal
   */
  function renderProjectsList(filterText = '') {
    const list = ProjectsManager.getAll();
    elements.userProjectsList.innerHTML = '';

    const cleanFilter = filterText.toLowerCase().trim();
    const filtered = list.filter(p => {
      if (!cleanFilter) return true;
      const projSinger = p.singer || extractMetadata(p.content || '').singer || '';
      return (p.title && p.title.toLowerCase().includes(cleanFilter)) ||
             (p.artist && p.artist.toLowerCase().includes(cleanFilter)) ||
             (projSinger && projSinger.toLowerCase().includes(cleanFilter)) ||
             (p.key && p.key.toLowerCase().includes(cleanFilter));
    });

    if (elements.userProjectsCountBadge) {
      elements.userProjectsCountBadge.textContent = list.length;
    }

    if (filtered.length === 0) {
      elements.emptyProjectsView.style.display = 'block';
      if (cleanFilter) {
        elements.emptyProjectsView.querySelector('h4').textContent = 'No se encontraron resultados';
        elements.emptyProjectsView.querySelector('p').textContent = `No hay proyectos que coincidan con "${filterText}".`;
      } else {
        elements.emptyProjectsView.querySelector('h4').textContent = 'Aún no has guardado canciones';
        elements.emptyProjectsView.querySelector('p').textContent = 'Guarda la canción que estás editando o crea un nuevo proyecto para tener tu repertorio disponible.';
      }
      return;
    }

    elements.emptyProjectsView.style.display = 'none';

    filtered.forEach(p => {
      const card = document.createElement('div');
      card.className = `project-card ${state.currentProjectId === p.id ? 'active-project' : ''}`;

      const dateStr = p.updatedAt ? new Date(p.updatedAt).toLocaleDateString('es-ES', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' }) : '';
      const snippet = (p.content || '').replace(/\{.*?\}/g, '').replace(/\[(.*?)\]/g, '$1 ').trim().substring(0, 95);
      const projSinger = p.singer || extractMetadata(p.content || '').singer || '';

      card.innerHTML = `
        <div>
          <div class="project-card-header">
            <div>
              <div class="project-card-title">${escapeHtml(p.title)}</div>
              ${p.artist ? `<div class="project-card-artist">${escapeHtml(p.artist)}</div>` : ''}
            </div>
            <div class="project-card-meta">
              <span class="meta-chip key-chip" style="font-size:0.75rem;">${p.key || 'C'}</span>
              ${p.capo > 0 ? `<span class="meta-chip" style="font-size:0.72rem;">Capo ${p.capo}</span>` : ''}
              ${projSinger ? `<span class="meta-chip singer-chip" style="font-size:0.72rem;" title="Cantante asignado">Canta: ${escapeHtml(projSinger)}</span>` : ''}
            </div>
          </div>
          ${snippet ? `<div class="project-card-preview" style="margin-top:0.5rem;">${escapeHtml(snippet)}...</div>` : ''}
          ${dateStr ? `<div class="project-card-date" style="margin-top:0.4rem;">Modificado: ${dateStr}</div>` : ''}
        </div>
        <div class="project-card-actions">
          <button class="btn btn-sm btn-open-p gap-1" title="Abrir en el editor">
            <i data-lucide="folder-open" class="w-3.5 h-3.5"></i>
            <span>Abrir</span>
          </button>
          <button class="btn btn-sm btn-export-p gap-1" title="Descargar archivo .pro">
            <i data-lucide="download" class="w-3.5 h-3.5"></i>
            <span>Exportar</span>
          </button>
          <button class="btn btn-sm btn-dup-p gap-1" title="Duplicar">
            <i data-lucide="copy" class="w-3.5 h-3.5"></i>
            <span>Duplicar</span>
          </button>
          <button class="btn btn-sm btn-danger btn-del-p gap-1" title="Eliminar proyecto">
            <i data-lucide="trash-2" class="w-3.5 h-3.5"></i>
            <span>Eliminar</span>
          </button>
        </div>
      `;

      card.querySelector('.btn-open-p').addEventListener('click', () => {
        promptIfDirty(() => {
          loadProject(p.id);
          closeProjectsModal();
        });
      });

      card.querySelector('.btn-export-p').addEventListener('click', () => {
        ProjectsManager.exportProjectAsFile(p);
      });

      card.querySelector('.btn-dup-p').addEventListener('click', () => {
        const copy = ProjectsManager.duplicate(p.id);
        if (copy) {
          showToast(`Copia creada: "${copy.title}"`);
          populateProjectSelector();
          renderProjectsList(elements.projectSearchInput.value);
        }
      });

      card.querySelector('.btn-del-p').addEventListener('click', () => {
        if (confirm(`¿Estás seguro de eliminar el proyecto "${p.title}"?`)) {
          ProjectsManager.deleteProject(p.id);
          if (state.currentProjectId === p.id) {
            state.currentProjectId = null;
            updateProjectStatusUI();
          }
          populateProjectSelector();
          renderProjectsList(elements.projectSearchInput.value);
          showToast('Proyecto eliminado', 'warning');
        }
      });

      elements.userProjectsList.appendChild(card);
    });

    if (typeof lucide !== 'undefined') {
      lucide.createIcons();
    }
  }

  /**
   * Carga un proyecto guardado por su ID
   */
  function loadProject(id, skipToast = false) {
    const p = ProjectsManager.getById(id);
    if (!p) return;

    state.currentProjectId = p.id;
    ProjectsManager.setCurrentProjectId(p.id);

    let loadedContent = p.content || '';
    if (p.singer && !extractMetadata(loadedContent).singer) {
      loadedContent = syncSingerDirectiveInText(loadedContent, p.singer);
    }

    elements.songInput.value = loadedContent;
    state.cleanSnapshot = loadedContent;
    state.originalKey = p.key || 'C';
    state.semitones = p.semitones || 0;
    state.capo = p.capo || 0;

    if (elements.capoSelect) elements.capoSelect.value = state.capo.toString();
    updateCapoBadge();
    updateTransposeUI();
    updateProjectStatusUI();
    populateProjectSelector();
    render();

    if (!skipToast) {
      showToast(`Proyecto "${p.title}" abierto`);
    }
  }

  /**
   * Carga una plantilla de canción nueva en blanco
   */
  function loadBlankSong(skipToast = false) {
    const blankContent = `{title: Nueva Canción}\n{artist: }\n{key: C}\n{tempo: 100}\n{time: 4/4}\n\n`;
    elements.songInput.value = blankContent;
    state.cleanSnapshot = blankContent;
    state.currentProjectId = null;
    ProjectsManager.setCurrentProjectId(null);

    state.originalKey = 'C';
    state.semitones = 0;
    state.capo = 0;
    if (elements.capoSelect) elements.capoSelect.value = '0';
    updateCapoBadge();
    updateTransposeUI();
    updateProjectStatusUI();
    populateProjectSelector();
    render();

    if (!skipToast) {
      showToast('Nueva canción en blanco lista para editar');
    }
  }

  /**
   * Cambia el semitono relativo (+1, -1)
   */
  function changeTranspose(delta) {
    setTranspose(state.semitones + delta);
  }

  /**
   * Establece un valor de transposición absoluto
   */
  function setTranspose(val) {
    state.semitones = val;
    updateTransposeUI();
    render();
  }

  /**
   * Restablece la transposición al original (0)
   */
  function resetTranspose() {
    setTranspose(0);
  }

  /**
   * Actualiza los indicadores visuales de transposición
   */
  function updateTransposeUI() {
    const s = state.semitones;
    const sign = s > 0 ? `+${s}` : `${s}`;
    elements.transposeDisplay.textContent = sign;
    
    if (s !== 0) {
      elements.transposeDisplay.classList.add('shifted');
      elements.sheetTransposeBadge.textContent = `${sign} Semitonos`;
    } else {
      elements.transposeDisplay.classList.remove('shifted');
      elements.sheetTransposeBadge.textContent = 'Original (0)';
    }

    // Calcular la tonalidad resultante
    const effectiveKey = ChordTransposer.transposeChord(state.originalKey, state.semitones, {
      preferSharps: state.preferSharps,
      targetNotation: state.notation
    });
    state.currentKey = effectiveKey;
    elements.sheetKeyBadge.textContent = `Tono: ${effectiveKey}`;

    // Sincronizar controles en el visor
    if (elements.viewerTransposeDisplay) {
      elements.viewerTransposeDisplay.textContent = sign;
      if (s !== 0) {
        elements.viewerTransposeDisplay.classList.add('shifted');
      } else {
        elements.viewerTransposeDisplay.classList.remove('shifted');
      }
    }
    if (elements.viewerKeyDisplay) {
      elements.viewerKeyDisplay.textContent = `Tono: ${effectiveKey}`;
    }

    // Sincronizar selector de tono destino si coincide
    const matchedKey = ALL_KEYS.find(k => k.eng === ChordTransposer.transposeChord(state.originalKey, state.semitones, { targetNotation: 'english' }));
    if (matchedKey) {
      elements.targetKeySelect.value = matchedKey.eng;
    }
  }

  /**
   * Actualiza el badge del Capo
   */
  function updateCapoBadge() {
    if (state.capo > 0) {
      elements.sheetCapoBadge.textContent = `Cejilla: Traste ${state.capo}`;
      elements.sheetCapoBadge.style.display = 'inline-block';
    } else {
      elements.sheetCapoBadge.textContent = 'Sin Cejilla';
    }
  }

  /**
   * Cambia el sistema de notación musical
   */
  function setNotation(type) {
    state.notation = type;
    if (elements.btnNotationEnglish) elements.btnNotationEnglish.classList.toggle('active', type === 'english');
    if (elements.btnNotationLatin) elements.btnNotationLatin.classList.toggle('active', type === 'latin');
    if (elements.menuNotationLabel) {
      elements.menuNotationLabel.textContent = `Sistema: ${type === 'english' ? 'C D E (Inglés)' : 'Do Re Mi (Latino)'}`;
    }
    populateKeySelector();
    render();
  }

  /**
   * Cambia la preferencia de alteraciones (# vs b)
   */
  function setAccidental(preferSharps) {
    state.preferSharps = preferSharps;
    if (elements.btnAccidentalSharp) elements.btnAccidentalSharp.classList.toggle('active', preferSharps);
    if (elements.btnAccidentalFlat) elements.btnAccidentalFlat.classList.toggle('active', !preferSharps);
    if (elements.menuAccidentalLabel) {
      elements.menuAccidentalLabel.textContent = `Alteraciones: ${preferSharps ? '♯ Sostenidos' : '♭ Bemoles'}`;
    }
    render();
  }

  /**
   * Alterna entre tema claro y oscuro cósmico
   */
  function toggleTheme() {
    document.body.classList.toggle('light-theme');
    const isLight = document.body.classList.contains('light-theme');
    document.documentElement.setAttribute('data-theme', isLight ? 'light' : 'dark');
    if (elements.themeColorMeta) {
      elements.themeColorMeta.setAttribute('content', isLight ? '#f5f0ea' : '#03050c');
    }
    try {
      localStorage.setItem('lyrchords_theme', isLight ? 'light' : 'dark');
    } catch (e) {}
    showToast(`Tema ${isLight ? 'Claro' : 'Oscuro Cósmico'} activado`, 'info', 1500);
  }

  /**
   * Administrador de Screen Wake Lock para mantener encendida la pantalla en Android/móvil
   */
  let wakeLockSentinel = null;
  let isWakeLockManualOn = false;

  async function requestWakeLock(reason = 'auto') {
    if (!('wakeLock' in navigator)) return;
    try {
      if (wakeLockSentinel === null) {
        wakeLockSentinel = await navigator.wakeLock.request('screen');
        wakeLockSentinel.addEventListener('release', () => {
          wakeLockSentinel = null;
          updateWakeLockUI();
        });
        updateWakeLockUI();
      }
    } catch (err) {
      console.warn('Wake Lock request failed:', err);
    }
  }

  function releaseWakeLock() {
    if (wakeLockSentinel !== null && !isWakeLockManualOn && !state.autoScrollRunning) {
      const isTempoPlaying = typeof TempoCompanion !== 'undefined' && TempoCompanion.getState && TempoCompanion.getState().isPlaying;
      const isFull = elements.viewerPanel && elements.viewerPanel.classList.contains('fullscreen-viewer');
      if (!isTempoPlaying && !isFull) {
        wakeLockSentinel.release().then(() => {
          wakeLockSentinel = null;
          updateWakeLockUI();
        }).catch(() => {});
      }
    }
  }

  function updateWakeLockUI() {
    if (elements.menuWakeLockLabel) {
      const active = wakeLockSentinel !== null;
      elements.menuWakeLockLabel.textContent = `Pantalla Activa: ${active ? 'Activa (On)' : 'Auto'}`;
    }
  }

  document.addEventListener('visibilitychange', async () => {
    if (document.visibilityState === 'visible' && (isWakeLockManualOn || state.autoScrollRunning || (elements.viewerPanel && elements.viewerPanel.classList.contains('fullscreen-viewer')))) {
      await requestWakeLock();
    }
  });

  window.addEventListener('tempoStateChange', (e) => {
    if (e.detail && e.detail.isPlaying) {
      requestWakeLock('tempo');
    } else {
      releaseWakeLock();
    }
  });

  /**
   * Cambia la vista activa en dispositivos móviles (Partitura / Editor)
   */
  function switchMobileView(viewName) {
    if (!elements.workspaceContainer) return;
    state.mobileView = viewName;
    elements.workspaceContainer.setAttribute('data-mobile-view', viewName);

    // Actualizar botones de navegación inferior
    if (elements.btnMobileTabSheet) elements.btnMobileTabSheet.classList.toggle('active', viewName === 'sheet');
    if (elements.btnMobileTabEditor) elements.btnMobileTabEditor.classList.toggle('active', viewName === 'editor');

    if (viewName === 'sheet') {
      render(); // Actualizar partitura con cambios hechos en el editor
    }
  }

  /**
   * Ajusta el tamaño de fuente de la partitura
   */
  function adjustFontSize(delta) {
    state.fontSize = Math.max(12, Math.min(32, state.fontSize + delta));
    elements.songSheet.style.fontSize = `${state.fontSize}px`;
    elements.fontSizeDisplay.textContent = `${state.fontSize}px`;
  }

  let autoScrollAnimId = null;
  let lastTimestamp = null;
  let currentScrollPos = 0;

  /**
   * Alterna el Auto-Scroll fluido para tocar sin manos
   */
  function toggleAutoScroll() {
    if (state.autoScrollRunning) {
      stopAutoScroll();
    } else {
      startAutoScroll();
    }
  }

  /**
   * Inicia el desplazamiento automático a 60fps con cálculo delta-time
   */
  function startAutoScroll() {
    state.autoScrollRunning = true;
    requestWakeLock('autoscroll');
    currentScrollPos = elements.sheetContainerWrapper.scrollTop;
    lastTimestamp = performance.now();

    if (elements.btnAutoScroll) {
      elements.btnAutoScroll.innerHTML = '<i data-lucide="pause" class="w-3 h-3"></i><span>Pausar</span>';
      elements.btnAutoScroll.classList.add('btn-success');
      if (typeof lucide !== 'undefined') lucide.createIcons();
    }

    function scrollStep(timestamp) {
      if (!state.autoScrollRunning) return;

      const dt = Math.min((timestamp - lastTimestamp) / 1000, 0.1);
      lastTimestamp = timestamp;

      const speedVal = parseFloat(elements.scrollSpeedRange.value) || 3;
      const pixelsPerSecond = speedVal * 12 + 8;

      const actualScroll = elements.sheetContainerWrapper.scrollTop;
      if (Math.abs(actualScroll - currentScrollPos) > 20) {
        currentScrollPos = actualScroll;
      }

      currentScrollPos += pixelsPerSecond * dt;
      elements.sheetContainerWrapper.scrollTop = currentScrollPos;

      const maxScroll = elements.sheetContainerWrapper.scrollHeight - elements.sheetContainerWrapper.clientHeight;
      if (currentScrollPos >= maxScroll - 2) {
        stopAutoScroll();
        return;
      }

      autoScrollAnimId = requestAnimationFrame(scrollStep);
    }

    autoScrollAnimId = requestAnimationFrame(scrollStep);
  }

  /**
   * Detiene el desplazamiento automático
   */
  function stopAutoScroll() {
    state.autoScrollRunning = false;
    if (autoScrollAnimId) {
      cancelAnimationFrame(autoScrollAnimId);
      autoScrollAnimId = null;
    }
    if (elements.btnAutoScroll) {
      elements.btnAutoScroll.innerHTML = '<i data-lucide="chevrons-down" class="w-3 h-3"></i><span>Auto-Scroll</span>';
      elements.btnAutoScroll.classList.remove('btn-success');
      if (typeof lucide !== 'undefined') lucide.createIcons();
    }
    releaseWakeLock();
  }

  /**
   * Alterna pantalla completa / modo escenario
   */
  function toggleFullscreen() {
    elements.viewerPanel.classList.toggle('fullscreen-viewer');
    const isFull = elements.viewerPanel.classList.contains('fullscreen-viewer');
    
    if (elements.btnToggleFullscreen) {
      elements.btnToggleFullscreen.innerHTML = isFull 
        ? '<i data-lucide="minimize-2" class="w-3.5 h-3.5"></i><span>Salir</span>'
        : '<i data-lucide="maximize-2" class="w-3.5 h-3.5"></i><span>Escenario</span>';
      if (typeof lucide !== 'undefined') lucide.createIcons();
    }

    if (elements.btnMobileTabFullscreen) {
      elements.btnMobileTabFullscreen.classList.toggle('active', isFull);
    }

    if (isFull) {
      requestWakeLock('fullscreen');
      if (document.documentElement.requestFullscreen && !document.fullscreenElement) {
        document.documentElement.requestFullscreen().catch(() => {});
      }
      showToast('Modo Escenario activado', 'info', 1500);
    } else {
      if (document.exitFullscreen && document.fullscreenElement) {
        document.exitFullscreen().catch(() => {});
      }
      releaseWakeLock();
    }
  }

  /**
   * Alterna entre vista dividida (editor + partitura) y vista amplia de solo letra
   */
  function toggleEditorView(forceState) {
    const ws = elements.workspaceContainer;
    if (!ws) return;
    const isCurrentlyCollapsed = ws.classList.contains('editor-collapsed');
    const willCollapse = typeof forceState === 'boolean' ? forceState : !isCurrentlyCollapsed;

    if (willCollapse) {
      ws.classList.add('editor-collapsed');
      if (elements.toggleEditorText) elements.toggleEditorText.textContent = 'Dividido';
      if (elements.btnToggleEditor) elements.btnToggleEditor.title = 'Mostrar editor y letra lado a lado';
      showToast('Vista amplia de letra activada', 'info', 1800);
    } else {
      ws.classList.remove('editor-collapsed');
      if (elements.toggleEditorText) elements.toggleEditorText.textContent = 'Solo Letra';
      if (elements.btnToggleEditor) elements.btnToggleEditor.title = 'Ver solo la letra a pantalla ancha';
    }
  }

  /**
   * Inicializa el divisor arrastrable para ajustar libremente el ancho entre editor y partitura
   */
  function initWorkspaceResizer() {
    const resizer = elements.workspaceResizer;
    const ws = elements.workspaceContainer;
    if (!resizer || !ws) return;

    const STORAGE_KEY = 'lyrchords_editor_split_pct';

    // Cargar ancho guardado
    const savedPct = localStorage.getItem(STORAGE_KEY);
    if (savedPct) {
      const num = parseFloat(savedPct);
      if (!isNaN(num) && num >= 15 && num <= 80) {
        ws.style.setProperty('--editor-width', `${num}%`);
      }
    }

    let isDragging = false;

    function onMouseDown(e) {
      if (e.button !== 0 && e.type !== 'touchstart') return;
      isDragging = true;
      document.body.classList.add('is-resizing');
      resizer.classList.add('active');

      document.addEventListener('mousemove', onMouseMove);
      document.addEventListener('mouseup', onMouseUp);
      document.addEventListener('touchmove', onMouseMove, { passive: false });
      document.addEventListener('touchend', onMouseUp);
    }

    function onMouseMove(e) {
      if (!isDragging) return;
      if (e.type === 'touchmove') e.preventDefault();

      const rect = ws.getBoundingClientRect();
      const clientX = e.touches ? e.touches[0].clientX : e.clientX;
      const offset = clientX - rect.left;
      let pct = (offset / rect.width) * 100;

      // Limitar entre 18% y 78%
      pct = Math.max(18, Math.min(78, pct));
      ws.style.setProperty('--editor-width', `${pct}%`);
    }

    function onMouseUp(e) {
      if (!isDragging) return;
      isDragging = false;
      document.body.classList.remove('is-resizing');
      resizer.classList.remove('active');

      document.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseup', onMouseUp);
      document.removeEventListener('touchmove', onMouseMove);
      document.removeEventListener('touchend', onMouseUp);

      const currentWidth = ws.style.getPropertyValue('--editor-width');
      if (currentWidth) {
        localStorage.setItem(STORAGE_KEY, parseFloat(currentWidth).toFixed(1));
      }
    }

    resizer.addEventListener('mousedown', onMouseDown);
    resizer.addEventListener('touchstart', onMouseDown, { passive: true });

    // Doble clic para restablecer la proporción por defecto (40% / 60%)
    resizer.addEventListener('dblclick', () => {
      ws.style.setProperty('--editor-width', '40%');
      localStorage.removeItem(STORAGE_KEY);
      showToast('División restablecida (40% / 60%)', 'info', 1800);
    });
  }

  /**
   * Inicializa el módulo de Acompañamiento por Tempo & Metrónomo
   */
  function initTempoCompanion() {
    if (typeof TempoCompanion !== 'undefined') {
      TempoCompanion.init({
        companionBar: elements.tempoCompanionBar,
        btnToggleCompanion: elements.btnToggleTempoCompanion,
        btnPlayPause: elements.btnTempoPlayPause,
        btnStop: elements.btnTempoStop,
        btnPrevLine: elements.btnTempoPrev,
        btnNextLine: elements.btnTempoNext,
        bpmDisplay: elements.bpmDisplay,
        bpmSlider: elements.bpmSlider,
        btnBpmDec: elements.btnBpmDec,
        btnBpmInc: elements.btnBpmInc,
        btnTapTempo: elements.btnTapTempo,
        timeSignatureSelect: elements.timeSignatureSelect,
        beatsPerChordSelect: elements.beatsPerChordSelect,
        btnToggleSound: elements.btnToggleSound,
        btnToggleCountIn: elements.btnToggleCountIn,
        beatLedsContainer: elements.beatLedsContainer,
        countInIndicator: elements.tempoCountInIndicator,
        sheetWrapper: elements.sheetContainerWrapper,
        sheetBody: elements.sheetBody
      });

      if (elements.btnCloseTempoBar) {
        elements.btnCloseTempoBar.addEventListener('click', () => {
          TempoCompanion.toggleCompanionBar(false);
        });
      }
    }
  }

  /**
   * Detecta metadatos y primera tonalidad de la canción
   */
  function extractMetadata(text) {
    let title = 'Canción Sin Título';
    let artist = '';
    let singer = '';
    let key = '';
    let tempo = null;
    let timeSignature = '';

    const lines = (text || '').split('\n');
    for (const line of lines) {
      const titleMatch = line.match(/^\{\s*title:\s*(.*?)\s*\}$/i);
      if (titleMatch) title = titleMatch[1];

      const artistMatch = line.match(/^\{\s*artist:\s*(.*?)\s*\}$/i);
      if (artistMatch) artist = artistMatch[1];

      const singerMatch = line.match(/^\{\s*(?:singer|cantante|voz):\s*(.*?)\s*\}$/i);
      if (singerMatch) singer = singerMatch[1];

      const keyMatch = line.match(/^\{\s*key:\s*(.*?)\s*\}$/i);
      if (keyMatch) key = keyMatch[1];

      const tempoMatch = line.match(/^\{\s*(?:tempo|bpm):\s*(\d+)\s*\}$/i);
      if (tempoMatch) tempo = parseInt(tempoMatch[1], 10);

      const timeMatch = line.match(/^\{\s*(?:time|timesignature|compas):\s*([0-9\/]+)\s*\}$/i);
      if (timeMatch) timeSignature = timeMatch[1];
    }

    if (!key) {
      const firstChordMatch = (text || '').match(/\[([A-G][b#]?[a-zA-Z0-9#b\+]*)\]/);
      if (firstChordMatch) {
        key = firstChordMatch[1];
      }
    }

    return { title, artist, singer, key, tempo, timeSignature };
  }

  /**
   * Inserta, actualiza o elimina la directiva {singer: ...} en el texto ChordPro
   */
  function syncSingerDirectiveInText(content, singerValue) {
    const cleanSinger = (singerValue || '').trim();
    const directiveRegex = /^\{\s*(?:singer|cantante|voz):\s*.*?\}$/im;

    if (directiveRegex.test(content)) {
      if (cleanSinger) {
        return content.replace(directiveRegex, `{singer: ${cleanSinger}}`);
      }
      return content.replace(/^\{\s*(?:singer|cantante|voz):\s*.*?\}(?:\r?\n)?/im, '');
    }

    if (!cleanSinger) return content;

    if (/^\{\s*artist:\s*.*?\}$/im.test(content)) {
      return content.replace(/^(\{\s*artist:\s*.*?\})$/im, `$1\n{singer: ${cleanSinger}}`);
    }
    if (/^\{\s*title:\s*.*?\}$/im.test(content)) {
      return content.replace(/^(\{\s*title:\s*.*?\})$/im, `$1\n{singer: ${cleanSinger}}`);
    }
    return `{singer: ${cleanSinger}}\n` + content;
  }

  /**
   * Aplica un cambio de nombre de cantante desde los controles de interfaz sincronizando con el editor
   */
  function applySingerChange(newSinger) {
    const updatedContent = syncSingerDirectiveInText(elements.songInput.value, newSinger);
    if (updatedContent !== elements.songInput.value) {
      elements.songInput.value = updatedContent;
      localStorage.setItem('lyrchords_current_song', updatedContent);
      updateSongStats();
      updateProjectStatusUI();
    }
    updateSingerUI((newSinger || '').trim());
  }

  /**
   * Actualiza los elementos visuales que muestran quién cantará la canción
   */
  function updateSingerUI(singer) {
    const clean = (singer || '').trim();

    if (elements.singerInput && document.activeElement !== elements.singerInput) {
      elements.singerInput.value = clean;
    }

    if (elements.btnClearSinger) {
      const hasInputVal = elements.singerInput ? elements.singerInput.value.length > 0 : clean.length > 0;
      elements.btnClearSinger.style.display = hasInputVal ? 'inline-flex' : 'none';
    }

    if (elements.sheetSingerBadge && elements.sheetSingerText) {
      if (clean) {
        elements.sheetSingerText.textContent = `Canta: ${clean}`;
        elements.sheetSingerBadge.classList.remove('is-empty');
        elements.sheetSingerBadge.classList.add('has-singer');
      } else {
        elements.sheetSingerText.textContent = '+ ¿Quién canta?';
        elements.sheetSingerBadge.classList.add('is-empty');
        elements.sheetSingerBadge.classList.remove('has-singer');
      }
    }
  }

  /**
   * Actualiza las estadísticas del texto (versos y palabras)
   */
  function updateSongStats() {
    const text = elements.songInput.value;
    const lines = text.split('\n').filter(l => l.trim().length > 0 && !l.startsWith('{'));
    const words = text.replace(/\[.*?\]/g, '').trim().split(/\s+/).filter(w => w.length > 0);
    elements.charCountDisplay.textContent = `${lines.length} versos | ${words.length} palabras`;
  }

  /**
   * Renderiza la partitura y la paleta de acordes
   */
  function render() {
    const rawText = elements.songInput.value;
    const meta = extractMetadata(rawText);

    elements.sheetSongTitle.textContent = meta.title;
    elements.sheetSongArtist.textContent = meta.artist;
    elements.sheetSongArtist.style.display = meta.artist ? 'block' : 'none';
    updateSingerUI(meta.singer);

    if (meta.key && meta.key !== state.originalKey) {
      state.originalKey = meta.key;
    }

    updateTransposeUI();
    updateQuickChords(state.currentKey || state.originalKey);

    const parsedLines = ChordTransposer.parseSong(rawText);
    renderSheetLines(parsedLines);

    // Sincronizar metadatos de tempo y reconstruir línea de tiempo del reproductor
    if (typeof TempoCompanion !== 'undefined') {
      if (meta.tempo) {
        TempoCompanion.setBpm(meta.tempo);
      }
      if (meta.timeSignature) {
        TempoCompanion.setTimeSignature(meta.timeSignature);
      }
      TempoCompanion.buildTimeline();
    }
  }

  /**
   * Agrupa las líneas parseadas de la canción en estrofas completas indivisibles.
   * Una nueva estrofa inicia tras una línea en blanco o al encontrar un encabezado de sección ([Verso], [Coro], etc.).
   */
  function groupLinesIntoStanzas(parsedLines) {
    const stanzas = [];
    let currentStanza = null;

    function ensureStanza() {
      if (!currentStanza) {
        currentStanza = { items: [], hasContentLines: false };
        stanzas.push(currentStanza);
      }
      return currentStanza;
    }

    parsedLines.forEach(item => {
      if (item.type === 'directive') return;

      const isBlankLyric = item.type === 'lyric-line' &&
        item.segments.every(s => !s.chord && (!s.lyric || s.lyric.trim().length === 0));

      if (isBlankLyric) {
        // Si la estrofa actual solo tiene un título de sección (ej: [Verso 1] seguido de un salto de línea),
        // mantenemos abierta la estrofa para que el título quede unido a sus versos.
        if (currentStanza && currentStanza.hasContentLines) {
          currentStanza = null;
        }
        return;
      }

      if (item.type === 'section') {
        if (currentStanza && currentStanza.items.length > 0) {
          currentStanza = null;
        }
        const st = ensureStanza();
        st.items.push(item);
        return;
      }

      const st = ensureStanza();
      st.items.push(item);
      st.hasContentLines = true;
    });

    return stanzas.filter(st => st.items.length > 0);
  }

  /**
   * Crea el nodo DOM para un elemento individual dentro de una estrofa
   */
  function createLineElement(item, options, classPrefix = '') {
    const pfx = classPrefix ? `${classPrefix}-` : '';

    if (item.type === 'section') {
      const secDiv = document.createElement('div');
      secDiv.className = classPrefix ? `${pfx}section-title` : 'song-section-title';
      secDiv.textContent = item.text.replace(/\[|\]/g, '');
      return secDiv;
    }

    if (item.type === 'chord-only-line') {
      const chordLineDiv = document.createElement('div');
      chordLineDiv.className = classPrefix ? `${pfx}line ${pfx}chord-only-line` : 'song-line chord-only-line';

      const regex = /(\S+)|\s+/g;
      let match;
      while ((match = regex.exec(item.text)) !== null) {
        if (match[1]) {
          const token = match[1];
          if (ChordTransposer.isValidChord(token)) {
            const transposed = ChordTransposer.transposeChord(token, state.semitones, options);
            const badge = document.createElement('span');
            badge.className = classPrefix ? `${pfx}chord-badge` : 'chord-badge';
            badge.textContent = transposed;
            if (!classPrefix) {
              badge.setAttribute('data-original-chord', token);
              badge.title = `Acorde: ${transposed} (Original: ${token})`;
            }
            chordLineDiv.appendChild(badge);
          } else {
            const textSpan = document.createElement('span');
            textSpan.className = classPrefix ? `${pfx}lyric-text` : 'lyric-text';
            textSpan.textContent = token;
            chordLineDiv.appendChild(textSpan);
          }
        } else {
          const spaceSpan = document.createElement('span');
          spaceSpan.style.whiteSpace = 'pre';
          spaceSpan.textContent = match[0];
          chordLineDiv.appendChild(spaceSpan);
        }
      }
      return chordLineDiv;
    }

    if (item.type === 'lyric-line') {
      const lineDiv = document.createElement('div');
      lineDiv.className = classPrefix ? `${pfx}line` : 'song-line';

      item.segments.forEach(seg => {
        const pairDiv = document.createElement('div');
        pairDiv.className = classPrefix ? `${pfx}chord-lyric-pair` : 'chord-lyric-pair';

        const chordSpan = document.createElement('span');
        if (seg.chord) {
          chordSpan.className = classPrefix ? `${pfx}chord-badge` : 'chord-badge';
          const transposed = ChordTransposer.transposeChord(seg.chord, state.semitones, options);
          chordSpan.textContent = transposed;
          if (!classPrefix) {
            chordSpan.setAttribute('data-original-chord', seg.chord);
            chordSpan.title = `Acorde: ${transposed} (Original: ${seg.chord})`;
          }
        } else {
          chordSpan.className = classPrefix ? `${pfx}chord-badge ${pfx}empty-chord` : 'chord-badge empty-chord';
          chordSpan.textContent = '';
        }

        const lyricSpan = document.createElement('span');
        lyricSpan.className = classPrefix ? `${pfx}lyric-text` : 'lyric-text';
        lyricSpan.textContent = seg.lyric || (seg.chord ? '\u00A0' : '');

        pairDiv.appendChild(chordSpan);
        pairDiv.appendChild(lyricSpan);
        lineDiv.appendChild(pairDiv);
      });

      return lineDiv;
    }

    return null;
  }

  /**
   * Renderiza las líneas agrupadas por estrofas con acordes encima de las letras
   */
  function renderSheetLines(parsedLines) {
    elements.sheetBody.innerHTML = '';

    const options = {
      preferSharps: state.preferSharps,
      targetNotation: state.notation
    };

    const stanzas = groupLinesIntoStanzas(parsedLines);

    stanzas.forEach((stanza, index) => {
      const stanzaDiv = document.createElement('div');
      stanzaDiv.className = 'song-stanza';
      stanzaDiv.setAttribute('data-stanza-idx', index);

      stanza.items.forEach(item => {
        const el = createLineElement(item, options);
        if (el) stanzaDiv.appendChild(el);
      });

      elements.sheetBody.appendChild(stanzaDiv);
    });
  }

  /**
   * Actualiza la barra de acordes rápidos según la tonalidad
   */
  function updateQuickChords(key) {
    elements.quickChordContainer.innerHTML = '';
    if (!key) return;

    const isMinor = key.endsWith('m');
    const root = key.replace(/m$/, '');
    const scaleChords = ChordTransposer.getScaleChords(root, isMinor);

    scaleChords.forEach(c => {
      const btn = document.createElement('button');
      btn.className = 'btn-palette-chord';
      btn.textContent = c.chord;
      btn.title = `Grado armónico ${c.degree}: insertar [${c.chord}] en el cursor`;
      btn.addEventListener('click', () => {
        insertChordAtCursor(`[${c.chord}]`);
      });
      elements.quickChordContainer.appendChild(btn);
    });
  }

  /**
   * Inserta un texto en la posición actual del cursor dentro del editor
   */
  function insertChordAtCursor(chordText) {
    const textarea = elements.songInput;
    const startPos = textarea.selectionStart;
    const endPos = textarea.selectionEnd;
    const text = textarea.value;

    textarea.value = text.substring(0, startPos) + chordText + text.substring(endPos, text.length);
    textarea.focus();
    textarea.selectionStart = startPos + chordText.length;
    textarea.selectionEnd = startPos + chordText.length;

    localStorage.setItem('lyrchords_current_song', textarea.value);
    updateProjectStatusUI();
    render();
  }

  /**
   * Abre el modal para construir e insertar un acorde
   */
  function openChordModal() {
    elements.chordModal.classList.add('open', 'modal-open');
    if (typeof lucide !== 'undefined') lucide.createIcons();
    updateModalPreview();
  }

  /**
   * Cierra el modal de inserción
   */
  function closeChordModal() {
    elements.chordModal.classList.remove('open', 'modal-open');
  }

  /**
   * Actualiza la vista previa del acorde en el modal
   */
  function updateModalPreview() {
    const root = elements.modalRootNote.value;
    const quality = elements.modalChordQuality.value;
    const bass = elements.modalBassNote.value;
    
    let displayChord = root + quality + bass;
    if (state.notation === 'latin') {
      displayChord = ChordTransposer.convertChordNotation(displayChord, 'latin');
    }

    elements.modalChordPreview.textContent = `[${displayChord}]`;
  }

  /**
   * Confirma la inserción del acorde desde el modal
   */
  function confirmInsertChord() {
    const chord = elements.modalChordPreview.textContent.trim();
    insertChordAtCursor(chord);
    closeChordModal();
  }

  /**
   * Motor de renderizado directo en Canvas 2D de alta definición para exportación PDF.
   * Evita por completo html2canvas (inmune a errores de colores oklch() de daisyUI/Tailwind,
   * restricciones CORS de hojas de estilo CDN o bloqueos de seguridad file://)
   * y garantiza descarga directa del archivo .pdf con fondo difuminado y estrofas completas.
   */
  function drawRoundedRectPath(ctx, x, y, w, h, r) {
    const radius = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + radius, y);
    ctx.arcTo(x + w, y, x + w, y + h, radius);
    ctx.arcTo(x + w, y + h, x, y + h, radius);
    ctx.arcTo(x, y + h, x, y, radius);
    ctx.arcTo(x, y, x + w, y, radius);
    ctx.closePath();
  }

  /**
   * Pinta el fondo difuminado agradable para lectura sobre el lienzo A4
   */
  function paintDiffusedPdfBackground(ctx, W, H) {
    // 1. Base oscura azul noche / pizarra profunda con textura lumínica suave
    const baseGrad = ctx.createLinearGradient(0, 0, W * 0.9, H);
    baseGrad.addColorStop(0, '#070f1e');
    baseGrad.addColorStop(0.5, '#0a162b');
    baseGrad.addColorStop(1, '#0c1c35');
    ctx.fillStyle = baseGrad;
    ctx.fillRect(0, 0, W, H);

    // Resplandores ambientales tenues para dar profundidad a toda la hoja oscura
    const ambientGlows = [
      { x: W * 0.85, y: H * 0.85, r: W * 0.78, color: 'rgba(20, 128, 138, 0.16)' },
      { x: W * 0.18, y: H * 0.22, r: W * 0.65, color: 'rgba(29, 78, 168, 0.13)' },
      { x: W * 0.88, y: H * 0.12, r: W * 0.52, color: 'rgba(45, 180, 170, 0.12)' },
      { x: W * 0.14, y: H * 0.82, r: W * 0.56, color: 'rgba(30, 90, 160, 0.12)' }
    ];
    ambientGlows.forEach(g => {
      const ag = ctx.createRadialGradient(g.x, g.y, 0, g.x, g.y, g.r);
      ag.addColorStop(0, g.color);
      ag.addColorStop(1, 'rgba(7, 15, 30, 0)');
      ctx.fillStyle = ag;
      ctx.fillRect(0, 0, W, H);
    });

    // Helper: dibuja una mancha orgánica de acuarela con bordes ondulados reales y halo de secado
    const drawWatercolorPetal = (cx, cy, rx, ry, seed, palette, rotation = 0) => {
      const steps = 76;
      ctx.save();
      ctx.translate(cx, cy);
      if (rotation) ctx.rotate(rotation);

      ctx.beginPath();
      for (let i = 0; i <= steps; i++) {
        const t = (i / steps) * Math.PI * 2;
        const wobble =
          1 +
          0.13 * Math.sin(3 * t + seed * 1.7) +
          0.09 * Math.cos(5 * t - seed * 2.3) +
          0.06 * Math.sin(8 * t + seed * 3.1) +
          0.035 * Math.cos(13 * t + seed * 4.7) +
          0.02 * Math.sin(19 * t - seed * 1.9);
        const px = Math.cos(t) * rx * wobble;
        const py = Math.sin(t) * ry * wobble;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();

      const maxR = Math.max(rx, ry) * 1.2;
      const grad = ctx.createRadialGradient(-rx * 0.18, -ry * 0.18, maxR * 0.06, 0, 0, maxR);
      grad.addColorStop(0, palette.inner);
      grad.addColorStop(0.68, palette.mid);
      grad.addColorStop(1, palette.edge);
      ctx.fillStyle = grad;
      ctx.fill();

      if (palette.rim) {
        ctx.strokeStyle = palette.rim;
        ctx.lineWidth = 1.2;
        ctx.stroke();
      }
      ctx.restore();
    };

    // Paletas de acuarela (menta/agua/turquesa/cobalto inspiradas en el diseño de referencia sobre fondo oscuro)
    const palMint = {
      inner: 'rgba(94, 234, 212, 0.10)',
      mid: 'rgba(94, 234, 212, 0.20)',
      edge: 'rgba(45, 212, 191, 0.26)',
      rim: 'rgba(153, 246, 228, 0.22)'
    };
    const palTeal = {
      inner: 'rgba(20, 184, 166, 0.09)',
      mid: 'rgba(20, 184, 166, 0.19)',
      edge: 'rgba(13, 148, 136, 0.25)',
      rim: 'rgba(94, 234, 212, 0.18)'
    };
    const palCyan = {
      inner: 'rgba(56, 189, 248, 0.08)',
      mid: 'rgba(56, 189, 248, 0.17)',
      edge: 'rgba(14, 165, 233, 0.23)',
      rim: 'rgba(125, 211, 252, 0.18)'
    };
    const palEmerald = {
      inner: 'rgba(52, 211, 153, 0.08)',
      mid: 'rgba(16, 185, 129, 0.17)',
      edge: 'rgba(5, 150, 105, 0.23)',
      rim: 'rgba(110, 231, 183, 0.18)'
    };
    const palSoftWash = {
      inner: 'rgba(45, 212, 191, 0.04)',
      mid: 'rgba(56, 189, 248, 0.08)',
      edge: 'rgba(30, 104, 158, 0.12)',
      rim: 'rgba(94, 234, 212, 0.09)'
    };

    // 2. Capas de acuarela orgánica: cascada principal inferior-derecha + acentos esparcidos por la hoja
    const petals = [
      // Lavados suaves de fondo esparcidos por la zona media e izquierda de la hoja
      { x: W * 0.16, y: H * 0.24, rx: 125, ry: 95, seed: 1.2, pal: palSoftWash, rot: 0.3 },
      { x: W * 0.26, y: H * 0.33, rx: 105, ry: 82, seed: 2.5, pal: palSoftWash, rot: -0.4 },
      { x: W * 0.54, y: H * 0.48, rx: 145, ry: 108, seed: 3.8, pal: palSoftWash, rot: 0.5 },
      { x: W * 0.14, y: H * 0.76, rx: 118, ry: 92, seed: 4.4, pal: palSoftWash, rot: -0.2 },
      { x: W * 0.24, y: H * 0.84, rx: 96, ry: 78, seed: 5.1, pal: palTeal, rot: 0.4 },

      // Ramillete superior derecho (donde se abre el marco superior)
      { x: W * 0.95, y: H * 0.04, rx: 92, ry: 76, seed: 6.3, pal: palTeal, rot: -0.3 },
      { x: W * 0.88, y: H * 0.08, rx: 78, ry: 64, seed: 7.7, pal: palMint, rot: 0.5 },
      { x: W * 0.97, y: H * 0.14, rx: 84, ry: 70, seed: 8.9, pal: palCyan, rot: 0.2 },
      { x: W * 0.82, y: H * 0.13, rx: 66, ry: 52, seed: 9.4, pal: palSoftWash, rot: -0.5 },
      { x: W * 0.93, y: H * 0.22, rx: 68, ry: 58, seed: 10.2, pal: palEmerald, rot: 0.7 },

      // Cascada floral de acuarela inferior derecha y lateral derecha (fiel a la imagen de referencia y más extendida)
      { x: W * 0.52, y: H * 0.97, rx: 95, ry: 72, seed: 11.1, pal: palTeal, rot: -0.2 },
      { x: W * 0.63, y: H * 0.94, rx: 108, ry: 84, seed: 12.4, pal: palMint, rot: 0.35 },
      { x: W * 0.75, y: H * 0.96, rx: 115, ry: 88, seed: 13.7, pal: palCyan, rot: -0.4 },
      { x: W * 0.88, y: H * 0.95, rx: 128, ry: 98, seed: 14.9, pal: palTeal, rot: 0.25 },
      { x: W * 0.98, y: H * 0.92, rx: 112, ry: 96, seed: 15.6, pal: palEmerald, rot: -0.3 },
      { x: W * 0.71, y: H * 0.87, rx: 96, ry: 78, seed: 16.8, pal: palEmerald, rot: 0.6 },
      { x: W * 0.83, y: H * 0.84, rx: 114, ry: 92, seed: 17.3, pal: palMint, rot: -0.45 },
      { x: W * 0.95, y: H * 0.80, rx: 118, ry: 94, seed: 18.5, pal: palCyan, rot: 0.15 },
      { x: W * 0.78, y: H * 0.74, rx: 88, ry: 72, seed: 19.9, pal: palSoftWash, rot: -0.25 },
      { x: W * 0.90, y: H * 0.70, rx: 106, ry: 86, seed: 20.4, pal: palTeal, rot: 0.5 },
      { x: W * 0.98, y: H * 0.62, rx: 96, ry: 82, seed: 21.7, pal: palMint, rot: -0.35 },
      { x: W * 0.92, y: H * 0.53, rx: 82, ry: 68, seed: 22.8, pal: palEmerald, rot: 0.4 },
      { x: W * 0.99, y: H * 0.45, rx: 78, ry: 72, seed: 23.6, pal: palTeal, rot: -0.2 }
    ];

    petals.forEach(p => {
      drawWatercolorPetal(p.x, p.y, p.rx, p.ry, p.seed, p.pal, p.rot);
    });

    // 3. Salpicaduras y gotas orgánicas de acuarela (como los trazos punteados de la referencia)
    const drawDroplet = (x, y, r, seed, color) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.beginPath();
      const pts = 18;
      for (let i = 0; i <= pts; i++) {
        const a = (i / pts) * Math.PI * 2;
        const rad = r * (1 + 0.16 * Math.sin(3 * a + seed) + 0.10 * Math.cos(5 * a - seed));
        const dx = Math.cos(a) * rad;
        const dy = Math.sin(a) * rad;
        if (i === 0) ctx.moveTo(dx, dy);
        else ctx.lineTo(dx, dy);
      }
      ctx.closePath();
      ctx.fillStyle = color;
      ctx.fill();
      ctx.restore();
    };

    const splatters = [
      // Arco de gotas medio-derecho (igual que en la imagen de referencia)
      { x: W * 0.84, y: H * 0.555, r: 3.6, s: 1.1, c: 'rgba(110, 231, 183, 0.52)' },
      { x: W * 0.865, y: H * 0.562, r: 3.1, s: 2.3, c: 'rgba(94, 234, 212, 0.48)' },
      { x: W * 0.89, y: H * 0.548, r: 3.8, s: 3.5, c: 'rgba(110, 231, 183, 0.54)' },
      { x: W * 0.918, y: H * 0.535, r: 5.2, s: 4.7, c: 'rgba(52, 211, 153, 0.50)' },
      { x: W * 0.91, y: H * 0.508, r: 2.4, s: 5.9, c: 'rgba(94, 234, 212, 0.44)' },

      // Arco de gotas inferior-centro-derecho
      { x: W * 0.675, y: H * 0.835, r: 2.8, s: 1.8, c: 'rgba(110, 231, 183, 0.46)' },
      { x: W * 0.688, y: H * 0.855, r: 3.4, s: 2.9, c: 'rgba(94, 234, 212, 0.50)' },
      { x: W * 0.706, y: H * 0.868, r: 2.6, s: 3.4, c: 'rgba(52, 211, 153, 0.48)' },
      { x: W * 0.724, y: H * 0.878, r: 4.4, s: 4.2, c: 'rgba(45, 212, 191, 0.52)' },

      // Motas intensas de pigmento dentro de las flores de acuarela inferiores
      { x: W * 0.72, y: H * 0.92, r: 2.4, s: 2.1, c: 'rgba(167, 243, 208, 0.62)' },
      { x: W * 0.742, y: H * 0.932, r: 2.9, s: 3.3, c: 'rgba(94, 234, 212, 0.65)' },
      { x: W * 0.765, y: H * 0.942, r: 3.6, s: 4.5, c: 'rgba(52, 211, 153, 0.68)' },
      { x: W * 0.782, y: H * 0.938, r: 2.1, s: 5.2, c: 'rgba(167, 243, 208, 0.60)' },
      { x: W * 0.875, y: H * 0.885, r: 3.8, s: 1.6, c: 'rgba(52, 211, 153, 0.62)' },
      { x: W * 0.858, y: H * 0.892, r: 2.0, s: 2.7, c: 'rgba(167, 243, 208, 0.55)' },

      // Gotas sutiles en ramillete superior derecho e inferior izquierdo
      { x: W * 0.79, y: H * 0.085, r: 2.8, s: 1.4, c: 'rgba(94, 234, 212, 0.44)' },
      { x: W * 0.815, y: H * 0.102, r: 3.5, s: 2.6, c: 'rgba(56, 189, 248, 0.46)' },
      { x: W * 0.88, y: H * 0.255, r: 2.7, s: 3.9, c: 'rgba(110, 231, 183, 0.42)' },
      { x: W * 0.31, y: H * 0.875, r: 2.9, s: 4.8, c: 'rgba(94, 234, 212, 0.38)' },
      { x: W * 0.335, y: H * 0.89, r: 2.1, s: 5.4, c: 'rgba(56, 189, 248, 0.36)' }
    ];

    splatters.forEach(sp => {
      drawDroplet(sp.x, sp.y, sp.r, sp.s, sp.c);
    });

    // 4. Marco geométrico minimalista en L (superior parcial, izquierdo completo, inferior parcial)
    const frameX = 16;
    const frameTop = 20;
    const frameBottom = H - 20;
    ctx.save();
    ctx.strokeStyle = 'rgba(118, 224, 214, 0.72)';
    ctx.lineWidth = 4.2;
    ctx.lineCap = 'square';
    ctx.lineJoin = 'miter';
    ctx.beginPath();
    ctx.moveTo(W * 0.88, frameTop);
    ctx.lineTo(frameX, frameTop);
    ctx.lineTo(frameX, frameBottom);
    ctx.lineTo(W * 0.37, frameBottom);
    ctx.stroke();
    ctx.restore();
  }

  // Métricas compartidas para la generación de PDF A4 optimizado para lectura en celular
  const PDF_METRICS = {
    PAGE_W: 794,
    PAGE_H: 1123,
    SCALE: 2,
    PAD_X: 32,
    PAD_TOP: 44,
    PAD_BOTTOM: 44,
    STANZA_GAP: 14
  };

  /**
   * Calcula las filas de píldoras de metadatos del encabezado para medir y renderizar sin desbordes
   */
  function layoutPdfHeaderPills(ctx, meta, effectiveKey, innerWidth, fontSans) {
    const s = state.semitones;
    const sign = s > 0 ? `+${s}` : `${s}`;
    const pills = [
      { text: `Tono: ${effectiveKey}`, primary: true },
      state.capo > 0 ? { text: `Cejilla: Traste ${state.capo}`, primary: false } : null,
      s !== 0 ? { text: `Transp: ${sign} st`, primary: false } : null,
      meta.tempo ? { text: `${meta.tempo} BPM`, primary: false } : null,
      meta.timeSignature ? { text: `Compás ${meta.timeSignature}`, primary: false } : null,
      meta.singer ? { text: `Canta: ${meta.singer}`, primary: false, subtle: true } : null
    ].filter(Boolean);

    const defaultPillH = 32;
    const subtlePillH = 26;
    const pillGapX = 9;
    const pillGapY = 7;

    const measured = pills.map(p => {
      const fontSize = p.subtle ? 13.5 : 16;
      const fontWeight = p.subtle ? 600 : 700;
      const padX = p.subtle ? 10 : 13;
      const h = p.subtle ? subtlePillH : defaultPillH;
      ctx.font = `${fontWeight} ${fontSize}px ${fontSans}`;
      return {
        ...p,
        fontSize,
        fontWeight,
        padX,
        h,
        w: Math.min(innerWidth, ctx.measureText(p.text).width + padX * 2)
      };
    });

    const rows = [];
    let currentRow = [];
    let rowW = 0;

    measured.forEach(p => {
      const addedW = currentRow.length > 0 ? pillGapX + p.w : p.w;
      if (currentRow.length > 0 && rowW + addedW > innerWidth) {
        rows.push({ items: currentRow, width: rowW, height: Math.max(...currentRow.map(it => it.h)) });
        currentRow = [p];
        rowW = p.w;
      } else {
        currentRow.push(p);
        rowW += addedW;
      }
    });
    if (currentRow.length > 0) {
      rows.push({ items: currentRow, width: rowW, height: Math.max(...currentRow.map(it => it.h)) });
    }

    const totalHeight = rows.length > 0
      ? rows.reduce((sum, r) => sum + r.height, 0) + (rows.length - 1) * pillGapY
      : 0;

    return { rows, pillGapX, pillGapY, totalHeight };
  }

  /**
   * Calcula el diseño exacto (posiciones y saltos de línea) de una estrofa para medir su altura
   * antes de decidir si entra completa en la hoja actual o pasa íntegra a la siguiente.
   */
  function layoutPdfStanza(ctx, stanza, options, maxInnerWidth, fontScale) {
    const fontSans = "'Plus Jakarta Sans', 'Inter', 'Segoe UI', system-ui, sans-serif";
    const fontMono = "'JetBrains Mono', Consolas, 'Courier New', monospace";

    const lyricSize = Math.round(16 * fontScale);
    const chordSize = Math.round(13.5 * fontScale);
    const secSize = Math.round(11 * fontScale);

    const chordPadX = Math.round(5.5 * fontScale);
    const chordBoxH = Math.round(18.5 * fontScale);
    const lyricLineH = Math.round(20.5 * fontScale);
    const chordLyricGap = Math.round(2.5 * fontScale);
    const pairRowH = chordBoxH + chordLyricGap + lyricLineH;
    const emptyChordRowH = lyricLineH + Math.round(3.5 * fontScale);

    const cardPadX = Math.round(10 * fontScale);
    const cardPadTop = Math.round(9 * fontScale);
    const cardPadBottom = Math.round(8 * fontScale);
    const usableWidth = maxInnerWidth - cardPadX * 2;

    const blocks = [];
    let cursorY = cardPadTop;

    stanza.items.forEach((item, itemIdx) => {
      if (item.type === 'section') {
        const label = item.text.replace(/\[|\]/g, '').trim().toUpperCase();
        ctx.font = `800 ${secSize}px ${fontSans}`;
        const textW = ctx.measureText(label).width;
        const boxH = Math.round(21 * fontScale);
        const boxW = Math.min(usableWidth, textW + 20 * fontScale);

        blocks.push({
          kind: 'section',
          label,
          x: cardPadX,
          y: cursorY,
          w: boxW,
          h: boxH,
          fontSize: secSize
        });
        cursorY += boxH + Math.round(9 * fontScale);
        return;
      }

      if (item.type === 'chord-only-line') {
        const tokens = [];
        const regex = /(\S+)|\s+/g;
        let match;
        while ((match = regex.exec(item.text)) !== null) {
          if (match[1]) {
            const tok = match[1];
            if (ChordTransposer.isValidChord(tok)) {
              tokens.push({
                isChord: true,
                text: ChordTransposer.transposeChord(tok, state.semitones, options)
              });
            } else {
              tokens.push({ isChord: false, text: tok });
            }
          } else {
            tokens.push({ isSpace: true, count: match[0].length });
          }
        }

        let rowX = 0;
        let rowItems = [];
        const rows = [];

        tokens.forEach(tk => {
          let w = 0;
          if (tk.isSpace) {
            ctx.font = `600 ${chordSize}px ${fontMono}`;
            w = Math.min(tk.count, 6) * ctx.measureText(' ').width;
          } else if (tk.isChord) {
            ctx.font = `800 ${chordSize}px ${fontMono}`;
            w = ctx.measureText(tk.text).width + chordPadX * 2 + 4;
          } else {
            ctx.font = `600 ${lyricSize}px ${fontSans}`;
            w = ctx.measureText(tk.text).width + 4;
          }

          if (rowX + w > usableWidth && rowItems.length > 0 && !tk.isSpace) {
            rows.push(rowItems);
            rowItems = [];
            rowX = 0;
          }
          if (!(rowX === 0 && tk.isSpace)) {
            rowItems.push({ ...tk, x: cardPadX + rowX, w });
            rowX += w;
          }
        });
        if (rowItems.length > 0) rows.push(rowItems);

        rows.forEach(rItems => {
          blocks.push({
            kind: 'chord-only-row',
            y: cursorY,
            h: chordBoxH + 4,
            items: rItems,
            chordSize,
            lyricSize,
            chordBoxH,
            chordPadX
          });
          cursorY += chordBoxH + Math.round(7 * fontScale);
        });
        return;
      }

      if (item.type === 'lyric-line') {
        // Subdividir segmentos largos por palabras para ajuste de línea limpio si supera el ancho de página
        const units = [];
        item.segments.forEach(seg => {
          const chordText = seg.chord
            ? ChordTransposer.transposeChord(seg.chord, state.semitones, options)
            : null;
          const rawLyric = seg.lyric || '';

          if (!rawLyric) {
            units.push({ chord: chordText, lyric: '' });
            return;
          }

          // Separar conservando espacios para poder envolver líneas largas sin romper pares acorde-sílaba
          const parts = rawLyric.match(/\S+\s*|\s+/g) || [rawLyric];
          parts.forEach((part, pIdx) => {
            units.push({
              chord: pIdx === 0 ? chordText : null,
              lyric: part
            });
          });
        });

        const rows = [];
        let currentRow = [];
        let rowX = 0;

        units.forEach(u => {
          let chordW = 0;
          if (u.chord) {
            ctx.font = `800 ${chordSize}px ${fontMono}`;
            chordW = ctx.measureText(u.chord).width + chordPadX * 2;
          }
          ctx.font = `500 ${lyricSize}px ${fontSans}`;
          const lyricW = ctx.measureText(u.lyric).width;
          // Si hay acorde encima, dejar una pequeña holgura mínima entre badges consecutivos
          const minChordFootprint = u.chord ? chordW + 5 * fontScale : 0;
          const unitW = Math.max(minChordFootprint, lyricW);

          if (rowX + unitW > usableWidth && currentRow.length > 0) {
            rows.push(currentRow);
            currentRow = [];
            rowX = 0;
          }

          currentRow.push({
            chord: u.chord,
            chordW,
            lyric: u.lyric,
            x: cardPadX + rowX,
            w: unitW
          });
          rowX += unitW;
        });
        if (currentRow.length > 0) rows.push(currentRow);

        rows.forEach(rUnits => {
          const rowHasChord = rUnits.some(ru => Boolean(ru.chord));
          const rowH = rowHasChord ? pairRowH : emptyChordRowH;
          blocks.push({
            kind: 'lyric-row',
            y: cursorY,
            h: rowH,
            hasChord: rowHasChord,
            units: rUnits,
            chordSize,
            lyricSize,
            chordBoxH,
            chordPadX,
            chordLyricGap,
            lyricLineH
          });
          cursorY += rowH + Math.round(5 * fontScale);
        });

        if (itemIdx < stanza.items.length - 1) {
          cursorY += Math.round(2 * fontScale);
        }
      }
    });

    const totalHeight = cursorY - Math.round(4 * fontScale) + cardPadBottom;
    return {
      width: maxInnerWidth,
      height: Math.max(totalHeight, Math.round(42 * fontScale)),
      blocks
    };
  }

  /**
   * Dibuja una tarjeta de estrofa ya medida sobre la página del PDF
   */
  function drawPdfStanzaLayout(ctx, layout, startX, startY, fontScale) {
    const fontSans = "'Plus Jakarta Sans', 'Inter', 'Segoe UI', system-ui, sans-serif";
    const fontMono = "'JetBrains Mono', Consolas, 'Courier New', monospace";

    // Sombra sutil y fondo cristal oscuro translúcido de la tarjeta de estrofa (deja traslucir la acuarela)
    ctx.save();
    ctx.shadowColor = 'rgba(2, 6, 18, 0.38)';
    ctx.shadowBlur = 14;
    ctx.shadowOffsetY = 4;
    drawRoundedRectPath(ctx, startX, startY, layout.width, layout.height, 14);
    ctx.fillStyle = 'rgba(8, 16, 32, 0.54)';
    ctx.fill();
    ctx.restore();

    drawRoundedRectPath(ctx, startX, startY, layout.width, layout.height, 14);
    ctx.strokeStyle = 'rgba(118, 224, 214, 0.17)';
    ctx.lineWidth = 1;
    ctx.stroke();

    ctx.textBaseline = 'middle';

    layout.blocks.forEach(block => {
      const by = startY + block.y;

      if (block.kind === 'section') {
        const bx = startX + block.x;
        drawRoundedRectPath(ctx, bx, by, block.w, block.h, 5);
        ctx.fillStyle = 'rgba(20, 184, 166, 0.20)';
        ctx.fill();

        // Acento lateral izquierdo verde agua/turquesa
        ctx.fillStyle = '#5eead4';
        ctx.fillRect(bx, by + 2, 3.2, block.h - 4);

        ctx.font = `800 ${block.fontSize}px ${fontSans}`;
        ctx.fillStyle = '#99f6e4';
        ctx.fillText(block.label, bx + 10 * fontScale, by + block.h / 2 + 0.5);
        return;
      }

      if (block.kind === 'chord-only-row') {
        block.items.forEach(it => {
          if (it.isSpace) return;
          const ix = startX + it.x;
          if (it.isChord) {
            ctx.font = `800 ${block.chordSize}px ${fontMono}`;
            const badgeW = ctx.measureText(it.text).width + block.chordPadX * 2;
            drawRoundedRectPath(ctx, ix, by, badgeW, block.chordBoxH, 5);
            ctx.fillStyle = 'rgba(15, 36, 70, 0.82)';
            ctx.fill();
            ctx.strokeStyle = 'rgba(94, 234, 212, 0.36)';
            ctx.lineWidth = 1;
            ctx.stroke();

            ctx.fillStyle = '#7dd3fc';
            ctx.fillText(it.text, ix + block.chordPadX, by + block.chordBoxH / 2 + 0.5);
          } else {
            ctx.font = `600 ${block.lyricSize}px ${fontSans}`;
            ctx.fillStyle = '#f1f5f9';
            ctx.fillText(it.text, ix, by + block.chordBoxH / 2 + 0.5);
          }
        });
        return;
      }

      if (block.kind === 'lyric-row') {
        const chordGap = block.chordLyricGap !== undefined ? block.chordLyricGap : 3;
        const lyricCenterY = block.hasChord
          ? by + block.chordBoxH + chordGap + block.lyricLineH / 2
          : by + block.lyricLineH / 2 + 1;

        block.units.forEach(u => {
          const ux = startX + u.x;
          if (u.chord) {
            drawRoundedRectPath(ctx, ux, by, u.chordW, block.chordBoxH, 5);
            ctx.fillStyle = 'rgba(15, 36, 70, 0.82)';
            ctx.fill();
            ctx.strokeStyle = 'rgba(94, 234, 212, 0.36)';
            ctx.lineWidth = 1;
            ctx.stroke();

            ctx.font = `800 ${block.chordSize}px ${fontMono}`;
            ctx.fillStyle = '#7dd3fc';
            ctx.fillText(u.chord, ux + block.chordPadX, by + block.chordBoxH / 2 + 0.5);
          }

          if (u.lyric) {
            ctx.font = `500 ${block.lyricSize}px ${fontSans}`;
            ctx.fillStyle = '#f1f5f9';
            ctx.fillText(u.lyric, ux, lyricCenterY);
          }
        });
      }
    });
  }

  /**
   * Calcula la coordenada Y exacta donde comienza el área de estrofas en la Página 1 del PDF
   */
  function getPdfFirstPageContentStartY(ctx, meta, effectiveKey, innerWidth, fontSans) {
    let headerY = PDF_METRICS.PAD_TOP + 45;
    headerY += meta.artist ? 32 : 5;
    const pillLayout = layoutPdfHeaderPills(ctx, meta, effectiveKey, innerWidth, fontSans);
    headerY += pillLayout.totalHeight + 13;
    return headerY + 14;
  }

  /**
   * Renderiza una página A4 completa en un Canvas de alta resolución (2x Retina)
   */
  function renderPdfPageCanvas(meta, effectiveKey, pageStanzaLayouts, pageIndex, totalPages, fontScale) {
    const PAGE_W = PDF_METRICS.PAGE_W;
    const PAGE_H = PDF_METRICS.PAGE_H;
    const SCALE = PDF_METRICS.SCALE; // 1588 x 2246 px reales para nitidez tipográfica
    const PAD_X = PDF_METRICS.PAD_X;
    const PAD_TOP = PDF_METRICS.PAD_TOP;
    const PAD_BOTTOM = PDF_METRICS.PAD_BOTTOM;
    const INNER_W = PAGE_W - PAD_X * 2;

    const canvas = document.createElement('canvas');
    canvas.width = PAGE_W * SCALE;
    canvas.height = PAGE_H * SCALE;
    const ctx = canvas.getContext('2d');
    ctx.scale(SCALE, SCALE);

    const fontSans = "'Plus Jakarta Sans', 'Inter', 'Segoe UI', system-ui, sans-serif";

    // 1. Fondo difuminado agradable para lectura
    paintDiffusedPdfBackground(ctx, PAGE_W, PAGE_H);

    // 2. Encabezado de la página (centrado en la parte superior)
    let contentStartY = PAD_TOP;
    const centerX = PAGE_W / 2;
    ctx.textBaseline = 'middle';

    if (pageIndex === 0) {
      // Título de la canción centrado en la parte superior
      const titleText = meta.title || 'Canción Sin Título';
      ctx.font = `800 36px ${fontSans}`;
      ctx.fillStyle = '#f8fafc';
      ctx.textAlign = 'center';
      ctx.fillText(titleText, centerX, PAD_TOP + 20, INNER_W);

      let headerY = PAD_TOP + 45;

      // Artista centrado debajo del título
      if (meta.artist) {
        ctx.font = `600 21px ${fontSans}`;
        ctx.fillStyle = '#94a3b8';
        ctx.fillText(meta.artist, centerX, headerY + 11, INNER_W);
        headerY += 32;
      } else {
        headerY += 5;
      }

      // Píldoras de metadatos musicales centradas horizontalmente (incluyendo quien canta en diseño discreto)
      ctx.textAlign = 'left';
      const pillLayout = layoutPdfHeaderPills(ctx, meta, effectiveKey, INNER_W, fontSans);

      let rowY = headerY;
      pillLayout.rows.forEach(row => {
        let pillX = Math.max(PAD_X, centerX - row.width / 2);
        row.items.forEach(p => {
          const py = rowY + (row.height - p.h) / 2;
          const radius = p.subtle ? 7 : 9;
          drawRoundedRectPath(ctx, pillX, py, p.w, p.h, radius);
          if (p.primary) {
            ctx.fillStyle = 'rgba(13, 148, 136, 0.85)';
            ctx.fill();
            ctx.strokeStyle = 'rgba(153, 246, 228, 0.55)';
            ctx.lineWidth = 1.2;
            ctx.stroke();
            ctx.fillStyle = '#ffffff';
          } else {
            ctx.fillStyle = 'rgba(12, 24, 46, 0.76)';
            ctx.fill();
            ctx.strokeStyle = p.subtle ? 'rgba(148, 163, 184, 0.22)' : 'rgba(148, 163, 184, 0.28)';
            ctx.lineWidth = 1;
            ctx.stroke();
            ctx.fillStyle = p.subtle ? '#94a3b8' : '#cbd5e1';
          }
          ctx.font = `${p.fontWeight} ${p.fontSize}px ${fontSans}`;
          ctx.fillText(p.text, pillX + p.padX, py + p.h / 2 + 0.5, p.w - p.padX * 2);
          pillX += p.w + pillLayout.pillGapX;
        });
        rowY += row.height + pillLayout.pillGapY;
      });

      headerY += pillLayout.totalHeight + 13;

      // Línea divisoria del encabezado
      ctx.beginPath();
      ctx.moveTo(PAD_X, headerY);
      ctx.lineTo(PAGE_W - PAD_X, headerY);
      ctx.strokeStyle = 'rgba(118, 224, 214, 0.24)';
      ctx.lineWidth = 1.2;
      ctx.stroke();

      contentStartY = headerY + 14;
    }

    // 3. Dibujar las estrofas completas asignadas a esta página
    let yCursor = contentStartY;
    const STANZA_GAP = PDF_METRICS.STANZA_GAP;

    if (pageStanzaLayouts.length === 0) {
      ctx.font = `italic 500 18px ${fontSans}`;
      ctx.fillStyle = '#94a3b8';
      ctx.fillText('(Sin letra ni acordes)', PAD_X + 8, yCursor + 20);
    } else {
      pageStanzaLayouts.forEach(stLayout => {
        drawPdfStanzaLayout(ctx, stLayout, PAD_X, yCursor, fontScale);
        yCursor += stLayout.height + STANZA_GAP;
      });
    }

    // 4. Pie de página
    const footerLineY = PAGE_H - PAD_BOTTOM - 20;
    ctx.beginPath();
    ctx.moveTo(PAD_X, footerLineY);
    ctx.lineTo(PAGE_W - PAD_X, footerLineY);
    ctx.strokeStyle = 'rgba(118, 224, 214, 0.20)';
    ctx.lineWidth = 1;
    ctx.stroke();

    const footerLeft = `${meta.title || 'Canción'}${meta.artist ? ' — ' + meta.artist : ''}${meta.singer ? '  •  Canta: ' + meta.singer : ''}`;
    const footerRight = `Página ${pageIndex + 1} de ${totalPages}`;
    ctx.font = `600 14.5px ${fontSans}`;
    ctx.fillStyle = '#94a3b8';
    const rw = ctx.measureText(footerRight).width;
    ctx.fillText(footerLeft, PAD_X, footerLineY + 15, Math.max(120, INNER_W - rw - 16));
    ctx.fillText(footerRight, PAGE_W - PAD_X - rw, footerLineY + 15);

    return canvas;
  }

  /**
   * Dispara una descarga directa e inmediata en el navegador a partir de un Blob PDF
   */
  function triggerDirectBlobDownload(blob, filename) {
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    link.rel = 'noopener';
    link.style.display = 'none';
    document.body.appendChild(link);
    link.click();
    setTimeout(() => {
      if (link.parentNode) link.parentNode.removeChild(link);
      URL.revokeObjectURL(url);
    }, 4000);
  }

  /**
   * Obtiene una instancia limpia de jsPDF A4 de exactamente 1 página desde html2pdf
   * sin invocar html2canvas y evitando páginas en blanco adicionales por redondeo.
   */
  async function createJsPdfInstance() {
    const seedCanvas = document.createElement('canvas');
    seedCanvas.width = 100;
    seedCanvas.height = 100;
    const sCtx = seedCanvas.getContext('2d');
    sCtx.fillStyle = '#070f1e';
    sCtx.fillRect(0, 0, 100, 100);

    const pdf = await html2pdf()
      .set({
        margin: [0, 0, 0, 0],
        image: { type: 'jpeg', quality: 0.96 },
        jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
      })
      .from(seedCanvas, 'canvas')
      .toPdf()
      .get('pdf');

    // Garantizar que el documento inicial tenga exactamente 1 página
    while (pdf.internal.getNumberOfPages() > 1) {
      pdf.deletePage(pdf.internal.getNumberOfPages());
    }

    return pdf;
  }

  /**
   * Genera y descarga directamente el archivo PDF de la partitura con fondo difuminado
   * y paginación exacta para que cada estrofa quede completa en su hoja.
   */
  async function downloadSheetAsPdf() {
    const rawText = elements.songInput.value;
    const meta = extractMetadata(rawText);
    const cleanTitle = (meta.title || 'Cancion')
      .replace(/[<>:"/\\|?*\x00-\x1F]/g, '')
      .trim() || 'Cancion';
    const effectiveKey = (state.currentKey || state.originalKey || 'C').replace('/', '-');
    const filename = `${cleanTitle} - Tono ${effectiveKey}.pdf`;

    const btn = elements.btnExportPdf;
    const originalContent = btn ? btn.innerHTML : '';
    if (btn) {
      btn.disabled = true;
      btn.innerHTML = '<span class="flex items-center gap-2">Generando PDF...</span>';
    }

    try {
      if (typeof html2pdf === 'undefined') {
        throw new Error('La librería PDF no está cargada.');
      }

      if (document.fonts && document.fonts.ready) {
        try {
          await Promise.race([
            document.fonts.ready,
            new Promise(resolve => setTimeout(resolve, 800))
          ]);
        } catch (e) {}
      }

      const parsedLines = ChordTransposer.parseSong(rawText);
      const stanzas = groupLinesIntoStanzas(parsedLines);
      const options = {
        preferSharps: state.preferSharps,
        targetNotation: state.notation
      };

      // Escala tipográfica grande y clara pensada para lectura a pantalla completa en celular (~29-32px en A4 ≈ 14-16px reales en móvil)
      const userFontPx = state.fontSize || 17;
      const preferredScale = Math.max(1.78, Math.min(2.05, (userFontPx / 17) * 1.88));

      // Medir encabezado y espacio útil exacto en Página 1 y Páginas 2..N
      const measureCanvas = document.createElement('canvas');
      const measureCtx = measureCanvas.getContext('2d');
      const fontSans = "'Plus Jakarta Sans', 'Inter', 'Segoe UI', system-ui, sans-serif";
      const INNER_W = PDF_METRICS.PAGE_W - PDF_METRICS.PAD_X * 2;
      const STANZA_GAP = PDF_METRICS.STANZA_GAP;
      const displayKey = state.currentKey || state.originalKey || 'C';

      const firstPageHeaderEnd = getPdfFirstPageContentStartY(measureCtx, meta, displayKey, INNER_W, fontSans);
      const contPageHeaderEnd = PDF_METRICS.PAD_TOP;
      const footerTop = PDF_METRICS.PAGE_H - PDF_METRICS.PAD_BOTTOM - 20 - 12;

      const availFirstPage = footerTop - firstPageHeaderEnd;
      const availNextPage = footerTop - contPageHeaderEnd;

      // Divide una estrofa únicamente si por sí sola supera la altura útil de una página completa
      const splitOversizedStanza = (stanza, scale, maxPageH) => {
        const fullLayout = layoutPdfStanza(measureCtx, stanza, options, INNER_W, scale);
        if (fullLayout.height <= maxPageH || stanza.items.length <= 1) {
          return [fullLayout];
        }
        const chunks = [];
        let currentItems = [];
        for (const item of stanza.items) {
          const candidate = [...currentItems, item];
          const candLayout = layoutPdfStanza(measureCtx, { items: candidate, hasContentLines: true }, options, INNER_W, scale);
          if (currentItems.length > 0 && candLayout.height > maxPageH) {
            chunks.push(layoutPdfStanza(measureCtx, { items: currentItems, hasContentLines: true }, options, INNER_W, scale));
            currentItems = [item];
          } else {
            currentItems = candidate;
          }
        }
        if (currentItems.length > 0) {
          chunks.push(layoutPdfStanza(measureCtx, { items: currentItems, hasContentLines: true }, options, INNER_W, scale));
        }
        return chunks;
      };

      // Función auxiliar para paginar todas las estrofas con una escala dada sin encoger ni cortar texto
      const paginateWithScale = (scale) => {
        const layouts = [];
        stanzas.forEach(st => {
          const parts = splitOversizedStanza(st, scale, availFirstPage);
          parts.forEach(p => layouts.push(p));
        });

        const pages = [[]];
        let pIdx = 0;
        let usedH = 0;

        layouts.forEach(layout => {
          const maxAvail = pIdx === 0 ? availFirstPage : availNextPage;
          const needed = (pages[pIdx].length > 0 ? STANZA_GAP : 0) + layout.height;

          if (pages[pIdx].length > 0 && usedH + needed > maxAvail) {
            pages.push([layout]);
            pIdx++;
            usedH = layout.height;
          } else {
            pages[pIdx].push(layout);
            usedH += needed;
          }
        });

        const nonEmpty = pages.filter(p => p.length > 0);
        return nonEmpty.length > 0 ? nonEmpty : [[]];
      };

      // Mantener siempre fuente grande para celular; si una canción corta casi cabe en 1 hoja, ajustar solo suavemente
      let fontScale = preferredScale;
      let finalPagesLayouts = paginateWithScale(fontScale);

      if (finalPagesLayouts.length > 1) {
        const candidateScales = [1.80, 1.72, 1.65].filter(sc => sc < fontScale);
        for (const sc of candidateScales) {
          const attempt = paginateWithScale(sc);
          if (attempt.length === 1) {
            fontScale = sc;
            finalPagesLayouts = attempt;
            break;
          }
        }
      }

      const pdf = await createJsPdfInstance();
      const totalPages = finalPagesLayouts.length;

      for (let i = 0; i < totalPages; i++) {
        const pageCanvas = renderPdfPageCanvas(
          meta,
          state.currentKey || state.originalKey || 'C',
          finalPagesLayouts[i],
          i,
          totalPages,
          fontScale
        );
        const imgData = pageCanvas.toDataURL('image/jpeg', 0.95);
        if (i === 0) {
          // Sobrescribir la página 1 semilla con nuestra primera hoja A4 completa
          pdf.setPage(1);
        } else {
          pdf.addPage();
        }
        pdf.addImage(imgData, 'JPEG', 0, 0, 210, 297);
      }

      // Seguridad adicional: eliminar cualquier página sobrante en blanco si existiera
      while (pdf.internal.getNumberOfPages() > totalPages) {
        pdf.deletePage(pdf.internal.getNumberOfPages());
      }

      // Generar Blob binario del PDF y disparar descarga directa inmediata sin abrir diálogo de impresión
      const pdfBlob = pdf.output('blob');
      triggerDirectBlobDownload(pdfBlob, filename);

      showToast(`PDF descargado: ${filename}`);

      if (btn) {
        btn.innerHTML = '<span class="flex items-center gap-2">¡PDF Descargado!</span>';
        setTimeout(() => {
          btn.innerHTML = originalContent;
          btn.disabled = false;
          if (typeof lucide !== 'undefined') lucide.createIcons();
        }, 2000);
      }
    } catch (err) {
      console.error('Error generando PDF:', err);
      showToast('No se pudo generar el PDF directo: ' + (err && err.message ? err.message : 'Error'), 'error', 4500);
      if (btn) {
        btn.innerHTML = originalContent;
        btn.disabled = false;
        if (typeof lucide !== 'undefined') lucide.createIcons();
      }
    }
  }

  function escapeHtml(str) {
    if (!str) return '';
    return str.replace(/[&<>"']/g, function (m) {
      return ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;'
      })[m];
    });
  }

  // Inicializar al cargar el DOM
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
