sap.ui.define([
  "app/webapp/localService/mockserver"
], function (mockserver) {
  "use strict";

  mockserver.init();

  sap.ui.require(["sap/ui/core/ComponentSupport"], function () {
    // ComponentSupport auto-mounts [data-sap-ui-component] after MockServer starts
  });
});