sap.ui.define([
  "sap/ui/core/mvc/Controller",
  "sap/ui/model/json/JSONModel"
], function (Controller, JSONModel) {
  "use strict";

  return Controller.extend("app5.webapp.controller.App", {
    onInit: function () {
      //Create a JSON Model with order data
      var oOrderData = {
        orders: [
          {
            orderId: "ORD-5001",
            customer: "GlobalTech GmbH",
            orderDate: "2026-12-28",
            total: "1,450.00",
            currency: "EUR",
            status: "Shipped",
            statusState: "Information"
          },
          {
            orderId: "ORD-5002",
            customer: "NorthStar Retail",
            orderDate: "2026-12-29",
            total: "820.50",
            currency: "USD",
            status: "Delivered",
            statusState: "Success"
          },
          {
            orderId: "ORD-5003",
            customer: "Pacific Imports",
            orderDate: "2026-12-30",
            total: "2,190.00",
            currency: "USD",
            status: "Pending",
            statusState: "Warning"
          }
        ]
      };

      var oModel = new JSONModel(oOrderData);

      //Bind the JSON model to the view
      this.getView().setModel(oModel);
    }
  });
});
