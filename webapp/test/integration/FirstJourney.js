sap.ui.define([
    "sap/ui/test/opaQunit",
    "./pages/JourneyRunner"
], function (opaTest, runner) {
    "use strict";

    function journey() {
        QUnit.module("First journey");

        opaTest("Start application", function (Given, When, Then) {
            Given.iStartMyApp();

            Then.onTheCMFList.iSeeThisPage();
            Then.onTheCMFList.onTable().iCheckColumns(5, {"role":{"header":"role"},"content":{"header":"content"},"QUERY_AT":{"header":"QUERY_AT"},"consent_flag":{"header":"consent_flag"},"feedback_score":{"header":"feedback_score"}});

        });


        opaTest("Navigate to ObjectPage", function (Given, When, Then) {
            // Note: this test will fail if the ListReport page doesn't show any data
            
            When.onTheCMFList.onFilterBar().iExecuteSearch();
            
            Then.onTheCMFList.onTable().iCheckRows();

            When.onTheCMFList.onTable().iPressRow(0);
            Then.onTheCMFObjectPage.iSeeThisPage();

        });

        opaTest("Teardown", function (Given, When, Then) { 
            // Cleanup
            Given.iTearDownMyApp();
        });
    }

    runner.run([journey]);
});