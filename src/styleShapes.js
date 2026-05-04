Draw.loadPlugin(function(ui) {
  var graph = ui.editor.graph;

  var colorSchemes = [
    { fill: '#f5e8e3', stroke: '#d97757', title: 'Terracotta' },
    { fill: '#dfeaf4', stroke: '#6a9bcc', title: 'Dust blue' },
    { fill: '#e6ece0', stroke: '#788c5d', title: 'Sage' },
    { fill: '#e8e6dc', stroke: '#b0aea5', title: 'Linen' },
    { fill: '#edeae0', stroke: '#888780', title: 'Stone' },
    { fill: '#faf9f5', stroke: '#d0cec5', title: 'Cream' },
    { fill: '#ede0ec', stroke: '#9e6a9e', title: 'Lavender' },
    { fill: '#e0ece8', stroke: '#5a8f7e', title: 'Verdigris' },
  ];

  function applyScheme(index) {
    var scheme = colorSchemes[index];
    if (!scheme) return;

    var cells = graph.getSelectionCells();
    if (!cells || cells.length === 0) return;

    graph.getModel().beginUpdate();
    try {
      for (var i = 0; i < cells.length; i++) {
        var cell = cells[i];
        var style = graph.getCellStyle(cell);

        var newStyle = mxUtils.setStyle(
          mxUtils.setStyle(graph.getModel().getStyle(cell) || '', 'fillColor', scheme.fill),
          'strokeColor', scheme.stroke
        );

        graph.getModel().setStyle(cell, newStyle);
      }
    } finally {
      graph.getModel().endUpdate();
    }
  }

  // Ctrl+1 through Ctrl+8 (key codes 49–56, no shift)
  for (var i = 0; i < colorSchemes.length; i++) {
    (function(index) {
      var actionName = 'applyScheme' + (index + 1);
      var shortcut = 'Ctrl+' + (index + 1);
      ui.actions.addAction(actionName, function() {
        applyScheme(index);
      }, null, null, shortcut);
      // bindAction(code, ctrl, actionName, shift)
      ui.keyHandler.bindAction(49 + index, true, actionName, false);
    })(i);
  }

  // Add context menu items
  var oldPopupMenu = ui.menus.createPopupMenu;
  ui.menus.createPopupMenu = function(menu, cell, evt) {
    oldPopupMenu.apply(this, arguments);

    if (!cell) return;

    menu.addSeparator();

    for (var i = 0; i < colorSchemes.length; i++) {
      (function(index) {
        var scheme = colorSchemes[index];
        var label = (index + 1) + '. ' + scheme.title;
        menu.addItem(label, null, function() {
          applyScheme(index);
        });
      })(i);
    }
  };
});
