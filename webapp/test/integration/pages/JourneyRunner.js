sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"cmfreport/test/integration/pages/CMFList",
	"cmfreport/test/integration/pages/CMFObjectPage"
], function (JourneyRunner, CMFList, CMFObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('cmfreport') + '/test/flp.html#app-preview',
        pages: {
			onTheCMFList: CMFList,
			onTheCMFObjectPage: CMFObjectPage
        },
        async: true
    });

    return runner;
});

