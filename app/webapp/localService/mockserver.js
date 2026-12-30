sap.ui.define([
  "sap/ui/core/util/MockServer"
], function (MockServer) {
  "use strict";

  return {
    /**
     * Initializes the mock server for the local OData V2 service.
     * @param {object} [oOptions] Optional overrides (rootUri, serviceUri, mockdataBaseUri).
     */
    init: function (oOptions) {
      var oSettings = Object.assign({
        rootUri: "/v2/catalog/",
        serviceUri: sap.ui.require.toUrl("app/webapp/localService/metadata.xml"),
        mockdataBaseUri: sap.ui.require.toUrl("app/webapp/localService/mockdata/")
      }, oOptions);

      var oMockServer = new MockServer({
        rootUri: oSettings.rootUri
      });

      MockServer.config({
        autoRespond: true,
        autoRespondAfter: 0
      });

      oMockServer.simulate(oSettings.serviceUri, {
        sMockdataBasePath: oSettings.mockdataBaseUri,
        bGenerateMissingMockData: false
      });

      console.log("MockServer settings:", oSettings);

      oMockServer.start();
    }
  };
});