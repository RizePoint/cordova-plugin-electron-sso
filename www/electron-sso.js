var exec = require('cordova/exec');

var electronSSO = {
    openSSOUrl: function(options, successCallback, errorCallback) {
        exec(successCallback, errorCallback, 'ElectronSSO', 'openSSOUrl', [options]);
    }
};

module.exports = electronSSO;