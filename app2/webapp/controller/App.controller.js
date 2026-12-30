sap.ui.define([
  "sap/ui/core/mvc/Controller",
  "sap/ui/model/json/JSONModel"
], function (Controller, JSONModel) {
  "use strict";

  return Controller.extend("app2.webapp.controller.App", {
    onInit: function () {
      var oModel = new JSONModel({ products: [] });
      this.getView().setModel(oModel, "product");
    },

    onBeforeRendering: function () {
      var oProductData = {
        products: [
          {
            productId: "PRD-101",
            name: "Wireless Mouse",
            category: "Electronics",
            price: "$29.99",
            stock: 120
          },
          {
            productId: "PRD-102",
            name: "Mechanical Keyboard",
            category: "Electronics",
            price: "$89.99",
            stock: 45
          },
          {
            productId: "PRD-103",
            name: "USB-C Hub",
            category: "Accessories",
            price: "$49.99",
            stock: 78
          }
        ]
      };

      this.getView().getModel("product").setData(oProductData);
    },

    onAfterRendering: function () {

      var oTable = this.byId("productTable");
      var oStatusText = this.byId("renderStatusText");
      var iCount = oTable.getItems().length;

      oStatusText.setText("Rendered " + iCount + " products at " + new Date().toLocaleTimeString());
      oTable.addStyleClass("sapUiSmallMarginTop");
    }
  });
});
