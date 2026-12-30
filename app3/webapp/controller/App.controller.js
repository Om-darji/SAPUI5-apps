sap.ui.define([
  "sap/ui/core/mvc/Controller",
  "sap/ui/model/json/JSONModel",
  "sap/m/MessageToast"
], function (Controller, JSONModel, MessageToast) {
  "use strict";

  return Controller.extend("app3.webapp.controller.App", {
    onInit: function () {
      var oTransactionData = {
        transactionId: "TXN-9042",
        amount: "12,500.00",
        currency: "USD",
        beneficiary: "Acme Logistics Corp",
        requestedBy: "J. Smith",
        status: "Pending Approval",
        statusState: "Warning"
      };

      var oModel = new JSONModel(oTransactionData);
      this.getView().setModel(oModel);
    },

    onApproveTransaction: function () {
      var oModel = this.getView().getModel();
      oModel.setProperty("/status", "Approved");
      oModel.setProperty("/statusState", "Success");

      MessageToast.show("Transaction " + oModel.getProperty("/transactionId") + " approved.");
    }
  });
});
