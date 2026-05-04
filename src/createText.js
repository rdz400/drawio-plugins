Draw.loadPlugin(function(ui) {
  var graph = ui.editor.graph;

  // Store reference to original popup menu handler
  var oldPopupMenu = ui.menus.createPopupMenu;

  ui.menus.createPopupMenu = function(menu, cell, evt) {
    // Call original to build existing menu items
    oldPopupMenu.apply(this, arguments);

    // Add separator + our custom item
    menu.addSeparator();
    menu.addItem('Insert from Text', null, function() {
      ui.actions.get('fromText').funct();
    });
  };
});
