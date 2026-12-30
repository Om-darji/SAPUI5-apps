sap.ui.define([
  "sap/ui/core/mvc/Controller",
  "sap/ui/model/json/JSONModel",
  "sap/ui/model/BindingMode"
], function (Controller, JSONModel, BindingMode) {
  "use strict";

  return Controller.extend("app6.webapp.controller.App", {
    onInit: function () {
      var oAccountData = {
        account: {
          holderName: "Alice Johnson",
          transferLimit: 5000
        }
      };

      var oModel = new JSONModel(oAccountData);

      //Explicitly configure Two-Way data binding mode on the JSONModel
      oModel.setDefaultBindingMode(BindingMode.TwoWay);

      this.getView().setModel(oModel);
    }
  });
});
