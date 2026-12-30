sap.ui.define([
  "sap/ui/core/mvc/Controller",
  "sap/ui/model/json/JSONModel"
], function (Controller, JSONModel) {
  "use strict";

  return Controller.extend("app4.webapp.controller.App", {
    onInit: function () {
      //Create and initialize a JSON Model containing product data in the controller
      var oProductData = {
        product: {
          id: "PRD-2026",
          name: "Noise-Cancelling Headphones",
          category: "Audio & Electronics",
          description: "Wireless over-ear headphones with active noise cancellation.",
          price: 300.99,
          currency: "USD",
          inStock: true,
          availability: "In Stock"
        }
      };

      var oModel = new JSONModel(oProductData);

      //Bind the JSON model to the view during application initialization
      this.getView().setModel(oModel);
    },

    //Update model data to validate that model changes automatically update the UI
    onApplyDiscount: function () {
      var oModel = this.getView().getModel();
      var fCurrentPrice = oModel.getProperty("/product/price");
      var fDiscountedPrice = Number((fCurrentPrice * 0.9).toFixed(2));

      oModel.setProperty("/product/price", fDiscountedPrice);
    }
  });
});
