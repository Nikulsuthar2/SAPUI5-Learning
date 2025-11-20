sap.ui.define(["sap/ui/core/mvc/Controller"], (Controller) => {
  "use strict";
  return Controller.extend("a01-hello-world.controller.HelloPanel", {
    onShowHello() {
      // read msg from i18n model
      const oBundle = this.getView().getModel("i18n").getResourceBundle();
      const sRecipient = this.getView()
        .getModel()
        .getProperty("/recipient/name");
      const sMsg = oBundle.getText("helloMsg", [sRecipient]);

      // show message
      sap.m.MessageToast.show(sMsg);
    },
    async onOpenDialog() {
      // create dialog lazily
      this.oDialog ??= await this.loadFragment({
        name: "a01-hello-world.view.HelloDialog",
      });

      this.oDialog.open();
    },
    onCloseDialog() {
			// note: We don't need to chain to the pDialog promise, since this event handler
        // is only called from within the loaded dialog itself.
        this.byId("helloDialog").close();
    }
  });
});
